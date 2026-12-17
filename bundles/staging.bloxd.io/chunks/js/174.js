export const id = 174;
export const ids = [174];
export const modules = {
  13379: (UU, jU, eU) => {
    eU.d(jU, {
      d: () => HU
    });
    var nU = eU(1621),
      FU = eU(1403),
      OU = eU(1406),
      pU = eU.n(OU),
      KU = eU(70),
      TU = eU(2020),
      wU = eU(5088),
      qU = eU(1527),
      uU = eU(4093),
      AU = eU(1985),
      lU = eU(5005),
      JU = eU(4691),
      WU = eU(5158),
      aU = eU(1468),
      zU = eU(1435);
    const fU = 15e3,
      tU = 2500;

    function HU(UU) {
      var jU;
      let {
        eventName: eU,
        inPlace: OU = !1,
        children: HU
      } = UU;
      const {
        t: RU
      } = (0, qU.P)(), LU = FU.g[eU], [SU, cU] = (0, KU.useState)((() => Date.now() >= LU.endsAt.getTime())), [NU, XU] = (0, KU.useState)("overall"), oU = function(UU, jU) {
        const {
          userContext: eU,
          isUserContextUpdating: nU
        } = (0, aU.b)(), FU = `${UU}:${jU}`, [OU, pU] = (0, KU.useState)({
          requestKey: FU,
          leaderboard: {
            status: "loading"
          }
        });
        return (0, KU.useEffect)((() => {
          if (nU) return;
          let OU, KU = !1;
          const wU = async () => {
            if ("visible" === document.visibilityState) try {
              const nU = await TU.e.getGameEventLeaderboard(eU, {
                event: UU,
                scope: jU
              });
              KU || pU({
                requestKey: FU,
                leaderboard: {
                  status: "loaded",
                  leaderboard: nU
                }
              })
            } catch {
              KU || pU((UU => UU.requestKey === FU && "loaded" === UU.leaderboard.status ? UU : {
                requestKey: FU,
                leaderboard: {
                  status: "unavailable"
                }
              }))
            }
            KU || (OU = setTimeout(wU, fU))
          };
          return wU(), () => {
            KU = !0, clearTimeout(OU)
          }
        }), [UU, jU, FU, eU, nU]), OU.requestKey === FU ? OU.leaderboard : {
          status: "loading"
        }
      }(eU, NU), EU = function(UU) {
        const jU = (0, KU.useRef)(null),
          eU = (0, KU.useRef)(0),
          nU = (0, KU.useRef)(),
          [FU, OU] = (0, KU.useState)({});
        return (0, KU.useEffect)((() => {
          const FU = null === UU || void 0 === UU ? void 0 : UU.entries;
          if (!FU) return;
          const pU = new Map(FU.map((UU => [UU.player.name, UU.value]))),
            KU = jU.current;
          if (jU.current = pU, null === KU) return;
          const TU = {};
          for (const [UU, jU] of pU) {
            const nU = KU.get(UU);
            void 0 !== nU && jU > nU && (TU[UU] = {
              amount: jU - nU,
              key: eU.current++
            })
          }
          0 !== Object.keys(TU).length && (OU(TU), clearTimeout(nU.current), nU.current = setTimeout((() => {
            OU({})
          }), tU))
        }), [UU]), (0, KU.useEffect)((() => () => {
          clearTimeout(nU.current)
        }), []), FU
      }("loaded" === oU.status ? oU.leaderboard : null), BU = function(UU) {
        const [jU, eU] = (0, KU.useState)(null), nU = "loaded" === UU.status ? UU.leaderboard.goalProgress : void 0;
        return (0, KU.useEffect)((() => {
          nU && eU(nU)
        }), [nU]), jU
      }(oU), ZU = uU.f[`profileEffect_${LU.prizePack}`], rU = ZU ? null : (0, wU.d)(LU.prizePack);
      if (SU) return null;
      const YU = "loaded" === oU.status ? oU.leaderboard : null,
        IU = null !== (jU = null === YU || void 0 === YU ? void 0 : YU.entries) && void 0 !== jU ? jU : null,
        GU = null !== YU && void 0 !== YU && YU.own && null !== IU && !IU.some((UU => UU.isOwn)) ? YU.own : null;
      return (0, zU.jsx)("section", {
        className: pU()("GameEventPanel", "AnimFadeIn", {
          GameEventPanelInPlace: OU
        }),
        children: (0, zU.jsxs)(nU.c, {
          level: 3,
          size: "medium",
          className: "GameEventPanelCard",
          children: [(0, zU.jsxs)("div", {
            className: "GameEventPanelInfo",
            children: [(0, zU.jsxs)("div", {
              className: "GameEventPanelStatus",
              children: [(0, zU.jsxs)("span", {
                className: "GameEventPanelLive",
                children: [(0, zU.jsx)("span", {
                  className: "GameEventPanelLiveDot"
                }), RU("gameEvents:live")]
              }), (0, zU.jsxs)("span", {
                className: "GameEventPanelEndsIn",
                children: [RU("gameEvents:endsIn"), (0, zU.jsx)(JU.c, {
                  toTime: LU.endsAt,
                  onReachEndOfCountdown: () => {
                    cU(!0)
                  }
                })]
              })]
            }), (0, zU.jsx)("h2", {
              className: "GameEventPanelTitle",
              children: RU(LU.titleKey)
            }), LU.descriptionKey && (0, zU.jsx)("p", {
              className: "GameEventPanelDescription",
              children: RU(LU.descriptionKey)
            }), (0, zU.jsxs)("div", {
              className: "GameEventPanelPrize",
              children: [(0, zU.jsxs)("div", {
                className: "GameEventPanelPrizeSummary",
                children: [(ZU || rU) && (0, zU.jsxs)("div", {
                  className: "GameEventPanelPrizePreview",
                  children: [ZU && (0, zU.jsx)(ZU, {}), rU && (0, zU.jsx)("img", {
                    className: "GameEventPanelPrizeImage",
                    src: rU,
                    alt: ""
                  })]
                }), (0, zU.jsxs)("div", {
                  className: "GameEventPanelPrizeText",
                  children: [(0, zU.jsx)("div", {
                    className: "GameEventPanelPrizeLabel",
                    children: RU("gameEvents:prize")
                  }), (0, zU.jsx)("div", {
                    className: "GameEventPanelPrizeName",
                    children: RU(LU.prizeNameKey)
                  })]
                })]
              }), (0, zU.jsx)(DU, {
                event: LU,
                progress: BU
              })]
            })]
          }), (0, zU.jsxs)("div", {
            className: "GameEventPanelLeaderboard",
            children: [(0, zU.jsxs)("div", {
              className: "GameEventPanelLeaderboardHeader",
              children: [(0, zU.jsx)("h3", {
                className: "GameEventPanelLeaderboardTitle",
                children: RU(LU.leaderboard.titleKey)
              }), (0, zU.jsx)(WU.b, {
                ariaLabel: RU("gameEvents:leaderboardScope"),
                options: FU.e.map((UU => ({
                  value: UU,
                  label: RU(`gameEvents:${UU}Scope`)
                }))),
                value: NU,
                onChange: XU
              })]
            }), "loading" === oU.status && (0, zU.jsx)("div", {
              className: "GameEventPanelLeaderboardLoader AnimFadeIn",
              children: (0, zU.jsx)(AU.e, {})
            }), ("unavailable" === oU.status || "loaded" === oU.status && null === IU) && (0, zU.jsx)("div", {
              className: "GameEventPanelLeaderboardMessage",
              children: RU("gameEvents:leaderboardUnavailable")
            }), null !== IU && 0 === IU.length && (0, zU.jsx)("div", {
              className: "GameEventPanelLeaderboardMessage",
              children: RU("friends" === NU ? "gameEvents:friendsLeaderboardEmpty" : "gameEvents:leaderboardEmpty")
            }), null !== IU && IU.length > 0 && (0, zU.jsx)("ol", {
              className: "GameEventPanelRows",
              children: IU.map((UU => {
                const jU = EU[UU.player.name];
                return (0, zU.jsxs)("li", {
                  className: pU()("GameEventPanelRow", {
                    GameEventPanelRowOwn: UU.isOwn,
                    GameEventPanelRowTop: UU.rank <= 3
                  }),
                  children: [(0, zU.jsxs)("span", {
                    className: "GameEventPanelRank",
                    children: ["#", UU.rank]
                  }), (0, zU.jsx)("div", {
                    className: "GameEventPanelPlayer",
                    children: (0, zU.jsx)(lU.f, {
                      playerSocialPreview: {
                        ...UU.player,
                        location: {
                          status: "offline"
                        }
                      },
                      showLocation: !1
                    })
                  }), void 0 !== jU && (0, zU.jsxs)("span", {
                    className: "GameEventPanelGain",
                    children: ["+", jU.amount.toLocaleString()]
                  }, jU.key), (0, zU.jsx)("span", {
                    className: "GameEventPanelScore",
                    children: UU.value.toLocaleString()
                  })]
                }, UU.player.name)
              }))
            }), GU && (0, zU.jsxs)("div", {
              className: "GameEventPanelRow GameEventPanelRowOwn GameEventPanelOwnRow",
              children: [(0, zU.jsxs)("span", {
                className: "GameEventPanelRank",
                children: ["#", GU.rank.toLocaleString()]
              }), (0, zU.jsx)("span", {
                className: "GameEventPanelPlayer",
                children: RU("gameEvents:yourPlace")
              }), (0, zU.jsx)("span", {
                className: "GameEventPanelScore",
                children: GU.value.toLocaleString()
              })]
            })]
          }), HU]
        })
      })
    }

    function DU(UU) {
      let {
        event: jU,
        progress: eU
      } = UU;
      const {
        t: nU
      } = (0, qU.P)(), FU = null !== eU && jU.prizeGoals.some(((UU, jU) => eU[jU] >= UU.target));
      let OU = 1 === jU.prizeGoals.length ? "gameEvents:goalHeading" : "gameEvents:goalsHeading";
      return FU && (OU = "gameEvents:prizeEarned"), (0, zU.jsxs)("div", {
        className: "GameEventPanelGoals",
        children: [(0, zU.jsx)("div", {
          className: "GameEventPanelGoalsHeading",
          children: nU(OU)
        }), (0, zU.jsx)("div", {
          className: "GameEventPanelGoalRow",
          children: jU.prizeGoals.map(((UU, jU) => {
            const FU = null === eU ? null : Math.min(eU[jU], UU.target);
            return (0, zU.jsxs)(KU.Fragment, {
              children: [jU > 0 && (0, zU.jsx)("div", {
                className: "GameEventPanelGoalsOr",
                children: nU("gameEvents:goalsOr")
              }), (0, zU.jsxs)("div", {
                className: pU()("GameEventPanelGoal", {
                  GameEventPanelGoalDone: FU === UU.target
                }),
                children: [(0, zU.jsx)("span", {
                  className: "GameEventPanelGoalLabel",
                  children: nU(UU.labelKey)
                }), (0, zU.jsxs)("div", {
                  className: "GameEventPanelGoalBar",
                  children: [(0, zU.jsx)("div", {
                    className: "GameEventPanelGoalBarFill",
                    style: {
                      width: (null !== FU && void 0 !== FU ? FU : 0) / UU.target * 100 + "%"
                    }
                  }), null !== FU && (0, zU.jsxs)("span", {
                    className: "GameEventPanelGoalCount",
                    children: [FU.toLocaleString(), " / ", UU.target.toLocaleString()]
                  })]
                })]
              })]
            }, UU.board)
          }))
        })]
      })
    }
  },
  13371: (UU, jU, eU) => {
    eU.r(jU), eU.d(jU, {
      default: () => Ij
    });
    var nU = eU(1621),
      FU = eU(460),
      OU = eU(5281),
      pU = eU(5236),
      KU = eU(5296),
      TU = eU(6697),
      wU = eU(1527),
      qU = eU(32),
      uU = eU(2427),
      AU = eU(1863),
      lU = eU(1979),
      JU = eU(1406),
      WU = eU.n(JU),
      aU = eU(2351),
      zU = eU(70),
      fU = eU(91),
      tU = eU(3185),
      HU = eU(127),
      DU = eU(2183),
      RU = eU(1468),
      LU = eU(6556),
      SU = eU(7170),
      cU = eU(4691),
      NU = eU(2648),
      XU = eU(6679),
      oU = eU(13379),
      EU = eU(4599),
      BU = eU(1435);

    function ZU(UU) {
      var jU;
      let {
        leaderboard: eU,
        children: nU
      } = UU;
      const FU = null === (jU = (0, EU.n)()) || void 0 === jU ? void 0 : jU.gameSide;
      return void 0 === FU ? (0, BU.jsx)(BU.Fragment, {
        children: nU
      }) : (0, BU.jsx)(FU, {
        leaderboard: eU,
        children: nU
      })
    }
    var rU = eU(2076),
      YU = eU(2154),
      IU = eU(1394),
      GU = eU(1263),
      hU = eU(6668);

    function VU(UU) {
      let {
        gameNameWithVariation: jU
      } = UU;
      const eU = (0, rU.D)(jU),
        [nU, FU] = (0, zU.useState)(null);
      if ((0, zU.useEffect)((() => {
          if (!eU) return;
          let UU = !0;
          return (0, YU.e)(eU).then((jU => {
            UU && FU(jU)
          })).catch((UU => {
            console.error(`Failed to load the page copy for ${eU.name}`, UU)
          })), () => {
            UU = !1
          }
        }), [eU]), !eU || !nU || nU.name !== eU.name) return null;
      const OU = (0, YU.d)(nU),
        pU = new Set((0, IU.b)((0, GU.i)()).map((UU => (0, rU.v)(UU)))),
        KU = nU.similarGames.filter((UU => pU.has((0, rU.v)(UU))));
      return (0, BU.jsx)("div", {
        className: "GamePageContent",
        children: (0, BU.jsxs)("div", {
          className: "GamePageContentColumns",
          children: [(0, BU.jsxs)("section", {
            className: "GamePageContentSection",
            children: [(0, BU.jsx)("h2", {
              children: OU.whatIs
            }), nU.whatIs.map((UU => (0, BU.jsx)("p", {
              children: UU
            }, UU)))]
          }), (0, BU.jsxs)("section", {
            className: "GamePageContentSection",
            children: [(0, BU.jsx)("h2", {
              children: OU.howToPlay
            }), nU.howToPlay.map((UU => (0, BU.jsx)("p", {
              children: UU
            }, UU)))]
          }), (0, BU.jsxs)("section", {
            className: "GamePageContentSection",
            children: [(0, BU.jsx)("h2", {
              children: OU.features
            }), (0, BU.jsx)("ul", {
              children: nU.features.map((UU => (0, BU.jsx)("li", {
                children: UU
              }, UU)))
            })]
          }), (0, BU.jsxs)("aside", {
            className: "GamePageContentSection",
            children: [(0, BU.jsx)("h2", {
              children: OU.tips
            }), (0, BU.jsx)("ul", {
              children: nU.tips.map((UU => (0, BU.jsx)("li", {
                children: UU
              }, UU)))
            })]
          }), (0, BU.jsxs)("section", {
            className: "GamePageContentSection GamePageContentFaq",
            children: [(0, BU.jsx)("h2", {
              children: OU.faq
            }), nU.faq.map((UU => {
              let {
                question: jU,
                answer: eU
              } = UU;
              return (0, BU.jsxs)("div", {
                className: "GamePageContentFaqItem",
                children: [(0, BU.jsx)("h3", {
                  children: jU
                }), (0, BU.jsx)("p", {
                  children: eU
                })]
              }, jU)
            }))]
          }), KU.length > 0 && (0, BU.jsxs)("nav", {
            className: "GamePageContentSection GamePageContentSimilarGamesSection",
            children: [(0, BU.jsx)("h2", {
              children: OU.similarGames
            }), (0, BU.jsx)("ul", {
              className: "GamePageContentSimilarGames",
              children: KU.map((UU => (0, BU.jsx)("li", {
                children: (0, BU.jsx)(hU.e, {
                  source: {
                    type: "game",
                    gameNameWithVariation: UU
                  },
                  entrySource: "other",
                  gameWidth: "100%",
                  useLongRatio: !0
                })
              }, UU)))
            })]
          })]
        })
      })
    }
    var yU = eU(1985),
      iU = eU(1899),
      gU = eU(113),
      QU = eU(2020),
      CU = eU(1475),
      mU = eU(13385),
      kU = eU(2285),
      sU = eU(2051),
      bU = eU(2037),
      MU = eU(2177),
      xU = eU(1417),
      vU = eU(1853),
      PU = eU(3161),
      dU = eU(5005),
      Uj = eU(803),
      jj = eU(789),
      ej = eU(474),
      nj = eU(1383),
      Fj = eU(2069),
      Oj = eU(1232),
      pj = eU(1224),
      Kj = eU(15),
      Tj = eU(4557),
      wj = eU(136),
      qj = eU(4542),
      uj = eU(448),
      Aj = eU(9849),
      lj = eU(3075),
      Jj = eU(1662);

    function Wj(UU) {
      let {
        preview: jU,
        isBroken: eU
      } = UU;
      const nU = null === jU ? null : (0, pU.e)(jU, "small"),
        FU = (0, OU.i)(null !== nU && void 0 !== nU ? nU : pU.o);
      return null === jU ? (0, BU.jsx)("div", {
        className: WU()("FeaturedGamesPopupSlotThumbnail FeaturedGamesPopupSlotThumbnailEmpty", {
          FeaturedGamesPopupSlotThumbnailBroken: eU
        }),
        children: (0, BU.jsx)(iU.c, {
          name: eU ? "triangle-exclamation" : "star"
        })
      }) : (0, BU.jsx)("div", {
        className: WU()("FeaturedGamesPopupSlotThumbnail", TU.i),
        style: (0, TU.f)(FU),
        role: "img",
        "aria-label": jU.name,
        children: (0, BU.jsx)(TU.c, {
          image: FU
        })
      })
    }

    function aj(UU) {
      let {
        schematicId: jU,
        gameName: eU
      } = UU;
      const {
        userContext: nU
      } = (0, RU.b)(), OU = (0, lj.d)(), [pU, KU] = (0, zU.useState)(null), [TU, wU] = (0, zU.useState)(null), [qU, uU] = (0, zU.useState)(!1), AU = (0, zU.useCallback)((() => {
        wU(null), QU.e.getFeaturedGames(nU).then((UU => {
          OU.current && KU(UU.slots)
        })).catch((UU => {
          console.error("Failed to get featured games", UU), OU.current && wU("Failed to load featured games")
        }))
      }), [nU, OU]);
      (0, zU.useEffect)((() => {
        AU()
      }), [AU]);
      const JU = (UU, jU) => {
        qU || (uU(!0), QU.e.setFeaturedGame(nU, UU, jU).then((() => {
          OU.current && AU()
        })).catch((UU => {
          console.error("Failed to set featured game", UU), OU.current && wU("Failed to update the featured slot")
        })).finally((() => {
          OU.current && uU(!1)
        })))
      };
      return (0, BU.jsxs)("div", {
        className: "FeaturedGamesPopupBody",
        children: [(0, BU.jsx)(Jj.c, {
          role: "heading",
          "aria-level": 1,
          children: "Featured Games"
        }), !pU && !TU && (0, BU.jsx)("div", {
          className: "FeaturedGamesPopupLoader",
          children: (0, BU.jsx)(yU.e, {})
        }), TU && (0, BU.jsx)("div", {
          className: "FeaturedGamesPopupError",
          children: TU
        }), pU && (0, BU.jsxs)(BU.Fragment, {
          children: [(0, BU.jsx)("div", {
            className: "FeaturedGamesPopupSlots",
            children: pU.map((UU => {
              const eU = UU.schematicId === jU,
                nU = null === UU.schematicId,
                {
                  categoryGroup: OU
                } = FU.W[UU.slotId];
              return (0, BU.jsxs)("div", {
                className: "FeaturedGamesPopupSlot",
                children: [(0, BU.jsx)(Wj, {
                  preview: UU.preview,
                  isBroken: !nU
                }), (0, BU.jsxs)("div", {
                  className: "FeaturedGamesPopupSlotText",
                  children: [(0, BU.jsxs)("div", {
                    className: "FeaturedGamesPopupSlotLabel",
                    children: [(0, FU.sb)(OU), " \xb7 position", " ", (0, FU.Y)(UU.slotId, FU.Wb) + 1, " of", " ", (0, FU.Tb)(OU, FU.Wb)]
                  }), nU && (0, BU.jsx)("div", {
                    className: "FeaturedGamesPopupSlotEmpty",
                    children: "Empty"
                  }), !nU && null !== UU.preview && (0, BU.jsx)("div", {
                    className: "FeaturedGamesPopupSlotGame",
                    children: UU.preview.name
                  }), !nU && null === UU.preview && (0, BU.jsxs)("div", {
                    className: "FeaturedGamesPopupSlotMissing",
                    children: [(0, BU.jsx)(iU.c, {
                      name: "triangle-exclamation"
                    }), " Pinned game is no longer published"]
                  })]
                }), (0, BU.jsxs)("div", {
                  className: "FeaturedGamesPopupSlotActions",
                  children: [nU && (0, BU.jsxs)(lU.r, {
                    className: "FeaturedGamesPopupSlotButton",
                    onClick: () => {
                      JU(UU.slotId, jU)
                    },
                    disabled: qU,
                    children: [(0, BU.jsx)(iU.c, {
                      name: "star"
                    }), " Feature here"]
                  }), !nU && !eU && (0, BU.jsxs)(lU.Z, {
                    className: "FeaturedGamesPopupSlotButton",
                    onClick: () => {
                      JU(UU.slotId, jU)
                    },
                    disabled: qU,
                    children: [(0, BU.jsx)(iU.c, {
                      name: "star"
                    }), " Replace"]
                  }), !nU && (0, BU.jsxs)(lU.T, {
                    className: "FeaturedGamesPopupSlotButton",
                    onClick: () => {
                      JU(UU.slotId, null)
                    },
                    disabled: qU,
                    children: [(0, BU.jsx)(iU.c, {
                      name: "xmark"
                    }), " Clear"]
                  })]
                })]
              }, UU.slotId)
            }))
          }), (0, BU.jsx)("p", {
            className: "FeaturedGamesPopupHint",
            children: "A game leaves its slot once it ranks higher on its own."
          })]
        })]
      })
    }
    var zj = eU(7479),
      fj = eU(6742),
      tj = eU(7211),
      Hj = eU(2207);
    const Dj = 8,
      Rj = 12;

    function Lj(UU) {
      let {
        customLobbies: jU,
        favouriteLobbies: eU,
        toggleLikeLobby: nU,
        showReport: FU
      } = UU;
      const [OU, pU] = (0, zU.useState)(Dj);
      return (0, zU.useEffect)((() => {
        if (OU >= jU.length) return;
        let UU = !0;
        return (0, Hj.h)().then((() => {
          UU && pU(OU + Rj)
        })), () => {
          UU = !1
        }
      }), [OU, jU.length]), (0, BU.jsx)(BU.Fragment, {
        children: jU.slice(0, OU).map((UU => (0, BU.jsx)(tj.g, {
          customLobby: UU,
          favouriteLobbies: eU,
          toggleLikeLobby: nU,
          showReport: FU
        }, UU.name)))
      })
    }
    var Sj = eU(7217),
      cj = eU(7231),
      Nj = eU(7189),
      Xj = eU(2214),
      oj = eU(7406),
      Ej = eU(3182),
      Bj = eU(2240);
    var Zj = eU(13188);
    var rj = eU(13394);
    const Yj = (0, qj.d)() ? (0, zU.lazy)((() => Promise.all([eU.e(275), eU.e(320), eU.e(273), eU.e(324), eU.e(304)]).then((() => eU(44525))))) : null;

    function Ij() {
      const {
        gameNameWithVariation: UU
      } = (0, sU.A)();
      if ((0, zU.useEffect)(Xj.u, []), UU && (0, Uj.n)(UU)) return (0, BU.jsx)(Gj, {
        urlId: UU
      }, UU);
      const jU = UU && (0, jj.i)(UU) ? UU : "firstParty";
      return (0, BU.jsx)(Vj, {}, jU)
    }

    function Gj(UU) {
      let {
        urlId: jU
      } = UU;
      const {
        t: eU
      } = (0, wU.P)(), {
        userContext: nU,
        isUserContextUpdating: FU
      } = (0, RU.b)(), OU = (0, zU.useMemo)((() => (0, kU.h)(jU)), [jU]);
      (0, zU.useMemo)((() => {
        if (null === OU) return;
        const UU = CU.userContextManager.peekCurrentUserContext();
        (null !== UU ? QU.e.getGame(UU, OU.schematicId) : CU.userContextManager.getCurrentUserContext().then((UU => QU.e.getGame(UU, OU.schematicId)))).catch((UU => {
          null === (0, QU.g)(UU) && console.error(`Failed to get the custom game ${OU.schematicId}`, UU), (0, kU.f)(jU)
        }))
      }), [OU, jU]);
      const [pU, KU] = (0, zU.useState)(null), TU = (0, mU.c)();
      (0, zU.useEffect)((() => {
        if (null !== OU || FU) return;
        let UU = !0;
        return QU.e.getGameByUrlId(nU, jU).then((nU => {
          UU && (nU.takenDown ? hj(eU, nU) : KU({
            urlId: jU,
            game: nU
          }))
        })).catch((nU => {
          const FU = null !== (0, QU.g)(nU);
          FU || console.error(`Failed to find the custom game with urlId ${jU}`, nU), UU && (FU ? hj(eU, null) : (0, bU.navigateToHomePage)())
        })), () => {
          UU = !1
        }
      }), [jU, OU, FU, nU, eU]);
      const qU = null !== OU && void 0 !== OU ? OU : (null === pU || void 0 === pU ? void 0 : pU.urlId) === jU ? pU.game : null;
      return null === qU ? (0, BU.jsx)(yU.e, {}) : TU ? (0, BU.jsx)(Vj, {
        gameNameWithVariation: (0, jj.B)(qU.schematicId),
        knownCustomGame: qU
      }, qU.schematicId) : null
    }

    function hj(UU, jU) {
      (0, bU.navigateToHomePage)(), (0, Zj.i)(UU, jU)
    }

    function Vj(UU) {
      var jU, eU, pU, KU, qU, JU, tU, YU;
      let {
        gameNameWithVariation: IU,
        knownCustomGame: GU = null
      } = UU;
      const {
        t: hU
      } = (0, wU.P)();
      (0, Tj.d)();
      const yU = (0, Tj.i)(),
        {
          userContext: CU,
          isUserContextUpdating: mU
        } = (0, RU.b)(),
        kU = (0, Nj.h)(),
        xU = (0, bU.useNavigatePreserveSearch)(),
        Uj = (0, sU.A)(),
        qj = (0, zU.useMemo)((() => IU ? {
          gameNameWithVariation: IU
        } : Uj), [IU, Uj]),
        lj = (0, Oj.m)(qj),
        Jj = (0, zU.useMemo)((() => {
          const UU = (0, rj.t)(lj.gameNameWithVariation);
          return UU === lj.gameNameWithVariation ? lj : {
            ...lj,
            gameNameWithVariation: UU
          }
        }), [lj]);
      (0, zU.useEffect)((() => {
        const UU = lj.gameNameWithVariation;
        Jj.gameNameWithVariation !== UU && UU !== (0, ej.Nb)(UU) && xU((0, rU.y)(Jj.gameNameWithVariation), {
          replace: !0
        })
      }), [Jj.gameNameWithVariation, lj.gameNameWithVariation, xU]);
      const Wj = (0, Ej.n)({
        kind: "play",
        gameNameWithVariation: Jj.gameNameWithVariation,
        lobbyName: null
      });
      var Hj;
      Hj = lj.gameNameWithVariation, (0, zU.useEffect)((() => (Bj.d.setViewingGame(Hj), () => {
        Bj.d.setViewingGame(null)
      })), [Hj]);
      const [Dj, Rj] = (0, zU.useState)(""), Xj = zU.useRef(null), [Zj, Ij] = (0, zU.useState)(), Gj = (0, jj.i)(Jj.gameNameWithVariation), Vj = (0, zU.useMemo)((() => Gj ? null : (0, rj.k)(Jj.gameNameWithVariation, yU, hU)), [Gj, Jj.gameNameWithVariation, yU, hU]), [ij, gj] = (0, zU.useState)(!1), [Qj, Cj] = (0, zU.useState)(null), [mj, kj] = (0, zU.useState)((() => GU ? (0, rj.g)(GU, hU) : rj.e)), sj = null !== Vj && void 0 !== Vj ? Vj : mj, [bj] = (0, zU.useState)(sj === rj.e), Mj = (0, OU.i)(sj.backgroundImage, {
        keepPrevious: !0,
        decode: !0
      }), {
        recentlyPlayedPublicLobbies: xj,
        recentlyPlayedCustomLobbies: vj
      } = (0, zU.useMemo)((() => (0, rj.q)(Jj.gameNameWithVariation, kU, sj.showWorldsInsteadOfCustomLobbies, sj.canCreateCustomLobbies)), [Jj.gameNameWithVariation, kU, sj.showWorldsInsteadOfCustomLobbies, sj.canCreateCustomLobbies]), [Pj, dj] = (0, zU.useState)(!0), [Ue, je] = (0, zU.useState)([]), [ee, ne] = (0, zU.useState)(null), [Fe, Oe] = (0, zU.useState)("explore"), pe = (0, zU.useRef)(!1), Ke = (0, zU.useCallback)((UU => {
        (0, fU.unstable_batchedUpdates)((() => {
          Ij(UU), kj((jU => ({
            ...(0, rj.g)(UU, hU),
            isFavourite: jU.isFavourite
          })))
        }))
      }), [hU]);
      (0, zU.useEffect)((() => {
        null === Kj.e.get("gameEntrySource") && (0, Kj.m)("gameInformationPageDirect")
      }), []);
      const Te = (0, zU.useRef)(null);
      (0, zU.useEffect)((() => {
        const UU = UU => {
            Te.current = UU.target instanceof Element ? UU.target.closest("a, button") : null
          },
          jU = UU => {
            "Tab" === UU.key && (Te.current = null)
          };
        return document.addEventListener("pointerdown", UU, !0), document.addEventListener("keydown", jU, !0), () => {
          document.removeEventListener("pointerdown", UU, !0), document.removeEventListener("keydown", jU, !0)
        }
      }), []), (0, LU.b)("Enter", (UU => {
        const jU = UU.target instanceof Element ? UU.target : null;
        if (UU.defaultPrevented || null !== jU && void 0 !== jU && jU.closest("input, textarea, select")) return;
        const eU = null === jU || void 0 === jU ? void 0 : jU.closest("a, button");
        eU && eU !== Te.current || (UU.preventDefault(), te())
      })), (0, SU.c)((() => {
        (0, EU.d)() ? (0, bU.navigateBackOr)(bU.navigateToHomePage) : (0, bU.navigateToHomePage)()
      }));
      const we = xj.length > 0 || vj.length > 0,
        qe = xj[0],
        ue = Wj.asksLeader || !sj.useRejoinLastLobbyButton || 0 === xj.length,
        Ae = Gj && null === sj.ownerSocialPreviewWithoutLocation,
        le = CU.getPlayerName() === (null === Zj || void 0 === Zj || null === (jU = Zj.owner) || void 0 === jU ? void 0 : jU.name),
        Je = null !== (eU = null === (pU = sj.badges.find((UU => "event" === UU.type))) || void 0 === pU ? void 0 : pU.event) && void 0 !== eU ? eU : null,
        We = ue ? lU.o : lU.f,
        ae = function(UU, jU, eU, nU) {
          const FU = void 0 === jU || eU ? null : nU("homePage:rejoinLobbyNumber", {
            number: jU
          });
          return UU.length > 0 ? {
            target: UU,
            label: nU("general:join"),
            reserveLabel: FU
          } : {
            target: jU,
            label: null !== FU && void 0 !== FU ? FU : nU("general:join"),
            reserveLabel: null
          }
        }(Dj, qe, !ue, hU),
        ze = (0, BU.jsx)(AU.f, {
          tooltipInner: (0, BU.jsx)("div", {
            children: hU("homePage:quickPlayInfo")
          }),
          hoverOnly: !0,
          children: (0, BU.jsx)(We, {
            className: "GameInformationButton",
            padDefaultFocus: ue,
            disabled: Wj.requested,
            onClick: () => {
              te()
            },
            children: (0, BU.jsxs)("div", {
              className: "GameInformationButtonInner",
              children: [ue && !Wj.requested && (0, BU.jsxs)(BU.Fragment, {
                children: [(0, BU.jsx)(iU.c, {
                  name: "play"
                }), " "]
              }), (0, Ej.c)(hU, Wj, "homePage:quickPlay")]
            })
          })
        });
      (0, zU.useEffect)((() => {
        if (!Gj || mU) return;
        let UU = !0;
        const jU = (0, jj.v)(Jj.gameNameWithVariation);
        return QU.e.getGame(CU, jU).then((jU => {
          UU && (jU.takenDown ? Cj({
            ownGame: jU
          }) : Ke(jU))
        })).catch((jU => {
          const eU = null !== (0, QU.g)(jU);
          eU || console.error("Failed to get Custom Game information", jU), UU && (eU ? Cj({
            ownGame: null
          }) : (0, bU.navigateToHomePage)())
        })), QU.e.getFavouriteGames(CU).then((eU => {
          UU && kj((UU => ({
            ...UU,
            isFavourite: eU.includes(jU)
          })))
        })).catch((jU => {
          console.error("Failed to get favourite games", jU), UU && gj(!0)
        })), () => {
          UU = !1
        }
      }), [Gj, mU, Jj.gameNameWithVariation, Ke, CU]), (0, zU.useEffect)((() => {
        null !== Qj && hj(hU, Qj.ownGame)
      }), [Qj, hU]);
      const fe = !Gj && null === Vj;

      function te(UU) {
        (0, Ej.k)(Jj.gameNameWithVariation, null !== UU && void 0 !== UU ? UU : null, "game_page", void 0 !== UU) || function(UU) {
          (0, oj.e)();
          const jU = void 0 === UU ? (0, pj.k)() : null;
          xU(null !== jU && void 0 !== jU ? jU : (0, HU.e)(Jj.gameNameWithVariation, UU))
        }(UU)
      }(0, zU.useEffect)((() => {
        fe && (0, bU.navigateToHomePage)()
      }), [fe]), (0, zU.useEffect)((() => {
        if (!1 === sj.canCreateCustomLobbies) return;
        let UU = !0;
        return null !== sj.showWorldsInsteadOfCustomLobbies && !1 === mU && (dj(!0), QU.e.getFavouriteLobbies(CU).then((UU => {
          ne(UU)
        })), QU.e.getOpenCustomLobbies(CU, {
          gameNameWithVariation: sj.showWorldsInsteadOfCustomLobbies ? "classic" : Jj.gameNameWithVariation,
          onlyOwnedLobbies: "owned" === Fe,
          onlyFavouriteLobbies: "favourite" === Fe
        }).then((jU => {
          UU && (0, fU.unstable_batchedUpdates)((() => {
            je(jU), dj(!1)
          }))
        })).catch((jU => {
          console.error("Failed to get open custom lobbies", jU), UU && dj(!1)
        }))), () => {
          UU = !1
        }
      }), [mU, Jj, Fe, sj.showWorldsInsteadOfCustomLobbies, sj.canCreateCustomLobbies, CU]);
      const He = (0, zU.useCallback)((async UU => {
          try {
            if (!ee) return;
            ee.includes(UU) ? (QU.e.unfavouriteLobby(CU, UU), ne(ee.filter((jU => jU !== UU)))) : (QU.e.favouriteLobby(CU, UU).catch((UU => {
              console.error("Failed to favourite lobby", UU)
            })), ne([...ee, UU]))
          } catch (jU) {
            console.error("Failed to like lobby", jU)
          }
        }), [CU, ee]),
        De = (null === Zj || void 0 === Zj ? void 0 : Zj.schematicId) === (0, jj.v)(lj.gameNameWithVariation) ? Zj : null,
        Re = De && (0, rU.E)(lj.gameNameWithVariation, (UU => hU(UU)), De);
      (0, MU.f)(De && (0, rU.y)(lj.gameNameWithVariation, De));
      const Le = gU.featureFlags.canUseCustomLobbies && !0 === sj.canCreateCustomLobbies;
      (0, zU.useEffect)((() => {
        Le && (0, PU.g)()
      }), [Le]);
      const Se = (0, BU.jsx)("div", {
        className: "GameInformationPageContentAnchor",
        children: (0, BU.jsx)(VU, {
          gameNameWithVariation: Jj.gameNameWithVariation
        })
      });
      return (0, BU.jsx)(BU.Fragment, {
        children: (0, BU.jsxs)("article", {
          className: WU()("GameInformation", {
            GameInformationFadeIn: bj,
            GameInformationReleaseCountdown: "releaseCountdown" === (null === (KU = sj.countdownInformation) || void 0 === KU ? void 0 : KU.type)
          }),
          children: [Re && (0, BU.jsx)(DU.d, {
            meta: Re
          }), (0, BU.jsx)(fj.d, {
            inPage: !0
          }), (0, BU.jsxs)("div", {
            className: "GameInformationInner",
            children: [(0, BU.jsxs)("div", {
              className: "GameInformationTop",
              children: [(0, BU.jsxs)("div", {
                className: "GameInformationTopBackgroundContainer",
                children: [(0, BU.jsx)("div", {
                  className: "GameInformationTopBackgroundColor"
                }), (0, BU.jsx)("div", {
                  className: WU()("GameInformationTopBackgroundImage", TU.i),
                  style: (0, TU.f)(Mj),
                  children: (0, BU.jsx)(TU.c, {
                    image: Mj
                  })
                })]
              }), (0, BU.jsxs)("div", {
                className: "GameInformationTopLeft",
                children: [(0, BU.jsx)(zj.b, {
                  gamePage: !0
                }), (0, BU.jsxs)("div", {
                  className: "GameInformationTopLeftBody",
                  children: [(0, BU.jsxs)("div", {
                    className: "GameInformationHeader",
                    children: [(0, BU.jsxs)("div", {
                      className: WU()("GameInformationHeaderTagList", {
                        GameInformationHeaderTagListPending: Ae
                      }),
                      children: [sj.badges.map((UU => (0, BU.jsx)(nU.c, {
                        level: 3,
                        surface: "page",
                        className: `GameInformationHeaderTag AnimFadeInScaleUp ${UU.type}`,
                        children: (0, BU.jsx)(XU.e, {
                          badge: UU
                        })
                      }, UU.type))), Gj && (0, BU.jsx)(nU.c, {
                        level: 3,
                        surface: "page",
                        className: "GameInformationHeaderTag playerCrafted AnimFadeInScaleUp",
                        children: (0, BU.jsx)(NU.c, {
                          text: (0, FU.jb)({
                            type: "playerCrafted"
                          })
                        })
                      }), sj.category && (0, BU.jsx)(nU.c, {
                        level: 3,
                        surface: "page",
                        className: "GameInformationHeaderTag CustomGameCategory AnimFadeInScaleUp",
                        children: (0, BU.jsx)(NU.c, {
                          text: [{
                            str: (0, FU.nb)(sj.category).toUpperCase()
                          }]
                        })
                      }), null !== sj.ccu && (0, BU.jsxs)(nU.c, {
                        level: 3,
                        surface: "raised",
                        className: "CustomGameChip CustomGameChipCcu AnimFadeIn",
                        children: [(0, BU.jsx)(iU.c, {
                          name: "user"
                        }), (0, uj.H)(sj.ccu), " online"]
                      }), null !== sj.ownerSocialPreviewWithoutLocation && (0, BU.jsxs)(nU.c, {
                        level: 3,
                        surface: "raised",
                        className: "CustomGameChip CustomGameChipOwner AnimFadeIn",
                        children: [(0, BU.jsx)("span", {
                          children: "Made by"
                        }), (0, BU.jsx)(dU.f, {
                          playerSocialPreview: {
                            ...sj.ownerSocialPreviewWithoutLocation,
                            location: {
                              status: "offline"
                            }
                          },
                          showLocation: !1,
                          linkToProfile: !0
                        })]
                      }), Ae && (0, BU.jsxs)(nU.c, {
                        level: 3,
                        surface: "raised",
                        className: "CustomGameChip CustomGameChipOwner",
                        children: [(0, BU.jsx)("span", {
                          children: "Made by"
                        }), (0, BU.jsx)("div", {
                          className: "CustomGameChipOwnerPlaceholder"
                        })]
                      }), null !== sj.favourites && (null !== sj.isFavourite || Gj && !ij) && (0, BU.jsx)(lU.A, {
                        onClick: () => {
                          ! function() {
                            if (!0 !== pe.current && (pe.current = !0, null !== sj.isFavourite)) {
                              const UU = (0, jj.v)(Jj.gameNameWithVariation);
                              let jU;
                              sj.isFavourite ? (jU = -1, QU.e.unfavouriteGame(CU, UU).catch((UU => {
                                console.error("Failed to get unfavourite game", UU)
                              })).finally((() => {
                                pe.current = !1
                              }))) : (jU = 1, QU.e.favouriteGame(CU, UU).catch((UU => {
                                console.error("Failed to get favourite game", UU)
                              })).finally((() => {
                                pe.current = !1
                              }))), kj((UU => ({
                                ...UU,
                                isFavourite: !UU.isFavourite
                              }))), kj((UU => ({
                                ...UU,
                                favourites: UU.favourites + jU
                              })))
                            }
                          }()
                        },
                        isLiked: null !== (qU = sj.isFavourite) && void 0 !== qU && qU,
                        disabled: null === sj.isFavourite,
                        className: WU()("CustomGameChip AnimFadeIn", {
                          CustomGameChipPending: null === sj.isFavourite
                        })
                      }, null === sj.isFavourite ? "pending" : "known"), Gj && !Ae && gU.featureFlags.useSocialFeatures && !le && (0, BU.jsx)(Sj.d, {
                        targetType: "customGame",
                        targetId: (0, jj.v)(Jj.gameNameWithVariation),
                        className: "CustomGameChip AnimFadeIn"
                      }), (CU.playerHasRank("developer") || CU.playerHasRank("admin") && le) && (0, BU.jsxs)(lU.o, {
                        className: "CustomGameChip AnimFadeIn",
                        onClick: () => {
                          xU((0, Fj.q)((0, nj.h)(Jj.gameNameWithVariation, !0)))
                        },
                        children: [(0, BU.jsx)(iU.c, {
                          name: "star-christmas"
                        }), " ", hU("studio:viewInStudio")]
                      }), Gj && CU.playerHasRank("developer") && (0, BU.jsxs)(lU.f, {
                        className: "CustomGameChip AnimFadeIn",
                        onClick: () => {
                          (0, Aj.d)({
                            schematicId: (0, jj.v)(Jj.gameNameWithVariation),
                            canOverride: !0
                          })
                        },
                        children: [(0, BU.jsx)(iU.c, {
                          name: "circle-info"
                        }), " Approval Info"]
                      }), Gj && CU.playerHasRank("developer") && (0, BU.jsxs)(lU.f, {
                        className: "CustomGameChip AnimFadeIn",
                        onClick: () => {
                          vU.NotificationProvider.showCustomPopup({
                            body: () => (0, BU.jsx)(aj, {
                              schematicId: (0, jj.v)(Jj.gameNameWithVariation),
                              gameName: sj.title
                            }),
                            middleScreenPopupClassName: "FeaturedGamesPopup",
                            onClose: () => {},
                            unlockPointerKey: "featuredGamesPopup"
                          })
                        },
                        children: [(0, BU.jsx)(iU.c, {
                          name: "star"
                        }), " Featured Games"]
                      }), "updateCountdown" === (null === (JU = sj.countdownInformation) || void 0 === JU ? void 0 : JU.type) && (0, BU.jsxs)(nU.c, {
                        level: 3,
                        className: "CustomGameChip GameChipUpdateCountdown AnimFadeIn",
                        children: [(0, BU.jsxs)("div", {
                          className: "GameChipUpdateCountdownTop",
                          children: ["Update in ", (0, BU.jsx)(cU.c, {
                            toTime: sj.countdownInformation.countdownToTime
                          })]
                        }), (0, BU.jsx)("div", {
                          className: "GameChipUpdateCountdownBottom",
                          children: sj.countdownInformation.previewText
                        })]
                      })]
                    }, Ae ? "pending" : "shown"), (0, BU.jsxs)("header", {
                      className: "GameInformationTitle",
                      children: [(0, BU.jsx)("div", {
                        className: "GameInformationTitleAndChips",
                        children: (0, BU.jsxs)("h1", {
                          className: "GameInformationTitleText FullyFancyText",
                          children: [sj.title, " ", sj.variationTitle && (null === (tU = wj.b[Jj.gameNameWithVariation]) || void 0 === tU ? void 0 : tU.variationThumbnailUseBigRatio) && (0, BU.jsx)("span", {
                            className: "GameInformationTitleVariation",
                            children: sj.variationTitle
                          })]
                        })
                      }), sj.listedVariations && sj.listedVariations.length > 1 && (0, BU.jsx)("div", {
                        className: WU()("GameInformationVariationList", {
                          GameInformationVariationListBig: null === (YU = wj.b[Jj.gameNameWithVariation]) || void 0 === YU ? void 0 : YU.variationThumbnailUseBigRatio
                        }),
                        children: sj.listedVariations.map((UU => {
                          var jU, eU;
                          return (0, BU.jsxs)(yj, {
                            variation: UU,
                            isSelected: Jj.gameNameWithVariation === UU,
                            children: [null !== yU && (0, BU.jsx)("div", {
                              className: "GameInformationVariationCCU AnimFadeIn",
                              children: (0, BU.jsxs)("div", {
                                className: "GameInformationVariationCCUInner",
                                children: [(0, BU.jsx)(iU.c, {
                                  name: "user"
                                }), " ", (0, uj.H)(null !== (jU = yU[UU]) && void 0 !== jU ? jU : 0)]
                              })
                            }), (0, BU.jsx)("div", {
                              className: "GameInformationVariationTitle SmallTextBold",
                              children: hU(null !== (eU = wj.b[UU].variationTitle) && void 0 !== eU ? eU : wj.b[UU].title)
                            }), (0, BU.jsx)("div", {
                              className: "ThumbnailBadgesContainer",
                              children: (0, uU.filterBadges)(wj.b[UU].badges).map((UU => (0, BU.jsx)("div", {
                                className: "ThumbnailBadgeContainer " + UU.type,
                                children: (0, BU.jsx)("div", {
                                  className: "ThumbnailBadgeMain",
                                  children: (0, BU.jsx)(XU.e, {
                                    badge: UU
                                  })
                                })
                              }, UU.type)))
                            })]
                          }, UU)
                        }))
                      })]
                    }), sj.description && (0, BU.jsx)("p", {
                      className: "GameInformationDescription",
                      children: sj.description
                    })]
                  }), (0, BU.jsxs)("div", {
                    className: "GameInformationButtonRows",
                    children: [(0, BU.jsxs)("div", {
                      className: "GameInformationButtonRow GameInformationButtonRowPrimary",
                      children: [!ue && (0, BU.jsx)(AU.f, {
                        tooltipInner: (0, BU.jsx)("div", {
                          children: hU("homePage:rejoinLobbyNumberInfo")
                        }),
                        hoverOnly: !0,
                        children: (0, BU.jsx)(lU.o, {
                          className: "GameInformationButton",
                          padDefaultFocus: !0,
                          onClick: () => {
                            te(qe)
                          },
                          children: (0, BU.jsxs)("div", {
                            className: "GameInformationButtonInner",
                            children: [(0, BU.jsx)(iU.c, {
                              name: "play"
                            }), " ", hU("homePage:rejoinLobbyNumber", {
                              number: qe
                            })]
                          })
                        })
                      }), ue && ze]
                    }), (0, BU.jsxs)("div", {
                      className: "GameInformationButtonRow GameInformationButtonRowSecondary",
                      children: [!ue && ze, (0, BU.jsxs)("div", {
                        className: "JoinLobbyContainer",
                        children: [(0, BU.jsx)(iU.c, {
                          name: "magnifying-glass",
                          className: "JoinLobbyInputIcon"
                        }), (0, BU.jsx)(aU.c, {
                          className: "JoinLobbyInput",
                          placeholderText: hU("homePage:lobbyName"),
                          maxLength: uj.E,
                          domRef: Xj,
                          onValueChange: UU => {
                            UU = (0, uj.lb)(UU), Rj(UU)
                          },
                          onEnter: () => {
                            te(ae.target)
                          }
                        }), (0, BU.jsx)(lU.f, {
                          className: "JoinLobbyButton",
                          onClick: () => {
                            te(ae.target)
                          },
                          children: (0, BU.jsxs)("span", {
                            className: "JoinLobbyButtonLabels",
                            children: [(0, BU.jsx)("span", {
                              children: ae.label
                            }), null !== ae.reserveLabel && (0, BU.jsx)("span", {
                              className: "JoinLobbyButtonLabelReserve",
                              "aria-hidden": "true",
                              children: ae.reserveLabel
                            })]
                          })
                        })]
                      })]
                    }), (0, BU.jsxs)("section", {
                      className: WU()("LobbyCollection RecentLobbyCollection", {
                        LobbyCollectionHidden: !we
                      }),
                      children: [(0, BU.jsx)("div", {
                        className: "LobbyCollectionHeader RecentLobbyCollectionHeader",
                        children: (0, BU.jsxs)("div", {
                          className: "LobbyCollectionTitle",
                          children: [(0, BU.jsx)(iU.c, {
                            name: "clock-rotate-left"
                          }), we && (0, BU.jsx)("h2", {
                            className: "VisuallyHidden",
                            children: hU("homePage:recentlyPlayedLobbies")
                          })]
                        })
                      }), (0, BU.jsx)(cj.c, {
                        lobbyGroups: [xj, vj],
                        onLobbyClick: UU => {
                          te(UU)
                        },
                        keyPrefix: Jj.gameNameWithVariation
                      })]
                    })]
                  })]
                })]
              }), null !== Je && (0, BU.jsx)(ZU, {
                leaderboard: !0,
                children: (0, BU.jsx)(oU.d, {
                  eventName: Je,
                  children: Yj && !Gj && (0, BU.jsx)(zU.Suspense, {
                    fallback: null,
                    children: (0, BU.jsx)(Yj, {
                      gameNameWithVariation: Jj.gameNameWithVariation,
                      inEventPanel: !0
                    })
                  })
                })
              }), sj.description && (0, BU.jsx)("p", {
                className: "GameInformationDescription GameInformationDescriptionBelow",
                children: sj.description
              }), Yj && null === Je && !Gj && (0, BU.jsx)(ZU, {
                leaderboard: !1,
                children: (0, BU.jsx)(zU.Suspense, {
                  fallback: null,
                  children: (0, BU.jsx)(Yj, {
                    gameNameWithVariation: Jj.gameNameWithVariation,
                    inEventPanel: !1
                  })
                })
              })]
            }), Le && (0, BU.jsx)("div", {
              className: "GameInformationBottom",
              children: (0, BU.jsxs)("section", {
                className: "LobbyCollection",
                children: [(0, BU.jsxs)("div", {
                  className: WU()("LobbyCollectionHeader", {
                    SandboxWorldsLobbyCollectionHeader: !0 === sj.showWorldsInsteadOfCustomLobbies
                  }),
                  children: [!0 === sj.showWorldsInsteadOfCustomLobbies && (0, BU.jsxs)("h2", {
                    className: "LobbyCollectionTitle",
                    children: [(0, BU.jsx)(iU.c, {
                      name: "planet-ringed",
                      kit: "duotone"
                    }), (0, BU.jsxs)("div", {
                      className: "LobbyCollectionTitleText",
                      children: [(0, BU.jsx)("div", {
                        className: "LobbyCollectionTitleTextBackground"
                      }), hU("game:worlds")]
                    })]
                  }), !1 === sj.showWorldsInsteadOfCustomLobbies && (0, BU.jsxs)("h2", {
                    className: "LobbyCollectionTitle",
                    children: [(0, BU.jsx)(iU.c, {
                      name: "joystick"
                    }), (0, BU.jsxs)("div", {
                      className: "LobbyCollectionTitleText",
                      children: [(0, BU.jsx)("div", {
                        className: "LobbyCollectionTitleTextBackground"
                      }), hU("homePage:customLobbies")]
                    })]
                  }), (0, BU.jsx)(lU.Z, {
                    onClick: () => {
                      Oe("explore")
                    },
                    active: "explore" === Fe,
                    children: hU("general:explore")
                  }), (0, BU.jsx)(lU.Z, {
                    onClick: () => {
                      Oe("favourite")
                    },
                    active: "favourite" === Fe,
                    children: hU("homePage:favouriteLobbies")
                  }), (0, BU.jsx)(lU.Z, {
                    onClick: () => {
                      Oe("owned")
                    },
                    active: "owned" === Fe,
                    children: hU("homePage:ownedLobbies")
                  })]
                }), (0, BU.jsxs)("div", {
                  className: "CustomLobbyList",
                  children: [(0, BU.jsxs)("div", {
                    className: "CustomLobbyListInner",
                    children: [(0, BU.jsx)(tj.e, {
                      label: "Create",
                      gameNameWithVariation: Jj.gameNameWithVariation,
                      onClick: () => {
                        (0, PU.e)(Jj.gameNameWithVariation)
                      }
                    }), !0 === Pj && (0, BU.jsx)(tj.j, {}), !1 === Pj && (0, BU.jsx)(Lj, {
                      customLobbies: Ue,
                      favouriteLobbies: ee,
                      toggleLikeLobby: He,
                      showReport: gU.featureFlags.useSocialFeatures && "owned" !== Fe
                    })]
                  }), Se]
                })]
              })
            })]
          }), !Le && Se]
        })
      })
    }

    function yj(UU) {
      let {
        variation: jU,
        isSelected: eU,
        children: FU
      } = UU;
      const wU = wj.b[jU],
        uU = (0, pU.k)(jU, (0, pU.l)(wU)),
        AU = (0, OU.i)(uU),
        lU = (0, KU.f)([(0, pU.i)(jU, (0, pU.d)(wU))]);
      return (0, BU.jsxs)(nU.c, {
        as: bU.LinkPreserveSearch,
        level: 3,
        surface: "raised",
        to: (0, rU.y)(jU),
        replace: !0,
        className: WU()("GameInformationVariation", TU.i, {
          SelectedGameInformationVariation: eU
        }),
        onClick: UU => {
          if (!(0, xU.d)(UU)) return;
          const eU = (0, tU.o)(jU);
          qU.g.setItem(eU, jU)
        },
        onMouseEnter: lU.start,
        onMouseLeave: lU.cancel,
        onFocus: lU.start,
        onBlur: lU.cancel,
        style: null !== AU.src ? {
          "--variation-art": `url(${AU.src})`
        } : void 0,
        children: [(0, BU.jsx)(TU.c, {
          image: AU
        }), FU]
      })
    }
  },
  9849: (UU, jU, eU) => {
    eU.d(jU, {
      d: () => tU
    });
    var nU = eU(70),
      FU = eU(1979),
      OU = eU(2020),
      pU = eU(3075),
      KU = eU(1468),
      TU = eU(1985),
      wU = eU(1863),
      qU = eU(1899),
      uU = eU(1406),
      AU = eU.n(uU),
      lU = eU(9840),
      JU = eU(1435);

    function WU(UU) {
      let {
        info: jU,
        className: eU
      } = UU;
      const {
        statusText: nU,
        rowText: FU
      } = (0, lU.h)();
      return (0, JU.jsxs)("div", {
        className: AU()("GameApprovalInfoDetails", eU),
        children: [(0, JU.jsxs)("div", {
          className: AU()("GameApprovalInfoSummary", jU.overallPassed ? "Passed" : "Failed"),
          children: [(0, JU.jsx)(qU.c, {
            name: jU.overallPassed ? "circle-check" : "circle-xmark"
          }), (0, JU.jsx)("span", {
            children: nU(jU.status)
          })]
        }), jU.rows.length > 0 && (0, JU.jsx)("div", {
          className: "GameApprovalInfoRows",
          children: jU.rows.map((UU => {
            const {
              label: jU,
              value: eU
            } = FU(UU);
            return (0, JU.jsxs)("div", {
              className: AU()("GameApprovalInfoRow", UU.passed ? "Passed" : "Failed"),
              children: [(0, JU.jsx)(qU.c, {
                name: UU.passed ? "check" : "xmark"
              }), (0, JU.jsxs)("div", {
                className: "GameApprovalInfoRowText",
                children: [(0, JU.jsx)("div", {
                  className: "GameApprovalInfoRowLabel",
                  children: jU
                }), null !== eU && (0, JU.jsx)("div", {
                  className: "GameApprovalInfoRowValue",
                  children: eU
                })]
              })]
            }, UU.kind)
          }))
        })]
      })
    }
    var aU = eU(1527),
      zU = eU(1853),
      fU = eU(1662);

    function tU(UU) {
      zU.NotificationProvider.showCustomPopup({
        body: () => (0, JU.jsx)(HU, {
          ...UU
        }),
        middleScreenPopupClassName: "ApprovalInfoPopup",
        onClose: () => {},
        unlockPointerKey: "approvalInfoPopup"
      })
    }

    function HU(UU) {
      let {
        schematicId: jU,
        canOverride: eU,
        onApprovalChanged: uU
      } = UU;
      const {
        t: AU
      } = (0, aU.P)(), {
        userContext: lU
      } = (0, KU.b)(), zU = (0, pU.d)(), [tU, HU] = (0, nU.useState)(null), [DU, RU] = (0, nU.useState)(null), [LU, SU] = (0, nU.useState)(!1), cU = (0, nU.useCallback)((() => {
        RU(null), OU.e.getGameApprovalInfo(lU, jU).then((UU => {
          zU.current && HU(UU)
        })).catch((UU => {
          console.error("Failed to get game approval info", UU), zU.current && RU(AU("studio:approvalLoadFailed"))
        }))
      }), [lU, jU, zU, AU]);
      (0, nU.useEffect)((() => {
        cU()
      }), [cU]);
      const NU = UU => {
        LU || (SU(!0), OU.e.setGameApproval(lU, jU, UU).then((() => {
          null === uU || void 0 === uU || uU(), zU.current && cU()
        })).catch((UU => {
          console.error("Failed to set game approval", UU)
        })).finally((() => {
          zU.current && SU(!1)
        })))
      };
      return (0, JU.jsxs)("div", {
        className: "ApprovalInfoPopupBody",
        children: [(0, JU.jsx)(fU.c, {
          role: "heading",
          "aria-level": 1,
          children: AU("studio:approvalTitle")
        }), !tU && !DU && (0, JU.jsx)("div", {
          className: "ApprovalInfoPopupLoader",
          children: (0, JU.jsx)(TU.e, {})
        }), DU && (0, JU.jsx)("div", {
          className: "ApprovalInfoPopupError",
          children: DU
        }), tU && (0, JU.jsxs)(JU.Fragment, {
          children: [(0, JU.jsx)(WU, {
            info: tU
          }), eU && (0, JU.jsxs)("div", {
            className: "ApprovalInfoPopupActions",
            children: [!0 !== tU.manualOverride && (0, JU.jsx)(wU.f, {
              tooltipInner: (0, JU.jsx)("div", {
                children: AU("studio:approvalApproveTooltip")
              }),
              children: (0, JU.jsxs)(FU.o, {
                className: "ApprovalInfoPopupActionButton",
                onClick: () => {
                  NU(!0)
                },
                disabled: LU,
                children: [(0, JU.jsx)(qU.c, {
                  name: "check"
                }), " ", AU("studio:approvalApprove")]
              })
            }), !1 !== tU.manualOverride && (0, JU.jsx)(wU.f, {
              tooltipInner: (0, JU.jsx)("div", {
                children: AU("studio:approvalDenyTooltip")
              }),
              children: (0, JU.jsxs)(FU.T, {
                className: "ApprovalInfoPopupActionButton",
                onClick: () => {
                  NU(!1)
                },
                disabled: LU,
                children: [(0, JU.jsx)(qU.c, {
                  name: "xmark"
                }), " ", AU("studio:approvalDeny")]
              })
            }), null !== tU.manualOverride && (0, JU.jsx)(wU.f, {
              tooltipInner: (0, JU.jsx)("div", {
                children: AU("studio:approvalClearOverrideTooltip")
              }),
              children: (0, JU.jsxs)(FU.f, {
                className: "ApprovalInfoPopupActionButton",
                onClick: () => {
                  NU(null)
                },
                disabled: LU,
                children: [(0, JU.jsx)(qU.c, {
                  name: "arrows-rotate"
                }), " ", AU("studio:approvalClearOverride")]
              })
            })]
          })]
        })]
      })
    }
  },
  9840: (UU, jU, eU) => {
    eU.d(jU, {
      d: () => KU,
      h: () => pU
    });
    var nU = eU(474),
      FU = eU(1527);
    const OU = {
      manuallyApproved: "studio:approvalStatusManuallyApproved",
      manuallyAndAutoApproved: "studio:approvalStatusManuallyAndAutoApproved",
      manuallyDenied: "studio:approvalStatusManuallyDenied",
      autoApproved: "studio:approvalStatusAutoApproved",
      notApproved: "studio:approvalStatusNotApproved",
      notIndexed: "studio:approvalStatusNotIndexed"
    };

    function pU() {
      const {
        t: UU,
        selectedLanguage: jU
      } = (0, FU.P)();
      return {
        statusText: jU => UU(OU[jU]),
        rowText: eU => {
          const OU = (UU, eU) => (0, nU.$)((0, FU.t)(jU.code, UU), 0, eU),
            pU = (jU, eU) => null === eU ? jU : UU("studio:approvalWithMinDays", {
              value: jU,
              days: eU
            });
          switch (eU.kind) {
            case "ownerAccountAge": {
              const jU = eU.ownerIsLoggedIn ? "studio:approvalAccountAgeLoggedIn" : "studio:approvalAccountAgeNotLoggedIn";
              return {
                label: UU("studio:approvalAccountAgeLabel"),
                value: pU(UU(jU, {
                  age: OU(jU, eU.accountAgeMs)
                }), eU.minAccountAgeDays)
              }
            }
            case "sinceUnbannedOrUnmuted":
              return {
                label: UU("studio:approvalSinceUnbannedLabel"), value: pU(OU("studio:approvalSinceUnbannedLabel", eU.sinceMs), eU.minDays)
              };
            case "reportHold": {
              const {
                detail: jU
              } = eU;
              if (null === jU) return {
                label: UU("studio:approvalUnderInvestigation"),
                value: null
              };
              const nU = jU.weightedReporters.toFixed(1),
                FU = jU.threshold.toFixed(1),
                pU = UU("studio:approvalReportHoldLabel", {
                  hours: jU.windowHours
                });
              if (null === jU.heldUntil) return {
                label: pU,
                value: UU("studio:approvalReportHoldValue", {
                  weightedReporters: nU,
                  threshold: FU
                })
              };
              const KU = "studio:approvalReportHoldValueHeld";
              return {
                label: pU,
                value: UU(KU, {
                  weightedReporters: nU,
                  threshold: FU,
                  time: OU(KU, jU.heldUntil - Date.now())
                })
              }
            }
          }
        }
      }
    }

    function KU(UU) {
      return null === UU.manualOverride && UU.rows.some((UU => "reportHold" === UU.kind && !UU.passed))
    }
  },
  13385: (UU, jU, eU) => {
    eU.d(jU, {
      c: () => OU
    });
    var nU = eU(70),
      FU = eU(2207);

    function OU() {
      const [UU, jU] = (0, nU.useState)(!1);
      return (0, nU.useLayoutEffect)((() => {
        let UU = !0;
        return (0, FU.h)().then((() => {
          UU && jU(!0)
        })), () => {
          UU = !1
        }
      }), []), UU
    }
  },
  13394: (UU, jU, eU) => {
    eU.d(jU, {
      e: () => WU,
      g: () => zU,
      k: () => aU,
      o: () => tU,
      q: () => fU,
      t: () => HU
    });
    var nU = eU(789),
      FU = eU(448),
      OU = eU(423),
      pU = eU(13402),
      KU = eU(474);
    const TU = {
      skyblock: [pU.d]
    };
    var wU = eU(783),
      qU = eU(136),
      uU = eU(5236),
      AU = eU(32),
      lU = eU(2427),
      JU = eU(3185);
    const WU = {
      listedVariations: null,
      backgroundImage: uU.o,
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

    function aU(UU, jU, eU) {
      var nU, FU;
      const OU = qU.b[UU];
      return (0, wU.I)(OU) ? null : {
        listedVariations: tU(UU),
        backgroundImage: (0, uU.k)(UU, (0, uU.d)(OU)),
        badges: (0, lU.filterBadges)(OU.badges),
        category: OU.type,
        title: eU(OU.title),
        variationTitle: OU.variationTitle ? eU(OU.variationTitle) : null,
        description: eU(OU.description),
        ownerSocialPreviewWithoutLocation: null,
        ccu: null !== jU ? null !== (nU = jU[UU]) && void 0 !== nU ? nU : 0 : null,
        favourites: null,
        isFavourite: null,
        useRejoinLastLobbyButton: OU.useRejoinLastLobbyButton,
        showWorldsInsteadOfCustomLobbies: OU.showWorldsInsteadOfCustomLobbies,
        canCreateCustomLobbies: null === (FU = OU.canCreateCustomLobbies) || void 0 === FU || FU,
        countdownInformation: (0, JU.k)(UU)
      }
    }

    function zU(UU, jU) {
      const eU = qU.e[UU.schematicId];
      return {
        listedVariations: [],
        backgroundImage: (0, uU.e)(UU, "large"),
        badges: [],
        category: UU.gameCategory,
        title: void 0 !== (null === eU || void 0 === eU ? void 0 : eU.title) ? jU(eU.title) : UU.name,
        variationTitle: null,
        description: void 0 !== (null === eU || void 0 === eU ? void 0 : eU.description) ? jU(eU.description) : UU.description,
        ownerSocialPreviewWithoutLocation: "owner" in UU ? UU.owner : null,
        ccu: UU.ccu,
        favourites: UU.favourites,
        isFavourite: null,
        useRejoinLastLobbyButton: "persistWorld" in UU ? UU.persistWorld : null,
        showWorldsInsteadOfCustomLobbies: !1,
        canCreateCustomLobbies: !0,
        countdownInformation: null
      }
    }

    function fU(UU, jU, eU, OU) {
      var pU;
      const KU = UU => {
          const eU = (0, nU.v)(UU),
            FU = jU.find((jU => "custom" === jU.type ? jU.schematicId === eU : jU.gameNameWithVariation === UU));
          return FU ? [...FU.recentLobbies] : []
        },
        TU = (0, lU.getRecentGameNameWithVariationLobbiesKey)(UU),
        wU = null !== (pU = AU.g.getItem(TU)) && void 0 !== pU ? pU : [],
        qU = [...KU(UU), ...wU],
        uU = [];
      for (const nU of qU)(0, FU.z)(nU) && !uU.includes(nU) && uU.push(nU);
      let JU = qU;
      if (eU) {
        const UU = KU("classic_worlds"),
          jU = qU.filter((jU => !UU.includes(jU)));
        JU = [...UU, ...jU]
      }
      const WU = [],
        aU = !1 === OU ? [] : JU;
      for (const nU of aU)(0, FU.z)(nU) || WU.includes(nU) || WU.push(nU);
      return {
        recentlyPlayedPublicLobbies: uU,
        recentlyPlayedCustomLobbies: WU
      }
    }

    function tU(UU) {
      var jU, eU, nU;
      return null !== (jU = null !== (eU = (0, OU.n)() ? function(UU) {
        for (const [jU, eU] of Object.entries(TU)) {
          const nU = [jU, ...eU.map((UU => (0, KU.Kb)(jU, UU)))];
          if (nU.includes(UU)) return nU
        }
        return null
      }(UU) : null) && void 0 !== eU ? eU : null === (nU = qU.b[UU]) || void 0 === nU ? void 0 : nU.listedVariations) && void 0 !== jU ? jU : null
    }

    function HU(UU) {
      var jU, eU;
      const nU = tU(UU);
      if (!nU || 0 === nU.length || nU.includes(UU)) return UU;
      const FU = AU.g.getItem((0, JU.o)(UU));
      return FU && nU.includes(FU) ? FU : null !== (jU = null === (eU = qU.b[UU]) || void 0 === eU ? void 0 : eU.defaultListedVariation) && void 0 !== jU ? jU : nU[0]
    }
  },
  13188: (UU, jU, eU) => {
    eU.d(jU, {
      e: () => aU,
      i: () => zU
    });
    var nU = eU(769),
      FU = eU(938),
      OU = eU(789),
      pU = eU(1383),
      KU = eU(448),
      TU = eU(2690),
      wU = eU(3185),
      qU = eU(2020),
      uU = eU(1853),
      AU = eU(1475),
      lU = eU(13183),
      JU = eU(2037),
      WU = eU(2069);

    function aU(UU, jU) {
      const eU = !0 === jU.debugResult.gameRefused,
        OU = eU || jU.code === nU.n.REQUEST_TO_MATCHMAKING ? (0, lU.h)(jU.message) : null;
      if (null !== OU) return DU(UU, UU((0, lU.o)(OU)), UU(lU.k[OU])), !0;
      if (eU) return async function(UU) {
        const {
          gameNameWithVariation: jU,
          lobbyName: eU,
          shownLobbyName: nU
        } = TU.gameBridge.latest("connectedGame"), FU = "classic" === jU && (0, KU.u)(eU) ? nU : await (0, wU.g)(UU, jU, eU);
        return "" !== FU ? UU("general:cantJoinGame", {
          game: FU
        }) : UU("general:cantJoinThisGame")
      }(UU).then((eU => {
        DU(UU, eU, jU.message)
      })), !0;
      const {
        joinFailure: pU
      } = jU.debugResult, qU = "refused" === (null === pU || void 0 === pU ? void 0 : pU.at) ? pU.code : null;
      return qU === FU.c.reviewLobbyEmpty.code ? (DU(UU, UU("general:cantJoinThisGame"), FU.c.reviewLobbyEmpty.text), !0) : qU === FU.c.schematicNotPublished.code ? (async function(UU, jU) {
        const eU = fU(),
          nU = await HU(eU);
        if (null === nU || nU.gamePublished || !await async function(UU) {
            const jU = await AU.userContextManager.getCurrentUserContext();
            return !jU.playerHasRank("developer") || jU.getPlayerName() === UU.owner.name
          }(nU)) return void DU(UU, UU("general:cantJoinThisGame"), jU);
        await tU(UU, "rocket-launch", UU("studio:gameNotPublishedTitle", {
          game: nU.name
        }), UU("studio:publishInStudio"), eU)
      }(UU, jU.message), !0) : (qU === FU.c.schematicBanned.code || qU === FU.c.customGameTakenDown.code) && (HU(fU()).then((jU => {
        zU(UU, jU)
      })), !0)
    }

    function zU(UU, jU) {
      !0 !== (null === jU || void 0 === jU ? void 0 : jU.takenDown) ? DU(UU, UU("general:cantJoinThisGame"), FU.c.customGameTakenDown.text) : tU(UU, "lock", UU("studio:gameTakenDownTitle", {
        game: jU.name
      }), UU("studio:viewInStudio"), jU.schematicId)
    }

    function fU() {
      return (0, OU.v)(TU.gameBridge.latest("connectedGame").gameNameWithVariation)
    }
    async function tU(UU, jU, eU, nU, FU) {
      !0 === await uU.NotificationProvider.showPromptPopup({
        icon: jU,
        title: eU,
        confirmText: nU,
        cancelText: UU("general:cancel")
      }).getResult() && (0, JU.navigatePreserveSearch)((0, WU.q)((0, pU.d)(FU), "manage"))
    }
    async function HU(UU) {
      try {
        return await qU.e.getGame(await AU.userContextManager.getCurrentUserContext(), UU, !0)
      } catch (jU) {
        return (0, qU.f)(jU) || console.error(`Failed to get game ${UU}`, jU), null
      }
    }

    function DU(UU, jU, eU) {
      uU.NotificationProvider.showPromptPopup({
        icon: "lock",
        title: jU,
        subtitle: eU,
        confirmText: UU("general:ok"),
        cancelText: ""
      })
    }
  },
  13183: (UU, jU, eU) => {
    eU.d(jU, {
      b: () => OU,
      d: () => TU,
      e: () => pU,
      f: () => qU,
      h: () => uU,
      k: () => lU,
      o: () => AU
    });
    var nU = eU(938),
      FU = eU(7241);

    function OU(UU) {
      return pU(UU) === nU.c.gameOrPluginOnPlayerAuthRejected.code
    }

    function pU(UU) {
      return "object" === typeof UU && null !== UU ? UU.code : void 0
    }
    const KU = new Set([nU.c.failedConnectionArgs.code, nU.c.failedConnectionArgs2.code, nU.c.failedConnectionArgs4.code, nU.c.failedConnectionArgs5.code]);

    function TU(UU) {
      return "refused" === (null === UU || void 0 === UU ? void 0 : UU.at) && KU.has(UU.code)
    }
    let wU = 0;

    function qU() {
      return wU++, 1 === wU ? "general:joinNotVerified" : "general:joinNotVerifiedAgain"
    }

    function uU(UU) {
      var jU;
      return null !== (jU = Object.keys(FU.d).find((jU => FU.d[jU] === UU))) && void 0 !== jU ? jU : null
    }

    function AU(UU) {
      return "notWhitelisted" === UU ? "customLobby:cantJoinNotWhitelistedTitle" : "customLobby:cantJoinWorld"
    }
    const lU = {
      private: "customLobby:cantJoinPrivate",
      notWhitelisted: "customLobby:cantJoinNotWhitelisted",
      banned: "customLobby:cantJoinBanned",
      adminLocked: "customLobby:cantJoinAdminLocked"
    }
  },
  13402: (UU, jU, eU) => {
    eU.d(jU, {
      d: () => FU,
      e: () => nU
    });
    const nU = "skyblockSkills",
      FU = "skills_test_gym"
  }
};
Object.freeze(modules);
for (const UU in modules) Object.freeze(modules[UU]);