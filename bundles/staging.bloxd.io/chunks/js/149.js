export const id = 149;
export const ids = [149];
export const modules = {
  40185: (NN, nN, eN) => {
    eN.r(nN), eN.d(nN, {
      default: () => xn
    });
    var tN = eN(435),
      ON = eN(4788),
      VN = eN(4752),
      uN = eN(4808),
      KN = eN(6051),
      HN = eN(1441),
      FN = eN(40),
      fN = eN(2152),
      rN = eN(1676),
      dN = eN(1797),
      LN = eN(1354),
      BN = eN.n(LN),
      jN = eN(2092),
      TN = eN(77),
      hN = eN(99),
      RN = eN(2859),
      XN = eN(138),
      YN = eN(1973),
      gN = eN(1373),
      JN = eN(5881),
      iN = eN(6529),
      wN = eN(4321),
      ZN = eN(2386),
      bN = eN(6030),
      GN = eN(2165),
      sN = eN(1862),
      cN = eN(4635),
      oN = eN(3796),
      yN = eN(1811),
      CN = eN(4551),
      MN = eN(4695),
      DN = eN(1521);
    const pN = 15e3,
      vN = 2500;

    function IN(NN) {
      var nN;
      let {
        eventName: eN,
        children: tN
      } = NN;
      const {
        t: ON
      } = (0, HN.D)(), VN = GN.g[eN], [uN, KN] = (0, TN.useState)((() => Date.now() >= VN.endsAt.getTime())), [FN, fN] = (0, TN.useState)("overall"), rN = function(NN, nN) {
        const {
          userContext: eN,
          isUserContextUpdating: tN
        } = (0, gN.b)(), ON = `${NN}:${nN}`, [VN, uN] = (0, TN.useState)({
          requestKey: ON,
          leaderboard: {
            status: "loading"
          }
        });
        return (0, TN.useEffect)((() => {
          if (tN) return;
          let VN, KN = !1;
          const HN = async () => {
            if ("visible" === document.visibilityState) try {
              const tN = await sN.d.getGameEventLeaderboard(eN, {
                event: NN,
                scope: nN
              });
              KN || uN({
                requestKey: ON,
                leaderboard: {
                  status: "loaded",
                  leaderboard: tN
                }
              })
            } catch {
              KN || uN((NN => NN.requestKey === ON && "loaded" === NN.leaderboard.status ? NN : {
                requestKey: ON,
                leaderboard: {
                  status: "unavailable"
                }
              }))
            }
            KN || (VN = setTimeout(HN, pN))
          };
          return HN(), () => {
            KN = !0, clearTimeout(VN)
          }
        }), [NN, nN, ON, eN, tN]), VN.requestKey === ON ? VN.leaderboard : {
          status: "loading"
        }
      }(eN, FN), dN = function(NN) {
        const nN = (0, TN.useRef)(null),
          eN = (0, TN.useRef)(0),
          tN = (0, TN.useRef)(),
          [ON, VN] = (0, TN.useState)({});
        return (0, TN.useEffect)((() => {
          const ON = null === NN || void 0 === NN ? void 0 : NN.entries;
          if (!ON) return;
          const uN = new Map(ON.map((NN => [NN.player.name, NN.value]))),
            KN = nN.current;
          if (nN.current = uN, null === KN) return;
          const HN = {};
          for (const [NN, nN] of uN) {
            const tN = KN.get(NN);
            void 0 !== tN && nN > tN && (HN[NN] = {
              amount: nN - tN,
              key: eN.current++
            })
          }
          0 !== Object.keys(HN).length && (VN(HN), clearTimeout(tN.current), tN.current = setTimeout((() => {
            VN({})
          }), vN))
        }), [NN]), (0, TN.useEffect)((() => () => {
          clearTimeout(tN.current)
        }), []), ON
      }("loaded" === rN.status ? rN.leaderboard : null), LN = function(NN) {
        const [nN, eN] = (0, TN.useState)(null), tN = "loaded" === NN.status ? NN.leaderboard.goalProgress : void 0;
        return (0, TN.useEffect)((() => {
          tN && eN(tN)
        }), [tN]), nN
      }(rN), jN = oN.d[`profileEffect_${VN.prizePack}`], hN = jN ? null : (0, cN.d)(VN.prizePack);
      if (uN) return null;
      const RN = "loaded" === rN.status ? rN.leaderboard : null,
        XN = null !== (nN = null === RN || void 0 === RN ? void 0 : RN.entries) && void 0 !== nN ? nN : null,
        YN = null !== RN && void 0 !== RN && RN.own && null !== XN && !XN.some((NN => NN.isOwn)) ? RN.own : null;
      return (0, DN.jsx)("section", {
        className: "GameEventPanel AnimFadeIn",
        children: (0, DN.jsxs)("div", {
          className: "GameEventPanelCard",
          children: [(0, DN.jsxs)("div", {
            className: "GameEventPanelInfo",
            children: [(0, DN.jsxs)("div", {
              className: "GameEventPanelStatus",
              children: [(0, DN.jsxs)("span", {
                className: "GameEventPanelLive",
                children: [(0, DN.jsx)("span", {
                  className: "GameEventPanelLiveDot"
                }), ON("gameEvents:live")]
              }), (0, DN.jsxs)("span", {
                className: "GameEventPanelEndsIn",
                children: [ON("gameEvents:endsIn"), (0, DN.jsx)(wN.b, {
                  toTime: VN.endsAt,
                  onReachEndOfCountdown: () => {
                    KN(!0)
                  }
                })]
              })]
            }), (0, DN.jsx)("h2", {
              className: "GameEventPanelTitle",
              children: ON(VN.titleKey)
            }), (0, DN.jsxs)("div", {
              className: "GameEventPanelPrize",
              children: [(0, DN.jsxs)("div", {
                className: "GameEventPanelPrizeSummary",
                children: [(jN || hN) && (0, DN.jsxs)("div", {
                  className: "GameEventPanelPrizePreview",
                  children: [jN && (0, DN.jsx)(jN, {}), hN && (0, DN.jsx)("img", {
                    className: "GameEventPanelPrizeImage",
                    src: hN,
                    alt: ""
                  })]
                }), (0, DN.jsxs)("div", {
                  className: "GameEventPanelPrizeText",
                  children: [(0, DN.jsx)("div", {
                    className: "GameEventPanelPrizeLabel",
                    children: ON("gameEvents:prize")
                  }), (0, DN.jsx)("div", {
                    className: "GameEventPanelPrizeName",
                    children: ON(VN.prizeNameKey)
                  })]
                })]
              }), (0, DN.jsx)(SN, {
                event: VN,
                progress: LN
              })]
            })]
          }), (0, DN.jsxs)("div", {
            className: "GameEventPanelLeaderboard",
            children: [(0, DN.jsxs)("div", {
              className: "GameEventPanelLeaderboardHeader",
              children: [(0, DN.jsx)("h3", {
                className: "GameEventPanelLeaderboardTitle",
                children: ON(VN.leaderboard.titleKey)
              }), (0, DN.jsx)(MN.b, {
                ariaLabel: ON("gameEvents:leaderboardScope"),
                options: GN.c.map((NN => ({
                  value: NN,
                  label: ON(`gameEvents:${NN}Scope`)
                }))),
                value: FN,
                onChange: fN
              })]
            }), "loading" === rN.status && (0, DN.jsx)("div", {
              className: "GameEventPanelLeaderboardLoader AnimFadeIn",
              children: (0, DN.jsx)(yN.c, {})
            }), ("unavailable" === rN.status || "loaded" === rN.status && null === XN) && (0, DN.jsx)("div", {
              className: "GameEventPanelLeaderboardMessage",
              children: ON("gameEvents:leaderboardUnavailable")
            }), null !== XN && 0 === XN.length && (0, DN.jsx)("div", {
              className: "GameEventPanelLeaderboardMessage",
              children: ON("friends" === FN ? "gameEvents:friendsLeaderboardEmpty" : "gameEvents:leaderboardEmpty")
            }), null !== XN && XN.length > 0 && (0, DN.jsx)("ol", {
              className: "GameEventPanelRows",
              children: XN.map((NN => {
                const nN = dN[NN.player.name];
                return (0, DN.jsxs)("li", {
                  className: BN()("GameEventPanelRow", {
                    GameEventPanelRowOwn: NN.isOwn,
                    GameEventPanelRowTop: NN.rank <= 3
                  }),
                  children: [(0, DN.jsxs)("span", {
                    className: "GameEventPanelRank",
                    children: ["#", NN.rank]
                  }), (0, DN.jsx)("div", {
                    className: "GameEventPanelPlayer",
                    children: (0, DN.jsx)(CN.c, {
                      playerSocialPreview: {
                        ...NN.player,
                        location: {
                          status: "offline"
                        }
                      },
                      showLocation: !1
                    })
                  }), void 0 !== nN && (0, DN.jsxs)("span", {
                    className: "GameEventPanelGain",
                    children: ["+", nN.amount.toLocaleString()]
                  }, nN.key), (0, DN.jsx)("span", {
                    className: "GameEventPanelScore",
                    children: NN.value.toLocaleString()
                  })]
                }, NN.player.name)
              }))
            }), YN && (0, DN.jsxs)("div", {
              className: "GameEventPanelRow GameEventPanelRowOwn GameEventPanelOwnRow",
              children: [(0, DN.jsxs)("span", {
                className: "GameEventPanelRank",
                children: ["#", YN.rank.toLocaleString()]
              }), (0, DN.jsx)("span", {
                className: "GameEventPanelPlayer",
                children: ON("gameEvents:yourPlace")
              }), (0, DN.jsx)("span", {
                className: "GameEventPanelScore",
                children: YN.value.toLocaleString()
              })]
            })]
          }), tN]
        })
      })
    }

    function SN(NN) {
      let {
        event: nN,
        progress: eN
      } = NN;
      const {
        t: tN
      } = (0, HN.D)(), ON = null !== eN && nN.prizeGoals.some(((NN, nN) => eN[nN] >= NN.target));
      let VN = 1 === nN.prizeGoals.length ? "gameEvents:goalHeading" : "gameEvents:goalsHeading";
      return ON && (VN = "gameEvents:prizeEarned"), (0, DN.jsxs)("div", {
        className: "GameEventPanelGoals",
        children: [(0, DN.jsx)("div", {
          className: "GameEventPanelGoalsHeading",
          children: tN(VN)
        }), (0, DN.jsx)("div", {
          className: "GameEventPanelGoalRow",
          children: nN.prizeGoals.map(((NN, nN) => {
            const ON = null === eN ? null : Math.min(eN[nN], NN.target);
            return (0, DN.jsxs)(TN.Fragment, {
              children: [nN > 0 && (0, DN.jsx)("div", {
                className: "GameEventPanelGoalsOr",
                children: tN("gameEvents:goalsOr")
              }), (0, DN.jsxs)("div", {
                className: BN()("GameEventPanelGoal", {
                  GameEventPanelGoalDone: ON === NN.target
                }),
                children: [(0, DN.jsx)("span", {
                  className: "GameEventPanelGoalLabel",
                  children: tN(NN.labelKey)
                }), (0, DN.jsxs)("div", {
                  className: "GameEventPanelGoalBar",
                  children: [(0, DN.jsx)("div", {
                    className: "GameEventPanelGoalBarFill",
                    style: {
                      width: (null !== ON && void 0 !== ON ? ON : 0) / NN.target * 100 + "%"
                    }
                  }), null !== ON && (0, DN.jsxs)("span", {
                    className: "GameEventPanelGoalCount",
                    children: [ON.toLocaleString(), " / ", NN.target.toLocaleString()]
                  })]
                })]
              })]
            }, NN.board)
          }))
        })]
      })
    }
    var kN = eN(1906),
      UN = eN(1955),
      QN = eN(1340),
      lN = eN(1248),
      xN = eN(6017);

    function aN(NN) {
      let {
        gameNameWithVariation: nN
      } = NN;
      const eN = (0, kN.G)(nN),
        [tN, ON] = (0, TN.useState)(null);
      if ((0, TN.useEffect)((() => {
          if (!eN) return;
          let NN = !0;
          return (0, UN.m)(eN).then((nN => {
            NN && ON(nN)
          })).catch((NN => {
            console.error(`Failed to load the page copy for ${eN.name}`, NN)
          })), () => {
            NN = !1
          }
        }), [eN]), !eN || !tN || tN.name !== eN.name) return null;
      const VN = (0, UN.i)(tN),
        uN = new Set((0, QN.c)((0, lN.h)()).map((NN => (0, kN.y)(NN)))),
        KN = tN.similarGames.filter((NN => uN.has((0, kN.y)(NN))));
      return (0, DN.jsx)("div", {
        className: "GamePageContent",
        children: (0, DN.jsxs)("div", {
          className: "GamePageContentColumns",
          children: [(0, DN.jsxs)("section", {
            className: "GamePageContentSection",
            children: [(0, DN.jsx)("h2", {
              children: VN.whatIs
            }), tN.whatIs.map((NN => (0, DN.jsx)("p", {
              children: NN
            }, NN)))]
          }), (0, DN.jsxs)("section", {
            className: "GamePageContentSection",
            children: [(0, DN.jsx)("h2", {
              children: VN.howToPlay
            }), tN.howToPlay.map((NN => (0, DN.jsx)("p", {
              children: NN
            }, NN)))]
          }), (0, DN.jsxs)("section", {
            className: "GamePageContentSection",
            children: [(0, DN.jsx)("h2", {
              children: VN.features
            }), (0, DN.jsx)("ul", {
              children: tN.features.map((NN => (0, DN.jsx)("li", {
                children: NN
              }, NN)))
            })]
          }), (0, DN.jsxs)("aside", {
            className: "GamePageContentSection",
            children: [(0, DN.jsx)("h2", {
              children: VN.tips
            }), (0, DN.jsx)("ul", {
              children: tN.tips.map((NN => (0, DN.jsx)("li", {
                children: NN
              }, NN)))
            })]
          }), (0, DN.jsxs)("section", {
            className: "GamePageContentSection GamePageContentFaq",
            children: [(0, DN.jsx)("h2", {
              children: VN.faq
            }), tN.faq.map((NN => {
              let {
                question: nN,
                answer: eN
              } = NN;
              return (0, DN.jsxs)("div", {
                className: "GamePageContentFaqItem",
                children: [(0, DN.jsx)("h3", {
                  children: nN
                }), (0, DN.jsx)("p", {
                  children: eN
                })]
              }, nN)
            }))]
          }), KN.length > 0 && (0, DN.jsxs)("nav", {
            className: "GamePageContentSection GamePageContentSimilarGamesSection",
            children: [(0, DN.jsx)("h2", {
              children: VN.similarGames
            }), (0, DN.jsx)("ul", {
              className: "GamePageContentSimilarGames",
              children: KN.map((NN => (0, DN.jsx)("li", {
                children: (0, DN.jsx)(xN.f, {
                  source: {
                    type: "game",
                    gameNameWithVariation: NN
                  },
                  entrySource: "other",
                  gameWidth: "100%",
                  useLongRatio: !0
                })
              }, NN)))
            })]
          })]
        })
      })
    }
    var PN = eN(1709),
      EN = eN(125),
      mN = eN(1375),
      WN = eN(37502),
      zN = eN(2045),
      qN = eN(1886),
      AN = eN(1875),
      Nn = eN(1964),
      nn = eN(1823),
      en = eN(1666),
      tn = eN(2828),
      On = eN(766),
      Vn = eN(757),
      un = eN(448),
      Kn = eN(1329),
      Hn = eN(1903),
      Fn = eN(4364),
      fn = eN(21),
      rn = eN(4208),
      dn = eN(143),
      Ln = eN(4192),
      Bn = eN(423),
      jn = eN(8976),
      Tn = eN(2757);

    function hn(NN) {
      let {
        preview: nN,
        isBroken: eN
      } = NN;
      const tN = null === nN ? null : (0, VN.i)(nN, "small"),
        uN = (0, ON.g)(null !== tN && void 0 !== tN ? tN : VN.u);
      return null === nN ? (0, DN.jsx)("div", {
        className: BN()("FeaturedGamesPopupSlotThumbnail FeaturedGamesPopupSlotThumbnailEmpty", {
          FeaturedGamesPopupSlotThumbnailBroken: eN
        }),
        children: (0, DN.jsx)(PN.d, {
          name: eN ? "triangle-exclamation" : "star"
        })
      }) : (0, DN.jsx)("div", {
        className: BN()("FeaturedGamesPopupSlotThumbnail", KN.h),
        style: (0, KN.f)(uN),
        role: "img",
        "aria-label": nN.name,
        children: (0, DN.jsx)(KN.b, {
          image: uN
        })
      })
    }

    function Rn(NN) {
      let {
        schematicId: nN,
        gameName: eN
      } = NN;
      const {
        userContext: ON
      } = (0, gN.b)(), VN = (0, Tn.e)(), [uN, KN] = (0, TN.useState)(null), [HN, FN] = (0, TN.useState)(null), [fN, rN] = (0, TN.useState)(!1), LN = (0, TN.useCallback)((() => {
        FN(null), sN.d.getFeaturedGames(ON).then((NN => {
          VN.current && KN(NN.slots)
        })).catch((NN => {
          console.error("Failed to get featured games", NN), VN.current && FN("Failed to load featured games")
        }))
      }), [ON, VN]);
      (0, TN.useEffect)((() => {
        LN()
      }), [LN]);
      const BN = (NN, nN) => {
        fN || (rN(!0), sN.d.setFeaturedGame(ON, NN, nN).then((() => {
          VN.current && LN()
        })).catch((NN => {
          console.error("Failed to set featured game", NN), VN.current && FN("Failed to update the featured slot")
        })).finally((() => {
          VN.current && rN(!1)
        })))
      };
      return (0, DN.jsxs)("div", {
        className: "FeaturedGamesPopupBody",
        children: [(0, DN.jsx)("h1", {
          className: "FeaturedGamesPopupTitle",
          children: "Featured Games"
        }), !uN && !HN && (0, DN.jsx)("div", {
          className: "FeaturedGamesPopupLoader",
          children: (0, DN.jsx)(yN.c, {})
        }), HN && (0, DN.jsx)("div", {
          className: "FeaturedGamesPopupError",
          children: HN
        }), uN && (0, DN.jsxs)(DN.Fragment, {
          children: [(0, DN.jsx)("div", {
            className: "FeaturedGamesPopupSlots",
            children: uN.map((NN => {
              const eN = NN.schematicId === nN,
                ON = null === NN.schematicId,
                {
                  categoryGroup: VN
                } = tN.O[NN.slotId];
              return (0, DN.jsxs)("div", {
                className: "FeaturedGamesPopupSlot",
                children: [(0, DN.jsx)(hn, {
                  preview: NN.preview,
                  isBroken: !ON
                }), (0, DN.jsxs)("div", {
                  className: "FeaturedGamesPopupSlotText",
                  children: [(0, DN.jsxs)("div", {
                    className: "FeaturedGamesPopupSlotLabel",
                    children: [(0, tN.ob)(VN), " \xb7 position", " ", (0, tN.R)(NN.slotId, tN.Ub) + 1, " of", " ", (0, tN.Sb)(VN, tN.Ub)]
                  }), ON && (0, DN.jsx)("div", {
                    className: "FeaturedGamesPopupSlotEmpty",
                    children: "Empty"
                  }), !ON && null !== NN.preview && (0, DN.jsx)("div", {
                    className: "FeaturedGamesPopupSlotGame",
                    children: NN.preview.name
                  }), !ON && null === NN.preview && (0, DN.jsxs)("div", {
                    className: "FeaturedGamesPopupSlotMissing",
                    children: [(0, DN.jsx)(PN.d, {
                      name: "triangle-exclamation"
                    }), " Pinned game is no longer published"]
                  })]
                }), (0, DN.jsxs)("div", {
                  className: "FeaturedGamesPopupSlotActions",
                  children: [ON && (0, DN.jsxs)(dN.t, {
                    className: "FeaturedGamesPopupSlotButton",
                    onClick: () => {
                      BN(NN.slotId, nN)
                    },
                    disabled: fN,
                    children: [(0, DN.jsx)(PN.d, {
                      name: "star"
                    }), " Feature here"]
                  }), !ON && !eN && (0, DN.jsxs)(dN.bb, {
                    className: "FeaturedGamesPopupSlotButton",
                    onClick: () => {
                      BN(NN.slotId, nN)
                    },
                    disabled: fN,
                    children: [(0, DN.jsx)(PN.d, {
                      name: "star"
                    }), " Replace"]
                  }), !ON && (0, DN.jsxs)(dN.T, {
                    className: "FeaturedGamesPopupSlotButton",
                    onClick: () => {
                      BN(NN.slotId, null)
                    },
                    disabled: fN,
                    children: [(0, DN.jsx)(PN.d, {
                      name: "xmark"
                    }), " Clear"]
                  })]
                })]
              }, NN.slotId)
            }))
          }), (0, DN.jsx)("p", {
            className: "FeaturedGamesPopupHint",
            children: "A game leaves its slot once it ranks higher on its own."
          })]
        })]
      })
    }
    var Xn = eN(6752),
      Yn = eN(6563),
      gn = eN(5911);
    const Jn = 8,
      wn = 12;

    function Zn(NN) {
      let {
        customLobbies: nN,
        favouriteLobbies: eN,
        toggleLikeLobby: tN,
        showReport: ON
      } = NN;
      const [VN, uN] = (0, TN.useState)(Jn);
      return (0, TN.useEffect)((() => {
        if (VN >= nN.length) return;
        let NN = !0;
        return (0, gn.d)().then((() => {
          NN && uN(VN + wn)
        })), () => {
          NN = !1
        }
      }), [VN, nN.length]), (0, DN.jsx)(DN.Fragment, {
        children: nN.slice(0, VN).map((NN => (0, DN.jsx)(Yn.f, {
          customLobby: NN,
          favouriteLobbies: eN,
          toggleLikeLobby: tN,
          showReport: ON
        }, NN.name)))
      })
    }
    var bn = eN(6565),
      Gn = eN(6574),
      sn = eN(6548),
      cn = eN(6088),
      yn = eN(6705),
      Cn = eN(2854),
      Mn = eN(2015);
    var Dn = eN(11794);
    var pn = eN(401);
    const vn = {
      skyblock: [eN(40189).c]
    };
    var In = eN(742);
    const Sn = {
      listedVariations: null,
      backgroundImage: VN.u,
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

    function kn(NN, nN) {
      const eN = dn.f[NN.schematicId];
      return {
        listedVariations: [],
        backgroundImage: (0, VN.i)(NN, "large"),
        badges: [],
        category: NN.gameCategory,
        title: void 0 !== (null === eN || void 0 === eN ? void 0 : eN.title) ? nN(eN.title) : NN.name,
        variationTitle: null,
        description: void 0 !== (null === eN || void 0 === eN ? void 0 : eN.description) ? nN(eN.description) : NN.description,
        ownerSocialPreviewWithoutLocation: "owner" in NN ? NN.owner : null,
        ccu: NN.ccu,
        favourites: NN.favourites,
        isFavourite: null,
        useRejoinLastLobbyButton: "persistWorld" in NN ? NN.persistWorld : null,
        showWorldsInsteadOfCustomLobbies: !1,
        canCreateCustomLobbies: !0,
        countdownInformation: null
      }
    }

    function Un(NN) {
      var nN, eN, tN;
      return null !== (nN = null !== (eN = (0, pn.m)() ? function(NN) {
        for (const [nN, eN] of Object.entries(vn)) {
          const tN = [nN, ...eN.map((NN => (0, un.oc)(nN, NN)))];
          if (tN.includes(NN)) return tN
        }
        return null
      }(NN) : null) && void 0 !== eN ? eN : null === (tN = dn.b[NN]) || void 0 === tN ? void 0 : tN.listedVariations) && void 0 !== nN ? nN : null
    }
    const Qn = (0, Ln.c)() ? (0, TN.lazy)((() => Promise.all([eN.e(287), eN.e(350), eN.e(286), eN.e(297), eN.e(262)]).then((() => eN(55356))))) : null;

    function xn() {
      const {
        gameNameWithVariation: NN
      } = (0, qN.I)();
      if ((0, TN.useEffect)(cn.t, []), NN && (0, On.u)(NN)) return (0, DN.jsx)(an, {
        urlId: NN
      }, NN);
      const nN = NN && (0, Vn.k)(NN) ? NN : "firstParty";
      return (0, DN.jsx)(En, {}, nN)
    }

    function an(NN) {
      let {
        urlId: nN
      } = NN;
      const {
        t: eN
      } = (0, HN.D)(), {
        userContext: tN,
        isUserContextUpdating: ON
      } = (0, gN.b)(), VN = (0, TN.useMemo)((() => (0, zN.d)(nN)), [nN]);
      (0, TN.useMemo)((() => {
        if (null === VN) return;
        const NN = mN.userContextManager.peekCurrentUserContext();
        (null !== NN ? sN.d.getGame(NN, VN.schematicId) : mN.userContextManager.getCurrentUserContext().then((NN => sN.d.getGame(NN, VN.schematicId)))).catch((NN => {
          null === (0, sN.l)(NN) && console.error(`Failed to get the custom game ${VN.schematicId}`, NN), (0, zN.c)(nN)
        }))
      }), [VN, nN]);
      const [uN, KN] = (0, TN.useState)(null), FN = (0, WN.d)();
      (0, TN.useEffect)((() => {
        if (null !== VN || ON) return;
        let NN = !0;
        return sN.d.getGameByUrlId(tN, nN).then((tN => {
          NN && (tN.takenDown ? Pn(eN, tN) : KN({
            urlId: nN,
            game: tN
          }))
        })).catch((tN => {
          const ON = null !== (0, sN.l)(tN);
          ON || console.error(`Failed to find the custom game with urlId ${nN}`, tN), NN && (ON ? Pn(eN, null) : (0, AN.navigateToHomePage)())
        })), () => {
          NN = !1
        }
      }), [nN, VN, ON, tN, eN]);
      const fN = null !== VN && void 0 !== VN ? VN : (null === uN || void 0 === uN ? void 0 : uN.urlId) === nN ? uN.game : null;
      return null === fN ? (0, DN.jsx)(yN.c, {}) : FN ? (0, DN.jsx)(En, {
        gameNameWithVariation: (0, Vn.v)(fN.schematicId),
        knownCustomGame: fN
      }, fN.schematicId) : null
    }

    function Pn(NN, nN) {
      (0, AN.navigateToHomePage)(), (0, Dn.f)(NN, nN)
    }

    function En(NN) {
      var nN, eN, uN, LN, GN, cN, oN, yN;
      let {
        gameNameWithVariation: MN,
        knownCustomGame: pN = null
      } = NN;
      const {
        t: vN
      } = (0, HN.D)();
      (0, rn.j)();
      const SN = (0, rn.o)(),
        {
          userContext: UN,
          isUserContextUpdating: QN
        } = (0, gN.b)(),
        lN = (0, sn.g)(),
        xN = (0, AN.useNavigatePreserveSearch)(),
        mN = (0, qN.I)(),
        WN = (0, TN.useMemo)((() => MN ? {
          gameNameWithVariation: MN
        } : mN), [MN, mN]),
        zN = (0, Fn.m)(WN),
        nn = (0, TN.useMemo)((() => {
          const NN = function(NN) {
            var nN, eN;
            const tN = Un(NN);
            if (!tN || 0 === tN.length || tN.includes(NN)) return NN;
            const ON = FN.h.getItem((0, RN.j)(NN));
            if (ON && tN.includes(ON)) return ON;
            return null !== (nN = null === (eN = dn.b[NN]) || void 0 === eN ? void 0 : eN.defaultListedVariation) && void 0 !== nN ? nN : tN[0]
          }(zN.gameNameWithVariation);
          return NN === zN.gameNameWithVariation ? zN : {
            ...zN,
            gameNameWithVariation: NN
          }
        }), [zN]);
      (0, TN.useEffect)((() => {
        const NN = zN.gameNameWithVariation;
        nn.gameNameWithVariation !== NN && NN !== (0, un.sc)(NN) && xN((0, kN.z)(nn.gameNameWithVariation), {
          replace: !0
        })
      }), [nn.gameNameWithVariation, zN.gameNameWithVariation, xN]);
      const On = (0, Cn.m)({
        kind: "play",
        gameNameWithVariation: nn.gameNameWithVariation,
        lobbyName: null
      });
      var Ln;
      Ln = zN.gameNameWithVariation, (0, TN.useEffect)((() => (Mn.d.setViewingGame(Ln), () => {
        Mn.d.setViewingGame(null)
      })), [Ln]);
      const [Tn, hn] = (0, TN.useState)(""), gn = TN.useRef(null), [Jn, wn] = (0, TN.useState)(), cn = (0, Vn.k)(nn.gameNameWithVariation), Dn = (0, TN.useMemo)((() => cn ? null : function(NN, nN, eN) {
        var tN, ON;
        const uN = dn.b[NN];
        return (0, In.G)(uN) ? null : {
          listedVariations: Un(NN),
          backgroundImage: (0, VN.p)(NN, (0, VN.e)(uN)),
          badges: (0, fN.filterBadges)(uN.badges),
          category: uN.type,
          title: eN(uN.title),
          variationTitle: uN.variationTitle ? eN(uN.variationTitle) : null,
          description: eN(uN.description),
          ownerSocialPreviewWithoutLocation: null,
          ccu: null !== nN ? null !== (tN = nN[NN]) && void 0 !== tN ? tN : 0 : null,
          favourites: null,
          isFavourite: null,
          useRejoinLastLobbyButton: uN.useRejoinLastLobbyButton,
          showWorldsInsteadOfCustomLobbies: uN.showWorldsInsteadOfCustomLobbies,
          canCreateCustomLobbies: null === (ON = uN.canCreateCustomLobbies) || void 0 === ON || ON,
          countdownInformation: (0, RN.h)(NN)
        }
      }(nn.gameNameWithVariation, SN, vN)), [cn, nn.gameNameWithVariation, SN, vN]), [pn, vn] = (0, TN.useState)(!1), [xn, an] = (0, TN.useState)(null), [En, Wn] = (0, TN.useState)((() => pN ? kn(pN, vN) : Sn)), zn = null !== Dn && void 0 !== Dn ? Dn : En, [qn] = (0, TN.useState)(zn === Sn), An = (0, ON.g)(zn.backgroundImage, {
        keepPrevious: !0,
        decode: !0
      }), {
        recentlyPlayedPublicLobbies: Ne,
        recentlyPlayedCustomLobbies: ne
      } = (0, TN.useMemo)((() => function(NN, nN, eN, tN) {
        var ON;
        const VN = NN => {
            const eN = (0, Vn.o)(NN),
              tN = nN.find((nN => "custom" === nN.type ? nN.schematicId === eN : nN.gameNameWithVariation === NN));
            return tN ? [...tN.recentLobbies] : []
          },
          uN = (0, fN.getRecentGameNameWithVariationLobbiesKey)(NN),
          KN = null !== (ON = FN.h.getItem(uN)) && void 0 !== ON ? ON : [],
          HN = [...VN(NN), ...KN],
          rN = [];
        for (const FN of HN)(0, Bn.E)(FN) && !rN.includes(FN) && rN.push(FN);
        let dN = HN;
        if (eN) {
          const NN = VN("classic_worlds"),
            nN = HN.filter((nN => !NN.includes(nN)));
          dN = [...NN, ...nN]
        }
        const LN = [],
          BN = !1 === tN ? [] : dN;
        for (const FN of BN)(0, Bn.E)(FN) || LN.includes(FN) || LN.push(FN);
        return {
          recentlyPlayedPublicLobbies: rN,
          recentlyPlayedCustomLobbies: LN
        }
      }(nn.gameNameWithVariation, lN, zn.showWorldsInsteadOfCustomLobbies, zn.canCreateCustomLobbies)), [nn.gameNameWithVariation, lN, zn.showWorldsInsteadOfCustomLobbies, zn.canCreateCustomLobbies]), [ee, te] = (0, TN.useState)(!0), [Oe, Ve] = (0, TN.useState)([]), [ue, Ke] = (0, TN.useState)(null), [He, Fe] = (0, TN.useState)("explore"), fe = (0, TN.useRef)(!1), re = (0, TN.useCallback)((NN => {
        (0, hN.unstable_batchedUpdates)((() => {
          wn(NN), Wn((nN => ({
            ...kn(NN, vN),
            isFavourite: nN.isFavourite
          })))
        }))
      }), [vN]);
      (0, TN.useEffect)((() => {
        null === fn.d.get("gameEntrySource") && (0, fn.o)("gameInformationPageDirect")
      }), []);
      const de = (0, TN.useRef)(null);
      (0, TN.useEffect)((() => {
        const NN = NN => {
            de.current = NN.target instanceof Element ? NN.target.closest("a, button") : null
          },
          nN = NN => {
            "Tab" === NN.key && (de.current = null)
          };
        return document.addEventListener("pointerdown", NN, !0), document.addEventListener("keydown", nN, !0), () => {
          document.removeEventListener("pointerdown", NN, !0), document.removeEventListener("keydown", nN, !0)
        }
      }), []), (0, JN.d)("Enter", (NN => {
        const nN = NN.target instanceof Element ? NN.target : null;
        if (NN.defaultPrevented || null !== nN && void 0 !== nN && nN.closest("input, textarea, select")) return;
        const eN = null === nN || void 0 === nN ? void 0 : nN.closest("a, button");
        eN && eN !== de.current || (NN.preventDefault(), ie())
      })), (0, iN.d)(AN.navigateToHomePage);
      const Le = Ne.length > 0 || ne.length > 0,
        Be = Ne[0],
        je = On.asksLeader || !zn.useRejoinLastLobbyButton || 0 === Ne.length,
        Te = cn && null === zn.ownerSocialPreviewWithoutLocation,
        he = UN.getPlayerName() === (null === Jn || void 0 === Jn || null === (nN = Jn.owner) || void 0 === nN ? void 0 : nN.name),
        Re = null !== (eN = null === (uN = zn.badges.find((NN => "event" === NN.type))) || void 0 === uN ? void 0 : uN.event) && void 0 !== eN ? eN : null,
        Xe = je ? dN.m : dN.f,
        Ye = function(NN, nN, eN, tN) {
          const ON = void 0 === nN || eN ? null : tN("homePage:rejoinLobbyNumber", {
            number: nN
          });
          return NN.length > 0 ? {
            target: NN,
            label: tN("general:join"),
            reserveLabel: ON
          } : {
            target: nN,
            label: null !== ON && void 0 !== ON ? ON : tN("general:join"),
            reserveLabel: null
          }
        }(Tn, Be, !je, vN),
        ge = (0, DN.jsx)(rN.g, {
          tooltipInner: (0, DN.jsx)("div", {
            children: vN("homePage:quickPlayInfo")
          }),
          hoverOnly: !0,
          children: (0, DN.jsx)(Xe, {
            className: "GameInformationButton",
            padDefaultFocus: je,
            showPress: !0,
            disabled: On.requested,
            onClick: () => {
              ie()
            },
            children: (0, DN.jsxs)("div", {
              className: "GameInformationButtonInner",
              children: [je && !On.requested && (0, DN.jsxs)(DN.Fragment, {
                children: [(0, DN.jsx)(PN.d, {
                  name: "play"
                }), " "]
              }), (0, Cn.c)(vN, On, "homePage:quickPlay")]
            })
          })
        });
      (0, TN.useEffect)((() => {
        if (!cn || QN) return;
        let NN = !0;
        const nN = (0, Vn.o)(nn.gameNameWithVariation);
        return sN.d.getGame(UN, nN).then((nN => {
          NN && (nN.takenDown ? an({
            ownGame: nN
          }) : re(nN))
        })).catch((nN => {
          const eN = null !== (0, sN.l)(nN);
          eN || console.error("Failed to get Custom Game information", nN), NN && (eN ? an({
            ownGame: null
          }) : (0, AN.navigateToHomePage)())
        })), sN.d.getFavouriteGames(UN).then((eN => {
          NN && Wn((NN => ({
            ...NN,
            isFavourite: eN.includes(nN)
          })))
        })).catch((nN => {
          console.error("Failed to get favourite games", nN), NN && vn(!0)
        })), () => {
          NN = !1
        }
      }), [cn, QN, nn.gameNameWithVariation, re, UN]), (0, TN.useEffect)((() => {
        null !== xn && Pn(vN, xn.ownGame)
      }), [xn, vN]);
      const Je = !cn && null === Dn;

      function ie(NN) {
        (0, Cn.l)(nn.gameNameWithVariation, null !== NN && void 0 !== NN ? NN : null, "game_page", void 0 !== NN) || function(NN) {
          (0, yn.i)(), xN((0, XN.d)(nn.gameNameWithVariation, NN))
        }(NN)
      }(0, TN.useEffect)((() => {
        Je && (0, AN.navigateToHomePage)()
      }), [Je]), (0, TN.useEffect)((() => {
        if (!1 === zn.canCreateCustomLobbies) return;
        let NN = !0;
        return null !== zn.showWorldsInsteadOfCustomLobbies && !1 === QN && (te(!0), sN.d.getFavouriteLobbies(UN).then((NN => {
          Ke(NN)
        })), sN.d.getOpenCustomLobbies(UN, {
          gameNameWithVariation: zn.showWorldsInsteadOfCustomLobbies ? "classic" : nn.gameNameWithVariation,
          onlyOwnedLobbies: "owned" === He,
          onlyFavouriteLobbies: "favourite" === He
        }).then((nN => {
          NN && (0, hN.unstable_batchedUpdates)((() => {
            Ve(nN), te(!1)
          }))
        })).catch((nN => {
          console.error("Failed to get open custom lobbies", nN), NN && te(!1)
        }))), () => {
          NN = !1
        }
      }), [QN, nn, He, zn.showWorldsInsteadOfCustomLobbies, zn.canCreateCustomLobbies, UN]);
      const we = (0, TN.useCallback)((async NN => {
          try {
            if (!ue) return;
            ue.includes(NN) ? (sN.d.unfavouriteLobby(UN, NN), Ke(ue.filter((nN => nN !== NN)))) : (sN.d.favouriteLobby(UN, NN).catch((NN => {
              console.error("Failed to favourite lobby", NN)
            })), Ke([...ue, NN]))
          } catch (nN) {
            console.error("Failed to like lobby", nN)
          }
        }), [UN, ue]),
        Ze = (null === Jn || void 0 === Jn ? void 0 : Jn.schematicId) === (0, Vn.o)(zN.gameNameWithVariation) ? Jn : null,
        be = Ze && (0, kN.I)(zN.gameNameWithVariation, (NN => vN(NN)), Ze);
      (0, Nn.c)(Ze && (0, kN.z)(zN.gameNameWithVariation, Ze));
      const Ge = EN.featureFlags.canUseCustomLobbies && !0 === zn.canCreateCustomLobbies;
      (0, TN.useEffect)((() => {
        Ge && (0, tn.j)()
      }), [Ge]);
      const se = (0, DN.jsx)("div", {
        className: "GameInformationPageContentAnchor",
        children: (0, DN.jsx)(aN, {
          gameNameWithVariation: nn.gameNameWithVariation
        })
      });
      return (0, DN.jsx)(DN.Fragment, {
        children: (0, DN.jsxs)("article", {
          className: BN()("GameInformation", {
            GameInformationFadeIn: qn,
            GameInformationReleaseCountdown: "releaseCountdown" === (null === (LN = zn.countdownInformation) || void 0 === LN ? void 0 : LN.type)
          }),
          children: [be && (0, DN.jsx)(YN.d, {
            meta: be
          }), (0, DN.jsxs)("div", {
            className: "GameInformationInner",
            children: [(0, DN.jsxs)("div", {
              className: "GameInformationTop",
              children: [(0, DN.jsxs)("div", {
                className: "GameInformationTopBackgroundContainer",
                children: [(0, DN.jsx)("div", {
                  className: "GameInformationTopBackgroundColor"
                }), (0, DN.jsx)("div", {
                  className: BN()("GameInformationTopBackgroundImage", KN.h),
                  style: (0, KN.f)(An),
                  children: (0, DN.jsx)(KN.b, {
                    image: An
                  })
                })]
              }), (0, DN.jsxs)("div", {
                className: "GameInformationTopLeft",
                children: [(0, DN.jsx)(Xn.e, {}), (0, DN.jsxs)("div", {
                  className: "GameInformationTopLeftBody",
                  children: [(0, DN.jsxs)("div", {
                    className: "GameInformationHeader",
                    children: [(0, DN.jsxs)("div", {
                      className: BN()("GameInformationHeaderTagList", {
                        GameInformationHeaderTagListPending: Te
                      }),
                      children: [zn.badges.map((NN => (0, DN.jsx)("div", {
                        className: `GameInformationHeaderTag AnimFadeInScaleUp ${NN.type}`,
                        children: (0, DN.jsx)(bN.b, {
                          badge: NN
                        })
                      }, NN.type))), cn && (0, DN.jsx)("div", {
                        className: "GameInformationHeaderTag playerCrafted AnimFadeInScaleUp",
                        children: (0, DN.jsx)(ZN.b, {
                          text: (0, tN.gb)({
                            type: "playerCrafted"
                          })
                        })
                      }), zn.category && (0, DN.jsx)("div", {
                        className: "GameInformationHeaderTag CustomGameCategory AnimFadeInScaleUp",
                        children: (0, DN.jsx)(ZN.b, {
                          text: [{
                            str: (0, tN.jb)(zn.category).toUpperCase()
                          }]
                        })
                      }), null !== zn.ccu && (0, DN.jsxs)("div", {
                        className: "CustomGameChip CustomGameChipCcu AnimFadeIn",
                        children: [(0, DN.jsx)(PN.d, {
                          name: "user"
                        }), (0, Bn.I)(zn.ccu), " online"]
                      }), null !== zn.ownerSocialPreviewWithoutLocation && (0, DN.jsxs)("div", {
                        className: "CustomGameChip CustomGameChipOwner AnimFadeIn",
                        children: [(0, DN.jsx)("span", {
                          children: "Made by"
                        }), (0, DN.jsx)(CN.c, {
                          playerSocialPreview: {
                            ...zn.ownerSocialPreviewWithoutLocation,
                            location: {
                              status: "offline"
                            }
                          },
                          showLocation: !1,
                          linkToProfile: !0
                        })]
                      }), Te && (0, DN.jsxs)("div", {
                        className: "CustomGameChip CustomGameChipOwner",
                        children: [(0, DN.jsx)("span", {
                          children: "Made by"
                        }), (0, DN.jsx)("div", {
                          className: "CustomGameChipOwnerPlaceholder"
                        })]
                      }), null !== zn.favourites && (null !== zn.isFavourite || cn && !pn) && (0, DN.jsx)(dN.z, {
                        onClick: () => {
                          ! function() {
                            if (!0 !== fe.current && (fe.current = !0, null !== zn.isFavourite)) {
                              const NN = (0, Vn.o)(nn.gameNameWithVariation);
                              let nN;
                              zn.isFavourite ? (nN = -1, sN.d.unfavouriteGame(UN, NN).catch((NN => {
                                console.error("Failed to get unfavourite game", NN)
                              })).finally((() => {
                                fe.current = !1
                              }))) : (nN = 1, sN.d.favouriteGame(UN, NN).catch((NN => {
                                console.error("Failed to get favourite game", NN)
                              })).finally((() => {
                                fe.current = !1
                              }))), Wn((NN => ({
                                ...NN,
                                isFavourite: !NN.isFavourite
                              }))), Wn((NN => ({
                                ...NN,
                                favourites: NN.favourites + nN
                              })))
                            }
                          }()
                        },
                        isLiked: null !== (GN = zn.isFavourite) && void 0 !== GN && GN,
                        disabled: null === zn.isFavourite,
                        className: BN()("CustomGameChip AnimFadeIn", {
                          CustomGameChipPending: null === zn.isFavourite
                        })
                      }, null === zn.isFavourite ? "pending" : "known"), cn && !Te && EN.featureFlags.useSocialFeatures && !he && (0, DN.jsx)(bn.d, {
                        targetType: "customGame",
                        targetId: (0, Vn.o)(nn.gameNameWithVariation),
                        className: "CustomGameChip AnimFadeIn"
                      }), (UN.playerHasRank("developer") || UN.playerHasRank("admin") && he) && (0, DN.jsxs)(dN.m, {
                        className: "CustomGameChip AnimFadeIn",
                        onClick: () => {
                          xN((0, Hn.t)((0, Kn.g)(nn.gameNameWithVariation, !0)))
                        },
                        children: [(0, DN.jsx)(PN.d, {
                          name: "star-christmas"
                        }), " ", vN("studio:viewInStudio")]
                      }), cn && UN.playerHasRank("developer") && (0, DN.jsxs)(dN.f, {
                        className: "CustomGameChip AnimFadeIn",
                        onClick: () => {
                          (0, jn.d)({
                            schematicId: (0, Vn.o)(nn.gameNameWithVariation),
                            canOverride: !0
                          })
                        },
                        children: [(0, DN.jsx)(PN.d, {
                          name: "circle-info"
                        }), " Approval Info"]
                      }), cn && UN.playerHasRank("developer") && (0, DN.jsxs)(dN.f, {
                        className: "CustomGameChip AnimFadeIn",
                        onClick: () => {
                          en.NotificationProvider.showCustomPopup({
                            body: () => (0, DN.jsx)(Rn, {
                              schematicId: (0, Vn.o)(nn.gameNameWithVariation),
                              gameName: zn.title
                            }),
                            middleScreenPopupClassName: "FeaturedGamesPopup",
                            onClose: () => {},
                            unlockPointerKey: "featuredGamesPopup"
                          })
                        },
                        children: [(0, DN.jsx)(PN.d, {
                          name: "star"
                        }), " Featured Games"]
                      }), "updateCountdown" === (null === (cN = zn.countdownInformation) || void 0 === cN ? void 0 : cN.type) && (0, DN.jsxs)("div", {
                        className: "CustomGameChip GameChipUpdateCountdown AnimFadeIn",
                        children: [(0, DN.jsxs)("div", {
                          className: "GameChipUpdateCountdownTop",
                          children: ["Update in ", (0, DN.jsx)(wN.b, {
                            toTime: zn.countdownInformation.countdownToTime
                          })]
                        }), (0, DN.jsx)("div", {
                          className: "GameChipUpdateCountdownBottom",
                          children: zn.countdownInformation.previewText
                        })]
                      })]
                    }, Te ? "pending" : "shown"), (0, DN.jsxs)("header", {
                      className: "GameInformationTitle",
                      children: [(0, DN.jsx)("div", {
                        className: "GameInformationTitleAndChips",
                        children: (0, DN.jsxs)("h1", {
                          className: "GameInformationTitleText FullyFancyText",
                          children: [zn.title, " ", zn.variationTitle && (null === (oN = dn.b[nn.gameNameWithVariation]) || void 0 === oN ? void 0 : oN.variationThumbnailUseBigRatio) && (0, DN.jsx)("span", {
                            className: "GameInformationTitleVariation",
                            children: zn.variationTitle
                          })]
                        })
                      }), zn.listedVariations && zn.listedVariations.length > 1 && (0, DN.jsx)("div", {
                        className: BN()("GameInformationVariationList", {
                          GameInformationVariationListBig: null === (yN = dn.b[nn.gameNameWithVariation]) || void 0 === yN ? void 0 : yN.variationThumbnailUseBigRatio
                        }),
                        children: zn.listedVariations.map((NN => {
                          var nN, eN;
                          return (0, DN.jsxs)(mn, {
                            variation: NN,
                            isSelected: nn.gameNameWithVariation === NN,
                            children: [null !== SN && (0, DN.jsx)("div", {
                              className: "GameInformationVariationCCU AnimFadeIn",
                              children: (0, DN.jsxs)("div", {
                                className: "GameInformationVariationCCUInner",
                                children: [(0, DN.jsx)(PN.d, {
                                  name: "user"
                                }), " ", (0, Bn.I)(null !== (nN = SN[NN]) && void 0 !== nN ? nN : 0)]
                              })
                            }), (0, DN.jsx)("div", {
                              className: "GameInformationVariationTitle SmallTextBold",
                              children: vN(null !== (eN = dn.b[NN].variationTitle) && void 0 !== eN ? eN : dn.b[NN].title)
                            }), (0, DN.jsx)("div", {
                              className: "ThumbnailBadgesContainer",
                              children: (0, fN.filterBadges)(dn.b[NN].badges).map((NN => (0, DN.jsx)("div", {
                                className: "ThumbnailBadgeContainer " + NN.type,
                                children: (0, DN.jsx)("div", {
                                  className: "ThumbnailBadgeMain",
                                  children: (0, DN.jsx)(bN.b, {
                                    badge: NN
                                  })
                                })
                              }, NN.type)))
                            })]
                          }, NN)
                        }))
                      })]
                    }), zn.description && (0, DN.jsx)("p", {
                      className: "GameInformationDescription",
                      children: zn.description
                    })]
                  }), (0, DN.jsxs)("div", {
                    className: "GameInformationButtonRows",
                    children: [(0, DN.jsxs)("div", {
                      className: "GameInformationButtonRow GameInformationButtonRowPrimary",
                      children: [!je && (0, DN.jsx)(rN.g, {
                        tooltipInner: (0, DN.jsx)("div", {
                          children: vN("homePage:rejoinLobbyNumberInfo")
                        }),
                        hoverOnly: !0,
                        children: (0, DN.jsx)(dN.m, {
                          className: "GameInformationButton",
                          padDefaultFocus: !0,
                          showPress: !0,
                          onClick: () => {
                            ie(Be)
                          },
                          children: (0, DN.jsxs)("div", {
                            className: "GameInformationButtonInner",
                            children: [(0, DN.jsx)(PN.d, {
                              name: "play"
                            }), " ", vN("homePage:rejoinLobbyNumber", {
                              number: Be
                            })]
                          })
                        })
                      }), je && ge]
                    }), (0, DN.jsxs)("div", {
                      className: "GameInformationButtonRow GameInformationButtonRowSecondary",
                      children: [!je && ge, (0, DN.jsxs)("div", {
                        className: "JoinLobbyContainer",
                        children: [(0, DN.jsx)(PN.d, {
                          name: "magnifying-glass",
                          className: "JoinLobbyInputIcon"
                        }), (0, DN.jsx)(jN.d, {
                          className: "JoinLobbyInput",
                          placeholderText: vN("homePage:lobbyName"),
                          maxLength: Bn.G,
                          domRef: gn,
                          onValueChange: NN => {
                            NN = (0, Bn.gb)(NN), hn(NN)
                          },
                          onEnter: () => {
                            ie(Ye.target)
                          }
                        }), (0, DN.jsx)(dN.f, {
                          className: "JoinLobbyButton",
                          showPress: !0,
                          onClick: () => {
                            ie(Ye.target)
                          },
                          children: (0, DN.jsxs)("span", {
                            className: "JoinLobbyButtonLabels",
                            children: [(0, DN.jsx)("span", {
                              children: Ye.label
                            }), null !== Ye.reserveLabel && (0, DN.jsx)("span", {
                              className: "JoinLobbyButtonLabelReserve",
                              "aria-hidden": "true",
                              children: Ye.reserveLabel
                            })]
                          })
                        })]
                      })]
                    }), (0, DN.jsxs)("section", {
                      className: BN()("LobbyCollection RecentLobbyCollection", {
                        LobbyCollectionHidden: !Le
                      }),
                      children: [(0, DN.jsx)("div", {
                        className: "LobbyCollectionHeader RecentLobbyCollectionHeader",
                        children: (0, DN.jsxs)("div", {
                          className: "LobbyCollectionTitle",
                          children: [(0, DN.jsx)(PN.d, {
                            name: "clock-rotate-left"
                          }), Le && (0, DN.jsx)("h2", {
                            className: "VisuallyHidden",
                            children: vN("homePage:recentlyPlayedLobbies")
                          })]
                        })
                      }), (0, DN.jsx)(Gn.c, {
                        lobbyGroups: [Ne, ne],
                        onLobbyClick: NN => {
                          ie(NN)
                        },
                        keyPrefix: nn.gameNameWithVariation
                      })]
                    })]
                  })]
                })]
              }), null !== Re && (0, DN.jsx)(IN, {
                eventName: Re,
                children: Qn && !cn && (0, DN.jsx)(TN.Suspense, {
                  fallback: null,
                  children: (0, DN.jsx)(Qn, {
                    gameNameWithVariation: nn.gameNameWithVariation,
                    inEventPanel: !0
                  })
                })
              }), zn.description && (0, DN.jsx)("p", {
                className: "GameInformationDescription GameInformationDescriptionBelow",
                children: zn.description
              }), Qn && null === Re && !cn && (0, DN.jsx)(TN.Suspense, {
                fallback: null,
                children: (0, DN.jsx)(Qn, {
                  gameNameWithVariation: nn.gameNameWithVariation,
                  inEventPanel: !1
                })
              })]
            }), Ge && (0, DN.jsx)("div", {
              className: "GameInformationBottom",
              children: (0, DN.jsxs)("section", {
                className: "LobbyCollection",
                children: [(0, DN.jsxs)("div", {
                  className: BN()("LobbyCollectionHeader", {
                    SandboxWorldsLobbyCollectionHeader: !0 === zn.showWorldsInsteadOfCustomLobbies
                  }),
                  children: [!0 === zn.showWorldsInsteadOfCustomLobbies && (0, DN.jsxs)("h2", {
                    className: "LobbyCollectionTitle",
                    children: [(0, DN.jsx)(PN.d, {
                      name: "planet-ringed",
                      kit: "duotone"
                    }), (0, DN.jsxs)("div", {
                      className: "LobbyCollectionTitleText",
                      children: [(0, DN.jsx)("div", {
                        className: "LobbyCollectionTitleTextBackground"
                      }), vN("game:worlds")]
                    })]
                  }), !1 === zn.showWorldsInsteadOfCustomLobbies && (0, DN.jsxs)("h2", {
                    className: "LobbyCollectionTitle",
                    children: [(0, DN.jsx)(PN.d, {
                      name: "joystick"
                    }), (0, DN.jsxs)("div", {
                      className: "LobbyCollectionTitleText",
                      children: [(0, DN.jsx)("div", {
                        className: "LobbyCollectionTitleTextBackground"
                      }), vN("homePage:customLobbies")]
                    })]
                  }), (0, DN.jsx)(dN.bb, {
                    onClick: () => {
                      Fe("explore")
                    },
                    active: "explore" === He,
                    children: vN("general:explore")
                  }), (0, DN.jsx)(dN.bb, {
                    onClick: () => {
                      Fe("favourite")
                    },
                    active: "favourite" === He,
                    children: vN("homePage:favouriteLobbies")
                  }), (0, DN.jsx)(dN.bb, {
                    onClick: () => {
                      Fe("owned")
                    },
                    active: "owned" === He,
                    children: vN("homePage:ownedLobbies")
                  })]
                }), (0, DN.jsxs)("div", {
                  className: "CustomLobbyList",
                  children: [(0, DN.jsxs)("div", {
                    className: "CustomLobbyListInner",
                    children: [(0, DN.jsx)(Yn.d, {
                      label: "Create",
                      gameNameWithVariation: nn.gameNameWithVariation,
                      onClick: () => {
                        (0, tn.f)(nn.gameNameWithVariation)
                      }
                    }), !0 === ee && (0, DN.jsx)(Yn.h, {}), !1 === ee && (0, DN.jsx)(Zn, {
                      customLobbies: Oe,
                      favouriteLobbies: ue,
                      toggleLikeLobby: we,
                      showReport: EN.featureFlags.useSocialFeatures && "owned" !== He
                    })]
                  }), se]
                })]
              })
            })]
          }), !Ge && se]
        })
      })
    }

    function mn(NN) {
      let {
        variation: nN,
        isSelected: eN,
        children: tN
      } = NN;
      const HN = dn.b[nN],
        fN = (0, VN.p)(nN, (0, VN.r)(HN)),
        rN = (0, ON.g)(fN),
        dN = (0, uN.f)([(0, VN.l)(nN, (0, VN.e)(HN))]);
      return (0, DN.jsxs)(AN.LinkPreserveSearch, {
        to: (0, kN.z)(nN),
        replace: !0,
        className: BN()("GameInformationVariation", KN.h, {
          SelectedGameInformationVariation: eN
        }),
        onClick: NN => {
          if (!(0, nn.c)(NN)) return;
          const eN = (0, RN.j)(nN);
          FN.h.setItem(eN, nN)
        },
        onMouseEnter: dN.start,
        onMouseLeave: dN.cancel,
        onFocus: dN.start,
        onBlur: dN.cancel,
        style: (0, KN.f)(rN),
        children: [(0, DN.jsx)(KN.b, {
          image: rN
        }), tN]
      })
    }
  },
  8976: (NN, nN, eN) => {
    eN.d(nN, {
      d: () => RN
    });
    var tN = eN(77),
      ON = eN(1797),
      VN = eN(1862),
      uN = eN(2757),
      KN = eN(1373),
      HN = eN(1811),
      FN = eN(1676),
      fN = eN(1709),
      rN = eN(1354),
      dN = eN.n(rN),
      LN = eN(8972),
      BN = eN(1521);

    function jN(NN) {
      let {
        info: nN,
        className: eN
      } = NN;
      const {
        statusText: tN,
        rowText: ON
      } = (0, LN.e)();
      return (0, BN.jsxs)("div", {
        className: dN()("GameApprovalInfoDetails", eN),
        children: [(0, BN.jsxs)("div", {
          className: dN()("GameApprovalInfoSummary", nN.overallPassed ? "Passed" : "Failed"),
          children: [(0, BN.jsx)(fN.d, {
            name: nN.overallPassed ? "circle-check" : "circle-xmark"
          }), (0, BN.jsx)("span", {
            children: tN(nN.status)
          })]
        }), nN.rows.length > 0 && (0, BN.jsx)("div", {
          className: "GameApprovalInfoRows",
          children: nN.rows.map((NN => {
            const {
              label: nN,
              value: eN
            } = ON(NN);
            return (0, BN.jsxs)("div", {
              className: dN()("GameApprovalInfoRow", NN.passed ? "Passed" : "Failed"),
              children: [(0, BN.jsx)(fN.d, {
                name: NN.passed ? "check" : "xmark"
              }), (0, BN.jsxs)("div", {
                className: "GameApprovalInfoRowText",
                children: [(0, BN.jsx)("div", {
                  className: "GameApprovalInfoRowLabel",
                  children: nN
                }), null !== eN && (0, BN.jsx)("div", {
                  className: "GameApprovalInfoRowValue",
                  children: eN
                })]
              })]
            }, NN.kind)
          }))
        })]
      })
    }
    var TN = eN(1441),
      hN = eN(1666);

    function RN(NN) {
      hN.NotificationProvider.showCustomPopup({
        body: () => (0, BN.jsx)(XN, {
          ...NN
        }),
        middleScreenPopupClassName: "ApprovalInfoPopup",
        onClose: () => {},
        unlockPointerKey: "approvalInfoPopup"
      })
    }

    function XN(NN) {
      let {
        schematicId: nN,
        canOverride: eN,
        onApprovalChanged: rN
      } = NN;
      const {
        t: dN
      } = (0, TN.D)(), {
        userContext: LN
      } = (0, KN.b)(), hN = (0, uN.e)(), [RN, XN] = (0, tN.useState)(null), [YN, gN] = (0, tN.useState)(null), [JN, iN] = (0, tN.useState)(!1), wN = (0, tN.useCallback)((() => {
        gN(null), VN.d.getGameApprovalInfo(LN, nN).then((NN => {
          hN.current && XN(NN)
        })).catch((NN => {
          console.error("Failed to get game approval info", NN), hN.current && gN(dN("studio:approvalLoadFailed"))
        }))
      }), [LN, nN, hN, dN]);
      (0, tN.useEffect)((() => {
        wN()
      }), [wN]);
      const ZN = NN => {
        JN || (iN(!0), VN.d.setGameApproval(LN, nN, NN).then((() => {
          null === rN || void 0 === rN || rN(), hN.current && wN()
        })).catch((NN => {
          console.error("Failed to set game approval", NN)
        })).finally((() => {
          hN.current && iN(!1)
        })))
      };
      return (0, BN.jsxs)("div", {
        className: "ApprovalInfoPopupBody",
        children: [(0, BN.jsx)("h1", {
          className: "ApprovalInfoPopupTitle",
          children: dN("studio:approvalTitle")
        }), !RN && !YN && (0, BN.jsx)("div", {
          className: "ApprovalInfoPopupLoader",
          children: (0, BN.jsx)(HN.c, {})
        }), YN && (0, BN.jsx)("div", {
          className: "ApprovalInfoPopupError",
          children: YN
        }), RN && (0, BN.jsxs)(BN.Fragment, {
          children: [(0, BN.jsx)(jN, {
            info: RN
          }), eN && (0, BN.jsxs)("div", {
            className: "ApprovalInfoPopupActions",
            children: [!0 !== RN.manualOverride && (0, BN.jsx)(FN.g, {
              tooltipInner: (0, BN.jsx)("div", {
                children: dN("studio:approvalApproveTooltip")
              }),
              children: (0, BN.jsxs)(ON.m, {
                className: "ApprovalInfoPopupActionButton",
                onClick: () => {
                  ZN(!0)
                },
                disabled: JN,
                children: [(0, BN.jsx)(fN.d, {
                  name: "check"
                }), " ", dN("studio:approvalApprove")]
              })
            }), !1 !== RN.manualOverride && (0, BN.jsx)(FN.g, {
              tooltipInner: (0, BN.jsx)("div", {
                children: dN("studio:approvalDenyTooltip")
              }),
              children: (0, BN.jsxs)(ON.T, {
                className: "ApprovalInfoPopupActionButton",
                onClick: () => {
                  ZN(!1)
                },
                disabled: JN,
                children: [(0, BN.jsx)(fN.d, {
                  name: "xmark"
                }), " ", dN("studio:approvalDeny")]
              })
            }), null !== RN.manualOverride && (0, BN.jsx)(FN.g, {
              tooltipInner: (0, BN.jsx)("div", {
                children: dN("studio:approvalClearOverrideTooltip")
              }),
              children: (0, BN.jsxs)(ON.f, {
                className: "ApprovalInfoPopupActionButton",
                onClick: () => {
                  ZN(null)
                },
                disabled: JN,
                children: [(0, BN.jsx)(fN.d, {
                  name: "arrows-rotate"
                }), " ", dN("studio:approvalClearOverride")]
              })
            })]
          })]
        })]
      })
    }
  },
  8972: (NN, nN, eN) => {
    eN.d(nN, {
      d: () => KN,
      e: () => uN
    });
    var tN = eN(448),
      ON = eN(1441);
    const VN = {
      manuallyApproved: "studio:approvalStatusManuallyApproved",
      manuallyAndAutoApproved: "studio:approvalStatusManuallyAndAutoApproved",
      manuallyDenied: "studio:approvalStatusManuallyDenied",
      autoApproved: "studio:approvalStatusAutoApproved",
      notApproved: "studio:approvalStatusNotApproved",
      notIndexed: "studio:approvalStatusNotIndexed"
    };

    function uN() {
      const {
        t: NN,
        selectedLanguage: nN
      } = (0, ON.D)();
      return {
        statusText: nN => NN(VN[nN]),
        rowText: eN => {
          const VN = (NN, eN) => (0, tN.qb)((0, ON.l)(nN.code, NN), 0, eN),
            uN = (nN, eN) => null === eN ? nN : NN("studio:approvalWithMinDays", {
              value: nN,
              days: eN
            });
          switch (eN.kind) {
            case "ownerAccountAge": {
              const nN = eN.ownerIsLoggedIn ? "studio:approvalAccountAgeLoggedIn" : "studio:approvalAccountAgeNotLoggedIn";
              return {
                label: NN("studio:approvalAccountAgeLabel"),
                value: uN(NN(nN, {
                  age: VN(nN, eN.accountAgeMs)
                }), eN.minAccountAgeDays)
              }
            }
            case "sinceUnbannedOrUnmuted":
              return {
                label: NN("studio:approvalSinceUnbannedLabel"), value: uN(VN("studio:approvalSinceUnbannedLabel", eN.sinceMs), eN.minDays)
              };
            case "reportHold": {
              const {
                detail: nN
              } = eN;
              if (null === nN) return {
                label: NN("studio:approvalUnderInvestigation"),
                value: null
              };
              const tN = nN.weightedReporters.toFixed(1),
                ON = nN.threshold.toFixed(1),
                uN = NN("studio:approvalReportHoldLabel", {
                  hours: nN.windowHours
                });
              if (null === nN.heldUntil) return {
                label: uN,
                value: NN("studio:approvalReportHoldValue", {
                  weightedReporters: tN,
                  threshold: ON
                })
              };
              const KN = "studio:approvalReportHoldValueHeld";
              return {
                label: uN,
                value: NN(KN, {
                  weightedReporters: tN,
                  threshold: ON,
                  time: VN(KN, nN.heldUntil - Date.now())
                })
              }
            }
          }
        }
      }
    }

    function KN(NN) {
      return null === NN.manualOverride && NN.rows.some((NN => "reportHold" === NN.kind && !NN.passed))
    }
  },
  37502: (NN, nN, eN) => {
    eN.d(nN, {
      d: () => VN
    });
    var tN = eN(77),
      ON = eN(5911);

    function VN() {
      const [NN, nN] = (0, tN.useState)(!1);
      return (0, tN.useLayoutEffect)((() => {
        let NN = !0;
        return (0, ON.d)().then((() => {
          NN && nN(!0)
        })), () => {
          NN = !1
        }
      }), []), NN
    }
  },
  11794: (NN, nN, eN) => {
    eN.d(nN, {
      d: () => TN,
      f: () => hN
    });
    var tN = eN(730),
      ON = eN(888),
      VN = eN(757),
      uN = eN(1329),
      KN = eN(423),
      HN = eN(2428),
      FN = eN(2859),
      fN = eN(1862),
      rN = eN(1666),
      dN = eN(1375),
      LN = eN(11792),
      BN = eN(1875),
      jN = eN(1903);

    function TN(NN, nN) {
      const eN = !0 === nN.debugResult.gameRefused,
        VN = eN || nN.code === tN.n.REQUEST_TO_MATCHMAKING ? (0, LN.q)(nN.message) : null;
      if (null !== VN) return gN(NN, NN((0, LN.u)(VN)), NN(LN.s[VN])), !0;
      if (eN) return async function(NN) {
        const {
          gameNameWithVariation: nN,
          lobbyName: eN,
          shownLobbyName: tN
        } = HN.gameBridge.latest("connectedGame"), ON = "classic" === nN && (0, KN.C)(eN) ? tN : await (0, FN.f)(NN, nN, eN);
        return "" !== ON ? NN("general:cantJoinGame", {
          game: ON
        }) : NN("general:cantJoinThisGame")
      }(NN).then((eN => {
        gN(NN, eN, nN.message)
      })), !0;
      const {
        joinFailure: uN
      } = nN.debugResult, fN = "refused" === (null === uN || void 0 === uN ? void 0 : uN.at) ? uN.code : null;
      return fN === ON.b.reviewLobbyEmpty.code ? (gN(NN, NN("general:cantJoinThisGame"), ON.b.reviewLobbyEmpty.text), !0) : fN === ON.b.schematicNotPublished.code ? (async function(NN, nN) {
        const eN = RN(),
          tN = await YN(eN);
        if (null === tN || tN.gamePublished || !await async function(NN) {
            const nN = await dN.userContextManager.getCurrentUserContext();
            return !nN.playerHasRank("developer") || nN.getPlayerName() === NN.owner.name
          }(tN)) return void gN(NN, NN("general:cantJoinThisGame"), nN);
        await XN(NN, "rocket-launch", NN("studio:gameNotPublishedTitle", {
          game: tN.name
        }), NN("studio:publishInStudio"), eN)
      }(NN, nN.message), !0) : (fN === ON.b.schematicBanned.code || fN === ON.b.customGameTakenDown.code) && (YN(RN()).then((nN => {
        hN(NN, nN)
      })), !0)
    }

    function hN(NN, nN) {
      !0 !== (null === nN || void 0 === nN ? void 0 : nN.takenDown) ? gN(NN, NN("general:cantJoinThisGame"), ON.b.customGameTakenDown.text) : XN(NN, "lock", NN("studio:gameTakenDownTitle", {
        game: nN.name
      }), NN("studio:viewInStudio"), nN.schematicId)
    }

    function RN() {
      return (0, VN.o)(HN.gameBridge.latest("connectedGame").gameNameWithVariation)
    }
    async function XN(NN, nN, eN, tN, ON) {
      !0 === await rN.NotificationProvider.showPromptPopup({
        icon: nN,
        title: eN,
        confirmText: tN,
        cancelText: NN("general:cancel")
      }).getResult() && (0, BN.navigatePreserveSearch)((0, jN.t)((0, uN.c)(ON), "manage"))
    }
    async function YN(NN) {
      try {
        return await fN.d.getGame(await dN.userContextManager.getCurrentUserContext(), NN, !0)
      } catch (nN) {
        return (0, fN.h)(nN) || console.error(`Failed to get game ${NN}`, nN), null
      }
    }

    function gN(NN, nN, eN) {
      rN.NotificationProvider.showPromptPopup({
        icon: "lock",
        title: nN,
        subtitle: eN,
        confirmText: NN("general:ok"),
        cancelText: ""
      })
    }
  },
  11792: (NN, nN, eN) => {
    eN.d(nN, {
      c: () => VN,
      g: () => HN,
      j: () => uN,
      m: () => fN,
      q: () => rN,
      s: () => LN,
      u: () => dN
    });
    var tN = eN(888),
      ON = eN(6586);

    function VN(NN) {
      return uN(NN) === tN.b.gameOrPluginOnPlayerAuthRejected.code
    }

    function uN(NN) {
      return "object" === typeof NN && null !== NN ? NN.code : void 0
    }
    const KN = new Set([tN.b.failedConnectionArgs.code, tN.b.failedConnectionArgs2.code, tN.b.failedConnectionArgs4.code, tN.b.failedConnectionArgs5.code]);

    function HN(NN) {
      return "refused" === (null === NN || void 0 === NN ? void 0 : NN.at) && KN.has(NN.code)
    }
    let FN = 0;

    function fN() {
      return FN++, 1 === FN ? "general:joinNotVerified" : "general:joinNotVerifiedAgain"
    }

    function rN(NN) {
      var nN;
      return null !== (nN = Object.keys(ON.c).find((nN => ON.c[nN] === NN))) && void 0 !== nN ? nN : null
    }

    function dN(NN) {
      return "notWhitelisted" === NN ? "customLobby:cantJoinNotWhitelistedTitle" : "customLobby:cantJoinWorld"
    }
    const LN = {
      private: "customLobby:cantJoinPrivate",
      notWhitelisted: "customLobby:cantJoinNotWhitelisted",
      banned: "customLobby:cantJoinBanned",
      adminLocked: "customLobby:cantJoinAdminLocked"
    }
  },
  40189: (NN, nN, eN) => {
    eN.d(nN, {
      c: () => ON,
      d: () => tN
    });
    const tN = "skyblockSkills",
      ON = "skills_test_gym"
  }
};
Object.freeze(modules);
for (const NN in modules) Object.freeze(modules[NN]);