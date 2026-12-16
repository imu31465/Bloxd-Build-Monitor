export const id = 172;
export const ids = [172];
export const modules = {
  41584: (ww, Pw, Uw) => {
    Uw.d(Pw, {
      e: () => sw
    });
    var Fw = Uw(1597),
      Dw = Uw(1383),
      uw = Uw(1390),
      jw = Uw.n(uw),
      pw = Uw(76),
      ow = Uw(1998),
      Lw = Uw(5028),
      Kw = Uw(1527),
      tw = Uw(4118),
      ew = Uw(1951),
      Qw = Uw(4950),
      hw = Uw(4665),
      Ew = Uw(5074),
      Zw = Uw(1455),
      gw = Uw(1428);
    const Ww = 15e3,
      nw = 2500;

    function sw(ww) {
      var Pw;
      let {
        eventName: Uw,
        inPlace: uw = !1,
        children: sw
      } = ww;
      const {
        t: Aw
      } = (0, Kw.F)(), lw = Dw.g[Uw], [dw, Hw] = (0, pw.useState)((() => Date.now() >= lw.endsAt.getTime())), [qw, Mw] = (0, pw.useState)("overall"), mw = function(ww, Pw) {
        const {
          userContext: Uw,
          isUserContextUpdating: Fw
        } = (0, Zw.b)(), Dw = `${ww}:${Pw}`, [uw, jw] = (0, pw.useState)({
          requestKey: Dw,
          leaderboard: {
            status: "loading"
          }
        });
        return (0, pw.useEffect)((() => {
          if (Fw) return;
          let uw, pw = !1;
          const Lw = async () => {
            if ("visible" === document.visibilityState) try {
              const Fw = await ow.e.getGameEventLeaderboard(Uw, {
                event: ww,
                scope: Pw
              });
              pw || jw({
                requestKey: Dw,
                leaderboard: {
                  status: "loaded",
                  leaderboard: Fw
                }
              })
            } catch {
              pw || jw((ww => ww.requestKey === Dw && "loaded" === ww.leaderboard.status ? ww : {
                requestKey: Dw,
                leaderboard: {
                  status: "unavailable"
                }
              }))
            }
            pw || (uw = setTimeout(Lw, Ww))
          };
          return Lw(), () => {
            pw = !0, clearTimeout(uw)
          }
        }), [ww, Pw, Dw, Uw, Fw]), uw.requestKey === Dw ? uw.leaderboard : {
          status: "loading"
        }
      }(Uw, qw), fw = function(ww) {
        const Pw = (0, pw.useRef)(null),
          Uw = (0, pw.useRef)(0),
          Fw = (0, pw.useRef)(),
          [Dw, uw] = (0, pw.useState)({});
        return (0, pw.useEffect)((() => {
          const Dw = null === ww || void 0 === ww ? void 0 : ww.entries;
          if (!Dw) return;
          const jw = new Map(Dw.map((ww => [ww.player.name, ww.value]))),
            pw = Pw.current;
          if (Pw.current = jw, null === pw) return;
          const ow = {};
          for (const [ww, Pw] of jw) {
            const Fw = pw.get(ww);
            void 0 !== Fw && Pw > Fw && (ow[ww] = {
              amount: Pw - Fw,
              key: Uw.current++
            })
          }
          0 !== Object.keys(ow).length && (uw(ow), clearTimeout(Fw.current), Fw.current = setTimeout((() => {
            uw({})
          }), nw))
        }), [ww]), (0, pw.useEffect)((() => () => {
          clearTimeout(Fw.current)
        }), []), Dw
      }("loaded" === mw.status ? mw.leaderboard : null), Bw = function(ww) {
        const [Pw, Uw] = (0, pw.useState)(null), Fw = "loaded" === ww.status ? ww.leaderboard.goalProgress : void 0;
        return (0, pw.useEffect)((() => {
          Fw && Uw(Fw)
        }), [Fw]), Pw
      }(mw), zw = tw.i[`profileEffect_${lw.prizePack}`], Yw = zw ? null : (0, Lw.b)(lw.prizePack);
      if (dw) return null;
      const Sw = "loaded" === mw.status ? mw.leaderboard : null,
        iw = null !== (Pw = null === Sw || void 0 === Sw ? void 0 : Sw.entries) && void 0 !== Pw ? Pw : null,
        kw = null !== Sw && void 0 !== Sw && Sw.own && null !== iw && !iw.some((ww => ww.isOwn)) ? Sw.own : null;
      return (0, gw.jsx)("section", {
        className: jw()("GameEventPanel", "AnimFadeIn", {
          GameEventPanelInPlace: uw
        }),
        children: (0, gw.jsxs)(Fw.d, {
          level: 3,
          size: "medium",
          className: "GameEventPanelCard",
          children: [(0, gw.jsxs)("div", {
            className: "GameEventPanelInfo",
            children: [(0, gw.jsxs)("div", {
              className: "GameEventPanelStatus",
              children: [(0, gw.jsxs)("span", {
                className: "GameEventPanelLive",
                children: [(0, gw.jsx)("span", {
                  className: "GameEventPanelLiveDot"
                }), Aw("gameEvents:live")]
              }), (0, gw.jsxs)("span", {
                className: "GameEventPanelEndsIn",
                children: [Aw("gameEvents:endsIn"), (0, gw.jsx)(hw.c, {
                  toTime: lw.endsAt,
                  onReachEndOfCountdown: () => {
                    Hw(!0)
                  }
                })]
              })]
            }), (0, gw.jsx)("h2", {
              className: "GameEventPanelTitle",
              children: Aw(lw.titleKey)
            }), lw.descriptionKey && (0, gw.jsx)("p", {
              className: "GameEventPanelDescription",
              children: Aw(lw.descriptionKey)
            }), (0, gw.jsxs)("div", {
              className: "GameEventPanelPrize",
              children: [(0, gw.jsxs)("div", {
                className: "GameEventPanelPrizeSummary",
                children: [(zw || Yw) && (0, gw.jsxs)("div", {
                  className: "GameEventPanelPrizePreview",
                  children: [zw && (0, gw.jsx)(zw, {}), Yw && (0, gw.jsx)("img", {
                    className: "GameEventPanelPrizeImage",
                    src: Yw,
                    alt: ""
                  })]
                }), (0, gw.jsxs)("div", {
                  className: "GameEventPanelPrizeText",
                  children: [(0, gw.jsx)("div", {
                    className: "GameEventPanelPrizeLabel",
                    children: Aw("gameEvents:prize")
                  }), (0, gw.jsx)("div", {
                    className: "GameEventPanelPrizeName",
                    children: Aw(lw.prizeNameKey)
                  })]
                })]
              }), (0, gw.jsx)(aw, {
                event: lw,
                progress: Bw
              })]
            })]
          }), (0, gw.jsxs)("div", {
            className: "GameEventPanelLeaderboard",
            children: [(0, gw.jsxs)("div", {
              className: "GameEventPanelLeaderboardHeader",
              children: [(0, gw.jsx)("h3", {
                className: "GameEventPanelLeaderboardTitle",
                children: Aw(lw.leaderboard.titleKey)
              }), (0, gw.jsx)(Ew.c, {
                ariaLabel: Aw("gameEvents:leaderboardScope"),
                options: Dw.e.map((ww => ({
                  value: ww,
                  label: Aw(`gameEvents:${ww}Scope`)
                }))),
                value: qw,
                onChange: Mw
              })]
            }), "loading" === mw.status && (0, gw.jsx)("div", {
              className: "GameEventPanelLeaderboardLoader AnimFadeIn",
              children: (0, gw.jsx)(ew.d, {})
            }), ("unavailable" === mw.status || "loaded" === mw.status && null === iw) && (0, gw.jsx)("div", {
              className: "GameEventPanelLeaderboardMessage",
              children: Aw("gameEvents:leaderboardUnavailable")
            }), null !== iw && 0 === iw.length && (0, gw.jsx)("div", {
              className: "GameEventPanelLeaderboardMessage",
              children: Aw("friends" === qw ? "gameEvents:friendsLeaderboardEmpty" : "gameEvents:leaderboardEmpty")
            }), null !== iw && iw.length > 0 && (0, gw.jsx)("ol", {
              className: "GameEventPanelRows",
              children: iw.map((ww => {
                const Pw = fw[ww.player.name];
                return (0, gw.jsxs)("li", {
                  className: jw()("GameEventPanelRow", {
                    GameEventPanelRowOwn: ww.isOwn,
                    GameEventPanelRowTop: ww.rank <= 3
                  }),
                  children: [(0, gw.jsxs)("span", {
                    className: "GameEventPanelRank",
                    children: ["#", ww.rank]
                  }), (0, gw.jsx)("div", {
                    className: "GameEventPanelPlayer",
                    children: (0, gw.jsx)(Qw.c, {
                      playerSocialPreview: {
                        ...ww.player,
                        location: {
                          status: "offline"
                        }
                      },
                      showLocation: !1
                    })
                  }), void 0 !== Pw && (0, gw.jsxs)("span", {
                    className: "GameEventPanelGain",
                    children: ["+", Pw.amount.toLocaleString()]
                  }, Pw.key), (0, gw.jsx)("span", {
                    className: "GameEventPanelScore",
                    children: ww.value.toLocaleString()
                  })]
                }, ww.player.name)
              }))
            }), kw && (0, gw.jsxs)("div", {
              className: "GameEventPanelRow GameEventPanelRowOwn GameEventPanelOwnRow",
              children: [(0, gw.jsxs)("span", {
                className: "GameEventPanelRank",
                children: ["#", kw.rank.toLocaleString()]
              }), (0, gw.jsx)("span", {
                className: "GameEventPanelPlayer",
                children: Aw("gameEvents:yourPlace")
              }), (0, gw.jsx)("span", {
                className: "GameEventPanelScore",
                children: kw.value.toLocaleString()
              })]
            })]
          }), sw]
        })
      })
    }

    function aw(ww) {
      let {
        event: Pw,
        progress: Uw
      } = ww;
      const {
        t: Fw
      } = (0, Kw.F)(), Dw = null !== Uw && Pw.prizeGoals.some(((ww, Pw) => Uw[Pw] >= ww.target));
      let uw = 1 === Pw.prizeGoals.length ? "gameEvents:goalHeading" : "gameEvents:goalsHeading";
      return Dw && (uw = "gameEvents:prizeEarned"), (0, gw.jsxs)("div", {
        className: "GameEventPanelGoals",
        children: [(0, gw.jsx)("div", {
          className: "GameEventPanelGoalsHeading",
          children: Fw(uw)
        }), (0, gw.jsx)("div", {
          className: "GameEventPanelGoalRow",
          children: Pw.prizeGoals.map(((ww, Pw) => {
            const Dw = null === Uw ? null : Math.min(Uw[Pw], ww.target);
            return (0, gw.jsxs)(pw.Fragment, {
              children: [Pw > 0 && (0, gw.jsx)("div", {
                className: "GameEventPanelGoalsOr",
                children: Fw("gameEvents:goalsOr")
              }), (0, gw.jsxs)("div", {
                className: jw()("GameEventPanelGoal", {
                  GameEventPanelGoalDone: Dw === ww.target
                }),
                children: [(0, gw.jsx)("span", {
                  className: "GameEventPanelGoalLabel",
                  children: Fw(ww.labelKey)
                }), (0, gw.jsxs)("div", {
                  className: "GameEventPanelGoalBar",
                  children: [(0, gw.jsx)("div", {
                    className: "GameEventPanelGoalBarFill",
                    style: {
                      width: (null !== Dw && void 0 !== Dw ? Dw : 0) / ww.target * 100 + "%"
                    }
                  }), null !== Dw && (0, gw.jsxs)("span", {
                    className: "GameEventPanelGoalCount",
                    children: [Dw.toLocaleString(), " / ", ww.target.toLocaleString()]
                  })]
                })]
              })]
            }, ww.board)
          }))
        })]
      })
    }
  },
  41578: (ww, Pw, Uw) => {
    Uw.r(Pw), Uw.d(Pw, {
      default: () => kP
    });
    var Fw = Uw(1597),
      Dw = Uw(459),
      uw = Uw(5190),
      jw = Uw(5130),
      pw = Uw(5201),
      ow = Uw(6469),
      Lw = Uw(1527),
      Kw = Uw(36),
      tw = Uw(2360),
      ew = Uw(1825),
      Qw = Uw(1943),
      hw = Uw(1390),
      Ew = Uw.n(hw),
      Zw = Uw(2289),
      gw = Uw(76),
      Ww = Uw(97),
      nw = Uw(3111),
      sw = Uw(148),
      aw = Uw(2140),
      Aw = Uw(1455),
      lw = Uw(6319),
      dw = Uw(7016),
      Hw = Uw(4665),
      qw = Uw(2581),
      Mw = Uw(6451),
      mw = Uw(41584),
      fw = Uw(4564),
      Bw = Uw(1428);

    function zw(ww) {
      var Pw;
      let {
        leaderboard: Uw,
        children: Fw
      } = ww;
      const Dw = null === (Pw = (0, fw.k)()) || void 0 === Pw ? void 0 : Pw.gameSide;
      return void 0 === Dw ? (0, Bw.jsx)(Bw.Fragment, {
        children: Fw
      }) : (0, Bw.jsx)(Dw, {
        leaderboard: Uw,
        children: Fw
      })
    }
    var Yw = Uw(2050),
      Sw = Uw(2104),
      iw = Uw(1370),
      kw = Uw(1256),
      xw = Uw(6436);

    function Gw(ww) {
      let {
        gameNameWithVariation: Pw
      } = ww;
      const Uw = (0, Yw.y)(Pw),
        [Fw, Dw] = (0, gw.useState)(null);
      if ((0, gw.useEffect)((() => {
          if (!Uw) return;
          let ww = !0;
          return (0, Sw.i)(Uw).then((Pw => {
            ww && Dw(Pw)
          })).catch((ww => {
            console.error(`Failed to load the page copy for ${Uw.name}`, ww)
          })), () => {
            ww = !1
          }
        }), [Uw]), !Uw || !Fw || Fw.name !== Uw.name) return null;
      const uw = (0, Sw.f)(Fw),
        jw = new Set((0, iw.d)((0, kw.p)()).map((ww => (0, Yw.s)(ww)))),
        pw = Fw.similarGames.filter((ww => jw.has((0, Yw.s)(ww))));
      return (0, Bw.jsx)("div", {
        className: "GamePageContent",
        children: (0, Bw.jsxs)("div", {
          className: "GamePageContentColumns",
          children: [(0, Bw.jsxs)("section", {
            className: "GamePageContentSection",
            children: [(0, Bw.jsx)("h2", {
              children: uw.whatIs
            }), Fw.whatIs.map((ww => (0, Bw.jsx)("p", {
              children: ww
            }, ww)))]
          }), (0, Bw.jsxs)("section", {
            className: "GamePageContentSection",
            children: [(0, Bw.jsx)("h2", {
              children: uw.howToPlay
            }), Fw.howToPlay.map((ww => (0, Bw.jsx)("p", {
              children: ww
            }, ww)))]
          }), (0, Bw.jsxs)("section", {
            className: "GamePageContentSection",
            children: [(0, Bw.jsx)("h2", {
              children: uw.features
            }), (0, Bw.jsx)("ul", {
              children: Fw.features.map((ww => (0, Bw.jsx)("li", {
                children: ww
              }, ww)))
            })]
          }), (0, Bw.jsxs)("aside", {
            className: "GamePageContentSection",
            children: [(0, Bw.jsx)("h2", {
              children: uw.tips
            }), (0, Bw.jsx)("ul", {
              children: Fw.tips.map((ww => (0, Bw.jsx)("li", {
                children: ww
              }, ww)))
            })]
          }), (0, Bw.jsxs)("section", {
            className: "GamePageContentSection GamePageContentFaq",
            children: [(0, Bw.jsx)("h2", {
              children: uw.faq
            }), Fw.faq.map((ww => {
              let {
                question: Pw,
                answer: Uw
              } = ww;
              return (0, Bw.jsxs)("div", {
                className: "GamePageContentFaqItem",
                children: [(0, Bw.jsx)("h3", {
                  children: Pw
                }), (0, Bw.jsx)("p", {
                  children: Uw
                })]
              }, Pw)
            }))]
          }), pw.length > 0 && (0, Bw.jsxs)("nav", {
            className: "GamePageContentSection GamePageContentSimilarGamesSection",
            children: [(0, Bw.jsx)("h2", {
              children: uw.similarGames
            }), (0, Bw.jsx)("ul", {
              className: "GamePageContentSimilarGames",
              children: pw.map((ww => (0, Bw.jsx)("li", {
                children: (0, Bw.jsx)(xw.h, {
                  source: {
                    type: "game",
                    gameNameWithVariation: ww
                  },
                  entrySource: "other",
                  gameWidth: "100%",
                  useLongRatio: !0
                })
              }, ww)))
            })]
          })]
        })
      })
    }
    var vw = Uw(1951),
      Cw = Uw(1853),
      yw = Uw(127),
      Rw = Uw(1998),
      Ow = Uw(1462),
      Tw = Uw(38843),
      Jw = Uw(2230),
      Vw = Uw(2030),
      rw = Uw(2014),
      Iw = Uw(2138),
      Xw = Uw(1959),
      Nw = Uw(1813),
      bw = Uw(3082),
      wP = Uw(4950),
      PP = Uw(821),
      UP = Uw(810),
      FP = Uw(472),
      DP = Uw(1366),
      uP = Uw(2047),
      jP = Uw(1217),
      pP = Uw(1213),
      oP = Uw(18),
      LP = Uw(4524),
      KP = Uw(157),
      tP = Uw(4508),
      eP = Uw(448),
      QP = Uw(9445),
      hP = Uw(3002),
      EP = Uw(1629);

    function ZP(ww) {
      let {
        preview: Pw,
        isBroken: Uw
      } = ww;
      const Fw = null === Pw ? null : (0, jw.h)(Pw, "small"),
        Dw = (0, uw.h)(null !== Fw && void 0 !== Fw ? Fw : jw.q);
      return null === Pw ? (0, Bw.jsx)("div", {
        className: Ew()("FeaturedGamesPopupSlotThumbnail FeaturedGamesPopupSlotThumbnailEmpty", {
          FeaturedGamesPopupSlotThumbnailBroken: Uw
        }),
        children: (0, Bw.jsx)(Cw.b, {
          name: Uw ? "triangle-exclamation" : "star"
        })
      }) : (0, Bw.jsx)("div", {
        className: Ew()("FeaturedGamesPopupSlotThumbnail", ow.g),
        style: (0, ow.f)(Dw),
        role: "img",
        "aria-label": Pw.name,
        children: (0, Bw.jsx)(ow.e, {
          image: Dw
        })
      })
    }

    function gP(ww) {
      let {
        schematicId: Pw,
        gameName: Uw
      } = ww;
      const {
        userContext: Fw
      } = (0, Aw.b)(), uw = (0, hP.b)(), [jw, pw] = (0, gw.useState)(null), [ow, Lw] = (0, gw.useState)(null), [Kw, tw] = (0, gw.useState)(!1), ew = (0, gw.useCallback)((() => {
        Lw(null), Rw.e.getFeaturedGames(Fw).then((ww => {
          uw.current && pw(ww.slots)
        })).catch((ww => {
          console.error("Failed to get featured games", ww), uw.current && Lw("Failed to load featured games")
        }))
      }), [Fw, uw]);
      (0, gw.useEffect)((() => {
        ew()
      }), [ew]);
      const hw = (ww, Pw) => {
        Kw || (tw(!0), Rw.e.setFeaturedGame(Fw, ww, Pw).then((() => {
          uw.current && ew()
        })).catch((ww => {
          console.error("Failed to set featured game", ww), uw.current && Lw("Failed to update the featured slot")
        })).finally((() => {
          uw.current && tw(!1)
        })))
      };
      return (0, Bw.jsxs)("div", {
        className: "FeaturedGamesPopupBody",
        children: [(0, Bw.jsx)(EP.c, {
          role: "heading",
          "aria-level": 1,
          children: "Featured Games"
        }), !jw && !ow && (0, Bw.jsx)("div", {
          className: "FeaturedGamesPopupLoader",
          children: (0, Bw.jsx)(vw.d, {})
        }), ow && (0, Bw.jsx)("div", {
          className: "FeaturedGamesPopupError",
          children: ow
        }), jw && (0, Bw.jsxs)(Bw.Fragment, {
          children: [(0, Bw.jsx)("div", {
            className: "FeaturedGamesPopupSlots",
            children: jw.map((ww => {
              const Uw = ww.schematicId === Pw,
                Fw = null === ww.schematicId,
                {
                  categoryGroup: uw
                } = Dw.Q[ww.slotId];
              return (0, Bw.jsxs)("div", {
                className: "FeaturedGamesPopupSlot",
                children: [(0, Bw.jsx)(ZP, {
                  preview: ww.preview,
                  isBroken: !Fw
                }), (0, Bw.jsxs)("div", {
                  className: "FeaturedGamesPopupSlotText",
                  children: [(0, Bw.jsxs)("div", {
                    className: "FeaturedGamesPopupSlotLabel",
                    children: [(0, Dw.xb)(uw), " \xb7 position", " ", (0, Dw.U)(ww.slotId, Dw.ac) + 1, " of", " ", (0, Dw.Yb)(uw, Dw.ac)]
                  }), Fw && (0, Bw.jsx)("div", {
                    className: "FeaturedGamesPopupSlotEmpty",
                    children: "Empty"
                  }), !Fw && null !== ww.preview && (0, Bw.jsx)("div", {
                    className: "FeaturedGamesPopupSlotGame",
                    children: ww.preview.name
                  }), !Fw && null === ww.preview && (0, Bw.jsxs)("div", {
                    className: "FeaturedGamesPopupSlotMissing",
                    children: [(0, Bw.jsx)(Cw.b, {
                      name: "triangle-exclamation"
                    }), " Pinned game is no longer published"]
                  })]
                }), (0, Bw.jsxs)("div", {
                  className: "FeaturedGamesPopupSlotActions",
                  children: [Fw && (0, Bw.jsxs)(Qw.r, {
                    className: "FeaturedGamesPopupSlotButton",
                    onClick: () => {
                      hw(ww.slotId, Pw)
                    },
                    disabled: Kw,
                    children: [(0, Bw.jsx)(Cw.b, {
                      name: "star"
                    }), " Feature here"]
                  }), !Fw && !Uw && (0, Bw.jsxs)(Qw.W, {
                    className: "FeaturedGamesPopupSlotButton",
                    onClick: () => {
                      hw(ww.slotId, Pw)
                    },
                    disabled: Kw,
                    children: [(0, Bw.jsx)(Cw.b, {
                      name: "star"
                    }), " Replace"]
                  }), !Fw && (0, Bw.jsxs)(Qw.P, {
                    className: "FeaturedGamesPopupSlotButton",
                    onClick: () => {
                      hw(ww.slotId, null)
                    },
                    disabled: Kw,
                    children: [(0, Bw.jsx)(Cw.b, {
                      name: "xmark"
                    }), " Clear"]
                  })]
                })]
              }, ww.slotId)
            }))
          }), (0, Bw.jsx)("p", {
            className: "FeaturedGamesPopupHint",
            children: "A game leaves its slot once it ranks higher on its own."
          })]
        })]
      })
    }
    var WP = Uw(7308),
      nP = Uw(6528),
      sP = Uw(7047),
      aP = Uw(6345);
    const AP = 8,
      lP = 12;

    function dP(ww) {
      let {
        customLobbies: Pw,
        favouriteLobbies: Uw,
        toggleLikeLobby: Fw,
        showReport: Dw
      } = ww;
      const [uw, jw] = (0, gw.useState)(AP);
      return (0, gw.useEffect)((() => {
        if (uw >= Pw.length) return;
        let ww = !0;
        return (0, aP.c)().then((() => {
          ww && jw(uw + lP)
        })), () => {
          ww = !1
        }
      }), [uw, Pw.length]), (0, Bw.jsx)(Bw.Fragment, {
        children: Pw.slice(0, uw).map((ww => (0, Bw.jsx)(sP.f, {
          customLobby: ww,
          favouriteLobbies: Uw,
          toggleLikeLobby: Fw,
          showReport: Dw
        }, ww.name)))
      })
    }
    var HP = Uw(7054),
      qP = Uw(7076),
      MP = Uw(7030),
      mP = Uw(6507),
      fP = Uw(7241),
      BP = Uw(3107),
      zP = Uw(2180);
    var YP = Uw(12441);
    var SP = Uw(38053);
    const iP = (0, tP.b)() ? (0, gw.lazy)((() => Promise.all([Uw.e(271), Uw.e(315), Uw.e(269), Uw.e(321), Uw.e(301)]).then((() => Uw(55297))))) : null;

    function kP() {
      const {
        gameNameWithVariation: ww
      } = (0, Vw.A)();
      if ((0, gw.useEffect)(mP.w, []), ww && (0, PP.v)(ww)) return (0, Bw.jsx)(xP, {
        urlId: ww
      }, ww);
      const Pw = ww && (0, UP.j)(ww) ? ww : "firstParty";
      return (0, Bw.jsx)(vP, {}, Pw)
    }

    function xP(ww) {
      let {
        urlId: Pw
      } = ww;
      const {
        t: Uw
      } = (0, Lw.F)(), {
        userContext: Fw,
        isUserContextUpdating: Dw
      } = (0, Aw.b)(), uw = (0, gw.useMemo)((() => (0, Jw.j)(Pw)), [Pw]);
      (0, gw.useMemo)((() => {
        if (null === uw) return;
        const ww = Ow.userContextManager.peekCurrentUserContext();
        (null !== ww ? Rw.e.getGame(ww, uw.schematicId) : Ow.userContextManager.getCurrentUserContext().then((ww => Rw.e.getGame(ww, uw.schematicId)))).catch((ww => {
          null === (0, Rw.j)(ww) && console.error(`Failed to get the custom game ${uw.schematicId}`, ww), (0, Jw.h)(Pw)
        }))
      }), [uw, Pw]);
      const [jw, pw] = (0, gw.useState)(null), ow = (0, Tw.d)();
      (0, gw.useEffect)((() => {
        if (null !== uw || Dw) return;
        let ww = !0;
        return Rw.e.getGameByUrlId(Fw, Pw).then((Fw => {
          ww && (Fw.takenDown ? GP(Uw, Fw) : pw({
            urlId: Pw,
            game: Fw
          }))
        })).catch((Fw => {
          const Dw = null !== (0, Rw.j)(Fw);
          Dw || console.error(`Failed to find the custom game with urlId ${Pw}`, Fw), ww && (Dw ? GP(Uw, null) : (0, rw.navigateToHomePage)())
        })), () => {
          ww = !1
        }
      }), [Pw, uw, Dw, Fw, Uw]);
      const Kw = null !== uw && void 0 !== uw ? uw : (null === jw || void 0 === jw ? void 0 : jw.urlId) === Pw ? jw.game : null;
      return null === Kw ? (0, Bw.jsx)(vw.d, {}) : ow ? (0, Bw.jsx)(vP, {
        gameNameWithVariation: (0, UP.y)(Kw.schematicId),
        knownCustomGame: Kw
      }, Kw.schematicId) : null
    }

    function GP(ww, Pw) {
      (0, rw.navigateToHomePage)(), (0, YP.h)(ww, Pw)
    }

    function vP(ww) {
      var Pw, Uw, jw, pw, Kw, hw, nw, Sw;
      let {
        gameNameWithVariation: iw,
        knownCustomGame: kw = null
      } = ww;
      const {
        t: xw
      } = (0, Lw.F)();
      (0, LP.f)();
      const vw = (0, LP.k)(),
        {
          userContext: Ow,
          isUserContextUpdating: Tw
        } = (0, Aw.b)(),
        Jw = (0, MP.f)(),
        Xw = (0, rw.useNavigatePreserveSearch)(),
        PP = (0, Vw.A)(),
        tP = (0, gw.useMemo)((() => iw ? {
          gameNameWithVariation: iw
        } : PP), [iw, PP]),
        hP = (0, jP.l)(tP),
        EP = (0, gw.useMemo)((() => {
          const ww = (0, SP.p)(hP.gameNameWithVariation);
          return ww === hP.gameNameWithVariation ? hP : {
            ...hP,
            gameNameWithVariation: ww
          }
        }), [hP]);
      (0, gw.useEffect)((() => {
        const ww = hP.gameNameWithVariation;
        EP.gameNameWithVariation !== ww && ww !== (0, FP.Wb)(ww) && Xw((0, Yw.t)(EP.gameNameWithVariation), {
          replace: !0
        })
      }), [EP.gameNameWithVariation, hP.gameNameWithVariation, Xw]);
      const ZP = (0, BP.r)({
        kind: "play",
        gameNameWithVariation: EP.gameNameWithVariation,
        lobbyName: null
      });
      var aP;
      aP = hP.gameNameWithVariation, (0, gw.useEffect)((() => (zP.d.setViewingGame(aP), () => {
        zP.d.setViewingGame(null)
      })), [aP]);
      const [AP, lP] = (0, gw.useState)(""), mP = gw.useRef(null), [YP, kP] = (0, gw.useState)(), xP = (0, UP.j)(EP.gameNameWithVariation), vP = (0, gw.useMemo)((() => xP ? null : (0, SP.j)(EP.gameNameWithVariation, vw, xw)), [xP, EP.gameNameWithVariation, vw, xw]), [yP, RP] = (0, gw.useState)(!1), [OP, cP] = (0, gw.useState)(null), [TP, JP] = (0, gw.useState)((() => kw ? (0, SP.f)(kw, xw) : SP.e)), VP = null !== vP && void 0 !== vP ? vP : TP, [rP] = (0, gw.useState)(VP === SP.e), IP = (0, uw.h)(VP.backgroundImage, {
        keepPrevious: !0,
        decode: !0
      }), {
        recentlyPlayedPublicLobbies: XP,
        recentlyPlayedCustomLobbies: NP
      } = (0, gw.useMemo)((() => (0, SP.o)(EP.gameNameWithVariation, Jw, VP.showWorldsInsteadOfCustomLobbies, VP.canCreateCustomLobbies)), [EP.gameNameWithVariation, Jw, VP.showWorldsInsteadOfCustomLobbies, VP.canCreateCustomLobbies]), [bP, wU] = (0, gw.useState)(!0), [PU, UU] = (0, gw.useState)([]), [FU, DU] = (0, gw.useState)(null), [uU, jU] = (0, gw.useState)("explore"), pU = (0, gw.useRef)(!1), oU = (0, gw.useCallback)((ww => {
        (0, Ww.unstable_batchedUpdates)((() => {
          kP(ww), JP((Pw => ({
            ...(0, SP.f)(ww, xw),
            isFavourite: Pw.isFavourite
          })))
        }))
      }), [xw]);
      (0, gw.useEffect)((() => {
        null === oP.d.get("gameEntrySource") && (0, oP.m)("gameInformationPageDirect")
      }), []);
      const LU = (0, gw.useRef)(null);
      (0, gw.useEffect)((() => {
        const ww = ww => {
            LU.current = ww.target instanceof Element ? ww.target.closest("a, button") : null
          },
          Pw = ww => {
            "Tab" === ww.key && (LU.current = null)
          };
        return document.addEventListener("pointerdown", ww, !0), document.addEventListener("keydown", Pw, !0), () => {
          document.removeEventListener("pointerdown", ww, !0), document.removeEventListener("keydown", Pw, !0)
        }
      }), []), (0, lw.c)("Enter", (ww => {
        const Pw = ww.target instanceof Element ? ww.target : null;
        if (ww.defaultPrevented || null !== Pw && void 0 !== Pw && Pw.closest("input, textarea, select")) return;
        const Uw = null === Pw || void 0 === Pw ? void 0 : Pw.closest("a, button");
        Uw && Uw !== LU.current || (ww.preventDefault(), sU())
      })), (0, dw.e)((() => {
        (0, fw.b)() ? (0, rw.navigateBackOr)(rw.navigateToHomePage) : (0, rw.navigateToHomePage)()
      }));
      const KU = XP.length > 0 || NP.length > 0,
        tU = XP[0],
        eU = ZP.asksLeader || !VP.useRejoinLastLobbyButton || 0 === XP.length,
        QU = xP && null === VP.ownerSocialPreviewWithoutLocation,
        hU = Ow.getPlayerName() === (null === YP || void 0 === YP || null === (Pw = YP.owner) || void 0 === Pw ? void 0 : Pw.name),
        EU = null !== (Uw = null === (jw = VP.badges.find((ww => "event" === ww.type))) || void 0 === jw ? void 0 : jw.event) && void 0 !== Uw ? Uw : null,
        ZU = eU ? Qw.n : Qw.g,
        gU = function(ww, Pw, Uw, Fw) {
          const Dw = void 0 === Pw || Uw ? null : Fw("homePage:rejoinLobbyNumber", {
            number: Pw
          });
          return ww.length > 0 ? {
            target: ww,
            label: Fw("general:join"),
            reserveLabel: Dw
          } : {
            target: Pw,
            label: null !== Dw && void 0 !== Dw ? Dw : Fw("general:join"),
            reserveLabel: null
          }
        }(AP, tU, !eU, xw),
        WU = (0, Bw.jsx)(ew.f, {
          tooltipInner: (0, Bw.jsx)("div", {
            children: xw("homePage:quickPlayInfo")
          }),
          hoverOnly: !0,
          children: (0, Bw.jsx)(ZU, {
            className: "GameInformationButton",
            padDefaultFocus: eU,
            disabled: ZP.requested,
            onClick: () => {
              sU()
            },
            children: (0, Bw.jsxs)("div", {
              className: "GameInformationButtonInner",
              children: [eU && !ZP.requested && (0, Bw.jsxs)(Bw.Fragment, {
                children: [(0, Bw.jsx)(Cw.b, {
                  name: "play"
                }), " "]
              }), (0, BP.e)(xw, ZP, "homePage:quickPlay")]
            })
          })
        });
      (0, gw.useEffect)((() => {
        if (!xP || Tw) return;
        let ww = !0;
        const Pw = (0, UP.s)(EP.gameNameWithVariation);
        return Rw.e.getGame(Ow, Pw).then((Pw => {
          ww && (Pw.takenDown ? cP({
            ownGame: Pw
          }) : oU(Pw))
        })).catch((Pw => {
          const Uw = null !== (0, Rw.j)(Pw);
          Uw || console.error("Failed to get Custom Game information", Pw), ww && (Uw ? cP({
            ownGame: null
          }) : (0, rw.navigateToHomePage)())
        })), Rw.e.getFavouriteGames(Ow).then((Uw => {
          ww && JP((ww => ({
            ...ww,
            isFavourite: Uw.includes(Pw)
          })))
        })).catch((Pw => {
          console.error("Failed to get favourite games", Pw), ww && RP(!0)
        })), () => {
          ww = !1
        }
      }), [xP, Tw, EP.gameNameWithVariation, oU, Ow]), (0, gw.useEffect)((() => {
        null !== OP && GP(xw, OP.ownGame)
      }), [OP, xw]);
      const nU = !xP && null === vP;

      function sU(ww) {
        (0, BP.n)(EP.gameNameWithVariation, null !== ww && void 0 !== ww ? ww : null, "game_page", void 0 !== ww) || function(ww) {
          (0, fP.h)();
          const Pw = void 0 === ww ? (0, pP.k)() : null;
          Xw(null !== Pw && void 0 !== Pw ? Pw : (0, sw.b)(EP.gameNameWithVariation, ww))
        }(ww)
      }(0, gw.useEffect)((() => {
        nU && (0, rw.navigateToHomePage)()
      }), [nU]), (0, gw.useEffect)((() => {
        if (!1 === VP.canCreateCustomLobbies) return;
        let ww = !0;
        return null !== VP.showWorldsInsteadOfCustomLobbies && !1 === Tw && (wU(!0), Rw.e.getFavouriteLobbies(Ow).then((ww => {
          DU(ww)
        })), Rw.e.getOpenCustomLobbies(Ow, {
          gameNameWithVariation: VP.showWorldsInsteadOfCustomLobbies ? "classic" : EP.gameNameWithVariation,
          onlyOwnedLobbies: "owned" === uU,
          onlyFavouriteLobbies: "favourite" === uU
        }).then((Pw => {
          ww && (0, Ww.unstable_batchedUpdates)((() => {
            UU(Pw), wU(!1)
          }))
        })).catch((Pw => {
          console.error("Failed to get open custom lobbies", Pw), ww && wU(!1)
        }))), () => {
          ww = !1
        }
      }), [Tw, EP, uU, VP.showWorldsInsteadOfCustomLobbies, VP.canCreateCustomLobbies, Ow]);
      const aU = (0, gw.useCallback)((async ww => {
          try {
            if (!FU) return;
            FU.includes(ww) ? (Rw.e.unfavouriteLobby(Ow, ww), DU(FU.filter((Pw => Pw !== ww)))) : (Rw.e.favouriteLobby(Ow, ww).catch((ww => {
              console.error("Failed to favourite lobby", ww)
            })), DU([...FU, ww]))
          } catch (Pw) {
            console.error("Failed to like lobby", Pw)
          }
        }), [Ow, FU]),
        AU = (null === YP || void 0 === YP ? void 0 : YP.schematicId) === (0, UP.s)(hP.gameNameWithVariation) ? YP : null,
        lU = AU && (0, Yw.C)(hP.gameNameWithVariation, (ww => xw(ww)), AU);
      (0, Iw.f)(AU && (0, Yw.t)(hP.gameNameWithVariation, AU));
      const dU = yw.featureFlags.canUseCustomLobbies && !0 === VP.canCreateCustomLobbies;
      (0, gw.useEffect)((() => {
        dU && (0, bw.h)()
      }), [dU]);
      const HU = (0, Bw.jsx)("div", {
        className: "GameInformationPageContentAnchor",
        children: (0, Bw.jsx)(Gw, {
          gameNameWithVariation: EP.gameNameWithVariation
        })
      });
      return (0, Bw.jsx)(Bw.Fragment, {
        children: (0, Bw.jsxs)("article", {
          className: Ew()("GameInformation", {
            GameInformationFadeIn: rP,
            GameInformationReleaseCountdown: "releaseCountdown" === (null === (pw = VP.countdownInformation) || void 0 === pw ? void 0 : pw.type)
          }),
          children: [lU && (0, Bw.jsx)(aw.b, {
            meta: lU
          }), (0, Bw.jsx)(nP.b, {
            inPage: !0
          }), (0, Bw.jsxs)("div", {
            className: "GameInformationInner",
            children: [(0, Bw.jsxs)("div", {
              className: "GameInformationTop",
              children: [(0, Bw.jsxs)("div", {
                className: "GameInformationTopBackgroundContainer",
                children: [(0, Bw.jsx)("div", {
                  className: "GameInformationTopBackgroundColor"
                }), (0, Bw.jsx)("div", {
                  className: Ew()("GameInformationTopBackgroundImage", ow.g),
                  style: (0, ow.f)(IP),
                  children: (0, Bw.jsx)(ow.e, {
                    image: IP
                  })
                })]
              }), (0, Bw.jsxs)("div", {
                className: "GameInformationTopLeft",
                children: [(0, Bw.jsx)(WP.d, {
                  gamePage: !0
                }), (0, Bw.jsxs)("div", {
                  className: "GameInformationTopLeftBody",
                  children: [(0, Bw.jsxs)("div", {
                    className: "GameInformationHeader",
                    children: [(0, Bw.jsxs)("div", {
                      className: Ew()("GameInformationHeaderTagList", {
                        GameInformationHeaderTagListPending: QU
                      }),
                      children: [VP.badges.map((ww => (0, Bw.jsx)(Fw.d, {
                        level: 3,
                        surface: "page",
                        className: `GameInformationHeaderTag AnimFadeInScaleUp ${ww.type}`,
                        children: (0, Bw.jsx)(Mw.d, {
                          badge: ww
                        })
                      }, ww.type))), xP && (0, Bw.jsx)(Fw.d, {
                        level: 3,
                        surface: "page",
                        className: "GameInformationHeaderTag playerCrafted AnimFadeInScaleUp",
                        children: (0, Bw.jsx)(qw.d, {
                          text: (0, Dw.mb)({
                            type: "playerCrafted"
                          })
                        })
                      }), VP.category && (0, Bw.jsx)(Fw.d, {
                        level: 3,
                        surface: "page",
                        className: "GameInformationHeaderTag CustomGameCategory AnimFadeInScaleUp",
                        children: (0, Bw.jsx)(qw.d, {
                          text: [{
                            str: (0, Dw.pb)(VP.category).toUpperCase()
                          }]
                        })
                      }), null !== VP.ccu && (0, Bw.jsxs)(Fw.d, {
                        level: 3,
                        surface: "raised",
                        className: "CustomGameChip CustomGameChipCcu AnimFadeIn",
                        children: [(0, Bw.jsx)(Cw.b, {
                          name: "user"
                        }), (0, eP.O)(VP.ccu), " online"]
                      }), null !== VP.ownerSocialPreviewWithoutLocation && (0, Bw.jsxs)(Fw.d, {
                        level: 3,
                        surface: "raised",
                        className: "CustomGameChip CustomGameChipOwner AnimFadeIn",
                        children: [(0, Bw.jsx)("span", {
                          children: "Made by"
                        }), (0, Bw.jsx)(wP.c, {
                          playerSocialPreview: {
                            ...VP.ownerSocialPreviewWithoutLocation,
                            location: {
                              status: "offline"
                            }
                          },
                          showLocation: !1,
                          linkToProfile: !0
                        })]
                      }), QU && (0, Bw.jsxs)(Fw.d, {
                        level: 3,
                        surface: "raised",
                        className: "CustomGameChip CustomGameChipOwner",
                        children: [(0, Bw.jsx)("span", {
                          children: "Made by"
                        }), (0, Bw.jsx)("div", {
                          className: "CustomGameChipOwnerPlaceholder"
                        })]
                      }), null !== VP.favourites && (null !== VP.isFavourite || xP && !yP) && (0, Bw.jsx)(Qw.A, {
                        onClick: () => {
                          ! function() {
                            if (!0 !== pU.current && (pU.current = !0, null !== VP.isFavourite)) {
                              const ww = (0, UP.s)(EP.gameNameWithVariation);
                              let Pw;
                              VP.isFavourite ? (Pw = -1, Rw.e.unfavouriteGame(Ow, ww).catch((ww => {
                                console.error("Failed to get unfavourite game", ww)
                              })).finally((() => {
                                pU.current = !1
                              }))) : (Pw = 1, Rw.e.favouriteGame(Ow, ww).catch((ww => {
                                console.error("Failed to get favourite game", ww)
                              })).finally((() => {
                                pU.current = !1
                              }))), JP((ww => ({
                                ...ww,
                                isFavourite: !ww.isFavourite
                              }))), JP((ww => ({
                                ...ww,
                                favourites: ww.favourites + Pw
                              })))
                            }
                          }()
                        },
                        isLiked: null !== (Kw = VP.isFavourite) && void 0 !== Kw && Kw,
                        disabled: null === VP.isFavourite,
                        className: Ew()("CustomGameChip AnimFadeIn", {
                          CustomGameChipPending: null === VP.isFavourite
                        })
                      }, null === VP.isFavourite ? "pending" : "known"), xP && !QU && yw.featureFlags.useSocialFeatures && !hU && (0, Bw.jsx)(HP.d, {
                        targetType: "customGame",
                        targetId: (0, UP.s)(EP.gameNameWithVariation),
                        className: "CustomGameChip AnimFadeIn"
                      }), (Ow.playerHasRank("developer") || Ow.playerHasRank("admin") && hU) && (0, Bw.jsxs)(Qw.n, {
                        className: "CustomGameChip AnimFadeIn",
                        onClick: () => {
                          Xw((0, uP.p)((0, DP.f)(EP.gameNameWithVariation, !0)))
                        },
                        children: [(0, Bw.jsx)(Cw.b, {
                          name: "star-christmas"
                        }), " ", xw("studio:viewInStudio")]
                      }), xP && Ow.playerHasRank("developer") && (0, Bw.jsxs)(Qw.g, {
                        className: "CustomGameChip AnimFadeIn",
                        onClick: () => {
                          (0, QP.b)({
                            schematicId: (0, UP.s)(EP.gameNameWithVariation),
                            canOverride: !0
                          })
                        },
                        children: [(0, Bw.jsx)(Cw.b, {
                          name: "circle-info"
                        }), " Approval Info"]
                      }), xP && Ow.playerHasRank("developer") && (0, Bw.jsxs)(Qw.g, {
                        className: "CustomGameChip AnimFadeIn",
                        onClick: () => {
                          Nw.NotificationProvider.showCustomPopup({
                            body: () => (0, Bw.jsx)(gP, {
                              schematicId: (0, UP.s)(EP.gameNameWithVariation),
                              gameName: VP.title
                            }),
                            middleScreenPopupClassName: "FeaturedGamesPopup",
                            onClose: () => {},
                            unlockPointerKey: "featuredGamesPopup"
                          })
                        },
                        children: [(0, Bw.jsx)(Cw.b, {
                          name: "star"
                        }), " Featured Games"]
                      }), "updateCountdown" === (null === (hw = VP.countdownInformation) || void 0 === hw ? void 0 : hw.type) && (0, Bw.jsxs)(Fw.d, {
                        level: 3,
                        className: "CustomGameChip GameChipUpdateCountdown AnimFadeIn",
                        children: [(0, Bw.jsxs)("div", {
                          className: "GameChipUpdateCountdownTop",
                          children: ["Update in ", (0, Bw.jsx)(Hw.c, {
                            toTime: VP.countdownInformation.countdownToTime
                          })]
                        }), (0, Bw.jsx)("div", {
                          className: "GameChipUpdateCountdownBottom",
                          children: VP.countdownInformation.previewText
                        })]
                      })]
                    }, QU ? "pending" : "shown"), (0, Bw.jsxs)("header", {
                      className: "GameInformationTitle",
                      children: [(0, Bw.jsx)("div", {
                        className: "GameInformationTitleAndChips",
                        children: (0, Bw.jsxs)("h1", {
                          className: "GameInformationTitleText FullyFancyText",
                          children: [VP.title, " ", VP.variationTitle && (null === (nw = KP.b[EP.gameNameWithVariation]) || void 0 === nw ? void 0 : nw.variationThumbnailUseBigRatio) && (0, Bw.jsx)("span", {
                            className: "GameInformationTitleVariation",
                            children: VP.variationTitle
                          })]
                        })
                      }), VP.listedVariations && VP.listedVariations.length > 1 && (0, Bw.jsx)("div", {
                        className: Ew()("GameInformationVariationList", {
                          GameInformationVariationListBig: null === (Sw = KP.b[EP.gameNameWithVariation]) || void 0 === Sw ? void 0 : Sw.variationThumbnailUseBigRatio
                        }),
                        children: VP.listedVariations.map((ww => {
                          var Pw, Uw;
                          return (0, Bw.jsxs)(CP, {
                            variation: ww,
                            isSelected: EP.gameNameWithVariation === ww,
                            children: [null !== vw && (0, Bw.jsx)("div", {
                              className: "GameInformationVariationCCU AnimFadeIn",
                              children: (0, Bw.jsxs)("div", {
                                className: "GameInformationVariationCCUInner",
                                children: [(0, Bw.jsx)(Cw.b, {
                                  name: "user"
                                }), " ", (0, eP.O)(null !== (Pw = vw[ww]) && void 0 !== Pw ? Pw : 0)]
                              })
                            }), (0, Bw.jsx)("div", {
                              className: "GameInformationVariationTitle SmallTextBold",
                              children: xw(null !== (Uw = KP.b[ww].variationTitle) && void 0 !== Uw ? Uw : KP.b[ww].title)
                            }), (0, Bw.jsx)("div", {
                              className: "ThumbnailBadgesContainer",
                              children: (0, tw.filterBadges)(KP.b[ww].badges).map((ww => (0, Bw.jsx)("div", {
                                className: "ThumbnailBadgeContainer " + ww.type,
                                children: (0, Bw.jsx)("div", {
                                  className: "ThumbnailBadgeMain",
                                  children: (0, Bw.jsx)(Mw.d, {
                                    badge: ww
                                  })
                                })
                              }, ww.type)))
                            })]
                          }, ww)
                        }))
                      })]
                    }), VP.description && (0, Bw.jsx)("p", {
                      className: "GameInformationDescription",
                      children: VP.description
                    })]
                  }), (0, Bw.jsxs)("div", {
                    className: "GameInformationButtonRows",
                    children: [(0, Bw.jsxs)("div", {
                      className: "GameInformationButtonRow GameInformationButtonRowPrimary",
                      children: [!eU && (0, Bw.jsx)(ew.f, {
                        tooltipInner: (0, Bw.jsx)("div", {
                          children: xw("homePage:rejoinLobbyNumberInfo")
                        }),
                        hoverOnly: !0,
                        children: (0, Bw.jsx)(Qw.n, {
                          className: "GameInformationButton",
                          padDefaultFocus: !0,
                          onClick: () => {
                            sU(tU)
                          },
                          children: (0, Bw.jsxs)("div", {
                            className: "GameInformationButtonInner",
                            children: [(0, Bw.jsx)(Cw.b, {
                              name: "play"
                            }), " ", xw("homePage:rejoinLobbyNumber", {
                              number: tU
                            })]
                          })
                        })
                      }), eU && WU]
                    }), (0, Bw.jsxs)("div", {
                      className: "GameInformationButtonRow GameInformationButtonRowSecondary",
                      children: [!eU && WU, (0, Bw.jsxs)("div", {
                        className: "JoinLobbyContainer",
                        children: [(0, Bw.jsx)(Cw.b, {
                          name: "magnifying-glass",
                          className: "JoinLobbyInputIcon"
                        }), (0, Bw.jsx)(Zw.e, {
                          className: "JoinLobbyInput",
                          placeholderText: xw("homePage:lobbyName"),
                          maxLength: eP.N,
                          domRef: mP,
                          onValueChange: ww => {
                            ww = (0, eP.wb)(ww), lP(ww)
                          },
                          onEnter: () => {
                            sU(gU.target)
                          }
                        }), (0, Bw.jsx)(Qw.g, {
                          className: "JoinLobbyButton",
                          onClick: () => {
                            sU(gU.target)
                          },
                          children: (0, Bw.jsxs)("span", {
                            className: "JoinLobbyButtonLabels",
                            children: [(0, Bw.jsx)("span", {
                              children: gU.label
                            }), null !== gU.reserveLabel && (0, Bw.jsx)("span", {
                              className: "JoinLobbyButtonLabelReserve",
                              "aria-hidden": "true",
                              children: gU.reserveLabel
                            })]
                          })
                        })]
                      })]
                    }), (0, Bw.jsxs)("section", {
                      className: Ew()("LobbyCollection RecentLobbyCollection", {
                        LobbyCollectionHidden: !KU
                      }),
                      children: [(0, Bw.jsx)("div", {
                        className: "LobbyCollectionHeader RecentLobbyCollectionHeader",
                        children: (0, Bw.jsxs)("div", {
                          className: "LobbyCollectionTitle",
                          children: [(0, Bw.jsx)(Cw.b, {
                            name: "clock-rotate-left"
                          }), KU && (0, Bw.jsx)("h2", {
                            className: "VisuallyHidden",
                            children: xw("homePage:recentlyPlayedLobbies")
                          })]
                        })
                      }), (0, Bw.jsx)(qP.b, {
                        lobbyGroups: [XP, NP],
                        onLobbyClick: ww => {
                          sU(ww)
                        },
                        keyPrefix: EP.gameNameWithVariation
                      })]
                    })]
                  })]
                })]
              }), null !== EU && (0, Bw.jsx)(zw, {
                leaderboard: !0,
                children: (0, Bw.jsx)(mw.e, {
                  eventName: EU,
                  children: iP && !xP && (0, Bw.jsx)(gw.Suspense, {
                    fallback: null,
                    children: (0, Bw.jsx)(iP, {
                      gameNameWithVariation: EP.gameNameWithVariation,
                      inEventPanel: !0
                    })
                  })
                })
              }), VP.description && (0, Bw.jsx)("p", {
                className: "GameInformationDescription GameInformationDescriptionBelow",
                children: VP.description
              }), iP && null === EU && !xP && (0, Bw.jsx)(zw, {
                leaderboard: !1,
                children: (0, Bw.jsx)(gw.Suspense, {
                  fallback: null,
                  children: (0, Bw.jsx)(iP, {
                    gameNameWithVariation: EP.gameNameWithVariation,
                    inEventPanel: !1
                  })
                })
              })]
            }), dU && (0, Bw.jsx)("div", {
              className: "GameInformationBottom",
              children: (0, Bw.jsxs)("section", {
                className: "LobbyCollection",
                children: [(0, Bw.jsxs)("div", {
                  className: Ew()("LobbyCollectionHeader", {
                    SandboxWorldsLobbyCollectionHeader: !0 === VP.showWorldsInsteadOfCustomLobbies
                  }),
                  children: [!0 === VP.showWorldsInsteadOfCustomLobbies && (0, Bw.jsxs)("h2", {
                    className: "LobbyCollectionTitle",
                    children: [(0, Bw.jsx)(Cw.b, {
                      name: "planet-ringed",
                      kit: "duotone"
                    }), (0, Bw.jsxs)("div", {
                      className: "LobbyCollectionTitleText",
                      children: [(0, Bw.jsx)("div", {
                        className: "LobbyCollectionTitleTextBackground"
                      }), xw("game:worlds")]
                    })]
                  }), !1 === VP.showWorldsInsteadOfCustomLobbies && (0, Bw.jsxs)("h2", {
                    className: "LobbyCollectionTitle",
                    children: [(0, Bw.jsx)(Cw.b, {
                      name: "joystick"
                    }), (0, Bw.jsxs)("div", {
                      className: "LobbyCollectionTitleText",
                      children: [(0, Bw.jsx)("div", {
                        className: "LobbyCollectionTitleTextBackground"
                      }), xw("homePage:customLobbies")]
                    })]
                  }), (0, Bw.jsx)(Qw.W, {
                    onClick: () => {
                      jU("explore")
                    },
                    active: "explore" === uU,
                    children: xw("general:explore")
                  }), (0, Bw.jsx)(Qw.W, {
                    onClick: () => {
                      jU("favourite")
                    },
                    active: "favourite" === uU,
                    children: xw("homePage:favouriteLobbies")
                  }), (0, Bw.jsx)(Qw.W, {
                    onClick: () => {
                      jU("owned")
                    },
                    active: "owned" === uU,
                    children: xw("homePage:ownedLobbies")
                  })]
                }), (0, Bw.jsxs)("div", {
                  className: "CustomLobbyList",
                  children: [(0, Bw.jsxs)("div", {
                    className: "CustomLobbyListInner",
                    children: [(0, Bw.jsx)(sP.b, {
                      label: "Create",
                      gameNameWithVariation: EP.gameNameWithVariation,
                      onClick: () => {
                        (0, bw.e)(EP.gameNameWithVariation)
                      }
                    }), !0 === bP && (0, Bw.jsx)(sP.h, {}), !1 === bP && (0, Bw.jsx)(dP, {
                      customLobbies: PU,
                      favouriteLobbies: FU,
                      toggleLikeLobby: aU,
                      showReport: yw.featureFlags.useSocialFeatures && "owned" !== uU
                    })]
                  }), HU]
                })]
              })
            })]
          }), !dU && HU]
        })
      })
    }

    function CP(ww) {
      let {
        variation: Pw,
        isSelected: Uw,
        children: Dw
      } = ww;
      const Lw = KP.b[Pw],
        tw = (0, jw.m)(Pw, (0, jw.p)(Lw)),
        ew = (0, uw.h)(tw),
        Qw = (0, pw.c)([(0, jw.j)(Pw, (0, jw.d)(Lw))]);
      return (0, Bw.jsxs)(Fw.d, {
        as: rw.LinkPreserveSearch,
        level: 3,
        surface: "raised",
        to: (0, Yw.t)(Pw),
        replace: !0,
        className: Ew()("GameInformationVariation", ow.g, {
          SelectedGameInformationVariation: Uw
        }),
        onClick: ww => {
          if (!(0, Xw.e)(ww)) return;
          const Uw = (0, nw.p)(Pw);
          Kw.h.setItem(Uw, Pw)
        },
        onMouseEnter: Qw.start,
        onMouseLeave: Qw.cancel,
        onFocus: Qw.start,
        onBlur: Qw.cancel,
        style: null !== ew.src ? {
          "--variation-art": `url(${ew.src})`
        } : void 0,
        children: [(0, Bw.jsx)(ow.e, {
          image: ew
        }), Dw]
      })
    }
  },
  9445: (ww, Pw, Uw) => {
    Uw.d(Pw, {
      b: () => nw
    });
    var Fw = Uw(76),
      Dw = Uw(1943),
      uw = Uw(1998),
      jw = Uw(3002),
      pw = Uw(1455),
      ow = Uw(1951),
      Lw = Uw(1825),
      Kw = Uw(1853),
      tw = Uw(1390),
      ew = Uw.n(tw),
      Qw = Uw(9441),
      hw = Uw(1428);

    function Ew(ww) {
      let {
        info: Pw,
        className: Uw
      } = ww;
      const {
        statusText: Fw,
        rowText: Dw
      } = (0, Qw.e)();
      return (0, hw.jsxs)("div", {
        className: ew()("GameApprovalInfoDetails", Uw),
        children: [(0, hw.jsxs)("div", {
          className: ew()("GameApprovalInfoSummary", Pw.overallPassed ? "Passed" : "Failed"),
          children: [(0, hw.jsx)(Kw.b, {
            name: Pw.overallPassed ? "circle-check" : "circle-xmark"
          }), (0, hw.jsx)("span", {
            children: Fw(Pw.status)
          })]
        }), Pw.rows.length > 0 && (0, hw.jsx)("div", {
          className: "GameApprovalInfoRows",
          children: Pw.rows.map((ww => {
            const {
              label: Pw,
              value: Uw
            } = Dw(ww);
            return (0, hw.jsxs)("div", {
              className: ew()("GameApprovalInfoRow", ww.passed ? "Passed" : "Failed"),
              children: [(0, hw.jsx)(Kw.b, {
                name: ww.passed ? "check" : "xmark"
              }), (0, hw.jsxs)("div", {
                className: "GameApprovalInfoRowText",
                children: [(0, hw.jsx)("div", {
                  className: "GameApprovalInfoRowLabel",
                  children: Pw
                }), null !== Uw && (0, hw.jsx)("div", {
                  className: "GameApprovalInfoRowValue",
                  children: Uw
                })]
              })]
            }, ww.kind)
          }))
        })]
      })
    }
    var Zw = Uw(1527),
      gw = Uw(1813),
      Ww = Uw(1629);

    function nw(ww) {
      gw.NotificationProvider.showCustomPopup({
        body: () => (0, hw.jsx)(sw, {
          ...ww
        }),
        middleScreenPopupClassName: "ApprovalInfoPopup",
        onClose: () => {},
        unlockPointerKey: "approvalInfoPopup"
      })
    }

    function sw(ww) {
      let {
        schematicId: Pw,
        canOverride: Uw,
        onApprovalChanged: tw
      } = ww;
      const {
        t: ew
      } = (0, Zw.F)(), {
        userContext: Qw
      } = (0, pw.b)(), gw = (0, jw.b)(), [nw, sw] = (0, Fw.useState)(null), [aw, Aw] = (0, Fw.useState)(null), [lw, dw] = (0, Fw.useState)(!1), Hw = (0, Fw.useCallback)((() => {
        Aw(null), uw.e.getGameApprovalInfo(Qw, Pw).then((ww => {
          gw.current && sw(ww)
        })).catch((ww => {
          console.error("Failed to get game approval info", ww), gw.current && Aw(ew("studio:approvalLoadFailed"))
        }))
      }), [Qw, Pw, gw, ew]);
      (0, Fw.useEffect)((() => {
        Hw()
      }), [Hw]);
      const qw = ww => {
        lw || (dw(!0), uw.e.setGameApproval(Qw, Pw, ww).then((() => {
          null === tw || void 0 === tw || tw(), gw.current && Hw()
        })).catch((ww => {
          console.error("Failed to set game approval", ww)
        })).finally((() => {
          gw.current && dw(!1)
        })))
      };
      return (0, hw.jsxs)("div", {
        className: "ApprovalInfoPopupBody",
        children: [(0, hw.jsx)(Ww.c, {
          role: "heading",
          "aria-level": 1,
          children: ew("studio:approvalTitle")
        }), !nw && !aw && (0, hw.jsx)("div", {
          className: "ApprovalInfoPopupLoader",
          children: (0, hw.jsx)(ow.d, {})
        }), aw && (0, hw.jsx)("div", {
          className: "ApprovalInfoPopupError",
          children: aw
        }), nw && (0, hw.jsxs)(hw.Fragment, {
          children: [(0, hw.jsx)(Ew, {
            info: nw
          }), Uw && (0, hw.jsxs)("div", {
            className: "ApprovalInfoPopupActions",
            children: [!0 !== nw.manualOverride && (0, hw.jsx)(Lw.f, {
              tooltipInner: (0, hw.jsx)("div", {
                children: ew("studio:approvalApproveTooltip")
              }),
              children: (0, hw.jsxs)(Dw.n, {
                className: "ApprovalInfoPopupActionButton",
                onClick: () => {
                  qw(!0)
                },
                disabled: lw,
                children: [(0, hw.jsx)(Kw.b, {
                  name: "check"
                }), " ", ew("studio:approvalApprove")]
              })
            }), !1 !== nw.manualOverride && (0, hw.jsx)(Lw.f, {
              tooltipInner: (0, hw.jsx)("div", {
                children: ew("studio:approvalDenyTooltip")
              }),
              children: (0, hw.jsxs)(Dw.P, {
                className: "ApprovalInfoPopupActionButton",
                onClick: () => {
                  qw(!1)
                },
                disabled: lw,
                children: [(0, hw.jsx)(Kw.b, {
                  name: "xmark"
                }), " ", ew("studio:approvalDeny")]
              })
            }), null !== nw.manualOverride && (0, hw.jsx)(Lw.f, {
              tooltipInner: (0, hw.jsx)("div", {
                children: ew("studio:approvalClearOverrideTooltip")
              }),
              children: (0, hw.jsxs)(Dw.g, {
                className: "ApprovalInfoPopupActionButton",
                onClick: () => {
                  qw(null)
                },
                disabled: lw,
                children: [(0, hw.jsx)(Kw.b, {
                  name: "arrows-rotate"
                }), " ", ew("studio:approvalClearOverride")]
              })
            })]
          })]
        })]
      })
    }
  },
  9441: (ww, Pw, Uw) => {
    Uw.d(Pw, {
      c: () => pw,
      e: () => jw
    });
    var Fw = Uw(472),
      Dw = Uw(1527);
    const uw = {
      manuallyApproved: "studio:approvalStatusManuallyApproved",
      manuallyAndAutoApproved: "studio:approvalStatusManuallyAndAutoApproved",
      manuallyDenied: "studio:approvalStatusManuallyDenied",
      autoApproved: "studio:approvalStatusAutoApproved",
      notApproved: "studio:approvalStatusNotApproved",
      notIndexed: "studio:approvalStatusNotIndexed"
    };

    function jw() {
      const {
        t: ww,
        selectedLanguage: Pw
      } = (0, Dw.F)();
      return {
        statusText: Pw => ww(uw[Pw]),
        rowText: Uw => {
          const uw = (ww, Uw) => (0, Fw.fb)((0, Dw.r)(Pw.code, ww), 0, Uw),
            jw = (Pw, Uw) => null === Uw ? Pw : ww("studio:approvalWithMinDays", {
              value: Pw,
              days: Uw
            });
          switch (Uw.kind) {
            case "ownerAccountAge": {
              const Pw = Uw.ownerIsLoggedIn ? "studio:approvalAccountAgeLoggedIn" : "studio:approvalAccountAgeNotLoggedIn";
              return {
                label: ww("studio:approvalAccountAgeLabel"),
                value: jw(ww(Pw, {
                  age: uw(Pw, Uw.accountAgeMs)
                }), Uw.minAccountAgeDays)
              }
            }
            case "sinceUnbannedOrUnmuted":
              return {
                label: ww("studio:approvalSinceUnbannedLabel"), value: jw(uw("studio:approvalSinceUnbannedLabel", Uw.sinceMs), Uw.minDays)
              };
            case "reportHold": {
              const {
                detail: Pw
              } = Uw;
              if (null === Pw) return {
                label: ww("studio:approvalUnderInvestigation"),
                value: null
              };
              const Fw = Pw.weightedReporters.toFixed(1),
                Dw = Pw.threshold.toFixed(1),
                jw = ww("studio:approvalReportHoldLabel", {
                  hours: Pw.windowHours
                });
              if (null === Pw.heldUntil) return {
                label: jw,
                value: ww("studio:approvalReportHoldValue", {
                  weightedReporters: Fw,
                  threshold: Dw
                })
              };
              const pw = "studio:approvalReportHoldValueHeld";
              return {
                label: jw,
                value: ww(pw, {
                  weightedReporters: Fw,
                  threshold: Dw,
                  time: uw(pw, Pw.heldUntil - Date.now())
                })
              }
            }
          }
        }
      }
    }

    function pw(ww) {
      return null === ww.manualOverride && ww.rows.some((ww => "reportHold" === ww.kind && !ww.passed))
    }
  },
  38843: (ww, Pw, Uw) => {
    Uw.d(Pw, {
      d: () => uw
    });
    var Fw = Uw(76),
      Dw = Uw(6345);

    function uw() {
      const [ww, Pw] = (0, Fw.useState)(!1);
      return (0, Fw.useLayoutEffect)((() => {
        let ww = !0;
        return (0, Dw.c)().then((() => {
          ww && Pw(!0)
        })), () => {
          ww = !1
        }
      }), []), ww
    }
  },
  38053: (ww, Pw, Uw) => {
    Uw.d(Pw, {
      e: () => Ew,
      f: () => gw,
      j: () => Zw,
      l: () => nw,
      o: () => Ww,
      p: () => sw
    });
    var Fw = Uw(810),
      Dw = Uw(448),
      uw = Uw(425),
      jw = Uw(38056),
      pw = Uw(472);
    const ow = {
      skyblock: [jw.c]
    };
    var Lw = Uw(797),
      Kw = Uw(157),
      tw = Uw(5130),
      ew = Uw(36),
      Qw = Uw(2360),
      hw = Uw(3111);
    const Ew = {
      listedVariations: null,
      backgroundImage: tw.q,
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

    function Zw(ww, Pw, Uw) {
      var Fw, Dw;
      const uw = Kw.b[ww];
      return (0, Lw.C)(uw) ? null : {
        listedVariations: nw(ww),
        backgroundImage: (0, tw.m)(ww, (0, tw.d)(uw)),
        badges: (0, Qw.filterBadges)(uw.badges),
        category: uw.type,
        title: Uw(uw.title),
        variationTitle: uw.variationTitle ? Uw(uw.variationTitle) : null,
        description: Uw(uw.description),
        ownerSocialPreviewWithoutLocation: null,
        ccu: null !== Pw ? null !== (Fw = Pw[ww]) && void 0 !== Fw ? Fw : 0 : null,
        favourites: null,
        isFavourite: null,
        useRejoinLastLobbyButton: uw.useRejoinLastLobbyButton,
        showWorldsInsteadOfCustomLobbies: uw.showWorldsInsteadOfCustomLobbies,
        canCreateCustomLobbies: null === (Dw = uw.canCreateCustomLobbies) || void 0 === Dw || Dw,
        countdownInformation: (0, hw.l)(ww)
      }
    }

    function gw(ww, Pw) {
      const Uw = Kw.h[ww.schematicId];
      return {
        listedVariations: [],
        backgroundImage: (0, tw.h)(ww, "large"),
        badges: [],
        category: ww.gameCategory,
        title: void 0 !== (null === Uw || void 0 === Uw ? void 0 : Uw.title) ? Pw(Uw.title) : ww.name,
        variationTitle: null,
        description: void 0 !== (null === Uw || void 0 === Uw ? void 0 : Uw.description) ? Pw(Uw.description) : ww.description,
        ownerSocialPreviewWithoutLocation: "owner" in ww ? ww.owner : null,
        ccu: ww.ccu,
        favourites: ww.favourites,
        isFavourite: null,
        useRejoinLastLobbyButton: "persistWorld" in ww ? ww.persistWorld : null,
        showWorldsInsteadOfCustomLobbies: !1,
        canCreateCustomLobbies: !0,
        countdownInformation: null
      }
    }

    function Ww(ww, Pw, Uw, uw) {
      var jw;
      const pw = ww => {
          const Uw = (0, Fw.s)(ww),
            Dw = Pw.find((Pw => "custom" === Pw.type ? Pw.schematicId === Uw : Pw.gameNameWithVariation === ww));
          return Dw ? [...Dw.recentLobbies] : []
        },
        ow = (0, Qw.getRecentGameNameWithVariationLobbiesKey)(ww),
        Lw = null !== (jw = ew.h.getItem(ow)) && void 0 !== jw ? jw : [],
        Kw = [...pw(ww), ...Lw],
        tw = [];
      for (const Fw of Kw)(0, Dw.I)(Fw) && !tw.includes(Fw) && tw.push(Fw);
      let hw = Kw;
      if (Uw) {
        const ww = pw("classic_worlds"),
          Pw = Kw.filter((Pw => !ww.includes(Pw)));
        hw = [...ww, ...Pw]
      }
      const Ew = [],
        Zw = !1 === uw ? [] : hw;
      for (const Fw of Zw)(0, Dw.I)(Fw) || Ew.includes(Fw) || Ew.push(Fw);
      return {
        recentlyPlayedPublicLobbies: tw,
        recentlyPlayedCustomLobbies: Ew
      }
    }

    function nw(ww) {
      var Pw, Uw, Fw;
      return null !== (Pw = null !== (Uw = (0, uw.j)() ? function(ww) {
        for (const [Pw, Uw] of Object.entries(ow)) {
          const Fw = [Pw, ...Uw.map((ww => (0, pw.Vb)(Pw, ww)))];
          if (Fw.includes(ww)) return Fw
        }
        return null
      }(ww) : null) && void 0 !== Uw ? Uw : null === (Fw = Kw.b[ww]) || void 0 === Fw ? void 0 : Fw.listedVariations) && void 0 !== Pw ? Pw : null
    }

    function sw(ww) {
      var Pw, Uw;
      const Fw = nw(ww);
      if (!Fw || 0 === Fw.length || Fw.includes(ww)) return ww;
      const Dw = ew.h.getItem((0, hw.p)(ww));
      return Dw && Fw.includes(Dw) ? Dw : null !== (Pw = null === (Uw = Kw.b[ww]) || void 0 === Uw ? void 0 : Uw.defaultListedVariation) && void 0 !== Pw ? Pw : Fw[0]
    }
  },
  12441: (ww, Pw, Uw) => {
    Uw.d(Pw, {
      d: () => Zw,
      h: () => gw
    });
    var Fw = Uw(776),
      Dw = Uw(958),
      uw = Uw(810),
      jw = Uw(1366),
      pw = Uw(448),
      ow = Uw(2629),
      Lw = Uw(3111),
      Kw = Uw(1998),
      tw = Uw(1813),
      ew = Uw(1462),
      Qw = Uw(12439),
      hw = Uw(2014),
      Ew = Uw(2047);

    function Zw(ww, Pw) {
      const Uw = !0 === Pw.debugResult.gameRefused,
        uw = Uw || Pw.code === Fw.n.REQUEST_TO_MATCHMAKING ? (0, Qw.l)(Pw.message) : null;
      if (null !== uw) return aw(ww, ww((0, Qw.p)(uw)), ww(Qw.m[uw])), !0;
      if (Uw) return async function(ww) {
        const {
          gameNameWithVariation: Pw,
          lobbyName: Uw,
          shownLobbyName: Fw
        } = ow.gameBridge.latest("connectedGame"), Dw = "classic" === Pw && (0, pw.E)(Uw) ? Fw : await (0, Lw.j)(ww, Pw, Uw);
        return "" !== Dw ? ww("general:cantJoinGame", {
          game: Dw
        }) : ww("general:cantJoinThisGame")
      }(ww).then((Uw => {
        aw(ww, Uw, Pw.message)
      })), !0;
      const {
        joinFailure: jw
      } = Pw.debugResult, Kw = "refused" === (null === jw || void 0 === jw ? void 0 : jw.at) ? jw.code : null;
      return Kw === Dw.e.reviewLobbyEmpty.code ? (aw(ww, ww("general:cantJoinThisGame"), Dw.e.reviewLobbyEmpty.text), !0) : Kw === Dw.e.schematicNotPublished.code ? (async function(ww, Pw) {
        const Uw = Ww(),
          Fw = await sw(Uw);
        if (null === Fw || Fw.gamePublished || !await async function(ww) {
            const Pw = await ew.userContextManager.getCurrentUserContext();
            return !Pw.playerHasRank("developer") || Pw.getPlayerName() === ww.owner.name
          }(Fw)) return void aw(ww, ww("general:cantJoinThisGame"), Pw);
        await nw(ww, "rocket-launch", ww("studio:gameNotPublishedTitle", {
          game: Fw.name
        }), ww("studio:publishInStudio"), Uw)
      }(ww, Pw.message), !0) : (Kw === Dw.e.schematicBanned.code || Kw === Dw.e.customGameTakenDown.code) && (sw(Ww()).then((Pw => {
        gw(ww, Pw)
      })), !0)
    }

    function gw(ww, Pw) {
      !0 !== (null === Pw || void 0 === Pw ? void 0 : Pw.takenDown) ? aw(ww, ww("general:cantJoinThisGame"), Dw.e.customGameTakenDown.text) : nw(ww, "lock", ww("studio:gameTakenDownTitle", {
        game: Pw.name
      }), ww("studio:viewInStudio"), Pw.schematicId)
    }

    function Ww() {
      return (0, uw.s)(ow.gameBridge.latest("connectedGame").gameNameWithVariation)
    }
    async function nw(ww, Pw, Uw, Fw, Dw) {
      !0 === await tw.NotificationProvider.showPromptPopup({
        icon: Pw,
        title: Uw,
        confirmText: Fw,
        cancelText: ww("general:cancel")
      }).getResult() && (0, hw.navigatePreserveSearch)((0, Ew.p)((0, jw.d)(Dw), "manage"))
    }
    async function sw(ww) {
      try {
        return await Kw.e.getGame(await ew.userContextManager.getCurrentUserContext(), ww, !0)
      } catch (Pw) {
        return (0, Kw.i)(Pw) || console.error(`Failed to get game ${ww}`, Pw), null
      }
    }

    function aw(ww, Pw, Uw) {
      tw.NotificationProvider.showPromptPopup({
        icon: "lock",
        title: Pw,
        subtitle: Uw,
        confirmText: ww("general:ok"),
        cancelText: ""
      })
    }
  },
  12439: (ww, Pw, Uw) => {
    Uw.d(Pw, {
      b: () => uw,
      f: () => ow,
      h: () => jw,
      k: () => Kw,
      l: () => tw,
      m: () => Qw,
      p: () => ew
    });
    var Fw = Uw(958),
      Dw = Uw(7080);

    function uw(ww) {
      return jw(ww) === Fw.e.gameOrPluginOnPlayerAuthRejected.code
    }

    function jw(ww) {
      return "object" === typeof ww && null !== ww ? ww.code : void 0
    }
    const pw = new Set([Fw.e.failedConnectionArgs.code, Fw.e.failedConnectionArgs2.code, Fw.e.failedConnectionArgs4.code, Fw.e.failedConnectionArgs5.code]);

    function ow(ww) {
      return "refused" === (null === ww || void 0 === ww ? void 0 : ww.at) && pw.has(ww.code)
    }
    let Lw = 0;

    function Kw() {
      return Lw++, 1 === Lw ? "general:joinNotVerified" : "general:joinNotVerifiedAgain"
    }

    function tw(ww) {
      var Pw;
      return null !== (Pw = Object.keys(Dw.d).find((Pw => Dw.d[Pw] === ww))) && void 0 !== Pw ? Pw : null
    }

    function ew(ww) {
      return "notWhitelisted" === ww ? "customLobby:cantJoinNotWhitelistedTitle" : "customLobby:cantJoinWorld"
    }
    const Qw = {
      private: "customLobby:cantJoinPrivate",
      notWhitelisted: "customLobby:cantJoinNotWhitelisted",
      banned: "customLobby:cantJoinBanned",
      adminLocked: "customLobby:cantJoinAdminLocked"
    }
  },
  38056: (ww, Pw, Uw) => {
    Uw.d(Pw, {
      c: () => Dw,
      d: () => Fw
    });
    const Fw = "skyblockSkills",
      Dw = "skills_test_gym"
  }
};
Object.freeze(modules);
for (const ww in modules) Object.freeze(modules[ww]);