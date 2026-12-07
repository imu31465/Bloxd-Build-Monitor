export const id = 190;
export const ids = [190];
export const modules = {
  36943: (xx, px, gx) => {
    gx.d(px, {
      e: () => sx
    });
    var Zx = gx(1352),
      Px = gx.n(Zx),
      Ux = gx(1812),
      bx = gx(1809),
      Fx = gx(2570),
      fx = gx(2357),
      zx = gx(1526);

    function kx(xx) {
      return Array.isArray(xx) ? xx.map((xx => "object" === typeof xx && "style" in xx && xx.style ? {
        ...xx,
        style: {
          ...xx.style,
          colour: void 0,
          color: void 0
        }
      } : xx)) : xx
    }

    function sx(xx) {
      var px, gx;
      let {
        title: Zx,
        buttonText: sx,
        onClick: ax,
        analyticsClick: wx,
        touchPressOn: Nx,
        compact: lx = !1
      } = xx;
      return (0, zx.jsxs)("div", {
        className: Px()("ShopHyperOffer", {
          Compact: lx
        }),
        "data-pad-focusable": !0,
        ...(0, Ux.getAnalyticsClickAttributes)(wx),
        ...Nx ? (0, bx.g)(ax, Nx) : {
          onClick: ax
        },
        children: [(0, zx.jsx)(Fx.c, {
          className: "ShopHyperOfferLogo"
        }), (0, zx.jsx)("div", {
          className: "ShopHyperOfferTitle",
          children: (0, zx.jsx)(fx.e, {
            text: null !== (px = kx(Zx)) && void 0 !== px ? px : ""
          })
        }), !lx && void 0 !== sx && (0, zx.jsx)("div", {
          className: "ShopHyperOfferButton",
          children: (0, zx.jsx)(fx.e, {
            text: null !== (gx = kx(sx)) && void 0 !== gx ? gx : ""
          })
        })]
      })
    }
  },
  11187: (xx, px, gx) => {
    gx.d(px, {
      c: () => fx
    });
    var Zx = gx(24),
      Px = gx(2733),
      Ux = gx(1648),
      bx = gx(1715),
      Fx = gx(5768);
    const fx = async () => {
      if ((0, bx.j)()) {
        if (!0 !== await Ux.NotificationProvider.showPromptPopup({
            title: "controller:menusLeaveGameTitle",
            confirmText: "controller:menusLeaveGameLeave",
            cancelText: "controller:menusLeaveGameStay",
            destructive: !0
          }).getResult() || "inGame" !== Zx.e.get("gameState")) return
      }
      const xx = await (0, Fx.c)();
      "stay" !== xx && "inGame" === Zx.e.get("gameState") && ("save" === xx && (0, Fx.h)(), (0, Px.f)())
    }
  },
  43037: (xx, px, gx) => {
    gx.d(px, {
      b: () => Px
    });
    const Zx = 1e3;

    function Px(xx, px) {
      const gx = performance.now() + xx;
      return 0 !== px && Math.abs(gx - px) < Zx ? px : gx
    }
  },
  43028: (xx, px, gx) => {
    gx.d(px, {
      b: () => Ux,
      f: () => bx
    });
    var Zx = gx(32),
      Px = gx(1720);
    class Ux {
      constructor(xx, px) {
        this.sliceEvent = xx, this.slices = px, this.seq = 0
      }
      get(xx) {
        return this.slices[xx]
      }
      set(xx, px) {
        this.slices[xx] = px, Zx.m.Ak(this.sliceEvent(xx), px, !0)
      }
      entry(xx) {
        return {
          seq: ++this.seq,
          at: performance.now(),
          wire: xx
        }
      }
    }

    function bx(xx, px) {
      return (0, Px.d)(xx.sliceEvent(px), (() => xx.get(px)))
    }
  },
  43e3: (xx, px, gx) => {
    gx.r(px), gx.d(px, {
      default: () => Gp
    });
    var Zx = gx(74);
    const Px = "bedwarsLobby";
    var Ux = gx(3903),
      bx = gx(41664),
      Fx = gx(43002),
      fx = gx(1352),
      zx = gx.n(fx),
      kx = gx(475),
      sx = gx(462),
      ax = gx(734),
      wx = gx(24),
      Nx = gx(11187),
      lx = gx(2473),
      Ix = gx(1693),
      cx = gx(2357),
      vx = gx(1770),
      dx = gx(1429),
      Yx = gx(43014),
      qx = gx(43023),
      hx = gx(2556),
      nx = gx(40219),
      ox = gx(43028),
      Lx = gx(36980),
      Tx = gx(1526);
    const Cx = "bedwarsOverlays:",
      Hx = {
        void: `${Cx}diedVoid`,
        fall: `${Cx}diedFall`,
        mob: `${Cx}diedMob`,
        other: "respawnPage:youDied"
      };

    function Bx(xx, px) {
      return xx(Hx["player" === px ? "other" : px])
    }

    function ex(xx, px) {
      const [, gx, Zx, Px, Ux] = px;
      return "spectated" === gx ? "" === Px ? xx(`${Cx}matchOver`) : xx(`${Cx}teamWins`, {
        team: (0, Lx.m)(xx, Px)
      }) : "win" === gx ? xx(`${Cx}victory`) : 0 === Zx || Ux.length <= 2 ? xx(`${Cx}defeat`) : xx(`${Cx}placeTitle`, {
        place: String(Zx)
      })
    }

    function Xx(xx) {
      var px;
      const gx = null === (px = (0, ox.f)(xx, "hud").wire) || void 0 === px ? void 0 : px[0],
        {
          wire: Zx,
          lobbyAt: Px
        } = (0, ox.f)(xx, "roundEnd"),
        Ux = (0, nx.e)(Px) > 0;
      return "ended" === gx && "roundEnd" === Zx[0] && "spectated" !== Zx[1] && Ux ? Zx : null
    }

    function yx(xx) {
      let {
        result: px
      } = xx;
      const {
        t: gx
      } = (0, dx.D)(), Zx = px[3];
      return (0, Tx.jsxs)("div", {
        className: zx()("BedwarsResultHeading", {
          Won: "win" === px[1]
        }),
        children: [(0, Tx.jsx)("div", {
          className: "BedwarsResultHeadingTitle FullyFancyText",
          children: ex(gx, px)
        }), "" !== Zx && (0, Tx.jsx)("div", {
          className: "BedwarsResultHeadingWinner SmallTextBold",
          style: (0, Lx.q)(Zx),
          children: gx(`${Cx}teamWins`, {
            team: (0, Lx.m)(gx, Zx)
          })
        })]
      })
    }

    function Dx(xx) {
      let {
        team: px,
        gone: gx = !1
      } = xx;
      return (0, Tx.jsx)("span", {
        className: zx()("BedwarsBedIcon", {
          Gone: gx
        }),
        children: (0, Tx.jsx)(hx.d, {
          itemName: (0, Lx.i)(px),
          amount: 0
        })
      })
    }

    function Jx(xx) {
      var px;
      let {
        store: gx,
        variation: Zx
      } = xx;
      const {
        t: Px
      } = (0, dx.D)(), bx = (0, ox.f)(gx, "leaderboard"), Fx = (0, ox.f)(gx, "spectators"), fx = (0, qx.s)(), [, sx = "", ax = "", lx = "", , cx = []] = null !== (px = (0, ox.f)(gx, "hud").wire) && void 0 !== px ? px : [], hx = cx.filter((xx => xx[3] > 0)), nx = (0, Lx.I)(hx, lx);
      return (0, Tx.jsx)(Yx.g, {
        titleId: "bedwarsBoardTitle",
        title: Px(`${Cx}mode_${null!==Zx&&void 0!==Zx?Zx:"4v4v4v4"}`),
        className: zx()("BedwarsBoard", {
          BedwarsBoardCols3: Kx(cx.length)
        }),
        leading: (0, Tx.jsxs)(vx.L, {
          className: "BedwarsBoardLeave",
          onClick: () => {
            (0, Nx.c)()
          },
          children: [(0, Tx.jsx)(Ix.b, {
            name: "arrow-left"
          }), " ", Px(`${Cx}leave`)]
        }),
        meta: (0, Tx.jsxs)(Tx.Fragment, {
          children: [sx && (0, Tx.jsx)("span", {
            children: sx
          }), ax && (0, Tx.jsx)("span", {
            className: "BedwarsBoardMutation",
            children: ax
          })]
        }),
        footer: (0, Tx.jsxs)(Tx.Fragment, {
          children: [(0, Tx.jsx)("span", {
            className: "BedwarsBoardWatching",
            children: Fx.length > 0 && (0, Tx.jsxs)(Tx.Fragment, {
              children: [(0, Tx.jsx)(Ix.b, {
                name: "eye"
              }), " ", Px(`${Cx}watching`, {
                count: Fx.length
              }), " ", (0, Tx.jsx)("span", {
                className: "BedwarsBoardWatchingNames",
                children: Fx.map(fx).join(", ")
              })]
            })
          }), (0, Tx.jsx)(vx.g, {
            onClick: () => {
              (0, Ux.p)(), wx.e.set({
                openEverythingMenuName: kx.k.LOBBY_LEADERBOARD
              })
            },
            children: Px(`${Cx}lobbyAndPlayers`)
          })]
        }),
        children: nx.map((xx => (0, Tx.jsx)(Qx, {
          team: xx,
          mine: xx[0] === lx,
          rows: bx.filter((px => px[2] === xx[0]))
        }, xx[0])))
      })
    }

    function Qx(xx) {
      let {
        team: [px, gx, Zx, , Px],
        mine: Ux,
        rows: bx
      } = xx;
      const {
        t: Fx
      } = (0, dx.D)(), fx = (0, qx.s)(), kx = (0, qx.n)(), sx = (0, lx.g)("lobbyLeaderboardRows"), ax = (0, lx.g)("players"), wx = [{
        key: "name",
        header: (0, Tx.jsxs)("span", {
          className: "MatchBoardTeam",
          children: [(0, Tx.jsxs)("span", {
            className: "BedwarsBoardTeamName",
            children: [(0, Tx.jsx)(Dx, {
              team: px,
              gone: "gone" === gx
            }), (0, Lx.m)(Fx, px), Ux && (0, Tx.jsxs)("span", {
              className: "MatchBoardYou",
              children: [" \xb7 ", Fx(`${Cx}you`)]
            })]
          }), (0, Tx.jsxs)("span", {
            className: "BedwarsBoardBed",
            children: ["gone" !== gx && (0, Tx.jsxs)(Tx.Fragment, {
              children: [(0, Tx.jsx)(Ix.b, {
                name: "check"
              }), " ", Fx(`${Cx}bed`)]
            }), "gone" === gx && !Px && Fx(`${Cx}alive`, {
              players: String(Zx)
            }), "gone" === gx && Px && Fx(`${Cx}out`)]
          })]
        })
      }, {
        key: "kills",
        header: (0, Tx.jsx)("abbr", {
          title: Fx(`${Cx}kills`),
          children: Fx(`${Cx}killsShort`)
        })
      }, {
        key: "finalKills",
        header: (0, Tx.jsx)("abbr", {
          title: Fx(`${Cx}finalKills`),
          children: Fx(`${Cx}finalKillsShort`)
        })
      }, {
        key: "beds",
        header: (0, Tx.jsx)("abbr", {
          title: Fx(`${Cx}bedsBroken`),
          children: Fx(`${Cx}bedsShort`)
        })
      }];
      return (0, Tx.jsx)(Yx.f, {
        className: zx()("BedwarsBoardCard", {
          Mine: Ux
        }),
        columns: wx,
        teamStyle: (0, Lx.q)(px),
        rows: bx,
        getRowKey: xx => xx[0],
        renderRow: xx => {
          let [px, gx, , Zx, Px, Ux, bx] = xx;
          return (0, Tx.jsx)(Yx.b, {
            playerId: px,
            name: Wx(ax.byId[px], fx(gx)),
            mine: px === kx,
            dead: "alive" !== bx,
            note: tx(sx[px]),
            values: [Zx, Px, Ux]
          })
        }
      })
    }

    function Kx(xx) {
      return 3 === xx || 5 === xx || 6 === xx
    }

    function Wx(xx, px) {
      var gx;
      if ((null === xx || void 0 === xx ? void 0 : xx.name) !== px) return px;
      const Zx = null === (gx = xx.cosmetics) || void 0 === gx ? void 0 : gx.nameColour;
      return (0, Tx.jsx)(cx.e, {
        text: (0, sx.x)(xx.ranks, px, Zx === ax.e ? void 0 : Zx)
      })
    }

    function tx(xx) {
      var px, gx;
      const Zx = null === xx || void 0 === xx || null === (px = xx.values) || void 0 === px ? void 0 : px.rank,
        Px = null === xx || void 0 === xx || null === (gx = xx.values) || void 0 === gx ? void 0 : gx.mmrDisplay;
      return void 0 === Zx || void 0 === Px ? null : (0, Tx.jsxs)(Tx.Fragment, {
        children: [(0, Tx.jsx)(cx.e, {
          text: Zx
        }), " \xb7 ", (0, Tx.jsx)(cx.e, {
          text: Px
        })]
      })
    }
    var Ox = gx(43037);
    const Vx = ["bedDestroyed", "teamEliminated", "upgrade", "alarm", "death"];

    function Mx(xx) {
      return `bedwars:${xx}`
    }
    class Gx extends ox.b {
      constructor() {
        super(Mx, {
          hud: {
            wire: null,
            scheduleAt: [],
            shrinkAt: 0
          },
          lobby: {
            wire: ["none"],
            startsAt: 0
          },
          roundEnd: {
            wire: ["none"],
            lobbyAt: 0
          },
          leaderboard: [],
          spectators: [],
          finalKills: [],
          bedDestroyed: null,
          teamEliminated: null,
          eliminations: [],
          upgrade: null,
          alarm: null,
          death: null
        })
      }
      Ls(xx, px) {
        switch (xx) {
          case "bedwarsHud":
            return this.receiveHud(px), !0;
          case Px: {
            const xx = px;
            return this.set("lobby", {
              wire: xx,
              startsAt: "lobby" === xx[0] ? (0, Ox.b)(xx[2], this.get("lobby").startsAt) : 0
            }), !0
          }
          case "bedwarsRoundEnd": {
            const xx = px;
            return this.set("roundEnd", {
              wire: xx,
              lobbyAt: "roundEnd" === xx[0] ? performance.now() + xx[9] : 0
            }), !0
          }
          case "bedwarsLeaderboard": {
            const [xx, gx] = px;
            return this.set("leaderboard", xx), this.set("spectators", gx), !0
          }
          case "bedwarsEvent":
            return this.receiveEvent(px), !0;
          default:
            return !1
        }
      }
      receiveHud(xx) {
        var px;
        const gx = this.get("hud"),
          Zx = (null === (px = gx.wire) || void 0 === px ? void 0 : px[0]) === xx[0];
        if (gx.wire && !Zx && "lobby" === xx[0]) {
          for (const xx of Vx) this.set(xx, null);
          this.set("eliminations", [])
        }
        const Px = new Map(Zx && gx.wire ? gx.wire[6].map(((xx, px) => {
            let [Zx] = xx;
            return [Zx, gx.scheduleAt[px]]
          })) : []),
          [Ux, bx] = xx[7];
        this.set("hud", {
          wire: xx,
          scheduleAt: xx[6].map((xx => {
            var px;
            let [gx, Zx] = xx;
            return (0, Ox.b)(Zx, null !== (px = Px.get(gx)) && void 0 !== px ? px : 0)
          })),
          shrinkAt: "scheduled" === Ux ? (0, Ox.b)(bx, gx.shrinkAt) : 0
        })
      }
      receiveEvent(xx) {
        switch (xx[0]) {
          case "finalKill":
            this.set("finalKills", [...this.get("finalKills").slice(-11), this.entry(xx)]);
            break;
          case "bedDestroyed":
            this.set("bedDestroyed", this.entry(xx));
            break;
          case "teamEliminated": {
            const px = this.entry(xx);
            this.set("teamEliminated", px), this.set("eliminations", [...this.get("eliminations"), px]);
            break
          }
          case "upgrade":
            this.set("upgrade", this.entry(xx));
            break;
          case "alarm":
            this.set("alarm", this.entry(xx));
            break;
          case "death":
            this.set("death", this.entry(xx))
        }
      }
    }
    var Sx = gx(43042),
      ux = gx(43048),
      ix = gx(43052);

    function rx(xx) {
      let {
        store: px,
        votes: gx
      } = xx;
      const Zx = (0, ox.f)(px, "lobby");
      if ("lobby" !== Zx.wire[0]) return null;
      const Px = Zx.wire;
      return (0, Tx.jsx)(Sx.c, {
        status: (0, Tx.jsx)(mx, {
          wire: Px,
          startsAt: Zx.startsAt
        }),
        cards: Px[7].length > 0 && (0, Tx.jsx)(ix.e, {
          maps: Px[7],
          myVoteWeight: Px[8],
          mapAdd: Px[9],
          votes: gx,
          imageDir: "bedwars",
          className: "BedwarsVoteStrip",
          mutationLabel: xx => "" === xx ? null : xx
        })
      })
    }
    const mx = (0, Zx.memo)((function(xx) {
      let {
        wire: px,
        startsAt: gx
      } = xx;
      const [, Zx, , Px, Ux, bx, Fx] = px, {
        t: fx
      } = (0, dx.D)();
      return (0, Tx.jsxs)(ux.j, {
        waiting: "waiting" === Zx,
        startsAt: gx,
        children: [bx.length > 0 && (0, Tx.jsxs)("span", {
          className: "BedwarsLobbyTeams",
          children: [(0, Tx.jsx)("span", {
            className: "BedwarsLobbyPads",
            children: bx.map((xx => {
              let [px, gx, Zx] = xx;
              return (0, Tx.jsx)(ux.b, {
                className: "BedwarsLobbyPad",
                label: Fx === px ? (0, Lx.m)(fx, px) : void 0,
                title: (0, Lx.m)(fx, px),
                count: gx,
                cap: Zx,
                mine: Fx === px,
                style: (0, Lx.q)(px)
              }, px)
            }))
          }), (0, Tx.jsx)(ux.k, {
            onPad: "" !== Fx
          })]
        }), 0 === bx.length && (0, Tx.jsx)(ux.f, {
          count: Px,
          max: Ux
        })]
      })
    }));
    var Ex = gx(1764),
      jx = gx(4e4),
      Rx = gx(37116),
      Ax = gx(43056),
      xp = gx(43065);

    function pp(xx) {
      let {
        moments: px
      } = xx;
      const {
        t: gx
      } = (0, dx.D)(), {
        isTouchScreen: Zx
      } = (0, wx.p)(["isTouchScreen"]), {
        bedLost: Px,
        stamp: Ux
      } = px;
      return (0, Tx.jsxs)(Tx.Fragment, {
        children: [null !== Px && (0, Tx.jsx)("div", {
          className: "BedwarsBedLostEdge"
        }, Px), null !== Ux && (0, Tx.jsx)(xp.c, {
          place: Zx ? "BelowCrosshair" : "OverHotbar",
          children: (0, Tx.jsxs)("div", {
            className: "BedwarsFinalKillStamp",
            children: [(0, Tx.jsxs)("b", {
              className: "SmallTextBold",
              children: [(0, Tx.jsx)(Ix.b, {
                name: "skull"
              }), gx(`${Lx.g}finalKill`)]
            }), (0, Tx.jsx)("span", {
              className: "SmallTextBold",
              children: Ux.victimName
            })]
          }, Ux.id)
        })]
      })
    }

    function gp(xx) {
      let {
        myTeam: px
      } = xx;
      const {
        t: gx
      } = (0, dx.D)();
      return (0, Tx.jsxs)("div", {
        className: "BedwarsBedLostBanner",
        children: [(0, Tx.jsxs)("div", {
          className: "BedwarsBedLostTitle FullyFancyText",
          children: [(0, Tx.jsx)("span", {
            className: "BedwarsBedLostItem",
            children: (0, Tx.jsx)(hx.d, {
              itemName: (0, Lx.i)(px),
              amount: 0
            })
          }), gx(`${Lx.g}yourBedDestroyed`)]
        }), (0, Tx.jsx)("div", {
          className: "BedwarsBedLostSub SmallTextBold",
          children: gx(`${Lx.g}noMoreRespawns`)
        })]
      })
    }

    function Zp(xx) {
      let {
        hud: px,
        wire: gx,
        moments: Px
      } = xx;
      const [Ux, bx] = (0, Zx.useState)(null), [Fx, fx] = (0, Zx.useState)(null), {
        top: zx
      } = (0, Rx.q)(Fx, Ux);
      (0, Ax.b)(Fx, zx);
      const [, , , kx, , sx, ax, wx] = gx, Nx = "scheduled" === wx[0] && (0 === ax.length || px.shrinkAt < px.scheduleAt[0]);
      return (0, Tx.jsxs)("div", {
        ref: bx,
        className: "BedwarsTopHud",
        style: null === zx ? void 0 : {
          top: zx
        },
        children: [(0, Tx.jsxs)("div", {
          ref: fx,
          className: "BedwarsTopStatus",
          children: [(0, Tx.jsx)("div", {
            className: "BedwarsTeamStrip",
            children: (0, Lx.I)(sx, kx).map((xx => (0, Tx.jsx)(Pp, {
              team: xx,
              mine: xx[0] === kx,
              flashing: Px.flashes.has(xx[0])
            }, xx[0])))
          }), (0, Tx.jsxs)("div", {
            className: "BedwarsPhaseRow",
            children: [ax.length > 0 && !Nx && (0, Tx.jsx)(Up, {
              phase: ax[0][0],
              endsAt: px.scheduleAt[0]
            }), "collapsing" === wx[0] && (0, Tx.jsx)(bp, {
              endsAt: 0
            }), Nx && (0, Tx.jsx)(bp, {
              endsAt: px.shrinkAt
            })]
          })]
        }), null !== Px.bedLost && (0, Tx.jsx)(gp, {
          myTeam: kx
        }, Px.bedLost), null !== Px.toast && (0, Tx.jsx)(Fp, {
          toast: Px.toast
        }, Px.toast.id)]
      })
    }

    function Pp(xx) {
      let {
        team: px,
        mine: gx,
        flashing: Zx
      } = xx;
      const {
        t: Px
      } = (0, dx.D)(), {
        isTouchScreen: Ux
      } = (0, wx.p)(["isTouchScreen"]), [bx, Fx, fx, kx, sx] = px, ax = "gone" !== Fx;
      return (0, Tx.jsxs)("div", {
        className: zx()("BedwarsTeamChip", {
          Mine: gx,
          Out: sx,
          NoBed: !ax && !sx,
          Flash: Zx
        }),
        style: (0, Lx.q)(bx),
        children: [sx && (0, Tx.jsx)(Ix.b, {
          name: "xmark",
          className: "BedwarsTeamChipX"
        }), !sx && ax && (0, Tx.jsx)("span", {
          className: "BedwarsTeamChipBed",
          children: (0, Tx.jsx)(hx.d, {
            itemName: (0, Lx.i)(bx),
            amount: 0
          })
        }), !sx && !ax && (0, Tx.jsx)("span", {
          className: "BedwarsTeamChipCount",
          children: fx
        }), !sx && kx > 1 && (0, Tx.jsx)("span", {
          className: "BedwarsTeamChipPips",
          children: Array.from({
            length: kx
          }, ((xx, px) => (0, Tx.jsx)("i", {
            className: zx()({
              On: px < fx
            })
          }, px)))
        }), gx && !Ux && (0, Tx.jsx)("span", {
          className: "BedwarsYouTag",
          children: Px(`${Lx.g}you`)
        })]
      })
    }

    function Up(xx) {
      let {
        phase: px,
        endsAt: gx
      } = xx;
      const {
        t: Zx
      } = (0, dx.D)(), Px = (0, nx.e)(gx), Ux = (0, Lx.A)(px);
      return (0, Tx.jsxs)("div", {
        className: zx()("BedwarsPhaseChip SmallTextBold", {
          Red: "bedsGone" === px,
          Pulse: Px <= 10
        }),
        children: [null !== Ux && (0, Tx.jsx)("span", {
          className: "BedwarsPhaseItem",
          children: (0, Tx.jsx)(hx.d, {
            itemName: Ux,
            amount: 0
          })
        }), null === Ux && (0, Tx.jsx)(Ix.b, {
          name: "shield-halved",
          className: "BedwarsPhaseIcon"
        }), (0, Tx.jsx)("span", {
          children: (0, Lx.k)(Zx, px)
        }), (0, Tx.jsx)("b", {
          children: (0, nx.c)(Px)
        })]
      })
    }

    function bp(xx) {
      let {
        endsAt: px
      } = xx;
      const {
        t: gx
      } = (0, dx.D)(), Zx = (0, nx.e)(px);
      return (0, Tx.jsxs)("div", {
        className: zx()("BedwarsPhaseChip Red SmallTextBold", {
          Pulse: 0 !== px && Zx <= 10
        }),
        children: [(0, Tx.jsx)(Ix.b, {
          name: "triangle-exclamation",
          className: "BedwarsPhaseIcon"
        }), (0, Tx.jsx)("span", {
          children: gx(0 === px ? `${Lx.g}arenaCollapsing` : `${Lx.g}arenaCollapse`)
        }), 0 !== px && (0, Tx.jsx)("b", {
          children: (0, nx.c)(Zx)
        })]
      })
    }

    function Fp(xx) {
      let {
        toast: px
      } = xx;
      const {
        accent: gx,
        iconItem: Zx,
        icon: Px = "arrow-up",
        title: Ux,
        sub: bx
      } = px, Fx = "team" in gx ? gx.team : null;
      return (0, Tx.jsxs)("div", {
        className: zx()("BedwarsToast SmallTextBold", "tone" in gx ? gx.tone : "Team"),
        style: null === Fx ? void 0 : (0, Lx.q)(Fx),
        children: [null !== Zx && (0, Tx.jsx)("span", {
          className: "BedwarsToastItem",
          children: (0, Tx.jsx)(hx.d, {
            itemName: Zx,
            amount: 0
          })
        }), null === Zx && (0, Tx.jsx)(Ix.b, {
          name: Px,
          className: "BedwarsToastIcon"
        }), (0, Tx.jsx)("span", {
          className: "BedwarsToastTitle",
          children: Ux
        }), "" !== bx && (0, Tx.jsx)("span", {
          className: "BedwarsToastSub",
          children: bx
        })]
      })
    }
    var fp = gx(3876),
      zp = gx(40193),
      kp = gx(43070);
    const sp = "BedwarsWalletAboveBars";
    let ap = 1;

    function wp() {
      const xx = (0, fp.p)("currencyAmounts");
      return xx ? (0, Tx.jsx)(zp.g, {
        placement: "statBars",
        children: (0, Tx.jsx)(Np, {
          currencies: xx
        })
      }) : null
    }

    function Np(xx) {
      let {
        currencies: px
      } = xx;
      const [gx, Px] = (0, Zx.useState)(null), [Ux, bx] = (0, Zx.useState)(null), Fx = function(xx, px) {
        const [gx, Px] = (0, Zx.useState)(!1);
        return (0, Zx.useLayoutEffect)((() => {
          const gx = null === xx || void 0 === xx ? void 0 : xx.closest(".BottomScreenStatBarList");
          if (!xx || !px || !gx) return;
          const Zx = () => {
            const Zx = gx.getBoundingClientRect(),
              Ux = gx.querySelector(".BottomScreenStatBarWrapper"),
              bx = Zx.left + px.getBoundingClientRect().width,
              Fx = Ux ? Ux.getBoundingClientRect().left - 8 : Zx.right;
            Px(Fx - bx < xx.scrollWidth)
          };
          Zx();
          const Ux = new ResizeObserver(Zx);
          Ux.observe(gx), Ux.observe(xx), Ux.observe(px);
          const bx = new MutationObserver(Zx);
          return bx.observe(gx, {
            childList: !0
          }), () => {
            Ux.disconnect(), bx.disconnect()
          }
        }), [xx, px]), (0, Zx.useEffect)((() => (document.body.classList.toggle(sp, gx), () => {
          document.body.classList.remove(sp)
        })), [gx]), gx
      }(gx, Ux), fx = function(xx) {
        const px = (0, lx.f)("inventory", Lx.v),
          gx = (0, Zx.useRef)(!1);
        null === px ? gx.current = !1 : !gx.current && (0, Lx.x)(xx, px) && (gx.current = !0);
        const Px = gx.current ? px : null;
        return (0, Zx.useMemo)((() => (0, Lx.M)(xx, Px)), [xx, Px])
      }(px), sx = function(xx) {
        var px, gx;
        const {
          openEverythingMenuName: Px
        } = (0, wx.p)(["openEverythingMenuName"]), Ux = Px === kx.k.SHOP, [bx, Fx] = (0, Zx.useState)([]), fx = (0, Zx.useRef)({}), zx = (0, Zx.useRef)({}), sx = (0, Zx.useRef)(0);
        (0, Zx.useEffect)((() => {
          let px = !1;
          for (const Zx of Lx.c) {
            const Px = xx[Zx],
              bx = fx.current[Zx];
            var gx;
            if (fx.current[Zx] = Px, void 0 !== bx && Px > bx && !Ux) zx.current[Zx] = (null !== (gx = zx.current[Zx]) && void 0 !== gx ? gx : 0) + Px - bx, px = !0
          }
          px && (window.clearTimeout(sx.current), sx.current = window.setTimeout((() => {
            const xx = performance.now(),
              px = Lx.c.flatMap((px => {
                var gx;
                const Zx = null !== (gx = zx.current[px]) && void 0 !== gx ? gx : 0;
                return Zx > 0 ? [{
                  id: ap++,
                  currency: px,
                  amount: Zx,
                  until: xx + 1200
                }] : []
              }));
            zx.current = {}, Fx((gx => [...gx.filter((px => {
              let {
                until: gx
              } = px;
              return gx > xx
            })), ...px]))
          }), 600))
        }), [xx, Ux]), (0, Zx.useEffect)((() => () => {
          window.clearTimeout(sx.current)
        }), []);
        const ax = performance.now(),
          Nx = bx.filter((xx => {
            let {
              until: px
            } = xx;
            return px > ax
          }));
        return (0, kp.b)(null !== (px = null === (gx = Nx[0]) || void 0 === gx ? void 0 : gx.until) && void 0 !== px ? px : 0), Nx
      }((0, Zx.useMemo)((() => (0, Lx.M)(px, null)), [px]));
      return (0, Tx.jsxs)(Tx.Fragment, {
        children: [(0, Tx.jsx)("span", {
          ref: bx,
          className: "BedwarsWalletReach"
        }), (0, Tx.jsx)("div", {
          ref: Px,
          className: zx()("BedwarsWallet", {
            AboveBars: Fx
          }),
          children: Lx.c.map((xx => {
            const px = fx[xx];
            return (0, Tx.jsxs)("div", {
              className: zx()("BedwarsWalletChip", {
                Zero: 0 === px
              }),
              children: [(0, Tx.jsx)("span", {
                className: "BedwarsWalletIcon",
                children: (0, Tx.jsx)(hx.d, {
                  itemName: xx,
                  amount: 0
                })
              }), (0, Tx.jsx)("span", {
                className: "BedwarsWalletAmount SmallTextBold",
                children: px
              }), sx.filter((px => px.currency === xx)).map((xx => (0, Tx.jsx)("span", {
                className: "BedwarsWalletFloater SmallTextBold",
                children: `+${xx.amount}`
              }, xx.id)))]
            }, xx)
          }))
        })]
      })
    }
    var lp = gx(40257),
      Ip = gx(43079);
    const cp = {
      shown: null,
      waiting: []
    };
    let vp = 1;

    function dp(xx) {
      var px, gx;
      const {
        t: Px
      } = (0, dx.D)(), Ux = (0, qx.s)(), bx = (0, qx.n)(), [Fx, fx] = (0, Zx.useState)(cp), zx = (0, Zx.useRef)(0), [, kx] = (0, Zx.useReducer)((xx => xx + 1), 0), [sx, ax] = (0, Zx.useState)(new Map), [wx, Nx] = (0, Zx.useState)(null), [Ix, cx] = (0, Zx.useState)(null), vx = (0, Zx.useRef)(null);
      vx.current ??= Yp(xx.get("hud"));
      const Yx = xx => {
        const px = performance.now();
        fx((gx => function(xx, px) {
          return {
            ...xx,
            waiting: [...xx.waiting, px].slice(-4)
          }
        }(gx, {
          ...xx,
          id: vp++,
          at: px
        })))
      };
      (0, lp.b)((() => {
        const xx = performance.now(),
          px = zx.current <= xx;
        zx.current = xx + 4e3, px && kx()
      }));
      const hx = xx => {
          ax((px => new Map(px).set(xx, performance.now() + 1600)))
        },
        nx = (0, Zx.useRef)(null);
      (0, lx.e)("localPlayerAliveSet", (px => {
        var gx;
        if (!px) return void(nx.current ??= performance.now());
        const Zx = xx.get("death"),
          bx = nx.current;
        if (nx.current = null, null === bx || !Zx || !(0, Ip.c)(Zx.at, bx)) return;
        const [, Fx, kx, sx, ax, wx, , , Nx] = Zx.wire;
        if (Nx || "match" !== (null === (gx = xx.get("hud").wire) || void 0 === gx ? void 0 : gx[0])) return;
        const lx = "player" === Fx && "" !== kx,
          Ix = {
            id: vp++,
            at: performance.now(),
            accent: lx ? {
              team: ax
            } : {
              tone: "Red"
            },
            iconItem: lx && "" !== wx ? wx : null,
            icon: "skull",
            title: lx ? Px("respawnPage:killedBy", {
              name: Ux(sx)
            }) : Bx(Px, Fx),
            sub: lx ? wx : "" === sx ? "" : Px(`${Cx}lastHitBy`, {
              name: Ux(sx)
            })
          };
        zx.current = 0, fx((xx => function(xx, px) {
          return {
            shown: {
              toast: px,
              until: px.at + 3e3
            },
            waiting: xx.waiting
          }
        }(xx, Ix)))
      })), (0, Ex.g)(Mx("bedDestroyed"), (xx => {
        if (!xx) return;
        const [, px, gx, , Zx, , bx] = xx.wire;
        bx ? Nx({
          until: performance.now() + 2500,
          value: xx.seq
        }) : (hx(px), "phase" !== gx && Yx({
          accent: {
            team: px
          },
          iconItem: (0, Lx.i)(px),
          title: Px(`${Lx.g}bedDestroyed`, {
            team: (0, Lx.m)(Px, px)
          }),
          sub: "" === Zx ? "" : Px(`${Lx.g}byPlayer`, {
            name: Ux(Zx)
          })
        }))
      })), (0, Ex.g)(Mx("teamEliminated"), (px => {
        var gx;
        const Zx = null === (gx = xx.get("hud").wire) || void 0 === gx ? void 0 : gx[3];
        if (!px || px.wire[1] === Zx) return;
        const Ux = px.wire[1];
        hx(Ux), Yx({
          accent: {
            team: Ux
          },
          iconItem: (0, Lx.i)(Ux),
          title: Px(`${Lx.g}teamEliminated`, {
            team: (0, Lx.m)(Px, Ux)
          }),
          sub: ""
        })
      })), (0, Ex.g)(Mx("finalKills"), (xx => {
        const px = xx.at(-1);
        px && px.wire[1] === bx && cx({
          until: performance.now() + 1800,
          value: {
            id: px.seq,
            victimName: Ux(px.wire[5])
          }
        })
      })), (0, Ex.g)(Mx("upgrade"), (xx => {
        if (!xx) return;
        const [, px, gx, Zx, Fx] = xx.wire;
        if (px === bx) return;
        const fx = (0, Lx.s)(Px, Zx, Fx);
        Yx({
          accent: {
            tone: "Cyan"
          },
          iconItem: null,
          title: "" === px ? Px(`${Lx.g}upgradeFree`, {
            upgrade: fx
          }) : Px(`${Lx.g}upgradeBought`, {
            name: Ux(gx),
            upgrade: fx
          }),
          sub: ""
        })
      })), (0, Ex.g)(Mx("hud"), (xx => {
        var px;
        const gx = Yp(xx),
          Zx = performance.now();
        if ("match" === (null === (px = xx.wire) || void 0 === px ? void 0 : px[0]))
          for (const [bx, Fx] of null !== (Ux = vx.current) && void 0 !== Ux ? Ux : []) {
            var Ux;
            !gx.has(bx) && Fx <= Zx + 2e3 && Yx({
              accent: {
                tone: "bedsGone" === bx ? "Red" : "Cyan"
              },
              iconItem: (0, Lx.A)(bx),
              title: (0, Lx.k)(Px, bx),
              sub: Px(`${Lx.g}phaseReached_${bx}`)
            })
          }
        vx.current = gx
      }));
      const ox = performance.now(),
        Tx = zx.current > ox,
        {
          shown: Hx
        } = Fx,
        ex = null !== Hx && Hx.until > ox;
      (0, Zx.useEffect)((() => {
        const xx = performance.now();
        fx((px => function(xx, px, gx) {
          const {
            shown: Zx,
            waiting: Px
          } = xx, Ux = null !== Zx && Zx.until > px;
          if (gx > px) return Ux ? {
            shown: null,
            waiting: Px.length < 4 ? [Zx.toast, ...Px] : Px
          } : xx;
          if (Ux) return xx;
          const bx = Px.filter((xx => {
            let {
              at: Zx
            } = xx;
            return px - Math.max(Zx, gx) < 15e3
          }));
          if (0 === bx.length) return null === Zx && 0 === Px.length ? xx : cp;
          const [Fx, ...fx] = bx;
          return {
            shown: {
              toast: Fx,
              until: px + (fx.length > 0 ? 2e3 : 3e3)
            },
            waiting: fx
          }
        }(px, xx, zx.current)))
      }), [Fx, ex, Tx]);
      const Xx = new Map([...sx].filter((xx => {
          let [, px] = xx;
          return px > ox
        }))),
        yx = [ex ? Hx.until : 0, ...Xx.values(), null !== (px = null === wx || void 0 === wx ? void 0 : wx.until) && void 0 !== px ? px : 0, null !== (gx = null === Ix || void 0 === Ix ? void 0 : Ix.until) && void 0 !== gx ? gx : 0, Tx && Fx.waiting.length > 0 ? zx.current : 0].filter((xx => xx > ox));
      return (0, kp.b)(yx.length > 0 ? Math.min(...yx) : 0), {
        toast: ex ? Hx.toast : null,
        flashes: Xx,
        bedLost: wx && wx.until > ox ? wx.value : null,
        stamp: Ix && Ix.until > ox ? Ix.value : null
      }
    }

    function Yp(xx) {
      var px, gx;
      return new Map((null !== (px = null === (gx = xx.wire) || void 0 === gx ? void 0 : gx[6]) && void 0 !== px ? px : []).map(((px, gx) => {
        let [Zx] = px;
        return [Zx, xx.scheduleAt[gx]]
      })))
    }

    function qp(xx) {
      let {
        store: px
      } = xx;
      const gx = (0, ox.f)(px, "hud"),
        Px = (0, qx.r)(),
        Ux = dp(px),
        {
          t: bx
        } = (0, dx.D)();
      ! function(xx, px) {
        (0, Zx.useEffect)((() => (0, jx.o)({
          mark: (gx, Zx) => function(xx, px, gx, Zx) {
            const Px = null === px.victim.id ? (0, Lx.E)(px.withItem) : null;
            if (null !== Px) return {
              tag: null,
              className: "BedwarsBedRow",
              victimName: Zx(`${Lx.g}bedRow`, {
                team: (0, Lx.m)(Zx, Px)
              })
            };
            const Ux = px.killer.id !== px.victim.id && xx.get("leaderboard").some((xx => {
              let [gx] = xx;
              return gx === px.killer.id
            }));
            return xx.get("finalKills").some((xx => {
              let {
                at: Zx,
                wire: Px
              } = xx;
              return Px[4] === px.victim.id && (!Ux || Px[1] === px.killer.id) && Math.abs(Zx - gx) < 1e3
            })) ? {
              tag: Zx(`${Lx.g}finalTag`),
              className: null,
              victimName: null
            } : null
          }(xx, gx, Zx, px)
        })), [xx, px]), (0, Ex.g)(Mx("finalKills"), jx.m)
      }(px, bx);
      const Fx = gx.wire;
      if (!Fx || "match" !== Fx[0] || Px) return null;
      const fx = Fx[4];
      return (0, Tx.jsxs)("div", {
        className: "BedwarsHud",
        children: [(0, Tx.jsx)(Zp, {
          hud: gx,
          wire: Fx,
          moments: Ux
        }), !fx && (0, Tx.jsxs)(Tx.Fragment, {
          children: [(0, Tx.jsx)(wp, {}), (0, Tx.jsx)(pp, {
            moments: Ux
          })]
        })]
      })
    }
    var hp = gx(43084),
      np = gx(37107),
      op = gx(43088);

    function Lp(xx) {
      var px;
      let {
        store: gx,
        state: Zx
      } = xx;
      const {
        t: Px
      } = (0, dx.D)(), Ux = (0, qx.s)(), bx = (0, Ip.g)((0, ox.f)(gx, "death"), Zx.alive), Fx = (0, ox.f)(gx, "hud").wire, fx = Xx(gx);
      (0, np.c)(Zx.showing);
      const [, kx = "other", sx = "", ax = "", wx = "", Nx = "", lx = []] = null !== bx && void 0 !== bx ? bx : [], Ix = "player" === kx && "" !== sx, cx = null === Fx || void 0 === Fx || null === (px = Fx[5].find((xx => {
        let [px] = xx;
        return px === Fx[3]
      }))) || void 0 === px ? void 0 : px[1], vx = Ix && (0, Tx.jsxs)(Tx.Fragment, {
        children: [Nx && (0, Tx.jsxs)(Tx.Fragment, {
          children: [(0, Tx.jsx)("span", {
            className: "BedwarsDeathItem",
            children: (0, Tx.jsx)(hx.d, {
              itemName: Nx,
              amount: 0
            })
          }), (0, Tx.jsx)("span", {
            children: Nx
          }), (0, Tx.jsx)("span", {
            children: "\xb7"
          })]
        }), (0, Tx.jsx)(Dx, {
          team: wx
        }), (0, Tx.jsx)("span", {
          children: (0, Lx.m)(Px, wx)
        })]
      }), Yx = !Ix && "" !== ax && Px(`${Cx}lastHitBy`, {
        name: Ux(ax)
      });
      return (0, Tx.jsxs)("div", {
        className: "BedwarsDeathCard MatchDeathCard",
        style: Ix ? (0, Lx.q)(wx) : void 0,
        children: [fx && (0, Tx.jsx)("div", {
          className: "BedwarsDeathResult",
          children: (0, Tx.jsx)(yx, {
            result: fx
          })
        }), (0, Tx.jsx)(op.c, {
          killerId: Ix ? sx : null,
          eyebrow: Ix && Px(`${Cx}killedBy`),
          title: Ix ? Ux(ax) : Bx(Px, kx),
          detail: vx || Yx,
          state: Zx
        }), (0, Tx.jsxs)("div", {
          className: "BedwarsDeathLife",
          children: [Fx && cx && (0, Tx.jsxs)("span", {
            className: zx()("BedwarsDeathChip SmallTextBold", "gone" === cx ? "Bad" : "Good"),
            children: [(0, Tx.jsx)(Dx, {
              team: Fx[3],
              gone: "gone" === cx
            }), Px("gone" === cx ? `${Cx}bedGoneLastLife` : `${Cx}bedSafe`)]
          }), bx && lx.map((xx => (0, Tx.jsx)(Tp, {
            loss: xx
          }, xx[0]))), bx && 0 === lx.length && (0, Tx.jsx)("span", {
            className: "BedwarsDeathChip SmallTextBold Dim",
            children: Px(`${Cx}nothingLost`)
          })]
        }), (0, Tx.jsx)("div", {
          className: "BedwarsDeathStatus FullyFancyText",
          children: Zx.status
        })]
      })
    }

    function Tp(xx) {
      let {
        loss: [px, gx, Zx]
      } = xx;
      const {
        t: Px
      } = (0, dx.D)();
      return (0, Tx.jsxs)("span", {
        className: "BedwarsDeathChip SmallTextBold",
        children: ["" !== Zx && (0, Tx.jsx)("span", {
          className: "BedwarsDeathItem",
          children: (0, Tx.jsx)(hx.d, {
            itemName: `${Zx} ${px}`,
            amount: 0
          })
        }), Px(`${Cx}tool_${px}`), ": ", (0, Tx.jsx)("s", {
          children: gx
        }), "" !== Zx && ` \u2192 ${Zx}`]
      })
    }

    function Cp(xx) {
      var px;
      let {
        store: gx,
        actions: Zx,
        showing: Px
      } = xx;
      const {
        t: Ux
      } = (0, dx.D)(), bx = (0, ox.f)(gx, "hud").wire, Fx = (0, ox.f)(gx, "eliminations"), fx = (0, ox.f)(gx, "leaderboard"), zx = Xx(gx), kx = (0, qx.n)(), sx = null !== bx && (null !== zx || "match" === bx[0] && bx[4]) && "" !== bx[3];
      if ((0, np.c)(Px && sx), !bx || !sx) return (0, Tx.jsx)(Tx.Fragment, {
        children: Zx
      });
      const ax = bx[3],
        wx = null === (px = Fx.find((xx => xx.wire[1] === ax))) || void 0 === px ? void 0 : px.wire,
        Nx = fx.find((xx => xx[0] === kx));
      return (0, Tx.jsxs)("div", {
        className: "BedwarsEliminated",
        children: [(0, Tx.jsxs)("div", {
          className: "BedwarsEliminatedCard",
          children: [zx && (0, Tx.jsx)(yx, {
            result: zx
          }), !zx && (0, Tx.jsxs)(Tx.Fragment, {
            children: [(0, Tx.jsxs)("div", {
              className: "BedwarsEliminatedTitle FullyFancyText",
              children: [(0, Tx.jsx)(Ix.b, {
                name: "skull"
              }), Ux(`${Cx}eliminated`)]
            }), (0, Tx.jsxs)("div", {
              className: "BedwarsEliminatedPlace FullyFancyText",
              children: [wx && (0, Tx.jsxs)(Tx.Fragment, {
                children: ["#", wx[2], " ", (0, Tx.jsx)("span", {
                  children: Ux(`${Cx}ofTeams`, {
                    teams: String(wx[3])
                  })
                })]
              }), !wx && (0, Tx.jsx)("span", {
                children: Ux(`${Cx}teamPlaysOn`)
              })]
            })]
          }), Nx && (0, Tx.jsxs)("div", {
            className: "BedwarsEliminatedStats",
            children: [(0, Tx.jsx)(qx.j, {
              value: String(Nx[4]),
              label: Ux(`${Cx}finalKills`)
            }), (0, Tx.jsx)(qx.j, {
              value: String(Nx[5]),
              label: Ux(`${Cx}bedsBroken`)
            }), (0, Tx.jsx)(qx.j, {
              value: String(Nx[3]),
              label: Ux(`${Cx}kills`)
            })]
          })]
        }), (0, Tx.jsx)("div", {
          className: "BedwarsEliminatedActions",
          children: Zx
        })]
      })
    }
    var Hp = gx(2733),
      Bp = gx(37068),
      ep = gx(5747),
      Xp = gx(40201),
      yp = gx(36926),
      Dp = gx(6090),
      Jp = gx(43094);

    function Qp(xx) {
      var px;
      let {
        store: gx
      } = xx;
      const Px = (0, ox.f)(gx, "roundEnd"),
        [Ux, , , bx = ""] = null !== (px = (0, ox.f)(gx, "hud").wire) && void 0 !== px ? px : [],
        Fx = (0, lx.g)("localPlayerAlive"),
        fx = (0, nx.e)(Px.lobbyAt),
        zx = (0, qx.r)(),
        [kx, sx] = (0, Zx.useState)(0),
        {
          isUiHidden: ax
        } = (0, wx.p)(["isUiHidden"]),
        Nx = !1 === (0, ep.i)(),
        Ix = "roundEnd" === Px.wire[0] && "ended" === Ux && Fx && fx > 0 && !zx && kx !== Px.lobbyAt && !ax && Nx;
      return (0, np.k)(Ix), (0, Tx.jsx)(yp.b, {
        showing: Ix,
        globallyUniqueKey: "BedwarsResults",
        children: "roundEnd" === Px.wire[0] && (0, Tx.jsx)(Kp, {
          wire: Px.wire,
          myTeam: bx,
          secondsLeft: fx,
          close: () => {
            sx(Px.lobbyAt)
          }
        })
      })
    }

    function Kp(xx) {
      let {
        wire: px,
        myTeam: gx,
        secondsLeft: Px,
        close: Ux
      } = xx;
      const {
        t: bx
      } = (0, dx.D)(), Fx = (0, Xp.d)(), fx = (0, Bp.l)(), [kx] = (0, Zx.useState)((() => performance.now())), sx = (0, np.g)(kx), [, ax, , wx, Nx, lx, cx, Yx, hx, nx] = px;
      return (0, Tx.jsx)(Dp.b, {
        close: Ux,
        togglePointerLock: !1,
        closeOnPressBackground: !1,
        className: "BedwarsResultsScreen MatchResultsScreen",
        children: (0, Tx.jsxs)("section", {
          className: zx()("BedwarsResults", "win" === ax ? "Won" : "Lost"),
          role: "dialog",
          "aria-modal": "true",
          "aria-labelledby": "bedwarsResultsTitle",
          children: [(0, Tx.jsxs)("header", {
            id: "bedwarsResultsTitle",
            className: "BedwarsResultsTop",
            children: [(0, Tx.jsx)(qx.f, {
              children: ex(bx, px)
            }), "spectated" !== ax && "" !== wx && (0, Tx.jsx)("div", {
              className: "BedwarsResultsWhy SmallTextBold",
              style: (0, Lx.q)(wx),
              children: bx(`${Cx}teamWins`, {
                team: (0, Lx.m)(bx, wx)
              })
            })]
          }), (0, Tx.jsxs)("div", {
            className: "BedwarsResultsMid",
            children: [lx && (0, Tx.jsx)(Wp, {
              mvp: lx
            }), "spectated" !== ax && (0, Tx.jsxs)("div", {
              className: "BedwarsResultsYou",
              children: [(0, Tx.jsx)(qx.j, {
                value: String(Yx),
                label: bx(`${Cx}finalKills`)
              }), (0, Tx.jsx)(qx.j, {
                value: String(hx),
                label: bx(`${Cx}bedsBroken`)
              }), (0, Tx.jsx)(qx.j, {
                value: String(cx),
                label: bx(`${Cx}kills`)
              })]
            }), Nx.length > 0 && (0, Tx.jsx)("ol", {
              className: "BedwarsResultsPlaces",
              children: Nx.map((xx => (0, Tx.jsx)(tp, {
                entry: xx,
                mine: xx[0] === gx && "spectated" !== ax
              }, xx[0])))
            })]
          }), (0, Tx.jsxs)("div", {
            className: "BedwarsResultsActions",
            children: [(0, Tx.jsxs)(vx.L, {
              onClick: Hp.f,
              disabled: !sx,
              touchPressOn: "pointerup",
              children: [(0, Tx.jsx)(Ix.b, {
                name: "door-open"
              }), " ", bx(`${Cx}leave`)]
            }), (0, Tx.jsx)(vx.g, {
              onClick: Ux,
              disabled: !sx,
              touchPressOn: "pointerup",
              children: bx("sessionBasedGame:stayInLobby")
            }), (0, Tx.jsxs)(vx.p, {
              className: "BedwarsResultsPlayAgain",
              onClick: Fx,
              disabled: !sx,
              padDefaultFocus: !0,
              touchPressOn: "pointerup",
              children: [(0, Tx.jsx)(Jp.e, {
                secondsLeft: Px,
                totalSeconds: Math.round(nx / 1e3),
                done: !1
              }), bx("respawnPage:playAgain")]
            })]
          }), null !== fx && (0, Tx.jsx)(Bp.i, {
            offer: fx
          })]
        })
      })
    }

    function Wp(xx) {
      let {
        mvp: [px, gx, Zx, , , Px, Ux]
      } = xx;
      const {
        t: bx
      } = (0, dx.D)(), Fx = (0, qx.s)();
      return (0, Tx.jsxs)("div", {
        className: "BedwarsResultsMvp",
        style: (0, Lx.q)(Zx),
        children: [(0, Tx.jsx)("span", {
          className: "BedwarsResultsCrown",
          children: (0, Tx.jsx)(Ix.b, {
            name: "crown"
          })
        }), (0, Tx.jsx)("div", {
          className: "BedwarsResultsMvpHead",
          children: (0, Tx.jsx)(qx.c, {
            playerId: px
          })
        }), (0, Tx.jsx)("div", {
          className: "BedwarsResultsMvpLabel SmallTextBold",
          children: bx(`${Cx}mvp`)
        }), (0, Tx.jsx)("div", {
          className: "BedwarsResultsMvpName SmallTextBold",
          children: Fx(gx)
        }), (0, Tx.jsx)("div", {
          className: "BedwarsResultsMvpStats SmallTextBold",
          children: bx(`${Cx}mvpStats`, {
            finalKills: String(Px),
            beds: String(Ux)
          })
        })]
      })
    }

    function tp(xx) {
      let {
        entry: [px, gx],
        mine: Zx
      } = xx;
      const {
        t: Px
      } = (0, dx.D)();
      return (0, Tx.jsxs)("li", {
        className: zx()("BedwarsResultsPlace SmallTextBold", {
          Mine: Zx
        }),
        style: (0, Lx.q)(px),
        children: [(0, Tx.jsxs)("span", {
          className: "BedwarsResultsPlaceNumber",
          children: ["#", gx]
        }), (0, Tx.jsx)(Dx, {
          team: px
        }), (0, Tx.jsx)("span", {
          className: "BedwarsResultsPlaceTeam",
          children: (0, Lx.m)(Px, px)
        })]
      })
    }

    function Op(xx) {
      var px, gx;
      let {
        store: Px
      } = xx;
      const bx = "lobby" !== (null !== (px = null === (gx = (0, ox.f)(Px, "hud").wire) || void 0 === gx ? void 0 : gx[0]) && void 0 !== px ? px : "lobby");
      return (0, hp.b)(bx), (0, Zx.useEffect)((() => {
        const xx = (0, Ux.T)((xx => (0, Tx.jsx)(Lp, {
            store: Px,
            state: xx
          })), {
            closesOnRespawn: !0
          }),
          px = (0, Ux.I)(((xx, px) => (0, Tx.jsx)(Cp, {
            store: Px,
            actions: xx,
            showing: px
          })));
        return () => {
          xx(), px()
        }
      }), [Px]), (0, Tx.jsx)(Qp, {
        store: Px
      })
    }

    function Vp(xx) {
      return (0, Tx.jsxs)(Tx.Fragment, {
        children: [(0, Tx.jsx)(qp, {
          ...xx
        }), (0, Tx.jsx)(Op, {
          ...xx
        }), (0, Tx.jsx)(rx, {
          ...xx
        })]
      })
    }
    const Mp = "BedwarsUi",
      Gp = function(xx, px, gx) {
        let fx;
        const zx = new Gx;
        let kx = null,
          sx = null;
        return {
          plugins: {
            placeAgainstBeds: (0, bx.e)()
          },
          onCreate: xx => {
            fx = xx, document.body.classList.add(Mp), sx = (0, Fx.e)(fx), kx = (0, Ux.W)((0, Zx.createElement)(Vp, {
              store: zx,
              votes: sx
            }), {
              content: (0, Zx.createElement)(Jx, {
                store: zx,
                variation: gx
              })
            })
          },
          onClose: () => {
            var xx, px;
            document.body.classList.remove(Mp), null === (xx = kx) || void 0 === xx || xx(), kx = null, null === (px = sx) || void 0 === px || px.dispose(), sx = null
          },
          onReceivedMessageFromServer: (xx, px) => {
            if (zx.Ls(xx, px), xx === Px) {
              var gx;
              const xx = zx.get("lobby").wire;
              null === (gx = sx) || void 0 === gx || gx.onCards("lobby" === xx[0] ? xx[7] : [])
            }
          },
          onPlayerAltAction: (xx, px, gx, Zx, Px, Ux) => {
            ((xx, px) => {
              if (!px || "Mesh" !== fx.getEntityType(px)) return;
              const gx = fx.getEntityName(px);
              "Upgrades" === gx ? fx.openShop(xx, !1, "Upgrades") : "Items" === gx && fx.openShop(xx, !1, "Recommended")
            })(xx, Ux)
          }
        }
      }
  },
  36980: (xx, px, gx) => {
    gx.d(px, {
      A: () => ax,
      E: () => fx,
      I: () => kx,
      M: () => cx,
      c: () => Ux,
      g: () => Px,
      i: () => Fx,
      k: () => sx,
      m: () => zx,
      q: () => bx,
      s: () => Nx,
      v: () => lx,
      x: () => vx
    });
    var Zx = gx(488);
    const Px = "bedwarsHud:",
      Ux = ["Coal", "Iron Bar", "Diamond", "Moonstone"];

    function bx(xx) {
      if ("" !== xx) return {
        "--team": (0, Zx.U)(xx),
        "--teamText": (0, Zx.X)(xx)
      }
    }

    function Fx(xx) {
      return `${(0,Zx.S)(xx)} Bed`
    }

    function fx(xx) {
      const px = /^_?(\w+) Bed$/.exec(xx);
      return px ? (0, Zx.N)(px[1]) : null
    }

    function zx(xx, px) {
      return xx(`${Px}team_${px}`)
    }

    function kx(xx, px) {
      return [...xx.filter((xx => {
        let [gx] = xx;
        return gx === px
      })), ...xx.filter((xx => {
        let [gx] = xx;
        return gx !== px
      }))]
    }

    function sx(xx, px) {
      return xx(`${Px}phase_${px}`)
    }

    function ax(xx) {
      switch (xx) {
        case "moonstone2":
        case "moonstone3":
          return "Moonstone";
        case "diamond2":
        case "diamond3":
          return "Diamond";
        case "bedsGone":
          return "Red Bed";
        case "unfortifyBeds":
          return null
      }
    }
    const wx = new Set(["armour", "damage", "generator"]);

    function Nx(xx, px, gx) {
      return wx.has(px) ? xx(`${Px}upgrade_${px}`, {
        level: (0, Zx.O)(gx)
      }) : xx("alarm" === px && gx >= 2 ? `${Px}upgrade_recallAlarm` : `${Px}upgrade_${px}`)
    }

    function lx(xx) {
      return xx.chest ? null : Ux.map((px => {
        let gx = 0;
        for (const Px of xx.player) {
          var Zx;
          if ((null === Px || void 0 === Px ? void 0 : Px.name) === px) gx += null !== (Zx = Px.amount) && void 0 !== Zx ? Zx : 1
        }
        return gx
      })).join(",")
    }

    function Ix(xx) {
      return xx.split(",").map(Number)
    }

    function cx(xx, px) {
      const gx = null === px ? void 0 : Ix(px);
      return Object.fromEntries(Ux.map(((px, Zx) => {
        var Px;
        const Ux = xx[px],
          bx = null !== (Px = null === Ux || void 0 === Ux ? void 0 : Ux.amount) && void 0 !== Px ? Px : 0,
          Fx = null === Ux || void 0 === Ux ? void 0 : Ux.inventoryAmount;
        return [px, gx && void 0 !== Fx ? Math.max(0, bx + gx[Zx] - Fx) : bx]
      })))
    }

    function vx(xx, px) {
      const gx = Ix(px);
      return Ux.every(((px, Zx) => {
        var Px;
        return (null === (Px = xx[px]) || void 0 === Px ? void 0 : Px.inventoryAmount) === gx[Zx]
      }))
    }
  },
  41664: (xx, px, gx) => {
    gx.d(px, {
      e: () => Fx
    });
    var Zx = gx(488),
      Px = gx(40496),
      Ux = gx(6044);
    const bx = ["Leaf Bed", "_Leaf Bed Head", ...Zx._c.flatMap((xx => [`${xx} Bed`, `_${xx} Bed Head`, `${xx} Strongbed`, `_${xx} Strongbed Head`]))];

    function Fx() {
      let xx;
      return {
        onCreate(px) {
          xx = px
        },
        altVetoBlocks: bx,
        onPlayerAttemptAltAction(px, gx, Zx, bx, Fx, fx) {
          var zx;
          if ((0, Px.c)(xx.getMetaInfo(Fx).rootName) && !xx.isEntityInteractable(fx) && (0, Ux.d)(null === (zx = xx.GPx(px)) || void 0 === zx ? void 0 : zx.typeObj.type)) return "preventAction"
        }
      }
    }
  },
  43065: (xx, px, gx) => {
    gx.d(px, {
      c: () => Fx
    });
    var Zx = gx(1352),
      Px = gx.n(Zx),
      Ux = gx(40193),
      bx = gx(1526);

    function Fx(xx) {
      let {
        place: px,
        hidden: gx = !1,
        children: Zx
      } = xx;
      return "OverHotbar" !== px ? (0, bx.jsx)("div", {
        className: Px()("ClientGameCentreSlot", px, {
          Hidden: gx
        }),
        children: Zx
      }) : (0, bx.jsx)(Ux.g, {
        children: (0, bx.jsx)("div", {
          className: "ClientGameOverHotbar",
          children: (0, bx.jsx)("div", {
            className: "ClientGameCentreSlot OverHotbar",
            children: Zx
          })
        })
      })
    }
  },
  43042: (xx, px, gx) => {
    gx.d(px, {
      c: () => bx
    });
    var Zx = gx(2473),
      Px = gx(43023),
      Ux = gx(1526);

    function bx(xx) {
      let {
        status: px,
        cards: gx
      } = xx;
      const bx = (0, Zx.g)("localPlayerAlive");
      return (0, Px.r)() ? null : (0, Ux.jsxs)(Ux.Fragment, {
        children: [px, bx && gx]
      })
    }
  },
  43048: (xx, px, gx) => {
    gx.d(px, {
      b: () => lx,
      f: () => cx,
      j: () => wx,
      k: () => Ix
    });
    var Zx = gx(74),
      Px = gx(1352),
      Ux = gx.n(Px),
      bx = gx(1693),
      Fx = gx(37116),
      fx = gx(40219),
      zx = gx(24),
      kx = gx(1429),
      sx = gx(1526);
    const ax = 10;

    function wx(xx) {
      let {
        waiting: px,
        startsAt: gx,
        children: Px
      } = xx;
      const [Ux, bx] = (0, Zx.useState)(null), [fx, zx] = (0, Zx.useState)(null), {
        top: kx
      } = (0, Fx.q)(Ux, fx);
      return (0, sx.jsx)("div", {
        ref: zx,
        className: "LobbyStatusContainer",
        style: null === kx ? void 0 : {
          top: kx
        },
        children: (0, sx.jsxs)("div", {
          ref: bx,
          className: "LobbyStatus",
          children: [(0, sx.jsx)(Nx, {
            waiting: px,
            startsAt: gx
          }), void 0 !== Px && (0, sx.jsx)("div", {
            className: "LobbyStatusRow",
            children: Px
          })]
        })
      })
    }

    function Nx(xx) {
      let {
        waiting: px,
        startsAt: gx
      } = xx;
      const {
        t: Zx
      } = (0, kx.D)(), Px = (0, fx.e)(px ? 0 : gx);
      return (0, sx.jsxs)("div", {
        className: "LobbyCountdown",
        children: [px && (0, sx.jsx)("span", {
          className: "LobbyCountdownLabel",
          children: Zx("clientGameLobby:waiting")
        }), !px && (0, sx.jsxs)(sx.Fragment, {
          children: [(0, sx.jsx)("span", {
            className: "LobbyCountdownLabel",
            children: Zx("clientGameLobby:startingIn")
          }), (0, sx.jsx)("span", {
            className: Ux()("LobbyCountdownTime", {
              Soon: Px < ax
            }),
            children: (0, fx.c)(Px)
          })]
        })]
      })
    }

    function lx(xx) {
      let {
        count: px,
        cap: gx,
        mine: Zx,
        style: Px,
        label: bx,
        className: Fx,
        title: fx
      } = xx;
      const {
        t: zx
      } = (0, kx.D)();
      return (0, sx.jsxs)("span", {
        className: Ux()("LobbyPad", Fx, {
          Mine: Zx,
          Full: px >= gx
        }),
        style: Px,
        title: fx,
        children: [bx, (0, sx.jsx)("span", {
          className: "LobbyPadCount",
          children: zx("clientGameLobby:teamCount", {
            count: px,
            cap: gx
          })
        })]
      })
    }

    function Ix(xx) {
      let {
        onPad: px
      } = xx;
      const {
        t: gx
      } = (0, kx.D)(), {
        isTouchScreen: Zx
      } = (0, zx.p)(["isTouchScreen"]);
      return (0, sx.jsx)("span", {
        className: "LobbyTeamHint",
        children: gx(Zx ? "clientGameLobby:teamHintTouch" : px ? "clientGameLobby:teamHintSwitch" : "clientGameLobby:teamHintPick")
      })
    }

    function cx(xx) {
      let {
        count: px,
        max: gx
      } = xx;
      const {
        t: Zx
      } = (0, kx.D)();
      return (0, sx.jsxs)("span", {
        className: "LobbyPlayers",
        children: [(0, sx.jsx)(bx.b, {
          name: "user-group"
        }), Zx("clientGameLobby:players", {
          count: px,
          max: gx
        })]
      })
    }
  },
  43002: (xx, px, gx) => {
    gx.d(px, {
      d: () => bx,
      e: () => fx
    });
    var Zx = gx(43010),
      Px = gx(42135),
      Ux = gx(32);
    const bx = "clientGame:mapVote";
    class Fx {
      constructor(xx, px) {
        this.Ak = xx, this.api = px, this.view = {
          hidden: !1,
          pending: null
        }, this.unsent = !1, this.spacingTimer = null, this.cardsKey = "", this.pendingTimer = null, this.vote = xx => {
          this.unsent = !0, this.set({
            hidden: !0,
            pending: xx
          }), this.flush()
        }, this.addMap = (xx, px) => {
          this.api.sendMessageToServer(Zx.d, {
            lobbyMapKey: xx,
            shownPrice: px
          })
        }, this.showAddMap = xx => {
          this.api.sendMessageToServer(Zx.h, {
            shown: xx
          })
        }, this.setHidden = xx => {
          this.set({
            ...this.view,
            hidden: xx
          })
        }
      }
      getView() {
        return this.view
      }
      onCards(xx) {
        const px = xx.map((xx => xx[0])).join("\n");
        if (px !== this.cardsKey) return this.cardsKey = px, this.unsent = !1, void this.set({
          hidden: !1,
          pending: null
        });
        const gx = this.view.pending;
        if (null === gx) return;
        const Zx = xx.find((xx => xx[0] === gx));
        (!Zx || Zx[6] && !this.unsent) && (this.unsent = !1, this.set({
          ...this.view,
          pending: null
        }))
      }
      dispose() {
        this.clearPendingTimer(), null !== this.spacingTimer && (clearTimeout(this.spacingTimer), this.spacingTimer = null)
      }
      flush() {
        const xx = this.view.pending;
        this.unsent && null !== xx && null === this.spacingTimer && (this.unsent = !1, this.api.sendMessageToServer(Zx.i, {
          lobbyMapKey: xx
        }), this.spacingTimer = setTimeout((() => {
          this.spacingTimer = null, this.flush()
        }), 1e3), this.clearPendingTimer(), this.pendingTimer = setTimeout((() => {
          this.pendingTimer = null, this.unsent || this.view.pending !== xx || this.set({
            ...this.view,
            pending: null
          })
        }), Px.b))
      }
      clearPendingTimer() {
        null !== this.pendingTimer && (clearTimeout(this.pendingTimer), this.pendingTimer = null)
      }
      set(xx) {
        this.view = xx, this.Ak(xx)
      }
    }

    function fx(xx) {
      return new Fx((xx => {
        Ux.m.Ak(bx, xx, !0)
      }), xx)
    }
  },
  43052: (xx, px, gx) => {
    gx.d(px, {
      e: () => zp
    });
    var Zx = gx(74),
      Px = gx(1352),
      Ux = gx.n(Px),
      bx = gx(43010),
      Fx = gx(40193),
      fx = gx(1693),
      zx = gx(36943),
      kx = gx(2500),
      sx = gx(2489),
      ax = gx(6936),
      wx = gx(3831),
      Nx = gx(2363),
      lx = gx(6105),
      Ix = gx(4667),
      cx = gx(1764),
      vx = gx(1540),
      dx = gx(1547),
      Yx = gx(24),
      qx = gx(2473),
      hx = gx(1429),
      nx = gx(1809),
      ox = gx(43002),
      Lx = gx(1005),
      Tx = gx(142);
    const Cx = {
      [bx.c]: {
        price: 150,
        games: ["bedwars", "shooting"],
        liveFlag: Lx.s
      }
    };
    new RegExp("^[A-Za-z0-9_-]{1,64}$");

    function Hx(xx) {
      var px;
      let gx = arguments.length > 1 && void 0 !== arguments[1] ? arguments[1] : Cx;
      return null !== (px = (0, Tx.d)(gx, xx)) && void 0 !== px ? px : null
    }
    var Bx = gx(42135),
      ex = gx(4251);
    var Xx = gx(3840),
      yx = gx(2406),
      Dx = gx(1596),
      Jx = gx(1495),
      Qx = gx(1526);
    const Kx = 1e4,
      Wx = 6e4;
    let tx = null;

    function Ox(xx, px, gx, Px) {
      const {
        t: Ux
      } = (0, hx.D)(), [Fx, fx] = (0, Zx.useState)(!1), [zx, kx] = (0, Zx.useState)(!1), sx = Px && "open" === (null === xx || void 0 === xx ? void 0 : xx[0]) ? xx[1] : null, ax = Px && "pending" === (null === xx || void 0 === xx ? void 0 : xx[0]);
      (0, Zx.useEffect)((() => {
        if (!Px) return;
        px.showAddMap(!0);
        const xx = setInterval((() => {
          px.showAddMap(!0)
        }), Kx);
        return () => {
          clearInterval(xx), px.showAddMap(!1)
        }
      }), [Px, px]), (0, Zx.useEffect)((() => {
        if (!zx) return;
        const xx = setTimeout((() => {
          kx(!1)
        }), Bx.b);
        return () => {
          clearTimeout(xx)
        }
      }), [zx, xx]);
      const wx = ax || void 0 !== xx && null !== xx && "open" !== xx[0];
      (0, Zx.useEffect)((() => {
        wx && zx && kx(!1)
      }), [wx, zx]), (0, Zx.useEffect)((() => {
        null === sx && fx(!1)
      }), [sx]);
      return {
        maps: sx,
        adding: ax || zx,
        pickerOpen: Fx && null !== sx,
        setPickerOpen: fx,
        buy: xx => {
          const [Zx, Px, Fx] = xx;
          (async function(xx, px, gx) {
            const Zx = Hx(xx);
            return null === Zx ? null : await (0, ex.k)(px, gx, Zx.price, `inGameItem:${xx}`) ? Zx.price : null
          })(bx.c, Ux("mapPick:confirmTitle", {
            map: Px
          }), (0, Qx.jsx)(Vx, {
            name: Px,
            src: `/textures/games/${gx}/${Fx}`
          })).then((xx => {
            null !== xx && (fx(!1), kx(!0), px.addMap(Zx, xx))
          }))
        }
      }
    }

    function Vx(xx) {
      let {
        name: px,
        src: gx
      } = xx;
      const {
        t: Zx
      } = (0, hx.D)();
      return (0, Qx.jsxs)("div", {
        className: "MapAddConfirmCard",
        children: [(0, Qx.jsx)("img", {
          alt: "",
          src: gx
        }), (0, Qx.jsx)("div", {
          className: "MapAddConfirmName",
          children: px
        }), (0, Qx.jsx)("div", {
          className: "MapAddConfirmText",
          children: Zx("mapPick:confirmText")
        })]
      })
    }

    function Mx(xx) {
      let {
        price: px
      } = xx;
      return (0, Qx.jsxs)("span", {
        className: "MapAddPrice",
        children: [(0, Qx.jsx)(Xx.g, {}), px]
      })
    }

    function Gx(xx) {
      let {
        adding: px,
        price: gx,
        onOpen: Zx
      } = xx;
      const {
        t: Px
      } = (0, hx.D)();
      return (0, Qx.jsxs)("button", {
        type: "button",
        className: "MapAddHeaderButton",
        disabled: px,
        ...(0, nx.g)(Zx, "pointerup"),
        children: [(0, Qx.jsx)(fx.b, {
          name: "plus"
        }), Px(px ? "mapPick:adding" : "mapPick:addMapShort"), !px && (0, Qx.jsx)(Mx, {
          price: gx
        })]
      })
    }

    function Sx(xx) {
      let {
        maps: px,
        imageDir: gx,
        onPick: Zx,
        onBack: Px
      } = xx;
      const {
        t: Ux
      } = (0, hx.D)();
      return (0, Qx.jsxs)("div", {
        className: "MapAddPicker",
        children: [(0, Qx.jsxs)("div", {
          className: "MapVoteHeader MapAddPickerHeader",
          children: [(0, Qx.jsx)("span", {
            className: "MapVoteTitle",
            children: Ux("mapPick:pickTitle")
          }), (0, Qx.jsxs)("button", {
            type: "button",
            className: "MapVoteHide",
            ...(0, nx.g)(Px, "pointerup"),
            children: [(0, Qx.jsx)(fx.b, {
              name: "arrow-left"
            }), Ux("mapPick:back")]
          })]
        }), (0, Qx.jsx)("div", {
          className: "MapAddPickerMaps",
          children: px.map((xx => {
            const [px, Px, Ux] = xx;
            return (0, Qx.jsx)(ux, {
              name: Px,
              src: `/textures/games/${gx}/${Ux}`,
              onPick: () => {
                Zx(xx)
              }
            }, px)
          }))
        })]
      })
    }

    function ux(xx) {
      let {
        name: px,
        src: gx,
        onPick: Px
      } = xx;
      const [Ux, bx] = (0, Zx.useState)(!1);
      return (0, Qx.jsxs)("button", {
        type: "button",
        className: "MapAddPickerMap",
        ...(0, nx.g)(Px, "pointerup"),
        children: [(0, Qx.jsx)("span", {
          className: "MapAddPickerMapImage",
          children: !Ux && (0, Qx.jsx)("img", {
            alt: "",
            src: gx,
            onError: () => {
              bx(!0)
            }
          })
        }), (0, Qx.jsx)("span", {
          className: "MapAddPickerMapName",
          children: px
        })]
      })
    }

    function ix(xx) {
      var px;
      let {
        addedBy: gx
      } = xx;
      const {
        t: Zx
      } = (0, hx.D)(), Px = null === (px = (0, qx.g)("players").byId[gx]) || void 0 === px ? void 0 : px.name, Ux = Px ? Zx("mapPick:addedBy", {
        player: (0, Jx.e)(Px, yx.gameBridge.latest("hiddenPlayerNames"))
      }) : Zx("mapPick:addedTag");
      return (0, Qx.jsxs)("span", {
        className: "MapVoteCardAdded",
        children: [(0, Qx.jsx)(fx.b, {
          name: "plus"
        }), (0, Qx.jsx)("span", {
          className: "MapVoteCardAddedText",
          children: Ux
        })]
      })
    }
    var rx = gx(3995),
      mx = gx(2563),
      Ex = gx(5451),
      jx = gx(1363),
      Rx = gx(32);
    const Ax = 4,
      xp = 1e3,
      pp = [".LobbyStatus"],
      gp = [...pp, ".ChatIconWrapper", ".ChatInputWrapper"],
      Zp = [...gp, ".InGameUi .TopRightIcons", ".InGameUi .TopRightElementsRight"],
      Pp = [".BottomMiddleElements > *", "#clientGameHud-bottom > *", ".MiddleTextBottom .MiddleText", ".ControlsTutorialDiv"],
      Up = [...Pp, ".HotBarContainer.Touch .TouchInventoryKey"];
    const bp = "mapVoteStrip",
      Fp = 8;

    function fp() {
      const xx = (0, vx.n)();
      return 1 === xx.length && xx[0] === bp && ((0, vx.q)(bp), !0)
    }

    function zp(xx) {
      var px, gx, Px, ax, wx;
      let {
        maps: vx,
        myVoteWeight: qx,
        votes: Tx,
        imageDir: Cx,
        mutationLabel: Bx,
        className: ex,
        mapAdd: Xx
      } = xx;
      const {
        t: yx
      } = (0, hx.D)(), Jx = qx > 1, Kx = (0, kx.g)(), Vx = !Jx && Kx, [Mx, ux] = (0, Zx.useState)(null), ix = (0, cx.h)(ox.d, Tx.getView()), {
        isTouchScreen: Fp,
        openInGameMenuName: zp,
        openEverythingMenuName: sp,
        loadingOverlayVisible: ap
      } = (0, Yx.p)(["isTouchScreen", "openInGameMenuName", "openEverythingMenuName", "loadingOverlayVisible"]), wp = function(xx, px) {
        const [gx, Px] = (0, Zx.useState)(null);
        return (0, Zx.useLayoutEffect)((() => {
          if (!xx) return;
          const gx = () => {
            const gx = xx.getBoundingClientRect(),
              Zx = xx => [...document.querySelectorAll(xx.join(","))].flatMap((xx => {
                const px = xx.getBoundingClientRect(),
                  Zx = (px.left + px.right) / 2,
                  Px = (0, mx.b)(xx) && !xx.closest(".HudPreviewStage");
                return px.width > 0 && px.height > 0 && Zx > gx.left && Zx < gx.right && Px ? [px] : []
              })),
              Ux = px && matchMedia("(orientation: portrait)").matches,
              bx = px && ((0, jx.l)(window.innerWidth, window.innerHeight) || matchMedia(jx.e).matches);
            let Fx = Ux ? gp : pp;
            bx && (Fx = Zp);
            let fx = 0;
            for (const xx of Zx(Fx)) fx = Math.max(fx, xx.bottom);
            let zx = Ux && !bx ? window.innerHeight / 2 : window.innerHeight;
            for (const xx of Zx(bx ? Pp : Up)) zx = Math.min(zx, xx.top);
            const kx = {
              top: fx + Ax,
              bottom: Math.max(fx + Ax, zx - Ax)
            };
            Px((xx => (null === xx || void 0 === xx ? void 0 : xx.top) === kx.top && xx.bottom === kx.bottom ? xx : kx))
          };
          let Zx = 0;
          const Ux = () => {
            cancelAnimationFrame(Zx), Zx = requestAnimationFrame(gx)
          };
          gx();
          const bx = setInterval(gx, xp);
          window.addEventListener("resize", Ux);
          const Fx = [(0, Rx.n)(rx.h, Ux), (0, Rx.n)(Ex.e, Ux)];
          return () => {
            clearInterval(bx), cancelAnimationFrame(Zx), window.removeEventListener("resize", Ux);
            for (const xx of Fx) xx()
          }
        }), [xx, px]), gx
      }(Mx, Fp), Np = function() {
        const xx = !1,
          [px, gx] = (0, Zx.useState)(!0 === tx);
        return (0, Zx.useEffect)((() => {
          let xx = !0;
          return (0, Dx.j)(Lx.s, {
            maxAgeMs: Wx
          }).catch((() => null)).then((px => {
            tx = null !== px && void 0 !== px ? px : tx, xx && gx(!0 === tx)
          })), () => {
            xx = !1
          }
        }), [xx]), px
      }(), lp = Ox(Xx, Tx, Cx, Np), Ip = function() {
        var xx, px;
        return null !== (xx = null === (px = Hx(bx.c)) || void 0 === px ? void 0 : px.price) && void 0 !== xx ? xx : null
      }(), cp = Np && null !== Ip && (null !== lp.maps || lp.adding), vp = null !== zp || null !== sp, dp = (0, Ix.c)(), Yp = !Fp && !ix.hidden && !vp && !dp;
      (0, lx.b)(!0, Yp, bp, !0);
      const qp = Yp && !ap;
      (0, Zx.useEffect)((() => {
        if (!qp) return;
        const xx = xx => {
          var px;
          xx.isTrusted && "mouse" === xx.pointerType && xx.target === (null === (px = (0, dx.Q)().gameRender()) || void 0 === px ? void 0 : px.canvas) && fp() && Tx.setHidden(!0)
        };
        return window.addEventListener("pointerdown", xx, {
          capture: !0
        }), () => {
          window.removeEventListener("pointerdown", xx, {
            capture: !0
          })
        }
      }), [qp, Tx]);
      const hp = Vx && !ap;
      (0, Zx.useEffect)((() => {
        hp && (0, sx.e)()
      }), [hp]);
      const np = null !== (px = null !== (gx = ix.pending) && void 0 !== gx ? gx : null === (Px = vx.find((xx => xx[6]))) || void 0 === Px ? void 0 : Px[0]) && void 0 !== px ? px : null,
        op = null !== (ax = null === (wx = vx.find((xx => xx[0] === np))) || void 0 === wx ? void 0 : wx[1]) && void 0 !== ax ? ax : null;
      return ap ? null : ix.hidden ? (0, Qx.jsx)(Fx.g, {
        children: (0, Qx.jsxs)("button", {
          type: "button",
          className: "MapVoteChip",
          "data-over-keys": "",
          ...(0, nx.g)((() => {
            Tx.setHidden(!1)
          }), "pointerup"),
          children: [(0, Qx.jsx)("span", {
            className: "MapVoteChipLabel",
            children: yx("clientGameLobby:mapVote")
          }), (0, Qx.jsx)("span", {
            className: "MapVoteChipVote",
            children: null !== op && void 0 !== op ? op : yx("clientGameLobby:notVoted")
          }), !Fp && (0, Qx.jsxs)("span", {
            className: "MapVoteChipShop",
            children: [yx("clientGameLobby:voteInShop"), (0, Qx.jsx)(Nx.c, {
              noaAction: "OpenShop",
              padHidesKey: !0
            })]
          }), (0, Qx.jsx)(fx.b, {
            name: "angle-up"
          })]
        })
      }) : (0, Qx.jsx)("div", {
        className: Ux()("MapVoteOverlay", {
          Touch: Fp
        }),
        style: null === wp ? void 0 : {
          top: wp.top,
          height: wp.bottom - wp.top
        },
        children: (0, Qx.jsxs)("div", {
          ref: ux,
          className: Ux()("MapVoteStrip", ex, {
            Touch: Fp
          }),
          children: [(0, Qx.jsxs)("div", {
            className: "MapVoteHeader",
            children: [(0, Qx.jsx)("span", {
              className: "MapVoteTitle",
              children: yx("clientGameLobby:voteTitle")
            }), (0, Qx.jsx)("span", {
              className: "MapVoteHint",
              children: yx("clientGameLobby:voteHint")
            }), Vx && (0, Qx.jsx)(zx.e, {
              title: yx("hyperMapVote:popupTitle"),
              compact: !0,
              analyticsClick: {
                id: "map_vote.get_hyper",
                value: "strip"
              },
              touchPressOn: "pointerup",
              onClick: () => {
                (0, sx.c)()
              }
            }), cp && (0, Qx.jsx)(Gx, {
              adding: lp.adding,
              price: Ip,
              onOpen: () => {
                lp.adding || lp.setPickerOpen(!0)
              }
            }), (0, Qx.jsxs)("button", {
              type: "button",
              className: "MapVoteHide",
              ...(0, nx.g)((() => {
                Tx.setHidden(!0)
              }), "pointerup"),
              children: [yx("clientGameLobby:hide"), (0, Qx.jsx)(fx.b, {
                name: "angle-down"
              })]
            })]
          }), Jx && (0, Qx.jsx)("div", {
            className: "MapVoteHyperLine",
            children: yx("hyperMapVote:yourVoteCounts")
          }), lp.pickerOpen && null !== lp.maps && (0, Qx.jsx)(Sx, {
            maps: lp.maps,
            imageDir: Cx,
            onPick: lp.buy,
            onBack: () => {
              lp.setPickerOpen(!1)
            }
          }), (0, Qx.jsx)("div", {
            className: "MapVoteCards",
            hidden: lp.pickerOpen,
            style: {
              "--map-cards": vx.length
            },
            children: vx.map(((xx, px) => (0, Qx.jsx)(kp, {
              map: xx,
              chance: (0, bx.k)(vx, px),
              mine: np === xx[0],
              onVote: xx => {
                Tx.vote(xx), fp()
              },
              showHeads: !Fp,
              imageDir: Cx,
              mutationLabel: Bx(xx[3]),
              addShown: Np
            }, xx[0])))
          })]
        })
      })
    }

    function kp(xx) {
      let {
        map: px,
        chance: gx,
        mine: Px,
        onVote: bx,
        showHeads: Fx,
        imageDir: zx,
        mutationLabel: kx,
        addShown: sx
      } = xx;
      const {
        t: wx
      } = (0, hx.D)(), [Nx, lx, Ix, , cx, , , vx, dx, Yx] = px, [qx, ox] = (0, Zx.useState)(!1);
      return (0, Qx.jsxs)("button", {
        type: "button",
        className: Ux()("MapVoteCard", {
          Mine: Px
        }),
        "aria-pressed": Px,
        ...(0, nx.g)((() => {
          Px || bx(Nx)
        }), "pointerup"),
        children: [(0, Qx.jsxs)("div", {
          className: "MapVoteCardImage",
          children: [null !== dx && (0, Qx.jsx)(ax.e, {
            game: {
              schematicId: dx
            }
          }), null === dx && !qx && (0, Qx.jsx)("img", {
            alt: "",
            src: `/textures/games/${zx}/${Ix}`,
            onError: () => {
              ox(!0)
            }
          }), cx && (0, Qx.jsx)("span", {
            className: "MapVoteCardNew",
            children: wx("clientGameLobby:new")
          }), Yx && sx && (0, Qx.jsx)(ix, {
            addedBy: Yx
          }), null !== kx && (0, Qx.jsx)("span", {
            className: "MapVoteCardMutation",
            children: kx
          }), !Px && (0, Qx.jsx)("span", {
            className: "MapVoteCardVoteLabel",
            children: wx("clientGameLobby:vote")
          }), Px && (0, Qx.jsx)("span", {
            className: "MapVoteCardCheck",
            children: (0, Qx.jsx)(fx.b, {
              name: "check"
            })
          })]
        }), (0, Qx.jsxs)("div", {
          className: "MapVoteCardInfo",
          children: [(0, Qx.jsx)("span", {
            className: "MapVoteCardName",
            children: lx
          }), (0, Qx.jsxs)("span", {
            className: "MapVoteCardVotes",
            children: [vx.length, (0, Qx.jsx)(fx.b, {
              name: "user"
            })]
          })]
        }), (0, Qx.jsx)("div", {
          className: "MapVoteCardBar",
          children: (0, Qx.jsx)("i", {
            style: {
              width: `${gx}%`
            }
          })
        }), (0, Qx.jsxs)("div", {
          className: "MapVoteCardFooter",
          children: [Fx && (0, Qx.jsx)(sp, {
            voters: vx
          }), (0, Qx.jsx)("span", {
            className: "MapVoteCardChance",
            children: wx("clientGameLobby:chance", {
              percent: gx
            })
          })]
        })]
      })
    }

    function sp(xx) {
      let {
        voters: px
      } = xx;
      const gx = (0, qx.g)("players");
      return (0, Qx.jsx)("span", {
        className: "MapVoteCardHeads",
        children: px.slice(0, Fp).map((xx => {
          var px;
          const Zx = null === (px = gx.byId[xx]) || void 0 === px ? void 0 : px.cosmetics;
          return Zx && (0, Qx.jsx)(wx.c, {
            cosmetics: Zx
          }, xx)
        }))
      })
    }
  },
  43014: (xx, px, gx) => {
    gx.d(px, {
      g: () => ax,
      b: () => Nx,
      f: () => wx
    });
    var Zx = gx(1352),
      Px = gx.n(Zx),
      Ux = gx(1693),
      bx = gx(1770),
      Fx = gx(6090),
      fx = gx(6938),
      zx = gx(3903),
      kx = gx(43023),
      sx = gx(1526);

    function ax(xx) {
      let {
        titleId: px,
        title: gx,
        meta: Zx,
        leading: fx,
        className: kx,
        children: ax,
        footer: wx
      } = xx;
      return (0, sx.jsx)(Fx.b, {
        close: zx.t,
        togglePointerLock: !1,
        className: "MatchBoardOverlay",
        children: (0, sx.jsxs)("section", {
          className: Px()("MatchBoard", kx),
          role: "dialog",
          "aria-modal": "true",
          "aria-labelledby": px,
          children: [(0, sx.jsxs)("header", {
            className: "MatchBoardHeader",
            children: [fx, (0, sx.jsxs)("h2", {
              id: px,
              className: "SmallTextBold",
              children: [(0, sx.jsx)(Ux.b, {
                name: "list"
              }), gx]
            }), (0, sx.jsx)("div", {
              className: "MatchBoardMeta SmallTextBold",
              children: Zx
            }), (0, sx.jsx)(bx.m, {
              className: "MatchBoardClose",
              onClick: zx.t
            })]
          }), (0, sx.jsx)("div", {
            className: "MatchBoardColumns",
            children: ax
          }), wx && (0, sx.jsx)("footer", {
            className: "MatchBoardFooter SmallTextBold",
            children: wx
          })]
        })
      })
    }

    function wx(xx) {
      let {
        columns: px,
        teamStyle: gx,
        rows: Zx,
        getRowKey: Ux,
        renderRow: bx,
        className: Fx
      } = xx;
      return (0, sx.jsx)("div", {
        className: Px()("MatchBoardColumn", Fx),
        style: gx,
        children: (0, sx.jsx)(fx.c, {
          className: Px()("MatchBoardTable", {
            Team: void 0 !== gx
          }),
          columns: px,
          rows: Zx,
          getRowKey: Ux,
          renderRow: bx
        })
      })
    }

    function Nx(xx) {
      let {
        playerId: px,
        name: gx,
        mine: Zx,
        dead: Ux,
        values: bx,
        lead: Fx,
        note: fx,
        style: zx
      } = xx;
      return (0, sx.jsxs)("tr", {
        className: Px()({
          Mine: Zx,
          Dead: Ux
        }),
        style: zx,
        children: [(0, sx.jsx)("td", {
          children: (0, sx.jsxs)("span", {
            className: "MatchBoardName",
            children: [Fx, (0, sx.jsx)(kx.c, {
              playerId: px
            }), (0, sx.jsx)("span", {
              className: "MatchBoardNameText",
              children: gx
            }), fx && (0, sx.jsx)("small", {
              className: "MatchBoardNote",
              children: fx
            })]
          })
        }), bx.map(((xx, px) => (0, sx.jsx)("td", {
          children: xx
        }, px)))]
      })
    }
  },
  43094: (xx, px, gx) => {
    gx.d(px, {
      e: () => zx
    });
    var Zx = gx(1352),
      Px = gx.n(Zx),
      Ux = gx(1693),
      bx = gx(1526);
    const Fx = 19,
      fx = 2 * Math.PI * Fx;

    function zx(xx) {
      let {
        secondsLeft: px,
        totalSeconds: gx,
        done: Zx,
        className: zx
      } = xx;
      const kx = gx > 0 ? Math.min(1, px / gx) : 0;
      return (0, bx.jsxs)("div", {
        className: Px()("MatchCountdownRing", zx),
        children: [(0, bx.jsxs)("svg", {
          viewBox: "0 0 44 44",
          children: [(0, bx.jsx)("circle", {
            className: "MatchCountdownRingTrack",
            cx: "22",
            cy: "22",
            r: Fx
          }), (0, bx.jsx)("circle", {
            className: "MatchCountdownRingFill",
            cx: "22",
            cy: "22",
            r: Fx,
            strokeDasharray: fx,
            strokeDashoffset: fx * (1 - (Zx ? 0 : kx))
          })]
        }), (0, bx.jsxs)("b", {
          className: "FullyFancyText",
          children: [Zx && (0, bx.jsx)(Ux.b, {
            name: "check"
          }), !Zx && px]
        })]
      })
    }
  },
  43088: (xx, px, gx) => {
    gx.d(px, {
      c: () => Fx
    });
    var Zx = gx(1693),
      Px = gx(43094),
      Ux = gx(43023),
      bx = gx(1526);

    function Fx(xx) {
      let {
        killerId: px,
        eyebrow: gx,
        title: Fx,
        detail: fx,
        state: zx
      } = xx;
      return (0, bx.jsxs)("div", {
        className: "MatchDeathKiller",
        children: [null !== px && (0, bx.jsx)("div", {
          className: "MatchDeathHead",
          children: (0, bx.jsx)(Ux.c, {
            playerId: px
          })
        }), null === px && (0, bx.jsx)("div", {
          className: "MatchDeathHead MatchDeathSkull",
          children: (0, bx.jsx)(Zx.b, {
            name: "skull"
          })
        }), (0, bx.jsxs)("div", {
          className: "MatchDeathWho",
          children: [gx && (0, bx.jsx)("div", {
            className: "MatchDeathEyebrow SmallTextBold",
            children: gx
          }), (0, bx.jsx)("div", {
            className: "MatchDeathName FullyFancyText",
            children: Fx
          }), fx && (0, bx.jsx)("div", {
            className: "MatchDeathDetail SmallTextBold",
            children: fx
          })]
        }), (0, bx.jsx)(Px.e, {
          secondsLeft: zx.secondsLeft,
          totalSeconds: zx.totalSeconds,
          done: zx.alive || zx.secondsLeft <= 0
        })]
      })
    }
  },
  43023: (xx, px, gx) => {
    gx.d(px, {
      c: () => sx,
      f: () => lx,
      j: () => Nx,
      n: () => ax,
      r: () => wx,
      s: () => kx
    });
    var Zx = gx(74),
      Px = gx(1352),
      Ux = gx.n(Px),
      bx = gx(2473),
      Fx = gx(3831),
      fx = gx(1495),
      zx = gx(1526);

    function kx() {
      const xx = (0, bx.g)("hiddenPlayerNames");
      return (0, Zx.useCallback)((px => "" === px ? "" : (0, fx.e)(px, xx)), [xx])
    }

    function sx(xx) {
      var px;
      let {
        playerId: gx
      } = xx;
      const Zx = null === (px = (0, bx.g)("players").byId[gx]) || void 0 === px ? void 0 : px.cosmetics;
      return (0, zx.jsx)(Fx.c, {
        cosmetics: null !== Zx && void 0 !== Zx ? Zx : {}
      })
    }

    function ax() {
      return (0, bx.f)("players", (xx => xx.localId))
    }

    function wx() {
      return (0, bx.f)("connectedGame", (xx => xx.replay))
    }

    function Nx(xx) {
      let {
        icon: px,
        value: gx,
        label: Zx,
        gold: Px = !1
      } = xx;
      return (0, zx.jsxs)("div", {
        className: "MatchStat",
        children: [(0, zx.jsxs)("b", {
          className: Ux()("FullyFancyText", {
            Gold: Px
          }),
          children: [px, gx]
        }), (0, zx.jsx)("span", {
          className: "SmallTextBold",
          children: Zx
        })]
      })
    }

    function lx(xx) {
      let {
        children: px
      } = xx;
      return (0, zx.jsx)("div", {
        className: "MatchResultsTitle FullyFancyText",
        children: px
      })
    }
  },
  43084: (xx, px, gx) => {
    gx.d(px, {
      b: () => Ux
    });
    var Zx = gx(74),
      Px = gx(3903);

    function Ux(xx) {
      (0, Zx.useEffect)((() => {
        if (!xx) return;
        const px = (0, Px.L)(Px.G);
        return () => {
          px(), (0, Px.p)()
        }
      }), [xx])
    }
  },
  43079: (xx, px, gx) => {
    gx.d(px, {
      c: () => Ux,
      g: () => bx
    });
    var Zx = gx(74);
    const Px = 3e3;

    function Ux(xx, px) {
      return xx >= px - Px
    }

    function bx(xx, px) {
      var gx;
      const Px = (0, Zx.useRef)(performance.now()),
        bx = (0, Zx.useRef)(px);
      !px && bx.current && (Px.current = performance.now()), bx.current = px;
      const Fx = (0, Zx.useRef)(null);
      return xx && Ux(xx.at, Px.current) && (Fx.current = {
        diedAt: Px.current,
        wire: xx.wire
      }), (null === (gx = Fx.current) || void 0 === gx ? void 0 : gx.diedAt) === Px.current ? Fx.current.wire : null
    }
  },
  43056: (xx, px, gx) => {
    gx.d(px, {
      b: () => fx
    });
    var Zx = gx(74),
      Px = gx(37116),
      Ux = gx(2157);
    const bx = "--clientGameKillfeedOffset",
      Fx = .3;

    function fx(xx, px) {
      (0, Zx.useLayoutEffect)((() => {
        if (!xx || null === px) return;
        let gx = null;
        const Zx = xx => {
            gx = xx, null === xx ? document.body.style.removeProperty(bx) : document.body.style.setProperty(bx, `${xx}px`)
          },
          fx = () => {
            var px;
            const bx = document.querySelector(".InGameUi .Killfeed");
            if (!bx) return void Zx(null);
            const fx = Fx * (0, Ux.getRemInPx)(),
              zx = bx.getBoundingClientRect().top - (null !== (px = gx) && void 0 !== px ? px : fx);
            Zx(Math.max(Math.ceil(fx), Math.ceil(xx.getBoundingClientRect().bottom + Px.c - zx)))
          },
          zx = new ResizeObserver(fx);
        zx.observe(xx);
        const kx = document.querySelector(`.InGameUi .${Px.i}`);
        return kx && zx.observe(kx), fx(), window.addEventListener("resize", fx), () => {
          zx.disconnect(), window.removeEventListener("resize", fx), Zx(null)
        }
      }), [xx, px])
    }
  },
  43070: (xx, px, gx) => {
    gx.d(px, {
      b: () => Px
    });
    var Zx = gx(74);

    function Px(xx) {
      const [px, gx] = (0, Zx.useReducer)((xx => xx + 1), 0);
      (0, Zx.useEffect)((() => {
        const px = xx - performance.now();
        if (0 === xx || px <= 0) return;
        const Zx = window.setTimeout(gx, Math.ceil(px));
        return () => {
          window.clearTimeout(Zx)
        }
      }), [xx, px])
    }
  },
  43010: (xx, px, gx) => {
    gx.d(px, {
      c: () => Fx,
      d: () => Ux,
      h: () => bx,
      i: () => Zx,
      k: () => Px
    });
    const Zx = "lobbyMapVote";

    function Px(xx, px) {
      const gx = xx.reduce(((xx, px) => xx + px[5]), 0);
      return 0 === gx ? 0 === xx.length ? 0 : Math.round(100 / xx.length) : Math.round(xx[px][5] / gx * 100)
    }
    const Ux = "lobbyMapAdd",
      bx = "lobbyMapAddShown",
      Fx = "addMapToVote"
  }
};
Object.freeze(modules);
for (const xx in modules) Object.freeze(modules[xx]);