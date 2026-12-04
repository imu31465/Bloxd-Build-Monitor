export const id = 143;
export const ids = [143, 748];
export const modules = {
  39174: (FF, cF, IF) => {
    IF.r(cF), IF.d(cF, {
      default: () => Hc
    });
    var KF = IF(440),
      sF = IF(5310),
      AF = IF(4338),
      uF = IF(5339),
      iF = IF(5337),
      bF = IF(1393),
      oF = IF(49),
      rF = IF(2029),
      GF = IF(1600),
      kF = IF(1714),
      QF = IF(1294),
      YF = IF.n(QF),
      zF = IF(1955),
      BF = IF(83),
      JF = IF(103),
      SF = IF(3671),
      VF = IF(137),
      tF = IF(1878),
      RF = IF(1316),
      pF = IF(5189),
      fF = IF(5881),
      MF = IF(4e3),
      eF = IF(2249),
      DF = IF(5308),
      LF = IF(2036),
      CF = IF(1756),
      xF = IF(4323),
      aF = IF(3515),
      qF = IF(1722),
      PF = IF(4070),
      TF = IF(4794),
      dF = IF(1490);
    const XF = 15e3,
      yF = 2500;

    function lF(FF) {
      var cF;
      let {
        eventName: IF,
        children: KF
      } = FF;
      const {
        t: sF
      } = (0, bF.F)(), AF = LF.d[IF], [uF, iF] = (0, BF.useState)((() => Date.now() >= AF.endsAt.getTime())), [oF, rF] = (0, BF.useState)("overall"), GF = function(FF, cF) {
        const {
          userContext: IF,
          isUserContextUpdating: KF
        } = (0, RF.e)(), sF = `${FF}:${cF}`, [AF, uF] = (0, BF.useState)({
          requestKey: sF,
          leaderboard: {
            status: "loading"
          }
        });
        return (0, BF.useEffect)((() => {
          if (KF) return;
          let AF, iF = !1;
          const bF = async () => {
            if ("visible" === document.visibilityState) try {
              const KF = await CF.d.getGameEventLeaderboard(IF, {
                event: FF,
                scope: cF
              });
              iF || uF({
                requestKey: sF,
                leaderboard: {
                  status: "loaded",
                  leaderboard: KF
                }
              })
            } catch {
              iF || uF((FF => FF.requestKey === sF && "loaded" === FF.leaderboard.status ? FF : {
                requestKey: sF,
                leaderboard: {
                  status: "unavailable"
                }
              }))
            }
            iF || (AF = setTimeout(bF, XF))
          };
          return bF(), () => {
            iF = !0, clearTimeout(AF)
          }
        }), [FF, cF, sF, IF, KF]), AF.requestKey === sF ? AF.leaderboard : {
          status: "loading"
        }
      }(IF, oF), kF = function(FF) {
        const cF = (0, BF.useRef)(null),
          IF = (0, BF.useRef)(0),
          KF = (0, BF.useRef)(),
          [sF, AF] = (0, BF.useState)({});
        return (0, BF.useEffect)((() => {
          const sF = null === FF || void 0 === FF ? void 0 : FF.entries;
          if (!sF) return;
          const uF = new Map(sF.map((FF => [FF.player.name, FF.value]))),
            iF = cF.current;
          if (cF.current = uF, null === iF) return;
          const bF = {};
          for (const [FF, cF] of uF) {
            const KF = iF.get(FF);
            void 0 !== KF && cF > KF && (bF[FF] = {
              amount: cF - KF,
              key: IF.current++
            })
          }
          0 !== Object.keys(bF).length && (AF(bF), clearTimeout(KF.current), KF.current = setTimeout((() => {
            AF({})
          }), yF))
        }), [FF]), (0, BF.useEffect)((() => () => {
          clearTimeout(KF.current)
        }), []), sF
      }("loaded" === GF.status ? GF.leaderboard : null), QF = function(FF) {
        const [cF, IF] = (0, BF.useState)(null), KF = "loaded" === FF.status ? FF.leaderboard.goalProgress : void 0;
        return (0, BF.useEffect)((() => {
          KF && IF(KF)
        }), [KF]), cF
      }(GF), zF = aF.e[`profileEffect_${AF.prizePack}`], JF = zF ? null : (0, xF.c)(AF.prizePack);
      if (uF) return null;
      const SF = "loaded" === GF.status ? GF.leaderboard : null,
        VF = null !== (cF = null === SF || void 0 === SF ? void 0 : SF.entries) && void 0 !== cF ? cF : null,
        tF = null !== SF && void 0 !== SF && SF.own && null !== VF && !VF.some((FF => FF.isOwn)) ? SF.own : null;
      return (0, dF.jsx)("section", {
        className: "GameEventPanel AnimFadeIn",
        children: (0, dF.jsxs)("div", {
          className: "GameEventPanelCard",
          children: [(0, dF.jsxs)("div", {
            className: "GameEventPanelInfo",
            children: [(0, dF.jsxs)("div", {
              className: "GameEventPanelStatus",
              children: [(0, dF.jsxs)("span", {
                className: "GameEventPanelLive",
                children: [(0, dF.jsx)("span", {
                  className: "GameEventPanelLiveDot"
                }), sF("gameEvents:live")]
              }), (0, dF.jsxs)("span", {
                className: "GameEventPanelEndsIn",
                children: [sF("gameEvents:endsIn"), (0, dF.jsx)(MF.b, {
                  toTime: AF.endsAt,
                  onReachEndOfCountdown: () => {
                    iF(!0)
                  }
                })]
              })]
            }), (0, dF.jsx)("h2", {
              className: "GameEventPanelTitle",
              children: sF(AF.titleKey)
            }), (0, dF.jsxs)("div", {
              className: "GameEventPanelPrize",
              children: [(0, dF.jsxs)("div", {
                className: "GameEventPanelPrizeSummary",
                children: [(zF || JF) && (0, dF.jsxs)("div", {
                  className: "GameEventPanelPrizePreview",
                  children: [zF && (0, dF.jsx)(zF, {}), JF && (0, dF.jsx)("img", {
                    className: "GameEventPanelPrizeImage",
                    src: JF,
                    alt: ""
                  })]
                }), (0, dF.jsxs)("div", {
                  className: "GameEventPanelPrizeText",
                  children: [(0, dF.jsx)("div", {
                    className: "GameEventPanelPrizeLabel",
                    children: sF("gameEvents:prize")
                  }), (0, dF.jsx)("div", {
                    className: "GameEventPanelPrizeName",
                    children: sF(AF.prizeNameKey)
                  })]
                })]
              }), (0, dF.jsx)(HF, {
                event: AF,
                progress: QF
              })]
            })]
          }), (0, dF.jsxs)("div", {
            className: "GameEventPanelLeaderboard",
            children: [(0, dF.jsxs)("div", {
              className: "GameEventPanelLeaderboardHeader",
              children: [(0, dF.jsx)("h3", {
                className: "GameEventPanelLeaderboardTitle",
                children: sF(AF.leaderboard.titleKey)
              }), (0, dF.jsx)(TF.e, {
                ariaLabel: sF("gameEvents:leaderboardScope"),
                options: LF.c.map((FF => ({
                  value: FF,
                  label: sF(`gameEvents:${FF}Scope`)
                }))),
                value: oF,
                onChange: rF
              })]
            }), "loading" === GF.status && (0, dF.jsx)("div", {
              className: "GameEventPanelLeaderboardLoader AnimFadeIn",
              children: (0, dF.jsx)(qF.b, {})
            }), ("unavailable" === GF.status || "loaded" === GF.status && null === VF) && (0, dF.jsx)("div", {
              className: "GameEventPanelLeaderboardMessage",
              children: sF("gameEvents:leaderboardUnavailable")
            }), null !== VF && 0 === VF.length && (0, dF.jsx)("div", {
              className: "GameEventPanelLeaderboardMessage",
              children: sF("friends" === oF ? "gameEvents:friendsLeaderboardEmpty" : "gameEvents:leaderboardEmpty")
            }), null !== VF && VF.length > 0 && (0, dF.jsx)("ol", {
              className: "GameEventPanelRows",
              children: VF.map((FF => {
                const cF = kF[FF.player.name];
                return (0, dF.jsxs)("li", {
                  className: YF()("GameEventPanelRow", {
                    GameEventPanelRowOwn: FF.isOwn,
                    GameEventPanelRowTop: FF.rank <= 3
                  }),
                  children: [(0, dF.jsxs)("span", {
                    className: "GameEventPanelRank",
                    children: ["#", FF.rank]
                  }), (0, dF.jsx)("div", {
                    className: "GameEventPanelPlayer",
                    children: (0, dF.jsx)(PF.f, {
                      playerSocialPreview: {
                        ...FF.player,
                        location: {
                          status: "offline"
                        }
                      },
                      showLocation: !1
                    })
                  }), void 0 !== cF && (0, dF.jsxs)("span", {
                    className: "GameEventPanelGain",
                    children: ["+", cF.amount.toLocaleString()]
                  }, cF.key), (0, dF.jsx)("span", {
                    className: "GameEventPanelScore",
                    children: FF.value.toLocaleString()
                  })]
                }, FF.player.name)
              }))
            }), tF && (0, dF.jsxs)("div", {
              className: "GameEventPanelRow GameEventPanelRowOwn GameEventPanelOwnRow",
              children: [(0, dF.jsxs)("span", {
                className: "GameEventPanelRank",
                children: ["#", tF.rank.toLocaleString()]
              }), (0, dF.jsx)("span", {
                className: "GameEventPanelPlayer",
                children: sF("gameEvents:yourPlace")
              }), (0, dF.jsx)("span", {
                className: "GameEventPanelScore",
                children: tF.value.toLocaleString()
              })]
            })]
          }), KF]
        })
      })
    }

    function HF(FF) {
      let {
        event: cF,
        progress: IF
      } = FF;
      const {
        t: KF
      } = (0, bF.F)(), sF = null !== IF && cF.prizeGoals.some(((FF, cF) => IF[cF] >= FF.target));
      let AF = 1 === cF.prizeGoals.length ? "gameEvents:goalHeading" : "gameEvents:goalsHeading";
      return sF && (AF = "gameEvents:prizeEarned"), (0, dF.jsxs)("div", {
        className: "GameEventPanelGoals",
        children: [(0, dF.jsx)("div", {
          className: "GameEventPanelGoalsHeading",
          children: KF(AF)
        }), (0, dF.jsx)("div", {
          className: "GameEventPanelGoalRow",
          children: cF.prizeGoals.map(((FF, cF) => {
            const sF = null === IF ? null : Math.min(IF[cF], FF.target);
            return (0, dF.jsxs)(BF.Fragment, {
              children: [cF > 0 && (0, dF.jsx)("div", {
                className: "GameEventPanelGoalsOr",
                children: KF("gameEvents:goalsOr")
              }), (0, dF.jsxs)("div", {
                className: YF()("GameEventPanelGoal", {
                  GameEventPanelGoalDone: sF === FF.target
                }),
                children: [(0, dF.jsx)("span", {
                  className: "GameEventPanelGoalLabel",
                  children: KF(FF.labelKey)
                }), (0, dF.jsxs)("div", {
                  className: "GameEventPanelGoalBar",
                  children: [(0, dF.jsx)("div", {
                    className: "GameEventPanelGoalBarFill",
                    style: {
                      width: (null !== sF && void 0 !== sF ? sF : 0) / FF.target * 100 + "%"
                    }
                  }), null !== sF && (0, dF.jsxs)("span", {
                    className: "GameEventPanelGoalCount",
                    children: [sF.toLocaleString(), " / ", FF.target.toLocaleString()]
                  })]
                })]
              })]
            }, FF.board)
          }))
        })]
      })
    }
    var OF = IF(1807),
      UF = IF(1865),
      hF = IF(1288),
      mF = IF(1221),
      nF = IF(5296);

    function ZF(FF) {
      let {
        gameNameWithVariation: cF
      } = FF;
      const IF = (0, OF.F)(cF),
        [KF, sF] = (0, BF.useState)(null);
      if ((0, BF.useEffect)((() => {
          if (!IF) return;
          let FF = !0;
          return (0, UF.g)(IF).then((cF => {
            FF && sF(cF)
          })).catch((FF => {
            console.error(`Failed to load the page copy for ${IF.name}`, FF)
          })), () => {
            FF = !1
          }
        }), [IF]), !IF || !KF || KF.name !== IF.name) return null;
      const AF = (0, UF.f)(KF),
        uF = new Set((0, hF.d)((0, mF.o)()).map((FF => (0, OF.z)(FF)))),
        iF = KF.similarGames.filter((FF => uF.has((0, OF.z)(FF))));
      return (0, dF.jsx)("div", {
        className: "GamePageContent",
        children: (0, dF.jsxs)("div", {
          className: "GamePageContentColumns",
          children: [(0, dF.jsxs)("section", {
            className: "GamePageContentSection",
            children: [(0, dF.jsx)("h2", {
              children: AF.whatIs
            }), KF.whatIs.map((FF => (0, dF.jsx)("p", {
              children: FF
            }, FF)))]
          }), (0, dF.jsxs)("section", {
            className: "GamePageContentSection",
            children: [(0, dF.jsx)("h2", {
              children: AF.howToPlay
            }), KF.howToPlay.map((FF => (0, dF.jsx)("p", {
              children: FF
            }, FF)))]
          }), (0, dF.jsxs)("section", {
            className: "GamePageContentSection",
            children: [(0, dF.jsx)("h2", {
              children: AF.features
            }), (0, dF.jsx)("ul", {
              children: KF.features.map((FF => (0, dF.jsx)("li", {
                children: FF
              }, FF)))
            })]
          }), (0, dF.jsxs)("aside", {
            className: "GamePageContentSection",
            children: [(0, dF.jsx)("h2", {
              children: AF.tips
            }), (0, dF.jsx)("ul", {
              children: KF.tips.map((FF => (0, dF.jsx)("li", {
                children: FF
              }, FF)))
            })]
          }), (0, dF.jsxs)("section", {
            className: "GamePageContentSection GamePageContentFaq",
            children: [(0, dF.jsx)("h2", {
              children: AF.faq
            }), KF.faq.map((FF => {
              let {
                question: cF,
                answer: IF
              } = FF;
              return (0, dF.jsxs)("div", {
                className: "GamePageContentFaqItem",
                children: [(0, dF.jsx)("h3", {
                  children: cF
                }), (0, dF.jsx)("p", {
                  children: IF
                })]
              }, cF)
            }))]
          }), iF.length > 0 && (0, dF.jsxs)("nav", {
            className: "GamePageContentSection GamePageContentSimilarGamesSection",
            children: [(0, dF.jsx)("h2", {
              children: AF.similarGames
            }), (0, dF.jsx)("ul", {
              className: "GamePageContentSimilarGames",
              children: iF.map((FF => (0, dF.jsx)("li", {
                children: (0, dF.jsx)(nF.f, {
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
    var jF = IF(1625),
      NF = IF(120),
      wF = IF(1322),
      EF = IF(36549),
      gF = IF(1918),
      WF = IF(1786),
      vF = IF(1775),
      Fc = IF(1876),
      cc = IF(1728),
      Ic = IF(1590),
      Kc = IF(39181),
      sc = IF(769),
      Ac = IF(759),
      uc = IF(450),
      ic = IF(1277),
      bc = IF(1800),
      oc = IF(4049),
      rc = IF(26),
      Gc = IF(3909),
      kc = IF(144),
      Qc = IF(3895),
      Yc = IF(432),
      zc = IF(8316),
      Bc = IF(2607);

    function Jc(FF) {
      let {
        preview: cF,
        isBroken: IF
      } = FF;
      const KF = null === cF ? null : (0, AF.i)(cF, "small"),
        uF = (0, sF.f)(null !== KF && void 0 !== KF ? KF : AF.r);
      return null === cF ? (0, dF.jsx)("div", {
        className: YF()("FeaturedGamesPopupSlotThumbnail FeaturedGamesPopupSlotThumbnailEmpty", {
          FeaturedGamesPopupSlotThumbnailBroken: IF
        }),
        children: (0, dF.jsx)(jF.b, {
          name: IF ? "triangle-exclamation" : "star"
        })
      }) : (0, dF.jsx)("div", {
        className: YF()("FeaturedGamesPopupSlotThumbnail", iF.j),
        style: (0, iF.f)(uF),
        role: "img",
        "aria-label": cF.name,
        children: (0, dF.jsx)(iF.b, {
          image: uF
        })
      })
    }

    function Sc(FF) {
      let {
        schematicId: cF,
        gameName: IF
      } = FF;
      const {
        userContext: sF
      } = (0, RF.e)(), AF = (0, Bc.c)(), [uF, iF] = (0, BF.useState)(null), [bF, oF] = (0, BF.useState)(null), [rF, GF] = (0, BF.useState)(!1), QF = (0, BF.useCallback)((() => {
        oF(null), CF.d.getFeaturedGames(sF).then((FF => {
          AF.current && iF(FF.slots)
        })).catch((FF => {
          console.error("Failed to get featured games", FF), AF.current && oF("Failed to load featured games")
        }))
      }), [sF, AF]);
      (0, BF.useEffect)((() => {
        QF()
      }), [QF]);
      const YF = (FF, cF) => {
        rF || (GF(!0), CF.d.setFeaturedGame(sF, FF, cF).then((() => {
          AF.current && QF()
        })).catch((FF => {
          console.error("Failed to set featured game", FF), AF.current && oF("Failed to update the featured slot")
        })).finally((() => {
          AF.current && GF(!1)
        })))
      };
      return (0, dF.jsxs)("div", {
        className: "FeaturedGamesPopupBody",
        children: [(0, dF.jsx)("h1", {
          className: "FeaturedGamesPopupTitle",
          children: "Featured Games"
        }), !uF && !bF && (0, dF.jsx)("div", {
          className: "FeaturedGamesPopupLoader",
          children: (0, dF.jsx)(qF.b, {})
        }), bF && (0, dF.jsx)("div", {
          className: "FeaturedGamesPopupError",
          children: bF
        }), uF && (0, dF.jsxs)(dF.Fragment, {
          children: [(0, dF.jsx)("div", {
            className: "FeaturedGamesPopupSlots",
            children: uF.map((FF => {
              const IF = FF.schematicId === cF,
                sF = null === FF.schematicId,
                {
                  categoryGroup: AF
                } = KF.U[FF.slotId];
              return (0, dF.jsxs)("div", {
                className: "FeaturedGamesPopupSlot",
                children: [(0, dF.jsx)(Jc, {
                  preview: FF.preview,
                  isBroken: !sF
                }), (0, dF.jsxs)("div", {
                  className: "FeaturedGamesPopupSlotText",
                  children: [(0, dF.jsxs)("div", {
                    className: "FeaturedGamesPopupSlotLabel",
                    children: [(0, KF.rb)(AF), " \xb7 position", " ", (0, KF.X)(FF.slotId, KF._b) + 1, " of", " ", (0, KF.Xb)(AF, KF._b)]
                  }), sF && (0, dF.jsx)("div", {
                    className: "FeaturedGamesPopupSlotEmpty",
                    children: "Empty"
                  }), !sF && null !== FF.preview && (0, dF.jsx)("div", {
                    className: "FeaturedGamesPopupSlotGame",
                    children: FF.preview.name
                  }), !sF && null === FF.preview && (0, dF.jsxs)("div", {
                    className: "FeaturedGamesPopupSlotMissing",
                    children: [(0, dF.jsx)(jF.b, {
                      name: "triangle-exclamation"
                    }), " Pinned game is no longer published"]
                  })]
                }), (0, dF.jsxs)("div", {
                  className: "FeaturedGamesPopupSlotActions",
                  children: [sF && (0, dF.jsxs)(kF.p, {
                    className: "FeaturedGamesPopupSlotButton",
                    onClick: () => {
                      YF(FF.slotId, cF)
                    },
                    disabled: rF,
                    children: [(0, dF.jsx)(jF.b, {
                      name: "star"
                    }), " Feature here"]
                  }), !sF && !IF && (0, dF.jsxs)(kF.T, {
                    className: "FeaturedGamesPopupSlotButton",
                    onClick: () => {
                      YF(FF.slotId, cF)
                    },
                    disabled: rF,
                    children: [(0, dF.jsx)(jF.b, {
                      name: "star"
                    }), " Replace"]
                  }), !sF && (0, dF.jsxs)(kF.J, {
                    className: "FeaturedGamesPopupSlotButton",
                    onClick: () => {
                      YF(FF.slotId, null)
                    },
                    disabled: rF,
                    children: [(0, dF.jsx)(jF.b, {
                      name: "xmark"
                    }), " Clear"]
                  })]
                })]
              }, FF.slotId)
            }))
          }), (0, dF.jsx)("p", {
            className: "FeaturedGamesPopupHint",
            children: "A game leaves its slot once it ranks higher on its own."
          })]
        })]
      })
    }
    var Vc = IF(6090),
      tc = IF(5916),
      Rc = IF(5212);
    const pc = 8,
      fc = 12;

    function Mc(FF) {
      let {
        customLobbies: cF,
        favouriteLobbies: IF,
        toggleLikeLobby: KF,
        showReport: sF
      } = FF;
      const [AF, uF] = (0, BF.useState)(pc);
      return (0, BF.useEffect)((() => {
        if (AF >= cF.length) return;
        let FF = !0;
        return (0, Rc.g)().then((() => {
          FF && uF(AF + fc)
        })), () => {
          FF = !1
        }
      }), [AF, cF.length]), (0, dF.jsx)(dF.Fragment, {
        children: cF.slice(0, AF).map((FF => (0, dF.jsx)(tc.f, {
          customLobby: FF,
          favouriteLobbies: IF,
          toggleLikeLobby: KF,
          showReport: sF
        }, FF.name)))
      })
    }
    var ec = IF(5923),
      Dc = IF(5940),
      Lc = IF(5896),
      Cc = IF(5381),
      xc = IF(6034),
      ac = IF(10951);
    var qc = IF(401);
    const Pc = {
      skyblock: [IF(39207).d]
    };
    var Tc = IF(741);
    const dc = {
      listedVariations: null,
      backgroundImage: AF.r,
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

    function Xc(FF, cF) {
      const IF = kc.f[FF.schematicId];
      return {
        listedVariations: [],
        backgroundImage: (0, AF.i)(FF, "large"),
        badges: [],
        category: FF.gameCategory,
        title: void 0 !== (null === IF || void 0 === IF ? void 0 : IF.title) ? cF(IF.title) : FF.name,
        variationTitle: null,
        description: void 0 !== (null === IF || void 0 === IF ? void 0 : IF.description) ? cF(IF.description) : FF.description,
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

    function yc(FF) {
      var cF, IF, KF;
      return null !== (cF = null !== (IF = (0, qc.j)() ? function(FF) {
        for (const [cF, IF] of Object.entries(Pc)) {
          const KF = [cF, ...IF.map((FF => (0, uc.fc)(cF, FF)))];
          if (KF.includes(FF)) return KF
        }
        return null
      }(FF) : null) && void 0 !== IF ? IF : null === (KF = kc.d[FF]) || void 0 === KF ? void 0 : KF.listedVariations) && void 0 !== cF ? cF : null
    }
    const lc = (0, Qc.b)() ? (0, BF.lazy)((() => Promise.all([IF.e(277), IF.e(336), IF.e(276), IF.e(278), IF.e(253)]).then((() => IF(53854))))) : null;

    function Hc() {
      const {
        gameNameWithVariation: FF
      } = (0, WF.E)();
      if ((0, BF.useEffect)(Cc.l, []), FF && (0, sc.q)(FF)) return (0, dF.jsx)(Oc, {
        urlId: FF
      }, FF);
      const cF = FF && (0, Ac.l)(FF) ? FF : "firstParty";
      return (0, dF.jsx)(hc, {}, cF)
    }

    function Oc(FF) {
      let {
        urlId: cF
      } = FF;
      const {
        t: IF
      } = (0, bF.F)(), {
        userContext: KF,
        isUserContextUpdating: sF
      } = (0, RF.e)(), AF = (0, BF.useMemo)((() => (0, gF.h)(cF)), [cF]);
      (0, BF.useMemo)((() => {
        if (null === AF) return;
        const FF = wF.userContextManager.peekCurrentUserContext();
        (null !== FF ? CF.d.getGame(FF, AF.schematicId) : wF.userContextManager.getCurrentUserContext().then((FF => CF.d.getGame(FF, AF.schematicId)))).catch((FF => {
          null === (0, CF.i)(FF) && console.error(`Failed to get the custom game ${AF.schematicId}`, FF), (0, gF.f)(cF)
        }))
      }), [AF, cF]);
      const [uF, iF] = (0, BF.useState)(null), oF = (0, EF.d)();
      (0, BF.useEffect)((() => {
        if (null !== AF || sF) return;
        let FF = !0;
        return CF.d.getGameByUrlId(KF, cF).then((KF => {
          FF && (KF.takenDown ? Uc(IF, KF) : iF({
            urlId: cF,
            game: KF
          }))
        })).catch((KF => {
          const sF = null !== (0, CF.i)(KF);
          sF || console.error(`Failed to find the custom game with urlId ${cF}`, KF), FF && (sF ? Uc(IF, null) : (0, vF.navigateToHomePage)())
        })), () => {
          FF = !1
        }
      }), [cF, AF, sF, KF, IF]);
      const rF = null !== AF && void 0 !== AF ? AF : (null === uF || void 0 === uF ? void 0 : uF.urlId) === cF ? uF.game : null;
      return null === rF ? (0, dF.jsx)(qF.b, {}) : oF ? (0, dF.jsx)(hc, {
        gameNameWithVariation: (0, Ac.x)(rF.schematicId),
        knownCustomGame: rF
      }, rF.schematicId) : null
    }

    function Uc(FF, cF) {
      (0, vF.navigateToHomePage)(), (0, ac.e)(FF, cF)
    }

    function hc(FF) {
      var cF, IF, uF, QF, LF, xF, aF, qF;
      let {
        gameNameWithVariation: TF,
        knownCustomGame: XF = null
      } = FF;
      const {
        t: yF
      } = (0, bF.F)();
      (0, Gc.h)();
      const HF = (0, Gc.k)(),
        {
          userContext: UF,
          isUserContextUpdating: hF
        } = (0, RF.e)(),
        mF = (0, Lc.f)(),
        nF = (0, vF.useNavigatePreserveSearch)(),
        wF = (0, WF.E)(),
        EF = (0, BF.useMemo)((() => TF ? {
          gameNameWithVariation: TF
        } : wF), [TF, wF]),
        gF = (0, oc.m)(EF),
        cc = (0, BF.useMemo)((() => {
          const FF = function(FF) {
            var cF, IF;
            const KF = yc(FF);
            if (!KF || 0 === KF.length || KF.includes(FF)) return FF;
            const sF = oF.g.getItem((0, SF.k)(FF));
            if (sF && KF.includes(sF)) return sF;
            return null !== (cF = null === (IF = kc.d[FF]) || void 0 === IF ? void 0 : IF.defaultListedVariation) && void 0 !== cF ? cF : KF[0]
          }(gF.gameNameWithVariation);
          return FF === gF.gameNameWithVariation ? gF : {
            ...gF,
            gameNameWithVariation: FF
          }
        }), [gF]);
      (0, BF.useEffect)((() => {
        const FF = gF.gameNameWithVariation;
        cc.gameNameWithVariation !== FF && FF !== (0, uc.hc)(FF) && nF((0, OF.D)(cc.gameNameWithVariation), {
          replace: !0
        })
      }), [cc.gameNameWithVariation, gF.gameNameWithVariation, nF]);
      const [sc, Qc] = (0, BF.useState)(""), Bc = BF.useRef(null), [Jc, Rc] = (0, BF.useState)(), pc = (0, Ac.l)(cc.gameNameWithVariation), fc = (0, BF.useMemo)((() => pc ? null : function(FF, cF, IF) {
        var KF, sF;
        const uF = kc.d[FF];
        return (0, Tc.y)(uF) ? null : {
          listedVariations: yc(FF),
          backgroundImage: (0, AF.m)(FF, (0, AF.e)(uF)),
          badges: (0, rF.filterBadges)(uF.badges),
          category: uF.type,
          title: IF(uF.title),
          variationTitle: uF.variationTitle ? IF(uF.variationTitle) : null,
          description: IF(uF.description),
          ownerSocialPreviewWithoutLocation: null,
          ccu: null !== cF ? null !== (KF = cF[FF]) && void 0 !== KF ? KF : 0 : null,
          favourites: null,
          isFavourite: null,
          useRejoinLastLobbyButton: uF.useRejoinLastLobbyButton,
          showWorldsInsteadOfCustomLobbies: uF.showWorldsInsteadOfCustomLobbies,
          canCreateCustomLobbies: null === (sF = uF.canCreateCustomLobbies) || void 0 === sF || sF,
          countdownInformation: (0, SF.j)(FF)
        }
      }(cc.gameNameWithVariation, HF, yF)), [pc, cc.gameNameWithVariation, HF, yF]), [Cc, ac] = (0, BF.useState)(!1), [qc, Pc] = (0, BF.useState)(null), [Hc, Oc] = (0, BF.useState)((() => XF ? Xc(XF, yF) : dc)), hc = null !== fc && void 0 !== fc ? fc : Hc, [nc] = (0, BF.useState)(hc === dc), Zc = (0, sF.f)(hc.backgroundImage, {
        keepPrevious: !0,
        decode: !0
      }), {
        recentlyPlayedPublicLobbies: jc,
        recentlyPlayedCustomLobbies: Nc
      } = (0, BF.useMemo)((() => function(FF, cF, IF, KF) {
        var sF;
        const AF = FF => {
            const IF = (0, Ac.q)(FF),
              KF = cF.find((cF => "custom" === cF.type ? cF.schematicId === IF : cF.gameNameWithVariation === FF));
            return KF ? [...KF.recentLobbies] : []
          },
          uF = (0, rF.getRecentGameNameWithVariationLobbiesKey)(FF),
          iF = null !== (sF = oF.g.getItem(uF)) && void 0 !== sF ? sF : [],
          bF = [...AF(FF), ...iF],
          GF = [];
        for (const oF of bF)(0, Yc.J)(oF) && !GF.includes(oF) && GF.push(oF);
        let kF = bF;
        if (IF) {
          const FF = AF("classic_worlds"),
            cF = bF.filter((cF => !FF.includes(cF)));
          kF = [...FF, ...cF]
        }
        const QF = [],
          YF = !1 === KF ? [] : kF;
        for (const oF of YF)(0, Yc.J)(oF) || QF.includes(oF) || QF.push(oF);
        return {
          recentlyPlayedPublicLobbies: GF,
          recentlyPlayedCustomLobbies: QF
        }
      }(cc.gameNameWithVariation, mF, hc.showWorldsInsteadOfCustomLobbies, hc.canCreateCustomLobbies)), [cc.gameNameWithVariation, mF, hc.showWorldsInsteadOfCustomLobbies, hc.canCreateCustomLobbies]), [wc, Ec] = (0, BF.useState)(!0), [gc, Wc] = (0, BF.useState)([]), [vc, FI] = (0, BF.useState)(null), [cI, II] = (0, BF.useState)("explore"), KI = (0, BF.useRef)(!1), sI = (0, BF.useCallback)((FF => {
        (0, JF.unstable_batchedUpdates)((() => {
          Rc(FF), Oc((cF => ({
            ...Xc(FF, yF),
            isFavourite: cF.isFavourite
          })))
        }))
      }), [yF]);
      (0, BF.useEffect)((() => {
        null === rc.c.get("gameEntrySource") && (0, rc.j)("gameInformationPageDirect")
      }), []);
      const AI = (0, BF.useRef)(null);
      (0, BF.useEffect)((() => {
        const FF = FF => {
            AI.current = FF.target instanceof Element ? FF.target.closest("a, button") : null
          },
          cF = FF => {
            "Tab" === FF.key && (AI.current = null)
          };
        return document.addEventListener("pointerdown", FF, !0), document.addEventListener("keydown", cF, !0), () => {
          document.removeEventListener("pointerdown", FF, !0), document.removeEventListener("keydown", cF, !0)
        }
      }), []), (0, pF.d)("Enter", (FF => {
        const cF = FF.target instanceof Element ? FF.target : null;
        if (FF.defaultPrevented || null !== cF && void 0 !== cF && cF.closest("input, textarea, select")) return;
        const IF = null === cF || void 0 === cF ? void 0 : cF.closest("a, button");
        IF && IF !== AI.current || (FF.preventDefault(), BI())
      })), (0, fF.b)(vF.navigateToHomePage);
      const uI = jc.length > 0 || Nc.length > 0,
        iI = jc[0],
        bI = !hc.useRejoinLastLobbyButton || 0 === jc.length,
        oI = pc && null === hc.ownerSocialPreviewWithoutLocation,
        rI = UF.getPlayerName() === (null === Jc || void 0 === Jc || null === (cF = Jc.owner) || void 0 === cF ? void 0 : cF.name),
        GI = null !== (IF = null === (uF = hc.badges.find((FF => "event" === FF.type))) || void 0 === uF ? void 0 : uF.event) && void 0 !== IF ? IF : null,
        kI = bI ? kF.m : kF.e,
        QI = function(FF, cF, IF, KF) {
          const sF = void 0 === cF || IF ? null : KF("homePage:rejoinLobbyNumber", {
            number: cF
          });
          return FF.length > 0 ? {
            target: FF,
            label: KF("general:join"),
            reserveLabel: sF
          } : {
            target: cF,
            label: null !== sF && void 0 !== sF ? sF : KF("general:join"),
            reserveLabel: null
          }
        }(sc, iI, !bI, yF),
        YI = (0, dF.jsx)(GF.h, {
          tooltipInner: (0, dF.jsx)("div", {
            children: yF("homePage:quickPlayInfo")
          }),
          hoverOnly: !0,
          children: (0, dF.jsx)(kI, {
            className: "GameInformationButton",
            padDefaultFocus: bI,
            showPress: !0,
            onClick: () => {
              BI()
            },
            children: (0, dF.jsxs)("div", {
              className: "GameInformationButtonInner",
              children: [bI && (0, dF.jsxs)(dF.Fragment, {
                children: [(0, dF.jsx)(jF.b, {
                  name: "play"
                }), " "]
              }), yF("homePage:quickPlay")]
            })
          })
        });
      (0, BF.useEffect)((() => {
        if (!pc || hF) return;
        let FF = !0;
        const cF = (0, Ac.q)(cc.gameNameWithVariation);
        return CF.d.getGame(UF, cF).then((cF => {
          FF && (cF.takenDown ? Pc({
            ownGame: cF
          }) : sI(cF))
        })).catch((cF => {
          const IF = null !== (0, CF.i)(cF);
          IF || console.error("Failed to get Custom Game information", cF), FF && (IF ? Pc({
            ownGame: null
          }) : (0, vF.navigateToHomePage)())
        })), CF.d.getFavouriteGames(UF).then((IF => {
          FF && Oc((FF => ({
            ...FF,
            isFavourite: IF.includes(cF)
          })))
        })).catch((cF => {
          console.error("Failed to get favourite games", cF), FF && ac(!0)
        })), () => {
          FF = !1
        }
      }), [pc, hF, cc.gameNameWithVariation, sI, UF]), (0, BF.useEffect)((() => {
        null !== qc && Uc(yF, qc.ownGame)
      }), [qc, yF]);
      const zI = !pc && null === fc;

      function BI(FF) {
        (0, xc.d)(), nF((0, VF.d)(cc.gameNameWithVariation, FF))
      }(0, BF.useEffect)((() => {
        zI && (0, vF.navigateToHomePage)()
      }), [zI]), (0, BF.useEffect)((() => {
        if (!1 === hc.canCreateCustomLobbies) return;
        let FF = !0;
        return null !== hc.showWorldsInsteadOfCustomLobbies && !1 === hF && (Ec(!0), CF.d.getFavouriteLobbies(UF).then((FF => {
          FI(FF)
        })), CF.d.getOpenCustomLobbies(UF, {
          gameNameWithVariation: hc.showWorldsInsteadOfCustomLobbies ? "classic" : cc.gameNameWithVariation,
          onlyOwnedLobbies: "owned" === cI,
          onlyFavouriteLobbies: "favourite" === cI
        }).then((cF => {
          FF && (0, JF.unstable_batchedUpdates)((() => {
            Wc(cF), Ec(!1)
          }))
        })).catch((cF => {
          console.error("Failed to get open custom lobbies", cF), FF && Ec(!1)
        }))), () => {
          FF = !1
        }
      }), [hF, cc, cI, hc.showWorldsInsteadOfCustomLobbies, hc.canCreateCustomLobbies, UF]);
      const JI = (0, BF.useCallback)((async FF => {
          try {
            if (!vc) return;
            vc.includes(FF) ? (CF.d.unfavouriteLobby(UF, FF), FI(vc.filter((cF => cF !== FF)))) : (CF.d.favouriteLobby(UF, FF).catch((FF => {
              console.error("Failed to favourite lobby", FF)
            })), FI([...vc, FF]))
          } catch (cF) {
            console.error("Failed to like lobby", cF)
          }
        }), [UF, vc]),
        SI = (null === Jc || void 0 === Jc ? void 0 : Jc.schematicId) === (0, Ac.q)(gF.gameNameWithVariation) ? Jc : null,
        VI = SI && (0, OF.H)(gF.gameNameWithVariation, (FF => yF(FF)), SI);
      (0, Fc.g)(SI && (0, OF.D)(gF.gameNameWithVariation, SI));
      const tI = NF.featureFlags.canUseCustomLobbies && !0 === hc.canCreateCustomLobbies,
        RI = (0, dF.jsx)("div", {
          className: "GameInformationPageContentAnchor",
          children: (0, dF.jsx)(ZF, {
            gameNameWithVariation: cc.gameNameWithVariation
          })
        });
      return (0, dF.jsx)(dF.Fragment, {
        children: (0, dF.jsxs)("article", {
          className: YF()("GameInformation", {
            GameInformationFadeIn: nc,
            GameInformationReleaseCountdown: "releaseCountdown" === (null === (QF = hc.countdownInformation) || void 0 === QF ? void 0 : QF.type)
          }),
          children: [VI && (0, dF.jsx)(tF.b, {
            meta: VI
          }), (0, dF.jsxs)("div", {
            className: "GameInformationInner",
            children: [(0, dF.jsxs)("div", {
              className: "GameInformationTop",
              children: [(0, dF.jsxs)("div", {
                className: "GameInformationTopBackgroundContainer",
                children: [(0, dF.jsx)("div", {
                  className: "GameInformationTopBackgroundColor"
                }), (0, dF.jsx)("div", {
                  className: YF()("GameInformationTopBackgroundImage", iF.j),
                  style: (0, iF.f)(Zc),
                  children: (0, dF.jsx)(iF.b, {
                    image: Zc
                  })
                })]
              }), (0, dF.jsxs)("div", {
                className: "GameInformationTopLeft",
                children: [(0, dF.jsx)(Vc.c, {}), (0, dF.jsxs)("div", {
                  className: "GameInformationTopLeftBody",
                  children: [(0, dF.jsxs)("div", {
                    className: "GameInformationHeader",
                    children: [(0, dF.jsxs)("div", {
                      className: YF()("GameInformationHeaderTagList", {
                        GameInformationHeaderTagListPending: oI
                      }),
                      children: [hc.badges.map((FF => (0, dF.jsx)("div", {
                        className: `GameInformationHeaderTag AnimFadeInScaleUp ${FF.type}`,
                        children: (0, dF.jsx)(DF.d, {
                          badge: FF
                        })
                      }, FF.type))), pc && (0, dF.jsx)("div", {
                        className: "GameInformationHeaderTag playerCrafted AnimFadeInScaleUp",
                        children: (0, dF.jsx)(eF.d, {
                          text: (0, KF.jb)({
                            type: "playerCrafted"
                          })
                        })
                      }), hc.category && (0, dF.jsx)("div", {
                        className: "GameInformationHeaderTag CustomGameCategory AnimFadeInScaleUp",
                        children: (0, dF.jsx)(eF.d, {
                          text: [{
                            str: (0, KF.mb)(hc.category).toUpperCase()
                          }]
                        })
                      }), null !== hc.ccu && (0, dF.jsxs)("div", {
                        className: "CustomGameChip CustomGameChipCcu AnimFadeIn",
                        children: [(0, dF.jsx)(jF.b, {
                          name: "user"
                        }), (0, Yc.N)(hc.ccu), " online"]
                      }), null !== hc.ownerSocialPreviewWithoutLocation && (0, dF.jsxs)("div", {
                        className: "CustomGameChip CustomGameChipOwner AnimFadeIn",
                        children: [(0, dF.jsx)("span", {
                          children: "Made by"
                        }), (0, dF.jsx)(PF.f, {
                          playerSocialPreview: {
                            ...hc.ownerSocialPreviewWithoutLocation,
                            location: {
                              status: "offline"
                            }
                          },
                          showLocation: !1,
                          linkToProfile: !0
                        })]
                      }), oI && (0, dF.jsxs)("div", {
                        className: "CustomGameChip CustomGameChipOwner",
                        children: [(0, dF.jsx)("span", {
                          children: "Made by"
                        }), (0, dF.jsx)("div", {
                          className: "CustomGameChipOwnerPlaceholder"
                        })]
                      }), null !== hc.favourites && (null !== hc.isFavourite || pc && !Cc) && (0, dF.jsx)(kF.v, {
                        onClick: () => {
                          ! function() {
                            if (!0 !== KI.current && (KI.current = !0, null !== hc.isFavourite)) {
                              const FF = (0, Ac.q)(cc.gameNameWithVariation);
                              let cF;
                              hc.isFavourite ? (cF = -1, CF.d.unfavouriteGame(UF, FF).catch((FF => {
                                console.error("Failed to get unfavourite game", FF)
                              })).finally((() => {
                                KI.current = !1
                              }))) : (cF = 1, CF.d.favouriteGame(UF, FF).catch((FF => {
                                console.error("Failed to get favourite game", FF)
                              })).finally((() => {
                                KI.current = !1
                              }))), Oc((FF => ({
                                ...FF,
                                isFavourite: !FF.isFavourite
                              }))), Oc((FF => ({
                                ...FF,
                                favourites: FF.favourites + cF
                              })))
                            }
                          }()
                        },
                        isLiked: null !== (LF = hc.isFavourite) && void 0 !== LF && LF,
                        disabled: null === hc.isFavourite,
                        className: YF()("CustomGameChip AnimFadeIn", {
                          CustomGameChipPending: null === hc.isFavourite
                        })
                      }, null === hc.isFavourite ? "pending" : "known"), pc && !oI && NF.featureFlags.useSocialFeatures && !rI && (0, dF.jsx)(ec.b, {
                        targetType: "customGame",
                        targetId: (0, Ac.q)(cc.gameNameWithVariation),
                        className: "CustomGameChip AnimFadeIn"
                      }), (UF.playerHasRank("developer") || UF.playerHasRank("admin") && rI) && (0, dF.jsxs)(kF.m, {
                        className: "CustomGameChip AnimFadeIn",
                        onClick: () => {
                          nF((0, bc.t)((0, ic.i)(cc.gameNameWithVariation, !0)))
                        },
                        children: [(0, dF.jsx)(jF.b, {
                          name: "star-christmas"
                        }), " ", yF("studio:viewInStudio")]
                      }), pc && UF.playerHasRank("developer") && (0, dF.jsxs)(kF.e, {
                        className: "CustomGameChip AnimFadeIn",
                        onClick: () => {
                          (0, zc.d)({
                            schematicId: (0, Ac.q)(cc.gameNameWithVariation),
                            canOverride: !0
                          })
                        },
                        children: [(0, dF.jsx)(jF.b, {
                          name: "circle-info"
                        }), " Approval Info"]
                      }), pc && UF.playerHasRank("developer") && (0, dF.jsxs)(kF.e, {
                        className: "CustomGameChip AnimFadeIn",
                        onClick: () => {
                          Ic.NotificationProvider.showCustomPopup({
                            body: () => (0, dF.jsx)(Sc, {
                              schematicId: (0, Ac.q)(cc.gameNameWithVariation),
                              gameName: hc.title
                            }),
                            middleScreenPopupClassName: "FeaturedGamesPopup",
                            onClose: () => {},
                            unlockPointerKey: "featuredGamesPopup"
                          })
                        },
                        children: [(0, dF.jsx)(jF.b, {
                          name: "star"
                        }), " Featured Games"]
                      }), "updateCountdown" === (null === (xF = hc.countdownInformation) || void 0 === xF ? void 0 : xF.type) && (0, dF.jsxs)("div", {
                        className: "CustomGameChip GameChipUpdateCountdown AnimFadeIn",
                        children: [(0, dF.jsxs)("div", {
                          className: "GameChipUpdateCountdownTop",
                          children: ["Update in ", (0, dF.jsx)(MF.b, {
                            toTime: hc.countdownInformation.countdownToTime
                          })]
                        }), (0, dF.jsx)("div", {
                          className: "GameChipUpdateCountdownBottom",
                          children: hc.countdownInformation.previewText
                        })]
                      })]
                    }, oI ? "pending" : "shown"), (0, dF.jsxs)("header", {
                      className: "GameInformationTitle",
                      children: [(0, dF.jsx)("div", {
                        className: "GameInformationTitleAndChips",
                        children: (0, dF.jsxs)("h1", {
                          className: "GameInformationTitleText FullyFancyText",
                          children: [hc.title, " ", hc.variationTitle && (null === (aF = kc.d[cc.gameNameWithVariation]) || void 0 === aF ? void 0 : aF.variationThumbnailUseBigRatio) && (0, dF.jsx)("span", {
                            className: "GameInformationTitleVariation",
                            children: hc.variationTitle
                          })]
                        })
                      }), hc.listedVariations && hc.listedVariations.length > 1 && (0, dF.jsx)("div", {
                        className: YF()("GameInformationVariationList", {
                          GameInformationVariationListBig: null === (qF = kc.d[cc.gameNameWithVariation]) || void 0 === qF ? void 0 : qF.variationThumbnailUseBigRatio
                        }),
                        children: hc.listedVariations.map((FF => {
                          var cF, IF;
                          return (0, dF.jsxs)(mc, {
                            variation: FF,
                            isSelected: cc.gameNameWithVariation === FF,
                            children: [null !== HF && (0, dF.jsx)("div", {
                              className: "GameInformationVariationCCU AnimFadeIn",
                              children: (0, dF.jsxs)("div", {
                                className: "GameInformationVariationCCUInner",
                                children: [(0, dF.jsx)(jF.b, {
                                  name: "user"
                                }), " ", (0, Yc.N)(null !== (cF = HF[FF]) && void 0 !== cF ? cF : 0)]
                              })
                            }), (0, dF.jsx)("div", {
                              className: "GameInformationVariationTitle SmallTextBold",
                              children: yF(null !== (IF = kc.d[FF].variationTitle) && void 0 !== IF ? IF : kc.d[FF].title)
                            }), (0, dF.jsx)("div", {
                              className: "ThumbnailBadgesContainer",
                              children: (0, rF.filterBadges)(kc.d[FF].badges).map((FF => (0, dF.jsx)("div", {
                                className: "ThumbnailBadgeContainer " + FF.type,
                                children: (0, dF.jsx)("div", {
                                  className: "ThumbnailBadgeMain",
                                  children: (0, dF.jsx)(DF.d, {
                                    badge: FF
                                  })
                                })
                              }, FF.type)))
                            })]
                          }, FF)
                        }))
                      })]
                    }), hc.description && (0, dF.jsx)("p", {
                      className: "GameInformationDescription",
                      children: hc.description
                    })]
                  }), (0, dF.jsxs)("div", {
                    className: "GameInformationButtonRows",
                    children: [(0, dF.jsxs)("div", {
                      className: "GameInformationButtonRow GameInformationButtonRowPrimary",
                      children: [!bI && (0, dF.jsx)(GF.h, {
                        tooltipInner: (0, dF.jsx)("div", {
                          children: yF("homePage:rejoinLobbyNumberInfo")
                        }),
                        hoverOnly: !0,
                        children: (0, dF.jsx)(kF.m, {
                          className: "GameInformationButton",
                          padDefaultFocus: !0,
                          showPress: !0,
                          onClick: () => {
                            BI(iI)
                          },
                          children: (0, dF.jsxs)("div", {
                            className: "GameInformationButtonInner",
                            children: [(0, dF.jsx)(jF.b, {
                              name: "play"
                            }), " ", yF("homePage:rejoinLobbyNumber", {
                              number: iI
                            })]
                          })
                        })
                      }), bI && YI]
                    }), (0, dF.jsxs)("div", {
                      className: "GameInformationButtonRow GameInformationButtonRowSecondary",
                      children: [!bI && YI, (0, dF.jsxs)("div", {
                        className: "JoinLobbyContainer",
                        children: [(0, dF.jsx)(jF.b, {
                          name: "magnifying-glass",
                          className: "JoinLobbyInputIcon"
                        }), (0, dF.jsx)(zF.b, {
                          className: "JoinLobbyInput",
                          placeholderText: yF("homePage:lobbyName"),
                          maxLength: Yc.M,
                          domRef: Bc,
                          onValueChange: FF => {
                            FF = (0, Yc.qb)(FF), Qc(FF)
                          },
                          onEnter: () => {
                            BI(QI.target)
                          }
                        }), (0, dF.jsx)(kF.e, {
                          className: "JoinLobbyButton",
                          showPress: !0,
                          onClick: () => {
                            BI(QI.target)
                          },
                          children: (0, dF.jsxs)("span", {
                            className: "JoinLobbyButtonLabels",
                            children: [(0, dF.jsx)("span", {
                              children: QI.label
                            }), null !== QI.reserveLabel && (0, dF.jsx)("span", {
                              className: "JoinLobbyButtonLabelReserve",
                              "aria-hidden": "true",
                              children: QI.reserveLabel
                            })]
                          })
                        })]
                      })]
                    }), (0, dF.jsxs)("section", {
                      className: YF()("LobbyCollection RecentLobbyCollection", {
                        LobbyCollectionHidden: !uI
                      }),
                      children: [(0, dF.jsx)("div", {
                        className: "LobbyCollectionHeader RecentLobbyCollectionHeader",
                        children: (0, dF.jsxs)("div", {
                          className: "LobbyCollectionTitle",
                          children: [(0, dF.jsx)(jF.b, {
                            name: "clock-rotate-left"
                          }), uI && (0, dF.jsx)("h2", {
                            className: "VisuallyHidden",
                            children: yF("homePage:recentlyPlayedLobbies")
                          })]
                        })
                      }), (0, dF.jsx)(Dc.b, {
                        lobbyGroups: [jc, Nc],
                        onLobbyClick: FF => {
                          BI(FF)
                        },
                        keyPrefix: cc.gameNameWithVariation
                      })]
                    })]
                  })]
                })]
              }), hc.description && (0, dF.jsx)("p", {
                className: "GameInformationDescription GameInformationDescriptionBelow",
                children: hc.description
              }), null !== GI && (0, dF.jsx)(lF, {
                eventName: GI,
                children: lc && !pc && (0, dF.jsx)(BF.Suspense, {
                  fallback: null,
                  children: (0, dF.jsx)(lc, {
                    gameNameWithVariation: cc.gameNameWithVariation,
                    inEventPanel: !0
                  })
                })
              }), lc && null === GI && !pc && (0, dF.jsx)(BF.Suspense, {
                fallback: null,
                children: (0, dF.jsx)(lc, {
                  gameNameWithVariation: cc.gameNameWithVariation,
                  inEventPanel: !1
                })
              })]
            }), tI && (0, dF.jsx)("div", {
              className: "GameInformationBottom",
              children: (0, dF.jsxs)("section", {
                className: "LobbyCollection",
                children: [(0, dF.jsxs)("div", {
                  className: YF()("LobbyCollectionHeader", {
                    SandboxWorldsLobbyCollectionHeader: !0 === hc.showWorldsInsteadOfCustomLobbies
                  }),
                  children: [!0 === hc.showWorldsInsteadOfCustomLobbies && (0, dF.jsxs)("h2", {
                    className: "LobbyCollectionTitle",
                    children: [(0, dF.jsx)(jF.b, {
                      name: "planet-ringed",
                      kit: "duotone"
                    }), (0, dF.jsxs)("div", {
                      className: "LobbyCollectionTitleText",
                      children: [(0, dF.jsx)("div", {
                        className: "LobbyCollectionTitleTextBackground"
                      }), yF("game:worlds")]
                    })]
                  }), !1 === hc.showWorldsInsteadOfCustomLobbies && (0, dF.jsxs)("h2", {
                    className: "LobbyCollectionTitle",
                    children: [(0, dF.jsx)(jF.b, {
                      name: "joystick"
                    }), (0, dF.jsxs)("div", {
                      className: "LobbyCollectionTitleText",
                      children: [(0, dF.jsx)("div", {
                        className: "LobbyCollectionTitleTextBackground"
                      }), yF("homePage:customLobbies")]
                    })]
                  }), (0, dF.jsx)(kF.T, {
                    onClick: () => {
                      II("explore")
                    },
                    active: "explore" === cI,
                    children: yF("general:explore")
                  }), (0, dF.jsx)(kF.T, {
                    onClick: () => {
                      II("favourite")
                    },
                    active: "favourite" === cI,
                    children: yF("homePage:favouriteLobbies")
                  }), (0, dF.jsx)(kF.T, {
                    onClick: () => {
                      II("owned")
                    },
                    active: "owned" === cI,
                    children: yF("homePage:ownedLobbies")
                  })]
                }), (0, dF.jsxs)("div", {
                  className: "CustomLobbyList",
                  children: [(0, dF.jsxs)("div", {
                    className: "CustomLobbyListInner",
                    children: [(0, dF.jsx)(tc.b, {
                      label: "Create",
                      onClick: () => {
                        Ic.NotificationProvider.showCustomPopup({
                          body: FF => (0, dF.jsx)(Kc.CreateCustomLobby, {
                            gameNameWithVariation: cc.gameNameWithVariation,
                            close: FF
                          }),
                          middleScreenPopupClassName: "CreateCustomLobbyPopup"
                        })
                      }
                    }), !0 === wc && (0, dF.jsx)(tc.i, {}), !1 === wc && (0, dF.jsx)(Mc, {
                      customLobbies: gc,
                      favouriteLobbies: vc,
                      toggleLikeLobby: JI,
                      showReport: NF.featureFlags.useSocialFeatures && "owned" !== cI
                    })]
                  }), RI]
                })]
              })
            })]
          }), !tI && RI]
        })
      })
    }

    function mc(FF) {
      let {
        variation: cF,
        isSelected: IF,
        children: KF
      } = FF;
      const bF = kc.d[cF],
        rF = (0, AF.m)(cF, (0, AF.p)(bF)),
        GF = (0, sF.f)(rF),
        kF = (0, uF.f)([(0, AF.l)(cF, (0, AF.e)(bF))]);
      return (0, dF.jsxs)(vF.LinkPreserveSearch, {
        to: (0, OF.D)(cF),
        replace: !0,
        className: YF()("GameInformationVariation", iF.j, {
          SelectedGameInformationVariation: IF
        }),
        onClick: FF => {
          if (!(0, cc.c)(FF)) return;
          const IF = (0, SF.k)(cF);
          oF.g.setItem(IF, cF)
        },
        onMouseEnter: kF.start,
        onMouseLeave: kF.cancel,
        onFocus: kF.start,
        onBlur: kF.cancel,
        style: (0, iF.f)(GF),
        children: [(0, dF.jsx)(iF.b, {
          image: GF
        }), KF]
      })
    }
  },
  8316: (FF, cF, IF) => {
    IF.d(cF, {
      d: () => SF
    });
    var KF = IF(83),
      sF = IF(1714),
      AF = IF(1756),
      uF = IF(2607),
      iF = IF(1316),
      bF = IF(1722),
      oF = IF(1600),
      rF = IF(1625),
      GF = IF(1294),
      kF = IF.n(GF),
      QF = IF(8310),
      YF = IF(1490);

    function zF(FF) {
      let {
        info: cF,
        className: IF
      } = FF;
      const {
        statusText: KF,
        rowText: sF
      } = (0, QF.d)();
      return (0, YF.jsxs)("div", {
        className: kF()("GameApprovalInfoDetails", IF),
        children: [(0, YF.jsxs)("div", {
          className: kF()("GameApprovalInfoSummary", cF.overallPassed ? "Passed" : "Failed"),
          children: [(0, YF.jsx)(rF.b, {
            name: cF.overallPassed ? "circle-check" : "circle-xmark"
          }), (0, YF.jsx)("span", {
            children: KF(cF.status)
          })]
        }), cF.rows.length > 0 && (0, YF.jsx)("div", {
          className: "GameApprovalInfoRows",
          children: cF.rows.map((FF => {
            const {
              label: cF,
              value: IF
            } = sF(FF);
            return (0, YF.jsxs)("div", {
              className: kF()("GameApprovalInfoRow", FF.passed ? "Passed" : "Failed"),
              children: [(0, YF.jsx)(rF.b, {
                name: FF.passed ? "check" : "xmark"
              }), (0, YF.jsxs)("div", {
                className: "GameApprovalInfoRowText",
                children: [(0, YF.jsx)("div", {
                  className: "GameApprovalInfoRowLabel",
                  children: cF
                }), null !== IF && (0, YF.jsx)("div", {
                  className: "GameApprovalInfoRowValue",
                  children: IF
                })]
              })]
            }, FF.kind)
          }))
        })]
      })
    }
    var BF = IF(1393),
      JF = IF(1590);

    function SF(FF) {
      JF.NotificationProvider.showCustomPopup({
        body: () => (0, YF.jsx)(VF, {
          ...FF
        }),
        middleScreenPopupClassName: "ApprovalInfoPopup",
        onClose: () => {},
        unlockPointerKey: "approvalInfoPopup"
      })
    }

    function VF(FF) {
      let {
        schematicId: cF,
        canOverride: IF,
        onApprovalChanged: GF
      } = FF;
      const {
        t: kF
      } = (0, BF.F)(), {
        userContext: QF
      } = (0, iF.e)(), JF = (0, uF.c)(), [SF, VF] = (0, KF.useState)(null), [tF, RF] = (0, KF.useState)(null), [pF, fF] = (0, KF.useState)(!1), MF = (0, KF.useCallback)((() => {
        RF(null), AF.d.getGameApprovalInfo(QF, cF).then((FF => {
          JF.current && VF(FF)
        })).catch((FF => {
          console.error("Failed to get game approval info", FF), JF.current && RF(kF("studio:approvalLoadFailed"))
        }))
      }), [QF, cF, JF, kF]);
      (0, KF.useEffect)((() => {
        MF()
      }), [MF]);
      const eF = FF => {
        pF || (fF(!0), AF.d.setGameApproval(QF, cF, FF).then((() => {
          null === GF || void 0 === GF || GF(), JF.current && MF()
        })).catch((FF => {
          console.error("Failed to set game approval", FF)
        })).finally((() => {
          JF.current && fF(!1)
        })))
      };
      return (0, YF.jsxs)("div", {
        className: "ApprovalInfoPopupBody",
        children: [(0, YF.jsx)("h1", {
          className: "ApprovalInfoPopupTitle",
          children: kF("studio:approvalTitle")
        }), !SF && !tF && (0, YF.jsx)("div", {
          className: "ApprovalInfoPopupLoader",
          children: (0, YF.jsx)(bF.b, {})
        }), tF && (0, YF.jsx)("div", {
          className: "ApprovalInfoPopupError",
          children: tF
        }), SF && (0, YF.jsxs)(YF.Fragment, {
          children: [(0, YF.jsx)(zF, {
            info: SF
          }), IF && (0, YF.jsxs)("div", {
            className: "ApprovalInfoPopupActions",
            children: [!0 !== SF.manualOverride && (0, YF.jsx)(oF.h, {
              tooltipInner: (0, YF.jsx)("div", {
                children: kF("studio:approvalApproveTooltip")
              }),
              children: (0, YF.jsxs)(sF.m, {
                className: "ApprovalInfoPopupActionButton",
                onClick: () => {
                  eF(!0)
                },
                disabled: pF,
                children: [(0, YF.jsx)(rF.b, {
                  name: "check"
                }), " ", kF("studio:approvalApprove")]
              })
            }), !1 !== SF.manualOverride && (0, YF.jsx)(oF.h, {
              tooltipInner: (0, YF.jsx)("div", {
                children: kF("studio:approvalDenyTooltip")
              }),
              children: (0, YF.jsxs)(sF.J, {
                className: "ApprovalInfoPopupActionButton",
                onClick: () => {
                  eF(!1)
                },
                disabled: pF,
                children: [(0, YF.jsx)(rF.b, {
                  name: "xmark"
                }), " ", kF("studio:approvalDeny")]
              })
            }), null !== SF.manualOverride && (0, YF.jsx)(oF.h, {
              tooltipInner: (0, YF.jsx)("div", {
                children: kF("studio:approvalClearOverrideTooltip")
              }),
              children: (0, YF.jsxs)(sF.e, {
                className: "ApprovalInfoPopupActionButton",
                onClick: () => {
                  eF(null)
                },
                disabled: pF,
                children: [(0, YF.jsx)(rF.b, {
                  name: "arrows-rotate"
                }), " ", kF("studio:approvalClearOverride")]
              })
            })]
          })]
        })]
      })
    }
  },
  8310: (FF, cF, IF) => {
    IF.d(cF, {
      c: () => iF,
      d: () => uF
    });
    var KF = IF(450),
      sF = IF(1393);
    const AF = {
      manuallyApproved: "studio:approvalStatusManuallyApproved",
      manuallyAndAutoApproved: "studio:approvalStatusManuallyAndAutoApproved",
      manuallyDenied: "studio:approvalStatusManuallyDenied",
      autoApproved: "studio:approvalStatusAutoApproved",
      notApproved: "studio:approvalStatusNotApproved",
      notIndexed: "studio:approvalStatusNotIndexed"
    };

    function uF() {
      const {
        t: FF,
        selectedLanguage: cF
      } = (0, sF.F)();
      return {
        statusText: cF => FF(AF[cF]),
        rowText: IF => {
          const AF = (FF, IF) => (0, KF.pb)((0, sF.n)(cF.code, FF), 0, IF),
            uF = (cF, IF) => null === IF ? cF : FF("studio:approvalWithMinDays", {
              value: cF,
              days: IF
            });
          switch (IF.kind) {
            case "ownerAccountAge": {
              const cF = IF.ownerIsLoggedIn ? "studio:approvalAccountAgeLoggedIn" : "studio:approvalAccountAgeNotLoggedIn";
              return {
                label: FF("studio:approvalAccountAgeLabel"),
                value: uF(FF(cF, {
                  age: AF(cF, IF.accountAgeMs)
                }), IF.minAccountAgeDays)
              }
            }
            case "sinceUnbannedOrUnmuted":
              return {
                label: FF("studio:approvalSinceUnbannedLabel"), value: uF(AF("studio:approvalSinceUnbannedLabel", IF.sinceMs), IF.minDays)
              };
            case "reportHold": {
              const {
                detail: cF
              } = IF;
              if (null === cF) return {
                label: FF("studio:approvalUnderInvestigation"),
                value: null
              };
              const KF = cF.weightedReporters.toFixed(1),
                sF = cF.threshold.toFixed(1),
                uF = FF("studio:approvalReportHoldLabel", {
                  hours: cF.windowHours
                });
              if (null === cF.heldUntil) return {
                label: uF,
                value: FF("studio:approvalReportHoldValue", {
                  weightedReporters: KF,
                  threshold: sF
                })
              };
              const iF = "studio:approvalReportHoldValueHeld";
              return {
                label: uF,
                value: FF(iF, {
                  weightedReporters: KF,
                  threshold: sF,
                  time: AF(iF, cF.heldUntil - Date.now())
                })
              }
            }
          }
        }
      }
    }

    function iF(FF) {
      return null === FF.manualOverride && FF.rows.some((FF => "reportHold" === FF.kind && !FF.passed))
    }
  },
  36549: (FF, cF, IF) => {
    IF.d(cF, {
      d: () => AF
    });
    var KF = IF(83),
      sF = IF(5212);

    function AF() {
      const [FF, cF] = (0, KF.useState)(!1);
      return (0, KF.useLayoutEffect)((() => {
        let FF = !0;
        return (0, sF.g)().then((() => {
          FF && cF(!0)
        })), () => {
          FF = !1
        }
      }), []), FF
    }
  },
  10951: (FF, cF, IF) => {
    IF.d(cF, {
      d: () => BF,
      e: () => JF
    });
    var KF = IF(727),
      sF = IF(879),
      AF = IF(759),
      uF = IF(1277),
      iF = IF(432),
      bF = IF(2300),
      oF = IF(3671),
      rF = IF(1756),
      GF = IF(1590),
      kF = IF(1322),
      QF = IF(10942),
      YF = IF(1775),
      zF = IF(1800);

    function BF(FF, cF) {
      const IF = !0 === cF.debugResult.gameRefused,
        AF = IF || cF.code === KF.j.REQUEST_TO_MATCHMAKING ? (0, QF.k)(cF.message) : null;
      if (null !== AF) return RF(FF, FF((0, QF.r)(AF)), FF(QF.o[AF])), !0;
      if (IF) return async function(FF) {
        const {
          gameNameWithVariation: cF,
          lobbyName: IF,
          shownLobbyName: KF
        } = bF.gameBridge.latest("connectedGame"), sF = "classic" === cF && (0, iF.D)(IF) ? KF : await (0, oF.i)(FF, cF, IF);
        return "" !== sF ? FF("general:cantJoinGame", {
          game: sF
        }) : FF("general:cantJoinThisGame")
      }(FF).then((IF => {
        RF(FF, IF, cF.message)
      })), !0;
      const {
        joinFailure: uF
      } = cF.debugResult, rF = "refused" === (null === uF || void 0 === uF ? void 0 : uF.at) ? uF.code : null;
      return rF === sF.c.reviewLobbyEmpty.code ? (RF(FF, FF("general:cantJoinThisGame"), sF.c.reviewLobbyEmpty.text), !0) : rF === sF.c.schematicNotPublished.code ? (async function(FF, cF) {
        const IF = SF(),
          KF = await tF(IF);
        if (null === KF || KF.gamePublished || !await async function(FF) {
            const cF = await kF.userContextManager.getCurrentUserContext();
            return !cF.playerHasRank("developer") || cF.getPlayerName() === FF.owner.name
          }(KF)) return void RF(FF, FF("general:cantJoinThisGame"), cF);
        await VF(FF, "rocket-launch", FF("studio:gameNotPublishedTitle", {
          game: KF.name
        }), FF("studio:publishInStudio"), IF)
      }(FF, cF.message), !0) : (rF === sF.c.schematicBanned.code || rF === sF.c.customGameTakenDown.code) && (tF(SF()).then((cF => {
        JF(FF, cF)
      })), !0)
    }

    function JF(FF, cF) {
      !0 !== (null === cF || void 0 === cF ? void 0 : cF.takenDown) ? RF(FF, FF("general:cantJoinThisGame"), sF.c.customGameTakenDown.text) : VF(FF, "lock", FF("studio:gameTakenDownTitle", {
        game: cF.name
      }), FF("studio:viewInStudio"), cF.schematicId)
    }

    function SF() {
      return (0, AF.q)(bF.gameBridge.latest("connectedGame").gameNameWithVariation)
    }
    async function VF(FF, cF, IF, KF, sF) {
      !0 === await GF.NotificationProvider.showPromptPopup({
        icon: cF,
        title: IF,
        confirmText: KF,
        cancelText: FF("general:cancel")
      }).getResult() && (0, YF.navigatePreserveSearch)((0, zF.t)((0, uF.e)(sF), "manage"))
    }
    async function tF(FF) {
      try {
        return await rF.d.getGame(await kF.userContextManager.getCurrentUserContext(), FF, !0)
      } catch (cF) {
        return (0, rF.g)(cF) || console.error(`Failed to get game ${FF}`, cF), null
      }
    }

    function RF(FF, cF, IF) {
      GF.NotificationProvider.showPromptPopup({
        icon: "lock",
        title: cF,
        subtitle: IF,
        confirmText: FF("general:ok"),
        cancelText: ""
      })
    }
  },
  10942: (FF, cF, IF) => {
    IF.d(cF, {
      e: () => AF,
      h: () => bF,
      i: () => uF,
      j: () => rF,
      k: () => GF,
      o: () => QF,
      r: () => kF
    });
    var KF = IF(879),
      sF = IF(5949);

    function AF(FF) {
      return uF(FF) === KF.c.gameOrPluginOnPlayerAuthRejected.code
    }

    function uF(FF) {
      return "object" === typeof FF && null !== FF ? FF.code : void 0
    }
    const iF = new Set([KF.c.failedConnectionArgs.code, KF.c.failedConnectionArgs2.code, KF.c.failedConnectionArgs4.code, KF.c.failedConnectionArgs5.code]);

    function bF(FF) {
      return "refused" === (null === FF || void 0 === FF ? void 0 : FF.at) && iF.has(FF.code)
    }
    let oF = 0;

    function rF() {
      return oF++, 1 === oF ? "general:joinNotVerified" : "general:joinNotVerifiedAgain"
    }

    function GF(FF) {
      var cF;
      return null !== (cF = Object.keys(sF.c).find((cF => sF.c[cF] === FF))) && void 0 !== cF ? cF : null
    }

    function kF(FF) {
      return "notWhitelisted" === FF ? "customLobby:cantJoinNotWhitelistedTitle" : "customLobby:cantJoinWorld"
    }
    const QF = {
      private: "customLobby:cantJoinPrivate",
      notWhitelisted: "customLobby:cantJoinNotWhitelisted",
      banned: "customLobby:cantJoinBanned",
      adminLocked: "customLobby:cantJoinAdminLocked"
    }
  },
  39207: (FF, cF, IF) => {
    IF.d(cF, {
      d: () => sF,
      g: () => KF
    });
    const KF = "skyblockSkills",
      sF = "skills_test_gym"
  }
};
Object.freeze(modules);
for (const FF in modules) Object.freeze(modules[FF]);