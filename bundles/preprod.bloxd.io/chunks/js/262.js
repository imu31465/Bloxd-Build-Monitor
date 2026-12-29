export const id = 262;
export const ids = [262];
export const modules = {
  14130: (kk, ek, Ck) => {
    Ck.r(ek), Ck.d(ek, {
      default: () => ak
    });
    var Xk = Ck(1363),
      Sk = Ck.n(Xk),
      Tk = Ck(62),
      wk = Ck(2092),
      ik = Ck(1354),
      Gk = Ck(135),
      Vk = Ck(1510),
      Yk = Ck(2787),
      dk = Ck(2007),
      uk = Ck(7963),
      Kk = Ck(2079),
      Qk = Ck(7199),
      Jk = Ck(1917),
      Pk = Ck(7146),
      xk = Ck(1402);
    const ck = 2;

    function Ak(kk) {
      return "firstPartyGame" === kk.type ? {
        type: "game",
        gameNameWithVariation: kk.gameNameWithVariation
      } : {
        type: "preview",
        preview: kk.preview
      }
    }

    function yk(kk) {
      let {
        game: ek,
        showPlaceholder: Ck
      } = kk;
      return null !== ek ? (0, xk.jsx)(Pk.g, {
        source: Ak(ek),
        gameWidth: "100%",
        useLongRatio: !0,
        entrySource: "customGamePlace"
      }) : Ck ? (0, xk.jsx)(Pk.d, {
        gameWidth: "100%",
        useLongRatio: !0
      }) : null
    }

    function Uk(kk) {
      var ek;
      let {
        category: Ck,
        title: Xk,
        tintColour: Sk,
        layout: Tk,
        gameCount: wk,
        games: ik,
        landscape: Gk = !1
      } = kk;
      const Vk = null !== (ek = null === ik || void 0 === ik ? void 0 : ik.slice(0, wk)) && void 0 !== ek ? ek : [],
        Yk = {
          "--custom-game-place-tint": Sk
        },
        dk = Tk.bigTiles ? "calc(var(--custom-game-place-tile-width) * 2 + var(--custom-game-place-inner-gap))" : "var(--custom-game-place-tile-width)",
        uk = Tk.bigTiles ? 1 : ck;
      return (0, xk.jsxs)("div", {
        className: "CustomGamePlacePanel AnimFadeIn",
        style: Yk,
        children: [(0, xk.jsx)("h2", {
          className: "CustomGamePlacePanelHeading",
          children: (0, xk.jsxs)(Kk.LinkPreserveSearch, {
            to: `/custom-games/${encodeURIComponent(Ck)}`,
            className: "CustomGamePlacePanelTitle SmallTextBold",
            children: [(0, xk.jsx)("span", {
              children: Xk
            }), (0, xk.jsx)(Jk.c, {
              name: "arrow-up"
            })]
          })
        }), (0, xk.jsx)("div", {
          className: "CustomGamePlacePanelGames",
          style: {
            gridTemplateColumns: `repeat(${Gk?Tk.columnCount:uk}, ${Gk?dk:"minmax(0, 1fr)"})`,
            rowGap: Gk && Tk.bigTiles ? "calc(var(--custom-game-place-inner-gap) * 5 / 3)" : void 0
          },
          children: Array.from({
            length: wk
          }, ((kk, ek) => {
            var Ck;
            return (0, xk.jsx)(yk, {
              game: null !== (Ck = Vk[ek]) && void 0 !== Ck ? Ck : null,
              showPlaceholder: !ik
            }, ek)
          }))
        })]
      })
    }
    const Rk = {
      parkourPlace: kk => (0, xk.jsxs)("div", {
        className: "CustomGamePlaceMosaic CustomGamePlaceMosaicLandscape AnimFadeIn",
        children: [(0, xk.jsxs)("div", {
          className: "CustomGamePlaceUpper",
          children: [(0, xk.jsxs)("div", {
            className: "CustomGamePlaceMain",
            children: [(0, xk.jsxs)("div", {
              className: "CustomGamePlaceRow",
              children: [kk(0), kk(2)]
            }), kk(1)]
          }), kk(4)]
        }), (0, xk.jsxs)("div", {
          className: "CustomGamePlaceRow",
          children: [kk(3), kk(5)]
        })]
      }),
      holidayPlace: kk => (0, xk.jsx)("div", {
        className: "CustomGamePlaceMosaic CustomGamePlaceMosaicLandscape HolidayPlaceMosaic AnimFadeIn",
        children: (0, xk.jsxs)("div", {
          className: "CustomGamePlaceRow",
          children: [kk(0), kk(1)]
        })
      })
    };

    function lk(kk) {
      let {
        place: ek,
        categories: Ck
      } = kk;
      return Rk[ek]((kk => {
        const ek = Ck[kk];
        return (0, xk.jsx)(Uk, {
          ...ek,
          landscape: !0
        }, ek.id)
      }))
    }
    const pk = {
      parkourPlace: [{
        columnCount: 2
      }, {
        columnCount: 6
      }, {
        columnCount: 4
      }, {
        columnCount: 3
      }, {
        columnCount: 1
      }, {
        columnCount: 4
      }],
      holidayPlace: [{
        columnCount: 1,
        bigTiles: !0
      }, {
        columnCount: 5
      }]
    };
    var nk = Ck(1411),
      fk = Ck(14095);
    const Zk = !1;

    function ak() {
      var kk;
      const {
        t: ek
      } = (0, Vk.D)(), Ck = (0, wk.F)(), Xk = (0, nk.s)(), Jk = (0, uk.o)(), Pk = (0, Qk.b)({
        refresh: !0
      }), ck = function(kk) {
        const [ek, Ck] = (0, Tk.useState)((() => Date.now())), Xk = (0, ik.q)(kk) ? (0, ik.g)(kk, ek) : null;
        return (0, Tk.useEffect)((() => {
          if (null === Xk) return;
          const kk = setTimeout((() => {
            Ck(Date.now())
          }), Math.min(Xk, Yk.c));
          return () => {
            clearTimeout(kk)
          }
        }), [Xk]), Zk && (0, ik.q)(kk) ? (0, ik.o)(kk, ek) : null
      }(Ck.customGamePlace), Ak = Ck.customGamePlace;
      if (!(0, ik.q)(Ak)) return (0, xk.jsx)(Kk.NavigatePreserveSearch, {
        to: "/"
      });
      const yk = Gk.b[Ak],
        Rk = ik.b[Ak],
        ak = null !== (kk = null === Pk || void 0 === Pk ? void 0 : Pk[Ak]) && void 0 !== kk ? kk : null,
        qk = pk[Ak],
        bk = Rk.map(((kk, Ck) => {
          var Xk;
          return {
            id: kk.id,
            category: kk.category,
            title: ek(kk.displayTranslationKey),
            tintColour: kk.tintColour,
            layout: qk[Ck],
            gameCount: kk.maxGames,
            games: null !== (Xk = null === ak || void 0 === ak ? void 0 : ak[kk.id]) && void 0 !== Xk ? Xk : null
          }
        }));
      return (0, xk.jsxs)("div", {
        className: Sk()("CustomGamePlaceContainer", "AnimFadeIn", Jk, {
          HolidayPlace: "holidayPlace" === Ak
        }),
        children: [(0, xk.jsx)("div", {
          className: "BackgroundImage",
          style: {
            backgroundImage: `url(/textures/games/${Ak}/${yk.largePicture}.png)`
          }
        }), (0, xk.jsx)("h1", {
          className: "VisuallyHidden",
          children: ek(yk.title)
        }), (0, xk.jsx)("div", {
          className: "CustomGamePlaceHeaderContainer",
          children: (0, xk.jsx)(dk.b, {
            onClick: () => (0, Kk.navigatePreserveSearch)("/"),
            children: ek("homePage:backToGames")
          })
        }), !Xk && (0, xk.jsx)(lk, {
          place: Ak,
          categories: bk
        }), Xk && (0, xk.jsx)("div", {
          className: Sk()("CustomGamePlaceMosaic", "CustomGamePlaceMosaicPortrait"),
          children: bk.map((kk => (0, xk.jsx)(Uk, {
            ...kk
          }, kk.id)))
        }), null !== ck && (0, xk.jsx)(fk.e, {
          eventName: ck,
          inPlace: !0
        })]
      })
    }
  },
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
  }
};
Object.freeze(modules);
for (const kk in modules) Object.freeze(modules[kk]);