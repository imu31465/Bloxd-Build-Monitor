export const id = 172;
export const ids = [172];
export const modules = {
  42045: (II, JI, iI) => {
    iI.d(JI, {
      c: () => hI
    });
    var pI = iI(1639),
      rI = iI(1422),
      mI = iI(1427),
      EI = iI.n(mI),
      gI = iI(66),
      wI = iI(2066),
      MI = iI(5093),
      uI = iI(1566),
      xI = iI(4122),
      kI = iI(2021),
      eI = iI(5030),
      PI = iI(4742),
      DI = iI(5158),
      LI = iI(1481),
      XI = iI(1453);
    const HI = 15e3,
      qI = 2500;

    function hI(II) {
      var JI;
      let {
        eventName: iI,
        inPlace: mI = !1,
        children: hI
      } = II;
      const {
        t: KI
      } = (0, uI.D)(), yI = rI.f[iI], [cI, nI] = (0, gI.useState)((() => Date.now() >= yI.endsAt.getTime())), [CI, FI] = (0, gI.useState)("overall"), NI = function(II, JI) {
        const {
          userContext: iI,
          isUserContextUpdating: pI
        } = (0, LI.b)(), rI = `${II}:${JI}`, [mI, EI] = (0, gI.useState)({
          requestKey: rI,
          leaderboard: {
            status: "loading"
          }
        });
        return (0, gI.useEffect)((() => {
          if (pI) return;
          let mI, gI = !1;
          const MI = async () => {
            if ("visible" === document.visibilityState) try {
              const pI = await wI.e.getGameEventLeaderboard(iI, {
                event: II,
                scope: JI
              });
              gI || EI({
                requestKey: rI,
                leaderboard: {
                  status: "loaded",
                  leaderboard: pI
                }
              })
            } catch {
              gI || EI((II => II.requestKey === rI && "loaded" === II.leaderboard.status ? II : {
                requestKey: rI,
                leaderboard: {
                  status: "unavailable"
                }
              }))
            }
            gI || (mI = setTimeout(MI, HI))
          };
          return MI(), () => {
            gI = !0, clearTimeout(mI)
          }
        }), [II, JI, rI, iI, pI]), mI.requestKey === rI ? mI.leaderboard : {
          status: "loading"
        }
      }(iI, CI), AI = function(II) {
        const JI = (0, gI.useRef)(null),
          iI = (0, gI.useRef)(0),
          pI = (0, gI.useRef)(),
          [rI, mI] = (0, gI.useState)({});
        return (0, gI.useEffect)((() => {
          const rI = null === II || void 0 === II ? void 0 : II.entries;
          if (!rI) return;
          const EI = new Map(rI.map((II => [II.player.name, II.value]))),
            gI = JI.current;
          if (JI.current = EI, null === gI) return;
          const wI = {};
          for (const [II, JI] of EI) {
            const pI = gI.get(II);
            void 0 !== pI && JI > pI && (wI[II] = {
              amount: JI - pI,
              key: iI.current++
            })
          }
          0 !== Object.keys(wI).length && (mI(wI), clearTimeout(pI.current), pI.current = setTimeout((() => {
            mI({})
          }), qI))
        }), [II]), (0, gI.useEffect)((() => () => {
          clearTimeout(pI.current)
        }), []), rI
      }("loaded" === NI.status ? NI.leaderboard : null), VI = function(II) {
        const [JI, iI] = (0, gI.useState)(null), pI = "loaded" === II.status ? II.leaderboard.goalProgress : void 0;
        return (0, gI.useEffect)((() => {
          pI && iI(pI)
        }), [pI]), JI
      }(NI), bI = xI.g[`profileEffect_${yI.prizePack}`], WI = bI ? null : (0, MI.e)(yI.prizePack);
      if (cI) return null;
      const GI = "loaded" === NI.status ? NI.leaderboard : null,
        jI = null !== (JI = null === GI || void 0 === GI ? void 0 : GI.entries) && void 0 !== JI ? JI : null,
        oI = null !== GI && void 0 !== GI && GI.own && null !== jI && !jI.some((II => II.isOwn)) ? GI.own : null;
      return (0, XI.jsx)("section", {
        className: EI()("GameEventPanel", "AnimFadeIn", {
          GameEventPanelInPlace: mI
        }),
        children: (0, XI.jsxs)(pI.d, {
          level: 3,
          size: "medium",
          className: "GameEventPanelCard",
          children: [(0, XI.jsxs)("div", {
            className: "GameEventPanelInfo",
            children: [(0, XI.jsxs)("div", {
              className: "GameEventPanelStatus",
              children: [(0, XI.jsxs)("span", {
                className: "GameEventPanelLive",
                children: [(0, XI.jsx)("span", {
                  className: "GameEventPanelLiveDot"
                }), KI("gameEvents:live")]
              }), (0, XI.jsxs)("span", {
                className: "GameEventPanelEndsIn",
                children: [KI("gameEvents:endsIn"), (0, XI.jsx)(PI.e, {
                  toTime: yI.endsAt,
                  onReachEndOfCountdown: () => {
                    nI(!0)
                  }
                })]
              })]
            }), (0, XI.jsx)("h2", {
              className: "GameEventPanelTitle",
              children: KI(yI.titleKey)
            }), yI.descriptionKey && (0, XI.jsx)("p", {
              className: "GameEventPanelDescription",
              children: KI(yI.descriptionKey)
            }), (0, XI.jsxs)("div", {
              className: "GameEventPanelPrize",
              children: [(0, XI.jsxs)("div", {
                className: "GameEventPanelPrizeSummary",
                children: [(bI || WI) && (0, XI.jsxs)("div", {
                  className: "GameEventPanelPrizePreview",
                  children: [bI && (0, XI.jsx)(bI, {}), WI && (0, XI.jsx)("img", {
                    className: "GameEventPanelPrizeImage",
                    src: WI,
                    alt: ""
                  })]
                }), (0, XI.jsxs)("div", {
                  className: "GameEventPanelPrizeText",
                  children: [(0, XI.jsx)("div", {
                    className: "GameEventPanelPrizeLabel",
                    children: KI("gameEvents:prize")
                  }), (0, XI.jsx)("div", {
                    className: "GameEventPanelPrizeName",
                    children: KI(yI.prizeNameKey)
                  })]
                })]
              }), (0, XI.jsx)(ZI, {
                event: yI,
                progress: VI
              })]
            })]
          }), (0, XI.jsxs)("div", {
            className: "GameEventPanelLeaderboard",
            children: [(0, XI.jsxs)("div", {
              className: "GameEventPanelLeaderboardHeader",
              children: [(0, XI.jsx)("h3", {
                className: "GameEventPanelLeaderboardTitle",
                children: KI(yI.leaderboard.titleKey)
              }), (0, XI.jsx)(DI.c, {
                ariaLabel: KI("gameEvents:leaderboardScope"),
                options: rI.e.map((II => ({
                  value: II,
                  label: KI(`gameEvents:${II}Scope`)
                }))),
                value: CI,
                onChange: FI
              })]
            }), "loading" === NI.status && (0, XI.jsx)("div", {
              className: "GameEventPanelLeaderboardLoader AnimFadeIn",
              children: (0, XI.jsx)(kI.d, {})
            }), ("unavailable" === NI.status || "loaded" === NI.status && null === jI) && (0, XI.jsx)("div", {
              className: "GameEventPanelLeaderboardMessage",
              children: KI("gameEvents:leaderboardUnavailable")
            }), null !== jI && 0 === jI.length && (0, XI.jsx)("div", {
              className: "GameEventPanelLeaderboardMessage",
              children: KI("friends" === CI ? "gameEvents:friendsLeaderboardEmpty" : "gameEvents:leaderboardEmpty")
            }), null !== jI && jI.length > 0 && (0, XI.jsx)("ol", {
              className: "GameEventPanelRows",
              children: jI.map((II => {
                const JI = AI[II.player.name];
                return (0, XI.jsxs)("li", {
                  className: EI()("GameEventPanelRow", {
                    GameEventPanelRowOwn: II.isOwn,
                    GameEventPanelRowTop: II.rank <= 3
                  }),
                  children: [(0, XI.jsxs)("span", {
                    className: "GameEventPanelRank",
                    children: ["#", II.rank]
                  }), (0, XI.jsx)("div", {
                    className: "GameEventPanelPlayer",
                    children: (0, XI.jsx)(eI.e, {
                      playerSocialPreview: {
                        ...II.player,
                        location: {
                          status: "offline"
                        }
                      },
                      showLocation: !1
                    })
                  }), void 0 !== JI && (0, XI.jsxs)("span", {
                    className: "GameEventPanelGain",
                    children: ["+", JI.amount.toLocaleString()]
                  }, JI.key), (0, XI.jsx)("span", {
                    className: "GameEventPanelScore",
                    children: II.value.toLocaleString()
                  })]
                }, II.player.name)
              }))
            }), oI && (0, XI.jsxs)("div", {
              className: "GameEventPanelRow GameEventPanelRowOwn GameEventPanelOwnRow",
              children: [(0, XI.jsxs)("span", {
                className: "GameEventPanelRank",
                children: ["#", oI.rank.toLocaleString()]
              }), (0, XI.jsx)("span", {
                className: "GameEventPanelPlayer",
                children: KI("gameEvents:yourPlace")
              }), (0, XI.jsx)("span", {
                className: "GameEventPanelScore",
                children: oI.value.toLocaleString()
              })]
            })]
          }), hI]
        })
      })
    }

    function ZI(II) {
      let {
        event: JI,
        progress: iI
      } = II;
      const {
        t: pI
      } = (0, uI.D)(), rI = null !== iI && JI.prizeGoals.some(((II, JI) => iI[JI] >= II.target));
      let mI = 1 === JI.prizeGoals.length ? "gameEvents:goalHeading" : "gameEvents:goalsHeading";
      return rI && (mI = "gameEvents:prizeEarned"), (0, XI.jsxs)("div", {
        className: "GameEventPanelGoals",
        children: [(0, XI.jsx)("div", {
          className: "GameEventPanelGoalsHeading",
          children: pI(mI)
        }), (0, XI.jsx)("div", {
          className: "GameEventPanelGoalRow",
          children: JI.prizeGoals.map(((II, JI) => {
            const rI = null === iI ? null : Math.min(iI[JI], II.target);
            return (0, XI.jsxs)(gI.Fragment, {
              children: [JI > 0 && (0, XI.jsx)("div", {
                className: "GameEventPanelGoalsOr",
                children: pI("gameEvents:goalsOr")
              }), (0, XI.jsxs)("div", {
                className: EI()("GameEventPanelGoal", {
                  GameEventPanelGoalDone: rI === II.target
                }),
                children: [(0, XI.jsx)("span", {
                  className: "GameEventPanelGoalLabel",
                  children: pI(II.labelKey)
                }), (0, XI.jsxs)("div", {
                  className: "GameEventPanelGoalBar",
                  children: [(0, XI.jsx)("div", {
                    className: "GameEventPanelGoalBarFill",
                    style: {
                      width: (null !== rI && void 0 !== rI ? rI : 0) / II.target * 100 + "%"
                    }
                  }), null !== rI && (0, XI.jsxs)("span", {
                    className: "GameEventPanelGoalCount",
                    children: [rI.toLocaleString(), " / ", II.target.toLocaleString()]
                  })]
                })]
              })]
            }, II.board)
          }))
        })]
      })
    }
  },
  42041: (II, JI, iI) => {
    iI.r(JI), iI.d(JI, {
      default: () => jJ
    });
    var pI = iI(1639),
      rI = iI(453),
      mI = iI(5288),
      EI = iI(5222),
      gI = iI(5307),
      wI = iI(6590),
      MI = iI(1566),
      uI = iI(32),
      xI = iI(2421),
      kI = iI(1868),
      eI = iI(2008),
      PI = iI(1427),
      DI = iI.n(PI),
      LI = iI(2346),
      XI = iI(66),
      HI = iI(88),
      qI = iI(3153),
      hI = iI(128),
      ZI = iI(2207),
      KI = iI(1481),
      yI = iI(6449),
      cI = iI(7113),
      nI = iI(4742),
      CI = iI(2640),
      FI = iI(6569),
      NI = iI(42045),
      AI = iI(4646),
      VI = iI(1453);

    function bI(II) {
      var JI;
      let {
        leaderboard: iI,
        children: pI
      } = II;
      const rI = null === (JI = (0, AI.r)()) || void 0 === JI ? void 0 : JI.gameSide;
      return void 0 === rI ? (0, VI.jsx)(VI.Fragment, {
        children: pI
      }) : (0, VI.jsx)(rI, {
        leaderboard: iI,
        children: pI
      })
    }
    var WI = iI(2114),
      GI = iI(2176),
      jI = iI(1408),
      oI = iI(1278),
      fI = iI(6557);

    function sI(II) {
      let {
        gameNameWithVariation: JI
      } = II;
      const iI = (0, WI.x)(JI),
        [pI, rI] = (0, XI.useState)(null);
      if ((0, XI.useEffect)((() => {
          if (!iI) return;
          let II = !0;
          return (0, GI.k)(iI).then((JI => {
            II && rI(JI)
          })).catch((II => {
            console.error(`Failed to load the page copy for ${iI.name}`, II)
          })), () => {
            II = !1
          }
        }), [iI]), !iI || !pI || pI.name !== iI.name) return null;
      const mI = (0, GI.g)(pI),
        EI = new Set((0, jI.d)((0, oI.l)()).map((II => (0, WI.r)(II)))),
        gI = pI.similarGames.filter((II => EI.has((0, WI.r)(II))));
      return (0, VI.jsx)("div", {
        className: "GamePageContent",
        children: (0, VI.jsxs)("div", {
          className: "GamePageContentColumns",
          children: [(0, VI.jsxs)("section", {
            className: "GamePageContentSection",
            children: [(0, VI.jsx)("h2", {
              children: mI.whatIs
            }), pI.whatIs.map((II => (0, VI.jsx)("p", {
              children: II
            }, II)))]
          }), (0, VI.jsxs)("section", {
            className: "GamePageContentSection",
            children: [(0, VI.jsx)("h2", {
              children: mI.howToPlay
            }), pI.howToPlay.map((II => (0, VI.jsx)("p", {
              children: II
            }, II)))]
          }), (0, VI.jsxs)("section", {
            className: "GamePageContentSection",
            children: [(0, VI.jsx)("h2", {
              children: mI.features
            }), (0, VI.jsx)("ul", {
              children: pI.features.map((II => (0, VI.jsx)("li", {
                children: II
              }, II)))
            })]
          }), (0, VI.jsxs)("aside", {
            className: "GamePageContentSection",
            children: [(0, VI.jsx)("h2", {
              children: mI.tips
            }), (0, VI.jsx)("ul", {
              children: pI.tips.map((II => (0, VI.jsx)("li", {
                children: II
              }, II)))
            })]
          }), (0, VI.jsxs)("section", {
            className: "GamePageContentSection GamePageContentFaq",
            children: [(0, VI.jsx)("h2", {
              children: mI.faq
            }), pI.faq.map((II => {
              let {
                question: JI,
                answer: iI
              } = II;
              return (0, VI.jsxs)("div", {
                className: "GamePageContentFaqItem",
                children: [(0, VI.jsx)("h3", {
                  children: JI
                }), (0, VI.jsx)("p", {
                  children: iI
                })]
              }, JI)
            }))]
          }), gI.length > 0 && (0, VI.jsxs)("nav", {
            className: "GamePageContentSection GamePageContentSimilarGamesSection",
            children: [(0, VI.jsx)("h2", {
              children: mI.similarGames
            }), (0, VI.jsx)("ul", {
              className: "GamePageContentSimilarGames",
              children: gI.map((II => (0, VI.jsx)("li", {
                children: (0, VI.jsx)(fI.f, {
                  source: {
                    type: "game",
                    gameNameWithVariation: II
                  },
                  entrySource: "other",
                  gameWidth: "100%",
                  useLongRatio: !0
                })
              }, II)))
            })]
          })]
        })
      })
    }
    var tI = iI(2021),
      SI = iI(1908),
      TI = iI(114),
      dI = iI(2066),
      aI = iI(1488),
      OI = iI(39209),
      YI = iI(2293),
      RI = iI(2089),
      QI = iI(2083),
      UI = iI(2200),
      lI = iI(2037),
      vI = iI(1857),
      zI = iI(3120),
      BI = iI(5030),
      IJ = iI(805),
      JJ = iI(792),
      iJ = iI(468),
      pJ = iI(1395),
      rJ = iI(2107),
      mJ = iI(1239),
      EJ = iI(1231),
      gJ = iI(12),
      wJ = iI(4601),
      MJ = iI(134),
      uJ = iI(4581),
      xJ = iI(441),
      kJ = iI(9689),
      eJ = iI(3028),
      PJ = iI(1674);

    function DJ(II) {
      let {
        preview: JI,
        isBroken: iI
      } = II;
      const pI = null === JI ? null : (0, EI.e)(JI, "small"),
        rI = (0, mI.c)(null !== pI && void 0 !== pI ? pI : EI.o);
      return null === JI ? (0, VI.jsx)("div", {
        className: DI()("FeaturedGamesPopupSlotThumbnail FeaturedGamesPopupSlotThumbnailEmpty", {
          FeaturedGamesPopupSlotThumbnailBroken: iI
        }),
        children: (0, VI.jsx)(SI.d, {
          name: iI ? "triangle-exclamation" : "star"
        })
      }) : (0, VI.jsx)("div", {
        className: DI()("FeaturedGamesPopupSlotThumbnail", wI.g),
        style: (0, wI.e)(rI),
        role: "img",
        "aria-label": JI.name,
        children: (0, VI.jsx)(wI.d, {
          image: rI
        })
      })
    }

    function LJ(II) {
      let {
        schematicId: JI,
        gameName: iI
      } = II;
      const {
        userContext: pI
      } = (0, KI.b)(), mI = (0, eJ.b)(), [EI, gI] = (0, XI.useState)(null), [wI, MI] = (0, XI.useState)(null), [uI, xI] = (0, XI.useState)(!1), kI = (0, XI.useCallback)((() => {
        MI(null), dI.e.getFeaturedGames(pI).then((II => {
          mI.current && gI(II.slots)
        })).catch((II => {
          console.error("Failed to get featured games", II), mI.current && MI("Failed to load featured games")
        }))
      }), [pI, mI]);
      (0, XI.useEffect)((() => {
        kI()
      }), [kI]);
      const PI = (II, JI) => {
        uI || (xI(!0), dI.e.setFeaturedGame(pI, II, JI).then((() => {
          mI.current && kI()
        })).catch((II => {
          console.error("Failed to set featured game", II), mI.current && MI("Failed to update the featured slot")
        })).finally((() => {
          mI.current && xI(!1)
        })))
      };
      return (0, VI.jsxs)("div", {
        className: "FeaturedGamesPopupBody",
        children: [(0, VI.jsx)(PJ.b, {
          role: "heading",
          "aria-level": 1,
          children: "Featured Games"
        }), !EI && !wI && (0, VI.jsx)("div", {
          className: "FeaturedGamesPopupLoader",
          children: (0, VI.jsx)(tI.d, {})
        }), wI && (0, VI.jsx)("div", {
          className: "FeaturedGamesPopupError",
          children: wI
        }), EI && (0, VI.jsxs)(VI.Fragment, {
          children: [(0, VI.jsx)("div", {
            className: "FeaturedGamesPopupSlots",
            children: EI.map((II => {
              const iI = II.schematicId === JI,
                pI = null === II.schematicId,
                {
                  categoryGroup: mI
                } = rI.T[II.slotId];
              return (0, VI.jsxs)("div", {
                className: "FeaturedGamesPopupSlot",
                children: [(0, VI.jsx)(DJ, {
                  preview: II.preview,
                  isBroken: !pI
                }), (0, VI.jsxs)("div", {
                  className: "FeaturedGamesPopupSlotText",
                  children: [(0, VI.jsxs)("div", {
                    className: "FeaturedGamesPopupSlotLabel",
                    children: [(0, rI.yb)(mI), " \xb7 position", " ", (0, rI.W)(II.slotId, rI.lc) + 1, " of", " ", (0, rI.hc)(mI, rI.lc)]
                  }), pI && (0, VI.jsx)("div", {
                    className: "FeaturedGamesPopupSlotEmpty",
                    children: "Empty"
                  }), !pI && null !== II.preview && (0, VI.jsx)("div", {
                    className: "FeaturedGamesPopupSlotGame",
                    children: II.preview.name
                  }), !pI && null === II.preview && (0, VI.jsxs)("div", {
                    className: "FeaturedGamesPopupSlotMissing",
                    children: [(0, VI.jsx)(SI.d, {
                      name: "triangle-exclamation"
                    }), " Pinned game is no longer published"]
                  })]
                }), (0, VI.jsxs)("div", {
                  className: "FeaturedGamesPopupSlotActions",
                  children: [pI && (0, VI.jsxs)(eI.u, {
                    className: "FeaturedGamesPopupSlotButton",
                    onClick: () => {
                      PI(II.slotId, JI)
                    },
                    disabled: uI,
                    children: [(0, VI.jsx)(SI.d, {
                      name: "star"
                    }), " Feature here"]
                  }), !pI && !iI && (0, VI.jsxs)(eI.V, {
                    className: "FeaturedGamesPopupSlotButton",
                    onClick: () => {
                      PI(II.slotId, JI)
                    },
                    disabled: uI,
                    children: [(0, VI.jsx)(SI.d, {
                      name: "star"
                    }), " Replace"]
                  }), !pI && (0, VI.jsxs)(eI.Q, {
                    className: "FeaturedGamesPopupSlotButton",
                    onClick: () => {
                      PI(II.slotId, null)
                    },
                    disabled: uI,
                    children: [(0, VI.jsx)(SI.d, {
                      name: "xmark"
                    }), " Clear"]
                  })]
                })]
              }, II.slotId)
            }))
          }), (0, VI.jsx)("p", {
            className: "FeaturedGamesPopupHint",
            children: "A game leaves its slot once it ranks higher on its own."
          })]
        })]
      })
    }
    var XJ = iI(7383),
      HJ = iI(6647),
      qJ = iI(7143),
      hJ = iI(6468);
    const ZJ = 8,
      KJ = 12;

    function yJ(II) {
      let {
        customLobbies: JI,
        favouriteLobbies: iI,
        toggleLikeLobby: pI,
        showReport: rI
      } = II;
      const [mI, EI] = (0, XI.useState)(ZJ);
      return (0, XI.useEffect)((() => {
        if (mI >= JI.length) return;
        let II = !0;
        return (0, hJ.i)().then((() => {
          II && EI(mI + KJ)
        })), () => {
          II = !1
        }
      }), [mI, JI.length]), (0, VI.jsx)(VI.Fragment, {
        children: JI.slice(0, mI).map((II => (0, VI.jsx)(qJ.g, {
          customLobby: II,
          favouriteLobbies: iI,
          toggleLikeLobby: pI,
          showReport: rI
        }, II.name)))
      })
    }
    var cJ = iI(7146),
      nJ = iI(7164),
      CJ = iI(7128),
      FJ = iI(6625),
      NJ = iI(7319),
      AJ = iI(3144),
      VJ = iI(2243);
    var bJ = iI(12630);
    var WJ = iI(38380);
    const GJ = (0, uJ.c)() ? (0, XI.lazy)((() => Promise.all([iI.e(271), iI.e(315), iI.e(269), iI.e(321), iI.e(301)]).then((() => iI(56049))))) : null;

    function jJ() {
      const {
        gameNameWithVariation: II
      } = (0, RI.A)();
      if ((0, XI.useEffect)(FJ.m, []), II && (0, IJ.u)(II)) return (0, VI.jsx)(oJ, {
        urlId: II
      }, II);
      const JI = II && (0, JJ.k)(II) ? II : "firstParty";
      return (0, VI.jsx)(sJ, {}, JI)
    }

    function oJ(II) {
      let {
        urlId: JI
      } = II;
      const {
        t: iI
      } = (0, MI.D)(), {
        userContext: pI,
        isUserContextUpdating: rI
      } = (0, KI.b)(), mI = (0, XI.useMemo)((() => (0, YI.e)(JI)), [JI]);
      (0, XI.useMemo)((() => {
        if (null === mI) return;
        const II = aI.userContextManager.peekCurrentUserContext();
        (null !== II ? dI.e.getGame(II, mI.schematicId) : aI.userContextManager.getCurrentUserContext().then((II => dI.e.getGame(II, mI.schematicId)))).catch((II => {
          null === (0, dI.k)(II) && console.error(`Failed to get the custom game ${mI.schematicId}`, II), (0, YI.d)(JI)
        }))
      }), [mI, JI]);
      const [EI, gI] = (0, XI.useState)(null), wI = (0, OI.c)();
      (0, XI.useEffect)((() => {
        if (null !== mI || rI) return;
        let II = !0;
        return dI.e.getGameByUrlId(pI, JI).then((pI => {
          II && (pI.takenDown ? fJ(iI, pI) : gI({
            urlId: JI,
            game: pI
          }))
        })).catch((pI => {
          const rI = null !== (0, dI.k)(pI);
          rI || console.error(`Failed to find the custom game with urlId ${JI}`, pI), II && (rI ? fJ(iI, null) : (0, QI.navigateToHomePage)())
        })), () => {
          II = !1
        }
      }), [JI, mI, rI, pI, iI]);
      const uI = null !== mI && void 0 !== mI ? mI : (null === EI || void 0 === EI ? void 0 : EI.urlId) === JI ? EI.game : null;
      return null === uI ? (0, VI.jsx)(tI.d, {}) : wI ? (0, VI.jsx)(sJ, {
        gameNameWithVariation: (0, JJ.C)(uI.schematicId),
        knownCustomGame: uI
      }, uI.schematicId) : null
    }

    function fJ(II, JI) {
      (0, QI.navigateToHomePage)(), (0, bJ.f)(II, JI)
    }

    function sJ(II) {
      var JI, iI, EI, gI, uI, PI, qI, GI;
      let {
        gameNameWithVariation: jI,
        knownCustomGame: oI = null
      } = II;
      const {
        t: fI
      } = (0, MI.D)();
      (0, wJ.i)();
      const tI = (0, wJ.m)(),
        {
          userContext: aI,
          isUserContextUpdating: OI
        } = (0, KI.b)(),
        YI = (0, CJ.d)(),
        lI = (0, QI.useNavigatePreserveSearch)(),
        IJ = (0, RI.A)(),
        uJ = (0, XI.useMemo)((() => jI ? {
          gameNameWithVariation: jI
        } : IJ), [jI, IJ]),
        eJ = (0, mJ.p)(uJ),
        PJ = (0, XI.useMemo)((() => {
          const II = (0, WJ.o)(eJ.gameNameWithVariation);
          return II === eJ.gameNameWithVariation ? eJ : {
            ...eJ,
            gameNameWithVariation: II
          }
        }), [eJ]);
      (0, XI.useEffect)((() => {
        const II = eJ.gameNameWithVariation;
        PJ.gameNameWithVariation !== II && II !== (0, iJ.Xb)(II) && lI((0, WI.t)(PJ.gameNameWithVariation), {
          replace: !0
        })
      }), [PJ.gameNameWithVariation, eJ.gameNameWithVariation, lI]);
      const DJ = (0, AJ.j)({
        kind: "play",
        gameNameWithVariation: PJ.gameNameWithVariation,
        lobbyName: null
      });
      var hJ;
      hJ = eJ.gameNameWithVariation, (0, XI.useEffect)((() => (VJ.d.setViewingGame(hJ), () => {
        VJ.d.setViewingGame(null)
      })), [hJ]);
      const [ZJ, KJ] = (0, XI.useState)(""), FJ = XI.useRef(null), [bJ, jJ] = (0, XI.useState)(), oJ = (0, JJ.k)(PJ.gameNameWithVariation), sJ = (0, XI.useMemo)((() => oJ ? null : (0, WJ.i)(PJ.gameNameWithVariation, tI, fI)), [oJ, PJ.gameNameWithVariation, tI, fI]), [SJ, TJ] = (0, XI.useState)(!1), [dJ, aJ] = (0, XI.useState)(null), [OJ, YJ] = (0, XI.useState)((() => oI ? (0, WJ.g)(oI, fI) : WJ.e)), RJ = null !== sJ && void 0 !== sJ ? sJ : OJ, [QJ] = (0, XI.useState)(RJ === WJ.e), UJ = (0, mI.c)(RJ.backgroundImage, {
        keepPrevious: !0,
        decode: !0
      }), {
        recentlyPlayedPublicLobbies: lJ,
        recentlyPlayedCustomLobbies: vJ
      } = (0, XI.useMemo)((() => (0, WJ.m)(PJ.gameNameWithVariation, YI, RJ.showWorldsInsteadOfCustomLobbies, RJ.canCreateCustomLobbies)), [PJ.gameNameWithVariation, YI, RJ.showWorldsInsteadOfCustomLobbies, RJ.canCreateCustomLobbies]), [zJ, BJ] = (0, XI.useState)(!0), [Ii, Ji] = (0, XI.useState)([]), [ii, ri] = (0, XI.useState)(null), [mi, Ei] = (0, XI.useState)("explore"), gi = (0, XI.useRef)(!1), wi = (0, XI.useCallback)((II => {
        (0, HI.unstable_batchedUpdates)((() => {
          jJ(II), YJ((JI => ({
            ...(0, WJ.g)(II, fI),
            isFavourite: JI.isFavourite
          })))
        }))
      }), [fI]);
      (0, XI.useEffect)((() => {
        null === gJ.d.get("gameEntrySource") && (0, gJ.k)("gameInformationPageDirect")
      }), []);
      const Mi = (0, XI.useRef)(null);
      (0, XI.useEffect)((() => {
        const II = II => {
            Mi.current = II.target instanceof Element ? II.target.closest("a, button") : null
          },
          JI = II => {
            "Tab" === II.key && (Mi.current = null)
          };
        return document.addEventListener("pointerdown", II, !0), document.addEventListener("keydown", JI, !0), () => {
          document.removeEventListener("pointerdown", II, !0), document.removeEventListener("keydown", JI, !0)
        }
      }), []), (0, yI.d)("Enter", (II => {
        const JI = II.target instanceof Element ? II.target : null;
        if (II.defaultPrevented || null !== JI && void 0 !== JI && JI.closest("input, textarea, select")) return;
        const iI = null === JI || void 0 === JI ? void 0 : JI.closest("a, button");
        iI && iI !== Mi.current || (II.preventDefault(), Zi())
      })), (0, cI.b)((() => {
        (0, AI.d)() ? (0, QI.navigateBackOr)(QI.navigateToHomePage) : (0, QI.navigateToHomePage)()
      }));
      const ui = lJ.length > 0 || vJ.length > 0,
        xi = lJ[0],
        ki = DJ.asksLeader || !RJ.useRejoinLastLobbyButton || 0 === lJ.length,
        ei = oJ && null === RJ.ownerSocialPreviewWithoutLocation,
        Pi = aI.getPlayerName() === (null === bJ || void 0 === bJ || null === (JI = bJ.owner) || void 0 === JI ? void 0 : JI.name),
        Di = null !== (iI = null === (EI = RJ.badges.find((II => "event" === II.type))) || void 0 === EI ? void 0 : EI.event) && void 0 !== iI ? iI : null,
        Li = ki ? eI.p : eI.g,
        Xi = function(II, JI, iI, pI) {
          const rI = void 0 === JI || iI ? null : pI("homePage:rejoinLobbyNumber", {
            number: JI
          });
          return II.length > 0 ? {
            target: II,
            label: pI("general:join"),
            reserveLabel: rI
          } : {
            target: JI,
            label: null !== rI && void 0 !== rI ? rI : pI("general:join"),
            reserveLabel: null
          }
        }(ZJ, xi, !ki, fI),
        Hi = (0, VI.jsx)(kI.g, {
          tooltipInner: (0, VI.jsx)("div", {
            children: fI("homePage:quickPlayInfo")
          }),
          hoverOnly: !0,
          children: (0, VI.jsx)(Li, {
            className: "GameInformationButton",
            padDefaultFocus: ki,
            disabled: DJ.requested,
            onClick: () => {
              Zi()
            },
            children: (0, VI.jsxs)("div", {
              className: "GameInformationButtonInner",
              children: [ki && !DJ.requested && (0, VI.jsxs)(VI.Fragment, {
                children: [(0, VI.jsx)(SI.d, {
                  name: "play"
                }), " "]
              }), (0, AJ.b)(fI, DJ, "homePage:quickPlay")]
            })
          })
        });
      (0, XI.useEffect)((() => {
        if (!oJ || OI) return;
        let II = !0;
        const JI = (0, JJ.y)(PJ.gameNameWithVariation);
        return dI.e.getGame(aI, JI).then((JI => {
          II && (JI.takenDown ? aJ({
            ownGame: JI
          }) : wi(JI))
        })).catch((JI => {
          const iI = null !== (0, dI.k)(JI);
          iI || console.error("Failed to get Custom Game information", JI), II && (iI ? aJ({
            ownGame: null
          }) : (0, QI.navigateToHomePage)())
        })), dI.e.getFavouriteGames(aI).then((iI => {
          II && YJ((II => ({
            ...II,
            isFavourite: iI.includes(JI)
          })))
        })).catch((JI => {
          console.error("Failed to get favourite games", JI), II && TJ(!0)
        })), () => {
          II = !1
        }
      }), [oJ, OI, PJ.gameNameWithVariation, wi, aI]), (0, XI.useEffect)((() => {
        null !== dJ && fJ(fI, dJ.ownGame)
      }), [dJ, fI]);
      const qi = !oJ && null === sJ;

      function Zi(II) {
        (0, AJ.g)(PJ.gameNameWithVariation, null !== II && void 0 !== II ? II : null, "game_page", void 0 !== II) || function(II) {
          (0, NJ.e)();
          const JI = void 0 === II ? (0, EJ.f)() : null;
          lI(null !== JI && void 0 !== JI ? JI : (0, hI.d)(PJ.gameNameWithVariation, II))
        }(II)
      }(0, XI.useEffect)((() => {
        qi && (0, QI.navigateToHomePage)()
      }), [qi]), (0, XI.useEffect)((() => {
        if (!1 === RJ.canCreateCustomLobbies) return;
        let II = !0;
        return null !== RJ.showWorldsInsteadOfCustomLobbies && !1 === OI && (BJ(!0), dI.e.getFavouriteLobbies(aI).then((II => {
          ri(II)
        })), dI.e.getOpenCustomLobbies(aI, {
          gameNameWithVariation: RJ.showWorldsInsteadOfCustomLobbies ? "classic" : PJ.gameNameWithVariation,
          onlyOwnedLobbies: "owned" === mi,
          onlyFavouriteLobbies: "favourite" === mi
        }).then((JI => {
          II && (0, HI.unstable_batchedUpdates)((() => {
            Ji(JI), BJ(!1)
          }))
        })).catch((JI => {
          console.error("Failed to get open custom lobbies", JI), II && BJ(!1)
        }))), () => {
          II = !1
        }
      }), [OI, PJ, mi, RJ.showWorldsInsteadOfCustomLobbies, RJ.canCreateCustomLobbies, aI]);
      const Ki = (0, XI.useCallback)((async II => {
          try {
            if (!ii) return;
            ii.includes(II) ? (dI.e.unfavouriteLobby(aI, II), ri(ii.filter((JI => JI !== II)))) : (dI.e.favouriteLobby(aI, II).catch((II => {
              console.error("Failed to favourite lobby", II)
            })), ri([...ii, II]))
          } catch (JI) {
            console.error("Failed to like lobby", JI)
          }
        }), [aI, ii]),
        yi = (null === bJ || void 0 === bJ ? void 0 : bJ.schematicId) === (0, JJ.y)(eJ.gameNameWithVariation) ? bJ : null,
        ci = yi && (0, WI.B)(eJ.gameNameWithVariation, (II => fI(II)), yi);
      (0, UI.g)(yi && (0, WI.t)(eJ.gameNameWithVariation, yi));
      const ni = TI.featureFlags.canUseCustomLobbies && !0 === RJ.canCreateCustomLobbies;
      (0, XI.useEffect)((() => {
        ni && (0, zI.l)()
      }), [ni]);
      const Ci = (0, VI.jsx)("div", {
        className: "GameInformationPageContentAnchor",
        children: (0, VI.jsx)(sI, {
          gameNameWithVariation: PJ.gameNameWithVariation
        })
      });
      return (0, VI.jsx)(VI.Fragment, {
        children: (0, VI.jsxs)("article", {
          className: DI()("GameInformation", {
            GameInformationFadeIn: QJ,
            GameInformationReleaseCountdown: "releaseCountdown" === (null === (gI = RJ.countdownInformation) || void 0 === gI ? void 0 : gI.type)
          }),
          children: [ci && (0, VI.jsx)(ZI.d, {
            meta: ci
          }), (0, VI.jsx)(HJ.c, {
            inPage: !0
          }), (0, VI.jsxs)("div", {
            className: "GameInformationInner",
            children: [(0, VI.jsxs)("div", {
              className: "GameInformationTop",
              children: [(0, VI.jsxs)("div", {
                className: "GameInformationTopBackgroundContainer",
                children: [(0, VI.jsx)("div", {
                  className: "GameInformationTopBackgroundColor"
                }), (0, VI.jsx)("div", {
                  className: DI()("GameInformationTopBackgroundImage", wI.g),
                  style: (0, wI.e)(UJ),
                  children: (0, VI.jsx)(wI.d, {
                    image: UJ
                  })
                })]
              }), (0, VI.jsxs)("div", {
                className: "GameInformationTopLeft",
                children: [(0, VI.jsx)(XJ.b, {
                  gamePage: !0
                }), (0, VI.jsxs)("div", {
                  className: "GameInformationTopLeftBody",
                  children: [(0, VI.jsxs)("div", {
                    className: "GameInformationHeader",
                    children: [(0, VI.jsxs)("div", {
                      className: DI()("GameInformationHeaderTagList", {
                        GameInformationHeaderTagListPending: ei
                      }),
                      children: [RJ.badges.map((II => (0, VI.jsx)(pI.d, {
                        level: 3,
                        surface: "page",
                        className: `GameInformationHeaderTag AnimFadeInScaleUp ${II.type}`,
                        children: (0, VI.jsx)(FI.c, {
                          badge: II
                        })
                      }, II.type))), oJ && (0, VI.jsx)(pI.d, {
                        level: 3,
                        surface: "page",
                        className: "GameInformationHeaderTag playerCrafted AnimFadeInScaleUp",
                        children: (0, VI.jsx)(CI.c, {
                          text: (0, rI.nb)({
                            type: "playerCrafted"
                          })
                        })
                      }), RJ.category && (0, VI.jsx)(pI.d, {
                        level: 3,
                        surface: "page",
                        className: "GameInformationHeaderTag CustomGameCategory AnimFadeInScaleUp",
                        children: (0, VI.jsx)(CI.c, {
                          text: [{
                            str: (0, rI.rb)(RJ.category).toUpperCase()
                          }]
                        })
                      }), null !== RJ.ccu && (0, VI.jsxs)(pI.d, {
                        level: 3,
                        surface: "raised",
                        className: "CustomGameChip CustomGameChipCcu AnimFadeIn",
                        children: [(0, VI.jsx)(SI.d, {
                          name: "user"
                        }), (0, xJ.A)(RJ.ccu), " online"]
                      }), null !== RJ.ownerSocialPreviewWithoutLocation && (0, VI.jsxs)(pI.d, {
                        level: 3,
                        surface: "raised",
                        className: "CustomGameChip CustomGameChipOwner AnimFadeIn",
                        children: [(0, VI.jsx)("span", {
                          children: "Made by"
                        }), (0, VI.jsx)(BI.e, {
                          playerSocialPreview: {
                            ...RJ.ownerSocialPreviewWithoutLocation,
                            location: {
                              status: "offline"
                            }
                          },
                          showLocation: !1,
                          linkToProfile: !0
                        })]
                      }), ei && (0, VI.jsxs)(pI.d, {
                        level: 3,
                        surface: "raised",
                        className: "CustomGameChip CustomGameChipOwner",
                        children: [(0, VI.jsx)("span", {
                          children: "Made by"
                        }), (0, VI.jsx)("div", {
                          className: "CustomGameChipOwnerPlaceholder"
                        })]
                      }), null !== RJ.favourites && (null !== RJ.isFavourite || oJ && !SJ) && (0, VI.jsx)(eI.B, {
                        onClick: () => {
                          ! function() {
                            if (!0 !== gi.current && (gi.current = !0, null !== RJ.isFavourite)) {
                              const II = (0, JJ.y)(PJ.gameNameWithVariation);
                              let JI;
                              RJ.isFavourite ? (JI = -1, dI.e.unfavouriteGame(aI, II).catch((II => {
                                console.error("Failed to get unfavourite game", II)
                              })).finally((() => {
                                gi.current = !1
                              }))) : (JI = 1, dI.e.favouriteGame(aI, II).catch((II => {
                                console.error("Failed to get favourite game", II)
                              })).finally((() => {
                                gi.current = !1
                              }))), YJ((II => ({
                                ...II,
                                isFavourite: !II.isFavourite
                              }))), YJ((II => ({
                                ...II,
                                favourites: II.favourites + JI
                              })))
                            }
                          }()
                        },
                        isLiked: null !== (uI = RJ.isFavourite) && void 0 !== uI && uI,
                        disabled: null === RJ.isFavourite,
                        className: DI()("CustomGameChip AnimFadeIn", {
                          CustomGameChipPending: null === RJ.isFavourite
                        })
                      }, null === RJ.isFavourite ? "pending" : "known"), oJ && !ei && TI.featureFlags.useSocialFeatures && !Pi && (0, VI.jsx)(cJ.c, {
                        targetType: "customGame",
                        targetId: (0, JJ.y)(PJ.gameNameWithVariation),
                        className: "CustomGameChip AnimFadeIn"
                      }), (aI.playerHasRank("developer") || aI.playerHasRank("admin") && Pi) && (0, VI.jsxs)(eI.p, {
                        className: "CustomGameChip AnimFadeIn",
                        onClick: () => {
                          lI((0, rJ.t)((0, pJ.g)(PJ.gameNameWithVariation, !0)))
                        },
                        children: [(0, VI.jsx)(SI.d, {
                          name: "star-christmas"
                        }), " ", fI("studio:viewInStudio")]
                      }), oJ && aI.playerHasRank("developer") && (0, VI.jsxs)(eI.g, {
                        className: "CustomGameChip AnimFadeIn",
                        onClick: () => {
                          (0, kJ.c)({
                            schematicId: (0, JJ.y)(PJ.gameNameWithVariation),
                            canOverride: !0
                          })
                        },
                        children: [(0, VI.jsx)(SI.d, {
                          name: "circle-info"
                        }), " Approval Info"]
                      }), oJ && aI.playerHasRank("developer") && (0, VI.jsxs)(eI.g, {
                        className: "CustomGameChip AnimFadeIn",
                        onClick: () => {
                          vI.NotificationProvider.showCustomPopup({
                            body: () => (0, VI.jsx)(LJ, {
                              schematicId: (0, JJ.y)(PJ.gameNameWithVariation),
                              gameName: RJ.title
                            }),
                            middleScreenPopupClassName: "FeaturedGamesPopup",
                            onClose: () => {},
                            unlockPointerKey: "featuredGamesPopup"
                          })
                        },
                        children: [(0, VI.jsx)(SI.d, {
                          name: "star"
                        }), " Featured Games"]
                      }), "updateCountdown" === (null === (PI = RJ.countdownInformation) || void 0 === PI ? void 0 : PI.type) && (0, VI.jsxs)(pI.d, {
                        level: 3,
                        className: "CustomGameChip GameChipUpdateCountdown AnimFadeIn",
                        children: [(0, VI.jsxs)("div", {
                          className: "GameChipUpdateCountdownTop",
                          children: ["Update in ", (0, VI.jsx)(nI.e, {
                            toTime: RJ.countdownInformation.countdownToTime
                          })]
                        }), (0, VI.jsx)("div", {
                          className: "GameChipUpdateCountdownBottom",
                          children: RJ.countdownInformation.previewText
                        })]
                      })]
                    }, ei ? "pending" : "shown"), (0, VI.jsxs)("header", {
                      className: "GameInformationTitle",
                      children: [(0, VI.jsx)("div", {
                        className: "GameInformationTitleAndChips",
                        children: (0, VI.jsxs)("h1", {
                          className: "GameInformationTitleText FullyFancyText",
                          children: [RJ.title, " ", RJ.variationTitle && (null === (qI = MJ.d[PJ.gameNameWithVariation]) || void 0 === qI ? void 0 : qI.variationThumbnailUseBigRatio) && (0, VI.jsx)("span", {
                            className: "GameInformationTitleVariation",
                            children: RJ.variationTitle
                          })]
                        })
                      }), RJ.listedVariations && RJ.listedVariations.length > 1 && (0, VI.jsx)("div", {
                        className: DI()("GameInformationVariationList", {
                          GameInformationVariationListBig: null === (GI = MJ.d[PJ.gameNameWithVariation]) || void 0 === GI ? void 0 : GI.variationThumbnailUseBigRatio
                        }),
                        children: RJ.listedVariations.map((II => {
                          var JI, iI;
                          return (0, VI.jsxs)(tJ, {
                            variation: II,
                            isSelected: PJ.gameNameWithVariation === II,
                            children: [null !== tI && (0, VI.jsx)("div", {
                              className: "GameInformationVariationCCU AnimFadeIn",
                              children: (0, VI.jsxs)("div", {
                                className: "GameInformationVariationCCUInner",
                                children: [(0, VI.jsx)(SI.d, {
                                  name: "user"
                                }), " ", (0, xJ.A)(null !== (JI = tI[II]) && void 0 !== JI ? JI : 0)]
                              })
                            }), (0, VI.jsx)("div", {
                              className: "GameInformationVariationTitle SmallTextBold",
                              children: fI(null !== (iI = MJ.d[II].variationTitle) && void 0 !== iI ? iI : MJ.d[II].title)
                            }), (0, VI.jsx)("div", {
                              className: "ThumbnailBadgesContainer",
                              children: (0, xI.filterBadges)(MJ.d[II].badges).map((II => (0, VI.jsx)("div", {
                                className: "ThumbnailBadgeContainer " + II.type,
                                children: (0, VI.jsx)("div", {
                                  className: "ThumbnailBadgeMain",
                                  children: (0, VI.jsx)(FI.c, {
                                    badge: II
                                  })
                                })
                              }, II.type)))
                            })]
                          }, II)
                        }))
                      })]
                    }), RJ.description && (0, VI.jsx)("p", {
                      className: "GameInformationDescription",
                      children: RJ.description
                    })]
                  }), (0, VI.jsxs)("div", {
                    className: "GameInformationButtonRows",
                    children: [(0, VI.jsxs)("div", {
                      className: "GameInformationButtonRow GameInformationButtonRowPrimary",
                      children: [!ki && (0, VI.jsx)(kI.g, {
                        tooltipInner: (0, VI.jsx)("div", {
                          children: fI("homePage:rejoinLobbyNumberInfo")
                        }),
                        hoverOnly: !0,
                        children: (0, VI.jsx)(eI.p, {
                          className: "GameInformationButton",
                          padDefaultFocus: !0,
                          onClick: () => {
                            Zi(xi)
                          },
                          children: (0, VI.jsxs)("div", {
                            className: "GameInformationButtonInner",
                            children: [(0, VI.jsx)(SI.d, {
                              name: "play"
                            }), " ", fI("homePage:rejoinLobbyNumber", {
                              number: xi
                            })]
                          })
                        })
                      }), ki && Hi]
                    }), (0, VI.jsxs)("div", {
                      className: "GameInformationButtonRow GameInformationButtonRowSecondary",
                      children: [!ki && Hi, (0, VI.jsxs)("div", {
                        className: "JoinLobbyContainer",
                        children: [(0, VI.jsx)(SI.d, {
                          name: "magnifying-glass",
                          className: "JoinLobbyInputIcon"
                        }), (0, VI.jsx)(LI.e, {
                          className: "JoinLobbyInput",
                          placeholderText: fI("homePage:lobbyName"),
                          maxLength: xJ.y,
                          domRef: FJ,
                          onValueChange: II => {
                            II = (0, xJ.$)(II), KJ(II)
                          },
                          onEnter: () => {
                            Zi(Xi.target)
                          }
                        }), (0, VI.jsx)(eI.g, {
                          className: "JoinLobbyButton",
                          onClick: () => {
                            Zi(Xi.target)
                          },
                          children: (0, VI.jsxs)("span", {
                            className: "JoinLobbyButtonLabels",
                            children: [(0, VI.jsx)("span", {
                              children: Xi.label
                            }), null !== Xi.reserveLabel && (0, VI.jsx)("span", {
                              className: "JoinLobbyButtonLabelReserve",
                              "aria-hidden": "true",
                              children: Xi.reserveLabel
                            })]
                          })
                        })]
                      })]
                    }), (0, VI.jsxs)("section", {
                      className: DI()("LobbyCollection RecentLobbyCollection", {
                        LobbyCollectionHidden: !ui
                      }),
                      children: [(0, VI.jsx)("div", {
                        className: "LobbyCollectionHeader RecentLobbyCollectionHeader",
                        children: (0, VI.jsxs)("div", {
                          className: "LobbyCollectionTitle",
                          children: [(0, VI.jsx)(SI.d, {
                            name: "clock-rotate-left"
                          }), ui && (0, VI.jsx)("h2", {
                            className: "VisuallyHidden",
                            children: fI("homePage:recentlyPlayedLobbies")
                          })]
                        })
                      }), (0, VI.jsx)(nJ.b, {
                        lobbyGroups: [lJ, vJ],
                        onLobbyClick: II => {
                          Zi(II)
                        },
                        keyPrefix: PJ.gameNameWithVariation
                      })]
                    })]
                  })]
                })]
              }), null !== Di && (0, VI.jsx)(bI, {
                leaderboard: !0,
                children: (0, VI.jsx)(NI.c, {
                  eventName: Di,
                  children: GJ && !oJ && (0, VI.jsx)(XI.Suspense, {
                    fallback: null,
                    children: (0, VI.jsx)(GJ, {
                      gameNameWithVariation: PJ.gameNameWithVariation,
                      inEventPanel: !0
                    })
                  })
                })
              }), RJ.description && (0, VI.jsx)("p", {
                className: "GameInformationDescription GameInformationDescriptionBelow",
                children: RJ.description
              }), GJ && null === Di && !oJ && (0, VI.jsx)(bI, {
                leaderboard: !1,
                children: (0, VI.jsx)(XI.Suspense, {
                  fallback: null,
                  children: (0, VI.jsx)(GJ, {
                    gameNameWithVariation: PJ.gameNameWithVariation,
                    inEventPanel: !1
                  })
                })
              })]
            }), ni && (0, VI.jsx)("div", {
              className: "GameInformationBottom",
              children: (0, VI.jsxs)("section", {
                className: "LobbyCollection",
                children: [(0, VI.jsxs)("div", {
                  className: DI()("LobbyCollectionHeader", {
                    SandboxWorldsLobbyCollectionHeader: !0 === RJ.showWorldsInsteadOfCustomLobbies
                  }),
                  children: [!0 === RJ.showWorldsInsteadOfCustomLobbies && (0, VI.jsxs)("h2", {
                    className: "LobbyCollectionTitle",
                    children: [(0, VI.jsx)(SI.d, {
                      name: "planet-ringed",
                      kit: "duotone"
                    }), (0, VI.jsxs)("div", {
                      className: "LobbyCollectionTitleText",
                      children: [(0, VI.jsx)("div", {
                        className: "LobbyCollectionTitleTextBackground"
                      }), fI("game:worlds")]
                    })]
                  }), !1 === RJ.showWorldsInsteadOfCustomLobbies && (0, VI.jsxs)("h2", {
                    className: "LobbyCollectionTitle",
                    children: [(0, VI.jsx)(SI.d, {
                      name: "joystick"
                    }), (0, VI.jsxs)("div", {
                      className: "LobbyCollectionTitleText",
                      children: [(0, VI.jsx)("div", {
                        className: "LobbyCollectionTitleTextBackground"
                      }), fI("homePage:customLobbies")]
                    })]
                  }), (0, VI.jsx)(eI.V, {
                    onClick: () => {
                      Ei("explore")
                    },
                    active: "explore" === mi,
                    children: fI("general:explore")
                  }), (0, VI.jsx)(eI.V, {
                    onClick: () => {
                      Ei("favourite")
                    },
                    active: "favourite" === mi,
                    children: fI("homePage:favouriteLobbies")
                  }), (0, VI.jsx)(eI.V, {
                    onClick: () => {
                      Ei("owned")
                    },
                    active: "owned" === mi,
                    children: fI("homePage:ownedLobbies")
                  })]
                }), (0, VI.jsxs)("div", {
                  className: "CustomLobbyList",
                  children: [(0, VI.jsxs)("div", {
                    className: "CustomLobbyListInner",
                    children: [(0, VI.jsx)(qJ.d, {
                      label: "Create",
                      gameNameWithVariation: PJ.gameNameWithVariation,
                      onClick: () => {
                        (0, zI.h)(PJ.gameNameWithVariation)
                      }
                    }), !0 === zJ && (0, VI.jsx)(qJ.i, {}), !1 === zJ && (0, VI.jsx)(yJ, {
                      customLobbies: Ii,
                      favouriteLobbies: ii,
                      toggleLikeLobby: Ki,
                      showReport: TI.featureFlags.useSocialFeatures && "owned" !== mi
                    })]
                  }), Ci]
                })]
              })
            })]
          }), !ni && Ci]
        })
      })
    }

    function tJ(II) {
      let {
        variation: JI,
        isSelected: iI,
        children: rI
      } = II;
      const MI = MJ.d[JI],
        xI = (0, EI.k)(JI, (0, EI.m)(MI)),
        kI = (0, mI.c)(xI),
        eI = (0, gI.f)([(0, EI.g)(JI, (0, EI.d)(MI))]);
      return (0, VI.jsxs)(pI.d, {
        as: QI.LinkPreserveSearch,
        level: 3,
        surface: "raised",
        to: (0, WI.t)(JI),
        replace: !0,
        className: DI()("GameInformationVariation", wI.g, {
          SelectedGameInformationVariation: iI
        }),
        onClick: II => {
          if (!(0, lI.b)(II)) return;
          const iI = (0, qI.n)(JI);
          uI.g.setItem(iI, JI)
        },
        onMouseEnter: eI.start,
        onMouseLeave: eI.cancel,
        onFocus: eI.start,
        onBlur: eI.cancel,
        style: null !== kI.src ? {
          "--variation-art": `url(${kI.src})`
        } : void 0,
        children: [(0, VI.jsx)(wI.d, {
          image: kI
        }), rI]
      })
    }
  },
  9689: (II, JI, iI) => {
    iI.d(JI, {
      c: () => qI
    });
    var pI = iI(66),
      rI = iI(2008),
      mI = iI(2066),
      EI = iI(3028),
      gI = iI(1481),
      wI = iI(2021),
      MI = iI(1868),
      uI = iI(1908),
      xI = iI(1427),
      kI = iI.n(xI),
      eI = iI(9680),
      PI = iI(1453);

    function DI(II) {
      let {
        info: JI,
        className: iI
      } = II;
      const {
        statusText: pI,
        rowText: rI
      } = (0, eI.e)();
      return (0, PI.jsxs)("div", {
        className: kI()("GameApprovalInfoDetails", iI),
        children: [(0, PI.jsxs)("div", {
          className: kI()("GameApprovalInfoSummary", JI.overallPassed ? "Passed" : "Failed"),
          children: [(0, PI.jsx)(uI.d, {
            name: JI.overallPassed ? "circle-check" : "circle-xmark"
          }), (0, PI.jsx)("span", {
            children: pI(JI.status)
          })]
        }), JI.rows.length > 0 && (0, PI.jsx)("div", {
          className: "GameApprovalInfoRows",
          children: JI.rows.map((II => {
            const {
              label: JI,
              value: iI
            } = rI(II);
            return (0, PI.jsxs)("div", {
              className: kI()("GameApprovalInfoRow", II.passed ? "Passed" : "Failed"),
              children: [(0, PI.jsx)(uI.d, {
                name: II.passed ? "check" : "xmark"
              }), (0, PI.jsxs)("div", {
                className: "GameApprovalInfoRowText",
                children: [(0, PI.jsx)("div", {
                  className: "GameApprovalInfoRowLabel",
                  children: JI
                }), null !== iI && (0, PI.jsx)("div", {
                  className: "GameApprovalInfoRowValue",
                  children: iI
                })]
              })]
            }, II.kind)
          }))
        })]
      })
    }
    var LI = iI(1566),
      XI = iI(1857),
      HI = iI(1674);

    function qI(II) {
      XI.NotificationProvider.showCustomPopup({
        body: () => (0, PI.jsx)(hI, {
          ...II
        }),
        middleScreenPopupClassName: "ApprovalInfoPopup",
        onClose: () => {},
        unlockPointerKey: "approvalInfoPopup"
      })
    }

    function hI(II) {
      let {
        schematicId: JI,
        canOverride: iI,
        onApprovalChanged: xI
      } = II;
      const {
        t: kI
      } = (0, LI.D)(), {
        userContext: eI
      } = (0, gI.b)(), XI = (0, EI.b)(), [qI, hI] = (0, pI.useState)(null), [ZI, KI] = (0, pI.useState)(null), [yI, cI] = (0, pI.useState)(!1), nI = (0, pI.useCallback)((() => {
        KI(null), mI.e.getGameApprovalInfo(eI, JI).then((II => {
          XI.current && hI(II)
        })).catch((II => {
          console.error("Failed to get game approval info", II), XI.current && KI(kI("studio:approvalLoadFailed"))
        }))
      }), [eI, JI, XI, kI]);
      (0, pI.useEffect)((() => {
        nI()
      }), [nI]);
      const CI = II => {
        yI || (cI(!0), mI.e.setGameApproval(eI, JI, II).then((() => {
          null === xI || void 0 === xI || xI(), XI.current && nI()
        })).catch((II => {
          console.error("Failed to set game approval", II)
        })).finally((() => {
          XI.current && cI(!1)
        })))
      };
      return (0, PI.jsxs)("div", {
        className: "ApprovalInfoPopupBody",
        children: [(0, PI.jsx)(HI.b, {
          role: "heading",
          "aria-level": 1,
          children: kI("studio:approvalTitle")
        }), !qI && !ZI && (0, PI.jsx)("div", {
          className: "ApprovalInfoPopupLoader",
          children: (0, PI.jsx)(wI.d, {})
        }), ZI && (0, PI.jsx)("div", {
          className: "ApprovalInfoPopupError",
          children: ZI
        }), qI && (0, PI.jsxs)(PI.Fragment, {
          children: [(0, PI.jsx)(DI, {
            info: qI
          }), iI && (0, PI.jsxs)("div", {
            className: "ApprovalInfoPopupActions",
            children: [!0 !== qI.manualOverride && (0, PI.jsx)(MI.g, {
              tooltipInner: (0, PI.jsx)("div", {
                children: kI("studio:approvalApproveTooltip")
              }),
              children: (0, PI.jsxs)(rI.p, {
                className: "ApprovalInfoPopupActionButton",
                onClick: () => {
                  CI(!0)
                },
                disabled: yI,
                children: [(0, PI.jsx)(uI.d, {
                  name: "check"
                }), " ", kI("studio:approvalApprove")]
              })
            }), !1 !== qI.manualOverride && (0, PI.jsx)(MI.g, {
              tooltipInner: (0, PI.jsx)("div", {
                children: kI("studio:approvalDenyTooltip")
              }),
              children: (0, PI.jsxs)(rI.Q, {
                className: "ApprovalInfoPopupActionButton",
                onClick: () => {
                  CI(!1)
                },
                disabled: yI,
                children: [(0, PI.jsx)(uI.d, {
                  name: "xmark"
                }), " ", kI("studio:approvalDeny")]
              })
            }), null !== qI.manualOverride && (0, PI.jsx)(MI.g, {
              tooltipInner: (0, PI.jsx)("div", {
                children: kI("studio:approvalClearOverrideTooltip")
              }),
              children: (0, PI.jsxs)(rI.g, {
                className: "ApprovalInfoPopupActionButton",
                onClick: () => {
                  CI(null)
                },
                disabled: yI,
                children: [(0, PI.jsx)(uI.d, {
                  name: "arrows-rotate"
                }), " ", kI("studio:approvalClearOverride")]
              })
            })]
          })]
        })]
      })
    }
  },
  9680: (II, JI, iI) => {
    iI.d(JI, {
      b: () => gI,
      e: () => EI
    });
    var pI = iI(468),
      rI = iI(1566);
    const mI = {
      manuallyApproved: "studio:approvalStatusManuallyApproved",
      manuallyAndAutoApproved: "studio:approvalStatusManuallyAndAutoApproved",
      manuallyDenied: "studio:approvalStatusManuallyDenied",
      autoApproved: "studio:approvalStatusAutoApproved",
      notApproved: "studio:approvalStatusNotApproved",
      notIndexed: "studio:approvalStatusNotIndexed"
    };

    function EI() {
      const {
        t: II,
        selectedLanguage: JI
      } = (0, rI.D)();
      return {
        statusText: JI => II(mI[JI]),
        rowText: iI => {
          const mI = (II, iI) => (0, pI.hb)((0, rI.m)(JI.code, II), 0, iI),
            EI = (JI, iI) => null === iI ? JI : II("studio:approvalWithMinDays", {
              value: JI,
              days: iI
            });
          switch (iI.kind) {
            case "ownerAccountAge": {
              const JI = iI.ownerIsLoggedIn ? "studio:approvalAccountAgeLoggedIn" : "studio:approvalAccountAgeNotLoggedIn";
              return {
                label: II("studio:approvalAccountAgeLabel"),
                value: EI(II(JI, {
                  age: mI(JI, iI.accountAgeMs)
                }), iI.minAccountAgeDays)
              }
            }
            case "sinceUnbannedOrUnmuted":
              return {
                label: II("studio:approvalSinceUnbannedLabel"), value: EI(mI("studio:approvalSinceUnbannedLabel", iI.sinceMs), iI.minDays)
              };
            case "reportHold": {
              const {
                detail: JI
              } = iI;
              if (null === JI) return {
                label: II("studio:approvalUnderInvestigation"),
                value: null
              };
              const pI = JI.weightedReporters.toFixed(1),
                rI = JI.threshold.toFixed(1),
                EI = II("studio:approvalReportHoldLabel", {
                  hours: JI.windowHours
                });
              if (null === JI.heldUntil) return {
                label: EI,
                value: II("studio:approvalReportHoldValue", {
                  weightedReporters: pI,
                  threshold: rI
                })
              };
              const gI = "studio:approvalReportHoldValueHeld";
              return {
                label: EI,
                value: II(gI, {
                  weightedReporters: pI,
                  threshold: rI,
                  time: mI(gI, JI.heldUntil - Date.now())
                })
              }
            }
          }
        }
      }
    }

    function gI(II) {
      return null === II.manualOverride && II.rows.some((II => "reportHold" === II.kind && !II.passed))
    }
  },
  39209: (II, JI, iI) => {
    iI.d(JI, {
      c: () => mI
    });
    var pI = iI(66),
      rI = iI(6468);

    function mI() {
      const [II, JI] = (0, pI.useState)(!1);
      return (0, pI.useLayoutEffect)((() => {
        let II = !0;
        return (0, rI.i)().then((() => {
          II && JI(!0)
        })), () => {
          II = !1
        }
      }), []), II
    }
  },
  38380: (II, JI, iI) => {
    iI.d(JI, {
      e: () => DI,
      g: () => XI,
      i: () => LI,
      l: () => qI,
      m: () => HI,
      o: () => hI
    });
    var pI = iI(792),
      rI = iI(441),
      mI = iI(415),
      EI = iI(38382),
      gI = iI(468);
    const wI = {
      skyblock: [EI.d]
    };
    var MI = iI(784),
      uI = iI(134),
      xI = iI(5222),
      kI = iI(32),
      eI = iI(2421),
      PI = iI(3153);
    const DI = {
      listedVariations: null,
      backgroundImage: xI.o,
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

    function LI(II, JI, iI) {
      var pI, rI;
      const mI = uI.d[II];
      return (0, MI.G)(mI) ? null : {
        listedVariations: qI(II),
        backgroundImage: (0, xI.k)(II, (0, xI.d)(mI)),
        badges: (0, eI.filterBadges)(mI.badges),
        category: mI.type,
        title: iI(mI.title),
        variationTitle: mI.variationTitle ? iI(mI.variationTitle) : null,
        description: iI(mI.description),
        ownerSocialPreviewWithoutLocation: null,
        ccu: null !== JI ? null !== (pI = JI[II]) && void 0 !== pI ? pI : 0 : null,
        favourites: null,
        isFavourite: null,
        useRejoinLastLobbyButton: mI.useRejoinLastLobbyButton,
        showWorldsInsteadOfCustomLobbies: mI.showWorldsInsteadOfCustomLobbies,
        canCreateCustomLobbies: null === (rI = mI.canCreateCustomLobbies) || void 0 === rI || rI,
        countdownInformation: (0, PI.k)(II)
      }
    }

    function XI(II, JI) {
      const iI = uI.h[II.schematicId];
      return {
        listedVariations: [],
        backgroundImage: (0, xI.e)(II, "large"),
        badges: [],
        category: II.gameCategory,
        title: void 0 !== (null === iI || void 0 === iI ? void 0 : iI.title) ? JI(iI.title) : II.name,
        variationTitle: null,
        description: void 0 !== (null === iI || void 0 === iI ? void 0 : iI.description) ? JI(iI.description) : II.description,
        ownerSocialPreviewWithoutLocation: "owner" in II ? II.owner : null,
        ccu: II.ccu,
        favourites: II.favourites,
        isFavourite: null,
        useRejoinLastLobbyButton: "persistWorld" in II ? II.persistWorld : null,
        showWorldsInsteadOfCustomLobbies: !1,
        canCreateCustomLobbies: !0,
        countdownInformation: null
      }
    }

    function HI(II, JI, iI, mI) {
      var EI;
      const gI = II => {
          const iI = (0, pI.y)(II),
            rI = JI.find((JI => "custom" === JI.type ? JI.schematicId === iI : JI.gameNameWithVariation === II));
          return rI ? [...rI.recentLobbies] : []
        },
        wI = (0, eI.getRecentGameNameWithVariationLobbiesKey)(II),
        MI = null !== (EI = kI.g.getItem(wI)) && void 0 !== EI ? EI : [],
        uI = [...gI(II), ...MI],
        xI = [];
      for (const pI of uI)(0, rI.w)(pI) && !xI.includes(pI) && xI.push(pI);
      let PI = uI;
      if (iI) {
        const II = gI("classic_worlds"),
          JI = uI.filter((JI => !II.includes(JI)));
        PI = [...II, ...JI]
      }
      const DI = [],
        LI = !1 === mI ? [] : PI;
      for (const pI of LI)(0, rI.w)(pI) || DI.includes(pI) || DI.push(pI);
      return {
        recentlyPlayedPublicLobbies: xI,
        recentlyPlayedCustomLobbies: DI
      }
    }

    function qI(II) {
      var JI, iI, pI;
      return null !== (JI = null !== (iI = (0, mI.k)() ? function(II) {
        for (const [JI, iI] of Object.entries(wI)) {
          const pI = [JI, ...iI.map((II => (0, gI.Tb)(JI, II)))];
          if (pI.includes(II)) return pI
        }
        return null
      }(II) : null) && void 0 !== iI ? iI : null === (pI = uI.d[II]) || void 0 === pI ? void 0 : pI.listedVariations) && void 0 !== JI ? JI : null
    }

    function hI(II) {
      var JI, iI;
      const pI = qI(II);
      if (!pI || 0 === pI.length || pI.includes(II)) return II;
      const rI = kI.g.getItem((0, PI.n)(II));
      return rI && pI.includes(rI) ? rI : null !== (JI = null === (iI = uI.d[II]) || void 0 === iI ? void 0 : iI.defaultListedVariation) && void 0 !== JI ? JI : pI[0]
    }
  },
  12630: (II, JI, iI) => {
    iI.d(JI, {
      c: () => LI,
      f: () => XI
    });
    var pI = iI(765),
      rI = iI(955),
      mI = iI(792),
      EI = iI(1395),
      gI = iI(441),
      wI = iI(2679),
      MI = iI(3153),
      uI = iI(2066),
      xI = iI(1857),
      kI = iI(1488),
      eI = iI(12627),
      PI = iI(2083),
      DI = iI(2107);

    function LI(II, JI) {
      const iI = !0 === JI.debugResult.gameRefused,
        mI = iI || JI.code === pI.n.REQUEST_TO_MATCHMAKING ? (0, eI.k)(JI.message) : null;
      if (null !== mI) return ZI(II, II((0, eI.o)(mI)), II(eI.n[mI])), !0;
      if (iI) return async function(II) {
        const {
          gameNameWithVariation: JI,
          lobbyName: iI,
          shownLobbyName: pI
        } = wI.gameBridge.latest("connectedGame"), rI = "classic" === JI && (0, gI.s)(iI) ? pI : await (0, MI.i)(II, JI, iI);
        return "" !== rI ? II("general:cantJoinGame", {
          game: rI
        }) : II("general:cantJoinThisGame")
      }(II).then((iI => {
        ZI(II, iI, JI.message)
      })), !0;
      const {
        joinFailure: EI
      } = JI.debugResult, uI = "refused" === (null === EI || void 0 === EI ? void 0 : EI.at) ? EI.code : null;
      return uI === rI.e.reviewLobbyEmpty.code ? (ZI(II, II("general:cantJoinThisGame"), rI.e.reviewLobbyEmpty.text), !0) : uI === rI.e.schematicNotPublished.code ? (async function(II, JI) {
        const iI = HI(),
          pI = await hI(iI);
        if (null === pI || pI.gamePublished || !await async function(II) {
            const JI = await kI.userContextManager.getCurrentUserContext();
            return !JI.playerHasRank("developer") || JI.getPlayerName() === II.owner.name
          }(pI)) return void ZI(II, II("general:cantJoinThisGame"), JI);
        await qI(II, "rocket-launch", II("studio:gameNotPublishedTitle", {
          game: pI.name
        }), II("studio:publishInStudio"), iI)
      }(II, JI.message), !0) : (uI === rI.e.schematicBanned.code || uI === rI.e.customGameTakenDown.code) && (hI(HI()).then((JI => {
        XI(II, JI)
      })), !0)
    }

    function XI(II, JI) {
      !0 !== (null === JI || void 0 === JI ? void 0 : JI.takenDown) ? ZI(II, II("general:cantJoinThisGame"), rI.e.customGameTakenDown.text) : qI(II, "lock", II("studio:gameTakenDownTitle", {
        game: JI.name
      }), II("studio:viewInStudio"), JI.schematicId)
    }

    function HI() {
      return (0, mI.y)(wI.gameBridge.latest("connectedGame").gameNameWithVariation)
    }
    async function qI(II, JI, iI, pI, rI) {
      !0 === await xI.NotificationProvider.showPromptPopup({
        icon: JI,
        title: iI,
        confirmText: pI,
        cancelText: II("general:cancel")
      }).getResult() && (0, PI.navigatePreserveSearch)((0, DI.t)((0, EI.d)(rI), "manage"))
    }
    async function hI(II) {
      try {
        return await uI.e.getGame(await kI.userContextManager.getCurrentUserContext(), II, !0)
      } catch (JI) {
        return (0, uI.i)(JI) || console.error(`Failed to get game ${II}`, JI), null
      }
    }

    function ZI(II, JI, iI) {
      xI.NotificationProvider.showPromptPopup({
        icon: "lock",
        title: JI,
        subtitle: iI,
        confirmText: II("general:ok"),
        cancelText: ""
      })
    }
  },
  12627: (II, JI, iI) => {
    iI.d(JI, {
      b: () => mI,
      d: () => wI,
      f: () => EI,
      g: () => uI,
      k: () => xI,
      n: () => eI,
      o: () => kI
    });
    var pI = iI(955),
      rI = iI(7172);

    function mI(II) {
      return EI(II) === pI.e.gameOrPluginOnPlayerAuthRejected.code
    }

    function EI(II) {
      return "object" === typeof II && null !== II ? II.code : void 0
    }
    const gI = new Set([pI.e.failedConnectionArgs.code, pI.e.failedConnectionArgs2.code, pI.e.failedConnectionArgs4.code, pI.e.failedConnectionArgs5.code]);

    function wI(II) {
      return "refused" === (null === II || void 0 === II ? void 0 : II.at) && gI.has(II.code)
    }
    let MI = 0;

    function uI() {
      return MI++, 1 === MI ? "general:joinNotVerified" : "general:joinNotVerifiedAgain"
    }

    function xI(II) {
      var JI;
      return null !== (JI = Object.keys(rI.b).find((JI => rI.b[JI] === II))) && void 0 !== JI ? JI : null
    }

    function kI(II) {
      return "notWhitelisted" === II ? "customLobby:cantJoinNotWhitelistedTitle" : "customLobby:cantJoinWorld"
    }
    const eI = {
      private: "customLobby:cantJoinPrivate",
      notWhitelisted: "customLobby:cantJoinNotWhitelisted",
      banned: "customLobby:cantJoinBanned",
      adminLocked: "customLobby:cantJoinAdminLocked"
    }
  },
  38382: (II, JI, iI) => {
    iI.d(JI, {
      d: () => rI,
      g: () => pI
    });
    const pI = "skyblockSkills",
      rI = "skills_test_gym"
  }
};
Object.freeze(modules);
for (const II in modules) Object.freeze(modules[II]);