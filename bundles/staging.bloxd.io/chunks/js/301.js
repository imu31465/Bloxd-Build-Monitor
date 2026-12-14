export const id = 301;
export const ids = [301];
export const modules = {
  41031: (pp, op, gp) => {
    gp.r(op), gp.d(op, {
      default: () => sp
    });
    var Zp = gp(1396),
      Tp = gp.n(Zp),
      zp = gp(64),
      Op = gp(2030),
      Dp = gp(1381),
      ap = gp(129),
      Bp = gp(1521),
      Ip = gp(2629),
      lp = gp(1954),
      bp = gp(2023),
      jp = gp(6317),
      qp = gp(1875),
      Cp = gp(6261),
      ip = gp(1620);
    const Up = 2;

    function rp(pp) {
      return "firstPartyGame" === pp.type ? {
        type: "game",
        gameNameWithVariation: pp.gameNameWithVariation
      } : {
        type: "preview",
        preview: pp.preview
      }
    }

    function dp(pp) {
      let {
        game: op,
        showPlaceholder: gp
      } = pp;
      return null !== op ? (0, ip.jsx)(Cp.e, {
        source: rp(op),
        gameWidth: "100%",
        useLongRatio: !0,
        entrySource: "customGamePlace"
      }) : gp ? (0, ip.jsx)(Cp.d, {
        gameWidth: "100%",
        useLongRatio: !0
      }) : null
    }

    function Vp(pp) {
      var op;
      let {
        category: gp,
        title: Zp,
        tintColour: Tp,
        layout: zp,
        gameCount: Op,
        games: Dp,
        landscape: ap = !1
      } = pp;
      const Bp = null !== (op = null === Dp || void 0 === Dp ? void 0 : Dp.slice(0, Op)) && void 0 !== op ? op : [],
        Ip = {
          "--custom-game-place-tint": Tp
        },
        lp = zp.bigTiles ? "calc(var(--custom-game-place-tile-width) * 2 + var(--custom-game-place-inner-gap))" : "var(--custom-game-place-tile-width)",
        jp = zp.bigTiles ? 1 : Up;
      return (0, ip.jsxs)("div", {
        className: "CustomGamePlacePanel AnimFadeIn",
        style: Ip,
        children: [(0, ip.jsx)("h2", {
          className: "CustomGamePlacePanelHeading",
          children: (0, ip.jsxs)(bp.LinkPreserveSearch, {
            to: `/custom-games/${encodeURIComponent(gp)}`,
            className: "CustomGamePlacePanelTitle SmallTextBold",
            children: [(0, ip.jsx)("span", {
              children: Zp
            }), (0, ip.jsx)(qp.e, {
              name: "arrow-up"
            })]
          })
        }), (0, ip.jsx)("div", {
          className: "CustomGamePlacePanelGames",
          style: {
            gridTemplateColumns: `repeat(${ap?zp.columnCount:jp}, ${ap?lp:"minmax(0, 1fr)"})`,
            rowGap: ap && zp.bigTiles ? "calc(var(--custom-game-place-inner-gap) * 5 / 3)" : void 0
          },
          children: Array.from({
            length: Op
          }, ((pp, op) => {
            var gp;
            return (0, ip.jsx)(dp, {
              game: null !== (gp = Bp[op]) && void 0 !== gp ? gp : null,
              showPlaceholder: !Dp
            }, op)
          }))
        })]
      })
    }
    const vp = {
      parkourPlace: pp => (0, ip.jsxs)("div", {
        className: "CustomGamePlaceMosaic CustomGamePlaceMosaicLandscape AnimFadeIn",
        children: [(0, ip.jsxs)("div", {
          className: "CustomGamePlaceUpper",
          children: [(0, ip.jsxs)("div", {
            className: "CustomGamePlaceMain",
            children: [(0, ip.jsxs)("div", {
              className: "CustomGamePlaceRow",
              children: [pp(0), pp(2)]
            }), pp(1)]
          }), pp(4)]
        }), (0, ip.jsxs)("div", {
          className: "CustomGamePlaceRow",
          children: [pp(3), pp(5)]
        })]
      }),
      holidayPlace: pp => (0, ip.jsx)("div", {
        className: "CustomGamePlaceMosaic CustomGamePlaceMosaicLandscape HolidayPlaceMosaic AnimFadeIn",
        children: (0, ip.jsxs)("div", {
          className: "CustomGamePlaceRow",
          children: [pp(0), pp(1)]
        })
      })
    };

    function Sp(pp) {
      let {
        place: op,
        categories: gp
      } = pp;
      return vp[op]((pp => {
        const op = gp[pp];
        return (0, ip.jsx)(Vp, {
          ...op,
          landscape: !0
        }, op.id)
      }))
    }
    const Rp = {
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
    var Fp = gp(1432),
      Ap = gp(41018);
    const yp = !1;

    function sp() {
      var pp;
      const {
        t: op
      } = (0, Bp.D)(), gp = (0, Op.x)(), Zp = (0, Fp.i)(), qp = (0, jp.c)({
        refresh: !0
      }), Cp = function(pp) {
        const [op, gp] = (0, zp.useState)((() => Date.now())), Zp = (0, Dp.w)(pp) ? (0, Dp.k)(pp, op) : null;
        return (0, zp.useEffect)((() => {
          if (null === Zp) return;
          const pp = setTimeout((() => {
            gp(Date.now())
          }), Math.min(Zp, Ip.d));
          return () => {
            clearTimeout(pp)
          }
        }), [Zp]), yp && (0, Dp.w)(pp) ? (0, Dp.t)(pp, op) : null
      }(gp.customGamePlace), Up = gp.customGamePlace;
      if (!(0, Dp.w)(Up)) return (0, ip.jsx)(bp.NavigatePreserveSearch, {
        to: "/"
      });
      const rp = ap.e[Up],
        dp = Dp.e[Up],
        vp = null !== (pp = null === qp || void 0 === qp ? void 0 : qp[Up]) && void 0 !== pp ? pp : null,
        sp = Rp[Up],
        Jp = dp.map(((pp, gp) => {
          var Zp;
          return {
            id: pp.id,
            category: pp.category,
            title: op(pp.displayTranslationKey),
            tintColour: pp.tintColour,
            layout: sp[gp],
            gameCount: pp.maxGames,
            games: null !== (Zp = null === vp || void 0 === vp ? void 0 : vp[pp.id]) && void 0 !== Zp ? Zp : null
          }
        }));
      return (0, ip.jsxs)("div", {
        className: Tp()("CustomGamePlaceContainer", "AnimFadeIn", {
          HolidayPlace: "holidayPlace" === Up
        }),
        children: [(0, ip.jsx)("div", {
          className: "BackgroundImage",
          style: {
            backgroundImage: `url(/textures/games/${Up}/${rp.largePicture}.png)`
          }
        }), (0, ip.jsx)("h1", {
          className: "VisuallyHidden",
          children: op(rp.title)
        }), (0, ip.jsx)("div", {
          className: "CustomGamePlaceHeaderContainer",
          children: (0, ip.jsx)(lp.b, {
            onClick: () => (0, bp.navigatePreserveSearch)("/"),
            children: op("homePage:backToGames")
          })
        }), !Zp && (0, ip.jsx)(Sp, {
          place: Up,
          categories: Jp
        }), Zp && (0, ip.jsx)("div", {
          className: Tp()("CustomGamePlaceMosaic", "CustomGamePlaceMosaicPortrait"),
          children: Jp.map((pp => (0, ip.jsx)(Vp, {
            ...pp
          }, pp.id)))
        }), null !== Cp && (0, ip.jsx)(Ap.d, {
          eventName: Cp,
          inPlace: !0
        })]
      })
    }
  },
  41018: (pp, op, gp) => {
    gp.d(op, {
      d: () => Vp
    });
    var Zp = gp(1607),
      Tp = gp(1390),
      zp = gp(1396),
      Op = gp.n(zp),
      Dp = gp(64),
      ap = gp(2011),
      Bp = gp(4861),
      Ip = gp(1521),
      lp = gp(4036),
      bp = gp(1962),
      jp = gp(4782),
      qp = gp(4537),
      Cp = gp(4904),
      ip = gp(1437),
      Up = gp(1620);
    const rp = 15e3,
      dp = 2500;

    function Vp(pp) {
      var op;
      let {
        eventName: gp,
        inPlace: zp = !1,
        children: Vp
      } = pp;
      const {
        t: Sp
      } = (0, Ip.D)(), Rp = Tp.h[gp], [Fp, Ap] = (0, Dp.useState)((() => Date.now() >= Rp.endsAt.getTime())), [yp, sp] = (0, Dp.useState)("overall"), Jp = function(pp, op) {
        const {
          userContext: gp,
          isUserContextUpdating: Zp
        } = (0, ip.d)(), Tp = `${pp}:${op}`, [zp, Op] = (0, Dp.useState)({
          requestKey: Tp,
          leaderboard: {
            status: "loading"
          }
        });
        return (0, Dp.useEffect)((() => {
          if (Zp) return;
          let zp, Dp = !1;
          const Bp = async () => {
            if ("visible" === document.visibilityState) try {
              const Zp = await ap.d.getGameEventLeaderboard(gp, {
                event: pp,
                scope: op
              });
              Dp || Op({
                requestKey: Tp,
                leaderboard: {
                  status: "loaded",
                  leaderboard: Zp
                }
              })
            } catch {
              Dp || Op((pp => pp.requestKey === Tp && "loaded" === pp.leaderboard.status ? pp : {
                requestKey: Tp,
                leaderboard: {
                  status: "unavailable"
                }
              }))
            }
            Dp || (zp = setTimeout(Bp, rp))
          };
          return Bp(), () => {
            Dp = !0, clearTimeout(zp)
          }
        }), [pp, op, Tp, gp, Zp]), zp.requestKey === Tp ? zp.leaderboard : {
          status: "loading"
        }
      }(gp, yp), Lp = function(pp) {
        const op = (0, Dp.useRef)(null),
          gp = (0, Dp.useRef)(0),
          Zp = (0, Dp.useRef)(),
          [Tp, zp] = (0, Dp.useState)({});
        return (0, Dp.useEffect)((() => {
          const Tp = null === pp || void 0 === pp ? void 0 : pp.entries;
          if (!Tp) return;
          const Op = new Map(Tp.map((pp => [pp.player.name, pp.value]))),
            Dp = op.current;
          if (op.current = Op, null === Dp) return;
          const ap = {};
          for (const [pp, op] of Op) {
            const Zp = Dp.get(pp);
            void 0 !== Zp && op > Zp && (ap[pp] = {
              amount: op - Zp,
              key: gp.current++
            })
          }
          0 !== Object.keys(ap).length && (zp(ap), clearTimeout(Zp.current), Zp.current = setTimeout((() => {
            zp({})
          }), dp))
        }), [pp]), (0, Dp.useEffect)((() => () => {
          clearTimeout(Zp.current)
        }), []), Tp
      }("loaded" === Jp.status ? Jp.leaderboard : null), kp = function(pp) {
        const [op, gp] = (0, Dp.useState)(null), Zp = "loaded" === pp.status ? pp.leaderboard.goalProgress : void 0;
        return (0, Dp.useEffect)((() => {
          Zp && gp(Zp)
        }), [Zp]), op
      }(Jp), Mp = lp.d[`profileEffect_${Rp.prizePack}`], np = Mp ? null : (0, Bp.e)(Rp.prizePack);
      if (Fp) return null;
      const Xp = "loaded" === Jp.status ? Jp.leaderboard : null,
        mp = null !== (op = null === Xp || void 0 === Xp ? void 0 : Xp.entries) && void 0 !== op ? op : null,
        Wp = null !== Xp && void 0 !== Xp && Xp.own && null !== mp && !mp.some((pp => pp.isOwn)) ? Xp.own : null;
      return (0, Up.jsx)("section", {
        className: Op()("GameEventPanel", "AnimFadeIn", {
          GameEventPanelInPlace: zp
        }),
        children: (0, Up.jsxs)(Zp.b, {
          level: 3,
          size: "medium",
          className: "GameEventPanelCard",
          children: [(0, Up.jsxs)("div", {
            className: "GameEventPanelInfo",
            children: [(0, Up.jsxs)("div", {
              className: "GameEventPanelStatus",
              children: [(0, Up.jsxs)("span", {
                className: "GameEventPanelLive",
                children: [(0, Up.jsx)("span", {
                  className: "GameEventPanelLiveDot"
                }), Sp("gameEvents:live")]
              }), (0, Up.jsxs)("span", {
                className: "GameEventPanelEndsIn",
                children: [Sp("gameEvents:endsIn"), (0, Up.jsx)(qp.e, {
                  toTime: Rp.endsAt,
                  onReachEndOfCountdown: () => {
                    Ap(!0)
                  }
                })]
              })]
            }), (0, Up.jsx)("h2", {
              className: "GameEventPanelTitle",
              children: Sp(Rp.titleKey)
            }), Rp.descriptionKey && (0, Up.jsx)("p", {
              className: "GameEventPanelDescription",
              children: Sp(Rp.descriptionKey)
            }), (0, Up.jsxs)("div", {
              className: "GameEventPanelPrize",
              children: [(0, Up.jsxs)("div", {
                className: "GameEventPanelPrizeSummary",
                children: [(Mp || np) && (0, Up.jsxs)("div", {
                  className: "GameEventPanelPrizePreview",
                  children: [Mp && (0, Up.jsx)(Mp, {}), np && (0, Up.jsx)("img", {
                    className: "GameEventPanelPrizeImage",
                    src: np,
                    alt: ""
                  })]
                }), (0, Up.jsxs)("div", {
                  className: "GameEventPanelPrizeText",
                  children: [(0, Up.jsx)("div", {
                    className: "GameEventPanelPrizeLabel",
                    children: Sp("gameEvents:prize")
                  }), (0, Up.jsx)("div", {
                    className: "GameEventPanelPrizeName",
                    children: Sp(Rp.prizeNameKey)
                  })]
                })]
              }), (0, Up.jsx)(vp, {
                event: Rp,
                progress: kp
              })]
            })]
          }), (0, Up.jsxs)("div", {
            className: "GameEventPanelLeaderboard",
            children: [(0, Up.jsxs)("div", {
              className: "GameEventPanelLeaderboardHeader",
              children: [(0, Up.jsx)("h3", {
                className: "GameEventPanelLeaderboardTitle",
                children: Sp(Rp.leaderboard.titleKey)
              }), (0, Up.jsx)(Cp.d, {
                ariaLabel: Sp("gameEvents:leaderboardScope"),
                options: Tp.e.map((pp => ({
                  value: pp,
                  label: Sp(`gameEvents:${pp}Scope`)
                }))),
                value: yp,
                onChange: sp
              })]
            }), "loading" === Jp.status && (0, Up.jsx)("div", {
              className: "GameEventPanelLeaderboardLoader AnimFadeIn",
              children: (0, Up.jsx)(bp.d, {})
            }), ("unavailable" === Jp.status || "loaded" === Jp.status && null === mp) && (0, Up.jsx)("div", {
              className: "GameEventPanelLeaderboardMessage",
              children: Sp("gameEvents:leaderboardUnavailable")
            }), null !== mp && 0 === mp.length && (0, Up.jsx)("div", {
              className: "GameEventPanelLeaderboardMessage",
              children: Sp("friends" === yp ? "gameEvents:friendsLeaderboardEmpty" : "gameEvents:leaderboardEmpty")
            }), null !== mp && mp.length > 0 && (0, Up.jsx)("ol", {
              className: "GameEventPanelRows",
              children: mp.map((pp => {
                const op = Lp[pp.player.name];
                return (0, Up.jsxs)("li", {
                  className: Op()("GameEventPanelRow", {
                    GameEventPanelRowOwn: pp.isOwn,
                    GameEventPanelRowTop: pp.rank <= 3
                  }),
                  children: [(0, Up.jsxs)("span", {
                    className: "GameEventPanelRank",
                    children: ["#", pp.rank]
                  }), (0, Up.jsx)("div", {
                    className: "GameEventPanelPlayer",
                    children: (0, Up.jsx)(jp.g, {
                      playerSocialPreview: {
                        ...pp.player,
                        location: {
                          status: "offline"
                        }
                      },
                      showLocation: !1
                    })
                  }), void 0 !== op && (0, Up.jsxs)("span", {
                    className: "GameEventPanelGain",
                    children: ["+", op.amount.toLocaleString()]
                  }, op.key), (0, Up.jsx)("span", {
                    className: "GameEventPanelScore",
                    children: pp.value.toLocaleString()
                  })]
                }, pp.player.name)
              }))
            }), Wp && (0, Up.jsxs)("div", {
              className: "GameEventPanelRow GameEventPanelRowOwn GameEventPanelOwnRow",
              children: [(0, Up.jsxs)("span", {
                className: "GameEventPanelRank",
                children: ["#", Wp.rank.toLocaleString()]
              }), (0, Up.jsx)("span", {
                className: "GameEventPanelPlayer",
                children: Sp("gameEvents:yourPlace")
              }), (0, Up.jsx)("span", {
                className: "GameEventPanelScore",
                children: Wp.value.toLocaleString()
              })]
            })]
          }), Vp]
        })
      })
    }

    function vp(pp) {
      let {
        event: op,
        progress: gp
      } = pp;
      const {
        t: Zp
      } = (0, Ip.D)(), Tp = null !== gp && op.prizeGoals.some(((pp, op) => gp[op] >= pp.target));
      let zp = 1 === op.prizeGoals.length ? "gameEvents:goalHeading" : "gameEvents:goalsHeading";
      return Tp && (zp = "gameEvents:prizeEarned"), (0, Up.jsxs)("div", {
        className: "GameEventPanelGoals",
        children: [(0, Up.jsx)("div", {
          className: "GameEventPanelGoalsHeading",
          children: Zp(zp)
        }), (0, Up.jsx)("div", {
          className: "GameEventPanelGoalRow",
          children: op.prizeGoals.map(((pp, op) => {
            const Tp = null === gp ? null : Math.min(gp[op], pp.target);
            return (0, Up.jsxs)(Dp.Fragment, {
              children: [op > 0 && (0, Up.jsx)("div", {
                className: "GameEventPanelGoalsOr",
                children: Zp("gameEvents:goalsOr")
              }), (0, Up.jsxs)("div", {
                className: Op()("GameEventPanelGoal", {
                  GameEventPanelGoalDone: Tp === pp.target
                }),
                children: [(0, Up.jsx)("span", {
                  className: "GameEventPanelGoalLabel",
                  children: Zp(pp.labelKey)
                }), (0, Up.jsxs)("div", {
                  className: "GameEventPanelGoalBar",
                  children: [(0, Up.jsx)("div", {
                    className: "GameEventPanelGoalBarFill",
                    style: {
                      width: (null !== Tp && void 0 !== Tp ? Tp : 0) / pp.target * 100 + "%"
                    }
                  }), null !== Tp && (0, Up.jsxs)("span", {
                    className: "GameEventPanelGoalCount",
                    children: [Tp.toLocaleString(), " / ", pp.target.toLocaleString()]
                  })]
                })]
              })]
            }, pp.board)
          }))
        })]
      })
    }
  }
};
Object.freeze(modules);
for (const pp in modules) Object.freeze(modules[pp]);