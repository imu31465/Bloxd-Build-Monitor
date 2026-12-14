export const id = 159;
export const ids = [159];
export const modules = {
  41228: (YY, QY, bY) => {
    bY.d(QY, {
      c: () => GY
    });
    var lY = bY(1587),
      HY = bY(1388),
      vY = bY(1391),
      qY = bY.n(vY),
      BY = bY(64),
      VY = bY(1956),
      yY = bY(4801),
      pY = bY(1517),
      ZY = bY(3937),
      fY = bY(1914),
      CY = bY(4734),
      oY = bY(4476),
      FY = bY(4846),
      xY = bY(1440),
      KY = bY(1418);
    const eY = 15e3,
      DY = 2500;

    function GY(YY) {
      var QY;
      let {
        eventName: bY,
        inPlace: vY = !1,
        children: GY
      } = YY;
      const {
        t: LY
      } = (0, pY.B)(), mY = HY.e[bY], [PY, rY] = (0, BY.useState)((() => Date.now() >= mY.endsAt.getTime())), [jY, cY] = (0, BY.useState)("overall"), hY = function(YY, QY) {
        const {
          userContext: bY,
          isUserContextUpdating: lY
        } = (0, xY.c)(), HY = `${YY}:${QY}`, [vY, qY] = (0, BY.useState)({
          requestKey: HY,
          leaderboard: {
            status: "loading"
          }
        });
        return (0, BY.useEffect)((() => {
          if (lY) return;
          let vY, BY = !1;
          const yY = async () => {
            if ("visible" === document.visibilityState) try {
              const lY = await VY.c.getGameEventLeaderboard(bY, {
                event: YY,
                scope: QY
              });
              BY || qY({
                requestKey: HY,
                leaderboard: {
                  status: "loaded",
                  leaderboard: lY
                }
              })
            } catch {
              BY || qY((YY => YY.requestKey === HY && "loaded" === YY.leaderboard.status ? YY : {
                requestKey: HY,
                leaderboard: {
                  status: "unavailable"
                }
              }))
            }
            BY || (vY = setTimeout(yY, eY))
          };
          return yY(), () => {
            BY = !0, clearTimeout(vY)
          }
        }), [YY, QY, HY, bY, lY]), vY.requestKey === HY ? vY.leaderboard : {
          status: "loading"
        }
      }(bY, jY), wY = function(YY) {
        const QY = (0, BY.useRef)(null),
          bY = (0, BY.useRef)(0),
          lY = (0, BY.useRef)(),
          [HY, vY] = (0, BY.useState)({});
        return (0, BY.useEffect)((() => {
          const HY = null === YY || void 0 === YY ? void 0 : YY.entries;
          if (!HY) return;
          const qY = new Map(HY.map((YY => [YY.player.name, YY.value]))),
            BY = QY.current;
          if (QY.current = qY, null === BY) return;
          const VY = {};
          for (const [YY, QY] of qY) {
            const lY = BY.get(YY);
            void 0 !== lY && QY > lY && (VY[YY] = {
              amount: QY - lY,
              key: bY.current++
            })
          }
          0 !== Object.keys(VY).length && (vY(VY), clearTimeout(lY.current), lY.current = setTimeout((() => {
            vY({})
          }), DY))
        }), [YY]), (0, BY.useEffect)((() => () => {
          clearTimeout(lY.current)
        }), []), HY
      }("loaded" === hY.status ? hY.leaderboard : null), dY = function(YY) {
        const [QY, bY] = (0, BY.useState)(null), lY = "loaded" === YY.status ? YY.leaderboard.goalProgress : void 0;
        return (0, BY.useEffect)((() => {
          lY && bY(lY)
        }), [lY]), QY
      }(hY), gY = ZY.f[`profileEffect_${mY.prizePack}`], zY = gY ? null : (0, yY.b)(mY.prizePack);
      if (PY) return null;
      const iY = "loaded" === hY.status ? hY.leaderboard : null,
        uY = null !== (QY = null === iY || void 0 === iY ? void 0 : iY.entries) && void 0 !== QY ? QY : null,
        OY = null !== iY && void 0 !== iY && iY.own && null !== uY && !uY.some((YY => YY.isOwn)) ? iY.own : null;
      return (0, KY.jsx)("section", {
        className: qY()("GameEventPanel", "AnimFadeIn", {
          GameEventPanelInPlace: vY
        }),
        children: (0, KY.jsxs)(lY.c, {
          level: 3,
          size: "medium",
          className: "GameEventPanelCard",
          children: [(0, KY.jsxs)("div", {
            className: "GameEventPanelInfo",
            children: [(0, KY.jsxs)("div", {
              className: "GameEventPanelStatus",
              children: [(0, KY.jsxs)("span", {
                className: "GameEventPanelLive",
                children: [(0, KY.jsx)("span", {
                  className: "GameEventPanelLiveDot"
                }), LY("gameEvents:live")]
              }), (0, KY.jsxs)("span", {
                className: "GameEventPanelEndsIn",
                children: [LY("gameEvents:endsIn"), (0, KY.jsx)(oY.c, {
                  toTime: mY.endsAt,
                  onReachEndOfCountdown: () => {
                    rY(!0)
                  }
                })]
              })]
            }), (0, KY.jsx)("h2", {
              className: "GameEventPanelTitle",
              children: LY(mY.titleKey)
            }), mY.descriptionKey && (0, KY.jsx)("p", {
              className: "GameEventPanelDescription",
              children: LY(mY.descriptionKey)
            }), (0, KY.jsxs)("div", {
              className: "GameEventPanelPrize",
              children: [(0, KY.jsxs)("div", {
                className: "GameEventPanelPrizeSummary",
                children: [(gY || zY) && (0, KY.jsxs)("div", {
                  className: "GameEventPanelPrizePreview",
                  children: [gY && (0, KY.jsx)(gY, {}), zY && (0, KY.jsx)("img", {
                    className: "GameEventPanelPrizeImage",
                    src: zY,
                    alt: ""
                  })]
                }), (0, KY.jsxs)("div", {
                  className: "GameEventPanelPrizeText",
                  children: [(0, KY.jsx)("div", {
                    className: "GameEventPanelPrizeLabel",
                    children: LY("gameEvents:prize")
                  }), (0, KY.jsx)("div", {
                    className: "GameEventPanelPrizeName",
                    children: LY(mY.prizeNameKey)
                  })]
                })]
              }), (0, KY.jsx)(AY, {
                event: mY,
                progress: dY
              })]
            })]
          }), (0, KY.jsxs)("div", {
            className: "GameEventPanelLeaderboard",
            children: [(0, KY.jsxs)("div", {
              className: "GameEventPanelLeaderboardHeader",
              children: [(0, KY.jsx)("h3", {
                className: "GameEventPanelLeaderboardTitle",
                children: LY(mY.leaderboard.titleKey)
              }), (0, KY.jsx)(FY.e, {
                ariaLabel: LY("gameEvents:leaderboardScope"),
                options: HY.d.map((YY => ({
                  value: YY,
                  label: LY(`gameEvents:${YY}Scope`)
                }))),
                value: jY,
                onChange: cY
              })]
            }), "loading" === hY.status && (0, KY.jsx)("div", {
              className: "GameEventPanelLeaderboardLoader AnimFadeIn",
              children: (0, KY.jsx)(fY.d, {})
            }), ("unavailable" === hY.status || "loaded" === hY.status && null === uY) && (0, KY.jsx)("div", {
              className: "GameEventPanelLeaderboardMessage",
              children: LY("gameEvents:leaderboardUnavailable")
            }), null !== uY && 0 === uY.length && (0, KY.jsx)("div", {
              className: "GameEventPanelLeaderboardMessage",
              children: LY("friends" === jY ? "gameEvents:friendsLeaderboardEmpty" : "gameEvents:leaderboardEmpty")
            }), null !== uY && uY.length > 0 && (0, KY.jsx)("ol", {
              className: "GameEventPanelRows",
              children: uY.map((YY => {
                const QY = wY[YY.player.name];
                return (0, KY.jsxs)("li", {
                  className: qY()("GameEventPanelRow", {
                    GameEventPanelRowOwn: YY.isOwn,
                    GameEventPanelRowTop: YY.rank <= 3
                  }),
                  children: [(0, KY.jsxs)("span", {
                    className: "GameEventPanelRank",
                    children: ["#", YY.rank]
                  }), (0, KY.jsx)("div", {
                    className: "GameEventPanelPlayer",
                    children: (0, KY.jsx)(CY.f, {
                      playerSocialPreview: {
                        ...YY.player,
                        location: {
                          status: "offline"
                        }
                      },
                      showLocation: !1
                    })
                  }), void 0 !== QY && (0, KY.jsxs)("span", {
                    className: "GameEventPanelGain",
                    children: ["+", QY.amount.toLocaleString()]
                  }, QY.key), (0, KY.jsx)("span", {
                    className: "GameEventPanelScore",
                    children: YY.value.toLocaleString()
                  })]
                }, YY.player.name)
              }))
            }), OY && (0, KY.jsxs)("div", {
              className: "GameEventPanelRow GameEventPanelRowOwn GameEventPanelOwnRow",
              children: [(0, KY.jsxs)("span", {
                className: "GameEventPanelRank",
                children: ["#", OY.rank.toLocaleString()]
              }), (0, KY.jsx)("span", {
                className: "GameEventPanelPlayer",
                children: LY("gameEvents:yourPlace")
              }), (0, KY.jsx)("span", {
                className: "GameEventPanelScore",
                children: OY.value.toLocaleString()
              })]
            })]
          }), GY]
        })
      })
    }

    function AY(YY) {
      let {
        event: QY,
        progress: bY
      } = YY;
      const {
        t: lY
      } = (0, pY.B)(), HY = null !== bY && QY.prizeGoals.some(((YY, QY) => bY[QY] >= YY.target));
      let vY = 1 === QY.prizeGoals.length ? "gameEvents:goalHeading" : "gameEvents:goalsHeading";
      return HY && (vY = "gameEvents:prizeEarned"), (0, KY.jsxs)("div", {
        className: "GameEventPanelGoals",
        children: [(0, KY.jsx)("div", {
          className: "GameEventPanelGoalsHeading",
          children: lY(vY)
        }), (0, KY.jsx)("div", {
          className: "GameEventPanelGoalRow",
          children: QY.prizeGoals.map(((YY, QY) => {
            const HY = null === bY ? null : Math.min(bY[QY], YY.target);
            return (0, KY.jsxs)(BY.Fragment, {
              children: [QY > 0 && (0, KY.jsx)("div", {
                className: "GameEventPanelGoalsOr",
                children: lY("gameEvents:goalsOr")
              }), (0, KY.jsxs)("div", {
                className: qY()("GameEventPanelGoal", {
                  GameEventPanelGoalDone: HY === YY.target
                }),
                children: [(0, KY.jsx)("span", {
                  className: "GameEventPanelGoalLabel",
                  children: lY(YY.labelKey)
                }), (0, KY.jsxs)("div", {
                  className: "GameEventPanelGoalBar",
                  children: [(0, KY.jsx)("div", {
                    className: "GameEventPanelGoalBarFill",
                    style: {
                      width: (null !== HY && void 0 !== HY ? HY : 0) / YY.target * 100 + "%"
                    }
                  }), null !== HY && (0, KY.jsxs)("span", {
                    className: "GameEventPanelGoalCount",
                    children: [HY.toLocaleString(), " / ", YY.target.toLocaleString()]
                  })]
                })]
              })]
            }, YY.board)
          }))
        })]
      })
    }
  },
  41219: (YY, QY, bY) => {
    bY.r(QY), bY.d(QY, {
      default: () => WQ
    });
    var lY = bY(1587),
      HY = bY(438),
      vY = bY(4969),
      qY = bY(4918),
      BY = bY(4989),
      VY = bY(6216),
      yY = bY(1517),
      pY = bY(29),
      ZY = bY(2297),
      fY = bY(1792),
      CY = bY(1900),
      oY = bY(1391),
      FY = bY.n(oY),
      xY = bY(2213),
      KY = bY(64),
      eY = bY(84),
      DY = bY(2969),
      GY = bY(124),
      AY = bY(2057),
      LY = bY(1440),
      mY = bY(6048),
      PY = bY(6722),
      rY = bY(4476),
      jY = bY(2503),
      cY = bY(6190),
      hY = bY(41228),
      wY = bY(1993),
      dY = bY(2036),
      gY = bY(1370),
      zY = bY(1276),
      iY = bY(6173),
      uY = bY(1418);

    function OY(YY) {
      let {
        gameNameWithVariation: QY
      } = YY;
      const bY = (0, wY.w)(QY),
        [lY, HY] = (0, KY.useState)(null);
      if ((0, KY.useEffect)((() => {
          if (!bY) return;
          let YY = !0;
          return (0, dY.h)(bY).then((QY => {
            YY && HY(QY)
          })).catch((YY => {
            console.error(`Failed to load the page copy for ${bY.name}`, YY)
          })), () => {
            YY = !1
          }
        }), [bY]), !bY || !lY || lY.name !== bY.name) return null;
      const vY = (0, dY.e)(lY),
        qY = new Set((0, gY.b)((0, zY.m)()).map((YY => (0, wY.p)(YY)))),
        BY = lY.similarGames.filter((YY => qY.has((0, wY.p)(YY))));
      return (0, uY.jsx)("div", {
        className: "GamePageContent",
        children: (0, uY.jsxs)("div", {
          className: "GamePageContentColumns",
          children: [(0, uY.jsxs)("section", {
            className: "GamePageContentSection",
            children: [(0, uY.jsx)("h2", {
              children: vY.whatIs
            }), lY.whatIs.map((YY => (0, uY.jsx)("p", {
              children: YY
            }, YY)))]
          }), (0, uY.jsxs)("section", {
            className: "GamePageContentSection",
            children: [(0, uY.jsx)("h2", {
              children: vY.howToPlay
            }), lY.howToPlay.map((YY => (0, uY.jsx)("p", {
              children: YY
            }, YY)))]
          }), (0, uY.jsxs)("section", {
            className: "GamePageContentSection",
            children: [(0, uY.jsx)("h2", {
              children: vY.features
            }), (0, uY.jsx)("ul", {
              children: lY.features.map((YY => (0, uY.jsx)("li", {
                children: YY
              }, YY)))
            })]
          }), (0, uY.jsxs)("aside", {
            className: "GamePageContentSection",
            children: [(0, uY.jsx)("h2", {
              children: vY.tips
            }), (0, uY.jsx)("ul", {
              children: lY.tips.map((YY => (0, uY.jsx)("li", {
                children: YY
              }, YY)))
            })]
          }), (0, uY.jsxs)("section", {
            className: "GamePageContentSection GamePageContentFaq",
            children: [(0, uY.jsx)("h2", {
              children: vY.faq
            }), lY.faq.map((YY => {
              let {
                question: QY,
                answer: bY
              } = YY;
              return (0, uY.jsxs)("div", {
                className: "GamePageContentFaqItem",
                children: [(0, uY.jsx)("h3", {
                  children: QY
                }), (0, uY.jsx)("p", {
                  children: bY
                })]
              }, QY)
            }))]
          }), BY.length > 0 && (0, uY.jsxs)("nav", {
            className: "GamePageContentSection GamePageContentSimilarGamesSection",
            children: [(0, uY.jsx)("h2", {
              children: vY.similarGames
            }), (0, uY.jsx)("ul", {
              className: "GamePageContentSimilarGames",
              children: BY.map((YY => (0, uY.jsx)("li", {
                children: (0, uY.jsx)(iY.f, {
                  source: {
                    type: "game",
                    gameNameWithVariation: YY
                  },
                  entrySource: "other",
                  gameWidth: "100%",
                  useLongRatio: !0
                })
              }, YY)))
            })]
          })]
        })
      })
    }
    var WY = bY(1914),
      tY = bY(1813),
      EY = bY(105),
      UY = bY(1956),
      NY = bY(1447),
      IY = bY(38533),
      sY = bY(2155),
      nY = bY(1976),
      MY = bY(1968),
      aY = bY(2051),
      XY = bY(1926),
      TY = bY(1776),
      RY = bY(2938),
      SY = bY(4734),
      JY = bY(765),
      kY = bY(753),
      YQ = bY(446),
      QQ = bY(1354),
      bQ = bY(1991),
      lQ = bY(1243),
      HQ = bY(1238),
      vQ = bY(16),
      qQ = bY(4363),
      BQ = bY(131),
      VQ = bY(4347),
      yQ = bY(425),
      pQ = bY(9286),
      ZQ = bY(2860),
      fQ = bY(1621);

    function CQ(YY) {
      let {
        preview: QY,
        isBroken: bY
      } = YY;
      const lY = null === QY ? null : (0, qY.f)(QY, "small"),
        HY = (0, vY.e)(null !== lY && void 0 !== lY ? lY : qY.q);
      return null === QY ? (0, uY.jsx)("div", {
        className: FY()("FeaturedGamesPopupSlotThumbnail FeaturedGamesPopupSlotThumbnailEmpty", {
          FeaturedGamesPopupSlotThumbnailBroken: bY
        }),
        children: (0, uY.jsx)(tY.e, {
          name: bY ? "triangle-exclamation" : "star"
        })
      }) : (0, uY.jsx)("div", {
        className: FY()("FeaturedGamesPopupSlotThumbnail", VY.j),
        style: (0, VY.h)(HY),
        role: "img",
        "aria-label": QY.name,
        children: (0, uY.jsx)(VY.d, {
          image: HY
        })
      })
    }

    function oQ(YY) {
      let {
        schematicId: QY,
        gameName: bY
      } = YY;
      const {
        userContext: lY
      } = (0, LY.c)(), vY = (0, ZQ.e)(), [qY, BY] = (0, KY.useState)(null), [VY, yY] = (0, KY.useState)(null), [pY, ZY] = (0, KY.useState)(!1), fY = (0, KY.useCallback)((() => {
        yY(null), UY.c.getFeaturedGames(lY).then((YY => {
          vY.current && BY(YY.slots)
        })).catch((YY => {
          console.error("Failed to get featured games", YY), vY.current && yY("Failed to load featured games")
        }))
      }), [lY, vY]);
      (0, KY.useEffect)((() => {
        fY()
      }), [fY]);
      const oY = (YY, QY) => {
        pY || (ZY(!0), UY.c.setFeaturedGame(lY, YY, QY).then((() => {
          vY.current && fY()
        })).catch((YY => {
          console.error("Failed to set featured game", YY), vY.current && yY("Failed to update the featured slot")
        })).finally((() => {
          vY.current && ZY(!1)
        })))
      };
      return (0, uY.jsxs)("div", {
        className: "FeaturedGamesPopupBody",
        children: [(0, uY.jsx)(fQ.e, {
          role: "heading",
          "aria-level": 1,
          children: "Featured Games"
        }), !qY && !VY && (0, uY.jsx)("div", {
          className: "FeaturedGamesPopupLoader",
          children: (0, uY.jsx)(WY.d, {})
        }), VY && (0, uY.jsx)("div", {
          className: "FeaturedGamesPopupError",
          children: VY
        }), qY && (0, uY.jsxs)(uY.Fragment, {
          children: [(0, uY.jsx)("div", {
            className: "FeaturedGamesPopupSlots",
            children: qY.map((YY => {
              const bY = YY.schematicId === QY,
                lY = null === YY.schematicId,
                {
                  categoryGroup: vY
                } = HY.S[YY.slotId];
              return (0, uY.jsxs)("div", {
                className: "FeaturedGamesPopupSlot",
                children: [(0, uY.jsx)(CQ, {
                  preview: YY.preview,
                  isBroken: !lY
                }), (0, uY.jsxs)("div", {
                  className: "FeaturedGamesPopupSlotText",
                  children: [(0, uY.jsxs)("div", {
                    className: "FeaturedGamesPopupSlotLabel",
                    children: [(0, HY.ub)(vY), " \xb7 position", " ", (0, HY.U)(YY.slotId, HY.Vb) + 1, " of", " ", (0, HY.Tb)(vY, HY.Vb)]
                  }), lY && (0, uY.jsx)("div", {
                    className: "FeaturedGamesPopupSlotEmpty",
                    children: "Empty"
                  }), !lY && null !== YY.preview && (0, uY.jsx)("div", {
                    className: "FeaturedGamesPopupSlotGame",
                    children: YY.preview.name
                  }), !lY && null === YY.preview && (0, uY.jsxs)("div", {
                    className: "FeaturedGamesPopupSlotMissing",
                    children: [(0, uY.jsx)(tY.e, {
                      name: "triangle-exclamation"
                    }), " Pinned game is no longer published"]
                  })]
                }), (0, uY.jsxs)("div", {
                  className: "FeaturedGamesPopupSlotActions",
                  children: [lY && (0, uY.jsxs)(CY.s, {
                    className: "FeaturedGamesPopupSlotButton",
                    onClick: () => {
                      oY(YY.slotId, QY)
                    },
                    disabled: pY,
                    children: [(0, uY.jsx)(tY.e, {
                      name: "star"
                    }), " Feature here"]
                  }), !lY && !bY && (0, uY.jsxs)(CY.Y, {
                    className: "FeaturedGamesPopupSlotButton",
                    onClick: () => {
                      oY(YY.slotId, QY)
                    },
                    disabled: pY,
                    children: [(0, uY.jsx)(tY.e, {
                      name: "star"
                    }), " Replace"]
                  }), !lY && (0, uY.jsxs)(CY.R, {
                    className: "FeaturedGamesPopupSlotButton",
                    onClick: () => {
                      oY(YY.slotId, null)
                    },
                    disabled: pY,
                    children: [(0, uY.jsx)(tY.e, {
                      name: "xmark"
                    }), " Clear"]
                  })]
                })]
              }, YY.slotId)
            }))
          }), (0, uY.jsx)("p", {
            className: "FeaturedGamesPopupHint",
            children: "A game leaves its slot once it ranks higher on its own."
          })]
        })]
      })
    }
    var FQ = bY(7011),
      xQ = bY(6754),
      KQ = bY(6080);
    const eQ = 8,
      DQ = 12;

    function GQ(YY) {
      let {
        customLobbies: QY,
        favouriteLobbies: bY,
        toggleLikeLobby: lY,
        showReport: HY
      } = YY;
      const [vY, qY] = (0, KY.useState)(eQ);
      return (0, KY.useEffect)((() => {
        if (vY >= QY.length) return;
        let YY = !0;
        return (0, KQ.f)().then((() => {
          YY && qY(vY + DQ)
        })), () => {
          YY = !1
        }
      }), [vY, QY.length]), (0, uY.jsx)(uY.Fragment, {
        children: QY.slice(0, vY).map((YY => (0, uY.jsx)(xQ.f, {
          customLobby: YY,
          favouriteLobbies: bY,
          toggleLikeLobby: lY,
          showReport: HY
        }, YY.name)))
      })
    }
    var AQ = bY(6762),
      LQ = bY(6780),
      mQ = bY(6738),
      PQ = bY(6265),
      rQ = bY(6946),
      jQ = bY(2961),
      cQ = bY(2107);
    var hQ = bY(12179);
    var wQ = bY(410);
    const dQ = {
      skyblock: [bY(41237).c]
    };
    var gQ = bY(739);
    const zQ = {
      listedVariations: null,
      backgroundImage: qY.q,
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

    function iQ(YY, QY) {
      const bY = BQ.h[YY.schematicId];
      return {
        listedVariations: [],
        backgroundImage: (0, qY.f)(YY, "large"),
        badges: [],
        category: YY.gameCategory,
        title: void 0 !== (null === bY || void 0 === bY ? void 0 : bY.title) ? QY(bY.title) : YY.name,
        variationTitle: null,
        description: void 0 !== (null === bY || void 0 === bY ? void 0 : bY.description) ? QY(bY.description) : YY.description,
        ownerSocialPreviewWithoutLocation: "owner" in YY ? YY.owner : null,
        ccu: YY.ccu,
        favourites: YY.favourites,
        isFavourite: null,
        useRejoinLastLobbyButton: "persistWorld" in YY ? YY.persistWorld : null,
        showWorldsInsteadOfCustomLobbies: !1,
        canCreateCustomLobbies: !0,
        countdownInformation: null
      }
    }

    function uQ(YY) {
      var QY, bY, lY;
      return null !== (QY = null !== (bY = (0, wQ.o)() ? function(YY) {
        for (const [QY, bY] of Object.entries(dQ)) {
          const lY = [QY, ...bY.map((YY => (0, YQ.Tb)(QY, YY)))];
          if (lY.includes(YY)) return lY
        }
        return null
      }(YY) : null) && void 0 !== bY ? bY : null === (lY = BQ.d[YY]) || void 0 === lY ? void 0 : lY.listedVariations) && void 0 !== QY ? QY : null
    }
    const OQ = (0, VQ.c)() ? (0, KY.lazy)((() => Promise.all([bY.e(303), bY.e(334), bY.e(302), bY.e(314), bY.e(282)]).then((() => bY(54416))))) : null;

    function WQ() {
      const {
        gameNameWithVariation: YY
      } = (0, nY.B)();
      if ((0, KY.useEffect)(PQ.q, []), YY && (0, JY.n)(YY)) return (0, uY.jsx)(tQ, {
        urlId: YY
      }, YY);
      const QY = YY && (0, kY.m)(YY) ? YY : "firstParty";
      return (0, uY.jsx)(UQ, {}, QY)
    }

    function tQ(YY) {
      let {
        urlId: QY
      } = YY;
      const {
        t: bY
      } = (0, yY.B)(), {
        userContext: lY,
        isUserContextUpdating: HY
      } = (0, LY.c)(), vY = (0, KY.useMemo)((() => (0, sY.k)(QY)), [QY]);
      (0, KY.useMemo)((() => {
        if (null === vY) return;
        const YY = NY.userContextManager.peekCurrentUserContext();
        (null !== YY ? UY.c.getGame(YY, vY.schematicId) : NY.userContextManager.getCurrentUserContext().then((YY => UY.c.getGame(YY, vY.schematicId)))).catch((YY => {
          null === (0, UY.e)(YY) && console.error(`Failed to get the custom game ${vY.schematicId}`, YY), (0, sY.i)(QY)
        }))
      }), [vY, QY]);
      const [qY, BY] = (0, KY.useState)(null), VY = (0, IY.c)();
      (0, KY.useEffect)((() => {
        if (null !== vY || HY) return;
        let YY = !0;
        return UY.c.getGameByUrlId(lY, QY).then((lY => {
          YY && (lY.takenDown ? EQ(bY, lY) : BY({
            urlId: QY,
            game: lY
          }))
        })).catch((lY => {
          const HY = null !== (0, UY.e)(lY);
          HY || console.error(`Failed to find the custom game with urlId ${QY}`, lY), YY && (HY ? EQ(bY, null) : (0, MY.navigateToHomePage)())
        })), () => {
          YY = !1
        }
      }), [QY, vY, HY, lY, bY]);
      const pY = null !== vY && void 0 !== vY ? vY : (null === qY || void 0 === qY ? void 0 : qY.urlId) === QY ? qY.game : null;
      return null === pY ? (0, uY.jsx)(WY.d, {}) : VY ? (0, uY.jsx)(UQ, {
        gameNameWithVariation: (0, kY.F)(pY.schematicId),
        knownCustomGame: pY
      }, pY.schematicId) : null
    }

    function EQ(YY, QY) {
      (0, MY.navigateToHomePage)(), (0, hQ.e)(YY, QY)
    }

    function UQ(YY) {
      var QY, bY, BY, oY, dY, gY, zY, iY;
      let {
        gameNameWithVariation: WY,
        knownCustomGame: NY = null
      } = YY;
      const {
        t: IY
      } = (0, yY.B)();
      (0, qQ.g)();
      const sY = (0, qQ.j)(),
        {
          userContext: XY,
          isUserContextUpdating: JY
        } = (0, LY.c)(),
        VQ = (0, mQ.h)(),
        ZQ = (0, MY.useNavigatePreserveSearch)(),
        fQ = (0, nY.B)(),
        CQ = (0, KY.useMemo)((() => WY ? {
          gameNameWithVariation: WY
        } : fQ), [WY, fQ]),
        KQ = (0, lQ.p)(CQ),
        eQ = (0, KY.useMemo)((() => {
          const YY = function(YY) {
            var QY, bY;
            const lY = uQ(YY);
            if (!lY || 0 === lY.length || lY.includes(YY)) return YY;
            const HY = pY.k.getItem((0, DY.m)(YY));
            if (HY && lY.includes(HY)) return HY;
            return null !== (QY = null === (bY = BQ.d[YY]) || void 0 === bY ? void 0 : bY.defaultListedVariation) && void 0 !== QY ? QY : lY[0]
          }(KQ.gameNameWithVariation);
          return YY === KQ.gameNameWithVariation ? KQ : {
            ...KQ,
            gameNameWithVariation: YY
          }
        }), [KQ]);
      (0, KY.useEffect)((() => {
        const YY = KQ.gameNameWithVariation;
        eQ.gameNameWithVariation !== YY && YY !== (0, YQ.Wb)(YY) && ZQ((0, wY.r)(eQ.gameNameWithVariation), {
          replace: !0
        })
      }), [eQ.gameNameWithVariation, KQ.gameNameWithVariation, ZQ]);
      const DQ = (0, jQ.k)({
        kind: "play",
        gameNameWithVariation: eQ.gameNameWithVariation,
        lobbyName: null
      });
      var PQ;
      PQ = KQ.gameNameWithVariation, (0, KY.useEffect)((() => (cQ.b.setViewingGame(PQ), () => {
        cQ.b.setViewingGame(null)
      })), [PQ]);
      const [hQ, wQ] = (0, KY.useState)(""), dQ = KY.useRef(null), [WQ, tQ] = (0, KY.useState)(), UQ = (0, kY.m)(eQ.gameNameWithVariation), IQ = (0, KY.useMemo)((() => UQ ? null : function(YY, QY, bY) {
        var lY, HY;
        const vY = BQ.d[YY];
        return (0, gQ.E)(vY) ? null : {
          listedVariations: uQ(YY),
          backgroundImage: (0, qY.l)(YY, (0, qY.b)(vY)),
          badges: (0, ZY.filterBadges)(vY.badges),
          category: vY.type,
          title: bY(vY.title),
          variationTitle: vY.variationTitle ? bY(vY.variationTitle) : null,
          description: bY(vY.description),
          ownerSocialPreviewWithoutLocation: null,
          ccu: null !== QY ? null !== (lY = QY[YY]) && void 0 !== lY ? lY : 0 : null,
          favourites: null,
          isFavourite: null,
          useRejoinLastLobbyButton: vY.useRejoinLastLobbyButton,
          showWorldsInsteadOfCustomLobbies: vY.showWorldsInsteadOfCustomLobbies,
          canCreateCustomLobbies: null === (HY = vY.canCreateCustomLobbies) || void 0 === HY || HY,
          countdownInformation: (0, DY.i)(YY)
        }
      }(eQ.gameNameWithVariation, sY, IY)), [UQ, eQ.gameNameWithVariation, sY, IY]), [sQ, nQ] = (0, KY.useState)(!1), [MQ, aQ] = (0, KY.useState)(null), [XQ, TQ] = (0, KY.useState)((() => NY ? iQ(NY, IY) : zQ)), RQ = null !== IQ && void 0 !== IQ ? IQ : XQ, [SQ] = (0, KY.useState)(RQ === zQ), JQ = (0, vY.e)(RQ.backgroundImage, {
        keepPrevious: !0,
        decode: !0
      }), {
        recentlyPlayedPublicLobbies: kQ,
        recentlyPlayedCustomLobbies: Yb
      } = (0, KY.useMemo)((() => function(YY, QY, bY, lY) {
        var HY;
        const vY = YY => {
            const bY = (0, kY.x)(YY),
              lY = QY.find((QY => "custom" === QY.type ? QY.schematicId === bY : QY.gameNameWithVariation === YY));
            return lY ? [...lY.recentLobbies] : []
          },
          qY = (0, ZY.getRecentGameNameWithVariationLobbiesKey)(YY),
          BY = null !== (HY = pY.k.getItem(qY)) && void 0 !== HY ? HY : [],
          VY = [...vY(YY), ...BY],
          yY = [];
        for (const pY of VY)(0, yQ.B)(pY) && !yY.includes(pY) && yY.push(pY);
        let fY = VY;
        if (bY) {
          const YY = vY("classic_worlds"),
            QY = VY.filter((QY => !YY.includes(QY)));
          fY = [...YY, ...QY]
        }
        const CY = [],
          oY = !1 === lY ? [] : fY;
        for (const pY of oY)(0, yQ.B)(pY) || CY.includes(pY) || CY.push(pY);
        return {
          recentlyPlayedPublicLobbies: yY,
          recentlyPlayedCustomLobbies: CY
        }
      }(eQ.gameNameWithVariation, VQ, RQ.showWorldsInsteadOfCustomLobbies, RQ.canCreateCustomLobbies)), [eQ.gameNameWithVariation, VQ, RQ.showWorldsInsteadOfCustomLobbies, RQ.canCreateCustomLobbies]), [Qb, bb] = (0, KY.useState)(!0), [lb, Hb] = (0, KY.useState)([]), [vb, qb] = (0, KY.useState)(null), [Bb, Vb] = (0, KY.useState)("explore"), yb = (0, KY.useRef)(!1), pb = (0, KY.useCallback)((YY => {
        (0, eY.unstable_batchedUpdates)((() => {
          tQ(YY), TQ((QY => ({
            ...iQ(YY, IY),
            isFavourite: QY.isFavourite
          })))
        }))
      }), [IY]);
      (0, KY.useEffect)((() => {
        null === vQ.d.get("gameEntrySource") && (0, vQ.l)("gameInformationPageDirect")
      }), []);
      const Zb = (0, KY.useRef)(null);
      (0, KY.useEffect)((() => {
        const YY = YY => {
            Zb.current = YY.target instanceof Element ? YY.target.closest("a, button") : null
          },
          QY = YY => {
            "Tab" === YY.key && (Zb.current = null)
          };
        return document.addEventListener("pointerdown", YY, !0), document.addEventListener("keydown", QY, !0), () => {
          document.removeEventListener("pointerdown", YY, !0), document.removeEventListener("keydown", QY, !0)
        }
      }), []), (0, mY.b)("Enter", (YY => {
        const QY = YY.target instanceof Element ? YY.target : null;
        if (YY.defaultPrevented || null !== QY && void 0 !== QY && QY.closest("input, textarea, select")) return;
        const bY = null === QY || void 0 === QY ? void 0 : QY.closest("a, button");
        bY && bY !== Zb.current || (YY.preventDefault(), Lb())
      })), (0, PY.b)(MY.navigateToHomePage);
      const fb = kQ.length > 0 || Yb.length > 0,
        Cb = kQ[0],
        ob = DQ.asksLeader || !RQ.useRejoinLastLobbyButton || 0 === kQ.length,
        Fb = UQ && null === RQ.ownerSocialPreviewWithoutLocation,
        xb = XY.getPlayerName() === (null === WQ || void 0 === WQ || null === (QY = WQ.owner) || void 0 === QY ? void 0 : QY.name),
        Kb = null !== (bY = null === (BY = RQ.badges.find((YY => "event" === YY.type))) || void 0 === BY ? void 0 : BY.event) && void 0 !== bY ? bY : null,
        eb = ob ? CY.n : CY.e,
        Db = function(YY, QY, bY, lY) {
          const HY = void 0 === QY || bY ? null : lY("homePage:rejoinLobbyNumber", {
            number: QY
          });
          return YY.length > 0 ? {
            target: YY,
            label: lY("general:join"),
            reserveLabel: HY
          } : {
            target: QY,
            label: null !== HY && void 0 !== HY ? HY : lY("general:join"),
            reserveLabel: null
          }
        }(hQ, Cb, !ob, IY),
        Gb = (0, uY.jsx)(fY.g, {
          tooltipInner: (0, uY.jsx)("div", {
            children: IY("homePage:quickPlayInfo")
          }),
          hoverOnly: !0,
          children: (0, uY.jsx)(eb, {
            className: "GameInformationButton",
            padDefaultFocus: ob,
            disabled: DQ.requested,
            onClick: () => {
              Lb()
            },
            children: (0, uY.jsxs)("div", {
              className: "GameInformationButtonInner",
              children: [ob && !DQ.requested && (0, uY.jsxs)(uY.Fragment, {
                children: [(0, uY.jsx)(tY.e, {
                  name: "play"
                }), " "]
              }), (0, jQ.c)(IY, DQ, "homePage:quickPlay")]
            })
          })
        });
      (0, KY.useEffect)((() => {
        if (!UQ || JY) return;
        let YY = !0;
        const QY = (0, kY.x)(eQ.gameNameWithVariation);
        return UY.c.getGame(XY, QY).then((QY => {
          YY && (QY.takenDown ? aQ({
            ownGame: QY
          }) : pb(QY))
        })).catch((QY => {
          const bY = null !== (0, UY.e)(QY);
          bY || console.error("Failed to get Custom Game information", QY), YY && (bY ? aQ({
            ownGame: null
          }) : (0, MY.navigateToHomePage)())
        })), UY.c.getFavouriteGames(XY).then((bY => {
          YY && TQ((YY => ({
            ...YY,
            isFavourite: bY.includes(QY)
          })))
        })).catch((QY => {
          console.error("Failed to get favourite games", QY), YY && nQ(!0)
        })), () => {
          YY = !1
        }
      }), [UQ, JY, eQ.gameNameWithVariation, pb, XY]), (0, KY.useEffect)((() => {
        null !== MQ && EQ(IY, MQ.ownGame)
      }), [MQ, IY]);
      const Ab = !UQ && null === IQ;

      function Lb(YY) {
        (0, jQ.j)(eQ.gameNameWithVariation, null !== YY && void 0 !== YY ? YY : null, "game_page", void 0 !== YY) || function(YY) {
          (0, rQ.f)();
          const QY = void 0 === YY ? (0, HQ.h)() : null;
          ZQ(null !== QY && void 0 !== QY ? QY : (0, GY.b)(eQ.gameNameWithVariation, YY))
        }(YY)
      }(0, KY.useEffect)((() => {
        Ab && (0, MY.navigateToHomePage)()
      }), [Ab]), (0, KY.useEffect)((() => {
        if (!1 === RQ.canCreateCustomLobbies) return;
        let YY = !0;
        return null !== RQ.showWorldsInsteadOfCustomLobbies && !1 === JY && (bb(!0), UY.c.getFavouriteLobbies(XY).then((YY => {
          qb(YY)
        })), UY.c.getOpenCustomLobbies(XY, {
          gameNameWithVariation: RQ.showWorldsInsteadOfCustomLobbies ? "classic" : eQ.gameNameWithVariation,
          onlyOwnedLobbies: "owned" === Bb,
          onlyFavouriteLobbies: "favourite" === Bb
        }).then((QY => {
          YY && (0, eY.unstable_batchedUpdates)((() => {
            Hb(QY), bb(!1)
          }))
        })).catch((QY => {
          console.error("Failed to get open custom lobbies", QY), YY && bb(!1)
        }))), () => {
          YY = !1
        }
      }), [JY, eQ, Bb, RQ.showWorldsInsteadOfCustomLobbies, RQ.canCreateCustomLobbies, XY]);
      const mb = (0, KY.useCallback)((async YY => {
          try {
            if (!vb) return;
            vb.includes(YY) ? (UY.c.unfavouriteLobby(XY, YY), qb(vb.filter((QY => QY !== YY)))) : (UY.c.favouriteLobby(XY, YY).catch((YY => {
              console.error("Failed to favourite lobby", YY)
            })), qb([...vb, YY]))
          } catch (QY) {
            console.error("Failed to like lobby", QY)
          }
        }), [XY, vb]),
        Pb = (null === WQ || void 0 === WQ ? void 0 : WQ.schematicId) === (0, kY.x)(KQ.gameNameWithVariation) ? WQ : null,
        rb = Pb && (0, wY.z)(KQ.gameNameWithVariation, (YY => IY(YY)), Pb);
      (0, aY.d)(Pb && (0, wY.r)(KQ.gameNameWithVariation, Pb));
      const jb = EY.featureFlags.canUseCustomLobbies && !0 === RQ.canCreateCustomLobbies;
      (0, KY.useEffect)((() => {
        jb && (0, RY.h)()
      }), [jb]);
      const cb = (0, uY.jsx)("div", {
        className: "GameInformationPageContentAnchor",
        children: (0, uY.jsx)(OY, {
          gameNameWithVariation: eQ.gameNameWithVariation
        })
      });
      return (0, uY.jsx)(uY.Fragment, {
        children: (0, uY.jsxs)("article", {
          className: FY()("GameInformation", {
            GameInformationFadeIn: SQ,
            GameInformationReleaseCountdown: "releaseCountdown" === (null === (oY = RQ.countdownInformation) || void 0 === oY ? void 0 : oY.type)
          }),
          children: [rb && (0, uY.jsx)(AY.e, {
            meta: rb
          }), (0, uY.jsxs)("div", {
            className: "GameInformationInner",
            children: [(0, uY.jsxs)("div", {
              className: "GameInformationTop",
              children: [(0, uY.jsxs)("div", {
                className: "GameInformationTopBackgroundContainer",
                children: [(0, uY.jsx)("div", {
                  className: "GameInformationTopBackgroundColor"
                }), (0, uY.jsx)("div", {
                  className: FY()("GameInformationTopBackgroundImage", VY.j),
                  style: (0, VY.h)(JQ),
                  children: (0, uY.jsx)(VY.d, {
                    image: JQ
                  })
                })]
              }), (0, uY.jsxs)("div", {
                className: "GameInformationTopLeft",
                children: [(0, uY.jsx)(FQ.e, {}), (0, uY.jsxs)("div", {
                  className: "GameInformationTopLeftBody",
                  children: [(0, uY.jsxs)("div", {
                    className: "GameInformationHeader",
                    children: [(0, uY.jsxs)("div", {
                      className: FY()("GameInformationHeaderTagList", {
                        GameInformationHeaderTagListPending: Fb
                      }),
                      children: [RQ.badges.map((YY => (0, uY.jsx)(lY.c, {
                        level: 3,
                        surface: "page",
                        className: `GameInformationHeaderTag AnimFadeInScaleUp ${YY.type}`,
                        children: (0, uY.jsx)(cY.b, {
                          badge: YY
                        })
                      }, YY.type))), UQ && (0, uY.jsx)(lY.c, {
                        level: 3,
                        surface: "page",
                        className: "GameInformationHeaderTag playerCrafted AnimFadeInScaleUp",
                        children: (0, uY.jsx)(jY.b, {
                          text: (0, HY.kb)({
                            type: "playerCrafted"
                          })
                        })
                      }), RQ.category && (0, uY.jsx)(lY.c, {
                        level: 3,
                        surface: "page",
                        className: "GameInformationHeaderTag CustomGameCategory AnimFadeInScaleUp",
                        children: (0, uY.jsx)(jY.b, {
                          text: [{
                            str: (0, HY.ob)(RQ.category).toUpperCase()
                          }]
                        })
                      }), null !== RQ.ccu && (0, uY.jsxs)(lY.c, {
                        level: 3,
                        surface: "raised",
                        className: "CustomGameChip CustomGameChipCcu AnimFadeIn",
                        children: [(0, uY.jsx)(tY.e, {
                          name: "user"
                        }), (0, yQ.J)(RQ.ccu), " online"]
                      }), null !== RQ.ownerSocialPreviewWithoutLocation && (0, uY.jsxs)(lY.c, {
                        level: 3,
                        surface: "raised",
                        className: "CustomGameChip CustomGameChipOwner AnimFadeIn",
                        children: [(0, uY.jsx)("span", {
                          children: "Made by"
                        }), (0, uY.jsx)(SY.f, {
                          playerSocialPreview: {
                            ...RQ.ownerSocialPreviewWithoutLocation,
                            location: {
                              status: "offline"
                            }
                          },
                          showLocation: !1,
                          linkToProfile: !0
                        })]
                      }), Fb && (0, uY.jsxs)(lY.c, {
                        level: 3,
                        surface: "raised",
                        className: "CustomGameChip CustomGameChipOwner",
                        children: [(0, uY.jsx)("span", {
                          children: "Made by"
                        }), (0, uY.jsx)("div", {
                          className: "CustomGameChipOwnerPlaceholder"
                        })]
                      }), null !== RQ.favourites && (null !== RQ.isFavourite || UQ && !sQ) && (0, uY.jsx)(CY.B, {
                        onClick: () => {
                          ! function() {
                            if (!0 !== yb.current && (yb.current = !0, null !== RQ.isFavourite)) {
                              const YY = (0, kY.x)(eQ.gameNameWithVariation);
                              let QY;
                              RQ.isFavourite ? (QY = -1, UY.c.unfavouriteGame(XY, YY).catch((YY => {
                                console.error("Failed to get unfavourite game", YY)
                              })).finally((() => {
                                yb.current = !1
                              }))) : (QY = 1, UY.c.favouriteGame(XY, YY).catch((YY => {
                                console.error("Failed to get favourite game", YY)
                              })).finally((() => {
                                yb.current = !1
                              }))), TQ((YY => ({
                                ...YY,
                                isFavourite: !YY.isFavourite
                              }))), TQ((YY => ({
                                ...YY,
                                favourites: YY.favourites + QY
                              })))
                            }
                          }()
                        },
                        isLiked: null !== (dY = RQ.isFavourite) && void 0 !== dY && dY,
                        disabled: null === RQ.isFavourite,
                        className: FY()("CustomGameChip AnimFadeIn", {
                          CustomGameChipPending: null === RQ.isFavourite
                        })
                      }, null === RQ.isFavourite ? "pending" : "known"), UQ && !Fb && EY.featureFlags.useSocialFeatures && !xb && (0, uY.jsx)(AQ.b, {
                        targetType: "customGame",
                        targetId: (0, kY.x)(eQ.gameNameWithVariation),
                        className: "CustomGameChip AnimFadeIn"
                      }), (XY.playerHasRank("developer") || XY.playerHasRank("admin") && xb) && (0, uY.jsxs)(CY.n, {
                        className: "CustomGameChip AnimFadeIn",
                        onClick: () => {
                          ZQ((0, bQ.u)((0, QQ.i)(eQ.gameNameWithVariation, !0)))
                        },
                        children: [(0, uY.jsx)(tY.e, {
                          name: "star-christmas"
                        }), " ", IY("studio:viewInStudio")]
                      }), UQ && XY.playerHasRank("developer") && (0, uY.jsxs)(CY.e, {
                        className: "CustomGameChip AnimFadeIn",
                        onClick: () => {
                          (0, pQ.c)({
                            schematicId: (0, kY.x)(eQ.gameNameWithVariation),
                            canOverride: !0
                          })
                        },
                        children: [(0, uY.jsx)(tY.e, {
                          name: "circle-info"
                        }), " Approval Info"]
                      }), UQ && XY.playerHasRank("developer") && (0, uY.jsxs)(CY.e, {
                        className: "CustomGameChip AnimFadeIn",
                        onClick: () => {
                          TY.NotificationProvider.showCustomPopup({
                            body: () => (0, uY.jsx)(oQ, {
                              schematicId: (0, kY.x)(eQ.gameNameWithVariation),
                              gameName: RQ.title
                            }),
                            middleScreenPopupClassName: "FeaturedGamesPopup",
                            onClose: () => {},
                            unlockPointerKey: "featuredGamesPopup"
                          })
                        },
                        children: [(0, uY.jsx)(tY.e, {
                          name: "star"
                        }), " Featured Games"]
                      }), "updateCountdown" === (null === (gY = RQ.countdownInformation) || void 0 === gY ? void 0 : gY.type) && (0, uY.jsxs)(lY.c, {
                        level: 3,
                        className: "CustomGameChip GameChipUpdateCountdown AnimFadeIn",
                        children: [(0, uY.jsxs)("div", {
                          className: "GameChipUpdateCountdownTop",
                          children: ["Update in ", (0, uY.jsx)(rY.c, {
                            toTime: RQ.countdownInformation.countdownToTime
                          })]
                        }), (0, uY.jsx)("div", {
                          className: "GameChipUpdateCountdownBottom",
                          children: RQ.countdownInformation.previewText
                        })]
                      })]
                    }, Fb ? "pending" : "shown"), (0, uY.jsxs)("header", {
                      className: "GameInformationTitle",
                      children: [(0, uY.jsx)("div", {
                        className: "GameInformationTitleAndChips",
                        children: (0, uY.jsxs)("h1", {
                          className: "GameInformationTitleText FullyFancyText",
                          children: [RQ.title, " ", RQ.variationTitle && (null === (zY = BQ.d[eQ.gameNameWithVariation]) || void 0 === zY ? void 0 : zY.variationThumbnailUseBigRatio) && (0, uY.jsx)("span", {
                            className: "GameInformationTitleVariation",
                            children: RQ.variationTitle
                          })]
                        })
                      }), RQ.listedVariations && RQ.listedVariations.length > 1 && (0, uY.jsx)("div", {
                        className: FY()("GameInformationVariationList", {
                          GameInformationVariationListBig: null === (iY = BQ.d[eQ.gameNameWithVariation]) || void 0 === iY ? void 0 : iY.variationThumbnailUseBigRatio
                        }),
                        children: RQ.listedVariations.map((YY => {
                          var QY, bY;
                          return (0, uY.jsxs)(NQ, {
                            variation: YY,
                            isSelected: eQ.gameNameWithVariation === YY,
                            children: [null !== sY && (0, uY.jsx)("div", {
                              className: "GameInformationVariationCCU AnimFadeIn",
                              children: (0, uY.jsxs)("div", {
                                className: "GameInformationVariationCCUInner",
                                children: [(0, uY.jsx)(tY.e, {
                                  name: "user"
                                }), " ", (0, yQ.J)(null !== (QY = sY[YY]) && void 0 !== QY ? QY : 0)]
                              })
                            }), (0, uY.jsx)("div", {
                              className: "GameInformationVariationTitle SmallTextBold",
                              children: IY(null !== (bY = BQ.d[YY].variationTitle) && void 0 !== bY ? bY : BQ.d[YY].title)
                            }), (0, uY.jsx)("div", {
                              className: "ThumbnailBadgesContainer",
                              children: (0, ZY.filterBadges)(BQ.d[YY].badges).map((YY => (0, uY.jsx)("div", {
                                className: "ThumbnailBadgeContainer " + YY.type,
                                children: (0, uY.jsx)("div", {
                                  className: "ThumbnailBadgeMain",
                                  children: (0, uY.jsx)(cY.b, {
                                    badge: YY
                                  })
                                })
                              }, YY.type)))
                            })]
                          }, YY)
                        }))
                      })]
                    }), RQ.description && (0, uY.jsx)("p", {
                      className: "GameInformationDescription",
                      children: RQ.description
                    })]
                  }), (0, uY.jsxs)("div", {
                    className: "GameInformationButtonRows",
                    children: [(0, uY.jsxs)("div", {
                      className: "GameInformationButtonRow GameInformationButtonRowPrimary",
                      children: [!ob && (0, uY.jsx)(fY.g, {
                        tooltipInner: (0, uY.jsx)("div", {
                          children: IY("homePage:rejoinLobbyNumberInfo")
                        }),
                        hoverOnly: !0,
                        children: (0, uY.jsx)(CY.n, {
                          className: "GameInformationButton",
                          padDefaultFocus: !0,
                          onClick: () => {
                            Lb(Cb)
                          },
                          children: (0, uY.jsxs)("div", {
                            className: "GameInformationButtonInner",
                            children: [(0, uY.jsx)(tY.e, {
                              name: "play"
                            }), " ", IY("homePage:rejoinLobbyNumber", {
                              number: Cb
                            })]
                          })
                        })
                      }), ob && Gb]
                    }), (0, uY.jsxs)("div", {
                      className: "GameInformationButtonRow GameInformationButtonRowSecondary",
                      children: [!ob && Gb, (0, uY.jsxs)("div", {
                        className: "JoinLobbyContainer",
                        children: [(0, uY.jsx)(tY.e, {
                          name: "magnifying-glass",
                          className: "JoinLobbyInputIcon"
                        }), (0, uY.jsx)(xY.b, {
                          className: "JoinLobbyInput",
                          placeholderText: IY("homePage:lobbyName"),
                          maxLength: yQ.H,
                          domRef: dQ,
                          onValueChange: YY => {
                            YY = (0, yQ.jb)(YY), wQ(YY)
                          },
                          onEnter: () => {
                            Lb(Db.target)
                          }
                        }), (0, uY.jsx)(CY.e, {
                          className: "JoinLobbyButton",
                          onClick: () => {
                            Lb(Db.target)
                          },
                          children: (0, uY.jsxs)("span", {
                            className: "JoinLobbyButtonLabels",
                            children: [(0, uY.jsx)("span", {
                              children: Db.label
                            }), null !== Db.reserveLabel && (0, uY.jsx)("span", {
                              className: "JoinLobbyButtonLabelReserve",
                              "aria-hidden": "true",
                              children: Db.reserveLabel
                            })]
                          })
                        })]
                      })]
                    }), (0, uY.jsxs)("section", {
                      className: FY()("LobbyCollection RecentLobbyCollection", {
                        LobbyCollectionHidden: !fb
                      }),
                      children: [(0, uY.jsx)("div", {
                        className: "LobbyCollectionHeader RecentLobbyCollectionHeader",
                        children: (0, uY.jsxs)("div", {
                          className: "LobbyCollectionTitle",
                          children: [(0, uY.jsx)(tY.e, {
                            name: "clock-rotate-left"
                          }), fb && (0, uY.jsx)("h2", {
                            className: "VisuallyHidden",
                            children: IY("homePage:recentlyPlayedLobbies")
                          })]
                        })
                      }), (0, uY.jsx)(LQ.c, {
                        lobbyGroups: [kQ, Yb],
                        onLobbyClick: YY => {
                          Lb(YY)
                        },
                        keyPrefix: eQ.gameNameWithVariation
                      })]
                    })]
                  })]
                })]
              }), null !== Kb && (0, uY.jsx)(hY.c, {
                eventName: Kb,
                children: OQ && !UQ && (0, uY.jsx)(KY.Suspense, {
                  fallback: null,
                  children: (0, uY.jsx)(OQ, {
                    gameNameWithVariation: eQ.gameNameWithVariation,
                    inEventPanel: !0
                  })
                })
              }), RQ.description && (0, uY.jsx)("p", {
                className: "GameInformationDescription GameInformationDescriptionBelow",
                children: RQ.description
              }), OQ && null === Kb && !UQ && (0, uY.jsx)(KY.Suspense, {
                fallback: null,
                children: (0, uY.jsx)(OQ, {
                  gameNameWithVariation: eQ.gameNameWithVariation,
                  inEventPanel: !1
                })
              })]
            }), jb && (0, uY.jsx)("div", {
              className: "GameInformationBottom",
              children: (0, uY.jsxs)("section", {
                className: "LobbyCollection",
                children: [(0, uY.jsxs)("div", {
                  className: FY()("LobbyCollectionHeader", {
                    SandboxWorldsLobbyCollectionHeader: !0 === RQ.showWorldsInsteadOfCustomLobbies
                  }),
                  children: [!0 === RQ.showWorldsInsteadOfCustomLobbies && (0, uY.jsxs)("h2", {
                    className: "LobbyCollectionTitle",
                    children: [(0, uY.jsx)(tY.e, {
                      name: "planet-ringed",
                      kit: "duotone"
                    }), (0, uY.jsxs)("div", {
                      className: "LobbyCollectionTitleText",
                      children: [(0, uY.jsx)("div", {
                        className: "LobbyCollectionTitleTextBackground"
                      }), IY("game:worlds")]
                    })]
                  }), !1 === RQ.showWorldsInsteadOfCustomLobbies && (0, uY.jsxs)("h2", {
                    className: "LobbyCollectionTitle",
                    children: [(0, uY.jsx)(tY.e, {
                      name: "joystick"
                    }), (0, uY.jsxs)("div", {
                      className: "LobbyCollectionTitleText",
                      children: [(0, uY.jsx)("div", {
                        className: "LobbyCollectionTitleTextBackground"
                      }), IY("homePage:customLobbies")]
                    })]
                  }), (0, uY.jsx)(CY.Y, {
                    onClick: () => {
                      Vb("explore")
                    },
                    active: "explore" === Bb,
                    children: IY("general:explore")
                  }), (0, uY.jsx)(CY.Y, {
                    onClick: () => {
                      Vb("favourite")
                    },
                    active: "favourite" === Bb,
                    children: IY("homePage:favouriteLobbies")
                  }), (0, uY.jsx)(CY.Y, {
                    onClick: () => {
                      Vb("owned")
                    },
                    active: "owned" === Bb,
                    children: IY("homePage:ownedLobbies")
                  })]
                }), (0, uY.jsxs)("div", {
                  className: "CustomLobbyList",
                  children: [(0, uY.jsxs)("div", {
                    className: "CustomLobbyListInner",
                    children: [(0, uY.jsx)(xQ.e, {
                      label: "Create",
                      gameNameWithVariation: eQ.gameNameWithVariation,
                      onClick: () => {
                        (0, RY.g)(eQ.gameNameWithVariation)
                      }
                    }), !0 === Qb && (0, uY.jsx)(xQ.i, {}), !1 === Qb && (0, uY.jsx)(GQ, {
                      customLobbies: lb,
                      favouriteLobbies: vb,
                      toggleLikeLobby: mb,
                      showReport: EY.featureFlags.useSocialFeatures && "owned" !== Bb
                    })]
                  }), cb]
                })]
              })
            })]
          }), !jb && cb]
        })
      })
    }

    function NQ(YY) {
      let {
        variation: QY,
        isSelected: bY,
        children: HY
      } = YY;
      const yY = BQ.d[QY],
        ZY = (0, qY.l)(QY, (0, qY.n)(yY)),
        fY = (0, vY.e)(ZY),
        CY = (0, BY.g)([(0, qY.i)(QY, (0, qY.b)(yY))]);
      return (0, uY.jsxs)(lY.c, {
        as: MY.LinkPreserveSearch,
        level: 3,
        surface: "raised",
        to: (0, wY.r)(QY),
        replace: !0,
        className: FY()("GameInformationVariation", VY.j, {
          SelectedGameInformationVariation: bY
        }),
        onClick: YY => {
          if (!(0, XY.d)(YY)) return;
          const bY = (0, DY.m)(QY);
          pY.k.setItem(bY, QY)
        },
        onMouseEnter: CY.start,
        onMouseLeave: CY.cancel,
        onFocus: CY.start,
        onBlur: CY.cancel,
        style: null !== fY.src ? {
          "--variation-art": `url(${fY.src})`
        } : void 0,
        children: [(0, uY.jsx)(VY.d, {
          image: fY
        }), HY]
      })
    }
  },
  9286: (YY, QY, bY) => {
    bY.d(QY, {
      c: () => DY
    });
    var lY = bY(64),
      HY = bY(1900),
      vY = bY(1956),
      qY = bY(2860),
      BY = bY(1440),
      VY = bY(1914),
      yY = bY(1792),
      pY = bY(1813),
      ZY = bY(1391),
      fY = bY.n(ZY),
      CY = bY(9279),
      oY = bY(1418);

    function FY(YY) {
      let {
        info: QY,
        className: bY
      } = YY;
      const {
        statusText: lY,
        rowText: HY
      } = (0, CY.d)();
      return (0, oY.jsxs)("div", {
        className: fY()("GameApprovalInfoDetails", bY),
        children: [(0, oY.jsxs)("div", {
          className: fY()("GameApprovalInfoSummary", QY.overallPassed ? "Passed" : "Failed"),
          children: [(0, oY.jsx)(pY.e, {
            name: QY.overallPassed ? "circle-check" : "circle-xmark"
          }), (0, oY.jsx)("span", {
            children: lY(QY.status)
          })]
        }), QY.rows.length > 0 && (0, oY.jsx)("div", {
          className: "GameApprovalInfoRows",
          children: QY.rows.map((YY => {
            const {
              label: QY,
              value: bY
            } = HY(YY);
            return (0, oY.jsxs)("div", {
              className: fY()("GameApprovalInfoRow", YY.passed ? "Passed" : "Failed"),
              children: [(0, oY.jsx)(pY.e, {
                name: YY.passed ? "check" : "xmark"
              }), (0, oY.jsxs)("div", {
                className: "GameApprovalInfoRowText",
                children: [(0, oY.jsx)("div", {
                  className: "GameApprovalInfoRowLabel",
                  children: QY
                }), null !== bY && (0, oY.jsx)("div", {
                  className: "GameApprovalInfoRowValue",
                  children: bY
                })]
              })]
            }, YY.kind)
          }))
        })]
      })
    }
    var xY = bY(1517),
      KY = bY(1776),
      eY = bY(1621);

    function DY(YY) {
      KY.NotificationProvider.showCustomPopup({
        body: () => (0, oY.jsx)(GY, {
          ...YY
        }),
        middleScreenPopupClassName: "ApprovalInfoPopup",
        onClose: () => {},
        unlockPointerKey: "approvalInfoPopup"
      })
    }

    function GY(YY) {
      let {
        schematicId: QY,
        canOverride: bY,
        onApprovalChanged: ZY
      } = YY;
      const {
        t: fY
      } = (0, xY.B)(), {
        userContext: CY
      } = (0, BY.c)(), KY = (0, qY.e)(), [DY, GY] = (0, lY.useState)(null), [AY, LY] = (0, lY.useState)(null), [mY, PY] = (0, lY.useState)(!1), rY = (0, lY.useCallback)((() => {
        LY(null), vY.c.getGameApprovalInfo(CY, QY).then((YY => {
          KY.current && GY(YY)
        })).catch((YY => {
          console.error("Failed to get game approval info", YY), KY.current && LY(fY("studio:approvalLoadFailed"))
        }))
      }), [CY, QY, KY, fY]);
      (0, lY.useEffect)((() => {
        rY()
      }), [rY]);
      const jY = YY => {
        mY || (PY(!0), vY.c.setGameApproval(CY, QY, YY).then((() => {
          null === ZY || void 0 === ZY || ZY(), KY.current && rY()
        })).catch((YY => {
          console.error("Failed to set game approval", YY)
        })).finally((() => {
          KY.current && PY(!1)
        })))
      };
      return (0, oY.jsxs)("div", {
        className: "ApprovalInfoPopupBody",
        children: [(0, oY.jsx)(eY.e, {
          role: "heading",
          "aria-level": 1,
          children: fY("studio:approvalTitle")
        }), !DY && !AY && (0, oY.jsx)("div", {
          className: "ApprovalInfoPopupLoader",
          children: (0, oY.jsx)(VY.d, {})
        }), AY && (0, oY.jsx)("div", {
          className: "ApprovalInfoPopupError",
          children: AY
        }), DY && (0, oY.jsxs)(oY.Fragment, {
          children: [(0, oY.jsx)(FY, {
            info: DY
          }), bY && (0, oY.jsxs)("div", {
            className: "ApprovalInfoPopupActions",
            children: [!0 !== DY.manualOverride && (0, oY.jsx)(yY.g, {
              tooltipInner: (0, oY.jsx)("div", {
                children: fY("studio:approvalApproveTooltip")
              }),
              children: (0, oY.jsxs)(HY.n, {
                className: "ApprovalInfoPopupActionButton",
                onClick: () => {
                  jY(!0)
                },
                disabled: mY,
                children: [(0, oY.jsx)(pY.e, {
                  name: "check"
                }), " ", fY("studio:approvalApprove")]
              })
            }), !1 !== DY.manualOverride && (0, oY.jsx)(yY.g, {
              tooltipInner: (0, oY.jsx)("div", {
                children: fY("studio:approvalDenyTooltip")
              }),
              children: (0, oY.jsxs)(HY.R, {
                className: "ApprovalInfoPopupActionButton",
                onClick: () => {
                  jY(!1)
                },
                disabled: mY,
                children: [(0, oY.jsx)(pY.e, {
                  name: "xmark"
                }), " ", fY("studio:approvalDeny")]
              })
            }), null !== DY.manualOverride && (0, oY.jsx)(yY.g, {
              tooltipInner: (0, oY.jsx)("div", {
                children: fY("studio:approvalClearOverrideTooltip")
              }),
              children: (0, oY.jsxs)(HY.e, {
                className: "ApprovalInfoPopupActionButton",
                onClick: () => {
                  jY(null)
                },
                disabled: mY,
                children: [(0, oY.jsx)(pY.e, {
                  name: "arrows-rotate"
                }), " ", fY("studio:approvalClearOverride")]
              })
            })]
          })]
        })]
      })
    }
  },
  9279: (YY, QY, bY) => {
    bY.d(QY, {
      c: () => BY,
      d: () => qY
    });
    var lY = bY(446),
      HY = bY(1517);
    const vY = {
      manuallyApproved: "studio:approvalStatusManuallyApproved",
      manuallyAndAutoApproved: "studio:approvalStatusManuallyAndAutoApproved",
      manuallyDenied: "studio:approvalStatusManuallyDenied",
      autoApproved: "studio:approvalStatusAutoApproved",
      notApproved: "studio:approvalStatusNotApproved",
      notIndexed: "studio:approvalStatusNotIndexed"
    };

    function qY() {
      const {
        t: YY,
        selectedLanguage: QY
      } = (0, HY.B)();
      return {
        statusText: QY => YY(vY[QY]),
        rowText: bY => {
          const vY = (YY, bY) => (0, lY.bb)((0, HY.p)(QY.code, YY), 0, bY),
            qY = (QY, bY) => null === bY ? QY : YY("studio:approvalWithMinDays", {
              value: QY,
              days: bY
            });
          switch (bY.kind) {
            case "ownerAccountAge": {
              const QY = bY.ownerIsLoggedIn ? "studio:approvalAccountAgeLoggedIn" : "studio:approvalAccountAgeNotLoggedIn";
              return {
                label: YY("studio:approvalAccountAgeLabel"),
                value: qY(YY(QY, {
                  age: vY(QY, bY.accountAgeMs)
                }), bY.minAccountAgeDays)
              }
            }
            case "sinceUnbannedOrUnmuted":
              return {
                label: YY("studio:approvalSinceUnbannedLabel"), value: qY(vY("studio:approvalSinceUnbannedLabel", bY.sinceMs), bY.minDays)
              };
            case "reportHold": {
              const {
                detail: QY
              } = bY;
              if (null === QY) return {
                label: YY("studio:approvalUnderInvestigation"),
                value: null
              };
              const lY = QY.weightedReporters.toFixed(1),
                HY = QY.threshold.toFixed(1),
                qY = YY("studio:approvalReportHoldLabel", {
                  hours: QY.windowHours
                });
              if (null === QY.heldUntil) return {
                label: qY,
                value: YY("studio:approvalReportHoldValue", {
                  weightedReporters: lY,
                  threshold: HY
                })
              };
              const BY = "studio:approvalReportHoldValueHeld";
              return {
                label: qY,
                value: YY(BY, {
                  weightedReporters: lY,
                  threshold: HY,
                  time: vY(BY, QY.heldUntil - Date.now())
                })
              }
            }
          }
        }
      }
    }

    function BY(YY) {
      return null === YY.manualOverride && YY.rows.some((YY => "reportHold" === YY.kind && !YY.passed))
    }
  },
  38533: (YY, QY, bY) => {
    bY.d(QY, {
      c: () => vY
    });
    var lY = bY(64),
      HY = bY(6080);

    function vY() {
      const [YY, QY] = (0, lY.useState)(!1);
      return (0, lY.useLayoutEffect)((() => {
        let YY = !0;
        return (0, HY.f)().then((() => {
          YY && QY(!0)
        })), () => {
          YY = !1
        }
      }), []), YY
    }
  },
  12179: (YY, QY, bY) => {
    bY.d(QY, {
      b: () => xY,
      e: () => KY
    });
    var lY = bY(720),
      HY = bY(912),
      vY = bY(753),
      qY = bY(1354),
      BY = bY(425),
      VY = bY(2547),
      yY = bY(2969),
      pY = bY(1956),
      ZY = bY(1776),
      fY = bY(1447),
      CY = bY(12170),
      oY = bY(1968),
      FY = bY(1991);

    function xY(YY, QY) {
      const bY = !0 === QY.debugResult.gameRefused,
        vY = bY || QY.code === lY.l.REQUEST_TO_MATCHMAKING ? (0, CY.o)(QY.message) : null;
      if (null !== vY) return AY(YY, YY((0, CY.s)(vY)), YY(CY.p[vY])), !0;
      if (bY) return async function(YY) {
        const {
          gameNameWithVariation: QY,
          lobbyName: bY,
          shownLobbyName: lY
        } = VY.gameBridge.latest("connectedGame"), HY = "classic" === QY && (0, BY.x)(bY) ? lY : await (0, yY.f)(YY, QY, bY);
        return "" !== HY ? YY("general:cantJoinGame", {
          game: HY
        }) : YY("general:cantJoinThisGame")
      }(YY).then((bY => {
        AY(YY, bY, QY.message)
      })), !0;
      const {
        joinFailure: qY
      } = QY.debugResult, pY = "refused" === (null === qY || void 0 === qY ? void 0 : qY.at) ? qY.code : null;
      return pY === HY.e.reviewLobbyEmpty.code ? (AY(YY, YY("general:cantJoinThisGame"), HY.e.reviewLobbyEmpty.text), !0) : pY === HY.e.schematicNotPublished.code ? (async function(YY, QY) {
        const bY = eY(),
          lY = await GY(bY);
        if (null === lY || lY.gamePublished || !await async function(YY) {
            const QY = await fY.userContextManager.getCurrentUserContext();
            return !QY.playerHasRank("developer") || QY.getPlayerName() === YY.owner.name
          }(lY)) return void AY(YY, YY("general:cantJoinThisGame"), QY);
        await DY(YY, "rocket-launch", YY("studio:gameNotPublishedTitle", {
          game: lY.name
        }), YY("studio:publishInStudio"), bY)
      }(YY, QY.message), !0) : (pY === HY.e.schematicBanned.code || pY === HY.e.customGameTakenDown.code) && (GY(eY()).then((QY => {
        KY(YY, QY)
      })), !0)
    }

    function KY(YY, QY) {
      !0 !== (null === QY || void 0 === QY ? void 0 : QY.takenDown) ? AY(YY, YY("general:cantJoinThisGame"), HY.e.customGameTakenDown.text) : DY(YY, "lock", YY("studio:gameTakenDownTitle", {
        game: QY.name
      }), YY("studio:viewInStudio"), QY.schematicId)
    }

    function eY() {
      return (0, vY.x)(VY.gameBridge.latest("connectedGame").gameNameWithVariation)
    }
    async function DY(YY, QY, bY, lY, HY) {
      !0 === await ZY.NotificationProvider.showPromptPopup({
        icon: QY,
        title: bY,
        confirmText: lY,
        cancelText: YY("general:cancel")
      }).getResult() && (0, oY.navigatePreserveSearch)((0, FY.u)((0, qY.e)(HY), "manage"))
    }
    async function GY(YY) {
      try {
        return await pY.c.getGame(await fY.userContextManager.getCurrentUserContext(), YY, !0)
      } catch (QY) {
        return (0, pY.d)(QY) || console.error(`Failed to get game ${YY}`, QY), null
      }
    }

    function AY(YY, QY, bY) {
      ZY.NotificationProvider.showPromptPopup({
        icon: "lock",
        title: QY,
        subtitle: bY,
        confirmText: YY("general:ok"),
        cancelText: ""
      })
    }
  },
  12170: (YY, QY, bY) => {
    bY.d(QY, {
      d: () => vY,
      f: () => VY,
      j: () => qY,
      n: () => pY,
      o: () => ZY,
      p: () => CY,
      s: () => fY
    });
    var lY = bY(912),
      HY = bY(6793);

    function vY(YY) {
      return qY(YY) === lY.e.gameOrPluginOnPlayerAuthRejected.code
    }

    function qY(YY) {
      return "object" === typeof YY && null !== YY ? YY.code : void 0
    }
    const BY = new Set([lY.e.failedConnectionArgs.code, lY.e.failedConnectionArgs2.code, lY.e.failedConnectionArgs4.code, lY.e.failedConnectionArgs5.code]);

    function VY(YY) {
      return "refused" === (null === YY || void 0 === YY ? void 0 : YY.at) && BY.has(YY.code)
    }
    let yY = 0;

    function pY() {
      return yY++, 1 === yY ? "general:joinNotVerified" : "general:joinNotVerifiedAgain"
    }

    function ZY(YY) {
      var QY;
      return null !== (QY = Object.keys(HY.d).find((QY => HY.d[QY] === YY))) && void 0 !== QY ? QY : null
    }

    function fY(YY) {
      return "notWhitelisted" === YY ? "customLobby:cantJoinNotWhitelistedTitle" : "customLobby:cantJoinWorld"
    }
    const CY = {
      private: "customLobby:cantJoinPrivate",
      notWhitelisted: "customLobby:cantJoinNotWhitelisted",
      banned: "customLobby:cantJoinBanned",
      adminLocked: "customLobby:cantJoinAdminLocked"
    }
  },
  41237: (YY, QY, bY) => {
    bY.d(QY, {
      c: () => HY,
      e: () => lY
    });
    const lY = "skyblockSkills",
      HY = "skills_test_gym"
  }
};
Object.freeze(modules);
for (const YY in modules) Object.freeze(modules[YY]);