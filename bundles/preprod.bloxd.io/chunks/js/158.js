export const id = 158;
export const ids = [158];
export const modules = {
  40013: (TT, wT, NT) => {
    NT.d(wT, {
      e: () => MT
    });
    var dT = NT(1501),
      yT = NT(1311),
      rT = NT(1318),
      xT = NT.n(rT),
      YT = NT(78),
      GT = NT(1876),
      oT = NT(4709),
      VT = NT(1414),
      hT = NT(3873),
      mT = NT(1842),
      WT = NT(4643),
      BT = NT(4381),
      FT = NT(4767),
      RT = NT(1337),
      ST = NT(1513);
    const AT = 15e3,
      DT = 2500;

    function MT(TT) {
      var wT;
      let {
        eventName: NT,
        inPlace: rT = !1,
        children: MT
      } = TT;
      const {
        t: fT
      } = (0, VT.G)(), kT = yT.g[NT], [XT, UT] = (0, YT.useState)((() => Date.now() >= kT.endsAt.getTime())), [lT, bT] = (0, YT.useState)("overall"), gT = function(TT, wT) {
        const {
          userContext: NT,
          isUserContextUpdating: dT
        } = (0, RT.b)(), yT = `${TT}:${wT}`, [rT, xT] = (0, YT.useState)({
          requestKey: yT,
          leaderboard: {
            status: "loading"
          }
        });
        return (0, YT.useEffect)((() => {
          if (dT) return;
          let rT, YT = !1;
          const oT = async () => {
            if ("visible" === document.visibilityState) try {
              const dT = await GT.e.getGameEventLeaderboard(NT, {
                event: TT,
                scope: wT
              });
              YT || xT({
                requestKey: yT,
                leaderboard: {
                  status: "loaded",
                  leaderboard: dT
                }
              })
            } catch {
              YT || xT((TT => TT.requestKey === yT && "loaded" === TT.leaderboard.status ? TT : {
                requestKey: yT,
                leaderboard: {
                  status: "unavailable"
                }
              }))
            }
            YT || (rT = setTimeout(oT, AT))
          };
          return oT(), () => {
            YT = !0, clearTimeout(rT)
          }
        }), [TT, wT, yT, NT, dT]), rT.requestKey === yT ? rT.leaderboard : {
          status: "loading"
        }
      }(NT, lT), eT = function(TT) {
        const wT = (0, YT.useRef)(null),
          NT = (0, YT.useRef)(0),
          dT = (0, YT.useRef)(),
          [yT, rT] = (0, YT.useState)({});
        return (0, YT.useEffect)((() => {
          const yT = null === TT || void 0 === TT ? void 0 : TT.entries;
          if (!yT) return;
          const xT = new Map(yT.map((TT => [TT.player.name, TT.value]))),
            YT = wT.current;
          if (wT.current = xT, null === YT) return;
          const GT = {};
          for (const [TT, wT] of xT) {
            const dT = YT.get(TT);
            void 0 !== dT && wT > dT && (GT[TT] = {
              amount: wT - dT,
              key: NT.current++
            })
          }
          0 !== Object.keys(GT).length && (rT(GT), clearTimeout(dT.current), dT.current = setTimeout((() => {
            rT({})
          }), DT))
        }), [TT]), (0, YT.useEffect)((() => () => {
          clearTimeout(dT.current)
        }), []), yT
      }("loaded" === gT.status ? gT.leaderboard : null), LT = function(TT) {
        const [wT, NT] = (0, YT.useState)(null), dT = "loaded" === TT.status ? TT.leaderboard.goalProgress : void 0;
        return (0, YT.useEffect)((() => {
          dT && NT(dT)
        }), [dT]), wT
      }(gT), ET = hT.e[`profileEffect_${kT.prizePack}`], iT = ET ? null : (0, oT.d)(kT.prizePack);
      if (XT) return null;
      const cT = "loaded" === gT.status ? gT.leaderboard : null,
        KT = null !== (wT = null === cT || void 0 === cT ? void 0 : cT.entries) && void 0 !== wT ? wT : null,
        jT = null !== cT && void 0 !== cT && cT.own && null !== KT && !KT.some((TT => TT.isOwn)) ? cT.own : null;
      return (0, ST.jsx)("section", {
        className: xT()("GameEventPanel", "AnimFadeIn", {
          GameEventPanelInPlace: rT
        }),
        children: (0, ST.jsxs)(dT.d, {
          level: 3,
          size: "medium",
          className: "GameEventPanelCard",
          children: [(0, ST.jsxs)("div", {
            className: "GameEventPanelInfo",
            children: [(0, ST.jsxs)("div", {
              className: "GameEventPanelStatus",
              children: [(0, ST.jsxs)("span", {
                className: "GameEventPanelLive",
                children: [(0, ST.jsx)("span", {
                  className: "GameEventPanelLiveDot"
                }), fT("gameEvents:live")]
              }), (0, ST.jsxs)("span", {
                className: "GameEventPanelEndsIn",
                children: [fT("gameEvents:endsIn"), (0, ST.jsx)(BT.c, {
                  toTime: kT.endsAt,
                  onReachEndOfCountdown: () => {
                    UT(!0)
                  }
                })]
              })]
            }), (0, ST.jsx)("h2", {
              className: "GameEventPanelTitle",
              children: fT(kT.titleKey)
            }), kT.descriptionKey && (0, ST.jsx)("p", {
              className: "GameEventPanelDescription",
              children: fT(kT.descriptionKey)
            }), (0, ST.jsxs)("div", {
              className: "GameEventPanelPrize",
              children: [(0, ST.jsxs)("div", {
                className: "GameEventPanelPrizeSummary",
                children: [(ET || iT) && (0, ST.jsxs)("div", {
                  className: "GameEventPanelPrizePreview",
                  children: [ET && (0, ST.jsx)(ET, {}), iT && (0, ST.jsx)("img", {
                    className: "GameEventPanelPrizeImage",
                    src: iT,
                    alt: ""
                  })]
                }), (0, ST.jsxs)("div", {
                  className: "GameEventPanelPrizeText",
                  children: [(0, ST.jsx)("div", {
                    className: "GameEventPanelPrizeLabel",
                    children: fT("gameEvents:prize")
                  }), (0, ST.jsx)("div", {
                    className: "GameEventPanelPrizeName",
                    children: fT(kT.prizeNameKey)
                  })]
                })]
              }), (0, ST.jsx)(uT, {
                event: kT,
                progress: LT
              })]
            })]
          }), (0, ST.jsxs)("div", {
            className: "GameEventPanelLeaderboard",
            children: [(0, ST.jsxs)("div", {
              className: "GameEventPanelLeaderboardHeader",
              children: [(0, ST.jsx)("h3", {
                className: "GameEventPanelLeaderboardTitle",
                children: fT(kT.leaderboard.titleKey)
              }), (0, ST.jsx)(FT.e, {
                ariaLabel: fT("gameEvents:leaderboardScope"),
                options: yT.d.map((TT => ({
                  value: TT,
                  label: fT(`gameEvents:${TT}Scope`)
                }))),
                value: lT,
                onChange: bT
              })]
            }), "loading" === gT.status && (0, ST.jsx)("div", {
              className: "GameEventPanelLeaderboardLoader AnimFadeIn",
              children: (0, ST.jsx)(mT.b, {})
            }), ("unavailable" === gT.status || "loaded" === gT.status && null === KT) && (0, ST.jsx)("div", {
              className: "GameEventPanelLeaderboardMessage",
              children: fT("gameEvents:leaderboardUnavailable")
            }), null !== KT && 0 === KT.length && (0, ST.jsx)("div", {
              className: "GameEventPanelLeaderboardMessage",
              children: fT("friends" === lT ? "gameEvents:friendsLeaderboardEmpty" : "gameEvents:leaderboardEmpty")
            }), null !== KT && KT.length > 0 && (0, ST.jsx)("ol", {
              className: "GameEventPanelRows",
              children: KT.map((TT => {
                const wT = eT[TT.player.name];
                return (0, ST.jsxs)("li", {
                  className: xT()("GameEventPanelRow", {
                    GameEventPanelRowOwn: TT.isOwn,
                    GameEventPanelRowTop: TT.rank <= 3
                  }),
                  children: [(0, ST.jsxs)("span", {
                    className: "GameEventPanelRank",
                    children: ["#", TT.rank]
                  }), (0, ST.jsx)("div", {
                    className: "GameEventPanelPlayer",
                    children: (0, ST.jsx)(WT.i, {
                      playerSocialPreview: {
                        ...TT.player,
                        location: {
                          status: "offline"
                        }
                      },
                      showLocation: !1
                    })
                  }), void 0 !== wT && (0, ST.jsxs)("span", {
                    className: "GameEventPanelGain",
                    children: ["+", wT.amount.toLocaleString()]
                  }, wT.key), (0, ST.jsx)("span", {
                    className: "GameEventPanelScore",
                    children: TT.value.toLocaleString()
                  })]
                }, TT.player.name)
              }))
            }), jT && (0, ST.jsxs)("div", {
              className: "GameEventPanelRow GameEventPanelRowOwn GameEventPanelOwnRow",
              children: [(0, ST.jsxs)("span", {
                className: "GameEventPanelRank",
                children: ["#", jT.rank.toLocaleString()]
              }), (0, ST.jsx)("span", {
                className: "GameEventPanelPlayer",
                children: fT("gameEvents:yourPlace")
              }), (0, ST.jsx)("span", {
                className: "GameEventPanelScore",
                children: jT.value.toLocaleString()
              })]
            })]
          }), MT]
        })
      })
    }

    function uT(TT) {
      let {
        event: wT,
        progress: NT
      } = TT;
      const {
        t: dT
      } = (0, VT.G)(), yT = null !== NT && wT.prizeGoals.some(((TT, wT) => NT[wT] >= TT.target));
      let rT = 1 === wT.prizeGoals.length ? "gameEvents:goalHeading" : "gameEvents:goalsHeading";
      return yT && (rT = "gameEvents:prizeEarned"), (0, ST.jsxs)("div", {
        className: "GameEventPanelGoals",
        children: [(0, ST.jsx)("div", {
          className: "GameEventPanelGoalsHeading",
          children: dT(rT)
        }), (0, ST.jsx)("div", {
          className: "GameEventPanelGoalRow",
          children: wT.prizeGoals.map(((TT, wT) => {
            const yT = null === NT ? null : Math.min(NT[wT], TT.target);
            return (0, ST.jsxs)(YT.Fragment, {
              children: [wT > 0 && (0, ST.jsx)("div", {
                className: "GameEventPanelGoalsOr",
                children: dT("gameEvents:goalsOr")
              }), (0, ST.jsxs)("div", {
                className: xT()("GameEventPanelGoal", {
                  GameEventPanelGoalDone: yT === TT.target
                }),
                children: [(0, ST.jsx)("span", {
                  className: "GameEventPanelGoalLabel",
                  children: dT(TT.labelKey)
                }), (0, ST.jsxs)("div", {
                  className: "GameEventPanelGoalBar",
                  children: [(0, ST.jsx)("div", {
                    className: "GameEventPanelGoalBarFill",
                    style: {
                      width: (null !== yT && void 0 !== yT ? yT : 0) / TT.target * 100 + "%"
                    }
                  }), null !== yT && (0, ST.jsxs)("span", {
                    className: "GameEventPanelGoalCount",
                    children: [yT.toLocaleString(), " / ", TT.target.toLocaleString()]
                  })]
                })]
              })]
            }, TT.board)
          }))
        })]
      })
    }
  },
  40004: (TT, wT, NT) => {
    NT.r(wT), NT.d(wT, {
      default: () => qw
    });
    var dT = NT(1501),
      yT = NT(425),
      rT = NT(4863),
      xT = NT(4825),
      YT = NT(4880),
      GT = NT(6070),
      oT = NT(1414),
      VT = NT(46),
      hT = NT(2230),
      mT = NT(1734),
      WT = NT(1828),
      BT = NT(1318),
      FT = NT.n(BT),
      RT = NT(2139),
      ST = NT(78),
      AT = NT(93),
      DT = NT(2938),
      MT = NT(136),
      uT = NT(2003),
      fT = NT(1337),
      kT = NT(5940),
      XT = NT(6524),
      UT = NT(4381),
      lT = NT(2445),
      bT = NT(6047),
      gT = NT(40013),
      eT = NT(1926),
      LT = NT(1978),
      ET = NT(1303),
      iT = NT(1226),
      cT = NT(6038),
      KT = NT(1513);

    function jT(TT) {
      let {
        gameNameWithVariation: wT
      } = TT;
      const NT = (0, eT.y)(wT),
        [dT, yT] = (0, ST.useState)(null);
      if ((0, ST.useEffect)((() => {
          if (!NT) return;
          let TT = !0;
          return (0, LT.f)(NT).then((wT => {
            TT && yT(wT)
          })).catch((TT => {
            console.error(`Failed to load the page copy for ${NT.name}`, TT)
          })), () => {
            TT = !1
          }
        }), [NT]), !NT || !dT || dT.name !== NT.name) return null;
      const rT = (0, LT.e)(dT),
        xT = new Set((0, ET.c)((0, iT.t)()).map((TT => (0, eT.p)(TT)))),
        YT = dT.similarGames.filter((TT => xT.has((0, eT.p)(TT))));
      return (0, KT.jsx)("div", {
        className: "GamePageContent",
        children: (0, KT.jsxs)("div", {
          className: "GamePageContentColumns",
          children: [(0, KT.jsxs)("section", {
            className: "GamePageContentSection",
            children: [(0, KT.jsx)("h2", {
              children: rT.whatIs
            }), dT.whatIs.map((TT => (0, KT.jsx)("p", {
              children: TT
            }, TT)))]
          }), (0, KT.jsxs)("section", {
            className: "GamePageContentSection",
            children: [(0, KT.jsx)("h2", {
              children: rT.howToPlay
            }), dT.howToPlay.map((TT => (0, KT.jsx)("p", {
              children: TT
            }, TT)))]
          }), (0, KT.jsxs)("section", {
            className: "GamePageContentSection",
            children: [(0, KT.jsx)("h2", {
              children: rT.features
            }), (0, KT.jsx)("ul", {
              children: dT.features.map((TT => (0, KT.jsx)("li", {
                children: TT
              }, TT)))
            })]
          }), (0, KT.jsxs)("aside", {
            className: "GamePageContentSection",
            children: [(0, KT.jsx)("h2", {
              children: rT.tips
            }), (0, KT.jsx)("ul", {
              children: dT.tips.map((TT => (0, KT.jsx)("li", {
                children: TT
              }, TT)))
            })]
          }), (0, KT.jsxs)("section", {
            className: "GamePageContentSection GamePageContentFaq",
            children: [(0, KT.jsx)("h2", {
              children: rT.faq
            }), dT.faq.map((TT => {
              let {
                question: wT,
                answer: NT
              } = TT;
              return (0, KT.jsxs)("div", {
                className: "GamePageContentFaqItem",
                children: [(0, KT.jsx)("h3", {
                  children: wT
                }), (0, KT.jsx)("p", {
                  children: NT
                })]
              }, wT)
            }))]
          }), YT.length > 0 && (0, KT.jsxs)("nav", {
            className: "GamePageContentSection GamePageContentSimilarGamesSection",
            children: [(0, KT.jsx)("h2", {
              children: rT.similarGames
            }), (0, KT.jsx)("ul", {
              className: "GamePageContentSimilarGames",
              children: YT.map((TT => (0, KT.jsx)("li", {
                children: (0, KT.jsx)(cT.g, {
                  source: {
                    type: "game",
                    gameNameWithVariation: TT
                  },
                  entrySource: "other",
                  gameWidth: "100%",
                  useLongRatio: !0
                })
              }, TT)))
            })]
          })]
        })
      })
    }
    var PT = NT(1842),
      qT = NT(1763),
      zT = NT(120),
      sT = NT(1876),
      aT = NT(1345),
      pT = NT(37438),
      nT = NT(2077),
      vT = NT(1901),
      JT = NT(1891),
      OT = NT(1995),
      CT = NT(1848),
      ZT = NT(1720),
      IT = NT(2904),
      tT = NT(4643),
      QT = NT(753),
      HT = NT(741),
      Tw = NT(433),
      ww = NT(1290),
      Nw = NT(1920),
      dw = NT(1187),
      yw = NT(1182),
      rw = NT(26),
      xw = NT(4280),
      Yw = NT(143),
      Gw = NT(4262),
      ow = NT(414),
      Vw = NT(8865),
      hw = NT(2820),
      mw = NT(1535);

    function Ww(TT) {
      let {
        preview: wT,
        isBroken: NT
      } = TT;
      const dT = null === wT ? null : (0, xT.e)(wT, "small"),
        yT = (0, rT.f)(null !== dT && void 0 !== dT ? dT : xT.q);
      return null === wT ? (0, KT.jsx)("div", {
        className: FT()("FeaturedGamesPopupSlotThumbnail FeaturedGamesPopupSlotThumbnailEmpty", {
          FeaturedGamesPopupSlotThumbnailBroken: NT
        }),
        children: (0, KT.jsx)(qT.d, {
          name: NT ? "triangle-exclamation" : "star"
        })
      }) : (0, KT.jsx)("div", {
        className: FT()("FeaturedGamesPopupSlotThumbnail", GT.h),
        style: (0, GT.e)(yT),
        role: "img",
        "aria-label": wT.name,
        children: (0, KT.jsx)(GT.c, {
          image: yT
        })
      })
    }

    function Bw(TT) {
      let {
        schematicId: wT,
        gameName: NT
      } = TT;
      const {
        userContext: dT
      } = (0, fT.b)(), rT = (0, hw.c)(), [xT, YT] = (0, ST.useState)(null), [GT, oT] = (0, ST.useState)(null), [VT, hT] = (0, ST.useState)(!1), mT = (0, ST.useCallback)((() => {
        oT(null), sT.e.getFeaturedGames(dT).then((TT => {
          rT.current && YT(TT.slots)
        })).catch((TT => {
          console.error("Failed to get featured games", TT), rT.current && oT("Failed to load featured games")
        }))
      }), [dT, rT]);
      (0, ST.useEffect)((() => {
        mT()
      }), [mT]);
      const BT = (TT, wT) => {
        VT || (hT(!0), sT.e.setFeaturedGame(dT, TT, wT).then((() => {
          rT.current && mT()
        })).catch((TT => {
          console.error("Failed to set featured game", TT), rT.current && oT("Failed to update the featured slot")
        })).finally((() => {
          rT.current && hT(!1)
        })))
      };
      return (0, KT.jsxs)("div", {
        className: "FeaturedGamesPopupBody",
        children: [(0, KT.jsx)(mw.b, {
          role: "heading",
          "aria-level": 1,
          children: "Featured Games"
        }), !xT && !GT && (0, KT.jsx)("div", {
          className: "FeaturedGamesPopupLoader",
          children: (0, KT.jsx)(PT.b, {})
        }), GT && (0, KT.jsx)("div", {
          className: "FeaturedGamesPopupError",
          children: GT
        }), xT && (0, KT.jsxs)(KT.Fragment, {
          children: [(0, KT.jsx)("div", {
            className: "FeaturedGamesPopupSlots",
            children: xT.map((TT => {
              const NT = TT.schematicId === wT,
                dT = null === TT.schematicId,
                {
                  categoryGroup: rT
                } = yT.G[TT.slotId];
              return (0, KT.jsxs)("div", {
                className: "FeaturedGamesPopupSlot",
                children: [(0, KT.jsx)(Ww, {
                  preview: TT.preview,
                  isBroken: !dT
                }), (0, KT.jsxs)("div", {
                  className: "FeaturedGamesPopupSlotText",
                  children: [(0, KT.jsxs)("div", {
                    className: "FeaturedGamesPopupSlotLabel",
                    children: [(0, yT.ab)(rT), " \xb7 position", " ", (0, yT.K)(TT.slotId, yT.Eb) + 1, " of", " ", (0, yT.Ab)(rT, yT.Eb)]
                  }), dT && (0, KT.jsx)("div", {
                    className: "FeaturedGamesPopupSlotEmpty",
                    children: "Empty"
                  }), !dT && null !== TT.preview && (0, KT.jsx)("div", {
                    className: "FeaturedGamesPopupSlotGame",
                    children: TT.preview.name
                  }), !dT && null === TT.preview && (0, KT.jsxs)("div", {
                    className: "FeaturedGamesPopupSlotMissing",
                    children: [(0, KT.jsx)(qT.d, {
                      name: "triangle-exclamation"
                    }), " Pinned game is no longer published"]
                  })]
                }), (0, KT.jsxs)("div", {
                  className: "FeaturedGamesPopupSlotActions",
                  children: [dT && (0, KT.jsxs)(WT.r, {
                    className: "FeaturedGamesPopupSlotButton",
                    onClick: () => {
                      BT(TT.slotId, wT)
                    },
                    disabled: VT,
                    children: [(0, KT.jsx)(qT.d, {
                      name: "star"
                    }), " Feature here"]
                  }), !dT && !NT && (0, KT.jsxs)(WT.W, {
                    className: "FeaturedGamesPopupSlotButton",
                    onClick: () => {
                      BT(TT.slotId, wT)
                    },
                    disabled: VT,
                    children: [(0, KT.jsx)(qT.d, {
                      name: "star"
                    }), " Replace"]
                  }), !dT && (0, KT.jsxs)(WT.Q, {
                    className: "FeaturedGamesPopupSlotButton",
                    onClick: () => {
                      BT(TT.slotId, null)
                    },
                    disabled: VT,
                    children: [(0, KT.jsx)(qT.d, {
                      name: "xmark"
                    }), " Clear"]
                  })]
                })]
              }, TT.slotId)
            }))
          }), (0, KT.jsx)("p", {
            className: "FeaturedGamesPopupHint",
            children: "A game leaves its slot once it ranks higher on its own."
          })]
        })]
      })
    }
    var Fw = NT(6812),
      Rw = NT(6553),
      Sw = NT(5962);
    const Aw = 8,
      Dw = 12;

    function Mw(TT) {
      let {
        customLobbies: wT,
        favouriteLobbies: NT,
        toggleLikeLobby: dT,
        showReport: yT
      } = TT;
      const [rT, xT] = (0, ST.useState)(Aw);
      return (0, ST.useEffect)((() => {
        if (rT >= wT.length) return;
        let TT = !0;
        return (0, Sw.h)().then((() => {
          TT && xT(rT + Dw)
        })), () => {
          TT = !1
        }
      }), [rT, wT.length]), (0, KT.jsx)(KT.Fragment, {
        children: wT.slice(0, rT).map((TT => (0, KT.jsx)(Rw.h, {
          customLobby: TT,
          favouriteLobbies: NT,
          toggleLikeLobby: dT,
          showReport: yT
        }, TT.name)))
      })
    }
    var uw = NT(6556),
      fw = NT(6575),
      kw = NT(6533),
      Xw = NT(6099),
      Uw = NT(6742),
      lw = NT(2932),
      bw = NT(2035);
    var gw = NT(11694);
    var ew = NT(389);
    const Lw = {
      skyblock: [NT(40017).d]
    };
    var Ew = NT(727);
    const iw = {
      listedVariations: null,
      backgroundImage: xT.q,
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

    function Kw(TT, wT) {
      const NT = Yw.g[TT.schematicId];
      return {
        listedVariations: [],
        backgroundImage: (0, xT.e)(TT, "large"),
        badges: [],
        category: TT.gameCategory,
        title: void 0 !== (null === NT || void 0 === NT ? void 0 : NT.title) ? wT(NT.title) : TT.name,
        variationTitle: null,
        description: void 0 !== (null === NT || void 0 === NT ? void 0 : NT.description) ? wT(NT.description) : TT.description,
        ownerSocialPreviewWithoutLocation: "owner" in TT ? TT.owner : null,
        ccu: TT.ccu,
        favourites: TT.favourites,
        isFavourite: null,
        useRejoinLastLobbyButton: "persistWorld" in TT ? TT.persistWorld : null,
        showWorldsInsteadOfCustomLobbies: !1,
        canCreateCustomLobbies: !0,
        countdownInformation: null
      }
    }

    function jw(TT) {
      var wT, NT, dT;
      return null !== (wT = null !== (NT = (0, ew.o)() ? function(TT) {
        for (const [wT, NT] of Object.entries(Lw)) {
          const dT = [wT, ...NT.map((TT => (0, Tw.Xb)(wT, TT)))];
          if (dT.includes(TT)) return dT
        }
        return null
      }(TT) : null) && void 0 !== NT ? NT : null === (dT = Yw.c[TT]) || void 0 === dT ? void 0 : dT.listedVariations) && void 0 !== wT ? wT : null
    }
    const Pw = (0, Gw.c)() ? (0, ST.lazy)((() => Promise.all([NT.e(296), NT.e(327), NT.e(295), NT.e(307), NT.e(275)]).then((() => NT(53017))))) : null;

    function qw() {
      const {
        gameNameWithVariation: TT
      } = (0, vT.F)();
      if ((0, ST.useEffect)(Xw.l, []), TT && (0, QT.r)(TT)) return (0, KT.jsx)(zw, {
        urlId: TT
      }, TT);
      const wT = TT && (0, HT.l)(TT) ? TT : "firstParty";
      return (0, KT.jsx)(aw, {}, wT)
    }

    function zw(TT) {
      let {
        urlId: wT
      } = TT;
      const {
        t: NT
      } = (0, oT.G)(), {
        userContext: dT,
        isUserContextUpdating: yT
      } = (0, fT.b)(), rT = (0, ST.useMemo)((() => (0, nT.i)(wT)), [wT]);
      (0, ST.useMemo)((() => {
        if (null === rT) return;
        const TT = aT.userContextManager.peekCurrentUserContext();
        (null !== TT ? sT.e.getGame(TT, rT.schematicId) : aT.userContextManager.getCurrentUserContext().then((TT => sT.e.getGame(TT, rT.schematicId)))).catch((TT => {
          null === (0, sT.l)(TT) && console.error(`Failed to get the custom game ${rT.schematicId}`, TT), (0, nT.e)(wT)
        }))
      }), [rT, wT]);
      const [xT, YT] = (0, ST.useState)(null), GT = (0, pT.d)();
      (0, ST.useEffect)((() => {
        if (null !== rT || yT) return;
        let TT = !0;
        return sT.e.getGameByUrlId(dT, wT).then((dT => {
          TT && (dT.takenDown ? sw(NT, dT) : YT({
            urlId: wT,
            game: dT
          }))
        })).catch((dT => {
          const yT = null !== (0, sT.l)(dT);
          yT || console.error(`Failed to find the custom game with urlId ${wT}`, dT), TT && (yT ? sw(NT, null) : (0, JT.navigateToHomePage)())
        })), () => {
          TT = !1
        }
      }), [wT, rT, yT, dT, NT]);
      const VT = null !== rT && void 0 !== rT ? rT : (null === xT || void 0 === xT ? void 0 : xT.urlId) === wT ? xT.game : null;
      return null === VT ? (0, KT.jsx)(PT.b, {}) : GT ? (0, KT.jsx)(aw, {
        gameNameWithVariation: (0, HT.y)(VT.schematicId),
        knownCustomGame: VT
      }, VT.schematicId) : null
    }

    function sw(TT, wT) {
      (0, JT.navigateToHomePage)(), (0, gw.g)(TT, wT)
    }

    function aw(TT) {
      var wT, NT, YT, BT, LT, ET, iT, cT;
      let {
        gameNameWithVariation: PT,
        knownCustomGame: aT = null
      } = TT;
      const {
        t: pT
      } = (0, oT.G)();
      (0, xw.e)();
      const nT = (0, xw.j)(),
        {
          userContext: CT,
          isUserContextUpdating: QT
        } = (0, fT.b)(),
        Gw = (0, kw.f)(),
        hw = (0, JT.useNavigatePreserveSearch)(),
        mw = (0, vT.F)(),
        Ww = (0, ST.useMemo)((() => PT ? {
          gameNameWithVariation: PT
        } : mw), [PT, mw]),
        Sw = (0, dw.n)(Ww),
        Aw = (0, ST.useMemo)((() => {
          const TT = function(TT) {
            var wT, NT;
            const dT = jw(TT);
            if (!dT || 0 === dT.length || dT.includes(TT)) return TT;
            const yT = VT.i.getItem((0, DT.m)(TT));
            if (yT && dT.includes(yT)) return yT;
            return null !== (wT = null === (NT = Yw.c[TT]) || void 0 === NT ? void 0 : NT.defaultListedVariation) && void 0 !== wT ? wT : dT[0]
          }(Sw.gameNameWithVariation);
          return TT === Sw.gameNameWithVariation ? Sw : {
            ...Sw,
            gameNameWithVariation: TT
          }
        }), [Sw]);
      (0, ST.useEffect)((() => {
        const TT = Sw.gameNameWithVariation;
        Aw.gameNameWithVariation !== TT && TT !== (0, Tw._b)(TT) && hw((0, eT.t)(Aw.gameNameWithVariation), {
          replace: !0
        })
      }), [Aw.gameNameWithVariation, Sw.gameNameWithVariation, hw]);
      const Dw = (0, lw.l)({
        kind: "play",
        gameNameWithVariation: Aw.gameNameWithVariation,
        lobbyName: null
      });
      var Xw;
      Xw = Sw.gameNameWithVariation, (0, ST.useEffect)((() => (bw.d.setViewingGame(Xw), () => {
        bw.d.setViewingGame(null)
      })), [Xw]);
      const [gw, ew] = (0, ST.useState)(""), Lw = ST.useRef(null), [qw, zw] = (0, ST.useState)(), aw = (0, HT.l)(Aw.gameNameWithVariation), nw = (0, ST.useMemo)((() => aw ? null : function(TT, wT, NT) {
        var dT, yT;
        const rT = Yw.c[TT];
        return (0, Ew.s)(rT) ? null : {
          listedVariations: jw(TT),
          backgroundImage: (0, xT.k)(TT, (0, xT.d)(rT)),
          badges: (0, hT.filterBadges)(rT.badges),
          category: rT.type,
          title: NT(rT.title),
          variationTitle: rT.variationTitle ? NT(rT.variationTitle) : null,
          description: NT(rT.description),
          ownerSocialPreviewWithoutLocation: null,
          ccu: null !== wT ? null !== (dT = wT[TT]) && void 0 !== dT ? dT : 0 : null,
          favourites: null,
          isFavourite: null,
          useRejoinLastLobbyButton: rT.useRejoinLastLobbyButton,
          showWorldsInsteadOfCustomLobbies: rT.showWorldsInsteadOfCustomLobbies,
          canCreateCustomLobbies: null === (yT = rT.canCreateCustomLobbies) || void 0 === yT || yT,
          countdownInformation: (0, DT.j)(TT)
        }
      }(Aw.gameNameWithVariation, nT, pT)), [aw, Aw.gameNameWithVariation, nT, pT]), [vw, Jw] = (0, ST.useState)(!1), [Ow, Cw] = (0, ST.useState)(null), [Zw, Iw] = (0, ST.useState)((() => aT ? Kw(aT, pT) : iw)), tw = null !== nw && void 0 !== nw ? nw : Zw, [Qw] = (0, ST.useState)(tw === iw), Hw = (0, rT.f)(tw.backgroundImage, {
        keepPrevious: !0,
        decode: !0
      }), {
        recentlyPlayedPublicLobbies: TN,
        recentlyPlayedCustomLobbies: wN
      } = (0, ST.useMemo)((() => function(TT, wT, NT, dT) {
        var yT;
        const rT = TT => {
            const NT = (0, HT.s)(TT),
              dT = wT.find((wT => "custom" === wT.type ? wT.schematicId === NT : wT.gameNameWithVariation === TT));
            return dT ? [...dT.recentLobbies] : []
          },
          xT = (0, hT.getRecentGameNameWithVariationLobbiesKey)(TT),
          YT = null !== (yT = VT.i.getItem(xT)) && void 0 !== yT ? yT : [],
          GT = [...rT(TT), ...YT],
          oT = [];
        for (const VT of GT)(0, ow.z)(VT) && !oT.includes(VT) && oT.push(VT);
        let mT = GT;
        if (NT) {
          const TT = rT("classic_worlds"),
            wT = GT.filter((wT => !TT.includes(wT)));
          mT = [...TT, ...wT]
        }
        const WT = [],
          BT = !1 === dT ? [] : mT;
        for (const VT of BT)(0, ow.z)(VT) || WT.includes(VT) || WT.push(VT);
        return {
          recentlyPlayedPublicLobbies: oT,
          recentlyPlayedCustomLobbies: WT
        }
      }(Aw.gameNameWithVariation, Gw, tw.showWorldsInsteadOfCustomLobbies, tw.canCreateCustomLobbies)), [Aw.gameNameWithVariation, Gw, tw.showWorldsInsteadOfCustomLobbies, tw.canCreateCustomLobbies]), [NN, dN] = (0, ST.useState)(!0), [yN, rN] = (0, ST.useState)([]), [xN, YN] = (0, ST.useState)(null), [GN, oN] = (0, ST.useState)("explore"), VN = (0, ST.useRef)(!1), hN = (0, ST.useCallback)((TT => {
        (0, AT.unstable_batchedUpdates)((() => {
          zw(TT), Iw((wT => ({
            ...Kw(TT, pT),
            isFavourite: wT.isFavourite
          })))
        }))
      }), [pT]);
      (0, ST.useEffect)((() => {
        null === rw.b.get("gameEntrySource") && (0, rw.f)("gameInformationPageDirect")
      }), []);
      const mN = (0, ST.useRef)(null);
      (0, ST.useEffect)((() => {
        const TT = TT => {
            mN.current = TT.target instanceof Element ? TT.target.closest("a, button") : null
          },
          wT = TT => {
            "Tab" === TT.key && (mN.current = null)
          };
        return document.addEventListener("pointerdown", TT, !0), document.addEventListener("keydown", wT, !0), () => {
          document.removeEventListener("pointerdown", TT, !0), document.removeEventListener("keydown", wT, !0)
        }
      }), []), (0, kT.e)("Enter", (TT => {
        const wT = TT.target instanceof Element ? TT.target : null;
        if (TT.defaultPrevented || null !== wT && void 0 !== wT && wT.closest("input, textarea, select")) return;
        const NT = null === wT || void 0 === wT ? void 0 : wT.closest("a, button");
        NT && NT !== mN.current || (TT.preventDefault(), kN())
      })), (0, XT.e)(JT.navigateToHomePage);
      const WN = TN.length > 0 || wN.length > 0,
        BN = TN[0],
        FN = Dw.asksLeader || !tw.useRejoinLastLobbyButton || 0 === TN.length,
        RN = aw && null === tw.ownerSocialPreviewWithoutLocation,
        SN = CT.getPlayerName() === (null === qw || void 0 === qw || null === (wT = qw.owner) || void 0 === wT ? void 0 : wT.name),
        AN = null !== (NT = null === (YT = tw.badges.find((TT => "event" === TT.type))) || void 0 === YT ? void 0 : YT.event) && void 0 !== NT ? NT : null,
        DN = FN ? WT.m : WT.f,
        MN = function(TT, wT, NT, dT) {
          const yT = void 0 === wT || NT ? null : dT("homePage:rejoinLobbyNumber", {
            number: wT
          });
          return TT.length > 0 ? {
            target: TT,
            label: dT("general:join"),
            reserveLabel: yT
          } : {
            target: wT,
            label: null !== yT && void 0 !== yT ? yT : dT("general:join"),
            reserveLabel: null
          }
        }(gw, BN, !FN, pT),
        uN = (0, KT.jsx)(mT.e, {
          tooltipInner: (0, KT.jsx)("div", {
            children: pT("homePage:quickPlayInfo")
          }),
          hoverOnly: !0,
          children: (0, KT.jsx)(DN, {
            className: "GameInformationButton",
            padDefaultFocus: FN,
            disabled: Dw.requested,
            onClick: () => {
              kN()
            },
            children: (0, KT.jsxs)("div", {
              className: "GameInformationButtonInner",
              children: [FN && !Dw.requested && (0, KT.jsxs)(KT.Fragment, {
                children: [(0, KT.jsx)(qT.d, {
                  name: "play"
                }), " "]
              }), (0, lw.b)(pT, Dw, "homePage:quickPlay")]
            })
          })
        });
      (0, ST.useEffect)((() => {
        if (!aw || QT) return;
        let TT = !0;
        const wT = (0, HT.s)(Aw.gameNameWithVariation);
        return sT.e.getGame(CT, wT).then((wT => {
          TT && (wT.takenDown ? Cw({
            ownGame: wT
          }) : hN(wT))
        })).catch((wT => {
          const NT = null !== (0, sT.l)(wT);
          NT || console.error("Failed to get Custom Game information", wT), TT && (NT ? Cw({
            ownGame: null
          }) : (0, JT.navigateToHomePage)())
        })), sT.e.getFavouriteGames(CT).then((NT => {
          TT && Iw((TT => ({
            ...TT,
            isFavourite: NT.includes(wT)
          })))
        })).catch((wT => {
          console.error("Failed to get favourite games", wT), TT && Jw(!0)
        })), () => {
          TT = !1
        }
      }), [aw, QT, Aw.gameNameWithVariation, hN, CT]), (0, ST.useEffect)((() => {
        null !== Ow && sw(pT, Ow.ownGame)
      }), [Ow, pT]);
      const fN = !aw && null === nw;

      function kN(TT) {
        (0, lw.k)(Aw.gameNameWithVariation, null !== TT && void 0 !== TT ? TT : null, "game_page", void 0 !== TT) || function(TT) {
          (0, Uw.i)();
          const wT = void 0 === TT ? (0, yw.k)() : null;
          hw(null !== wT && void 0 !== wT ? wT : (0, MT.c)(Aw.gameNameWithVariation, TT))
        }(TT)
      }(0, ST.useEffect)((() => {
        fN && (0, JT.navigateToHomePage)()
      }), [fN]), (0, ST.useEffect)((() => {
        if (!1 === tw.canCreateCustomLobbies) return;
        let TT = !0;
        return null !== tw.showWorldsInsteadOfCustomLobbies && !1 === QT && (dN(!0), sT.e.getFavouriteLobbies(CT).then((TT => {
          YN(TT)
        })), sT.e.getOpenCustomLobbies(CT, {
          gameNameWithVariation: tw.showWorldsInsteadOfCustomLobbies ? "classic" : Aw.gameNameWithVariation,
          onlyOwnedLobbies: "owned" === GN,
          onlyFavouriteLobbies: "favourite" === GN
        }).then((wT => {
          TT && (0, AT.unstable_batchedUpdates)((() => {
            rN(wT), dN(!1)
          }))
        })).catch((wT => {
          console.error("Failed to get open custom lobbies", wT), TT && dN(!1)
        }))), () => {
          TT = !1
        }
      }), [QT, Aw, GN, tw.showWorldsInsteadOfCustomLobbies, tw.canCreateCustomLobbies, CT]);
      const XN = (0, ST.useCallback)((async TT => {
          try {
            if (!xN) return;
            xN.includes(TT) ? (sT.e.unfavouriteLobby(CT, TT), YN(xN.filter((wT => wT !== TT)))) : (sT.e.favouriteLobby(CT, TT).catch((TT => {
              console.error("Failed to favourite lobby", TT)
            })), YN([...xN, TT]))
          } catch (wT) {
            console.error("Failed to like lobby", wT)
          }
        }), [CT, xN]),
        UN = (null === qw || void 0 === qw ? void 0 : qw.schematicId) === (0, HT.s)(Sw.gameNameWithVariation) ? qw : null,
        lN = UN && (0, eT.B)(Sw.gameNameWithVariation, (TT => pT(TT)), UN);
      (0, OT.f)(UN && (0, eT.t)(Sw.gameNameWithVariation, UN));
      const bN = zT.featureFlags.canUseCustomLobbies && !0 === tw.canCreateCustomLobbies;
      (0, ST.useEffect)((() => {
        bN && (0, IT.i)()
      }), [bN]);
      const gN = (0, KT.jsx)("div", {
        className: "GameInformationPageContentAnchor",
        children: (0, KT.jsx)(jT, {
          gameNameWithVariation: Aw.gameNameWithVariation
        })
      });
      return (0, KT.jsx)(KT.Fragment, {
        children: (0, KT.jsxs)("article", {
          className: FT()("GameInformation", {
            GameInformationFadeIn: Qw,
            GameInformationReleaseCountdown: "releaseCountdown" === (null === (BT = tw.countdownInformation) || void 0 === BT ? void 0 : BT.type)
          }),
          children: [lN && (0, KT.jsx)(uT.d, {
            meta: lN
          }), (0, KT.jsxs)("div", {
            className: "GameInformationInner",
            children: [(0, KT.jsxs)("div", {
              className: "GameInformationTop",
              children: [(0, KT.jsxs)("div", {
                className: "GameInformationTopBackgroundContainer",
                children: [(0, KT.jsx)("div", {
                  className: "GameInformationTopBackgroundColor"
                }), (0, KT.jsx)("div", {
                  className: FT()("GameInformationTopBackgroundImage", GT.h),
                  style: (0, GT.e)(Hw),
                  children: (0, KT.jsx)(GT.c, {
                    image: Hw
                  })
                })]
              }), (0, KT.jsxs)("div", {
                className: "GameInformationTopLeft",
                children: [(0, KT.jsx)(Fw.b, {}), (0, KT.jsxs)("div", {
                  className: "GameInformationTopLeftBody",
                  children: [(0, KT.jsxs)("div", {
                    className: "GameInformationHeader",
                    children: [(0, KT.jsxs)("div", {
                      className: FT()("GameInformationHeaderTagList", {
                        GameInformationHeaderTagListPending: RN
                      }),
                      children: [tw.badges.map((TT => (0, KT.jsx)(dT.d, {
                        level: 3,
                        surface: "page",
                        className: `GameInformationHeaderTag AnimFadeInScaleUp ${TT.type}`,
                        children: (0, KT.jsx)(bT.e, {
                          badge: TT
                        })
                      }, TT.type))), aw && (0, KT.jsx)(dT.d, {
                        level: 3,
                        surface: "page",
                        className: "GameInformationHeaderTag playerCrafted AnimFadeInScaleUp",
                        children: (0, KT.jsx)(lT.d, {
                          text: (0, yT.X)({
                            type: "playerCrafted"
                          })
                        })
                      }), tw.category && (0, KT.jsx)(dT.d, {
                        level: 3,
                        surface: "page",
                        className: "GameInformationHeaderTag CustomGameCategory AnimFadeInScaleUp",
                        children: (0, KT.jsx)(lT.d, {
                          text: [{
                            str: (0, yT._)(tw.category).toUpperCase()
                          }]
                        })
                      }), null !== tw.ccu && (0, KT.jsxs)(dT.d, {
                        level: 3,
                        surface: "raised",
                        className: "CustomGameChip CustomGameChipCcu AnimFadeIn",
                        children: [(0, KT.jsx)(qT.d, {
                          name: "user"
                        }), (0, ow.G)(tw.ccu), " online"]
                      }), null !== tw.ownerSocialPreviewWithoutLocation && (0, KT.jsxs)(dT.d, {
                        level: 3,
                        surface: "raised",
                        className: "CustomGameChip CustomGameChipOwner AnimFadeIn",
                        children: [(0, KT.jsx)("span", {
                          children: "Made by"
                        }), (0, KT.jsx)(tT.i, {
                          playerSocialPreview: {
                            ...tw.ownerSocialPreviewWithoutLocation,
                            location: {
                              status: "offline"
                            }
                          },
                          showLocation: !1,
                          linkToProfile: !0
                        })]
                      }), RN && (0, KT.jsxs)(dT.d, {
                        level: 3,
                        surface: "raised",
                        className: "CustomGameChip CustomGameChipOwner",
                        children: [(0, KT.jsx)("span", {
                          children: "Made by"
                        }), (0, KT.jsx)("div", {
                          className: "CustomGameChipOwnerPlaceholder"
                        })]
                      }), null !== tw.favourites && (null !== tw.isFavourite || aw && !vw) && (0, KT.jsx)(WT.w, {
                        onClick: () => {
                          ! function() {
                            if (!0 !== VN.current && (VN.current = !0, null !== tw.isFavourite)) {
                              const TT = (0, HT.s)(Aw.gameNameWithVariation);
                              let wT;
                              tw.isFavourite ? (wT = -1, sT.e.unfavouriteGame(CT, TT).catch((TT => {
                                console.error("Failed to get unfavourite game", TT)
                              })).finally((() => {
                                VN.current = !1
                              }))) : (wT = 1, sT.e.favouriteGame(CT, TT).catch((TT => {
                                console.error("Failed to get favourite game", TT)
                              })).finally((() => {
                                VN.current = !1
                              }))), Iw((TT => ({
                                ...TT,
                                isFavourite: !TT.isFavourite
                              }))), Iw((TT => ({
                                ...TT,
                                favourites: TT.favourites + wT
                              })))
                            }
                          }()
                        },
                        isLiked: null !== (LT = tw.isFavourite) && void 0 !== LT && LT,
                        disabled: null === tw.isFavourite,
                        className: FT()("CustomGameChip AnimFadeIn", {
                          CustomGameChipPending: null === tw.isFavourite
                        })
                      }, null === tw.isFavourite ? "pending" : "known"), aw && !RN && zT.featureFlags.useSocialFeatures && !SN && (0, KT.jsx)(uw.d, {
                        targetType: "customGame",
                        targetId: (0, HT.s)(Aw.gameNameWithVariation),
                        className: "CustomGameChip AnimFadeIn"
                      }), (CT.playerHasRank("developer") || CT.playerHasRank("admin") && SN) && (0, KT.jsxs)(WT.m, {
                        className: "CustomGameChip AnimFadeIn",
                        onClick: () => {
                          hw((0, Nw.m)((0, ww.e)(Aw.gameNameWithVariation, !0)))
                        },
                        children: [(0, KT.jsx)(qT.d, {
                          name: "star-christmas"
                        }), " ", pT("studio:viewInStudio")]
                      }), aw && CT.playerHasRank("developer") && (0, KT.jsxs)(WT.f, {
                        className: "CustomGameChip AnimFadeIn",
                        onClick: () => {
                          (0, Vw.d)({
                            schematicId: (0, HT.s)(Aw.gameNameWithVariation),
                            canOverride: !0
                          })
                        },
                        children: [(0, KT.jsx)(qT.d, {
                          name: "circle-info"
                        }), " Approval Info"]
                      }), aw && CT.playerHasRank("developer") && (0, KT.jsxs)(WT.f, {
                        className: "CustomGameChip AnimFadeIn",
                        onClick: () => {
                          ZT.NotificationProvider.showCustomPopup({
                            body: () => (0, KT.jsx)(Bw, {
                              schematicId: (0, HT.s)(Aw.gameNameWithVariation),
                              gameName: tw.title
                            }),
                            middleScreenPopupClassName: "FeaturedGamesPopup",
                            onClose: () => {},
                            unlockPointerKey: "featuredGamesPopup"
                          })
                        },
                        children: [(0, KT.jsx)(qT.d, {
                          name: "star"
                        }), " Featured Games"]
                      }), "updateCountdown" === (null === (ET = tw.countdownInformation) || void 0 === ET ? void 0 : ET.type) && (0, KT.jsxs)(dT.d, {
                        level: 3,
                        className: "CustomGameChip GameChipUpdateCountdown AnimFadeIn",
                        children: [(0, KT.jsxs)("div", {
                          className: "GameChipUpdateCountdownTop",
                          children: ["Update in ", (0, KT.jsx)(UT.c, {
                            toTime: tw.countdownInformation.countdownToTime
                          })]
                        }), (0, KT.jsx)("div", {
                          className: "GameChipUpdateCountdownBottom",
                          children: tw.countdownInformation.previewText
                        })]
                      })]
                    }, RN ? "pending" : "shown"), (0, KT.jsxs)("header", {
                      className: "GameInformationTitle",
                      children: [(0, KT.jsx)("div", {
                        className: "GameInformationTitleAndChips",
                        children: (0, KT.jsxs)("h1", {
                          className: "GameInformationTitleText FullyFancyText",
                          children: [tw.title, " ", tw.variationTitle && (null === (iT = Yw.c[Aw.gameNameWithVariation]) || void 0 === iT ? void 0 : iT.variationThumbnailUseBigRatio) && (0, KT.jsx)("span", {
                            className: "GameInformationTitleVariation",
                            children: tw.variationTitle
                          })]
                        })
                      }), tw.listedVariations && tw.listedVariations.length > 1 && (0, KT.jsx)("div", {
                        className: FT()("GameInformationVariationList", {
                          GameInformationVariationListBig: null === (cT = Yw.c[Aw.gameNameWithVariation]) || void 0 === cT ? void 0 : cT.variationThumbnailUseBigRatio
                        }),
                        children: tw.listedVariations.map((TT => {
                          var wT, NT;
                          return (0, KT.jsxs)(pw, {
                            variation: TT,
                            isSelected: Aw.gameNameWithVariation === TT,
                            children: [null !== nT && (0, KT.jsx)("div", {
                              className: "GameInformationVariationCCU AnimFadeIn",
                              children: (0, KT.jsxs)("div", {
                                className: "GameInformationVariationCCUInner",
                                children: [(0, KT.jsx)(qT.d, {
                                  name: "user"
                                }), " ", (0, ow.G)(null !== (wT = nT[TT]) && void 0 !== wT ? wT : 0)]
                              })
                            }), (0, KT.jsx)("div", {
                              className: "GameInformationVariationTitle SmallTextBold",
                              children: pT(null !== (NT = Yw.c[TT].variationTitle) && void 0 !== NT ? NT : Yw.c[TT].title)
                            }), (0, KT.jsx)("div", {
                              className: "ThumbnailBadgesContainer",
                              children: (0, hT.filterBadges)(Yw.c[TT].badges).map((TT => (0, KT.jsx)("div", {
                                className: "ThumbnailBadgeContainer " + TT.type,
                                children: (0, KT.jsx)("div", {
                                  className: "ThumbnailBadgeMain",
                                  children: (0, KT.jsx)(bT.e, {
                                    badge: TT
                                  })
                                })
                              }, TT.type)))
                            })]
                          }, TT)
                        }))
                      })]
                    }), tw.description && (0, KT.jsx)("p", {
                      className: "GameInformationDescription",
                      children: tw.description
                    })]
                  }), (0, KT.jsxs)("div", {
                    className: "GameInformationButtonRows",
                    children: [(0, KT.jsxs)("div", {
                      className: "GameInformationButtonRow GameInformationButtonRowPrimary",
                      children: [!FN && (0, KT.jsx)(mT.e, {
                        tooltipInner: (0, KT.jsx)("div", {
                          children: pT("homePage:rejoinLobbyNumberInfo")
                        }),
                        hoverOnly: !0,
                        children: (0, KT.jsx)(WT.m, {
                          className: "GameInformationButton",
                          padDefaultFocus: !0,
                          onClick: () => {
                            kN(BN)
                          },
                          children: (0, KT.jsxs)("div", {
                            className: "GameInformationButtonInner",
                            children: [(0, KT.jsx)(qT.d, {
                              name: "play"
                            }), " ", pT("homePage:rejoinLobbyNumber", {
                              number: BN
                            })]
                          })
                        })
                      }), FN && uN]
                    }), (0, KT.jsxs)("div", {
                      className: "GameInformationButtonRow GameInformationButtonRowSecondary",
                      children: [!FN && uN, (0, KT.jsxs)("div", {
                        className: "JoinLobbyContainer",
                        children: [(0, KT.jsx)(qT.d, {
                          name: "magnifying-glass",
                          className: "JoinLobbyInputIcon"
                        }), (0, KT.jsx)(RT.b, {
                          className: "JoinLobbyInput",
                          placeholderText: pT("homePage:lobbyName"),
                          maxLength: ow.D,
                          domRef: Lw,
                          onValueChange: TT => {
                            TT = (0, ow.gb)(TT), ew(TT)
                          },
                          onEnter: () => {
                            kN(MN.target)
                          }
                        }), (0, KT.jsx)(WT.f, {
                          className: "JoinLobbyButton",
                          onClick: () => {
                            kN(MN.target)
                          },
                          children: (0, KT.jsxs)("span", {
                            className: "JoinLobbyButtonLabels",
                            children: [(0, KT.jsx)("span", {
                              children: MN.label
                            }), null !== MN.reserveLabel && (0, KT.jsx)("span", {
                              className: "JoinLobbyButtonLabelReserve",
                              "aria-hidden": "true",
                              children: MN.reserveLabel
                            })]
                          })
                        })]
                      })]
                    }), (0, KT.jsxs)("section", {
                      className: FT()("LobbyCollection RecentLobbyCollection", {
                        LobbyCollectionHidden: !WN
                      }),
                      children: [(0, KT.jsx)("div", {
                        className: "LobbyCollectionHeader RecentLobbyCollectionHeader",
                        children: (0, KT.jsxs)("div", {
                          className: "LobbyCollectionTitle",
                          children: [(0, KT.jsx)(qT.d, {
                            name: "clock-rotate-left"
                          }), WN && (0, KT.jsx)("h2", {
                            className: "VisuallyHidden",
                            children: pT("homePage:recentlyPlayedLobbies")
                          })]
                        })
                      }), (0, KT.jsx)(fw.e, {
                        lobbyGroups: [TN, wN],
                        onLobbyClick: TT => {
                          kN(TT)
                        },
                        keyPrefix: Aw.gameNameWithVariation
                      })]
                    })]
                  })]
                })]
              }), null !== AN && (0, KT.jsx)(gT.e, {
                eventName: AN,
                children: Pw && !aw && (0, KT.jsx)(ST.Suspense, {
                  fallback: null,
                  children: (0, KT.jsx)(Pw, {
                    gameNameWithVariation: Aw.gameNameWithVariation,
                    inEventPanel: !0
                  })
                })
              }), tw.description && (0, KT.jsx)("p", {
                className: "GameInformationDescription GameInformationDescriptionBelow",
                children: tw.description
              }), Pw && null === AN && !aw && (0, KT.jsx)(ST.Suspense, {
                fallback: null,
                children: (0, KT.jsx)(Pw, {
                  gameNameWithVariation: Aw.gameNameWithVariation,
                  inEventPanel: !1
                })
              })]
            }), bN && (0, KT.jsx)("div", {
              className: "GameInformationBottom",
              children: (0, KT.jsxs)("section", {
                className: "LobbyCollection",
                children: [(0, KT.jsxs)("div", {
                  className: FT()("LobbyCollectionHeader", {
                    SandboxWorldsLobbyCollectionHeader: !0 === tw.showWorldsInsteadOfCustomLobbies
                  }),
                  children: [!0 === tw.showWorldsInsteadOfCustomLobbies && (0, KT.jsxs)("h2", {
                    className: "LobbyCollectionTitle",
                    children: [(0, KT.jsx)(qT.d, {
                      name: "planet-ringed",
                      kit: "duotone"
                    }), (0, KT.jsxs)("div", {
                      className: "LobbyCollectionTitleText",
                      children: [(0, KT.jsx)("div", {
                        className: "LobbyCollectionTitleTextBackground"
                      }), pT("game:worlds")]
                    })]
                  }), !1 === tw.showWorldsInsteadOfCustomLobbies && (0, KT.jsxs)("h2", {
                    className: "LobbyCollectionTitle",
                    children: [(0, KT.jsx)(qT.d, {
                      name: "joystick"
                    }), (0, KT.jsxs)("div", {
                      className: "LobbyCollectionTitleText",
                      children: [(0, KT.jsx)("div", {
                        className: "LobbyCollectionTitleTextBackground"
                      }), pT("homePage:customLobbies")]
                    })]
                  }), (0, KT.jsx)(WT.W, {
                    onClick: () => {
                      oN("explore")
                    },
                    active: "explore" === GN,
                    children: pT("general:explore")
                  }), (0, KT.jsx)(WT.W, {
                    onClick: () => {
                      oN("favourite")
                    },
                    active: "favourite" === GN,
                    children: pT("homePage:favouriteLobbies")
                  }), (0, KT.jsx)(WT.W, {
                    onClick: () => {
                      oN("owned")
                    },
                    active: "owned" === GN,
                    children: pT("homePage:ownedLobbies")
                  })]
                }), (0, KT.jsxs)("div", {
                  className: "CustomLobbyList",
                  children: [(0, KT.jsxs)("div", {
                    className: "CustomLobbyListInner",
                    children: [(0, KT.jsx)(Rw.d, {
                      label: "Create",
                      gameNameWithVariation: Aw.gameNameWithVariation,
                      onClick: () => {
                        (0, IT.h)(Aw.gameNameWithVariation)
                      }
                    }), !0 === NN && (0, KT.jsx)(Rw.j, {}), !1 === NN && (0, KT.jsx)(Mw, {
                      customLobbies: yN,
                      favouriteLobbies: xN,
                      toggleLikeLobby: XN,
                      showReport: zT.featureFlags.useSocialFeatures && "owned" !== GN
                    })]
                  }), gN]
                })]
              })
            })]
          }), !bN && gN]
        })
      })
    }

    function pw(TT) {
      let {
        variation: wT,
        isSelected: NT,
        children: yT
      } = TT;
      const oT = Yw.c[wT],
        hT = (0, xT.k)(wT, (0, xT.n)(oT)),
        mT = (0, rT.f)(hT),
        WT = (0, YT.e)([(0, xT.g)(wT, (0, xT.d)(oT))]);
      return (0, KT.jsxs)(dT.d, {
        as: JT.LinkPreserveSearch,
        level: 3,
        surface: "raised",
        to: (0, eT.t)(wT),
        replace: !0,
        className: FT()("GameInformationVariation", GT.h, {
          SelectedGameInformationVariation: NT
        }),
        onClick: TT => {
          if (!(0, CT.b)(TT)) return;
          const NT = (0, DT.m)(wT);
          VT.i.setItem(NT, wT)
        },
        onMouseEnter: WT.start,
        onMouseLeave: WT.cancel,
        onFocus: WT.start,
        onBlur: WT.cancel,
        style: null !== mT.src ? {
          "--variation-art": `url(${mT.src})`
        } : void 0,
        children: [(0, KT.jsx)(GT.c, {
          image: mT
        }), yT]
      })
    }
  },
  8865: (TT, wT, NT) => {
    NT.d(wT, {
      d: () => DT
    });
    var dT = NT(78),
      yT = NT(1828),
      rT = NT(1876),
      xT = NT(2820),
      YT = NT(1337),
      GT = NT(1842),
      oT = NT(1734),
      VT = NT(1763),
      hT = NT(1318),
      mT = NT.n(hT),
      WT = NT(8862),
      BT = NT(1513);

    function FT(TT) {
      let {
        info: wT,
        className: NT
      } = TT;
      const {
        statusText: dT,
        rowText: yT
      } = (0, WT.f)();
      return (0, BT.jsxs)("div", {
        className: mT()("GameApprovalInfoDetails", NT),
        children: [(0, BT.jsxs)("div", {
          className: mT()("GameApprovalInfoSummary", wT.overallPassed ? "Passed" : "Failed"),
          children: [(0, BT.jsx)(VT.d, {
            name: wT.overallPassed ? "circle-check" : "circle-xmark"
          }), (0, BT.jsx)("span", {
            children: dT(wT.status)
          })]
        }), wT.rows.length > 0 && (0, BT.jsx)("div", {
          className: "GameApprovalInfoRows",
          children: wT.rows.map((TT => {
            const {
              label: wT,
              value: NT
            } = yT(TT);
            return (0, BT.jsxs)("div", {
              className: mT()("GameApprovalInfoRow", TT.passed ? "Passed" : "Failed"),
              children: [(0, BT.jsx)(VT.d, {
                name: TT.passed ? "check" : "xmark"
              }), (0, BT.jsxs)("div", {
                className: "GameApprovalInfoRowText",
                children: [(0, BT.jsx)("div", {
                  className: "GameApprovalInfoRowLabel",
                  children: wT
                }), null !== NT && (0, BT.jsx)("div", {
                  className: "GameApprovalInfoRowValue",
                  children: NT
                })]
              })]
            }, TT.kind)
          }))
        })]
      })
    }
    var RT = NT(1414),
      ST = NT(1720),
      AT = NT(1535);

    function DT(TT) {
      ST.NotificationProvider.showCustomPopup({
        body: () => (0, BT.jsx)(MT, {
          ...TT
        }),
        middleScreenPopupClassName: "ApprovalInfoPopup",
        onClose: () => {},
        unlockPointerKey: "approvalInfoPopup"
      })
    }

    function MT(TT) {
      let {
        schematicId: wT,
        canOverride: NT,
        onApprovalChanged: hT
      } = TT;
      const {
        t: mT
      } = (0, RT.G)(), {
        userContext: WT
      } = (0, YT.b)(), ST = (0, xT.c)(), [DT, MT] = (0, dT.useState)(null), [uT, fT] = (0, dT.useState)(null), [kT, XT] = (0, dT.useState)(!1), UT = (0, dT.useCallback)((() => {
        fT(null), rT.e.getGameApprovalInfo(WT, wT).then((TT => {
          ST.current && MT(TT)
        })).catch((TT => {
          console.error("Failed to get game approval info", TT), ST.current && fT(mT("studio:approvalLoadFailed"))
        }))
      }), [WT, wT, ST, mT]);
      (0, dT.useEffect)((() => {
        UT()
      }), [UT]);
      const lT = TT => {
        kT || (XT(!0), rT.e.setGameApproval(WT, wT, TT).then((() => {
          null === hT || void 0 === hT || hT(), ST.current && UT()
        })).catch((TT => {
          console.error("Failed to set game approval", TT)
        })).finally((() => {
          ST.current && XT(!1)
        })))
      };
      return (0, BT.jsxs)("div", {
        className: "ApprovalInfoPopupBody",
        children: [(0, BT.jsx)(AT.b, {
          role: "heading",
          "aria-level": 1,
          children: mT("studio:approvalTitle")
        }), !DT && !uT && (0, BT.jsx)("div", {
          className: "ApprovalInfoPopupLoader",
          children: (0, BT.jsx)(GT.b, {})
        }), uT && (0, BT.jsx)("div", {
          className: "ApprovalInfoPopupError",
          children: uT
        }), DT && (0, BT.jsxs)(BT.Fragment, {
          children: [(0, BT.jsx)(FT, {
            info: DT
          }), NT && (0, BT.jsxs)("div", {
            className: "ApprovalInfoPopupActions",
            children: [!0 !== DT.manualOverride && (0, BT.jsx)(oT.e, {
              tooltipInner: (0, BT.jsx)("div", {
                children: mT("studio:approvalApproveTooltip")
              }),
              children: (0, BT.jsxs)(yT.m, {
                className: "ApprovalInfoPopupActionButton",
                onClick: () => {
                  lT(!0)
                },
                disabled: kT,
                children: [(0, BT.jsx)(VT.d, {
                  name: "check"
                }), " ", mT("studio:approvalApprove")]
              })
            }), !1 !== DT.manualOverride && (0, BT.jsx)(oT.e, {
              tooltipInner: (0, BT.jsx)("div", {
                children: mT("studio:approvalDenyTooltip")
              }),
              children: (0, BT.jsxs)(yT.Q, {
                className: "ApprovalInfoPopupActionButton",
                onClick: () => {
                  lT(!1)
                },
                disabled: kT,
                children: [(0, BT.jsx)(VT.d, {
                  name: "xmark"
                }), " ", mT("studio:approvalDeny")]
              })
            }), null !== DT.manualOverride && (0, BT.jsx)(oT.e, {
              tooltipInner: (0, BT.jsx)("div", {
                children: mT("studio:approvalClearOverrideTooltip")
              }),
              children: (0, BT.jsxs)(yT.f, {
                className: "ApprovalInfoPopupActionButton",
                onClick: () => {
                  lT(null)
                },
                disabled: kT,
                children: [(0, BT.jsx)(VT.d, {
                  name: "arrows-rotate"
                }), " ", mT("studio:approvalClearOverride")]
              })
            })]
          })]
        })]
      })
    }
  },
  8862: (TT, wT, NT) => {
    NT.d(wT, {
      d: () => YT,
      f: () => xT
    });
    var dT = NT(433),
      yT = NT(1414);
    const rT = {
      manuallyApproved: "studio:approvalStatusManuallyApproved",
      manuallyAndAutoApproved: "studio:approvalStatusManuallyAndAutoApproved",
      manuallyDenied: "studio:approvalStatusManuallyDenied",
      autoApproved: "studio:approvalStatusAutoApproved",
      notApproved: "studio:approvalStatusNotApproved",
      notIndexed: "studio:approvalStatusNotIndexed"
    };

    function xT() {
      const {
        t: TT,
        selectedLanguage: wT
      } = (0, yT.G)();
      return {
        statusText: wT => TT(rT[wT]),
        rowText: NT => {
          const rT = (TT, NT) => (0, dT.hb)((0, yT.o)(wT.code, TT), 0, NT),
            xT = (wT, NT) => null === NT ? wT : TT("studio:approvalWithMinDays", {
              value: wT,
              days: NT
            });
          switch (NT.kind) {
            case "ownerAccountAge": {
              const wT = NT.ownerIsLoggedIn ? "studio:approvalAccountAgeLoggedIn" : "studio:approvalAccountAgeNotLoggedIn";
              return {
                label: TT("studio:approvalAccountAgeLabel"),
                value: xT(TT(wT, {
                  age: rT(wT, NT.accountAgeMs)
                }), NT.minAccountAgeDays)
              }
            }
            case "sinceUnbannedOrUnmuted":
              return {
                label: TT("studio:approvalSinceUnbannedLabel"), value: xT(rT("studio:approvalSinceUnbannedLabel", NT.sinceMs), NT.minDays)
              };
            case "reportHold": {
              const {
                detail: wT
              } = NT;
              if (null === wT) return {
                label: TT("studio:approvalUnderInvestigation"),
                value: null
              };
              const dT = wT.weightedReporters.toFixed(1),
                yT = wT.threshold.toFixed(1),
                xT = TT("studio:approvalReportHoldLabel", {
                  hours: wT.windowHours
                });
              if (null === wT.heldUntil) return {
                label: xT,
                value: TT("studio:approvalReportHoldValue", {
                  weightedReporters: dT,
                  threshold: yT
                })
              };
              const YT = "studio:approvalReportHoldValueHeld";
              return {
                label: xT,
                value: TT(YT, {
                  weightedReporters: dT,
                  threshold: yT,
                  time: rT(YT, wT.heldUntil - Date.now())
                })
              }
            }
          }
        }
      }
    }

    function YT(TT) {
      return null === TT.manualOverride && TT.rows.some((TT => "reportHold" === TT.kind && !TT.passed))
    }
  },
  37438: (TT, wT, NT) => {
    NT.d(wT, {
      d: () => rT
    });
    var dT = NT(78),
      yT = NT(5962);

    function rT() {
      const [TT, wT] = (0, dT.useState)(!1);
      return (0, dT.useLayoutEffect)((() => {
        let TT = !0;
        return (0, yT.h)().then((() => {
          TT && wT(!0)
        })), () => {
          TT = !1
        }
      }), []), TT
    }
  },
  11694: (TT, wT, NT) => {
    NT.d(wT, {
      e: () => RT,
      g: () => ST
    });
    var dT = NT(714),
      yT = NT(884),
      rT = NT(741),
      xT = NT(1290),
      YT = NT(414),
      GT = NT(2496),
      oT = NT(2938),
      VT = NT(1876),
      hT = NT(1720),
      mT = NT(1345),
      WT = NT(11687),
      BT = NT(1891),
      FT = NT(1920);

    function RT(TT, wT) {
      const NT = !0 === wT.debugResult.gameRefused,
        rT = NT || wT.code === dT.r.REQUEST_TO_MATCHMAKING ? (0, WT.m)(wT.message) : null;
      if (null !== rT) return uT(TT, TT((0, WT.p)(rT)), TT(WT.o[rT])), !0;
      if (NT) return async function(TT) {
        const {
          gameNameWithVariation: wT,
          lobbyName: NT,
          shownLobbyName: dT
        } = GT.gameBridge.latest("connectedGame"), yT = "classic" === wT && (0, YT.v)(NT) ? dT : await (0, oT.g)(TT, wT, NT);
        return "" !== yT ? TT("general:cantJoinGame", {
          game: yT
        }) : TT("general:cantJoinThisGame")
      }(TT).then((NT => {
        uT(TT, NT, wT.message)
      })), !0;
      const {
        joinFailure: xT
      } = wT.debugResult, VT = "refused" === (null === xT || void 0 === xT ? void 0 : xT.at) ? xT.code : null;
      return VT === yT.c.reviewLobbyEmpty.code ? (uT(TT, TT("general:cantJoinThisGame"), yT.c.reviewLobbyEmpty.text), !0) : VT === yT.c.schematicNotPublished.code ? (async function(TT, wT) {
        const NT = AT(),
          dT = await MT(NT);
        if (null === dT || dT.gamePublished || !await async function(TT) {
            const wT = await mT.userContextManager.getCurrentUserContext();
            return !wT.playerHasRank("developer") || wT.getPlayerName() === TT.owner.name
          }(dT)) return void uT(TT, TT("general:cantJoinThisGame"), wT);
        await DT(TT, "rocket-launch", TT("studio:gameNotPublishedTitle", {
          game: dT.name
        }), TT("studio:publishInStudio"), NT)
      }(TT, wT.message), !0) : (VT === yT.c.schematicBanned.code || VT === yT.c.customGameTakenDown.code) && (MT(AT()).then((wT => {
        ST(TT, wT)
      })), !0)
    }

    function ST(TT, wT) {
      !0 !== (null === wT || void 0 === wT ? void 0 : wT.takenDown) ? uT(TT, TT("general:cantJoinThisGame"), yT.c.customGameTakenDown.text) : DT(TT, "lock", TT("studio:gameTakenDownTitle", {
        game: wT.name
      }), TT("studio:viewInStudio"), wT.schematicId)
    }

    function AT() {
      return (0, rT.s)(GT.gameBridge.latest("connectedGame").gameNameWithVariation)
    }
    async function DT(TT, wT, NT, dT, yT) {
      !0 === await hT.NotificationProvider.showPromptPopup({
        icon: wT,
        title: NT,
        confirmText: dT,
        cancelText: TT("general:cancel")
      }).getResult() && (0, BT.navigatePreserveSearch)((0, FT.m)((0, xT.d)(yT), "manage"))
    }
    async function MT(TT) {
      try {
        return await VT.e.getGame(await mT.userContextManager.getCurrentUserContext(), TT, !0)
      } catch (wT) {
        return (0, VT.h)(wT) || console.error(`Failed to get game ${TT}`, wT), null
      }
    }

    function uT(TT, wT, NT) {
      hT.NotificationProvider.showPromptPopup({
        icon: "lock",
        title: wT,
        subtitle: NT,
        confirmText: TT("general:ok"),
        cancelText: ""
      })
    }
  },
  11687: (TT, wT, NT) => {
    NT.d(wT, {
      e: () => rT,
      g: () => GT,
      i: () => xT,
      k: () => VT,
      m: () => hT,
      o: () => WT,
      p: () => mT
    });
    var dT = NT(884),
      yT = NT(6587);

    function rT(TT) {
      return xT(TT) === dT.c.gameOrPluginOnPlayerAuthRejected.code
    }

    function xT(TT) {
      return "object" === typeof TT && null !== TT ? TT.code : void 0
    }
    const YT = new Set([dT.c.failedConnectionArgs.code, dT.c.failedConnectionArgs2.code, dT.c.failedConnectionArgs4.code, dT.c.failedConnectionArgs5.code]);

    function GT(TT) {
      return "refused" === (null === TT || void 0 === TT ? void 0 : TT.at) && YT.has(TT.code)
    }
    let oT = 0;

    function VT() {
      return oT++, 1 === oT ? "general:joinNotVerified" : "general:joinNotVerifiedAgain"
    }

    function hT(TT) {
      var wT;
      return null !== (wT = Object.keys(yT.e).find((wT => yT.e[wT] === TT))) && void 0 !== wT ? wT : null
    }

    function mT(TT) {
      return "notWhitelisted" === TT ? "customLobby:cantJoinNotWhitelistedTitle" : "customLobby:cantJoinWorld"
    }
    const WT = {
      private: "customLobby:cantJoinPrivate",
      notWhitelisted: "customLobby:cantJoinNotWhitelisted",
      banned: "customLobby:cantJoinBanned",
      adminLocked: "customLobby:cantJoinAdminLocked"
    }
  },
  40017: (TT, wT, NT) => {
    NT.d(wT, {
      d: () => yT,
      g: () => dT
    });
    const dT = "skyblockSkills",
      yT = "skills_test_gym"
  }
};
Object.freeze(modules);
for (const TT in modules) Object.freeze(modules[TT]);