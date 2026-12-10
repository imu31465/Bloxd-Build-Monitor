export const id = 156;
export const ids = [156];
export const modules = {
  39971: (ff, tf, If) => {
    If.r(tf), If.d(tf, {
      default: () => it
    });
    var bf = If(440),
      ef = If(4680),
      Lf = If(4649),
      nf = If(4700),
      Ef = If(5861),
      af = If(1379),
      df = If(36),
      sf = If(2142),
      Df = If(1651),
      zf = If(1768),
      uf = If(1293),
      Xf = If.n(uf),
      of = If(2061),
      Cf = If(77),
      wf = If(88),
      Uf = If(2819),
      Jf = If(111),
      rf = If(1954),
      Tf = If(1299),
      Of = If(5719),
      kf = If(6308),
      Kf = If(4283),
      lf = If(2373),
      Bf = If(5833),
      Qf = If(2155),
      Yf = If(1827),
      Af = If(4520),
      Sf = If(3746),
      Vf = If(1776),
      jf = If(4472),
      Rf = If(4573),
      Pf = If(1474);
    const yf = 15e3,
      mf = 2500;

    function hf(ff) {
      var tf;
      let {
        eventName: If,
        children: bf
      } = ff;
      const {
        t: ef
      } = (0, af.B)(), Lf = Qf.h[If], [nf, Ef] = (0, Cf.useState)((() => Date.now() >= Lf.endsAt.getTime())), [df, sf] = (0, Cf.useState)("overall"), Df = function(ff, tf) {
        const {
          userContext: If,
          isUserContextUpdating: bf
        } = (0, Tf.c)(), ef = `${ff}:${tf}`, [Lf, nf] = (0, Cf.useState)({
          requestKey: ef,
          leaderboard: {
            status: "loading"
          }
        });
        return (0, Cf.useEffect)((() => {
          if (bf) return;
          let Lf, Ef = !1;
          const af = async () => {
            if ("visible" === document.visibilityState) try {
              const bf = await Yf.d.getGameEventLeaderboard(If, {
                event: ff,
                scope: tf
              });
              Ef || nf({
                requestKey: ef,
                leaderboard: {
                  status: "loaded",
                  leaderboard: bf
                }
              })
            } catch {
              Ef || nf((ff => ff.requestKey === ef && "loaded" === ff.leaderboard.status ? ff : {
                requestKey: ef,
                leaderboard: {
                  status: "unavailable"
                }
              }))
            }
            Ef || (Lf = setTimeout(af, yf))
          };
          return af(), () => {
            Ef = !0, clearTimeout(Lf)
          }
        }), [ff, tf, ef, If, bf]), Lf.requestKey === ef ? Lf.leaderboard : {
          status: "loading"
        }
      }(If, df), zf = function(ff) {
        const tf = (0, Cf.useRef)(null),
          If = (0, Cf.useRef)(0),
          bf = (0, Cf.useRef)(),
          [ef, Lf] = (0, Cf.useState)({});
        return (0, Cf.useEffect)((() => {
          const ef = null === ff || void 0 === ff ? void 0 : ff.entries;
          if (!ef) return;
          const nf = new Map(ef.map((ff => [ff.player.name, ff.value]))),
            Ef = tf.current;
          if (tf.current = nf, null === Ef) return;
          const af = {};
          for (const [ff, tf] of nf) {
            const bf = Ef.get(ff);
            void 0 !== bf && tf > bf && (af[ff] = {
              amount: tf - bf,
              key: If.current++
            })
          }
          0 !== Object.keys(af).length && (Lf(af), clearTimeout(bf.current), bf.current = setTimeout((() => {
            Lf({})
          }), mf))
        }), [ff]), (0, Cf.useEffect)((() => () => {
          clearTimeout(bf.current)
        }), []), ef
      }("loaded" === Df.status ? Df.leaderboard : null), uf = function(ff) {
        const [tf, If] = (0, Cf.useState)(null), bf = "loaded" === ff.status ? ff.leaderboard.goalProgress : void 0;
        return (0, Cf.useEffect)((() => {
          bf && If(bf)
        }), [bf]), tf
      }(Df), of = Sf.e[`profileEffect_${Lf.prizePack}`], wf = of ? null : (0, Af.e)(Lf.prizePack);
      if (nf) return null;
      const Uf = "loaded" === Df.status ? Df.leaderboard : null,
        Jf = null !== (tf = null === Uf || void 0 === Uf ? void 0 : Uf.entries) && void 0 !== tf ? tf : null,
        rf = null !== Uf && void 0 !== Uf && Uf.own && null !== Jf && !Jf.some((ff => ff.isOwn)) ? Uf.own : null;
      return (0, Pf.jsx)("section", {
        className: "GameEventPanel AnimFadeIn",
        children: (0, Pf.jsxs)("div", {
          className: "GameEventPanelCard",
          children: [(0, Pf.jsxs)("div", {
            className: "GameEventPanelInfo",
            children: [(0, Pf.jsxs)("div", {
              className: "GameEventPanelStatus",
              children: [(0, Pf.jsxs)("span", {
                className: "GameEventPanelLive",
                children: [(0, Pf.jsx)("span", {
                  className: "GameEventPanelLiveDot"
                }), ef("gameEvents:live")]
              }), (0, Pf.jsxs)("span", {
                className: "GameEventPanelEndsIn",
                children: [ef("gameEvents:endsIn"), (0, Pf.jsx)(Kf.b, {
                  toTime: Lf.endsAt,
                  onReachEndOfCountdown: () => {
                    Ef(!0)
                  }
                })]
              })]
            }), (0, Pf.jsx)("h2", {
              className: "GameEventPanelTitle",
              children: ef(Lf.titleKey)
            }), (0, Pf.jsxs)("div", {
              className: "GameEventPanelPrize",
              children: [(0, Pf.jsxs)("div", {
                className: "GameEventPanelPrizeSummary",
                children: [(of || wf) && (0, Pf.jsxs)("div", {
                  className: "GameEventPanelPrizePreview",
                  children: [of && (0, Pf.jsx)(of, {}), wf && (0, Pf.jsx)("img", {
                    className: "GameEventPanelPrizeImage",
                    src: wf,
                    alt: ""
                  })]
                }), (0, Pf.jsxs)("div", {
                  className: "GameEventPanelPrizeText",
                  children: [(0, Pf.jsx)("div", {
                    className: "GameEventPanelPrizeLabel",
                    children: ef("gameEvents:prize")
                  }), (0, Pf.jsx)("div", {
                    className: "GameEventPanelPrizeName",
                    children: ef(Lf.prizeNameKey)
                  })]
                })]
              }), (0, Pf.jsx)(vf, {
                event: Lf,
                progress: uf
              })]
            })]
          }), (0, Pf.jsxs)("div", {
            className: "GameEventPanelLeaderboard",
            children: [(0, Pf.jsxs)("div", {
              className: "GameEventPanelLeaderboardHeader",
              children: [(0, Pf.jsx)("h3", {
                className: "GameEventPanelLeaderboardTitle",
                children: ef(Lf.leaderboard.titleKey)
              }), (0, Pf.jsx)(Rf.b, {
                ariaLabel: ef("gameEvents:leaderboardScope"),
                options: Qf.d.map((ff => ({
                  value: ff,
                  label: ef(`gameEvents:${ff}Scope`)
                }))),
                value: df,
                onChange: sf
              })]
            }), "loading" === Df.status && (0, Pf.jsx)("div", {
              className: "GameEventPanelLeaderboardLoader AnimFadeIn",
              children: (0, Pf.jsx)(Vf.d, {})
            }), ("unavailable" === Df.status || "loaded" === Df.status && null === Jf) && (0, Pf.jsx)("div", {
              className: "GameEventPanelLeaderboardMessage",
              children: ef("gameEvents:leaderboardUnavailable")
            }), null !== Jf && 0 === Jf.length && (0, Pf.jsx)("div", {
              className: "GameEventPanelLeaderboardMessage",
              children: ef("friends" === df ? "gameEvents:friendsLeaderboardEmpty" : "gameEvents:leaderboardEmpty")
            }), null !== Jf && Jf.length > 0 && (0, Pf.jsx)("ol", {
              className: "GameEventPanelRows",
              children: Jf.map((ff => {
                const tf = zf[ff.player.name];
                return (0, Pf.jsxs)("li", {
                  className: Xf()("GameEventPanelRow", {
                    GameEventPanelRowOwn: ff.isOwn,
                    GameEventPanelRowTop: ff.rank <= 3
                  }),
                  children: [(0, Pf.jsxs)("span", {
                    className: "GameEventPanelRank",
                    children: ["#", ff.rank]
                  }), (0, Pf.jsx)("div", {
                    className: "GameEventPanelPlayer",
                    children: (0, Pf.jsx)(jf.e, {
                      playerSocialPreview: {
                        ...ff.player,
                        location: {
                          status: "offline"
                        }
                      },
                      showLocation: !1
                    })
                  }), void 0 !== tf && (0, Pf.jsxs)("span", {
                    className: "GameEventPanelGain",
                    children: ["+", tf.amount.toLocaleString()]
                  }, tf.key), (0, Pf.jsx)("span", {
                    className: "GameEventPanelScore",
                    children: ff.value.toLocaleString()
                  })]
                }, ff.player.name)
              }))
            }), rf && (0, Pf.jsxs)("div", {
              className: "GameEventPanelRow GameEventPanelRowOwn GameEventPanelOwnRow",
              children: [(0, Pf.jsxs)("span", {
                className: "GameEventPanelRank",
                children: ["#", rf.rank.toLocaleString()]
              }), (0, Pf.jsx)("span", {
                className: "GameEventPanelPlayer",
                children: ef("gameEvents:yourPlace")
              }), (0, Pf.jsx)("span", {
                className: "GameEventPanelScore",
                children: rf.value.toLocaleString()
              })]
            })]
          }), bf]
        })
      })
    }

    function vf(ff) {
      let {
        event: tf,
        progress: If
      } = ff;
      const {
        t: bf
      } = (0, af.B)(), ef = null !== If && tf.prizeGoals.some(((ff, tf) => If[tf] >= ff.target));
      let Lf = 1 === tf.prizeGoals.length ? "gameEvents:goalHeading" : "gameEvents:goalsHeading";
      return ef && (Lf = "gameEvents:prizeEarned"), (0, Pf.jsxs)("div", {
        className: "GameEventPanelGoals",
        children: [(0, Pf.jsx)("div", {
          className: "GameEventPanelGoalsHeading",
          children: bf(Lf)
        }), (0, Pf.jsx)("div", {
          className: "GameEventPanelGoalRow",
          children: tf.prizeGoals.map(((ff, tf) => {
            const ef = null === If ? null : Math.min(If[tf], ff.target);
            return (0, Pf.jsxs)(Cf.Fragment, {
              children: [tf > 0 && (0, Pf.jsx)("div", {
                className: "GameEventPanelGoalsOr",
                children: bf("gameEvents:goalsOr")
              }), (0, Pf.jsxs)("div", {
                className: Xf()("GameEventPanelGoal", {
                  GameEventPanelGoalDone: ef === ff.target
                }),
                children: [(0, Pf.jsx)("span", {
                  className: "GameEventPanelGoalLabel",
                  children: bf(ff.labelKey)
                }), (0, Pf.jsxs)("div", {
                  className: "GameEventPanelGoalBar",
                  children: [(0, Pf.jsx)("div", {
                    className: "GameEventPanelGoalBarFill",
                    style: {
                      width: (null !== ef && void 0 !== ef ? ef : 0) / ff.target * 100 + "%"
                    }
                  }), null !== ef && (0, Pf.jsxs)("span", {
                    className: "GameEventPanelGoalCount",
                    children: [ef.toLocaleString(), " / ", ff.target.toLocaleString()]
                  })]
                })]
              })]
            }, ff.board)
          }))
        })]
      })
    }
    var Nf = If(1879),
      Gf = If(1941),
      Zf = If(1286),
      xf = If(1207),
      Mf = If(5823);

    function Wf(ff) {
      let {
        gameNameWithVariation: tf
      } = ff;
      const If = (0, Nf.G)(tf),
        [bf, ef] = (0, Cf.useState)(null);
      if ((0, Cf.useEffect)((() => {
          if (!If) return;
          let ff = !0;
          return (0, Gf.h)(If).then((tf => {
            ff && ef(tf)
          })).catch((ff => {
            console.error(`Failed to load the page copy for ${If.name}`, ff)
          })), () => {
            ff = !1
          }
        }), [If]), !If || !bf || bf.name !== If.name) return null;
      const Lf = (0, Gf.f)(bf),
        nf = new Set((0, Zf.d)((0, xf.o)()).map((ff => (0, Nf.A)(ff)))),
        Ef = bf.similarGames.filter((ff => nf.has((0, Nf.A)(ff))));
      return (0, Pf.jsx)("div", {
        className: "GamePageContent",
        children: (0, Pf.jsxs)("div", {
          className: "GamePageContentColumns",
          children: [(0, Pf.jsxs)("section", {
            className: "GamePageContentSection",
            children: [(0, Pf.jsx)("h2", {
              children: Lf.whatIs
            }), bf.whatIs.map((ff => (0, Pf.jsx)("p", {
              children: ff
            }, ff)))]
          }), (0, Pf.jsxs)("section", {
            className: "GamePageContentSection",
            children: [(0, Pf.jsx)("h2", {
              children: Lf.howToPlay
            }), bf.howToPlay.map((ff => (0, Pf.jsx)("p", {
              children: ff
            }, ff)))]
          }), (0, Pf.jsxs)("section", {
            className: "GamePageContentSection",
            children: [(0, Pf.jsx)("h2", {
              children: Lf.features
            }), (0, Pf.jsx)("ul", {
              children: bf.features.map((ff => (0, Pf.jsx)("li", {
                children: ff
              }, ff)))
            })]
          }), (0, Pf.jsxs)("aside", {
            className: "GamePageContentSection",
            children: [(0, Pf.jsx)("h2", {
              children: Lf.tips
            }), (0, Pf.jsx)("ul", {
              children: bf.tips.map((ff => (0, Pf.jsx)("li", {
                children: ff
              }, ff)))
            })]
          }), (0, Pf.jsxs)("section", {
            className: "GamePageContentSection GamePageContentFaq",
            children: [(0, Pf.jsx)("h2", {
              children: Lf.faq
            }), bf.faq.map((ff => {
              let {
                question: tf,
                answer: If
              } = ff;
              return (0, Pf.jsxs)("div", {
                className: "GamePageContentFaqItem",
                children: [(0, Pf.jsx)("h3", {
                  children: tf
                }), (0, Pf.jsx)("p", {
                  children: If
                })]
              }, tf)
            }))]
          }), Ef.length > 0 && (0, Pf.jsxs)("nav", {
            className: "GamePageContentSection GamePageContentSimilarGamesSection",
            children: [(0, Pf.jsx)("h2", {
              children: Lf.similarGames
            }), (0, Pf.jsx)("ul", {
              className: "GamePageContentSimilarGames",
              children: Ef.map((ff => (0, Pf.jsx)("li", {
                children: (0, Pf.jsx)(Mf.e, {
                  source: {
                    type: "game",
                    gameNameWithVariation: ff
                  },
                  entrySource: "other",
                  gameWidth: "100%",
                  useLongRatio: !0
                })
              }, ff)))
            })]
          })]
        })
      })
    }
    var qf = If(1686),
      gf = If(99),
      pf = If(1303),
      Ff = If(37479),
      Hf = If(2017),
      ft = If(1853),
      tt = If(1845),
      It = If(1952),
      bt = If(1784),
      et = If(1641),
      Lt = If(2793),
      nt = If(753),
      Et = If(743),
      dt = If(452),
      ct = If(1273),
      st = If(1873),
      Dt = If(1189),
      zt = If(1187),
      ut = If(22),
      Xt = If(4172),
      ot = If(120),
      Ct = If(4153),
      wt = If(429),
      Ut = If(8617),
      Jt = If(2728);

    function rt(ff) {
      let {
        preview: tf,
        isBroken: If
      } = ff;
      const bf = null === tf ? null : (0, Lf.f)(tf, "small"),
        nf = (0, ef.f)(null !== bf && void 0 !== bf ? bf : Lf.u);
      return null === tf ? (0, Pf.jsx)("div", {
        className: Xf()("FeaturedGamesPopupSlotThumbnail FeaturedGamesPopupSlotThumbnailEmpty", {
          FeaturedGamesPopupSlotThumbnailBroken: If
        }),
        children: (0, Pf.jsx)(qf.b, {
          name: If ? "triangle-exclamation" : "star"
        })
      }) : (0, Pf.jsx)("div", {
        className: Xf()("FeaturedGamesPopupSlotThumbnail", Ef.g),
        style: (0, Ef.e)(nf),
        role: "img",
        "aria-label": tf.name,
        children: (0, Pf.jsx)(Ef.b, {
          image: nf
        })
      })
    }

    function Tt(ff) {
      let {
        schematicId: tf,
        gameName: If
      } = ff;
      const {
        userContext: ef
      } = (0, Tf.c)(), Lf = (0, Jt.b)(), [nf, Ef] = (0, Cf.useState)(null), [af, df] = (0, Cf.useState)(null), [sf, Df] = (0, Cf.useState)(!1), uf = (0, Cf.useCallback)((() => {
        df(null), Yf.d.getFeaturedGames(ef).then((ff => {
          Lf.current && Ef(ff.slots)
        })).catch((ff => {
          console.error("Failed to get featured games", ff), Lf.current && df("Failed to load featured games")
        }))
      }), [ef, Lf]);
      (0, Cf.useEffect)((() => {
        uf()
      }), [uf]);
      const Xf = (ff, tf) => {
        sf || (Df(!0), Yf.d.setFeaturedGame(ef, ff, tf).then((() => {
          Lf.current && uf()
        })).catch((ff => {
          console.error("Failed to set featured game", ff), Lf.current && df("Failed to update the featured slot")
        })).finally((() => {
          Lf.current && Df(!1)
        })))
      };
      return (0, Pf.jsxs)("div", {
        className: "FeaturedGamesPopupBody",
        children: [(0, Pf.jsx)("h1", {
          className: "FeaturedGamesPopupTitle",
          children: "Featured Games"
        }), !nf && !af && (0, Pf.jsx)("div", {
          className: "FeaturedGamesPopupLoader",
          children: (0, Pf.jsx)(Vf.d, {})
        }), af && (0, Pf.jsx)("div", {
          className: "FeaturedGamesPopupError",
          children: af
        }), nf && (0, Pf.jsxs)(Pf.Fragment, {
          children: [(0, Pf.jsx)("div", {
            className: "FeaturedGamesPopupSlots",
            children: nf.map((ff => {
              const If = ff.schematicId === tf,
                ef = null === ff.schematicId,
                {
                  categoryGroup: Lf
                } = bf.T[ff.slotId];
              return (0, Pf.jsxs)("div", {
                className: "FeaturedGamesPopupSlot",
                children: [(0, Pf.jsx)(rt, {
                  preview: ff.preview,
                  isBroken: !ef
                }), (0, Pf.jsxs)("div", {
                  className: "FeaturedGamesPopupSlotText",
                  children: [(0, Pf.jsxs)("div", {
                    className: "FeaturedGamesPopupSlotLabel",
                    children: [(0, bf.sb)(Lf), " \xb7 position", " ", (0, bf.X)(ff.slotId, bf.Tb) + 1, " of", " ", (0, bf.Rb)(Lf, bf.Tb)]
                  }), ef && (0, Pf.jsx)("div", {
                    className: "FeaturedGamesPopupSlotEmpty",
                    children: "Empty"
                  }), !ef && null !== ff.preview && (0, Pf.jsx)("div", {
                    className: "FeaturedGamesPopupSlotGame",
                    children: ff.preview.name
                  }), !ef && null === ff.preview && (0, Pf.jsxs)("div", {
                    className: "FeaturedGamesPopupSlotMissing",
                    children: [(0, Pf.jsx)(qf.b, {
                      name: "triangle-exclamation"
                    }), " Pinned game is no longer published"]
                  })]
                }), (0, Pf.jsxs)("div", {
                  className: "FeaturedGamesPopupSlotActions",
                  children: [ef && (0, Pf.jsxs)(zf.y, {
                    className: "FeaturedGamesPopupSlotButton",
                    onClick: () => {
                      Xf(ff.slotId, tf)
                    },
                    disabled: sf,
                    children: [(0, Pf.jsx)(qf.b, {
                      name: "star"
                    }), " Feature here"]
                  }), !ef && !If && (0, Pf.jsxs)(zf.db, {
                    className: "FeaturedGamesPopupSlotButton",
                    onClick: () => {
                      Xf(ff.slotId, tf)
                    },
                    disabled: sf,
                    children: [(0, Pf.jsx)(qf.b, {
                      name: "star"
                    }), " Replace"]
                  }), !ef && (0, Pf.jsxs)(zf.V, {
                    className: "FeaturedGamesPopupSlotButton",
                    onClick: () => {
                      Xf(ff.slotId, null)
                    },
                    disabled: sf,
                    children: [(0, Pf.jsx)(qf.b, {
                      name: "xmark"
                    }), " Clear"]
                  })]
                })]
              }, ff.slotId)
            }))
          }), (0, Pf.jsx)("p", {
            className: "FeaturedGamesPopupHint",
            children: "A game leaves its slot once it ranks higher on its own."
          })]
        })]
      })
    }
    var Ot = If(6550),
      kt = If(6337),
      Kt = If(5750);
    const lt = 8,
      Bt = 12;

    function Qt(ff) {
      let {
        customLobbies: tf,
        favouriteLobbies: If,
        toggleLikeLobby: bf,
        showReport: ef
      } = ff;
      const [Lf, nf] = (0, Cf.useState)(lt);
      return (0, Cf.useEffect)((() => {
        if (Lf >= tf.length) return;
        let ff = !0;
        return (0, Kt.f)().then((() => {
          ff && nf(Lf + Bt)
        })), () => {
          ff = !1
        }
      }), [Lf, tf.length]), (0, Pf.jsx)(Pf.Fragment, {
        children: tf.slice(0, Lf).map((ff => (0, Pf.jsx)(kt.e, {
          customLobby: ff,
          favouriteLobbies: If,
          toggleLikeLobby: bf,
          showReport: ef
        }, ff.name)))
      })
    }
    var Yt = If(6343),
      At = If(6359),
      St = If(6324),
      Vt = If(5899),
      jt = If(6487),
      Rt = If(2814),
      Pt = If(1987);
    var yt = If(11495);
    var mt = If(402);
    const ht = {
      skyblock: [If(39980).c]
    };
    var vt = If(730);
    const Nt = {
      listedVariations: null,
      backgroundImage: Lf.u,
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

    function Gt(ff, tf) {
      const If = ot.h[ff.schematicId];
      return {
        listedVariations: [],
        backgroundImage: (0, Lf.f)(ff, "large"),
        badges: [],
        category: ff.gameCategory,
        title: void 0 !== (null === If || void 0 === If ? void 0 : If.title) ? tf(If.title) : ff.name,
        variationTitle: null,
        description: void 0 !== (null === If || void 0 === If ? void 0 : If.description) ? tf(If.description) : ff.description,
        ownerSocialPreviewWithoutLocation: "owner" in ff ? ff.owner : null,
        ccu: ff.ccu,
        favourites: ff.favourites,
        isFavourite: null,
        useRejoinLastLobbyButton: "persistWorld" in ff ? ff.persistWorld : null,
        showWorldsInsteadOfCustomLobbies: !1,
        canCreateCustomLobbies: !0,
        countdownInformation: null
      }
    }

    function Zt(ff) {
      var tf, If, bf;
      return null !== (tf = null !== (If = (0, mt.i)() ? function(ff) {
        for (const [tf, If] of Object.entries(ht)) {
          const bf = [tf, ...If.map((ff => (0, dt.Rb)(tf, ff)))];
          if (bf.includes(ff)) return bf
        }
        return null
      }(ff) : null) && void 0 !== If ? If : null === (bf = ot.e[ff]) || void 0 === bf ? void 0 : bf.listedVariations) && void 0 !== tf ? tf : null
    }
    const xt = (0, Ct.c)() ? (0, Cf.lazy)((() => Promise.all([If.e(281), If.e(313), If.e(280), If.e(293), If.e(263)]).then((() => If(52854))))) : null;

    function it() {
      const {
        gameNameWithVariation: ff
      } = (0, ft.x)();
      if ((0, Cf.useEffect)(Vt.r, []), ff && (0, nt.u)(ff)) return (0, Pf.jsx)(Mt, {
        urlId: ff
      }, ff);
      const tf = ff && (0, Et.l)(ff) ? ff : "firstParty";
      return (0, Pf.jsx)(qt, {}, tf)
    }

    function Mt(ff) {
      let {
        urlId: tf
      } = ff;
      const {
        t: If
      } = (0, af.B)(), {
        userContext: bf,
        isUserContextUpdating: ef
      } = (0, Tf.c)(), Lf = (0, Cf.useMemo)((() => (0, Hf.j)(tf)), [tf]);
      (0, Cf.useMemo)((() => {
        if (null === Lf) return;
        const ff = pf.userContextManager.peekCurrentUserContext();
        (null !== ff ? Yf.d.getGame(ff, Lf.schematicId) : pf.userContextManager.getCurrentUserContext().then((ff => Yf.d.getGame(ff, Lf.schematicId)))).catch((ff => {
          null === (0, Yf.i)(ff) && console.error(`Failed to get the custom game ${Lf.schematicId}`, ff), (0, Hf.h)(tf)
        }))
      }), [Lf, tf]);
      const [nf, Ef] = (0, Cf.useState)(null), df = (0, Ff.c)();
      (0, Cf.useEffect)((() => {
        if (null !== Lf || ef) return;
        let ff = !0;
        return Yf.d.getGameByUrlId(bf, tf).then((bf => {
          ff && (bf.takenDown ? Wt(If, bf) : Ef({
            urlId: tf,
            game: bf
          }))
        })).catch((bf => {
          const ef = null !== (0, Yf.i)(bf);
          ef || console.error(`Failed to find the custom game with urlId ${tf}`, bf), ff && (ef ? Wt(If, null) : (0, tt.navigateToHomePage)())
        })), () => {
          ff = !1
        }
      }), [tf, Lf, ef, bf, If]);
      const sf = null !== Lf && void 0 !== Lf ? Lf : (null === nf || void 0 === nf ? void 0 : nf.urlId) === tf ? nf.game : null;
      return null === sf ? (0, Pf.jsx)(Vf.d, {}) : df ? (0, Pf.jsx)(qt, {
        gameNameWithVariation: (0, Et.z)(sf.schematicId),
        knownCustomGame: sf
      }, sf.schematicId) : null
    }

    function Wt(ff, tf) {
      (0, tt.navigateToHomePage)(), (0, yt.h)(ff, tf)
    }

    function qt(ff) {
      var tf, If, nf, uf, Qf, Af, Sf, Vf;
      let {
        gameNameWithVariation: Rf,
        knownCustomGame: yf = null
      } = ff;
      const {
        t: mf
      } = (0, af.B)();
      (0, Xt.h)();
      const vf = (0, Xt.j)(),
        {
          userContext: Gf,
          isUserContextUpdating: Zf
        } = (0, Tf.c)(),
        xf = (0, St.d)(),
        Mf = (0, tt.useNavigatePreserveSearch)(),
        pf = (0, ft.x)(),
        Ff = (0, Cf.useMemo)((() => Rf ? {
          gameNameWithVariation: Rf
        } : pf), [Rf, pf]),
        Hf = (0, Dt.g)(Ff),
        bt = (0, Cf.useMemo)((() => {
          const ff = function(ff) {
            var tf, If;
            const bf = Zt(ff);
            if (!bf || 0 === bf.length || bf.includes(ff)) return ff;
            const ef = df.l.getItem((0, Uf.k)(ff));
            if (ef && bf.includes(ef)) return ef;
            return null !== (tf = null === (If = ot.e[ff]) || void 0 === If ? void 0 : If.defaultListedVariation) && void 0 !== tf ? tf : bf[0]
          }(Hf.gameNameWithVariation);
          return ff === Hf.gameNameWithVariation ? Hf : {
            ...Hf,
            gameNameWithVariation: ff
          }
        }), [Hf]);
      (0, Cf.useEffect)((() => {
        const ff = Hf.gameNameWithVariation;
        bt.gameNameWithVariation !== ff && ff !== (0, dt.Tb)(ff) && Mf((0, Nf.B)(bt.gameNameWithVariation), {
          replace: !0
        })
      }), [bt.gameNameWithVariation, Hf.gameNameWithVariation, Mf]);
      const nt = (0, Rt.o)({
        kind: "play",
        gameNameWithVariation: bt.gameNameWithVariation,
        lobbyName: null
      });
      var Ct;
      Ct = Hf.gameNameWithVariation, (0, Cf.useEffect)((() => (Pt.c.setViewingGame(Ct), () => {
        Pt.c.setViewingGame(null)
      })), [Ct]);
      const [Jt, rt] = (0, Cf.useState)(""), Kt = Cf.useRef(null), [lt, Bt] = (0, Cf.useState)(), Vt = (0, Et.l)(bt.gameNameWithVariation), yt = (0, Cf.useMemo)((() => Vt ? null : function(ff, tf, If) {
        var bf, ef;
        const nf = ot.e[ff];
        return (0, vt.D)(nf) ? null : {
          listedVariations: Zt(ff),
          backgroundImage: (0, Lf.m)(ff, (0, Lf.e)(nf)),
          badges: (0, sf.filterBadges)(nf.badges),
          category: nf.type,
          title: If(nf.title),
          variationTitle: nf.variationTitle ? If(nf.variationTitle) : null,
          description: If(nf.description),
          ownerSocialPreviewWithoutLocation: null,
          ccu: null !== tf ? null !== (bf = tf[ff]) && void 0 !== bf ? bf : 0 : null,
          favourites: null,
          isFavourite: null,
          useRejoinLastLobbyButton: nf.useRejoinLastLobbyButton,
          showWorldsInsteadOfCustomLobbies: nf.showWorldsInsteadOfCustomLobbies,
          canCreateCustomLobbies: null === (ef = nf.canCreateCustomLobbies) || void 0 === ef || ef,
          countdownInformation: (0, Uf.i)(ff)
        }
      }(bt.gameNameWithVariation, vf, mf)), [Vt, bt.gameNameWithVariation, vf, mf]), [mt, ht] = (0, Cf.useState)(!1), [it, Mt] = (0, Cf.useState)(null), [qt, pt] = (0, Cf.useState)((() => yf ? Gt(yf, mf) : Nt)), Ft = null !== yt && void 0 !== yt ? yt : qt, [Ht] = (0, Cf.useState)(Ft === Nt), fI = (0, ef.f)(Ft.backgroundImage, {
        keepPrevious: !0,
        decode: !0
      }), {
        recentlyPlayedPublicLobbies: tI,
        recentlyPlayedCustomLobbies: II
      } = (0, Cf.useMemo)((() => function(ff, tf, If, bf) {
        var ef;
        const Lf = ff => {
            const If = (0, Et.s)(ff),
              bf = tf.find((tf => "custom" === tf.type ? tf.schematicId === If : tf.gameNameWithVariation === ff));
            return bf ? [...bf.recentLobbies] : []
          },
          nf = (0, sf.getRecentGameNameWithVariationLobbiesKey)(ff),
          Ef = null !== (ef = df.l.getItem(nf)) && void 0 !== ef ? ef : [],
          af = [...Lf(ff), ...Ef],
          Df = [];
        for (const df of af)(0, wt.w)(df) && !Df.includes(df) && Df.push(df);
        let zf = af;
        if (If) {
          const ff = Lf("classic_worlds"),
            tf = af.filter((tf => !ff.includes(tf)));
          zf = [...ff, ...tf]
        }
        const uf = [],
          Xf = !1 === bf ? [] : zf;
        for (const df of Xf)(0, wt.w)(df) || uf.includes(df) || uf.push(df);
        return {
          recentlyPlayedPublicLobbies: Df,
          recentlyPlayedCustomLobbies: uf
        }
      }(bt.gameNameWithVariation, xf, Ft.showWorldsInsteadOfCustomLobbies, Ft.canCreateCustomLobbies)), [bt.gameNameWithVariation, xf, Ft.showWorldsInsteadOfCustomLobbies, Ft.canCreateCustomLobbies]), [bI, eI] = (0, Cf.useState)(!0), [LI, nI] = (0, Cf.useState)([]), [EI, aI] = (0, Cf.useState)(null), [dI, cI] = (0, Cf.useState)("explore"), sI = (0, Cf.useRef)(!1), DI = (0, Cf.useCallback)((ff => {
        (0, wf.unstable_batchedUpdates)((() => {
          Bt(ff), pt((tf => ({
            ...Gt(ff, mf),
            isFavourite: tf.isFavourite
          })))
        }))
      }), [mf]);
      (0, Cf.useEffect)((() => {
        null === ut.c.get("gameEntrySource") && (0, ut.j)("gameInformationPageDirect")
      }), []);
      const zI = (0, Cf.useRef)(null);
      (0, Cf.useEffect)((() => {
        const ff = ff => {
            zI.current = ff.target instanceof Element ? ff.target.closest("a, button") : null
          },
          tf = ff => {
            "Tab" === ff.key && (zI.current = null)
          };
        return document.addEventListener("pointerdown", ff, !0), document.addEventListener("keydown", tf, !0), () => {
          document.removeEventListener("pointerdown", ff, !0), document.removeEventListener("keydown", tf, !0)
        }
      }), []), (0, Of.d)("Enter", (ff => {
        const tf = ff.target instanceof Element ? ff.target : null;
        if (ff.defaultPrevented || null !== tf && void 0 !== tf && tf.closest("input, textarea, select")) return;
        const If = null === tf || void 0 === tf ? void 0 : tf.closest("a, button");
        If && If !== zI.current || (ff.preventDefault(), kI())
      })), (0, kf.e)(tt.navigateToHomePage);
      const uI = tI.length > 0 || II.length > 0,
        XI = tI[0],
        oI = nt.asksLeader || !Ft.useRejoinLastLobbyButton || 0 === tI.length,
        CI = Vt && null === Ft.ownerSocialPreviewWithoutLocation,
        wI = Gf.getPlayerName() === (null === lt || void 0 === lt || null === (tf = lt.owner) || void 0 === tf ? void 0 : tf.name),
        UI = null !== (If = null === (nf = Ft.badges.find((ff => "event" === ff.type))) || void 0 === nf ? void 0 : nf.event) && void 0 !== If ? If : null,
        JI = oI ? zf.q : zf.i,
        rI = function(ff, tf, If, bf) {
          const ef = void 0 === tf || If ? null : bf("homePage:rejoinLobbyNumber", {
            number: tf
          });
          return ff.length > 0 ? {
            target: ff,
            label: bf("general:join"),
            reserveLabel: ef
          } : {
            target: tf,
            label: null !== ef && void 0 !== ef ? ef : bf("general:join"),
            reserveLabel: null
          }
        }(Jt, XI, !oI, mf),
        TI = (0, Pf.jsx)(Df.c, {
          tooltipInner: (0, Pf.jsx)("div", {
            children: mf("homePage:quickPlayInfo")
          }),
          hoverOnly: !0,
          children: (0, Pf.jsx)(JI, {
            className: "GameInformationButton",
            padDefaultFocus: oI,
            showPress: !0,
            disabled: nt.requested,
            onClick: () => {
              kI()
            },
            children: (0, Pf.jsxs)("div", {
              className: "GameInformationButtonInner",
              children: [oI && !nt.requested && (0, Pf.jsxs)(Pf.Fragment, {
                children: [(0, Pf.jsx)(qf.b, {
                  name: "play"
                }), " "]
              }), (0, Rt.c)(mf, nt, "homePage:quickPlay")]
            })
          })
        });
      (0, Cf.useEffect)((() => {
        if (!Vt || Zf) return;
        let ff = !0;
        const tf = (0, Et.s)(bt.gameNameWithVariation);
        return Yf.d.getGame(Gf, tf).then((tf => {
          ff && (tf.takenDown ? Mt({
            ownGame: tf
          }) : DI(tf))
        })).catch((tf => {
          const If = null !== (0, Yf.i)(tf);
          If || console.error("Failed to get Custom Game information", tf), ff && (If ? Mt({
            ownGame: null
          }) : (0, tt.navigateToHomePage)())
        })), Yf.d.getFavouriteGames(Gf).then((If => {
          ff && pt((ff => ({
            ...ff,
            isFavourite: If.includes(tf)
          })))
        })).catch((tf => {
          console.error("Failed to get favourite games", tf), ff && ht(!0)
        })), () => {
          ff = !1
        }
      }), [Vt, Zf, bt.gameNameWithVariation, DI, Gf]), (0, Cf.useEffect)((() => {
        null !== it && Wt(mf, it.ownGame)
      }), [it, mf]);
      const OI = !Vt && null === yt;

      function kI(ff) {
        (0, Rt.l)(bt.gameNameWithVariation, null !== ff && void 0 !== ff ? ff : null, "game_page", void 0 !== ff) || function(ff) {
          (0, jt.f)();
          const tf = void 0 === ff ? (0, zt.i)() : null;
          Mf(null !== tf && void 0 !== tf ? tf : (0, Jf.b)(bt.gameNameWithVariation, ff))
        }(ff)
      }(0, Cf.useEffect)((() => {
        OI && (0, tt.navigateToHomePage)()
      }), [OI]), (0, Cf.useEffect)((() => {
        if (!1 === Ft.canCreateCustomLobbies) return;
        let ff = !0;
        return null !== Ft.showWorldsInsteadOfCustomLobbies && !1 === Zf && (eI(!0), Yf.d.getFavouriteLobbies(Gf).then((ff => {
          aI(ff)
        })), Yf.d.getOpenCustomLobbies(Gf, {
          gameNameWithVariation: Ft.showWorldsInsteadOfCustomLobbies ? "classic" : bt.gameNameWithVariation,
          onlyOwnedLobbies: "owned" === dI,
          onlyFavouriteLobbies: "favourite" === dI
        }).then((tf => {
          ff && (0, wf.unstable_batchedUpdates)((() => {
            nI(tf), eI(!1)
          }))
        })).catch((tf => {
          console.error("Failed to get open custom lobbies", tf), ff && eI(!1)
        }))), () => {
          ff = !1
        }
      }), [Zf, bt, dI, Ft.showWorldsInsteadOfCustomLobbies, Ft.canCreateCustomLobbies, Gf]);
      const KI = (0, Cf.useCallback)((async ff => {
          try {
            if (!EI) return;
            EI.includes(ff) ? (Yf.d.unfavouriteLobby(Gf, ff), aI(EI.filter((tf => tf !== ff)))) : (Yf.d.favouriteLobby(Gf, ff).catch((ff => {
              console.error("Failed to favourite lobby", ff)
            })), aI([...EI, ff]))
          } catch (tf) {
            console.error("Failed to like lobby", tf)
          }
        }), [Gf, EI]),
        lI = (null === lt || void 0 === lt ? void 0 : lt.schematicId) === (0, Et.s)(Hf.gameNameWithVariation) ? lt : null,
        BI = lI && (0, Nf.J)(Hf.gameNameWithVariation, (ff => mf(ff)), lI);
      (0, It.f)(lI && (0, Nf.B)(Hf.gameNameWithVariation, lI));
      const QI = gf.featureFlags.canUseCustomLobbies && !0 === Ft.canCreateCustomLobbies;
      (0, Cf.useEffect)((() => {
        QI && (0, Lt.g)()
      }), [QI]);
      const YI = (0, Pf.jsx)("div", {
        className: "GameInformationPageContentAnchor",
        children: (0, Pf.jsx)(Wf, {
          gameNameWithVariation: bt.gameNameWithVariation
        })
      });
      return (0, Pf.jsx)(Pf.Fragment, {
        children: (0, Pf.jsxs)("article", {
          className: Xf()("GameInformation", {
            GameInformationFadeIn: Ht,
            GameInformationReleaseCountdown: "releaseCountdown" === (null === (uf = Ft.countdownInformation) || void 0 === uf ? void 0 : uf.type)
          }),
          children: [BI && (0, Pf.jsx)(rf.b, {
            meta: BI
          }), (0, Pf.jsxs)("div", {
            className: "GameInformationInner",
            children: [(0, Pf.jsxs)("div", {
              className: "GameInformationTop",
              children: [(0, Pf.jsxs)("div", {
                className: "GameInformationTopBackgroundContainer",
                children: [(0, Pf.jsx)("div", {
                  className: "GameInformationTopBackgroundColor"
                }), (0, Pf.jsx)("div", {
                  className: Xf()("GameInformationTopBackgroundImage", Ef.g),
                  style: (0, Ef.e)(fI),
                  children: (0, Pf.jsx)(Ef.b, {
                    image: fI
                  })
                })]
              }), (0, Pf.jsxs)("div", {
                className: "GameInformationTopLeft",
                children: [(0, Pf.jsx)(Ot.e, {}), (0, Pf.jsxs)("div", {
                  className: "GameInformationTopLeftBody",
                  children: [(0, Pf.jsxs)("div", {
                    className: "GameInformationHeader",
                    children: [(0, Pf.jsxs)("div", {
                      className: Xf()("GameInformationHeaderTagList", {
                        GameInformationHeaderTagListPending: CI
                      }),
                      children: [Ft.badges.map((ff => (0, Pf.jsx)("div", {
                        className: `GameInformationHeaderTag AnimFadeInScaleUp ${ff.type}`,
                        children: (0, Pf.jsx)(Bf.e, {
                          badge: ff
                        })
                      }, ff.type))), Vt && (0, Pf.jsx)("div", {
                        className: "GameInformationHeaderTag playerCrafted AnimFadeInScaleUp",
                        children: (0, Pf.jsx)(lf.d, {
                          text: (0, bf.ob)({
                            type: "playerCrafted"
                          })
                        })
                      }), Ft.category && (0, Pf.jsx)("div", {
                        className: "GameInformationHeaderTag CustomGameCategory AnimFadeInScaleUp",
                        children: (0, Pf.jsx)(lf.d, {
                          text: [{
                            str: (0, bf.pb)(Ft.category).toUpperCase()
                          }]
                        })
                      }), null !== Ft.ccu && (0, Pf.jsxs)("div", {
                        className: "CustomGameChip CustomGameChipCcu AnimFadeIn",
                        children: [(0, Pf.jsx)(qf.b, {
                          name: "user"
                        }), (0, wt.D)(Ft.ccu), " online"]
                      }), null !== Ft.ownerSocialPreviewWithoutLocation && (0, Pf.jsxs)("div", {
                        className: "CustomGameChip CustomGameChipOwner AnimFadeIn",
                        children: [(0, Pf.jsx)("span", {
                          children: "Made by"
                        }), (0, Pf.jsx)(jf.e, {
                          playerSocialPreview: {
                            ...Ft.ownerSocialPreviewWithoutLocation,
                            location: {
                              status: "offline"
                            }
                          },
                          showLocation: !1,
                          linkToProfile: !0
                        })]
                      }), CI && (0, Pf.jsxs)("div", {
                        className: "CustomGameChip CustomGameChipOwner",
                        children: [(0, Pf.jsx)("span", {
                          children: "Made by"
                        }), (0, Pf.jsx)("div", {
                          className: "CustomGameChipOwnerPlaceholder"
                        })]
                      }), null !== Ft.favourites && (null !== Ft.isFavourite || Vt && !mt) && (0, Pf.jsx)(zf.F, {
                        onClick: () => {
                          ! function() {
                            if (!0 !== sI.current && (sI.current = !0, null !== Ft.isFavourite)) {
                              const ff = (0, Et.s)(bt.gameNameWithVariation);
                              let tf;
                              Ft.isFavourite ? (tf = -1, Yf.d.unfavouriteGame(Gf, ff).catch((ff => {
                                console.error("Failed to get unfavourite game", ff)
                              })).finally((() => {
                                sI.current = !1
                              }))) : (tf = 1, Yf.d.favouriteGame(Gf, ff).catch((ff => {
                                console.error("Failed to get favourite game", ff)
                              })).finally((() => {
                                sI.current = !1
                              }))), pt((ff => ({
                                ...ff,
                                isFavourite: !ff.isFavourite
                              }))), pt((ff => ({
                                ...ff,
                                favourites: ff.favourites + tf
                              })))
                            }
                          }()
                        },
                        isLiked: null !== (Qf = Ft.isFavourite) && void 0 !== Qf && Qf,
                        disabled: null === Ft.isFavourite,
                        className: Xf()("CustomGameChip AnimFadeIn", {
                          CustomGameChipPending: null === Ft.isFavourite
                        })
                      }, null === Ft.isFavourite ? "pending" : "known"), Vt && !CI && gf.featureFlags.useSocialFeatures && !wI && (0, Pf.jsx)(Yt.e, {
                        targetType: "customGame",
                        targetId: (0, Et.s)(bt.gameNameWithVariation),
                        className: "CustomGameChip AnimFadeIn"
                      }), (Gf.playerHasRank("developer") || Gf.playerHasRank("admin") && wI) && (0, Pf.jsxs)(zf.q, {
                        className: "CustomGameChip AnimFadeIn",
                        onClick: () => {
                          Mf((0, st.t)((0, ct.h)(bt.gameNameWithVariation, !0)))
                        },
                        children: [(0, Pf.jsx)(qf.b, {
                          name: "star-christmas"
                        }), " ", mf("studio:viewInStudio")]
                      }), Vt && Gf.playerHasRank("developer") && (0, Pf.jsxs)(zf.i, {
                        className: "CustomGameChip AnimFadeIn",
                        onClick: () => {
                          (0, Ut.d)({
                            schematicId: (0, Et.s)(bt.gameNameWithVariation),
                            canOverride: !0
                          })
                        },
                        children: [(0, Pf.jsx)(qf.b, {
                          name: "circle-info"
                        }), " Approval Info"]
                      }), Vt && Gf.playerHasRank("developer") && (0, Pf.jsxs)(zf.i, {
                        className: "CustomGameChip AnimFadeIn",
                        onClick: () => {
                          et.NotificationProvider.showCustomPopup({
                            body: () => (0, Pf.jsx)(Tt, {
                              schematicId: (0, Et.s)(bt.gameNameWithVariation),
                              gameName: Ft.title
                            }),
                            middleScreenPopupClassName: "FeaturedGamesPopup",
                            onClose: () => {},
                            unlockPointerKey: "featuredGamesPopup"
                          })
                        },
                        children: [(0, Pf.jsx)(qf.b, {
                          name: "star"
                        }), " Featured Games"]
                      }), "updateCountdown" === (null === (Af = Ft.countdownInformation) || void 0 === Af ? void 0 : Af.type) && (0, Pf.jsxs)("div", {
                        className: "CustomGameChip GameChipUpdateCountdown AnimFadeIn",
                        children: [(0, Pf.jsxs)("div", {
                          className: "GameChipUpdateCountdownTop",
                          children: ["Update in ", (0, Pf.jsx)(Kf.b, {
                            toTime: Ft.countdownInformation.countdownToTime
                          })]
                        }), (0, Pf.jsx)("div", {
                          className: "GameChipUpdateCountdownBottom",
                          children: Ft.countdownInformation.previewText
                        })]
                      })]
                    }, CI ? "pending" : "shown"), (0, Pf.jsxs)("header", {
                      className: "GameInformationTitle",
                      children: [(0, Pf.jsx)("div", {
                        className: "GameInformationTitleAndChips",
                        children: (0, Pf.jsxs)("h1", {
                          className: "GameInformationTitleText FullyFancyText",
                          children: [Ft.title, " ", Ft.variationTitle && (null === (Sf = ot.e[bt.gameNameWithVariation]) || void 0 === Sf ? void 0 : Sf.variationThumbnailUseBigRatio) && (0, Pf.jsx)("span", {
                            className: "GameInformationTitleVariation",
                            children: Ft.variationTitle
                          })]
                        })
                      }), Ft.listedVariations && Ft.listedVariations.length > 1 && (0, Pf.jsx)("div", {
                        className: Xf()("GameInformationVariationList", {
                          GameInformationVariationListBig: null === (Vf = ot.e[bt.gameNameWithVariation]) || void 0 === Vf ? void 0 : Vf.variationThumbnailUseBigRatio
                        }),
                        children: Ft.listedVariations.map((ff => {
                          var tf, If;
                          return (0, Pf.jsxs)(gt, {
                            variation: ff,
                            isSelected: bt.gameNameWithVariation === ff,
                            children: [null !== vf && (0, Pf.jsx)("div", {
                              className: "GameInformationVariationCCU AnimFadeIn",
                              children: (0, Pf.jsxs)("div", {
                                className: "GameInformationVariationCCUInner",
                                children: [(0, Pf.jsx)(qf.b, {
                                  name: "user"
                                }), " ", (0, wt.D)(null !== (tf = vf[ff]) && void 0 !== tf ? tf : 0)]
                              })
                            }), (0, Pf.jsx)("div", {
                              className: "GameInformationVariationTitle SmallTextBold",
                              children: mf(null !== (If = ot.e[ff].variationTitle) && void 0 !== If ? If : ot.e[ff].title)
                            }), (0, Pf.jsx)("div", {
                              className: "ThumbnailBadgesContainer",
                              children: (0, sf.filterBadges)(ot.e[ff].badges).map((ff => (0, Pf.jsx)("div", {
                                className: "ThumbnailBadgeContainer " + ff.type,
                                children: (0, Pf.jsx)("div", {
                                  className: "ThumbnailBadgeMain",
                                  children: (0, Pf.jsx)(Bf.e, {
                                    badge: ff
                                  })
                                })
                              }, ff.type)))
                            })]
                          }, ff)
                        }))
                      })]
                    }), Ft.description && (0, Pf.jsx)("p", {
                      className: "GameInformationDescription",
                      children: Ft.description
                    })]
                  }), (0, Pf.jsxs)("div", {
                    className: "GameInformationButtonRows",
                    children: [(0, Pf.jsxs)("div", {
                      className: "GameInformationButtonRow GameInformationButtonRowPrimary",
                      children: [!oI && (0, Pf.jsx)(Df.c, {
                        tooltipInner: (0, Pf.jsx)("div", {
                          children: mf("homePage:rejoinLobbyNumberInfo")
                        }),
                        hoverOnly: !0,
                        children: (0, Pf.jsx)(zf.q, {
                          className: "GameInformationButton",
                          padDefaultFocus: !0,
                          showPress: !0,
                          onClick: () => {
                            kI(XI)
                          },
                          children: (0, Pf.jsxs)("div", {
                            className: "GameInformationButtonInner",
                            children: [(0, Pf.jsx)(qf.b, {
                              name: "play"
                            }), " ", mf("homePage:rejoinLobbyNumber", {
                              number: XI
                            })]
                          })
                        })
                      }), oI && TI]
                    }), (0, Pf.jsxs)("div", {
                      className: "GameInformationButtonRow GameInformationButtonRowSecondary",
                      children: [!oI && TI, (0, Pf.jsxs)("div", {
                        className: "JoinLobbyContainer",
                        children: [(0, Pf.jsx)(qf.b, {
                          name: "magnifying-glass",
                          className: "JoinLobbyInputIcon"
                        }), (0, Pf.jsx)(of.d, {
                          className: "JoinLobbyInput",
                          placeholderText: mf("homePage:lobbyName"),
                          maxLength: wt.B,
                          domRef: Kt,
                          onValueChange: ff => {
                            ff = (0, wt.ab)(ff), rt(ff)
                          },
                          onEnter: () => {
                            kI(rI.target)
                          }
                        }), (0, Pf.jsx)(zf.i, {
                          className: "JoinLobbyButton",
                          showPress: !0,
                          onClick: () => {
                            kI(rI.target)
                          },
                          children: (0, Pf.jsxs)("span", {
                            className: "JoinLobbyButtonLabels",
                            children: [(0, Pf.jsx)("span", {
                              children: rI.label
                            }), null !== rI.reserveLabel && (0, Pf.jsx)("span", {
                              className: "JoinLobbyButtonLabelReserve",
                              "aria-hidden": "true",
                              children: rI.reserveLabel
                            })]
                          })
                        })]
                      })]
                    }), (0, Pf.jsxs)("section", {
                      className: Xf()("LobbyCollection RecentLobbyCollection", {
                        LobbyCollectionHidden: !uI
                      }),
                      children: [(0, Pf.jsx)("div", {
                        className: "LobbyCollectionHeader RecentLobbyCollectionHeader",
                        children: (0, Pf.jsxs)("div", {
                          className: "LobbyCollectionTitle",
                          children: [(0, Pf.jsx)(qf.b, {
                            name: "clock-rotate-left"
                          }), uI && (0, Pf.jsx)("h2", {
                            className: "VisuallyHidden",
                            children: mf("homePage:recentlyPlayedLobbies")
                          })]
                        })
                      }), (0, Pf.jsx)(At.d, {
                        lobbyGroups: [tI, II],
                        onLobbyClick: ff => {
                          kI(ff)
                        },
                        keyPrefix: bt.gameNameWithVariation
                      })]
                    })]
                  })]
                })]
              }), null !== UI && (0, Pf.jsx)(hf, {
                eventName: UI,
                children: xt && !Vt && (0, Pf.jsx)(Cf.Suspense, {
                  fallback: null,
                  children: (0, Pf.jsx)(xt, {
                    gameNameWithVariation: bt.gameNameWithVariation,
                    inEventPanel: !0
                  })
                })
              }), Ft.description && (0, Pf.jsx)("p", {
                className: "GameInformationDescription GameInformationDescriptionBelow",
                children: Ft.description
              }), xt && null === UI && !Vt && (0, Pf.jsx)(Cf.Suspense, {
                fallback: null,
                children: (0, Pf.jsx)(xt, {
                  gameNameWithVariation: bt.gameNameWithVariation,
                  inEventPanel: !1
                })
              })]
            }), QI && (0, Pf.jsx)("div", {
              className: "GameInformationBottom",
              children: (0, Pf.jsxs)("section", {
                className: "LobbyCollection",
                children: [(0, Pf.jsxs)("div", {
                  className: Xf()("LobbyCollectionHeader", {
                    SandboxWorldsLobbyCollectionHeader: !0 === Ft.showWorldsInsteadOfCustomLobbies
                  }),
                  children: [!0 === Ft.showWorldsInsteadOfCustomLobbies && (0, Pf.jsxs)("h2", {
                    className: "LobbyCollectionTitle",
                    children: [(0, Pf.jsx)(qf.b, {
                      name: "planet-ringed",
                      kit: "duotone"
                    }), (0, Pf.jsxs)("div", {
                      className: "LobbyCollectionTitleText",
                      children: [(0, Pf.jsx)("div", {
                        className: "LobbyCollectionTitleTextBackground"
                      }), mf("game:worlds")]
                    })]
                  }), !1 === Ft.showWorldsInsteadOfCustomLobbies && (0, Pf.jsxs)("h2", {
                    className: "LobbyCollectionTitle",
                    children: [(0, Pf.jsx)(qf.b, {
                      name: "joystick"
                    }), (0, Pf.jsxs)("div", {
                      className: "LobbyCollectionTitleText",
                      children: [(0, Pf.jsx)("div", {
                        className: "LobbyCollectionTitleTextBackground"
                      }), mf("homePage:customLobbies")]
                    })]
                  }), (0, Pf.jsx)(zf.db, {
                    onClick: () => {
                      cI("explore")
                    },
                    active: "explore" === dI,
                    children: mf("general:explore")
                  }), (0, Pf.jsx)(zf.db, {
                    onClick: () => {
                      cI("favourite")
                    },
                    active: "favourite" === dI,
                    children: mf("homePage:favouriteLobbies")
                  }), (0, Pf.jsx)(zf.db, {
                    onClick: () => {
                      cI("owned")
                    },
                    active: "owned" === dI,
                    children: mf("homePage:ownedLobbies")
                  })]
                }), (0, Pf.jsxs)("div", {
                  className: "CustomLobbyList",
                  children: [(0, Pf.jsxs)("div", {
                    className: "CustomLobbyListInner",
                    children: [(0, Pf.jsx)(kt.c, {
                      label: "Create",
                      gameNameWithVariation: bt.gameNameWithVariation,
                      onClick: () => {
                        (0, Lt.d)(bt.gameNameWithVariation)
                      }
                    }), !0 === bI && (0, Pf.jsx)(kt.g, {}), !1 === bI && (0, Pf.jsx)(Qt, {
                      customLobbies: LI,
                      favouriteLobbies: EI,
                      toggleLikeLobby: KI,
                      showReport: gf.featureFlags.useSocialFeatures && "owned" !== dI
                    })]
                  }), YI]
                })]
              })
            })]
          }), !QI && YI]
        })
      })
    }

    function gt(ff) {
      let {
        variation: tf,
        isSelected: If,
        children: bf
      } = ff;
      const af = ot.e[tf],
        sf = (0, Lf.m)(tf, (0, Lf.q)(af)),
        Df = (0, ef.f)(sf),
        zf = (0, nf.f)([(0, Lf.j)(tf, (0, Lf.e)(af))]);
      return (0, Pf.jsxs)(tt.LinkPreserveSearch, {
        to: (0, Nf.B)(tf),
        replace: !0,
        className: Xf()("GameInformationVariation", Ef.g, {
          SelectedGameInformationVariation: If
        }),
        onClick: ff => {
          if (!(0, bt.d)(ff)) return;
          const If = (0, Uf.k)(tf);
          df.l.setItem(If, tf)
        },
        onMouseEnter: zf.start,
        onMouseLeave: zf.cancel,
        onFocus: zf.start,
        onBlur: zf.cancel,
        style: (0, Ef.e)(Df),
        children: [(0, Pf.jsx)(Ef.b, {
          image: Df
        }), bf]
      })
    }
  },
  8617: (ff, tf, If) => {
    If.d(tf, {
      d: () => Uf
    });
    var bf = If(77),
      ef = If(1768),
      Lf = If(1827),
      nf = If(2728),
      Ef = If(1299),
      af = If(1776),
      df = If(1651),
      sf = If(1686),
      Df = If(1293),
      zf = If.n(Df),
      uf = If(8614),
      Xf = If(1474);

    function of(ff) {
      let {
        info: tf,
        className: If
      } = ff;
      const {
        statusText: bf,
        rowText: ef
      } = (0, uf.h)();
      return (0, Xf.jsxs)("div", {
        className: zf()("GameApprovalInfoDetails", If),
        children: [(0, Xf.jsxs)("div", {
          className: zf()("GameApprovalInfoSummary", tf.overallPassed ? "Passed" : "Failed"),
          children: [(0, Xf.jsx)(sf.b, {
            name: tf.overallPassed ? "circle-check" : "circle-xmark"
          }), (0, Xf.jsx)("span", {
            children: bf(tf.status)
          })]
        }), tf.rows.length > 0 && (0, Xf.jsx)("div", {
          className: "GameApprovalInfoRows",
          children: tf.rows.map((ff => {
            const {
              label: tf,
              value: If
            } = ef(ff);
            return (0, Xf.jsxs)("div", {
              className: zf()("GameApprovalInfoRow", ff.passed ? "Passed" : "Failed"),
              children: [(0, Xf.jsx)(sf.b, {
                name: ff.passed ? "check" : "xmark"
              }), (0, Xf.jsxs)("div", {
                className: "GameApprovalInfoRowText",
                children: [(0, Xf.jsx)("div", {
                  className: "GameApprovalInfoRowLabel",
                  children: tf
                }), null !== If && (0, Xf.jsx)("div", {
                  className: "GameApprovalInfoRowValue",
                  children: If
                })]
              })]
            }, ff.kind)
          }))
        })]
      })
    }
    var Cf = If(1379),
      wf = If(1641);

    function Uf(ff) {
      wf.NotificationProvider.showCustomPopup({
        body: () => (0, Xf.jsx)(Jf, {
          ...ff
        }),
        middleScreenPopupClassName: "ApprovalInfoPopup",
        onClose: () => {},
        unlockPointerKey: "approvalInfoPopup"
      })
    }

    function Jf(ff) {
      let {
        schematicId: tf,
        canOverride: If,
        onApprovalChanged: Df
      } = ff;
      const {
        t: zf
      } = (0, Cf.B)(), {
        userContext: uf
      } = (0, Ef.c)(), wf = (0, nf.b)(), [Uf, Jf] = (0, bf.useState)(null), [rf, Tf] = (0, bf.useState)(null), [Of, kf] = (0, bf.useState)(!1), Kf = (0, bf.useCallback)((() => {
        Tf(null), Lf.d.getGameApprovalInfo(uf, tf).then((ff => {
          wf.current && Jf(ff)
        })).catch((ff => {
          console.error("Failed to get game approval info", ff), wf.current && Tf(zf("studio:approvalLoadFailed"))
        }))
      }), [uf, tf, wf, zf]);
      (0, bf.useEffect)((() => {
        Kf()
      }), [Kf]);
      const lf = ff => {
        Of || (kf(!0), Lf.d.setGameApproval(uf, tf, ff).then((() => {
          null === Df || void 0 === Df || Df(), wf.current && Kf()
        })).catch((ff => {
          console.error("Failed to set game approval", ff)
        })).finally((() => {
          wf.current && kf(!1)
        })))
      };
      return (0, Xf.jsxs)("div", {
        className: "ApprovalInfoPopupBody",
        children: [(0, Xf.jsx)("h1", {
          className: "ApprovalInfoPopupTitle",
          children: zf("studio:approvalTitle")
        }), !Uf && !rf && (0, Xf.jsx)("div", {
          className: "ApprovalInfoPopupLoader",
          children: (0, Xf.jsx)(af.d, {})
        }), rf && (0, Xf.jsx)("div", {
          className: "ApprovalInfoPopupError",
          children: rf
        }), Uf && (0, Xf.jsxs)(Xf.Fragment, {
          children: [(0, Xf.jsx)(of, {
            info: Uf
          }), If && (0, Xf.jsxs)("div", {
            className: "ApprovalInfoPopupActions",
            children: [!0 !== Uf.manualOverride && (0, Xf.jsx)(df.c, {
              tooltipInner: (0, Xf.jsx)("div", {
                children: zf("studio:approvalApproveTooltip")
              }),
              children: (0, Xf.jsxs)(ef.q, {
                className: "ApprovalInfoPopupActionButton",
                onClick: () => {
                  lf(!0)
                },
                disabled: Of,
                children: [(0, Xf.jsx)(sf.b, {
                  name: "check"
                }), " ", zf("studio:approvalApprove")]
              })
            }), !1 !== Uf.manualOverride && (0, Xf.jsx)(df.c, {
              tooltipInner: (0, Xf.jsx)("div", {
                children: zf("studio:approvalDenyTooltip")
              }),
              children: (0, Xf.jsxs)(ef.V, {
                className: "ApprovalInfoPopupActionButton",
                onClick: () => {
                  lf(!1)
                },
                disabled: Of,
                children: [(0, Xf.jsx)(sf.b, {
                  name: "xmark"
                }), " ", zf("studio:approvalDeny")]
              })
            }), null !== Uf.manualOverride && (0, Xf.jsx)(df.c, {
              tooltipInner: (0, Xf.jsx)("div", {
                children: zf("studio:approvalClearOverrideTooltip")
              }),
              children: (0, Xf.jsxs)(ef.i, {
                className: "ApprovalInfoPopupActionButton",
                onClick: () => {
                  lf(null)
                },
                disabled: Of,
                children: [(0, Xf.jsx)(sf.b, {
                  name: "arrows-rotate"
                }), " ", zf("studio:approvalClearOverride")]
              })
            })]
          })]
        })]
      })
    }
  },
  8614: (ff, tf, If) => {
    If.d(tf, {
      d: () => Ef,
      h: () => nf
    });
    var bf = If(452),
      ef = If(1379);
    const Lf = {
      manuallyApproved: "studio:approvalStatusManuallyApproved",
      manuallyAndAutoApproved: "studio:approvalStatusManuallyAndAutoApproved",
      manuallyDenied: "studio:approvalStatusManuallyDenied",
      autoApproved: "studio:approvalStatusAutoApproved",
      notApproved: "studio:approvalStatusNotApproved",
      notIndexed: "studio:approvalStatusNotIndexed"
    };

    function nf() {
      const {
        t: ff,
        selectedLanguage: tf
      } = (0, ef.B)();
      return {
        statusText: tf => ff(Lf[tf]),
        rowText: If => {
          const Lf = (ff, If) => (0, bf.cb)((0, ef.q)(tf.code, ff), 0, If),
            nf = (tf, If) => null === If ? tf : ff("studio:approvalWithMinDays", {
              value: tf,
              days: If
            });
          switch (If.kind) {
            case "ownerAccountAge": {
              const tf = If.ownerIsLoggedIn ? "studio:approvalAccountAgeLoggedIn" : "studio:approvalAccountAgeNotLoggedIn";
              return {
                label: ff("studio:approvalAccountAgeLabel"),
                value: nf(ff(tf, {
                  age: Lf(tf, If.accountAgeMs)
                }), If.minAccountAgeDays)
              }
            }
            case "sinceUnbannedOrUnmuted":
              return {
                label: ff("studio:approvalSinceUnbannedLabel"), value: nf(Lf("studio:approvalSinceUnbannedLabel", If.sinceMs), If.minDays)
              };
            case "reportHold": {
              const {
                detail: tf
              } = If;
              if (null === tf) return {
                label: ff("studio:approvalUnderInvestigation"),
                value: null
              };
              const bf = tf.weightedReporters.toFixed(1),
                ef = tf.threshold.toFixed(1),
                nf = ff("studio:approvalReportHoldLabel", {
                  hours: tf.windowHours
                });
              if (null === tf.heldUntil) return {
                label: nf,
                value: ff("studio:approvalReportHoldValue", {
                  weightedReporters: bf,
                  threshold: ef
                })
              };
              const Ef = "studio:approvalReportHoldValueHeld";
              return {
                label: nf,
                value: ff(Ef, {
                  weightedReporters: bf,
                  threshold: ef,
                  time: Lf(Ef, tf.heldUntil - Date.now())
                })
              }
            }
          }
        }
      }
    }

    function Ef(ff) {
      return null === ff.manualOverride && ff.rows.some((ff => "reportHold" === ff.kind && !ff.passed))
    }
  },
  37479: (ff, tf, If) => {
    If.d(tf, {
      c: () => Lf
    });
    var bf = If(77),
      ef = If(5750);

    function Lf() {
      const [ff, tf] = (0, bf.useState)(!1);
      return (0, bf.useLayoutEffect)((() => {
        let ff = !0;
        return (0, ef.f)().then((() => {
          ff && tf(!0)
        })), () => {
          ff = !1
        }
      }), []), ff
    }
  },
  11495: (ff, tf, If) => {
    If.d(tf, {
      d: () => Cf,
      h: () => wf
    });
    var bf = If(723),
      ef = If(876),
      Lf = If(743),
      nf = If(1273),
      Ef = If(429),
      af = If(2412),
      df = If(2819),
      sf = If(1827),
      Df = If(1641),
      zf = If(1303),
      uf = If(11489),
      Xf = If(1845),
      of = If(1873);

    function Cf(ff, tf) {
      const If = !0 === tf.debugResult.gameRefused,
        Lf = If || tf.code === bf.o.REQUEST_TO_MATCHMAKING ? (0, uf.h)(tf.message) : null;
      if (null !== Lf) return Tf(ff, ff((0, uf.p)(Lf)), ff(uf.l[Lf])), !0;
      if (If) return async function(ff) {
        const {
          gameNameWithVariation: tf,
          lobbyName: If,
          shownLobbyName: bf
        } = af.gameBridge.latest("connectedGame"), ef = "classic" === tf && (0, Ef.t)(If) ? bf : await (0, df.h)(ff, tf, If);
        return "" !== ef ? ff("general:cantJoinGame", {
          game: ef
        }) : ff("general:cantJoinThisGame")
      }(ff).then((If => {
        Tf(ff, If, tf.message)
      })), !0;
      const {
        joinFailure: nf
      } = tf.debugResult, sf = "refused" === (null === nf || void 0 === nf ? void 0 : nf.at) ? nf.code : null;
      return sf === ef.c.reviewLobbyEmpty.code ? (Tf(ff, ff("general:cantJoinThisGame"), ef.c.reviewLobbyEmpty.text), !0) : sf === ef.c.schematicNotPublished.code ? (async function(ff, tf) {
        const If = Uf(),
          bf = await rf(If);
        if (null === bf || bf.gamePublished || !await async function(ff) {
            const tf = await zf.userContextManager.getCurrentUserContext();
            return !tf.playerHasRank("developer") || tf.getPlayerName() === ff.owner.name
          }(bf)) return void Tf(ff, ff("general:cantJoinThisGame"), tf);
        await Jf(ff, "rocket-launch", ff("studio:gameNotPublishedTitle", {
          game: bf.name
        }), ff("studio:publishInStudio"), If)
      }(ff, tf.message), !0) : (sf === ef.c.schematicBanned.code || sf === ef.c.customGameTakenDown.code) && (rf(Uf()).then((tf => {
        wf(ff, tf)
      })), !0)
    }

    function wf(ff, tf) {
      !0 !== (null === tf || void 0 === tf ? void 0 : tf.takenDown) ? Tf(ff, ff("general:cantJoinThisGame"), ef.c.customGameTakenDown.text) : Jf(ff, "lock", ff("studio:gameTakenDownTitle", {
        game: tf.name
      }), ff("studio:viewInStudio"), tf.schematicId)
    }

    function Uf() {
      return (0, Lf.s)(af.gameBridge.latest("connectedGame").gameNameWithVariation)
    }
    async function Jf(ff, tf, If, bf, ef) {
      !0 === await Df.NotificationProvider.showPromptPopup({
        icon: tf,
        title: If,
        confirmText: bf,
        cancelText: ff("general:cancel")
      }).getResult() && (0, Xf.navigatePreserveSearch)((0, of.t)((0, nf.e)(ef), "manage"))
    }
    async function rf(ff) {
      try {
        return await sf.d.getGame(await zf.userContextManager.getCurrentUserContext(), ff, !0)
      } catch (tf) {
        return (0, sf.f)(tf) || console.error(`Failed to get game ${ff}`, tf), null
      }
    }

    function Tf(ff, tf, If) {
      Df.NotificationProvider.showPromptPopup({
        icon: "lock",
        title: tf,
        subtitle: If,
        confirmText: ff("general:ok"),
        cancelText: ""
      })
    }
  },
  11489: (ff, tf, If) => {
    If.d(tf, {
      c: () => Lf,
      d: () => af,
      f: () => nf,
      g: () => sf,
      h: () => Df,
      l: () => uf,
      p: () => zf
    });
    var bf = If(876),
      ef = If(6368);

    function Lf(ff) {
      return nf(ff) === bf.c.gameOrPluginOnPlayerAuthRejected.code
    }

    function nf(ff) {
      return "object" === typeof ff && null !== ff ? ff.code : void 0
    }
    const Ef = new Set([bf.c.failedConnectionArgs.code, bf.c.failedConnectionArgs2.code, bf.c.failedConnectionArgs4.code, bf.c.failedConnectionArgs5.code]);

    function af(ff) {
      return "refused" === (null === ff || void 0 === ff ? void 0 : ff.at) && Ef.has(ff.code)
    }
    let df = 0;

    function sf() {
      return df++, 1 === df ? "general:joinNotVerified" : "general:joinNotVerifiedAgain"
    }

    function Df(ff) {
      var tf;
      return null !== (tf = Object.keys(ef.b).find((tf => ef.b[tf] === ff))) && void 0 !== tf ? tf : null
    }

    function zf(ff) {
      return "notWhitelisted" === ff ? "customLobby:cantJoinNotWhitelistedTitle" : "customLobby:cantJoinWorld"
    }
    const uf = {
      private: "customLobby:cantJoinPrivate",
      notWhitelisted: "customLobby:cantJoinNotWhitelisted",
      banned: "customLobby:cantJoinBanned",
      adminLocked: "customLobby:cantJoinAdminLocked"
    }
  },
  39980: (ff, tf, If) => {
    If.d(tf, {
      c: () => ef,
      e: () => bf
    });
    const bf = "skyblockSkills",
      ef = "skills_test_gym"
  }
};
Object.freeze(modules);
for (const ff in modules) Object.freeze(modules[ff]);