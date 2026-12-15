export const id = 169;
export const ids = [169];
export const modules = {
  41642: (DD, JD, FD) => {
    FD.d(JD, {
      e: () => SD
    });
    var kD = FD(1530),
      sD = FD(1313),
      UD = FD(1319),
      xD = FD.n(UD),
      dD = FD(66),
      uD = FD(1927),
      pD = FD(4801),
      zD = FD(1447),
      jD = FD(3945),
      tD = FD(1875),
      eD = FD(4724),
      yD = FD(4467),
      hD = FD(4850),
      rD = FD(1385),
      GD = FD(1349);
    const BD = 15e3,
      LD = 2500;

    function SD(DD) {
      var JD;
      let {
        eventName: FD,
        inPlace: UD = !1,
        children: SD
      } = DD;
      const {
        t: nD
      } = (0, zD.I)(), qD = sD.c[FD], [ID, cD] = (0, dD.useState)((() => Date.now() >= qD.endsAt.getTime())), [CD, ZD] = (0, dD.useState)("overall"), VD = function(DD, JD) {
        const {
          userContext: FD,
          isUserContextUpdating: kD
        } = (0, rD.b)(), sD = `${DD}:${JD}`, [UD, xD] = (0, dD.useState)({
          requestKey: sD,
          leaderboard: {
            status: "loading"
          }
        });
        return (0, dD.useEffect)((() => {
          if (kD) return;
          let UD, dD = !1;
          const pD = async () => {
            if ("visible" === document.visibilityState) try {
              const kD = await uD.b.getGameEventLeaderboard(FD, {
                event: DD,
                scope: JD
              });
              dD || xD({
                requestKey: sD,
                leaderboard: {
                  status: "loaded",
                  leaderboard: kD
                }
              })
            } catch {
              dD || xD((DD => DD.requestKey === sD && "loaded" === DD.leaderboard.status ? DD : {
                requestKey: sD,
                leaderboard: {
                  status: "unavailable"
                }
              }))
            }
            dD || (UD = setTimeout(pD, BD))
          };
          return pD(), () => {
            dD = !0, clearTimeout(UD)
          }
        }), [DD, JD, sD, FD, kD]), UD.requestKey === sD ? UD.leaderboard : {
          status: "loading"
        }
      }(FD, CD), bD = function(DD) {
        const JD = (0, dD.useRef)(null),
          FD = (0, dD.useRef)(0),
          kD = (0, dD.useRef)(),
          [sD, UD] = (0, dD.useState)({});
        return (0, dD.useEffect)((() => {
          const sD = null === DD || void 0 === DD ? void 0 : DD.entries;
          if (!sD) return;
          const xD = new Map(sD.map((DD => [DD.player.name, DD.value]))),
            dD = JD.current;
          if (JD.current = xD, null === dD) return;
          const uD = {};
          for (const [DD, JD] of xD) {
            const kD = dD.get(DD);
            void 0 !== kD && JD > kD && (uD[DD] = {
              amount: JD - kD,
              key: FD.current++
            })
          }
          0 !== Object.keys(uD).length && (UD(uD), clearTimeout(kD.current), kD.current = setTimeout((() => {
            UD({})
          }), LD))
        }), [DD]), (0, dD.useEffect)((() => () => {
          clearTimeout(kD.current)
        }), []), sD
      }("loaded" === VD.status ? VD.leaderboard : null), TD = function(DD) {
        const [JD, FD] = (0, dD.useState)(null), kD = "loaded" === DD.status ? DD.leaderboard.goalProgress : void 0;
        return (0, dD.useEffect)((() => {
          kD && FD(kD)
        }), [kD]), JD
      }(VD), iD = jD.h[`profileEffect_${qD.prizePack}`], mD = iD ? null : (0, pD.e)(qD.prizePack);
      if (ID) return null;
      const KD = "loaded" === VD.status ? VD.leaderboard : null,
        ED = null !== (JD = null === KD || void 0 === KD ? void 0 : KD.entries) && void 0 !== JD ? JD : null,
        YD = null !== KD && void 0 !== KD && KD.own && null !== ED && !ED.some((DD => DD.isOwn)) ? KD.own : null;
      return (0, GD.jsx)("section", {
        className: xD()("GameEventPanel", "AnimFadeIn", {
          GameEventPanelInPlace: UD
        }),
        children: (0, GD.jsxs)(kD.e, {
          level: 3,
          size: "medium",
          className: "GameEventPanelCard",
          children: [(0, GD.jsxs)("div", {
            className: "GameEventPanelInfo",
            children: [(0, GD.jsxs)("div", {
              className: "GameEventPanelStatus",
              children: [(0, GD.jsxs)("span", {
                className: "GameEventPanelLive",
                children: [(0, GD.jsx)("span", {
                  className: "GameEventPanelLiveDot"
                }), nD("gameEvents:live")]
              }), (0, GD.jsxs)("span", {
                className: "GameEventPanelEndsIn",
                children: [nD("gameEvents:endsIn"), (0, GD.jsx)(yD.d, {
                  toTime: qD.endsAt,
                  onReachEndOfCountdown: () => {
                    cD(!0)
                  }
                })]
              })]
            }), (0, GD.jsx)("h2", {
              className: "GameEventPanelTitle",
              children: nD(qD.titleKey)
            }), qD.descriptionKey && (0, GD.jsx)("p", {
              className: "GameEventPanelDescription",
              children: nD(qD.descriptionKey)
            }), (0, GD.jsxs)("div", {
              className: "GameEventPanelPrize",
              children: [(0, GD.jsxs)("div", {
                className: "GameEventPanelPrizeSummary",
                children: [(iD || mD) && (0, GD.jsxs)("div", {
                  className: "GameEventPanelPrizePreview",
                  children: [iD && (0, GD.jsx)(iD, {}), mD && (0, GD.jsx)("img", {
                    className: "GameEventPanelPrizeImage",
                    src: mD,
                    alt: ""
                  })]
                }), (0, GD.jsxs)("div", {
                  className: "GameEventPanelPrizeText",
                  children: [(0, GD.jsx)("div", {
                    className: "GameEventPanelPrizeLabel",
                    children: nD("gameEvents:prize")
                  }), (0, GD.jsx)("div", {
                    className: "GameEventPanelPrizeName",
                    children: nD(qD.prizeNameKey)
                  })]
                })]
              }), (0, GD.jsx)(fD, {
                event: qD,
                progress: TD
              })]
            })]
          }), (0, GD.jsxs)("div", {
            className: "GameEventPanelLeaderboard",
            children: [(0, GD.jsxs)("div", {
              className: "GameEventPanelLeaderboardHeader",
              children: [(0, GD.jsx)("h3", {
                className: "GameEventPanelLeaderboardTitle",
                children: nD(qD.leaderboard.titleKey)
              }), (0, GD.jsx)(hD.c, {
                ariaLabel: nD("gameEvents:leaderboardScope"),
                options: sD.b.map((DD => ({
                  value: DD,
                  label: nD(`gameEvents:${DD}Scope`)
                }))),
                value: CD,
                onChange: ZD
              })]
            }), "loading" === VD.status && (0, GD.jsx)("div", {
              className: "GameEventPanelLeaderboardLoader AnimFadeIn",
              children: (0, GD.jsx)(tD.c, {})
            }), ("unavailable" === VD.status || "loaded" === VD.status && null === ED) && (0, GD.jsx)("div", {
              className: "GameEventPanelLeaderboardMessage",
              children: nD("gameEvents:leaderboardUnavailable")
            }), null !== ED && 0 === ED.length && (0, GD.jsx)("div", {
              className: "GameEventPanelLeaderboardMessage",
              children: nD("friends" === CD ? "gameEvents:friendsLeaderboardEmpty" : "gameEvents:leaderboardEmpty")
            }), null !== ED && ED.length > 0 && (0, GD.jsx)("ol", {
              className: "GameEventPanelRows",
              children: ED.map((DD => {
                const JD = bD[DD.player.name];
                return (0, GD.jsxs)("li", {
                  className: xD()("GameEventPanelRow", {
                    GameEventPanelRowOwn: DD.isOwn,
                    GameEventPanelRowTop: DD.rank <= 3
                  }),
                  children: [(0, GD.jsxs)("span", {
                    className: "GameEventPanelRank",
                    children: ["#", DD.rank]
                  }), (0, GD.jsx)("div", {
                    className: "GameEventPanelPlayer",
                    children: (0, GD.jsx)(eD.d, {
                      playerSocialPreview: {
                        ...DD.player,
                        location: {
                          status: "offline"
                        }
                      },
                      showLocation: !1
                    })
                  }), void 0 !== JD && (0, GD.jsxs)("span", {
                    className: "GameEventPanelGain",
                    children: ["+", JD.amount.toLocaleString()]
                  }, JD.key), (0, GD.jsx)("span", {
                    className: "GameEventPanelScore",
                    children: DD.value.toLocaleString()
                  })]
                }, DD.player.name)
              }))
            }), YD && (0, GD.jsxs)("div", {
              className: "GameEventPanelRow GameEventPanelRowOwn GameEventPanelOwnRow",
              children: [(0, GD.jsxs)("span", {
                className: "GameEventPanelRank",
                children: ["#", YD.rank.toLocaleString()]
              }), (0, GD.jsx)("span", {
                className: "GameEventPanelPlayer",
                children: nD("gameEvents:yourPlace")
              }), (0, GD.jsx)("span", {
                className: "GameEventPanelScore",
                children: YD.value.toLocaleString()
              })]
            })]
          }), SD]
        })
      })
    }

    function fD(DD) {
      let {
        event: JD,
        progress: FD
      } = DD;
      const {
        t: kD
      } = (0, zD.I)(), sD = null !== FD && JD.prizeGoals.some(((DD, JD) => FD[JD] >= DD.target));
      let UD = 1 === JD.prizeGoals.length ? "gameEvents:goalHeading" : "gameEvents:goalsHeading";
      return sD && (UD = "gameEvents:prizeEarned"), (0, GD.jsxs)("div", {
        className: "GameEventPanelGoals",
        children: [(0, GD.jsx)("div", {
          className: "GameEventPanelGoalsHeading",
          children: kD(UD)
        }), (0, GD.jsx)("div", {
          className: "GameEventPanelGoalRow",
          children: JD.prizeGoals.map(((DD, JD) => {
            const sD = null === FD ? null : Math.min(FD[JD], DD.target);
            return (0, GD.jsxs)(dD.Fragment, {
              children: [JD > 0 && (0, GD.jsx)("div", {
                className: "GameEventPanelGoalsOr",
                children: kD("gameEvents:goalsOr")
              }), (0, GD.jsxs)("div", {
                className: xD()("GameEventPanelGoal", {
                  GameEventPanelGoalDone: sD === DD.target
                }),
                children: [(0, GD.jsx)("span", {
                  className: "GameEventPanelGoalLabel",
                  children: kD(DD.labelKey)
                }), (0, GD.jsxs)("div", {
                  className: "GameEventPanelGoalBar",
                  children: [(0, GD.jsx)("div", {
                    className: "GameEventPanelGoalBarFill",
                    style: {
                      width: (null !== sD && void 0 !== sD ? sD : 0) / DD.target * 100 + "%"
                    }
                  }), null !== sD && (0, GD.jsxs)("span", {
                    className: "GameEventPanelGoalCount",
                    children: [sD.toLocaleString(), " / ", DD.target.toLocaleString()]
                  })]
                })]
              })]
            }, DD.board)
          }))
        })]
      })
    }
  },
  41633: (DD, JD, FD) => {
    FD.r(JD), FD.d(JD, {
      default: () => EJ
    });
    var kD = FD(1530),
      sD = FD(414),
      UD = FD(4987),
      xD = FD(4928),
      dD = FD(5e3),
      uD = FD(6306),
      pD = FD(1447),
      zD = FD(27),
      jD = FD(2481),
      tD = FD(1761),
      eD = FD(1862),
      yD = FD(1319),
      hD = FD.n(yD),
      rD = FD(2204),
      GD = FD(66),
      BD = FD(84),
      LD = FD(3109),
      SD = FD(123),
      fD = FD(2071),
      nD = FD(1385),
      qD = FD(6155),
      ID = FD(6770),
      cD = FD(4467),
      CD = FD(2677),
      ZD = FD(6289),
      VD = FD(41642),
      bD = FD(2458),
      TD = FD(1349);

    function iD(DD) {
      var JD;
      let {
        leaderboard: FD,
        children: kD
      } = DD;
      const sD = null === (JD = (0, bD.g)()) || void 0 === JD ? void 0 : JD.gameSide;
      return void 0 === sD ? (0, TD.jsx)(TD.Fragment, {
        children: kD
      }) : (0, TD.jsx)(sD, {
        leaderboard: FD,
        children: kD
      })
    }
    var mD = FD(1972),
      KD = FD(2036),
      ED = FD(1304),
      YD = FD(1207),
      MD = FD(6275);

    function ND(DD) {
      let {
        gameNameWithVariation: JD
      } = DD;
      const FD = (0, mD.y)(JD),
        [kD, sD] = (0, GD.useState)(null);
      if ((0, GD.useEffect)((() => {
          if (!FD) return;
          let DD = !0;
          return (0, KD.h)(FD).then((JD => {
            DD && sD(JD)
          })).catch((DD => {
            console.error(`Failed to load the page copy for ${FD.name}`, DD)
          })), () => {
            DD = !1
          }
        }), [FD]), !FD || !kD || kD.name !== FD.name) return null;
      const UD = (0, KD.g)(kD),
        xD = new Set((0, ED.d)((0, YD.m)()).map((DD => (0, mD.p)(DD)))),
        dD = kD.similarGames.filter((DD => xD.has((0, mD.p)(DD))));
      return (0, TD.jsx)("div", {
        className: "GamePageContent",
        children: (0, TD.jsxs)("div", {
          className: "GamePageContentColumns",
          children: [(0, TD.jsxs)("section", {
            className: "GamePageContentSection",
            children: [(0, TD.jsx)("h2", {
              children: UD.whatIs
            }), kD.whatIs.map((DD => (0, TD.jsx)("p", {
              children: DD
            }, DD)))]
          }), (0, TD.jsxs)("section", {
            className: "GamePageContentSection",
            children: [(0, TD.jsx)("h2", {
              children: UD.howToPlay
            }), kD.howToPlay.map((DD => (0, TD.jsx)("p", {
              children: DD
            }, DD)))]
          }), (0, TD.jsxs)("section", {
            className: "GamePageContentSection",
            children: [(0, TD.jsx)("h2", {
              children: UD.features
            }), (0, TD.jsx)("ul", {
              children: kD.features.map((DD => (0, TD.jsx)("li", {
                children: DD
              }, DD)))
            })]
          }), (0, TD.jsxs)("aside", {
            className: "GamePageContentSection",
            children: [(0, TD.jsx)("h2", {
              children: UD.tips
            }), (0, TD.jsx)("ul", {
              children: kD.tips.map((DD => (0, TD.jsx)("li", {
                children: DD
              }, DD)))
            })]
          }), (0, TD.jsxs)("section", {
            className: "GamePageContentSection GamePageContentFaq",
            children: [(0, TD.jsx)("h2", {
              children: UD.faq
            }), kD.faq.map((DD => {
              let {
                question: JD,
                answer: FD
              } = DD;
              return (0, TD.jsxs)("div", {
                className: "GamePageContentFaqItem",
                children: [(0, TD.jsx)("h3", {
                  children: JD
                }), (0, TD.jsx)("p", {
                  children: FD
                })]
              }, JD)
            }))]
          }), dD.length > 0 && (0, TD.jsxs)("nav", {
            className: "GamePageContentSection GamePageContentSimilarGamesSection",
            children: [(0, TD.jsx)("h2", {
              children: UD.similarGames
            }), (0, TD.jsx)("ul", {
              className: "GamePageContentSimilarGames",
              children: dD.map((DD => (0, TD.jsx)("li", {
                children: (0, TD.jsx)(MD.h, {
                  source: {
                    type: "game",
                    gameNameWithVariation: DD
                  },
                  entrySource: "other",
                  gameWidth: "100%",
                  useLongRatio: !0
                })
              }, DD)))
            })]
          })]
        })
      })
    }
    var aD = FD(1875),
      RD = FD(1788),
      HD = FD(105),
      oD = FD(1927),
      gD = FD(1393),
      vD = FD(38871),
      PD = FD(2157),
      lD = FD(1952),
      OD = FD(1942),
      QD = FD(2068),
      XD = FD(1887),
      wD = FD(1748),
      WD = FD(3086),
      AD = FD(4724),
      DJ = FD(748),
      JJ = FD(734),
      FJ = FD(424),
      kJ = FD(1299),
      sJ = FD(1968),
      UJ = FD(1169),
      xJ = FD(1165),
      dJ = FD(18),
      uJ = FD(4349),
      pJ = FD(128),
      zJ = FD(4325),
      jJ = FD(409),
      tJ = FD(9334),
      eJ = FD(3016),
      yJ = FD(1558);

    function hJ(DD) {
      let {
        preview: JD,
        isBroken: FD
      } = DD;
      const kD = null === JD ? null : (0, xD.f)(JD, "small"),
        sD = (0, UD.e)(null !== kD && void 0 !== kD ? kD : xD.p);
      return null === JD ? (0, TD.jsx)("div", {
        className: hD()("FeaturedGamesPopupSlotThumbnail FeaturedGamesPopupSlotThumbnailEmpty", {
          FeaturedGamesPopupSlotThumbnailBroken: FD
        }),
        children: (0, TD.jsx)(RD.e, {
          name: FD ? "triangle-exclamation" : "star"
        })
      }) : (0, TD.jsx)("div", {
        className: hD()("FeaturedGamesPopupSlotThumbnail", uD.i),
        style: (0, uD.h)(sD),
        role: "img",
        "aria-label": JD.name,
        children: (0, TD.jsx)(uD.e, {
          image: sD
        })
      })
    }

    function rJ(DD) {
      let {
        schematicId: JD,
        gameName: FD
      } = DD;
      const {
        userContext: kD
      } = (0, nD.b)(), UD = (0, eJ.b)(), [xD, dD] = (0, GD.useState)(null), [uD, pD] = (0, GD.useState)(null), [zD, jD] = (0, GD.useState)(!1), tD = (0, GD.useCallback)((() => {
        pD(null), oD.b.getFeaturedGames(kD).then((DD => {
          UD.current && dD(DD.slots)
        })).catch((DD => {
          console.error("Failed to get featured games", DD), UD.current && pD("Failed to load featured games")
        }))
      }), [kD, UD]);
      (0, GD.useEffect)((() => {
        tD()
      }), [tD]);
      const yD = (DD, JD) => {
        zD || (jD(!0), oD.b.setFeaturedGame(kD, DD, JD).then((() => {
          UD.current && tD()
        })).catch((DD => {
          console.error("Failed to set featured game", DD), UD.current && pD("Failed to update the featured slot")
        })).finally((() => {
          UD.current && jD(!1)
        })))
      };
      return (0, TD.jsxs)("div", {
        className: "FeaturedGamesPopupBody",
        children: [(0, TD.jsx)(yJ.c, {
          role: "heading",
          "aria-level": 1,
          children: "Featured Games"
        }), !xD && !uD && (0, TD.jsx)("div", {
          className: "FeaturedGamesPopupLoader",
          children: (0, TD.jsx)(aD.c, {})
        }), uD && (0, TD.jsx)("div", {
          className: "FeaturedGamesPopupError",
          children: uD
        }), xD && (0, TD.jsxs)(TD.Fragment, {
          children: [(0, TD.jsx)("div", {
            className: "FeaturedGamesPopupSlots",
            children: xD.map((DD => {
              const FD = DD.schematicId === JD,
                kD = null === DD.schematicId,
                {
                  categoryGroup: UD
                } = sD.J[DD.slotId];
              return (0, TD.jsxs)("div", {
                className: "FeaturedGamesPopupSlot",
                children: [(0, TD.jsx)(hJ, {
                  preview: DD.preview,
                  isBroken: !kD
                }), (0, TD.jsxs)("div", {
                  className: "FeaturedGamesPopupSlotText",
                  children: [(0, TD.jsxs)("div", {
                    className: "FeaturedGamesPopupSlotLabel",
                    children: [(0, sD.mb)(UD), " \xb7 position", " ", (0, sD.N)(DD.slotId, sD.Rb) + 1, " of", " ", (0, sD.Ob)(UD, sD.Rb)]
                  }), kD && (0, TD.jsx)("div", {
                    className: "FeaturedGamesPopupSlotEmpty",
                    children: "Empty"
                  }), !kD && null !== DD.preview && (0, TD.jsx)("div", {
                    className: "FeaturedGamesPopupSlotGame",
                    children: DD.preview.name
                  }), !kD && null === DD.preview && (0, TD.jsxs)("div", {
                    className: "FeaturedGamesPopupSlotMissing",
                    children: [(0, TD.jsx)(RD.e, {
                      name: "triangle-exclamation"
                    }), " Pinned game is no longer published"]
                  })]
                }), (0, TD.jsxs)("div", {
                  className: "FeaturedGamesPopupSlotActions",
                  children: [kD && (0, TD.jsxs)(eD.v, {
                    className: "FeaturedGamesPopupSlotButton",
                    onClick: () => {
                      yD(DD.slotId, JD)
                    },
                    disabled: zD,
                    children: [(0, TD.jsx)(RD.e, {
                      name: "star"
                    }), " Feature here"]
                  }), !kD && !FD && (0, TD.jsxs)(eD.X, {
                    className: "FeaturedGamesPopupSlotButton",
                    onClick: () => {
                      yD(DD.slotId, JD)
                    },
                    disabled: zD,
                    children: [(0, TD.jsx)(RD.e, {
                      name: "star"
                    }), " Replace"]
                  }), !kD && (0, TD.jsxs)(eD.S, {
                    className: "FeaturedGamesPopupSlotButton",
                    onClick: () => {
                      yD(DD.slotId, null)
                    },
                    disabled: zD,
                    children: [(0, TD.jsx)(RD.e, {
                      name: "xmark"
                    }), " Clear"]
                  })]
                })]
              }, DD.slotId)
            }))
          }), (0, TD.jsx)("p", {
            className: "FeaturedGamesPopupHint",
            children: "A game leaves its slot once it ranks higher on its own."
          })]
        })]
      })
    }
    var GJ = FD(7039),
      BJ = FD(2224),
      LJ = FD(6813),
      SJ = FD(6184);
    const fJ = 8,
      nJ = 12;

    function qJ(DD) {
      let {
        customLobbies: JD,
        favouriteLobbies: FD,
        toggleLikeLobby: kD,
        showReport: sD
      } = DD;
      const [UD, xD] = (0, GD.useState)(fJ);
      return (0, GD.useEffect)((() => {
        if (UD >= JD.length) return;
        let DD = !0;
        return (0, SJ.g)().then((() => {
          DD && xD(UD + nJ)
        })), () => {
          DD = !1
        }
      }), [UD, JD.length]), (0, TD.jsx)(TD.Fragment, {
        children: JD.slice(0, UD).map((DD => (0, TD.jsx)(LJ.f, {
          customLobby: DD,
          favouriteLobbies: FD,
          toggleLikeLobby: kD,
          showReport: sD
        }, DD.name)))
      })
    }
    var IJ = FD(6817),
      cJ = FD(6831),
      CJ = FD(6789),
      ZJ = FD(6346),
      VJ = FD(6976),
      bJ = FD(3100),
      TJ = FD(2100);
    var iJ = FD(12279);
    var mJ = FD(12649);
    const KJ = (0, zJ.c)() ? (0, GD.lazy)((() => Promise.all([FD.e(250), FD.e(315), FD.e(249), FD.e(326), FD.e(295)]).then((() => FD(55352))))) : null;

    function EJ() {
      const {
        gameNameWithVariation: DD
      } = (0, lD.u)();
      if ((0, GD.useEffect)(ZJ.l, []), DD && (0, DJ.v)(DD)) return (0, TD.jsx)(YJ, {
        urlId: DD
      }, DD);
      const JD = DD && (0, JJ.n)(DD) ? DD : "firstParty";
      return (0, TD.jsx)(NJ, {}, JD)
    }

    function YJ(DD) {
      let {
        urlId: JD
      } = DD;
      const {
        t: FD
      } = (0, pD.I)(), {
        userContext: kD,
        isUserContextUpdating: sD
      } = (0, nD.b)(), UD = (0, GD.useMemo)((() => (0, PD.i)(JD)), [JD]);
      (0, GD.useMemo)((() => {
        if (null === UD) return;
        const DD = gD.userContextManager.peekCurrentUserContext();
        (null !== DD ? oD.b.getGame(DD, UD.schematicId) : gD.userContextManager.getCurrentUserContext().then((DD => oD.b.getGame(DD, UD.schematicId)))).catch((DD => {
          null === (0, oD.h)(DD) && console.error(`Failed to get the custom game ${UD.schematicId}`, DD), (0, PD.f)(JD)
        }))
      }), [UD, JD]);
      const [xD, dD] = (0, GD.useState)(null), uD = (0, vD.d)();
      (0, GD.useEffect)((() => {
        if (null !== UD || sD) return;
        let DD = !0;
        return oD.b.getGameByUrlId(kD, JD).then((kD => {
          DD && (kD.takenDown ? MJ(FD, kD) : dD({
            urlId: JD,
            game: kD
          }))
        })).catch((kD => {
          const sD = null !== (0, oD.h)(kD);
          sD || console.error(`Failed to find the custom game with urlId ${JD}`, kD), DD && (sD ? MJ(FD, null) : (0, OD.navigateToHomePage)())
        })), () => {
          DD = !1
        }
      }), [JD, UD, sD, kD, FD]);
      const zD = null !== UD && void 0 !== UD ? UD : (null === xD || void 0 === xD ? void 0 : xD.urlId) === JD ? xD.game : null;
      return null === zD ? (0, TD.jsx)(aD.c, {}) : uD ? (0, TD.jsx)(NJ, {
        gameNameWithVariation: (0, JJ.D)(zD.schematicId),
        knownCustomGame: zD
      }, zD.schematicId) : null
    }

    function MJ(DD, JD) {
      (0, OD.navigateToHomePage)(), (0, iJ.e)(DD, JD)
    }

    function NJ(DD) {
      var JD, FD, xD, dD, zD, yD, LD, bD;
      let {
        gameNameWithVariation: KD,
        knownCustomGame: ED = null
      } = DD;
      const {
        t: YD
      } = (0, pD.I)();
      (0, uJ.k)();
      const MD = (0, uJ.q)(),
        {
          userContext: aD,
          isUserContextUpdating: gD
        } = (0, nD.b)(),
        vD = (0, CJ.g)(),
        PD = (0, OD.useNavigatePreserveSearch)(),
        XD = (0, lD.u)(),
        DJ = (0, GD.useMemo)((() => KD ? {
          gameNameWithVariation: KD
        } : XD), [KD, XD]),
        zJ = (0, UJ.o)(DJ),
        eJ = (0, GD.useMemo)((() => {
          const DD = (0, mJ.p)(zJ.gameNameWithVariation);
          return DD === zJ.gameNameWithVariation ? zJ : {
            ...zJ,
            gameNameWithVariation: DD
          }
        }), [zJ]);
      (0, GD.useEffect)((() => {
        const DD = zJ.gameNameWithVariation;
        eJ.gameNameWithVariation !== DD && DD !== (0, FJ.cc)(DD) && PD((0, mD.t)(eJ.gameNameWithVariation), {
          replace: !0
        })
      }), [eJ.gameNameWithVariation, zJ.gameNameWithVariation, PD]);
      const yJ = (0, bJ.k)({
        kind: "play",
        gameNameWithVariation: eJ.gameNameWithVariation,
        lobbyName: null
      });
      var hJ;
      hJ = zJ.gameNameWithVariation, (0, GD.useEffect)((() => (TJ.c.setViewingGame(hJ), () => {
        TJ.c.setViewingGame(null)
      })), [hJ]);
      const [SJ, fJ] = (0, GD.useState)(""), nJ = GD.useRef(null), [ZJ, iJ] = (0, GD.useState)(), EJ = (0, JJ.n)(eJ.gameNameWithVariation), YJ = (0, GD.useMemo)((() => EJ ? null : (0, mJ.j)(eJ.gameNameWithVariation, MD, YD)), [EJ, eJ.gameNameWithVariation, MD, YD]), [NJ, RJ] = (0, GD.useState)(!1), [HJ, oJ] = (0, GD.useState)(null), [gJ, vJ] = (0, GD.useState)((() => ED ? (0, mJ.g)(ED, YD) : mJ.d)), PJ = null !== YJ && void 0 !== YJ ? YJ : gJ, [lJ] = (0, GD.useState)(PJ === mJ.d), OJ = (0, UD.e)(PJ.backgroundImage, {
        keepPrevious: !0,
        decode: !0
      }), {
        recentlyPlayedPublicLobbies: QJ,
        recentlyPlayedCustomLobbies: XJ
      } = (0, GD.useMemo)((() => (0, mJ.o)(eJ.gameNameWithVariation, vD, PJ.showWorldsInsteadOfCustomLobbies, PJ.canCreateCustomLobbies)), [eJ.gameNameWithVariation, vD, PJ.showWorldsInsteadOfCustomLobbies, PJ.canCreateCustomLobbies]), [wJ, WJ] = (0, GD.useState)(!0), [AJ, DF] = (0, GD.useState)([]), [JF, FF] = (0, GD.useState)(null), [kF, sF] = (0, GD.useState)("explore"), UF = (0, GD.useRef)(!1), xF = (0, GD.useCallback)((DD => {
        (0, BD.unstable_batchedUpdates)((() => {
          iJ(DD), vJ((JD => ({
            ...(0, mJ.g)(DD, YD),
            isFavourite: JD.isFavourite
          })))
        }))
      }), [YD]);
      (0, GD.useEffect)((() => {
        null === dJ.e.get("gameEntrySource") && (0, dJ.m)("gameInformationPageDirect")
      }), []);
      const dF = (0, GD.useRef)(null);
      (0, GD.useEffect)((() => {
        const DD = DD => {
            dF.current = DD.target instanceof Element ? DD.target.closest("a, button") : null
          },
          JD = DD => {
            "Tab" === DD.key && (dF.current = null)
          };
        return document.addEventListener("pointerdown", DD, !0), document.addEventListener("keydown", JD, !0), () => {
          document.removeEventListener("pointerdown", DD, !0), document.removeEventListener("keydown", JD, !0)
        }
      }), []), (0, qD.c)("Enter", (DD => {
        const JD = DD.target instanceof Element ? DD.target : null;
        if (DD.defaultPrevented || null !== JD && void 0 !== JD && JD.closest("input, textarea, select")) return;
        const FD = null === JD || void 0 === JD ? void 0 : JD.closest("a, button");
        FD && FD !== dF.current || (DD.preventDefault(), BF())
      })), (0, ID.c)(OD.navigateToHomePage);
      const uF = QJ.length > 0 || XJ.length > 0,
        pF = QJ[0],
        zF = yJ.asksLeader || !PJ.useRejoinLastLobbyButton || 0 === QJ.length,
        jF = EJ && null === PJ.ownerSocialPreviewWithoutLocation,
        tF = aD.getPlayerName() === (null === ZJ || void 0 === ZJ || null === (JD = ZJ.owner) || void 0 === JD ? void 0 : JD.name),
        eF = null !== (FD = null === (xD = PJ.badges.find((DD => "event" === DD.type))) || void 0 === xD ? void 0 : xD.event) && void 0 !== FD ? FD : null,
        yF = zF ? eD.q : eD.h,
        hF = function(DD, JD, FD, kD) {
          const sD = void 0 === JD || FD ? null : kD("homePage:rejoinLobbyNumber", {
            number: JD
          });
          return DD.length > 0 ? {
            target: DD,
            label: kD("general:join"),
            reserveLabel: sD
          } : {
            target: JD,
            label: null !== sD && void 0 !== sD ? sD : kD("general:join"),
            reserveLabel: null
          }
        }(SJ, pF, !zF, YD),
        rF = (0, TD.jsx)(tD.f, {
          tooltipInner: (0, TD.jsx)("div", {
            children: YD("homePage:quickPlayInfo")
          }),
          hoverOnly: !0,
          children: (0, TD.jsx)(yF, {
            className: "GameInformationButton",
            padDefaultFocus: zF,
            disabled: yJ.requested,
            onClick: () => {
              BF()
            },
            children: (0, TD.jsxs)("div", {
              className: "GameInformationButtonInner",
              children: [zF && !yJ.requested && (0, TD.jsxs)(TD.Fragment, {
                children: [(0, TD.jsx)(RD.e, {
                  name: "play"
                }), " "]
              }), (0, bJ.b)(YD, yJ, "homePage:quickPlay")]
            })
          })
        });
      (0, GD.useEffect)((() => {
        if (!EJ || gD) return;
        let DD = !0;
        const JD = (0, JJ.y)(eJ.gameNameWithVariation);
        return oD.b.getGame(aD, JD).then((JD => {
          DD && (JD.takenDown ? oJ({
            ownGame: JD
          }) : xF(JD))
        })).catch((JD => {
          const FD = null !== (0, oD.h)(JD);
          FD || console.error("Failed to get Custom Game information", JD), DD && (FD ? oJ({
            ownGame: null
          }) : (0, OD.navigateToHomePage)())
        })), oD.b.getFavouriteGames(aD).then((FD => {
          DD && vJ((DD => ({
            ...DD,
            isFavourite: FD.includes(JD)
          })))
        })).catch((JD => {
          console.error("Failed to get favourite games", JD), DD && RJ(!0)
        })), () => {
          DD = !1
        }
      }), [EJ, gD, eJ.gameNameWithVariation, xF, aD]), (0, GD.useEffect)((() => {
        null !== HJ && MJ(YD, HJ.ownGame)
      }), [HJ, YD]);
      const GF = !EJ && null === YJ;

      function BF(DD) {
        (0, bJ.i)(eJ.gameNameWithVariation, null !== DD && void 0 !== DD ? DD : null, "game_page", void 0 !== DD) || function(DD) {
          (0, VJ.c)();
          const JD = void 0 === DD ? (0, xJ.j)() : null;
          PD(null !== JD && void 0 !== JD ? JD : (0, SD.c)(eJ.gameNameWithVariation, DD))
        }(DD)
      }(0, GD.useEffect)((() => {
        GF && (0, OD.navigateToHomePage)()
      }), [GF]), (0, GD.useEffect)((() => {
        if (!1 === PJ.canCreateCustomLobbies) return;
        let DD = !0;
        return null !== PJ.showWorldsInsteadOfCustomLobbies && !1 === gD && (WJ(!0), oD.b.getFavouriteLobbies(aD).then((DD => {
          FF(DD)
        })), oD.b.getOpenCustomLobbies(aD, {
          gameNameWithVariation: PJ.showWorldsInsteadOfCustomLobbies ? "classic" : eJ.gameNameWithVariation,
          onlyOwnedLobbies: "owned" === kF,
          onlyFavouriteLobbies: "favourite" === kF
        }).then((JD => {
          DD && (0, BD.unstable_batchedUpdates)((() => {
            DF(JD), WJ(!1)
          }))
        })).catch((JD => {
          console.error("Failed to get open custom lobbies", JD), DD && WJ(!1)
        }))), () => {
          DD = !1
        }
      }), [gD, eJ, kF, PJ.showWorldsInsteadOfCustomLobbies, PJ.canCreateCustomLobbies, aD]);
      const LF = (0, GD.useCallback)((async DD => {
          try {
            if (!JF) return;
            JF.includes(DD) ? (oD.b.unfavouriteLobby(aD, DD), FF(JF.filter((JD => JD !== DD)))) : (oD.b.favouriteLobby(aD, DD).catch((DD => {
              console.error("Failed to favourite lobby", DD)
            })), FF([...JF, DD]))
          } catch (JD) {
            console.error("Failed to like lobby", JD)
          }
        }), [aD, JF]),
        SF = (null === ZJ || void 0 === ZJ ? void 0 : ZJ.schematicId) === (0, JJ.y)(zJ.gameNameWithVariation) ? ZJ : null,
        fF = SF && (0, mD.B)(zJ.gameNameWithVariation, (DD => YD(DD)), SF);
      (0, QD.h)(SF && (0, mD.t)(zJ.gameNameWithVariation, SF));
      const nF = HD.featureFlags.canUseCustomLobbies && !0 === PJ.canCreateCustomLobbies;
      (0, GD.useEffect)((() => {
        nF && (0, WD.g)()
      }), [nF]);
      const qF = (0, TD.jsx)("div", {
        className: "GameInformationPageContentAnchor",
        children: (0, TD.jsx)(ND, {
          gameNameWithVariation: eJ.gameNameWithVariation
        })
      });
      return (0, TD.jsx)(TD.Fragment, {
        children: (0, TD.jsxs)("article", {
          className: hD()("GameInformation", {
            GameInformationFadeIn: lJ,
            GameInformationReleaseCountdown: "releaseCountdown" === (null === (dD = PJ.countdownInformation) || void 0 === dD ? void 0 : dD.type)
          }),
          children: [fF && (0, TD.jsx)(fD.b, {
            meta: fF
          }), (0, TD.jsx)(BJ.c, {
            inPage: !0
          }), (0, TD.jsxs)("div", {
            className: "GameInformationInner",
            children: [(0, TD.jsxs)("div", {
              className: "GameInformationTop",
              children: [(0, TD.jsxs)("div", {
                className: "GameInformationTopBackgroundContainer",
                children: [(0, TD.jsx)("div", {
                  className: "GameInformationTopBackgroundColor"
                }), (0, TD.jsx)("div", {
                  className: hD()("GameInformationTopBackgroundImage", uD.i),
                  style: (0, uD.h)(OJ),
                  children: (0, TD.jsx)(uD.e, {
                    image: OJ
                  })
                })]
              }), (0, TD.jsxs)("div", {
                className: "GameInformationTopLeft",
                children: [(0, TD.jsx)(GJ.b, {
                  pageShowsBalance: !0
                }), (0, TD.jsxs)("div", {
                  className: "GameInformationTopLeftBody",
                  children: [(0, TD.jsxs)("div", {
                    className: "GameInformationHeader",
                    children: [(0, TD.jsxs)("div", {
                      className: hD()("GameInformationHeaderTagList", {
                        GameInformationHeaderTagListPending: jF
                      }),
                      children: [PJ.badges.map((DD => (0, TD.jsx)(kD.e, {
                        level: 3,
                        surface: "page",
                        className: `GameInformationHeaderTag AnimFadeInScaleUp ${DD.type}`,
                        children: (0, TD.jsx)(ZD.e, {
                          badge: DD
                        })
                      }, DD.type))), EJ && (0, TD.jsx)(kD.e, {
                        level: 3,
                        surface: "page",
                        className: "GameInformationHeaderTag playerCrafted AnimFadeInScaleUp",
                        children: (0, TD.jsx)(CD.d, {
                          text: (0, sD.bb)({
                            type: "playerCrafted"
                          })
                        })
                      }), PJ.category && (0, TD.jsx)(kD.e, {
                        level: 3,
                        surface: "page",
                        className: "GameInformationHeaderTag CustomGameCategory AnimFadeInScaleUp",
                        children: (0, TD.jsx)(CD.d, {
                          text: [{
                            str: (0, sD.fb)(PJ.category).toUpperCase()
                          }]
                        })
                      }), null !== PJ.ccu && (0, TD.jsxs)(kD.e, {
                        level: 3,
                        surface: "raised",
                        className: "CustomGameChip CustomGameChipCcu AnimFadeIn",
                        children: [(0, TD.jsx)(RD.e, {
                          name: "user"
                        }), (0, jJ.N)(PJ.ccu), " online"]
                      }), null !== PJ.ownerSocialPreviewWithoutLocation && (0, TD.jsxs)(kD.e, {
                        level: 3,
                        surface: "raised",
                        className: "CustomGameChip CustomGameChipOwner AnimFadeIn",
                        children: [(0, TD.jsx)("span", {
                          children: "Made by"
                        }), (0, TD.jsx)(AD.d, {
                          playerSocialPreview: {
                            ...PJ.ownerSocialPreviewWithoutLocation,
                            location: {
                              status: "offline"
                            }
                          },
                          showLocation: !1,
                          linkToProfile: !0
                        })]
                      }), jF && (0, TD.jsxs)(kD.e, {
                        level: 3,
                        surface: "raised",
                        className: "CustomGameChip CustomGameChipOwner",
                        children: [(0, TD.jsx)("span", {
                          children: "Made by"
                        }), (0, TD.jsx)("div", {
                          className: "CustomGameChipOwnerPlaceholder"
                        })]
                      }), null !== PJ.favourites && (null !== PJ.isFavourite || EJ && !NJ) && (0, TD.jsx)(eD.z, {
                        onClick: () => {
                          ! function() {
                            if (!0 !== UF.current && (UF.current = !0, null !== PJ.isFavourite)) {
                              const DD = (0, JJ.y)(eJ.gameNameWithVariation);
                              let JD;
                              PJ.isFavourite ? (JD = -1, oD.b.unfavouriteGame(aD, DD).catch((DD => {
                                console.error("Failed to get unfavourite game", DD)
                              })).finally((() => {
                                UF.current = !1
                              }))) : (JD = 1, oD.b.favouriteGame(aD, DD).catch((DD => {
                                console.error("Failed to get favourite game", DD)
                              })).finally((() => {
                                UF.current = !1
                              }))), vJ((DD => ({
                                ...DD,
                                isFavourite: !DD.isFavourite
                              }))), vJ((DD => ({
                                ...DD,
                                favourites: DD.favourites + JD
                              })))
                            }
                          }()
                        },
                        isLiked: null !== (zD = PJ.isFavourite) && void 0 !== zD && zD,
                        disabled: null === PJ.isFavourite,
                        className: hD()("CustomGameChip AnimFadeIn", {
                          CustomGameChipPending: null === PJ.isFavourite
                        })
                      }, null === PJ.isFavourite ? "pending" : "known"), EJ && !jF && HD.featureFlags.useSocialFeatures && !tF && (0, TD.jsx)(IJ.d, {
                        targetType: "customGame",
                        targetId: (0, JJ.y)(eJ.gameNameWithVariation),
                        className: "CustomGameChip AnimFadeIn"
                      }), (aD.playerHasRank("developer") || aD.playerHasRank("admin") && tF) && (0, TD.jsxs)(eD.q, {
                        className: "CustomGameChip AnimFadeIn",
                        onClick: () => {
                          PD((0, sJ.s)((0, kJ.e)(eJ.gameNameWithVariation, !0)))
                        },
                        children: [(0, TD.jsx)(RD.e, {
                          name: "star-christmas"
                        }), " ", YD("studio:viewInStudio")]
                      }), EJ && aD.playerHasRank("developer") && (0, TD.jsxs)(eD.h, {
                        className: "CustomGameChip AnimFadeIn",
                        onClick: () => {
                          (0, tJ.b)({
                            schematicId: (0, JJ.y)(eJ.gameNameWithVariation),
                            canOverride: !0
                          })
                        },
                        children: [(0, TD.jsx)(RD.e, {
                          name: "circle-info"
                        }), " Approval Info"]
                      }), EJ && aD.playerHasRank("developer") && (0, TD.jsxs)(eD.h, {
                        className: "CustomGameChip AnimFadeIn",
                        onClick: () => {
                          wD.NotificationProvider.showCustomPopup({
                            body: () => (0, TD.jsx)(rJ, {
                              schematicId: (0, JJ.y)(eJ.gameNameWithVariation),
                              gameName: PJ.title
                            }),
                            middleScreenPopupClassName: "FeaturedGamesPopup",
                            onClose: () => {},
                            unlockPointerKey: "featuredGamesPopup"
                          })
                        },
                        children: [(0, TD.jsx)(RD.e, {
                          name: "star"
                        }), " Featured Games"]
                      }), "updateCountdown" === (null === (yD = PJ.countdownInformation) || void 0 === yD ? void 0 : yD.type) && (0, TD.jsxs)(kD.e, {
                        level: 3,
                        className: "CustomGameChip GameChipUpdateCountdown AnimFadeIn",
                        children: [(0, TD.jsxs)("div", {
                          className: "GameChipUpdateCountdownTop",
                          children: ["Update in ", (0, TD.jsx)(cD.d, {
                            toTime: PJ.countdownInformation.countdownToTime
                          })]
                        }), (0, TD.jsx)("div", {
                          className: "GameChipUpdateCountdownBottom",
                          children: PJ.countdownInformation.previewText
                        })]
                      })]
                    }, jF ? "pending" : "shown"), (0, TD.jsxs)("header", {
                      className: "GameInformationTitle",
                      children: [(0, TD.jsx)("div", {
                        className: "GameInformationTitleAndChips",
                        children: (0, TD.jsxs)("h1", {
                          className: "GameInformationTitleText FullyFancyText",
                          children: [PJ.title, " ", PJ.variationTitle && (null === (LD = pJ.b[eJ.gameNameWithVariation]) || void 0 === LD ? void 0 : LD.variationThumbnailUseBigRatio) && (0, TD.jsx)("span", {
                            className: "GameInformationTitleVariation",
                            children: PJ.variationTitle
                          })]
                        })
                      }), PJ.listedVariations && PJ.listedVariations.length > 1 && (0, TD.jsx)("div", {
                        className: hD()("GameInformationVariationList", {
                          GameInformationVariationListBig: null === (bD = pJ.b[eJ.gameNameWithVariation]) || void 0 === bD ? void 0 : bD.variationThumbnailUseBigRatio
                        }),
                        children: PJ.listedVariations.map((DD => {
                          var JD, FD;
                          return (0, TD.jsxs)(aJ, {
                            variation: DD,
                            isSelected: eJ.gameNameWithVariation === DD,
                            children: [null !== MD && (0, TD.jsx)("div", {
                              className: "GameInformationVariationCCU AnimFadeIn",
                              children: (0, TD.jsxs)("div", {
                                className: "GameInformationVariationCCUInner",
                                children: [(0, TD.jsx)(RD.e, {
                                  name: "user"
                                }), " ", (0, jJ.N)(null !== (JD = MD[DD]) && void 0 !== JD ? JD : 0)]
                              })
                            }), (0, TD.jsx)("div", {
                              className: "GameInformationVariationTitle SmallTextBold",
                              children: YD(null !== (FD = pJ.b[DD].variationTitle) && void 0 !== FD ? FD : pJ.b[DD].title)
                            }), (0, TD.jsx)("div", {
                              className: "ThumbnailBadgesContainer",
                              children: (0, jD.filterBadges)(pJ.b[DD].badges).map((DD => (0, TD.jsx)("div", {
                                className: "ThumbnailBadgeContainer " + DD.type,
                                children: (0, TD.jsx)("div", {
                                  className: "ThumbnailBadgeMain",
                                  children: (0, TD.jsx)(ZD.e, {
                                    badge: DD
                                  })
                                })
                              }, DD.type)))
                            })]
                          }, DD)
                        }))
                      })]
                    }), PJ.description && (0, TD.jsx)("p", {
                      className: "GameInformationDescription",
                      children: PJ.description
                    })]
                  }), (0, TD.jsxs)("div", {
                    className: "GameInformationButtonRows",
                    children: [(0, TD.jsxs)("div", {
                      className: "GameInformationButtonRow GameInformationButtonRowPrimary",
                      children: [!zF && (0, TD.jsx)(tD.f, {
                        tooltipInner: (0, TD.jsx)("div", {
                          children: YD("homePage:rejoinLobbyNumberInfo")
                        }),
                        hoverOnly: !0,
                        children: (0, TD.jsx)(eD.q, {
                          className: "GameInformationButton",
                          padDefaultFocus: !0,
                          onClick: () => {
                            BF(pF)
                          },
                          children: (0, TD.jsxs)("div", {
                            className: "GameInformationButtonInner",
                            children: [(0, TD.jsx)(RD.e, {
                              name: "play"
                            }), " ", YD("homePage:rejoinLobbyNumber", {
                              number: pF
                            })]
                          })
                        })
                      }), zF && rF]
                    }), (0, TD.jsxs)("div", {
                      className: "GameInformationButtonRow GameInformationButtonRowSecondary",
                      children: [!zF && rF, (0, TD.jsxs)("div", {
                        className: "JoinLobbyContainer",
                        children: [(0, TD.jsx)(RD.e, {
                          name: "magnifying-glass",
                          className: "JoinLobbyInputIcon"
                        }), (0, TD.jsx)(rD.b, {
                          className: "JoinLobbyInput",
                          placeholderText: YD("homePage:lobbyName"),
                          maxLength: jJ.M,
                          domRef: nJ,
                          onValueChange: DD => {
                            DD = (0, jJ.jb)(DD), fJ(DD)
                          },
                          onEnter: () => {
                            BF(hF.target)
                          }
                        }), (0, TD.jsx)(eD.h, {
                          className: "JoinLobbyButton",
                          onClick: () => {
                            BF(hF.target)
                          },
                          children: (0, TD.jsxs)("span", {
                            className: "JoinLobbyButtonLabels",
                            children: [(0, TD.jsx)("span", {
                              children: hF.label
                            }), null !== hF.reserveLabel && (0, TD.jsx)("span", {
                              className: "JoinLobbyButtonLabelReserve",
                              "aria-hidden": "true",
                              children: hF.reserveLabel
                            })]
                          })
                        })]
                      })]
                    }), (0, TD.jsxs)("section", {
                      className: hD()("LobbyCollection RecentLobbyCollection", {
                        LobbyCollectionHidden: !uF
                      }),
                      children: [(0, TD.jsx)("div", {
                        className: "LobbyCollectionHeader RecentLobbyCollectionHeader",
                        children: (0, TD.jsxs)("div", {
                          className: "LobbyCollectionTitle",
                          children: [(0, TD.jsx)(RD.e, {
                            name: "clock-rotate-left"
                          }), uF && (0, TD.jsx)("h2", {
                            className: "VisuallyHidden",
                            children: YD("homePage:recentlyPlayedLobbies")
                          })]
                        })
                      }), (0, TD.jsx)(cJ.d, {
                        lobbyGroups: [QJ, XJ],
                        onLobbyClick: DD => {
                          BF(DD)
                        },
                        keyPrefix: eJ.gameNameWithVariation
                      })]
                    })]
                  })]
                })]
              }), null !== eF && (0, TD.jsx)(iD, {
                leaderboard: !0,
                children: (0, TD.jsx)(VD.e, {
                  eventName: eF,
                  children: KJ && !EJ && (0, TD.jsx)(GD.Suspense, {
                    fallback: null,
                    children: (0, TD.jsx)(KJ, {
                      gameNameWithVariation: eJ.gameNameWithVariation,
                      inEventPanel: !0
                    })
                  })
                })
              }), PJ.description && (0, TD.jsx)("p", {
                className: "GameInformationDescription GameInformationDescriptionBelow",
                children: PJ.description
              }), KJ && null === eF && !EJ && (0, TD.jsx)(iD, {
                leaderboard: !1,
                children: (0, TD.jsx)(GD.Suspense, {
                  fallback: null,
                  children: (0, TD.jsx)(KJ, {
                    gameNameWithVariation: eJ.gameNameWithVariation,
                    inEventPanel: !1
                  })
                })
              })]
            }), nF && (0, TD.jsx)("div", {
              className: "GameInformationBottom",
              children: (0, TD.jsxs)("section", {
                className: "LobbyCollection",
                children: [(0, TD.jsxs)("div", {
                  className: hD()("LobbyCollectionHeader", {
                    SandboxWorldsLobbyCollectionHeader: !0 === PJ.showWorldsInsteadOfCustomLobbies
                  }),
                  children: [!0 === PJ.showWorldsInsteadOfCustomLobbies && (0, TD.jsxs)("h2", {
                    className: "LobbyCollectionTitle",
                    children: [(0, TD.jsx)(RD.e, {
                      name: "planet-ringed",
                      kit: "duotone"
                    }), (0, TD.jsxs)("div", {
                      className: "LobbyCollectionTitleText",
                      children: [(0, TD.jsx)("div", {
                        className: "LobbyCollectionTitleTextBackground"
                      }), YD("game:worlds")]
                    })]
                  }), !1 === PJ.showWorldsInsteadOfCustomLobbies && (0, TD.jsxs)("h2", {
                    className: "LobbyCollectionTitle",
                    children: [(0, TD.jsx)(RD.e, {
                      name: "joystick"
                    }), (0, TD.jsxs)("div", {
                      className: "LobbyCollectionTitleText",
                      children: [(0, TD.jsx)("div", {
                        className: "LobbyCollectionTitleTextBackground"
                      }), YD("homePage:customLobbies")]
                    })]
                  }), (0, TD.jsx)(eD.X, {
                    onClick: () => {
                      sF("explore")
                    },
                    active: "explore" === kF,
                    children: YD("general:explore")
                  }), (0, TD.jsx)(eD.X, {
                    onClick: () => {
                      sF("favourite")
                    },
                    active: "favourite" === kF,
                    children: YD("homePage:favouriteLobbies")
                  }), (0, TD.jsx)(eD.X, {
                    onClick: () => {
                      sF("owned")
                    },
                    active: "owned" === kF,
                    children: YD("homePage:ownedLobbies")
                  })]
                }), (0, TD.jsxs)("div", {
                  className: "CustomLobbyList",
                  children: [(0, TD.jsxs)("div", {
                    className: "CustomLobbyListInner",
                    children: [(0, TD.jsx)(LJ.e, {
                      label: "Create",
                      gameNameWithVariation: eJ.gameNameWithVariation,
                      onClick: () => {
                        (0, WD.f)(eJ.gameNameWithVariation)
                      }
                    }), !0 === wJ && (0, TD.jsx)(LJ.g, {}), !1 === wJ && (0, TD.jsx)(qJ, {
                      customLobbies: AJ,
                      favouriteLobbies: JF,
                      toggleLikeLobby: LF,
                      showReport: HD.featureFlags.useSocialFeatures && "owned" !== kF
                    })]
                  }), qF]
                })]
              })
            })]
          }), !nF && qF]
        })
      })
    }

    function aJ(DD) {
      let {
        variation: JD,
        isSelected: FD,
        children: sD
      } = DD;
      const pD = pJ.b[JD],
        jD = (0, xD.n)(JD, (0, xD.o)(pD)),
        tD = (0, UD.e)(jD),
        eD = (0, dD.c)([(0, xD.j)(JD, (0, xD.c)(pD))]);
      return (0, TD.jsxs)(kD.e, {
        as: OD.LinkPreserveSearch,
        level: 3,
        surface: "raised",
        to: (0, mD.t)(JD),
        replace: !0,
        className: hD()("GameInformationVariation", uD.i, {
          SelectedGameInformationVariation: FD
        }),
        onClick: DD => {
          if (!(0, XD.e)(DD)) return;
          const FD = (0, LD.n)(JD);
          zD.h.setItem(FD, JD)
        },
        onMouseEnter: eD.start,
        onMouseLeave: eD.cancel,
        onFocus: eD.start,
        onBlur: eD.cancel,
        style: null !== tD.src ? {
          "--variation-art": `url(${tD.src})`
        } : void 0,
        children: [(0, TD.jsx)(uD.e, {
          image: tD
        }), sD]
      })
    }
  },
  9334: (DD, JD, FD) => {
    FD.d(JD, {
      b: () => LD
    });
    var kD = FD(66),
      sD = FD(1862),
      UD = FD(1927),
      xD = FD(3016),
      dD = FD(1385),
      uD = FD(1875),
      pD = FD(1761),
      zD = FD(1788),
      jD = FD(1319),
      tD = FD.n(jD),
      eD = FD(9325),
      yD = FD(1349);

    function hD(DD) {
      let {
        info: JD,
        className: FD
      } = DD;
      const {
        statusText: kD,
        rowText: sD
      } = (0, eD.g)();
      return (0, yD.jsxs)("div", {
        className: tD()("GameApprovalInfoDetails", FD),
        children: [(0, yD.jsxs)("div", {
          className: tD()("GameApprovalInfoSummary", JD.overallPassed ? "Passed" : "Failed"),
          children: [(0, yD.jsx)(zD.e, {
            name: JD.overallPassed ? "circle-check" : "circle-xmark"
          }), (0, yD.jsx)("span", {
            children: kD(JD.status)
          })]
        }), JD.rows.length > 0 && (0, yD.jsx)("div", {
          className: "GameApprovalInfoRows",
          children: JD.rows.map((DD => {
            const {
              label: JD,
              value: FD
            } = sD(DD);
            return (0, yD.jsxs)("div", {
              className: tD()("GameApprovalInfoRow", DD.passed ? "Passed" : "Failed"),
              children: [(0, yD.jsx)(zD.e, {
                name: DD.passed ? "check" : "xmark"
              }), (0, yD.jsxs)("div", {
                className: "GameApprovalInfoRowText",
                children: [(0, yD.jsx)("div", {
                  className: "GameApprovalInfoRowLabel",
                  children: JD
                }), null !== FD && (0, yD.jsx)("div", {
                  className: "GameApprovalInfoRowValue",
                  children: FD
                })]
              })]
            }, DD.kind)
          }))
        })]
      })
    }
    var rD = FD(1447),
      GD = FD(1748),
      BD = FD(1558);

    function LD(DD) {
      GD.NotificationProvider.showCustomPopup({
        body: () => (0, yD.jsx)(SD, {
          ...DD
        }),
        middleScreenPopupClassName: "ApprovalInfoPopup",
        onClose: () => {},
        unlockPointerKey: "approvalInfoPopup"
      })
    }

    function SD(DD) {
      let {
        schematicId: JD,
        canOverride: FD,
        onApprovalChanged: jD
      } = DD;
      const {
        t: tD
      } = (0, rD.I)(), {
        userContext: eD
      } = (0, dD.b)(), GD = (0, xD.b)(), [LD, SD] = (0, kD.useState)(null), [fD, nD] = (0, kD.useState)(null), [qD, ID] = (0, kD.useState)(!1), cD = (0, kD.useCallback)((() => {
        nD(null), UD.b.getGameApprovalInfo(eD, JD).then((DD => {
          GD.current && SD(DD)
        })).catch((DD => {
          console.error("Failed to get game approval info", DD), GD.current && nD(tD("studio:approvalLoadFailed"))
        }))
      }), [eD, JD, GD, tD]);
      (0, kD.useEffect)((() => {
        cD()
      }), [cD]);
      const CD = DD => {
        qD || (ID(!0), UD.b.setGameApproval(eD, JD, DD).then((() => {
          null === jD || void 0 === jD || jD(), GD.current && cD()
        })).catch((DD => {
          console.error("Failed to set game approval", DD)
        })).finally((() => {
          GD.current && ID(!1)
        })))
      };
      return (0, yD.jsxs)("div", {
        className: "ApprovalInfoPopupBody",
        children: [(0, yD.jsx)(BD.c, {
          role: "heading",
          "aria-level": 1,
          children: tD("studio:approvalTitle")
        }), !LD && !fD && (0, yD.jsx)("div", {
          className: "ApprovalInfoPopupLoader",
          children: (0, yD.jsx)(uD.c, {})
        }), fD && (0, yD.jsx)("div", {
          className: "ApprovalInfoPopupError",
          children: fD
        }), LD && (0, yD.jsxs)(yD.Fragment, {
          children: [(0, yD.jsx)(hD, {
            info: LD
          }), FD && (0, yD.jsxs)("div", {
            className: "ApprovalInfoPopupActions",
            children: [!0 !== LD.manualOverride && (0, yD.jsx)(pD.f, {
              tooltipInner: (0, yD.jsx)("div", {
                children: tD("studio:approvalApproveTooltip")
              }),
              children: (0, yD.jsxs)(sD.q, {
                className: "ApprovalInfoPopupActionButton",
                onClick: () => {
                  CD(!0)
                },
                disabled: qD,
                children: [(0, yD.jsx)(zD.e, {
                  name: "check"
                }), " ", tD("studio:approvalApprove")]
              })
            }), !1 !== LD.manualOverride && (0, yD.jsx)(pD.f, {
              tooltipInner: (0, yD.jsx)("div", {
                children: tD("studio:approvalDenyTooltip")
              }),
              children: (0, yD.jsxs)(sD.S, {
                className: "ApprovalInfoPopupActionButton",
                onClick: () => {
                  CD(!1)
                },
                disabled: qD,
                children: [(0, yD.jsx)(zD.e, {
                  name: "xmark"
                }), " ", tD("studio:approvalDeny")]
              })
            }), null !== LD.manualOverride && (0, yD.jsx)(pD.f, {
              tooltipInner: (0, yD.jsx)("div", {
                children: tD("studio:approvalClearOverrideTooltip")
              }),
              children: (0, yD.jsxs)(sD.h, {
                className: "ApprovalInfoPopupActionButton",
                onClick: () => {
                  CD(null)
                },
                disabled: qD,
                children: [(0, yD.jsx)(zD.e, {
                  name: "arrows-rotate"
                }), " ", tD("studio:approvalClearOverride")]
              })
            })]
          })]
        })]
      })
    }
  },
  9325: (DD, JD, FD) => {
    FD.d(JD, {
      e: () => dD,
      g: () => xD
    });
    var kD = FD(424),
      sD = FD(1447);
    const UD = {
      manuallyApproved: "studio:approvalStatusManuallyApproved",
      manuallyAndAutoApproved: "studio:approvalStatusManuallyAndAutoApproved",
      manuallyDenied: "studio:approvalStatusManuallyDenied",
      autoApproved: "studio:approvalStatusAutoApproved",
      notApproved: "studio:approvalStatusNotApproved",
      notIndexed: "studio:approvalStatusNotIndexed"
    };

    function xD() {
      const {
        t: DD,
        selectedLanguage: JD
      } = (0, sD.I)();
      return {
        statusText: JD => DD(UD[JD]),
        rowText: FD => {
          const UD = (DD, FD) => (0, kD.hb)((0, sD.s)(JD.code, DD), 0, FD),
            xD = (JD, FD) => null === FD ? JD : DD("studio:approvalWithMinDays", {
              value: JD,
              days: FD
            });
          switch (FD.kind) {
            case "ownerAccountAge": {
              const JD = FD.ownerIsLoggedIn ? "studio:approvalAccountAgeLoggedIn" : "studio:approvalAccountAgeNotLoggedIn";
              return {
                label: DD("studio:approvalAccountAgeLabel"),
                value: xD(DD(JD, {
                  age: UD(JD, FD.accountAgeMs)
                }), FD.minAccountAgeDays)
              }
            }
            case "sinceUnbannedOrUnmuted":
              return {
                label: DD("studio:approvalSinceUnbannedLabel"), value: xD(UD("studio:approvalSinceUnbannedLabel", FD.sinceMs), FD.minDays)
              };
            case "reportHold": {
              const {
                detail: JD
              } = FD;
              if (null === JD) return {
                label: DD("studio:approvalUnderInvestigation"),
                value: null
              };
              const kD = JD.weightedReporters.toFixed(1),
                sD = JD.threshold.toFixed(1),
                xD = DD("studio:approvalReportHoldLabel", {
                  hours: JD.windowHours
                });
              if (null === JD.heldUntil) return {
                label: xD,
                value: DD("studio:approvalReportHoldValue", {
                  weightedReporters: kD,
                  threshold: sD
                })
              };
              const dD = "studio:approvalReportHoldValueHeld";
              return {
                label: xD,
                value: DD(dD, {
                  weightedReporters: kD,
                  threshold: sD,
                  time: UD(dD, JD.heldUntil - Date.now())
                })
              }
            }
          }
        }
      }
    }

    function dD(DD) {
      return null === DD.manualOverride && DD.rows.some((DD => "reportHold" === DD.kind && !DD.passed))
    }
  },
  38871: (DD, JD, FD) => {
    FD.d(JD, {
      d: () => UD
    });
    var kD = FD(66),
      sD = FD(6184);

    function UD() {
      const [DD, JD] = (0, kD.useState)(!1);
      return (0, kD.useLayoutEffect)((() => {
        let DD = !0;
        return (0, sD.g)().then((() => {
          DD && JD(!0)
        })), () => {
          DD = !1
        }
      }), []), DD
    }
  },
  12649: (DD, JD, FD) => {
    FD.d(JD, {
      d: () => hD,
      g: () => GD,
      j: () => rD,
      n: () => LD,
      o: () => BD,
      p: () => SD
    });
    var kD = FD(734),
      sD = FD(409),
      UD = FD(383),
      xD = FD(12654),
      dD = FD(424);
    const uD = {
      skyblock: [xD.c]
    };
    var pD = FD(723),
      zD = FD(128),
      jD = FD(4928),
      tD = FD(27),
      eD = FD(2481),
      yD = FD(3109);
    const hD = {
      listedVariations: null,
      backgroundImage: jD.p,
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

    function rD(DD, JD, FD) {
      var kD, sD;
      const UD = zD.b[DD];
      return (0, pD.B)(UD) ? null : {
        listedVariations: LD(DD),
        backgroundImage: (0, jD.n)(DD, (0, jD.c)(UD)),
        badges: (0, eD.filterBadges)(UD.badges),
        category: UD.type,
        title: FD(UD.title),
        variationTitle: UD.variationTitle ? FD(UD.variationTitle) : null,
        description: FD(UD.description),
        ownerSocialPreviewWithoutLocation: null,
        ccu: null !== JD ? null !== (kD = JD[DD]) && void 0 !== kD ? kD : 0 : null,
        favourites: null,
        isFavourite: null,
        useRejoinLastLobbyButton: UD.useRejoinLastLobbyButton,
        showWorldsInsteadOfCustomLobbies: UD.showWorldsInsteadOfCustomLobbies,
        canCreateCustomLobbies: null === (sD = UD.canCreateCustomLobbies) || void 0 === sD || sD,
        countdownInformation: (0, yD.k)(DD)
      }
    }

    function GD(DD, JD) {
      const FD = zD.e[DD.schematicId];
      return {
        listedVariations: [],
        backgroundImage: (0, jD.f)(DD, "large"),
        badges: [],
        category: DD.gameCategory,
        title: void 0 !== (null === FD || void 0 === FD ? void 0 : FD.title) ? JD(FD.title) : DD.name,
        variationTitle: null,
        description: void 0 !== (null === FD || void 0 === FD ? void 0 : FD.description) ? JD(FD.description) : DD.description,
        ownerSocialPreviewWithoutLocation: "owner" in DD ? DD.owner : null,
        ccu: DD.ccu,
        favourites: DD.favourites,
        isFavourite: null,
        useRejoinLastLobbyButton: "persistWorld" in DD ? DD.persistWorld : null,
        showWorldsInsteadOfCustomLobbies: !1,
        canCreateCustomLobbies: !0,
        countdownInformation: null
      }
    }

    function BD(DD, JD, FD, UD) {
      var xD;
      const dD = DD => {
          const FD = (0, kD.y)(DD),
            sD = JD.find((JD => "custom" === JD.type ? JD.schematicId === FD : JD.gameNameWithVariation === DD));
          return sD ? [...sD.recentLobbies] : []
        },
        uD = (0, eD.getRecentGameNameWithVariationLobbiesKey)(DD),
        pD = null !== (xD = tD.h.getItem(uD)) && void 0 !== xD ? xD : [],
        zD = [...dD(DD), ...pD],
        jD = [];
      for (const kD of zD)(0, sD.F)(kD) && !jD.includes(kD) && jD.push(kD);
      let yD = zD;
      if (FD) {
        const DD = dD("classic_worlds"),
          JD = zD.filter((JD => !DD.includes(JD)));
        yD = [...DD, ...JD]
      }
      const hD = [],
        rD = !1 === UD ? [] : yD;
      for (const kD of rD)(0, sD.F)(kD) || hD.includes(kD) || hD.push(kD);
      return {
        recentlyPlayedPublicLobbies: jD,
        recentlyPlayedCustomLobbies: hD
      }
    }

    function LD(DD) {
      var JD, FD, kD;
      return null !== (JD = null !== (FD = (0, UD.i)() ? function(DD) {
        for (const [JD, FD] of Object.entries(uD)) {
          const kD = [JD, ...FD.map((DD => (0, dD.$b)(JD, DD)))];
          if (kD.includes(DD)) return kD
        }
        return null
      }(DD) : null) && void 0 !== FD ? FD : null === (kD = zD.b[DD]) || void 0 === kD ? void 0 : kD.listedVariations) && void 0 !== JD ? JD : null
    }

    function SD(DD) {
      var JD, FD;
      const kD = LD(DD);
      if (!kD || 0 === kD.length || kD.includes(DD)) return DD;
      const sD = tD.h.getItem((0, yD.n)(DD));
      return sD && kD.includes(sD) ? sD : null !== (JD = null === (FD = zD.b[DD]) || void 0 === FD ? void 0 : FD.defaultListedVariation) && void 0 !== JD ? JD : kD[0]
    }
  },
  12279: (DD, JD, FD) => {
    FD.d(JD, {
      c: () => rD,
      e: () => GD
    });
    var kD = FD(708),
      sD = FD(870),
      UD = FD(734),
      xD = FD(1299),
      dD = FD(409),
      uD = FD(2711),
      pD = FD(3109),
      zD = FD(1927),
      jD = FD(1748),
      tD = FD(1393),
      eD = FD(12274),
      yD = FD(1942),
      hD = FD(1968);

    function rD(DD, JD) {
      const FD = !0 === JD.debugResult.gameRefused,
        UD = FD || JD.code === kD.g.REQUEST_TO_MATCHMAKING ? (0, eD.p)(JD.message) : null;
      if (null !== UD) return fD(DD, DD((0, eD.s)(UD)), DD(eD.r[UD])), !0;
      if (FD) return async function(DD) {
        const {
          gameNameWithVariation: JD,
          lobbyName: FD,
          shownLobbyName: kD
        } = uD.gameBridge.latest("connectedGame"), sD = "classic" === JD && (0, dD.z)(FD) ? kD : await (0, pD.g)(DD, JD, FD);
        return "" !== sD ? DD("general:cantJoinGame", {
          game: sD
        }) : DD("general:cantJoinThisGame")
      }(DD).then((FD => {
        fD(DD, FD, JD.message)
      })), !0;
      const {
        joinFailure: xD
      } = JD.debugResult, zD = "refused" === (null === xD || void 0 === xD ? void 0 : xD.at) ? xD.code : null;
      return zD === sD.d.reviewLobbyEmpty.code ? (fD(DD, DD("general:cantJoinThisGame"), sD.d.reviewLobbyEmpty.text), !0) : zD === sD.d.schematicNotPublished.code ? (async function(DD, JD) {
        const FD = BD(),
          kD = await SD(FD);
        if (null === kD || kD.gamePublished || !await async function(DD) {
            const JD = await tD.userContextManager.getCurrentUserContext();
            return !JD.playerHasRank("developer") || JD.getPlayerName() === DD.owner.name
          }(kD)) return void fD(DD, DD("general:cantJoinThisGame"), JD);
        await LD(DD, "rocket-launch", DD("studio:gameNotPublishedTitle", {
          game: kD.name
        }), DD("studio:publishInStudio"), FD)
      }(DD, JD.message), !0) : (zD === sD.d.schematicBanned.code || zD === sD.d.customGameTakenDown.code) && (SD(BD()).then((JD => {
        GD(DD, JD)
      })), !0)
    }

    function GD(DD, JD) {
      !0 !== (null === JD || void 0 === JD ? void 0 : JD.takenDown) ? fD(DD, DD("general:cantJoinThisGame"), sD.d.customGameTakenDown.text) : LD(DD, "lock", DD("studio:gameTakenDownTitle", {
        game: JD.name
      }), DD("studio:viewInStudio"), JD.schematicId)
    }

    function BD() {
      return (0, UD.y)(uD.gameBridge.latest("connectedGame").gameNameWithVariation)
    }
    async function LD(DD, JD, FD, kD, sD) {
      !0 === await jD.NotificationProvider.showPromptPopup({
        icon: JD,
        title: FD,
        confirmText: kD,
        cancelText: DD("general:cancel")
      }).getResult() && (0, yD.navigatePreserveSearch)((0, hD.s)((0, xD.b)(sD), "manage"))
    }
    async function SD(DD) {
      try {
        return await zD.b.getGame(await tD.userContextManager.getCurrentUserContext(), DD, !0)
      } catch (JD) {
        return (0, zD.e)(JD) || console.error(`Failed to get game ${DD}`, JD), null
      }
    }

    function fD(DD, JD, FD) {
      jD.NotificationProvider.showPromptPopup({
        icon: "lock",
        title: JD,
        subtitle: FD,
        confirmText: DD("general:ok"),
        cancelText: ""
      })
    }
  },
  12274: (DD, JD, FD) => {
    FD.d(JD, {
      c: () => UD,
      d: () => uD,
      h: () => xD,
      l: () => zD,
      p: () => jD,
      r: () => eD,
      s: () => tD
    });
    var kD = FD(870),
      sD = FD(6837);

    function UD(DD) {
      return xD(DD) === kD.d.gameOrPluginOnPlayerAuthRejected.code
    }

    function xD(DD) {
      return "object" === typeof DD && null !== DD ? DD.code : void 0
    }
    const dD = new Set([kD.d.failedConnectionArgs.code, kD.d.failedConnectionArgs2.code, kD.d.failedConnectionArgs4.code, kD.d.failedConnectionArgs5.code]);

    function uD(DD) {
      return "refused" === (null === DD || void 0 === DD ? void 0 : DD.at) && dD.has(DD.code)
    }
    let pD = 0;

    function zD() {
      return pD++, 1 === pD ? "general:joinNotVerified" : "general:joinNotVerifiedAgain"
    }

    function jD(DD) {
      var JD;
      return null !== (JD = Object.keys(sD.c).find((JD => sD.c[JD] === DD))) && void 0 !== JD ? JD : null
    }

    function tD(DD) {
      return "notWhitelisted" === DD ? "customLobby:cantJoinNotWhitelistedTitle" : "customLobby:cantJoinWorld"
    }
    const eD = {
      private: "customLobby:cantJoinPrivate",
      notWhitelisted: "customLobby:cantJoinNotWhitelisted",
      banned: "customLobby:cantJoinBanned",
      adminLocked: "customLobby:cantJoinAdminLocked"
    }
  },
  12654: (DD, JD, FD) => {
    FD.d(JD, {
      c: () => sD,
      g: () => kD
    });
    const kD = "skyblockSkills",
      sD = "skills_test_gym"
  }
};
Object.freeze(modules);
for (const DD in modules) Object.freeze(modules[DD]);