export const id = 148;
export const ids = [148, 756];
export const modules = {
  39639: (xx, px, gx) => {
    gx.r(px), gx.d(px, {
      default: () => tp
    });
    var Zx = gx(475),
      Px = gx(4595),
      Ux = gx(4559),
      bx = gx(4607),
      Fx = gx(5610),
      fx = gx(1429),
      zx = gx(47),
      kx = gx(2157),
      sx = gx(1662),
      ax = gx(1770),
      wx = gx(1352),
      Nx = gx.n(wx),
      lx = gx(2074),
      Ix = gx(74),
      cx = gx(92),
      vx = gx(3826),
      dx = gx(133),
      Yx = gx(1953),
      qx = gx(1369),
      hx = gx(5460),
      nx = gx(6142),
      ox = gx(4161),
      Lx = gx(2357),
      Tx = gx(5589),
      Cx = gx(2170),
      Hx = gx(1834),
      Bx = gx(4451),
      ex = gx(3677),
      Xx = gx(1780),
      yx = gx(4384),
      Dx = gx(4507),
      Jx = gx(1526);
    const Qx = 15e3,
      Kx = 2500;

    function Wx(xx) {
      var px;
      let {
        eventName: gx,
        children: Zx
      } = xx;
      const {
        t: Px
      } = (0, fx.D)(), Ux = Cx.h[gx], [bx, Fx] = (0, Ix.useState)((() => Date.now() >= Ux.endsAt.getTime())), [zx, kx] = (0, Ix.useState)("overall"), sx = function(xx, px) {
        const {
          userContext: gx,
          isUserContextUpdating: Zx
        } = (0, qx.c)(), Px = `${xx}:${px}`, [Ux, bx] = (0, Ix.useState)({
          requestKey: Px,
          leaderboard: {
            status: "loading"
          }
        });
        return (0, Ix.useEffect)((() => {
          if (Zx) return;
          let Ux, Fx = !1;
          const fx = async () => {
            if ("visible" === document.visibilityState) try {
              const Zx = await Hx.e.getGameEventLeaderboard(gx, {
                event: xx,
                scope: px
              });
              Fx || bx({
                requestKey: Px,
                leaderboard: {
                  status: "loaded",
                  leaderboard: Zx
                }
              })
            } catch {
              Fx || bx((xx => xx.requestKey === Px && "loaded" === xx.leaderboard.status ? xx : {
                requestKey: Px,
                leaderboard: {
                  status: "unavailable"
                }
              }))
            }
            Fx || (Ux = setTimeout(fx, Qx))
          };
          return fx(), () => {
            Fx = !0, clearTimeout(Ux)
          }
        }), [xx, px, Px, gx, Zx]), Ux.requestKey === Px ? Ux.leaderboard : {
          status: "loading"
        }
      }(gx, zx), ax = function(xx) {
        const px = (0, Ix.useRef)(null),
          gx = (0, Ix.useRef)(0),
          Zx = (0, Ix.useRef)(),
          [Px, Ux] = (0, Ix.useState)({});
        return (0, Ix.useEffect)((() => {
          const Px = null === xx || void 0 === xx ? void 0 : xx.entries;
          if (!Px) return;
          const bx = new Map(Px.map((xx => [xx.player.name, xx.value]))),
            Fx = px.current;
          if (px.current = bx, null === Fx) return;
          const fx = {};
          for (const [xx, px] of bx) {
            const Zx = Fx.get(xx);
            void 0 !== Zx && px > Zx && (fx[xx] = {
              amount: px - Zx,
              key: gx.current++
            })
          }
          0 !== Object.keys(fx).length && (Ux(fx), clearTimeout(Zx.current), Zx.current = setTimeout((() => {
            Ux({})
          }), Kx))
        }), [xx]), (0, Ix.useEffect)((() => () => {
          clearTimeout(Zx.current)
        }), []), Px
      }("loaded" === sx.status ? sx.leaderboard : null), wx = function(xx) {
        const [px, gx] = (0, Ix.useState)(null), Zx = "loaded" === xx.status ? xx.leaderboard.goalProgress : void 0;
        return (0, Ix.useEffect)((() => {
          Zx && gx(Zx)
        }), [Zx]), px
      }(sx), lx = ex.i[`profileEffect_${Ux.prizePack}`], cx = lx ? null : (0, Bx.b)(Ux.prizePack);
      if (bx) return null;
      const vx = "loaded" === sx.status ? sx.leaderboard : null,
        dx = null !== (px = null === vx || void 0 === vx ? void 0 : vx.entries) && void 0 !== px ? px : null,
        Yx = null !== vx && void 0 !== vx && vx.own && null !== dx && !dx.some((xx => xx.isOwn)) ? vx.own : null;
      return (0, Jx.jsx)("section", {
        className: "GameEventPanel AnimFadeIn",
        children: (0, Jx.jsxs)("div", {
          className: "GameEventPanelCard",
          children: [(0, Jx.jsxs)("div", {
            className: "GameEventPanelInfo",
            children: [(0, Jx.jsxs)("div", {
              className: "GameEventPanelStatus",
              children: [(0, Jx.jsxs)("span", {
                className: "GameEventPanelLive",
                children: [(0, Jx.jsx)("span", {
                  className: "GameEventPanelLiveDot"
                }), Px("gameEvents:live")]
              }), (0, Jx.jsxs)("span", {
                className: "GameEventPanelEndsIn",
                children: [Px("gameEvents:endsIn"), (0, Jx.jsx)(ox.c, {
                  toTime: Ux.endsAt,
                  onReachEndOfCountdown: () => {
                    Fx(!0)
                  }
                })]
              })]
            }), (0, Jx.jsx)("h2", {
              className: "GameEventPanelTitle",
              children: Px(Ux.titleKey)
            }), (0, Jx.jsxs)("div", {
              className: "GameEventPanelPrize",
              children: [(0, Jx.jsxs)("div", {
                className: "GameEventPanelPrizeSummary",
                children: [(lx || cx) && (0, Jx.jsxs)("div", {
                  className: "GameEventPanelPrizePreview",
                  children: [lx && (0, Jx.jsx)(lx, {}), cx && (0, Jx.jsx)("img", {
                    className: "GameEventPanelPrizeImage",
                    src: cx,
                    alt: ""
                  })]
                }), (0, Jx.jsxs)("div", {
                  className: "GameEventPanelPrizeText",
                  children: [(0, Jx.jsx)("div", {
                    className: "GameEventPanelPrizeLabel",
                    children: Px("gameEvents:prize")
                  }), (0, Jx.jsx)("div", {
                    className: "GameEventPanelPrizeName",
                    children: Px(Ux.prizeNameKey)
                  })]
                })]
              }), (0, Jx.jsx)(tx, {
                event: Ux,
                progress: wx
              })]
            })]
          }), (0, Jx.jsxs)("div", {
            className: "GameEventPanelLeaderboard",
            children: [(0, Jx.jsxs)("div", {
              className: "GameEventPanelLeaderboardHeader",
              children: [(0, Jx.jsx)("h3", {
                className: "GameEventPanelLeaderboardTitle",
                children: Px(Ux.leaderboard.titleKey)
              }), (0, Jx.jsx)(Dx.e, {
                ariaLabel: Px("gameEvents:leaderboardScope"),
                options: Cx.e.map((xx => ({
                  value: xx,
                  label: Px(`gameEvents:${xx}Scope`)
                }))),
                value: zx,
                onChange: kx
              })]
            }), "loading" === sx.status && (0, Jx.jsx)("div", {
              className: "GameEventPanelLeaderboardLoader AnimFadeIn",
              children: (0, Jx.jsx)(Xx.e, {})
            }), ("unavailable" === sx.status || "loaded" === sx.status && null === dx) && (0, Jx.jsx)("div", {
              className: "GameEventPanelLeaderboardMessage",
              children: Px("gameEvents:leaderboardUnavailable")
            }), null !== dx && 0 === dx.length && (0, Jx.jsx)("div", {
              className: "GameEventPanelLeaderboardMessage",
              children: Px("friends" === zx ? "gameEvents:friendsLeaderboardEmpty" : "gameEvents:leaderboardEmpty")
            }), null !== dx && dx.length > 0 && (0, Jx.jsx)("ol", {
              className: "GameEventPanelRows",
              children: dx.map((xx => {
                const px = ax[xx.player.name];
                return (0, Jx.jsxs)("li", {
                  className: Nx()("GameEventPanelRow", {
                    GameEventPanelRowOwn: xx.isOwn,
                    GameEventPanelRowTop: xx.rank <= 3
                  }),
                  children: [(0, Jx.jsxs)("span", {
                    className: "GameEventPanelRank",
                    children: ["#", xx.rank]
                  }), (0, Jx.jsx)("div", {
                    className: "GameEventPanelPlayer",
                    children: (0, Jx.jsx)(yx.d, {
                      playerSocialPreview: {
                        ...xx.player,
                        location: {
                          status: "offline"
                        }
                      },
                      showLocation: !1
                    })
                  }), void 0 !== px && (0, Jx.jsxs)("span", {
                    className: "GameEventPanelGain",
                    children: ["+", px.amount.toLocaleString()]
                  }, px.key), (0, Jx.jsx)("span", {
                    className: "GameEventPanelScore",
                    children: xx.value.toLocaleString()
                  })]
                }, xx.player.name)
              }))
            }), Yx && (0, Jx.jsxs)("div", {
              className: "GameEventPanelRow GameEventPanelRowOwn GameEventPanelOwnRow",
              children: [(0, Jx.jsxs)("span", {
                className: "GameEventPanelRank",
                children: ["#", Yx.rank.toLocaleString()]
              }), (0, Jx.jsx)("span", {
                className: "GameEventPanelPlayer",
                children: Px("gameEvents:yourPlace")
              }), (0, Jx.jsx)("span", {
                className: "GameEventPanelScore",
                children: Yx.value.toLocaleString()
              })]
            })]
          }), Zx]
        })
      })
    }

    function tx(xx) {
      let {
        event: px,
        progress: gx
      } = xx;
      const {
        t: Zx
      } = (0, fx.D)(), Px = null !== gx && px.prizeGoals.some(((xx, px) => gx[px] >= xx.target));
      let Ux = 1 === px.prizeGoals.length ? "gameEvents:goalHeading" : "gameEvents:goalsHeading";
      return Px && (Ux = "gameEvents:prizeEarned"), (0, Jx.jsxs)("div", {
        className: "GameEventPanelGoals",
        children: [(0, Jx.jsx)("div", {
          className: "GameEventPanelGoalsHeading",
          children: Zx(Ux)
        }), (0, Jx.jsx)("div", {
          className: "GameEventPanelGoalRow",
          children: px.prizeGoals.map(((xx, px) => {
            const Px = null === gx ? null : Math.min(gx[px], xx.target);
            return (0, Jx.jsxs)(Ix.Fragment, {
              children: [px > 0 && (0, Jx.jsx)("div", {
                className: "GameEventPanelGoalsOr",
                children: Zx("gameEvents:goalsOr")
              }), (0, Jx.jsxs)("div", {
                className: Nx()("GameEventPanelGoal", {
                  GameEventPanelGoalDone: Px === xx.target
                }),
                children: [(0, Jx.jsx)("span", {
                  className: "GameEventPanelGoalLabel",
                  children: Zx(xx.labelKey)
                }), (0, Jx.jsxs)("div", {
                  className: "GameEventPanelGoalBar",
                  children: [(0, Jx.jsx)("div", {
                    className: "GameEventPanelGoalBarFill",
                    style: {
                      width: (null !== Px && void 0 !== Px ? Px : 0) / xx.target * 100 + "%"
                    }
                  }), null !== Px && (0, Jx.jsxs)("span", {
                    className: "GameEventPanelGoalCount",
                    children: [Px.toLocaleString(), " / ", xx.target.toLocaleString()]
                  })]
                })]
              })]
            }, xx.board)
          }))
        })]
      })
    }
    var Ox = gx(1870),
      Vx = gx(1935),
      Mx = gx(1346),
      Gx = gx(1261),
      Sx = gx(5580);

    function ux(xx) {
      let {
        gameNameWithVariation: px
      } = xx;
      const gx = (0, Ox.D)(px),
        [Zx, Px] = (0, Ix.useState)(null);
      if ((0, Ix.useEffect)((() => {
          if (!gx) return;
          let xx = !0;
          return (0, Vx.g)(gx).then((px => {
            xx && Px(px)
          })).catch((xx => {
            console.error(`Failed to load the page copy for ${gx.name}`, xx)
          })), () => {
            xx = !1
          }
        }), [gx]), !gx || !Zx || Zx.name !== gx.name) return null;
      const Ux = (0, Vx.d)(Zx),
        bx = new Set((0, Mx.b)((0, Gx.k)()).map((xx => (0, Ox.x)(xx)))),
        Fx = Zx.similarGames.filter((xx => bx.has((0, Ox.x)(xx))));
      return (0, Jx.jsx)("div", {
        className: "GamePageContent",
        children: (0, Jx.jsxs)("div", {
          className: "GamePageContentColumns",
          children: [(0, Jx.jsxs)("section", {
            className: "GamePageContentSection",
            children: [(0, Jx.jsx)("h2", {
              children: Ux.whatIs
            }), Zx.whatIs.map((xx => (0, Jx.jsx)("p", {
              children: xx
            }, xx)))]
          }), (0, Jx.jsxs)("section", {
            className: "GamePageContentSection",
            children: [(0, Jx.jsx)("h2", {
              children: Ux.howToPlay
            }), Zx.howToPlay.map((xx => (0, Jx.jsx)("p", {
              children: xx
            }, xx)))]
          }), (0, Jx.jsxs)("section", {
            className: "GamePageContentSection",
            children: [(0, Jx.jsx)("h2", {
              children: Ux.features
            }), (0, Jx.jsx)("ul", {
              children: Zx.features.map((xx => (0, Jx.jsx)("li", {
                children: xx
              }, xx)))
            })]
          }), (0, Jx.jsxs)("aside", {
            className: "GamePageContentSection",
            children: [(0, Jx.jsx)("h2", {
              children: Ux.tips
            }), (0, Jx.jsx)("ul", {
              children: Zx.tips.map((xx => (0, Jx.jsx)("li", {
                children: xx
              }, xx)))
            })]
          }), (0, Jx.jsxs)("section", {
            className: "GamePageContentSection GamePageContentFaq",
            children: [(0, Jx.jsx)("h2", {
              children: Ux.faq
            }), Zx.faq.map((xx => {
              let {
                question: px,
                answer: gx
              } = xx;
              return (0, Jx.jsxs)("div", {
                className: "GamePageContentFaqItem",
                children: [(0, Jx.jsx)("h3", {
                  children: px
                }), (0, Jx.jsx)("p", {
                  children: gx
                })]
              }, px)
            }))]
          }), Fx.length > 0 && (0, Jx.jsxs)("nav", {
            className: "GamePageContentSection GamePageContentSimilarGamesSection",
            children: [(0, Jx.jsx)("h2", {
              children: Ux.similarGames
            }), (0, Jx.jsx)("ul", {
              className: "GamePageContentSimilarGames",
              children: Fx.map((xx => (0, Jx.jsx)("li", {
                children: (0, Jx.jsx)(Sx.e, {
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
    var ix = gx(1693),
      rx = gx(110),
      mx = gx(1376),
      Ex = gx(37024),
      jx = gx(2021),
      Rx = gx(1855),
      Ax = gx(1844),
      xp = gx(1946),
      pp = gx(1794),
      gp = gx(1648),
      Zp = gx(39644),
      Pp = gx(787),
      Up = gx(775),
      bp = gx(488),
      Fp = gx(1333),
      fp = gx(1867),
      zp = gx(4210),
      kp = gx(24),
      sp = gx(4053),
      ap = gx(135),
      wp = gx(4031),
      Np = gx(462),
      lp = gx(8583),
      Ip = gx(2725);

    function cp(xx) {
      let {
        preview: px,
        isBroken: gx
      } = xx;
      const Zx = null === px ? null : (0, Ux.e)(px, "small"),
        bx = (0, Px.g)(null !== Zx && void 0 !== Zx ? Zx : Ux.l);
      return null === px ? (0, Jx.jsx)("div", {
        className: Nx()("FeaturedGamesPopupSlotThumbnail FeaturedGamesPopupSlotThumbnailEmpty", {
          FeaturedGamesPopupSlotThumbnailBroken: gx
        }),
        children: (0, Jx.jsx)(ix.b, {
          name: gx ? "triangle-exclamation" : "star"
        })
      }) : (0, Jx.jsx)("div", {
        className: Nx()("FeaturedGamesPopupSlotThumbnail", Fx.j),
        style: (0, Fx.f)(bx),
        role: "img",
        "aria-label": px.name,
        children: (0, Jx.jsx)(Fx.e, {
          image: bx
        })
      })
    }

    function vp(xx) {
      let {
        schematicId: px,
        gameName: gx
      } = xx;
      const {
        userContext: Px
      } = (0, qx.c)(), Ux = (0, Ip.c)(), [bx, Fx] = (0, Ix.useState)(null), [fx, zx] = (0, Ix.useState)(null), [kx, sx] = (0, Ix.useState)(!1), wx = (0, Ix.useCallback)((() => {
        zx(null), Hx.e.getFeaturedGames(Px).then((xx => {
          Ux.current && Fx(xx.slots)
        })).catch((xx => {
          console.error("Failed to get featured games", xx), Ux.current && zx("Failed to load featured games")
        }))
      }), [Px, Ux]);
      (0, Ix.useEffect)((() => {
        wx()
      }), [wx]);
      const Nx = (xx, px) => {
        kx || (sx(!0), Hx.e.setFeaturedGame(Px, xx, px).then((() => {
          Ux.current && wx()
        })).catch((xx => {
          console.error("Failed to set featured game", xx), Ux.current && zx("Failed to update the featured slot")
        })).finally((() => {
          Ux.current && sx(!1)
        })))
      };
      return (0, Jx.jsxs)("div", {
        className: "FeaturedGamesPopupBody",
        children: [(0, Jx.jsx)("h1", {
          className: "FeaturedGamesPopupTitle",
          children: "Featured Games"
        }), !bx && !fx && (0, Jx.jsx)("div", {
          className: "FeaturedGamesPopupLoader",
          children: (0, Jx.jsx)(Xx.e, {})
        }), fx && (0, Jx.jsx)("div", {
          className: "FeaturedGamesPopupError",
          children: fx
        }), bx && (0, Jx.jsxs)(Jx.Fragment, {
          children: [(0, Jx.jsx)("div", {
            className: "FeaturedGamesPopupSlots",
            children: bx.map((xx => {
              const gx = xx.schematicId === px,
                Px = null === xx.schematicId,
                {
                  categoryGroup: Ux
                } = Zx.E[xx.slotId];
              return (0, Jx.jsxs)("div", {
                className: "FeaturedGamesPopupSlot",
                children: [(0, Jx.jsx)(cp, {
                  preview: xx.preview,
                  isBroken: !Px
                }), (0, Jx.jsxs)("div", {
                  className: "FeaturedGamesPopupSlotText",
                  children: [(0, Jx.jsxs)("div", {
                    className: "FeaturedGamesPopupSlotLabel",
                    children: [(0, Zx.db)(Ux), " \xb7 position", " ", (0, Zx.G)(xx.slotId, Zx.Jb) + 1, " of", " ", (0, Zx.Ib)(Ux, Zx.Jb)]
                  }), Px && (0, Jx.jsx)("div", {
                    className: "FeaturedGamesPopupSlotEmpty",
                    children: "Empty"
                  }), !Px && null !== xx.preview && (0, Jx.jsx)("div", {
                    className: "FeaturedGamesPopupSlotGame",
                    children: xx.preview.name
                  }), !Px && null === xx.preview && (0, Jx.jsxs)("div", {
                    className: "FeaturedGamesPopupSlotMissing",
                    children: [(0, Jx.jsx)(ix.b, {
                      name: "triangle-exclamation"
                    }), " Pinned game is no longer published"]
                  })]
                }), (0, Jx.jsxs)("div", {
                  className: "FeaturedGamesPopupSlotActions",
                  children: [Px && (0, Jx.jsxs)(ax.v, {
                    className: "FeaturedGamesPopupSlotButton",
                    onClick: () => {
                      Nx(xx.slotId, px)
                    },
                    disabled: kx,
                    children: [(0, Jx.jsx)(ix.b, {
                      name: "star"
                    }), " Feature here"]
                  }), !Px && !gx && (0, Jx.jsxs)(ax.S, {
                    className: "FeaturedGamesPopupSlotButton",
                    onClick: () => {
                      Nx(xx.slotId, px)
                    },
                    disabled: kx,
                    children: [(0, Jx.jsx)(ix.b, {
                      name: "star"
                    }), " Replace"]
                  }), !Px && (0, Jx.jsxs)(ax.L, {
                    className: "FeaturedGamesPopupSlotButton",
                    onClick: () => {
                      Nx(xx.slotId, null)
                    },
                    disabled: kx,
                    children: [(0, Jx.jsx)(ix.b, {
                      name: "xmark"
                    }), " Clear"]
                  })]
                })]
              }, xx.slotId)
            }))
          }), (0, Jx.jsx)("p", {
            className: "FeaturedGamesPopupHint",
            children: "A game leaves its slot once it ranks higher on its own."
          })]
        })]
      })
    }
    var dp = gx(6351),
      Yp = gx(6173),
      qp = gx(5493);
    const hp = 8,
      np = 12;

    function op(xx) {
      let {
        customLobbies: px,
        favouriteLobbies: gx,
        toggleLikeLobby: Zx,
        showReport: Px
      } = xx;
      const [Ux, bx] = (0, Ix.useState)(hp);
      return (0, Ix.useEffect)((() => {
        if (Ux >= px.length) return;
        let xx = !0;
        return (0, qp.g)().then((() => {
          xx && bx(Ux + np)
        })), () => {
          xx = !1
        }
      }), [Ux, px.length]), (0, Jx.jsx)(Jx.Fragment, {
        children: px.slice(0, Ux).map((xx => (0, Jx.jsx)(Yp.e, {
          customLobby: xx,
          favouriteLobbies: gx,
          toggleLikeLobby: Zx,
          showReport: Px
        }, xx.name)))
      })
    }
    var Lp = gx(6177),
      Tp = gx(6187),
      Cp = gx(6157),
      Hp = gx(5652),
      Bp = gx(6288),
      ep = gx(11330);
    var Xp = gx(449);
    const yp = {
      skyblock: [gx(39663).c]
    };
    var Dp = gx(757);
    const Jp = {
      listedVariations: null,
      backgroundImage: Ux.l,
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

    function Qp(xx, px) {
      const gx = ap.f[xx.schematicId];
      return {
        listedVariations: [],
        backgroundImage: (0, Ux.e)(xx, "large"),
        badges: [],
        category: xx.gameCategory,
        title: void 0 !== (null === gx || void 0 === gx ? void 0 : gx.title) ? px(gx.title) : xx.name,
        variationTitle: null,
        description: void 0 !== (null === gx || void 0 === gx ? void 0 : gx.description) ? px(gx.description) : xx.description,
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

    function Kp(xx) {
      var px, gx, Zx;
      return null !== (px = null !== (gx = (0, Xp.l)() ? function(xx) {
        for (const [px, gx] of Object.entries(yp)) {
          const Zx = [px, ...gx.map((xx => (0, bp.$b)(px, xx)))];
          if (Zx.includes(xx)) return Zx
        }
        return null
      }(xx) : null) && void 0 !== gx ? gx : null === (Zx = ap.d[xx]) || void 0 === Zx ? void 0 : Zx.listedVariations) && void 0 !== px ? px : null
    }
    const Wp = (0, wp.c)() ? (0, Ix.lazy)((() => Promise.all([gx.e(283), gx.e(344), gx.e(282), gx.e(290), gx.e(256)]).then((() => gx(54529))))) : null;

    function tp() {
      const {
        gameNameWithVariation: xx
      } = (0, Rx.y)();
      if ((0, Ix.useEffect)(Hp.o, []), xx && (0, Pp.p)(xx)) return (0, Jx.jsx)(Op, {
        urlId: xx
      }, xx);
      const px = xx && (0, Up.l)(xx) ? xx : "firstParty";
      return (0, Jx.jsx)(Mp, {}, px)
    }

    function Op(xx) {
      let {
        urlId: px
      } = xx;
      const {
        t: gx
      } = (0, fx.D)(), {
        userContext: Zx,
        isUserContextUpdating: Px
      } = (0, qx.c)(), Ux = (0, Ix.useMemo)((() => (0, jx.j)(px)), [px]);
      (0, Ix.useMemo)((() => {
        if (null === Ux) return;
        const xx = mx.userContextManager.peekCurrentUserContext();
        (null !== xx ? Hx.e.getGame(xx, Ux.schematicId) : mx.userContextManager.getCurrentUserContext().then((xx => Hx.e.getGame(xx, Ux.schematicId)))).catch((xx => {
          null === (0, Hx.i)(xx) && console.error(`Failed to get the custom game ${Ux.schematicId}`, xx), (0, jx.g)(px)
        }))
      }), [Ux, px]);
      const [bx, Fx] = (0, Ix.useState)(null), zx = (0, Ex.c)();
      (0, Ix.useEffect)((() => {
        if (null !== Ux || Px) return;
        let xx = !0;
        return Hx.e.getGameByUrlId(Zx, px).then((Zx => {
          xx && (Zx.takenDown ? Vp(gx, Zx) : Fx({
            urlId: px,
            game: Zx
          }))
        })).catch((Zx => {
          const Px = null !== (0, Hx.i)(Zx);
          Px || console.error(`Failed to find the custom game with urlId ${px}`, Zx), xx && (Px ? Vp(gx, null) : (0, Ax.navigateToHomePage)())
        })), () => {
          xx = !1
        }
      }), [px, Ux, Px, Zx, gx]);
      const kx = null !== Ux && void 0 !== Ux ? Ux : (null === bx || void 0 === bx ? void 0 : bx.urlId) === px ? bx.game : null;
      return null === kx ? (0, Jx.jsx)(Xx.e, {}) : zx ? (0, Jx.jsx)(Mp, {
        gameNameWithVariation: (0, Up.v)(kx.schematicId),
        knownCustomGame: kx
      }, kx.schematicId) : null
    }

    function Vp(xx, px) {
      (0, Ax.navigateToHomePage)(), (0, ep.i)(xx, px)
    }

    function Mp(xx) {
      var px, gx, bx, wx, Cx, Bx, ex, Xx;
      let {
        gameNameWithVariation: Dx,
        knownCustomGame: Qx = null
      } = xx;
      const {
        t: Kx
      } = (0, fx.D)();
      (0, sp.h)();
      const tx = (0, sp.m)(),
        {
          userContext: Vx,
          isUserContextUpdating: Mx
        } = (0, qx.c)(),
        Gx = (0, Cp.f)(),
        Sx = (0, Ax.useNavigatePreserveSearch)(),
        mx = (0, Rx.y)(),
        Ex = (0, Ix.useMemo)((() => Dx ? {
          gameNameWithVariation: Dx
        } : mx), [Dx, mx]),
        jx = (0, zp.m)(Ex),
        pp = (0, Ix.useMemo)((() => {
          const xx = function(xx) {
            var px, gx;
            const Zx = Kp(xx);
            if (!Zx || 0 === Zx.length || Zx.includes(xx)) return xx;
            const Px = zx.e.getItem((0, vx.n)(xx));
            if (Px && Zx.includes(Px)) return Px;
            return null !== (px = null === (gx = ap.d[xx]) || void 0 === gx ? void 0 : gx.defaultListedVariation) && void 0 !== px ? px : Zx[0]
          }(jx.gameNameWithVariation);
          return xx === jx.gameNameWithVariation ? jx : {
            ...jx,
            gameNameWithVariation: xx
          }
        }), [jx]);
      (0, Ix.useEffect)((() => {
        const xx = jx.gameNameWithVariation;
        pp.gameNameWithVariation !== xx && xx !== (0, bp.ac)(xx) && Sx((0, Ox.z)(pp.gameNameWithVariation), {
          replace: !0
        })
      }), [pp.gameNameWithVariation, jx.gameNameWithVariation, Sx]);
      const [Pp, wp] = (0, Ix.useState)(""), Ip = Ix.useRef(null), [cp, qp] = (0, Ix.useState)(), hp = (0, Up.l)(pp.gameNameWithVariation), np = (0, Ix.useMemo)((() => hp ? null : function(xx, px, gx) {
        var Zx, Px;
        const bx = ap.d[xx];
        return (0, Dp.P)(bx) ? null : {
          listedVariations: Kp(xx),
          backgroundImage: (0, Ux.i)(xx, (0, Ux.d)(bx)),
          badges: (0, kx.filterBadges)(bx.badges),
          category: bx.type,
          title: gx(bx.title),
          variationTitle: bx.variationTitle ? gx(bx.variationTitle) : null,
          description: gx(bx.description),
          ownerSocialPreviewWithoutLocation: null,
          ccu: null !== px ? null !== (Zx = px[xx]) && void 0 !== Zx ? Zx : 0 : null,
          favourites: null,
          isFavourite: null,
          useRejoinLastLobbyButton: bx.useRejoinLastLobbyButton,
          showWorldsInsteadOfCustomLobbies: bx.showWorldsInsteadOfCustomLobbies,
          canCreateCustomLobbies: null === (Px = bx.canCreateCustomLobbies) || void 0 === Px || Px,
          countdownInformation: (0, vx.k)(xx)
        }
      }(pp.gameNameWithVariation, tx, Kx)), [hp, pp.gameNameWithVariation, tx, Kx]), [Hp, ep] = (0, Ix.useState)(!1), [Xp, yp] = (0, Ix.useState)(null), [tp, Op] = (0, Ix.useState)((() => Qx ? Qp(Qx, Kx) : Jp)), Mp = null !== np && void 0 !== np ? np : tp, [Sp] = (0, Ix.useState)(Mp === Jp), ip = (0, Px.g)(Mp.backgroundImage, {
        keepPrevious: !0,
        decode: !0
      }), {
        recentlyPlayedPublicLobbies: rp,
        recentlyPlayedCustomLobbies: mp
      } = (0, Ix.useMemo)((() => function(xx, px, gx, Zx) {
        var Px;
        const Ux = xx => {
            const gx = (0, Up.r)(xx),
              Zx = px.find((px => "custom" === px.type ? px.schematicId === gx : px.gameNameWithVariation === xx));
            return Zx ? [...Zx.recentLobbies] : []
          },
          bx = (0, kx.getRecentGameNameWithVariationLobbiesKey)(xx),
          Fx = null !== (Px = zx.e.getItem(bx)) && void 0 !== Px ? Px : [],
          fx = [...Ux(xx), ...Fx],
          sx = [];
        for (const zx of fx)(0, Np.L)(zx) && !sx.includes(zx) && sx.push(zx);
        let ax = fx;
        if (gx) {
          const xx = Ux("classic_worlds"),
            px = fx.filter((px => !xx.includes(px)));
          ax = [...xx, ...px]
        }
        const wx = [],
          Nx = !1 === Zx ? [] : ax;
        for (const zx of Nx)(0, Np.L)(zx) || wx.includes(zx) || wx.push(zx);
        return {
          recentlyPlayedPublicLobbies: sx,
          recentlyPlayedCustomLobbies: wx
        }
      }(pp.gameNameWithVariation, Gx, Mp.showWorldsInsteadOfCustomLobbies, Mp.canCreateCustomLobbies)), [pp.gameNameWithVariation, Gx, Mp.showWorldsInsteadOfCustomLobbies, Mp.canCreateCustomLobbies]), [Ep, jp] = (0, Ix.useState)(!0), [Rp, Ap] = (0, Ix.useState)([]), [xg, pg] = (0, Ix.useState)(null), [gg, Zg] = (0, Ix.useState)("explore"), Pg = (0, Ix.useRef)(!1), Ug = (0, Ix.useCallback)((xx => {
        (0, cx.unstable_batchedUpdates)((() => {
          qp(xx), Op((px => ({
            ...Qp(xx, Kx),
            isFavourite: px.isFavourite
          })))
        }))
      }), [Kx]);
      (0, Ix.useEffect)((() => {
        null === kp.e.get("gameEntrySource") && (0, kp.l)("gameInformationPageDirect")
      }), []);
      const bg = (0, Ix.useRef)(null);
      (0, Ix.useEffect)((() => {
        const xx = xx => {
            bg.current = xx.target instanceof Element ? xx.target.closest("a, button") : null
          },
          px = xx => {
            "Tab" === xx.key && (bg.current = null)
          };
        return document.addEventListener("pointerdown", xx, !0), document.addEventListener("keydown", px, !0), () => {
          document.removeEventListener("pointerdown", xx, !0), document.removeEventListener("keydown", px, !0)
        }
      }), []), (0, hx.e)("Enter", (xx => {
        const px = xx.target instanceof Element ? xx.target : null;
        if (xx.defaultPrevented || null !== px && void 0 !== px && px.closest("input, textarea, select")) return;
        const gx = null === px || void 0 === px ? void 0 : px.closest("a, button");
        gx && gx !== bg.current || (xx.preventDefault(), cg())
      })), (0, nx.c)(Ax.navigateToHomePage);
      const Fg = rp.length > 0 || mp.length > 0,
        fg = rp[0],
        zg = !Mp.useRejoinLastLobbyButton || 0 === rp.length,
        kg = hp && null === Mp.ownerSocialPreviewWithoutLocation,
        sg = Vx.getPlayerName() === (null === cp || void 0 === cp || null === (px = cp.owner) || void 0 === px ? void 0 : px.name),
        ag = null !== (gx = null === (bx = Mp.badges.find((xx => "event" === xx.type))) || void 0 === bx ? void 0 : bx.event) && void 0 !== gx ? gx : null,
        wg = zg ? ax.p : ax.g,
        Ng = function(xx, px, gx, Zx) {
          const Px = void 0 === px || gx ? null : Zx("homePage:rejoinLobbyNumber", {
            number: px
          });
          return xx.length > 0 ? {
            target: xx,
            label: Zx("general:join"),
            reserveLabel: Px
          } : {
            target: px,
            label: null !== Px && void 0 !== Px ? Px : Zx("general:join"),
            reserveLabel: null
          }
        }(Pp, fg, !zg, Kx),
        lg = (0, Jx.jsx)(sx.h, {
          tooltipInner: (0, Jx.jsx)("div", {
            children: Kx("homePage:quickPlayInfo")
          }),
          hoverOnly: !0,
          children: (0, Jx.jsx)(wg, {
            className: "GameInformationButton",
            padDefaultFocus: zg,
            showPress: !0,
            onClick: () => {
              cg()
            },
            children: (0, Jx.jsxs)("div", {
              className: "GameInformationButtonInner",
              children: [zg && (0, Jx.jsxs)(Jx.Fragment, {
                children: [(0, Jx.jsx)(ix.b, {
                  name: "play"
                }), " "]
              }), Kx("homePage:quickPlay")]
            })
          })
        });
      (0, Ix.useEffect)((() => {
        if (!hp || Mx) return;
        let xx = !0;
        const px = (0, Up.r)(pp.gameNameWithVariation);
        return Hx.e.getGame(Vx, px).then((px => {
          xx && (px.takenDown ? yp({
            ownGame: px
          }) : Ug(px))
        })).catch((px => {
          const gx = null !== (0, Hx.i)(px);
          gx || console.error("Failed to get Custom Game information", px), xx && (gx ? yp({
            ownGame: null
          }) : (0, Ax.navigateToHomePage)())
        })), Hx.e.getFavouriteGames(Vx).then((gx => {
          xx && Op((xx => ({
            ...xx,
            isFavourite: gx.includes(px)
          })))
        })).catch((px => {
          console.error("Failed to get favourite games", px), xx && ep(!0)
        })), () => {
          xx = !1
        }
      }), [hp, Mx, pp.gameNameWithVariation, Ug, Vx]), (0, Ix.useEffect)((() => {
        null !== Xp && Vp(Kx, Xp.ownGame)
      }), [Xp, Kx]);
      const Ig = !hp && null === np;

      function cg(xx) {
        (0, Bp.e)(), Sx((0, dx.b)(pp.gameNameWithVariation, xx))
      }(0, Ix.useEffect)((() => {
        Ig && (0, Ax.navigateToHomePage)()
      }), [Ig]), (0, Ix.useEffect)((() => {
        if (!1 === Mp.canCreateCustomLobbies) return;
        let xx = !0;
        return null !== Mp.showWorldsInsteadOfCustomLobbies && !1 === Mx && (jp(!0), Hx.e.getFavouriteLobbies(Vx).then((xx => {
          pg(xx)
        })), Hx.e.getOpenCustomLobbies(Vx, {
          gameNameWithVariation: Mp.showWorldsInsteadOfCustomLobbies ? "classic" : pp.gameNameWithVariation,
          onlyOwnedLobbies: "owned" === gg,
          onlyFavouriteLobbies: "favourite" === gg
        }).then((px => {
          xx && (0, cx.unstable_batchedUpdates)((() => {
            Ap(px), jp(!1)
          }))
        })).catch((px => {
          console.error("Failed to get open custom lobbies", px), xx && jp(!1)
        }))), () => {
          xx = !1
        }
      }), [Mx, pp, gg, Mp.showWorldsInsteadOfCustomLobbies, Mp.canCreateCustomLobbies, Vx]);
      const vg = (0, Ix.useCallback)((async xx => {
          try {
            if (!xg) return;
            xg.includes(xx) ? (Hx.e.unfavouriteLobby(Vx, xx), pg(xg.filter((px => px !== xx)))) : (Hx.e.favouriteLobby(Vx, xx).catch((xx => {
              console.error("Failed to favourite lobby", xx)
            })), pg([...xg, xx]))
          } catch (px) {
            console.error("Failed to like lobby", px)
          }
        }), [Vx, xg]),
        dg = (null === cp || void 0 === cp ? void 0 : cp.schematicId) === (0, Up.r)(jx.gameNameWithVariation) ? cp : null,
        Yg = dg && (0, Ox.H)(jx.gameNameWithVariation, (xx => Kx(xx)), dg);
      (0, xp.f)(dg && (0, Ox.z)(jx.gameNameWithVariation, dg));
      const qg = rx.featureFlags.canUseCustomLobbies && !0 === Mp.canCreateCustomLobbies,
        hg = (0, Jx.jsx)("div", {
          className: "GameInformationPageContentAnchor",
          children: (0, Jx.jsx)(ux, {
            gameNameWithVariation: pp.gameNameWithVariation
          })
        });
      return (0, Jx.jsx)(Jx.Fragment, {
        children: (0, Jx.jsxs)("article", {
          className: Nx()("GameInformation", {
            GameInformationFadeIn: Sp,
            GameInformationReleaseCountdown: "releaseCountdown" === (null === (wx = Mp.countdownInformation) || void 0 === wx ? void 0 : wx.type)
          }),
          children: [Yg && (0, Jx.jsx)(Yx.b, {
            meta: Yg
          }), (0, Jx.jsxs)("div", {
            className: "GameInformationInner",
            children: [(0, Jx.jsxs)("div", {
              className: "GameInformationTop",
              children: [(0, Jx.jsxs)("div", {
                className: "GameInformationTopBackgroundContainer",
                children: [(0, Jx.jsx)("div", {
                  className: "GameInformationTopBackgroundColor"
                }), (0, Jx.jsx)("div", {
                  className: Nx()("GameInformationTopBackgroundImage", Fx.j),
                  style: (0, Fx.f)(ip),
                  children: (0, Jx.jsx)(Fx.e, {
                    image: ip
                  })
                })]
              }), (0, Jx.jsxs)("div", {
                className: "GameInformationTopLeft",
                children: [(0, Jx.jsx)(dp.e, {}), (0, Jx.jsxs)("div", {
                  className: "GameInformationTopLeftBody",
                  children: [(0, Jx.jsxs)("div", {
                    className: "GameInformationHeader",
                    children: [(0, Jx.jsxs)("div", {
                      className: Nx()("GameInformationHeaderTagList", {
                        GameInformationHeaderTagListPending: kg
                      }),
                      children: [Mp.badges.map((xx => (0, Jx.jsx)("div", {
                        className: `GameInformationHeaderTag AnimFadeInScaleUp ${xx.type}`,
                        children: (0, Jx.jsx)(Tx.b, {
                          badge: xx
                        })
                      }, xx.type))), hp && (0, Jx.jsx)("div", {
                        className: "GameInformationHeaderTag playerCrafted AnimFadeInScaleUp",
                        children: (0, Jx.jsx)(Lx.e, {
                          text: (0, Zx.Z)({
                            type: "playerCrafted"
                          })
                        })
                      }), Mp.category && (0, Jx.jsx)("div", {
                        className: "GameInformationHeaderTag CustomGameCategory AnimFadeInScaleUp",
                        children: (0, Jx.jsx)(Lx.e, {
                          text: [{
                            str: (0, Zx._)(Mp.category).toUpperCase()
                          }]
                        })
                      }), null !== Mp.ccu && (0, Jx.jsxs)("div", {
                        className: "CustomGameChip CustomGameChipCcu AnimFadeIn",
                        children: [(0, Jx.jsx)(ix.b, {
                          name: "user"
                        }), (0, Np.S)(Mp.ccu), " online"]
                      }), null !== Mp.ownerSocialPreviewWithoutLocation && (0, Jx.jsxs)("div", {
                        className: "CustomGameChip CustomGameChipOwner AnimFadeIn",
                        children: [(0, Jx.jsx)("span", {
                          children: "Made by"
                        }), (0, Jx.jsx)(yx.d, {
                          playerSocialPreview: {
                            ...Mp.ownerSocialPreviewWithoutLocation,
                            location: {
                              status: "offline"
                            }
                          },
                          showLocation: !1,
                          linkToProfile: !0
                        })]
                      }), kg && (0, Jx.jsxs)("div", {
                        className: "CustomGameChip CustomGameChipOwner",
                        children: [(0, Jx.jsx)("span", {
                          children: "Made by"
                        }), (0, Jx.jsx)("div", {
                          className: "CustomGameChipOwnerPlaceholder"
                        })]
                      }), null !== Mp.favourites && (null !== Mp.isFavourite || hp && !Hp) && (0, Jx.jsx)(ax.y, {
                        onClick: () => {
                          ! function() {
                            if (!0 !== Pg.current && (Pg.current = !0, null !== Mp.isFavourite)) {
                              const xx = (0, Up.r)(pp.gameNameWithVariation);
                              let px;
                              Mp.isFavourite ? (px = -1, Hx.e.unfavouriteGame(Vx, xx).catch((xx => {
                                console.error("Failed to get unfavourite game", xx)
                              })).finally((() => {
                                Pg.current = !1
                              }))) : (px = 1, Hx.e.favouriteGame(Vx, xx).catch((xx => {
                                console.error("Failed to get favourite game", xx)
                              })).finally((() => {
                                Pg.current = !1
                              }))), Op((xx => ({
                                ...xx,
                                isFavourite: !xx.isFavourite
                              }))), Op((xx => ({
                                ...xx,
                                favourites: xx.favourites + px
                              })))
                            }
                          }()
                        },
                        isLiked: null !== (Cx = Mp.isFavourite) && void 0 !== Cx && Cx,
                        disabled: null === Mp.isFavourite,
                        className: Nx()("CustomGameChip AnimFadeIn", {
                          CustomGameChipPending: null === Mp.isFavourite
                        })
                      }, null === Mp.isFavourite ? "pending" : "known"), hp && !kg && rx.featureFlags.useSocialFeatures && !sg && (0, Jx.jsx)(Lp.d, {
                        targetType: "customGame",
                        targetId: (0, Up.r)(pp.gameNameWithVariation),
                        className: "CustomGameChip AnimFadeIn"
                      }), (Vx.playerHasRank("developer") || Vx.playerHasRank("admin") && sg) && (0, Jx.jsxs)(ax.p, {
                        className: "CustomGameChip AnimFadeIn",
                        onClick: () => {
                          Sx((0, fp.p)((0, Fp.d)(pp.gameNameWithVariation, !0)))
                        },
                        children: [(0, Jx.jsx)(ix.b, {
                          name: "star-christmas"
                        }), " ", Kx("studio:viewInStudio")]
                      }), hp && Vx.playerHasRank("developer") && (0, Jx.jsxs)(ax.g, {
                        className: "CustomGameChip AnimFadeIn",
                        onClick: () => {
                          (0, lp.b)({
                            schematicId: (0, Up.r)(pp.gameNameWithVariation),
                            canOverride: !0
                          })
                        },
                        children: [(0, Jx.jsx)(ix.b, {
                          name: "circle-info"
                        }), " Approval Info"]
                      }), hp && Vx.playerHasRank("developer") && (0, Jx.jsxs)(ax.g, {
                        className: "CustomGameChip AnimFadeIn",
                        onClick: () => {
                          gp.NotificationProvider.showCustomPopup({
                            body: () => (0, Jx.jsx)(vp, {
                              schematicId: (0, Up.r)(pp.gameNameWithVariation),
                              gameName: Mp.title
                            }),
                            middleScreenPopupClassName: "FeaturedGamesPopup",
                            onClose: () => {},
                            unlockPointerKey: "featuredGamesPopup"
                          })
                        },
                        children: [(0, Jx.jsx)(ix.b, {
                          name: "star"
                        }), " Featured Games"]
                      }), "updateCountdown" === (null === (Bx = Mp.countdownInformation) || void 0 === Bx ? void 0 : Bx.type) && (0, Jx.jsxs)("div", {
                        className: "CustomGameChip GameChipUpdateCountdown AnimFadeIn",
                        children: [(0, Jx.jsxs)("div", {
                          className: "GameChipUpdateCountdownTop",
                          children: ["Update in ", (0, Jx.jsx)(ox.c, {
                            toTime: Mp.countdownInformation.countdownToTime
                          })]
                        }), (0, Jx.jsx)("div", {
                          className: "GameChipUpdateCountdownBottom",
                          children: Mp.countdownInformation.previewText
                        })]
                      })]
                    }, kg ? "pending" : "shown"), (0, Jx.jsxs)("header", {
                      className: "GameInformationTitle",
                      children: [(0, Jx.jsx)("div", {
                        className: "GameInformationTitleAndChips",
                        children: (0, Jx.jsxs)("h1", {
                          className: "GameInformationTitleText FullyFancyText",
                          children: [Mp.title, " ", Mp.variationTitle && (null === (ex = ap.d[pp.gameNameWithVariation]) || void 0 === ex ? void 0 : ex.variationThumbnailUseBigRatio) && (0, Jx.jsx)("span", {
                            className: "GameInformationTitleVariation",
                            children: Mp.variationTitle
                          })]
                        })
                      }), Mp.listedVariations && Mp.listedVariations.length > 1 && (0, Jx.jsx)("div", {
                        className: Nx()("GameInformationVariationList", {
                          GameInformationVariationListBig: null === (Xx = ap.d[pp.gameNameWithVariation]) || void 0 === Xx ? void 0 : Xx.variationThumbnailUseBigRatio
                        }),
                        children: Mp.listedVariations.map((xx => {
                          var px, gx;
                          return (0, Jx.jsxs)(Gp, {
                            variation: xx,
                            isSelected: pp.gameNameWithVariation === xx,
                            children: [null !== tx && (0, Jx.jsx)("div", {
                              className: "GameInformationVariationCCU AnimFadeIn",
                              children: (0, Jx.jsxs)("div", {
                                className: "GameInformationVariationCCUInner",
                                children: [(0, Jx.jsx)(ix.b, {
                                  name: "user"
                                }), " ", (0, Np.S)(null !== (px = tx[xx]) && void 0 !== px ? px : 0)]
                              })
                            }), (0, Jx.jsx)("div", {
                              className: "GameInformationVariationTitle SmallTextBold",
                              children: Kx(null !== (gx = ap.d[xx].variationTitle) && void 0 !== gx ? gx : ap.d[xx].title)
                            }), (0, Jx.jsx)("div", {
                              className: "ThumbnailBadgesContainer",
                              children: (0, kx.filterBadges)(ap.d[xx].badges).map((xx => (0, Jx.jsx)("div", {
                                className: "ThumbnailBadgeContainer " + xx.type,
                                children: (0, Jx.jsx)("div", {
                                  className: "ThumbnailBadgeMain",
                                  children: (0, Jx.jsx)(Tx.b, {
                                    badge: xx
                                  })
                                })
                              }, xx.type)))
                            })]
                          }, xx)
                        }))
                      })]
                    }), Mp.description && (0, Jx.jsx)("p", {
                      className: "GameInformationDescription",
                      children: Mp.description
                    })]
                  }), (0, Jx.jsxs)("div", {
                    className: "GameInformationButtonRows",
                    children: [(0, Jx.jsxs)("div", {
                      className: "GameInformationButtonRow GameInformationButtonRowPrimary",
                      children: [!zg && (0, Jx.jsx)(sx.h, {
                        tooltipInner: (0, Jx.jsx)("div", {
                          children: Kx("homePage:rejoinLobbyNumberInfo")
                        }),
                        hoverOnly: !0,
                        children: (0, Jx.jsx)(ax.p, {
                          className: "GameInformationButton",
                          padDefaultFocus: !0,
                          showPress: !0,
                          onClick: () => {
                            cg(fg)
                          },
                          children: (0, Jx.jsxs)("div", {
                            className: "GameInformationButtonInner",
                            children: [(0, Jx.jsx)(ix.b, {
                              name: "play"
                            }), " ", Kx("homePage:rejoinLobbyNumber", {
                              number: fg
                            })]
                          })
                        })
                      }), zg && lg]
                    }), (0, Jx.jsxs)("div", {
                      className: "GameInformationButtonRow GameInformationButtonRowSecondary",
                      children: [!zg && lg, (0, Jx.jsxs)("div", {
                        className: "JoinLobbyContainer",
                        children: [(0, Jx.jsx)(ix.b, {
                          name: "magnifying-glass",
                          className: "JoinLobbyInputIcon"
                        }), (0, Jx.jsx)(lx.d, {
                          className: "JoinLobbyInput",
                          placeholderText: Kx("homePage:lobbyName"),
                          maxLength: Np.R,
                          domRef: Ip,
                          onValueChange: xx => {
                            xx = (0, Np.vb)(xx), wp(xx)
                          },
                          onEnter: () => {
                            cg(Ng.target)
                          }
                        }), (0, Jx.jsx)(ax.g, {
                          className: "JoinLobbyButton",
                          showPress: !0,
                          onClick: () => {
                            cg(Ng.target)
                          },
                          children: (0, Jx.jsxs)("span", {
                            className: "JoinLobbyButtonLabels",
                            children: [(0, Jx.jsx)("span", {
                              children: Ng.label
                            }), null !== Ng.reserveLabel && (0, Jx.jsx)("span", {
                              className: "JoinLobbyButtonLabelReserve",
                              "aria-hidden": "true",
                              children: Ng.reserveLabel
                            })]
                          })
                        })]
                      })]
                    }), (0, Jx.jsxs)("section", {
                      className: Nx()("LobbyCollection RecentLobbyCollection", {
                        LobbyCollectionHidden: !Fg
                      }),
                      children: [(0, Jx.jsx)("div", {
                        className: "LobbyCollectionHeader RecentLobbyCollectionHeader",
                        children: (0, Jx.jsxs)("div", {
                          className: "LobbyCollectionTitle",
                          children: [(0, Jx.jsx)(ix.b, {
                            name: "clock-rotate-left"
                          }), Fg && (0, Jx.jsx)("h2", {
                            className: "VisuallyHidden",
                            children: Kx("homePage:recentlyPlayedLobbies")
                          })]
                        })
                      }), (0, Jx.jsx)(Tp.d, {
                        lobbyGroups: [rp, mp],
                        onLobbyClick: xx => {
                          cg(xx)
                        },
                        keyPrefix: pp.gameNameWithVariation
                      })]
                    })]
                  })]
                })]
              }), null !== ag && (0, Jx.jsx)(Wx, {
                eventName: ag,
                children: Wp && !hp && (0, Jx.jsx)(Ix.Suspense, {
                  fallback: null,
                  children: (0, Jx.jsx)(Wp, {
                    gameNameWithVariation: pp.gameNameWithVariation,
                    inEventPanel: !0
                  })
                })
              }), Mp.description && (0, Jx.jsx)("p", {
                className: "GameInformationDescription GameInformationDescriptionBelow",
                children: Mp.description
              }), Wp && null === ag && !hp && (0, Jx.jsx)(Ix.Suspense, {
                fallback: null,
                children: (0, Jx.jsx)(Wp, {
                  gameNameWithVariation: pp.gameNameWithVariation,
                  inEventPanel: !1
                })
              })]
            }), qg && (0, Jx.jsx)("div", {
              className: "GameInformationBottom",
              children: (0, Jx.jsxs)("section", {
                className: "LobbyCollection",
                children: [(0, Jx.jsxs)("div", {
                  className: Nx()("LobbyCollectionHeader", {
                    SandboxWorldsLobbyCollectionHeader: !0 === Mp.showWorldsInsteadOfCustomLobbies
                  }),
                  children: [!0 === Mp.showWorldsInsteadOfCustomLobbies && (0, Jx.jsxs)("h2", {
                    className: "LobbyCollectionTitle",
                    children: [(0, Jx.jsx)(ix.b, {
                      name: "planet-ringed",
                      kit: "duotone"
                    }), (0, Jx.jsxs)("div", {
                      className: "LobbyCollectionTitleText",
                      children: [(0, Jx.jsx)("div", {
                        className: "LobbyCollectionTitleTextBackground"
                      }), Kx("game:worlds")]
                    })]
                  }), !1 === Mp.showWorldsInsteadOfCustomLobbies && (0, Jx.jsxs)("h2", {
                    className: "LobbyCollectionTitle",
                    children: [(0, Jx.jsx)(ix.b, {
                      name: "joystick"
                    }), (0, Jx.jsxs)("div", {
                      className: "LobbyCollectionTitleText",
                      children: [(0, Jx.jsx)("div", {
                        className: "LobbyCollectionTitleTextBackground"
                      }), Kx("homePage:customLobbies")]
                    })]
                  }), (0, Jx.jsx)(ax.S, {
                    onClick: () => {
                      Zg("explore")
                    },
                    active: "explore" === gg,
                    children: Kx("general:explore")
                  }), (0, Jx.jsx)(ax.S, {
                    onClick: () => {
                      Zg("favourite")
                    },
                    active: "favourite" === gg,
                    children: Kx("homePage:favouriteLobbies")
                  }), (0, Jx.jsx)(ax.S, {
                    onClick: () => {
                      Zg("owned")
                    },
                    active: "owned" === gg,
                    children: Kx("homePage:ownedLobbies")
                  })]
                }), (0, Jx.jsxs)("div", {
                  className: "CustomLobbyList",
                  children: [(0, Jx.jsxs)("div", {
                    className: "CustomLobbyListInner",
                    children: [(0, Jx.jsx)(Yp.d, {
                      label: "Create",
                      onClick: () => {
                        gp.NotificationProvider.showCustomPopup({
                          body: xx => (0, Jx.jsx)(Zp.CreateCustomLobby, {
                            gameNameWithVariation: pp.gameNameWithVariation,
                            close: xx
                          }),
                          middleScreenPopupClassName: "CreateCustomLobbyPopup"
                        })
                      }
                    }), !0 === Ep && (0, Jx.jsx)(Yp.i, {}), !1 === Ep && (0, Jx.jsx)(op, {
                      customLobbies: Rp,
                      favouriteLobbies: xg,
                      toggleLikeLobby: vg,
                      showReport: rx.featureFlags.useSocialFeatures && "owned" !== gg
                    })]
                  }), hg]
                })]
              })
            })]
          }), !qg && hg]
        })
      })
    }

    function Gp(xx) {
      let {
        variation: px,
        isSelected: gx,
        children: Zx
      } = xx;
      const fx = ap.d[px],
        kx = (0, Ux.i)(px, (0, Ux.k)(fx)),
        sx = (0, Px.g)(kx),
        ax = (0, bx.f)([(0, Ux.h)(px, (0, Ux.d)(fx))]);
      return (0, Jx.jsxs)(Ax.LinkPreserveSearch, {
        to: (0, Ox.z)(px),
        replace: !0,
        className: Nx()("GameInformationVariation", Fx.j, {
          SelectedGameInformationVariation: gx
        }),
        onClick: xx => {
          if (!(0, pp.d)(xx)) return;
          const gx = (0, vx.n)(px);
          zx.e.setItem(gx, px)
        },
        onMouseEnter: ax.start,
        onMouseLeave: ax.cancel,
        onFocus: ax.start,
        onBlur: ax.cancel,
        style: (0, Fx.f)(sx),
        children: [(0, Jx.jsx)(Fx.e, {
          image: sx
        }), Zx]
      })
    }
  },
  8583: (xx, px, gx) => {
    gx.d(px, {
      b: () => vx
    });
    var Zx = gx(74),
      Px = gx(1770),
      Ux = gx(1834),
      bx = gx(2725),
      Fx = gx(1369),
      fx = gx(1780),
      zx = gx(1662),
      kx = gx(1693),
      sx = gx(1352),
      ax = gx.n(sx),
      wx = gx(8581),
      Nx = gx(1526);

    function lx(xx) {
      let {
        info: px,
        className: gx
      } = xx;
      const {
        statusText: Zx,
        rowText: Px
      } = (0, wx.c)();
      return (0, Nx.jsxs)("div", {
        className: ax()("GameApprovalInfoDetails", gx),
        children: [(0, Nx.jsxs)("div", {
          className: ax()("GameApprovalInfoSummary", px.overallPassed ? "Passed" : "Failed"),
          children: [(0, Nx.jsx)(kx.b, {
            name: px.overallPassed ? "circle-check" : "circle-xmark"
          }), (0, Nx.jsx)("span", {
            children: Zx(px.status)
          })]
        }), px.rows.length > 0 && (0, Nx.jsx)("div", {
          className: "GameApprovalInfoRows",
          children: px.rows.map((xx => {
            const {
              label: px,
              value: gx
            } = Px(xx);
            return (0, Nx.jsxs)("div", {
              className: ax()("GameApprovalInfoRow", xx.passed ? "Passed" : "Failed"),
              children: [(0, Nx.jsx)(kx.b, {
                name: xx.passed ? "check" : "xmark"
              }), (0, Nx.jsxs)("div", {
                className: "GameApprovalInfoRowText",
                children: [(0, Nx.jsx)("div", {
                  className: "GameApprovalInfoRowLabel",
                  children: px
                }), null !== gx && (0, Nx.jsx)("div", {
                  className: "GameApprovalInfoRowValue",
                  children: gx
                })]
              })]
            }, xx.kind)
          }))
        })]
      })
    }
    var Ix = gx(1429),
      cx = gx(1648);

    function vx(xx) {
      cx.NotificationProvider.showCustomPopup({
        body: () => (0, Nx.jsx)(dx, {
          ...xx
        }),
        middleScreenPopupClassName: "ApprovalInfoPopup",
        onClose: () => {},
        unlockPointerKey: "approvalInfoPopup"
      })
    }

    function dx(xx) {
      let {
        schematicId: px,
        canOverride: gx,
        onApprovalChanged: sx
      } = xx;
      const {
        t: ax
      } = (0, Ix.D)(), {
        userContext: wx
      } = (0, Fx.c)(), cx = (0, bx.c)(), [vx, dx] = (0, Zx.useState)(null), [Yx, qx] = (0, Zx.useState)(null), [hx, nx] = (0, Zx.useState)(!1), ox = (0, Zx.useCallback)((() => {
        qx(null), Ux.e.getGameApprovalInfo(wx, px).then((xx => {
          cx.current && dx(xx)
        })).catch((xx => {
          console.error("Failed to get game approval info", xx), cx.current && qx(ax("studio:approvalLoadFailed"))
        }))
      }), [wx, px, cx, ax]);
      (0, Zx.useEffect)((() => {
        ox()
      }), [ox]);
      const Lx = xx => {
        hx || (nx(!0), Ux.e.setGameApproval(wx, px, xx).then((() => {
          null === sx || void 0 === sx || sx(), cx.current && ox()
        })).catch((xx => {
          console.error("Failed to set game approval", xx)
        })).finally((() => {
          cx.current && nx(!1)
        })))
      };
      return (0, Nx.jsxs)("div", {
        className: "ApprovalInfoPopupBody",
        children: [(0, Nx.jsx)("h1", {
          className: "ApprovalInfoPopupTitle",
          children: ax("studio:approvalTitle")
        }), !vx && !Yx && (0, Nx.jsx)("div", {
          className: "ApprovalInfoPopupLoader",
          children: (0, Nx.jsx)(fx.e, {})
        }), Yx && (0, Nx.jsx)("div", {
          className: "ApprovalInfoPopupError",
          children: Yx
        }), vx && (0, Nx.jsxs)(Nx.Fragment, {
          children: [(0, Nx.jsx)(lx, {
            info: vx
          }), gx && (0, Nx.jsxs)("div", {
            className: "ApprovalInfoPopupActions",
            children: [!0 !== vx.manualOverride && (0, Nx.jsx)(zx.h, {
              tooltipInner: (0, Nx.jsx)("div", {
                children: ax("studio:approvalApproveTooltip")
              }),
              children: (0, Nx.jsxs)(Px.p, {
                className: "ApprovalInfoPopupActionButton",
                onClick: () => {
                  Lx(!0)
                },
                disabled: hx,
                children: [(0, Nx.jsx)(kx.b, {
                  name: "check"
                }), " ", ax("studio:approvalApprove")]
              })
            }), !1 !== vx.manualOverride && (0, Nx.jsx)(zx.h, {
              tooltipInner: (0, Nx.jsx)("div", {
                children: ax("studio:approvalDenyTooltip")
              }),
              children: (0, Nx.jsxs)(Px.L, {
                className: "ApprovalInfoPopupActionButton",
                onClick: () => {
                  Lx(!1)
                },
                disabled: hx,
                children: [(0, Nx.jsx)(kx.b, {
                  name: "xmark"
                }), " ", ax("studio:approvalDeny")]
              })
            }), null !== vx.manualOverride && (0, Nx.jsx)(zx.h, {
              tooltipInner: (0, Nx.jsx)("div", {
                children: ax("studio:approvalClearOverrideTooltip")
              }),
              children: (0, Nx.jsxs)(Px.g, {
                className: "ApprovalInfoPopupActionButton",
                onClick: () => {
                  Lx(null)
                },
                disabled: hx,
                children: [(0, Nx.jsx)(kx.b, {
                  name: "arrows-rotate"
                }), " ", ax("studio:approvalClearOverride")]
              })
            })]
          })]
        })]
      })
    }
  },
  8581: (xx, px, gx) => {
    gx.d(px, {
      b: () => Fx,
      c: () => bx
    });
    var Zx = gx(488),
      Px = gx(1429);
    const Ux = {
      manuallyApproved: "studio:approvalStatusManuallyApproved",
      manuallyAndAutoApproved: "studio:approvalStatusManuallyAndAutoApproved",
      manuallyDenied: "studio:approvalStatusManuallyDenied",
      autoApproved: "studio:approvalStatusAutoApproved",
      notApproved: "studio:approvalStatusNotApproved",
      notIndexed: "studio:approvalStatusNotIndexed"
    };

    function bx() {
      const {
        t: xx,
        selectedLanguage: px
      } = (0, Px.D)();
      return {
        statusText: px => xx(Ux[px]),
        rowText: gx => {
          const Ux = (xx, gx) => (0, Zx.bb)((0, Px.o)(px.code, xx), 0, gx),
            bx = (px, gx) => null === gx ? px : xx("studio:approvalWithMinDays", {
              value: px,
              days: gx
            });
          switch (gx.kind) {
            case "ownerAccountAge": {
              const px = gx.ownerIsLoggedIn ? "studio:approvalAccountAgeLoggedIn" : "studio:approvalAccountAgeNotLoggedIn";
              return {
                label: xx("studio:approvalAccountAgeLabel"),
                value: bx(xx(px, {
                  age: Ux(px, gx.accountAgeMs)
                }), gx.minAccountAgeDays)
              }
            }
            case "sinceUnbannedOrUnmuted":
              return {
                label: xx("studio:approvalSinceUnbannedLabel"), value: bx(Ux("studio:approvalSinceUnbannedLabel", gx.sinceMs), gx.minDays)
              };
            case "reportHold": {
              const {
                detail: px
              } = gx;
              if (null === px) return {
                label: xx("studio:approvalUnderInvestigation"),
                value: null
              };
              const Zx = px.weightedReporters.toFixed(1),
                Px = px.threshold.toFixed(1),
                bx = xx("studio:approvalReportHoldLabel", {
                  hours: px.windowHours
                });
              if (null === px.heldUntil) return {
                label: bx,
                value: xx("studio:approvalReportHoldValue", {
                  weightedReporters: Zx,
                  threshold: Px
                })
              };
              const Fx = "studio:approvalReportHoldValueHeld";
              return {
                label: bx,
                value: xx(Fx, {
                  weightedReporters: Zx,
                  threshold: Px,
                  time: Ux(Fx, px.heldUntil - Date.now())
                })
              }
            }
          }
        }
      }
    }

    function Fx(xx) {
      return null === xx.manualOverride && xx.rows.some((xx => "reportHold" === xx.kind && !xx.passed))
    }
  },
  37024: (xx, px, gx) => {
    gx.d(px, {
      c: () => Ux
    });
    var Zx = gx(74),
      Px = gx(5493);

    function Ux() {
      const [xx, px] = (0, Zx.useState)(!1);
      return (0, Zx.useLayoutEffect)((() => {
        let xx = !0;
        return (0, Px.g)().then((() => {
          xx && px(!0)
        })), () => {
          xx = !1
        }
      }), []), xx
    }
  },
  11330: (xx, px, gx) => {
    gx.d(px, {
      e: () => Ix,
      i: () => cx
    });
    var Zx = gx(739),
      Px = gx(909),
      Ux = gx(775),
      bx = gx(1333),
      Fx = gx(462),
      fx = gx(2406),
      zx = gx(3826),
      kx = gx(1834),
      sx = gx(1648),
      ax = gx(1376),
      wx = gx(11321),
      Nx = gx(1844),
      lx = gx(1867);

    function Ix(xx, px) {
      const gx = !0 === px.debugResult.gameRefused,
        Ux = gx || px.code === Zx.i.REQUEST_TO_MATCHMAKING ? (0, wx.l)(px.message) : null;
      if (null !== Ux) return qx(xx, xx((0, wx.p)(Ux)), xx(wx.o[Ux])), !0;
      if (gx) return async function(xx) {
        const {
          gameNameWithVariation: px,
          lobbyName: gx,
          shownLobbyName: Zx
        } = fx.gameBridge.latest("connectedGame"), Px = "classic" === px && (0, Fx.G)(gx) ? Zx : await (0, zx.i)(xx, px, gx);
        return "" !== Px ? xx("general:cantJoinGame", {
          game: Px
        }) : xx("general:cantJoinThisGame")
      }(xx).then((gx => {
        qx(xx, gx, px.message)
      })), !0;
      const {
        joinFailure: bx
      } = px.debugResult, kx = "refused" === (null === bx || void 0 === bx ? void 0 : bx.at) ? bx.code : null;
      return kx === Px.d.reviewLobbyEmpty.code ? (qx(xx, xx("general:cantJoinThisGame"), Px.d.reviewLobbyEmpty.text), !0) : kx === Px.d.schematicNotPublished.code ? (async function(xx, px) {
        const gx = vx(),
          Zx = await Yx(gx);
        if (null === Zx || Zx.gamePublished || !await async function(xx) {
            const px = await ax.userContextManager.getCurrentUserContext();
            return !px.playerHasRank("developer") || px.getPlayerName() === xx.owner.name
          }(Zx)) return void qx(xx, xx("general:cantJoinThisGame"), px);
        await dx(xx, "rocket-launch", xx("studio:gameNotPublishedTitle", {
          game: Zx.name
        }), xx("studio:publishInStudio"), gx)
      }(xx, px.message), !0) : (kx === Px.d.schematicBanned.code || kx === Px.d.customGameTakenDown.code) && (Yx(vx()).then((px => {
        cx(xx, px)
      })), !0)
    }

    function cx(xx, px) {
      !0 !== (null === px || void 0 === px ? void 0 : px.takenDown) ? qx(xx, xx("general:cantJoinThisGame"), Px.d.customGameTakenDown.text) : dx(xx, "lock", xx("studio:gameTakenDownTitle", {
        game: px.name
      }), xx("studio:viewInStudio"), px.schematicId)
    }

    function vx() {
      return (0, Ux.r)(fx.gameBridge.latest("connectedGame").gameNameWithVariation)
    }
    async function dx(xx, px, gx, Zx, Px) {
      !0 === await sx.NotificationProvider.showPromptPopup({
        icon: px,
        title: gx,
        confirmText: Zx,
        cancelText: xx("general:cancel")
      }).getResult() && (0, Nx.navigatePreserveSearch)((0, lx.p)((0, bx.c)(Px), "manage"))
    }
    async function Yx(xx) {
      try {
        return await kx.e.getGame(await ax.userContextManager.getCurrentUserContext(), xx, !0)
      } catch (px) {
        return (0, kx.h)(px) || console.error(`Failed to get game ${xx}`, px), null
      }
    }

    function qx(xx, px, gx) {
      sx.NotificationProvider.showPromptPopup({
        icon: "lock",
        title: px,
        subtitle: gx,
        confirmText: xx("general:ok"),
        cancelText: ""
      })
    }
  },
  11321: (xx, px, gx) => {
    gx.d(px, {
      e: () => Ux,
      f: () => fx,
      h: () => bx,
      i: () => kx,
      l: () => sx,
      o: () => wx,
      p: () => ax
    });
    var Zx = gx(909),
      Px = gx(6198);

    function Ux(xx) {
      return bx(xx) === Zx.d.gameOrPluginOnPlayerAuthRejected.code
    }

    function bx(xx) {
      return "object" === typeof xx && null !== xx ? xx.code : void 0
    }
    const Fx = new Set([Zx.d.failedConnectionArgs.code, Zx.d.failedConnectionArgs2.code, Zx.d.failedConnectionArgs4.code, Zx.d.failedConnectionArgs5.code]);

    function fx(xx) {
      return "refused" === (null === xx || void 0 === xx ? void 0 : xx.at) && Fx.has(xx.code)
    }
    let zx = 0;

    function kx() {
      return zx++, 1 === zx ? "general:joinNotVerified" : "general:joinNotVerifiedAgain"
    }

    function sx(xx) {
      var px;
      return null !== (px = Object.keys(Px.e).find((px => Px.e[px] === xx))) && void 0 !== px ? px : null
    }

    function ax(xx) {
      return "notWhitelisted" === xx ? "customLobby:cantJoinNotWhitelistedTitle" : "customLobby:cantJoinWorld"
    }
    const wx = {
      private: "customLobby:cantJoinPrivate",
      notWhitelisted: "customLobby:cantJoinNotWhitelisted",
      banned: "customLobby:cantJoinBanned",
      adminLocked: "customLobby:cantJoinAdminLocked"
    }
  },
  39663: (xx, px, gx) => {
    gx.d(px, {
      c: () => Px,
      f: () => Zx
    });
    const Zx = "skyblockSkills",
      Px = "skills_test_gym"
  }
};
Object.freeze(modules);
for (const xx in modules) Object.freeze(modules[xx]);