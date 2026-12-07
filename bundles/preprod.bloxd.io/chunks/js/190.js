export const id = 190;
export const ids = [190];
export const modules = {
  36823: (bb, Lb, Qb) => {
    Qb.d(Lb, {
      e: () => Fb
    });
    var Yb = Qb(1385),
      Vb = Qb.n(Yb),
      Hb = Qb(1852),
      Sb = Qb(1845),
      rb = Qb(2572),
      fb = Qb(2367),
      mb = Qb(1569);

    function Ab(bb) {
      return Array.isArray(bb) ? bb.map((bb => "object" === typeof bb && "style" in bb && bb.style ? {
        ...bb,
        style: {
          ...bb.style,
          colour: void 0,
          color: void 0
        }
      } : bb)) : bb
    }

    function Fb(bb) {
      var Lb, Qb;
      let {
        title: Yb,
        buttonText: Fb,
        onClick: wb,
        analyticsClick: Xb,
        touchPressOn: Gb,
        compact: Tb = !1
      } = bb;
      return (0, mb.jsxs)("div", {
        className: Vb()("ShopHyperOffer", {
          Compact: Tb
        }),
        "data-pad-focusable": !0,
        ...(0, Hb.getAnalyticsClickAttributes)(Xb),
        ...Gb ? (0, Sb.f)(wb, Gb) : {
          onClick: wb
        },
        children: [(0, mb.jsx)(rb.c, {
          className: "ShopHyperOfferLogo"
        }), (0, mb.jsx)("div", {
          className: "ShopHyperOfferTitle",
          children: (0, mb.jsx)(fb.d, {
            text: null !== (Lb = Ab(Yb)) && void 0 !== Lb ? Lb : ""
          })
        }), !Tb && void 0 !== Fb && (0, mb.jsx)("div", {
          className: "ShopHyperOfferButton",
          children: (0, mb.jsx)(fb.d, {
            text: null !== (Qb = Ab(Fb)) && void 0 !== Qb ? Qb : ""
          })
        })]
      })
    }
  },
  11025: (bb, Lb, Qb) => {
    Qb.d(Lb, {
      d: () => fb
    });
    var Yb = Qb(23),
      Vb = Qb(2722),
      Hb = Qb(1694),
      Sb = Qb(1744),
      rb = Qb(5752);
    const fb = async () => {
      if ((0, Sb.m)()) {
        if (!0 !== await Hb.NotificationProvider.showPromptPopup({
            title: "controller:menusLeaveGameTitle",
            confirmText: "controller:menusLeaveGameLeave",
            cancelText: "controller:menusLeaveGameStay",
            destructive: !0
          }).getResult() || "inGame" !== Yb.c.get("gameState")) return
      }
      const bb = await (0, rb.e)();
      "stay" !== bb && "inGame" === Yb.c.get("gameState") && ("save" === bb && (0, rb.i)(), (0, Vb.f)())
    }
  },
  42986: (bb, Lb, Qb) => {
    Qb.d(Lb, {
      c: () => Vb
    });
    const Yb = 1e3;

    function Vb(bb, Lb) {
      const Qb = performance.now() + bb;
      return 0 !== Lb && Math.abs(Qb - Lb) < Yb ? Lb : Qb
    }
  },
  42980: (bb, Lb, Qb) => {
    Qb.d(Lb, {
      e: () => Hb,
      h: () => Sb
    });
    var Yb = Qb(30),
      Vb = Qb(1750);
    class Hb {
      constructor(bb, Lb) {
        this.sliceEvent = bb, this.slices = Lb, this.seq = 0
      }
      get(bb) {
        return this.slices[bb]
      }
      set(bb, Lb) {
        this.slices[bb] = Lb, Yb.i.YF(this.sliceEvent(bb), Lb, !0)
      }
      entry(bb) {
        return {
          seq: ++this.seq,
          at: performance.now(),
          wire: bb
        }
      }
    }

    function Sb(bb, Lb) {
      return (0, Vb.c)(bb.sliceEvent(Lb), (() => bb.get(Lb)))
    }
  },
  42947: (bb, Lb, Qb) => {
    Qb.r(Lb), Qb.d(Lb, {
      default: () => cL
    });
    var Yb = Qb(73);
    const Vb = "bedwarsLobby";
    var Hb = Qb(3852),
      Sb = Qb(41622),
      rb = Qb(42953),
      fb = Qb(1385),
      mb = Qb.n(fb),
      Ab = Qb(430),
      Fb = Qb(424),
      wb = Qb(717),
      Xb = Qb(23),
      Gb = Qb(11025),
      Tb = Qb(2476),
      kb = Qb(1729),
      ib = Qb(2367),
      ab = Qb(1811),
      lb = Qb(1477),
      Nb = Qb(42968),
      sb = Qb(42974),
      xb = Qb(2556),
      zb = Qb(40198),
      Pb = Qb(42980),
      gb = Qb(36867),
      Jb = Qb(1569);
    const eb = "bedwarsOverlays:",
      Kb = {
        void: `${eb}diedVoid`,
        fall: `${eb}diedFall`,
        mob: `${eb}diedMob`,
        other: "respawnPage:youDied"
      };

    function pb(bb, Lb) {
      return bb(Kb["player" === Lb ? "other" : Lb])
    }

    function Mb(bb, Lb) {
      const [, Qb, Yb, Vb, Hb] = Lb;
      return "spectated" === Qb ? "" === Vb ? bb(`${eb}matchOver`) : bb(`${eb}teamWins`, {
        team: (0, gb.k)(bb, Vb)
      }) : "win" === Qb ? bb(`${eb}victory`) : 0 === Yb || Hb.length <= 2 ? bb(`${eb}defeat`) : bb(`${eb}placeTitle`, {
        place: String(Yb)
      })
    }

    function ob(bb) {
      var Lb;
      const Qb = null === (Lb = (0, Pb.h)(bb, "hud").wire) || void 0 === Lb ? void 0 : Lb[0],
        {
          wire: Yb,
          lobbyAt: Vb
        } = (0, Pb.h)(bb, "roundEnd"),
        Hb = (0, zb.h)(Vb) > 0;
      return "ended" === Qb && "roundEnd" === Yb[0] && "spectated" !== Yb[1] && Hb ? Yb : null
    }

    function jb(bb) {
      let {
        result: Lb
      } = bb;
      const {
        t: Qb
      } = (0, lb.F)(), Yb = Lb[3];
      return (0, Jb.jsxs)("div", {
        className: mb()("BedwarsResultHeading", {
          Won: "win" === Lb[1]
        }),
        children: [(0, Jb.jsx)("div", {
          className: "BedwarsResultHeadingTitle FullyFancyText",
          children: Mb(Qb, Lb)
        }), "" !== Yb && (0, Jb.jsx)("div", {
          className: "BedwarsResultHeadingWinner SmallTextBold",
          style: (0, gb.l)(Yb),
          children: Qb(`${eb}teamWins`, {
            team: (0, gb.k)(Qb, Yb)
          })
        })]
      })
    }

    function Ib(bb) {
      let {
        team: Lb,
        gone: Qb = !1
      } = bb;
      return (0, Jb.jsx)("span", {
        className: mb()("BedwarsBedIcon", {
          Gone: Qb
        }),
        children: (0, Jb.jsx)(xb.c, {
          itemName: (0, gb.g)(Lb),
          amount: 0
        })
      })
    }

    function Eb(bb) {
      var Lb;
      let {
        store: Qb,
        variation: Yb
      } = bb;
      const {
        t: Vb
      } = (0, lb.F)(), Sb = (0, Pb.h)(Qb, "leaderboard"), rb = (0, Pb.h)(Qb, "spectators"), fb = (0, sb.q)(), [, Fb = "", wb = "", Tb = "", , ib = []] = null !== (Lb = (0, Pb.h)(Qb, "hud").wire) && void 0 !== Lb ? Lb : [], xb = ib.filter((bb => bb[3] > 0)), zb = (0, gb.C)(xb, Tb);
      return (0, Jb.jsx)(Nb.f, {
        titleId: "bedwarsBoardTitle",
        title: Vb(`${eb}mode_${null!==Yb&&void 0!==Yb?Yb:"4v4v4v4"}`),
        className: mb()("BedwarsBoard", {
          BedwarsBoardCols3: Bb(ib.length)
        }),
        leading: (0, Jb.jsxs)(ab.S, {
          className: "BedwarsBoardLeave",
          onClick: () => {
            (0, Gb.d)()
          },
          children: [(0, Jb.jsx)(kb.b, {
            name: "arrow-left"
          }), " ", Vb(`${eb}leave`)]
        }),
        meta: (0, Jb.jsxs)(Jb.Fragment, {
          children: [Fb && (0, Jb.jsx)("span", {
            children: Fb
          }), wb && (0, Jb.jsx)("span", {
            className: "BedwarsBoardMutation",
            children: wb
          })]
        }),
        footer: (0, Jb.jsxs)(Jb.Fragment, {
          children: [(0, Jb.jsx)("span", {
            className: "BedwarsBoardWatching",
            children: rb.length > 0 && (0, Jb.jsxs)(Jb.Fragment, {
              children: [(0, Jb.jsx)(kb.b, {
                name: "eye"
              }), " ", Vb(`${eb}watching`, {
                count: rb.length
              }), " ", (0, Jb.jsx)("span", {
                className: "BedwarsBoardWatchingNames",
                children: rb.map(fb).join(", ")
              })]
            })
          }), (0, Jb.jsx)(ab.e, {
            onClick: () => {
              (0, Hb.m)(), Xb.c.set({
                openEverythingMenuName: Ab.p.LOBBY_LEADERBOARD
              })
            },
            children: Vb(`${eb}lobbyAndPlayers`)
          })]
        }),
        children: zb.map((bb => (0, Jb.jsx)(Ob, {
          team: bb,
          mine: bb[0] === Tb,
          rows: Sb.filter((Lb => Lb[2] === bb[0]))
        }, bb[0])))
      })
    }

    function Ob(bb) {
      let {
        team: [Lb, Qb, Yb, , Vb],
        mine: Hb,
        rows: Sb
      } = bb;
      const {
        t: rb
      } = (0, lb.F)(), fb = (0, sb.q)(), Ab = (0, sb.l)(), Fb = (0, Tb.g)("lobbyLeaderboardRows"), wb = (0, Tb.g)("players"), Xb = [{
        key: "name",
        header: (0, Jb.jsxs)("span", {
          className: "MatchBoardTeam",
          children: [(0, Jb.jsxs)("span", {
            className: "BedwarsBoardTeamName",
            children: [(0, Jb.jsx)(Ib, {
              team: Lb,
              gone: "gone" === Qb
            }), (0, gb.k)(rb, Lb), Hb && (0, Jb.jsxs)("span", {
              className: "MatchBoardYou",
              children: [" \xb7 ", rb(`${eb}you`)]
            })]
          }), (0, Jb.jsxs)("span", {
            className: "BedwarsBoardBed",
            children: ["gone" !== Qb && (0, Jb.jsxs)(Jb.Fragment, {
              children: [(0, Jb.jsx)(kb.b, {
                name: "check"
              }), " ", rb(`${eb}bed`)]
            }), "gone" === Qb && !Vb && rb(`${eb}alive`, {
              players: String(Yb)
            }), "gone" === Qb && Vb && rb(`${eb}out`)]
          })]
        })
      }, {
        key: "kills",
        header: (0, Jb.jsx)("abbr", {
          title: rb(`${eb}kills`),
          children: rb(`${eb}killsShort`)
        })
      }, {
        key: "finalKills",
        header: (0, Jb.jsx)("abbr", {
          title: rb(`${eb}finalKills`),
          children: rb(`${eb}finalKillsShort`)
        })
      }, {
        key: "beds",
        header: (0, Jb.jsx)("abbr", {
          title: rb(`${eb}bedsBroken`),
          children: rb(`${eb}bedsShort`)
        })
      }];
      return (0, Jb.jsx)(Nb.c, {
        className: mb()("BedwarsBoardCard", {
          Mine: Hb
        }),
        columns: Xb,
        teamStyle: (0, gb.l)(Lb),
        rows: Sb,
        getRowKey: bb => bb[0],
        renderRow: bb => {
          let [Lb, Qb, , Yb, Vb, Hb, Sb] = bb;
          return (0, Jb.jsx)(Nb.b, {
            playerId: Lb,
            name: hb(wb.byId[Lb], fb(Qb)),
            mine: Lb === Ab,
            dead: "alive" !== Sb,
            note: tb(Fb[Lb]),
            values: [Yb, Vb, Hb]
          })
        }
      })
    }

    function Bb(bb) {
      return 3 === bb || 5 === bb || 6 === bb
    }

    function hb(bb, Lb) {
      var Qb;
      if ((null === bb || void 0 === bb ? void 0 : bb.name) !== Lb) return Lb;
      const Yb = null === (Qb = bb.cosmetics) || void 0 === Qb ? void 0 : Qb.nameColour;
      return (0, Jb.jsx)(ib.d, {
        text: (0, Fb.r)(bb.ranks, Lb, Yb === wb.d ? void 0 : Yb)
      })
    }

    function tb(bb) {
      var Lb, Qb;
      const Yb = null === bb || void 0 === bb || null === (Lb = bb.values) || void 0 === Lb ? void 0 : Lb.rank,
        Vb = null === bb || void 0 === bb || null === (Qb = bb.values) || void 0 === Qb ? void 0 : Qb.mmrDisplay;
      return void 0 === Yb || void 0 === Vb ? null : (0, Jb.jsxs)(Jb.Fragment, {
        children: [(0, Jb.jsx)(ib.d, {
          text: Yb
        }), " \xb7 ", (0, Jb.jsx)(ib.d, {
          text: Vb
        })]
      })
    }
    var Cb = Qb(42986);
    const qb = ["bedDestroyed", "teamEliminated", "upgrade", "alarm", "death"];

    function ub(bb) {
      return `bedwars:${bb}`
    }
    class cb extends Pb.e {
      constructor() {
        super(ub, {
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
      JF(bb, Lb) {
        switch (bb) {
          case "bedwarsHud":
            return this.receiveHud(Lb), !0;
          case Vb: {
            const bb = Lb;
            return this.set("lobby", {
              wire: bb,
              startsAt: "lobby" === bb[0] ? (0, Cb.c)(bb[2], this.get("lobby").startsAt) : 0
            }), !0
          }
          case "bedwarsRoundEnd": {
            const bb = Lb;
            return this.set("roundEnd", {
              wire: bb,
              lobbyAt: "roundEnd" === bb[0] ? performance.now() + bb[9] : 0
            }), !0
          }
          case "bedwarsLeaderboard": {
            const [bb, Qb] = Lb;
            return this.set("leaderboard", bb), this.set("spectators", Qb), !0
          }
          case "bedwarsEvent":
            return this.receiveEvent(Lb), !0;
          default:
            return !1
        }
      }
      receiveHud(bb) {
        var Lb;
        const Qb = this.get("hud"),
          Yb = (null === (Lb = Qb.wire) || void 0 === Lb ? void 0 : Lb[0]) === bb[0];
        if (Qb.wire && !Yb && "lobby" === bb[0]) {
          for (const bb of qb) this.set(bb, null);
          this.set("eliminations", [])
        }
        const Vb = new Map(Yb && Qb.wire ? Qb.wire[6].map(((bb, Lb) => {
            let [Yb] = bb;
            return [Yb, Qb.scheduleAt[Lb]]
          })) : []),
          [Hb, Sb] = bb[7];
        this.set("hud", {
          wire: bb,
          scheduleAt: bb[6].map((bb => {
            var Lb;
            let [Qb, Yb] = bb;
            return (0, Cb.c)(Yb, null !== (Lb = Vb.get(Qb)) && void 0 !== Lb ? Lb : 0)
          })),
          shrinkAt: "scheduled" === Hb ? (0, Cb.c)(Sb, Qb.shrinkAt) : 0
        })
      }
      receiveEvent(bb) {
        switch (bb[0]) {
          case "finalKill":
            this.set("finalKills", [...this.get("finalKills").slice(-11), this.entry(bb)]);
            break;
          case "bedDestroyed":
            this.set("bedDestroyed", this.entry(bb));
            break;
          case "teamEliminated": {
            const Lb = this.entry(bb);
            this.set("teamEliminated", Lb), this.set("eliminations", [...this.get("eliminations"), Lb]);
            break
          }
          case "upgrade":
            this.set("upgrade", this.entry(bb));
            break;
          case "alarm":
            this.set("alarm", this.entry(bb));
            break;
          case "death":
            this.set("death", this.entry(bb))
        }
      }
    }
    var yb = Qb(42993),
      Wb = Qb(42997),
      Db = Qb(43002);

    function Ub(bb) {
      let {
        store: Lb,
        votes: Qb
      } = bb;
      const Yb = (0, Pb.h)(Lb, "lobby");
      if ("lobby" !== Yb.wire[0]) return null;
      const Vb = Yb.wire;
      return (0, Jb.jsx)(yb.e, {
        status: (0, Jb.jsx)(Zb, {
          wire: Vb,
          startsAt: Yb.startsAt
        }),
        cards: Vb[7].length > 0 && (0, Jb.jsx)(Db.d, {
          maps: Vb[7],
          myVoteWeight: Vb[8],
          mapAdd: Vb[9],
          votes: Qb,
          imageDir: "bedwars",
          className: "BedwarsVoteStrip",
          mutationLabel: bb => "" === bb ? null : bb
        })
      })
    }
    const Zb = (0, Yb.memo)((function(bb) {
      let {
        wire: Lb,
        startsAt: Qb
      } = bb;
      const [, Yb, , Vb, Hb, Sb, rb] = Lb, {
        t: fb
      } = (0, lb.F)();
      return (0, Jb.jsxs)(Wb.i, {
        waiting: "waiting" === Yb,
        startsAt: Qb,
        children: [Sb.length > 0 && (0, Jb.jsxs)("span", {
          className: "BedwarsLobbyTeams",
          children: [(0, Jb.jsx)("span", {
            className: "BedwarsLobbyPads",
            children: Sb.map((bb => {
              let [Lb, Qb, Yb] = bb;
              return (0, Jb.jsx)(Wb.b, {
                className: "BedwarsLobbyPad",
                label: rb === Lb ? (0, gb.k)(fb, Lb) : void 0,
                title: (0, gb.k)(fb, Lb),
                count: Qb,
                cap: Yb,
                mine: rb === Lb,
                style: (0, gb.l)(Lb)
              }, Lb)
            }))
          }), (0, Jb.jsx)(Wb.l, {
            onPad: "" !== rb
          })]
        }), 0 === Sb.length && (0, Jb.jsx)(Wb.f, {
          count: Vb,
          max: Hb
        })]
      })
    }));
    var nb = Qb(1804),
      vb = Qb(39984),
      Rb = Qb(37009),
      db = Qb(43010),
      bL = Qb(43019);

    function LL(bb) {
      let {
        moments: Lb
      } = bb;
      const {
        t: Qb
      } = (0, lb.F)(), {
        isTouchScreen: Yb
      } = (0, Xb.m)(["isTouchScreen"]), {
        bedLost: Vb,
        stamp: Hb
      } = Lb;
      return (0, Jb.jsxs)(Jb.Fragment, {
        children: [null !== Vb && (0, Jb.jsx)("div", {
          className: "BedwarsBedLostEdge"
        }, Vb), null !== Hb && (0, Jb.jsx)(bL.c, {
          place: Yb ? "BelowCrosshair" : "OverHotbar",
          children: (0, Jb.jsxs)("div", {
            className: "BedwarsFinalKillStamp",
            children: [(0, Jb.jsxs)("b", {
              className: "SmallTextBold",
              children: [(0, Jb.jsx)(kb.b, {
                name: "skull"
              }), Qb(`${gb.f}finalKill`)]
            }), (0, Jb.jsx)("span", {
              className: "SmallTextBold",
              children: Hb.victimName
            })]
          }, Hb.id)
        })]
      })
    }

    function QL(bb) {
      let {
        myTeam: Lb
      } = bb;
      const {
        t: Qb
      } = (0, lb.F)();
      return (0, Jb.jsxs)("div", {
        className: "BedwarsBedLostBanner",
        children: [(0, Jb.jsxs)("div", {
          className: "BedwarsBedLostTitle FullyFancyText",
          children: [(0, Jb.jsx)("span", {
            className: "BedwarsBedLostItem",
            children: (0, Jb.jsx)(xb.c, {
              itemName: (0, gb.g)(Lb),
              amount: 0
            })
          }), Qb(`${gb.f}yourBedDestroyed`)]
        }), (0, Jb.jsx)("div", {
          className: "BedwarsBedLostSub SmallTextBold",
          children: Qb(`${gb.f}noMoreRespawns`)
        })]
      })
    }

    function YL(bb) {
      let {
        hud: Lb,
        wire: Qb,
        moments: Vb
      } = bb;
      const [Hb, Sb] = (0, Yb.useState)(null), [rb, fb] = (0, Yb.useState)(null), {
        top: mb
      } = (0, Rb.m)(rb, Hb);
      (0, db.b)(rb, mb);
      const [, , , Ab, , Fb, wb, Xb] = Qb, Gb = "scheduled" === Xb[0] && (0 === wb.length || Lb.shrinkAt < Lb.scheduleAt[0]);
      return (0, Jb.jsxs)("div", {
        ref: Sb,
        className: "BedwarsTopHud",
        style: null === mb ? void 0 : {
          top: mb
        },
        children: [(0, Jb.jsxs)("div", {
          ref: fb,
          className: "BedwarsTopStatus",
          children: [(0, Jb.jsx)("div", {
            className: "BedwarsTeamStrip",
            children: (0, gb.C)(Fb, Ab).map((bb => (0, Jb.jsx)(VL, {
              team: bb,
              mine: bb[0] === Ab,
              flashing: Vb.flashes.has(bb[0])
            }, bb[0])))
          }), (0, Jb.jsxs)("div", {
            className: "BedwarsPhaseRow",
            children: [wb.length > 0 && !Gb && (0, Jb.jsx)(HL, {
              phase: wb[0][0],
              endsAt: Lb.scheduleAt[0]
            }), "collapsing" === Xb[0] && (0, Jb.jsx)(SL, {
              endsAt: 0
            }), Gb && (0, Jb.jsx)(SL, {
              endsAt: Lb.shrinkAt
            })]
          })]
        }), null !== Vb.bedLost && (0, Jb.jsx)(QL, {
          myTeam: Ab
        }, Vb.bedLost), null !== Vb.toast && (0, Jb.jsx)(rL, {
          toast: Vb.toast
        }, Vb.toast.id)]
      })
    }

    function VL(bb) {
      let {
        team: Lb,
        mine: Qb,
        flashing: Yb
      } = bb;
      const {
        t: Vb
      } = (0, lb.F)(), {
        isTouchScreen: Hb
      } = (0, Xb.m)(["isTouchScreen"]), [Sb, rb, fb, Ab, Fb] = Lb, wb = "gone" !== rb;
      return (0, Jb.jsxs)("div", {
        className: mb()("BedwarsTeamChip", {
          Mine: Qb,
          Out: Fb,
          NoBed: !wb && !Fb,
          Flash: Yb
        }),
        style: (0, gb.l)(Sb),
        children: [Fb && (0, Jb.jsx)(kb.b, {
          name: "xmark",
          className: "BedwarsTeamChipX"
        }), !Fb && wb && (0, Jb.jsx)("span", {
          className: "BedwarsTeamChipBed",
          children: (0, Jb.jsx)(xb.c, {
            itemName: (0, gb.g)(Sb),
            amount: 0
          })
        }), !Fb && !wb && (0, Jb.jsx)("span", {
          className: "BedwarsTeamChipCount",
          children: fb
        }), !Fb && Ab > 1 && (0, Jb.jsx)("span", {
          className: "BedwarsTeamChipPips",
          children: Array.from({
            length: Ab
          }, ((bb, Lb) => (0, Jb.jsx)("i", {
            className: mb()({
              On: Lb < fb
            })
          }, Lb)))
        }), Qb && !Hb && (0, Jb.jsx)("span", {
          className: "BedwarsYouTag",
          children: Vb(`${gb.f}you`)
        })]
      })
    }

    function HL(bb) {
      let {
        phase: Lb,
        endsAt: Qb
      } = bb;
      const {
        t: Yb
      } = (0, lb.F)(), Vb = (0, zb.h)(Qb), Hb = (0, gb.w)(Lb);
      return (0, Jb.jsxs)("div", {
        className: mb()("BedwarsPhaseChip SmallTextBold", {
          Red: "bedsGone" === Lb,
          Pulse: Vb <= 10
        }),
        children: [null !== Hb && (0, Jb.jsx)("span", {
          className: "BedwarsPhaseItem",
          children: (0, Jb.jsx)(xb.c, {
            itemName: Hb,
            amount: 0
          })
        }), null === Hb && (0, Jb.jsx)(kb.b, {
          name: "shield-halved",
          className: "BedwarsPhaseIcon"
        }), (0, Jb.jsx)("span", {
          children: (0, gb.h)(Yb, Lb)
        }), (0, Jb.jsx)("b", {
          children: (0, zb.c)(Vb)
        })]
      })
    }

    function SL(bb) {
      let {
        endsAt: Lb
      } = bb;
      const {
        t: Qb
      } = (0, lb.F)(), Yb = (0, zb.h)(Lb);
      return (0, Jb.jsxs)("div", {
        className: mb()("BedwarsPhaseChip Red SmallTextBold", {
          Pulse: 0 !== Lb && Yb <= 10
        }),
        children: [(0, Jb.jsx)(kb.b, {
          name: "triangle-exclamation",
          className: "BedwarsPhaseIcon"
        }), (0, Jb.jsx)("span", {
          children: Qb(0 === Lb ? `${gb.f}arenaCollapsing` : `${gb.f}arenaCollapse`)
        }), 0 !== Lb && (0, Jb.jsx)("b", {
          children: (0, zb.c)(Yb)
        })]
      })
    }

    function rL(bb) {
      let {
        toast: Lb
      } = bb;
      const {
        accent: Qb,
        iconItem: Yb,
        icon: Vb = "arrow-up",
        title: Hb,
        sub: Sb
      } = Lb, rb = "team" in Qb ? Qb.team : null;
      return (0, Jb.jsxs)("div", {
        className: mb()("BedwarsToast SmallTextBold", "tone" in Qb ? Qb.tone : "Team"),
        style: null === rb ? void 0 : (0, gb.l)(rb),
        children: [null !== Yb && (0, Jb.jsx)("span", {
          className: "BedwarsToastItem",
          children: (0, Jb.jsx)(xb.c, {
            itemName: Yb,
            amount: 0
          })
        }), null === Yb && (0, Jb.jsx)(kb.b, {
          name: Vb,
          className: "BedwarsToastIcon"
        }), (0, Jb.jsx)("span", {
          className: "BedwarsToastTitle",
          children: Hb
        }), "" !== Sb && (0, Jb.jsx)("span", {
          className: "BedwarsToastSub",
          children: Sb
        })]
      })
    }
    var fL = Qb(3813),
      mL = Qb(40172),
      AL = Qb(43028);
    const FL = "BedwarsWalletAboveBars";
    let wL = 1;

    function XL() {
      const bb = (0, fL.j)("currencyAmounts");
      return bb ? (0, Jb.jsx)(mL.e, {
        placement: "statBars",
        children: (0, Jb.jsx)(GL, {
          currencies: bb
        })
      }) : null
    }

    function GL(bb) {
      let {
        currencies: Lb
      } = bb;
      const [Qb, Vb] = (0, Yb.useState)(null), [Hb, Sb] = (0, Yb.useState)(null), rb = function(bb, Lb) {
        const [Qb, Vb] = (0, Yb.useState)(!1);
        return (0, Yb.useLayoutEffect)((() => {
          const Qb = null === bb || void 0 === bb ? void 0 : bb.closest(".BottomScreenStatBarList");
          if (!bb || !Lb || !Qb) return;
          const Yb = () => {
            const Yb = Qb.getBoundingClientRect(),
              Hb = Qb.querySelector(".BottomScreenStatBarWrapper"),
              Sb = Yb.left + Lb.getBoundingClientRect().width,
              rb = Hb ? Hb.getBoundingClientRect().left - 8 : Yb.right;
            Vb(rb - Sb < bb.scrollWidth)
          };
          Yb();
          const Hb = new ResizeObserver(Yb);
          Hb.observe(Qb), Hb.observe(bb), Hb.observe(Lb);
          const Sb = new MutationObserver(Yb);
          return Sb.observe(Qb, {
            childList: !0
          }), () => {
            Hb.disconnect(), Sb.disconnect()
          }
        }), [bb, Lb]), (0, Yb.useEffect)((() => (document.body.classList.toggle(FL, Qb), () => {
          document.body.classList.remove(FL)
        })), [Qb]), Qb
      }(Qb, Hb), fb = function(bb) {
        const Lb = (0, Tb.f)("inventory", gb.r),
          Qb = (0, Yb.useRef)(!1);
        null === Lb ? Qb.current = !1 : !Qb.current && (0, gb.v)(bb, Lb) && (Qb.current = !0);
        const Vb = Qb.current ? Lb : null;
        return (0, Yb.useMemo)((() => (0, gb.E)(bb, Vb)), [bb, Vb])
      }(Lb), Fb = function(bb) {
        var Lb, Qb;
        const {
          openEverythingMenuName: Vb
        } = (0, Xb.m)(["openEverythingMenuName"]), Hb = Vb === Ab.p.SHOP, [Sb, rb] = (0, Yb.useState)([]), fb = (0, Yb.useRef)({}), mb = (0, Yb.useRef)({}), Fb = (0, Yb.useRef)(0);
        (0, Yb.useEffect)((() => {
          let Lb = !1;
          for (const Yb of gb.d) {
            const Vb = bb[Yb],
              Sb = fb.current[Yb];
            var Qb;
            if (fb.current[Yb] = Vb, void 0 !== Sb && Vb > Sb && !Hb) mb.current[Yb] = (null !== (Qb = mb.current[Yb]) && void 0 !== Qb ? Qb : 0) + Vb - Sb, Lb = !0
          }
          Lb && (window.clearTimeout(Fb.current), Fb.current = window.setTimeout((() => {
            const bb = performance.now(),
              Lb = gb.d.flatMap((Lb => {
                var Qb;
                const Yb = null !== (Qb = mb.current[Lb]) && void 0 !== Qb ? Qb : 0;
                return Yb > 0 ? [{
                  id: wL++,
                  currency: Lb,
                  amount: Yb,
                  until: bb + 1200
                }] : []
              }));
            mb.current = {}, rb((Qb => [...Qb.filter((Lb => {
              let {
                until: Qb
              } = Lb;
              return Qb > bb
            })), ...Lb]))
          }), 600))
        }), [bb, Hb]), (0, Yb.useEffect)((() => () => {
          window.clearTimeout(Fb.current)
        }), []);
        const wb = performance.now(),
          Gb = Sb.filter((bb => {
            let {
              until: Lb
            } = bb;
            return Lb > wb
          }));
        return (0, AL.b)(null !== (Lb = null === (Qb = Gb[0]) || void 0 === Qb ? void 0 : Qb.until) && void 0 !== Lb ? Lb : 0), Gb
      }((0, Yb.useMemo)((() => (0, gb.E)(Lb, null)), [Lb]));
      return (0, Jb.jsxs)(Jb.Fragment, {
        children: [(0, Jb.jsx)("span", {
          ref: Sb,
          className: "BedwarsWalletReach"
        }), (0, Jb.jsx)("div", {
          ref: Vb,
          className: mb()("BedwarsWallet", {
            AboveBars: rb
          }),
          children: gb.d.map((bb => {
            const Lb = fb[bb];
            return (0, Jb.jsxs)("div", {
              className: mb()("BedwarsWalletChip", {
                Zero: 0 === Lb
              }),
              children: [(0, Jb.jsx)("span", {
                className: "BedwarsWalletIcon",
                children: (0, Jb.jsx)(xb.c, {
                  itemName: bb,
                  amount: 0
                })
              }), (0, Jb.jsx)("span", {
                className: "BedwarsWalletAmount SmallTextBold",
                children: Lb
              }), Fb.filter((Lb => Lb.currency === bb)).map((bb => (0, Jb.jsx)("span", {
                className: "BedwarsWalletFloater SmallTextBold",
                children: `+${bb.amount}`
              }, bb.id)))]
            }, bb)
          }))
        })]
      })
    }
    var TL = Qb(40241),
      kL = Qb(43034);
    const iL = {
      shown: null,
      waiting: []
    };
    let aL = 1;

    function lL(bb) {
      var Lb, Qb;
      const {
        t: Vb
      } = (0, lb.F)(), Hb = (0, sb.q)(), Sb = (0, sb.l)(), [rb, fb] = (0, Yb.useState)(iL), mb = (0, Yb.useRef)(0), [, Ab] = (0, Yb.useReducer)((bb => bb + 1), 0), [Fb, wb] = (0, Yb.useState)(new Map), [Xb, Gb] = (0, Yb.useState)(null), [kb, ib] = (0, Yb.useState)(null), ab = (0, Yb.useRef)(null);
      ab.current ??= NL(bb.get("hud"));
      const Nb = bb => {
        const Lb = performance.now();
        fb((Qb => function(bb, Lb) {
          return {
            ...bb,
            waiting: [...bb.waiting, Lb].slice(-4)
          }
        }(Qb, {
          ...bb,
          id: aL++,
          at: Lb
        })))
      };
      (0, TL.d)((() => {
        const bb = performance.now(),
          Lb = mb.current <= bb;
        mb.current = bb + 4e3, Lb && Ab()
      }));
      const xb = bb => {
          wb((Lb => new Map(Lb).set(bb, performance.now() + 1600)))
        },
        zb = (0, Yb.useRef)(null);
      (0, Tb.c)("localPlayerAliveSet", (Lb => {
        var Qb;
        if (!Lb) return void(zb.current ??= performance.now());
        const Yb = bb.get("death"),
          Sb = zb.current;
        if (zb.current = null, null === Sb || !Yb || !(0, kL.b)(Yb.at, Sb)) return;
        const [, rb, Ab, Fb, wb, Xb, , , Gb] = Yb.wire;
        if (Gb || "match" !== (null === (Qb = bb.get("hud").wire) || void 0 === Qb ? void 0 : Qb[0])) return;
        const Tb = "player" === rb && "" !== Ab,
          kb = {
            id: aL++,
            at: performance.now(),
            accent: Tb ? {
              team: wb
            } : {
              tone: "Red"
            },
            iconItem: Tb && "" !== Xb ? Xb : null,
            icon: "skull",
            title: Tb ? Vb("respawnPage:killedBy", {
              name: Hb(Fb)
            }) : pb(Vb, rb),
            sub: Tb ? Xb : "" === Fb ? "" : Vb(`${eb}lastHitBy`, {
              name: Hb(Fb)
            })
          };
        mb.current = 0, fb((bb => function(bb, Lb) {
          return {
            shown: {
              toast: Lb,
              until: Lb.at + 3e3
            },
            waiting: bb.waiting
          }
        }(bb, kb)))
      })), (0, nb.d)(ub("bedDestroyed"), (bb => {
        if (!bb) return;
        const [, Lb, Qb, , Yb, , Sb] = bb.wire;
        Sb ? Gb({
          until: performance.now() + 2500,
          value: bb.seq
        }) : (xb(Lb), "phase" !== Qb && Nb({
          accent: {
            team: Lb
          },
          iconItem: (0, gb.g)(Lb),
          title: Vb(`${gb.f}bedDestroyed`, {
            team: (0, gb.k)(Vb, Lb)
          }),
          sub: "" === Yb ? "" : Vb(`${gb.f}byPlayer`, {
            name: Hb(Yb)
          })
        }))
      })), (0, nb.d)(ub("teamEliminated"), (Lb => {
        var Qb;
        const Yb = null === (Qb = bb.get("hud").wire) || void 0 === Qb ? void 0 : Qb[3];
        if (!Lb || Lb.wire[1] === Yb) return;
        const Hb = Lb.wire[1];
        xb(Hb), Nb({
          accent: {
            team: Hb
          },
          iconItem: (0, gb.g)(Hb),
          title: Vb(`${gb.f}teamEliminated`, {
            team: (0, gb.k)(Vb, Hb)
          }),
          sub: ""
        })
      })), (0, nb.d)(ub("finalKills"), (bb => {
        const Lb = bb.at(-1);
        Lb && Lb.wire[1] === Sb && ib({
          until: performance.now() + 1800,
          value: {
            id: Lb.seq,
            victimName: Hb(Lb.wire[5])
          }
        })
      })), (0, nb.d)(ub("upgrade"), (bb => {
        if (!bb) return;
        const [, Lb, Qb, Yb, rb] = bb.wire;
        if (Lb === Sb) return;
        const fb = (0, gb.n)(Vb, Yb, rb);
        Nb({
          accent: {
            tone: "Cyan"
          },
          iconItem: null,
          title: "" === Lb ? Vb(`${gb.f}upgradeFree`, {
            upgrade: fb
          }) : Vb(`${gb.f}upgradeBought`, {
            name: Hb(Qb),
            upgrade: fb
          }),
          sub: ""
        })
      })), (0, nb.d)(ub("hud"), (bb => {
        var Lb;
        const Qb = NL(bb),
          Yb = performance.now();
        if ("match" === (null === (Lb = bb.wire) || void 0 === Lb ? void 0 : Lb[0]))
          for (const [Sb, rb] of null !== (Hb = ab.current) && void 0 !== Hb ? Hb : []) {
            var Hb;
            !Qb.has(Sb) && rb <= Yb + 2e3 && Nb({
              accent: {
                tone: "bedsGone" === Sb ? "Red" : "Cyan"
              },
              iconItem: (0, gb.w)(Sb),
              title: (0, gb.h)(Vb, Sb),
              sub: Vb(`${gb.f}phaseReached_${Sb}`)
            })
          }
        ab.current = Qb
      }));
      const Pb = performance.now(),
        Jb = mb.current > Pb,
        {
          shown: Kb
        } = rb,
        Mb = null !== Kb && Kb.until > Pb;
      (0, Yb.useEffect)((() => {
        const bb = performance.now();
        fb((Lb => function(bb, Lb, Qb) {
          const {
            shown: Yb,
            waiting: Vb
          } = bb, Hb = null !== Yb && Yb.until > Lb;
          if (Qb > Lb) return Hb ? {
            shown: null,
            waiting: Vb.length < 4 ? [Yb.toast, ...Vb] : Vb
          } : bb;
          if (Hb) return bb;
          const Sb = Vb.filter((bb => {
            let {
              at: Yb
            } = bb;
            return Lb - Math.max(Yb, Qb) < 15e3
          }));
          if (0 === Sb.length) return null === Yb && 0 === Vb.length ? bb : iL;
          const [rb, ...fb] = Sb;
          return {
            shown: {
              toast: rb,
              until: Lb + (fb.length > 0 ? 2e3 : 3e3)
            },
            waiting: fb
          }
        }(Lb, bb, mb.current)))
      }), [rb, Mb, Jb]);
      const ob = new Map([...Fb].filter((bb => {
          let [, Lb] = bb;
          return Lb > Pb
        }))),
        jb = [Mb ? Kb.until : 0, ...ob.values(), null !== (Lb = null === Xb || void 0 === Xb ? void 0 : Xb.until) && void 0 !== Lb ? Lb : 0, null !== (Qb = null === kb || void 0 === kb ? void 0 : kb.until) && void 0 !== Qb ? Qb : 0, Jb && rb.waiting.length > 0 ? mb.current : 0].filter((bb => bb > Pb));
      return (0, AL.b)(jb.length > 0 ? Math.min(...jb) : 0), {
        toast: Mb ? Kb.toast : null,
        flashes: ob,
        bedLost: Xb && Xb.until > Pb ? Xb.value : null,
        stamp: kb && kb.until > Pb ? kb.value : null
      }
    }

    function NL(bb) {
      var Lb, Qb;
      return new Map((null !== (Lb = null === (Qb = bb.wire) || void 0 === Qb ? void 0 : Qb[6]) && void 0 !== Lb ? Lb : []).map(((Lb, Qb) => {
        let [Yb] = Lb;
        return [Yb, bb.scheduleAt[Qb]]
      })))
    }

    function sL(bb) {
      let {
        store: Lb
      } = bb;
      const Qb = (0, Pb.h)(Lb, "hud"),
        Vb = (0, sb.p)(),
        Hb = lL(Lb),
        {
          t: Sb
        } = (0, lb.F)();
      ! function(bb, Lb) {
        (0, Yb.useEffect)((() => (0, vb.p)({
          mark: (Qb, Yb) => function(bb, Lb, Qb, Yb) {
            const Vb = null === Lb.victim.id ? (0, gb.y)(Lb.withItem) : null;
            if (null !== Vb) return {
              tag: null,
              className: "BedwarsBedRow",
              victimName: Yb(`${gb.f}bedRow`, {
                team: (0, gb.k)(Yb, Vb)
              })
            };
            const Hb = Lb.killer.id !== Lb.victim.id && bb.get("leaderboard").some((bb => {
              let [Qb] = bb;
              return Qb === Lb.killer.id
            }));
            return bb.get("finalKills").some((bb => {
              let {
                at: Yb,
                wire: Vb
              } = bb;
              return Vb[4] === Lb.victim.id && (!Hb || Vb[1] === Lb.killer.id) && Math.abs(Yb - Qb) < 1e3
            })) ? {
              tag: Yb(`${gb.f}finalTag`),
              className: null,
              victimName: null
            } : null
          }(bb, Qb, Yb, Lb)
        })), [bb, Lb]), (0, nb.d)(ub("finalKills"), vb.k)
      }(Lb, Sb);
      const rb = Qb.wire;
      if (!rb || "match" !== rb[0] || Vb) return null;
      const fb = rb[4];
      return (0, Jb.jsxs)("div", {
        className: "BedwarsHud",
        children: [(0, Jb.jsx)(YL, {
          hud: Qb,
          wire: rb,
          moments: Hb
        }), !fb && (0, Jb.jsxs)(Jb.Fragment, {
          children: [(0, Jb.jsx)(XL, {}), (0, Jb.jsx)(LL, {
            moments: Hb
          })]
        })]
      })
    }
    var xL = Qb(43038),
      zL = Qb(37e3),
      PL = Qb(43045);

    function gL(bb) {
      var Lb;
      let {
        store: Qb,
        state: Yb
      } = bb;
      const {
        t: Vb
      } = (0, lb.F)(), Hb = (0, sb.q)(), Sb = (0, kL.e)((0, Pb.h)(Qb, "death"), Yb.alive), rb = (0, Pb.h)(Qb, "hud").wire, fb = ob(Qb);
      (0, zL.f)(Yb.showing);
      const [, Ab = "other", Fb = "", wb = "", Xb = "", Gb = "", Tb = []] = null !== Sb && void 0 !== Sb ? Sb : [], kb = "player" === Ab && "" !== Fb, ib = null === rb || void 0 === rb || null === (Lb = rb[5].find((bb => {
        let [Lb] = bb;
        return Lb === rb[3]
      }))) || void 0 === Lb ? void 0 : Lb[1], ab = kb && (0, Jb.jsxs)(Jb.Fragment, {
        children: [Gb && (0, Jb.jsxs)(Jb.Fragment, {
          children: [(0, Jb.jsx)("span", {
            className: "BedwarsDeathItem",
            children: (0, Jb.jsx)(xb.c, {
              itemName: Gb,
              amount: 0
            })
          }), (0, Jb.jsx)("span", {
            children: Gb
          }), (0, Jb.jsx)("span", {
            children: "\xb7"
          })]
        }), (0, Jb.jsx)(Ib, {
          team: Xb
        }), (0, Jb.jsx)("span", {
          children: (0, gb.k)(Vb, Xb)
        })]
      }), Nb = !kb && "" !== wb && Vb(`${eb}lastHitBy`, {
        name: Hb(wb)
      });
      return (0, Jb.jsxs)("div", {
        className: "BedwarsDeathCard MatchDeathCard",
        style: kb ? (0, gb.l)(Xb) : void 0,
        children: [fb && (0, Jb.jsx)("div", {
          className: "BedwarsDeathResult",
          children: (0, Jb.jsx)(jb, {
            result: fb
          })
        }), (0, Jb.jsx)(PL.b, {
          killerId: kb ? Fb : null,
          eyebrow: kb && Vb(`${eb}killedBy`),
          title: kb ? Hb(wb) : pb(Vb, Ab),
          detail: ab || Nb,
          state: Yb
        }), (0, Jb.jsxs)("div", {
          className: "BedwarsDeathLife",
          children: [rb && ib && (0, Jb.jsxs)("span", {
            className: mb()("BedwarsDeathChip SmallTextBold", "gone" === ib ? "Bad" : "Good"),
            children: [(0, Jb.jsx)(Ib, {
              team: rb[3],
              gone: "gone" === ib
            }), Vb("gone" === ib ? `${eb}bedGoneLastLife` : `${eb}bedSafe`)]
          }), Sb && Tb.map((bb => (0, Jb.jsx)(JL, {
            loss: bb
          }, bb[0]))), Sb && 0 === Tb.length && (0, Jb.jsx)("span", {
            className: "BedwarsDeathChip SmallTextBold Dim",
            children: Vb(`${eb}nothingLost`)
          })]
        }), (0, Jb.jsx)("div", {
          className: "BedwarsDeathStatus FullyFancyText",
          children: Yb.status
        })]
      })
    }

    function JL(bb) {
      let {
        loss: [Lb, Qb, Yb]
      } = bb;
      const {
        t: Vb
      } = (0, lb.F)();
      return (0, Jb.jsxs)("span", {
        className: "BedwarsDeathChip SmallTextBold",
        children: ["" !== Yb && (0, Jb.jsx)("span", {
          className: "BedwarsDeathItem",
          children: (0, Jb.jsx)(xb.c, {
            itemName: `${Yb} ${Lb}`,
            amount: 0
          })
        }), Vb(`${eb}tool_${Lb}`), ": ", (0, Jb.jsx)("s", {
          children: Qb
        }), "" !== Yb && ` \u2192 ${Yb}`]
      })
    }

    function eL(bb) {
      var Lb;
      let {
        store: Qb,
        actions: Yb,
        showing: Vb
      } = bb;
      const {
        t: Hb
      } = (0, lb.F)(), Sb = (0, Pb.h)(Qb, "hud").wire, rb = (0, Pb.h)(Qb, "eliminations"), fb = (0, Pb.h)(Qb, "leaderboard"), mb = ob(Qb), Ab = (0, sb.l)(), Fb = null !== Sb && (null !== mb || "match" === Sb[0] && Sb[4]) && "" !== Sb[3];
      if ((0, zL.f)(Vb && Fb), !Sb || !Fb) return (0, Jb.jsx)(Jb.Fragment, {
        children: Yb
      });
      const wb = Sb[3],
        Xb = null === (Lb = rb.find((bb => bb.wire[1] === wb))) || void 0 === Lb ? void 0 : Lb.wire,
        Gb = fb.find((bb => bb[0] === Ab));
      return (0, Jb.jsxs)("div", {
        className: "BedwarsEliminated",
        children: [(0, Jb.jsxs)("div", {
          className: "BedwarsEliminatedCard",
          children: [mb && (0, Jb.jsx)(jb, {
            result: mb
          }), !mb && (0, Jb.jsxs)(Jb.Fragment, {
            children: [(0, Jb.jsxs)("div", {
              className: "BedwarsEliminatedTitle FullyFancyText",
              children: [(0, Jb.jsx)(kb.b, {
                name: "skull"
              }), Hb(`${eb}eliminated`)]
            }), (0, Jb.jsxs)("div", {
              className: "BedwarsEliminatedPlace FullyFancyText",
              children: [Xb && (0, Jb.jsxs)(Jb.Fragment, {
                children: ["#", Xb[2], " ", (0, Jb.jsx)("span", {
                  children: Hb(`${eb}ofTeams`, {
                    teams: String(Xb[3])
                  })
                })]
              }), !Xb && (0, Jb.jsx)("span", {
                children: Hb(`${eb}teamPlaysOn`)
              })]
            })]
          }), Gb && (0, Jb.jsxs)("div", {
            className: "BedwarsEliminatedStats",
            children: [(0, Jb.jsx)(sb.i, {
              value: String(Gb[4]),
              label: Hb(`${eb}finalKills`)
            }), (0, Jb.jsx)(sb.i, {
              value: String(Gb[5]),
              label: Hb(`${eb}bedsBroken`)
            }), (0, Jb.jsx)(sb.i, {
              value: String(Gb[3]),
              label: Hb(`${eb}kills`)
            })]
          })]
        }), (0, Jb.jsx)("div", {
          className: "BedwarsEliminatedActions",
          children: Yb
        })]
      })
    }
    var KL = Qb(2722),
      pL = Qb(36951),
      ML = Qb(5731),
      oL = Qb(40174),
      jL = Qb(36801),
      IL = Qb(6106),
      EL = Qb(43053);

    function OL(bb) {
      var Lb;
      let {
        store: Qb
      } = bb;
      const Vb = (0, Pb.h)(Qb, "roundEnd"),
        [Hb, , , Sb = ""] = null !== (Lb = (0, Pb.h)(Qb, "hud").wire) && void 0 !== Lb ? Lb : [],
        rb = (0, Tb.g)("localPlayerAlive"),
        fb = (0, zb.h)(Vb.lobbyAt),
        mb = (0, sb.p)(),
        [Ab, Fb] = (0, Yb.useState)(0),
        {
          isUiHidden: wb
        } = (0, Xb.m)(["isUiHidden"]),
        Gb = !1 === (0, ML.j)(),
        kb = "roundEnd" === Vb.wire[0] && "ended" === Hb && rb && fb > 0 && !mb && Ab !== Vb.lobbyAt && !wb && Gb;
      return (0, zL.p)(kb), (0, Jb.jsx)(jL.d, {
        showing: kb,
        globallyUniqueKey: "BedwarsResults",
        children: "roundEnd" === Vb.wire[0] && (0, Jb.jsx)(BL, {
          wire: Vb.wire,
          myTeam: Sb,
          secondsLeft: fb,
          close: () => {
            Fb(Vb.lobbyAt)
          }
        })
      })
    }

    function BL(bb) {
      let {
        wire: Lb,
        myTeam: Qb,
        secondsLeft: Vb,
        close: Hb
      } = bb;
      const {
        t: Sb
      } = (0, lb.F)(), rb = (0, oL.e)(), fb = (0, pL.l)(), [Ab] = (0, Yb.useState)((() => performance.now())), Fb = (0, zL.m)(Ab), [, wb, , Xb, Gb, Tb, ib, Nb, xb, zb] = Lb;
      return (0, Jb.jsx)(IL.d, {
        close: Hb,
        togglePointerLock: !1,
        closeOnPressBackground: !1,
        className: "BedwarsResultsScreen MatchResultsScreen",
        children: (0, Jb.jsxs)("section", {
          className: mb()("BedwarsResults", "win" === wb ? "Won" : "Lost"),
          role: "dialog",
          "aria-modal": "true",
          "aria-labelledby": "bedwarsResultsTitle",
          children: [(0, Jb.jsxs)("header", {
            id: "bedwarsResultsTitle",
            className: "BedwarsResultsTop",
            children: [(0, Jb.jsx)(sb.f, {
              children: Mb(Sb, Lb)
            }), "spectated" !== wb && "" !== Xb && (0, Jb.jsx)("div", {
              className: "BedwarsResultsWhy SmallTextBold",
              style: (0, gb.l)(Xb),
              children: Sb(`${eb}teamWins`, {
                team: (0, gb.k)(Sb, Xb)
              })
            })]
          }), (0, Jb.jsxs)("div", {
            className: "BedwarsResultsMid",
            children: [Tb && (0, Jb.jsx)(hL, {
              mvp: Tb
            }), "spectated" !== wb && (0, Jb.jsxs)("div", {
              className: "BedwarsResultsYou",
              children: [(0, Jb.jsx)(sb.i, {
                value: String(Nb),
                label: Sb(`${eb}finalKills`)
              }), (0, Jb.jsx)(sb.i, {
                value: String(xb),
                label: Sb(`${eb}bedsBroken`)
              }), (0, Jb.jsx)(sb.i, {
                value: String(ib),
                label: Sb(`${eb}kills`)
              })]
            }), Gb.length > 0 && (0, Jb.jsx)("ol", {
              className: "BedwarsResultsPlaces",
              children: Gb.map((bb => (0, Jb.jsx)(tL, {
                entry: bb,
                mine: bb[0] === Qb && "spectated" !== wb
              }, bb[0])))
            })]
          }), (0, Jb.jsxs)("div", {
            className: "BedwarsResultsActions",
            children: [(0, Jb.jsxs)(ab.S, {
              onClick: KL.f,
              disabled: !Fb,
              touchPressOn: "pointerup",
              children: [(0, Jb.jsx)(kb.b, {
                name: "door-open"
              }), " ", Sb(`${eb}leave`)]
            }), (0, Jb.jsx)(ab.e, {
              onClick: Hb,
              disabled: !Fb,
              touchPressOn: "pointerup",
              children: Sb("sessionBasedGame:stayInLobby")
            }), (0, Jb.jsxs)(ab.m, {
              className: "BedwarsResultsPlayAgain",
              onClick: rb,
              disabled: !Fb,
              padDefaultFocus: !0,
              touchPressOn: "pointerup",
              children: [(0, Jb.jsx)(EL.e, {
                secondsLeft: Vb,
                totalSeconds: Math.round(zb / 1e3),
                done: !1
              }), Sb("respawnPage:playAgain")]
            })]
          }), null !== fb && (0, Jb.jsx)(pL.i, {
            offer: fb
          })]
        })
      })
    }

    function hL(bb) {
      let {
        mvp: [Lb, Qb, Yb, , , Vb, Hb]
      } = bb;
      const {
        t: Sb
      } = (0, lb.F)(), rb = (0, sb.q)();
      return (0, Jb.jsxs)("div", {
        className: "BedwarsResultsMvp",
        style: (0, gb.l)(Yb),
        children: [(0, Jb.jsx)("span", {
          className: "BedwarsResultsCrown",
          children: (0, Jb.jsx)(kb.b, {
            name: "crown"
          })
        }), (0, Jb.jsx)("div", {
          className: "BedwarsResultsMvpHead",
          children: (0, Jb.jsx)(sb.e, {
            playerId: Lb
          })
        }), (0, Jb.jsx)("div", {
          className: "BedwarsResultsMvpLabel SmallTextBold",
          children: Sb(`${eb}mvp`)
        }), (0, Jb.jsx)("div", {
          className: "BedwarsResultsMvpName SmallTextBold",
          children: rb(Qb)
        }), (0, Jb.jsx)("div", {
          className: "BedwarsResultsMvpStats SmallTextBold",
          children: Sb(`${eb}mvpStats`, {
            finalKills: String(Vb),
            beds: String(Hb)
          })
        })]
      })
    }

    function tL(bb) {
      let {
        entry: [Lb, Qb],
        mine: Yb
      } = bb;
      const {
        t: Vb
      } = (0, lb.F)();
      return (0, Jb.jsxs)("li", {
        className: mb()("BedwarsResultsPlace SmallTextBold", {
          Mine: Yb
        }),
        style: (0, gb.l)(Lb),
        children: [(0, Jb.jsxs)("span", {
          className: "BedwarsResultsPlaceNumber",
          children: ["#", Qb]
        }), (0, Jb.jsx)(Ib, {
          team: Lb
        }), (0, Jb.jsx)("span", {
          className: "BedwarsResultsPlaceTeam",
          children: (0, gb.k)(Vb, Lb)
        })]
      })
    }

    function CL(bb) {
      var Lb, Qb;
      let {
        store: Vb
      } = bb;
      const Sb = "lobby" !== (null !== (Lb = null === (Qb = (0, Pb.h)(Vb, "hud").wire) || void 0 === Qb ? void 0 : Qb[0]) && void 0 !== Lb ? Lb : "lobby");
      return (0, xL.c)(Sb), (0, Yb.useEffect)((() => {
        const bb = (0, Hb.I)((bb => (0, Jb.jsx)(gL, {
            store: Vb,
            state: bb
          })), {
            closesOnRespawn: !0
          }),
          Lb = (0, Hb.D)(((bb, Lb) => (0, Jb.jsx)(eL, {
            store: Vb,
            actions: bb,
            showing: Lb
          })));
        return () => {
          bb(), Lb()
        }
      }), [Vb]), (0, Jb.jsx)(OL, {
        store: Vb
      })
    }

    function qL(bb) {
      return (0, Jb.jsxs)(Jb.Fragment, {
        children: [(0, Jb.jsx)(sL, {
          ...bb
        }), (0, Jb.jsx)(CL, {
          ...bb
        }), (0, Jb.jsx)(Ub, {
          ...bb
        })]
      })
    }
    const uL = "BedwarsUi",
      cL = function(bb, Lb, Qb) {
        let fb;
        const mb = new cb;
        let Ab = null,
          Fb = null;
        return {
          plugins: {
            placeAgainstBeds: (0, Sb.c)()
          },
          onCreate: bb => {
            fb = bb, document.body.classList.add(uL), Fb = (0, rb.f)(fb), Ab = (0, Hb.J)((0, Yb.createElement)(qL, {
              store: mb,
              votes: Fb
            }), {
              content: (0, Yb.createElement)(Eb, {
                store: mb,
                variation: Qb
              })
            })
          },
          onClose: () => {
            var bb, Lb;
            document.body.classList.remove(uL), null === (bb = Ab) || void 0 === bb || bb(), Ab = null, null === (Lb = Fb) || void 0 === Lb || Lb.dispose(), Fb = null
          },
          onReceivedMessageFromServer: (bb, Lb) => {
            if (mb.JF(bb, Lb), bb === Vb) {
              var Qb;
              const bb = mb.get("lobby").wire;
              null === (Qb = Fb) || void 0 === Qb || Qb.onCards("lobby" === bb[0] ? bb[7] : [])
            }
          },
          onPlayerAltAction: (bb, Lb, Qb, Yb, Vb, Hb) => {
            ((bb, Lb) => {
              if (!Lb || "Mesh" !== fb.getEntityType(Lb)) return;
              const Qb = fb.getEntityName(Lb);
              "Upgrades" === Qb ? fb.openShop(bb, !1, "Upgrades") : "Items" === Qb && fb.openShop(bb, !1, "Recommended")
            })(bb, Hb)
          }
        }
      }
  },
  36867: (bb, Lb, Qb) => {
    Qb.d(Lb, {
      C: () => Ab,
      E: () => ib,
      d: () => Hb,
      f: () => Vb,
      g: () => rb,
      h: () => Fb,
      k: () => mb,
      l: () => Sb,
      n: () => Gb,
      r: () => Tb,
      v: () => ab,
      w: () => wb,
      y: () => fb
    });
    var Yb = Qb(445);
    const Vb = "bedwarsHud:",
      Hb = ["Coal", "Iron Bar", "Diamond", "Moonstone"];

    function Sb(bb) {
      if ("" !== bb) return {
        "--team": (0, Yb.X)(bb),
        "--teamText": (0, Yb.$)(bb)
      }
    }

    function rb(bb) {
      return `${(0,Yb.V)(bb)} Bed`
    }

    function fb(bb) {
      const Lb = /^_?(\w+) Bed$/.exec(bb);
      return Lb ? (0, Yb.N)(Lb[1]) : null
    }

    function mb(bb, Lb) {
      return bb(`${Vb}team_${Lb}`)
    }

    function Ab(bb, Lb) {
      return [...bb.filter((bb => {
        let [Qb] = bb;
        return Qb === Lb
      })), ...bb.filter((bb => {
        let [Qb] = bb;
        return Qb !== Lb
      }))]
    }

    function Fb(bb, Lb) {
      return bb(`${Vb}phase_${Lb}`)
    }

    function wb(bb) {
      switch (bb) {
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
    const Xb = new Set(["armour", "damage", "generator"]);

    function Gb(bb, Lb, Qb) {
      return Xb.has(Lb) ? bb(`${Vb}upgrade_${Lb}`, {
        level: (0, Yb.R)(Qb)
      }) : bb("alarm" === Lb && Qb >= 2 ? `${Vb}upgrade_recallAlarm` : `${Vb}upgrade_${Lb}`)
    }

    function Tb(bb) {
      return bb.chest ? null : Hb.map((Lb => {
        let Qb = 0;
        for (const Vb of bb.player) {
          var Yb;
          if ((null === Vb || void 0 === Vb ? void 0 : Vb.name) === Lb) Qb += null !== (Yb = Vb.amount) && void 0 !== Yb ? Yb : 1
        }
        return Qb
      })).join(",")
    }

    function kb(bb) {
      return bb.split(",").map(Number)
    }

    function ib(bb, Lb) {
      const Qb = null === Lb ? void 0 : kb(Lb);
      return Object.fromEntries(Hb.map(((Lb, Yb) => {
        var Vb;
        const Hb = bb[Lb],
          Sb = null !== (Vb = null === Hb || void 0 === Hb ? void 0 : Hb.amount) && void 0 !== Vb ? Vb : 0,
          rb = null === Hb || void 0 === Hb ? void 0 : Hb.inventoryAmount;
        return [Lb, Qb && void 0 !== rb ? Math.max(0, Sb + Qb[Yb] - rb) : Sb]
      })))
    }

    function ab(bb, Lb) {
      const Qb = kb(Lb);
      return Hb.every(((Lb, Yb) => {
        var Vb;
        return (null === (Vb = bb[Lb]) || void 0 === Vb ? void 0 : Vb.inventoryAmount) === Qb[Yb]
      }))
    }
  },
  41622: (bb, Lb, Qb) => {
    Qb.d(Lb, {
      c: () => rb
    });
    var Yb = Qb(445),
      Vb = Qb(40465),
      Hb = Qb(6046);
    const Sb = ["Leaf Bed", "_Leaf Bed Head", ...Yb.Sc.flatMap((bb => [`${bb} Bed`, `_${bb} Bed Head`, `${bb} Strongbed`, `_${bb} Strongbed Head`]))];

    function rb() {
      let bb;
      return {
        onCreate(Lb) {
          bb = Lb
        },
        altVetoBlocks: Sb,
        onPlayerAttemptAltAction(Lb, Qb, Yb, Sb, rb, fb) {
          var mb;
          if ((0, Vb.c)(bb.getMetaInfo(rb).rootName) && !bb.isEntityInteractable(fb) && (0, Hb.h)(null === (mb = bb.UHb(Lb)) || void 0 === mb ? void 0 : mb.typeObj.type)) return "preventAction"
        }
      }
    }
  },
  43019: (bb, Lb, Qb) => {
    Qb.d(Lb, {
      c: () => rb
    });
    var Yb = Qb(1385),
      Vb = Qb.n(Yb),
      Hb = Qb(40172),
      Sb = Qb(1569);

    function rb(bb) {
      let {
        place: Lb,
        hidden: Qb = !1,
        children: Yb
      } = bb;
      return "OverHotbar" !== Lb ? (0, Sb.jsx)("div", {
        className: Vb()("ClientGameCentreSlot", Lb, {
          Hidden: Qb
        }),
        children: Yb
      }) : (0, Sb.jsx)(Hb.e, {
        children: (0, Sb.jsx)("div", {
          className: "ClientGameOverHotbar",
          children: (0, Sb.jsx)("div", {
            className: "ClientGameCentreSlot OverHotbar",
            children: Yb
          })
        })
      })
    }
  },
  42993: (bb, Lb, Qb) => {
    Qb.d(Lb, {
      e: () => Sb
    });
    var Yb = Qb(2476),
      Vb = Qb(42974),
      Hb = Qb(1569);

    function Sb(bb) {
      let {
        status: Lb,
        cards: Qb
      } = bb;
      const Sb = (0, Yb.g)("localPlayerAlive");
      return (0, Vb.p)() ? null : (0, Hb.jsxs)(Hb.Fragment, {
        children: [Lb, Sb && Qb]
      })
    }
  },
  42997: (bb, Lb, Qb) => {
    Qb.d(Lb, {
      b: () => Tb,
      f: () => ib,
      i: () => Xb,
      l: () => kb
    });
    var Yb = Qb(73),
      Vb = Qb(1385),
      Hb = Qb.n(Vb),
      Sb = Qb(1729),
      rb = Qb(37009),
      fb = Qb(40198),
      mb = Qb(23),
      Ab = Qb(1477),
      Fb = Qb(1569);
    const wb = 10;

    function Xb(bb) {
      let {
        waiting: Lb,
        startsAt: Qb,
        children: Vb
      } = bb;
      const [Hb, Sb] = (0, Yb.useState)(null), [fb, mb] = (0, Yb.useState)(null), {
        top: Ab
      } = (0, rb.m)(Hb, fb);
      return (0, Fb.jsx)("div", {
        ref: mb,
        className: "LobbyStatusContainer",
        style: null === Ab ? void 0 : {
          top: Ab
        },
        children: (0, Fb.jsxs)("div", {
          ref: Sb,
          className: "LobbyStatus",
          children: [(0, Fb.jsx)(Gb, {
            waiting: Lb,
            startsAt: Qb
          }), void 0 !== Vb && (0, Fb.jsx)("div", {
            className: "LobbyStatusRow",
            children: Vb
          })]
        })
      })
    }

    function Gb(bb) {
      let {
        waiting: Lb,
        startsAt: Qb
      } = bb;
      const {
        t: Yb
      } = (0, Ab.F)(), Vb = (0, fb.h)(Lb ? 0 : Qb);
      return (0, Fb.jsxs)("div", {
        className: "LobbyCountdown",
        children: [Lb && (0, Fb.jsx)("span", {
          className: "LobbyCountdownLabel",
          children: Yb("clientGameLobby:waiting")
        }), !Lb && (0, Fb.jsxs)(Fb.Fragment, {
          children: [(0, Fb.jsx)("span", {
            className: "LobbyCountdownLabel",
            children: Yb("clientGameLobby:startingIn")
          }), (0, Fb.jsx)("span", {
            className: Hb()("LobbyCountdownTime", {
              Soon: Vb < wb
            }),
            children: (0, fb.c)(Vb)
          })]
        })]
      })
    }

    function Tb(bb) {
      let {
        count: Lb,
        cap: Qb,
        mine: Yb,
        style: Vb,
        label: Sb,
        className: rb,
        title: fb
      } = bb;
      const {
        t: mb
      } = (0, Ab.F)();
      return (0, Fb.jsxs)("span", {
        className: Hb()("LobbyPad", rb, {
          Mine: Yb,
          Full: Lb >= Qb
        }),
        style: Vb,
        title: fb,
        children: [Sb, (0, Fb.jsx)("span", {
          className: "LobbyPadCount",
          children: mb("clientGameLobby:teamCount", {
            count: Lb,
            cap: Qb
          })
        })]
      })
    }

    function kb(bb) {
      let {
        onPad: Lb
      } = bb;
      const {
        t: Qb
      } = (0, Ab.F)(), {
        isTouchScreen: Yb
      } = (0, mb.m)(["isTouchScreen"]);
      return (0, Fb.jsx)("span", {
        className: "LobbyTeamHint",
        children: Qb(Yb ? "clientGameLobby:teamHintTouch" : Lb ? "clientGameLobby:teamHintSwitch" : "clientGameLobby:teamHintPick")
      })
    }

    function ib(bb) {
      let {
        count: Lb,
        max: Qb
      } = bb;
      const {
        t: Yb
      } = (0, Ab.F)();
      return (0, Fb.jsxs)("span", {
        className: "LobbyPlayers",
        children: [(0, Fb.jsx)(Sb.b, {
          name: "user-group"
        }), Yb("clientGameLobby:players", {
          count: Lb,
          max: Qb
        })]
      })
    }
  },
  42953: (bb, Lb, Qb) => {
    Qb.d(Lb, {
      c: () => Sb,
      f: () => fb
    });
    var Yb = Qb(42960),
      Vb = Qb(42085),
      Hb = Qb(30);
    const Sb = "clientGame:mapVote";
    class rb {
      constructor(bb, Lb) {
        this.YF = bb, this.api = Lb, this.view = {
          hidden: !1,
          pending: null
        }, this.unsent = !1, this.spacingTimer = null, this.cardsKey = "", this.pendingTimer = null, this.vote = bb => {
          this.unsent = !0, this.set({
            hidden: !0,
            pending: bb
          }), this.flush()
        }, this.addMap = (bb, Lb) => {
          this.api.sendMessageToServer(Yb.c, {
            lobbyMapKey: bb,
            shownPrice: Lb
          })
        }, this.showAddMap = bb => {
          this.api.sendMessageToServer(Yb.g, {
            shown: bb
          })
        }, this.setHidden = bb => {
          this.set({
            ...this.view,
            hidden: bb
          })
        }
      }
      getView() {
        return this.view
      }
      onCards(bb) {
        const Lb = bb.map((bb => bb[0])).join("\n");
        if (Lb !== this.cardsKey) return this.cardsKey = Lb, this.unsent = !1, void this.set({
          hidden: !1,
          pending: null
        });
        const Qb = this.view.pending;
        if (null === Qb) return;
        const Yb = bb.find((bb => bb[0] === Qb));
        (!Yb || Yb[6] && !this.unsent) && (this.unsent = !1, this.set({
          ...this.view,
          pending: null
        }))
      }
      dispose() {
        this.clearPendingTimer(), null !== this.spacingTimer && (clearTimeout(this.spacingTimer), this.spacingTimer = null)
      }
      flush() {
        const bb = this.view.pending;
        this.unsent && null !== bb && null === this.spacingTimer && (this.unsent = !1, this.api.sendMessageToServer(Yb.k, {
          lobbyMapKey: bb
        }), this.spacingTimer = setTimeout((() => {
          this.spacingTimer = null, this.flush()
        }), 1e3), this.clearPendingTimer(), this.pendingTimer = setTimeout((() => {
          this.pendingTimer = null, this.unsent || this.view.pending !== bb || this.set({
            ...this.view,
            pending: null
          })
        }), Vb.d))
      }
      clearPendingTimer() {
        null !== this.pendingTimer && (clearTimeout(this.pendingTimer), this.pendingTimer = null)
      }
      set(bb) {
        this.view = bb, this.YF(bb)
      }
    }

    function fb(bb) {
      return new rb((bb => {
        Hb.i.YF(Sb, bb, !0)
      }), bb)
    }
  },
  43002: (bb, Lb, Qb) => {
    Qb.d(Lb, {
      d: () => mL
    });
    var Yb = Qb(73),
      Vb = Qb(1385),
      Hb = Qb.n(Vb),
      Sb = Qb(42960),
      rb = Qb(40172),
      fb = Qb(1729),
      mb = Qb(36823),
      Ab = Qb(2506),
      Fb = Qb(2493),
      wb = Qb(6921),
      Xb = Qb(3772),
      Gb = Qb(2370),
      Tb = Qb(6116),
      kb = Qb(4639),
      ib = Qb(1804),
      ab = Qb(1577),
      lb = Qb(1589),
      Nb = Qb(23),
      sb = Qb(2476),
      xb = Qb(1477),
      zb = Qb(1845),
      Pb = Qb(42953),
      gb = Qb(999),
      Jb = Qb(134);
    const eb = {
      [Sb.b]: {
        price: 150,
        games: ["bedwars", "shooting"],
        liveFlag: gb.u
      }
    };
    new RegExp("^[A-Za-z0-9_-]{1,64}$");

    function Kb(bb) {
      var Lb;
      let Qb = arguments.length > 1 && void 0 !== arguments[1] ? arguments[1] : eb;
      return null !== (Lb = (0, Jb.b)(Qb, bb)) && void 0 !== Lb ? Lb : null
    }
    var pb = Qb(42085),
      Mb = Qb(4221);
    var ob = Qb(3785),
      jb = Qb(2415),
      Ib = Qb(1642),
      Eb = Qb(1529),
      Ob = Qb(1569);
    const Bb = 1e4,
      hb = 6e4;
    let tb = null;

    function Cb(bb, Lb, Qb, Vb) {
      const {
        t: Hb
      } = (0, xb.F)(), [rb, fb] = (0, Yb.useState)(!1), [mb, Ab] = (0, Yb.useState)(!1), Fb = Vb && "open" === (null === bb || void 0 === bb ? void 0 : bb[0]) ? bb[1] : null, wb = Vb && "pending" === (null === bb || void 0 === bb ? void 0 : bb[0]);
      (0, Yb.useEffect)((() => {
        if (!Vb) return;
        Lb.showAddMap(!0);
        const bb = setInterval((() => {
          Lb.showAddMap(!0)
        }), Bb);
        return () => {
          clearInterval(bb), Lb.showAddMap(!1)
        }
      }), [Vb, Lb]), (0, Yb.useEffect)((() => {
        if (!mb) return;
        const bb = setTimeout((() => {
          Ab(!1)
        }), pb.d);
        return () => {
          clearTimeout(bb)
        }
      }), [mb, bb]);
      const Xb = wb || void 0 !== bb && null !== bb && "open" !== bb[0];
      (0, Yb.useEffect)((() => {
        Xb && mb && Ab(!1)
      }), [Xb, mb]), (0, Yb.useEffect)((() => {
        null === Fb && fb(!1)
      }), [Fb]);
      return {
        maps: Fb,
        adding: wb || mb,
        pickerOpen: rb && null !== Fb,
        setPickerOpen: fb,
        buy: bb => {
          const [Yb, Vb, rb] = bb;
          (async function(bb, Lb, Qb) {
            const Yb = Kb(bb);
            return null === Yb ? null : await (0, Mb.k)(Lb, Qb, Yb.price, `inGameItem:${bb}`) ? Yb.price : null
          })(Sb.b, Hb("mapPick:confirmTitle", {
            map: Vb
          }), (0, Ob.jsx)(qb, {
            name: Vb,
            src: `/textures/games/${Qb}/${rb}`
          })).then((bb => {
            null !== bb && (fb(!1), Ab(!0), Lb.addMap(Yb, bb))
          }))
        }
      }
    }

    function qb(bb) {
      let {
        name: Lb,
        src: Qb
      } = bb;
      const {
        t: Yb
      } = (0, xb.F)();
      return (0, Ob.jsxs)("div", {
        className: "MapAddConfirmCard",
        children: [(0, Ob.jsx)("img", {
          alt: "",
          src: Qb
        }), (0, Ob.jsx)("div", {
          className: "MapAddConfirmName",
          children: Lb
        }), (0, Ob.jsx)("div", {
          className: "MapAddConfirmText",
          children: Yb("mapPick:confirmText")
        })]
      })
    }

    function ub(bb) {
      let {
        price: Lb
      } = bb;
      return (0, Ob.jsxs)("span", {
        className: "MapAddPrice",
        children: [(0, Ob.jsx)(ob.h, {}), Lb]
      })
    }

    function cb(bb) {
      let {
        adding: Lb,
        price: Qb,
        onOpen: Yb
      } = bb;
      const {
        t: Vb
      } = (0, xb.F)();
      return (0, Ob.jsxs)("button", {
        type: "button",
        className: "MapAddHeaderButton",
        disabled: Lb,
        ...(0, zb.f)(Yb, "pointerup"),
        children: [(0, Ob.jsx)(fb.b, {
          name: "plus"
        }), Vb(Lb ? "mapPick:adding" : "mapPick:addMapShort"), !Lb && (0, Ob.jsx)(ub, {
          price: Qb
        })]
      })
    }

    function yb(bb) {
      let {
        maps: Lb,
        imageDir: Qb,
        onPick: Yb,
        onBack: Vb
      } = bb;
      const {
        t: Hb
      } = (0, xb.F)();
      return (0, Ob.jsxs)("div", {
        className: "MapAddPicker",
        children: [(0, Ob.jsxs)("div", {
          className: "MapVoteHeader MapAddPickerHeader",
          children: [(0, Ob.jsx)("span", {
            className: "MapVoteTitle",
            children: Hb("mapPick:pickTitle")
          }), (0, Ob.jsxs)("button", {
            type: "button",
            className: "MapVoteHide",
            ...(0, zb.f)(Vb, "pointerup"),
            children: [(0, Ob.jsx)(fb.b, {
              name: "arrow-left"
            }), Hb("mapPick:back")]
          })]
        }), (0, Ob.jsx)("div", {
          className: "MapAddPickerMaps",
          children: Lb.map((bb => {
            const [Lb, Vb, Hb] = bb;
            return (0, Ob.jsx)(Wb, {
              name: Vb,
              src: `/textures/games/${Qb}/${Hb}`,
              onPick: () => {
                Yb(bb)
              }
            }, Lb)
          }))
        })]
      })
    }

    function Wb(bb) {
      let {
        name: Lb,
        src: Qb,
        onPick: Vb
      } = bb;
      const [Hb, Sb] = (0, Yb.useState)(!1);
      return (0, Ob.jsxs)("button", {
        type: "button",
        className: "MapAddPickerMap",
        ...(0, zb.f)(Vb, "pointerup"),
        children: [(0, Ob.jsx)("span", {
          className: "MapAddPickerMapImage",
          children: !Hb && (0, Ob.jsx)("img", {
            alt: "",
            src: Qb,
            onError: () => {
              Sb(!0)
            }
          })
        }), (0, Ob.jsx)("span", {
          className: "MapAddPickerMapName",
          children: Lb
        })]
      })
    }

    function Db(bb) {
      var Lb;
      let {
        addedBy: Qb
      } = bb;
      const {
        t: Yb
      } = (0, xb.F)(), Vb = null === (Lb = (0, sb.g)("players").byId[Qb]) || void 0 === Lb ? void 0 : Lb.name, Hb = Vb ? Yb("mapPick:addedBy", {
        player: (0, Eb.g)(Vb, jb.gameBridge.latest("hiddenPlayerNames"))
      }) : Yb("mapPick:addedTag");
      return (0, Ob.jsxs)("span", {
        className: "MapVoteCardAdded",
        children: [(0, Ob.jsx)(fb.b, {
          name: "plus"
        }), (0, Ob.jsx)("span", {
          className: "MapVoteCardAddedText",
          children: Hb
        })]
      })
    }
    var Ub = Qb(3961),
      Zb = Qb(2570),
      nb = Qb(5472),
      vb = Qb(1395),
      Rb = Qb(30);
    const db = 4,
      bL = 1e3,
      LL = [".LobbyStatus"],
      QL = [...LL, ".ChatIconWrapper", ".ChatInputWrapper"],
      YL = [...QL, ".InGameUi .TopRightIcons", ".InGameUi .TopRightElementsRight"],
      VL = [".BottomMiddleElements > *", "#clientGameHud-bottom > *", ".MiddleTextBottom .MiddleText", ".ControlsTutorialDiv"],
      HL = [...VL, ".HotBarContainer.Touch .TouchInventoryKey"];
    const SL = "mapVoteStrip",
      rL = 8;

    function fL() {
      const bb = (0, ab.v)();
      return 1 === bb.length && bb[0] === SL && ((0, ab.y)(SL), !0)
    }

    function mL(bb) {
      var Lb, Qb, Vb, wb, Xb;
      let {
        maps: ab,
        myVoteWeight: sb,
        votes: Jb,
        imageDir: eb,
        mutationLabel: pb,
        className: Mb,
        mapAdd: ob
      } = bb;
      const {
        t: jb
      } = (0, xb.F)(), Eb = sb > 1, Bb = (0, Ab.i)(), qb = !Eb && Bb, [ub, Wb] = (0, Yb.useState)(null), Db = (0, ib.h)(Pb.c, Jb.getView()), {
        isTouchScreen: rL,
        openInGameMenuName: mL,
        openEverythingMenuName: FL,
        loadingOverlayVisible: wL
      } = (0, Nb.m)(["isTouchScreen", "openInGameMenuName", "openEverythingMenuName", "loadingOverlayVisible"]), XL = function(bb, Lb) {
        const [Qb, Vb] = (0, Yb.useState)(null);
        return (0, Yb.useLayoutEffect)((() => {
          if (!bb) return;
          const Qb = () => {
            const Qb = bb.getBoundingClientRect(),
              Yb = bb => [...document.querySelectorAll(bb.join(","))].flatMap((bb => {
                const Lb = bb.getBoundingClientRect(),
                  Yb = (Lb.left + Lb.right) / 2,
                  Vb = (0, Zb.e)(bb) && !bb.closest(".HudPreviewStage");
                return Lb.width > 0 && Lb.height > 0 && Yb > Qb.left && Yb < Qb.right && Vb ? [Lb] : []
              })),
              Hb = Lb && matchMedia("(orientation: portrait)").matches,
              Sb = Lb && ((0, vb.h)(window.innerWidth, window.innerHeight) || matchMedia(vb.d).matches);
            let rb = Hb ? QL : LL;
            Sb && (rb = YL);
            let fb = 0;
            for (const bb of Yb(rb)) fb = Math.max(fb, bb.bottom);
            let mb = Hb && !Sb ? window.innerHeight / 2 : window.innerHeight;
            for (const bb of Yb(Sb ? VL : HL)) mb = Math.min(mb, bb.top);
            const Ab = {
              top: fb + db,
              bottom: Math.max(fb + db, mb - db)
            };
            Vb((bb => (null === bb || void 0 === bb ? void 0 : bb.top) === Ab.top && bb.bottom === Ab.bottom ? bb : Ab))
          };
          let Yb = 0;
          const Hb = () => {
            cancelAnimationFrame(Yb), Yb = requestAnimationFrame(Qb)
          };
          Qb();
          const Sb = setInterval(Qb, bL);
          window.addEventListener("resize", Hb);
          const rb = [(0, Rb.j)(Ub.f, Hb), (0, Rb.j)(nb.e, Hb)];
          return () => {
            clearInterval(Sb), cancelAnimationFrame(Yb), window.removeEventListener("resize", Hb);
            for (const bb of rb) bb()
          }
        }), [bb, Lb]), Qb
      }(ub, rL), GL = function() {
        const bb = !1,
          [Lb, Qb] = (0, Yb.useState)(!0 === tb);
        return (0, Yb.useEffect)((() => {
          let bb = !0;
          return (0, Ib.g)(gb.u, {
            maxAgeMs: hb
          }).catch((() => null)).then((Lb => {
            tb = null !== Lb && void 0 !== Lb ? Lb : tb, bb && Qb(!0 === tb)
          })), () => {
            bb = !1
          }
        }), [bb]), Lb
      }(), TL = Cb(ob, Jb, eb, GL), kL = function() {
        var bb, Lb;
        return null !== (bb = null === (Lb = Kb(Sb.b)) || void 0 === Lb ? void 0 : Lb.price) && void 0 !== bb ? bb : null
      }(), iL = GL && null !== kL && (null !== TL.maps || TL.adding), aL = null !== mL || null !== FL, lL = (0, kb.e)(), NL = !rL && !Db.hidden && !aL && !lL;
      (0, Tb.c)(!0, NL, SL, !0);
      const sL = NL && !wL;
      (0, Yb.useEffect)((() => {
        if (!sL) return;
        const bb = bb => {
          var Lb;
          bb.isTrusted && "mouse" === bb.pointerType && bb.target === (null === (Lb = (0, lb.ib)().gameRender()) || void 0 === Lb ? void 0 : Lb.canvas) && fL() && Jb.setHidden(!0)
        };
        return window.addEventListener("pointerdown", bb, {
          capture: !0
        }), () => {
          window.removeEventListener("pointerdown", bb, {
            capture: !0
          })
        }
      }), [sL, Jb]);
      const xL = qb && !wL;
      (0, Yb.useEffect)((() => {
        xL && (0, Fb.f)()
      }), [xL]);
      const zL = null !== (Lb = null !== (Qb = Db.pending) && void 0 !== Qb ? Qb : null === (Vb = ab.find((bb => bb[6]))) || void 0 === Vb ? void 0 : Vb[0]) && void 0 !== Lb ? Lb : null,
        PL = null !== (wb = null === (Xb = ab.find((bb => bb[0] === zL))) || void 0 === Xb ? void 0 : Xb[1]) && void 0 !== wb ? wb : null;
      return wL ? null : Db.hidden ? (0, Ob.jsx)(rb.e, {
        children: (0, Ob.jsxs)("button", {
          type: "button",
          className: "MapVoteChip",
          "data-over-keys": "",
          ...(0, zb.f)((() => {
            Jb.setHidden(!1)
          }), "pointerup"),
          children: [(0, Ob.jsx)("span", {
            className: "MapVoteChipLabel",
            children: jb("clientGameLobby:mapVote")
          }), (0, Ob.jsx)("span", {
            className: "MapVoteChipVote",
            children: null !== PL && void 0 !== PL ? PL : jb("clientGameLobby:notVoted")
          }), !rL && (0, Ob.jsxs)("span", {
            className: "MapVoteChipShop",
            children: [jb("clientGameLobby:voteInShop"), (0, Ob.jsx)(Gb.b, {
              noaAction: "OpenShop",
              padHidesKey: !0
            })]
          }), (0, Ob.jsx)(fb.b, {
            name: "angle-up"
          })]
        })
      }) : (0, Ob.jsx)("div", {
        className: Hb()("MapVoteOverlay", {
          Touch: rL
        }),
        style: null === XL ? void 0 : {
          top: XL.top,
          height: XL.bottom - XL.top
        },
        children: (0, Ob.jsxs)("div", {
          ref: Wb,
          className: Hb()("MapVoteStrip", Mb, {
            Touch: rL
          }),
          children: [(0, Ob.jsxs)("div", {
            className: "MapVoteHeader",
            children: [(0, Ob.jsx)("span", {
              className: "MapVoteTitle",
              children: jb("clientGameLobby:voteTitle")
            }), (0, Ob.jsx)("span", {
              className: "MapVoteHint",
              children: jb("clientGameLobby:voteHint")
            }), qb && (0, Ob.jsx)(mb.e, {
              title: jb("hyperMapVote:popupTitle"),
              compact: !0,
              analyticsClick: {
                id: "map_vote.get_hyper",
                value: "strip"
              },
              touchPressOn: "pointerup",
              onClick: () => {
                (0, Fb.b)()
              }
            }), iL && (0, Ob.jsx)(cb, {
              adding: TL.adding,
              price: kL,
              onOpen: () => {
                TL.adding || TL.setPickerOpen(!0)
              }
            }), (0, Ob.jsxs)("button", {
              type: "button",
              className: "MapVoteHide",
              ...(0, zb.f)((() => {
                Jb.setHidden(!0)
              }), "pointerup"),
              children: [jb("clientGameLobby:hide"), (0, Ob.jsx)(fb.b, {
                name: "angle-down"
              })]
            })]
          }), Eb && (0, Ob.jsx)("div", {
            className: "MapVoteHyperLine",
            children: jb("hyperMapVote:yourVoteCounts")
          }), TL.pickerOpen && null !== TL.maps && (0, Ob.jsx)(yb, {
            maps: TL.maps,
            imageDir: eb,
            onPick: TL.buy,
            onBack: () => {
              TL.setPickerOpen(!1)
            }
          }), (0, Ob.jsx)("div", {
            className: "MapVoteCards",
            hidden: TL.pickerOpen,
            style: {
              "--map-cards": ab.length
            },
            children: ab.map(((bb, Lb) => (0, Ob.jsx)(AL, {
              map: bb,
              chance: (0, Sb.n)(ab, Lb),
              mine: zL === bb[0],
              onVote: bb => {
                Jb.vote(bb), fL()
              },
              showHeads: !rL,
              imageDir: eb,
              mutationLabel: pb(bb[3]),
              addShown: GL
            }, bb[0])))
          })]
        })
      })
    }

    function AL(bb) {
      let {
        map: Lb,
        chance: Qb,
        mine: Vb,
        onVote: Sb,
        showHeads: rb,
        imageDir: mb,
        mutationLabel: Ab,
        addShown: Fb
      } = bb;
      const {
        t: Xb
      } = (0, xb.F)(), [Gb, Tb, kb, , ib, , , ab, lb, Nb] = Lb, [sb, Pb] = (0, Yb.useState)(!1);
      return (0, Ob.jsxs)("button", {
        type: "button",
        className: Hb()("MapVoteCard", {
          Mine: Vb
        }),
        "aria-pressed": Vb,
        ...(0, zb.f)((() => {
          Vb || Sb(Gb)
        }), "pointerup"),
        children: [(0, Ob.jsxs)("div", {
          className: "MapVoteCardImage",
          children: [null !== lb && (0, Ob.jsx)(wb.d, {
            game: {
              schematicId: lb
            }
          }), null === lb && !sb && (0, Ob.jsx)("img", {
            alt: "",
            src: `/textures/games/${mb}/${kb}`,
            onError: () => {
              Pb(!0)
            }
          }), ib && (0, Ob.jsx)("span", {
            className: "MapVoteCardNew",
            children: Xb("clientGameLobby:new")
          }), Nb && Fb && (0, Ob.jsx)(Db, {
            addedBy: Nb
          }), null !== Ab && (0, Ob.jsx)("span", {
            className: "MapVoteCardMutation",
            children: Ab
          }), !Vb && (0, Ob.jsx)("span", {
            className: "MapVoteCardVoteLabel",
            children: Xb("clientGameLobby:vote")
          }), Vb && (0, Ob.jsx)("span", {
            className: "MapVoteCardCheck",
            children: (0, Ob.jsx)(fb.b, {
              name: "check"
            })
          })]
        }), (0, Ob.jsxs)("div", {
          className: "MapVoteCardInfo",
          children: [(0, Ob.jsx)("span", {
            className: "MapVoteCardName",
            children: Tb
          }), (0, Ob.jsxs)("span", {
            className: "MapVoteCardVotes",
            children: [ab.length, (0, Ob.jsx)(fb.b, {
              name: "user"
            })]
          })]
        }), (0, Ob.jsx)("div", {
          className: "MapVoteCardBar",
          children: (0, Ob.jsx)("i", {
            style: {
              width: `${Qb}%`
            }
          })
        }), (0, Ob.jsxs)("div", {
          className: "MapVoteCardFooter",
          children: [rb && (0, Ob.jsx)(FL, {
            voters: ab
          }), (0, Ob.jsx)("span", {
            className: "MapVoteCardChance",
            children: Xb("clientGameLobby:chance", {
              percent: Qb
            })
          })]
        })]
      })
    }

    function FL(bb) {
      let {
        voters: Lb
      } = bb;
      const Qb = (0, sb.g)("players");
      return (0, Ob.jsx)("span", {
        className: "MapVoteCardHeads",
        children: Lb.slice(0, rL).map((bb => {
          var Lb;
          const Yb = null === (Lb = Qb.byId[bb]) || void 0 === Lb ? void 0 : Lb.cosmetics;
          return Yb && (0, Ob.jsx)(Xb.c, {
            cosmetics: Yb
          }, bb)
        }))
      })
    }
  },
  42968: (bb, Lb, Qb) => {
    Qb.d(Lb, {
      f: () => wb,
      b: () => Gb,
      c: () => Xb
    });
    var Yb = Qb(1385),
      Vb = Qb.n(Yb),
      Hb = Qb(1729),
      Sb = Qb(1811),
      rb = Qb(6106),
      fb = Qb(6928),
      mb = Qb(3852),
      Ab = Qb(42974),
      Fb = Qb(1569);

    function wb(bb) {
      let {
        titleId: Lb,
        title: Qb,
        meta: Yb,
        leading: fb,
        className: Ab,
        children: wb,
        footer: Xb
      } = bb;
      return (0, Fb.jsx)(rb.d, {
        close: mb.o,
        togglePointerLock: !1,
        className: "MatchBoardOverlay",
        children: (0, Fb.jsxs)("section", {
          className: Vb()("MatchBoard", Ab),
          role: "dialog",
          "aria-modal": "true",
          "aria-labelledby": Lb,
          children: [(0, Fb.jsxs)("header", {
            className: "MatchBoardHeader",
            children: [fb, (0, Fb.jsxs)("h2", {
              id: Lb,
              className: "SmallTextBold",
              children: [(0, Fb.jsx)(Hb.b, {
                name: "list"
              }), Qb]
            }), (0, Fb.jsx)("div", {
              className: "MatchBoardMeta SmallTextBold",
              children: Yb
            }), (0, Fb.jsx)(Sb.j, {
              className: "MatchBoardClose",
              onClick: mb.o
            })]
          }), (0, Fb.jsx)("div", {
            className: "MatchBoardColumns",
            children: wb
          }), Xb && (0, Fb.jsx)("footer", {
            className: "MatchBoardFooter SmallTextBold",
            children: Xb
          })]
        })
      })
    }

    function Xb(bb) {
      let {
        columns: Lb,
        teamStyle: Qb,
        rows: Yb,
        getRowKey: Hb,
        renderRow: Sb,
        className: rb
      } = bb;
      return (0, Fb.jsx)("div", {
        className: Vb()("MatchBoardColumn", rb),
        style: Qb,
        children: (0, Fb.jsx)(fb.e, {
          className: Vb()("MatchBoardTable", {
            Team: void 0 !== Qb
          }),
          columns: Lb,
          rows: Yb,
          getRowKey: Hb,
          renderRow: Sb
        })
      })
    }

    function Gb(bb) {
      let {
        playerId: Lb,
        name: Qb,
        mine: Yb,
        dead: Hb,
        values: Sb,
        lead: rb,
        note: fb,
        style: mb
      } = bb;
      return (0, Fb.jsxs)("tr", {
        className: Vb()({
          Mine: Yb,
          Dead: Hb
        }),
        style: mb,
        children: [(0, Fb.jsx)("td", {
          children: (0, Fb.jsxs)("span", {
            className: "MatchBoardName",
            children: [rb, (0, Fb.jsx)(Ab.e, {
              playerId: Lb
            }), (0, Fb.jsx)("span", {
              className: "MatchBoardNameText",
              children: Qb
            }), fb && (0, Fb.jsx)("small", {
              className: "MatchBoardNote",
              children: fb
            })]
          })
        }), Sb.map(((bb, Lb) => (0, Fb.jsx)("td", {
          children: bb
        }, Lb)))]
      })
    }
  },
  43053: (bb, Lb, Qb) => {
    Qb.d(Lb, {
      e: () => mb
    });
    var Yb = Qb(1385),
      Vb = Qb.n(Yb),
      Hb = Qb(1729),
      Sb = Qb(1569);
    const rb = 19,
      fb = 2 * Math.PI * rb;

    function mb(bb) {
      let {
        secondsLeft: Lb,
        totalSeconds: Qb,
        done: Yb,
        className: mb
      } = bb;
      const Ab = Qb > 0 ? Math.min(1, Lb / Qb) : 0;
      return (0, Sb.jsxs)("div", {
        className: Vb()("MatchCountdownRing", mb),
        children: [(0, Sb.jsxs)("svg", {
          viewBox: "0 0 44 44",
          children: [(0, Sb.jsx)("circle", {
            className: "MatchCountdownRingTrack",
            cx: "22",
            cy: "22",
            r: rb
          }), (0, Sb.jsx)("circle", {
            className: "MatchCountdownRingFill",
            cx: "22",
            cy: "22",
            r: rb,
            strokeDasharray: fb,
            strokeDashoffset: fb * (1 - (Yb ? 0 : Ab))
          })]
        }), (0, Sb.jsxs)("b", {
          className: "FullyFancyText",
          children: [Yb && (0, Sb.jsx)(Hb.b, {
            name: "check"
          }), !Yb && Lb]
        })]
      })
    }
  },
  43045: (bb, Lb, Qb) => {
    Qb.d(Lb, {
      b: () => rb
    });
    var Yb = Qb(1729),
      Vb = Qb(43053),
      Hb = Qb(42974),
      Sb = Qb(1569);

    function rb(bb) {
      let {
        killerId: Lb,
        eyebrow: Qb,
        title: rb,
        detail: fb,
        state: mb
      } = bb;
      return (0, Sb.jsxs)("div", {
        className: "MatchDeathKiller",
        children: [null !== Lb && (0, Sb.jsx)("div", {
          className: "MatchDeathHead",
          children: (0, Sb.jsx)(Hb.e, {
            playerId: Lb
          })
        }), null === Lb && (0, Sb.jsx)("div", {
          className: "MatchDeathHead MatchDeathSkull",
          children: (0, Sb.jsx)(Yb.b, {
            name: "skull"
          })
        }), (0, Sb.jsxs)("div", {
          className: "MatchDeathWho",
          children: [Qb && (0, Sb.jsx)("div", {
            className: "MatchDeathEyebrow SmallTextBold",
            children: Qb
          }), (0, Sb.jsx)("div", {
            className: "MatchDeathName FullyFancyText",
            children: rb
          }), fb && (0, Sb.jsx)("div", {
            className: "MatchDeathDetail SmallTextBold",
            children: fb
          })]
        }), (0, Sb.jsx)(Vb.e, {
          secondsLeft: mb.secondsLeft,
          totalSeconds: mb.totalSeconds,
          done: mb.alive || mb.secondsLeft <= 0
        })]
      })
    }
  },
  42974: (bb, Lb, Qb) => {
    Qb.d(Lb, {
      e: () => Fb,
      f: () => Tb,
      i: () => Gb,
      l: () => wb,
      p: () => Xb,
      q: () => Ab
    });
    var Yb = Qb(73),
      Vb = Qb(1385),
      Hb = Qb.n(Vb),
      Sb = Qb(2476),
      rb = Qb(3772),
      fb = Qb(1529),
      mb = Qb(1569);

    function Ab() {
      const bb = (0, Sb.g)("hiddenPlayerNames");
      return (0, Yb.useCallback)((Lb => "" === Lb ? "" : (0, fb.g)(Lb, bb)), [bb])
    }

    function Fb(bb) {
      var Lb;
      let {
        playerId: Qb
      } = bb;
      const Yb = null === (Lb = (0, Sb.g)("players").byId[Qb]) || void 0 === Lb ? void 0 : Lb.cosmetics;
      return (0, mb.jsx)(rb.c, {
        cosmetics: null !== Yb && void 0 !== Yb ? Yb : {}
      })
    }

    function wb() {
      return (0, Sb.f)("players", (bb => bb.localId))
    }

    function Xb() {
      return (0, Sb.f)("connectedGame", (bb => bb.replay))
    }

    function Gb(bb) {
      let {
        icon: Lb,
        value: Qb,
        label: Yb,
        gold: Vb = !1
      } = bb;
      return (0, mb.jsxs)("div", {
        className: "MatchStat",
        children: [(0, mb.jsxs)("b", {
          className: Hb()("FullyFancyText", {
            Gold: Vb
          }),
          children: [Lb, Qb]
        }), (0, mb.jsx)("span", {
          className: "SmallTextBold",
          children: Yb
        })]
      })
    }

    function Tb(bb) {
      let {
        children: Lb
      } = bb;
      return (0, mb.jsx)("div", {
        className: "MatchResultsTitle FullyFancyText",
        children: Lb
      })
    }
  },
  43038: (bb, Lb, Qb) => {
    Qb.d(Lb, {
      c: () => Hb
    });
    var Yb = Qb(73),
      Vb = Qb(3852);

    function Hb(bb) {
      (0, Yb.useEffect)((() => {
        if (!bb) return;
        const Lb = (0, Vb.G)(Vb.B);
        return () => {
          Lb(), (0, Vb.m)()
        }
      }), [bb])
    }
  },
  43034: (bb, Lb, Qb) => {
    Qb.d(Lb, {
      b: () => Hb,
      e: () => Sb
    });
    var Yb = Qb(73);
    const Vb = 3e3;

    function Hb(bb, Lb) {
      return bb >= Lb - Vb
    }

    function Sb(bb, Lb) {
      var Qb;
      const Vb = (0, Yb.useRef)(performance.now()),
        Sb = (0, Yb.useRef)(Lb);
      !Lb && Sb.current && (Vb.current = performance.now()), Sb.current = Lb;
      const rb = (0, Yb.useRef)(null);
      return bb && Hb(bb.at, Vb.current) && (rb.current = {
        diedAt: Vb.current,
        wire: bb.wire
      }), (null === (Qb = rb.current) || void 0 === Qb ? void 0 : Qb.diedAt) === Vb.current ? rb.current.wire : null
    }
  },
  43010: (bb, Lb, Qb) => {
    Qb.d(Lb, {
      b: () => fb
    });
    var Yb = Qb(73),
      Vb = Qb(37009),
      Hb = Qb(2169);
    const Sb = "--clientGameKillfeedOffset",
      rb = .3;

    function fb(bb, Lb) {
      (0, Yb.useLayoutEffect)((() => {
        if (!bb || null === Lb) return;
        let Qb = null;
        const Yb = bb => {
            Qb = bb, null === bb ? document.body.style.removeProperty(Sb) : document.body.style.setProperty(Sb, `${bb}px`)
          },
          fb = () => {
            var Lb;
            const Sb = document.querySelector(".InGameUi .Killfeed");
            if (!Sb) return void Yb(null);
            const fb = rb * (0, Hb.getRemInPx)(),
              mb = Sb.getBoundingClientRect().top - (null !== (Lb = Qb) && void 0 !== Lb ? Lb : fb);
            Yb(Math.max(Math.ceil(fb), Math.ceil(bb.getBoundingClientRect().bottom + Vb.d - mb)))
          },
          mb = new ResizeObserver(fb);
        mb.observe(bb);
        const Ab = document.querySelector(`.InGameUi .${Vb.i}`);
        return Ab && mb.observe(Ab), fb(), window.addEventListener("resize", fb), () => {
          mb.disconnect(), window.removeEventListener("resize", fb), Yb(null)
        }
      }), [bb, Lb])
    }
  },
  43028: (bb, Lb, Qb) => {
    Qb.d(Lb, {
      b: () => Vb
    });
    var Yb = Qb(73);

    function Vb(bb) {
      const [Lb, Qb] = (0, Yb.useReducer)((bb => bb + 1), 0);
      (0, Yb.useEffect)((() => {
        const Lb = bb - performance.now();
        if (0 === bb || Lb <= 0) return;
        const Yb = window.setTimeout(Qb, Math.ceil(Lb));
        return () => {
          window.clearTimeout(Yb)
        }
      }), [bb, Lb])
    }
  },
  42960: (bb, Lb, Qb) => {
    Qb.d(Lb, {
      b: () => rb,
      c: () => Hb,
      g: () => Sb,
      k: () => Yb,
      n: () => Vb
    });
    const Yb = "lobbyMapVote";

    function Vb(bb, Lb) {
      const Qb = bb.reduce(((bb, Lb) => bb + Lb[5]), 0);
      return 0 === Qb ? 0 === bb.length ? 0 : Math.round(100 / bb.length) : Math.round(bb[Lb][5] / Qb * 100)
    }
    const Hb = "lobbyMapAdd",
      Sb = "lobbyMapAddShown",
      rb = "addMapToVote"
  }
};
Object.freeze(modules);
for (const bb in modules) Object.freeze(modules[bb]);