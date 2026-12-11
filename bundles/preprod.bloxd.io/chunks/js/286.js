export const id = 286;
export const ids = [286];
export const modules = {
  40192: (xx, Ex, Hx) => {
    Hx.r(Ex), Hx.d(Ex, {
      default: () => nx
    });
    var Kx = Hx(1311),
      rx = Hx.n(Kx),
      vx = Hx(76),
      Bx = Hx(1857),
      ox = Hx(1293),
      fx = Hx(139),
      cx = Hx(1391),
      Tx = Hx(2457),
      px = Hx(1772),
      hx = Hx(1845),
      Px = Hx(6036),
      Zx = Hx(1700),
      jx = Hx(5980),
      Yx = Hx(1482);
    const Sx = 2;

    function dx(xx) {
      return "firstPartyGame" === xx.type ? {
        type: "game",
        gameNameWithVariation: xx.gameNameWithVariation
      } : {
        type: "preview",
        preview: xx.preview
      }
    }

    function Gx(xx) {
      let {
        game: Ex,
        showPlaceholder: Hx
      } = xx;
      return null !== Ex ? (0, Yx.jsx)(jx.d, {
        source: dx(Ex),
        gameWidth: "100%",
        useLongRatio: !0,
        entrySource: "customGamePlace"
      }) : Hx ? (0, Yx.jsx)(jx.c, {
        gameWidth: "100%",
        useLongRatio: !0
      }) : null
    }

    function ux(xx) {
      var Ex;
      let {
        category: Hx,
        title: Kx,
        tintColour: rx,
        layout: vx,
        gameCount: Bx,
        games: ox,
        landscape: fx = !1
      } = xx;
      const cx = null !== (Ex = null === ox || void 0 === ox ? void 0 : ox.slice(0, Bx)) && void 0 !== Ex ? Ex : [],
        Tx = {
          "--custom-game-place-tint": rx
        },
        px = vx.bigTiles ? "calc(var(--custom-game-place-tile-width) * 2 + var(--custom-game-place-inner-gap))" : "var(--custom-game-place-tile-width)",
        Px = vx.bigTiles ? 1 : Sx;
      return (0, Yx.jsxs)("div", {
        className: "CustomGamePlacePanel AnimFadeIn",
        style: Tx,
        children: [(0, Yx.jsx)("h2", {
          className: "CustomGamePlacePanelHeading",
          children: (0, Yx.jsxs)(hx.LinkPreserveSearch, {
            to: `/custom-games/${encodeURIComponent(Hx)}`,
            className: "CustomGamePlacePanelTitle SmallTextBold",
            children: [(0, Yx.jsx)("span", {
              children: Kx
            }), (0, Yx.jsx)(Zx.c, {
              name: "arrow-up"
            })]
          })
        }), (0, Yx.jsx)("div", {
          className: "CustomGamePlacePanelGames",
          style: {
            gridTemplateColumns: `repeat(${fx?vx.columnCount:Px}, ${fx?px:"minmax(0, 1fr)"})`,
            rowGap: fx && vx.bigTiles ? "calc(var(--custom-game-place-inner-gap) * 5 / 3)" : void 0
          },
          children: Array.from({
            length: Bx
          }, ((xx, Ex) => {
            var Hx;
            return (0, Yx.jsx)(Gx, {
              game: null !== (Hx = cx[Ex]) && void 0 !== Hx ? Hx : null,
              showPlaceholder: !ox
            }, Ex)
          }))
        })]
      })
    }
    const ax = {
      parkourPlace: xx => (0, Yx.jsxs)("div", {
        className: "CustomGamePlaceMosaic CustomGamePlaceMosaicLandscape AnimFadeIn",
        children: [(0, Yx.jsxs)("div", {
          className: "CustomGamePlaceUpper",
          children: [(0, Yx.jsxs)("div", {
            className: "CustomGamePlaceMain",
            children: [(0, Yx.jsxs)("div", {
              className: "CustomGamePlaceRow",
              children: [xx(0), xx(2)]
            }), xx(1)]
          }), xx(4)]
        }), (0, Yx.jsxs)("div", {
          className: "CustomGamePlaceRow",
          children: [xx(3), xx(5)]
        })]
      }),
      holidayPlace: xx => (0, Yx.jsx)("div", {
        className: "CustomGamePlaceMosaic CustomGamePlaceMosaicLandscape HolidayPlaceMosaic AnimFadeIn",
        children: (0, Yx.jsxs)("div", {
          className: "CustomGamePlaceRow",
          children: [xx(0), xx(1)]
        })
      })
    };

    function Rx(xx) {
      let {
        place: Ex,
        categories: Hx
      } = xx;
      return ax[Ex]((xx => {
        const Ex = Hx[xx];
        return (0, Yx.jsx)(ux, {
          ...Ex,
          landscape: !0
        }, Ex.id)
      }))
    }
    const tx = {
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
    var Ax = Hx(1319),
      bx = Hx(40180);
    const Qx = !1;

    function nx() {
      var xx;
      const {
        t: Ex
      } = (0, cx.J)(), Hx = (0, Bx.w)(), Kx = (0, Ax.k)(), Zx = (0, Px.c)({
        refresh: !0
      }), jx = function(xx) {
        const [Ex, Hx] = (0, vx.useState)((() => Date.now())), Kx = (0, ox.v)(xx) ? (0, ox.i)(xx, Ex) : null;
        return (0, vx.useEffect)((() => {
          if (null === Kx) return;
          const xx = setTimeout((() => {
            Hx(Date.now())
          }), Math.min(Kx, Tx.b));
          return () => {
            clearTimeout(xx)
          }
        }), [Kx]), Qx && (0, ox.v)(xx) ? (0, ox.t)(xx, Ex) : null
      }(Hx.customGamePlace), Sx = Hx.customGamePlace;
      if (!(0, ox.v)(Sx)) return (0, Yx.jsx)(hx.NavigatePreserveSearch, {
        to: "/"
      });
      const dx = fx.d[Sx],
        Gx = ox.d[Sx],
        ax = null !== (xx = null === Zx || void 0 === Zx ? void 0 : Zx[Sx]) && void 0 !== xx ? xx : null,
        nx = tx[Sx],
        wx = Gx.map(((xx, Hx) => {
          var Kx;
          return {
            id: xx.id,
            category: xx.category,
            title: Ex(xx.displayTranslationKey),
            tintColour: xx.tintColour,
            layout: nx[Hx],
            gameCount: xx.maxGames,
            games: null !== (Kx = null === ax || void 0 === ax ? void 0 : ax[xx.id]) && void 0 !== Kx ? Kx : null
          }
        }));
      return (0, Yx.jsxs)("div", {
        className: rx()("CustomGamePlaceContainer", "AnimFadeIn", {
          HolidayPlace: "holidayPlace" === Sx
        }),
        children: [(0, Yx.jsx)("div", {
          className: "BackgroundImage",
          style: {
            backgroundImage: `url(/textures/games/${Sx}/${dx.largePicture}.png)`
          }
        }), (0, Yx.jsx)("h1", {
          className: "VisuallyHidden",
          children: Ex(dx.title)
        }), (0, Yx.jsx)("div", {
          className: "CustomGamePlaceHeaderContainer",
          children: (0, Yx.jsx)(px.c, {
            onClick: () => (0, hx.navigatePreserveSearch)("/"),
            children: Ex("homePage:backToGames")
          })
        }), !Kx && (0, Yx.jsx)(Rx, {
          place: Sx,
          categories: wx
        }), Kx && (0, Yx.jsx)("div", {
          className: rx()("CustomGamePlaceMosaic", "CustomGamePlaceMosaicPortrait"),
          children: wx.map((xx => (0, Yx.jsx)(ux, {
            ...xx
          }, xx.id)))
        }), null !== jx && (0, Yx.jsx)(bx.c, {
          eventName: jx,
          inPlace: !0
        })]
      })
    }
  },
  40180: (xx, Ex, Hx) => {
    Hx.d(Ex, {
      c: () => ux
    });
    var Kx = Hx(1475),
      rx = Hx(1299),
      vx = Hx(1311),
      Bx = Hx.n(vx),
      ox = Hx(76),
      fx = Hx(1834),
      cx = Hx(4617),
      Tx = Hx(1391),
      px = Hx(3806),
      hx = Hx(1781),
      Px = Hx(4559),
      Zx = Hx(4338),
      jx = Hx(4667),
      Yx = Hx(1326),
      Sx = Hx(1482);
    const dx = 15e3,
      Gx = 2500;

    function ux(xx) {
      var Ex;
      let {
        eventName: Hx,
        inPlace: vx = !1,
        children: ux
      } = xx;
      const {
        t: Rx
      } = (0, Tx.J)(), tx = rx.i[Hx], [Ax, bx] = (0, ox.useState)((() => Date.now() >= tx.endsAt.getTime())), [Qx, nx] = (0, ox.useState)("overall"), wx = function(xx, Ex) {
        const {
          userContext: Hx,
          isUserContextUpdating: Kx
        } = (0, Yx.c)(), rx = `${xx}:${Ex}`, [vx, Bx] = (0, ox.useState)({
          requestKey: rx,
          leaderboard: {
            status: "loading"
          }
        });
        return (0, ox.useEffect)((() => {
          if (Kx) return;
          let vx, ox = !1;
          const cx = async () => {
            if ("visible" === document.visibilityState) try {
              const Kx = await fx.d.getGameEventLeaderboard(Hx, {
                event: xx,
                scope: Ex
              });
              ox || Bx({
                requestKey: rx,
                leaderboard: {
                  status: "loaded",
                  leaderboard: Kx
                }
              })
            } catch {
              ox || Bx((xx => xx.requestKey === rx && "loaded" === xx.leaderboard.status ? xx : {
                requestKey: rx,
                leaderboard: {
                  status: "unavailable"
                }
              }))
            }
            ox || (vx = setTimeout(cx, dx))
          };
          return cx(), () => {
            ox = !0, clearTimeout(vx)
          }
        }), [xx, Ex, rx, Hx, Kx]), vx.requestKey === rx ? vx.leaderboard : {
          status: "loading"
        }
      }(Hx, Qx), Dx = function(xx) {
        const Ex = (0, ox.useRef)(null),
          Hx = (0, ox.useRef)(0),
          Kx = (0, ox.useRef)(),
          [rx, vx] = (0, ox.useState)({});
        return (0, ox.useEffect)((() => {
          const rx = null === xx || void 0 === xx ? void 0 : xx.entries;
          if (!rx) return;
          const Bx = new Map(rx.map((xx => [xx.player.name, xx.value]))),
            ox = Ex.current;
          if (Ex.current = Bx, null === ox) return;
          const fx = {};
          for (const [xx, Ex] of Bx) {
            const Kx = ox.get(xx);
            void 0 !== Kx && Ex > Kx && (fx[xx] = {
              amount: Ex - Kx,
              key: Hx.current++
            })
          }
          0 !== Object.keys(fx).length && (vx(fx), clearTimeout(Kx.current), Kx.current = setTimeout((() => {
            vx({})
          }), Gx))
        }), [xx]), (0, ox.useEffect)((() => () => {
          clearTimeout(Kx.current)
        }), []), rx
      }("loaded" === wx.status ? wx.leaderboard : null), Fx = function(xx) {
        const [Ex, Hx] = (0, ox.useState)(null), Kx = "loaded" === xx.status ? xx.leaderboard.goalProgress : void 0;
        return (0, ox.useEffect)((() => {
          Kx && Hx(Kx)
        }), [Kx]), Ex
      }(wx), Xx = px.g[`profileEffect_${tx.prizePack}`], qx = Xx ? null : (0, cx.e)(tx.prizePack);
      if (Ax) return null;
      const gx = "loaded" === wx.status ? wx.leaderboard : null,
        Vx = null !== (Ex = null === gx || void 0 === gx ? void 0 : gx.entries) && void 0 !== Ex ? Ex : null,
        Ix = null !== gx && void 0 !== gx && gx.own && null !== Vx && !Vx.some((xx => xx.isOwn)) ? gx.own : null;
      return (0, Sx.jsx)("section", {
        className: Bx()("GameEventPanel", "AnimFadeIn", {
          GameEventPanelInPlace: vx
        }),
        children: (0, Sx.jsxs)(Kx.b, {
          level: 3,
          size: "medium",
          className: "GameEventPanelCard",
          children: [(0, Sx.jsxs)("div", {
            className: "GameEventPanelInfo",
            children: [(0, Sx.jsxs)("div", {
              className: "GameEventPanelStatus",
              children: [(0, Sx.jsxs)("span", {
                className: "GameEventPanelLive",
                children: [(0, Sx.jsx)("span", {
                  className: "GameEventPanelLiveDot"
                }), Rx("gameEvents:live")]
              }), (0, Sx.jsxs)("span", {
                className: "GameEventPanelEndsIn",
                children: [Rx("gameEvents:endsIn"), (0, Sx.jsx)(Zx.d, {
                  toTime: tx.endsAt,
                  onReachEndOfCountdown: () => {
                    bx(!0)
                  }
                })]
              })]
            }), (0, Sx.jsx)("h2", {
              className: "GameEventPanelTitle",
              children: Rx(tx.titleKey)
            }), tx.descriptionKey && (0, Sx.jsx)("p", {
              className: "GameEventPanelDescription",
              children: Rx(tx.descriptionKey)
            }), (0, Sx.jsxs)("div", {
              className: "GameEventPanelPrize",
              children: [(0, Sx.jsxs)("div", {
                className: "GameEventPanelPrizeSummary",
                children: [(Xx || qx) && (0, Sx.jsxs)("div", {
                  className: "GameEventPanelPrizePreview",
                  children: [Xx && (0, Sx.jsx)(Xx, {}), qx && (0, Sx.jsx)("img", {
                    className: "GameEventPanelPrizeImage",
                    src: qx,
                    alt: ""
                  })]
                }), (0, Sx.jsxs)("div", {
                  className: "GameEventPanelPrizeText",
                  children: [(0, Sx.jsx)("div", {
                    className: "GameEventPanelPrizeLabel",
                    children: Rx("gameEvents:prize")
                  }), (0, Sx.jsx)("div", {
                    className: "GameEventPanelPrizeName",
                    children: Rx(tx.prizeNameKey)
                  })]
                })]
              }), (0, Sx.jsx)(ax, {
                event: tx,
                progress: Fx
              })]
            })]
          }), (0, Sx.jsxs)("div", {
            className: "GameEventPanelLeaderboard",
            children: [(0, Sx.jsxs)("div", {
              className: "GameEventPanelLeaderboardHeader",
              children: [(0, Sx.jsx)("h3", {
                className: "GameEventPanelLeaderboardTitle",
                children: Rx(tx.leaderboard.titleKey)
              }), (0, Sx.jsx)(jx.d, {
                ariaLabel: Rx("gameEvents:leaderboardScope"),
                options: rx.e.map((xx => ({
                  value: xx,
                  label: Rx(`gameEvents:${xx}Scope`)
                }))),
                value: Qx,
                onChange: nx
              })]
            }), "loading" === wx.status && (0, Sx.jsx)("div", {
              className: "GameEventPanelLeaderboardLoader AnimFadeIn",
              children: (0, Sx.jsx)(hx.d, {})
            }), ("unavailable" === wx.status || "loaded" === wx.status && null === Vx) && (0, Sx.jsx)("div", {
              className: "GameEventPanelLeaderboardMessage",
              children: Rx("gameEvents:leaderboardUnavailable")
            }), null !== Vx && 0 === Vx.length && (0, Sx.jsx)("div", {
              className: "GameEventPanelLeaderboardMessage",
              children: Rx("friends" === Qx ? "gameEvents:friendsLeaderboardEmpty" : "gameEvents:leaderboardEmpty")
            }), null !== Vx && Vx.length > 0 && (0, Sx.jsx)("ol", {
              className: "GameEventPanelRows",
              children: Vx.map((xx => {
                const Ex = Dx[xx.player.name];
                return (0, Sx.jsxs)("li", {
                  className: Bx()("GameEventPanelRow", {
                    GameEventPanelRowOwn: xx.isOwn,
                    GameEventPanelRowTop: xx.rank <= 3
                  }),
                  children: [(0, Sx.jsxs)("span", {
                    className: "GameEventPanelRank",
                    children: ["#", xx.rank]
                  }), (0, Sx.jsx)("div", {
                    className: "GameEventPanelPlayer",
                    children: (0, Sx.jsx)(Px.d, {
                      playerSocialPreview: {
                        ...xx.player,
                        location: {
                          status: "offline"
                        }
                      },
                      showLocation: !1
                    })
                  }), void 0 !== Ex && (0, Sx.jsxs)("span", {
                    className: "GameEventPanelGain",
                    children: ["+", Ex.amount.toLocaleString()]
                  }, Ex.key), (0, Sx.jsx)("span", {
                    className: "GameEventPanelScore",
                    children: xx.value.toLocaleString()
                  })]
                }, xx.player.name)
              }))
            }), Ix && (0, Sx.jsxs)("div", {
              className: "GameEventPanelRow GameEventPanelRowOwn GameEventPanelOwnRow",
              children: [(0, Sx.jsxs)("span", {
                className: "GameEventPanelRank",
                children: ["#", Ix.rank.toLocaleString()]
              }), (0, Sx.jsx)("span", {
                className: "GameEventPanelPlayer",
                children: Rx("gameEvents:yourPlace")
              }), (0, Sx.jsx)("span", {
                className: "GameEventPanelScore",
                children: Ix.value.toLocaleString()
              })]
            })]
          }), ux]
        })
      })
    }

    function ax(xx) {
      let {
        event: Ex,
        progress: Hx
      } = xx;
      const {
        t: Kx
      } = (0, Tx.J)(), rx = null !== Hx && Ex.prizeGoals.some(((xx, Ex) => Hx[Ex] >= xx.target));
      let vx = 1 === Ex.prizeGoals.length ? "gameEvents:goalHeading" : "gameEvents:goalsHeading";
      return rx && (vx = "gameEvents:prizeEarned"), (0, Sx.jsxs)("div", {
        className: "GameEventPanelGoals",
        children: [(0, Sx.jsx)("div", {
          className: "GameEventPanelGoalsHeading",
          children: Kx(vx)
        }), (0, Sx.jsx)("div", {
          className: "GameEventPanelGoalRow",
          children: Ex.prizeGoals.map(((xx, Ex) => {
            const rx = null === Hx ? null : Math.min(Hx[Ex], xx.target);
            return (0, Sx.jsxs)(ox.Fragment, {
              children: [Ex > 0 && (0, Sx.jsx)("div", {
                className: "GameEventPanelGoalsOr",
                children: Kx("gameEvents:goalsOr")
              }), (0, Sx.jsxs)("div", {
                className: Bx()("GameEventPanelGoal", {
                  GameEventPanelGoalDone: rx === xx.target
                }),
                children: [(0, Sx.jsx)("span", {
                  className: "GameEventPanelGoalLabel",
                  children: Kx(xx.labelKey)
                }), (0, Sx.jsxs)("div", {
                  className: "GameEventPanelGoalBar",
                  children: [(0, Sx.jsx)("div", {
                    className: "GameEventPanelGoalBarFill",
                    style: {
                      width: (null !== rx && void 0 !== rx ? rx : 0) / xx.target * 100 + "%"
                    }
                  }), null !== rx && (0, Sx.jsxs)("span", {
                    className: "GameEventPanelGoalCount",
                    children: [rx.toLocaleString(), " / ", xx.target.toLocaleString()]
                  })]
                })]
              })]
            }, xx.board)
          }))
        })]
      })
    }
  }
};
Object.freeze(modules);
for (const xx in modules) Object.freeze(modules[xx]);