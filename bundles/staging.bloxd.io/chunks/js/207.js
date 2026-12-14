export const id = 207;
export const ids = [207];
export const modules = {
  41554: (pp, op, gp) => {
    gp.d(op, {
      d: () => Op
    });
    var Zp = gp(11669),
      Tp = gp(2670),
      zp = gp(1946);

    function Op(pp) {
      (0, Tp.d)("shotDamageToShow", pp);
      const op = (0, Zp.f)(pp);
      (0, zp.f)("yourAttackHit", op), (0, zp.f)("localGunHitmarker", pp), (0, zp.f)("damagedByOtherPlayer", op)
    }
  },
  41496: (pp, op, gp) => {
    gp.d(op, {
      d: () => ap
    });
    var Zp = gp(127),
      Tp = gp(18),
      zp = gp(2670),
      Op = gp(1803),
      Dp = gp(2023);

    function ap() {
      const pp = (0, Dp.useNavigatePreserveSearch)(),
        {
          gameNameWithVariation: op,
          review: gp
        } = (0, zp.i)("connectedGame");
      return () => {
        gp ? (0, Dp.navigateToHomePage)() : (0, Op.mb)((() => {
          (0, Tp.j)("inGameReplay"), pp((0, Zp.c)(op))
        }), "video_start")
      }
    }
  },
  43589: (pp, op, gp) => {
    function Zp(pp) {
      return "CubeBlock" === pp || "SlabBlock" === pp || "StairsBlock" === pp
    }

    function Tp(pp) {
      return Zp(pp) || "TwoDBlock" === pp
    }
    gp.d(op, {
      b: () => Zp,
      f: () => Tp
    })
  },
  11817: (pp, op, gp) => {
    gp.d(op, {
      e: () => ap
    });
    var Zp = gp(18),
      Tp = gp(2970),
      zp = gp(1840),
      Op = gp(1894),
      Dp = gp(6407);
    const ap = async () => {
      if ((0, Op.j)()) {
        if (!0 !== await zp.NotificationProvider.showPromptPopup({
            title: "controller:menusLeaveGameTitle",
            confirmText: "controller:menusLeaveGameLeave",
            cancelText: "controller:menusLeaveGameStay",
            destructive: !0
          }).getResult() || "inGame" !== Zp.b.get("gameState")) return
      }
      const pp = await (0, Dp.e)();
      "stay" !== pp && "inGame" === Zp.b.get("gameState") && ("save" === pp && (0, Dp.i)(), (0, Tp.g)())
    }
  },
  65339: (pp, op, gp) => {
    gp.d(op, {
      b: () => Zg
    });
    var Zp = gp(64);
    const Tp = "bedwarsLobby";
    var zp = gp(4273),
      Op = gp(65341),
      Dp = gp(1396),
      ap = gp.n(Dp),
      Bp = gp(432),
      Ip = gp(421),
      lp = gp(756),
      bp = gp(1401),
      jp = gp(11817),
      qp = gp(2670),
      Cp = gp(1875),
      ip = gp(2552),
      Up = gp(1954),
      rp = gp(1521),
      dp = gp(65349),
      Vp = gp(65353),
      vp = gp(2759),
      Sp = gp(41516),
      Rp = gp(65362),
      Fp = gp(38286),
      Ap = gp(1620);
    const yp = "bedwarsOverlays:",
      sp = {
        void: `${yp}diedVoid`,
        fall: `${yp}diedFall`,
        mob: `${yp}diedMob`,
        other: "respawnPage:youDied"
      };

    function Jp(pp, op) {
      return pp(sp["player" === op ? "other" : op])
    }

    function Lp(pp, op) {
      const [, gp, Zp, Tp, zp] = op;
      return "spectated" === gp ? "" === Tp ? pp(`${yp}matchOver`) : pp(`${yp}teamWins`, {
        team: (0, Fp.j)(pp, Tp)
      }) : "win" === gp ? pp(`${yp}victory`) : 0 === Zp || zp.length <= 2 ? pp(`${yp}defeat`) : pp(`${yp}placeTitle`, {
        place: String(Zp)
      })
    }

    function kp(pp) {
      var op;
      const gp = null === (op = (0, Rp.e)(pp, "hud").wire) || void 0 === op ? void 0 : op[0],
        {
          wire: Zp,
          lobbyAt: Tp
        } = (0, Rp.e)(pp, "roundEnd"),
        zp = (0, Sp.i)(Tp) > 0;
      return "ended" === gp && "roundEnd" === Zp[0] && "spectated" !== Zp[1] && zp ? Zp : null
    }

    function Mp(pp) {
      let {
        result: op
      } = pp;
      const {
        t: gp
      } = (0, rp.D)(), Zp = op[3];
      return (0, Ap.jsxs)("div", {
        className: ap()("BedwarsResultHeading", {
          Won: "win" === op[1]
        }),
        children: [(0, Ap.jsx)("div", {
          className: "BedwarsResultHeadingTitle FullyFancyText",
          children: Lp(gp, op)
        }), "" !== Zp && (0, Ap.jsx)("div", {
          className: "BedwarsResultHeadingWinner SmallTextBold",
          style: (0, Fp.m)(Zp),
          children: gp(`${yp}teamWins`, {
            team: (0, Fp.j)(gp, Zp)
          })
        })]
      })
    }

    function np(pp) {
      let {
        team: op,
        gone: gp = !1
      } = pp;
      return (0, Ap.jsx)("span", {
        className: ap()("BedwarsBedIcon", {
          Gone: gp
        }),
        children: (0, Ap.jsx)(vp.b, {
          itemName: (0, Fp.f)(op),
          amount: 0
        })
      })
    }

    function Xp(pp) {
      var op;
      let {
        store: gp,
        titleKey: Zp
      } = pp;
      const {
        t: Tp
      } = (0, rp.D)(), Op = (0, Rp.e)(gp, "leaderboard"), Dp = (0, Rp.e)(gp, "spectators"), Ip = (0, Vp.n)(), [, lp = "", qp = "", ip = "", , vp = []] = null !== (op = (0, Rp.e)(gp, "hud").wire) && void 0 !== op ? op : [], Sp = vp.filter((pp => pp[3] > 0)), sp = (0, Fp.A)(Sp, ip);
      return (0, Ap.jsx)(dp.j, {
        titleId: "bedwarsBoardTitle",
        title: Tp(`${yp}${Zp}`),
        className: ap()("BedwarsBoard", {
          BedwarsBoardCols3: Wp(vp.length)
        }),
        leading: (0, Ap.jsxs)(Up.T, {
          className: "BedwarsBoardLeave",
          onClick: () => {
            (0, jp.e)()
          },
          children: [(0, Ap.jsx)(Cp.e, {
            name: "arrow-left"
          }), " ", Tp(`${yp}leave`)]
        }),
        meta: (0, Ap.jsxs)(Ap.Fragment, {
          children: [lp && (0, Ap.jsx)("span", {
            children: lp
          }), qp && (0, Ap.jsx)("span", {
            className: "BedwarsBoardMutation",
            children: qp
          })]
        }),
        footer: (0, Ap.jsxs)(Ap.Fragment, {
          children: [(0, Ap.jsx)("span", {
            className: "BedwarsBoardWatching",
            children: Dp.length > 0 && (0, Ap.jsxs)(Ap.Fragment, {
              children: [(0, Ap.jsx)(Cp.e, {
                name: "eye"
              }), " ", Tp(`${yp}watching`, {
                count: Dp.length
              }), " ", (0, Ap.jsx)("span", {
                className: "BedwarsBoardWatchingNames",
                children: Dp.map(Ip).join(", ")
              })]
            })
          }), (0, Ap.jsx)(Up.d, {
            onClick: () => {
              (0, zp.l)(), bp.b.openPage(Bp.t.LOBBY_LEADERBOARD)
            },
            children: Tp(`${yp}lobbyAndPlayers`)
          })]
        }),
        children: sp.map((pp => (0, Ap.jsx)(mp, {
          team: pp,
          mine: pp[0] === ip,
          rows: Op.filter((op => op[2] === pp[0]))
        }, pp[0])))
      })
    }

    function mp(pp) {
      let {
        team: [op, gp, Zp, , Tp],
        mine: zp,
        rows: Op
      } = pp;
      const {
        t: Dp
      } = (0, rp.D)(), Bp = (0, Vp.n)(), Ip = (0, Vp.j)(), lp = (0, qp.i)("lobbyLeaderboardRows"), bp = (0, qp.i)("players"), jp = [{
        key: "name",
        header: (0, Ap.jsxs)("span", {
          className: "MatchBoardTeam",
          children: [(0, Ap.jsxs)("span", {
            className: "BedwarsBoardTeamName",
            children: [(0, Ap.jsx)(np, {
              team: op,
              gone: "gone" === gp
            }), (0, Fp.j)(Dp, op), zp && (0, Ap.jsxs)("span", {
              className: "MatchBoardYou",
              children: [" \xb7 ", Dp(`${yp}you`)]
            })]
          }), (0, Ap.jsxs)("span", {
            className: "BedwarsBoardBed",
            children: ["gone" !== gp && (0, Ap.jsxs)(Ap.Fragment, {
              children: [(0, Ap.jsx)(Cp.e, {
                name: "check"
              }), " ", Dp(`${yp}bed`)]
            }), "gone" === gp && !Tp && Dp(`${yp}alive`, {
              players: String(Zp)
            }), "gone" === gp && Tp && Dp(`${yp}out`)]
          })]
        })
      }, {
        key: "kills",
        header: (0, Ap.jsx)("abbr", {
          title: Dp(`${yp}kills`),
          children: Dp(`${yp}killsShort`)
        })
      }, {
        key: "finalKills",
        header: (0, Ap.jsx)("abbr", {
          title: Dp(`${yp}finalKills`),
          children: Dp(`${yp}finalKillsShort`)
        })
      }, {
        key: "beds",
        header: (0, Ap.jsx)("abbr", {
          title: Dp(`${yp}bedsBroken`),
          children: Dp(`${yp}bedsShort`)
        })
      }];
      return (0, Ap.jsx)(dp.h, {
        card: !0,
        className: ap()("BedwarsBoardCard", {
          Mine: zp
        }),
        columns: jp,
        teamStyle: (0, Fp.m)(op),
        rows: Op,
        getRowKey: pp => pp[0],
        renderRow: pp => {
          let [op, gp, , Zp, Tp, zp, Op] = pp;
          return (0, Ap.jsx)(dp.e, {
            playerId: op,
            name: cp(bp.byId[op], Bp(gp)),
            mine: op === Ip,
            dead: "alive" !== Op,
            note: Gp(lp[op]),
            values: [Zp, Tp, zp]
          })
        }
      })
    }

    function Wp(pp) {
      return 3 === pp || 5 === pp || 6 === pp
    }

    function cp(pp, op) {
      var gp;
      if ((null === pp || void 0 === pp ? void 0 : pp.name) !== op) return op;
      const Zp = null === (gp = pp.cosmetics) || void 0 === gp ? void 0 : gp.nameColour;
      return (0, Ap.jsx)(ip.d, {
        text: (0, Ip.m)(pp.ranks, op, Zp === lp.c ? void 0 : Zp)
      })
    }

    function Gp(pp) {
      var op, gp;
      const Zp = null === pp || void 0 === pp || null === (op = pp.values) || void 0 === op ? void 0 : op.rank,
        Tp = null === pp || void 0 === pp || null === (gp = pp.values) || void 0 === gp ? void 0 : gp.mmrDisplay;
      return void 0 === Zp || void 0 === Tp ? null : (0, Ap.jsxs)(Ap.Fragment, {
        children: [(0, Ap.jsx)(ip.d, {
          text: Zp
        }), " \xb7 ", (0, Ap.jsx)(ip.d, {
          text: Tp
        })]
      })
    }
    var wp = gp(65367);
    const Pp = ["bedDestroyed", "teamEliminated", "upgrade", "alarm", "death"];

    function Hp(pp) {
      return `bedwars:${pp}`
    }
    class Yp extends Rp.d {
      constructor() {
        super(Hp, {
          hud: {
            wire: null,
            scheduleAt: [],
            shrinkAt: 0,
            matchEventAt: 0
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
      yl(pp, op) {
        switch (pp) {
          case "bedwarsHud":
            return this.receiveHud(op), !0;
          case Tp: {
            const pp = op;
            return this.set("lobby", {
              wire: pp,
              startsAt: "lobby" === pp[0] ? (0, wp.c)(pp[2], this.get("lobby").startsAt) : 0
            }), !0
          }
          case "bedwarsRoundEnd": {
            const pp = op;
            return this.set("roundEnd", {
              wire: pp,
              lobbyAt: "roundEnd" === pp[0] ? performance.now() + pp[9] : 0
            }), !0
          }
          case "bedwarsLeaderboard": {
            const [pp, gp] = op;
            return this.set("leaderboard", pp), this.set("spectators", gp), !0
          }
          case "bedwarsEvent":
            return this.receiveEvent(op), !0;
          default:
            return !1
        }
      }
      receiveHud(pp) {
        var op, gp;
        const Zp = this.get("hud"),
          Tp = (null === (op = Zp.wire) || void 0 === op ? void 0 : op[0]) === pp[0];
        if (Zp.wire && !Tp && "lobby" === pp[0]) {
          for (const pp of Pp) this.set(pp, null);
          this.set("eliminations", [])
        }
        const zp = new Map(Tp && Zp.wire ? Zp.wire[6].map(((pp, op) => {
            let [gp] = pp;
            return [gp, Zp.scheduleAt[op]]
          })) : []),
          [Op, Dp] = pp[7],
          ap = pp[8],
          Bp = Tp ? null === (gp = Zp.wire) || void 0 === gp ? void 0 : gp[8] : null,
          Ip = null !== ap && (null === Bp || void 0 === Bp ? void 0 : Bp[0]) === ap[0] && Bp[1] === ap[1];
        this.set("hud", {
          wire: pp,
          scheduleAt: pp[6].map((pp => {
            var op;
            let [gp, Zp] = pp;
            return (0, wp.c)(Zp, null !== (op = zp.get(gp)) && void 0 !== op ? op : 0)
          })),
          shrinkAt: "scheduled" === Op ? (0, wp.c)(Dp, Zp.shrinkAt) : 0,
          matchEventAt: null === ap ? 0 : (0, wp.c)(ap[2], Ip ? Zp.matchEventAt : 0)
        })
      }
      receiveEvent(pp) {
        switch (pp[0]) {
          case "finalKill":
            this.set("finalKills", [...this.get("finalKills").slice(-11), this.entry(pp)]);
            break;
          case "bedDestroyed":
            this.set("bedDestroyed", this.entry(pp));
            break;
          case "teamEliminated": {
            const op = this.entry(pp);
            this.set("teamEliminated", op), this.set("eliminations", [...this.get("eliminations"), op]);
            break
          }
          case "upgrade":
            this.set("upgrade", this.entry(pp));
            break;
          case "alarm":
            this.set("alarm", this.entry(pp));
            break;
          case "death":
            this.set("death", this.entry(pp))
        }
      }
    }
    var xp = gp(65375),
      Qp = gp(65379),
      Ep = gp(65383);

    function hp(pp) {
      let {
        store: op,
        votes: gp,
        mode: Zp
      } = pp;
      const Tp = (0, Rp.e)(op, "lobby");
      if ("lobby" !== Tp.wire[0]) return null;
      const zp = Tp.wire;
      return (0, Ap.jsx)(xp.c, {
        status: (0, Ap.jsx)(tp, {
          wire: zp,
          startsAt: Tp.startsAt
        }),
        cards: zp[7].length > 0 && (0, Ap.jsx)(Ep.c, {
          maps: zp[7],
          myVoteWeight: zp[8],
          mapAdd: zp[9],
          votes: gp,
          imageDir: Zp.mapImageDir,
          className: "BedwarsVoteStrip",
          mutationLabel: pp => "" === pp ? null : pp
        })
      })
    }
    const tp = (0, Zp.memo)((function(pp) {
      let {
        wire: op,
        startsAt: gp
      } = pp;
      const [, Zp, , Tp, zp, Op, Dp] = op, {
        t: ap
      } = (0, rp.D)();
      return (0, Ap.jsxs)(Qp.i, {
        waiting: "waiting" === Zp,
        startsAt: gp,
        children: [Op.length > 0 && (0, Ap.jsxs)("span", {
          className: "BedwarsLobbyTeams",
          children: [(0, Ap.jsx)("span", {
            className: "BedwarsLobbyPads",
            children: Op.map((pp => {
              let [op, gp, Zp] = pp;
              return (0, Ap.jsx)(Qp.d, {
                className: "BedwarsLobbyPad",
                label: Dp === op ? (0, Fp.j)(ap, op) : void 0,
                title: (0, Fp.j)(ap, op),
                count: gp,
                cap: Zp,
                mine: Dp === op,
                style: (0, Fp.m)(op)
              }, op)
            }))
          }), (0, Ap.jsx)(Qp.k, {
            onPad: "" !== Dp
          })]
        }), 0 === Op.length && (0, Ap.jsx)(Qp.g, {
          count: Tp,
          max: zp
        })]
      })
    }));
    var ep = gp(1946),
      fp = gp(41290),
      Kp = gp(18),
      Np = gp(2740),
      po = gp(1607),
      oo = gp(38592),
      go = gp(1432),
      Zo = gp(1205),
      To = gp(65385),
      zo = gp(65391);
    const Oo = {
      offsetVar: "--clientGameToastsOffset",
      gapRem: .6,
      find: pp => {
        const op = document.querySelector(oo.j);
        return op && (0, oo.z)(op, pp) ? op : null
      },
      watch: oo.j
    };
    var Do = gp(65396);

    function ao(pp) {
      let {
        moments: op
      } = pp;
      const {
        t: gp
      } = (0, rp.D)(), {
        isTouchScreen: Zp
      } = (0, Kp.m)(["isTouchScreen"]), {
        bedLost: Tp,
        stamp: zp
      } = op;
      return (0, Ap.jsxs)(Ap.Fragment, {
        children: [null !== Tp && (0, Ap.jsx)("div", {
          className: "BedwarsBedLostEdge"
        }, Tp), null !== zp && (0, Ap.jsx)(Do.d, {
          place: Zp ? "BelowCrosshair" : "OverHotbar",
          children: (0, Ap.jsxs)("div", {
            className: "BedwarsFinalKillStamp",
            children: [(0, Ap.jsxs)("b", {
              className: "SmallTextBold",
              children: [(0, Ap.jsx)(Cp.e, {
                name: "skull"
              }), gp(`${Fp.d}finalKill`)]
            }), (0, Ap.jsx)("span", {
              className: "SmallTextBold",
              children: zp.victimName
            })]
          }, zp.id)
        })]
      })
    }

    function Bo(pp) {
      let {
        myTeam: op
      } = pp;
      const {
        t: gp
      } = (0, rp.D)();
      return (0, Ap.jsxs)("div", {
        className: "BedwarsBedLostBanner",
        children: [(0, Ap.jsxs)("div", {
          className: "BedwarsBedLostTitle FullyFancyText",
          children: [(0, Ap.jsx)("span", {
            className: "BedwarsBedLostItem",
            children: (0, Ap.jsx)(vp.b, {
              itemName: (0, Fp.f)(op),
              amount: 0
            })
          }), gp(`${Fp.d}yourBedDestroyed`)]
        }), (0, Ap.jsx)("div", {
          className: "BedwarsBedLostSub SmallTextBold",
          children: gp(`${Fp.d}noMoreRespawns`)
        })]
      })
    }

    function Io(pp) {
      let {
        hud: op,
        wire: gp,
        moments: Tp,
        matchEvents: zp,
        onToastsUnder: Op
      } = pp;
      const [Dp, Bp] = (0, Zp.useState)(null), [Ip, lp] = (0, Zp.useState)(null), {
        top: bp
      } = (0, oo.I)(Ip, Dp), {
        isTouchScreen: jp
      } = (0, Kp.m)(["isTouchScreen"]), qp = (0, Zo.p)(go.g) && jp;
      (0, To.d)(Ip, bp),
      function(pp, op, gp) {
        (0, zo.d)(pp, op, Oo, gp && (pp => {
          gp(null !== pp && (0, oo.D)(pp.part, pp.rect))
        }))
      }(Ip, bp, Op);
      const [, , , Cp, , ip, Up, rp, dp] = gp, Vp = null !== Tp.toast && (0, Ap.jsx)(Uo, {
        toast: Tp.toast
      }, `toast-${Tp.toast.id}`), vp = "scheduled" === rp[0] && (0 === Up.length || op.shrinkAt < op.scheduleAt[0]);
      return (0, Ap.jsxs)("div", {
        ref: Bp,
        className: "BedwarsTopHud",
        style: null === bp ? void 0 : {
          top: bp
        },
        children: [(0, Ap.jsxs)("div", {
          ref: lp,
          className: "BedwarsTopStatus",
          children: [(0, Ap.jsx)("div", {
            className: "BedwarsTeamStrip",
            children: (0, Fp.A)(ip, Cp).map((pp => (0, Ap.jsx)(bo, {
              team: pp,
              mine: pp[0] === Cp,
              flashing: Tp.flashes.has(pp[0])
            }, pp[0])))
          }), (0, Ap.jsxs)("div", {
            className: ap()("BedwarsPhaseRow", {
              Events: zp
            }),
            children: [Up.length > 0 && !vp && (0, Ap.jsx)(jo, {
              phase: Up[0][0],
              endsAt: op.scheduleAt[0]
            }), "collapsing" === rp[0] && (0, Ap.jsx)(Co, {
              endsAt: 0
            }), vp && (0, Ap.jsx)(Co, {
              endsAt: op.shrinkAt
            }), null !== dp && (0, Ap.jsx)(qo, {
              matchEvent: dp,
              endsAt: op.matchEventAt
            })]
          }), qp && (0, Ap.jsxs)("div", {
            className: "BedwarsToastSlot",
            children: [(0, Ap.jsx)(Uo, {
              toast: io,
              sizer: !0
            }), Vp]
          })]
        }), null !== Tp.bedLost && (0, Ap.jsx)(Bo, {
          myTeam: Cp
        }, `bed-${Tp.bedLost}`), !qp && Vp]
      })
    }

    function bo(pp) {
      let {
        team: op,
        mine: gp,
        flashing: Zp
      } = pp;
      const {
        t: Tp
      } = (0, rp.D)(), {
        isTouchScreen: zp
      } = (0, Kp.m)(["isTouchScreen"]), [Op, Dp, Bp, Ip, lp] = op, bp = "gone" !== Dp;
      return (0, Ap.jsxs)("div", {
        className: ap()("BedwarsTeamChip", {
          Mine: gp,
          Out: lp,
          NoBed: !bp && !lp,
          Flash: Zp
        }),
        style: (0, Fp.m)(Op),
        children: [lp && (0, Ap.jsx)(Cp.e, {
          name: "xmark",
          className: "BedwarsTeamChipX"
        }), !lp && bp && (0, Ap.jsx)("span", {
          className: "BedwarsTeamChipBed",
          children: (0, Ap.jsx)(vp.b, {
            itemName: (0, Fp.f)(Op),
            amount: 0
          })
        }), !lp && !bp && (0, Ap.jsx)("span", {
          className: "BedwarsTeamChipCount",
          children: Bp
        }), !lp && Ip > 1 && (0, Ap.jsx)("span", {
          className: "BedwarsTeamChipPips",
          children: Array.from({
            length: Ip
          }, ((pp, op) => (0, Ap.jsx)("i", {
            className: ap()({
              On: op < Bp
            })
          }, op)))
        }), gp && !zp && (0, Ap.jsx)("span", {
          className: "BedwarsYouTag",
          children: Tp(`${Fp.d}you`)
        })]
      })
    }

    function jo(pp) {
      let {
        phase: op,
        endsAt: gp
      } = pp;
      const {
        t: Zp
      } = (0, rp.D)(), Tp = (0, Sp.i)(gp), zp = (0, Fp.w)(op);
      return (0, Ap.jsxs)(po.b, {
        level: 3,
        surface: "hud",
        className: ap()("BedwarsPhaseChip SmallTextBold", {
          Red: "bedsGone" === op,
          Pulse: Tp <= 10
        }),
        children: [null !== zp && (0, Ap.jsx)("span", {
          className: "BedwarsPhaseItem",
          children: (0, Ap.jsx)(vp.b, {
            itemName: zp,
            amount: 0
          })
        }), null === zp && (0, Ap.jsx)(Cp.e, {
          name: (0, Fp.u)(op),
          className: "BedwarsPhaseIcon"
        }), (0, Ap.jsx)("span", {
          children: (0, Fp.h)(Zp, op)
        }), (0, Ap.jsx)("b", {
          children: (0, Sp.d)(Tp)
        })]
      })
    }

    function qo(pp) {
      let {
        matchEvent: op,
        endsAt: gp
      } = pp;
      const {
        t: Zp
      } = (0, rp.D)(), Tp = (0, Sp.i)(gp), [zp, Op, , Dp, Bp] = op, Ip = Zp(`${Fp.d}matchEvent_${zp}`), lp = "running" === Op;
      return (0, Ap.jsxs)(po.b, {
        level: 3,
        surface: "hud",
        className: ap()("BedwarsPhaseChip BedwarsEventChip SmallTextBold", {
          Pulse: !lp && Tp <= 10
        }),
        style: {
          "--event": Bp
        },
        children: [(0, Ap.jsx)("span", {
          className: "BedwarsEventIcon",
          children: (0, Ap.jsx)(Np.e, {
            icon: Dp,
            style: {
              color: Bp,
              fontSize: "1em"
            }
          })
        }), !lp && (0, Ap.jsx)("span", {
          children: Zp(`${Fp.d}matchEventIn`, {
            name: Ip
          })
        }), lp && (0, Ap.jsxs)(Ap.Fragment, {
          children: [(0, Ap.jsx)("span", {
            className: "BedwarsEventName",
            children: Ip
          }), (0, Ap.jsx)(Cp.e, {
            name: "shield-halved",
            className: "BedwarsEventSafeIcon"
          }), (0, Ap.jsx)("span", {
            className: "BedwarsEventSafe",
            children: Zp(`${Fp.d}bedsSafe`)
          })]
        }), (0, Ap.jsx)("b", {
          children: (0, Sp.d)(Tp)
        })]
      })
    }

    function Co(pp) {
      let {
        endsAt: op
      } = pp;
      const {
        t: gp
      } = (0, rp.D)(), Zp = (0, Sp.i)(op);
      return (0, Ap.jsxs)(po.b, {
        level: 3,
        surface: "hud",
        className: ap()("BedwarsPhaseChip Red SmallTextBold", {
          Pulse: 0 !== op && Zp <= 10
        }),
        children: [(0, Ap.jsx)(Cp.e, {
          name: "triangle-exclamation",
          className: "BedwarsPhaseIcon"
        }), (0, Ap.jsx)("span", {
          children: gp(0 === op ? `${Fp.d}arenaCollapsing` : `${Fp.d}arenaCollapse`)
        }), 0 !== op && (0, Ap.jsx)("b", {
          children: (0, Sp.d)(Zp)
        })]
      })
    }
    const io = {
      id: 0,
      at: 0,
      accent: {
        tone: "Red"
      },
      iconItem: (0, Fp.f)("Red"),
      title: "\xa0",
      sub: ""
    };

    function Uo(pp) {
      let {
        toast: op,
        sizer: gp = !1
      } = pp;
      const {
        accent: Zp,
        iconItem: Tp,
        icon: zp = "arrow-up",
        title: Op,
        sub: Dp
      } = op, Bp = "team" in Zp ? Zp.team : null;
      return (0, Ap.jsxs)("div", {
        className: ap()("BedwarsToast SmallTextBold", "tone" in Zp ? Zp.tone : "Team", {
          BedwarsToastSizer: gp
        }),
        style: null === Bp ? void 0 : (0, Fp.m)(Bp),
        "aria-hidden": gp || void 0,
        children: [null !== Tp && (0, Ap.jsx)("span", {
          className: "BedwarsToastItem",
          children: (0, Ap.jsx)(vp.b, {
            itemName: Tp,
            amount: 0
          })
        }), null === Tp && (0, Ap.jsx)(Cp.e, {
          name: zp,
          className: "BedwarsToastIcon"
        }), (0, Ap.jsx)("span", {
          className: "BedwarsToastTitle",
          children: Op
        }), "" !== Dp && (0, Ap.jsx)("span", {
          className: "BedwarsToastSub",
          children: Dp
        })]
      })
    }
    var ro = gp(1415),
      Vo = gp(4239),
      vo = gp(41491),
      So = gp(65402);
    const Ro = "BedwarsWalletAboveBars";
    let Fo = 1;

    function Ao() {
      const pp = (0, Vo.h)("currencyAmounts");
      return pp ? (0, Ap.jsx)(vo.f, {
        placement: "statBars",
        children: (0, Ap.jsx)(yo, {
          currencies: pp
        })
      }) : null
    }

    function yo(pp) {
      let {
        currencies: op
      } = pp;
      const [gp, Tp] = (0, Zp.useState)(null), [zp, Op] = (0, Zp.useState)(null), Dp = function(pp, op) {
        const [gp, Tp] = (0, Zp.useState)(!1);
        return (0, Zp.useLayoutEffect)((() => {
          const gp = null === pp || void 0 === pp ? void 0 : pp.closest(".BottomScreenStatBarList");
          if (!pp || !op || !gp) return;
          const Zp = () => {
            const Zp = gp.getBoundingClientRect(),
              zp = gp.querySelector(".BottomScreenStatBarWrapper"),
              Op = Zp.left + op.getBoundingClientRect().width,
              Dp = zp ? zp.getBoundingClientRect().left - 8 : Zp.right;
            Tp(Dp - Op < pp.scrollWidth)
          };
          Zp();
          const zp = new ResizeObserver(Zp);
          zp.observe(gp), zp.observe(pp), zp.observe(op);
          const Op = new MutationObserver(Zp);
          return Op.observe(gp, {
            childList: !0
          }), () => {
            zp.disconnect(), Op.disconnect()
          }
        }), [pp, op]), (0, Zp.useEffect)((() => (document.body.classList.toggle(Ro, gp), () => {
          document.body.classList.remove(Ro)
        })), [gp]), gp
      }(gp, zp), Ip = function(pp) {
        const op = (0, qp.h)("inventory", Fp.q),
          gp = (0, Zp.useRef)(!1);
        null === op ? gp.current = !1 : !gp.current && (0, Fp.r)(pp, op) && (gp.current = !0);
        const Tp = gp.current ? op : null;
        return (0, Zp.useMemo)((() => (0, Fp.E)(pp, Tp)), [pp, Tp])
      }(op), lp = function(pp) {
        var op, gp;
        const Tp = (0, ro.m)((0, bp.h)(), Bp.t.SHOP),
          [zp, Op] = (0, Zp.useState)([]),
          Dp = (0, Zp.useRef)({}),
          ap = (0, Zp.useRef)({}),
          Ip = (0, Zp.useRef)(0);
        (0, Zp.useEffect)((() => {
          let op = !1;
          for (const Zp of Fp.c) {
            const zp = pp[Zp],
              Op = Dp.current[Zp];
            var gp;
            if (Dp.current[Zp] = zp, void 0 !== Op && zp > Op && !Tp) ap.current[Zp] = (null !== (gp = ap.current[Zp]) && void 0 !== gp ? gp : 0) + zp - Op, op = !0
          }
          op && (window.clearTimeout(Ip.current), Ip.current = window.setTimeout((() => {
            const pp = performance.now(),
              op = Fp.c.flatMap((op => {
                var gp;
                const Zp = null !== (gp = ap.current[op]) && void 0 !== gp ? gp : 0;
                return Zp > 0 ? [{
                  id: Fo++,
                  currency: op,
                  amount: Zp,
                  until: pp + 1200
                }] : []
              }));
            ap.current = {}, Op((gp => [...gp.filter((op => {
              let {
                until: gp
              } = op;
              return gp > pp
            })), ...op]))
          }), 600))
        }), [pp, Tp]), (0, Zp.useEffect)((() => () => {
          window.clearTimeout(Ip.current)
        }), []);
        const lp = performance.now(),
          jp = zp.filter((pp => {
            let {
              until: op
            } = pp;
            return op > lp
          }));
        return (0, So.e)(null !== (op = null === (gp = jp[0]) || void 0 === gp ? void 0 : gp.until) && void 0 !== op ? op : 0), jp
      }((0, Zp.useMemo)((() => (0, Fp.E)(op, null)), [op]));
      return (0, Ap.jsxs)(Ap.Fragment, {
        children: [(0, Ap.jsx)("span", {
          ref: Op,
          className: "BedwarsWalletReach"
        }), (0, Ap.jsx)("div", {
          ref: Tp,
          className: ap()("BedwarsWallet", {
            AboveBars: Dp
          }),
          children: Fp.c.map((pp => {
            const op = Ip[pp];
            return (0, Ap.jsxs)(po.b, {
              level: 3,
              surface: "hud",
              className: ap()("BedwarsWalletChip", {
                Zero: 0 === op
              }),
              children: [(0, Ap.jsx)("span", {
                className: "BedwarsWalletIcon",
                children: (0, Ap.jsx)(vp.b, {
                  itemName: pp,
                  amount: 0
                })
              }), (0, Ap.jsx)("span", {
                className: "BedwarsWalletAmount SmallTextBold",
                children: op
              }), lp.filter((op => op.currency === pp)).map((pp => (0, Ap.jsx)("span", {
                className: "BedwarsWalletFloater SmallTextBold",
                children: `+${pp.amount}`
              }, pp.id)))]
            }, pp)
          }))
        })]
      })
    }
    var so = gp(41554),
      Jo = gp(65410);
    const Lo = {
      shown: null,
      waiting: []
    };

    function ko(pp) {
      if (pp.length <= 4) return pp;
      const op = pp.reduce(((pp, op) => op.at < pp.at ? op : pp));
      return pp.filter((pp => pp !== op))
    }
    let Mo = 1;

    function no(pp, op) {
      var gp, Tp;
      const {
        t: zp
      } = (0, rp.D)(), Op = (0, Vp.n)(), Dp = (0, Vp.j)(), [ap, Bp] = (0, Zp.useState)(Lo), Ip = (0, Zp.useRef)(0), lp = (0, Zp.useRef)(0);
      (0, Zp.useEffect)((() => {
        if (op) return () => {
          lp.current = performance.now()
        }
      }), [op]);
      const [, bp] = (0, Zp.useReducer)((pp => pp + 1), 0), [jp, Cp] = (0, Zp.useState)(new Map), [ip, Up] = (0, Zp.useState)(null), [dp, vp] = (0, Zp.useState)(null), Sp = (0, Zp.useRef)(null);
      Sp.current ??= Xo(pp.get("hud"));
      const Rp = pp => {
        const op = performance.now();
        Bp((gp => function(pp, op) {
          return {
            ...pp,
            waiting: ko([...pp.waiting, op])
          }
        }(gp, {
          ...pp,
          id: Mo++,
          at: op
        })))
      };
      (0, so.d)((() => {
        const pp = performance.now(),
          op = Ip.current <= pp;
        Ip.current = pp + 4e3, op && bp()
      }));
      const Ap = pp => {
          Cp((op => new Map(op).set(pp, performance.now() + 1600)))
        },
        sp = (0, Zp.useRef)(null);
      (0, qp.d)("localPlayerAliveSet", (op => {
        var gp;
        if (!op) return void(sp.current ??= performance.now());
        const Zp = pp.get("death"),
          Tp = sp.current;
        if (sp.current = null, null === Tp || !Zp || !(0, Jo.b)(Zp.at, Tp)) return;
        const [, Dp, ap, lp, bp, jp, , , qp] = Zp.wire;
        if (qp || "match" !== (null === (gp = pp.get("hud").wire) || void 0 === gp ? void 0 : gp[0])) return;
        const Cp = "player" === Dp && "" !== ap,
          ip = {
            id: Mo++,
            at: performance.now(),
            accent: Cp ? {
              team: bp
            } : {
              tone: "Red"
            },
            iconItem: Cp && "" !== jp ? jp : null,
            icon: "skull",
            title: Cp ? zp("respawnPage:killedBy", {
              name: Op(lp)
            }) : Jp(zp, Dp),
            sub: Cp ? jp : "" === lp ? "" : zp(`${yp}lastHitBy`, {
              name: Op(lp)
            })
          };
        Ip.current = 0, Bp((pp => function(pp, op) {
          return {
            shown: {
              toast: op,
              until: op.at + 3e3
            },
            waiting: pp.waiting
          }
        }(pp, ip)))
      })), (0, ep.f)(Hp("bedDestroyed"), (pp => {
        if (!pp) return;
        const [, op, gp, , Zp, , Tp] = pp.wire;
        Tp ? Up({
          until: performance.now() + 2500,
          value: pp.seq
        }) : (Ap(op), "phase" !== gp && Rp({
          accent: {
            team: op
          },
          iconItem: (0, Fp.f)(op),
          title: zp(`${Fp.d}bedDestroyed`, {
            team: (0, Fp.j)(zp, op)
          }),
          sub: "" === Zp ? "" : zp(`${Fp.d}byPlayer`, {
            name: Op(Zp)
          })
        }))
      })), (0, ep.f)(Hp("teamEliminated"), (op => {
        var gp;
        const Zp = null === (gp = pp.get("hud").wire) || void 0 === gp ? void 0 : gp[3];
        if (!op || op.wire[1] === Zp) return;
        const Tp = op.wire[1];
        Ap(Tp), Rp({
          accent: {
            team: Tp
          },
          iconItem: (0, Fp.f)(Tp),
          title: zp(`${Fp.d}teamEliminated`, {
            team: (0, Fp.j)(zp, Tp)
          }),
          sub: ""
        })
      })), (0, ep.f)(Hp("finalKills"), (pp => {
        const op = pp.at(-1);
        op && op.wire[1] === Dp && vp({
          until: performance.now() + 1800,
          value: {
            id: op.seq,
            victimName: Op(op.wire[5])
          }
        })
      })), (0, ep.f)(Hp("upgrade"), (pp => {
        if (!pp) return;
        const [, op, gp, Zp, Tp] = pp.wire;
        if (op === Dp) return;
        const ap = (0, Fp.o)(zp, Zp, Tp);
        Rp({
          accent: {
            tone: "Cyan"
          },
          iconItem: null,
          title: "" === op ? zp(`${Fp.d}upgradeFree`, {
            upgrade: ap
          }) : zp(`${Fp.d}upgradeBought`, {
            name: Op(gp),
            upgrade: ap
          }),
          sub: ""
        })
      })), (0, ep.f)(Hp("hud"), (pp => {
        var op;
        const gp = Xo(pp),
          Zp = performance.now();
        if ("match" === (null === (op = pp.wire) || void 0 === op ? void 0 : op[0]))
          for (const [Op, Dp] of null !== (Tp = Sp.current) && void 0 !== Tp ? Tp : []) {
            var Tp;
            !gp.has(Op) && Dp <= Zp + 2e3 && Rp({
              accent: {
                tone: "bedsGone" === Op ? "Red" : "Cyan"
              },
              iconItem: (0, Fp.w)(Op),
              title: (0, Fp.h)(zp, Op),
              sub: zp(`${Fp.d}phaseReached_${Op}`)
            })
          }
        Sp.current = gp
      }));
      const Lp = performance.now(),
        kp = Ip.current > Lp,
        Mp = kp || op,
        {
          shown: np
        } = ap,
        Xp = null !== np && np.until > Lp;
      (0, Zp.useEffect)((() => {
        const pp = performance.now();
        Bp((gp => function(pp, op, gp) {
          const {
            shown: Zp,
            waiting: Tp
          } = pp, zp = null !== Zp && Zp.until > op;
          if (gp > op) return zp ? {
            shown: null,
            waiting: ko([Zp.toast, ...Tp])
          } : pp;
          if (zp) return pp;
          const Op = Tp.filter((pp => {
            let {
              at: Zp
            } = pp;
            return op - Math.max(Zp, gp) < 15e3
          }));
          if (0 === Op.length) return null === Zp && 0 === Tp.length ? pp : Lo;
          const [Dp, ...ap] = Op;
          return {
            shown: {
              toast: Dp,
              until: op + (ap.length > 0 ? 2e3 : 3e3)
            },
            waiting: ap
          }
        }(gp, pp, op ? 1 / 0 : Math.max(Ip.current, lp.current))))
      }), [ap, Xp, kp, op]);
      const mp = new Map([...jp].filter((pp => {
          let [, op] = pp;
          return op > Lp
        }))),
        Wp = [Xp ? np.until : 0, ...mp.values(), null !== (gp = null === ip || void 0 === ip ? void 0 : ip.until) && void 0 !== gp ? gp : 0, null !== (Tp = null === dp || void 0 === dp ? void 0 : dp.until) && void 0 !== Tp ? Tp : 0, kp && ap.waiting.length > 0 ? Ip.current : 0].filter((pp => pp > Lp));
      return (0, So.e)(Wp.length > 0 ? Math.min(...Wp) : 0), {
        toast: Xp && !Mp ? np.toast : null,
        flashes: mp,
        bedLost: ip && ip.until > Lp ? ip.value : null,
        stamp: dp && dp.until > Lp ? dp.value : null
      }
    }

    function Xo(pp) {
      var op, gp;
      return new Map((null !== (op = null === (gp = pp.wire) || void 0 === gp ? void 0 : gp[6]) && void 0 !== op ? op : []).map(((op, gp) => {
        let [Zp] = op;
        return [Zp, pp.scheduleAt[gp]]
      })))
    }

    function mo(pp) {
      let {
        store: op,
        mode: gp
      } = pp;
      const Tp = (0, Rp.e)(op, "hud"),
        zp = (0, Vp.l)(),
        [Op, Dp] = (0, Zp.useState)(!1),
        ap = no(op, Op),
        {
          t: Bp
        } = (0, rp.D)();
      ! function(pp, op) {
        (0, Zp.useEffect)((() => (0, fp.r)({
          mark: (gp, Zp) => function(pp, op, gp, Zp) {
            const Tp = null === op.victim.id ? (0, Fp.z)(op.withItem) : null;
            if (null !== Tp) return {
              tag: null,
              className: "BedwarsBedRow",
              victimName: Zp(`${Fp.d}bedRow`, {
                team: (0, Fp.j)(Zp, Tp)
              })
            };
            const zp = op.killer.id !== op.victim.id && pp.get("leaderboard").some((pp => {
              let [gp] = pp;
              return gp === op.killer.id
            }));
            return pp.get("finalKills").some((pp => {
              let {
                at: Zp,
                wire: Tp
              } = pp;
              return Tp[4] === op.victim.id && (!zp || Tp[1] === op.killer.id) && Math.abs(Zp - gp) < 1e3
            })) ? {
              tag: Zp(`${Fp.d}finalTag`),
              className: null,
              victimName: null
            } : null
          }(pp, gp, Zp, op)
        })), [pp, op]), (0, ep.f)(Hp("finalKills"), fp.m)
      }(op, Bp);
      const Ip = Tp.wire;
      if (!Ip || "match" !== Ip[0] || zp) return null;
      const lp = Ip[4];
      return (0, Ap.jsxs)("div", {
        className: "BedwarsHud",
        children: [(0, Ap.jsx)(Io, {
          hud: Tp,
          wire: Ip,
          moments: ap,
          matchEvents: gp.matchEvents,
          onToastsUnder: Dp
        }), !lp && (0, Ap.jsxs)(Ap.Fragment, {
          children: [gp.wallet && (0, Ap.jsx)(Ao, {}), (0, Ap.jsx)(ao, {
            moments: ap
          })]
        })]
      })
    }
    var Wo = gp(65417),
      co = gp(38586),
      Go = gp(65422);

    function wo(pp) {
      var op;
      let {
        store: gp,
        state: Zp,
        noTierLossKey: Tp
      } = pp;
      const {
        t: zp
      } = (0, rp.D)(), Op = (0, Vp.n)(), Dp = (0, Jo.d)((0, Rp.e)(gp, "death"), Zp.alive), Bp = (0, Rp.e)(gp, "hud").wire, Ip = kp(gp);
      (0, co.g)(Zp.showing);
      const [, lp = "other", bp = "", jp = "", qp = "", Cp = "", ip = []] = null !== Dp && void 0 !== Dp ? Dp : [], Up = "player" === lp && "" !== bp, dp = null === Bp || void 0 === Bp || null === (op = Bp[5].find((pp => {
        let [op] = pp;
        return op === Bp[3]
      }))) || void 0 === op ? void 0 : op[1], Sp = Up && (0, Ap.jsxs)(Ap.Fragment, {
        children: [Cp && (0, Ap.jsxs)(Ap.Fragment, {
          children: [(0, Ap.jsx)("span", {
            className: "BedwarsDeathItem",
            children: (0, Ap.jsx)(vp.b, {
              itemName: Cp,
              amount: 0
            })
          }), (0, Ap.jsx)("span", {
            children: Cp
          }), (0, Ap.jsx)("span", {
            children: "\xb7"
          })]
        }), (0, Ap.jsx)(np, {
          team: qp
        }), (0, Ap.jsx)("span", {
          children: (0, Fp.j)(zp, qp)
        })]
      }), sp = !Up && "" !== jp && zp(`${yp}lastHitBy`, {
        name: Op(jp)
      });
      return (0, Ap.jsxs)("div", {
        className: "BedwarsDeathCard MatchDeathCard",
        style: Up ? (0, Fp.m)(qp) : void 0,
        children: [Ip && (0, Ap.jsx)(po.b, {
          level: 2,
          surface: "panel",
          className: "BedwarsDeathResult",
          children: (0, Ap.jsx)(Mp, {
            result: Ip
          })
        }), (0, Ap.jsx)(Go.c, {
          killerId: Up ? bp : null,
          eyebrow: Up && zp(`${yp}killedBy`),
          title: Up ? Op(jp) : Jp(zp, lp),
          detail: Sp || sp,
          state: Zp
        }), (0, Ap.jsxs)("div", {
          className: "BedwarsDeathLife",
          children: [Bp && dp && (0, Ap.jsxs)(po.b, {
            as: "span",
            level: 2,
            surface: "card",
            className: ap()("BedwarsDeathChip SmallTextBold", "gone" === dp ? "Bad" : "Good"),
            children: [(0, Ap.jsx)(np, {
              team: Bp[3],
              gone: "gone" === dp
            }), zp("gone" === dp ? `${yp}bedGoneLastLife` : `${yp}bedSafe`)]
          }), Dp && ip.map((pp => (0, Ap.jsx)(Po, {
            loss: pp
          }, pp[0]))), Dp && 0 === ip.length && (0, Ap.jsx)(po.b, {
            as: "span",
            level: 2,
            surface: "card",
            className: "BedwarsDeathChip SmallTextBold Dim",
            children: zp(`${yp}${Tp}`)
          })]
        }), (0, Ap.jsx)("div", {
          className: "BedwarsDeathStatus FullyFancyText",
          children: Zp.status
        })]
      })
    }

    function Po(pp) {
      let {
        loss: [op, gp, Zp]
      } = pp;
      const {
        t: Tp
      } = (0, rp.D)();
      return (0, Ap.jsxs)(po.b, {
        as: "span",
        level: 2,
        surface: "card",
        className: "BedwarsDeathChip SmallTextBold",
        children: ["" !== Zp && (0, Ap.jsx)("span", {
          className: "BedwarsDeathItem",
          children: (0, Ap.jsx)(vp.b, {
            itemName: `${Zp} ${op}`,
            amount: 0
          })
        }), Tp(`${yp}tool_${op}`), ": ", (0, Ap.jsx)("s", {
          children: gp
        }), "" !== Zp && ` \u2192 ${Zp}`]
      })
    }

    function Ho(pp) {
      var op;
      let {
        store: gp,
        actions: Tp,
        showing: zp
      } = pp;
      const {
        t: Op
      } = (0, rp.D)(), Dp = (0, Rp.e)(gp, "hud").wire, ap = (0, Rp.e)(gp, "eliminations"), Bp = (0, Rp.e)(gp, "leaderboard"), Ip = kp(gp), lp = (0, Vp.j)(), [bp, jp] = (0, Zp.useState)(null);
      (0, Zp.useLayoutEffect)((() => {
        const pp = null === bp || void 0 === bp ? void 0 : bp.parentElement;
        if (!bp || !pp) return;
        const op = () => {
          pp.style.setProperty("--bwCardWidth", `${bp.offsetWidth+1}px`);
          const op = [...pp.querySelectorAll(".RespawnActionLabel")].some((pp => pp.offsetHeight > 1.6 * parseFloat(getComputedStyle(pp).fontSize)));
          pp.classList.toggle("BedwarsEliminatedWrapped", op)
        };
        op();
        const gp = new ResizeObserver(op);
        gp.observe(bp), gp.observe(pp);
        const Zp = pp.querySelector(".BedwarsEliminatedActions");
        return Zp && gp.observe(Zp), () => {
          gp.disconnect()
        }
      }), [bp]);
      const qp = null !== Dp && (null !== Ip || "match" === Dp[0] && Dp[4]) && "" !== Dp[3];
      if ((0, co.g)(zp && qp), !Dp || !qp) return (0, Ap.jsx)(Ap.Fragment, {
        children: Tp
      });
      const ip = Dp[3],
        Up = null === (op = ap.find((pp => pp.wire[1] === ip))) || void 0 === op ? void 0 : op.wire,
        dp = Bp.find((pp => pp[0] === lp));
      return (0, Ap.jsxs)("div", {
        className: "BedwarsEliminated",
        children: [(0, Ap.jsxs)(po.b, {
          level: 2,
          surface: "panel",
          ref: jp,
          className: "BedwarsEliminatedCard",
          children: [Ip && (0, Ap.jsx)(Mp, {
            result: Ip
          }), !Ip && (0, Ap.jsxs)(Ap.Fragment, {
            children: [(0, Ap.jsxs)("div", {
              className: "BedwarsEliminatedTitle FullyFancyText",
              children: [(0, Ap.jsx)(Cp.e, {
                name: "skull"
              }), Op(`${yp}eliminated`)]
            }), (0, Ap.jsxs)("div", {
              className: "BedwarsEliminatedPlace FullyFancyText",
              children: [Up && (0, Ap.jsxs)(Ap.Fragment, {
                children: ["#", Up[2], " ", (0, Ap.jsx)("span", {
                  children: Op(`${yp}ofTeams`, {
                    teams: String(Up[3])
                  })
                })]
              }), !Up && (0, Ap.jsx)("span", {
                children: Op(`${yp}teamPlaysOn`)
              })]
            })]
          }), dp && (0, Ap.jsxs)("div", {
            className: "BedwarsEliminatedStats",
            children: [(0, Ap.jsx)(Vp.g, {
              surface: "card",
              value: String(dp[4]),
              label: Op(`${yp}finalKills`)
            }), (0, Ap.jsx)(Vp.g, {
              surface: "card",
              value: String(dp[5]),
              label: Op(`${yp}bedsBroken`)
            }), (0, Ap.jsx)(Vp.g, {
              surface: "card",
              value: String(dp[3]),
              label: Op(`${yp}kills`)
            })]
          })]
        }), (0, Ap.jsx)("div", {
          className: "BedwarsEliminatedActions",
          children: Tp
        })]
      })
    }
    var uo = gp(2970),
      Yo = gp(38531),
      xo = gp(6389),
      Qo = gp(41496),
      Eo = gp(38201),
      ho = gp(6654),
      to = gp(65424);

    function eo(pp) {
      var op;
      let {
        store: gp
      } = pp;
      const Tp = (0, Rp.e)(gp, "roundEnd"),
        [zp, , , Op = ""] = null !== (op = (0, Rp.e)(gp, "hud").wire) && void 0 !== op ? op : [],
        Dp = (0, qp.i)("localPlayerAlive"),
        ap = (0, Sp.i)(Tp.lobbyAt),
        Bp = (0, Vp.l)(),
        [Ip, lp] = (0, Zp.useState)(0),
        {
          isUiHidden: bp
        } = (0, Kp.m)(["isUiHidden"]),
        jp = !1 === (0, xo.i)(),
        Cp = "roundEnd" === Tp.wire[0] && "ended" === zp && Dp && ap > 0 && !Bp && Ip !== Tp.lobbyAt && !bp && jp;
      return (0, co.l)(Cp), (0, Ap.jsx)(Eo.e, {
        showing: Cp,
        globallyUniqueKey: "BedwarsResults",
        children: "roundEnd" === Tp.wire[0] && (0, Ap.jsx)(fo, {
          wire: Tp.wire,
          myTeam: Op,
          secondsLeft: ap,
          close: () => {
            lp(Tp.lobbyAt)
          }
        })
      })
    }

    function fo(pp) {
      let {
        wire: op,
        myTeam: gp,
        secondsLeft: Tp,
        close: zp
      } = pp;
      const {
        t: Op
      } = (0, rp.D)(), Dp = (0, Qo.d)(), Bp = (0, Yo.l)(), [Ip] = (0, Zp.useState)((() => performance.now())), lp = (0, co.j)(Ip), [, bp, , jp, qp, ip, dp, vp, Sp, Rp] = op;
      return (0, Ap.jsx)(ho.c, {
        close: zp,
        togglePointerLock: !1,
        closeOnPressBackground: !1,
        className: "BedwarsResultsScreen MatchResultsScreen",
        children: (0, Ap.jsxs)("section", {
          className: ap()("BedwarsResults", "win" === bp ? "Won" : "Lost"),
          role: "dialog",
          "aria-modal": "true",
          "aria-labelledby": "bedwarsResultsTitle",
          children: [(0, Ap.jsxs)("header", {
            id: "bedwarsResultsTitle",
            className: "BedwarsResultsTop",
            children: [(0, Ap.jsx)(Vp.e, {
              children: Lp(Op, op)
            }), "spectated" !== bp && "" !== jp && (0, Ap.jsx)("div", {
              className: "BedwarsResultsWhy SmallTextBold",
              style: (0, Fp.m)(jp),
              children: Op(`${yp}teamWins`, {
                team: (0, Fp.j)(Op, jp)
              })
            })]
          }), (0, Ap.jsxs)("div", {
            className: "BedwarsResultsMid",
            children: [ip && (0, Ap.jsx)(Ko, {
              mvp: ip
            }), "spectated" !== bp && (0, Ap.jsxs)("div", {
              className: "BedwarsResultsYou",
              children: [(0, Ap.jsx)(Vp.g, {
                surface: "hud",
                value: String(vp),
                label: Op(`${yp}finalKills`)
              }), (0, Ap.jsx)(Vp.g, {
                surface: "hud",
                value: String(Sp),
                label: Op(`${yp}bedsBroken`)
              }), (0, Ap.jsx)(Vp.g, {
                surface: "hud",
                value: String(dp),
                label: Op(`${yp}kills`)
              })]
            }), qp.length > 0 && (0, Ap.jsx)("ol", {
              className: "BedwarsResultsPlaces",
              children: qp.map((pp => (0, Ap.jsx)(No, {
                entry: pp,
                mine: pp[0] === gp && "spectated" !== bp
              }, pp[0])))
            })]
          }), (0, Ap.jsxs)("div", {
            className: "BedwarsResultsActions",
            children: [(0, Ap.jsxs)(Up.T, {
              onClick: uo.g,
              disabled: !lp,
              touchPressOn: "pointerup",
              children: [(0, Ap.jsx)(Cp.e, {
                name: "door-open"
              }), " ", Op(`${yp}leave`)]
            }), (0, Ap.jsx)(Up.d, {
              onClick: zp,
              disabled: !lp,
              touchPressOn: "pointerup",
              children: Op("sessionBasedGame:stayInLobby")
            }), (0, Ap.jsxs)(Up.m, {
              className: "BedwarsResultsPlayAgain",
              onClick: Dp,
              disabled: !lp,
              padDefaultFocus: !0,
              touchPressOn: "pointerup",
              children: [(0, Ap.jsx)(to.d, {
                secondsLeft: Tp,
                totalSeconds: Math.round(Rp / 1e3),
                done: !1
              }), Op("respawnPage:playAgain")]
            })]
          }), null !== Bp && (0, Ap.jsx)(Yo.j, {
            offer: Bp
          })]
        })
      })
    }

    function Ko(pp) {
      let {
        mvp: [op, gp, Zp, , , Tp, zp]
      } = pp;
      const {
        t: Op
      } = (0, rp.D)(), Dp = (0, Vp.n)();
      return (0, Ap.jsxs)(po.b, {
        level: 3,
        surface: "panel",
        className: "BedwarsResultsMvp",
        style: (0, Fp.m)(Zp),
        children: [(0, Ap.jsx)("span", {
          className: "BedwarsResultsCrown",
          children: (0, Ap.jsx)(Cp.e, {
            name: "crown"
          })
        }), (0, Ap.jsx)("div", {
          className: "BedwarsResultsMvpHead",
          children: (0, Ap.jsx)(Vp.c, {
            playerId: op
          })
        }), (0, Ap.jsx)("div", {
          className: "BedwarsResultsMvpLabel SmallTextBold",
          children: Op(`${yp}mvp`)
        }), (0, Ap.jsx)("div", {
          className: "BedwarsResultsMvpName SmallTextBold",
          children: Dp(gp)
        }), (0, Ap.jsx)("div", {
          className: "BedwarsResultsMvpStats SmallTextBold",
          children: Op(`${yp}mvpStats`, {
            finalKills: String(Tp),
            beds: String(zp)
          })
        })]
      })
    }

    function No(pp) {
      let {
        entry: [op, gp],
        mine: Zp
      } = pp;
      const {
        t: Tp
      } = (0, rp.D)();
      return (0, Ap.jsxs)("li", {
        className: ap()("BedwarsResultsPlace SmallTextBold", {
          Mine: Zp
        }),
        style: (0, Fp.m)(op),
        children: [(0, Ap.jsxs)("span", {
          className: "BedwarsResultsPlaceNumber",
          children: ["#", gp]
        }), (0, Ap.jsx)(np, {
          team: op
        }), (0, Ap.jsx)("span", {
          className: "BedwarsResultsPlaceTeam",
          children: (0, Fp.j)(Tp, op)
        })]
      })
    }

    function pg(pp) {
      var op, gp;
      let {
        store: Tp,
        mode: Op
      } = pp;
      const Dp = "lobby" !== (null !== (op = null === (gp = (0, Rp.e)(Tp, "hud").wire) || void 0 === gp ? void 0 : gp[0]) && void 0 !== op ? op : "lobby");
      return (0, Wo.e)(Dp), (0, Zp.useEffect)((() => {
        const pp = (0, zp.O)((pp => (0, Ap.jsx)(wo, {
            store: Tp,
            state: pp,
            noTierLossKey: Op.noTierLossKey
          })), {
            closesOnRespawn: !0
          }),
          op = (0, zp.F)(((pp, op) => (0, Ap.jsx)(Ho, {
            store: Tp,
            actions: pp,
            showing: op
          })));
        return () => {
          pp(), op()
        }
      }), [Tp, Op.noTierLossKey]), (0, Ap.jsx)(eo, {
        store: Tp
      })
    }

    function og(pp) {
      return (0, Ap.jsxs)(Ap.Fragment, {
        children: [(0, Ap.jsx)(mo, {
          ...pp
        }), (0, Ap.jsx)(pg, {
          ...pp
        }), (0, Ap.jsx)(hp, {
          ...pp
        })]
      })
    }
    const gg = "BedwarsUi";
    class Zg {
      constructor(pp) {
        this.mode = pp, this.store = new Yp, this.votes = null, this.unregisterUi = null
      }
      open(pp) {
        let op = arguments.length > 1 && void 0 !== arguments[1] ? arguments[1] : null;
        document.body.classList.add(gg);
        const gp = (0, Op.d)(pp);
        this.votes = gp, this.unregisterUi = (0, zp.Q)((0, Zp.createElement)(Zp.Fragment, null, (0, Zp.createElement)(og, {
          store: this.store,
          votes: gp,
          mode: this.mode
        }), op), {
          content: (0, Zp.createElement)(Xp, {
            store: this.store,
            titleKey: this.mode.boardTitleKey
          })
        })
      }
      close() {
        var pp, op;
        document.body.classList.remove(gg), null === (pp = this.unregisterUi) || void 0 === pp || pp.call(this), this.unregisterUi = null, null === (op = this.votes) || void 0 === op || op.dispose(), this.votes = null
      }
      yl(pp, op) {
        if (this.store.yl(pp, op) && pp === Tp) {
          var gp;
          const pp = this.store.get("lobby").wire;
          null === (gp = this.votes) || void 0 === gp || gp.onCards("lobby" === pp[0] ? pp[7] : [])
        }
      }
    }
  },
  38286: (pp, op, gp) => {
    gp.d(op, {
      A: () => Ip,
      E: () => rp,
      c: () => zp,
      d: () => Tp,
      f: () => Dp,
      h: () => lp,
      j: () => Bp,
      m: () => Op,
      o: () => Cp,
      q: () => ip,
      r: () => dp,
      u: () => jp,
      w: () => bp,
      z: () => ap
    });
    var Zp = gp(441);
    const Tp = "bedwarsHud:",
      zp = ["Coal", "Iron Bar", "Diamond", "Moonstone"];

    function Op(pp) {
      if ("" !== pp) return {
        "--team": (0, Zp.V)(pp),
        "--teamText": (0, Zp.Y)(pp)
      }
    }

    function Dp(pp) {
      return `${(0,Zp.U)(pp)} Bed`
    }

    function ap(pp) {
      const op = /^_?(\w+) Bed$/.exec(pp);
      return op ? (0, Zp.L)(op[1]) : null
    }

    function Bp(pp, op) {
      return pp(`${Tp}team_${op}`)
    }

    function Ip(pp, op) {
      return [...pp.filter((pp => {
        let [gp] = pp;
        return gp === op
      })), ...pp.filter((pp => {
        let [gp] = pp;
        return gp !== op
      }))]
    }

    function lp(pp, op) {
      return pp(`${Tp}phase_${op}`)
    }

    function bp(pp) {
      switch (pp) {
        case "moonstone2":
        case "moonstone3":
          return "Moonstone";
        case "diamond2":
        case "diamond3":
          return "Diamond";
        case "centreGensRare":
          return "Rare Lucky Block";
        case "outerGensSuper":
          return "Super Lucky Block";
        case "bedsGone":
          return "Red Bed";
        case "unfortifyBeds":
        case "slowerRespawns":
          return null
      }
    }

    function jp(pp) {
      return "slowerRespawns" === pp ? "hourglass" : "shield-halved"
    }
    const qp = new Set(["armour", "damage", "generator", "fortune", "bedTrap"]);

    function Cp(pp, op, gp) {
      return qp.has(op) ? pp(`${Tp}upgrade_${op}`, {
        level: (0, Zp.O)(gp)
      }) : pp("alarm" === op && gp >= 2 ? `${Tp}upgrade_recallAlarm` : `${Tp}upgrade_${op}`)
    }

    function ip(pp) {
      return pp.chest ? null : zp.map((op => {
        let gp = 0;
        for (const Tp of pp.player) {
          var Zp;
          if ((null === Tp || void 0 === Tp ? void 0 : Tp.name) === op) gp += null !== (Zp = Tp.amount) && void 0 !== Zp ? Zp : 1
        }
        return gp
      })).join(",")
    }

    function Up(pp) {
      return pp.split(",").map(Number)
    }

    function rp(pp, op) {
      const gp = null === op ? void 0 : Up(op);
      return Object.fromEntries(zp.map(((op, Zp) => {
        var Tp;
        const zp = pp[op],
          Op = null !== (Tp = null === zp || void 0 === zp ? void 0 : zp.amount) && void 0 !== Tp ? Tp : 0,
          Dp = null === zp || void 0 === zp ? void 0 : zp.inventoryAmount;
        return [op, gp && void 0 !== Dp ? Math.max(0, Op + gp[Zp] - Dp) : Op]
      })))
    }

    function dp(pp, op) {
      const gp = Up(op);
      return zp.every(((op, Zp) => {
        var Tp;
        return (null === (Tp = pp[op]) || void 0 === Tp ? void 0 : Tp.inventoryAmount) === gp[Zp]
      }))
    }
  },
  65335: (pp, op, gp) => {
    gp.d(op, {
      c: () => Dp
    });
    var Zp = gp(441),
      Tp = gp(41747),
      zp = gp(43589);
    const Op = ["Leaf Bed", "_Leaf Bed Head", ...Zp.Mc.flatMap((pp => [`${pp} Bed`, `_${pp} Bed Head`, `${pp} Strongbed`, `_${pp} Strongbed Head`]))];

    function Dp() {
      let pp;
      return {
        onCreate(op) {
          pp = op
        },
        altVetoBlocks: Op,
        onPlayerAttemptAltAction(op, gp, Zp, Op, Dp, ap) {
          var Bp;
          if ((0, Tp.b)(pp.getMetaInfo(Dp).rootName) && !pp.isEntityInteractable(ap) && (0, zp.f)(null === (Bp = pp.xG(op)) || void 0 === Bp ? void 0 : Bp.typeObj.type)) return "preventAction"
        }
      }
    }
  },
  41747: (pp, op, gp) => {
    function Zp(pp) {
      return pp.includes("Leaf Bed")
    }

    function Tp(pp) {
      return / Bed(?: Head)?(?:\||$)/.test(pp) && !Zp(pp)
    }

    function zp(pp) {
      return pp.includes(" Strongbed")
    }

    function Op(pp) {
      return Zp(pp) || Tp(pp) || zp(pp)
    }
    gp.d(op, {
      b: () => Op,
      e: () => Zp,
      i: () => zp,
      l: () => Tp
    })
  }
};
Object.freeze(modules);
for (const pp in modules) Object.freeze(modules[pp]);