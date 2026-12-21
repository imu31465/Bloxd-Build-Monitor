export const id = 257;
export const ids = [257];
export const modules = {
  13115: (kk, Rk, jk) => {
    jk.r(Rk), jk.d(Rk, {
      default: () => pk
    });
    var rk = jk(1383),
      Yk = jk.n(rk),
      Qk = jk(76),
      wk = jk(2044),
      Tk = jk(1368),
      ck = jk(147),
      yk = jk(1528),
      Uk = jk(2627),
      Ak = jk(6591),
      Ck = jk(2034),
      Ek = jk(6575),
      Gk = jk(1867),
      Lk = jk(6534),
      Dk = jk(1413);
    const bk = 2;

    function Bk(kk) {
      return "firstPartyGame" === kk.type ? {
        type: "game",
        gameNameWithVariation: kk.gameNameWithVariation
      } : {
        type: "preview",
        preview: kk.preview
      }
    }

    function Ik(kk) {
      let {
        game: Rk,
        showPlaceholder: jk
      } = kk;
      return null !== Rk ? (0, Dk.jsx)(Lk.e, {
        source: Bk(Rk),
        gameWidth: "100%",
        useLongRatio: !0,
        entrySource: "customGamePlace"
      }) : jk ? (0, Dk.jsx)(Lk.c, {
        gameWidth: "100%",
        useLongRatio: !0
      }) : null
    }

    function dk(kk) {
      var Rk;
      let {
        category: jk,
        title: rk,
        tintColour: Yk,
        layout: Qk,
        gameCount: wk,
        games: Tk,
        landscape: ck = !1
      } = kk;
      const yk = null !== (Rk = null === Tk || void 0 === Tk ? void 0 : Tk.slice(0, wk)) && void 0 !== Rk ? Rk : [],
        Uk = {
          "--custom-game-place-tint": Yk
        },
        Ak = Qk.bigTiles ? "calc(var(--custom-game-place-tile-width) * 2 + var(--custom-game-place-inner-gap))" : "var(--custom-game-place-tile-width)",
        Ek = Qk.bigTiles ? 1 : bk;
      return (0, Dk.jsxs)("div", {
        className: "CustomGamePlacePanel AnimFadeIn",
        style: Uk,
        children: [(0, Dk.jsx)("h2", {
          className: "CustomGamePlacePanelHeading",
          children: (0, Dk.jsxs)(Ck.LinkPreserveSearch, {
            to: `/custom-games/${encodeURIComponent(jk)}`,
            className: "CustomGamePlacePanelTitle SmallTextBold",
            children: [(0, Dk.jsx)("span", {
              children: rk
            }), (0, Dk.jsx)(Gk.e, {
              name: "arrow-up"
            })]
          })
        }), (0, Dk.jsx)("div", {
          className: "CustomGamePlacePanelGames",
          style: {
            gridTemplateColumns: `repeat(${ck?Qk.columnCount:Ek}, ${ck?Ak:"minmax(0, 1fr)"})`,
            rowGap: ck && Qk.bigTiles ? "calc(var(--custom-game-place-inner-gap) * 5 / 3)" : void 0
          },
          children: Array.from({
            length: wk
          }, ((kk, Rk) => {
            var jk;
            return (0, Dk.jsx)(Ik, {
              game: null !== (jk = yk[Rk]) && void 0 !== jk ? jk : null,
              showPlaceholder: !Tk
            }, Rk)
          }))
        })]
      })
    }
    const lk = {
      parkourPlace: kk => (0, Dk.jsxs)("div", {
        className: "CustomGamePlaceMosaic CustomGamePlaceMosaicLandscape AnimFadeIn",
        children: [(0, Dk.jsxs)("div", {
          className: "CustomGamePlaceUpper",
          children: [(0, Dk.jsxs)("div", {
            className: "CustomGamePlaceMain",
            children: [(0, Dk.jsxs)("div", {
              className: "CustomGamePlaceRow",
              children: [kk(0), kk(2)]
            }), kk(1)]
          }), kk(4)]
        }), (0, Dk.jsxs)("div", {
          className: "CustomGamePlaceRow",
          children: [kk(3), kk(5)]
        })]
      }),
      holidayPlace: kk => (0, Dk.jsx)("div", {
        className: "CustomGamePlaceMosaic CustomGamePlaceMosaicLandscape HolidayPlaceMosaic AnimFadeIn",
        children: (0, Dk.jsxs)("div", {
          className: "CustomGamePlaceRow",
          children: [kk(0), kk(1)]
        })
      })
    };

    function Sk(kk) {
      let {
        place: Rk,
        categories: jk
      } = kk;
      return lk[Rk]((kk => {
        const Rk = jk[kk];
        return (0, Dk.jsx)(dk, {
          ...Rk,
          landscape: !0
        }, Rk.id)
      }))
    }
    const qk = {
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
    var nk = jk(1445),
      Kk = jk(13096);
    const ak = !1;

    function pk() {
      var kk;
      const {
        t: Rk
      } = (0, yk.D)(), jk = (0, wk.E)(), rk = (0, nk.u)(), Gk = (0, Ek.b)({
        refresh: !0
      }), Lk = function(kk) {
        const [Rk, jk] = (0, Qk.useState)((() => Date.now())), rk = (0, Tk.t)(kk) ? (0, Tk.i)(kk, Rk) : null;
        return (0, Qk.useEffect)((() => {
          if (null === rk) return;
          const kk = setTimeout((() => {
            jk(Date.now())
          }), Math.min(rk, Uk.b));
          return () => {
            clearTimeout(kk)
          }
        }), [rk]), ak && (0, Tk.t)(kk) ? (0, Tk.q)(kk, Rk) : null
      }(jk.customGamePlace), bk = jk.customGamePlace;
      if (!(0, Tk.t)(bk)) return (0, Dk.jsx)(Ck.NavigatePreserveSearch, {
        to: "/"
      });
      const Bk = ck.c[bk],
        Ik = Tk.e[bk],
        lk = null !== (kk = null === Gk || void 0 === Gk ? void 0 : Gk[bk]) && void 0 !== kk ? kk : null,
        pk = qk[bk],
        zk = Ik.map(((kk, jk) => {
          var rk;
          return {
            id: kk.id,
            category: kk.category,
            title: Rk(kk.displayTranslationKey),
            tintColour: kk.tintColour,
            layout: pk[jk],
            gameCount: kk.maxGames,
            games: null !== (rk = null === lk || void 0 === lk ? void 0 : lk[kk.id]) && void 0 !== rk ? rk : null
          }
        }));
      return (0, Dk.jsxs)("div", {
        className: Yk()("CustomGamePlaceContainer", "AnimFadeIn", {
          HolidayPlace: "holidayPlace" === bk
        }),
        children: [(0, Dk.jsx)("div", {
          className: "BackgroundImage",
          style: {
            backgroundImage: `url(/textures/games/${bk}/${Bk.largePicture}.png)`
          }
        }), (0, Dk.jsx)("h1", {
          className: "VisuallyHidden",
          children: Rk(Bk.title)
        }), (0, Dk.jsx)("div", {
          className: "CustomGamePlaceHeaderContainer",
          children: (0, Dk.jsx)(Ak.b, {
            onClick: () => (0, Ck.navigatePreserveSearch)("/"),
            children: Rk("homePage:backToGames")
          })
        }), !rk && (0, Dk.jsx)(Sk, {
          place: bk,
          categories: zk
        }), rk && (0, Dk.jsx)("div", {
          className: Yk()("CustomGamePlaceMosaic", "CustomGamePlaceMosaicPortrait"),
          children: zk.map((kk => (0, Dk.jsx)(dk, {
            ...kk
          }, kk.id)))
        }), null !== Lk && (0, Dk.jsx)(Kk.e, {
          eventName: Lk,
          inPlace: !0
        })]
      })
    }
  },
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
  }
};
Object.freeze(modules);
for (const kk in modules) Object.freeze(modules[kk]);