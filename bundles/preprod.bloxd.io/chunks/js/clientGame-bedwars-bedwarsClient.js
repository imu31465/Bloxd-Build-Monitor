export const id = 11;
export const ids = [11];
export const modules = {
  40753: (xx, Ex, Hx) => {
    Hx.d(Ex, {
      c: () => Bx
    });
    var Kx = Hx(11394),
      rx = Hx(2487),
      vx = Hx(1766);

    function Bx(xx) {
      (0, rx.d)("shotDamageToShow", xx);
      const Ex = (0, Kx.f)(xx);
      (0, vx.g)("yourAttackHit", Ex), (0, vx.g)("localGunHitmarker", xx), (0, vx.g)("damagedByOtherPlayer", Ex)
    }
  },
  40695: (xx, Ex, Hx) => {
    Hx.d(Ex, {
      c: () => fx
    });
    var Kx = Hx(136),
      rx = Hx(25),
      vx = Hx(2487),
      Bx = Hx(1632),
      ox = Hx(1845);

    function fx() {
      const xx = (0, ox.useNavigatePreserveSearch)(),
        {
          gameNameWithVariation: Ex,
          review: Hx
        } = (0, vx.m)("connectedGame");
      return () => {
        Hx ? (0, ox.navigateToHomePage)() : (0, Bx.ib)((() => {
          (0, rx.i)("inGameReplay"), xx((0, Kx.b)(Ex))
        }), "video_start")
      }
    }
  },
  42675: (xx, Ex, Hx) => {
    function Kx(xx) {
      return "CubeBlock" === xx || "SlabBlock" === xx || "StairsBlock" === xx
    }

    function rx(xx) {
      return Kx(xx) || "TwoDBlock" === xx
    }
    Hx.d(Ex, {
      d: () => Kx,
      e: () => rx
    })
  },
  11570: (xx, Ex, Hx) => {
    Hx.d(Ex, {
      c: () => fx
    });
    var Kx = Hx(25),
      rx = Hx(2782),
      vx = Hx(1662),
      Bx = Hx(1722),
      ox = Hx(6146);
    const fx = async () => {
      if ((0, Bx.k)()) {
        if (!0 !== await vx.NotificationProvider.showPromptPopup({
            title: "controller:menusLeaveGameTitle",
            confirmText: "controller:menusLeaveGameLeave",
            cancelText: "controller:menusLeaveGameStay",
            destructive: !0
          }).getResult() || "inGame" !== Kx.d.get("gameState")) return
      }
      const xx = await (0, ox.e)();
      "stay" !== xx && "inGame" === Kx.d.get("gameState") && ("save" === xx && (0, ox.j)(), (0, rx.f)())
    }
  },
  64166: (xx, Ex, Hx) => {
    Hx.r(Ex), Hx.d(Ex, {
      default: () => NE
    });
    var Kx = Hx(76);
    const rx = "bedwarsLobby";
    var vx = Hx(4058),
      Bx = Hx(64172),
      ox = Hx(64180),
      fx = Hx(1311),
      cx = Hx.n(fx),
      Tx = Hx(452),
      px = Hx(444),
      hx = Hx(720),
      Px = Hx(25),
      Zx = Hx(11570),
      jx = Hx(2487),
      Yx = Hx(1700),
      Sx = Hx(2395),
      dx = Hx(1772),
      Gx = Hx(1391),
      ux = Hx(64195),
      ax = Hx(64200),
      Rx = Hx(2557),
      tx = Hx(40722),
      Ax = Hx(64202),
      bx = Hx(37534),
      Qx = Hx(1482);
    const nx = "bedwarsOverlays:",
      wx = {
        void: `${nx}diedVoid`,
        fall: `${nx}diedFall`,
        mob: `${nx}diedMob`,
        other: "respawnPage:youDied"
      };

    function Dx(xx, Ex) {
      return xx(wx["player" === Ex ? "other" : Ex])
    }

    function Fx(xx, Ex) {
      const [, Hx, Kx, rx, vx] = Ex;
      return "spectated" === Hx ? "" === rx ? xx(`${nx}matchOver`) : xx(`${nx}teamWins`, {
        team: (0, bx.k)(xx, rx)
      }) : "win" === Hx ? xx(`${nx}victory`) : 0 === Kx || vx.length <= 2 ? xx(`${nx}defeat`) : xx(`${nx}placeTitle`, {
        place: String(Kx)
      })
    }

    function Xx(xx) {
      var Ex;
      const Hx = null === (Ex = (0, Ax.g)(xx, "hud").wire) || void 0 === Ex ? void 0 : Ex[0],
        {
          wire: Kx,
          lobbyAt: rx
        } = (0, Ax.g)(xx, "roundEnd"),
        vx = (0, tx.i)(rx) > 0;
      return "ended" === Hx && "roundEnd" === Kx[0] && "spectated" !== Kx[1] && vx ? Kx : null
    }

    function qx(xx) {
      let {
        result: Ex
      } = xx;
      const {
        t: Hx
      } = (0, Gx.J)(), Kx = Ex[3];
      return (0, Qx.jsxs)("div", {
        className: cx()("BedwarsResultHeading", {
          Won: "win" === Ex[1]
        }),
        children: [(0, Qx.jsx)("div", {
          className: "BedwarsResultHeadingTitle FullyFancyText",
          children: Fx(Hx, Ex)
        }), "" !== Kx && (0, Qx.jsx)("div", {
          className: "BedwarsResultHeadingWinner SmallTextBold",
          style: (0, bx.m)(Kx),
          children: Hx(`${nx}teamWins`, {
            team: (0, bx.k)(Hx, Kx)
          })
        })]
      })
    }

    function gx(xx) {
      let {
        team: Ex,
        gone: Hx = !1
      } = xx;
      return (0, Qx.jsx)("span", {
        className: cx()("BedwarsBedIcon", {
          Gone: Hx
        }),
        children: (0, Qx.jsx)(Rx.e, {
          itemName: (0, bx.h)(Ex),
          amount: 0
        })
      })
    }

    function Vx(xx) {
      var Ex;
      let {
        store: Hx,
        variation: Kx
      } = xx;
      const {
        t: rx
      } = (0, Gx.J)(), Bx = (0, Ax.g)(Hx, "leaderboard"), ox = (0, Ax.g)(Hx, "spectators"), fx = (0, ax.l)(), [, px = "", hx = "", jx = "", , Sx = []] = null !== (Ex = (0, Ax.g)(Hx, "hud").wire) && void 0 !== Ex ? Ex : [], Rx = Sx.filter((xx => xx[3] > 0)), tx = (0, bx.A)(Rx, jx);
      return (0, Qx.jsx)(ux.j, {
        titleId: "bedwarsBoardTitle",
        title: rx(`${nx}mode_${null!==Kx&&void 0!==Kx?Kx:"4v4v4v4"}`),
        className: cx()("BedwarsBoard", {
          BedwarsBoardCols3: lx(Sx.length)
        }),
        leading: (0, Qx.jsxs)(dx.W, {
          className: "BedwarsBoardLeave",
          onClick: () => {
            (0, Zx.c)()
          },
          children: [(0, Qx.jsx)(Yx.c, {
            name: "arrow-left"
          }), " ", rx(`${nx}leave`)]
        }),
        meta: (0, Qx.jsxs)(Qx.Fragment, {
          children: [px && (0, Qx.jsx)("span", {
            children: px
          }), hx && (0, Qx.jsx)("span", {
            className: "BedwarsBoardMutation",
            children: hx
          })]
        }),
        footer: (0, Qx.jsxs)(Qx.Fragment, {
          children: [(0, Qx.jsx)("span", {
            className: "BedwarsBoardWatching",
            children: ox.length > 0 && (0, Qx.jsxs)(Qx.Fragment, {
              children: [(0, Qx.jsx)(Yx.c, {
                name: "eye"
              }), " ", rx(`${nx}watching`, {
                count: ox.length
              }), " ", (0, Qx.jsx)("span", {
                className: "BedwarsBoardWatchingNames",
                children: ox.map(fx).join(", ")
              })]
            })
          }), (0, Qx.jsx)(dx.f, {
            onClick: () => {
              (0, vx.n)(), Px.d.set({
                openEverythingMenuName: Tx.l.LOBBY_LEADERBOARD
              })
            },
            children: rx(`${nx}lobbyAndPlayers`)
          })]
        }),
        children: tx.map((xx => (0, Qx.jsx)(Ix, {
          team: xx,
          mine: xx[0] === jx,
          rows: Bx.filter((Ex => Ex[2] === xx[0]))
        }, xx[0])))
      })
    }

    function Ix(xx) {
      let {
        team: [Ex, Hx, Kx, , rx],
        mine: vx,
        rows: Bx
      } = xx;
      const {
        t: ox
      } = (0, Gx.J)(), fx = (0, ax.l)(), Tx = (0, ax.i)(), px = (0, jx.m)("lobbyLeaderboardRows"), hx = (0, jx.m)("players"), Px = [{
        key: "name",
        header: (0, Qx.jsxs)("span", {
          className: "MatchBoardTeam",
          children: [(0, Qx.jsxs)("span", {
            className: "BedwarsBoardTeamName",
            children: [(0, Qx.jsx)(gx, {
              team: Ex,
              gone: "gone" === Hx
            }), (0, bx.k)(ox, Ex), vx && (0, Qx.jsxs)("span", {
              className: "MatchBoardYou",
              children: [" \xb7 ", ox(`${nx}you`)]
            })]
          }), (0, Qx.jsxs)("span", {
            className: "BedwarsBoardBed",
            children: ["gone" !== Hx && (0, Qx.jsxs)(Qx.Fragment, {
              children: [(0, Qx.jsx)(Yx.c, {
                name: "check"
              }), " ", ox(`${nx}bed`)]
            }), "gone" === Hx && !rx && ox(`${nx}alive`, {
              players: String(Kx)
            }), "gone" === Hx && rx && ox(`${nx}out`)]
          })]
        })
      }, {
        key: "kills",
        header: (0, Qx.jsx)("abbr", {
          title: ox(`${nx}kills`),
          children: ox(`${nx}killsShort`)
        })
      }, {
        key: "finalKills",
        header: (0, Qx.jsx)("abbr", {
          title: ox(`${nx}finalKills`),
          children: ox(`${nx}finalKillsShort`)
        })
      }, {
        key: "beds",
        header: (0, Qx.jsx)("abbr", {
          title: ox(`${nx}bedsBroken`),
          children: ox(`${nx}bedsShort`)
        })
      }];
      return (0, Qx.jsx)(ux.f, {
        card: !0,
        className: cx()("BedwarsBoardCard", {
          Mine: vx
        }),
        columns: Px,
        teamStyle: (0, bx.m)(Ex),
        rows: Bx,
        getRowKey: xx => xx[0],
        renderRow: xx => {
          let [Ex, Hx, , Kx, rx, vx, Bx] = xx;
          return (0, Qx.jsx)(ux.e, {
            playerId: Ex,
            name: yx(hx.byId[Ex], fx(Hx)),
            mine: Ex === Tx,
            dead: "alive" !== Bx,
            note: Ux(px[Ex]),
            values: [Kx, rx, vx]
          })
        }
      })
    }

    function lx(xx) {
      return 3 === xx || 5 === xx || 6 === xx
    }

    function yx(xx, Ex) {
      var Hx;
      if ((null === xx || void 0 === xx ? void 0 : xx.name) !== Ex) return Ex;
      const Kx = null === (Hx = xx.cosmetics) || void 0 === Hx ? void 0 : Hx.nameColour;
      return (0, Qx.jsx)(Sx.c, {
        text: (0, px.p)(xx.ranks, Ex, Kx === hx.b ? void 0 : Kx)
      })
    }

    function Ux(xx) {
      var Ex, Hx;
      const Kx = null === xx || void 0 === xx || null === (Ex = xx.values) || void 0 === Ex ? void 0 : Ex.rank,
        rx = null === xx || void 0 === xx || null === (Hx = xx.values) || void 0 === Hx ? void 0 : Hx.mmrDisplay;
      return void 0 === Kx || void 0 === rx ? null : (0, Qx.jsxs)(Qx.Fragment, {
        children: [(0, Qx.jsx)(Sx.c, {
          text: Kx
        }), " \xb7 ", (0, Qx.jsx)(Sx.c, {
          text: rx
        })]
      })
    }
    var kx = Hx(64211);
    const Mx = ["bedDestroyed", "teamEliminated", "upgrade", "alarm", "death"];

    function Jx(xx) {
      return `bedwars:${xx}`
    }
    class ex extends Ax.c {
      constructor() {
        super(Jx, {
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
      Lp(xx, Ex) {
        switch (xx) {
          case "bedwarsHud":
            return this.receiveHud(Ex), !0;
          case rx: {
            const xx = Ex;
            return this.set("lobby", {
              wire: xx,
              startsAt: "lobby" === xx[0] ? (0, kx.b)(xx[2], this.get("lobby").startsAt) : 0
            }), !0
          }
          case "bedwarsRoundEnd": {
            const xx = Ex;
            return this.set("roundEnd", {
              wire: xx,
              lobbyAt: "roundEnd" === xx[0] ? performance.now() + xx[9] : 0
            }), !0
          }
          case "bedwarsLeaderboard": {
            const [xx, Hx] = Ex;
            return this.set("leaderboard", xx), this.set("spectators", Hx), !0
          }
          case "bedwarsEvent":
            return this.receiveEvent(Ex), !0;
          default:
            return !1
        }
      }
      receiveHud(xx) {
        var Ex;
        const Hx = this.get("hud"),
          Kx = (null === (Ex = Hx.wire) || void 0 === Ex ? void 0 : Ex[0]) === xx[0];
        if (Hx.wire && !Kx && "lobby" === xx[0]) {
          for (const xx of Mx) this.set(xx, null);
          this.set("eliminations", [])
        }
        const rx = new Map(Kx && Hx.wire ? Hx.wire[6].map(((xx, Ex) => {
            let [Kx] = xx;
            return [Kx, Hx.scheduleAt[Ex]]
          })) : []),
          [vx, Bx] = xx[7];
        this.set("hud", {
          wire: xx,
          scheduleAt: xx[6].map((xx => {
            var Ex;
            let [Hx, Kx] = xx;
            return (0, kx.b)(Kx, null !== (Ex = rx.get(Hx)) && void 0 !== Ex ? Ex : 0)
          })),
          shrinkAt: "scheduled" === vx ? (0, kx.b)(Bx, Hx.shrinkAt) : 0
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
            const Ex = this.entry(xx);
            this.set("teamEliminated", Ex), this.set("eliminations", [...this.get("eliminations"), Ex]);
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
    var mx = Hx(64214),
      Lx = Hx(64216),
      Ox = Hx(64218);

    function Wx(xx) {
      let {
        store: Ex,
        votes: Hx
      } = xx;
      const Kx = (0, Ax.g)(Ex, "lobby");
      if ("lobby" !== Kx.wire[0]) return null;
      const rx = Kx.wire;
      return (0, Qx.jsx)(mx.c, {
        status: (0, Qx.jsx)(ix, {
          wire: rx,
          startsAt: Kx.startsAt
        }),
        cards: rx[7].length > 0 && (0, Qx.jsx)(Ox.e, {
          maps: rx[7],
          myVoteWeight: rx[8],
          mapAdd: rx[9],
          votes: Hx,
          imageDir: "bedwars",
          className: "BedwarsVoteStrip",
          mutationLabel: xx => "" === xx ? null : xx
        })
      })
    }
    const ix = (0, Kx.memo)((function(xx) {
      let {
        wire: Ex,
        startsAt: Hx
      } = xx;
      const [, Kx, , rx, vx, Bx, ox] = Ex, {
        t: fx
      } = (0, Gx.J)();
      return (0, Qx.jsxs)(Lx.l, {
        waiting: "waiting" === Kx,
        startsAt: Hx,
        children: [Bx.length > 0 && (0, Qx.jsxs)("span", {
          className: "BedwarsLobbyTeams",
          children: [(0, Qx.jsx)("span", {
            className: "BedwarsLobbyPads",
            children: Bx.map((xx => {
              let [Ex, Hx, Kx] = xx;
              return (0, Qx.jsx)(Lx.d, {
                className: "BedwarsLobbyPad",
                label: ox === Ex ? (0, bx.k)(fx, Ex) : void 0,
                title: (0, bx.k)(fx, Ex),
                count: Hx,
                cap: Kx,
                mine: ox === Ex,
                style: (0, bx.m)(Ex)
              }, Ex)
            }))
          }), (0, Qx.jsx)(Lx.p, {
            onPad: "" !== ox
          })]
        }), 0 === Bx.length && (0, Qx.jsx)(Lx.h, {
          count: rx,
          max: vx
        })]
      })
    }));
    var zx = Hx(1766),
      Nx = Hx(40505),
      Cx = Hx(1475),
      sx = Hx(37679),
      xE = Hx(1319),
      EE = Hx(1124),
      HE = Hx(64224),
      KE = Hx(64226);
    const rE = {
      offsetVar: "--clientGameToastsOffset",
      gapRem: .6,
      find: xx => {
        const Ex = document.querySelector(sx.h);
        return Ex && (0, sx.u)(Ex, xx) ? Ex : null
      },
      watch: sx.h
    };
    var vE = Hx(64231);

    function BE(xx) {
      let {
        moments: Ex
      } = xx;
      const {
        t: Hx
      } = (0, Gx.J)(), {
        isTouchScreen: Kx
      } = (0, Px.j)(["isTouchScreen"]), {
        bedLost: rx,
        stamp: vx
      } = Ex;
      return (0, Qx.jsxs)(Qx.Fragment, {
        children: [null !== rx && (0, Qx.jsx)("div", {
          className: "BedwarsBedLostEdge"
        }, rx), null !== vx && (0, Qx.jsx)(vE.d, {
          place: Kx ? "BelowCrosshair" : "OverHotbar",
          children: (0, Qx.jsxs)("div", {
            className: "BedwarsFinalKillStamp",
            children: [(0, Qx.jsxs)("b", {
              className: "SmallTextBold",
              children: [(0, Qx.jsx)(Yx.c, {
                name: "skull"
              }), Hx(`${bx.f}finalKill`)]
            }), (0, Qx.jsx)("span", {
              className: "SmallTextBold",
              children: vx.victimName
            })]
          }, vx.id)
        })]
      })
    }

    function oE(xx) {
      let {
        myTeam: Ex
      } = xx;
      const {
        t: Hx
      } = (0, Gx.J)();
      return (0, Qx.jsxs)("div", {
        className: "BedwarsBedLostBanner",
        children: [(0, Qx.jsxs)("div", {
          className: "BedwarsBedLostTitle FullyFancyText",
          children: [(0, Qx.jsx)("span", {
            className: "BedwarsBedLostItem",
            children: (0, Qx.jsx)(Rx.e, {
              itemName: (0, bx.h)(Ex),
              amount: 0
            })
          }), Hx(`${bx.f}yourBedDestroyed`)]
        }), (0, Qx.jsx)("div", {
          className: "BedwarsBedLostSub SmallTextBold",
          children: Hx(`${bx.f}noMoreRespawns`)
        })]
      })
    }

    function fE(xx) {
      let {
        hud: Ex,
        wire: Hx,
        moments: rx,
        onToastsUnder: vx
      } = xx;
      const [Bx, ox] = (0, Kx.useState)(null), [fx, cx] = (0, Kx.useState)(null), {
        top: Tx
      } = (0, sx.B)(fx, Bx), {
        isTouchScreen: px
      } = (0, Px.j)(["isTouchScreen"]), hx = (0, EE.o)(xE.j) && px;
      (0, HE.b)(fx, Tx),
      function(xx, Ex, Hx) {
        (0, KE.d)(xx, Ex, rE, Hx && (xx => {
          Hx(null !== xx && (0, sx.v)(xx.part, xx.rect))
        }))
      }(fx, Tx, vx);
      const [, , , Zx, , jx, Yx, Sx] = Hx, dx = null !== rx.toast && (0, Qx.jsx)(PE, {
        toast: rx.toast
      }, `toast-${rx.toast.id}`), Gx = "scheduled" === Sx[0] && (0 === Yx.length || Ex.shrinkAt < Ex.scheduleAt[0]);
      return (0, Qx.jsxs)("div", {
        ref: ox,
        className: "BedwarsTopHud",
        style: null === Tx ? void 0 : {
          top: Tx
        },
        children: [(0, Qx.jsxs)("div", {
          ref: cx,
          className: "BedwarsTopStatus",
          children: [(0, Qx.jsx)("div", {
            className: "BedwarsTeamStrip",
            children: (0, bx.A)(jx, Zx).map((xx => (0, Qx.jsx)(cE, {
              team: xx,
              mine: xx[0] === Zx,
              flashing: rx.flashes.has(xx[0])
            }, xx[0])))
          }), (0, Qx.jsxs)("div", {
            className: "BedwarsPhaseRow",
            children: [Yx.length > 0 && !Gx && (0, Qx.jsx)(TE, {
              phase: Yx[0][0],
              endsAt: Ex.scheduleAt[0]
            }), "collapsing" === Sx[0] && (0, Qx.jsx)(pE, {
              endsAt: 0
            }), Gx && (0, Qx.jsx)(pE, {
              endsAt: Ex.shrinkAt
            })]
          }), hx && (0, Qx.jsxs)("div", {
            className: "BedwarsToastSlot",
            children: [(0, Qx.jsx)(PE, {
              toast: hE,
              sizer: !0
            }), dx]
          })]
        }), null !== rx.bedLost && (0, Qx.jsx)(oE, {
          myTeam: Zx
        }, `bed-${rx.bedLost}`), !hx && dx]
      })
    }

    function cE(xx) {
      let {
        team: Ex,
        mine: Hx,
        flashing: Kx
      } = xx;
      const {
        t: rx
      } = (0, Gx.J)(), {
        isTouchScreen: vx
      } = (0, Px.j)(["isTouchScreen"]), [Bx, ox, fx, Tx, px] = Ex, hx = "gone" !== ox;
      return (0, Qx.jsxs)("div", {
        className: cx()("BedwarsTeamChip", {
          Mine: Hx,
          Out: px,
          NoBed: !hx && !px,
          Flash: Kx
        }),
        style: (0, bx.m)(Bx),
        children: [px && (0, Qx.jsx)(Yx.c, {
          name: "xmark",
          className: "BedwarsTeamChipX"
        }), !px && hx && (0, Qx.jsx)("span", {
          className: "BedwarsTeamChipBed",
          children: (0, Qx.jsx)(Rx.e, {
            itemName: (0, bx.h)(Bx),
            amount: 0
          })
        }), !px && !hx && (0, Qx.jsx)("span", {
          className: "BedwarsTeamChipCount",
          children: fx
        }), !px && Tx > 1 && (0, Qx.jsx)("span", {
          className: "BedwarsTeamChipPips",
          children: Array.from({
            length: Tx
          }, ((xx, Ex) => (0, Qx.jsx)("i", {
            className: cx()({
              On: Ex < fx
            })
          }, Ex)))
        }), Hx && !vx && (0, Qx.jsx)("span", {
          className: "BedwarsYouTag",
          children: rx(`${bx.f}you`)
        })]
      })
    }

    function TE(xx) {
      let {
        phase: Ex,
        endsAt: Hx
      } = xx;
      const {
        t: Kx
      } = (0, Gx.J)(), rx = (0, tx.i)(Hx), vx = (0, bx.x)(Ex);
      return (0, Qx.jsxs)(Cx.b, {
        level: 3,
        surface: "hud",
        className: cx()("BedwarsPhaseChip SmallTextBold", {
          Red: "bedsGone" === Ex,
          Pulse: rx <= 10
        }),
        children: [null !== vx && (0, Qx.jsx)("span", {
          className: "BedwarsPhaseItem",
          children: (0, Qx.jsx)(Rx.e, {
            itemName: vx,
            amount: 0
          })
        }), null === vx && (0, Qx.jsx)(Yx.c, {
          name: "shield-halved",
          className: "BedwarsPhaseIcon"
        }), (0, Qx.jsx)("span", {
          children: (0, bx.i)(Kx, Ex)
        }), (0, Qx.jsx)("b", {
          children: (0, tx.d)(rx)
        })]
      })
    }

    function pE(xx) {
      let {
        endsAt: Ex
      } = xx;
      const {
        t: Hx
      } = (0, Gx.J)(), Kx = (0, tx.i)(Ex);
      return (0, Qx.jsxs)(Cx.b, {
        level: 3,
        surface: "hud",
        className: cx()("BedwarsPhaseChip Red SmallTextBold", {
          Pulse: 0 !== Ex && Kx <= 10
        }),
        children: [(0, Qx.jsx)(Yx.c, {
          name: "triangle-exclamation",
          className: "BedwarsPhaseIcon"
        }), (0, Qx.jsx)("span", {
          children: Hx(0 === Ex ? `${bx.f}arenaCollapsing` : `${bx.f}arenaCollapse`)
        }), 0 !== Ex && (0, Qx.jsx)("b", {
          children: (0, tx.d)(Kx)
        })]
      })
    }
    const hE = {
      id: 0,
      at: 0,
      accent: {
        tone: "Red"
      },
      iconItem: (0, bx.h)("Red"),
      title: "\xa0",
      sub: ""
    };

    function PE(xx) {
      let {
        toast: Ex,
        sizer: Hx = !1
      } = xx;
      const {
        accent: Kx,
        iconItem: rx,
        icon: vx = "arrow-up",
        title: Bx,
        sub: ox
      } = Ex, fx = "team" in Kx ? Kx.team : null;
      return (0, Qx.jsxs)("div", {
        className: cx()("BedwarsToast SmallTextBold", "tone" in Kx ? Kx.tone : "Team", {
          BedwarsToastSizer: Hx
        }),
        style: null === fx ? void 0 : (0, bx.m)(fx),
        "aria-hidden": Hx || void 0,
        children: [null !== rx && (0, Qx.jsx)("span", {
          className: "BedwarsToastItem",
          children: (0, Qx.jsx)(Rx.e, {
            itemName: rx,
            amount: 0
          })
        }), null === rx && (0, Qx.jsx)(Yx.c, {
          name: vx,
          className: "BedwarsToastIcon"
        }), (0, Qx.jsx)("span", {
          className: "BedwarsToastTitle",
          children: Bx
        }), "" !== ox && (0, Qx.jsx)("span", {
          className: "BedwarsToastSub",
          children: ox
        })]
      })
    }
    var ZE = Hx(4028),
      jE = Hx(40687),
      YE = Hx(64236);
    const SE = "BedwarsWalletAboveBars";
    let dE = 1;

    function GE() {
      const xx = (0, ZE.l)("currencyAmounts");
      return xx ? (0, Qx.jsx)(jE.g, {
        placement: "statBars",
        children: (0, Qx.jsx)(uE, {
          currencies: xx
        })
      }) : null
    }

    function uE(xx) {
      let {
        currencies: Ex
      } = xx;
      const [Hx, rx] = (0, Kx.useState)(null), [vx, Bx] = (0, Kx.useState)(null), ox = function(xx, Ex) {
        const [Hx, rx] = (0, Kx.useState)(!1);
        return (0, Kx.useLayoutEffect)((() => {
          const Hx = null === xx || void 0 === xx ? void 0 : xx.closest(".BottomScreenStatBarList");
          if (!xx || !Ex || !Hx) return;
          const Kx = () => {
            const Kx = Hx.getBoundingClientRect(),
              vx = Hx.querySelector(".BottomScreenStatBarWrapper"),
              Bx = Kx.left + Ex.getBoundingClientRect().width,
              ox = vx ? vx.getBoundingClientRect().left - 8 : Kx.right;
            rx(ox - Bx < xx.scrollWidth)
          };
          Kx();
          const vx = new ResizeObserver(Kx);
          vx.observe(Hx), vx.observe(xx), vx.observe(Ex);
          const Bx = new MutationObserver(Kx);
          return Bx.observe(Hx, {
            childList: !0
          }), () => {
            vx.disconnect(), Bx.disconnect()
          }
        }), [xx, Ex]), (0, Kx.useEffect)((() => (document.body.classList.toggle(SE, Hx), () => {
          document.body.classList.remove(SE)
        })), [Hx]), Hx
      }(Hx, vx), fx = function(xx) {
        const Ex = (0, jx.l)("inventory", bx.s),
          Hx = (0, Kx.useRef)(!1);
        null === Ex ? Hx.current = !1 : !Hx.current && (0, bx.v)(xx, Ex) && (Hx.current = !0);
        const rx = Hx.current ? Ex : null;
        return (0, Kx.useMemo)((() => (0, bx.B)(xx, rx)), [xx, rx])
      }(Ex), px = function(xx) {
        var Ex, Hx;
        const {
          openEverythingMenuName: rx
        } = (0, Px.j)(["openEverythingMenuName"]), vx = rx === Tx.l.SHOP, [Bx, ox] = (0, Kx.useState)([]), fx = (0, Kx.useRef)({}), cx = (0, Kx.useRef)({}), px = (0, Kx.useRef)(0);
        (0, Kx.useEffect)((() => {
          let Ex = !1;
          for (const Kx of bx.c) {
            const rx = xx[Kx],
              Bx = fx.current[Kx];
            var Hx;
            if (fx.current[Kx] = rx, void 0 !== Bx && rx > Bx && !vx) cx.current[Kx] = (null !== (Hx = cx.current[Kx]) && void 0 !== Hx ? Hx : 0) + rx - Bx, Ex = !0
          }
          Ex && (window.clearTimeout(px.current), px.current = window.setTimeout((() => {
            const xx = performance.now(),
              Ex = bx.c.flatMap((Ex => {
                var Hx;
                const Kx = null !== (Hx = cx.current[Ex]) && void 0 !== Hx ? Hx : 0;
                return Kx > 0 ? [{
                  id: dE++,
                  currency: Ex,
                  amount: Kx,
                  until: xx + 1200
                }] : []
              }));
            cx.current = {}, ox((Hx => [...Hx.filter((Ex => {
              let {
                until: Hx
              } = Ex;
              return Hx > xx
            })), ...Ex]))
          }), 600))
        }), [xx, vx]), (0, Kx.useEffect)((() => () => {
          window.clearTimeout(px.current)
        }), []);
        const hx = performance.now(),
          Zx = Bx.filter((xx => {
            let {
              until: Ex
            } = xx;
            return Ex > hx
          }));
        return (0, YE.b)(null !== (Ex = null === (Hx = Zx[0]) || void 0 === Hx ? void 0 : Hx.until) && void 0 !== Ex ? Ex : 0), Zx
      }((0, Kx.useMemo)((() => (0, bx.B)(Ex, null)), [Ex]));
      return (0, Qx.jsxs)(Qx.Fragment, {
        children: [(0, Qx.jsx)("span", {
          ref: Bx,
          className: "BedwarsWalletReach"
        }), (0, Qx.jsx)("div", {
          ref: rx,
          className: cx()("BedwarsWallet", {
            AboveBars: ox
          }),
          children: bx.c.map((xx => {
            const Ex = fx[xx];
            return (0, Qx.jsxs)(Cx.b, {
              level: 3,
              surface: "hud",
              className: cx()("BedwarsWalletChip", {
                Zero: 0 === Ex
              }),
              children: [(0, Qx.jsx)("span", {
                className: "BedwarsWalletIcon",
                children: (0, Qx.jsx)(Rx.e, {
                  itemName: xx,
                  amount: 0
                })
              }), (0, Qx.jsx)("span", {
                className: "BedwarsWalletAmount SmallTextBold",
                children: Ex
              }), px.filter((Ex => Ex.currency === xx)).map((xx => (0, Qx.jsx)("span", {
                className: "BedwarsWalletFloater SmallTextBold",
                children: `+${xx.amount}`
              }, xx.id)))]
            }, xx)
          }))
        })]
      })
    }
    var aE = Hx(40753),
      RE = Hx(64243);
    const tE = {
      shown: null,
      waiting: []
    };

    function AE(xx) {
      if (xx.length <= 4) return xx;
      const Ex = xx.reduce(((xx, Ex) => Ex.at < xx.at ? Ex : xx));
      return xx.filter((xx => xx !== Ex))
    }
    let bE = 1;

    function QE(xx, Ex) {
      var Hx, rx;
      const {
        t: vx
      } = (0, Gx.J)(), Bx = (0, ax.l)(), ox = (0, ax.i)(), [fx, cx] = (0, Kx.useState)(tE), Tx = (0, Kx.useRef)(0), px = (0, Kx.useRef)(0);
      (0, Kx.useEffect)((() => {
        if (Ex) return () => {
          px.current = performance.now()
        }
      }), [Ex]);
      const [, hx] = (0, Kx.useReducer)((xx => xx + 1), 0), [Px, Zx] = (0, Kx.useState)(new Map), [Yx, Sx] = (0, Kx.useState)(null), [dx, ux] = (0, Kx.useState)(null), Rx = (0, Kx.useRef)(null);
      Rx.current ??= nE(xx.get("hud"));
      const tx = xx => {
        const Ex = performance.now();
        cx((Hx => function(xx, Ex) {
          return {
            ...xx,
            waiting: AE([...xx.waiting, Ex])
          }
        }(Hx, {
          ...xx,
          id: bE++,
          at: Ex
        })))
      };
      (0, aE.c)((() => {
        const xx = performance.now(),
          Ex = Tx.current <= xx;
        Tx.current = xx + 4e3, Ex && hx()
      }));
      const Ax = xx => {
          Zx((Ex => new Map(Ex).set(xx, performance.now() + 1600)))
        },
        Qx = (0, Kx.useRef)(null);
      (0, jx.d)("localPlayerAliveSet", (Ex => {
        var Hx;
        if (!Ex) return void(Qx.current ??= performance.now());
        const Kx = xx.get("death"),
          rx = Qx.current;
        if (Qx.current = null, null === rx || !Kx || !(0, RE.c)(Kx.at, rx)) return;
        const [, ox, fx, px, hx, Px, , , Zx] = Kx.wire;
        if (Zx || "match" !== (null === (Hx = xx.get("hud").wire) || void 0 === Hx ? void 0 : Hx[0])) return;
        const jx = "player" === ox && "" !== fx,
          Yx = {
            id: bE++,
            at: performance.now(),
            accent: jx ? {
              team: hx
            } : {
              tone: "Red"
            },
            iconItem: jx && "" !== Px ? Px : null,
            icon: "skull",
            title: jx ? vx("respawnPage:killedBy", {
              name: Bx(px)
            }) : Dx(vx, ox),
            sub: jx ? Px : "" === px ? "" : vx(`${nx}lastHitBy`, {
              name: Bx(px)
            })
          };
        Tx.current = 0, cx((xx => function(xx, Ex) {
          return {
            shown: {
              toast: Ex,
              until: Ex.at + 3e3
            },
            waiting: xx.waiting
          }
        }(xx, Yx)))
      })), (0, zx.g)(Jx("bedDestroyed"), (xx => {
        if (!xx) return;
        const [, Ex, Hx, , Kx, , rx] = xx.wire;
        rx ? Sx({
          until: performance.now() + 2500,
          value: xx.seq
        }) : (Ax(Ex), "phase" !== Hx && tx({
          accent: {
            team: Ex
          },
          iconItem: (0, bx.h)(Ex),
          title: vx(`${bx.f}bedDestroyed`, {
            team: (0, bx.k)(vx, Ex)
          }),
          sub: "" === Kx ? "" : vx(`${bx.f}byPlayer`, {
            name: Bx(Kx)
          })
        }))
      })), (0, zx.g)(Jx("teamEliminated"), (Ex => {
        var Hx;
        const Kx = null === (Hx = xx.get("hud").wire) || void 0 === Hx ? void 0 : Hx[3];
        if (!Ex || Ex.wire[1] === Kx) return;
        const rx = Ex.wire[1];
        Ax(rx), tx({
          accent: {
            team: rx
          },
          iconItem: (0, bx.h)(rx),
          title: vx(`${bx.f}teamEliminated`, {
            team: (0, bx.k)(vx, rx)
          }),
          sub: ""
        })
      })), (0, zx.g)(Jx("finalKills"), (xx => {
        const Ex = xx.at(-1);
        Ex && Ex.wire[1] === ox && ux({
          until: performance.now() + 1800,
          value: {
            id: Ex.seq,
            victimName: Bx(Ex.wire[5])
          }
        })
      })), (0, zx.g)(Jx("upgrade"), (xx => {
        if (!xx) return;
        const [, Ex, Hx, Kx, rx] = xx.wire;
        if (Ex === ox) return;
        const fx = (0, bx.o)(vx, Kx, rx);
        tx({
          accent: {
            tone: "Cyan"
          },
          iconItem: null,
          title: "" === Ex ? vx(`${bx.f}upgradeFree`, {
            upgrade: fx
          }) : vx(`${bx.f}upgradeBought`, {
            name: Bx(Hx),
            upgrade: fx
          }),
          sub: ""
        })
      })), (0, zx.g)(Jx("hud"), (xx => {
        var Ex;
        const Hx = nE(xx),
          Kx = performance.now();
        if ("match" === (null === (Ex = xx.wire) || void 0 === Ex ? void 0 : Ex[0]))
          for (const [Bx, ox] of null !== (rx = Rx.current) && void 0 !== rx ? rx : []) {
            var rx;
            !Hx.has(Bx) && ox <= Kx + 2e3 && tx({
              accent: {
                tone: "bedsGone" === Bx ? "Red" : "Cyan"
              },
              iconItem: (0, bx.x)(Bx),
              title: (0, bx.i)(vx, Bx),
              sub: vx(`${bx.f}phaseReached_${Bx}`)
            })
          }
        Rx.current = Hx
      }));
      const wx = performance.now(),
        Fx = Tx.current > wx,
        Xx = Fx || Ex,
        {
          shown: qx
        } = fx,
        gx = null !== qx && qx.until > wx;
      (0, Kx.useEffect)((() => {
        const xx = performance.now();
        cx((Hx => function(xx, Ex, Hx) {
          const {
            shown: Kx,
            waiting: rx
          } = xx, vx = null !== Kx && Kx.until > Ex;
          if (Hx > Ex) return vx ? {
            shown: null,
            waiting: AE([Kx.toast, ...rx])
          } : xx;
          if (vx) return xx;
          const Bx = rx.filter((xx => {
            let {
              at: Kx
            } = xx;
            return Ex - Math.max(Kx, Hx) < 15e3
          }));
          if (0 === Bx.length) return null === Kx && 0 === rx.length ? xx : tE;
          const [ox, ...fx] = Bx;
          return {
            shown: {
              toast: ox,
              until: Ex + (fx.length > 0 ? 2e3 : 3e3)
            },
            waiting: fx
          }
        }(Hx, xx, Ex ? 1 / 0 : Math.max(Tx.current, px.current))))
      }), [fx, gx, Fx, Ex]);
      const Vx = new Map([...Px].filter((xx => {
          let [, Ex] = xx;
          return Ex > wx
        }))),
        Ix = [gx ? qx.until : 0, ...Vx.values(), null !== (Hx = null === Yx || void 0 === Yx ? void 0 : Yx.until) && void 0 !== Hx ? Hx : 0, null !== (rx = null === dx || void 0 === dx ? void 0 : dx.until) && void 0 !== rx ? rx : 0, Fx && fx.waiting.length > 0 ? Tx.current : 0].filter((xx => xx > wx));
      return (0, YE.b)(Ix.length > 0 ? Math.min(...Ix) : 0), {
        toast: gx && !Xx ? qx.toast : null,
        flashes: Vx,
        bedLost: Yx && Yx.until > wx ? Yx.value : null,
        stamp: dx && dx.until > wx ? dx.value : null
      }
    }

    function nE(xx) {
      var Ex, Hx;
      return new Map((null !== (Ex = null === (Hx = xx.wire) || void 0 === Hx ? void 0 : Hx[6]) && void 0 !== Ex ? Ex : []).map(((Ex, Hx) => {
        let [Kx] = Ex;
        return [Kx, xx.scheduleAt[Hx]]
      })))
    }

    function wE(xx) {
      let {
        store: Ex
      } = xx;
      const Hx = (0, Ax.g)(Ex, "hud"),
        rx = (0, ax.j)(),
        [vx, Bx] = (0, Kx.useState)(!1),
        ox = QE(Ex, vx),
        {
          t: fx
        } = (0, Gx.J)();
      ! function(xx, Ex) {
        (0, Kx.useEffect)((() => (0, Nx.r)({
          mark: (Hx, Kx) => function(xx, Ex, Hx, Kx) {
            const rx = null === Ex.victim.id ? (0, bx.z)(Ex.withItem) : null;
            if (null !== rx) return {
              tag: null,
              className: "BedwarsBedRow",
              victimName: Kx(`${bx.f}bedRow`, {
                team: (0, bx.k)(Kx, rx)
              })
            };
            const vx = Ex.killer.id !== Ex.victim.id && xx.get("leaderboard").some((xx => {
              let [Hx] = xx;
              return Hx === Ex.killer.id
            }));
            return xx.get("finalKills").some((xx => {
              let {
                at: Kx,
                wire: rx
              } = xx;
              return rx[4] === Ex.victim.id && (!vx || rx[1] === Ex.killer.id) && Math.abs(Kx - Hx) < 1e3
            })) ? {
              tag: Kx(`${bx.f}finalTag`),
              className: null,
              victimName: null
            } : null
          }(xx, Hx, Kx, Ex)
        })), [xx, Ex]), (0, zx.g)(Jx("finalKills"), Nx.l)
      }(Ex, fx);
      const cx = Hx.wire;
      if (!cx || "match" !== cx[0] || rx) return null;
      const Tx = cx[4];
      return (0, Qx.jsxs)("div", {
        className: "BedwarsHud",
        children: [(0, Qx.jsx)(fE, {
          hud: Hx,
          wire: cx,
          moments: ox,
          onToastsUnder: Bx
        }), !Tx && (0, Qx.jsxs)(Qx.Fragment, {
          children: [(0, Qx.jsx)(GE, {}), (0, Qx.jsx)(BE, {
            moments: ox
          })]
        })]
      })
    }
    var DE = Hx(64247),
      FE = Hx(37670),
      XE = Hx(64251);

    function qE(xx) {
      var Ex;
      let {
        store: Hx,
        state: Kx
      } = xx;
      const {
        t: rx
      } = (0, Gx.J)(), vx = (0, ax.l)(), Bx = (0, RE.f)((0, Ax.g)(Hx, "death"), Kx.alive), ox = (0, Ax.g)(Hx, "hud").wire, fx = Xx(Hx);
      (0, FE.f)(Kx.showing);
      const [, Tx = "other", px = "", hx = "", Px = "", Zx = "", jx = []] = null !== Bx && void 0 !== Bx ? Bx : [], Yx = "player" === Tx && "" !== px, Sx = null === ox || void 0 === ox || null === (Ex = ox[5].find((xx => {
        let [Ex] = xx;
        return Ex === ox[3]
      }))) || void 0 === Ex ? void 0 : Ex[1], dx = Yx && (0, Qx.jsxs)(Qx.Fragment, {
        children: [Zx && (0, Qx.jsxs)(Qx.Fragment, {
          children: [(0, Qx.jsx)("span", {
            className: "BedwarsDeathItem",
            children: (0, Qx.jsx)(Rx.e, {
              itemName: Zx,
              amount: 0
            })
          }), (0, Qx.jsx)("span", {
            children: Zx
          }), (0, Qx.jsx)("span", {
            children: "\xb7"
          })]
        }), (0, Qx.jsx)(gx, {
          team: Px
        }), (0, Qx.jsx)("span", {
          children: (0, bx.k)(rx, Px)
        })]
      }), ux = !Yx && "" !== hx && rx(`${nx}lastHitBy`, {
        name: vx(hx)
      });
      return (0, Qx.jsxs)("div", {
        className: "BedwarsDeathCard MatchDeathCard",
        style: Yx ? (0, bx.m)(Px) : void 0,
        children: [fx && (0, Qx.jsx)(Cx.b, {
          level: 2,
          surface: "panel",
          className: "BedwarsDeathResult",
          children: (0, Qx.jsx)(qx, {
            result: fx
          })
        }), (0, Qx.jsx)(XE.b, {
          killerId: Yx ? px : null,
          eyebrow: Yx && rx(`${nx}killedBy`),
          title: Yx ? vx(hx) : Dx(rx, Tx),
          detail: dx || ux,
          state: Kx
        }), (0, Qx.jsxs)("div", {
          className: "BedwarsDeathLife",
          children: [ox && Sx && (0, Qx.jsxs)(Cx.b, {
            as: "span",
            level: 2,
            surface: "card",
            className: cx()("BedwarsDeathChip SmallTextBold", "gone" === Sx ? "Bad" : "Good"),
            children: [(0, Qx.jsx)(gx, {
              team: ox[3],
              gone: "gone" === Sx
            }), rx("gone" === Sx ? `${nx}bedGoneLastLife` : `${nx}bedSafe`)]
          }), Bx && jx.map((xx => (0, Qx.jsx)(gE, {
            loss: xx
          }, xx[0]))), Bx && 0 === jx.length && (0, Qx.jsx)(Cx.b, {
            as: "span",
            level: 2,
            surface: "card",
            className: "BedwarsDeathChip SmallTextBold Dim",
            children: rx(`${nx}nothingLost`)
          })]
        }), (0, Qx.jsx)("div", {
          className: "BedwarsDeathStatus FullyFancyText",
          children: Kx.status
        })]
      })
    }

    function gE(xx) {
      let {
        loss: [Ex, Hx, Kx]
      } = xx;
      const {
        t: rx
      } = (0, Gx.J)();
      return (0, Qx.jsxs)(Cx.b, {
        as: "span",
        level: 2,
        surface: "card",
        className: "BedwarsDeathChip SmallTextBold",
        children: ["" !== Kx && (0, Qx.jsx)("span", {
          className: "BedwarsDeathItem",
          children: (0, Qx.jsx)(Rx.e, {
            itemName: `${Kx} ${Ex}`,
            amount: 0
          })
        }), rx(`${nx}tool_${Ex}`), ": ", (0, Qx.jsx)("s", {
          children: Hx
        }), "" !== Kx && ` \u2192 ${Kx}`]
      })
    }

    function VE(xx) {
      var Ex;
      let {
        store: Hx,
        actions: rx,
        showing: vx
      } = xx;
      const {
        t: Bx
      } = (0, Gx.J)(), ox = (0, Ax.g)(Hx, "hud").wire, fx = (0, Ax.g)(Hx, "eliminations"), cx = (0, Ax.g)(Hx, "leaderboard"), Tx = Xx(Hx), px = (0, ax.i)(), [hx, Px] = (0, Kx.useState)(null);
      (0, Kx.useLayoutEffect)((() => {
        const xx = null === hx || void 0 === hx ? void 0 : hx.parentElement;
        if (!hx || !xx) return;
        const Ex = () => {
          xx.style.setProperty("--bwCardWidth", `${hx.offsetWidth+1}px`);
          const Ex = [...xx.querySelectorAll(".RespawnActionLabel")].some((xx => xx.offsetHeight > 1.6 * parseFloat(getComputedStyle(xx).fontSize)));
          xx.classList.toggle("BedwarsEliminatedWrapped", Ex)
        };
        Ex();
        const Hx = new ResizeObserver(Ex);
        Hx.observe(hx), Hx.observe(xx);
        const Kx = xx.querySelector(".BedwarsEliminatedActions");
        return Kx && Hx.observe(Kx), () => {
          Hx.disconnect()
        }
      }), [hx]);
      const Zx = null !== ox && (null !== Tx || "match" === ox[0] && ox[4]) && "" !== ox[3];
      if ((0, FE.f)(vx && Zx), !ox || !Zx) return (0, Qx.jsx)(Qx.Fragment, {
        children: rx
      });
      const jx = ox[3],
        Sx = null === (Ex = fx.find((xx => xx.wire[1] === jx))) || void 0 === Ex ? void 0 : Ex.wire,
        dx = cx.find((xx => xx[0] === px));
      return (0, Qx.jsxs)("div", {
        className: "BedwarsEliminated",
        children: [(0, Qx.jsxs)(Cx.b, {
          level: 2,
          surface: "panel",
          ref: Px,
          className: "BedwarsEliminatedCard",
          children: [Tx && (0, Qx.jsx)(qx, {
            result: Tx
          }), !Tx && (0, Qx.jsxs)(Qx.Fragment, {
            children: [(0, Qx.jsxs)("div", {
              className: "BedwarsEliminatedTitle FullyFancyText",
              children: [(0, Qx.jsx)(Yx.c, {
                name: "skull"
              }), Bx(`${nx}eliminated`)]
            }), (0, Qx.jsxs)("div", {
              className: "BedwarsEliminatedPlace FullyFancyText",
              children: [Sx && (0, Qx.jsxs)(Qx.Fragment, {
                children: ["#", Sx[2], " ", (0, Qx.jsx)("span", {
                  children: Bx(`${nx}ofTeams`, {
                    teams: String(Sx[3])
                  })
                })]
              }), !Sx && (0, Qx.jsx)("span", {
                children: Bx(`${nx}teamPlaysOn`)
              })]
            })]
          }), dx && (0, Qx.jsxs)("div", {
            className: "BedwarsEliminatedStats",
            children: [(0, Qx.jsx)(ax.h, {
              surface: "card",
              value: String(dx[4]),
              label: Bx(`${nx}finalKills`)
            }), (0, Qx.jsx)(ax.h, {
              surface: "card",
              value: String(dx[5]),
              label: Bx(`${nx}bedsBroken`)
            }), (0, Qx.jsx)(ax.h, {
              surface: "card",
              value: String(dx[3]),
              label: Bx(`${nx}kills`)
            })]
          })]
        }), (0, Qx.jsx)("div", {
          className: "BedwarsEliminatedActions",
          children: rx
        })]
      })
    }
    var IE = Hx(2782),
      lE = Hx(37620),
      yE = Hx(6121),
      UE = Hx(40695),
      kE = Hx(37471),
      ME = Hx(6412),
      JE = Hx(64258);

    function eE(xx) {
      var Ex;
      let {
        store: Hx
      } = xx;
      const rx = (0, Ax.g)(Hx, "roundEnd"),
        [vx, , , Bx = ""] = null !== (Ex = (0, Ax.g)(Hx, "hud").wire) && void 0 !== Ex ? Ex : [],
        ox = (0, jx.m)("localPlayerAlive"),
        fx = (0, tx.i)(rx.lobbyAt),
        cx = (0, ax.j)(),
        [Tx, px] = (0, Kx.useState)(0),
        {
          isUiHidden: hx
        } = (0, Px.j)(["isUiHidden"]),
        Zx = !1 === (0, yE.j)(),
        Yx = "roundEnd" === rx.wire[0] && "ended" === vx && ox && fx > 0 && !cx && Tx !== rx.lobbyAt && !hx && Zx;
      return (0, FE.j)(Yx), (0, Qx.jsx)(kE.b, {
        showing: Yx,
        globallyUniqueKey: "BedwarsResults",
        children: "roundEnd" === rx.wire[0] && (0, Qx.jsx)(mE, {
          wire: rx.wire,
          myTeam: Bx,
          secondsLeft: fx,
          close: () => {
            px(rx.lobbyAt)
          }
        })
      })
    }

    function mE(xx) {
      let {
        wire: Ex,
        myTeam: Hx,
        secondsLeft: rx,
        close: vx
      } = xx;
      const {
        t: Bx
      } = (0, Gx.J)(), ox = (0, UE.c)(), fx = (0, lE.l)(), [Tx] = (0, Kx.useState)((() => performance.now())), px = (0, FE.h)(Tx), [, hx, , Px, Zx, jx, Sx, ux, Rx, tx] = Ex;
      return (0, Qx.jsx)(ME.b, {
        close: vx,
        togglePointerLock: !1,
        closeOnPressBackground: !1,
        className: "BedwarsResultsScreen MatchResultsScreen",
        children: (0, Qx.jsxs)("section", {
          className: cx()("BedwarsResults", "win" === hx ? "Won" : "Lost"),
          role: "dialog",
          "aria-modal": "true",
          "aria-labelledby": "bedwarsResultsTitle",
          children: [(0, Qx.jsxs)("header", {
            id: "bedwarsResultsTitle",
            className: "BedwarsResultsTop",
            children: [(0, Qx.jsx)(ax.f, {
              children: Fx(Bx, Ex)
            }), "spectated" !== hx && "" !== Px && (0, Qx.jsx)("div", {
              className: "BedwarsResultsWhy SmallTextBold",
              style: (0, bx.m)(Px),
              children: Bx(`${nx}teamWins`, {
                team: (0, bx.k)(Bx, Px)
              })
            })]
          }), (0, Qx.jsxs)("div", {
            className: "BedwarsResultsMid",
            children: [jx && (0, Qx.jsx)(LE, {
              mvp: jx
            }), "spectated" !== hx && (0, Qx.jsxs)("div", {
              className: "BedwarsResultsYou",
              children: [(0, Qx.jsx)(ax.h, {
                surface: "hud",
                value: String(ux),
                label: Bx(`${nx}finalKills`)
              }), (0, Qx.jsx)(ax.h, {
                surface: "hud",
                value: String(Rx),
                label: Bx(`${nx}bedsBroken`)
              }), (0, Qx.jsx)(ax.h, {
                surface: "hud",
                value: String(Sx),
                label: Bx(`${nx}kills`)
              })]
            }), Zx.length > 0 && (0, Qx.jsx)("ol", {
              className: "BedwarsResultsPlaces",
              children: Zx.map((xx => (0, Qx.jsx)(OE, {
                entry: xx,
                mine: xx[0] === Hx && "spectated" !== hx
              }, xx[0])))
            })]
          }), (0, Qx.jsxs)("div", {
            className: "BedwarsResultsActions",
            children: [(0, Qx.jsxs)(dx.W, {
              onClick: IE.f,
              disabled: !px,
              touchPressOn: "pointerup",
              children: [(0, Qx.jsx)(Yx.c, {
                name: "door-open"
              }), " ", Bx(`${nx}leave`)]
            }), (0, Qx.jsx)(dx.f, {
              onClick: vx,
              disabled: !px,
              touchPressOn: "pointerup",
              children: Bx("sessionBasedGame:stayInLobby")
            }), (0, Qx.jsxs)(dx.m, {
              className: "BedwarsResultsPlayAgain",
              onClick: ox,
              disabled: !px,
              padDefaultFocus: !0,
              touchPressOn: "pointerup",
              children: [(0, Qx.jsx)(JE.b, {
                secondsLeft: rx,
                totalSeconds: Math.round(tx / 1e3),
                done: !1
              }), Bx("respawnPage:playAgain")]
            })]
          }), null !== fx && (0, Qx.jsx)(lE.h, {
            offer: fx
          })]
        })
      })
    }

    function LE(xx) {
      let {
        mvp: [Ex, Hx, Kx, , , rx, vx]
      } = xx;
      const {
        t: Bx
      } = (0, Gx.J)(), ox = (0, ax.l)();
      return (0, Qx.jsxs)(Cx.b, {
        level: 3,
        surface: "panel",
        className: "BedwarsResultsMvp",
        style: (0, bx.m)(Kx),
        children: [(0, Qx.jsx)("span", {
          className: "BedwarsResultsCrown",
          children: (0, Qx.jsx)(Yx.c, {
            name: "crown"
          })
        }), (0, Qx.jsx)("div", {
          className: "BedwarsResultsMvpHead",
          children: (0, Qx.jsx)(ax.c, {
            playerId: Ex
          })
        }), (0, Qx.jsx)("div", {
          className: "BedwarsResultsMvpLabel SmallTextBold",
          children: Bx(`${nx}mvp`)
        }), (0, Qx.jsx)("div", {
          className: "BedwarsResultsMvpName SmallTextBold",
          children: ox(Hx)
        }), (0, Qx.jsx)("div", {
          className: "BedwarsResultsMvpStats SmallTextBold",
          children: Bx(`${nx}mvpStats`, {
            finalKills: String(rx),
            beds: String(vx)
          })
        })]
      })
    }

    function OE(xx) {
      let {
        entry: [Ex, Hx],
        mine: Kx
      } = xx;
      const {
        t: rx
      } = (0, Gx.J)();
      return (0, Qx.jsxs)("li", {
        className: cx()("BedwarsResultsPlace SmallTextBold", {
          Mine: Kx
        }),
        style: (0, bx.m)(Ex),
        children: [(0, Qx.jsxs)("span", {
          className: "BedwarsResultsPlaceNumber",
          children: ["#", Hx]
        }), (0, Qx.jsx)(gx, {
          team: Ex
        }), (0, Qx.jsx)("span", {
          className: "BedwarsResultsPlaceTeam",
          children: (0, bx.k)(rx, Ex)
        })]
      })
    }

    function WE(xx) {
      var Ex, Hx;
      let {
        store: rx
      } = xx;
      const Bx = "lobby" !== (null !== (Ex = null === (Hx = (0, Ax.g)(rx, "hud").wire) || void 0 === Hx ? void 0 : Hx[0]) && void 0 !== Ex ? Ex : "lobby");
      return (0, DE.c)(Bx), (0, Kx.useEffect)((() => {
        const xx = (0, vx.M)((xx => (0, Qx.jsx)(qE, {
            store: rx,
            state: xx
          })), {
            closesOnRespawn: !0
          }),
          Ex = (0, vx.E)(((xx, Ex) => (0, Qx.jsx)(VE, {
            store: rx,
            actions: xx,
            showing: Ex
          })));
        return () => {
          xx(), Ex()
        }
      }), [rx]), (0, Qx.jsx)(eE, {
        store: rx
      })
    }

    function iE(xx) {
      return (0, Qx.jsxs)(Qx.Fragment, {
        children: [(0, Qx.jsx)(wE, {
          ...xx
        }), (0, Qx.jsx)(WE, {
          ...xx
        }), (0, Qx.jsx)(Wx, {
          ...xx
        })]
      })
    }
    const zE = "BedwarsUi",
      NE = function(xx, Ex, Hx) {
        let fx;
        const cx = new ex;
        let Tx = null,
          px = null;
        return {
          plugins: {
            placeAgainstBeds: (0, Bx.e)()
          },
          onCreate: xx => {
            fx = xx, document.body.classList.add(zE), px = (0, ox.g)(fx), Tx = (0, vx.O)((0, Kx.createElement)(iE, {
              store: cx,
              votes: px
            }), {
              content: (0, Kx.createElement)(Vx, {
                store: cx,
                variation: Hx
              })
            })
          },
          onClose: () => {
            var xx, Ex;
            document.body.classList.remove(zE), null === (xx = Tx) || void 0 === xx || xx(), Tx = null, null === (Ex = px) || void 0 === Ex || Ex.dispose(), px = null
          },
          onReceivedMessageFromServer: (xx, Ex) => {
            if (cx.Lp(xx, Ex), xx === rx) {
              var Hx;
              const xx = cx.get("lobby").wire;
              null === (Hx = px) || void 0 === Hx || Hx.onCards("lobby" === xx[0] ? xx[7] : [])
            }
          },
          onPlayerAltAction: (xx, Ex, Hx, Kx, rx, vx) => {
            ((xx, Ex) => {
              if (!Ex || "Mesh" !== fx.getEntityType(Ex)) return;
              const Hx = fx.getEntityName(Ex);
              "Upgrades" === Hx ? fx.openShop(xx, !1, "Upgrades") : "Items" === Hx && fx.openShop(xx, !1, "Recommended")
            })(xx, vx)
          }
        }
      }
  },
  37534: (xx, Ex, Hx) => {
    Hx.d(Ex, {
      A: () => Tx,
      B: () => Sx,
      c: () => vx,
      f: () => rx,
      h: () => ox,
      i: () => px,
      k: () => cx,
      m: () => Bx,
      o: () => Zx,
      s: () => jx,
      v: () => dx,
      x: () => hx,
      z: () => fx
    });
    var Kx = Hx(468);
    const rx = "bedwarsHud:",
      vx = ["Coal", "Iron Bar", "Diamond", "Moonstone"];

    function Bx(xx) {
      if ("" !== xx) return {
        "--team": (0, Kx.U)(xx),
        "--teamText": (0, Kx.V)(xx)
      }
    }

    function ox(xx) {
      return `${(0,Kx.R)(xx)} Bed`
    }

    function fx(xx) {
      const Ex = /^_?(\w+) Bed$/.exec(xx);
      return Ex ? (0, Kx.J)(Ex[1]) : null
    }

    function cx(xx, Ex) {
      return xx(`${rx}team_${Ex}`)
    }

    function Tx(xx, Ex) {
      return [...xx.filter((xx => {
        let [Hx] = xx;
        return Hx === Ex
      })), ...xx.filter((xx => {
        let [Hx] = xx;
        return Hx !== Ex
      }))]
    }

    function px(xx, Ex) {
      return xx(`${rx}phase_${Ex}`)
    }

    function hx(xx) {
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
    const Px = new Set(["armour", "damage", "generator"]);

    function Zx(xx, Ex, Hx) {
      return Px.has(Ex) ? xx(`${rx}upgrade_${Ex}`, {
        level: (0, Kx.K)(Hx)
      }) : xx("alarm" === Ex && Hx >= 2 ? `${rx}upgrade_recallAlarm` : `${rx}upgrade_${Ex}`)
    }

    function jx(xx) {
      return xx.chest ? null : vx.map((Ex => {
        let Hx = 0;
        for (const rx of xx.player) {
          var Kx;
          if ((null === rx || void 0 === rx ? void 0 : rx.name) === Ex) Hx += null !== (Kx = rx.amount) && void 0 !== Kx ? Kx : 1
        }
        return Hx
      })).join(",")
    }

    function Yx(xx) {
      return xx.split(",").map(Number)
    }

    function Sx(xx, Ex) {
      const Hx = null === Ex ? void 0 : Yx(Ex);
      return Object.fromEntries(vx.map(((Ex, Kx) => {
        var rx;
        const vx = xx[Ex],
          Bx = null !== (rx = null === vx || void 0 === vx ? void 0 : vx.amount) && void 0 !== rx ? rx : 0,
          ox = null === vx || void 0 === vx ? void 0 : vx.inventoryAmount;
        return [Ex, Hx && void 0 !== ox ? Math.max(0, Bx + Hx[Kx] - ox) : Bx]
      })))
    }

    function dx(xx, Ex) {
      const Hx = Yx(Ex);
      return vx.every(((Ex, Kx) => {
        var rx;
        return (null === (rx = xx[Ex]) || void 0 === rx ? void 0 : rx.inventoryAmount) === Hx[Kx]
      }))
    }
  },
  64172: (xx, Ex, Hx) => {
    Hx.d(Ex, {
      e: () => ox
    });
    var Kx = Hx(468),
      rx = Hx(40937),
      vx = Hx(42675);
    const Bx = ["Leaf Bed", "_Leaf Bed Head", ...Kx.Uc.flatMap((xx => [`${xx} Bed`, `_${xx} Bed Head`, `${xx} Strongbed`, `_${xx} Strongbed Head`]))];

    function ox() {
      let xx;
      return {
        onCreate(Ex) {
          xx = Ex
        },
        altVetoBlocks: Bx,
        onPlayerAttemptAltAction(Ex, Hx, Kx, Bx, ox, fx) {
          var cx;
          if ((0, rx.d)(xx.getMetaInfo(ox).rootName) && !xx.isEntityInteractable(fx) && (0, vx.e)(null === (cx = xx.Tm(Ex)) || void 0 === cx ? void 0 : cx.typeObj.type)) return "preventAction"
        }
      }
    }
  },
  40937: (xx, Ex, Hx) => {
    function Kx(xx) {
      return xx.includes("Leaf Bed")
    }

    function rx(xx) {
      return / Bed(?: Head)?(?:\||$)/.test(xx) && !Kx(xx)
    }

    function vx(xx) {
      return xx.includes(" Strongbed")
    }

    function Bx(xx) {
      return Kx(xx) || rx(xx) || vx(xx)
    }
    Hx.d(Ex, {
      d: () => Bx,
      h: () => Kx,
      k: () => vx,
      n: () => rx
    })
  }
};
Object.freeze(modules);
for (const xx in modules) Object.freeze(modules[xx]);