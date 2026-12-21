export const id = 174;
export const ids = [174];
export const modules = {
  13096: (kk, Rk, jk) => {
    jk.d(Rk, {
      e: () => dk
    });
    var rk = jk(1606),
      Yk = jk(1377),
      Qk = jk(1383),
      wk = jk.n(Qk),
      Tk = jk(76),
      ck = jk(2015),
      yk = jk(5e3),
      Uk = jk(1528),
      Ak = jk(4076),
      Ck = jk(1982),
      Ek = jk(4940),
      Gk = jk(4641),
      Lk = jk(5055),
      Dk = jk(1454),
      bk = jk(1413);
    const Bk = 15e3,
      Ik = 2500;

    function dk(kk) {
      var Rk;
      let {
        eventName: jk,
        inPlace: Qk = !1,
        children: dk
      } = kk;
      const {
        t: Sk
      } = (0, Uk.D)(), qk = Yk.f[jk], [nk, Kk] = (0, Tk.useState)((() => Date.now() >= qk.endsAt.getTime())), [ak, pk] = (0, Tk.useState)("overall"), zk = function(kk, Rk) {
        const {
          userContext: jk,
          isUserContextUpdating: rk
        } = (0, Dk.d)(), Yk = `${kk}:${Rk}`, [Qk, wk] = (0, Tk.useState)({
          requestKey: Yk,
          leaderboard: {
            status: "loading"
          }
        });
        return (0, Tk.useEffect)((() => {
          if (rk) return;
          let Qk, Tk = !1;
          const yk = async () => {
            if ("visible" === document.visibilityState) try {
              const rk = await ck.d.getGameEventLeaderboard(jk, {
                event: kk,
                scope: Rk
              });
              Tk || wk({
                requestKey: Yk,
                leaderboard: {
                  status: "loaded",
                  leaderboard: rk
                }
              })
            } catch {
              Tk || wk((kk => kk.requestKey === Yk && "loaded" === kk.leaderboard.status ? kk : {
                requestKey: Yk,
                leaderboard: {
                  status: "unavailable"
                }
              }))
            }
            Tk || (Qk = setTimeout(yk, Bk))
          };
          return yk(), () => {
            Tk = !0, clearTimeout(Qk)
          }
        }), [kk, Rk, Yk, jk, rk]), Qk.requestKey === Yk ? Qk.leaderboard : {
          status: "loading"
        }
      }(jk, ak), Fk = function(kk) {
        const Rk = (0, Tk.useRef)(null),
          jk = (0, Tk.useRef)(0),
          rk = (0, Tk.useRef)(),
          [Yk, Qk] = (0, Tk.useState)({});
        return (0, Tk.useEffect)((() => {
          const Yk = null === kk || void 0 === kk ? void 0 : kk.entries;
          if (!Yk) return;
          const wk = new Map(Yk.map((kk => [kk.player.name, kk.value]))),
            Tk = Rk.current;
          if (Rk.current = wk, null === Tk) return;
          const ck = {};
          for (const [kk, Rk] of wk) {
            const rk = Tk.get(kk);
            void 0 !== rk && Rk > rk && (ck[kk] = {
              amount: Rk - rk,
              key: jk.current++
            })
          }
          0 !== Object.keys(ck).length && (Qk(ck), clearTimeout(rk.current), rk.current = setTimeout((() => {
            Qk({})
          }), Ik))
        }), [kk]), (0, Tk.useEffect)((() => () => {
          clearTimeout(rk.current)
        }), []), Yk
      }("loaded" === zk.status ? zk.leaderboard : null), Hk = function(kk) {
        const [Rk, jk] = (0, Tk.useState)(null), rk = "loaded" === kk.status ? kk.leaderboard.goalProgress : void 0;
        return (0, Tk.useEffect)((() => {
          rk && jk(rk)
        }), [rk]), Rk
      }(zk), Zk = Ak.g[`profileEffect_${qk.prizePack}`], tk = Zk ? null : (0, yk.c)(qk.prizePack);
      if (nk) return null;
      const Xk = "loaded" === zk.status ? zk.leaderboard : null,
        xk = null !== (Rk = null === Xk || void 0 === Xk ? void 0 : Xk.entries) && void 0 !== Rk ? Rk : null,
        Jk = null !== Xk && void 0 !== Xk && Xk.own && null !== xk && !xk.some((kk => kk.isOwn)) ? Xk.own : null;
      return (0, bk.jsx)("section", {
        className: wk()("GameEventPanel", "AnimFadeIn", {
          GameEventPanelInPlace: Qk
        }),
        children: (0, bk.jsxs)(rk.b, {
          level: 3,
          size: "medium",
          className: "GameEventPanelCard",
          children: [(0, bk.jsxs)("div", {
            className: "GameEventPanelInfo",
            children: [(0, bk.jsxs)("div", {
              className: "GameEventPanelStatus",
              children: [(0, bk.jsxs)("span", {
                className: "GameEventPanelLive",
                children: [(0, bk.jsx)("span", {
                  className: "GameEventPanelLiveDot"
                }), Sk("gameEvents:live")]
              }), (0, bk.jsxs)("span", {
                className: "GameEventPanelEndsIn",
                children: [Sk("gameEvents:endsIn"), (0, bk.jsx)(Gk.d, {
                  toTime: qk.endsAt,
                  onReachEndOfCountdown: () => {
                    Kk(!0)
                  }
                })]
              })]
            }), (0, bk.jsx)("h2", {
              className: "GameEventPanelTitle",
              children: Sk(qk.titleKey)
            }), qk.descriptionKey && (0, bk.jsx)("p", {
              className: "GameEventPanelDescription",
              children: Sk(qk.descriptionKey)
            }), (0, bk.jsxs)("div", {
              className: "GameEventPanelPrize",
              children: [(0, bk.jsxs)("div", {
                className: "GameEventPanelPrizeSummary",
                children: [(Zk || tk) && (0, bk.jsxs)("div", {
                  className: "GameEventPanelPrizePreview",
                  children: [Zk && (0, bk.jsx)(Zk, {}), tk && (0, bk.jsx)("img", {
                    className: "GameEventPanelPrizeImage",
                    src: tk,
                    alt: ""
                  })]
                }), (0, bk.jsxs)("div", {
                  className: "GameEventPanelPrizeText",
                  children: [(0, bk.jsx)("div", {
                    className: "GameEventPanelPrizeLabel",
                    children: Sk("gameEvents:prize")
                  }), (0, bk.jsx)("div", {
                    className: "GameEventPanelPrizeName",
                    children: Sk(qk.prizeNameKey)
                  })]
                })]
              }), (0, bk.jsx)(lk, {
                event: qk,
                progress: Hk
              })]
            })]
          }), (0, bk.jsxs)("div", {
            className: "GameEventPanelLeaderboard",
            children: [(0, bk.jsxs)("div", {
              className: "GameEventPanelLeaderboardHeader",
              children: [(0, bk.jsx)("h3", {
                className: "GameEventPanelLeaderboardTitle",
                children: Sk(qk.leaderboard.titleKey)
              }), (0, bk.jsx)(Lk.c, {
                ariaLabel: Sk("gameEvents:leaderboardScope"),
                options: Yk.c.map((kk => ({
                  value: kk,
                  label: Sk(`gameEvents:${kk}Scope`)
                }))),
                value: ak,
                onChange: pk
              })]
            }), "loading" === zk.status && (0, bk.jsx)("div", {
              className: "GameEventPanelLeaderboardLoader AnimFadeIn",
              children: (0, bk.jsx)(Ck.c, {})
            }), ("unavailable" === zk.status || "loaded" === zk.status && null === xk) && (0, bk.jsx)("div", {
              className: "GameEventPanelLeaderboardMessage",
              children: Sk("gameEvents:leaderboardUnavailable")
            }), null !== xk && 0 === xk.length && (0, bk.jsx)("div", {
              className: "GameEventPanelLeaderboardMessage",
              children: Sk("friends" === ak ? "gameEvents:friendsLeaderboardEmpty" : "gameEvents:leaderboardEmpty")
            }), null !== xk && xk.length > 0 && (0, bk.jsx)("ol", {
              className: "GameEventPanelRows",
              children: xk.map((kk => {
                const Rk = Fk[kk.player.name];
                return (0, bk.jsxs)("li", {
                  className: wk()("GameEventPanelRow", {
                    GameEventPanelRowOwn: kk.isOwn,
                    GameEventPanelRowTop: kk.rank <= 3
                  }),
                  children: [(0, bk.jsxs)("span", {
                    className: "GameEventPanelRank",
                    children: ["#", kk.rank]
                  }), (0, bk.jsx)("div", {
                    className: "GameEventPanelPlayer",
                    children: (0, bk.jsx)(Ek.e, {
                      playerSocialPreview: {
                        ...kk.player,
                        location: {
                          status: "offline"
                        }
                      },
                      showLocation: !1
                    })
                  }), void 0 !== Rk && (0, bk.jsxs)("span", {
                    className: "GameEventPanelGain",
                    children: ["+", Rk.amount.toLocaleString()]
                  }, Rk.key), (0, bk.jsx)("span", {
                    className: "GameEventPanelScore",
                    children: kk.value.toLocaleString()
                  })]
                }, kk.player.name)
              }))
            }), Jk && (0, bk.jsxs)("div", {
              className: "GameEventPanelRow GameEventPanelRowOwn GameEventPanelOwnRow",
              children: [(0, bk.jsxs)("span", {
                className: "GameEventPanelRank",
                children: ["#", Jk.rank.toLocaleString()]
              }), (0, bk.jsx)("span", {
                className: "GameEventPanelPlayer",
                children: Sk("gameEvents:yourPlace")
              }), (0, bk.jsx)("span", {
                className: "GameEventPanelScore",
                children: Jk.value.toLocaleString()
              })]
            })]
          }), dk]
        })
      })
    }

    function lk(kk) {
      let {
        event: Rk,
        progress: jk
      } = kk;
      const {
        t: rk
      } = (0, Uk.D)(), Yk = null !== jk && Rk.prizeGoals.some(((kk, Rk) => jk[Rk] >= kk.target));
      let Qk = 1 === Rk.prizeGoals.length ? "gameEvents:goalHeading" : "gameEvents:goalsHeading";
      return Yk && (Qk = "gameEvents:prizeEarned"), (0, bk.jsxs)("div", {
        className: "GameEventPanelGoals",
        children: [(0, bk.jsx)("div", {
          className: "GameEventPanelGoalsHeading",
          children: rk(Qk)
        }), (0, bk.jsx)("div", {
          className: "GameEventPanelGoalRow",
          children: Rk.prizeGoals.map(((kk, Rk) => {
            const Yk = null === jk ? null : Math.min(jk[Rk], kk.target);
            return (0, bk.jsxs)(Tk.Fragment, {
              children: [Rk > 0 && (0, bk.jsx)("div", {
                className: "GameEventPanelGoalsOr",
                children: rk("gameEvents:goalsOr")
              }), (0, bk.jsxs)("div", {
                className: wk()("GameEventPanelGoal", {
                  GameEventPanelGoalDone: Yk === kk.target
                }),
                children: [(0, bk.jsx)("span", {
                  className: "GameEventPanelGoalLabel",
                  children: rk(kk.labelKey)
                }), (0, bk.jsxs)("div", {
                  className: "GameEventPanelGoalBar",
                  children: [(0, bk.jsx)("div", {
                    className: "GameEventPanelGoalBarFill",
                    style: {
                      width: (null !== Yk && void 0 !== Yk ? Yk : 0) / kk.target * 100 + "%"
                    }
                  }), null !== Yk && (0, bk.jsxs)("span", {
                    className: "GameEventPanelGoalCount",
                    children: [Yk.toLocaleString(), " / ", kk.target.toLocaleString()]
                  })]
                })]
              })]
            }, kk.board)
          }))
        })]
      })
    }
  },
  13091: (kk, Rk, jk) => {
    jk.r(Rk), jk.d(Rk, {
      default: () => NR
    });
    var rk = jk(1606),
      Yk = jk(460),
      Qk = jk(5161),
      wk = jk(5114),
      Tk = jk(5184),
      ck = jk(6556),
      yk = jk(1528),
      Uk = jk(39),
      Ak = jk(2375),
      Ck = jk(1842),
      Ek = jk(1970),
      Gk = jk(1383),
      Lk = jk.n(Gk),
      Dk = jk(2307),
      bk = jk(76),
      Bk = jk(94),
      Ik = jk(3109),
      dk = jk(138),
      lk = jk(2152),
      Sk = jk(1454),
      qk = jk(6133),
      nk = jk(7022),
      Kk = jk(4641),
      ak = jk(2571),
      pk = jk(6541),
      zk = jk(13096),
      Fk = jk(4553),
      Hk = jk(1413);

    function Zk(kk) {
      var Rk;
      let {
        leaderboard: jk,
        children: rk
      } = kk;
      const Yk = null === (Rk = (0, Fk.n)()) || void 0 === Rk ? void 0 : Rk.gameSide;
      return void 0 === Yk ? (0, Hk.jsx)(Hk.Fragment, {
        children: rk
      }) : (0, Hk.jsx)(Yk, {
        leaderboard: jk,
        children: rk
      })
    }
    var tk = jk(2069),
      Xk = jk(2131),
      xk = jk(1363),
      Jk = jk(2177),
      Nk = jk(1251),
      vk = jk(6534);

    function fk(kk) {
      let {
        gameNameWithVariation: Rk
      } = kk;
      const jk = (0, tk.E)(Rk),
        [rk, Yk] = (0, bk.useState)(null);
      if ((0, bk.useEffect)((() => {
          if (!jk) return;
          let kk = !0;
          return Promise.all([(0, Xk.f)(jk), (0, Jk.i)()]).then((Rk => {
            let [jk] = Rk;
            kk && Yk(jk)
          })).catch((kk => {
            console.error(`Failed to load the page copy for ${jk.name}`, kk)
          })), () => {
            kk = !1
          }
        }), [jk]), !jk || !rk || rk.name !== jk.name) return null;
      const Qk = (0, Xk.d)(rk),
        wk = new Set((0, xk.c)((0, Nk.m)()).map((kk => (0, tk.v)(kk)))),
        Tk = rk.similarGames.filter((kk => wk.has((0, tk.v)(kk))));
      return (0, Hk.jsx)("div", {
        className: "GamePageContent",
        children: (0, Hk.jsxs)("div", {
          className: "GamePageContentColumns",
          children: [(0, Hk.jsxs)("section", {
            className: "GamePageContentSection",
            children: [(0, Hk.jsx)("h2", {
              children: Qk.whatIs
            }), rk.whatIs.map((kk => (0, Hk.jsx)("p", {
              children: kk
            }, kk)))]
          }), (0, Hk.jsxs)("section", {
            className: "GamePageContentSection",
            children: [(0, Hk.jsx)("h2", {
              children: Qk.howToPlay
            }), rk.howToPlay.map((kk => (0, Hk.jsx)("p", {
              children: kk
            }, kk)))]
          }), (0, Hk.jsxs)("section", {
            className: "GamePageContentSection",
            children: [(0, Hk.jsx)("h2", {
              children: Qk.features
            }), (0, Hk.jsx)("ul", {
              children: rk.features.map((kk => (0, Hk.jsx)("li", {
                children: kk
              }, kk)))
            })]
          }), (0, Hk.jsxs)("aside", {
            className: "GamePageContentSection",
            children: [(0, Hk.jsx)("h2", {
              children: Qk.tips
            }), (0, Hk.jsx)("ul", {
              children: rk.tips.map((kk => (0, Hk.jsx)("li", {
                children: kk
              }, kk)))
            })]
          }), (0, Hk.jsxs)("section", {
            className: "GamePageContentSection GamePageContentFaq",
            children: [(0, Hk.jsx)("h2", {
              children: Qk.faq
            }), rk.faq.map((kk => {
              let {
                question: Rk,
                answer: jk
              } = kk;
              return (0, Hk.jsxs)("div", {
                className: "GamePageContentFaqItem",
                children: [(0, Hk.jsx)("h3", {
                  children: Rk
                }), (0, Hk.jsx)("p", {
                  children: jk
                })]
              }, Rk)
            }))]
          }), Tk.length > 0 && (0, Hk.jsxs)("nav", {
            className: "GamePageContentSection GamePageContentSimilarGamesSection",
            children: [(0, Hk.jsx)("h2", {
              children: Qk.similarGames
            }), (0, Hk.jsx)("ul", {
              className: "GamePageContentSimilarGames",
              children: Tk.map((kk => (0, Hk.jsx)("li", {
                children: (0, Hk.jsx)(vk.e, {
                  source: {
                    type: "game",
                    gameNameWithVariation: kk
                  },
                  entrySource: "other",
                  gameWidth: "100%",
                  useLongRatio: !0
                })
              }, kk)))
            })]
          })]
        })
      })
    }
    var ik = jk(1982),
      Vk = jk(1867),
      sk = jk(117),
      uk = jk(2015),
      Pk = jk(1463),
      mk = jk(7237),
      hk = jk(2248),
      gk = jk(2044),
      ek = jk(2034),
      Wk = jk(2149),
      Ok = jk(1388),
      Mk = jk(1828),
      kR = jk(3085),
      RR = jk(4940),
      jR = jk(787),
      rR = jk(782),
      YR = jk(472),
      QR = jk(1356),
      wR = jk(2061),
      TR = jk(1232),
      cR = jk(1224),
      yR = jk(21),
      UR = jk(4508),
      AR = jk(1348),
      CR = jk(147),
      ER = jk(4494),
      GR = jk(446),
      LR = jk(9578),
      DR = jk(3014),
      bR = jk(1642);

    function BR(kk) {
      let {
        preview: Rk,
        isBroken: jk
      } = kk;
      const rk = null === Rk ? null : (0, wk.g)(Rk, "small"),
        Yk = (0, Qk.f)(null !== rk && void 0 !== rk ? rk : wk.r);
      return null === Rk ? (0, Hk.jsx)("div", {
        className: Lk()("FeaturedGamesPopupSlotThumbnail FeaturedGamesPopupSlotThumbnailEmpty", {
          FeaturedGamesPopupSlotThumbnailBroken: jk
        }),
        children: (0, Hk.jsx)(Vk.e, {
          name: jk ? "triangle-exclamation" : "star"
        })
      }) : (0, Hk.jsx)("div", {
        className: Lk()("FeaturedGamesPopupSlotThumbnail", ck.g),
        style: (0, ck.f)(Yk),
        role: "img",
        "aria-label": Rk.name,
        children: (0, Hk.jsx)(ck.b, {
          image: Yk
        })
      })
    }

    function IR(kk) {
      let {
        schematicId: Rk,
        gameName: jk
      } = kk;
      const {
        userContext: rk
      } = (0, Sk.d)(), Qk = (0, DR.e)(), [wk, Tk] = (0, bk.useState)(null), [ck, yk] = (0, bk.useState)(null), [Uk, Ak] = (0, bk.useState)(!1), Ck = (0, bk.useCallback)((() => {
        yk(null), uk.d.getFeaturedGames(rk).then((kk => {
          Qk.current && Tk(kk.slots)
        })).catch((kk => {
          console.error("Failed to get featured games", kk), Qk.current && yk("Failed to load featured games")
        }))
      }), [rk, Qk]);
      (0, bk.useEffect)((() => {
        Ck()
      }), [Ck]);
      const Gk = (kk, Rk) => {
        Uk || (Ak(!0), uk.d.setFeaturedGame(rk, kk, Rk).then((() => {
          Qk.current && Ck()
        })).catch((kk => {
          console.error("Failed to set featured game", kk), Qk.current && yk("Failed to update the featured slot")
        })).finally((() => {
          Qk.current && Ak(!1)
        })))
      };
      return (0, Hk.jsxs)("div", {
        className: "FeaturedGamesPopupBody",
        children: [(0, Hk.jsx)(bR.c, {
          role: "heading",
          "aria-level": 1,
          children: "Featured Games"
        }), !wk && !ck && (0, Hk.jsx)("div", {
          className: "FeaturedGamesPopupLoader",
          children: (0, Hk.jsx)(ik.c, {})
        }), ck && (0, Hk.jsx)("div", {
          className: "FeaturedGamesPopupError",
          children: ck
        }), wk && (0, Hk.jsxs)(Hk.Fragment, {
          children: [(0, Hk.jsx)("div", {
            className: "FeaturedGamesPopupSlots",
            children: wk.map((kk => {
              const jk = kk.schematicId === Rk,
                rk = null === kk.schematicId,
                {
                  categoryGroup: Qk
                } = Yk.X[kk.slotId];
              return (0, Hk.jsxs)("div", {
                className: "FeaturedGamesPopupSlot",
                children: [(0, Hk.jsx)(BR, {
                  preview: kk.preview,
                  isBroken: !rk
                }), (0, Hk.jsxs)("div", {
                  className: "FeaturedGamesPopupSlotText",
                  children: [(0, Hk.jsxs)("div", {
                    className: "FeaturedGamesPopupSlotLabel",
                    children: [(0, Yk.vb)(Qk), " \xb7 position", " ", (0, Yk.Z)(kk.slotId, Yk.Zb) + 1, " of", " ", (0, Yk.Yb)(Qk, Yk.Zb)]
                  }), rk && (0, Hk.jsx)("div", {
                    className: "FeaturedGamesPopupSlotEmpty",
                    children: "Empty"
                  }), !rk && null !== kk.preview && (0, Hk.jsx)("div", {
                    className: "FeaturedGamesPopupSlotGame",
                    children: kk.preview.name
                  }), !rk && null === kk.preview && (0, Hk.jsxs)("div", {
                    className: "FeaturedGamesPopupSlotMissing",
                    children: [(0, Hk.jsx)(Vk.e, {
                      name: "triangle-exclamation"
                    }), " Pinned game is no longer published"]
                  })]
                }), (0, Hk.jsxs)("div", {
                  className: "FeaturedGamesPopupSlotActions",
                  children: [rk && (0, Hk.jsxs)(Ek.q, {
                    className: "FeaturedGamesPopupSlotButton",
                    onClick: () => {
                      Gk(kk.slotId, Rk)
                    },
                    disabled: Uk,
                    children: [(0, Hk.jsx)(Vk.e, {
                      name: "star"
                    }), " Feature here"]
                  }), !rk && !jk && (0, Hk.jsxs)(Ek._, {
                    className: "FeaturedGamesPopupSlotButton",
                    onClick: () => {
                      Gk(kk.slotId, Rk)
                    },
                    disabled: Uk,
                    children: [(0, Hk.jsx)(Vk.e, {
                      name: "star"
                    }), " Replace"]
                  }), !rk && (0, Hk.jsxs)(Ek.T, {
                    className: "FeaturedGamesPopupSlotButton",
                    onClick: () => {
                      Gk(kk.slotId, null)
                    },
                    disabled: Uk,
                    children: [(0, Hk.jsx)(Vk.e, {
                      name: "xmark"
                    }), " Clear"]
                  })]
                })]
              }, kk.slotId)
            }))
          }), (0, Hk.jsx)("p", {
            className: "FeaturedGamesPopupHint",
            children: "A game leaves its slot once it ranks higher on its own."
          })]
        })]
      })
    }
    var dR = jk(7344),
      lR = jk(6600),
      SR = jk(7057);
    const qR = 8,
      nR = 12;

    function KR(kk) {
      let {
        customLobbies: Rk,
        favouriteLobbies: jk,
        toggleLikeLobby: rk,
        showReport: Yk
      } = kk;
      const [Qk, wk] = (0, bk.useState)(qR);
      return (0, bk.useEffect)((() => {
        if (Qk >= Rk.length) return;
        let kk = !0;
        return (0, Jk.i)().then((() => {
          kk && wk(Qk + nR)
        })), () => {
          kk = !1
        }
      }), [Qk, Rk.length]), (0, Hk.jsx)(Hk.Fragment, {
        children: Rk.slice(0, Qk).map((kk => (0, Hk.jsx)(SR.d, {
          customLobby: kk,
          favouriteLobbies: jk,
          toggleLikeLobby: rk,
          showReport: Yk
        }, kk.name)))
      })
    }
    var aR = jk(7064),
      pR = jk(7078),
      zR = jk(7043),
      FR = jk(2180),
      HR = jk(7286),
      ZR = jk(3100),
      oR = jk(1331),
      tR = jk(2205);
    var XR = jk(12899);
    var xR = jk(13105);
    const JR = (0, ER.b)() ? (0, bk.lazy)((() => Promise.all([jk.e(275), jk.e(320), jk.e(273), jk.e(324), jk.e(305)]).then((() => jk(44310))))) : null;

    function NR() {
      const {
        gameNameWithVariation: kk
      } = (0, gk.E)();
      if ((0, bk.useEffect)(FR.w, []), kk && (0, jR.u)(kk)) return (0, Hk.jsx)(vR, {
        urlId: kk
      }, kk);
      const Rk = kk && (0, rR.j)(kk) ? kk : "firstParty";
      return (0, Hk.jsx)(iR, {}, Rk)
    }

    function vR(kk) {
      let {
        urlId: Rk
      } = kk;
      const {
        t: jk
      } = (0, yk.D)(), {
        userContext: rk,
        isUserContextUpdating: Yk
      } = (0, Sk.d)(), Qk = (0, bk.useMemo)((() => (0, hk.j)(Rk)), [Rk]);
      (0, bk.useMemo)((() => {
        if (null === Qk) return;
        const kk = Pk.userContextManager.peekCurrentUserContext();
        (null !== kk ? uk.d.getGame(kk, Qk.schematicId) : Pk.userContextManager.getCurrentUserContext().then((kk => uk.d.getGame(kk, Qk.schematicId)))).catch((kk => {
          null === (0, uk.f)(kk) && console.error(`Failed to get the custom game ${Qk.schematicId}`, kk), (0, hk.h)(Rk)
        }))
      }), [Qk, Rk]);
      const [wk, Tk] = (0, bk.useState)(null), ck = (0, mk.b)();
      (0, bk.useEffect)((() => {
        if (null !== Qk || Yk) return;
        let kk = !0;
        return uk.d.getGameByUrlId(rk, Rk).then((rk => {
          kk && (rk.takenDown ? fR(jk, rk) : Tk({
            urlId: Rk,
            game: rk
          }))
        })).catch((rk => {
          const Yk = null !== (0, uk.f)(rk);
          Yk || console.error(`Failed to find the custom game with urlId ${Rk}`, rk), kk && (Yk ? fR(jk, null) : (0, ek.navigateToHomePage)())
        })), () => {
          kk = !1
        }
      }), [Rk, Qk, Yk, rk, jk]);
      const Uk = null !== Qk && void 0 !== Qk ? Qk : (null === wk || void 0 === wk ? void 0 : wk.urlId) === Rk ? wk.game : null;
      return null === Uk ? (0, Hk.jsx)(ik.c, {}) : ck ? (0, Hk.jsx)(iR, {
        gameNameWithVariation: (0, rR.B)(Uk.schematicId),
        knownCustomGame: Uk
      }, Uk.schematicId) : null
    }

    function fR(kk, Rk) {
      (0, ek.navigateToHomePage)(), (0, XR.f)(kk, Rk)
    }

    function iR(kk) {
      var Rk, jk, wk, Tk, Uk, Gk, Ik, Xk;
      let {
        gameNameWithVariation: xk,
        knownCustomGame: Jk = null
      } = kk;
      const {
        t: Nk
      } = (0, yk.D)();
      (0, UR.f)();
      const vk = (0, UR.l)(),
        {
          userContext: ik,
          isUserContextUpdating: Pk
        } = (0, Sk.d)(),
        mk = (0, zR.e)(),
        hk = (0, ek.useNavigatePreserveSearch)(),
        Ok = (0, gk.E)(),
        jR = (0, bk.useMemo)((() => xk ? {
          gameNameWithVariation: xk
        } : Ok), [xk, Ok]),
        ER = (0, TR.j)(jR),
        DR = (0, bk.useMemo)((() => {
          const kk = (0, xR.t)(ER.gameNameWithVariation);
          return kk === ER.gameNameWithVariation ? ER : {
            ...ER,
            gameNameWithVariation: kk
          }
        }), [ER]);
      (0, bk.useEffect)((() => {
        const kk = ER.gameNameWithVariation;
        DR.gameNameWithVariation !== kk && kk !== (0, YR.Tb)(kk) && hk((0, tk.z)(DR.gameNameWithVariation), {
          replace: !0
        })
      }), [DR.gameNameWithVariation, ER.gameNameWithVariation, hk]);
      const bR = (0, ZR.o)({
        kind: "play",
        gameNameWithVariation: DR.gameNameWithVariation,
        lobbyName: null
      });
      var BR;
      BR = ER.gameNameWithVariation, (0, bk.useEffect)((() => {
        if (!oR.f.has(BR)) return tR.d.setViewingGame(BR), () => {
          tR.d.setViewingGame(null)
        }
      }), [BR]);
      const [qR, nR] = (0, bk.useState)(""), FR = bk.useRef(null), [XR, NR] = (0, bk.useState)(), vR = (0, rR.j)(DR.gameNameWithVariation), iR = (0, bk.useMemo)((() => vR ? null : (0, xR.l)(DR.gameNameWithVariation, vk, Nk)), [vR, DR.gameNameWithVariation, vk, Nk]), [sR, uR] = (0, bk.useState)(!1), [PR, mR] = (0, bk.useState)(null), [hR, gR] = (0, bk.useState)((() => Jk ? (0, xR.h)(Jk, Nk) : xR.d)), eR = null !== iR && void 0 !== iR ? iR : hR, [WR] = (0, bk.useState)(eR === xR.d), OR = (0, Qk.f)(eR.backgroundImage, {
        keepPrevious: !0,
        decode: !0
      }), {
        recentlyPlayedPublicLobbies: MR,
        recentlyPlayedCustomLobbies: kj
      } = (0, bk.useMemo)((() => (0, xR.s)(DR.gameNameWithVariation, mk, eR.showWorldsInsteadOfCustomLobbies, eR.canCreateCustomLobbies)), [DR.gameNameWithVariation, mk, eR.showWorldsInsteadOfCustomLobbies, eR.canCreateCustomLobbies]), [Rj, jj] = (0, bk.useState)(!0), [rj, Yj] = (0, bk.useState)([]), [Qj, wj] = (0, bk.useState)(null), [Tj, cj] = (0, bk.useState)("explore"), yj = (0, bk.useRef)(!1), Uj = (0, bk.useCallback)((kk => {
        (0, Bk.unstable_batchedUpdates)((() => {
          NR(kk), gR((Rk => ({
            ...(0, xR.h)(kk, Nk),
            isFavourite: Rk.isFavourite
          })))
        }))
      }), [Nk]);
      (0, bk.useEffect)((() => {
        null === yR.c.get("gameEntrySource") && (0, yR.m)("gameInformationPageDirect")
      }), []);
      const Aj = (0, bk.useRef)(null);
      (0, bk.useEffect)((() => {
        const kk = kk => {
            Aj.current = kk.target instanceof Element ? kk.target.closest("a, button") : null
          },
          Rk = kk => {
            "Tab" === kk.key && (Aj.current = null)
          };
        return document.addEventListener("pointerdown", kk, !0), document.addEventListener("keydown", Rk, !0), () => {
          document.removeEventListener("pointerdown", kk, !0), document.removeEventListener("keydown", Rk, !0)
        }
      }), []), (0, qk.d)("Enter", (kk => {
        const Rk = kk.target instanceof Element ? kk.target : null;
        if (kk.defaultPrevented || null !== Rk && void 0 !== Rk && Rk.closest("input, textarea, select")) return;
        const jk = null === Rk || void 0 === Rk ? void 0 : Rk.closest("a, button");
        jk && jk !== Aj.current || (kk.preventDefault(), qj())
      })), (0, nk.e)((() => {
        (0, Fk.d)() ? (0, ek.navigateBackOr)(ek.navigateToHomePage) : (0, ek.navigateToHomePage)()
      }));
      const Cj = MR.length > 0 || kj.length > 0,
        Ej = MR[0],
        Gj = bR.asksLeader || !eR.useRejoinLastLobbyButton || 0 === MR.length,
        Lj = vR && null === eR.ownerSocialPreviewWithoutLocation,
        Dj = ik.getPlayerName() === (null === XR || void 0 === XR || null === (Rk = XR.owner) || void 0 === Rk ? void 0 : Rk.name),
        bj = ik.playerHasRank("developer") || ik.playerHasRank("admin") && Dj ? (0, QR.g)(DR.gameNameWithVariation, !0) : null,
        Bj = null !== (jk = null === (wk = eR.badges.find((kk => "event" === kk.type))) || void 0 === wk ? void 0 : wk.event) && void 0 !== jk ? jk : null,
        Ij = Gj ? Ek.j : Ek.d,
        dj = function(kk, Rk, jk, rk) {
          const Yk = void 0 === Rk || jk ? null : rk("homePage:rejoinLobbyNumber", {
            number: Rk
          });
          return kk.length > 0 ? {
            target: kk,
            label: rk("general:join"),
            reserveLabel: Yk
          } : {
            target: Rk,
            label: null !== Yk && void 0 !== Yk ? Yk : rk("general:join"),
            reserveLabel: null
          }
        }(qR, Ej, !Gj, Nk),
        lj = (0, Hk.jsx)(Ck.c, {
          tooltipInner: (0, Hk.jsx)("div", {
            children: Nk("homePage:quickPlayInfo")
          }),
          hoverOnly: !0,
          children: (0, Hk.jsx)(Ij, {
            className: "GameInformationButton",
            padDefaultFocus: Gj,
            disabled: bR.requested,
            onClick: () => {
              qj()
            },
            children: (0, Hk.jsxs)("div", {
              className: "GameInformationButtonInner",
              children: [Gj && !bR.requested && (0, Hk.jsxs)(Hk.Fragment, {
                children: [(0, Hk.jsx)(Vk.e, {
                  name: "play"
                }), " "]
              }), (0, ZR.c)(Nk, bR, "homePage:quickPlay")]
            })
          })
        });
      (0, bk.useEffect)((() => {
        if (!vR || Pk) return;
        let kk = !0;
        const Rk = (0, rR.t)(DR.gameNameWithVariation);
        return uk.d.getGame(ik, Rk).then((Rk => {
          kk && (Rk.takenDown ? mR({
            ownGame: Rk
          }) : Uj(Rk))
        })).catch((Rk => {
          const jk = null !== (0, uk.f)(Rk);
          jk || console.error("Failed to get Custom Game information", Rk), kk && (jk ? mR({
            ownGame: null
          }) : (0, ek.navigateToHomePage)())
        })), uk.d.getFavouriteGames(ik).then((jk => {
          kk && gR((kk => ({
            ...kk,
            isFavourite: jk.includes(Rk)
          })))
        })).catch((Rk => {
          console.error("Failed to get favourite games", Rk), kk && uR(!0)
        })), () => {
          kk = !1
        }
      }), [vR, Pk, DR.gameNameWithVariation, Uj, ik]), (0, bk.useEffect)((() => {
        null !== PR && fR(Nk, PR.ownGame)
      }), [PR, Nk]);
      const Sj = !vR && null === iR;

      function qj(kk) {
        (0, ZR.l)(DR.gameNameWithVariation, null !== kk && void 0 !== kk ? kk : null, "game_page", void 0 !== kk) || function(kk) {
          (0, HR.e)();
          const Rk = void 0 === kk ? (0, cR.j)() : null;
          hk(null !== Rk && void 0 !== Rk ? Rk : (0, dk.e)(DR.gameNameWithVariation, kk))
        }(kk)
      }(0, bk.useEffect)((() => {
        Sj && (0, ek.navigateToHomePage)()
      }), [Sj]), (0, bk.useEffect)((() => {
        if (!1 === eR.canCreateCustomLobbies) return;
        let kk = !0;
        return null !== eR.showWorldsInsteadOfCustomLobbies && !1 === Pk && (jj(!0), uk.d.getFavouriteLobbies(ik).then((kk => {
          wj(kk)
        })), uk.d.getOpenCustomLobbies(ik, {
          gameNameWithVariation: eR.showWorldsInsteadOfCustomLobbies ? "classic" : DR.gameNameWithVariation,
          onlyOwnedLobbies: "owned" === Tj,
          onlyFavouriteLobbies: "favourite" === Tj
        }).then((Rk => {
          kk && (0, Bk.unstable_batchedUpdates)((() => {
            Yj(Rk), jj(!1)
          }))
        })).catch((Rk => {
          console.error("Failed to get open custom lobbies", Rk), kk && jj(!1)
        }))), () => {
          kk = !1
        }
      }), [Pk, DR, Tj, eR.showWorldsInsteadOfCustomLobbies, eR.canCreateCustomLobbies, ik]);
      const nj = (0, bk.useCallback)((async kk => {
          try {
            if (!Qj) return;
            Qj.includes(kk) ? (uk.d.unfavouriteLobby(ik, kk), wj(Qj.filter((Rk => Rk !== kk)))) : (uk.d.favouriteLobby(ik, kk).catch((kk => {
              console.error("Failed to favourite lobby", kk)
            })), wj([...Qj, kk]))
          } catch (Rk) {
            console.error("Failed to like lobby", Rk)
          }
        }), [ik, Qj]),
        Kj = (null === XR || void 0 === XR ? void 0 : XR.schematicId) === (0, rR.t)(ER.gameNameWithVariation) ? XR : null,
        aj = Kj && (0, tk.G)(ER.gameNameWithVariation, (kk => Nk(kk)), Kj);
      (0, Wk.h)(Kj && (0, tk.z)(ER.gameNameWithVariation, Kj));
      const pj = sk.featureFlags.canUseCustomLobbies && !0 === eR.canCreateCustomLobbies;
      (0, bk.useEffect)((() => {
        pj && (0, kR.j)()
      }), [pj]);
      const zj = (0, Hk.jsx)("div", {
        className: "GameInformationPageContentAnchor",
        children: (0, Hk.jsx)(fk, {
          gameNameWithVariation: DR.gameNameWithVariation
        })
      });
      return (0, Hk.jsx)(Hk.Fragment, {
        children: (0, Hk.jsxs)("article", {
          className: Lk()("GameInformation", {
            GameInformationFadeIn: WR,
            GameInformationReleaseCountdown: "releaseCountdown" === (null === (Tk = eR.countdownInformation) || void 0 === Tk ? void 0 : Tk.type)
          }),
          children: [aj && (0, Hk.jsx)(lk.c, {
            meta: aj
          }), (0, Hk.jsx)(lR.d, {
            inPage: !0
          }), (0, Hk.jsxs)("div", {
            className: "GameInformationInner",
            children: [(0, Hk.jsxs)("div", {
              className: "GameInformationTop",
              children: [(0, Hk.jsxs)("div", {
                className: "GameInformationTopBackgroundContainer",
                children: [(0, Hk.jsx)("div", {
                  className: "GameInformationTopBackgroundColor"
                }), (0, Hk.jsx)("div", {
                  className: Lk()("GameInformationTopBackgroundImage", ck.g),
                  style: (0, ck.f)(OR),
                  children: (0, Hk.jsx)(ck.b, {
                    image: OR
                  })
                })]
              }), (0, Hk.jsxs)("div", {
                className: "GameInformationTopLeft",
                children: [(0, Hk.jsx)(dR.e, {
                  gamePage: !0
                }), (0, Hk.jsxs)("div", {
                  className: "GameInformationTopLeftBody",
                  children: [(0, Hk.jsxs)("div", {
                    className: "GameInformationHeader",
                    children: [(0, Hk.jsxs)("div", {
                      className: Lk()("GameInformationHeaderTagList", {
                        GameInformationHeaderTagListPending: Lj
                      }),
                      children: [eR.badges.map((kk => (0, Hk.jsx)(rk.b, {
                        level: 3,
                        surface: "page",
                        className: `GameInformationHeaderTag AnimFadeInScaleUp ${kk.type}`,
                        children: (0, Hk.jsx)(pk.e, {
                          badge: kk
                        })
                      }, kk.type))), vR && (0, Hk.jsx)(rk.b, {
                        level: 3,
                        surface: "page",
                        className: "GameInformationHeaderTag playerCrafted AnimFadeInScaleUp",
                        children: (0, Hk.jsx)(ak.e, {
                          text: (0, Yk.ob)({
                            type: "playerCrafted"
                          })
                        })
                      }), eR.category && (0, Hk.jsx)(rk.b, {
                        level: 3,
                        surface: "page",
                        className: "GameInformationHeaderTag CustomGameCategory AnimFadeInScaleUp",
                        children: (0, Hk.jsx)(ak.e, {
                          text: [{
                            str: (0, Yk.sb)(eR.category).toUpperCase()
                          }]
                        })
                      }), null !== eR.ccu && (0, Hk.jsxs)(rk.b, {
                        level: 3,
                        surface: "raised",
                        className: "CustomGameChip CustomGameChipCcu AnimFadeIn",
                        children: [(0, Hk.jsx)(Vk.e, {
                          name: "user"
                        }), (0, GR.N)(eR.ccu), " online"]
                      }), null !== eR.ownerSocialPreviewWithoutLocation && (0, Hk.jsxs)(rk.b, {
                        level: 3,
                        surface: "raised",
                        className: "CustomGameChip CustomGameChipOwner AnimFadeIn",
                        children: [(0, Hk.jsx)("span", {
                          children: "Made by"
                        }), (0, Hk.jsx)(RR.e, {
                          playerSocialPreview: {
                            ...eR.ownerSocialPreviewWithoutLocation,
                            location: {
                              status: "offline"
                            }
                          },
                          showLocation: !1,
                          linkToProfile: !0
                        })]
                      }), Lj && (0, Hk.jsxs)(rk.b, {
                        level: 3,
                        surface: "raised",
                        className: "CustomGameChip CustomGameChipOwner",
                        children: [(0, Hk.jsx)("span", {
                          children: "Made by"
                        }), (0, Hk.jsx)("div", {
                          className: "CustomGameChipOwnerPlaceholder"
                        })]
                      }), null !== eR.favourites && (null !== eR.isFavourite || vR && !sR) && (0, Hk.jsx)(Ek.x, {
                        onClick: () => {
                          ! function() {
                            if (!0 !== yj.current && (yj.current = !0, null !== eR.isFavourite)) {
                              const kk = (0, rR.t)(DR.gameNameWithVariation);
                              let Rk;
                              eR.isFavourite ? (Rk = -1, uk.d.unfavouriteGame(ik, kk).catch((kk => {
                                console.error("Failed to get unfavourite game", kk)
                              })).finally((() => {
                                yj.current = !1
                              }))) : (Rk = 1, uk.d.favouriteGame(ik, kk).catch((kk => {
                                console.error("Failed to get favourite game", kk)
                              })).finally((() => {
                                yj.current = !1
                              }))), gR((kk => ({
                                ...kk,
                                isFavourite: !kk.isFavourite
                              }))), gR((kk => ({
                                ...kk,
                                favourites: kk.favourites + Rk
                              })))
                            }
                          }()
                        },
                        isLiked: null !== (Uk = eR.isFavourite) && void 0 !== Uk && Uk,
                        disabled: null === eR.isFavourite,
                        className: Lk()("CustomGameChip AnimFadeIn", {
                          CustomGameChipPending: null === eR.isFavourite
                        })
                      }, null === eR.isFavourite ? "pending" : "known"), vR && !Lj && sk.featureFlags.useSocialFeatures && !Dj && (0, Hk.jsx)(aR.d, {
                        targetType: "customGame",
                        targetId: (0, rR.t)(DR.gameNameWithVariation),
                        className: "CustomGameChip AnimFadeIn"
                      }), bj && (vR || (0, AR.i)(bj)) && (0, Hk.jsxs)(Ek.j, {
                        className: "CustomGameChip AnimFadeIn",
                        onClick: () => {
                          hk((0, wR.n)(bj))
                        },
                        children: [(0, Hk.jsx)(Vk.e, {
                          name: "star-christmas"
                        }), " ", Nk("studio:viewInStudio")]
                      }), vR && ik.playerHasRank("developer") && (0, Hk.jsxs)(Ek.d, {
                        className: "CustomGameChip AnimFadeIn",
                        onClick: () => {
                          (0, LR.c)({
                            schematicId: (0, rR.t)(DR.gameNameWithVariation),
                            canOverride: !0
                          })
                        },
                        children: [(0, Hk.jsx)(Vk.e, {
                          name: "circle-info"
                        }), " Approval Info"]
                      }), vR && ik.playerHasRank("developer") && (0, Hk.jsxs)(Ek.d, {
                        className: "CustomGameChip AnimFadeIn",
                        onClick: () => {
                          Mk.NotificationProvider.showCustomPopup({
                            body: () => (0, Hk.jsx)(IR, {
                              schematicId: (0, rR.t)(DR.gameNameWithVariation),
                              gameName: eR.title
                            }),
                            middleScreenPopupClassName: "FeaturedGamesPopup",
                            onClose: () => {},
                            unlockPointerKey: "featuredGamesPopup"
                          })
                        },
                        children: [(0, Hk.jsx)(Vk.e, {
                          name: "star"
                        }), " Featured Games"]
                      }), "updateCountdown" === (null === (Gk = eR.countdownInformation) || void 0 === Gk ? void 0 : Gk.type) && (0, Hk.jsxs)(rk.b, {
                        level: 3,
                        className: "CustomGameChip GameChipUpdateCountdown AnimFadeIn",
                        children: [(0, Hk.jsxs)("div", {
                          className: "GameChipUpdateCountdownTop",
                          children: ["Update in ", (0, Hk.jsx)(Kk.d, {
                            toTime: eR.countdownInformation.countdownToTime
                          })]
                        }), (0, Hk.jsx)("div", {
                          className: "GameChipUpdateCountdownBottom",
                          children: eR.countdownInformation.previewText
                        })]
                      })]
                    }, Lj ? "pending" : "shown"), (0, Hk.jsxs)("header", {
                      className: "GameInformationTitle",
                      children: [(0, Hk.jsx)("div", {
                        className: "GameInformationTitleAndChips",
                        children: (0, Hk.jsxs)("h1", {
                          className: "GameInformationTitleText FullyFancyText",
                          children: [eR.title, " ", eR.variationTitle && (null === (Ik = CR.c[DR.gameNameWithVariation]) || void 0 === Ik ? void 0 : Ik.variationThumbnailUseBigRatio) && (0, Hk.jsx)("span", {
                            className: "GameInformationTitleVariation",
                            children: eR.variationTitle
                          })]
                        })
                      }), eR.listedVariations && eR.listedVariations.length > 1 && (0, Hk.jsx)("div", {
                        className: Lk()("GameInformationVariationList", {
                          GameInformationVariationListBig: null === (Xk = CR.c[DR.gameNameWithVariation]) || void 0 === Xk ? void 0 : Xk.variationThumbnailUseBigRatio
                        }),
                        children: eR.listedVariations.map((kk => {
                          var Rk, jk;
                          return (0, Hk.jsxs)(VR, {
                            variation: kk,
                            isSelected: DR.gameNameWithVariation === kk,
                            children: [null !== vk && (0, Hk.jsx)("div", {
                              className: "GameInformationVariationCCU AnimFadeIn",
                              children: (0, Hk.jsxs)("div", {
                                className: "GameInformationVariationCCUInner",
                                children: [(0, Hk.jsx)(Vk.e, {
                                  name: "user"
                                }), " ", (0, GR.N)(null !== (Rk = vk[kk]) && void 0 !== Rk ? Rk : 0)]
                              })
                            }), (0, Hk.jsx)("div", {
                              className: "GameInformationVariationTitle SmallTextBold",
                              children: Nk(null !== (jk = CR.c[kk].variationTitle) && void 0 !== jk ? jk : CR.c[kk].title)
                            }), (0, Hk.jsx)("div", {
                              className: "ThumbnailBadgesContainer",
                              children: (0, Ak.filterBadges)(CR.c[kk].badges).map((kk => (0, Hk.jsx)("div", {
                                className: "ThumbnailBadgeContainer " + kk.type,
                                children: (0, Hk.jsx)("div", {
                                  className: "ThumbnailBadgeMain",
                                  children: (0, Hk.jsx)(pk.e, {
                                    badge: kk
                                  })
                                })
                              }, kk.type)))
                            })]
                          }, kk)
                        }))
                      })]
                    }), eR.description && (0, Hk.jsx)("p", {
                      className: "GameInformationDescription",
                      children: eR.description
                    })]
                  }), (0, Hk.jsxs)("div", {
                    className: "GameInformationButtonRows",
                    children: [(0, Hk.jsxs)("div", {
                      className: "GameInformationButtonRow GameInformationButtonRowPrimary",
                      children: [!Gj && (0, Hk.jsx)(Ck.c, {
                        tooltipInner: (0, Hk.jsx)("div", {
                          children: Nk("homePage:rejoinLobbyNumberInfo")
                        }),
                        hoverOnly: !0,
                        children: (0, Hk.jsx)(Ek.j, {
                          className: "GameInformationButton",
                          padDefaultFocus: !0,
                          onClick: () => {
                            qj(Ej)
                          },
                          children: (0, Hk.jsxs)("div", {
                            className: "GameInformationButtonInner",
                            children: [(0, Hk.jsx)(Vk.e, {
                              name: "play"
                            }), " ", Nk("homePage:rejoinLobbyNumber", {
                              number: Ej
                            })]
                          })
                        })
                      }), Gj && lj]
                    }), (0, Hk.jsxs)("div", {
                      className: "GameInformationButtonRow GameInformationButtonRowSecondary",
                      children: [!Gj && lj, (0, Hk.jsxs)("div", {
                        className: "JoinLobbyContainer",
                        children: [(0, Hk.jsx)(Vk.e, {
                          name: "magnifying-glass",
                          className: "JoinLobbyInputIcon"
                        }), (0, Hk.jsx)(Dk.d, {
                          className: "JoinLobbyInput",
                          placeholderText: Nk("homePage:lobbyName"),
                          maxLength: GR.K,
                          domRef: FR,
                          onValueChange: kk => {
                            kk = (0, GR.tb)(kk), nR(kk)
                          },
                          onEnter: () => {
                            qj(dj.target)
                          }
                        }), (0, Hk.jsx)(Ek.d, {
                          className: "JoinLobbyButton",
                          onClick: () => {
                            qj(dj.target)
                          },
                          children: (0, Hk.jsxs)("span", {
                            className: "JoinLobbyButtonLabels",
                            children: [(0, Hk.jsx)("span", {
                              children: dj.label
                            }), null !== dj.reserveLabel && (0, Hk.jsx)("span", {
                              className: "JoinLobbyButtonLabelReserve",
                              "aria-hidden": "true",
                              children: dj.reserveLabel
                            })]
                          })
                        })]
                      })]
                    }), (0, Hk.jsxs)("section", {
                      className: Lk()("LobbyCollection RecentLobbyCollection", {
                        LobbyCollectionHidden: !Cj
                      }),
                      children: [(0, Hk.jsx)("div", {
                        className: "LobbyCollectionHeader RecentLobbyCollectionHeader",
                        children: (0, Hk.jsxs)("div", {
                          className: "LobbyCollectionTitle",
                          children: [(0, Hk.jsx)(Vk.e, {
                            name: "clock-rotate-left"
                          }), Cj && (0, Hk.jsx)("h2", {
                            className: "VisuallyHidden",
                            children: Nk("homePage:recentlyPlayedLobbies")
                          })]
                        })
                      }), (0, Hk.jsx)(pR.b, {
                        lobbyGroups: [MR, kj],
                        onLobbyClick: kk => {
                          qj(kk)
                        },
                        keyPrefix: DR.gameNameWithVariation
                      })]
                    })]
                  })]
                })]
              }), null !== Bj && (0, Hk.jsx)(Zk, {
                leaderboard: !0,
                children: (0, Hk.jsx)(zk.e, {
                  eventName: Bj,
                  children: JR && !vR && (0, Hk.jsx)(bk.Suspense, {
                    fallback: null,
                    children: (0, Hk.jsx)(JR, {
                      gameNameWithVariation: DR.gameNameWithVariation,
                      inEventPanel: !0
                    })
                  })
                })
              }), eR.description && (0, Hk.jsx)("p", {
                className: "GameInformationDescription GameInformationDescriptionBelow",
                children: eR.description
              }), JR && null === Bj && !vR && (0, Hk.jsx)(Zk, {
                leaderboard: !1,
                children: (0, Hk.jsx)(bk.Suspense, {
                  fallback: null,
                  children: (0, Hk.jsx)(JR, {
                    gameNameWithVariation: DR.gameNameWithVariation,
                    inEventPanel: !1
                  })
                })
              })]
            }), pj && (0, Hk.jsx)("div", {
              className: "GameInformationBottom",
              children: (0, Hk.jsxs)("section", {
                className: "LobbyCollection",
                children: [(0, Hk.jsxs)("div", {
                  className: Lk()("LobbyCollectionHeader", {
                    SandboxWorldsLobbyCollectionHeader: !0 === eR.showWorldsInsteadOfCustomLobbies
                  }),
                  children: [!0 === eR.showWorldsInsteadOfCustomLobbies && (0, Hk.jsxs)("h2", {
                    className: "LobbyCollectionTitle",
                    children: [(0, Hk.jsx)(Vk.e, {
                      name: "planet-ringed",
                      kit: "duotone"
                    }), (0, Hk.jsxs)("div", {
                      className: "LobbyCollectionTitleText",
                      children: [(0, Hk.jsx)("div", {
                        className: "LobbyCollectionTitleTextBackground"
                      }), Nk("game:worlds")]
                    })]
                  }), !1 === eR.showWorldsInsteadOfCustomLobbies && (0, Hk.jsxs)("h2", {
                    className: "LobbyCollectionTitle",
                    children: [(0, Hk.jsx)(Vk.e, {
                      name: "joystick"
                    }), (0, Hk.jsxs)("div", {
                      className: "LobbyCollectionTitleText",
                      children: [(0, Hk.jsx)("div", {
                        className: "LobbyCollectionTitleTextBackground"
                      }), Nk("homePage:customLobbies")]
                    })]
                  }), (0, Hk.jsx)(Ek._, {
                    onClick: () => {
                      cj("explore")
                    },
                    active: "explore" === Tj,
                    children: Nk("general:explore")
                  }), (0, Hk.jsx)(Ek._, {
                    onClick: () => {
                      cj("favourite")
                    },
                    active: "favourite" === Tj,
                    children: Nk("homePage:favouriteLobbies")
                  }), (0, Hk.jsx)(Ek._, {
                    onClick: () => {
                      cj("owned")
                    },
                    active: "owned" === Tj,
                    children: Nk("homePage:ownedLobbies")
                  })]
                }), (0, Hk.jsxs)("div", {
                  className: "CustomLobbyList",
                  children: [(0, Hk.jsxs)("div", {
                    className: "CustomLobbyListInner",
                    children: [(0, Hk.jsx)(SR.b, {
                      label: "Create",
                      gameNameWithVariation: DR.gameNameWithVariation,
                      onClick: () => {
                        (0, kR.h)(DR.gameNameWithVariation)
                      }
                    }), !0 === Rj && (0, Hk.jsx)(SR.e, {}), !1 === Rj && (0, Hk.jsx)(KR, {
                      customLobbies: rj,
                      favouriteLobbies: Qj,
                      toggleLikeLobby: nj,
                      showReport: sk.featureFlags.useSocialFeatures && "owned" !== Tj
                    })]
                  }), zj]
                })]
              })
            })]
          }), !pj && zj]
        })
      })
    }

    function VR(kk) {
      let {
        variation: Rk,
        isSelected: jk,
        children: Yk
      } = kk;
      const yk = CR.c[Rk],
        Ak = (0, wk.j)(Rk, (0, wk.n)(yk)),
        Ck = (0, Qk.f)(Ak),
        Ek = (0, Tk.f)([(0, wk.i)(Rk, (0, wk.c)(yk))]);
      return (0, Hk.jsxs)(rk.b, {
        as: ek.LinkPreserveSearch,
        level: 3,
        surface: "raised",
        to: (0, tk.z)(Rk),
        replace: !0,
        className: Lk()("GameInformationVariation", ck.g, {
          SelectedGameInformationVariation: jk
        }),
        onClick: kk => {
          if (!(0, Ok.e)(kk)) return;
          const jk = (0, Ik.n)(Rk);
          Uk.k.setItem(jk, Rk)
        },
        onMouseEnter: Ek.start,
        onMouseLeave: Ek.cancel,
        onFocus: Ek.start,
        onBlur: Ek.cancel,
        style: null !== Ck.src ? {
          "--variation-art": `url(${Ck.src})`
        } : void 0,
        children: [(0, Hk.jsx)(ck.b, {
          image: Ck
        }), Yk]
      })
    }
  },
  9578: (kk, Rk, jk) => {
    jk.d(Rk, {
      c: () => Ik
    });
    var rk = jk(76),
      Yk = jk(1970),
      Qk = jk(2015),
      wk = jk(3014),
      Tk = jk(1454),
      ck = jk(1982),
      yk = jk(1842),
      Uk = jk(1867),
      Ak = jk(1383),
      Ck = jk.n(Ak),
      Ek = jk(9572),
      Gk = jk(1413);

    function Lk(kk) {
      let {
        info: Rk,
        className: jk
      } = kk;
      const {
        statusText: rk,
        rowText: Yk
      } = (0, Ek.d)();
      return (0, Gk.jsxs)("div", {
        className: Ck()("GameApprovalInfoDetails", jk),
        children: [(0, Gk.jsxs)("div", {
          className: Ck()("GameApprovalInfoSummary", Rk.overallPassed ? "Passed" : "Failed"),
          children: [(0, Gk.jsx)(Uk.e, {
            name: Rk.overallPassed ? "circle-check" : "circle-xmark"
          }), (0, Gk.jsx)("span", {
            children: rk(Rk.status)
          })]
        }), Rk.rows.length > 0 && (0, Gk.jsx)("div", {
          className: "GameApprovalInfoRows",
          children: Rk.rows.map((kk => {
            const {
              label: Rk,
              value: jk
            } = Yk(kk);
            return (0, Gk.jsxs)("div", {
              className: Ck()("GameApprovalInfoRow", kk.passed ? "Passed" : "Failed"),
              children: [(0, Gk.jsx)(Uk.e, {
                name: kk.passed ? "check" : "xmark"
              }), (0, Gk.jsxs)("div", {
                className: "GameApprovalInfoRowText",
                children: [(0, Gk.jsx)("div", {
                  className: "GameApprovalInfoRowLabel",
                  children: Rk
                }), null !== jk && (0, Gk.jsx)("div", {
                  className: "GameApprovalInfoRowValue",
                  children: jk
                })]
              })]
            }, kk.kind)
          }))
        })]
      })
    }
    var Dk = jk(1528),
      bk = jk(1828),
      Bk = jk(1642);

    function Ik(kk) {
      bk.NotificationProvider.showCustomPopup({
        body: () => (0, Gk.jsx)(dk, {
          ...kk
        }),
        middleScreenPopupClassName: "ApprovalInfoPopup",
        onClose: () => {},
        unlockPointerKey: "approvalInfoPopup"
      })
    }

    function dk(kk) {
      let {
        schematicId: Rk,
        canOverride: jk,
        onApprovalChanged: Ak
      } = kk;
      const {
        t: Ck
      } = (0, Dk.D)(), {
        userContext: Ek
      } = (0, Tk.d)(), bk = (0, wk.e)(), [Ik, dk] = (0, rk.useState)(null), [lk, Sk] = (0, rk.useState)(null), [qk, nk] = (0, rk.useState)(!1), Kk = (0, rk.useCallback)((() => {
        Sk(null), Qk.d.getGameApprovalInfo(Ek, Rk).then((kk => {
          bk.current && dk(kk)
        })).catch((kk => {
          console.error("Failed to get game approval info", kk), bk.current && Sk(Ck("studio:approvalLoadFailed"))
        }))
      }), [Ek, Rk, bk, Ck]);
      (0, rk.useEffect)((() => {
        Kk()
      }), [Kk]);
      const ak = kk => {
        qk || (nk(!0), Qk.d.setGameApproval(Ek, Rk, kk).then((() => {
          null === Ak || void 0 === Ak || Ak(), bk.current && Kk()
        })).catch((kk => {
          console.error("Failed to set game approval", kk)
        })).finally((() => {
          bk.current && nk(!1)
        })))
      };
      return (0, Gk.jsxs)("div", {
        className: "ApprovalInfoPopupBody",
        children: [(0, Gk.jsx)(Bk.c, {
          role: "heading",
          "aria-level": 1,
          children: Ck("studio:approvalTitle")
        }), !Ik && !lk && (0, Gk.jsx)("div", {
          className: "ApprovalInfoPopupLoader",
          children: (0, Gk.jsx)(ck.c, {})
        }), lk && (0, Gk.jsx)("div", {
          className: "ApprovalInfoPopupError",
          children: lk
        }), Ik && (0, Gk.jsxs)(Gk.Fragment, {
          children: [(0, Gk.jsx)(Lk, {
            info: Ik
          }), jk && (0, Gk.jsxs)("div", {
            className: "ApprovalInfoPopupActions",
            children: [!0 !== Ik.manualOverride && (0, Gk.jsx)(yk.c, {
              tooltipInner: (0, Gk.jsx)("div", {
                children: Ck("studio:approvalApproveTooltip")
              }),
              children: (0, Gk.jsxs)(Yk.j, {
                className: "ApprovalInfoPopupActionButton",
                onClick: () => {
                  ak(!0)
                },
                disabled: qk,
                children: [(0, Gk.jsx)(Uk.e, {
                  name: "check"
                }), " ", Ck("studio:approvalApprove")]
              })
            }), !1 !== Ik.manualOverride && (0, Gk.jsx)(yk.c, {
              tooltipInner: (0, Gk.jsx)("div", {
                children: Ck("studio:approvalDenyTooltip")
              }),
              children: (0, Gk.jsxs)(Yk.T, {
                className: "ApprovalInfoPopupActionButton",
                onClick: () => {
                  ak(!1)
                },
                disabled: qk,
                children: [(0, Gk.jsx)(Uk.e, {
                  name: "xmark"
                }), " ", Ck("studio:approvalDeny")]
              })
            }), null !== Ik.manualOverride && (0, Gk.jsx)(yk.c, {
              tooltipInner: (0, Gk.jsx)("div", {
                children: Ck("studio:approvalClearOverrideTooltip")
              }),
              children: (0, Gk.jsxs)(Yk.d, {
                className: "ApprovalInfoPopupActionButton",
                onClick: () => {
                  ak(null)
                },
                disabled: qk,
                children: [(0, Gk.jsx)(Uk.e, {
                  name: "arrows-rotate"
                }), " ", Ck("studio:approvalClearOverride")]
              })
            })]
          })]
        })]
      })
    }
  },
  9572: (kk, Rk, jk) => {
    jk.d(Rk, {
      b: () => Tk,
      d: () => wk
    });
    var rk = jk(472),
      Yk = jk(1528);
    const Qk = {
      manuallyApproved: "studio:approvalStatusManuallyApproved",
      manuallyAndAutoApproved: "studio:approvalStatusManuallyAndAutoApproved",
      manuallyDenied: "studio:approvalStatusManuallyDenied",
      autoApproved: "studio:approvalStatusAutoApproved",
      notApproved: "studio:approvalStatusNotApproved",
      notIndexed: "studio:approvalStatusNotIndexed"
    };

    function wk() {
      const {
        t: kk,
        selectedLanguage: Rk
      } = (0, Yk.D)();
      return {
        statusText: Rk => kk(Qk[Rk]),
        rowText: jk => {
          const Qk = (kk, jk) => (0, rk.ab)((0, Yk.n)(Rk.code, kk), 0, jk),
            wk = (Rk, jk) => null === jk ? Rk : kk("studio:approvalWithMinDays", {
              value: Rk,
              days: jk
            });
          switch (jk.kind) {
            case "ownerAccountAge": {
              const Rk = jk.ownerIsLoggedIn ? "studio:approvalAccountAgeLoggedIn" : "studio:approvalAccountAgeNotLoggedIn";
              return {
                label: kk("studio:approvalAccountAgeLabel"),
                value: wk(kk(Rk, {
                  age: Qk(Rk, jk.accountAgeMs)
                }), jk.minAccountAgeDays)
              }
            }
            case "sinceUnbannedOrUnmuted":
              return {
                label: kk("studio:approvalSinceUnbannedLabel"), value: wk(Qk("studio:approvalSinceUnbannedLabel", jk.sinceMs), jk.minDays)
              };
            case "reportHold": {
              const {
                detail: Rk
              } = jk;
              if (null === Rk) return {
                label: kk("studio:approvalUnderInvestigation"),
                value: null
              };
              const rk = Rk.weightedReporters.toFixed(1),
                Yk = Rk.threshold.toFixed(1),
                wk = kk("studio:approvalReportHoldLabel", {
                  hours: Rk.windowHours
                });
              if (null === Rk.heldUntil) return {
                label: wk,
                value: kk("studio:approvalReportHoldValue", {
                  weightedReporters: rk,
                  threshold: Yk
                })
              };
              const Tk = "studio:approvalReportHoldValueHeld";
              return {
                label: wk,
                value: kk(Tk, {
                  weightedReporters: rk,
                  threshold: Yk,
                  time: Qk(Tk, Rk.heldUntil - Date.now())
                })
              }
            }
          }
        }
      }
    }

    function Tk(kk) {
      return null === kk.manualOverride && kk.rows.some((kk => "reportHold" === kk.kind && !kk.passed))
    }
  },
  13105: (kk, Rk, jk) => {
    jk.d(Rk, {
      d: () => Lk,
      h: () => bk,
      l: () => Dk,
      o: () => Ik,
      s: () => Bk,
      t: () => dk
    });
    var rk = jk(782),
      Yk = jk(446),
      Qk = jk(152),
      wk = jk(13113),
      Tk = jk(472);
    const ck = {
      skyblock: [wk.c]
    };
    var yk = jk(776),
      Uk = jk(147),
      Ak = jk(5114),
      Ck = jk(39),
      Ek = jk(2375),
      Gk = jk(3109);
    const Lk = {
      listedVariations: null,
      backgroundImage: Ak.r,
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

    function Dk(kk, Rk, jk) {
      var rk, Yk;
      const Qk = Uk.c[kk];
      return (0, yk.B)(Qk) ? null : {
        listedVariations: Ik(kk),
        backgroundImage: (0, Ak.j)(kk, (0, Ak.c)(Qk)),
        badges: (0, Ek.filterBadges)(Qk.badges),
        category: Qk.type,
        title: jk(Qk.title),
        variationTitle: Qk.variationTitle ? jk(Qk.variationTitle) : null,
        description: jk(Qk.description),
        ownerSocialPreviewWithoutLocation: null,
        ccu: null !== Rk ? null !== (rk = Rk[kk]) && void 0 !== rk ? rk : 0 : null,
        favourites: null,
        isFavourite: null,
        useRejoinLastLobbyButton: Qk.useRejoinLastLobbyButton,
        showWorldsInsteadOfCustomLobbies: Qk.showWorldsInsteadOfCustomLobbies,
        canCreateCustomLobbies: null === (Yk = Qk.canCreateCustomLobbies) || void 0 === Yk || Yk,
        countdownInformation: (0, Gk.j)(kk)
      }
    }

    function bk(kk, Rk) {
      const jk = Uk.f[kk.schematicId];
      return {
        listedVariations: [],
        backgroundImage: (0, Ak.g)(kk, "large"),
        badges: [],
        category: kk.gameCategory,
        title: void 0 !== (null === jk || void 0 === jk ? void 0 : jk.title) ? Rk(jk.title) : kk.name,
        variationTitle: null,
        description: void 0 !== (null === jk || void 0 === jk ? void 0 : jk.description) ? Rk(jk.description) : kk.description,
        ownerSocialPreviewWithoutLocation: "owner" in kk ? kk.owner : null,
        ccu: kk.ccu,
        favourites: kk.favourites,
        isFavourite: null,
        useRejoinLastLobbyButton: "persistWorld" in kk ? kk.persistWorld : null,
        showWorldsInsteadOfCustomLobbies: !1,
        canCreateCustomLobbies: !0,
        countdownInformation: null
      }
    }

    function Bk(kk, Rk, jk, Qk) {
      var wk;
      const Tk = kk => {
          const jk = (0, rk.t)(kk),
            Yk = Rk.find((Rk => "custom" === Rk.type ? Rk.schematicId === jk : Rk.gameNameWithVariation === kk));
          return Yk ? [...Yk.recentLobbies] : []
        },
        ck = (0, Ek.getRecentGameNameWithVariationLobbiesKey)(kk),
        yk = null !== (wk = Ck.k.getItem(ck)) && void 0 !== wk ? wk : [],
        Uk = [...Tk(kk), ...yk],
        Ak = [];
      for (const rk of Uk)(0, Yk.F)(rk) && !Ak.includes(rk) && Ak.push(rk);
      let Gk = Uk;
      if (jk) {
        const kk = Tk("classic_worlds"),
          Rk = Uk.filter((Rk => !kk.includes(Rk)));
        Gk = [...kk, ...Rk]
      }
      const Lk = [],
        Dk = !1 === Qk ? [] : Gk;
      for (const rk of Dk)(0, Yk.F)(rk) || Lk.includes(rk) || Lk.push(rk);
      return {
        recentlyPlayedPublicLobbies: Ak,
        recentlyPlayedCustomLobbies: Lk
      }
    }

    function Ik(kk) {
      var Rk, jk, rk;
      return null !== (Rk = null !== (jk = (0, Qk.i)() ? function(kk) {
        for (const [Rk, jk] of Object.entries(ck)) {
          const rk = [Rk, ...jk.map((kk => (0, Tk.Rb)(Rk, kk)))];
          if (rk.includes(kk)) return rk
        }
        return null
      }(kk) : null) && void 0 !== jk ? jk : null === (rk = Uk.c[kk]) || void 0 === rk ? void 0 : rk.listedVariations) && void 0 !== Rk ? Rk : null
    }

    function dk(kk) {
      var Rk, jk;
      const rk = Ik(kk);
      if (!rk || 0 === rk.length || rk.includes(kk)) return kk;
      const Yk = Ck.k.getItem((0, Gk.n)(kk));
      return Yk && rk.includes(Yk) ? Yk : null !== (Rk = null === (jk = Uk.c[kk]) || void 0 === jk ? void 0 : jk.defaultListedVariation) && void 0 !== Rk ? Rk : rk[0]
    }
  },
  12899: (kk, Rk, jk) => {
    jk.d(Rk, {
      e: () => Dk,
      f: () => bk
    });
    var rk = jk(761),
      Yk = jk(933),
      Qk = jk(782),
      wk = jk(1356),
      Tk = jk(446),
      ck = jk(2604),
      yk = jk(3109),
      Uk = jk(2015),
      Ak = jk(1828),
      Ck = jk(1463),
      Ek = jk(12896),
      Gk = jk(2034),
      Lk = jk(2061);

    function Dk(kk, Rk) {
      const jk = !0 === Rk.debugResult.gameRefused,
        Qk = jk || Rk.code === rk.k.REQUEST_TO_MATCHMAKING ? (0, Ek.l)(Rk.message) : null;
      if (null !== Qk) return lk(kk, kk((0, Ek.t)(Qk)), kk(Ek.p[Qk])), !0;
      if (jk) return async function(kk) {
        const {
          gameNameWithVariation: Rk,
          lobbyName: jk,
          shownLobbyName: rk
        } = ck.gameBridge.latest("connectedGame"), Yk = "classic" === Rk && (0, Tk.y)(jk) ? rk : await (0, yk.h)(kk, Rk, jk);
        return "" !== Yk ? kk("general:cantJoinGame", {
          game: Yk
        }) : kk("general:cantJoinThisGame")
      }(kk).then((jk => {
        lk(kk, jk, Rk.message)
      })), !0;
      const {
        joinFailure: wk
      } = Rk.debugResult, Uk = "refused" === (null === wk || void 0 === wk ? void 0 : wk.at) ? wk.code : null;
      return Uk === Yk.c.reviewLobbyEmpty.code ? (lk(kk, kk("general:cantJoinThisGame"), Yk.c.reviewLobbyEmpty.text), !0) : Uk === Yk.c.schematicNotPublished.code ? (async function(kk, Rk) {
        const jk = Bk(),
          rk = await dk(jk);
        if (null === rk || rk.gamePublished || !await async function(kk) {
            const Rk = await Ck.userContextManager.getCurrentUserContext();
            return !Rk.playerHasRank("developer") || Rk.getPlayerName() === kk.owner.name
          }(rk)) return void lk(kk, kk("general:cantJoinThisGame"), Rk);
        await Ik(kk, "rocket-launch", kk("studio:gameNotPublishedTitle", {
          game: rk.name
        }), kk("studio:publishInStudio"), jk)
      }(kk, Rk.message), !0) : (Uk === Yk.c.schematicBanned.code || Uk === Yk.c.customGameTakenDown.code) && (dk(Bk()).then((Rk => {
        bk(kk, Rk)
      })), !0)
    }

    function bk(kk, Rk) {
      !0 !== (null === Rk || void 0 === Rk ? void 0 : Rk.takenDown) ? lk(kk, kk("general:cantJoinThisGame"), Yk.c.customGameTakenDown.text) : Ik(kk, "lock", kk("studio:gameTakenDownTitle", {
        game: Rk.name
      }), kk("studio:viewInStudio"), Rk.schematicId)
    }

    function Bk() {
      return (0, Qk.t)(ck.gameBridge.latest("connectedGame").gameNameWithVariation)
    }
    async function Ik(kk, Rk, jk, rk, Yk) {
      !0 === await Ak.NotificationProvider.showPromptPopup({
        icon: Rk,
        title: jk,
        confirmText: rk,
        cancelText: kk("general:cancel")
      }).getResult() && (0, Gk.navigatePreserveSearch)((0, Lk.n)((0, wk.c)(Yk), "manage"))
    }
    async function dk(kk) {
      try {
        return await Uk.d.getGame(await Ck.userContextManager.getCurrentUserContext(), kk, !0)
      } catch (Rk) {
        return (0, Uk.e)(Rk) || console.error(`Failed to get game ${kk}`, Rk), null
      }
    }

    function lk(kk, Rk, jk) {
      Ak.NotificationProvider.showPromptPopup({
        icon: "lock",
        title: Rk,
        subtitle: jk,
        confirmText: kk("general:ok"),
        cancelText: ""
      })
    }
  },
  12896: (kk, Rk, jk) => {
    jk.d(Rk, {
      e: () => Qk,
      f: () => ck,
      g: () => wk,
      k: () => Uk,
      l: () => Ak,
      p: () => Ek,
      t: () => Ck
    });
    var rk = jk(933),
      Yk = jk(7094);

    function Qk(kk) {
      return wk(kk) === rk.c.gameOrPluginOnPlayerAuthRejected.code
    }

    function wk(kk) {
      return "object" === typeof kk && null !== kk ? kk.code : void 0
    }
    const Tk = new Set([rk.c.failedConnectionArgs.code, rk.c.failedConnectionArgs2.code, rk.c.failedConnectionArgs4.code, rk.c.failedConnectionArgs5.code]);

    function ck(kk) {
      return "refused" === (null === kk || void 0 === kk ? void 0 : kk.at) && Tk.has(kk.code)
    }
    let yk = 0;

    function Uk() {
      return yk++, 1 === yk ? "general:joinNotVerified" : "general:joinNotVerifiedAgain"
    }

    function Ak(kk) {
      var Rk;
      return null !== (Rk = Object.keys(Yk.d).find((Rk => Yk.d[Rk] === kk))) && void 0 !== Rk ? Rk : null
    }

    function Ck(kk) {
      return "notWhitelisted" === kk ? "customLobby:cantJoinNotWhitelistedTitle" : "customLobby:cantJoinWorld"
    }
    const Ek = {
      private: "customLobby:cantJoinPrivate",
      notWhitelisted: "customLobby:cantJoinNotWhitelisted",
      banned: "customLobby:cantJoinBanned",
      adminLocked: "customLobby:cantJoinAdminLocked"
    }
  },
  13113: (kk, Rk, jk) => {
    jk.d(Rk, {
      c: () => Yk,
      f: () => rk
    });
    const rk = "skyblockSkills",
      Yk = "skills_test_gym"
  }
};
Object.freeze(modules);
for (const kk in modules) Object.freeze(modules[kk]);