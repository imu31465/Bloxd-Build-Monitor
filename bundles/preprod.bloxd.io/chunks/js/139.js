export const id = 139;
export const ids = [139, 730];
export const modules = {
  38663: (FF, jF, pF) => {
    pF.r(jF), pF.d(jF, {
      default: () => Vj
    });
    var HF = pF(344),
      oF = pF(5129),
      vF = pF(5176),
      WF = pF(5163),
      tF = pF(5159),
      KF = pF(1314),
      zF = pF(29),
      CF = pF(2007),
      qF = pF(1587),
      gF = pF(1665),
      iF = pF(1233),
      lF = pF.n(iF),
      sF = pF(1920),
      ZF = pF(51),
      yF = pF(68),
      JF = pF(3442),
      RF = pF(1537),
      DF = pF(1845),
      hF = pF(1247),
      bF = pF(4998),
      OF = pF(5710),
      YF = pF(3796),
      XF = pF(2200),
      QF = pF(5127),
      mF = pF(2017),
      IF = pF(1712),
      MF = pF(3298),
      TF = pF(1545),
      LF = pF(3850),
      xF = pF(4474),
      fF = pF(1429);
    const aF = 15e3,
      VF = 2500;

    function EF(FF) {
      var jF;
      let {
        eventName: pF,
        children: HF
      } = FF;
      const {
        t: oF
      } = (0, KF.C)(), vF = mF.h[pF], [WF, tF] = (0, ZF.useState)((() => Date.now() >= vF.endsAt.getTime())), [zF, CF] = (0, ZF.useState)("overall"), qF = function(FF, jF) {
        const {
          userContext: pF,
          isUserContextUpdating: HF
        } = (0, hF.c)(), oF = `${FF}:${jF}`, [vF, WF] = (0, ZF.useState)({
          requestKey: oF,
          leaderboard: {
            status: "loading"
          }
        });
        return (0, ZF.useEffect)((() => {
          if (HF) return;
          let vF, tF = !1;
          const KF = async () => {
            if ("visible" === document.visibilityState) try {
              const HF = await IF.e.getGameEventLeaderboard(pF, {
                event: FF,
                scope: jF
              });
              tF || WF({
                requestKey: oF,
                leaderboard: {
                  status: "loaded",
                  leaderboard: HF
                }
              })
            } catch {
              tF || WF((FF => FF.requestKey === oF && "loaded" === FF.leaderboard.status ? FF : {
                requestKey: oF,
                leaderboard: {
                  status: "unavailable"
                }
              }))
            }
            tF || (vF = setTimeout(KF, aF))
          };
          return KF(), () => {
            tF = !0, clearTimeout(vF)
          }
        }), [FF, jF, oF, pF, HF]), vF.requestKey === oF ? vF.leaderboard : {
          status: "loading"
        }
      }(pF, zF), gF = function(FF) {
        const jF = (0, ZF.useRef)(null),
          pF = (0, ZF.useRef)(0),
          HF = (0, ZF.useRef)(),
          [oF, vF] = (0, ZF.useState)({});
        return (0, ZF.useEffect)((() => {
          const oF = null === FF || void 0 === FF ? void 0 : FF.entries;
          if (!oF) return;
          const WF = new Map(oF.map((FF => [FF.player.name, FF.value]))),
            tF = jF.current;
          if (jF.current = WF, null === tF) return;
          const KF = {};
          for (const [FF, jF] of WF) {
            const HF = tF.get(FF);
            void 0 !== HF && jF > HF && (KF[FF] = {
              amount: jF - HF,
              key: pF.current++
            })
          }
          0 !== Object.keys(KF).length && (vF(KF), clearTimeout(HF.current), HF.current = setTimeout((() => {
            vF({})
          }), VF))
        }), [FF]), (0, ZF.useEffect)((() => () => {
          clearTimeout(HF.current)
        }), []), oF
      }("loaded" === qF.status ? qF.leaderboard : null), iF = function(FF) {
        const [jF, pF] = (0, ZF.useState)(null), HF = "loaded" === FF.status ? FF.leaderboard.goalProgress : void 0;
        return (0, ZF.useEffect)((() => {
          HF && pF(HF)
        }), [HF]), jF
      }(qF), sF = MF.e[`profileEffect_${vF.prizePack}`];
      if (WF) return null;
      const yF = "loaded" === qF.status ? qF.leaderboard : null,
        JF = null !== (jF = null === yF || void 0 === yF ? void 0 : yF.entries) && void 0 !== jF ? jF : null,
        RF = null !== yF && void 0 !== yF && yF.own && null !== JF && !JF.some((FF => FF.isOwn)) ? yF.own : null;
      return (0, fF.jsx)("section", {
        className: "GameEventPanel AnimFadeIn",
        children: (0, fF.jsxs)("div", {
          className: "GameEventPanelCard",
          children: [(0, fF.jsxs)("div", {
            className: "GameEventPanelInfo",
            children: [(0, fF.jsxs)("div", {
              className: "GameEventPanelStatus",
              children: [(0, fF.jsxs)("span", {
                className: "GameEventPanelLive",
                children: [(0, fF.jsx)("span", {
                  className: "GameEventPanelLiveDot"
                }), oF("gameEvents:live")]
              }), (0, fF.jsxs)("span", {
                className: "GameEventPanelEndsIn",
                children: [oF("gameEvents:endsIn"), (0, fF.jsx)(YF.d, {
                  toTime: vF.endsAt,
                  onReachEndOfCountdown: () => {
                    tF(!0)
                  }
                })]
              })]
            }), (0, fF.jsx)("h2", {
              className: "GameEventPanelTitle",
              children: oF(vF.titleKey)
            }), (0, fF.jsxs)("div", {
              className: "GameEventPanelPrize",
              children: [(0, fF.jsxs)("div", {
                className: "GameEventPanelPrizeSummary",
                children: [sF && (0, fF.jsx)("div", {
                  className: "GameEventPanelPrizePreview",
                  children: (0, fF.jsx)(sF, {})
                }), (0, fF.jsxs)("div", {
                  className: "GameEventPanelPrizeText",
                  children: [(0, fF.jsx)("div", {
                    className: "GameEventPanelPrizeLabel",
                    children: oF("gameEvents:prize")
                  }), (0, fF.jsx)("div", {
                    className: "GameEventPanelPrizeName",
                    children: oF(vF.prizeNameKey)
                  })]
                })]
              }), (0, fF.jsx)(dF, {
                event: vF,
                progress: iF
              })]
            })]
          }), (0, fF.jsxs)("div", {
            className: "GameEventPanelLeaderboard",
            children: [(0, fF.jsxs)("div", {
              className: "GameEventPanelLeaderboardHeader",
              children: [(0, fF.jsx)("h3", {
                className: "GameEventPanelLeaderboardTitle",
                children: oF(vF.leaderboard.titleKey)
              }), (0, fF.jsx)(xF.c, {
                ariaLabel: oF("gameEvents:leaderboardScope"),
                options: mF.e.map((FF => ({
                  value: FF,
                  label: oF(`gameEvents:${FF}Scope`)
                }))),
                value: zF,
                onChange: CF
              })]
            }), "loading" === qF.status && (0, fF.jsx)("div", {
              className: "GameEventPanelLeaderboardLoader AnimFadeIn",
              children: (0, fF.jsx)(TF.b, {})
            }), ("unavailable" === qF.status || "loaded" === qF.status && null === JF) && (0, fF.jsx)("div", {
              className: "GameEventPanelLeaderboardMessage",
              children: oF("gameEvents:leaderboardUnavailable")
            }), null !== JF && 0 === JF.length && (0, fF.jsx)("div", {
              className: "GameEventPanelLeaderboardMessage",
              children: oF("friends" === zF ? "gameEvents:friendsLeaderboardEmpty" : "gameEvents:leaderboardEmpty")
            }), null !== JF && JF.length > 0 && (0, fF.jsx)("ol", {
              className: "GameEventPanelRows",
              children: JF.map((FF => {
                const jF = gF[FF.player.name];
                return (0, fF.jsxs)("li", {
                  className: lF()("GameEventPanelRow", {
                    GameEventPanelRowOwn: FF.isOwn,
                    GameEventPanelRowTop: FF.rank <= 3
                  }),
                  children: [(0, fF.jsxs)("span", {
                    className: "GameEventPanelRank",
                    children: ["#", FF.rank]
                  }), (0, fF.jsx)("div", {
                    className: "GameEventPanelPlayer",
                    children: (0, fF.jsx)(LF.d, {
                      playerSocialPreview: {
                        ...FF.player,
                        location: {
                          status: "offline"
                        }
                      },
                      showLocation: !1
                    })
                  }), void 0 !== jF && (0, fF.jsxs)("span", {
                    className: "GameEventPanelGain",
                    children: ["+", jF.amount.toLocaleString()]
                  }, jF.key), (0, fF.jsx)("span", {
                    className: "GameEventPanelScore",
                    children: FF.value.toLocaleString()
                  })]
                }, FF.player.name)
              }))
            }), RF && (0, fF.jsxs)("div", {
              className: "GameEventPanelRow GameEventPanelRowOwn GameEventPanelOwnRow",
              children: [(0, fF.jsxs)("span", {
                className: "GameEventPanelRank",
                children: ["#", RF.rank.toLocaleString()]
              }), (0, fF.jsx)("span", {
                className: "GameEventPanelPlayer",
                children: oF("gameEvents:yourPlace")
              }), (0, fF.jsx)("span", {
                className: "GameEventPanelScore",
                children: RF.value.toLocaleString()
              })]
            })]
          }), HF]
        })
      })
    }

    function dF(FF) {
      let {
        event: jF,
        progress: pF
      } = FF;
      const {
        t: HF
      } = (0, KF.C)(), oF = null !== pF && jF.prizeGoals.some(((FF, jF) => pF[jF] >= FF.target));
      return (0, fF.jsxs)("div", {
        className: "GameEventPanelGoals",
        children: [(0, fF.jsx)("div", {
          className: "GameEventPanelGoalsHeading",
          children: HF(oF ? "gameEvents:prizeEarned" : "gameEvents:goalsHeading")
        }), (0, fF.jsx)("div", {
          className: "GameEventPanelGoalRow",
          children: jF.prizeGoals.map(((FF, jF) => {
            const oF = null === pF ? null : Math.min(pF[jF], FF.target);
            return (0, fF.jsxs)(ZF.Fragment, {
              children: [jF > 0 && (0, fF.jsx)("div", {
                className: "GameEventPanelGoalsOr",
                children: HF("gameEvents:goalsOr")
              }), (0, fF.jsxs)("div", {
                className: lF()("GameEventPanelGoal", {
                  GameEventPanelGoalDone: oF === FF.target
                }),
                children: [(0, fF.jsx)("span", {
                  className: "GameEventPanelGoalLabel",
                  children: HF(FF.labelKey)
                }), (0, fF.jsxs)("div", {
                  className: "GameEventPanelGoalBar",
                  children: [(0, fF.jsx)("div", {
                    className: "GameEventPanelGoalBarFill",
                    style: {
                      width: (null !== oF && void 0 !== oF ? oF : 0) / FF.target * 100 + "%"
                    }
                  }), null !== oF && (0, fF.jsxs)("span", {
                    className: "GameEventPanelGoalCount",
                    children: [oF.toLocaleString(), " / ", FF.target.toLocaleString()]
                  })]
                })]
              })]
            }, FF.board)
          }))
        })]
      })
    }
    var nF = pF(1764),
      BF = pF(1822),
      AF = pF(1227),
      UF = pF(886),
      eF = pF(5115);

    function GF(FF) {
      let {
        gameNameWithVariation: jF
      } = FF;
      const pF = (0, nF.E)(jF),
        [HF, oF] = (0, ZF.useState)(null);
      if ((0, ZF.useEffect)((() => {
          if (!pF) return;
          let FF = !0;
          return (0, BF.j)(pF).then((jF => {
            FF && oF(jF)
          })).catch((FF => {
            console.error(`Failed to load the page copy for ${pF.name}`, FF)
          })), () => {
            FF = !1
          }
        }), [pF]), !pF || !HF || HF.name !== pF.name) return null;
      const vF = (0, BF.f)(HF),
        WF = new Set((0, AF.d)((0, UF.l)()).map((FF => (0, nF.y)(FF)))),
        tF = HF.similarGames.filter((FF => WF.has((0, nF.y)(FF))));
      return (0, fF.jsx)("div", {
        className: "GamePageContent",
        children: (0, fF.jsxs)("div", {
          className: "GamePageContentColumns",
          children: [(0, fF.jsxs)("section", {
            className: "GamePageContentSection",
            children: [(0, fF.jsx)("h2", {
              children: vF.whatIs
            }), HF.whatIs.map((FF => (0, fF.jsx)("p", {
              children: FF
            }, FF)))]
          }), (0, fF.jsxs)("section", {
            className: "GamePageContentSection",
            children: [(0, fF.jsx)("h2", {
              children: vF.howToPlay
            }), HF.howToPlay.map((FF => (0, fF.jsx)("p", {
              children: FF
            }, FF)))]
          }), (0, fF.jsxs)("section", {
            className: "GamePageContentSection",
            children: [(0, fF.jsx)("h2", {
              children: vF.features
            }), (0, fF.jsx)("ul", {
              children: HF.features.map((FF => (0, fF.jsx)("li", {
                children: FF
              }, FF)))
            })]
          }), (0, fF.jsxs)("aside", {
            className: "GamePageContentSection",
            children: [(0, fF.jsx)("h2", {
              children: vF.tips
            }), (0, fF.jsx)("ul", {
              children: HF.tips.map((FF => (0, fF.jsx)("li", {
                children: FF
              }, FF)))
            })]
          }), (0, fF.jsxs)("section", {
            className: "GamePageContentSection GamePageContentFaq",
            children: [(0, fF.jsx)("h2", {
              children: vF.faq
            }), HF.faq.map((FF => {
              let {
                question: jF,
                answer: pF
              } = FF;
              return (0, fF.jsxs)("div", {
                className: "GamePageContentFaqItem",
                children: [(0, fF.jsx)("h3", {
                  children: jF
                }), (0, fF.jsx)("p", {
                  children: pF
                })]
              }, jF)
            }))]
          }), tF.length > 0 && (0, fF.jsxs)("nav", {
            className: "GamePageContentSection GamePageContentSimilarGamesSection",
            children: [(0, fF.jsx)("h2", {
              children: vF.similarGames
            }), (0, fF.jsx)("ul", {
              className: "GamePageContentSimilarGames",
              children: tF.map((FF => (0, fF.jsx)("li", {
                children: (0, fF.jsx)(eF.f, {
                  source: {
                    type: "game",
                    gameNameWithVariation: FF
                  },
                  entrySource: "other",
                  gameWidth: "100%",
                  useLongRatio: !0
                })
              }, FF)))
            })]
          })]
        })
      })
    }
    var SF = pF(1550),
      wF = pF(84),
      cF = pF(1252),
      uF = pF(36116),
      rF = pF(1888),
      kF = pF(1742),
      PF = pF(1730),
      NF = pF(1838),
      Fj = pF(1673),
      jj = pF(1571),
      pj = pF(38668),
      Hj = pF(1363),
      oj = pF(1200),
      vj = pF(362),
      Wj = pF(1218),
      tj = pF(1759),
      Kj = pF(10504),
      zj = pF(20),
      Cj = pF(3716),
      qj = pF(930),
      gj = pF(1348),
      ij = pF(7809),
      lj = pF(5120);

    function sj(FF) {
      let {
        preview: jF,
        isBroken: pF
      } = FF;
      const HF = null === jF ? null : (0, vF.f)(jF, "small"),
        WF = (0, oF.e)(null !== HF && void 0 !== HF ? HF : vF.n);
      return null === jF ? (0, fF.jsx)("div", {
        className: lF()("FeaturedGamesPopupSlotThumbnail FeaturedGamesPopupSlotThumbnailEmpty", {
          FeaturedGamesPopupSlotThumbnailBroken: pF
        }),
        children: (0, fF.jsx)(SF.e, {
          name: pF ? "triangle-exclamation" : "star"
        })
      }) : (0, fF.jsx)("div", {
        className: lF()("FeaturedGamesPopupSlotThumbnail", tF.g),
        style: (0, tF.e)(WF),
        role: "img",
        "aria-label": jF.name,
        children: (0, fF.jsx)(tF.d, {
          image: WF
        })
      })
    }

    function Zj(FF) {
      let {
        schematicId: jF,
        gameName: pF
      } = FF;
      const {
        userContext: oF
      } = (0, hF.c)(), vF = (0, lj.b)(), [WF, tF] = (0, ZF.useState)(null), [KF, zF] = (0, ZF.useState)(null), [CF, qF] = (0, ZF.useState)(!1), iF = (0, ZF.useCallback)((() => {
        zF(null), IF.e.getFeaturedGames(oF).then((FF => {
          vF.current && tF(FF.slots)
        })).catch((FF => {
          console.error("Failed to get featured games", FF), vF.current && zF("Failed to load featured games")
        }))
      }), [oF, vF]);
      (0, ZF.useEffect)((() => {
        iF()
      }), [iF]);
      const lF = (FF, jF) => {
        CF || (qF(!0), IF.e.setFeaturedGame(oF, FF, jF).then((() => {
          vF.current && iF()
        })).catch((FF => {
          console.error("Failed to set featured game", FF), vF.current && zF("Failed to update the featured slot")
        })).finally((() => {
          vF.current && qF(!1)
        })))
      };
      return (0, fF.jsxs)("div", {
        className: "FeaturedGamesPopupBody",
        children: [(0, fF.jsx)("h1", {
          className: "FeaturedGamesPopupTitle",
          children: "Featured Games"
        }), !WF && !KF && (0, fF.jsx)("div", {
          className: "FeaturedGamesPopupLoader",
          children: (0, fF.jsx)(TF.b, {})
        }), KF && (0, fF.jsx)("div", {
          className: "FeaturedGamesPopupError",
          children: KF
        }), WF && (0, fF.jsxs)(fF.Fragment, {
          children: [(0, fF.jsx)("div", {
            className: "FeaturedGamesPopupSlots",
            children: WF.map((FF => {
              const pF = FF.schematicId === jF,
                oF = null === FF.schematicId,
                {
                  categoryGroup: vF
                } = HF.O[FF.slotId];
              return (0, fF.jsxs)("div", {
                className: "FeaturedGamesPopupSlot",
                children: [(0, fF.jsx)(sj, {
                  preview: FF.preview,
                  isBroken: !oF
                }), (0, fF.jsxs)("div", {
                  className: "FeaturedGamesPopupSlotText",
                  children: [(0, fF.jsxs)("div", {
                    className: "FeaturedGamesPopupSlotLabel",
                    children: [(0, HF.jb)(vF), " \xb7 position", " ", (0, HF.S)(FF.slotId, HF.Qb) + 1, " of", " ", (0, HF.Pb)(vF, HF.Qb)]
                  }), oF && (0, fF.jsx)("div", {
                    className: "FeaturedGamesPopupSlotEmpty",
                    children: "Empty"
                  }), !oF && null !== FF.preview && (0, fF.jsx)("div", {
                    className: "FeaturedGamesPopupSlotGame",
                    children: FF.preview.name
                  }), !oF && null === FF.preview && (0, fF.jsxs)("div", {
                    className: "FeaturedGamesPopupSlotMissing",
                    children: [(0, fF.jsx)(SF.e, {
                      name: "triangle-exclamation"
                    }), " Pinned game is no longer published"]
                  })]
                }), (0, fF.jsxs)("div", {
                  className: "FeaturedGamesPopupSlotActions",
                  children: [oF && (0, fF.jsxs)(gF.o, {
                    className: "FeaturedGamesPopupSlotButton",
                    onClick: () => {
                      lF(FF.slotId, jF)
                    },
                    disabled: CF,
                    children: [(0, fF.jsx)(SF.e, {
                      name: "star"
                    }), " Feature here"]
                  }), !oF && !pF && (0, fF.jsxs)(gF.O, {
                    className: "FeaturedGamesPopupSlotButton",
                    onClick: () => {
                      lF(FF.slotId, jF)
                    },
                    disabled: CF,
                    children: [(0, fF.jsx)(SF.e, {
                      name: "star"
                    }), " Replace"]
                  }), !oF && (0, fF.jsxs)(gF.H, {
                    className: "FeaturedGamesPopupSlotButton",
                    onClick: () => {
                      lF(FF.slotId, null)
                    },
                    disabled: CF,
                    children: [(0, fF.jsx)(SF.e, {
                      name: "xmark"
                    }), " Clear"]
                  })]
                })]
              }, FF.slotId)
            }))
          }), (0, fF.jsx)("p", {
            className: "FeaturedGamesPopupHint",
            children: "A game leaves its slot once it ranks higher on its own."
          })]
        })]
      })
    }
    var yj = pF(5899),
      Jj = pF(5748),
      Rj = pF(5023);
    const Dj = 8,
      hj = 12;

    function bj(FF) {
      let {
        customLobbies: jF,
        favouriteLobbies: pF,
        toggleLikeLobby: HF,
        showReport: oF
      } = FF;
      const [vF, WF] = (0, ZF.useState)(Dj);
      return (0, ZF.useEffect)((() => {
        if (vF >= jF.length) return;
        let FF = !0;
        return (0, Rj.d)().then((() => {
          FF && WF(vF + hj)
        })), () => {
          FF = !1
        }
      }), [vF, jF.length]), (0, fF.jsx)(fF.Fragment, {
        children: jF.slice(0, vF).map((FF => (0, fF.jsx)(Jj.g, {
          customLobby: FF,
          favouriteLobbies: pF,
          toggleLikeLobby: HF,
          showReport: oF
        }, FF.name)))
      })
    }
    var Oj = pF(5754),
      Yj = pF(5774),
      Xj = pF(5729),
      Qj = pF(5201),
      mj = pF(5849),
      Ij = pF(10477);
    var Mj = pF(199);
    const Tj = {
      skyblock: [pF(38681).c]
    };
    var Lj = pF(654);
    const xj = {
      listedVariations: null,
      backgroundImage: vF.n,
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

    function fj(FF, jF) {
      const pF = qj.f[FF.schematicId];
      return {
        listedVariations: [],
        backgroundImage: (0, vF.f)(FF, "large"),
        badges: [],
        category: FF.gameCategory,
        title: void 0 !== (null === pF || void 0 === pF ? void 0 : pF.title) ? jF(pF.title) : FF.name,
        variationTitle: null,
        description: void 0 !== (null === pF || void 0 === pF ? void 0 : pF.description) ? jF(pF.description) : FF.description,
        ownerSocialPreviewWithoutLocation: "owner" in FF ? FF.owner : null,
        ccu: FF.ccu,
        favourites: FF.favourites,
        isFavourite: null,
        useRejoinLastLobbyButton: "persistWorld" in FF ? FF.persistWorld : null,
        showWorldsInsteadOfCustomLobbies: !1,
        canCreateCustomLobbies: !0,
        countdownInformation: null
      }
    }

    function aj(FF) {
      var jF, pF, HF;
      return null !== (jF = null !== (pF = (0, Mj.h)() ? function(FF) {
        for (const [jF, pF] of Object.entries(Tj)) {
          const HF = [jF, ...pF.map((FF => (0, vj.Wb)(jF, FF)))];
          if (HF.includes(FF)) return HF
        }
        return null
      }(FF) : null) && void 0 !== pF ? pF : null === (HF = qj.c[FF]) || void 0 === HF ? void 0 : HF.listedVariations) && void 0 !== jF ? jF : null
    }

    function Vj() {
      const {
        gameNameWithVariation: FF
      } = (0, kF.v)();
      if ((0, ZF.useEffect)(Qj.s, []), FF && (0, Hj.s)(FF)) return (0, fF.jsx)(Ej, {
        urlId: FF
      }, FF);
      const jF = FF && (0, oj.k)(FF) ? FF : "firstParty";
      return (0, fF.jsx)(nj, {}, jF)
    }

    function Ej(FF) {
      let {
        urlId: jF
      } = FF;
      const {
        t: pF
      } = (0, KF.C)(), {
        userContext: HF,
        isUserContextUpdating: oF
      } = (0, hF.c)(), vF = (0, ZF.useMemo)((() => (0, rF.i)(jF)), [jF]);
      (0, ZF.useMemo)((() => {
        if (null === vF) return;
        const FF = cF.userContextManager.peekCurrentUserContext();
        (null !== FF ? IF.e.getGame(FF, vF.schematicId) : cF.userContextManager.getCurrentUserContext().then((FF => IF.e.getGame(FF, vF.schematicId)))).catch((FF => {
          null === (0, IF.j)(FF) && console.error(`Failed to get the custom game ${vF.schematicId}`, FF), (0, rF.h)(jF)
        }))
      }), [vF, jF]);
      const [WF, tF] = (0, ZF.useState)(null), zF = (0, uF.c)();
      (0, ZF.useEffect)((() => {
        if (null !== vF || oF) return;
        let FF = !0;
        return IF.e.getGameByUrlId(HF, jF).then((HF => {
          FF && (HF.takenDown ? dj(pF, HF) : tF({
            urlId: jF,
            game: HF
          }))
        })).catch((HF => {
          const oF = null !== (0, IF.j)(HF);
          oF || console.error(`Failed to find the custom game with urlId ${jF}`, HF), FF && (oF ? dj(pF, null) : (0, PF.navigateToHomePage)())
        })), () => {
          FF = !1
        }
      }), [jF, vF, oF, HF, pF]);
      const CF = null !== vF && void 0 !== vF ? vF : (null === WF || void 0 === WF ? void 0 : WF.urlId) === jF ? WF.game : null;
      return null === CF ? (0, fF.jsx)(TF.b, {}) : zF ? (0, fF.jsx)(nj, {
        gameNameWithVariation: (0, oj.t)(CF.schematicId),
        knownCustomGame: CF
      }, CF.schematicId) : null
    }

    function dj(FF, jF) {
      (0, PF.navigateToHomePage)(), (0, Ij.e)(FF, jF)
    }

    function nj(FF) {
      var jF, pF, WF, iF, mF, MF, TF, xF;
      let {
        gameNameWithVariation: aF,
        knownCustomGame: VF = null
      } = FF;
      const {
        t: dF
      } = (0, KF.C)();
      (0, Cj.i)();
      const BF = (0, Cj.m)(),
        {
          userContext: AF,
          isUserContextUpdating: UF
        } = (0, hF.c)(),
        eF = (0, Xj.i)(),
        cF = (0, PF.useNavigatePreserveSearch)(),
        uF = (0, kF.v)(),
        rF = (0, ZF.useMemo)((() => aF ? {
          gameNameWithVariation: aF
        } : uF), [aF, uF]),
        Fj = (0, Kj.d)(rF),
        Hj = (0, ZF.useMemo)((() => {
          const FF = function(FF) {
            var jF, pF;
            const HF = aj(FF);
            if (!HF || 0 === HF.length || HF.includes(FF)) return FF;
            const oF = zF.j.getItem((0, JF.l)(FF));
            if (oF && HF.includes(oF)) return oF;
            return null !== (jF = null === (pF = qj.c[FF]) || void 0 === pF ? void 0 : pF.defaultListedVariation) && void 0 !== jF ? jF : HF[0]
          }(Fj.gameNameWithVariation);
          return FF === Fj.gameNameWithVariation ? Fj : {
            ...Fj,
            gameNameWithVariation: FF
          }
        }), [Fj]);
      (0, ZF.useEffect)((() => {
        const FF = Fj.gameNameWithVariation;
        Hj.gameNameWithVariation !== FF && FF !== (0, vj.Yb)(FF) && cF((0, nF.z)(Hj.gameNameWithVariation), {
          replace: !0
        })
      }), [Hj.gameNameWithVariation, Fj.gameNameWithVariation, cF]);
      const [lj, sj] = (0, ZF.useState)(""), Rj = ZF.useRef(null), [Dj, hj] = (0, ZF.useState)(), Qj = (0, oj.k)(Hj.gameNameWithVariation), Ij = (0, ZF.useMemo)((() => Qj ? null : function(FF, jF, pF) {
        var HF, oF;
        const WF = qj.c[FF];
        return (0, Lj.P)(WF) ? null : {
          listedVariations: aj(FF),
          backgroundImage: (0, vF.k)(FF, (0, vF.c)(WF)),
          badges: (0, CF.filterBadges)(WF.badges),
          category: WF.type,
          title: pF(WF.title),
          variationTitle: WF.variationTitle ? pF(WF.variationTitle) : null,
          description: pF(WF.description),
          ownerSocialPreviewWithoutLocation: null,
          ccu: null !== jF ? null !== (HF = jF[FF]) && void 0 !== HF ? HF : 0 : null,
          favourites: null,
          isFavourite: null,
          useRejoinLastLobbyButton: WF.useRejoinLastLobbyButton,
          showWorldsInsteadOfCustomLobbies: WF.showWorldsInsteadOfCustomLobbies,
          canCreateCustomLobbies: null === (oF = WF.canCreateCustomLobbies) || void 0 === oF || oF,
          countdownInformation: (0, JF.j)(FF)
        }
      }(Hj.gameNameWithVariation, BF, dF)), [Qj, Hj.gameNameWithVariation, BF, dF]), [Mj, Tj] = (0, ZF.useState)(!1), [Vj, Ej] = (0, ZF.useState)(null), [nj, Aj] = (0, ZF.useState)((() => VF ? fj(VF, dF) : xj)), Uj = null !== Ij && void 0 !== Ij ? Ij : nj, [ej] = (0, ZF.useState)(Uj === xj), Gj = (0, oF.e)(Uj.backgroundImage, {
        keepPrevious: !0,
        decode: !0
      }), {
        recentlyPlayedPublicLobbies: Sj,
        recentlyPlayedCustomLobbies: wj
      } = (0, ZF.useMemo)((() => function(FF, jF, pF, HF) {
        var oF;
        const vF = FF => {
            const pF = (0, oj.m)(FF),
              HF = jF.find((jF => "custom" === jF.type ? jF.schematicId === pF : jF.gameNameWithVariation === FF));
            return HF ? [...HF.recentLobbies] : []
          },
          WF = (0, CF.getRecentGameNameWithVariationLobbiesKey)(FF),
          tF = null !== (oF = zF.j.getItem(WF)) && void 0 !== oF ? oF : [],
          KF = [...vF(FF), ...tF],
          qF = [];
        for (const zF of KF)(0, gj.K)(zF) && !qF.includes(zF) && qF.push(zF);
        let gF = KF;
        if (pF) {
          const FF = vF("classic_worlds"),
            jF = KF.filter((jF => !FF.includes(jF)));
          gF = [...FF, ...jF]
        }
        const iF = [],
          lF = !1 === HF ? [] : gF;
        for (const zF of lF)(0, gj.K)(zF) || iF.includes(zF) || iF.push(zF);
        return {
          recentlyPlayedPublicLobbies: qF,
          recentlyPlayedCustomLobbies: iF
        }
      }(Hj.gameNameWithVariation, eF, Uj.showWorldsInsteadOfCustomLobbies, Uj.canCreateCustomLobbies)), [Hj.gameNameWithVariation, eF, Uj.showWorldsInsteadOfCustomLobbies, Uj.canCreateCustomLobbies]), [cj, uj] = (0, ZF.useState)(!0), [rj, kj] = (0, ZF.useState)([]), [Pj, Nj] = (0, ZF.useState)(null), [Fp, jp] = (0, ZF.useState)("explore"), pp = (0, ZF.useRef)(!1), Hp = (0, ZF.useCallback)((FF => {
        (0, yF.unstable_batchedUpdates)((() => {
          hj(FF), Aj((jF => ({
            ...fj(FF, dF),
            isFavourite: jF.isFavourite
          })))
        }))
      }), [dF]);
      (0, ZF.useEffect)((() => {
        null === zj.e.get("gameEntrySource") && (0, zj.n)("gameInformationPageDirect")
      }), []);
      const op = (0, ZF.useRef)(null);
      (0, ZF.useEffect)((() => {
        const FF = FF => {
            op.current = FF.target instanceof Element ? FF.target.closest("a, button") : null
          },
          jF = FF => {
            "Tab" === FF.key && (op.current = null)
          };
        return document.addEventListener("pointerdown", FF, !0), document.addEventListener("keydown", jF, !0), () => {
          document.removeEventListener("pointerdown", FF, !0), document.removeEventListener("keydown", jF, !0)
        }
      }), []), (0, bF.b)("Enter", (FF => {
        const jF = FF.target instanceof Element ? FF.target : null;
        if (FF.defaultPrevented || null !== jF && void 0 !== jF && jF.closest("input, textarea, select")) return;
        const pF = null === jF || void 0 === jF ? void 0 : jF.closest("a, button");
        pF && pF !== op.current || (FF.preventDefault(), sp())
      })), (0, OF.b)(PF.navigateToHomePage);
      const vp = Sj.length > 0 || wj.length > 0,
        Wp = Sj[0],
        tp = !Uj.useRejoinLastLobbyButton || 0 === Sj.length,
        Kp = Qj && null === Uj.ownerSocialPreviewWithoutLocation,
        zp = AF.getPlayerName() === (null === Dj || void 0 === Dj || null === (jF = Dj.owner) || void 0 === jF ? void 0 : jF.name),
        Cp = null !== (pF = null === (WF = Uj.badges.find((FF => "event" === FF.type))) || void 0 === WF ? void 0 : WF.event) && void 0 !== pF ? pF : null,
        qp = tp ? gF.l : gF.f,
        gp = function(FF, jF, pF, HF) {
          const oF = void 0 === jF || pF ? null : HF("homePage:rejoinLobbyNumber", {
            number: jF
          });
          return FF.length > 0 ? {
            target: FF,
            label: HF("general:join"),
            reserveLabel: oF
          } : {
            target: jF,
            label: null !== oF && void 0 !== oF ? oF : HF("general:join"),
            reserveLabel: null
          }
        }(lj, Wp, !tp, dF),
        ip = (0, fF.jsx)(qF.f, {
          tooltipInner: (0, fF.jsx)("div", {
            children: dF("homePage:quickPlayInfo")
          }),
          hoverOnly: !0,
          children: (0, fF.jsx)(qp, {
            className: "GameInformationButton",
            padDefaultFocus: tp,
            showPress: !0,
            onClick: () => {
              sp()
            },
            children: (0, fF.jsxs)("div", {
              className: "GameInformationButtonInner",
              children: [tp && (0, fF.jsxs)(fF.Fragment, {
                children: [(0, fF.jsx)(SF.e, {
                  name: "play"
                }), " "]
              }), dF("homePage:quickPlay")]
            })
          })
        });
      (0, ZF.useEffect)((() => {
        if (!Qj || UF) return;
        let FF = !0;
        const jF = (0, oj.m)(Hj.gameNameWithVariation);
        return IF.e.getGame(AF, jF).then((jF => {
          FF && (jF.takenDown ? Ej({
            ownGame: jF
          }) : Hp(jF))
        })).catch((jF => {
          const pF = null !== (0, IF.j)(jF);
          pF || console.error("Failed to get Custom Game information", jF), FF && (pF ? Ej({
            ownGame: null
          }) : (0, PF.navigateToHomePage)())
        })), IF.e.getFavouriteGames(AF).then((pF => {
          FF && Aj((FF => ({
            ...FF,
            isFavourite: pF.includes(jF)
          })))
        })).catch((jF => {
          console.error("Failed to get favourite games", jF), FF && Tj(!0)
        })), () => {
          FF = !1
        }
      }), [Qj, UF, Hj.gameNameWithVariation, Hp, AF]), (0, ZF.useEffect)((() => {
        null !== Vj && dj(dF, Vj.ownGame)
      }), [Vj, dF]);
      const lp = !Qj && null === Ij;

      function sp(FF) {
        (0, mj.e)(), cF((0, RF.c)(Hj.gameNameWithVariation, FF))
      }(0, ZF.useEffect)((() => {
        lp && (0, PF.navigateToHomePage)()
      }), [lp]), (0, ZF.useEffect)((() => {
        if (!1 === Uj.canCreateCustomLobbies) return;
        let FF = !0;
        return null !== Uj.showWorldsInsteadOfCustomLobbies && !1 === UF && (uj(!0), IF.e.getFavouriteLobbies(AF).then((FF => {
          Nj(FF)
        })), IF.e.getOpenCustomLobbies(AF, {
          gameNameWithVariation: Uj.showWorldsInsteadOfCustomLobbies ? "classic" : Hj.gameNameWithVariation,
          onlyOwnedLobbies: "owned" === Fp,
          onlyFavouriteLobbies: "favourite" === Fp
        }).then((jF => {
          FF && (0, yF.unstable_batchedUpdates)((() => {
            kj(jF), uj(!1)
          }))
        })).catch((jF => {
          console.error("Failed to get open custom lobbies", jF), FF && uj(!1)
        }))), () => {
          FF = !1
        }
      }), [UF, Hj, Fp, Uj.showWorldsInsteadOfCustomLobbies, Uj.canCreateCustomLobbies, AF]);
      const Zp = (0, ZF.useCallback)((async FF => {
          try {
            if (!Pj) return;
            Pj.includes(FF) ? (IF.e.unfavouriteLobby(AF, FF), Nj(Pj.filter((jF => jF !== FF)))) : (IF.e.favouriteLobby(AF, FF).catch((FF => {
              console.error("Failed to favourite lobby", FF)
            })), Nj([...Pj, FF]))
          } catch (jF) {
            console.error("Failed to like lobby", jF)
          }
        }), [AF, Pj]),
        yp = (null === Dj || void 0 === Dj ? void 0 : Dj.schematicId) === (0, oj.m)(Fj.gameNameWithVariation) ? Dj : null,
        Jp = yp && (0, nF.I)(Fj.gameNameWithVariation, (FF => dF(FF)), yp);
      (0, NF.e)(yp && (0, nF.z)(Fj.gameNameWithVariation, yp));
      const Rp = wF.featureFlags.canUseCustomLobbies && !0 === Uj.canCreateCustomLobbies,
        Dp = (0, fF.jsx)("div", {
          className: "GameInformationPageContentAnchor",
          children: (0, fF.jsx)(GF, {
            gameNameWithVariation: Hj.gameNameWithVariation
          })
        });
      return (0, fF.jsx)(fF.Fragment, {
        children: (0, fF.jsxs)("article", {
          className: lF()("GameInformation", {
            GameInformationFadeIn: ej,
            GameInformationReleaseCountdown: "releaseCountdown" === (null === (iF = Uj.countdownInformation) || void 0 === iF ? void 0 : iF.type)
          }),
          children: [Jp && (0, fF.jsx)(DF.c, {
            meta: Jp
          }), (0, fF.jsxs)("div", {
            className: "GameInformationInner",
            children: [(0, fF.jsxs)("div", {
              className: "GameInformationTop",
              children: [(0, fF.jsxs)("div", {
                className: "GameInformationTopBackgroundContainer",
                children: [(0, fF.jsx)("div", {
                  className: "GameInformationTopBackgroundColor"
                }), (0, fF.jsx)("div", {
                  className: lF()("GameInformationTopBackgroundImage", tF.g),
                  style: (0, tF.e)(Gj),
                  children: (0, fF.jsx)(tF.d, {
                    image: Gj
                  })
                })]
              }), (0, fF.jsxs)("div", {
                className: "GameInformationTopLeft",
                children: [(0, fF.jsx)(yj.c, {}), (0, fF.jsxs)("div", {
                  className: "GameInformationTopLeftBody",
                  children: [(0, fF.jsxs)("div", {
                    className: "GameInformationHeader",
                    children: [(0, fF.jsxs)("div", {
                      className: lF()("GameInformationHeaderTagList", {
                        GameInformationHeaderTagListPending: Kp
                      }),
                      children: [Uj.badges.map((FF => (0, fF.jsx)("div", {
                        className: `GameInformationHeaderTag AnimFadeInScaleUp ${FF.type}`,
                        children: (0, fF.jsx)(QF.d, {
                          badge: FF
                        })
                      }, FF.type))), Qj && (0, fF.jsx)("div", {
                        className: "GameInformationHeaderTag playerCrafted AnimFadeInScaleUp",
                        children: (0, fF.jsx)(XF.d, {
                          text: (0, HF.eb)({
                            type: "playerCrafted"
                          })
                        })
                      }), Uj.category && (0, fF.jsx)("div", {
                        className: "GameInformationHeaderTag CustomGameCategory AnimFadeInScaleUp",
                        children: (0, fF.jsx)(XF.d, {
                          text: [{
                            str: (0, HF.fb)(Uj.category).toUpperCase()
                          }]
                        })
                      }), null !== Uj.ccu && (0, fF.jsxs)("div", {
                        className: "CustomGameChip CustomGameChipCcu AnimFadeIn",
                        children: [(0, fF.jsx)(SF.e, {
                          name: "user"
                        }), (0, gj.R)(Uj.ccu), " online"]
                      }), null !== Uj.ownerSocialPreviewWithoutLocation && (0, fF.jsxs)("div", {
                        className: "CustomGameChip CustomGameChipOwner AnimFadeIn",
                        children: [(0, fF.jsx)("span", {
                          children: "Made by"
                        }), (0, fF.jsx)(LF.d, {
                          playerSocialPreview: {
                            ...Uj.ownerSocialPreviewWithoutLocation,
                            location: {
                              status: "offline"
                            }
                          },
                          showLocation: !1,
                          linkToProfile: !0
                        })]
                      }), Kp && (0, fF.jsxs)("div", {
                        className: "CustomGameChip CustomGameChipOwner",
                        children: [(0, fF.jsx)("span", {
                          children: "Made by"
                        }), (0, fF.jsx)("div", {
                          className: "CustomGameChipOwnerPlaceholder"
                        })]
                      }), null !== Uj.favourites && (null !== Uj.isFavourite || Qj && !Mj) && (0, fF.jsx)(gF.r, {
                        onClick: () => {
                          ! function() {
                            if (!0 !== pp.current && (pp.current = !0, null !== Uj.isFavourite)) {
                              const FF = (0, oj.m)(Hj.gameNameWithVariation);
                              let jF;
                              Uj.isFavourite ? (jF = -1, IF.e.unfavouriteGame(AF, FF).catch((FF => {
                                console.error("Failed to get unfavourite game", FF)
                              })).finally((() => {
                                pp.current = !1
                              }))) : (jF = 1, IF.e.favouriteGame(AF, FF).catch((FF => {
                                console.error("Failed to get favourite game", FF)
                              })).finally((() => {
                                pp.current = !1
                              }))), Aj((FF => ({
                                ...FF,
                                isFavourite: !FF.isFavourite
                              }))), Aj((FF => ({
                                ...FF,
                                favourites: FF.favourites + jF
                              })))
                            }
                          }()
                        },
                        isLiked: null !== (mF = Uj.isFavourite) && void 0 !== mF && mF,
                        disabled: null === Uj.isFavourite,
                        className: lF()("CustomGameChip AnimFadeIn", {
                          CustomGameChipPending: null === Uj.isFavourite
                        })
                      }, null === Uj.isFavourite ? "pending" : "known"), Qj && !Kp && wF.featureFlags.useSocialFeatures && !zp && (0, fF.jsx)(Oj.d, {
                        targetType: "customGame",
                        targetId: (0, oj.m)(Hj.gameNameWithVariation),
                        className: "CustomGameChip AnimFadeIn"
                      }), (AF.playerHasRank("developer") || AF.playerHasRank("admin") && zp) && (0, fF.jsxs)(gF.l, {
                        className: "CustomGameChip AnimFadeIn",
                        onClick: () => {
                          cF((0, tj.q)((0, Wj.d)(Hj.gameNameWithVariation, !0)))
                        },
                        children: [(0, fF.jsx)(SF.e, {
                          name: "star-christmas"
                        }), " ", dF("studio:viewInStudio")]
                      }), Qj && AF.playerHasRank("developer") && (0, fF.jsxs)(gF.f, {
                        className: "CustomGameChip AnimFadeIn",
                        onClick: () => {
                          (0, ij.e)({
                            schematicId: (0, oj.m)(Hj.gameNameWithVariation),
                            canOverride: !0
                          })
                        },
                        children: [(0, fF.jsx)(SF.e, {
                          name: "circle-info"
                        }), " Approval Info"]
                      }), Qj && AF.playerHasRank("developer") && (0, fF.jsxs)(gF.f, {
                        className: "CustomGameChip AnimFadeIn",
                        onClick: () => {
                          jj.NotificationProvider.showCustomPopup({
                            body: () => (0, fF.jsx)(Zj, {
                              schematicId: (0, oj.m)(Hj.gameNameWithVariation),
                              gameName: Uj.title
                            }),
                            middleScreenPopupClassName: "FeaturedGamesPopup",
                            onClose: () => {},
                            unlockPointerKey: "featuredGamesPopup"
                          })
                        },
                        children: [(0, fF.jsx)(SF.e, {
                          name: "star"
                        }), " Featured Games"]
                      }), "updateCountdown" === (null === (MF = Uj.countdownInformation) || void 0 === MF ? void 0 : MF.type) && (0, fF.jsxs)("div", {
                        className: "CustomGameChip GameChipUpdateCountdown AnimFadeIn",
                        children: [(0, fF.jsxs)("div", {
                          className: "GameChipUpdateCountdownTop",
                          children: ["Update in ", (0, fF.jsx)(YF.d, {
                            toTime: Uj.countdownInformation.countdownToTime
                          })]
                        }), (0, fF.jsx)("div", {
                          className: "GameChipUpdateCountdownBottom",
                          children: Uj.countdownInformation.previewText
                        })]
                      })]
                    }, Kp ? "pending" : "shown"), (0, fF.jsxs)("header", {
                      className: "GameInformationTitle",
                      children: [(0, fF.jsx)("div", {
                        className: "GameInformationTitleAndChips",
                        children: (0, fF.jsxs)("h1", {
                          className: "GameInformationTitleText FullyFancyText",
                          children: [Uj.title, " ", Uj.variationTitle && (null === (TF = qj.c[Hj.gameNameWithVariation]) || void 0 === TF ? void 0 : TF.variationThumbnailUseBigRatio) && (0, fF.jsx)("span", {
                            className: "GameInformationTitleVariation",
                            children: Uj.variationTitle
                          })]
                        })
                      }), Uj.listedVariations && Uj.listedVariations.length > 1 && (0, fF.jsx)("div", {
                        className: lF()("GameInformationVariationList", {
                          GameInformationVariationListBig: null === (xF = qj.c[Hj.gameNameWithVariation]) || void 0 === xF ? void 0 : xF.variationThumbnailUseBigRatio
                        }),
                        children: Uj.listedVariations.map((FF => {
                          var jF, pF;
                          return (0, fF.jsxs)(Bj, {
                            variation: FF,
                            isSelected: Hj.gameNameWithVariation === FF,
                            children: [null !== BF && (0, fF.jsx)("div", {
                              className: "GameInformationVariationCCU AnimFadeIn",
                              children: (0, fF.jsxs)("div", {
                                className: "GameInformationVariationCCUInner",
                                children: [(0, fF.jsx)(SF.e, {
                                  name: "user"
                                }), " ", (0, gj.R)(null !== (jF = BF[FF]) && void 0 !== jF ? jF : 0)]
                              })
                            }), (0, fF.jsx)("div", {
                              className: "GameInformationVariationTitle SmallTextBold",
                              children: dF(null !== (pF = qj.c[FF].variationTitle) && void 0 !== pF ? pF : qj.c[FF].title)
                            }), (0, fF.jsx)("div", {
                              className: "ThumbnailBadgesContainer",
                              children: (0, CF.filterBadges)(qj.c[FF].badges).map((FF => (0, fF.jsx)("div", {
                                className: "ThumbnailBadgeContainer " + FF.type,
                                children: (0, fF.jsx)("div", {
                                  className: "ThumbnailBadgeMain",
                                  children: (0, fF.jsx)(QF.d, {
                                    badge: FF
                                  })
                                })
                              }, FF.type)))
                            })]
                          }, FF)
                        }))
                      })]
                    }), Uj.description && (0, fF.jsx)("p", {
                      className: "GameInformationDescription",
                      children: Uj.description
                    })]
                  }), (0, fF.jsxs)("div", {
                    className: "GameInformationButtonRows",
                    children: [(0, fF.jsxs)("div", {
                      className: "GameInformationButtonRow GameInformationButtonRowPrimary",
                      children: [!tp && (0, fF.jsx)(qF.f, {
                        tooltipInner: (0, fF.jsx)("div", {
                          children: dF("homePage:rejoinLobbyNumberInfo")
                        }),
                        hoverOnly: !0,
                        children: (0, fF.jsx)(gF.l, {
                          className: "GameInformationButton",
                          padDefaultFocus: !0,
                          showPress: !0,
                          onClick: () => {
                            sp(Wp)
                          },
                          children: (0, fF.jsxs)("div", {
                            className: "GameInformationButtonInner",
                            children: [(0, fF.jsx)(SF.e, {
                              name: "play"
                            }), " ", dF("homePage:rejoinLobbyNumber", {
                              number: Wp
                            })]
                          })
                        })
                      }), tp && ip]
                    }), (0, fF.jsxs)("div", {
                      className: "GameInformationButtonRow GameInformationButtonRowSecondary",
                      children: [!tp && ip, (0, fF.jsxs)("div", {
                        className: "JoinLobbyContainer",
                        children: [(0, fF.jsx)(SF.e, {
                          name: "magnifying-glass",
                          className: "JoinLobbyInputIcon"
                        }), (0, fF.jsx)(sF.e, {
                          className: "JoinLobbyInput",
                          placeholderText: dF("homePage:lobbyName"),
                          maxLength: gj.N,
                          domRef: Rj,
                          onValueChange: FF => {
                            FF = (0, gj.ub)(FF), sj(FF)
                          },
                          onEnter: () => {
                            sp(gp.target)
                          }
                        }), (0, fF.jsx)(gF.f, {
                          className: "JoinLobbyButton",
                          showPress: !0,
                          onClick: () => {
                            sp(gp.target)
                          },
                          children: (0, fF.jsxs)("span", {
                            className: "JoinLobbyButtonLabels",
                            children: [(0, fF.jsx)("span", {
                              children: gp.label
                            }), null !== gp.reserveLabel && (0, fF.jsx)("span", {
                              className: "JoinLobbyButtonLabelReserve",
                              "aria-hidden": "true",
                              children: gp.reserveLabel
                            })]
                          })
                        })]
                      })]
                    }), (0, fF.jsxs)("section", {
                      className: lF()("LobbyCollection RecentLobbyCollection", {
                        LobbyCollectionHidden: !vp
                      }),
                      children: [(0, fF.jsx)("div", {
                        className: "LobbyCollectionHeader RecentLobbyCollectionHeader",
                        children: (0, fF.jsxs)("div", {
                          className: "LobbyCollectionTitle",
                          children: [(0, fF.jsx)(SF.e, {
                            name: "clock-rotate-left"
                          }), vp && (0, fF.jsx)("h2", {
                            className: "VisuallyHidden",
                            children: dF("homePage:recentlyPlayedLobbies")
                          })]
                        })
                      }), (0, fF.jsx)(Yj.b, {
                        lobbyGroups: [Sj, wj],
                        onLobbyClick: FF => {
                          sp(FF)
                        },
                        keyPrefix: Hj.gameNameWithVariation
                      })]
                    })]
                  })]
                })]
              }), null !== Cp && (0, fF.jsx)(EF, {
                eventName: Cp,
                children: !1
              }), !1]
            }), Rp && (0, fF.jsx)("div", {
              className: "GameInformationBottom",
              children: (0, fF.jsxs)("section", {
                className: "LobbyCollection",
                children: [(0, fF.jsxs)("div", {
                  className: lF()("LobbyCollectionHeader", {
                    SandboxWorldsLobbyCollectionHeader: !0 === Uj.showWorldsInsteadOfCustomLobbies
                  }),
                  children: [!0 === Uj.showWorldsInsteadOfCustomLobbies && (0, fF.jsxs)("h2", {
                    className: "LobbyCollectionTitle",
                    children: [(0, fF.jsx)(SF.e, {
                      name: "planet-ringed",
                      kit: "duotone"
                    }), (0, fF.jsxs)("div", {
                      className: "LobbyCollectionTitleText",
                      children: [(0, fF.jsx)("div", {
                        className: "LobbyCollectionTitleTextBackground"
                      }), dF("game:worlds")]
                    })]
                  }), !1 === Uj.showWorldsInsteadOfCustomLobbies && (0, fF.jsxs)("h2", {
                    className: "LobbyCollectionTitle",
                    children: [(0, fF.jsx)(SF.e, {
                      name: "joystick"
                    }), (0, fF.jsxs)("div", {
                      className: "LobbyCollectionTitleText",
                      children: [(0, fF.jsx)("div", {
                        className: "LobbyCollectionTitleTextBackground"
                      }), dF("homePage:customLobbies")]
                    })]
                  }), (0, fF.jsx)(gF.O, {
                    onClick: () => {
                      jp("explore")
                    },
                    active: "explore" === Fp,
                    children: dF("general:explore")
                  }), (0, fF.jsx)(gF.O, {
                    onClick: () => {
                      jp("favourite")
                    },
                    active: "favourite" === Fp,
                    children: dF("homePage:favouriteLobbies")
                  }), (0, fF.jsx)(gF.O, {
                    onClick: () => {
                      jp("owned")
                    },
                    active: "owned" === Fp,
                    children: dF("homePage:ownedLobbies")
                  })]
                }), (0, fF.jsxs)("div", {
                  className: "CustomLobbyList",
                  children: [(0, fF.jsxs)("div", {
                    className: "CustomLobbyListInner",
                    children: [(0, fF.jsx)(Jj.d, {
                      label: "Create",
                      onClick: () => {
                        jj.NotificationProvider.showCustomPopup({
                          body: FF => (0, fF.jsx)(pj.CreateCustomLobby, {
                            gameNameWithVariation: Hj.gameNameWithVariation,
                            close: FF
                          }),
                          middleScreenPopupClassName: "CreateCustomLobbyPopup"
                        })
                      }
                    }), !0 === cj && (0, fF.jsx)(Jj.j, {}), !1 === cj && (0, fF.jsx)(bj, {
                      customLobbies: rj,
                      favouriteLobbies: Pj,
                      toggleLikeLobby: Zp,
                      showReport: wF.featureFlags.useSocialFeatures && "owned" !== Fp
                    })]
                  }), Dp]
                })]
              })
            })]
          }), !Rp && Dp]
        })
      })
    }

    function Bj(FF) {
      let {
        variation: jF,
        isSelected: pF,
        children: HF
      } = FF;
      const KF = qj.c[jF],
        CF = (0, vF.k)(jF, (0, vF.m)(KF)),
        qF = (0, oF.e)(CF),
        gF = (0, WF.e)([(0, vF.h)(jF, (0, vF.c)(KF))]);
      return (0, fF.jsxs)(PF.LinkPreserveSearch, {
        to: (0, nF.z)(jF),
        replace: !0,
        className: lF()("GameInformationVariation", tF.g, {
          SelectedGameInformationVariation: pF
        }),
        onClick: FF => {
          if (!(0, Fj.d)(FF)) return;
          const pF = (0, JF.l)(jF);
          zF.j.setItem(pF, jF)
        },
        onMouseEnter: gF.start,
        onMouseLeave: gF.cancel,
        onFocus: gF.start,
        onBlur: gF.cancel,
        style: (0, tF.e)(qF),
        children: [(0, fF.jsx)(tF.d, {
          image: qF
        }), HF]
      })
    }
  },
  7809: (FF, jF, pF) => {
    pF.d(jF, {
      e: () => JF
    });
    var HF = pF(51),
      oF = pF(1665),
      vF = pF(1712),
      WF = pF(5120),
      tF = pF(1247),
      KF = pF(1545),
      zF = pF(1587),
      CF = pF(1550),
      qF = pF(1233),
      gF = pF.n(qF),
      iF = pF(7801),
      lF = pF(1429);

    function sF(FF) {
      let {
        info: jF,
        className: pF
      } = FF;
      const {
        statusText: HF,
        rowText: oF
      } = (0, iF.d)();
      return (0, lF.jsxs)("div", {
        className: gF()("GameApprovalInfoDetails", pF),
        children: [(0, lF.jsxs)("div", {
          className: gF()("GameApprovalInfoSummary", jF.overallPassed ? "Passed" : "Failed"),
          children: [(0, lF.jsx)(CF.e, {
            name: jF.overallPassed ? "circle-check" : "circle-xmark"
          }), (0, lF.jsx)("span", {
            children: HF(jF.status)
          })]
        }), jF.rows.length > 0 && (0, lF.jsx)("div", {
          className: "GameApprovalInfoRows",
          children: jF.rows.map((FF => {
            const {
              label: jF,
              value: pF
            } = oF(FF);
            return (0, lF.jsxs)("div", {
              className: gF()("GameApprovalInfoRow", FF.passed ? "Passed" : "Failed"),
              children: [(0, lF.jsx)(CF.e, {
                name: FF.passed ? "check" : "xmark"
              }), (0, lF.jsxs)("div", {
                className: "GameApprovalInfoRowText",
                children: [(0, lF.jsx)("div", {
                  className: "GameApprovalInfoRowLabel",
                  children: jF
                }), null !== pF && (0, lF.jsx)("div", {
                  className: "GameApprovalInfoRowValue",
                  children: pF
                })]
              })]
            }, FF.kind)
          }))
        })]
      })
    }
    var ZF = pF(1314),
      yF = pF(1571);

    function JF(FF) {
      yF.NotificationProvider.showCustomPopup({
        body: () => (0, lF.jsx)(RF, {
          ...FF
        }),
        middleScreenPopupClassName: "ApprovalInfoPopup",
        onClose: () => {},
        unlockPointerKey: "approvalInfoPopup"
      })
    }

    function RF(FF) {
      let {
        schematicId: jF,
        canOverride: pF,
        onApprovalChanged: qF
      } = FF;
      const {
        t: gF
      } = (0, ZF.C)(), {
        userContext: iF
      } = (0, tF.c)(), yF = (0, WF.b)(), [JF, RF] = (0, HF.useState)(null), [DF, hF] = (0, HF.useState)(null), [bF, OF] = (0, HF.useState)(!1), YF = (0, HF.useCallback)((() => {
        hF(null), vF.e.getGameApprovalInfo(iF, jF).then((FF => {
          yF.current && RF(FF)
        })).catch((FF => {
          console.error("Failed to get game approval info", FF), yF.current && hF(gF("studio:approvalLoadFailed"))
        }))
      }), [iF, jF, yF, gF]);
      (0, HF.useEffect)((() => {
        YF()
      }), [YF]);
      const XF = FF => {
        bF || (OF(!0), vF.e.setGameApproval(iF, jF, FF).then((() => {
          null === qF || void 0 === qF || qF(), yF.current && YF()
        })).catch((FF => {
          console.error("Failed to set game approval", FF)
        })).finally((() => {
          yF.current && OF(!1)
        })))
      };
      return (0, lF.jsxs)("div", {
        className: "ApprovalInfoPopupBody",
        children: [(0, lF.jsx)("h1", {
          className: "ApprovalInfoPopupTitle",
          children: gF("studio:approvalTitle")
        }), !JF && !DF && (0, lF.jsx)("div", {
          className: "ApprovalInfoPopupLoader",
          children: (0, lF.jsx)(KF.b, {})
        }), DF && (0, lF.jsx)("div", {
          className: "ApprovalInfoPopupError",
          children: DF
        }), JF && (0, lF.jsxs)(lF.Fragment, {
          children: [(0, lF.jsx)(sF, {
            info: JF
          }), pF && (0, lF.jsxs)("div", {
            className: "ApprovalInfoPopupActions",
            children: [!0 !== JF.manualOverride && (0, lF.jsx)(zF.f, {
              tooltipInner: (0, lF.jsx)("div", {
                children: gF("studio:approvalApproveTooltip")
              }),
              children: (0, lF.jsxs)(oF.l, {
                className: "ApprovalInfoPopupActionButton",
                onClick: () => {
                  XF(!0)
                },
                disabled: bF,
                children: [(0, lF.jsx)(CF.e, {
                  name: "check"
                }), " ", gF("studio:approvalApprove")]
              })
            }), !1 !== JF.manualOverride && (0, lF.jsx)(zF.f, {
              tooltipInner: (0, lF.jsx)("div", {
                children: gF("studio:approvalDenyTooltip")
              }),
              children: (0, lF.jsxs)(oF.H, {
                className: "ApprovalInfoPopupActionButton",
                onClick: () => {
                  XF(!1)
                },
                disabled: bF,
                children: [(0, lF.jsx)(CF.e, {
                  name: "xmark"
                }), " ", gF("studio:approvalDeny")]
              })
            }), null !== JF.manualOverride && (0, lF.jsx)(zF.f, {
              tooltipInner: (0, lF.jsx)("div", {
                children: gF("studio:approvalClearOverrideTooltip")
              }),
              children: (0, lF.jsxs)(oF.f, {
                className: "ApprovalInfoPopupActionButton",
                onClick: () => {
                  XF(null)
                },
                disabled: bF,
                children: [(0, lF.jsx)(CF.e, {
                  name: "arrows-rotate"
                }), " ", gF("studio:approvalClearOverride")]
              })
            })]
          })]
        })]
      })
    }
  },
  7801: (FF, jF, pF) => {
    pF.d(jF, {
      b: () => tF,
      d: () => WF
    });
    var HF = pF(362),
      oF = pF(1314);
    const vF = {
      manuallyApproved: "studio:approvalStatusManuallyApproved",
      manuallyAndAutoApproved: "studio:approvalStatusManuallyAndAutoApproved",
      manuallyDenied: "studio:approvalStatusManuallyDenied",
      autoApproved: "studio:approvalStatusAutoApproved",
      notApproved: "studio:approvalStatusNotApproved",
      notIndexed: "studio:approvalStatusNotIndexed"
    };

    function WF() {
      const {
        t: FF,
        selectedLanguage: jF
      } = (0, oF.C)();
      return {
        statusText: jF => FF(vF[jF]),
        rowText: pF => {
          const vF = (FF, pF) => (0, HF.jb)((0, oF.p)(jF.code, FF), 0, pF),
            WF = (jF, pF) => null === pF ? jF : FF("studio:approvalWithMinDays", {
              value: jF,
              days: pF
            });
          switch (pF.kind) {
            case "ownerAccountAge": {
              const jF = pF.ownerIsLoggedIn ? "studio:approvalAccountAgeLoggedIn" : "studio:approvalAccountAgeNotLoggedIn";
              return {
                label: FF("studio:approvalAccountAgeLabel"),
                value: WF(FF(jF, {
                  age: vF(jF, pF.accountAgeMs)
                }), pF.minAccountAgeDays)
              }
            }
            case "sinceUnbannedOrUnmuted":
              return {
                label: FF("studio:approvalSinceUnbannedLabel"), value: WF(vF("studio:approvalSinceUnbannedLabel", pF.sinceMs), pF.minDays)
              };
            case "reportHold": {
              const {
                detail: jF
              } = pF;
              if (null === jF) return {
                label: FF("studio:approvalUnderInvestigation"),
                value: null
              };
              const HF = jF.weightedReporters.toFixed(1),
                oF = jF.threshold.toFixed(1),
                WF = FF("studio:approvalReportHoldLabel", {
                  hours: jF.windowHours
                });
              if (null === jF.heldUntil) return {
                label: WF,
                value: FF("studio:approvalReportHoldValue", {
                  weightedReporters: HF,
                  threshold: oF
                })
              };
              const tF = "studio:approvalReportHoldValueHeld";
              return {
                label: WF,
                value: FF(tF, {
                  weightedReporters: HF,
                  threshold: oF,
                  time: vF(tF, jF.heldUntil - Date.now())
                })
              }
            }
          }
        }
      }
    }

    function tF(FF) {
      return null === FF.manualOverride && FF.rows.some((FF => "reportHold" === FF.kind && !FF.passed))
    }
  },
  36116: (FF, jF, pF) => {
    pF.d(jF, {
      c: () => vF
    });
    var HF = pF(51),
      oF = pF(5023);

    function vF() {
      const [FF, jF] = (0, HF.useState)(!1);
      return (0, HF.useLayoutEffect)((() => {
        let FF = !0;
        return (0, oF.d)().then((() => {
          FF && jF(!0)
        })), () => {
          FF = !1
        }
      }), []), FF
    }
  },
  10477: (FF, jF, pF) => {
    pF.d(jF, {
      b: () => ZF,
      e: () => yF
    });
    var HF = pF(147),
      oF = pF(182),
      vF = pF(1200),
      WF = pF(1218),
      tF = pF(1348),
      KF = pF(2223),
      zF = pF(3442),
      CF = pF(1712),
      qF = pF(1571),
      gF = pF(1252),
      iF = pF(10479),
      lF = pF(1730),
      sF = pF(1759);

    function ZF(FF, jF) {
      const pF = !0 === jF.debugResult.gameRefused,
        vF = pF || jF.code === HF.j.REQUEST_TO_MATCHMAKING ? (0, iF.m)(jF.message) : null;
      if (null !== vF) return hF(FF, FF((0, iF.p)(vF)), FF(iF.n[vF])), !0;
      if (pF) return async function(FF) {
        const {
          gameNameWithVariation: jF,
          lobbyName: pF,
          shownLobbyName: HF
        } = KF.gameBridge.latest("connectedGame"), oF = "classic" === jF && (0, tF.I)(pF) ? HF : await (0, zF.g)(FF, jF, pF);
        return "" !== oF ? FF("general:cantJoinGame", {
          game: oF
        }) : FF("general:cantJoinThisGame")
      }(FF).then((pF => {
        hF(FF, pF, jF.message)
      })), !0;
      const {
        joinFailure: WF
      } = jF.debugResult, CF = "refused" === (null === WF || void 0 === WF ? void 0 : WF.at) ? WF.code : null;
      return CF === oF.e.schematicNotPublished.code ? (async function(FF, jF) {
        const pF = JF(),
          HF = await DF(pF);
        if (null === HF || HF.gamePublished) return void hF(FF, FF("general:cantJoinThisGame"), jF);
        await RF(FF, "rocket-launch", FF("studio:gameNotPublishedTitle", {
          game: HF.name
        }), FF("studio:publishInStudio"), pF)
      }(FF, jF.message), !0) : (CF === oF.e.schematicBanned.code || CF === oF.e.customGameTakenDown.code) && (DF(JF()).then((jF => {
        yF(FF, jF)
      })), !0)
    }

    function yF(FF, jF) {
      !0 !== (null === jF || void 0 === jF ? void 0 : jF.takenDown) ? hF(FF, FF("general:cantJoinThisGame"), oF.e.customGameTakenDown.text) : RF(FF, "lock", FF("studio:gameTakenDownTitle", {
        game: jF.name
      }), FF("studio:viewInStudio"), jF.schematicId)
    }

    function JF() {
      return (0, vF.m)(KF.gameBridge.latest("connectedGame").gameNameWithVariation)
    }
    async function RF(FF, jF, pF, HF, oF) {
      !0 === await qF.NotificationProvider.showPromptPopup({
        icon: jF,
        title: pF,
        confirmText: HF,
        cancelText: FF("general:cancel")
      }).getResult() && (0, lF.navigatePreserveSearch)((0, sF.q)((0, WF.c)(oF), "manage"))
    }
    async function DF(FF) {
      try {
        return await CF.e.getGame(await gF.userContextManager.getCurrentUserContext(), FF, !0)
      } catch (jF) {
        return (0, CF.g)(jF) || console.error(`Failed to get game ${FF}`, jF), null
      }
    }

    function hF(FF, jF, pF) {
      qF.NotificationProvider.showPromptPopup({
        icon: "lock",
        title: jF,
        subtitle: pF,
        confirmText: FF("general:ok"),
        cancelText: ""
      })
    }
  },
  10504: (FF, jF, pF) => {
    pF.d(jF, {
      d: () => WF
    });
    var HF = pF(1537),
      oF = pF(1348),
      vF = pF(654);

    function WF(FF) {
      return FF = function(FF, jF) {
        var pF;
        const HF = new URLSearchParams(jF),
          oF = HF.get("lobby"),
          vF = HF.get("vm"),
          WF = null !== (pF = oF) && void 0 !== pF ? pF : FF.lobbyName,
          tF = null !== vF && void 0 !== vF ? vF : FF.directJoinVmUrl;
        if (WF === FF.lobbyName && tF === FF.directJoinVmUrl) return FF;
        return {
          ...FF,
          lobbyName: WF,
          directJoinVmUrl: tF
        }
      }(FF, arguments.length > 1 && void 0 !== arguments[1] ? arguments[1] : ""), FF = function(FF) {
        if ((0, vF.P)(FF.directJoinVmUrl)) return FF;
        const jF = (0, oF.bb)(FF.directJoinVmUrl);
        null === jF && (FF.directJoinVmUrl = void 0);
        return FF
      }(FF = function(FF) {
        if ((0, vF.P)(FF.gameNameWithVariation)) return FF;
        return FF.gameNameWithVariation = (0, HF.i)(FF.gameNameWithVariation), FF
      }(FF))
    }
  },
  10479: (FF, jF, pF) => {
    pF.d(jF, {
      e: () => vF,
      i: () => WF,
      m: () => tF,
      n: () => zF,
      p: () => KF
    });
    var HF = pF(182),
      oF = pF(5785);

    function vF(FF) {
      return WF(FF) === HF.e.gameOrPluginOnPlayerAuthRejected.code
    }

    function WF(FF) {
      return "object" === typeof FF && null !== FF ? FF.code : void 0
    }

    function tF(FF) {
      var jF;
      return null !== (jF = Object.keys(oF.b).find((jF => oF.b[jF] === FF))) && void 0 !== jF ? jF : null
    }

    function KF(FF) {
      return "notWhitelisted" === FF ? "customLobby:cantJoinNotWhitelistedTitle" : "customLobby:cantJoinWorld"
    }
    const zF = {
      private: "customLobby:cantJoinPrivate",
      notWhitelisted: "customLobby:cantJoinNotWhitelisted",
      banned: "customLobby:cantJoinBanned",
      adminLocked: "customLobby:cantJoinAdminLocked"
    }
  },
  38681: (FF, jF, pF) => {
    pF.d(jF, {
      c: () => oF,
      f: () => HF
    });
    const HF = "skyblockSkills",
      oF = "skills_test_gym"
  }
};
Object.freeze(modules);
for (const FF in modules) Object.freeze(modules[FF]);