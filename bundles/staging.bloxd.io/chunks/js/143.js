export const id = 143;
export const ids = [143, 749];
export const modules = {
  39310: (ss, ds, xs) => {
    xs.r(ds), xs.d(ds, {
      default: () => lj
    });
    var fs = xs(447),
      Bs = xs(5402),
      Gs = xs(4400),
      Ys = xs(5425),
      Xs = xs(5422),
      rs = xs(1418),
      Es = xs(31),
      qs = xs(2102),
      Ns = xs(1646),
      Ks = xs(1774),
      ws = xs(1311),
      Ls = xs.n(ws),
      Vs = xs(2030),
      Fs = xs(66),
      is = xs(88),
      Os = xs(3737),
      ps = xs(133),
      us = xs(1938),
      gs = xs(1331),
      es = xs(5291),
      Rs = xs(5961),
      Ss = xs(4072),
      bs = xs(2307),
      Ws = xs(5397),
      cs = xs(2110),
      Hs = xs(1831),
      vs = xs(4387),
      Us = xs(3581),
      Ts = xs(1787),
      ys = xs(4128),
      Zs = xs(4846),
      Cs = xs(1518);
    const As = 15e3,
      zs = 2500;

    function as(ss) {
      var ds;
      let {
        eventName: xs,
        children: fs
      } = ss;
      const {
        t: Bs
      } = (0, rs.I)(), Gs = cs.f[xs], [Ys, Xs] = (0, Fs.useState)((() => Date.now() >= Gs.endsAt.getTime())), [Es, qs] = (0, Fs.useState)("overall"), Ns = function(ss, ds) {
        const {
          userContext: xs,
          isUserContextUpdating: fs
        } = (0, gs.d)(), Bs = `${ss}:${ds}`, [Gs, Ys] = (0, Fs.useState)({
          requestKey: Bs,
          leaderboard: {
            status: "loading"
          }
        });
        return (0, Fs.useEffect)((() => {
          if (fs) return;
          let Gs, Xs = !1;
          const rs = async () => {
            if ("visible" === document.visibilityState) try {
              const fs = await Hs.b.getGameEventLeaderboard(xs, {
                event: ss,
                scope: ds
              });
              Xs || Ys({
                requestKey: Bs,
                leaderboard: {
                  status: "loaded",
                  leaderboard: fs
                }
              })
            } catch {
              Xs || Ys((ss => ss.requestKey === Bs && "loaded" === ss.leaderboard.status ? ss : {
                requestKey: Bs,
                leaderboard: {
                  status: "unavailable"
                }
              }))
            }
            Xs || (Gs = setTimeout(rs, As))
          };
          return rs(), () => {
            Xs = !0, clearTimeout(Gs)
          }
        }), [ss, ds, Bs, xs, fs]), Gs.requestKey === Bs ? Gs.leaderboard : {
          status: "loading"
        }
      }(xs, Es), Ks = function(ss) {
        const ds = (0, Fs.useRef)(null),
          xs = (0, Fs.useRef)(0),
          fs = (0, Fs.useRef)(),
          [Bs, Gs] = (0, Fs.useState)({});
        return (0, Fs.useEffect)((() => {
          const Bs = null === ss || void 0 === ss ? void 0 : ss.entries;
          if (!Bs) return;
          const Ys = new Map(Bs.map((ss => [ss.player.name, ss.value]))),
            Xs = ds.current;
          if (ds.current = Ys, null === Xs) return;
          const rs = {};
          for (const [ss, ds] of Ys) {
            const fs = Xs.get(ss);
            void 0 !== fs && ds > fs && (rs[ss] = {
              amount: ds - fs,
              key: xs.current++
            })
          }
          0 !== Object.keys(rs).length && (Gs(rs), clearTimeout(fs.current), fs.current = setTimeout((() => {
            Gs({})
          }), zs))
        }), [ss]), (0, Fs.useEffect)((() => () => {
          clearTimeout(fs.current)
        }), []), Bs
      }("loaded" === Ns.status ? Ns.leaderboard : null), ws = function(ss) {
        const [ds, xs] = (0, Fs.useState)(null), fs = "loaded" === ss.status ? ss.leaderboard.goalProgress : void 0;
        return (0, Fs.useEffect)((() => {
          fs && xs(fs)
        }), [fs]), ds
      }(Ns), Vs = Us.h[`profileEffect_${Gs.prizePack}`], is = Vs ? null : (0, vs.d)(Gs.prizePack);
      if (Ys) return null;
      const Os = "loaded" === Ns.status ? Ns.leaderboard : null,
        ps = null !== (ds = null === Os || void 0 === Os ? void 0 : Os.entries) && void 0 !== ds ? ds : null,
        us = null !== Os && void 0 !== Os && Os.own && null !== ps && !ps.some((ss => ss.isOwn)) ? Os.own : null;
      return (0, Cs.jsx)("section", {
        className: "GameEventPanel AnimFadeIn",
        children: (0, Cs.jsxs)("div", {
          className: "GameEventPanelCard",
          children: [(0, Cs.jsxs)("div", {
            className: "GameEventPanelInfo",
            children: [(0, Cs.jsxs)("div", {
              className: "GameEventPanelStatus",
              children: [(0, Cs.jsxs)("span", {
                className: "GameEventPanelLive",
                children: [(0, Cs.jsx)("span", {
                  className: "GameEventPanelLiveDot"
                }), Bs("gameEvents:live")]
              }), (0, Cs.jsxs)("span", {
                className: "GameEventPanelEndsIn",
                children: [Bs("gameEvents:endsIn"), (0, Cs.jsx)(Ss.d, {
                  toTime: Gs.endsAt,
                  onReachEndOfCountdown: () => {
                    Xs(!0)
                  }
                })]
              })]
            }), (0, Cs.jsx)("h2", {
              className: "GameEventPanelTitle",
              children: Bs(Gs.titleKey)
            }), (0, Cs.jsxs)("div", {
              className: "GameEventPanelPrize",
              children: [(0, Cs.jsxs)("div", {
                className: "GameEventPanelPrizeSummary",
                children: [(Vs || is) && (0, Cs.jsxs)("div", {
                  className: "GameEventPanelPrizePreview",
                  children: [Vs && (0, Cs.jsx)(Vs, {}), is && (0, Cs.jsx)("img", {
                    className: "GameEventPanelPrizeImage",
                    src: is,
                    alt: ""
                  })]
                }), (0, Cs.jsxs)("div", {
                  className: "GameEventPanelPrizeText",
                  children: [(0, Cs.jsx)("div", {
                    className: "GameEventPanelPrizeLabel",
                    children: Bs("gameEvents:prize")
                  }), (0, Cs.jsx)("div", {
                    className: "GameEventPanelPrizeName",
                    children: Bs(Gs.prizeNameKey)
                  })]
                })]
              }), (0, Cs.jsx)(ls, {
                event: Gs,
                progress: ws
              })]
            })]
          }), (0, Cs.jsxs)("div", {
            className: "GameEventPanelLeaderboard",
            children: [(0, Cs.jsxs)("div", {
              className: "GameEventPanelLeaderboardHeader",
              children: [(0, Cs.jsx)("h3", {
                className: "GameEventPanelLeaderboardTitle",
                children: Bs(Gs.leaderboard.titleKey)
              }), (0, Cs.jsx)(Zs.d, {
                ariaLabel: Bs("gameEvents:leaderboardScope"),
                options: cs.e.map((ss => ({
                  value: ss,
                  label: Bs(`gameEvents:${ss}Scope`)
                }))),
                value: Es,
                onChange: qs
              })]
            }), "loading" === Ns.status && (0, Cs.jsx)("div", {
              className: "GameEventPanelLeaderboardLoader AnimFadeIn",
              children: (0, Cs.jsx)(Ts.d, {})
            }), ("unavailable" === Ns.status || "loaded" === Ns.status && null === ps) && (0, Cs.jsx)("div", {
              className: "GameEventPanelLeaderboardMessage",
              children: Bs("gameEvents:leaderboardUnavailable")
            }), null !== ps && 0 === ps.length && (0, Cs.jsx)("div", {
              className: "GameEventPanelLeaderboardMessage",
              children: Bs("friends" === Es ? "gameEvents:friendsLeaderboardEmpty" : "gameEvents:leaderboardEmpty")
            }), null !== ps && ps.length > 0 && (0, Cs.jsx)("ol", {
              className: "GameEventPanelRows",
              children: ps.map((ss => {
                const ds = Ks[ss.player.name];
                return (0, Cs.jsxs)("li", {
                  className: Ls()("GameEventPanelRow", {
                    GameEventPanelRowOwn: ss.isOwn,
                    GameEventPanelRowTop: ss.rank <= 3
                  }),
                  children: [(0, Cs.jsxs)("span", {
                    className: "GameEventPanelRank",
                    children: ["#", ss.rank]
                  }), (0, Cs.jsx)("div", {
                    className: "GameEventPanelPlayer",
                    children: (0, Cs.jsx)(ys.f, {
                      playerSocialPreview: {
                        ...ss.player,
                        location: {
                          status: "offline"
                        }
                      },
                      showLocation: !1
                    })
                  }), void 0 !== ds && (0, Cs.jsxs)("span", {
                    className: "GameEventPanelGain",
                    children: ["+", ds.amount.toLocaleString()]
                  }, ds.key), (0, Cs.jsx)("span", {
                    className: "GameEventPanelScore",
                    children: ss.value.toLocaleString()
                  })]
                }, ss.player.name)
              }))
            }), us && (0, Cs.jsxs)("div", {
              className: "GameEventPanelRow GameEventPanelRowOwn GameEventPanelOwnRow",
              children: [(0, Cs.jsxs)("span", {
                className: "GameEventPanelRank",
                children: ["#", us.rank.toLocaleString()]
              }), (0, Cs.jsx)("span", {
                className: "GameEventPanelPlayer",
                children: Bs("gameEvents:yourPlace")
              }), (0, Cs.jsx)("span", {
                className: "GameEventPanelScore",
                children: us.value.toLocaleString()
              })]
            })]
          }), fs]
        })
      })
    }

    function ls(ss) {
      let {
        event: ds,
        progress: xs
      } = ss;
      const {
        t: fs
      } = (0, rs.I)(), Bs = null !== xs && ds.prizeGoals.some(((ss, ds) => xs[ds] >= ss.target));
      let Gs = 1 === ds.prizeGoals.length ? "gameEvents:goalHeading" : "gameEvents:goalsHeading";
      return Bs && (Gs = "gameEvents:prizeEarned"), (0, Cs.jsxs)("div", {
        className: "GameEventPanelGoals",
        children: [(0, Cs.jsx)("div", {
          className: "GameEventPanelGoalsHeading",
          children: fs(Gs)
        }), (0, Cs.jsx)("div", {
          className: "GameEventPanelGoalRow",
          children: ds.prizeGoals.map(((ss, ds) => {
            const Bs = null === xs ? null : Math.min(xs[ds], ss.target);
            return (0, Cs.jsxs)(Fs.Fragment, {
              children: [ds > 0 && (0, Cs.jsx)("div", {
                className: "GameEventPanelGoalsOr",
                children: fs("gameEvents:goalsOr")
              }), (0, Cs.jsxs)("div", {
                className: Ls()("GameEventPanelGoal", {
                  GameEventPanelGoalDone: Bs === ss.target
                }),
                children: [(0, Cs.jsx)("span", {
                  className: "GameEventPanelGoalLabel",
                  children: fs(ss.labelKey)
                }), (0, Cs.jsxs)("div", {
                  className: "GameEventPanelGoalBar",
                  children: [(0, Cs.jsx)("div", {
                    className: "GameEventPanelGoalBarFill",
                    style: {
                      width: (null !== Bs && void 0 !== Bs ? Bs : 0) / ss.target * 100 + "%"
                    }
                  }), null !== Bs && (0, Cs.jsxs)("span", {
                    className: "GameEventPanelGoalCount",
                    children: [Bs.toLocaleString(), " / ", ss.target.toLocaleString()]
                  })]
                })]
              })]
            }, ss.board)
          }))
        })]
      })
    }
    var os = xs(1879),
      ms = xs(1927),
      Is = xs(1299),
      Qs = xs(1215),
      ks = xs(5382);

    function Ps(ss) {
      let {
        gameNameWithVariation: ds
      } = ss;
      const xs = (0, os.D)(ds),
        [fs, Bs] = (0, Fs.useState)(null);
      if ((0, Fs.useEffect)((() => {
          if (!xs) return;
          let ss = !0;
          return (0, ms.h)(xs).then((ds => {
            ss && Bs(ds)
          })).catch((ss => {
            console.error(`Failed to load the page copy for ${xs.name}`, ss)
          })), () => {
            ss = !1
          }
        }), [xs]), !xs || !fs || fs.name !== xs.name) return null;
      const Gs = (0, ms.d)(fs),
        Ys = new Set((0, Is.e)((0, Qs.o)()).map((ss => (0, os.x)(ss)))),
        Xs = fs.similarGames.filter((ss => Ys.has((0, os.x)(ss))));
      return (0, Cs.jsx)("div", {
        className: "GamePageContent",
        children: (0, Cs.jsxs)("div", {
          className: "GamePageContentColumns",
          children: [(0, Cs.jsxs)("section", {
            className: "GamePageContentSection",
            children: [(0, Cs.jsx)("h2", {
              children: Gs.whatIs
            }), fs.whatIs.map((ss => (0, Cs.jsx)("p", {
              children: ss
            }, ss)))]
          }), (0, Cs.jsxs)("section", {
            className: "GamePageContentSection",
            children: [(0, Cs.jsx)("h2", {
              children: Gs.howToPlay
            }), fs.howToPlay.map((ss => (0, Cs.jsx)("p", {
              children: ss
            }, ss)))]
          }), (0, Cs.jsxs)("section", {
            className: "GamePageContentSection",
            children: [(0, Cs.jsx)("h2", {
              children: Gs.features
            }), (0, Cs.jsx)("ul", {
              children: fs.features.map((ss => (0, Cs.jsx)("li", {
                children: ss
              }, ss)))
            })]
          }), (0, Cs.jsxs)("aside", {
            className: "GamePageContentSection",
            children: [(0, Cs.jsx)("h2", {
              children: Gs.tips
            }), (0, Cs.jsx)("ul", {
              children: fs.tips.map((ss => (0, Cs.jsx)("li", {
                children: ss
              }, ss)))
            })]
          }), (0, Cs.jsxs)("section", {
            className: "GamePageContentSection GamePageContentFaq",
            children: [(0, Cs.jsx)("h2", {
              children: Gs.faq
            }), fs.faq.map((ss => {
              let {
                question: ds,
                answer: xs
              } = ss;
              return (0, Cs.jsxs)("div", {
                className: "GamePageContentFaqItem",
                children: [(0, Cs.jsx)("h3", {
                  children: ds
                }), (0, Cs.jsx)("p", {
                  children: xs
                })]
              }, ds)
            }))]
          }), Xs.length > 0 && (0, Cs.jsxs)("nav", {
            className: "GamePageContentSection GamePageContentSimilarGamesSection",
            children: [(0, Cs.jsx)("h2", {
              children: Gs.similarGames
            }), (0, Cs.jsx)("ul", {
              className: "GamePageContentSimilarGames",
              children: Xs.map((ss => (0, Cs.jsx)("li", {
                children: (0, Cs.jsx)(ks.f, {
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
    var ns = xs(1676),
      Ms = xs(117),
      ts = xs(1339),
      hs = xs(36753),
      Ds = xs(1974),
      sj = xs(1861),
      jj = xs(1852),
      dj = xs(1933),
      xj = xs(1796),
      fj = xs(1636),
      Jj = xs(39316),
      Bj = xs(771),
      Gj = xs(755),
      Yj = xs(456),
      Xj = xs(1294),
      rj = xs(1877),
      Ej = xs(4111),
      qj = xs(16),
      Nj = xs(3982),
      Kj = xs(136),
      wj = xs(3976),
      Lj = xs(439),
      Vj = xs(8261),
      Fj = xs(2699);

    function ij(ss) {
      let {
        preview: ds,
        isBroken: xs
      } = ss;
      const fs = null === ds ? null : (0, Gs.e)(ds, "small"),
        Ys = (0, Bs.d)(null !== fs && void 0 !== fs ? fs : Gs.t);
      return null === ds ? (0, Cs.jsx)("div", {
        className: Ls()("FeaturedGamesPopupSlotThumbnail FeaturedGamesPopupSlotThumbnailEmpty", {
          FeaturedGamesPopupSlotThumbnailBroken: xs
        }),
        children: (0, Cs.jsx)(ns.e, {
          name: xs ? "triangle-exclamation" : "star"
        })
      }) : (0, Cs.jsx)("div", {
        className: Ls()("FeaturedGamesPopupSlotThumbnail", Xs.m),
        style: (0, Xs.i)(Ys),
        role: "img",
        "aria-label": ds.name,
        children: (0, Cs.jsx)(Xs.e, {
          image: Ys
        })
      })
    }

    function Oj(ss) {
      let {
        schematicId: ds,
        gameName: xs
      } = ss;
      const {
        userContext: Bs
      } = (0, gs.d)(), Gs = (0, Fj.c)(), [Ys, Xs] = (0, Fs.useState)(null), [rs, Es] = (0, Fs.useState)(null), [qs, Ns] = (0, Fs.useState)(!1), ws = (0, Fs.useCallback)((() => {
        Es(null), Hs.b.getFeaturedGames(Bs).then((ss => {
          Gs.current && Xs(ss.slots)
        })).catch((ss => {
          console.error("Failed to get featured games", ss), Gs.current && Es("Failed to load featured games")
        }))
      }), [Bs, Gs]);
      (0, Fs.useEffect)((() => {
        ws()
      }), [ws]);
      const Ls = (ss, ds) => {
        qs || (Ns(!0), Hs.b.setFeaturedGame(Bs, ss, ds).then((() => {
          Gs.current && ws()
        })).catch((ss => {
          console.error("Failed to set featured game", ss), Gs.current && Es("Failed to update the featured slot")
        })).finally((() => {
          Gs.current && Ns(!1)
        })))
      };
      return (0, Cs.jsxs)("div", {
        className: "FeaturedGamesPopupBody",
        children: [(0, Cs.jsx)("h1", {
          className: "FeaturedGamesPopupTitle",
          children: "Featured Games"
        }), !Ys && !rs && (0, Cs.jsx)("div", {
          className: "FeaturedGamesPopupLoader",
          children: (0, Cs.jsx)(Ts.d, {})
        }), rs && (0, Cs.jsx)("div", {
          className: "FeaturedGamesPopupError",
          children: rs
        }), Ys && (0, Cs.jsxs)(Cs.Fragment, {
          children: [(0, Cs.jsx)("div", {
            className: "FeaturedGamesPopupSlots",
            children: Ys.map((ss => {
              const xs = ss.schematicId === ds,
                Bs = null === ss.schematicId,
                {
                  categoryGroup: Gs
                } = fs.W[ss.slotId];
              return (0, Cs.jsxs)("div", {
                className: "FeaturedGamesPopupSlot",
                children: [(0, Cs.jsx)(ij, {
                  preview: ss.preview,
                  isBroken: !Bs
                }), (0, Cs.jsxs)("div", {
                  className: "FeaturedGamesPopupSlotText",
                  children: [(0, Cs.jsxs)("div", {
                    className: "FeaturedGamesPopupSlotLabel",
                    children: [(0, fs.Db)(Gs), " \xb7 position", " ", (0, fs._)(ss.slotId, fs.mc) + 1, " of", " ", (0, fs.ic)(Gs, fs.mc)]
                  }), Bs && (0, Cs.jsx)("div", {
                    className: "FeaturedGamesPopupSlotEmpty",
                    children: "Empty"
                  }), !Bs && null !== ss.preview && (0, Cs.jsx)("div", {
                    className: "FeaturedGamesPopupSlotGame",
                    children: ss.preview.name
                  }), !Bs && null === ss.preview && (0, Cs.jsxs)("div", {
                    className: "FeaturedGamesPopupSlotMissing",
                    children: [(0, Cs.jsx)(ns.e, {
                      name: "triangle-exclamation"
                    }), " Pinned game is no longer published"]
                  })]
                }), (0, Cs.jsxs)("div", {
                  className: "FeaturedGamesPopupSlotActions",
                  children: [Bs && (0, Cs.jsxs)(Ks.q, {
                    className: "FeaturedGamesPopupSlotButton",
                    onClick: () => {
                      Ls(ss.slotId, ds)
                    },
                    disabled: qs,
                    children: [(0, Cs.jsx)(ns.e, {
                      name: "star"
                    }), " Feature here"]
                  }), !Bs && !xs && (0, Cs.jsxs)(Ks.Z, {
                    className: "FeaturedGamesPopupSlotButton",
                    onClick: () => {
                      Ls(ss.slotId, ds)
                    },
                    disabled: qs,
                    children: [(0, Cs.jsx)(ns.e, {
                      name: "star"
                    }), " Replace"]
                  }), !Bs && (0, Cs.jsxs)(Ks.Q, {
                    className: "FeaturedGamesPopupSlotButton",
                    onClick: () => {
                      Ls(ss.slotId, null)
                    },
                    disabled: qs,
                    children: [(0, Cs.jsx)(ns.e, {
                      name: "xmark"
                    }), " Clear"]
                  })]
                })]
              }, ss.slotId)
            }))
          }), (0, Cs.jsx)("p", {
            className: "FeaturedGamesPopupHint",
            children: "A game leaves its slot once it ranks higher on its own."
          })]
        })]
      })
    }
    var pj = xs(6176),
      uj = xs(6004),
      gj = xs(5313);
    const ej = 8,
      Rj = 12;

    function Sj(ss) {
      let {
        customLobbies: ds,
        favouriteLobbies: xs,
        toggleLikeLobby: fs,
        showReport: Bs
      } = ss;
      const [Gs, Ys] = (0, Fs.useState)(ej);
      return (0, Fs.useEffect)((() => {
        if (Gs >= ds.length) return;
        let ss = !0;
        return (0, gj.g)().then((() => {
          ss && Ys(Gs + Rj)
        })), () => {
          ss = !1
        }
      }), [Gs, ds.length]), (0, Cs.jsx)(Cs.Fragment, {
        children: ds.slice(0, Gs).map((ss => (0, Cs.jsx)(uj.e, {
          customLobby: ss,
          favouriteLobbies: xs,
          toggleLikeLobby: fs,
          showReport: Bs
        }, ss.name)))
      })
    }
    var bj = xs(6011),
      Wj = xs(6027),
      cj = xs(5977),
      Hj = xs(5468),
      vj = xs(6121),
      Uj = xs(10992);
    var Tj = xs(427);
    const yj = {
      skyblock: [xs(39345).c]
    };
    var Zj = xs(744);
    const Cj = {
      listedVariations: null,
      backgroundImage: Gs.t,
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

    function Aj(ss, ds) {
      const xs = Kj.e[ss.schematicId];
      return {
        listedVariations: [],
        backgroundImage: (0, Gs.e)(ss, "large"),
        badges: [],
        category: ss.gameCategory,
        title: void 0 !== (null === xs || void 0 === xs ? void 0 : xs.title) ? ds(xs.title) : ss.name,
        variationTitle: null,
        description: void 0 !== (null === xs || void 0 === xs ? void 0 : xs.description) ? ds(xs.description) : ss.description,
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

    function zj(ss) {
      var ds, xs, fs;
      return null !== (ds = null !== (xs = (0, Tj.l)() ? function(ss) {
        for (const [ds, xs] of Object.entries(yj)) {
          const fs = [ds, ...xs.map((ss => (0, Yj.nc)(ds, ss)))];
          if (fs.includes(ss)) return fs
        }
        return null
      }(ss) : null) && void 0 !== xs ? xs : null === (fs = Kj.d[ss]) || void 0 === fs ? void 0 : fs.listedVariations) && void 0 !== ds ? ds : null
    }
    const aj = (0, wj.e)() ? (0, Fs.lazy)((() => Promise.all([xs.e(277), xs.e(337), xs.e(276), xs.e(279), xs.e(253)]).then((() => xs(53958))))) : null;

    function lj() {
      const {
        gameNameWithVariation: ss
      } = (0, sj.G)();
      if ((0, Fs.useEffect)(Hj.m, []), ss && (0, Bj.s)(ss)) return (0, Cs.jsx)(oj, {
        urlId: ss
      }, ss);
      const ds = ss && (0, Gj.l)(ss) ? ss : "firstParty";
      return (0, Cs.jsx)(Ij, {}, ds)
    }

    function oj(ss) {
      let {
        urlId: ds
      } = ss;
      const {
        t: xs
      } = (0, rs.I)(), {
        userContext: fs,
        isUserContextUpdating: Bs
      } = (0, gs.d)(), Gs = (0, Fs.useMemo)((() => (0, Ds.l)(ds)), [ds]);
      (0, Fs.useMemo)((() => {
        if (null === Gs) return;
        const ss = ts.userContextManager.peekCurrentUserContext();
        (null !== ss ? Hs.b.getGame(ss, Gs.schematicId) : ts.userContextManager.getCurrentUserContext().then((ss => Hs.b.getGame(ss, Gs.schematicId)))).catch((ss => {
          null === (0, Hs.j)(ss) && console.error(`Failed to get the custom game ${Gs.schematicId}`, ss), (0, Ds.i)(ds)
        }))
      }), [Gs, ds]);
      const [Ys, Xs] = (0, Fs.useState)(null), Es = (0, hs.b)();
      (0, Fs.useEffect)((() => {
        if (null !== Gs || Bs) return;
        let ss = !0;
        return Hs.b.getGameByUrlId(fs, ds).then((fs => {
          ss && (fs.takenDown ? mj(xs, fs) : Xs({
            urlId: ds,
            game: fs
          }))
        })).catch((fs => {
          const Bs = null !== (0, Hs.j)(fs);
          Bs || console.error(`Failed to find the custom game with urlId ${ds}`, fs), ss && (Bs ? mj(xs, null) : (0, jj.navigateToHomePage)())
        })), () => {
          ss = !1
        }
      }), [ds, Gs, Bs, fs, xs]);
      const qs = null !== Gs && void 0 !== Gs ? Gs : (null === Ys || void 0 === Ys ? void 0 : Ys.urlId) === ds ? Ys.game : null;
      return null === qs ? (0, Cs.jsx)(Ts.d, {}) : Es ? (0, Cs.jsx)(Ij, {
        gameNameWithVariation: (0, Gj.r)(qs.schematicId),
        knownCustomGame: qs
      }, qs.schematicId) : null
    }

    function mj(ss, ds) {
      (0, jj.navigateToHomePage)(), (0, Uj.c)(ss, ds)
    }

    function Ij(ss) {
      var ds, xs, Ys, ws, cs, vs, Us, Ts;
      let {
        gameNameWithVariation: Zs,
        knownCustomGame: As = null
      } = ss;
      const {
        t: zs
      } = (0, rs.I)();
      (0, Nj.k)();
      const ls = (0, Nj.q)(),
        {
          userContext: ms,
          isUserContextUpdating: Is
        } = (0, gs.d)(),
        Qs = (0, cj.e)(),
        ks = (0, jj.useNavigatePreserveSearch)(),
        ts = (0, sj.G)(),
        hs = (0, Fs.useMemo)((() => Zs ? {
          gameNameWithVariation: Zs
        } : ts), [Zs, ts]),
        Ds = (0, Ej.n)(hs),
        xj = (0, Fs.useMemo)((() => {
          const ss = function(ss) {
            var ds, xs;
            const fs = zj(ss);
            if (!fs || 0 === fs.length || fs.includes(ss)) return ss;
            const Bs = Es.i.getItem((0, Os.l)(ss));
            if (Bs && fs.includes(Bs)) return Bs;
            return null !== (ds = null === (xs = Kj.d[ss]) || void 0 === xs ? void 0 : xs.defaultListedVariation) && void 0 !== ds ? ds : fs[0]
          }(Ds.gameNameWithVariation);
          return ss === Ds.gameNameWithVariation ? Ds : {
            ...Ds,
            gameNameWithVariation: ss
          }
        }), [Ds]);
      (0, Fs.useEffect)((() => {
        const ss = Ds.gameNameWithVariation;
        xj.gameNameWithVariation !== ss && ss !== (0, Yj.rc)(ss) && ks((0, os.z)(xj.gameNameWithVariation), {
          replace: !0
        })
      }), [xj.gameNameWithVariation, Ds.gameNameWithVariation, ks]);
      const [Bj, wj] = (0, Fs.useState)(""), Fj = Fs.useRef(null), [ij, gj] = (0, Fs.useState)(), ej = (0, Gj.l)(xj.gameNameWithVariation), Rj = (0, Fs.useMemo)((() => ej ? null : function(ss, ds, xs) {
        var fs, Bs;
        const Ys = Kj.d[ss];
        return (0, Zj.P)(Ys) ? null : {
          listedVariations: zj(ss),
          backgroundImage: (0, Gs.m)(ss, (0, Gs.d)(Ys)),
          badges: (0, qs.filterBadges)(Ys.badges),
          category: Ys.type,
          title: xs(Ys.title),
          variationTitle: Ys.variationTitle ? xs(Ys.variationTitle) : null,
          description: xs(Ys.description),
          ownerSocialPreviewWithoutLocation: null,
          ccu: null !== ds ? null !== (fs = ds[ss]) && void 0 !== fs ? fs : 0 : null,
          favourites: null,
          isFavourite: null,
          useRejoinLastLobbyButton: Ys.useRejoinLastLobbyButton,
          showWorldsInsteadOfCustomLobbies: Ys.showWorldsInsteadOfCustomLobbies,
          canCreateCustomLobbies: null === (Bs = Ys.canCreateCustomLobbies) || void 0 === Bs || Bs,
          countdownInformation: (0, Os.k)(ss)
        }
      }(xj.gameNameWithVariation, ls, zs)), [ej, xj.gameNameWithVariation, ls, zs]), [Hj, Uj] = (0, Fs.useState)(!1), [Tj, yj] = (0, Fs.useState)(null), [lj, oj] = (0, Fs.useState)((() => As ? Aj(As, zs) : Cj)), Ij = null !== Rj && void 0 !== Rj ? Rj : lj, [kj] = (0, Fs.useState)(Ij === Cj), Pj = (0, Bs.d)(Ij.backgroundImage, {
        keepPrevious: !0,
        decode: !0
      }), {
        recentlyPlayedPublicLobbies: nj,
        recentlyPlayedCustomLobbies: Mj
      } = (0, Fs.useMemo)((() => function(ss, ds, xs, fs) {
        var Bs;
        const Gs = ss => {
            const xs = (0, Gj.n)(ss),
              fs = ds.find((ds => "custom" === ds.type ? ds.schematicId === xs : ds.gameNameWithVariation === ss));
            return fs ? [...fs.recentLobbies] : []
          },
          Ys = (0, qs.getRecentGameNameWithVariationLobbiesKey)(ss),
          Xs = null !== (Bs = Es.i.getItem(Ys)) && void 0 !== Bs ? Bs : [],
          rs = [...Gs(ss), ...Xs],
          Ns = [];
        for (const Es of rs)(0, Lj.G)(Es) && !Ns.includes(Es) && Ns.push(Es);
        let Ks = rs;
        if (xs) {
          const ss = Gs("classic_worlds"),
            ds = rs.filter((ds => !ss.includes(ds)));
          Ks = [...ss, ...ds]
        }
        const ws = [],
          Ls = !1 === fs ? [] : Ks;
        for (const Es of Ls)(0, Lj.G)(Es) || ws.includes(Es) || ws.push(Es);
        return {
          recentlyPlayedPublicLobbies: Ns,
          recentlyPlayedCustomLobbies: ws
        }
      }(xj.gameNameWithVariation, Qs, Ij.showWorldsInsteadOfCustomLobbies, Ij.canCreateCustomLobbies)), [xj.gameNameWithVariation, Qs, Ij.showWorldsInsteadOfCustomLobbies, Ij.canCreateCustomLobbies]), [tj, hj] = (0, Fs.useState)(!0), [Dj, sd] = (0, Fs.useState)([]), [jd, dd] = (0, Fs.useState)(null), [xd, fd] = (0, Fs.useState)("explore"), Jd = (0, Fs.useRef)(!1), Bd = (0, Fs.useCallback)((ss => {
        (0, is.unstable_batchedUpdates)((() => {
          gj(ss), oj((ds => ({
            ...Aj(ss, zs),
            isFavourite: ds.isFavourite
          })))
        }))
      }), [zs]);
      (0, Fs.useEffect)((() => {
        null === qj.c.get("gameEntrySource") && (0, qj.l)("gameInformationPageDirect")
      }), []);
      const Gd = (0, Fs.useRef)(null);
      (0, Fs.useEffect)((() => {
        const ss = ss => {
            Gd.current = ss.target instanceof Element ? ss.target.closest("a, button") : null
          },
          ds = ss => {
            "Tab" === ss.key && (Gd.current = null)
          };
        return document.addEventListener("pointerdown", ss, !0), document.addEventListener("keydown", ds, !0), () => {
          document.removeEventListener("pointerdown", ss, !0), document.removeEventListener("keydown", ds, !0)
        }
      }), []), (0, es.d)("Enter", (ss => {
        const ds = ss.target instanceof Element ? ss.target : null;
        if (ss.defaultPrevented || null !== ds && void 0 !== ds && ds.closest("input, textarea, select")) return;
        const xs = null === ds || void 0 === ds ? void 0 : ds.closest("a, button");
        xs && xs !== Gd.current || (ss.preventDefault(), Fd())
      })), (0, Rs.b)(jj.navigateToHomePage);
      const Yd = nj.length > 0 || Mj.length > 0,
        Xd = nj[0],
        rd = !Ij.useRejoinLastLobbyButton || 0 === nj.length,
        Ed = ej && null === Ij.ownerSocialPreviewWithoutLocation,
        qd = ms.getPlayerName() === (null === ij || void 0 === ij || null === (ds = ij.owner) || void 0 === ds ? void 0 : ds.name),
        Nd = null !== (xs = null === (Ys = Ij.badges.find((ss => "event" === ss.type))) || void 0 === Ys ? void 0 : Ys.event) && void 0 !== xs ? xs : null,
        Kd = rd ? Ks.l : Ks.e,
        wd = function(ss, ds, xs, fs) {
          const Bs = void 0 === ds || xs ? null : fs("homePage:rejoinLobbyNumber", {
            number: ds
          });
          return ss.length > 0 ? {
            target: ss,
            label: fs("general:join"),
            reserveLabel: Bs
          } : {
            target: ds,
            label: null !== Bs && void 0 !== Bs ? Bs : fs("general:join"),
            reserveLabel: null
          }
        }(Bj, Xd, !rd, zs),
        Ld = (0, Cs.jsx)(Ns.e, {
          tooltipInner: (0, Cs.jsx)("div", {
            children: zs("homePage:quickPlayInfo")
          }),
          hoverOnly: !0,
          children: (0, Cs.jsx)(Kd, {
            className: "GameInformationButton",
            padDefaultFocus: rd,
            showPress: !0,
            onClick: () => {
              Fd()
            },
            children: (0, Cs.jsxs)("div", {
              className: "GameInformationButtonInner",
              children: [rd && (0, Cs.jsxs)(Cs.Fragment, {
                children: [(0, Cs.jsx)(ns.e, {
                  name: "play"
                }), " "]
              }), zs("homePage:quickPlay")]
            })
          })
        });
      (0, Fs.useEffect)((() => {
        if (!ej || Is) return;
        let ss = !0;
        const ds = (0, Gj.n)(xj.gameNameWithVariation);
        return Hs.b.getGame(ms, ds).then((ds => {
          ss && (ds.takenDown ? yj({
            ownGame: ds
          }) : Bd(ds))
        })).catch((ds => {
          const xs = null !== (0, Hs.j)(ds);
          xs || console.error("Failed to get Custom Game information", ds), ss && (xs ? yj({
            ownGame: null
          }) : (0, jj.navigateToHomePage)())
        })), Hs.b.getFavouriteGames(ms).then((xs => {
          ss && oj((ss => ({
            ...ss,
            isFavourite: xs.includes(ds)
          })))
        })).catch((ds => {
          console.error("Failed to get favourite games", ds), ss && Uj(!0)
        })), () => {
          ss = !1
        }
      }), [ej, Is, xj.gameNameWithVariation, Bd, ms]), (0, Fs.useEffect)((() => {
        null !== Tj && mj(zs, Tj.ownGame)
      }), [Tj, zs]);
      const Vd = !ej && null === Rj;

      function Fd(ss) {
        (0, vj.i)(), ks((0, ps.c)(xj.gameNameWithVariation, ss))
      }(0, Fs.useEffect)((() => {
        Vd && (0, jj.navigateToHomePage)()
      }), [Vd]), (0, Fs.useEffect)((() => {
        if (!1 === Ij.canCreateCustomLobbies) return;
        let ss = !0;
        return null !== Ij.showWorldsInsteadOfCustomLobbies && !1 === Is && (hj(!0), Hs.b.getFavouriteLobbies(ms).then((ss => {
          dd(ss)
        })), Hs.b.getOpenCustomLobbies(ms, {
          gameNameWithVariation: Ij.showWorldsInsteadOfCustomLobbies ? "classic" : xj.gameNameWithVariation,
          onlyOwnedLobbies: "owned" === xd,
          onlyFavouriteLobbies: "favourite" === xd
        }).then((ds => {
          ss && (0, is.unstable_batchedUpdates)((() => {
            sd(ds), hj(!1)
          }))
        })).catch((ds => {
          console.error("Failed to get open custom lobbies", ds), ss && hj(!1)
        }))), () => {
          ss = !1
        }
      }), [Is, xj, xd, Ij.showWorldsInsteadOfCustomLobbies, Ij.canCreateCustomLobbies, ms]);
      const Od = (0, Fs.useCallback)((async ss => {
          try {
            if (!jd) return;
            jd.includes(ss) ? (Hs.b.unfavouriteLobby(ms, ss), dd(jd.filter((ds => ds !== ss)))) : (Hs.b.favouriteLobby(ms, ss).catch((ss => {
              console.error("Failed to favourite lobby", ss)
            })), dd([...jd, ss]))
          } catch (ds) {
            console.error("Failed to like lobby", ds)
          }
        }), [ms, jd]),
        pd = (null === ij || void 0 === ij ? void 0 : ij.schematicId) === (0, Gj.n)(Ds.gameNameWithVariation) ? ij : null,
        ud = pd && (0, os.F)(Ds.gameNameWithVariation, (ss => zs(ss)), pd);
      (0, dj.e)(pd && (0, os.z)(Ds.gameNameWithVariation, pd));
      const gd = Ms.featureFlags.canUseCustomLobbies && !0 === Ij.canCreateCustomLobbies,
        ed = (0, Cs.jsx)("div", {
          className: "GameInformationPageContentAnchor",
          children: (0, Cs.jsx)(Ps, {
            gameNameWithVariation: xj.gameNameWithVariation
          })
        });
      return (0, Cs.jsx)(Cs.Fragment, {
        children: (0, Cs.jsxs)("article", {
          className: Ls()("GameInformation", {
            GameInformationFadeIn: kj,
            GameInformationReleaseCountdown: "releaseCountdown" === (null === (ws = Ij.countdownInformation) || void 0 === ws ? void 0 : ws.type)
          }),
          children: [ud && (0, Cs.jsx)(us.c, {
            meta: ud
          }), (0, Cs.jsxs)("div", {
            className: "GameInformationInner",
            children: [(0, Cs.jsxs)("div", {
              className: "GameInformationTop",
              children: [(0, Cs.jsxs)("div", {
                className: "GameInformationTopBackgroundContainer",
                children: [(0, Cs.jsx)("div", {
                  className: "GameInformationTopBackgroundColor"
                }), (0, Cs.jsx)("div", {
                  className: Ls()("GameInformationTopBackgroundImage", Xs.m),
                  style: (0, Xs.i)(Pj),
                  children: (0, Cs.jsx)(Xs.e, {
                    image: Pj
                  })
                })]
              }), (0, Cs.jsxs)("div", {
                className: "GameInformationTopLeft",
                children: [(0, Cs.jsx)(pj.e, {}), (0, Cs.jsxs)("div", {
                  className: "GameInformationTopLeftBody",
                  children: [(0, Cs.jsxs)("div", {
                    className: "GameInformationHeader",
                    children: [(0, Cs.jsxs)("div", {
                      className: Ls()("GameInformationHeaderTagList", {
                        GameInformationHeaderTagListPending: Ed
                      }),
                      children: [Ij.badges.map((ss => (0, Cs.jsx)("div", {
                        className: `GameInformationHeaderTag AnimFadeInScaleUp ${ss.type}`,
                        children: (0, Cs.jsx)(Ws.e, {
                          badge: ss
                        })
                      }, ss.type))), ej && (0, Cs.jsx)("div", {
                        className: "GameInformationHeaderTag playerCrafted AnimFadeInScaleUp",
                        children: (0, Cs.jsx)(bs.e, {
                          text: (0, fs.tb)({
                            type: "playerCrafted"
                          })
                        })
                      }), Ij.category && (0, Cs.jsx)("div", {
                        className: "GameInformationHeaderTag CustomGameCategory AnimFadeInScaleUp",
                        children: (0, Cs.jsx)(bs.e, {
                          text: [{
                            str: (0, fs.wb)(Ij.category).toUpperCase()
                          }]
                        })
                      }), null !== Ij.ccu && (0, Cs.jsxs)("div", {
                        className: "CustomGameChip CustomGameChipCcu AnimFadeIn",
                        children: [(0, Cs.jsx)(ns.e, {
                          name: "user"
                        }), (0, Lj.M)(Ij.ccu), " online"]
                      }), null !== Ij.ownerSocialPreviewWithoutLocation && (0, Cs.jsxs)("div", {
                        className: "CustomGameChip CustomGameChipOwner AnimFadeIn",
                        children: [(0, Cs.jsx)("span", {
                          children: "Made by"
                        }), (0, Cs.jsx)(ys.f, {
                          playerSocialPreview: {
                            ...Ij.ownerSocialPreviewWithoutLocation,
                            location: {
                              status: "offline"
                            }
                          },
                          showLocation: !1,
                          linkToProfile: !0
                        })]
                      }), Ed && (0, Cs.jsxs)("div", {
                        className: "CustomGameChip CustomGameChipOwner",
                        children: [(0, Cs.jsx)("span", {
                          children: "Made by"
                        }), (0, Cs.jsx)("div", {
                          className: "CustomGameChipOwnerPlaceholder"
                        })]
                      }), null !== Ij.favourites && (null !== Ij.isFavourite || ej && !Hj) && (0, Cs.jsx)(Ks.A, {
                        onClick: () => {
                          ! function() {
                            if (!0 !== Jd.current && (Jd.current = !0, null !== Ij.isFavourite)) {
                              const ss = (0, Gj.n)(xj.gameNameWithVariation);
                              let ds;
                              Ij.isFavourite ? (ds = -1, Hs.b.unfavouriteGame(ms, ss).catch((ss => {
                                console.error("Failed to get unfavourite game", ss)
                              })).finally((() => {
                                Jd.current = !1
                              }))) : (ds = 1, Hs.b.favouriteGame(ms, ss).catch((ss => {
                                console.error("Failed to get favourite game", ss)
                              })).finally((() => {
                                Jd.current = !1
                              }))), oj((ss => ({
                                ...ss,
                                isFavourite: !ss.isFavourite
                              }))), oj((ss => ({
                                ...ss,
                                favourites: ss.favourites + ds
                              })))
                            }
                          }()
                        },
                        isLiked: null !== (cs = Ij.isFavourite) && void 0 !== cs && cs,
                        disabled: null === Ij.isFavourite,
                        className: Ls()("CustomGameChip AnimFadeIn", {
                          CustomGameChipPending: null === Ij.isFavourite
                        })
                      }, null === Ij.isFavourite ? "pending" : "known"), ej && !Ed && Ms.featureFlags.useSocialFeatures && !qd && (0, Cs.jsx)(bj.c, {
                        targetType: "customGame",
                        targetId: (0, Gj.n)(xj.gameNameWithVariation),
                        className: "CustomGameChip AnimFadeIn"
                      }), (ms.playerHasRank("developer") || ms.playerHasRank("admin") && qd) && (0, Cs.jsxs)(Ks.l, {
                        className: "CustomGameChip AnimFadeIn",
                        onClick: () => {
                          ks((0, rj.p)((0, Xj.g)(xj.gameNameWithVariation, !0)))
                        },
                        children: [(0, Cs.jsx)(ns.e, {
                          name: "star-christmas"
                        }), " ", zs("studio:viewInStudio")]
                      }), ej && ms.playerHasRank("developer") && (0, Cs.jsxs)(Ks.e, {
                        className: "CustomGameChip AnimFadeIn",
                        onClick: () => {
                          (0, Vj.b)({
                            schematicId: (0, Gj.n)(xj.gameNameWithVariation),
                            canOverride: !0
                          })
                        },
                        children: [(0, Cs.jsx)(ns.e, {
                          name: "circle-info"
                        }), " Approval Info"]
                      }), ej && ms.playerHasRank("developer") && (0, Cs.jsxs)(Ks.e, {
                        className: "CustomGameChip AnimFadeIn",
                        onClick: () => {
                          fj.NotificationProvider.showCustomPopup({
                            body: () => (0, Cs.jsx)(Oj, {
                              schematicId: (0, Gj.n)(xj.gameNameWithVariation),
                              gameName: Ij.title
                            }),
                            middleScreenPopupClassName: "FeaturedGamesPopup",
                            onClose: () => {},
                            unlockPointerKey: "featuredGamesPopup"
                          })
                        },
                        children: [(0, Cs.jsx)(ns.e, {
                          name: "star"
                        }), " Featured Games"]
                      }), "updateCountdown" === (null === (vs = Ij.countdownInformation) || void 0 === vs ? void 0 : vs.type) && (0, Cs.jsxs)("div", {
                        className: "CustomGameChip GameChipUpdateCountdown AnimFadeIn",
                        children: [(0, Cs.jsxs)("div", {
                          className: "GameChipUpdateCountdownTop",
                          children: ["Update in ", (0, Cs.jsx)(Ss.d, {
                            toTime: Ij.countdownInformation.countdownToTime
                          })]
                        }), (0, Cs.jsx)("div", {
                          className: "GameChipUpdateCountdownBottom",
                          children: Ij.countdownInformation.previewText
                        })]
                      })]
                    }, Ed ? "pending" : "shown"), (0, Cs.jsxs)("header", {
                      className: "GameInformationTitle",
                      children: [(0, Cs.jsx)("div", {
                        className: "GameInformationTitleAndChips",
                        children: (0, Cs.jsxs)("h1", {
                          className: "GameInformationTitleText FullyFancyText",
                          children: [Ij.title, " ", Ij.variationTitle && (null === (Us = Kj.d[xj.gameNameWithVariation]) || void 0 === Us ? void 0 : Us.variationThumbnailUseBigRatio) && (0, Cs.jsx)("span", {
                            className: "GameInformationTitleVariation",
                            children: Ij.variationTitle
                          })]
                        })
                      }), Ij.listedVariations && Ij.listedVariations.length > 1 && (0, Cs.jsx)("div", {
                        className: Ls()("GameInformationVariationList", {
                          GameInformationVariationListBig: null === (Ts = Kj.d[xj.gameNameWithVariation]) || void 0 === Ts ? void 0 : Ts.variationThumbnailUseBigRatio
                        }),
                        children: Ij.listedVariations.map((ss => {
                          var ds, xs;
                          return (0, Cs.jsxs)(Qj, {
                            variation: ss,
                            isSelected: xj.gameNameWithVariation === ss,
                            children: [null !== ls && (0, Cs.jsx)("div", {
                              className: "GameInformationVariationCCU AnimFadeIn",
                              children: (0, Cs.jsxs)("div", {
                                className: "GameInformationVariationCCUInner",
                                children: [(0, Cs.jsx)(ns.e, {
                                  name: "user"
                                }), " ", (0, Lj.M)(null !== (ds = ls[ss]) && void 0 !== ds ? ds : 0)]
                              })
                            }), (0, Cs.jsx)("div", {
                              className: "GameInformationVariationTitle SmallTextBold",
                              children: zs(null !== (xs = Kj.d[ss].variationTitle) && void 0 !== xs ? xs : Kj.d[ss].title)
                            }), (0, Cs.jsx)("div", {
                              className: "ThumbnailBadgesContainer",
                              children: (0, qs.filterBadges)(Kj.d[ss].badges).map((ss => (0, Cs.jsx)("div", {
                                className: "ThumbnailBadgeContainer " + ss.type,
                                children: (0, Cs.jsx)("div", {
                                  className: "ThumbnailBadgeMain",
                                  children: (0, Cs.jsx)(Ws.e, {
                                    badge: ss
                                  })
                                })
                              }, ss.type)))
                            })]
                          }, ss)
                        }))
                      })]
                    }), Ij.description && (0, Cs.jsx)("p", {
                      className: "GameInformationDescription",
                      children: Ij.description
                    })]
                  }), (0, Cs.jsxs)("div", {
                    className: "GameInformationButtonRows",
                    children: [(0, Cs.jsxs)("div", {
                      className: "GameInformationButtonRow GameInformationButtonRowPrimary",
                      children: [!rd && (0, Cs.jsx)(Ns.e, {
                        tooltipInner: (0, Cs.jsx)("div", {
                          children: zs("homePage:rejoinLobbyNumberInfo")
                        }),
                        hoverOnly: !0,
                        children: (0, Cs.jsx)(Ks.l, {
                          className: "GameInformationButton",
                          padDefaultFocus: !0,
                          showPress: !0,
                          onClick: () => {
                            Fd(Xd)
                          },
                          children: (0, Cs.jsxs)("div", {
                            className: "GameInformationButtonInner",
                            children: [(0, Cs.jsx)(ns.e, {
                              name: "play"
                            }), " ", zs("homePage:rejoinLobbyNumber", {
                              number: Xd
                            })]
                          })
                        })
                      }), rd && Ld]
                    }), (0, Cs.jsxs)("div", {
                      className: "GameInformationButtonRow GameInformationButtonRowSecondary",
                      children: [!rd && Ld, (0, Cs.jsxs)("div", {
                        className: "JoinLobbyContainer",
                        children: [(0, Cs.jsx)(ns.e, {
                          name: "magnifying-glass",
                          className: "JoinLobbyInputIcon"
                        }), (0, Cs.jsx)(Vs.e, {
                          className: "JoinLobbyInput",
                          placeholderText: zs("homePage:lobbyName"),
                          maxLength: Lj.I,
                          domRef: Fj,
                          onValueChange: ss => {
                            ss = (0, Lj.lb)(ss), wj(ss)
                          },
                          onEnter: () => {
                            Fd(wd.target)
                          }
                        }), (0, Cs.jsx)(Ks.e, {
                          className: "JoinLobbyButton",
                          showPress: !0,
                          onClick: () => {
                            Fd(wd.target)
                          },
                          children: (0, Cs.jsxs)("span", {
                            className: "JoinLobbyButtonLabels",
                            children: [(0, Cs.jsx)("span", {
                              children: wd.label
                            }), null !== wd.reserveLabel && (0, Cs.jsx)("span", {
                              className: "JoinLobbyButtonLabelReserve",
                              "aria-hidden": "true",
                              children: wd.reserveLabel
                            })]
                          })
                        })]
                      })]
                    }), (0, Cs.jsxs)("section", {
                      className: Ls()("LobbyCollection RecentLobbyCollection", {
                        LobbyCollectionHidden: !Yd
                      }),
                      children: [(0, Cs.jsx)("div", {
                        className: "LobbyCollectionHeader RecentLobbyCollectionHeader",
                        children: (0, Cs.jsxs)("div", {
                          className: "LobbyCollectionTitle",
                          children: [(0, Cs.jsx)(ns.e, {
                            name: "clock-rotate-left"
                          }), Yd && (0, Cs.jsx)("h2", {
                            className: "VisuallyHidden",
                            children: zs("homePage:recentlyPlayedLobbies")
                          })]
                        })
                      }), (0, Cs.jsx)(Wj.c, {
                        lobbyGroups: [nj, Mj],
                        onLobbyClick: ss => {
                          Fd(ss)
                        },
                        keyPrefix: xj.gameNameWithVariation
                      })]
                    })]
                  })]
                })]
              }), Ij.description && (0, Cs.jsx)("p", {
                className: "GameInformationDescription GameInformationDescriptionBelow",
                children: Ij.description
              }), null !== Nd && (0, Cs.jsx)(as, {
                eventName: Nd,
                children: aj && !ej && (0, Cs.jsx)(Fs.Suspense, {
                  fallback: null,
                  children: (0, Cs.jsx)(aj, {
                    gameNameWithVariation: xj.gameNameWithVariation,
                    inEventPanel: !0
                  })
                })
              }), aj && null === Nd && !ej && (0, Cs.jsx)(Fs.Suspense, {
                fallback: null,
                children: (0, Cs.jsx)(aj, {
                  gameNameWithVariation: xj.gameNameWithVariation,
                  inEventPanel: !1
                })
              })]
            }), gd && (0, Cs.jsx)("div", {
              className: "GameInformationBottom",
              children: (0, Cs.jsxs)("section", {
                className: "LobbyCollection",
                children: [(0, Cs.jsxs)("div", {
                  className: Ls()("LobbyCollectionHeader", {
                    SandboxWorldsLobbyCollectionHeader: !0 === Ij.showWorldsInsteadOfCustomLobbies
                  }),
                  children: [!0 === Ij.showWorldsInsteadOfCustomLobbies && (0, Cs.jsxs)("h2", {
                    className: "LobbyCollectionTitle",
                    children: [(0, Cs.jsx)(ns.e, {
                      name: "planet-ringed",
                      kit: "duotone"
                    }), (0, Cs.jsxs)("div", {
                      className: "LobbyCollectionTitleText",
                      children: [(0, Cs.jsx)("div", {
                        className: "LobbyCollectionTitleTextBackground"
                      }), zs("game:worlds")]
                    })]
                  }), !1 === Ij.showWorldsInsteadOfCustomLobbies && (0, Cs.jsxs)("h2", {
                    className: "LobbyCollectionTitle",
                    children: [(0, Cs.jsx)(ns.e, {
                      name: "joystick"
                    }), (0, Cs.jsxs)("div", {
                      className: "LobbyCollectionTitleText",
                      children: [(0, Cs.jsx)("div", {
                        className: "LobbyCollectionTitleTextBackground"
                      }), zs("homePage:customLobbies")]
                    })]
                  }), (0, Cs.jsx)(Ks.Z, {
                    onClick: () => {
                      fd("explore")
                    },
                    active: "explore" === xd,
                    children: zs("general:explore")
                  }), (0, Cs.jsx)(Ks.Z, {
                    onClick: () => {
                      fd("favourite")
                    },
                    active: "favourite" === xd,
                    children: zs("homePage:favouriteLobbies")
                  }), (0, Cs.jsx)(Ks.Z, {
                    onClick: () => {
                      fd("owned")
                    },
                    active: "owned" === xd,
                    children: zs("homePage:ownedLobbies")
                  })]
                }), (0, Cs.jsxs)("div", {
                  className: "CustomLobbyList",
                  children: [(0, Cs.jsxs)("div", {
                    className: "CustomLobbyListInner",
                    children: [(0, Cs.jsx)(uj.d, {
                      label: "Create",
                      onClick: () => {
                        fj.NotificationProvider.showCustomPopup({
                          body: ss => (0, Cs.jsx)(Jj.CreateCustomLobby, {
                            gameNameWithVariation: xj.gameNameWithVariation,
                            close: ss
                          }),
                          middleScreenPopupClassName: "CreateCustomLobbyPopup"
                        })
                      }
                    }), !0 === tj && (0, Cs.jsx)(uj.h, {}), !1 === tj && (0, Cs.jsx)(Sj, {
                      customLobbies: Dj,
                      favouriteLobbies: jd,
                      toggleLikeLobby: Od,
                      showReport: Ms.featureFlags.useSocialFeatures && "owned" !== xd
                    })]
                  }), ed]
                })]
              })
            })]
          }), !gd && ed]
        })
      })
    }

    function Qj(ss) {
      let {
        variation: ds,
        isSelected: xs,
        children: fs
      } = ss;
      const rs = Kj.d[ds],
        qs = (0, Gs.m)(ds, (0, Gs.q)(rs)),
        Ns = (0, Bs.d)(qs),
        Ks = (0, Ys.f)([(0, Gs.i)(ds, (0, Gs.d)(rs))]);
      return (0, Cs.jsxs)(jj.LinkPreserveSearch, {
        to: (0, os.z)(ds),
        replace: !0,
        className: Ls()("GameInformationVariation", Xs.m, {
          SelectedGameInformationVariation: xs
        }),
        onClick: ss => {
          if (!(0, xj.d)(ss)) return;
          const xs = (0, Os.l)(ds);
          Es.i.setItem(xs, ds)
        },
        onMouseEnter: Ks.start,
        onMouseLeave: Ks.cancel,
        onFocus: Ks.start,
        onBlur: Ks.cancel,
        style: (0, Xs.i)(Ns),
        children: [(0, Cs.jsx)(Xs.e, {
          image: Ns
        }), fs]
      })
    }
  },
  8261: (ss, ds, xs) => {
    xs.d(ds, {
      b: () => Os
    });
    var fs = xs(66),
      Bs = xs(1774),
      Gs = xs(1831),
      Ys = xs(2699),
      Xs = xs(1331),
      rs = xs(1787),
      Es = xs(1646),
      qs = xs(1676),
      Ns = xs(1311),
      Ks = xs.n(Ns),
      ws = xs(8256),
      Ls = xs(1518);

    function Vs(ss) {
      let {
        info: ds,
        className: xs
      } = ss;
      const {
        statusText: fs,
        rowText: Bs
      } = (0, ws.h)();
      return (0, Ls.jsxs)("div", {
        className: Ks()("GameApprovalInfoDetails", xs),
        children: [(0, Ls.jsxs)("div", {
          className: Ks()("GameApprovalInfoSummary", ds.overallPassed ? "Passed" : "Failed"),
          children: [(0, Ls.jsx)(qs.e, {
            name: ds.overallPassed ? "circle-check" : "circle-xmark"
          }), (0, Ls.jsx)("span", {
            children: fs(ds.status)
          })]
        }), ds.rows.length > 0 && (0, Ls.jsx)("div", {
          className: "GameApprovalInfoRows",
          children: ds.rows.map((ss => {
            const {
              label: ds,
              value: xs
            } = Bs(ss);
            return (0, Ls.jsxs)("div", {
              className: Ks()("GameApprovalInfoRow", ss.passed ? "Passed" : "Failed"),
              children: [(0, Ls.jsx)(qs.e, {
                name: ss.passed ? "check" : "xmark"
              }), (0, Ls.jsxs)("div", {
                className: "GameApprovalInfoRowText",
                children: [(0, Ls.jsx)("div", {
                  className: "GameApprovalInfoRowLabel",
                  children: ds
                }), null !== xs && (0, Ls.jsx)("div", {
                  className: "GameApprovalInfoRowValue",
                  children: xs
                })]
              })]
            }, ss.kind)
          }))
        })]
      })
    }
    var Fs = xs(1418),
      is = xs(1636);

    function Os(ss) {
      is.NotificationProvider.showCustomPopup({
        body: () => (0, Ls.jsx)(ps, {
          ...ss
        }),
        middleScreenPopupClassName: "ApprovalInfoPopup",
        onClose: () => {},
        unlockPointerKey: "approvalInfoPopup"
      })
    }

    function ps(ss) {
      let {
        schematicId: ds,
        canOverride: xs,
        onApprovalChanged: Ns
      } = ss;
      const {
        t: Ks
      } = (0, Fs.I)(), {
        userContext: ws
      } = (0, Xs.d)(), is = (0, Ys.c)(), [Os, ps] = (0, fs.useState)(null), [us, gs] = (0, fs.useState)(null), [es, Rs] = (0, fs.useState)(!1), Ss = (0, fs.useCallback)((() => {
        gs(null), Gs.b.getGameApprovalInfo(ws, ds).then((ss => {
          is.current && ps(ss)
        })).catch((ss => {
          console.error("Failed to get game approval info", ss), is.current && gs(Ks("studio:approvalLoadFailed"))
        }))
      }), [ws, ds, is, Ks]);
      (0, fs.useEffect)((() => {
        Ss()
      }), [Ss]);
      const bs = ss => {
        es || (Rs(!0), Gs.b.setGameApproval(ws, ds, ss).then((() => {
          null === Ns || void 0 === Ns || Ns(), is.current && Ss()
        })).catch((ss => {
          console.error("Failed to set game approval", ss)
        })).finally((() => {
          is.current && Rs(!1)
        })))
      };
      return (0, Ls.jsxs)("div", {
        className: "ApprovalInfoPopupBody",
        children: [(0, Ls.jsx)("h1", {
          className: "ApprovalInfoPopupTitle",
          children: Ks("studio:approvalTitle")
        }), !Os && !us && (0, Ls.jsx)("div", {
          className: "ApprovalInfoPopupLoader",
          children: (0, Ls.jsx)(rs.d, {})
        }), us && (0, Ls.jsx)("div", {
          className: "ApprovalInfoPopupError",
          children: us
        }), Os && (0, Ls.jsxs)(Ls.Fragment, {
          children: [(0, Ls.jsx)(Vs, {
            info: Os
          }), xs && (0, Ls.jsxs)("div", {
            className: "ApprovalInfoPopupActions",
            children: [!0 !== Os.manualOverride && (0, Ls.jsx)(Es.e, {
              tooltipInner: (0, Ls.jsx)("div", {
                children: Ks("studio:approvalApproveTooltip")
              }),
              children: (0, Ls.jsxs)(Bs.l, {
                className: "ApprovalInfoPopupActionButton",
                onClick: () => {
                  bs(!0)
                },
                disabled: es,
                children: [(0, Ls.jsx)(qs.e, {
                  name: "check"
                }), " ", Ks("studio:approvalApprove")]
              })
            }), !1 !== Os.manualOverride && (0, Ls.jsx)(Es.e, {
              tooltipInner: (0, Ls.jsx)("div", {
                children: Ks("studio:approvalDenyTooltip")
              }),
              children: (0, Ls.jsxs)(Bs.Q, {
                className: "ApprovalInfoPopupActionButton",
                onClick: () => {
                  bs(!1)
                },
                disabled: es,
                children: [(0, Ls.jsx)(qs.e, {
                  name: "xmark"
                }), " ", Ks("studio:approvalDeny")]
              })
            }), null !== Os.manualOverride && (0, Ls.jsx)(Es.e, {
              tooltipInner: (0, Ls.jsx)("div", {
                children: Ks("studio:approvalClearOverrideTooltip")
              }),
              children: (0, Ls.jsxs)(Bs.e, {
                className: "ApprovalInfoPopupActionButton",
                onClick: () => {
                  bs(null)
                },
                disabled: es,
                children: [(0, Ls.jsx)(qs.e, {
                  name: "arrows-rotate"
                }), " ", Ks("studio:approvalClearOverride")]
              })
            })]
          })]
        })]
      })
    }
  },
  8256: (ss, ds, xs) => {
    xs.d(ds, {
      e: () => Xs,
      h: () => Ys
    });
    var fs = xs(456),
      Bs = xs(1418);
    const Gs = {
      manuallyApproved: "studio:approvalStatusManuallyApproved",
      manuallyAndAutoApproved: "studio:approvalStatusManuallyAndAutoApproved",
      manuallyDenied: "studio:approvalStatusManuallyDenied",
      autoApproved: "studio:approvalStatusAutoApproved",
      notApproved: "studio:approvalStatusNotApproved",
      notIndexed: "studio:approvalStatusNotIndexed"
    };

    function Ys() {
      const {
        t: ss,
        selectedLanguage: ds
      } = (0, Bs.I)();
      return {
        statusText: ds => ss(Gs[ds]),
        rowText: xs => {
          const Gs = (ss, xs) => (0, fs.tb)((0, Bs.q)(ds.code, ss), 0, xs),
            Ys = (ds, xs) => null === xs ? ds : ss("studio:approvalWithMinDays", {
              value: ds,
              days: xs
            });
          switch (xs.kind) {
            case "ownerAccountAge": {
              const ds = xs.ownerIsLoggedIn ? "studio:approvalAccountAgeLoggedIn" : "studio:approvalAccountAgeNotLoggedIn";
              return {
                label: ss("studio:approvalAccountAgeLabel"),
                value: Ys(ss(ds, {
                  age: Gs(ds, xs.accountAgeMs)
                }), xs.minAccountAgeDays)
              }
            }
            case "sinceUnbannedOrUnmuted":
              return {
                label: ss("studio:approvalSinceUnbannedLabel"), value: Ys(Gs("studio:approvalSinceUnbannedLabel", xs.sinceMs), xs.minDays)
              };
            case "reportHold": {
              const {
                detail: ds
              } = xs;
              if (null === ds) return {
                label: ss("studio:approvalUnderInvestigation"),
                value: null
              };
              const fs = ds.weightedReporters.toFixed(1),
                Bs = ds.threshold.toFixed(1),
                Ys = ss("studio:approvalReportHoldLabel", {
                  hours: ds.windowHours
                });
              if (null === ds.heldUntil) return {
                label: Ys,
                value: ss("studio:approvalReportHoldValue", {
                  weightedReporters: fs,
                  threshold: Bs
                })
              };
              const Xs = "studio:approvalReportHoldValueHeld";
              return {
                label: Ys,
                value: ss(Xs, {
                  weightedReporters: fs,
                  threshold: Bs,
                  time: Gs(Xs, ds.heldUntil - Date.now())
                })
              }
            }
          }
        }
      }
    }

    function Xs(ss) {
      return null === ss.manualOverride && ss.rows.some((ss => "reportHold" === ss.kind && !ss.passed))
    }
  },
  36753: (ss, ds, xs) => {
    xs.d(ds, {
      b: () => Gs
    });
    var fs = xs(66),
      Bs = xs(5313);

    function Gs() {
      const [ss, ds] = (0, fs.useState)(!1);
      return (0, fs.useLayoutEffect)((() => {
        let ss = !0;
        return (0, Bs.g)().then((() => {
          ss && ds(!0)
        })), () => {
          ss = !1
        }
      }), []), ss
    }
  },
  10992: (ss, ds, xs) => {
    xs.d(ds, {
      b: () => Fs,
      c: () => is
    });
    var fs = xs(724),
      Bs = xs(856),
      Gs = xs(755),
      Ys = xs(1294),
      Xs = xs(439),
      rs = xs(2367),
      Es = xs(3737),
      qs = xs(1831),
      Ns = xs(1636),
      Ks = xs(1339),
      ws = xs(10988),
      Ls = xs(1852),
      Vs = xs(1877);

    function Fs(ss, ds) {
      const xs = !0 === ds.debugResult.gameRefused,
        Gs = xs || ds.code === fs.i.REQUEST_TO_MATCHMAKING ? (0, ws.p)(ds.message) : null;
      if (null !== Gs) return gs(ss, ss((0, ws.u)(Gs)), ss(ws.t[Gs])), !0;
      if (xs) return async function(ss) {
        const {
          gameNameWithVariation: ds,
          lobbyName: xs,
          shownLobbyName: fs
        } = rs.gameBridge.latest("connectedGame"), Bs = "classic" === ds && (0, Xs.z)(xs) ? fs : await (0, Es.g)(ss, ds, xs);
        return "" !== Bs ? ss("general:cantJoinGame", {
          game: Bs
        }) : ss("general:cantJoinThisGame")
      }(ss).then((xs => {
        gs(ss, xs, ds.message)
      })), !0;
      const {
        joinFailure: Ys
      } = ds.debugResult, qs = "refused" === (null === Ys || void 0 === Ys ? void 0 : Ys.at) ? Ys.code : null;
      return qs === Bs.d.reviewLobbyEmpty.code ? (gs(ss, ss("general:cantJoinThisGame"), Bs.d.reviewLobbyEmpty.text), !0) : qs === Bs.d.schematicNotPublished.code ? (async function(ss, ds) {
        const xs = Os(),
          fs = await us(xs);
        if (null === fs || fs.gamePublished || !await async function(ss) {
            const ds = await Ks.userContextManager.getCurrentUserContext();
            return !ds.playerHasRank("developer") || ds.getPlayerName() === ss.owner.name
          }(fs)) return void gs(ss, ss("general:cantJoinThisGame"), ds);
        await ps(ss, "rocket-launch", ss("studio:gameNotPublishedTitle", {
          game: fs.name
        }), ss("studio:publishInStudio"), xs)
      }(ss, ds.message), !0) : (qs === Bs.d.schematicBanned.code || qs === Bs.d.customGameTakenDown.code) && (us(Os()).then((ds => {
        is(ss, ds)
      })), !0)
    }

    function is(ss, ds) {
      !0 !== (null === ds || void 0 === ds ? void 0 : ds.takenDown) ? gs(ss, ss("general:cantJoinThisGame"), Bs.d.customGameTakenDown.text) : ps(ss, "lock", ss("studio:gameTakenDownTitle", {
        game: ds.name
      }), ss("studio:viewInStudio"), ds.schematicId)
    }

    function Os() {
      return (0, Gs.n)(rs.gameBridge.latest("connectedGame").gameNameWithVariation)
    }
    async function ps(ss, ds, xs, fs, Bs) {
      !0 === await Ns.NotificationProvider.showPromptPopup({
        icon: ds,
        title: xs,
        confirmText: fs,
        cancelText: ss("general:cancel")
      }).getResult() && (0, Ls.navigatePreserveSearch)((0, Vs.p)((0, Ys.d)(Bs), "manage"))
    }
    async function us(ss) {
      try {
        return await qs.b.getGame(await Ks.userContextManager.getCurrentUserContext(), ss, !0)
      } catch (ds) {
        return (0, qs.f)(ds) || console.error(`Failed to get game ${ss}`, ds), null
      }
    }

    function gs(ss, ds, xs) {
      Ns.NotificationProvider.showPromptPopup({
        icon: "lock",
        title: ds,
        subtitle: xs,
        confirmText: ss("general:ok"),
        cancelText: ""
      })
    }
  },
  10988: (ss, ds, xs) => {
    xs.d(ds, {
      e: () => Gs,
      g: () => rs,
      i: () => Ys,
      m: () => qs,
      p: () => Ns,
      t: () => ws,
      u: () => Ks
    });
    var fs = xs(856),
      Bs = xs(6034);

    function Gs(ss) {
      return Ys(ss) === fs.d.gameOrPluginOnPlayerAuthRejected.code
    }

    function Ys(ss) {
      return "object" === typeof ss && null !== ss ? ss.code : void 0
    }
    const Xs = new Set([fs.d.failedConnectionArgs.code, fs.d.failedConnectionArgs2.code, fs.d.failedConnectionArgs4.code, fs.d.failedConnectionArgs5.code]);

    function rs(ss) {
      return "refused" === (null === ss || void 0 === ss ? void 0 : ss.at) && Xs.has(ss.code)
    }
    let Es = 0;

    function qs() {
      return Es++, 1 === Es ? "general:joinNotVerified" : "general:joinNotVerifiedAgain"
    }

    function Ns(ss) {
      var ds;
      return null !== (ds = Object.keys(Bs.b).find((ds => Bs.b[ds] === ss))) && void 0 !== ds ? ds : null
    }

    function Ks(ss) {
      return "notWhitelisted" === ss ? "customLobby:cantJoinNotWhitelistedTitle" : "customLobby:cantJoinWorld"
    }
    const ws = {
      private: "customLobby:cantJoinPrivate",
      notWhitelisted: "customLobby:cantJoinNotWhitelisted",
      banned: "customLobby:cantJoinBanned",
      adminLocked: "customLobby:cantJoinAdminLocked"
    }
  },
  39345: (ss, ds, xs) => {
    xs.d(ds, {
      c: () => Bs,
      g: () => fs
    });
    const fs = "skyblockSkills",
      Bs = "skills_test_gym"
  }
};
Object.freeze(modules);
for (const ss in modules) Object.freeze(modules[ss]);