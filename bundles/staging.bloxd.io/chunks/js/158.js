export const id = 158;
export const ids = [158];
export const modules = {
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
  },
  40171: (xx, Ex, Hx) => {
    Hx.r(Ex), Hx.d(Ex, {
      default: () => lE
    });
    var Kx = Hx(1475),
      rx = Hx(452),
      vx = Hx(4761),
      Bx = Hx(4718),
      ox = Hx(4775),
      fx = Hx(6012),
      cx = Hx(1391),
      Tx = Hx(42),
      px = Hx(2185),
      hx = Hx(1670),
      Px = Hx(1772),
      Zx = Hx(1311),
      jx = Hx.n(Zx),
      Yx = Hx(2105),
      Sx = Hx(76),
      dx = Hx(89),
      Gx = Hx(2855),
      ux = Hx(136),
      ax = Hx(1957),
      Rx = Hx(1326),
      tx = Hx(5873),
      Ax = Hx(6449),
      bx = Hx(4338),
      Qx = Hx(2395),
      nx = Hx(5991),
      wx = Hx(40180),
      Dx = Hx(1873),
      Fx = Hx(1935),
      Xx = Hx(1287),
      qx = Hx(1190),
      gx = Hx(5980),
      Vx = Hx(1482);

    function Ix(xx) {
      let {
        gameNameWithVariation: Ex
      } = xx;
      const Hx = (0, Dx.w)(Ex),
        [Kx, rx] = (0, Sx.useState)(null);
      if ((0, Sx.useEffect)((() => {
          if (!Hx) return;
          let xx = !0;
          return (0, Fx.k)(Hx).then((Ex => {
            xx && rx(Ex)
          })).catch((xx => {
            console.error(`Failed to load the page copy for ${Hx.name}`, xx)
          })), () => {
            xx = !1
          }
        }), [Hx]), !Hx || !Kx || Kx.name !== Hx.name) return null;
      const vx = (0, Fx.i)(Kx),
        Bx = new Set((0, Xx.c)((0, qx.o)()).map((xx => (0, Dx.p)(xx)))),
        ox = Kx.similarGames.filter((xx => Bx.has((0, Dx.p)(xx))));
      return (0, Vx.jsx)("div", {
        className: "GamePageContent",
        children: (0, Vx.jsxs)("div", {
          className: "GamePageContentColumns",
          children: [(0, Vx.jsxs)("section", {
            className: "GamePageContentSection",
            children: [(0, Vx.jsx)("h2", {
              children: vx.whatIs
            }), Kx.whatIs.map((xx => (0, Vx.jsx)("p", {
              children: xx
            }, xx)))]
          }), (0, Vx.jsxs)("section", {
            className: "GamePageContentSection",
            children: [(0, Vx.jsx)("h2", {
              children: vx.howToPlay
            }), Kx.howToPlay.map((xx => (0, Vx.jsx)("p", {
              children: xx
            }, xx)))]
          }), (0, Vx.jsxs)("section", {
            className: "GamePageContentSection",
            children: [(0, Vx.jsx)("h2", {
              children: vx.features
            }), (0, Vx.jsx)("ul", {
              children: Kx.features.map((xx => (0, Vx.jsx)("li", {
                children: xx
              }, xx)))
            })]
          }), (0, Vx.jsxs)("aside", {
            className: "GamePageContentSection",
            children: [(0, Vx.jsx)("h2", {
              children: vx.tips
            }), (0, Vx.jsx)("ul", {
              children: Kx.tips.map((xx => (0, Vx.jsx)("li", {
                children: xx
              }, xx)))
            })]
          }), (0, Vx.jsxs)("section", {
            className: "GamePageContentSection GamePageContentFaq",
            children: [(0, Vx.jsx)("h2", {
              children: vx.faq
            }), Kx.faq.map((xx => {
              let {
                question: Ex,
                answer: Hx
              } = xx;
              return (0, Vx.jsxs)("div", {
                className: "GamePageContentFaqItem",
                children: [(0, Vx.jsx)("h3", {
                  children: Ex
                }), (0, Vx.jsx)("p", {
                  children: Hx
                })]
              }, Ex)
            }))]
          }), ox.length > 0 && (0, Vx.jsxs)("nav", {
            className: "GamePageContentSection GamePageContentSimilarGamesSection",
            children: [(0, Vx.jsx)("h2", {
              children: vx.similarGames
            }), (0, Vx.jsx)("ul", {
              className: "GamePageContentSimilarGames",
              children: ox.map((xx => (0, Vx.jsx)("li", {
                children: (0, Vx.jsx)(gx.d, {
                  source: {
                    type: "game",
                    gameNameWithVariation: xx
                  },
                  entrySource: "other",
                  gameWidth: "100%",
                  useLongRatio: !0
                })
              }, xx)))
            })]
          })]
        })
      })
    }
    var lx = Hx(1781),
      yx = Hx(1700),
      Ux = Hx(113),
      kx = Hx(1834),
      Mx = Hx(1331),
      Jx = Hx(37576),
      ex = Hx(2041),
      mx = Hx(1857),
      Lx = Hx(1845),
      Ox = Hx(1953),
      Wx = Hx(1798),
      ix = Hx(1662),
      zx = Hx(2824),
      Nx = Hx(4559),
      Cx = Hx(751),
      sx = Hx(742),
      xE = Hx(468),
      EE = Hx(1273),
      HE = Hx(1870),
      KE = Hx(1153),
      rE = Hx(1149),
      vE = Hx(25),
      BE = Hx(4235),
      oE = Hx(139),
      fE = Hx(4211),
      cE = Hx(444),
      TE = Hx(8882),
      pE = Hx(2764),
      hE = Hx(1505);

    function PE(xx) {
      let {
        preview: Ex,
        isBroken: Hx
      } = xx;
      const Kx = null === Ex ? null : (0, Bx.g)(Ex, "small"),
        rx = (0, vx.g)(null !== Kx && void 0 !== Kx ? Kx : Bx.o);
      return null === Ex ? (0, Vx.jsx)("div", {
        className: jx()("FeaturedGamesPopupSlotThumbnail FeaturedGamesPopupSlotThumbnailEmpty", {
          FeaturedGamesPopupSlotThumbnailBroken: Hx
        }),
        children: (0, Vx.jsx)(yx.c, {
          name: Hx ? "triangle-exclamation" : "star"
        })
      }) : (0, Vx.jsx)("div", {
        className: jx()("FeaturedGamesPopupSlotThumbnail", fx.f),
        style: (0, fx.d)(rx),
        role: "img",
        "aria-label": Ex.name,
        children: (0, Vx.jsx)(fx.b, {
          image: rx
        })
      })
    }

    function ZE(xx) {
      let {
        schematicId: Ex,
        gameName: Hx
      } = xx;
      const {
        userContext: Kx
      } = (0, Rx.c)(), vx = (0, pE.b)(), [Bx, ox] = (0, Sx.useState)(null), [fx, cx] = (0, Sx.useState)(null), [Tx, px] = (0, Sx.useState)(!1), hx = (0, Sx.useCallback)((() => {
        cx(null), kx.d.getFeaturedGames(Kx).then((xx => {
          vx.current && ox(xx.slots)
        })).catch((xx => {
          console.error("Failed to get featured games", xx), vx.current && cx("Failed to load featured games")
        }))
      }), [Kx, vx]);
      (0, Sx.useEffect)((() => {
        hx()
      }), [hx]);
      const Zx = (xx, Ex) => {
        Tx || (px(!0), kx.d.setFeaturedGame(Kx, xx, Ex).then((() => {
          vx.current && hx()
        })).catch((xx => {
          console.error("Failed to set featured game", xx), vx.current && cx("Failed to update the featured slot")
        })).finally((() => {
          vx.current && px(!1)
        })))
      };
      return (0, Vx.jsxs)("div", {
        className: "FeaturedGamesPopupBody",
        children: [(0, Vx.jsx)(hE.e, {
          role: "heading",
          "aria-level": 1,
          children: "Featured Games"
        }), !Bx && !fx && (0, Vx.jsx)("div", {
          className: "FeaturedGamesPopupLoader",
          children: (0, Vx.jsx)(lx.d, {})
        }), fx && (0, Vx.jsx)("div", {
          className: "FeaturedGamesPopupError",
          children: fx
        }), Bx && (0, Vx.jsxs)(Vx.Fragment, {
          children: [(0, Vx.jsx)("div", {
            className: "FeaturedGamesPopupSlots",
            children: Bx.map((xx => {
              const Hx = xx.schematicId === Ex,
                Kx = null === xx.schematicId,
                {
                  categoryGroup: vx
                } = rx.O[xx.slotId];
              return (0, Vx.jsxs)("div", {
                className: "FeaturedGamesPopupSlot",
                children: [(0, Vx.jsx)(PE, {
                  preview: xx.preview,
                  isBroken: !Kx
                }), (0, Vx.jsxs)("div", {
                  className: "FeaturedGamesPopupSlotText",
                  children: [(0, Vx.jsxs)("div", {
                    className: "FeaturedGamesPopupSlotLabel",
                    children: [(0, rx.kb)(vx), " \xb7 position", " ", (0, rx.S)(xx.slotId, rx.Pb) + 1, " of", " ", (0, rx.Nb)(vx, rx.Pb)]
                  }), Kx && (0, Vx.jsx)("div", {
                    className: "FeaturedGamesPopupSlotEmpty",
                    children: "Empty"
                  }), !Kx && null !== xx.preview && (0, Vx.jsx)("div", {
                    className: "FeaturedGamesPopupSlotGame",
                    children: xx.preview.name
                  }), !Kx && null === xx.preview && (0, Vx.jsxs)("div", {
                    className: "FeaturedGamesPopupSlotMissing",
                    children: [(0, Vx.jsx)(yx.c, {
                      name: "triangle-exclamation"
                    }), " Pinned game is no longer published"]
                  })]
                }), (0, Vx.jsxs)("div", {
                  className: "FeaturedGamesPopupSlotActions",
                  children: [Kx && (0, Vx.jsxs)(Px.u, {
                    className: "FeaturedGamesPopupSlotButton",
                    onClick: () => {
                      Zx(xx.slotId, Ex)
                    },
                    disabled: Tx,
                    children: [(0, Vx.jsx)(yx.c, {
                      name: "star"
                    }), " Feature here"]
                  }), !Kx && !Hx && (0, Vx.jsxs)(Px.ab, {
                    className: "FeaturedGamesPopupSlotButton",
                    onClick: () => {
                      Zx(xx.slotId, Ex)
                    },
                    disabled: Tx,
                    children: [(0, Vx.jsx)(yx.c, {
                      name: "star"
                    }), " Replace"]
                  }), !Kx && (0, Vx.jsxs)(Px.W, {
                    className: "FeaturedGamesPopupSlotButton",
                    onClick: () => {
                      Zx(xx.slotId, null)
                    },
                    disabled: Tx,
                    children: [(0, Vx.jsx)(yx.c, {
                      name: "xmark"
                    }), " Clear"]
                  })]
                })]
              }, xx.slotId)
            }))
          }), (0, Vx.jsx)("p", {
            className: "FeaturedGamesPopupHint",
            children: "A game leaves its slot once it ranks higher on its own."
          })]
        })]
      })
    }
    var jE = Hx(6708),
      YE = Hx(6489),
      SE = Hx(5896);
    const dE = 8,
      GE = 12;

    function uE(xx) {
      let {
        customLobbies: Ex,
        favouriteLobbies: Hx,
        toggleLikeLobby: Kx,
        showReport: rx
      } = xx;
      const [vx, Bx] = (0, Sx.useState)(dE);
      return (0, Sx.useEffect)((() => {
        if (vx >= Ex.length) return;
        let xx = !0;
        return (0, SE.d)().then((() => {
          xx && Bx(vx + GE)
        })), () => {
          xx = !1
        }
      }), [vx, Ex.length]), (0, Vx.jsx)(Vx.Fragment, {
        children: Ex.slice(0, vx).map((xx => (0, Vx.jsx)(YE.f, {
          customLobby: xx,
          favouriteLobbies: Hx,
          toggleLikeLobby: Kx,
          showReport: rx
        }, xx.name)))
      })
    }
    var aE = Hx(6494),
      RE = Hx(6512),
      tE = Hx(6467),
      AE = Hx(6048),
      bE = Hx(6646),
      QE = Hx(2847),
      nE = Hx(2003);
    var wE = Hx(11695);
    var DE = Hx(420);
    const FE = {
      skyblock: [Hx(40183).b]
    };
    var XE = Hx(735);
    const qE = {
      listedVariations: null,
      backgroundImage: Bx.o,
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

    function gE(xx, Ex) {
      const Hx = oE.l[xx.schematicId];
      return {
        listedVariations: [],
        backgroundImage: (0, Bx.g)(xx, "large"),
        badges: [],
        category: xx.gameCategory,
        title: void 0 !== (null === Hx || void 0 === Hx ? void 0 : Hx.title) ? Ex(Hx.title) : xx.name,
        variationTitle: null,
        description: void 0 !== (null === Hx || void 0 === Hx ? void 0 : Hx.description) ? Ex(Hx.description) : xx.description,
        ownerSocialPreviewWithoutLocation: "owner" in xx ? xx.owner : null,
        ccu: xx.ccu,
        favourites: xx.favourites,
        isFavourite: null,
        useRejoinLastLobbyButton: "persistWorld" in xx ? xx.persistWorld : null,
        showWorldsInsteadOfCustomLobbies: !1,
        canCreateCustomLobbies: !0,
        countdownInformation: null
      }
    }

    function VE(xx) {
      var Ex, Hx, Kx;
      return null !== (Ex = null !== (Hx = (0, DE.n)() ? function(xx) {
        for (const [Ex, Hx] of Object.entries(FE)) {
          const Kx = [Ex, ...Hx.map((xx => (0, xE.Rb)(Ex, xx)))];
          if (Kx.includes(xx)) return Kx
        }
        return null
      }(xx) : null) && void 0 !== Hx ? Hx : null === (Kx = oE.d[xx]) || void 0 === Kx ? void 0 : Kx.listedVariations) && void 0 !== Ex ? Ex : null
    }
    const IE = (0, fE.c)() ? (0, Sx.lazy)((() => Promise.all([Hx.e(288), Hx.e(318), Hx.e(287), Hx.e(299), Hx.e(270)]).then((() => Hx(53027))))) : null;

    function lE() {
      const {
        gameNameWithVariation: xx
      } = (0, mx.w)();
      if ((0, Sx.useEffect)(AE.q, []), xx && (0, Cx.t)(xx)) return (0, Vx.jsx)(yE, {
        urlId: xx
      }, xx);
      const Ex = xx && (0, sx.l)(xx) ? xx : "firstParty";
      return (0, Vx.jsx)(kE, {}, Ex)
    }

    function yE(xx) {
      let {
        urlId: Ex
      } = xx;
      const {
        t: Hx
      } = (0, cx.J)(), {
        userContext: Kx,
        isUserContextUpdating: rx
      } = (0, Rx.c)(), vx = (0, Sx.useMemo)((() => (0, ex.i)(Ex)), [Ex]);
      (0, Sx.useMemo)((() => {
        if (null === vx) return;
        const xx = Mx.userContextManager.peekCurrentUserContext();
        (null !== xx ? kx.d.getGame(xx, vx.schematicId) : Mx.userContextManager.getCurrentUserContext().then((xx => kx.d.getGame(xx, vx.schematicId)))).catch((xx => {
          null === (0, kx.k)(xx) && console.error(`Failed to get the custom game ${vx.schematicId}`, xx), (0, ex.f)(Ex)
        }))
      }), [vx, Ex]);
      const [Bx, ox] = (0, Sx.useState)(null), fx = (0, Jx.c)();
      (0, Sx.useEffect)((() => {
        if (null !== vx || rx) return;
        let xx = !0;
        return kx.d.getGameByUrlId(Kx, Ex).then((Kx => {
          xx && (Kx.takenDown ? UE(Hx, Kx) : ox({
            urlId: Ex,
            game: Kx
          }))
        })).catch((Kx => {
          const rx = null !== (0, kx.k)(Kx);
          rx || console.error(`Failed to find the custom game with urlId ${Ex}`, Kx), xx && (rx ? UE(Hx, null) : (0, Lx.navigateToHomePage)())
        })), () => {
          xx = !1
        }
      }), [Ex, vx, rx, Kx, Hx]);
      const Tx = null !== vx && void 0 !== vx ? vx : (null === Bx || void 0 === Bx ? void 0 : Bx.urlId) === Ex ? Bx.game : null;
      return null === Tx ? (0, Vx.jsx)(lx.d, {}) : fx ? (0, Vx.jsx)(kE, {
        gameNameWithVariation: (0, sx.t)(Tx.schematicId),
        knownCustomGame: Tx
      }, Tx.schematicId) : null
    }

    function UE(xx, Ex) {
      (0, Lx.navigateToHomePage)(), (0, wE.h)(xx, Ex)
    }

    function kE(xx) {
      var Ex, Hx, ox, Zx, Fx, Xx, qx, gx;
      let {
        gameNameWithVariation: lx,
        knownCustomGame: Mx = null
      } = xx;
      const {
        t: Jx
      } = (0, cx.J)();
      (0, BE.i)();
      const ex = (0, BE.o)(),
        {
          userContext: Wx,
          isUserContextUpdating: Cx
        } = (0, Rx.c)(),
        fE = (0, tE.e)(),
        pE = (0, Lx.useNavigatePreserveSearch)(),
        hE = (0, mx.w)(),
        PE = (0, Sx.useMemo)((() => lx ? {
          gameNameWithVariation: lx
        } : hE), [lx, hE]),
        SE = (0, KE.l)(PE),
        dE = (0, Sx.useMemo)((() => {
          const xx = function(xx) {
            var Ex, Hx;
            const Kx = VE(xx);
            if (!Kx || 0 === Kx.length || Kx.includes(xx)) return xx;
            const rx = Tx.j.getItem((0, Gx.j)(xx));
            if (rx && Kx.includes(rx)) return rx;
            return null !== (Ex = null === (Hx = oE.d[xx]) || void 0 === Hx ? void 0 : Hx.defaultListedVariation) && void 0 !== Ex ? Ex : Kx[0]
          }(SE.gameNameWithVariation);
          return xx === SE.gameNameWithVariation ? SE : {
            ...SE,
            gameNameWithVariation: xx
          }
        }), [SE]);
      (0, Sx.useEffect)((() => {
        const xx = SE.gameNameWithVariation;
        dE.gameNameWithVariation !== xx && xx !== (0, xE.Vb)(xx) && pE((0, Dx.r)(dE.gameNameWithVariation), {
          replace: !0
        })
      }), [dE.gameNameWithVariation, SE.gameNameWithVariation, pE]);
      const GE = (0, QE.n)({
        kind: "play",
        gameNameWithVariation: dE.gameNameWithVariation,
        lobbyName: null
      });
      var AE;
      AE = SE.gameNameWithVariation, (0, Sx.useEffect)((() => (nE.c.setViewingGame(AE), () => {
        nE.c.setViewingGame(null)
      })), [AE]);
      const [wE, DE] = (0, Sx.useState)(""), FE = Sx.useRef(null), [lE, yE] = (0, Sx.useState)(), kE = (0, sx.l)(dE.gameNameWithVariation), JE = (0, Sx.useMemo)((() => kE ? null : function(xx, Ex, Hx) {
        var Kx, rx;
        const vx = oE.d[xx];
        return (0, XE.F)(vx) ? null : {
          listedVariations: VE(xx),
          backgroundImage: (0, Bx.l)(xx, (0, Bx.d)(vx)),
          badges: (0, px.filterBadges)(vx.badges),
          category: vx.type,
          title: Hx(vx.title),
          variationTitle: vx.variationTitle ? Hx(vx.variationTitle) : null,
          description: Hx(vx.description),
          ownerSocialPreviewWithoutLocation: null,
          ccu: null !== Ex ? null !== (Kx = Ex[xx]) && void 0 !== Kx ? Kx : 0 : null,
          favourites: null,
          isFavourite: null,
          useRejoinLastLobbyButton: vx.useRejoinLastLobbyButton,
          showWorldsInsteadOfCustomLobbies: vx.showWorldsInsteadOfCustomLobbies,
          canCreateCustomLobbies: null === (rx = vx.canCreateCustomLobbies) || void 0 === rx || rx,
          countdownInformation: (0, Gx.g)(xx)
        }
      }(dE.gameNameWithVariation, ex, Jx)), [kE, dE.gameNameWithVariation, ex, Jx]), [eE, mE] = (0, Sx.useState)(!1), [LE, OE] = (0, Sx.useState)(null), [WE, iE] = (0, Sx.useState)((() => Mx ? gE(Mx, Jx) : qE)), zE = null !== JE && void 0 !== JE ? JE : WE, [NE] = (0, Sx.useState)(zE === qE), CE = (0, vx.g)(zE.backgroundImage, {
        keepPrevious: !0,
        decode: !0
      }), {
        recentlyPlayedPublicLobbies: sE,
        recentlyPlayedCustomLobbies: xH
      } = (0, Sx.useMemo)((() => function(xx, Ex, Hx, Kx) {
        var rx;
        const vx = xx => {
            const Hx = (0, sx.p)(xx),
              Kx = Ex.find((Ex => "custom" === Ex.type ? Ex.schematicId === Hx : Ex.gameNameWithVariation === xx));
            return Kx ? [...Kx.recentLobbies] : []
          },
          Bx = (0, px.getRecentGameNameWithVariationLobbiesKey)(xx),
          ox = null !== (rx = Tx.j.getItem(Bx)) && void 0 !== rx ? rx : [],
          fx = [...vx(xx), ...ox],
          cx = [];
        for (const Tx of fx)(0, cE.D)(Tx) && !cx.includes(Tx) && cx.push(Tx);
        let hx = fx;
        if (Hx) {
          const xx = vx("classic_worlds"),
            Ex = fx.filter((Ex => !xx.includes(Ex)));
          hx = [...xx, ...Ex]
        }
        const Px = [],
          Zx = !1 === Kx ? [] : hx;
        for (const Tx of Zx)(0, cE.D)(Tx) || Px.includes(Tx) || Px.push(Tx);
        return {
          recentlyPlayedPublicLobbies: cx,
          recentlyPlayedCustomLobbies: Px
        }
      }(dE.gameNameWithVariation, fE, zE.showWorldsInsteadOfCustomLobbies, zE.canCreateCustomLobbies)), [dE.gameNameWithVariation, fE, zE.showWorldsInsteadOfCustomLobbies, zE.canCreateCustomLobbies]), [EH, HH] = (0, Sx.useState)(!0), [KH, rH] = (0, Sx.useState)([]), [vH, BH] = (0, Sx.useState)(null), [oH, fH] = (0, Sx.useState)("explore"), cH = (0, Sx.useRef)(!1), TH = (0, Sx.useCallback)((xx => {
        (0, dx.unstable_batchedUpdates)((() => {
          yE(xx), iE((Ex => ({
            ...gE(xx, Jx),
            isFavourite: Ex.isFavourite
          })))
        }))
      }), [Jx]);
      (0, Sx.useEffect)((() => {
        null === vE.d.get("gameEntrySource") && (0, vE.i)("gameInformationPageDirect")
      }), []);
      const pH = (0, Sx.useRef)(null);
      (0, Sx.useEffect)((() => {
        const xx = xx => {
            pH.current = xx.target instanceof Element ? xx.target.closest("a, button") : null
          },
          Ex = xx => {
            "Tab" === xx.key && (pH.current = null)
          };
        return document.addEventListener("pointerdown", xx, !0), document.addEventListener("keydown", Ex, !0), () => {
          document.removeEventListener("pointerdown", xx, !0), document.removeEventListener("keydown", Ex, !0)
        }
      }), []), (0, tx.c)("Enter", (xx => {
        const Ex = xx.target instanceof Element ? xx.target : null;
        if (xx.defaultPrevented || null !== Ex && void 0 !== Ex && Ex.closest("input, textarea, select")) return;
        const Hx = null === Ex || void 0 === Ex ? void 0 : Ex.closest("a, button");
        Hx && Hx !== pH.current || (xx.preventDefault(), RH())
      })), (0, Ax.e)(Lx.navigateToHomePage);
      const hH = sE.length > 0 || xH.length > 0,
        PH = sE[0],
        ZH = GE.asksLeader || !zE.useRejoinLastLobbyButton || 0 === sE.length,
        jH = kE && null === zE.ownerSocialPreviewWithoutLocation,
        YH = Wx.getPlayerName() === (null === lE || void 0 === lE || null === (Ex = lE.owner) || void 0 === Ex ? void 0 : Ex.name),
        SH = null !== (Hx = null === (ox = zE.badges.find((xx => "event" === xx.type))) || void 0 === ox ? void 0 : ox.event) && void 0 !== Hx ? Hx : null,
        dH = ZH ? Px.m : Px.f,
        GH = function(xx, Ex, Hx, Kx) {
          const rx = void 0 === Ex || Hx ? null : Kx("homePage:rejoinLobbyNumber", {
            number: Ex
          });
          return xx.length > 0 ? {
            target: xx,
            label: Kx("general:join"),
            reserveLabel: rx
          } : {
            target: Ex,
            label: null !== rx && void 0 !== rx ? rx : Kx("general:join"),
            reserveLabel: null
          }
        }(wE, PH, !ZH, Jx),
        uH = (0, Vx.jsx)(hx.g, {
          tooltipInner: (0, Vx.jsx)("div", {
            children: Jx("homePage:quickPlayInfo")
          }),
          hoverOnly: !0,
          children: (0, Vx.jsx)(dH, {
            className: "GameInformationButton",
            padDefaultFocus: ZH,
            disabled: GE.requested,
            onClick: () => {
              RH()
            },
            children: (0, Vx.jsxs)("div", {
              className: "GameInformationButtonInner",
              children: [ZH && !GE.requested && (0, Vx.jsxs)(Vx.Fragment, {
                children: [(0, Vx.jsx)(yx.c, {
                  name: "play"
                }), " "]
              }), (0, QE.e)(Jx, GE, "homePage:quickPlay")]
            })
          })
        });
      (0, Sx.useEffect)((() => {
        if (!kE || Cx) return;
        let xx = !0;
        const Ex = (0, sx.p)(dE.gameNameWithVariation);
        return kx.d.getGame(Wx, Ex).then((Ex => {
          xx && (Ex.takenDown ? OE({
            ownGame: Ex
          }) : TH(Ex))
        })).catch((Ex => {
          const Hx = null !== (0, kx.k)(Ex);
          Hx || console.error("Failed to get Custom Game information", Ex), xx && (Hx ? OE({
            ownGame: null
          }) : (0, Lx.navigateToHomePage)())
        })), kx.d.getFavouriteGames(Wx).then((Hx => {
          xx && iE((xx => ({
            ...xx,
            isFavourite: Hx.includes(Ex)
          })))
        })).catch((Ex => {
          console.error("Failed to get favourite games", Ex), xx && mE(!0)
        })), () => {
          xx = !1
        }
      }), [kE, Cx, dE.gameNameWithVariation, TH, Wx]), (0, Sx.useEffect)((() => {
        null !== LE && UE(Jx, LE.ownGame)
      }), [LE, Jx]);
      const aH = !kE && null === JE;

      function RH(xx) {
        (0, QE.k)(dE.gameNameWithVariation, null !== xx && void 0 !== xx ? xx : null, "game_page", void 0 !== xx) || function(xx) {
          (0, bE.e)();
          const Ex = void 0 === xx ? (0, rE.f)() : null;
          pE(null !== Ex && void 0 !== Ex ? Ex : (0, ux.b)(dE.gameNameWithVariation, xx))
        }(xx)
      }(0, Sx.useEffect)((() => {
        aH && (0, Lx.navigateToHomePage)()
      }), [aH]), (0, Sx.useEffect)((() => {
        if (!1 === zE.canCreateCustomLobbies) return;
        let xx = !0;
        return null !== zE.showWorldsInsteadOfCustomLobbies && !1 === Cx && (HH(!0), kx.d.getFavouriteLobbies(Wx).then((xx => {
          BH(xx)
        })), kx.d.getOpenCustomLobbies(Wx, {
          gameNameWithVariation: zE.showWorldsInsteadOfCustomLobbies ? "classic" : dE.gameNameWithVariation,
          onlyOwnedLobbies: "owned" === oH,
          onlyFavouriteLobbies: "favourite" === oH
        }).then((Ex => {
          xx && (0, dx.unstable_batchedUpdates)((() => {
            rH(Ex), HH(!1)
          }))
        })).catch((Ex => {
          console.error("Failed to get open custom lobbies", Ex), xx && HH(!1)
        }))), () => {
          xx = !1
        }
      }), [Cx, dE, oH, zE.showWorldsInsteadOfCustomLobbies, zE.canCreateCustomLobbies, Wx]);
      const tH = (0, Sx.useCallback)((async xx => {
          try {
            if (!vH) return;
            vH.includes(xx) ? (kx.d.unfavouriteLobby(Wx, xx), BH(vH.filter((Ex => Ex !== xx)))) : (kx.d.favouriteLobby(Wx, xx).catch((xx => {
              console.error("Failed to favourite lobby", xx)
            })), BH([...vH, xx]))
          } catch (Ex) {
            console.error("Failed to like lobby", Ex)
          }
        }), [Wx, vH]),
        AH = (null === lE || void 0 === lE ? void 0 : lE.schematicId) === (0, sx.p)(SE.gameNameWithVariation) ? lE : null,
        bH = AH && (0, Dx.y)(SE.gameNameWithVariation, (xx => Jx(xx)), AH);
      (0, Ox.i)(AH && (0, Dx.r)(SE.gameNameWithVariation, AH));
      const QH = Ux.featureFlags.canUseCustomLobbies && !0 === zE.canCreateCustomLobbies;
      (0, Sx.useEffect)((() => {
        QH && (0, zx.h)()
      }), [QH]);
      const nH = (0, Vx.jsx)("div", {
        className: "GameInformationPageContentAnchor",
        children: (0, Vx.jsx)(Ix, {
          gameNameWithVariation: dE.gameNameWithVariation
        })
      });
      return (0, Vx.jsx)(Vx.Fragment, {
        children: (0, Vx.jsxs)("article", {
          className: jx()("GameInformation", {
            GameInformationFadeIn: NE,
            GameInformationReleaseCountdown: "releaseCountdown" === (null === (Zx = zE.countdownInformation) || void 0 === Zx ? void 0 : Zx.type)
          }),
          children: [bH && (0, Vx.jsx)(ax.b, {
            meta: bH
          }), (0, Vx.jsxs)("div", {
            className: "GameInformationInner",
            children: [(0, Vx.jsxs)("div", {
              className: "GameInformationTop",
              children: [(0, Vx.jsxs)("div", {
                className: "GameInformationTopBackgroundContainer",
                children: [(0, Vx.jsx)("div", {
                  className: "GameInformationTopBackgroundColor"
                }), (0, Vx.jsx)("div", {
                  className: jx()("GameInformationTopBackgroundImage", fx.f),
                  style: (0, fx.d)(CE),
                  children: (0, Vx.jsx)(fx.b, {
                    image: CE
                  })
                })]
              }), (0, Vx.jsxs)("div", {
                className: "GameInformationTopLeft",
                children: [(0, Vx.jsx)(jE.b, {}), (0, Vx.jsxs)("div", {
                  className: "GameInformationTopLeftBody",
                  children: [(0, Vx.jsxs)("div", {
                    className: "GameInformationHeader",
                    children: [(0, Vx.jsxs)("div", {
                      className: jx()("GameInformationHeaderTagList", {
                        GameInformationHeaderTagListPending: jH
                      }),
                      children: [zE.badges.map((xx => (0, Vx.jsx)(Kx.b, {
                        level: 3,
                        surface: "page",
                        className: `GameInformationHeaderTag AnimFadeInScaleUp ${xx.type}`,
                        children: (0, Vx.jsx)(nx.c, {
                          badge: xx
                        })
                      }, xx.type))), kE && (0, Vx.jsx)(Kx.b, {
                        level: 3,
                        surface: "page",
                        className: "GameInformationHeaderTag playerCrafted AnimFadeInScaleUp",
                        children: (0, Vx.jsx)(Qx.c, {
                          text: (0, rx.fb)({
                            type: "playerCrafted"
                          })
                        })
                      }), zE.category && (0, Vx.jsx)(Kx.b, {
                        level: 3,
                        surface: "page",
                        className: "GameInformationHeaderTag CustomGameCategory AnimFadeInScaleUp",
                        children: (0, Vx.jsx)(Qx.c, {
                          text: [{
                            str: (0, rx.gb)(zE.category).toUpperCase()
                          }]
                        })
                      }), null !== zE.ccu && (0, Vx.jsxs)(Kx.b, {
                        level: 3,
                        surface: "raised",
                        className: "CustomGameChip CustomGameChipCcu AnimFadeIn",
                        children: [(0, Vx.jsx)(yx.c, {
                          name: "user"
                        }), (0, cE.L)(zE.ccu), " online"]
                      }), null !== zE.ownerSocialPreviewWithoutLocation && (0, Vx.jsxs)(Kx.b, {
                        level: 3,
                        surface: "raised",
                        className: "CustomGameChip CustomGameChipOwner AnimFadeIn",
                        children: [(0, Vx.jsx)("span", {
                          children: "Made by"
                        }), (0, Vx.jsx)(Nx.d, {
                          playerSocialPreview: {
                            ...zE.ownerSocialPreviewWithoutLocation,
                            location: {
                              status: "offline"
                            }
                          },
                          showLocation: !1,
                          linkToProfile: !0
                        })]
                      }), jH && (0, Vx.jsxs)(Kx.b, {
                        level: 3,
                        surface: "raised",
                        className: "CustomGameChip CustomGameChipOwner",
                        children: [(0, Vx.jsx)("span", {
                          children: "Made by"
                        }), (0, Vx.jsx)("div", {
                          className: "CustomGameChipOwnerPlaceholder"
                        })]
                      }), null !== zE.favourites && (null !== zE.isFavourite || kE && !eE) && (0, Vx.jsx)(Px.C, {
                        onClick: () => {
                          ! function() {
                            if (!0 !== cH.current && (cH.current = !0, null !== zE.isFavourite)) {
                              const xx = (0, sx.p)(dE.gameNameWithVariation);
                              let Ex;
                              zE.isFavourite ? (Ex = -1, kx.d.unfavouriteGame(Wx, xx).catch((xx => {
                                console.error("Failed to get unfavourite game", xx)
                              })).finally((() => {
                                cH.current = !1
                              }))) : (Ex = 1, kx.d.favouriteGame(Wx, xx).catch((xx => {
                                console.error("Failed to get favourite game", xx)
                              })).finally((() => {
                                cH.current = !1
                              }))), iE((xx => ({
                                ...xx,
                                isFavourite: !xx.isFavourite
                              }))), iE((xx => ({
                                ...xx,
                                favourites: xx.favourites + Ex
                              })))
                            }
                          }()
                        },
                        isLiked: null !== (Fx = zE.isFavourite) && void 0 !== Fx && Fx,
                        disabled: null === zE.isFavourite,
                        className: jx()("CustomGameChip AnimFadeIn", {
                          CustomGameChipPending: null === zE.isFavourite
                        })
                      }, null === zE.isFavourite ? "pending" : "known"), kE && !jH && Ux.featureFlags.useSocialFeatures && !YH && (0, Vx.jsx)(aE.b, {
                        targetType: "customGame",
                        targetId: (0, sx.p)(dE.gameNameWithVariation),
                        className: "CustomGameChip AnimFadeIn"
                      }), (Wx.playerHasRank("developer") || Wx.playerHasRank("admin") && YH) && (0, Vx.jsxs)(Px.m, {
                        className: "CustomGameChip AnimFadeIn",
                        onClick: () => {
                          pE((0, HE.p)((0, EE.h)(dE.gameNameWithVariation, !0)))
                        },
                        children: [(0, Vx.jsx)(yx.c, {
                          name: "star-christmas"
                        }), " ", Jx("studio:viewInStudio")]
                      }), kE && Wx.playerHasRank("developer") && (0, Vx.jsxs)(Px.f, {
                        className: "CustomGameChip AnimFadeIn",
                        onClick: () => {
                          (0, TE.d)({
                            schematicId: (0, sx.p)(dE.gameNameWithVariation),
                            canOverride: !0
                          })
                        },
                        children: [(0, Vx.jsx)(yx.c, {
                          name: "circle-info"
                        }), " Approval Info"]
                      }), kE && Wx.playerHasRank("developer") && (0, Vx.jsxs)(Px.f, {
                        className: "CustomGameChip AnimFadeIn",
                        onClick: () => {
                          ix.NotificationProvider.showCustomPopup({
                            body: () => (0, Vx.jsx)(ZE, {
                              schematicId: (0, sx.p)(dE.gameNameWithVariation),
                              gameName: zE.title
                            }),
                            middleScreenPopupClassName: "FeaturedGamesPopup",
                            onClose: () => {},
                            unlockPointerKey: "featuredGamesPopup"
                          })
                        },
                        children: [(0, Vx.jsx)(yx.c, {
                          name: "star"
                        }), " Featured Games"]
                      }), "updateCountdown" === (null === (Xx = zE.countdownInformation) || void 0 === Xx ? void 0 : Xx.type) && (0, Vx.jsxs)(Kx.b, {
                        level: 3,
                        className: "CustomGameChip GameChipUpdateCountdown AnimFadeIn",
                        children: [(0, Vx.jsxs)("div", {
                          className: "GameChipUpdateCountdownTop",
                          children: ["Update in ", (0, Vx.jsx)(bx.d, {
                            toTime: zE.countdownInformation.countdownToTime
                          })]
                        }), (0, Vx.jsx)("div", {
                          className: "GameChipUpdateCountdownBottom",
                          children: zE.countdownInformation.previewText
                        })]
                      })]
                    }, jH ? "pending" : "shown"), (0, Vx.jsxs)("header", {
                      className: "GameInformationTitle",
                      children: [(0, Vx.jsx)("div", {
                        className: "GameInformationTitleAndChips",
                        children: (0, Vx.jsxs)("h1", {
                          className: "GameInformationTitleText FullyFancyText",
                          children: [zE.title, " ", zE.variationTitle && (null === (qx = oE.d[dE.gameNameWithVariation]) || void 0 === qx ? void 0 : qx.variationThumbnailUseBigRatio) && (0, Vx.jsx)("span", {
                            className: "GameInformationTitleVariation",
                            children: zE.variationTitle
                          })]
                        })
                      }), zE.listedVariations && zE.listedVariations.length > 1 && (0, Vx.jsx)("div", {
                        className: jx()("GameInformationVariationList", {
                          GameInformationVariationListBig: null === (gx = oE.d[dE.gameNameWithVariation]) || void 0 === gx ? void 0 : gx.variationThumbnailUseBigRatio
                        }),
                        children: zE.listedVariations.map((xx => {
                          var Ex, Hx;
                          return (0, Vx.jsxs)(ME, {
                            variation: xx,
                            isSelected: dE.gameNameWithVariation === xx,
                            children: [null !== ex && (0, Vx.jsx)("div", {
                              className: "GameInformationVariationCCU AnimFadeIn",
                              children: (0, Vx.jsxs)("div", {
                                className: "GameInformationVariationCCUInner",
                                children: [(0, Vx.jsx)(yx.c, {
                                  name: "user"
                                }), " ", (0, cE.L)(null !== (Ex = ex[xx]) && void 0 !== Ex ? Ex : 0)]
                              })
                            }), (0, Vx.jsx)("div", {
                              className: "GameInformationVariationTitle SmallTextBold",
                              children: Jx(null !== (Hx = oE.d[xx].variationTitle) && void 0 !== Hx ? Hx : oE.d[xx].title)
                            }), (0, Vx.jsx)("div", {
                              className: "ThumbnailBadgesContainer",
                              children: (0, px.filterBadges)(oE.d[xx].badges).map((xx => (0, Vx.jsx)("div", {
                                className: "ThumbnailBadgeContainer " + xx.type,
                                children: (0, Vx.jsx)("div", {
                                  className: "ThumbnailBadgeMain",
                                  children: (0, Vx.jsx)(nx.c, {
                                    badge: xx
                                  })
                                })
                              }, xx.type)))
                            })]
                          }, xx)
                        }))
                      })]
                    }), zE.description && (0, Vx.jsx)("p", {
                      className: "GameInformationDescription",
                      children: zE.description
                    })]
                  }), (0, Vx.jsxs)("div", {
                    className: "GameInformationButtonRows",
                    children: [(0, Vx.jsxs)("div", {
                      className: "GameInformationButtonRow GameInformationButtonRowPrimary",
                      children: [!ZH && (0, Vx.jsx)(hx.g, {
                        tooltipInner: (0, Vx.jsx)("div", {
                          children: Jx("homePage:rejoinLobbyNumberInfo")
                        }),
                        hoverOnly: !0,
                        children: (0, Vx.jsx)(Px.m, {
                          className: "GameInformationButton",
                          padDefaultFocus: !0,
                          onClick: () => {
                            RH(PH)
                          },
                          children: (0, Vx.jsxs)("div", {
                            className: "GameInformationButtonInner",
                            children: [(0, Vx.jsx)(yx.c, {
                              name: "play"
                            }), " ", Jx("homePage:rejoinLobbyNumber", {
                              number: PH
                            })]
                          })
                        })
                      }), ZH && uH]
                    }), (0, Vx.jsxs)("div", {
                      className: "GameInformationButtonRow GameInformationButtonRowSecondary",
                      children: [!ZH && uH, (0, Vx.jsxs)("div", {
                        className: "JoinLobbyContainer",
                        children: [(0, Vx.jsx)(yx.c, {
                          name: "magnifying-glass",
                          className: "JoinLobbyInputIcon"
                        }), (0, Vx.jsx)(Yx.b, {
                          className: "JoinLobbyInput",
                          placeholderText: Jx("homePage:lobbyName"),
                          maxLength: cE.J,
                          domRef: FE,
                          onValueChange: xx => {
                            xx = (0, cE.ib)(xx), DE(xx)
                          },
                          onEnter: () => {
                            RH(GH.target)
                          }
                        }), (0, Vx.jsx)(Px.f, {
                          className: "JoinLobbyButton",
                          onClick: () => {
                            RH(GH.target)
                          },
                          children: (0, Vx.jsxs)("span", {
                            className: "JoinLobbyButtonLabels",
                            children: [(0, Vx.jsx)("span", {
                              children: GH.label
                            }), null !== GH.reserveLabel && (0, Vx.jsx)("span", {
                              className: "JoinLobbyButtonLabelReserve",
                              "aria-hidden": "true",
                              children: GH.reserveLabel
                            })]
                          })
                        })]
                      })]
                    }), (0, Vx.jsxs)("section", {
                      className: jx()("LobbyCollection RecentLobbyCollection", {
                        LobbyCollectionHidden: !hH
                      }),
                      children: [(0, Vx.jsx)("div", {
                        className: "LobbyCollectionHeader RecentLobbyCollectionHeader",
                        children: (0, Vx.jsxs)("div", {
                          className: "LobbyCollectionTitle",
                          children: [(0, Vx.jsx)(yx.c, {
                            name: "clock-rotate-left"
                          }), hH && (0, Vx.jsx)("h2", {
                            className: "VisuallyHidden",
                            children: Jx("homePage:recentlyPlayedLobbies")
                          })]
                        })
                      }), (0, Vx.jsx)(RE.d, {
                        lobbyGroups: [sE, xH],
                        onLobbyClick: xx => {
                          RH(xx)
                        },
                        keyPrefix: dE.gameNameWithVariation
                      })]
                    })]
                  })]
                })]
              }), null !== SH && (0, Vx.jsx)(wx.c, {
                eventName: SH,
                children: IE && !kE && (0, Vx.jsx)(Sx.Suspense, {
                  fallback: null,
                  children: (0, Vx.jsx)(IE, {
                    gameNameWithVariation: dE.gameNameWithVariation,
                    inEventPanel: !0
                  })
                })
              }), zE.description && (0, Vx.jsx)("p", {
                className: "GameInformationDescription GameInformationDescriptionBelow",
                children: zE.description
              }), IE && null === SH && !kE && (0, Vx.jsx)(Sx.Suspense, {
                fallback: null,
                children: (0, Vx.jsx)(IE, {
                  gameNameWithVariation: dE.gameNameWithVariation,
                  inEventPanel: !1
                })
              })]
            }), QH && (0, Vx.jsx)("div", {
              className: "GameInformationBottom",
              children: (0, Vx.jsxs)("section", {
                className: "LobbyCollection",
                children: [(0, Vx.jsxs)("div", {
                  className: jx()("LobbyCollectionHeader", {
                    SandboxWorldsLobbyCollectionHeader: !0 === zE.showWorldsInsteadOfCustomLobbies
                  }),
                  children: [!0 === zE.showWorldsInsteadOfCustomLobbies && (0, Vx.jsxs)("h2", {
                    className: "LobbyCollectionTitle",
                    children: [(0, Vx.jsx)(yx.c, {
                      name: "planet-ringed",
                      kit: "duotone"
                    }), (0, Vx.jsxs)("div", {
                      className: "LobbyCollectionTitleText",
                      children: [(0, Vx.jsx)("div", {
                        className: "LobbyCollectionTitleTextBackground"
                      }), Jx("game:worlds")]
                    })]
                  }), !1 === zE.showWorldsInsteadOfCustomLobbies && (0, Vx.jsxs)("h2", {
                    className: "LobbyCollectionTitle",
                    children: [(0, Vx.jsx)(yx.c, {
                      name: "joystick"
                    }), (0, Vx.jsxs)("div", {
                      className: "LobbyCollectionTitleText",
                      children: [(0, Vx.jsx)("div", {
                        className: "LobbyCollectionTitleTextBackground"
                      }), Jx("homePage:customLobbies")]
                    })]
                  }), (0, Vx.jsx)(Px.ab, {
                    onClick: () => {
                      fH("explore")
                    },
                    active: "explore" === oH,
                    children: Jx("general:explore")
                  }), (0, Vx.jsx)(Px.ab, {
                    onClick: () => {
                      fH("favourite")
                    },
                    active: "favourite" === oH,
                    children: Jx("homePage:favouriteLobbies")
                  }), (0, Vx.jsx)(Px.ab, {
                    onClick: () => {
                      fH("owned")
                    },
                    active: "owned" === oH,
                    children: Jx("homePage:ownedLobbies")
                  })]
                }), (0, Vx.jsxs)("div", {
                  className: "CustomLobbyList",
                  children: [(0, Vx.jsxs)("div", {
                    className: "CustomLobbyListInner",
                    children: [(0, Vx.jsx)(YE.c, {
                      label: "Create",
                      gameNameWithVariation: dE.gameNameWithVariation,
                      onClick: () => {
                        (0, zx.f)(dE.gameNameWithVariation)
                      }
                    }), !0 === EH && (0, Vx.jsx)(YE.i, {}), !1 === EH && (0, Vx.jsx)(uE, {
                      customLobbies: KH,
                      favouriteLobbies: vH,
                      toggleLikeLobby: tH,
                      showReport: Ux.featureFlags.useSocialFeatures && "owned" !== oH
                    })]
                  }), nH]
                })]
              })
            })]
          }), !QH && nH]
        })
      })
    }

    function ME(xx) {
      let {
        variation: Ex,
        isSelected: Hx,
        children: rx
      } = xx;
      const cx = oE.d[Ex],
        px = (0, Bx.l)(Ex, (0, Bx.n)(cx)),
        hx = (0, vx.g)(px),
        Px = (0, ox.e)([(0, Bx.h)(Ex, (0, Bx.d)(cx))]);
      return (0, Vx.jsxs)(Kx.b, {
        as: Lx.LinkPreserveSearch,
        level: 3,
        surface: "raised",
        to: (0, Dx.r)(Ex),
        replace: !0,
        className: jx()("GameInformationVariation", fx.f, {
          SelectedGameInformationVariation: Hx
        }),
        onClick: xx => {
          if (!(0, Wx.b)(xx)) return;
          const Hx = (0, Gx.j)(Ex);
          Tx.j.setItem(Hx, Ex)
        },
        onMouseEnter: Px.start,
        onMouseLeave: Px.cancel,
        onFocus: Px.start,
        onBlur: Px.cancel,
        style: null !== hx.src ? {
          "--variation-art": `url(${hx.src})`
        } : void 0,
        children: [(0, Vx.jsx)(fx.b, {
          image: hx
        }), rx]
      })
    }
  },
  8882: (xx, Ex, Hx) => {
    Hx.d(Ex, {
      d: () => Gx
    });
    var Kx = Hx(76),
      rx = Hx(1772),
      vx = Hx(1834),
      Bx = Hx(2764),
      ox = Hx(1326),
      fx = Hx(1781),
      cx = Hx(1670),
      Tx = Hx(1700),
      px = Hx(1311),
      hx = Hx.n(px),
      Px = Hx(8878),
      Zx = Hx(1482);

    function jx(xx) {
      let {
        info: Ex,
        className: Hx
      } = xx;
      const {
        statusText: Kx,
        rowText: rx
      } = (0, Px.i)();
      return (0, Zx.jsxs)("div", {
        className: hx()("GameApprovalInfoDetails", Hx),
        children: [(0, Zx.jsxs)("div", {
          className: hx()("GameApprovalInfoSummary", Ex.overallPassed ? "Passed" : "Failed"),
          children: [(0, Zx.jsx)(Tx.c, {
            name: Ex.overallPassed ? "circle-check" : "circle-xmark"
          }), (0, Zx.jsx)("span", {
            children: Kx(Ex.status)
          })]
        }), Ex.rows.length > 0 && (0, Zx.jsx)("div", {
          className: "GameApprovalInfoRows",
          children: Ex.rows.map((xx => {
            const {
              label: Ex,
              value: Hx
            } = rx(xx);
            return (0, Zx.jsxs)("div", {
              className: hx()("GameApprovalInfoRow", xx.passed ? "Passed" : "Failed"),
              children: [(0, Zx.jsx)(Tx.c, {
                name: xx.passed ? "check" : "xmark"
              }), (0, Zx.jsxs)("div", {
                className: "GameApprovalInfoRowText",
                children: [(0, Zx.jsx)("div", {
                  className: "GameApprovalInfoRowLabel",
                  children: Ex
                }), null !== Hx && (0, Zx.jsx)("div", {
                  className: "GameApprovalInfoRowValue",
                  children: Hx
                })]
              })]
            }, xx.kind)
          }))
        })]
      })
    }
    var Yx = Hx(1391),
      Sx = Hx(1662),
      dx = Hx(1505);

    function Gx(xx) {
      Sx.NotificationProvider.showCustomPopup({
        body: () => (0, Zx.jsx)(ux, {
          ...xx
        }),
        middleScreenPopupClassName: "ApprovalInfoPopup",
        onClose: () => {},
        unlockPointerKey: "approvalInfoPopup"
      })
    }

    function ux(xx) {
      let {
        schematicId: Ex,
        canOverride: Hx,
        onApprovalChanged: px
      } = xx;
      const {
        t: hx
      } = (0, Yx.J)(), {
        userContext: Px
      } = (0, ox.c)(), Sx = (0, Bx.b)(), [Gx, ux] = (0, Kx.useState)(null), [ax, Rx] = (0, Kx.useState)(null), [tx, Ax] = (0, Kx.useState)(!1), bx = (0, Kx.useCallback)((() => {
        Rx(null), vx.d.getGameApprovalInfo(Px, Ex).then((xx => {
          Sx.current && ux(xx)
        })).catch((xx => {
          console.error("Failed to get game approval info", xx), Sx.current && Rx(hx("studio:approvalLoadFailed"))
        }))
      }), [Px, Ex, Sx, hx]);
      (0, Kx.useEffect)((() => {
        bx()
      }), [bx]);
      const Qx = xx => {
        tx || (Ax(!0), vx.d.setGameApproval(Px, Ex, xx).then((() => {
          null === px || void 0 === px || px(), Sx.current && bx()
        })).catch((xx => {
          console.error("Failed to set game approval", xx)
        })).finally((() => {
          Sx.current && Ax(!1)
        })))
      };
      return (0, Zx.jsxs)("div", {
        className: "ApprovalInfoPopupBody",
        children: [(0, Zx.jsx)(dx.e, {
          role: "heading",
          "aria-level": 1,
          children: hx("studio:approvalTitle")
        }), !Gx && !ax && (0, Zx.jsx)("div", {
          className: "ApprovalInfoPopupLoader",
          children: (0, Zx.jsx)(fx.d, {})
        }), ax && (0, Zx.jsx)("div", {
          className: "ApprovalInfoPopupError",
          children: ax
        }), Gx && (0, Zx.jsxs)(Zx.Fragment, {
          children: [(0, Zx.jsx)(jx, {
            info: Gx
          }), Hx && (0, Zx.jsxs)("div", {
            className: "ApprovalInfoPopupActions",
            children: [!0 !== Gx.manualOverride && (0, Zx.jsx)(cx.g, {
              tooltipInner: (0, Zx.jsx)("div", {
                children: hx("studio:approvalApproveTooltip")
              }),
              children: (0, Zx.jsxs)(rx.m, {
                className: "ApprovalInfoPopupActionButton",
                onClick: () => {
                  Qx(!0)
                },
                disabled: tx,
                children: [(0, Zx.jsx)(Tx.c, {
                  name: "check"
                }), " ", hx("studio:approvalApprove")]
              })
            }), !1 !== Gx.manualOverride && (0, Zx.jsx)(cx.g, {
              tooltipInner: (0, Zx.jsx)("div", {
                children: hx("studio:approvalDenyTooltip")
              }),
              children: (0, Zx.jsxs)(rx.W, {
                className: "ApprovalInfoPopupActionButton",
                onClick: () => {
                  Qx(!1)
                },
                disabled: tx,
                children: [(0, Zx.jsx)(Tx.c, {
                  name: "xmark"
                }), " ", hx("studio:approvalDeny")]
              })
            }), null !== Gx.manualOverride && (0, Zx.jsx)(cx.g, {
              tooltipInner: (0, Zx.jsx)("div", {
                children: hx("studio:approvalClearOverrideTooltip")
              }),
              children: (0, Zx.jsxs)(rx.f, {
                className: "ApprovalInfoPopupActionButton",
                onClick: () => {
                  Qx(null)
                },
                disabled: tx,
                children: [(0, Zx.jsx)(Tx.c, {
                  name: "arrows-rotate"
                }), " ", hx("studio:approvalClearOverride")]
              })
            })]
          })]
        })]
      })
    }
  },
  8878: (xx, Ex, Hx) => {
    Hx.d(Ex, {
      e: () => ox,
      i: () => Bx
    });
    var Kx = Hx(468),
      rx = Hx(1391);
    const vx = {
      manuallyApproved: "studio:approvalStatusManuallyApproved",
      manuallyAndAutoApproved: "studio:approvalStatusManuallyAndAutoApproved",
      manuallyDenied: "studio:approvalStatusManuallyDenied",
      autoApproved: "studio:approvalStatusAutoApproved",
      notApproved: "studio:approvalStatusNotApproved",
      notIndexed: "studio:approvalStatusNotIndexed"
    };

    function Bx() {
      const {
        t: xx,
        selectedLanguage: Ex
      } = (0, rx.J)();
      return {
        statusText: Ex => xx(vx[Ex]),
        rowText: Hx => {
          const vx = (xx, Hx) => (0, Kx.cb)((0, rx.r)(Ex.code, xx), 0, Hx),
            Bx = (Ex, Hx) => null === Hx ? Ex : xx("studio:approvalWithMinDays", {
              value: Ex,
              days: Hx
            });
          switch (Hx.kind) {
            case "ownerAccountAge": {
              const Ex = Hx.ownerIsLoggedIn ? "studio:approvalAccountAgeLoggedIn" : "studio:approvalAccountAgeNotLoggedIn";
              return {
                label: xx("studio:approvalAccountAgeLabel"),
                value: Bx(xx(Ex, {
                  age: vx(Ex, Hx.accountAgeMs)
                }), Hx.minAccountAgeDays)
              }
            }
            case "sinceUnbannedOrUnmuted":
              return {
                label: xx("studio:approvalSinceUnbannedLabel"), value: Bx(vx("studio:approvalSinceUnbannedLabel", Hx.sinceMs), Hx.minDays)
              };
            case "reportHold": {
              const {
                detail: Ex
              } = Hx;
              if (null === Ex) return {
                label: xx("studio:approvalUnderInvestigation"),
                value: null
              };
              const Kx = Ex.weightedReporters.toFixed(1),
                rx = Ex.threshold.toFixed(1),
                Bx = xx("studio:approvalReportHoldLabel", {
                  hours: Ex.windowHours
                });
              if (null === Ex.heldUntil) return {
                label: Bx,
                value: xx("studio:approvalReportHoldValue", {
                  weightedReporters: Kx,
                  threshold: rx
                })
              };
              const ox = "studio:approvalReportHoldValueHeld";
              return {
                label: Bx,
                value: xx(ox, {
                  weightedReporters: Kx,
                  threshold: rx,
                  time: vx(ox, Ex.heldUntil - Date.now())
                })
              }
            }
          }
        }
      }
    }

    function ox(xx) {
      return null === xx.manualOverride && xx.rows.some((xx => "reportHold" === xx.kind && !xx.passed))
    }
  },
  37576: (xx, Ex, Hx) => {
    Hx.d(Ex, {
      c: () => vx
    });
    var Kx = Hx(76),
      rx = Hx(5896);

    function vx() {
      const [xx, Ex] = (0, Kx.useState)(!1);
      return (0, Kx.useLayoutEffect)((() => {
        let xx = !0;
        return (0, rx.d)().then((() => {
          xx && Ex(!0)
        })), () => {
          xx = !1
        }
      }), []), xx
    }
  },
  11695: (xx, Ex, Hx) => {
    Hx.d(Ex, {
      d: () => Yx,
      h: () => Sx
    });
    var Kx = Hx(727),
      rx = Hx(873),
      vx = Hx(742),
      Bx = Hx(1273),
      ox = Hx(444),
      fx = Hx(2437),
      cx = Hx(2855),
      Tx = Hx(1834),
      px = Hx(1662),
      hx = Hx(1331),
      Px = Hx(11689),
      Zx = Hx(1845),
      jx = Hx(1870);

    function Yx(xx, Ex) {
      const Hx = !0 === Ex.debugResult.gameRefused,
        vx = Hx || Ex.code === Kx.q.REQUEST_TO_MATCHMAKING ? (0, Px.q)(Ex.message) : null;
      if (null !== vx) return ax(xx, xx((0, Px.v)(vx)), xx(Px.t[vx])), !0;
      if (Hx) return async function(xx) {
        const {
          gameNameWithVariation: Ex,
          lobbyName: Hx,
          shownLobbyName: Kx
        } = fx.gameBridge.latest("connectedGame"), rx = "classic" === Ex && (0, ox.x)(Hx) ? Kx : await (0, cx.f)(xx, Ex, Hx);
        return "" !== rx ? xx("general:cantJoinGame", {
          game: rx
        }) : xx("general:cantJoinThisGame")
      }(xx).then((Hx => {
        ax(xx, Hx, Ex.message)
      })), !0;
      const {
        joinFailure: Bx
      } = Ex.debugResult, Tx = "refused" === (null === Bx || void 0 === Bx ? void 0 : Bx.at) ? Bx.code : null;
      return Tx === rx.e.reviewLobbyEmpty.code ? (ax(xx, xx("general:cantJoinThisGame"), rx.e.reviewLobbyEmpty.text), !0) : Tx === rx.e.schematicNotPublished.code ? (async function(xx, Ex) {
        const Hx = dx(),
          Kx = await ux(Hx);
        if (null === Kx || Kx.gamePublished || !await async function(xx) {
            const Ex = await hx.userContextManager.getCurrentUserContext();
            return !Ex.playerHasRank("developer") || Ex.getPlayerName() === xx.owner.name
          }(Kx)) return void ax(xx, xx("general:cantJoinThisGame"), Ex);
        await Gx(xx, "rocket-launch", xx("studio:gameNotPublishedTitle", {
          game: Kx.name
        }), xx("studio:publishInStudio"), Hx)
      }(xx, Ex.message), !0) : (Tx === rx.e.schematicBanned.code || Tx === rx.e.customGameTakenDown.code) && (ux(dx()).then((Ex => {
        Sx(xx, Ex)
      })), !0)
    }

    function Sx(xx, Ex) {
      !0 !== (null === Ex || void 0 === Ex ? void 0 : Ex.takenDown) ? ax(xx, xx("general:cantJoinThisGame"), rx.e.customGameTakenDown.text) : Gx(xx, "lock", xx("studio:gameTakenDownTitle", {
        game: Ex.name
      }), xx("studio:viewInStudio"), Ex.schematicId)
    }

    function dx() {
      return (0, vx.p)(fx.gameBridge.latest("connectedGame").gameNameWithVariation)
    }
    async function Gx(xx, Ex, Hx, Kx, rx) {
      !0 === await px.NotificationProvider.showPromptPopup({
        icon: Ex,
        title: Hx,
        confirmText: Kx,
        cancelText: xx("general:cancel")
      }).getResult() && (0, Zx.navigatePreserveSearch)((0, jx.p)((0, Bx.e)(rx), "manage"))
    }
    async function ux(xx) {
      try {
        return await Tx.d.getGame(await hx.userContextManager.getCurrentUserContext(), xx, !0)
      } catch (Ex) {
        return (0, Tx.h)(Ex) || console.error(`Failed to get game ${xx}`, Ex), null
      }
    }

    function ax(xx, Ex, Hx) {
      px.NotificationProvider.showPromptPopup({
        icon: "lock",
        title: Ex,
        subtitle: Hx,
        confirmText: xx("general:ok"),
        cancelText: ""
      })
    }
  },
  11689: (xx, Ex, Hx) => {
    Hx.d(Ex, {
      e: () => vx,
      f: () => fx,
      j: () => Bx,
      m: () => Tx,
      q: () => px,
      t: () => Px,
      v: () => hx
    });
    var Kx = Hx(873),
      rx = Hx(6524);

    function vx(xx) {
      return Bx(xx) === Kx.e.gameOrPluginOnPlayerAuthRejected.code
    }

    function Bx(xx) {
      return "object" === typeof xx && null !== xx ? xx.code : void 0
    }
    const ox = new Set([Kx.e.failedConnectionArgs.code, Kx.e.failedConnectionArgs2.code, Kx.e.failedConnectionArgs4.code, Kx.e.failedConnectionArgs5.code]);

    function fx(xx) {
      return "refused" === (null === xx || void 0 === xx ? void 0 : xx.at) && ox.has(xx.code)
    }
    let cx = 0;

    function Tx() {
      return cx++, 1 === cx ? "general:joinNotVerified" : "general:joinNotVerifiedAgain"
    }

    function px(xx) {
      var Ex;
      return null !== (Ex = Object.keys(rx.c).find((Ex => rx.c[Ex] === xx))) && void 0 !== Ex ? Ex : null
    }

    function hx(xx) {
      return "notWhitelisted" === xx ? "customLobby:cantJoinNotWhitelistedTitle" : "customLobby:cantJoinWorld"
    }
    const Px = {
      private: "customLobby:cantJoinPrivate",
      notWhitelisted: "customLobby:cantJoinNotWhitelisted",
      banned: "customLobby:cantJoinBanned",
      adminLocked: "customLobby:cantJoinAdminLocked"
    }
  },
  40183: (xx, Ex, Hx) => {
    Hx.d(Ex, {
      b: () => rx,
      d: () => Kx
    });
    const Kx = "skyblockSkills",
      rx = "skills_test_gym"
  }
};
Object.freeze(modules);
for (const xx in modules) Object.freeze(modules[xx]);