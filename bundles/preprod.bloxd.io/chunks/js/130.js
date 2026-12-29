export const id = 130;
export const ids = [130, 150];
export const modules = {
  14095: (kk, ek, Ck) => {
    Ck.d(ek, {
      e: () => yk
    });
    var Xk = Ck(1579),
      Sk = Ck(1359),
      Tk = Ck(1363),
      wk = Ck.n(Tk),
      ik = Ck(62),
      Gk = Ck(2058),
      Vk = Ck(5607),
      Yk = Ck(1510),
      dk = Ck(4277),
      uk = Ck(2019),
      Kk = Ck(5535),
      Qk = Ck(5236),
      Jk = Ck(5670),
      Pk = Ck(1414),
      xk = Ck(1402);
    const ck = 15e3,
      Ak = 2500;

    function yk(kk) {
      var ek;
      let {
        eventName: Ck,
        inPlace: Tk = !1,
        children: yk
      } = kk;
      const {
        t: Rk
      } = (0, Yk.D)(), lk = Sk.g[Ck], [pk, nk] = (0, ik.useState)((() => Date.now() >= lk.endsAt.getTime())), [fk, Zk] = (0, ik.useState)("overall"), ak = function(kk, ek) {
        const {
          userContext: Ck,
          isUserContextUpdating: Xk
        } = (0, Pk.b)(), Sk = `${kk}:${ek}`, [Tk, wk] = (0, ik.useState)({
          requestKey: Sk,
          leaderboard: {
            status: "loading"
          }
        });
        return (0, ik.useEffect)((() => {
          if (Xk) return;
          let Tk, ik = !1;
          const Vk = async () => {
            if ("visible" === document.visibilityState) try {
              const Xk = await Gk.c.getGameEventLeaderboard(Ck, {
                event: kk,
                scope: ek
              });
              ik || wk({
                requestKey: Sk,
                leaderboard: {
                  status: "loaded",
                  leaderboard: Xk
                }
              })
            } catch {
              ik || wk((kk => kk.requestKey === Sk && "loaded" === kk.leaderboard.status ? kk : {
                requestKey: Sk,
                leaderboard: {
                  status: "unavailable"
                }
              }))
            }
            ik || (Tk = setTimeout(Vk, ck))
          };
          return Vk(), () => {
            ik = !0, clearTimeout(Tk)
          }
        }), [kk, ek, Sk, Ck, Xk]), Tk.requestKey === Sk ? Tk.leaderboard : {
          status: "loading"
        }
      }(Ck, fk), qk = function(kk) {
        const ek = (0, ik.useRef)(null),
          Ck = (0, ik.useRef)(0),
          Xk = (0, ik.useRef)(),
          [Sk, Tk] = (0, ik.useState)({});
        return (0, ik.useEffect)((() => {
          const Sk = null === kk || void 0 === kk ? void 0 : kk.entries;
          if (!Sk) return;
          const wk = new Map(Sk.map((kk => [kk.player.name, kk.value]))),
            ik = ek.current;
          if (ek.current = wk, null === ik) return;
          const Gk = {};
          for (const [kk, ek] of wk) {
            const Xk = ik.get(kk);
            void 0 !== Xk && ek > Xk && (Gk[kk] = {
              amount: ek - Xk,
              key: Ck.current++
            })
          }
          0 !== Object.keys(Gk).length && (Tk(Gk), clearTimeout(Xk.current), Xk.current = setTimeout((() => {
            Tk({})
          }), Ak))
        }), [kk]), (0, ik.useEffect)((() => () => {
          clearTimeout(Xk.current)
        }), []), Sk
      }("loaded" === ak.status ? ak.leaderboard : null), bk = function(kk) {
        const [ek, Ck] = (0, ik.useState)(null), Xk = "loaded" === kk.status ? kk.leaderboard.goalProgress : void 0;
        return (0, ik.useEffect)((() => {
          Xk && Ck(Xk)
        }), [Xk]), ek
      }(ak), rk = dk.g[`profileEffect_${lk.prizePack}`], Mk = rk ? null : (0, Vk.d)(lk.prizePack);
      if (pk) return null;
      const jk = "loaded" === ak.status ? ak.leaderboard : null,
        Lk = null !== (ek = null === jk || void 0 === jk ? void 0 : jk.entries) && void 0 !== ek ? ek : null,
        zk = null !== jk && void 0 !== jk && jk.own && null !== Lk && !Lk.some((kk => kk.isOwn)) ? jk.own : null;
      return (0, xk.jsx)("section", {
        className: wk()("GameEventPanel", "AnimFadeIn", {
          GameEventPanelInPlace: Tk
        }),
        children: (0, xk.jsxs)(Xk.e, {
          level: 3,
          size: "medium",
          className: "GameEventPanelCard",
          children: [(0, xk.jsxs)("div", {
            className: "GameEventPanelInfo",
            children: [(0, xk.jsxs)("div", {
              className: "GameEventPanelStatus",
              children: [(0, xk.jsxs)("span", {
                className: "GameEventPanelLive",
                children: [(0, xk.jsx)("span", {
                  className: "GameEventPanelLiveDot"
                }), Rk("gameEvents:live")]
              }), (0, xk.jsxs)("span", {
                className: "GameEventPanelEndsIn",
                children: [Rk("gameEvents:endsIn"), (0, xk.jsx)(Qk.e, {
                  toTime: lk.endsAt,
                  onReachEndOfCountdown: () => {
                    nk(!0)
                  }
                })]
              })]
            }), (0, xk.jsx)("h2", {
              className: "GameEventPanelTitle",
              children: Rk(lk.titleKey)
            }), lk.descriptionKey && (0, xk.jsx)("p", {
              className: "GameEventPanelDescription",
              children: Rk(lk.descriptionKey)
            }), (0, xk.jsxs)("div", {
              className: "GameEventPanelPrize",
              children: [(0, xk.jsxs)("div", {
                className: "GameEventPanelPrizeSummary",
                children: [(rk || Mk) && (0, xk.jsxs)("div", {
                  className: "GameEventPanelPrizePreview",
                  children: [rk && (0, xk.jsx)(rk, {}), Mk && (0, xk.jsx)("img", {
                    className: "GameEventPanelPrizeImage",
                    src: Mk,
                    alt: ""
                  })]
                }), (0, xk.jsxs)("div", {
                  className: "GameEventPanelPrizeText",
                  children: [(0, xk.jsx)("div", {
                    className: "GameEventPanelPrizeLabel",
                    children: Rk("gameEvents:prize")
                  }), (0, xk.jsx)("div", {
                    className: "GameEventPanelPrizeName",
                    children: Rk(lk.prizeNameKey)
                  })]
                })]
              }), (0, xk.jsx)(Uk, {
                event: lk,
                progress: bk
              })]
            })]
          }), (0, xk.jsxs)("div", {
            className: "GameEventPanelLeaderboard",
            children: [(0, xk.jsxs)("div", {
              className: "GameEventPanelLeaderboardHeader",
              children: [(0, xk.jsx)("h3", {
                className: "GameEventPanelLeaderboardTitle",
                children: Rk(lk.leaderboard.titleKey)
              }), (0, xk.jsx)(Jk.e, {
                ariaLabel: Rk("gameEvents:leaderboardScope"),
                options: Sk.e.map((kk => ({
                  value: kk,
                  label: Rk(`gameEvents:${kk}Scope`)
                }))),
                value: fk,
                onChange: Zk
              })]
            }), "loading" === ak.status && (0, xk.jsx)("div", {
              className: "GameEventPanelLeaderboardLoader AnimFadeIn",
              children: (0, xk.jsx)(uk.b, {})
            }), ("unavailable" === ak.status || "loaded" === ak.status && null === Lk) && (0, xk.jsx)("div", {
              className: "GameEventPanelLeaderboardMessage",
              children: Rk("gameEvents:leaderboardUnavailable")
            }), null !== Lk && 0 === Lk.length && (0, xk.jsx)("div", {
              className: "GameEventPanelLeaderboardMessage",
              children: Rk("friends" === fk ? "gameEvents:friendsLeaderboardEmpty" : "gameEvents:leaderboardEmpty")
            }), null !== Lk && Lk.length > 0 && (0, xk.jsx)("ol", {
              className: "GameEventPanelRows",
              children: Lk.map((kk => {
                const ek = qk[kk.player.name];
                return (0, xk.jsxs)("li", {
                  className: wk()("GameEventPanelRow", {
                    GameEventPanelRowOwn: kk.isOwn,
                    GameEventPanelRowTop: kk.rank <= 3
                  }),
                  children: [(0, xk.jsxs)("span", {
                    className: "GameEventPanelRank",
                    children: ["#", kk.rank]
                  }), (0, xk.jsx)("div", {
                    className: "GameEventPanelPlayer",
                    children: (0, xk.jsx)(Kk.g, {
                      playerSocialPreview: {
                        ...kk.player,
                        location: {
                          status: "offline"
                        }
                      },
                      showLocation: !1
                    })
                  }), void 0 !== ek && (0, xk.jsxs)("span", {
                    className: "GameEventPanelGain",
                    children: ["+", ek.amount.toLocaleString()]
                  }, ek.key), (0, xk.jsx)("span", {
                    className: "GameEventPanelScore",
                    children: kk.value.toLocaleString()
                  })]
                }, kk.player.name)
              }))
            }), zk && (0, xk.jsxs)("div", {
              className: "GameEventPanelRow GameEventPanelRowOwn GameEventPanelOwnRow",
              children: [(0, xk.jsxs)("span", {
                className: "GameEventPanelRank",
                children: ["#", zk.rank.toLocaleString()]
              }), (0, xk.jsx)("span", {
                className: "GameEventPanelPlayer",
                children: Rk("gameEvents:yourPlace")
              }), (0, xk.jsx)("span", {
                className: "GameEventPanelScore",
                children: zk.value.toLocaleString()
              })]
            })]
          }), yk]
        })
      })
    }

    function Uk(kk) {
      let {
        event: ek,
        progress: Ck
      } = kk;
      const {
        t: Xk
      } = (0, Yk.D)(), Sk = null !== Ck && ek.prizeGoals.some(((kk, ek) => Ck[ek] >= kk.target));
      let Tk = 1 === ek.prizeGoals.length ? "gameEvents:goalHeading" : "gameEvents:goalsHeading";
      return Sk && (Tk = "gameEvents:prizeEarned"), (0, xk.jsxs)("div", {
        className: "GameEventPanelGoals",
        children: [(0, xk.jsx)("div", {
          className: "GameEventPanelGoalsHeading",
          children: Xk(Tk)
        }), (0, xk.jsx)("div", {
          className: "GameEventPanelGoalRow",
          children: ek.prizeGoals.map(((kk, ek) => {
            const Sk = null === Ck ? null : Math.min(Ck[ek], kk.target);
            return (0, xk.jsxs)(ik.Fragment, {
              children: [ek > 0 && (0, xk.jsx)("div", {
                className: "GameEventPanelGoalsOr",
                children: Xk("gameEvents:goalsOr")
              }), (0, xk.jsxs)("div", {
                className: wk()("GameEventPanelGoal", {
                  GameEventPanelGoalDone: Sk === kk.target
                }),
                children: [(0, xk.jsx)("span", {
                  className: "GameEventPanelGoalLabel",
                  children: Xk(kk.labelKey)
                }), (0, xk.jsxs)("div", {
                  className: "GameEventPanelGoalBar",
                  children: [(0, xk.jsx)("div", {
                    className: "GameEventPanelGoalBarFill",
                    style: {
                      width: (null !== Sk && void 0 !== Sk ? Sk : 0) / kk.target * 100 + "%"
                    }
                  }), null !== Sk && (0, xk.jsxs)("span", {
                    className: "GameEventPanelGoalCount",
                    children: [Sk.toLocaleString(), " / ", kk.target.toLocaleString()]
                  })]
                })]
              })]
            }, kk.board)
          }))
        })]
      })
    }
  },
  14087: (kk, ek, Ck) => {
    Ck.r(ek), Ck.d(ek, {
      default: () => fC
    });
    var Xk = Ck(1579),
      Sk = Ck(447),
      Tk = Ck(5812),
      wk = Ck(5784),
      ik = Ck(5825),
      Gk = Ck(7178),
      Vk = Ck(1510),
      Yk = Ck(34),
      dk = Ck(2501),
      uk = Ck(1884),
      Kk = Ck(2007),
      Qk = Ck(1363),
      Jk = Ck.n(Qk),
      Pk = Ck(2391),
      xk = Ck(62),
      ck = Ck(83),
      Ak = Ck(3272),
      yk = Ck(132),
      Uk = Ck(2204),
      Rk = Ck(1414),
      lk = Ck(6745),
      pk = Ck(7735),
      nk = Ck(5236),
      fk = Ck(2721),
      Zk = Ck(7151),
      ak = Ck(14095),
      qk = Ck(2106),
      bk = Ck(2167),
      rk = Ck(1347),
      Mk = Ck(1175),
      jk = Ck(1252),
      Lk = Ck(7146),
      zk = Ck(1402);

    function hk(kk) {
      let {
        gameNameWithVariation: ek
      } = kk;
      const Ck = (0, qk.z)(ek),
        [Xk, Sk] = (0, xk.useState)(null);
      if ((0, xk.useEffect)((() => {
          if (!Ck) return;
          let kk = !0;
          return Promise.all([(0, bk.f)(Ck), (0, Mk.g)()]).then((ek => {
            let [Ck] = ek;
            kk && Sk(Ck)
          })).catch((kk => {
            console.error(`Failed to load the page copy for ${Ck.name}`, kk)
          })), () => {
            kk = !1
          }
        }), [Ck]), !Ck || !Xk || Xk.name !== Ck.name) return null;
      const Tk = (0, bk.e)(Xk),
        wk = new Set((0, rk.d)((0, jk.o)()).map((kk => (0, qk.q)(kk)))),
        ik = Xk.similarGames.filter((kk => wk.has((0, qk.q)(kk))));
      return (0, zk.jsx)("div", {
        className: "GamePageContent",
        children: (0, zk.jsxs)("div", {
          className: "GamePageContentColumns",
          children: [(0, zk.jsxs)("section", {
            className: "GamePageContentSection",
            children: [(0, zk.jsx)("h2", {
              children: Tk.whatIs
            }), Xk.whatIs.map((kk => (0, zk.jsx)("p", {
              children: kk
            }, kk)))]
          }), (0, zk.jsxs)("section", {
            className: "GamePageContentSection",
            children: [(0, zk.jsx)("h2", {
              children: Tk.howToPlay
            }), Xk.howToPlay.map((kk => (0, zk.jsx)("p", {
              children: kk
            }, kk)))]
          }), (0, zk.jsxs)("section", {
            className: "GamePageContentSection",
            children: [(0, zk.jsx)("h2", {
              children: Tk.features
            }), (0, zk.jsx)("ul", {
              children: Xk.features.map((kk => (0, zk.jsx)("li", {
                children: kk
              }, kk)))
            })]
          }), (0, zk.jsxs)("aside", {
            className: "GamePageContentSection",
            children: [(0, zk.jsx)("h2", {
              children: Tk.tips
            }), (0, zk.jsx)("ul", {
              children: Xk.tips.map((kk => (0, zk.jsx)("li", {
                children: kk
              }, kk)))
            })]
          }), (0, zk.jsxs)("section", {
            className: "GamePageContentSection GamePageContentFaq",
            children: [(0, zk.jsx)("h2", {
              children: Tk.faq
            }), Xk.faq.map((kk => {
              let {
                question: ek,
                answer: Ck
              } = kk;
              return (0, zk.jsxs)("div", {
                className: "GamePageContentFaqItem",
                children: [(0, zk.jsx)("h3", {
                  children: ek
                }), (0, zk.jsx)("p", {
                  children: Ck
                })]
              }, ek)
            }))]
          }), ik.length > 0 && (0, zk.jsxs)("nav", {
            className: "GamePageContentSection GamePageContentSimilarGamesSection",
            children: [(0, zk.jsx)("h2", {
              children: Tk.similarGames
            }), (0, zk.jsx)("ul", {
              className: "GamePageContentSimilarGames",
              children: ik.map((kk => (0, zk.jsx)("li", {
                children: (0, zk.jsx)(Lk.g, {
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
    const Dk = 3,
      Ek = [{
        name: "DIRT",
        mmr: 0,
        color: "#815846",
        icon: "Dirt",
        divisions: 3
      }, {
        name: "GRASS",
        mmr: 1700,
        color: "#68A14D",
        icon: "Grass Block",
        divisions: 3
      }, {
        name: "WOOD",
        mmr: 1900,
        color: "#A37845",
        icon: "Wood Sword",
        divisions: 3
      }, {
        name: "STONE",
        mmr: 2100,
        color: "#928E8E",
        icon: "Stone",
        divisions: 3
      }, {
        name: "IRON",
        mmr: 2300,
        color: "#FBFEFE",
        icon: "Iron Bar",
        divisions: 3
      }, {
        name: "GOLD",
        mmr: 2600,
        color: "#FCEC32",
        icon: "Gold Bar",
        divisions: 3
      }, {
        name: "DIAMOND",
        mmr: 3e3,
        color: "#3FEFC9",
        icon: "Diamond",
        divisions: 3
      }, {
        name: "MOONSTONE",
        mmr: 3500,
        color: "#E0E1FF",
        icon: "Moonstone",
        divisions: 3
      }, {
        name: "MAGMA GOLEM",
        mmr: 4e3,
        color: "#ED7012",
        icon: "Magma Golem Head"
      }, {
        name: "DRAUGR KNIGHT",
        mmr: 4500,
        color: "#352F4A",
        icon: "Draugr Knight Head"
      }],
      sk = ["I", "II", "III", "IV", "V", "VI", "VII", "VIII", "IX", "X"];

    function Ik() {
      const kk = [...arguments.length > 0 && void 0 !== arguments[0] ? arguments[0] : Ek].sort(((kk, ek) => kk.mmr - ek.mmr)),
        ek = [];
      for (let Tk = 0; Tk < kk.length; Tk++) {
        var Ck, Xk, Sk;
        const wk = null !== (Ck = kk[Tk].divisions) && void 0 !== Ck ? Ck : 1,
          ik = kk[Tk].mmr,
          Gk = null !== (Xk = null === (Sk = kk[Tk + 1]) || void 0 === Sk ? void 0 : Sk.mmr) && void 0 !== Xk ? Xk : 1 / 0;
        for (let Ck = 0; Ck < wk; Ck++) ek.push({
          name: 1 === wk ? kk[Tk].name : `${kk[Tk].name} ${sk[Ck]}`,
          shorthand: 1 === wk ? "" : sk[Ck],
          color: kk[Tk].color,
          icon: kk[Tk].icon,
          min: 1 === wk ? ik : Math.round(ik + (Gk - ik) * Ck / wk),
          max: 1 === wk ? Gk : Math.round(ik + (Gk - ik) * (Ck + 1) / wk)
        })
      }
      return ek
    }

    function tk() {
      let kk = arguments.length > 0 && void 0 !== arguments[0] ? arguments[0] : Ik();
      const ek = [];
      for (const Ck of kk) {
        const kk = "" === Ck.shorthand ? Ck.name : Ck.name.slice(0, -(Ck.shorthand.length + 1)),
          Xk = ek[ek.length - 1];
        (null === Xk || void 0 === Xk ? void 0 : Xk.name) === kk ? Xk.tiers.push(Ck) : ek.push({
          name: kk,
          tiers: [Ck]
        })
      }
      return ek.map((kk => {
        let {
          name: ek,
          tiers: Ck
        } = kk;
        const {
          color: Xk,
          icon: Sk,
          min: Tk
        } = Ck[0];
        return {
          name: ek,
          color: Xk,
          icon: Sk,
          min: Tk,
          max: Ck[Ck.length - 1].max,
          divisions: Ck.length > 1 ? Ck : []
        }
      }))
    }
    var Wk = Ck(156);
    Ik();
    const Hk = "bedwars",
      vk = ["4v4", "1v1"];
    var mk = Ck(1522),
      Ok = Ck(1420);
    var gk = Ck(1917),
      Nk = Ck(10953),
      Bk = Ck(14102),
      Fk = Ck(8071),
      ke = Ck(8090),
      ee = Ck(8096),
      Ce = Ck(14104),
      Xe = Ck(14106),
      Se = Ck(14114),
      oe = Ck(10267),
      Te = Ck(10272),
      we = Ck(10281),
      ie = Ck(14116);
    const Ge = {
        "Wood Sword": Ck(14123),
        "Iron Bar": we,
        "Gold Bar": Te,
        Diamond: oe,
        Moonstone: ie,
        "Magma Golem Head": Se,
        "Draugr Knight Head": Xe
      },
      Ve = {
        Dirt: {
          top: Fk,
          left: Fk,
          right: Fk,
          itemType: "CubeBlock"
        },
        "Grass Block": {
          top: ee,
          left: ke,
          right: ke,
          itemType: "CubeBlock"
        },
        Stone: {
          top: Ce,
          left: Ce,
          right: Ce,
          itemType: "CubeBlock"
        }
      },
      Ye = 96,
      de = 5,
      ue = new Map;
    const Ke = Ek[Ek.length - 1].name;

    function Qe(kk) {
      let {
        icon: ek
      } = kk;
      return Object.hasOwn(Ve, ek) ? (0, zk.jsx)(Je, {
        icon: ek
      }, ek) : (0, zk.jsx)(Pe, {
        url: Ge[ek]
      })
    }

    function Je(kk) {
      let {
        icon: ek
      } = kk;
      const [Ck, Xk] = (0, xk.useState)(null), [Sk, Tk] = (0, xk.useState)(!1);
      return (0, xk.useEffect)((() => {
        let kk = !0;
        return function(kk) {
          let ek = ue.get(kk);
          return void 0 === ek && (ek = (0, Bk.e)().then((ek => {
            let {
              drawBlockIcon: Ck
            } = ek;
            return Ck(kk, Ye, de, (() => Ve[kk]))
          })).then((kk => kk.toDataURL())), ue.set(kk, ek), ek.catch((() => {
            ue.delete(kk)
          }))), ek
        }(ek).then((ek => {
          kk && Xk(ek)
        }), (Ck => {
          console.error(`Failed to draw the ranked tier icon ${ek}`, Ck), kk && Tk(!0)
        })), () => {
          kk = !1
        }
      }), [ek]), (0, zk.jsx)(Pe, {
        url: null !== Ck && void 0 !== Ck ? Ck : Sk ? Ve[ek].left : void 0,
        smooth: null !== Ck
      })
    }

    function Pe(kk) {
      let {
        url: ek,
        smooth: Ck = !1
      } = kk;
      return (0, zk.jsx)("span", {
        className: Jk()("RankedTierIcon", {
          RankedTierIconSmooth: Ck
        }),
        style: void 0 === ek ? void 0 : {
          backgroundImage: `url("${ek}")`
        },
        "aria-hidden": "true"
      })
    }

    function xe(kk) {
      let {
        name: ek,
        color: Ck
      } = kk;
      const Xk = ek === Ke;
      return (0, zk.jsx)("span", {
        className: Jk()("RankedTierName", {
          RankedTierNameTop: Xk
        }),
        style: Xk ? void 0 : {
          color: (0, Nk.g)(Ck)
        },
        children: ek
      })
    }
    var ce = Ck(1874),
      Ae = Ck(1618);

    function ye(kk) {
      let {
        min: ek,
        max: Ck
      } = kk;
      return Ck === 1 / 0 ? `${ek}+` : `${ek}\u2013${Ck-1}`
    }

    function Ue() {
      const {
        t: kk
      } = (0, Vk.D)();
      return (0, zk.jsxs)(zk.Fragment, {
        children: [(0, zk.jsx)(Ae.c, {
          children: kk("homePage:rankGuide")
        }), (0, zk.jsx)("div", {
          className: "RankGuideScroller",
          children: (0, zk.jsxs)("table", {
            className: "RankGuide",
            children: [(0, zk.jsx)("thead", {
              children: (0, zk.jsxs)("tr", {
                children: [(0, zk.jsx)("th", {
                  scope: "col",
                  children: kk("homePage:rankGuideRank")
                }), (0, zk.jsx)("th", {
                  scope: "col",
                  children: kk("homePage:rankGuideMmr")
                })]
              })
            }), (0, zk.jsx)("tbody", {
              children: tk().reverse().map((kk => (0, zk.jsxs)("tr", {
                children: [(0, zk.jsx)("th", {
                  scope: "row",
                  children: (0, zk.jsxs)("div", {
                    className: "RankGuideRank",
                    children: [(0, zk.jsx)(Qe, {
                      icon: kk.icon
                    }), (0, zk.jsx)(xe, {
                      name: kk.name,
                      color: kk.color
                    })]
                  })
                }), (0, zk.jsxs)("td", {
                  children: [(0, zk.jsx)("div", {
                    className: "RankGuideRange",
                    children: ye(kk)
                  }), kk.divisions.length > 0 && (0, zk.jsx)("div", {
                    className: "RankGuideDivisions",
                    children: kk.divisions.map((kk => {
                      let {
                        shorthand: ek,
                        min: Ck
                      } = kk;
                      return (0, zk.jsxs)("span", {
                        children: [ek, " ", Ck]
                      }, ek)
                    }))
                  })]
                })]
              }, kk.name)))
            })]
          })
        })]
      })
    }
    let Re = !1;

    function le() {
      if (Re) return;
      Re = !0;
      ce.NotificationProvider.showCustomPopup({
        body: (0, zk.jsx)(Ue, {}),
        middleScreenPopupClassName: "RankGuidePopup"
      }).getResult().then((() => {
        Re = !1
      }))
    }
    const pe = Ik();

    function ne(kk) {
      return `rankedStandingLines:${kk}`
    }

    function fe(kk, ek) {
      try {
        localStorage.setItem(ne(kk), String(ek))
      } catch {}
    }

    function Ze(kk) {
      var ek;
      let {
        standing: Ck
      } = kk;
      const {
        t: Xk
      } = (0, Vk.D)(), Sk = pe.find((kk => {
        let {
          name: ek
        } = kk;
        return ek === Ck.tierName
      }));
      return (0, zk.jsxs)("span", {
        className: "RankedStanding",
        children: [(0, zk.jsx)(gk.c, {
          name: "pc" === Ck.inputClass ? "desktop" : "mobile-screen-button",
          className: "RankedStandingDevice"
        }), (0, zk.jsx)("span", {
          className: "RankedStandingDeviceName",
          children: "pc" === Ck.inputClass ? Xk("homePage:rankedOnPc") : Xk("homePage:rankedOnPhone")
        }), Sk && (0, zk.jsx)(Qe, {
          icon: Sk.icon
        }), null !== Ck.tierName && null !== Ck.tierColor ? (0, zk.jsx)(xe, {
          name: Ck.tierName,
          color: Ck.tierColor
        }) : (0, zk.jsx)("span", {
          children: Xk("homePage:rankedUnranked")
        }), (0, zk.jsx)("span", {
          className: "RankedStandingMmr",
          children: null !== (ek = Ck.mmr) && void 0 !== ek ? ek : `${Math.min(Ck.gamesPlayed,Dk)}/${Dk}`
        })]
      })
    }

    function ae(kk) {
      let {
        gameNameWithVariation: ek
      } = kk;
      const {
        t: Ck
      } = (0, Vk.D)(), {
        userContext: Xk,
        isUserContextUpdating: Sk
      } = (0, Rk.b)(), Tk = (0, Wk.Db)(ek), wk = (0, Wk.Kb)(ek) === Hk && function(kk) {
        return vk.includes(kk)
      }(Tk), [ik, Gk] = (0, xk.useState)(null), Yk = `${Xk.getPlayerName()}|${ek}`;
      (0, xk.useEffect)((() => {
        let kk = !0;
        return wk && !Sk && async function(kk, ek) {
          try {
            const Ck = await (0, Ok.postJsonWithMetricsCookiesAndJsonResponse)(`${mk.clientSideServerUrls.indexUrl}/index/ranked/standing`, {
              variation: ek
            }, {
              retries: 1
            }, kk.getMetricsCookies());
            return Array.isArray(null === Ck || void 0 === Ck ? void 0 : Ck.standings) ? Ck.standings : null
          } catch (Ck) {
            return console.error("Failed to fetch ranked standing:", Ck), null
          }
        }(Xk, Tk).then((Ck => {
          kk && null !== Ck && (Gk({
            key: Yk,
            standings: Ck
          }), 0 === Ck.length && fe(ek, 0))
        })), () => {
          kk = !1
        }
      }), [wk, Sk, Xk, Tk, Yk, ek]);
      const dk = (null === ik || void 0 === ik ? void 0 : ik.key) === Yk ? ik.standings : null,
        uk = (0, xk.useRef)(null);
      if ((0, xk.useLayoutEffect)((() => {
          uk.current && fe(ek, function(kk) {
            const [ek, Ck] = kk.querySelectorAll(".RankedStanding");
            return void 0 !== Ck && Ck.offsetTop > ek.offsetTop ? 2 : 1
          }(uk.current))
        }), [dk, ek]), !wk) return null;
      if (null === dk) {
        const kk = function(kk) {
          try {
            const ek = Number(localStorage.getItem(ne(kk)));
            return Number.isInteger(ek) && ek >= 0 && ek <= 2 ? ek : 0
          } catch {
            return 0
          }
        }(ek);
        return 0 === kk ? null : (0, zk.jsx)("div", {
          className: "RankedStandings",
          style: {
            "--ranked-standing-lines": kk
          }
        })
      }
      return 0 === dk.length ? null : (0, zk.jsxs)("button", {
        ref: uk,
        type: "button",
        className: "RankedStandings",
        "aria-haspopup": "dialog",
        onClick: le,
        children: [(0, zk.jsx)("span", {
          className: "RankedStandingsLabel",
          children: Ck("homePage:rankGuide")
        }), dk.map((kk => (0, zk.jsx)(Ze, {
          standing: kk
        }, kk.inputClass)))]
      })
    }
    var qe = Ck(7963),
      be = Ck(116),
      re = Ck(2058),
      Me = Ck(7897),
      je = Ck(2326),
      Le = Ck(2092),
      ze = Ck(2079),
      he = Ck(2199),
      De = Ck(1378),
      Ee = Ck(3242),
      se = Ck(5535),
      Ie = Ck(753),
      te = Ck(149),
      We = Ck(1340),
      He = Ck(2102),
      ve = Ck(1211),
      me = Ck(1209),
      Oe = Ck(21),
      ge = Ck(5001),
      Ne = Ck(1334),
      Be = Ck(135),
      Fe = Ck(4988),
      kC = Ck(745),
      eC = Ck(10419),
      CC = Ck(3168),
      XC = Ck(2019);

    function SC(kk) {
      let {
        preview: ek,
        isBroken: Ck
      } = kk;
      const Xk = null === ek ? null : (0, wk.g)(ek, "small"),
        Sk = (0, Tk.e)(null !== Xk && void 0 !== Xk ? Xk : wk.q);
      return null === ek ? (0, zk.jsx)("div", {
        className: Jk()("FeaturedGamesPopupSlotThumbnail FeaturedGamesPopupSlotThumbnailEmpty", {
          FeaturedGamesPopupSlotThumbnailBroken: Ck
        }),
        children: (0, zk.jsx)(gk.c, {
          name: Ck ? "triangle-exclamation" : "star"
        })
      }) : (0, zk.jsx)("div", {
        className: Jk()("FeaturedGamesPopupSlotThumbnail", Gk.j),
        style: (0, Gk.h)(Sk),
        role: "img",
        "aria-label": ek.name,
        children: (0, zk.jsx)(Gk.d, {
          image: Sk
        })
      })
    }

    function oC(kk) {
      let {
        schematicId: ek,
        gameName: Ck
      } = kk;
      const {
        userContext: Xk
      } = (0, Rk.b)(), Tk = (0, CC.b)(), [wk, ik] = (0, xk.useState)(null), [Gk, Vk] = (0, xk.useState)(null), [Yk, dk] = (0, xk.useState)(!1), uk = (0, xk.useCallback)((() => {
        Vk(null), re.c.getFeaturedGames(Xk).then((kk => {
          Tk.current && ik(kk.slots)
        })).catch((kk => {
          console.error("Failed to get featured games", kk), Tk.current && Vk("Failed to load featured games")
        }))
      }), [Xk, Tk]);
      (0, xk.useEffect)((() => {
        uk()
      }), [uk]);
      const Qk = (kk, ek) => {
        Yk || (dk(!0), re.c.setFeaturedGame(Xk, kk, ek).then((() => {
          Tk.current && uk()
        })).catch((kk => {
          console.error("Failed to set featured game", kk), Tk.current && Vk("Failed to update the featured slot")
        })).finally((() => {
          Tk.current && dk(!1)
        })))
      };
      return (0, zk.jsxs)("div", {
        className: "FeaturedGamesPopupBody",
        children: [(0, zk.jsx)(Ae.c, {
          role: "heading",
          "aria-level": 1,
          children: "Featured Games"
        }), !wk && !Gk && (0, zk.jsx)("div", {
          className: "FeaturedGamesPopupLoader",
          children: (0, zk.jsx)(XC.b, {})
        }), Gk && (0, zk.jsx)("div", {
          className: "FeaturedGamesPopupError",
          children: Gk
        }), wk && (0, zk.jsxs)(zk.Fragment, {
          children: [(0, zk.jsx)("div", {
            className: "FeaturedGamesPopupSlots",
            children: wk.map((kk => {
              const Ck = kk.schematicId === ek,
                Xk = null === kk.schematicId,
                {
                  categoryGroup: Tk
                } = Sk.Y[kk.slotId];
              return (0, zk.jsxs)("div", {
                className: "FeaturedGamesPopupSlot",
                children: [(0, zk.jsx)(SC, {
                  preview: kk.preview,
                  isBroken: !Xk
                }), (0, zk.jsxs)("div", {
                  className: "FeaturedGamesPopupSlotText",
                  children: [(0, zk.jsxs)("div", {
                    className: "FeaturedGamesPopupSlotLabel",
                    children: [(0, Sk.Eb)(Tk), " \xb7 position", " ", (0, Sk.Z)(kk.slotId, Sk.lc) + 1, " of", " ", (0, Sk.hc)(Tk, Sk.lc)]
                  }), Xk && (0, zk.jsx)("div", {
                    className: "FeaturedGamesPopupSlotEmpty",
                    children: "Empty"
                  }), !Xk && null !== kk.preview && (0, zk.jsx)("div", {
                    className: "FeaturedGamesPopupSlotGame",
                    children: kk.preview.name
                  }), !Xk && null === kk.preview && (0, zk.jsxs)("div", {
                    className: "FeaturedGamesPopupSlotMissing",
                    children: [(0, zk.jsx)(gk.c, {
                      name: "triangle-exclamation"
                    }), " Pinned game is no longer published"]
                  })]
                }), (0, zk.jsxs)("div", {
                  className: "FeaturedGamesPopupSlotActions",
                  children: [Xk && (0, zk.jsxs)(Kk.n, {
                    className: "FeaturedGamesPopupSlotButton",
                    onClick: () => {
                      Qk(kk.slotId, ek)
                    },
                    disabled: Yk,
                    children: [(0, zk.jsx)(gk.c, {
                      name: "star"
                    }), " Feature here"]
                  }), !Xk && !Ck && (0, zk.jsxs)(Kk._, {
                    className: "FeaturedGamesPopupSlotButton",
                    onClick: () => {
                      Qk(kk.slotId, ek)
                    },
                    disabled: Yk,
                    children: [(0, zk.jsx)(gk.c, {
                      name: "star"
                    }), " Replace"]
                  }), !Xk && (0, zk.jsxs)(Kk.S, {
                    className: "FeaturedGamesPopupSlotButton",
                    onClick: () => {
                      Qk(kk.slotId, null)
                    },
                    disabled: Yk,
                    children: [(0, zk.jsx)(gk.c, {
                      name: "xmark"
                    }), " Clear"]
                  })]
                })]
              }, kk.slotId)
            }))
          }), (0, zk.jsx)("p", {
            className: "FeaturedGamesPopupHint",
            children: "A game leaves its slot once it ranks higher on its own."
          })]
        })]
      })
    }
    var TC = Ck(7958),
      wC = Ck(7762);
    const iC = 8,
      GC = 12;

    function VC(kk) {
      let {
        customLobbies: ek,
        favouriteLobbies: Ck,
        toggleLikeLobby: Xk,
        showReport: Sk
      } = kk;
      const [Tk, wk] = (0, xk.useState)(iC);
      return (0, xk.useEffect)((() => {
        if (Tk >= ek.length) return;
        let kk = !0;
        return (0, Mk.g)().then((() => {
          kk && wk(Tk + GC)
        })), () => {
          kk = !1
        }
      }), [Tk, ek.length]), (0, zk.jsx)(zk.Fragment, {
        children: ek.slice(0, Tk).map((kk => (0, zk.jsx)(wC.c, {
          customLobby: kk,
          favouriteLobbies: Ck,
          toggleLikeLobby: Xk,
          showReport: Sk
        }, kk.name)))
      })
    }
    var YC = Ck(7765),
      dC = Ck(7782),
      uC = Ck(7755),
      KC = Ck(2229),
      QC = Ck(7929),
      JC = Ck(3270),
      PC = Ck(1322),
      xC = Ck(2261);
    var cC = Ck(13891);
    var AC = Ck(139);
    const yC = {
      skyblock: [Ck(14127).b]
    };
    var UC = Ck(435);
    const RC = {
      listedVariations: null,
      backgroundImage: wk.q,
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

    function lC(kk, ek) {
      const Ck = Be.h[kk.schematicId];
      return {
        listedVariations: [],
        backgroundImage: (0, wk.g)(kk, "large"),
        badges: (0, dk.filterBadges)(null === Ck || void 0 === Ck ? void 0 : Ck.badges),
        category: kk.gameCategory,
        title: void 0 !== (null === Ck || void 0 === Ck ? void 0 : Ck.title) ? ek(Ck.title) : kk.name,
        variationTitle: null,
        description: void 0 !== (null === Ck || void 0 === Ck ? void 0 : Ck.description) ? ek(Ck.description) : kk.description,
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

    function pC(kk) {
      var ek, Ck, Xk;
      return null !== (ek = null !== (Ck = (0, AC.j)() ? function(kk) {
        for (const [ek, Ck] of Object.entries(yC)) {
          const Xk = [ek, ...Ck.map((kk => (0, Wk.Hb)(ek, kk)))];
          if (Xk.includes(kk)) return Xk
        }
        return null
      }(kk) : null) && void 0 !== Ck ? Ck : null === (Xk = Be.b[kk]) || void 0 === Xk ? void 0 : Xk.listedVariations) && void 0 !== ek ? ek : null
    }
    const nC = (0, Fe.d)() ? (0, xk.lazy)((() => Promise.all([Ck.e(319), Ck.e(314), Ck.e(317), Ck.e(321), Ck.e(298)]).then((() => Ck(45120))))) : null;

    function fC() {
      const {
        gameNameWithVariation: kk
      } = (0, Le.F)();
      if ((0, xk.useEffect)(KC.s, []), kk && (0, Ie.s)(kk)) return (0, zk.jsx)(ZC, {
        urlId: kk
      }, kk);
      const ek = kk && (0, te.k)(kk) ? kk : "firstParty";
      return (0, zk.jsx)(qC, {}, ek)
    }

    function ZC(kk) {
      let {
        urlId: ek
      } = kk;
      const {
        t: Ck
      } = (0, Vk.D)(), {
        userContext: Xk,
        isUserContextUpdating: Sk
      } = (0, Rk.b)(), Tk = (0, xk.useMemo)((() => (0, je.j)(ek)), [ek]);
      (0, xk.useMemo)((() => {
        if (null === Tk) return;
        const kk = Ok.userContextManager.peekCurrentUserContext();
        (null !== kk ? re.c.getGame(kk, Tk.schematicId) : Ok.userContextManager.getCurrentUserContext().then((kk => re.c.getGame(kk, Tk.schematicId)))).catch((kk => {
          null === (0, re.i)(kk) && console.error(`Failed to get the custom game ${Tk.schematicId}`, kk), (0, je.g)(ek)
        }))
      }), [Tk, ek]);
      const [wk, ik] = (0, xk.useState)(null), Gk = (0, Me.e)();
      (0, xk.useEffect)((() => {
        if (null !== Tk || Sk) return;
        let kk = !0;
        return re.c.getGameByUrlId(Xk, ek).then((Xk => {
          kk && (Xk.takenDown ? aC(Ck, Xk) : ik({
            urlId: ek,
            game: Xk
          }))
        })).catch((Xk => {
          const Sk = null !== (0, re.i)(Xk);
          Sk || console.error(`Failed to find the custom game with urlId ${ek}`, Xk), kk && (Sk ? aC(Ck, null) : (0, ze.navigateToHomePage)())
        })), () => {
          kk = !1
        }
      }), [ek, Tk, Sk, Xk, Ck]);
      const Yk = null !== Tk && void 0 !== Tk ? Tk : (null === wk || void 0 === wk ? void 0 : wk.urlId) === ek ? wk.game : null;
      return null !== Yk && Gk ? (0, zk.jsx)(qC, {
        gameNameWithVariation: (0, te.y)(Yk.schematicId),
        knownCustomGame: Yk
      }, Yk.schematicId) : (0, zk.jsx)(qe.d, {})
    }

    function aC(kk, ek) {
      (0, ze.navigateToHomePage)(), (0, cC.g)(kk, ek)
    }

    function qC(kk) {
      var ek, Ck, ik, Qk, bk, rk, Mk, jk;
      let {
        gameNameWithVariation: Lk,
        knownCustomGame: Dk = null
      } = kk;
      const {
        t: Ek
      } = (0, Vk.D)();
      (0, ge.d)();
      const sk = (0, ge.h)(),
        {
          userContext: Ik,
          isUserContextUpdating: tk
        } = (0, Rk.b)(),
        Hk = (0, uC.h)(),
        vk = (0, ze.useNavigatePreserveSearch)(),
        mk = (0, Le.F)(),
        Ok = (0, xk.useMemo)((() => Lk ? {
          gameNameWithVariation: Lk
        } : mk), [Lk, mk]),
        Nk = (0, ve.m)(Ok),
        Bk = (0, xk.useMemo)((() => {
          const kk = function(kk) {
            var ek, Ck;
            const Xk = pC(kk);
            if (!Xk || 0 === Xk.length || Xk.includes(kk)) return kk;
            const Sk = Yk.f.getItem((0, Ak.m)(kk));
            return Sk && Xk.includes(Sk) ? Sk : null !== (ek = null === (Ck = Be.b[kk]) || void 0 === Ck ? void 0 : Ck.defaultListedVariation) && void 0 !== ek ? ek : Xk[0]
          }(Nk.gameNameWithVariation);
          return kk === Nk.gameNameWithVariation ? Nk : {
            ...Nk,
            gameNameWithVariation: kk
          }
        }), [Nk]);
      (0, xk.useEffect)((() => {
        const kk = Nk.gameNameWithVariation;
        Bk.gameNameWithVariation !== kk && kk !== (0, Wk.Kb)(kk) && vk((0, qk.r)(Bk.gameNameWithVariation), {
          replace: !0
        })
      }), [Bk.gameNameWithVariation, Nk.gameNameWithVariation, vk]);
      const Fk = (0, JC.j)({
        kind: "play",
        gameNameWithVariation: Bk.gameNameWithVariation,
        lobbyName: null
      });
      var ke;
      ke = Nk.gameNameWithVariation, (0, xk.useEffect)((() => {
        if (!PC.f.has(ke)) return xC.e.setViewingGame(ke), () => {
          xC.e.setViewingGame(null)
        }
      }), [ke]);
      const [ee, Ce] = (0, xk.useState)(""), Xe = xk.useRef(null), [Se, oe] = (0, xk.useState)(), Te = (0, te.k)(Bk.gameNameWithVariation), we = (0, xk.useMemo)((() => Te ? null : function(kk, ek, Ck) {
        var Xk, Sk;
        const Tk = Be.b[kk];
        return (0, UC.L)(Tk) ? null : {
          listedVariations: pC(kk),
          backgroundImage: (0, wk.l)(kk, (0, wk.c)(Tk)),
          badges: (0, dk.filterBadges)(Tk.badges),
          category: Tk.type,
          title: Ck(Tk.title),
          variationTitle: Tk.variationTitle ? Ck(Tk.variationTitle) : null,
          description: Ck(Tk.description),
          ownerSocialPreviewWithoutLocation: null,
          ccu: null !== ek ? null !== (Xk = ek[kk]) && void 0 !== Xk ? Xk : 0 : null,
          favourites: null,
          isFavourite: null,
          useRejoinLastLobbyButton: Tk.useRejoinLastLobbyButton,
          showWorldsInsteadOfCustomLobbies: Tk.showWorldsInsteadOfCustomLobbies,
          canCreateCustomLobbies: null === (Sk = Tk.canCreateCustomLobbies) || void 0 === Sk || Sk,
          countdownInformation: (0, Ak.l)(kk)
        }
      }(Bk.gameNameWithVariation, sk, Ek)), [Te, Bk.gameNameWithVariation, sk, Ek]), [ie, Ge] = (0, xk.useState)(!1), [Ve, Ye] = (0, xk.useState)(null), [de, ue] = (0, xk.useState)((() => Dk ? lC(Dk, Ek) : RC)), Ke = null !== we && void 0 !== we ? we : de, [Qe] = (0, xk.useState)(Ke === RC), Je = (0, Tk.e)(Ke.backgroundImage, {
        keepPrevious: !0,
        decode: !0
      }), {
        recentlyPlayedPublicLobbies: Pe,
        recentlyPlayedCustomLobbies: xe
      } = (0, xk.useMemo)((() => function(kk, ek, Ck, Xk) {
        var Sk;
        const Tk = kk => {
            const Ck = (0, te.u)(kk),
              Xk = ek.find((ek => "custom" === ek.type ? ek.schematicId === Ck : ek.gameNameWithVariation === kk));
            return Xk ? [...Xk.recentLobbies] : []
          },
          wk = (0, dk.getRecentGameNameWithVariationLobbiesKey)(kk),
          ik = null !== (Sk = Yk.f.getItem(wk)) && void 0 !== Sk ? Sk : [],
          Gk = [...Tk(kk), ...ik],
          Vk = [];
        for (const Yk of Gk)(0, kC.B)(Yk) && !Vk.includes(Yk) && Vk.push(Yk);
        let uk = Gk;
        if (Ck) {
          const kk = Tk("classic_worlds"),
            ek = Gk.filter((ek => !kk.includes(ek)));
          uk = [...kk, ...ek]
        }
        const Kk = [],
          Qk = !1 === Xk ? [] : uk;
        for (const Yk of Qk)(0, kC.B)(Yk) || Kk.includes(Yk) || Kk.push(Yk);
        return {
          recentlyPlayedPublicLobbies: Vk,
          recentlyPlayedCustomLobbies: Kk
        }
      }(Bk.gameNameWithVariation, Hk, Ke.showWorldsInsteadOfCustomLobbies, Ke.canCreateCustomLobbies)), [Bk.gameNameWithVariation, Hk, Ke.showWorldsInsteadOfCustomLobbies, Ke.canCreateCustomLobbies]), [Ae, ye] = (0, xk.useState)(!0), [Ue, Re] = (0, xk.useState)([]), [le, pe] = (0, xk.useState)(null), [ne, fe] = (0, xk.useState)("explore"), Ze = (0, xk.useRef)(!1), qe = (0, xk.useCallback)((kk => {
        (0, ck.unstable_batchedUpdates)((() => {
          oe(kk), ue((ek => ({
            ...lC(kk, Ek),
            isFavourite: ek.isFavourite
          })))
        }))
      }), [Ek]);
      (0, xk.useEffect)((() => {
        null === Oe.b.get("gameEntrySource") && (0, Oe.n)("gameInformationPageDirect")
      }), []);
      const Me = (0, xk.useRef)(null);
      (0, xk.useEffect)((() => {
        const kk = kk => {
            Me.current = kk.target instanceof Element ? kk.target.closest("a, button") : null
          },
          ek = kk => {
            "Tab" === kk.key && (Me.current = null)
          };
        return document.addEventListener("pointerdown", kk, !0), document.addEventListener("keydown", ek, !0), () => {
          document.removeEventListener("pointerdown", kk, !0), document.removeEventListener("keydown", ek, !0)
        }
      }), []), (0, lk.d)("Enter", (kk => {
        const ek = kk.target instanceof Element ? kk.target : null;
        if (kk.defaultPrevented || null !== ek && void 0 !== ek && ek.closest("input, textarea, select")) return;
        const Ck = null === ek || void 0 === ek ? void 0 : ek.closest("a, button");
        Ck && Ck !== Me.current || (kk.preventDefault(), AC())
      })), (0, pk.c)(ze.navigateToHomePage);
      const je = Pe.length > 0 || xe.length > 0,
        De = Pe[0],
        Ie = Fk.asksLeader || !Ke.useRejoinLastLobbyButton || 0 === Pe.length,
        Fe = Te && null === Ke.ownerSocialPreviewWithoutLocation,
        CC = Ik.getPlayerName() === (null === Se || void 0 === Se || null === (ek = Se.owner) || void 0 === ek ? void 0 : ek.name),
        XC = Ik.playerHasRank("developer") || Ik.playerHasRank("admin") && CC ? (0, We.c)(Bk.gameNameWithVariation, !0) : null,
        SC = null !== (Ck = null === (ik = Ke.badges.find((kk => "event" === kk.type))) || void 0 === ik ? void 0 : ik.event) && void 0 !== Ck ? Ck : null,
        iC = Ie ? Kk.i : Kk.d,
        GC = function(kk, ek, Ck, Xk) {
          const Sk = void 0 === ek || Ck ? null : Xk("homePage:rejoinLobbyNumber", {
            number: ek
          });
          return kk.length > 0 ? {
            target: kk,
            label: Xk("general:join"),
            reserveLabel: Sk
          } : {
            target: ek,
            label: null !== Sk && void 0 !== Sk ? Sk : Xk("general:join"),
            reserveLabel: null
          }
        }(ee, De, !Ie, Ek),
        KC = (0, zk.jsx)(uk.g, {
          tooltipInner: (0, zk.jsx)("div", {
            children: Ek("homePage:quickPlayInfo")
          }),
          hoverOnly: !0,
          children: (0, zk.jsx)(iC, {
            className: "GameInformationButton",
            padDefaultFocus: Ie,
            disabled: Fk.requested,
            onClick: () => {
              AC()
            },
            children: (0, zk.jsxs)("div", {
              className: "GameInformationButtonInner",
              children: [Ie && !Fk.requested && (0, zk.jsxs)(zk.Fragment, {
                children: [(0, zk.jsx)(gk.c, {
                  name: "play"
                }), " "]
              }), (0, JC.b)(Ek, Fk, "homePage:quickPlay")]
            })
          })
        });
      (0, xk.useEffect)((() => {
        if (!Te || tk) return;
        let kk = !0;
        const ek = (0, te.u)(Bk.gameNameWithVariation);
        return re.c.getGame(Ik, ek).then((ek => {
          kk && (ek.takenDown ? Ye({
            ownGame: ek
          }) : qe(ek))
        })).catch((ek => {
          const Ck = null !== (0, re.i)(ek);
          Ck || console.error("Failed to get Custom Game information", ek), kk && (Ck ? Ye({
            ownGame: null
          }) : (0, ze.navigateToHomePage)())
        })), re.c.getFavouriteGames(Ik).then((Ck => {
          kk && ue((kk => ({
            ...kk,
            isFavourite: Ck.includes(ek)
          })))
        })).catch((ek => {
          console.error("Failed to get favourite games", ek), kk && Ge(!0)
        })), () => {
          kk = !1
        }
      }), [Te, tk, Bk.gameNameWithVariation, qe, Ik]), (0, xk.useEffect)((() => {
        null !== Ve && aC(Ek, Ve.ownGame)
      }), [Ve, Ek]);
      const cC = !Te && null === we;

      function AC(kk) {
        (0, JC.g)(Bk.gameNameWithVariation, null !== kk && void 0 !== kk ? kk : null, "game_page", void 0 !== kk) || function(kk) {
          (0, QC.d)();
          const ek = void 0 === kk ? (0, me.k)() : null;
          vk(null !== ek && void 0 !== ek ? ek : (0, yk.d)(Bk.gameNameWithVariation, kk))
        }(kk)
      }(0, xk.useEffect)((() => {
        cC && (0, ze.navigateToHomePage)()
      }), [cC]), (0, xk.useEffect)((() => {
        if (!1 === Ke.canCreateCustomLobbies) return;
        let kk = !0;
        return null !== Ke.showWorldsInsteadOfCustomLobbies && !1 === tk && (ye(!0), re.c.getFavouriteLobbies(Ik).then((kk => {
          pe(kk)
        })), re.c.getOpenCustomLobbies(Ik, {
          gameNameWithVariation: Ke.showWorldsInsteadOfCustomLobbies ? "classic" : Bk.gameNameWithVariation,
          onlyOwnedLobbies: "owned" === ne,
          onlyFavouriteLobbies: "favourite" === ne
        }).then((ek => {
          kk && (0, ck.unstable_batchedUpdates)((() => {
            Re(ek), ye(!1)
          }))
        })).catch((ek => {
          console.error("Failed to get open custom lobbies", ek), kk && ye(!1)
        }))), () => {
          kk = !1
        }
      }), [tk, Bk, ne, Ke.showWorldsInsteadOfCustomLobbies, Ke.canCreateCustomLobbies, Ik]);
      const yC = (0, xk.useCallback)((async kk => {
          try {
            if (!le) return;
            le.includes(kk) ? (re.c.unfavouriteLobby(Ik, kk), pe(le.filter((ek => ek !== kk)))) : (re.c.favouriteLobby(Ik, kk).catch((kk => {
              console.error("Failed to favourite lobby", kk)
            })), pe([...le, kk]))
          } catch (ek) {
            console.error("Failed to like lobby", ek)
          }
        }), [Ik, le]),
        fC = (null === Se || void 0 === Se ? void 0 : Se.schematicId) === (0, te.u)(Nk.gameNameWithVariation) ? Se : null,
        ZC = fC && (0, qk.A)(Nk.gameNameWithVariation, (kk => Ek(kk)), fC);
      (0, he.g)(fC && (0, qk.r)(Nk.gameNameWithVariation, fC));
      const qC = be.featureFlags.canUseCustomLobbies && !0 === Ke.canCreateCustomLobbies;
      (0, xk.useEffect)((() => {
        qC && (0, Ee.k)()
      }), [qC]);
      const rC = (0, zk.jsx)("div", {
        className: "GameInformationPageContentAnchor",
        children: (0, zk.jsx)(hk, {
          gameNameWithVariation: Bk.gameNameWithVariation
        })
      });
      return (0, zk.jsx)(zk.Fragment, {
        children: (0, zk.jsxs)("article", {
          className: Jk()("GameInformation", {
            GameInformationFadeIn: Qe,
            GameInformationReleaseCountdown: "releaseCountdown" === (null === (Qk = Ke.countdownInformation) || void 0 === Qk ? void 0 : Qk.type)
          }),
          children: [ZC && (0, zk.jsx)(Uk.e, {
            meta: ZC
          }), (0, zk.jsxs)("div", {
            className: "GameInformationInner",
            children: [(0, zk.jsxs)("div", {
              className: "GameInformationTop",
              children: [(0, zk.jsxs)("div", {
                className: "GameInformationTopBackgroundContainer",
                children: [(0, zk.jsx)("div", {
                  className: "GameInformationTopBackgroundColor"
                }), (0, zk.jsx)("div", {
                  className: Jk()("GameInformationTopBackgroundImage", Gk.j),
                  style: (0, Gk.h)(Je),
                  children: (0, zk.jsx)(Gk.d, {
                    image: Je
                  })
                })]
              }), (0, zk.jsxs)("div", {
                className: "GameInformationTopLeft",
                children: [(0, zk.jsx)(TC.c, {
                  gamePage: !0
                }), (0, zk.jsxs)("div", {
                  className: "GameInformationTopLeftBody",
                  children: [(0, zk.jsxs)("div", {
                    className: "GameInformationHeader",
                    children: [(0, zk.jsxs)("div", {
                      className: Jk()("GameInformationHeaderTagList", {
                        GameInformationHeaderTagListPending: Fe
                      }),
                      children: [Ke.badges.map((kk => (0, zk.jsx)(Xk.e, {
                        level: 3,
                        surface: "page",
                        className: `GameInformationHeaderTag AnimFadeInScaleUp ${kk.type}`,
                        children: (0, zk.jsx)(Zk.c, {
                          badge: kk
                        })
                      }, kk.type))), Te && (0, zk.jsx)(Xk.e, {
                        level: 3,
                        surface: "page",
                        className: "GameInformationHeaderTag playerCrafted AnimFadeInScaleUp",
                        children: (0, zk.jsx)(fk.c, {
                          text: (0, Sk.wb)({
                            type: "playerCrafted"
                          })
                        })
                      }), Ke.category && (0, zk.jsx)(Xk.e, {
                        level: 3,
                        surface: "page",
                        className: "GameInformationHeaderTag CustomGameCategory AnimFadeInScaleUp",
                        children: (0, zk.jsx)(fk.c, {
                          text: [{
                            str: (0, Sk.zb)(Ke.category).toUpperCase()
                          }]
                        })
                      }), null !== Ke.ccu && (0, zk.jsxs)(Xk.e, {
                        level: 3,
                        surface: "raised",
                        className: "CustomGameChip CustomGameChipCcu AnimFadeIn",
                        children: [(0, zk.jsx)(gk.c, {
                          name: "user"
                        }), (0, kC.K)(Ke.ccu), " online"]
                      }), null !== Ke.ownerSocialPreviewWithoutLocation && (0, zk.jsxs)(Xk.e, {
                        level: 3,
                        surface: "raised",
                        className: "CustomGameChip CustomGameChipOwner AnimFadeIn",
                        children: [(0, zk.jsx)("span", {
                          children: "Made by"
                        }), (0, zk.jsx)(se.g, {
                          playerSocialPreview: {
                            ...Ke.ownerSocialPreviewWithoutLocation,
                            location: {
                              status: "offline"
                            }
                          },
                          showLocation: !1,
                          linkToProfile: !0
                        })]
                      }), Fe && (0, zk.jsxs)(Xk.e, {
                        level: 3,
                        surface: "raised",
                        className: "CustomGameChip CustomGameChipOwner",
                        children: [(0, zk.jsx)("span", {
                          children: "Made by"
                        }), (0, zk.jsx)("div", {
                          className: "CustomGameChipOwnerPlaceholder"
                        })]
                      }), null !== Ke.favourites && (null !== Ke.isFavourite || Te && !ie) && (0, zk.jsx)(Kk.w, {
                        onClick: () => {
                          ! function() {
                            if (!0 !== Ze.current && (Ze.current = !0, null !== Ke.isFavourite)) {
                              const kk = (0, te.u)(Bk.gameNameWithVariation);
                              let ek;
                              Ke.isFavourite ? (ek = -1, re.c.unfavouriteGame(Ik, kk).catch((kk => {
                                console.error("Failed to get unfavourite game", kk)
                              })).finally((() => {
                                Ze.current = !1
                              }))) : (ek = 1, re.c.favouriteGame(Ik, kk).catch((kk => {
                                console.error("Failed to get favourite game", kk)
                              })).finally((() => {
                                Ze.current = !1
                              }))), ue((kk => ({
                                ...kk,
                                isFavourite: !kk.isFavourite
                              }))), ue((kk => ({
                                ...kk,
                                favourites: kk.favourites + ek
                              })))
                            }
                          }()
                        },
                        isLiked: null !== (bk = Ke.isFavourite) && void 0 !== bk && bk,
                        disabled: null === Ke.isFavourite,
                        className: Jk()("CustomGameChip AnimFadeIn", {
                          CustomGameChipPending: null === Ke.isFavourite
                        })
                      }, null === Ke.isFavourite ? "pending" : "known"), Te && !Fe && be.featureFlags.useSocialFeatures && !CC && (0, zk.jsx)(YC.c, {
                        targetType: "customGame",
                        targetId: (0, te.u)(Bk.gameNameWithVariation),
                        className: "CustomGameChip AnimFadeIn"
                      }), XC && (Te || (0, Ne.i)(XC)) && (0, zk.jsxs)(Kk.i, {
                        className: "CustomGameChip AnimFadeIn",
                        onClick: () => {
                          vk((0, He.s)(XC))
                        },
                        children: [(0, zk.jsx)(gk.c, {
                          name: "star-christmas"
                        }), " ", Ek("studio:viewInStudio")]
                      }), Te && Ik.playerHasRank("developer") && (0, zk.jsxs)(Kk.d, {
                        className: "CustomGameChip AnimFadeIn",
                        onClick: () => {
                          (0, eC.d)({
                            schematicId: (0, te.u)(Bk.gameNameWithVariation),
                            canOverride: !0
                          })
                        },
                        children: [(0, zk.jsx)(gk.c, {
                          name: "circle-info"
                        }), " Approval Info"]
                      }), Te && Ik.playerHasRank("developer") && (0, zk.jsxs)(Kk.d, {
                        className: "CustomGameChip AnimFadeIn",
                        onClick: () => {
                          ce.NotificationProvider.showCustomPopup({
                            body: () => (0, zk.jsx)(oC, {
                              schematicId: (0, te.u)(Bk.gameNameWithVariation),
                              gameName: Ke.title
                            }),
                            middleScreenPopupClassName: "FeaturedGamesPopup",
                            onClose: () => {},
                            unlockPointerKey: "featuredGamesPopup"
                          })
                        },
                        children: [(0, zk.jsx)(gk.c, {
                          name: "star"
                        }), " Featured Games"]
                      }), "updateCountdown" === (null === (rk = Ke.countdownInformation) || void 0 === rk ? void 0 : rk.type) && (0, zk.jsxs)(Xk.e, {
                        level: 3,
                        className: "CustomGameChip GameChipUpdateCountdown AnimFadeIn",
                        children: [(0, zk.jsxs)("div", {
                          className: "GameChipUpdateCountdownTop",
                          children: ["Update in ", (0, zk.jsx)(nk.e, {
                            toTime: Ke.countdownInformation.countdownToTime
                          })]
                        }), (0, zk.jsx)("div", {
                          className: "GameChipUpdateCountdownBottom",
                          children: Ke.countdownInformation.previewText
                        })]
                      })]
                    }, Fe ? "pending" : "shown"), (0, zk.jsxs)("header", {
                      className: "GameInformationTitle",
                      children: [(0, zk.jsx)("div", {
                        className: "GameInformationTitleAndChips",
                        children: (0, zk.jsxs)("h1", {
                          className: "GameInformationTitleText FullyFancyText",
                          children: [Ke.title, " ", Ke.variationTitle && (null === (Mk = Be.b[Bk.gameNameWithVariation]) || void 0 === Mk ? void 0 : Mk.variationThumbnailUseBigRatio) && (0, zk.jsx)("span", {
                            className: "GameInformationTitleVariation",
                            children: Ke.variationTitle
                          })]
                        })
                      }), Ke.listedVariations && Ke.listedVariations.length > 1 && (0, zk.jsx)("div", {
                        className: Jk()("GameInformationVariationList", {
                          GameInformationVariationListBig: null === (jk = Be.b[Bk.gameNameWithVariation]) || void 0 === jk ? void 0 : jk.variationThumbnailUseBigRatio
                        }),
                        children: Ke.listedVariations.map((kk => {
                          var ek, Ck;
                          return (0, zk.jsxs)(bC, {
                            variation: kk,
                            isSelected: Bk.gameNameWithVariation === kk,
                            children: [null !== sk && (0, zk.jsx)("div", {
                              className: "GameInformationVariationCCU AnimFadeIn",
                              children: (0, zk.jsxs)("div", {
                                className: "GameInformationVariationCCUInner",
                                children: [(0, zk.jsx)(gk.c, {
                                  name: "user"
                                }), " ", (0, kC.K)(null !== (ek = sk[kk]) && void 0 !== ek ? ek : 0)]
                              })
                            }), (0, zk.jsx)("div", {
                              className: "GameInformationVariationTitle SmallTextBold",
                              children: Ek(null !== (Ck = Be.b[kk].variationTitle) && void 0 !== Ck ? Ck : Be.b[kk].title)
                            }), (0, zk.jsx)("div", {
                              className: "ThumbnailBadgesContainer",
                              children: (0, dk.filterBadges)(Be.b[kk].badges).map((kk => (0, zk.jsx)("div", {
                                className: "ThumbnailBadgeContainer " + kk.type,
                                children: (0, zk.jsx)("div", {
                                  className: "ThumbnailBadgeMain",
                                  children: (0, zk.jsx)(Zk.c, {
                                    badge: kk
                                  })
                                })
                              }, kk.type)))
                            })]
                          }, kk)
                        }))
                      })]
                    }), Ke.description && (0, zk.jsx)("p", {
                      className: "GameInformationDescription",
                      children: Ke.description
                    })]
                  }), !Te && (0, zk.jsx)(ae, {
                    gameNameWithVariation: Bk.gameNameWithVariation
                  }), (0, zk.jsxs)("div", {
                    className: "GameInformationButtonRows",
                    children: [(0, zk.jsxs)("div", {
                      className: "GameInformationButtonRow GameInformationButtonRowPrimary",
                      children: [!Ie && (0, zk.jsx)(uk.g, {
                        tooltipInner: (0, zk.jsx)("div", {
                          children: Ek("homePage:rejoinLobbyNumberInfo")
                        }),
                        hoverOnly: !0,
                        children: (0, zk.jsx)(Kk.i, {
                          className: "GameInformationButton",
                          padDefaultFocus: !0,
                          onClick: () => {
                            AC(De)
                          },
                          children: (0, zk.jsxs)("div", {
                            className: "GameInformationButtonInner",
                            children: [(0, zk.jsx)(gk.c, {
                              name: "play"
                            }), " ", Ek("homePage:rejoinLobbyNumber", {
                              number: De
                            })]
                          })
                        })
                      }), Ie && KC]
                    }), (0, zk.jsxs)("div", {
                      className: "GameInformationButtonRow GameInformationButtonRowSecondary",
                      children: [!Ie && KC, (0, zk.jsxs)("div", {
                        className: "JoinLobbyContainer",
                        children: [(0, zk.jsx)(gk.c, {
                          name: "magnifying-glass",
                          className: "JoinLobbyInputIcon"
                        }), (0, zk.jsx)(Pk.c, {
                          className: "JoinLobbyInput",
                          placeholderText: Ek("homePage:lobbyName"),
                          maxLength: kC.G,
                          domRef: Xe,
                          onValueChange: kk => {
                            kk = (0, kC.db)(kk), Ce(kk)
                          },
                          onEnter: () => {
                            AC(GC.target)
                          }
                        }), (0, zk.jsx)(Kk.d, {
                          className: "JoinLobbyButton",
                          onClick: () => {
                            AC(GC.target)
                          },
                          children: (0, zk.jsxs)("span", {
                            className: "JoinLobbyButtonLabels",
                            children: [(0, zk.jsx)("span", {
                              children: GC.label
                            }), null !== GC.reserveLabel && (0, zk.jsx)("span", {
                              className: "JoinLobbyButtonLabelReserve",
                              "aria-hidden": "true",
                              children: GC.reserveLabel
                            })]
                          })
                        })]
                      })]
                    }), (0, zk.jsxs)("section", {
                      className: Jk()("LobbyCollection RecentLobbyCollection", {
                        LobbyCollectionHidden: !je
                      }),
                      children: [(0, zk.jsx)("div", {
                        className: "LobbyCollectionHeader RecentLobbyCollectionHeader",
                        children: (0, zk.jsxs)("div", {
                          className: "LobbyCollectionTitle",
                          children: [(0, zk.jsx)(gk.c, {
                            name: "clock-rotate-left"
                          }), je && (0, zk.jsx)("h2", {
                            className: "VisuallyHidden",
                            children: Ek("homePage:recentlyPlayedLobbies")
                          })]
                        })
                      }), (0, zk.jsx)(dC.b, {
                        lobbyGroups: [Pe, xe],
                        onLobbyClick: kk => {
                          AC(kk)
                        },
                        keyPrefix: Bk.gameNameWithVariation
                      })]
                    })]
                  })]
                })]
              }), null !== SC && (0, zk.jsx)(ak.e, {
                eventName: SC,
                children: nC && !Te && (0, zk.jsx)(xk.Suspense, {
                  fallback: null,
                  children: (0, zk.jsx)(nC, {
                    gameNameWithVariation: Bk.gameNameWithVariation,
                    inEventPanel: !0
                  })
                })
              }), Ke.description && (0, zk.jsx)("p", {
                className: "GameInformationDescription GameInformationDescriptionBelow",
                children: Ke.description
              }), nC && null === SC && !Te && (0, zk.jsx)(xk.Suspense, {
                fallback: null,
                children: (0, zk.jsx)(nC, {
                  gameNameWithVariation: Bk.gameNameWithVariation,
                  inEventPanel: !1
                })
              })]
            }), qC && (0, zk.jsx)("div", {
              className: "GameInformationBottom",
              children: (0, zk.jsxs)("section", {
                className: "LobbyCollection",
                children: [(0, zk.jsxs)("div", {
                  className: Jk()("LobbyCollectionHeader", {
                    SandboxWorldsLobbyCollectionHeader: !0 === Ke.showWorldsInsteadOfCustomLobbies
                  }),
                  children: [!0 === Ke.showWorldsInsteadOfCustomLobbies && (0, zk.jsxs)("h2", {
                    className: "LobbyCollectionTitle",
                    children: [(0, zk.jsx)(gk.c, {
                      name: "planet-ringed",
                      kit: "duotone"
                    }), (0, zk.jsxs)("div", {
                      className: "LobbyCollectionTitleText",
                      children: [(0, zk.jsx)("div", {
                        className: "LobbyCollectionTitleTextBackground"
                      }), Ek("game:worlds")]
                    })]
                  }), !1 === Ke.showWorldsInsteadOfCustomLobbies && (0, zk.jsxs)("h2", {
                    className: "LobbyCollectionTitle",
                    children: [(0, zk.jsx)(gk.c, {
                      name: "joystick"
                    }), (0, zk.jsxs)("div", {
                      className: "LobbyCollectionTitleText",
                      children: [(0, zk.jsx)("div", {
                        className: "LobbyCollectionTitleTextBackground"
                      }), Ek("homePage:customLobbies")]
                    })]
                  }), (0, zk.jsx)(Kk._, {
                    onClick: () => {
                      fe("explore")
                    },
                    active: "explore" === ne,
                    children: Ek("general:explore")
                  }), (0, zk.jsx)(Kk._, {
                    onClick: () => {
                      fe("favourite")
                    },
                    active: "favourite" === ne,
                    children: Ek("homePage:favouriteLobbies")
                  }), (0, zk.jsx)(Kk._, {
                    onClick: () => {
                      fe("owned")
                    },
                    active: "owned" === ne,
                    children: Ek("homePage:ownedLobbies")
                  })]
                }), (0, zk.jsxs)("div", {
                  className: "CustomLobbyList",
                  children: [(0, zk.jsxs)("div", {
                    className: "CustomLobbyListInner",
                    children: [(0, zk.jsx)(wC.b, {
                      label: "Create",
                      gameNameWithVariation: Bk.gameNameWithVariation,
                      onClick: () => {
                        (0, Ee.g)(Bk.gameNameWithVariation)
                      }
                    }), !0 === Ae && (0, zk.jsx)(wC.d, {}), !1 === Ae && (0, zk.jsx)(VC, {
                      customLobbies: Ue,
                      favouriteLobbies: le,
                      toggleLikeLobby: yC,
                      showReport: be.featureFlags.useSocialFeatures && "owned" !== ne
                    })]
                  }), rC]
                })]
              })
            })]
          }), !qC && rC]
        })
      })
    }

    function bC(kk) {
      let {
        variation: ek,
        isSelected: Ck,
        children: Sk
      } = kk;
      const Vk = Be.b[ek],
        dk = (0, wk.l)(ek, (0, wk.n)(Vk)),
        uk = (0, Tk.e)(dk),
        Kk = (0, ik.f)([(0, wk.h)(ek, (0, wk.c)(Vk))]);
      return (0, zk.jsxs)(Xk.e, {
        as: ze.LinkPreserveSearch,
        level: 3,
        surface: "raised",
        to: (0, qk.r)(ek),
        replace: !0,
        className: Jk()("GameInformationVariation", Gk.j, {
          SelectedGameInformationVariation: Ck
        }),
        onClick: kk => {
          if (!(0, De.c)(kk)) return;
          const Ck = (0, Ak.m)(ek);
          Yk.f.setItem(Ck, ek)
        },
        onMouseEnter: Kk.start,
        onMouseLeave: Kk.cancel,
        onFocus: Kk.start,
        onBlur: Kk.cancel,
        style: null !== uk.src ? {
          "--variation-art": `url(${uk.src})`
        } : void 0,
        children: [(0, zk.jsx)(Gk.d, {
          image: uk
        }), Sk]
      })
    }
  },
  10953: (kk, ek, Ck) => {
    Ck.d(ek, {
      c: () => Gk,
      g: () => Vk
    });
    var Xk = Ck(8639);
    const Sk = "#35436e",
      Tk = 3,
      wk = "#35436e",
      ik = 4.5;

    function Gk(kk) {
      return Yk(kk, Sk, Tk)
    }

    function Vk(kk) {
      return Yk(kk, wk, ik)
    }

    function Yk(kk, ek, Ck) {
      const Sk = dk((0, Xk.b)(ek)),
        Tk = kk => {
          return ek = dk(kk), Xk = Sk, (Math.max(ek, Xk) + .05) / (Math.min(ek, Xk) + .05) >= Ck;
          var ek, Xk
        },
        wk = (0, Xk.b)(kk);
      if (Tk(wk)) return kk;
      for (let ik = 5; ik < 100; ik += 5) {
        const kk = (0, Xk.b)((0, Xk.e)(wk.map((kk => kk + (255 - kk) * ik / 100))));
        if (Tk(kk)) return (0, Xk.e)(kk)
      }
      return "#ffffff"
    }

    function dk(kk) {
      const [ek, Ck, Xk] = kk.map((kk => {
        const ek = kk / 255;
        return ek <= .03928 ? ek / 12.92 : ((ek + .055) / 1.055) ** 2.4
      }));
      return .2126 * ek + .7152 * Ck + .0722 * Xk
    }
  },
  10419: (kk, ek, Ck) => {
    Ck.d(ek, {
      d: () => Ak
    });
    var Xk = Ck(62),
      Sk = Ck(2007),
      Tk = Ck(2058),
      wk = Ck(3168),
      ik = Ck(1414),
      Gk = Ck(2019),
      Vk = Ck(1884),
      Yk = Ck(1917),
      dk = Ck(1363),
      uk = Ck.n(dk),
      Kk = Ck(10407),
      Qk = Ck(1402);

    function Jk(kk) {
      let {
        info: ek,
        className: Ck
      } = kk;
      const {
        statusText: Xk,
        rowText: Sk
      } = (0, Kk.f)();
      return (0, Qk.jsxs)("div", {
        className: uk()("GameApprovalInfoDetails", Ck),
        children: [(0, Qk.jsxs)("div", {
          className: uk()("GameApprovalInfoSummary", ek.overallPassed ? "Passed" : "Failed"),
          children: [(0, Qk.jsx)(Yk.c, {
            name: ek.overallPassed ? "circle-check" : "circle-xmark"
          }), (0, Qk.jsx)("span", {
            children: Xk(ek.status)
          })]
        }), ek.rows.length > 0 && (0, Qk.jsx)("div", {
          className: "GameApprovalInfoRows",
          children: ek.rows.map((kk => {
            const {
              label: ek,
              value: Ck
            } = Sk(kk);
            return (0, Qk.jsxs)("div", {
              className: uk()("GameApprovalInfoRow", kk.passed ? "Passed" : "Failed"),
              children: [(0, Qk.jsx)(Yk.c, {
                name: kk.passed ? "check" : "xmark"
              }), (0, Qk.jsxs)("div", {
                className: "GameApprovalInfoRowText",
                children: [(0, Qk.jsx)("div", {
                  className: "GameApprovalInfoRowLabel",
                  children: ek
                }), null !== Ck && (0, Qk.jsx)("div", {
                  className: "GameApprovalInfoRowValue",
                  children: Ck
                })]
              })]
            }, kk.kind)
          }))
        })]
      })
    }
    var Pk = Ck(1510),
      xk = Ck(1874),
      ck = Ck(1618);

    function Ak(kk) {
      xk.NotificationProvider.showCustomPopup({
        body: () => (0, Qk.jsx)(yk, {
          ...kk
        }),
        middleScreenPopupClassName: "ApprovalInfoPopup",
        onClose: () => {},
        unlockPointerKey: "approvalInfoPopup"
      })
    }

    function yk(kk) {
      let {
        schematicId: ek,
        canOverride: Ck,
        onApprovalChanged: dk
      } = kk;
      const {
        t: uk
      } = (0, Pk.D)(), {
        userContext: Kk
      } = (0, ik.b)(), xk = (0, wk.b)(), [Ak, yk] = (0, Xk.useState)(null), [Uk, Rk] = (0, Xk.useState)(null), [lk, pk] = (0, Xk.useState)(!1), nk = (0, Xk.useCallback)((() => {
        Rk(null), Tk.c.getGameApprovalInfo(Kk, ek).then((kk => {
          xk.current && yk(kk)
        })).catch((kk => {
          console.error("Failed to get game approval info", kk), xk.current && Rk(uk("studio:approvalLoadFailed"))
        }))
      }), [Kk, ek, xk, uk]);
      (0, Xk.useEffect)((() => {
        nk()
      }), [nk]);
      const fk = kk => {
        lk || (pk(!0), Tk.c.setGameApproval(Kk, ek, kk).then((() => {
          null === dk || void 0 === dk || dk(), xk.current && nk()
        })).catch((kk => {
          console.error("Failed to set game approval", kk)
        })).finally((() => {
          xk.current && pk(!1)
        })))
      };
      return (0, Qk.jsxs)("div", {
        className: "ApprovalInfoPopupBody",
        children: [(0, Qk.jsx)(ck.c, {
          role: "heading",
          "aria-level": 1,
          children: uk("studio:approvalTitle")
        }), !Ak && !Uk && (0, Qk.jsx)("div", {
          className: "ApprovalInfoPopupLoader",
          children: (0, Qk.jsx)(Gk.b, {})
        }), Uk && (0, Qk.jsx)("div", {
          className: "ApprovalInfoPopupError",
          children: Uk
        }), Ak && (0, Qk.jsxs)(Qk.Fragment, {
          children: [(0, Qk.jsx)(Jk, {
            info: Ak
          }), Ck && (0, Qk.jsxs)("div", {
            className: "ApprovalInfoPopupActions",
            children: [!0 !== Ak.manualOverride && (0, Qk.jsx)(Vk.g, {
              tooltipInner: (0, Qk.jsx)("div", {
                children: uk("studio:approvalApproveTooltip")
              }),
              children: (0, Qk.jsxs)(Sk.i, {
                className: "ApprovalInfoPopupActionButton",
                onClick: () => {
                  fk(!0)
                },
                disabled: lk,
                children: [(0, Qk.jsx)(Yk.c, {
                  name: "check"
                }), " ", uk("studio:approvalApprove")]
              })
            }), !1 !== Ak.manualOverride && (0, Qk.jsx)(Vk.g, {
              tooltipInner: (0, Qk.jsx)("div", {
                children: uk("studio:approvalDenyTooltip")
              }),
              children: (0, Qk.jsxs)(Sk.S, {
                className: "ApprovalInfoPopupActionButton",
                onClick: () => {
                  fk(!1)
                },
                disabled: lk,
                children: [(0, Qk.jsx)(Yk.c, {
                  name: "xmark"
                }), " ", uk("studio:approvalDeny")]
              })
            }), null !== Ak.manualOverride && (0, Qk.jsx)(Vk.g, {
              tooltipInner: (0, Qk.jsx)("div", {
                children: uk("studio:approvalClearOverrideTooltip")
              }),
              children: (0, Qk.jsxs)(Sk.d, {
                className: "ApprovalInfoPopupActionButton",
                onClick: () => {
                  fk(null)
                },
                disabled: lk,
                children: [(0, Qk.jsx)(Yk.c, {
                  name: "arrows-rotate"
                }), " ", uk("studio:approvalClearOverride")]
              })
            })]
          })]
        })]
      })
    }
  },
  10407: (kk, ek, Ck) => {
    Ck.d(ek, {
      e: () => ik,
      f: () => wk
    });
    var Xk = Ck(156),
      Sk = Ck(1510);
    const Tk = {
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
        selectedLanguage: ek
      } = (0, Sk.D)();
      return {
        statusText: ek => kk(Tk[ek]),
        rowText: Ck => {
          const Tk = (kk, Ck) => (0, Xk.X)((0, Sk.r)(ek.code, kk), 0, Ck),
            wk = (ek, Ck) => null === Ck ? ek : kk("studio:approvalWithMinDays", {
              value: ek,
              days: Ck
            }),
            ik = ek => {
              let {
                state: Ck,
                sinceMs: Sk,
                minDays: ik
              } = ek;
              switch (Ck) {
                case "none":
                  return kk("studio:approvalNoBanOrMute");
                case "ended":
                  return wk(Tk("studio:approvalSinceUnbannedLabel", Sk), ik);
                case "running":
                  return wk(kk("studio:approvalBannedOrMutedNow", {
                    time: (0, Xk.db)(-Sk)
                  }), ik);
                case "permanent":
                  return kk("studio:approvalPermanentlyBannedOrMuted")
              }
            };
          switch (Ck.kind) {
            case "ownerAccountAge": {
              const ek = Ck.ownerIsLoggedIn ? "studio:approvalAccountAgeLoggedIn" : "studio:approvalAccountAgeNotLoggedIn";
              return {
                label: kk("studio:approvalAccountAgeLabel"),
                value: wk(kk(ek, {
                  age: Tk(ek, Ck.accountAgeMs)
                }), Ck.minAccountAgeDays)
              }
            }
            case "sinceUnbannedOrUnmuted":
              return {
                label: kk("studio:approvalSinceUnbannedLabel"), value: ik(Ck)
              };
            case "reportHold": {
              const {
                detail: ek
              } = Ck;
              if (null === ek) return {
                label: kk("studio:approvalUnderInvestigation"),
                value: null
              };
              const Xk = ek.weightedReporters.toFixed(1),
                Sk = ek.threshold.toFixed(1),
                wk = kk("studio:approvalReportHoldLabel", {
                  hours: ek.windowHours
                });
              if (null === ek.heldUntil) return {
                label: wk,
                value: kk("studio:approvalReportHoldValue", {
                  weightedReporters: Xk,
                  threshold: Sk
                })
              };
              const ik = "studio:approvalReportHoldValueHeld";
              return {
                label: wk,
                value: kk(ik, {
                  weightedReporters: Xk,
                  threshold: Sk,
                  time: Tk(ik, ek.heldUntil - Date.now())
                })
              }
            }
          }
        }
      }
    }

    function ik(kk) {
      return null === kk.manualOverride && kk.rows.some((kk => "reportHold" === kk.kind && !kk.passed))
    }
  },
  13891: (kk, ek, Ck) => {
    Ck.d(ek, {
      d: () => Pk,
      g: () => xk
    });
    var Xk = Ck(417),
      Sk = Ck(900),
      Tk = Ck(149),
      wk = Ck(1340),
      ik = Ck(745),
      Gk = Ck(2756),
      Vk = Ck(3272),
      Yk = Ck(2058),
      dk = Ck(1874),
      uk = Ck(1420),
      Kk = Ck(13884),
      Qk = Ck(2079),
      Jk = Ck(2102);

    function Pk(kk, ek) {
      const Ck = !0 === ek.debugResult.gameRefused,
        Tk = Ck || ek.code === Xk.k.REQUEST_TO_MATCHMAKING ? (0, Kk.k)(ek.message) : null;
      if (null !== Tk) return Uk(kk, kk((0, Kk.q)(Tk)), kk(Kk.n[Tk])), !0;
      if (Ck) return async function(kk) {
        const {
          gameNameWithVariation: ek,
          lobbyName: Ck,
          shownLobbyName: Xk
        } = Gk.gameBridge.latest("connectedGame"), Sk = "classic" === ek && (0, ik.w)(Ck) ? Xk : await (0, Vk.i)(kk, ek, Ck);
        return "" !== Sk ? kk("general:cantJoinGame", {
          game: Sk
        }) : kk("general:cantJoinThisGame")
      }(kk).then((Ck => {
        Uk(kk, Ck, ek.message)
      })), !0;
      const {
        joinFailure: wk
      } = ek.debugResult, Yk = "refused" === (null === wk || void 0 === wk ? void 0 : wk.at) ? wk.code : null;
      return Yk === Sk.e.reviewLobbyEmpty.code ? (Uk(kk, kk("general:cantJoinThisGame"), Sk.e.reviewLobbyEmpty.text), !0) : Yk === Sk.e.schematicNotPublished.code ? (async function(kk, ek) {
        const Ck = ck(),
          Xk = await yk(Ck);
        if (null === Xk || Xk.gamePublished || !await async function(kk) {
            const ek = await uk.userContextManager.getCurrentUserContext();
            return !ek.playerHasRank("developer") || ek.getPlayerName() === kk.owner.name
          }(Xk)) return void Uk(kk, kk("general:cantJoinThisGame"), ek);
        await Ak(kk, "rocket-launch", kk("studio:gameNotPublishedTitle", {
          game: Xk.name
        }), kk("studio:publishInStudio"), Ck)
      }(kk, ek.message), !0) : (Yk === Sk.e.schematicBanned.code || Yk === Sk.e.customGameTakenDown.code) && (yk(ck()).then((ek => {
        xk(kk, ek)
      })), !0)
    }

    function xk(kk, ek) {
      !0 !== (null === ek || void 0 === ek ? void 0 : ek.takenDown) ? Uk(kk, kk("general:cantJoinThisGame"), Sk.e.customGameTakenDown.text) : Ak(kk, "lock", kk("studio:gameTakenDownTitle", {
        game: ek.name
      }), kk("studio:viewInStudio"), ek.schematicId)
    }

    function ck() {
      return (0, Tk.u)(Gk.gameBridge.latest("connectedGame").gameNameWithVariation)
    }
    async function Ak(kk, ek, Ck, Xk, Sk) {
      !0 === await dk.NotificationProvider.showPromptPopup({
        icon: ek,
        title: Ck,
        confirmText: Xk,
        cancelText: kk("general:cancel")
      }).getResult() && (0, Qk.navigatePreserveSearch)((0, Jk.s)((0, wk.b)(Sk), "manage"))
    }
    async function yk(kk) {
      try {
        return await Yk.c.getGame(await uk.userContextManager.getCurrentUserContext(), kk, !0)
      } catch (ek) {
        return (0, Yk.e)(ek) || console.error(`Failed to get game ${kk}`, ek), null
      }
    }

    function Uk(kk, ek, Ck) {
      dk.NotificationProvider.showPromptPopup({
        icon: "lock",
        title: ek,
        subtitle: Ck,
        confirmText: kk("general:ok"),
        cancelText: ""
      })
    }
  },
  8639: (kk, ek, Ck) => {
    function Xk(kk) {
      return `#${[0,1,2].map((ek=>Math.round(Math.min(255,Math.max(0,kk[ek]))).toString(16).padStart(2,"0"))).join("")}`
    }

    function Sk(kk) {
      return [parseInt(kk.slice(1, 3), 16), parseInt(kk.slice(3, 5), 16), parseInt(kk.slice(5, 7), 16)]
    }
    Ck.d(ek, {
      b: () => Sk,
      e: () => Xk
    })
  },
  13884: (kk, ek, Ck) => {
    Ck.d(ek, {
      c: () => Tk,
      g: () => Gk,
      h: () => wk,
      i: () => Yk,
      k: () => dk,
      n: () => Kk,
      q: () => uk
    });
    var Xk = Ck(900),
      Sk = Ck(8779);

    function Tk(kk) {
      return wk(kk) === Xk.e.gameOrPluginOnPlayerAuthRejected.code
    }

    function wk(kk) {
      return "object" === typeof kk && null !== kk ? kk.code : void 0
    }
    const ik = new Set([Xk.e.failedConnectionArgs.code, Xk.e.failedConnectionArgs2.code, Xk.e.failedConnectionArgs4.code, Xk.e.failedConnectionArgs5.code]);

    function Gk(kk) {
      return "refused" === (null === kk || void 0 === kk ? void 0 : kk.at) && ik.has(kk.code)
    }
    let Vk = 0;

    function Yk() {
      return Vk++, 1 === Vk ? "general:joinNotVerified" : "general:joinNotVerifiedAgain"
    }

    function dk(kk) {
      var ek;
      return null !== (ek = Object.keys(Sk.b).find((ek => Sk.b[ek] === kk))) && void 0 !== ek ? ek : null
    }

    function uk(kk) {
      return "notWhitelisted" === kk ? "customLobby:cantJoinNotWhitelistedTitle" : "customLobby:cantJoinWorld"
    }
    const Kk = {
      private: "customLobby:cantJoinPrivate",
      notWhitelisted: "customLobby:cantJoinNotWhitelisted",
      banned: "customLobby:cantJoinBanned",
      adminLocked: "customLobby:cantJoinAdminLocked"
    }
  },
  14102: (kk, ek, Ck) => {
    Ck.d(ek, {
      e: () => Tk
    });
    let Xk = null,
      Sk = null;

    function Tk() {
      return Xk ??= Promise.all([Ck.e(312), Ck.e(1)]).then((() => Ck(45219))).then((kk => (Sk = kk, kk)), (kk => {
        throw Xk = null, kk
      })), Xk
    }
  },
  14127: (kk, ek, Ck) => {
    Ck.d(ek, {
      b: () => Sk,
      e: () => Xk
    });
    const Xk = "skyblockSkills",
      Sk = "skills_test_gym"
  },
  8779: (kk, ek, Ck) => {
    Ck.d(ek, {
      A: () => Tk,
      D: () => ik,
      F: () => Vk,
      b: () => wk,
      e: () => Sk,
      f: () => dk,
      h: () => uk,
      i: () => Pk,
      l: () => Gk,
      p: () => Xk,
      t: () => Kk,
      v: () => Qk,
      x: () => Jk
    });
    const Xk = ["public", "unlisted", "private"],
      Sk = {
        public: "Public",
        unlisted: "Unlisted",
        private: "Private"
      },
      Tk = 20,
      wk = {
        adminLocked: "Lobby was locked by a Bloxd admin.",
        banned: "Banned from lobby.",
        private: "Lobby was locked by owner.",
        notWhitelisted: "Only players on this world's whitelist can join."
      },
      ik = ["survival", "peaceful", "creative", "survivaladventure", "peacefuladventure", "spectator"],
      Gk = ["default", "customSchematic"],
      Vk = ["default", "flat", "twoDimensions", "skyGrid", "customSchematic"],
      Yk = ["survival", "peaceful", "creative"],
      dk = ["default", "flat", "twoDimensions", "skyGrid"],
      uk = ["dayNight", "fallDamage", "survivalGuns"],
      Kk = {
        defaultGamemode: "survival",
        mapType: "default",
        plugins: {
          dayNight: !0,
          fallDamage: !1,
          survivalGuns: !1
        }
      };

    function Qk(kk) {
      return Yk.includes(kk)
    }

    function Jk(kk) {
      return dk.includes(kk)
    }
    const Pk = ["global", "perLobby", "none"]
  },
  14104: kk => {
    kk.exports = "data:image/png;base64,iVBORw0KGgoAAAANSUhEUgAAAAgAAAAICAIAAABLbSncAAAAAXNSR0IArs4c6QAAAEZJREFUGJVdTSkOwDAMc6PIPx8a61uDjAqyWVHNfK/n3QBIApCEH9mS4URYmnEAeXFJrSTJ6ZHstbi4Q+HufJb0fVSVN9s+7F8uYF/v4u0AAAAASUVORK5CYII="
  },
  14106: kk => {
    kk.exports = "data:image/png;base64,iVBORw0KGgoAAAANSUhEUgAAAAoAAAAKCAYAAACNMs+9AAAAAXNSR0IArs4c6QAAAG9JREFUGJWNj6ENgDAURF8J4toKDEknQBIUS7AYG2FxNSg0K2CYAASB1EB67v69f8lBpgxAXTXnH7QfmylyG19QskiWL18+xxRIJVk4ksY2zrRx5ssX95cDYAweySE5xuBJMwPQd8Pv6mWd8ldn6wI3URIzI/HEjQAAAABJRU5ErkJggg=="
  },
  14114: kk => {
    kk.exports = "data:image/png;base64,iVBORw0KGgoAAAANSUhEUgAAAAoAAAAKCAYAAACNMs+9AAAAAXNSR0IArs4c6QAAALNJREFUGJWVj6EKwlAYhb87hnGCuM0ggnnPMLBqMK8YliwKJotZhFkEk2+wJ1j2BVZ9ARF2Nw0zi9cgk61c8LT/nMPHf8Rj1VFodC8EXVthmm4bgJcsCVOvUdoPLr+yKHdDdbiOdVAWrRizOuZxjJssAXiftwAUkcUpCAAwZkkfAHv9BEBOjhSR1fDC1MMAuEnZIAEYow31zKiCOqV6ofIAxNT3Vc9xtGOyPP+OyfJcW/xLH5xTORszxEIoAAAAAElFTkSuQmCC"
  },
  10267: kk => {
    kk.exports = "data:image/png;base64,iVBORw0KGgoAAAANSUhEUgAAAAoAAAAKCAYAAACNMs+9AAAAAXNSR0IArs4c6QAAAGVJREFUGJVjYKAZ4LF0YGBgYPiPhrErsn9/8v/Tv5//P/37+b/9+5NYFaMowqaYCaby2Z4fDAwMDAwO684xOKw7hyLGwMDAwIhmKlxSyoWD4aCgOVwNskK4YgYGBhRFuAB2HxMLAPX+QYFf3uJZAAAAAElFTkSuQmCC"
  },
  10272: kk => {
    kk.exports = "data:image/png;base64,iVBORw0KGgoAAAANSUhEUgAAABQAAAAUCAYAAACNiR0NAAAAAXNSR0IArs4c6QAAAKhJREFUOI1jYBhxgJGQAntrHgYGBgaGg0e//EcWDw0NZWRgYGBYvXo1inom6rkNAjBciMtFv18bQhhCEBexMqtgdSlNXYjXRbgAzKUws6juQhZ0AUIu+7HWA6+BtA9DuAthLtr/GatG3rA7WM2iXRiG+AkwMjAwMLCKnsfqUnQX2WhxMjIwMDAcufYdRZz2OSXET4CBgYGBYc2mDyjpEpeL0AHVXTgCAQAJXjDPnoKDuAAAAABJRU5ErkJggg=="
  },
  10281: kk => {
    kk.exports = "data:image/png;base64,iVBORw0KGgoAAAANSUhEUgAAABQAAAAUCAYAAACNiR0NAAAAAXNSR0IArs4c6QAAAK9JREFUOI3l0zEKwjAYhuE3QY+hWEWQ4lwovYE4WY+pDg7iBURwlrYgWtGD1EGCtk3aJZn6jV9+fh5CAp2LaBuY+zMArklW/PfreCUANttdaV7as31TE5pEyf0BwNQbAdCXUit1KmwUmaKkapd1Ya9atMn2h2PjQvdClVv+BCBNM+15vFxoe3fCKAwEgD8ZF/C7S5PIGw4EQP56uxXWfkoUBgCczpfSuzSJqrEu7GA+v28v0x7vVwcAAAAASUVORK5CYII="
  },
  14116: kk => {
    kk.exports = "data:image/png;base64,iVBORw0KGgoAAAANSUhEUgAAAAoAAAAKCAYAAACNMs+9AAAAAXNSR0IArs4c6QAAAF5JREFUGJWVkMEJgDAQBCcBLcVyLMLCLMJyfN21kTzWRwhoMBgX9nHc7C0cDCo0s3r7eIfMRcrF5noLInMp5afNpQrX00q5hPfjBGBbFwDmKQCEyE99VnfhFhp+z7AuiFBaYOHEK80AAAAASUVORK5CYII="
  },
  14123: kk => {
    kk.exports = "data:image/png;base64,iVBORw0KGgoAAAANSUhEUgAAAAoAAAAKCAYAAACNMs+9AAAAAXNSR0IArs4c6QAAAFdJREFUGJVjYCASMOKR+4+sjgmXoqlFbgxTi9zgAtgU/kdWgG413BpkRdl9u+Bq4CbWRJkzMDAwMDx/8RFDEYaVNVHm/6Gm/8emAEURkmLsCpEk8SokCABqByCJOIXmgQAAAABJRU5ErkJggg=="
  }
};
Object.freeze(modules);
for (const kk in modules) Object.freeze(modules[kk]);