export const id = 185;
export const ids = [185];
export const modules = {
  36532: (ss, Cs, ts) => {
    ts.d(Cs, {
      c: () => hs
    });
    var ks = ts(1803),
      os = ts(1801),
      Es = ts(2500),
      Ps = ts(2295),
      Os = ts(1516);

    function zs(ss) {
      return Array.isArray(ss) ? ss.map((ss => "object" === typeof ss && "style" in ss && ss.style ? {
        ...ss,
        style: {
          ...ss.style,
          colour: void 0,
          color: void 0
        }
      } : ss)) : ss
    }

    function hs(ss) {
      var Cs, ts;
      let {
        title: hs,
        buttonText: ps,
        onClick: xs,
        analyticsClick: Ds,
        touchPressOn: qs
      } = ss;
      return (0, Os.jsxs)("div", {
        className: "ShopHyperOffer",
        "data-pad-focusable": !0,
        ...(0, ks.getAnalyticsClickAttributes)(Ds),
        ...qs ? (0, os.i)(xs, qs) : {
          onClick: xs
        },
        children: [(0, Os.jsx)(Es.c, {
          className: "ShopHyperOfferLogo"
        }), (0, Os.jsx)("div", {
          className: "ShopHyperOfferTitle",
          children: (0, Os.jsx)(Ps.c, {
            text: null !== (Cs = zs(hs)) && void 0 !== Cs ? Cs : ""
          })
        }), (0, Os.jsx)("div", {
          className: "ShopHyperOfferButton",
          children: (0, Os.jsx)(Ps.c, {
            text: null !== (ts = zs(ps)) && void 0 !== ts ? ts : ""
          })
        })]
      })
    }
  },
  11031: (ss, Cs, ts) => {
    ts.d(Cs, {
      b: () => zs
    });
    var ks = ts(12),
      os = ts(2701),
      Es = ts(1636),
      Ps = ts(1705),
      Os = ts(5625);
    const zs = async () => {
      if ((0, Ps.m)()) {
        if (!0 !== await Es.NotificationProvider.showPromptPopup({
            title: "controller:menusLeaveGameTitle",
            confirmText: "controller:menusLeaveGameLeave",
            cancelText: "controller:menusLeaveGameStay",
            destructive: !0
          }).getResult() || "inGame" !== ks.c.get("gameState")) return
      }
      const ss = await (0, Os.c)();
      "stay" !== ss && "inGame" === ks.c.get("gameState") && ("save" === ss && (0, Os.k)(), (0, os.f)())
    }
  },
  42483: (ss, Cs, ts) => {
    ts.d(Cs, {
      b: () => os
    });
    const ks = 1e3;

    function os(ss, Cs) {
      const ts = performance.now() + ss;
      return 0 !== Cs && Math.abs(ts - Cs) < ks ? Cs : ts
    }
  },
  42474: (ss, Cs, ts) => {
    ts.d(Cs, {
      b: () => Es,
      f: () => Ps
    });
    var ks = ts(14),
      os = ts(1707);
    class Es {
      constructor(ss, Cs) {
        this.sliceEvent = ss, this.slices = Cs, this.seq = 0
      }
      get(ss) {
        return this.slices[ss]
      }
      set(ss, Cs) {
        this.slices[ss] = Cs, ks.j.vx(this.sliceEvent(ss), Cs, !0)
      }
      entry(ss) {
        return {
          seq: ++this.seq,
          at: performance.now(),
          wire: ss
        }
      }
    }

    function Ps(ss, Cs) {
      return (0, os.d)(ss.sliceEvent(Cs), (() => ss.get(Cs)))
    }
  },
  42447: (ss, Cs, ts) => {
    ts.r(Cs), ts.d(Cs, {
      default: () => JC
    });
    var ks = ts(49);
    const os = "bedwarsLobby";
    var Es = ts(3865),
      Ps = ts(41110),
      Os = ts(42455),
      zs = ts(1325),
      hs = ts.n(zs),
      ps = ts(392),
      xs = ts(380),
      Ds = ts(685),
      qs = ts(12),
      fs = ts(11031),
      Hs = ts(2418),
      Ts = ts(1679),
      Ms = ts(2295),
      ws = ts(1766),
      Xs = ts(1428),
      As = ts(42465),
      Ss = ts(42467),
      us = ts(2477),
      ns = ts(39738),
      vs = ts(42474),
      ls = ts(36582),
      Vs = ts(1516);
    const Gs = "bedwarsOverlays:",
      as = {
        void: `${Gs}diedVoid`,
        fall: `${Gs}diedFall`,
        mob: `${Gs}diedMob`,
        other: "respawnPage:youDied"
      };

    function Fs(ss, Cs) {
      return ss(as["player" === Cs ? "other" : Cs])
    }

    function Bs(ss, Cs) {
      const [, ts, ks, os, Es] = Cs;
      return "spectated" === ts ? "" === os ? ss(`${Gs}matchOver`) : ss(`${Gs}teamWins`, {
        team: (0, ls.i)(ss, os)
      }) : "win" === ts ? ss(`${Gs}victory`) : 0 === ks || Es.length <= 2 ? ss(`${Gs}defeat`) : ss(`${Gs}placeTitle`, {
        place: String(ks)
      })
    }

    function bs(ss) {
      var Cs;
      const ts = null === (Cs = (0, vs.f)(ss, "hud").wire) || void 0 === Cs ? void 0 : Cs[0],
        {
          wire: ks,
          lobbyAt: os
        } = (0, vs.f)(ss, "roundEnd"),
        Es = (0, ns.l)(os) > 0;
      return "ended" === ts && "roundEnd" === ks[0] && "spectated" !== ks[1] && Es ? ks : null
    }

    function cs(ss) {
      let {
        result: Cs
      } = ss;
      const {
        t: ts
      } = (0, Xs.F)(), ks = Cs[3];
      return (0, Vs.jsxs)("div", {
        className: hs()("BedwarsResultHeading", {
          Won: "win" === Cs[1]
        }),
        children: [(0, Vs.jsx)("div", {
          className: "BedwarsResultHeadingTitle FullyFancyText",
          children: Bs(ts, Cs)
        }), "" !== ks && (0, Vs.jsx)("div", {
          className: "BedwarsResultHeadingWinner SmallTextBold",
          style: (0, ls.j)(ks),
          children: ts(`${Gs}teamWins`, {
            team: (0, ls.i)(ts, ks)
          })
        })]
      })
    }

    function Ks(ss) {
      let {
        team: Cs,
        gone: ts = !1
      } = ss;
      return (0, Vs.jsx)("span", {
        className: hs()("BedwarsBedIcon", {
          Gone: ts
        }),
        children: (0, Vs.jsx)(us.c, {
          itemName: (0, ls.f)(Cs),
          amount: 0
        })
      })
    }

    function Rs(ss) {
      var Cs;
      let {
        store: ts,
        variation: ks
      } = ss;
      const {
        t: os
      } = (0, Xs.F)(), Ps = (0, vs.f)(ts, "leaderboard"), Os = (0, vs.f)(ts, "spectators"), zs = (0, Ss.o)(), [, xs = "", Ds = "", Hs = "", , Ms = []] = null !== (Cs = (0, vs.f)(ts, "hud").wire) && void 0 !== Cs ? Cs : [], us = Ms.filter((ss => ss[3] > 0)), ns = (0, ls.A)(us, Hs);
      return (0, Vs.jsx)(As.g, {
        titleId: "bedwarsBoardTitle",
        title: os(`${Gs}mode_${null!==ks&&void 0!==ks?ks:"4v4v4v4"}`),
        className: hs()("BedwarsBoard", {
          BedwarsBoardCols3: gs(Ms.length)
        }),
        leading: (0, Vs.jsxs)(ws.H, {
          className: "BedwarsBoardLeave",
          onClick: () => {
            (0, fs.b)()
          },
          children: [(0, Vs.jsx)(Ts.c, {
            name: "arrow-left"
          }), " ", os(`${Gs}leave`)]
        }),
        meta: (0, Vs.jsxs)(Vs.Fragment, {
          children: [xs && (0, Vs.jsx)("span", {
            children: xs
          }), Ds && (0, Vs.jsx)("span", {
            className: "BedwarsBoardMutation",
            children: Ds
          })]
        }),
        footer: (0, Vs.jsxs)(Vs.Fragment, {
          children: [(0, Vs.jsx)("span", {
            className: "BedwarsBoardWatching",
            children: Os.length > 0 && (0, Vs.jsxs)(Vs.Fragment, {
              children: [(0, Vs.jsx)(Ts.c, {
                name: "eye"
              }), " ", os(`${Gs}watching`, {
                count: Os.length
              }), " ", (0, Vs.jsx)("span", {
                className: "BedwarsBoardWatchingNames",
                children: Os.map(zs).join(", ")
              })]
            })
          }), (0, Vs.jsx)(ws.c, {
            onClick: () => {
              (0, Es.o)(), qs.c.set({
                openEverythingMenuName: ps.l.LOBBY_LEADERBOARD
              })
            },
            children: os(`${Gs}lobbyAndPlayers`)
          })]
        }),
        children: ns.map((ss => (0, Vs.jsx)(Ls, {
          team: ss,
          mine: ss[0] === Hs,
          rows: Ps.filter((Cs => Cs[2] === ss[0]))
        }, ss[0])))
      })
    }

    function Ls(ss) {
      let {
        team: [Cs, ts, ks, , os],
        mine: Es,
        rows: Ps
      } = ss;
      const {
        t: Os
      } = (0, Xs.F)(), zs = (0, Ss.o)(), ps = (0, Ss.m)(), xs = (0, Hs.g)("lobbyLeaderboardRows"), Ds = (0, Hs.g)("players"), qs = [{
        key: "name",
        header: (0, Vs.jsxs)("span", {
          className: "MatchBoardTeam",
          children: [(0, Vs.jsxs)("span", {
            className: "BedwarsBoardTeamName",
            children: [(0, Vs.jsx)(Ks, {
              team: Cs,
              gone: "gone" === ts
            }), (0, ls.i)(Os, Cs), Es && (0, Vs.jsxs)("span", {
              className: "MatchBoardYou",
              children: [" \xb7 ", Os(`${Gs}you`)]
            })]
          }), (0, Vs.jsxs)("span", {
            className: "BedwarsBoardBed",
            children: ["gone" !== ts && (0, Vs.jsxs)(Vs.Fragment, {
              children: [(0, Vs.jsx)(Ts.c, {
                name: "check"
              }), " ", Os(`${Gs}bed`)]
            }), "gone" === ts && !os && Os(`${Gs}alive`, {
              players: String(ks)
            }), "gone" === ts && os && Os(`${Gs}out`)]
          })]
        })
      }, {
        key: "kills",
        header: (0, Vs.jsx)("abbr", {
          title: Os(`${Gs}kills`),
          children: Os(`${Gs}killsShort`)
        })
      }, {
        key: "finalKills",
        header: (0, Vs.jsx)("abbr", {
          title: Os(`${Gs}finalKills`),
          children: Os(`${Gs}finalKillsShort`)
        })
      }, {
        key: "beds",
        header: (0, Vs.jsx)("abbr", {
          title: Os(`${Gs}bedsBroken`),
          children: Os(`${Gs}bedsShort`)
        })
      }];
      return (0, Vs.jsx)(As.c, {
        className: hs()("BedwarsBoardCard", {
          Mine: Es
        }),
        columns: qs,
        teamStyle: (0, ls.j)(Cs),
        rows: Ps,
        getRowKey: ss => ss[0],
        renderRow: ss => {
          let [Cs, ts, , ks, os, Es, Ps] = ss;
          return (0, Vs.jsx)(As.b, {
            playerId: Cs,
            name: Us(Ds.byId[Cs], zs(ts)),
            mine: Cs === ps,
            dead: "alive" !== Ps,
            note: ys(xs[Cs]),
            values: [ks, os, Es]
          })
        }
      })
    }

    function gs(ss) {
      return 3 === ss || 5 === ss || 6 === ss
    }

    function Us(ss, Cs) {
      var ts;
      if ((null === ss || void 0 === ss ? void 0 : ss.name) !== Cs) return Cs;
      const ks = null === (ts = ss.cosmetics) || void 0 === ts ? void 0 : ts.nameColour;
      return (0, Vs.jsx)(Ms.c, {
        text: (0, xs.q)(ss.ranks, Cs, ks === Ds.b ? void 0 : ks)
      })
    }

    function ys(ss) {
      var Cs, ts;
      const ks = null === ss || void 0 === ss || null === (Cs = ss.values) || void 0 === Cs ? void 0 : Cs.rank,
        os = null === ss || void 0 === ss || null === (ts = ss.values) || void 0 === ts ? void 0 : ts.mmrDisplay;
      return void 0 === ks || void 0 === os ? null : (0, Vs.jsxs)(Vs.Fragment, {
        children: [(0, Vs.jsx)(Ms.c, {
          text: ks
        }), " \xb7 ", (0, Vs.jsx)(Ms.c, {
          text: os
        })]
      })
    }
    var Ws = ts(42483);
    const is = ["bedDestroyed", "teamEliminated", "upgrade", "alarm", "death"];

    function rs(ss) {
      return `bedwars:${ss}`
    }
    class Zs extends vs.b {
      constructor() {
        super(rs, {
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
      sD(ss, Cs) {
        switch (ss) {
          case "bedwarsHud":
            return this.receiveHud(Cs), !0;
          case os: {
            const ss = Cs;
            return this.set("lobby", {
              wire: ss,
              startsAt: "lobby" === ss[0] ? (0, Ws.b)(ss[2], this.get("lobby").startsAt) : 0
            }), !0
          }
          case "bedwarsRoundEnd": {
            const ss = Cs;
            return this.set("roundEnd", {
              wire: ss,
              lobbyAt: "roundEnd" === ss[0] ? performance.now() + ss[9] : 0
            }), !0
          }
          case "bedwarsLeaderboard": {
            const [ss, ts] = Cs;
            return this.set("leaderboard", ss), this.set("spectators", ts), !0
          }
          case "bedwarsEvent":
            return this.receiveEvent(Cs), !0;
          default:
            return !1
        }
      }
      receiveHud(ss) {
        var Cs;
        const ts = this.get("hud"),
          ks = (null === (Cs = ts.wire) || void 0 === Cs ? void 0 : Cs[0]) === ss[0];
        if (ts.wire && !ks && "lobby" === ss[0]) {
          for (const ss of is) this.set(ss, null);
          this.set("eliminations", [])
        }
        const os = new Map(ks && ts.wire ? ts.wire[6].map(((ss, Cs) => {
            let [ks] = ss;
            return [ks, ts.scheduleAt[Cs]]
          })) : []),
          [Es, Ps] = ss[7];
        this.set("hud", {
          wire: ss,
          scheduleAt: ss[6].map((ss => {
            var Cs;
            let [ts, ks] = ss;
            return (0, Ws.b)(ks, null !== (Cs = os.get(ts)) && void 0 !== Cs ? Cs : 0)
          })),
          shrinkAt: "scheduled" === Es ? (0, Ws.b)(Ps, ts.shrinkAt) : 0
        })
      }
      receiveEvent(ss) {
        switch (ss[0]) {
          case "finalKill":
            this.set("finalKills", [...this.get("finalKills").slice(-11), this.entry(ss)]);
            break;
          case "bedDestroyed":
            this.set("bedDestroyed", this.entry(ss));
            break;
          case "teamEliminated": {
            const Cs = this.entry(ss);
            this.set("teamEliminated", Cs), this.set("eliminations", [...this.get("eliminations"), Cs]);
            break
          }
          case "upgrade":
            this.set("upgrade", this.entry(ss));
            break;
          case "alarm":
            this.set("alarm", this.entry(ss));
            break;
          case "death":
            this.set("death", this.entry(ss))
        }
      }
    }
    var Qs = ts(42485),
      Is = ts(42490),
      Ys = ts(42497);

    function ds(ss) {
      let {
        store: Cs,
        votes: ts
      } = ss;
      const ks = (0, vs.f)(Cs, "lobby");
      if ("lobby" !== ks.wire[0]) return null;
      const os = ks.wire;
      return (0, Vs.jsx)(Qs.e, {
        status: (0, Vs.jsx)(es, {
          wire: os,
          startsAt: ks.startsAt
        }),
        cards: os[7].length > 0 && (0, Vs.jsx)(Ys.b, {
          maps: os[7],
          myVoteWeight: os[8],
          votes: ts,
          imageDir: "bedwars",
          className: "BedwarsVoteStrip",
          mutationLabel: ss => "" === ss ? null : ss
        })
      })
    }
    const es = (0, ks.memo)((function(ss) {
      let {
        wire: Cs,
        startsAt: ts
      } = ss;
      const [, ks, , os, Es, Ps, Os] = Cs, {
        t: zs
      } = (0, Xs.F)();
      return (0, Vs.jsxs)(Is.k, {
        waiting: "waiting" === ks,
        startsAt: ts,
        children: [Ps.length > 0 && (0, Vs.jsxs)("span", {
          className: "BedwarsLobbyTeams",
          children: [(0, Vs.jsx)("span", {
            className: "BedwarsLobbyPads",
            children: Ps.map((ss => {
              let [Cs, ts, ks] = ss;
              return (0, Vs.jsx)(Is.d, {
                className: "BedwarsLobbyPad",
                label: Os === Cs ? (0, ls.i)(zs, Cs) : void 0,
                title: (0, ls.i)(zs, Cs),
                count: ts,
                cap: ks,
                mine: Os === Cs,
                style: (0, ls.j)(Cs)
              }, Cs)
            }))
          }), (0, Vs.jsx)(Is.o, {
            onPad: "" !== Os
          })]
        }), 0 === Ps.length && (0, Vs.jsx)(Is.g, {
          count: os,
          max: Es
        })]
      })
    }));
    var Ns = ts(1762),
      ms = ts(39613),
      sC = ts(36715),
      CC = ts(42500),
      tC = ts(42505);

    function kC(ss) {
      let {
        moments: Cs
      } = ss;
      const {
        t: ts
      } = (0, Xs.F)(), {
        isTouchScreen: ks
      } = (0, qs.j)(["isTouchScreen"]), {
        bedLost: os,
        stamp: Es
      } = Cs;
      return (0, Vs.jsxs)(Vs.Fragment, {
        children: [null !== os && (0, Vs.jsx)("div", {
          className: "BedwarsBedLostEdge"
        }, os), null !== Es && (0, Vs.jsx)(tC.e, {
          place: ks ? "BelowCrosshair" : "OverHotbar",
          children: (0, Vs.jsxs)("div", {
            className: "BedwarsFinalKillStamp",
            children: [(0, Vs.jsxs)("b", {
              className: "SmallTextBold",
              children: [(0, Vs.jsx)(Ts.c, {
                name: "skull"
              }), ts(`${ls.d}finalKill`)]
            }), (0, Vs.jsx)("span", {
              className: "SmallTextBold",
              children: Es.victimName
            })]
          }, Es.id)
        })]
      })
    }

    function oC(ss) {
      let {
        myTeam: Cs
      } = ss;
      const {
        t: ts
      } = (0, Xs.F)();
      return (0, Vs.jsxs)("div", {
        className: "BedwarsBedLostBanner",
        children: [(0, Vs.jsxs)("div", {
          className: "BedwarsBedLostTitle FullyFancyText",
          children: [(0, Vs.jsx)("span", {
            className: "BedwarsBedLostItem",
            children: (0, Vs.jsx)(us.c, {
              itemName: (0, ls.f)(Cs),
              amount: 0
            })
          }), ts(`${ls.d}yourBedDestroyed`)]
        }), (0, Vs.jsx)("div", {
          className: "BedwarsBedLostSub SmallTextBold",
          children: ts(`${ls.d}noMoreRespawns`)
        })]
      })
    }

    function EC(ss) {
      let {
        hud: Cs,
        wire: ts,
        moments: os
      } = ss;
      const [Es, Ps] = (0, ks.useState)(null), [Os, zs] = (0, ks.useState)(null), {
        top: hs
      } = (0, sC.l)(Os, Es);
      (0, CC.b)(Os, hs);
      const [, , , ps, , xs, Ds, qs] = ts, fs = "scheduled" === qs[0] && (0 === Ds.length || Cs.shrinkAt < Cs.scheduleAt[0]);
      return (0, Vs.jsxs)("div", {
        ref: Ps,
        className: "BedwarsTopHud",
        style: null === hs ? void 0 : {
          top: hs
        },
        children: [(0, Vs.jsxs)("div", {
          ref: zs,
          className: "BedwarsTopStatus",
          children: [(0, Vs.jsx)("div", {
            className: "BedwarsTeamStrip",
            children: (0, ls.A)(xs, ps).map((ss => (0, Vs.jsx)(PC, {
              team: ss,
              mine: ss[0] === ps,
              flashing: os.flashes.has(ss[0])
            }, ss[0])))
          }), (0, Vs.jsxs)("div", {
            className: "BedwarsPhaseRow",
            children: [Ds.length > 0 && !fs && (0, Vs.jsx)(OC, {
              phase: Ds[0][0],
              endsAt: Cs.scheduleAt[0]
            }), "collapsing" === qs[0] && (0, Vs.jsx)(zC, {
              endsAt: 0
            }), fs && (0, Vs.jsx)(zC, {
              endsAt: Cs.shrinkAt
            })]
          })]
        }), null !== os.bedLost && (0, Vs.jsx)(oC, {
          myTeam: ps
        }, os.bedLost), null !== os.toast && (0, Vs.jsx)(hC, {
          toast: os.toast
        }, os.toast.id)]
      })
    }

    function PC(ss) {
      let {
        team: Cs,
        mine: ts,
        flashing: ks
      } = ss;
      const {
        t: os
      } = (0, Xs.F)(), {
        isTouchScreen: Es
      } = (0, qs.j)(["isTouchScreen"]), [Ps, Os, zs, ps, xs] = Cs, Ds = "gone" !== Os;
      return (0, Vs.jsxs)("div", {
        className: hs()("BedwarsTeamChip", {
          Mine: ts,
          Out: xs,
          NoBed: !Ds && !xs,
          Flash: ks
        }),
        style: (0, ls.j)(Ps),
        children: [xs && (0, Vs.jsx)(Ts.c, {
          name: "xmark",
          className: "BedwarsTeamChipX"
        }), !xs && Ds && (0, Vs.jsx)("span", {
          className: "BedwarsTeamChipBed",
          children: (0, Vs.jsx)(us.c, {
            itemName: (0, ls.f)(Ps),
            amount: 0
          })
        }), !xs && !Ds && (0, Vs.jsx)("span", {
          className: "BedwarsTeamChipCount",
          children: zs
        }), !xs && ps > 1 && (0, Vs.jsx)("span", {
          className: "BedwarsTeamChipPips",
          children: Array.from({
            length: ps
          }, ((ss, Cs) => (0, Vs.jsx)("i", {
            className: hs()({
              On: Cs < zs
            })
          }, Cs)))
        }), ts && !Es && (0, Vs.jsx)("span", {
          className: "BedwarsYouTag",
          children: os(`${ls.d}you`)
        })]
      })
    }

    function OC(ss) {
      let {
        phase: Cs,
        endsAt: ts
      } = ss;
      const {
        t: ks
      } = (0, Xs.F)(), os = (0, ns.l)(ts), Es = (0, ls.u)(Cs);
      return (0, Vs.jsxs)("div", {
        className: hs()("BedwarsPhaseChip SmallTextBold", {
          Red: "bedsGone" === Cs,
          Pulse: os <= 10
        }),
        children: [null !== Es && (0, Vs.jsx)("span", {
          className: "BedwarsPhaseItem",
          children: (0, Vs.jsx)(us.c, {
            itemName: Es,
            amount: 0
          })
        }), null === Es && (0, Vs.jsx)(Ts.c, {
          name: "shield-halved",
          className: "BedwarsPhaseIcon"
        }), (0, Vs.jsx)("span", {
          children: (0, ls.g)(ks, Cs)
        }), (0, Vs.jsx)("b", {
          children: (0, ns.e)(os)
        })]
      })
    }

    function zC(ss) {
      let {
        endsAt: Cs
      } = ss;
      const {
        t: ts
      } = (0, Xs.F)(), ks = (0, ns.l)(Cs);
      return (0, Vs.jsxs)("div", {
        className: hs()("BedwarsPhaseChip Red SmallTextBold", {
          Pulse: 0 !== Cs && ks <= 10
        }),
        children: [(0, Vs.jsx)(Ts.c, {
          name: "triangle-exclamation",
          className: "BedwarsPhaseIcon"
        }), (0, Vs.jsx)("span", {
          children: ts(0 === Cs ? `${ls.d}arenaCollapsing` : `${ls.d}arenaCollapse`)
        }), 0 !== Cs && (0, Vs.jsx)("b", {
          children: (0, ns.e)(ks)
        })]
      })
    }

    function hC(ss) {
      let {
        toast: Cs
      } = ss;
      const {
        accent: ts,
        iconItem: ks,
        icon: os = "arrow-up",
        title: Es,
        sub: Ps
      } = Cs, Os = "team" in ts ? ts.team : null;
      return (0, Vs.jsxs)("div", {
        className: hs()("BedwarsToast SmallTextBold", "tone" in ts ? ts.tone : "Team"),
        style: null === Os ? void 0 : (0, ls.j)(Os),
        children: [null !== ks && (0, Vs.jsx)("span", {
          className: "BedwarsToastItem",
          children: (0, Vs.jsx)(us.c, {
            itemName: ks,
            amount: 0
          })
        }), null === ks && (0, Vs.jsx)(Ts.c, {
          name: os,
          className: "BedwarsToastIcon"
        }), (0, Vs.jsx)("span", {
          className: "BedwarsToastTitle",
          children: Es
        }), "" !== Ps && (0, Vs.jsx)("span", {
          className: "BedwarsToastSub",
          children: Ps
        })]
      })
    }
    var pC = ts(3846),
      xC = ts(39694),
      DC = ts(42509);
    const qC = "BedwarsWalletAboveBars";
    let fC = 1;

    function HC() {
      const ss = (0, pC.i)("currencyAmounts");
      return ss ? (0, Vs.jsx)(xC.d, {
        placement: "statBars",
        children: (0, Vs.jsx)(TC, {
          currencies: ss
        })
      }) : null
    }

    function TC(ss) {
      let {
        currencies: Cs
      } = ss;
      const [ts, os] = (0, ks.useState)(null), [Es, Ps] = (0, ks.useState)(null), Os = function(ss, Cs) {
        const [ts, os] = (0, ks.useState)(!1);
        return (0, ks.useLayoutEffect)((() => {
          const ts = null === ss || void 0 === ss ? void 0 : ss.closest(".BottomScreenStatBarList");
          if (!ss || !Cs || !ts) return;
          const ks = () => {
            const ks = ts.getBoundingClientRect(),
              Es = ts.querySelector(".BottomScreenStatBarWrapper"),
              Ps = ks.left + Cs.getBoundingClientRect().width,
              Os = Es ? Es.getBoundingClientRect().left - 8 : ks.right;
            os(Os - Ps < ss.scrollWidth)
          };
          ks();
          const Es = new ResizeObserver(ks);
          Es.observe(ts), Es.observe(ss), Es.observe(Cs);
          const Ps = new MutationObserver(ks);
          return Ps.observe(ts, {
            childList: !0
          }), () => {
            Es.disconnect(), Ps.disconnect()
          }
        }), [ss, Cs]), (0, ks.useEffect)((() => (document.body.classList.toggle(qC, ts), () => {
          document.body.classList.remove(qC)
        })), [ts]), ts
      }(ts, Es), zs = function(ss) {
        const Cs = (0, Hs.d)("inventory", ls.n),
          ts = (0, ks.useRef)(!1);
        null === Cs ? ts.current = !1 : !ts.current && (0, ls.q)(ss, Cs) && (ts.current = !0);
        const os = ts.current ? Cs : null;
        return (0, ks.useMemo)((() => (0, ls.C)(ss, os)), [ss, os])
      }(Cs), xs = function(ss) {
        var Cs, ts;
        const {
          openEverythingMenuName: os
        } = (0, qs.j)(["openEverythingMenuName"]), Es = os === ps.l.SHOP, [Ps, Os] = (0, ks.useState)([]), zs = (0, ks.useRef)({}), hs = (0, ks.useRef)({}), xs = (0, ks.useRef)(0);
        (0, ks.useEffect)((() => {
          let Cs = !1;
          for (const ks of ls.c) {
            const os = ss[ks],
              Ps = zs.current[ks];
            var ts;
            if (zs.current[ks] = os, void 0 !== Ps && os > Ps && !Es) hs.current[ks] = (null !== (ts = hs.current[ks]) && void 0 !== ts ? ts : 0) + os - Ps, Cs = !0
          }
          Cs && (window.clearTimeout(xs.current), xs.current = window.setTimeout((() => {
            const ss = performance.now(),
              Cs = ls.c.flatMap((Cs => {
                var ts;
                const ks = null !== (ts = hs.current[Cs]) && void 0 !== ts ? ts : 0;
                return ks > 0 ? [{
                  id: fC++,
                  currency: Cs,
                  amount: ks,
                  until: ss + 1200
                }] : []
              }));
            hs.current = {}, Os((ts => [...ts.filter((Cs => {
              let {
                until: ts
              } = Cs;
              return ts > ss
            })), ...Cs]))
          }), 600))
        }), [ss, Es]), (0, ks.useEffect)((() => () => {
          window.clearTimeout(xs.current)
        }), []);
        const Ds = performance.now(),
          fs = Ps.filter((ss => {
            let {
              until: Cs
            } = ss;
            return Cs > Ds
          }));
        return (0, DC.b)(null !== (Cs = null === (ts = fs[0]) || void 0 === ts ? void 0 : ts.until) && void 0 !== Cs ? Cs : 0), fs
      }((0, ks.useMemo)((() => (0, ls.C)(Cs, null)), [Cs]));
      return (0, Vs.jsxs)(Vs.Fragment, {
        children: [(0, Vs.jsx)("span", {
          ref: Ps,
          className: "BedwarsWalletReach"
        }), (0, Vs.jsx)("div", {
          ref: os,
          className: hs()("BedwarsWallet", {
            AboveBars: Os
          }),
          children: ls.c.map((ss => {
            const Cs = zs[ss];
            return (0, Vs.jsxs)("div", {
              className: hs()("BedwarsWalletChip", {
                Zero: 0 === Cs
              }),
              children: [(0, Vs.jsx)("span", {
                className: "BedwarsWalletIcon",
                children: (0, Vs.jsx)(us.c, {
                  itemName: ss,
                  amount: 0
                })
              }), (0, Vs.jsx)("span", {
                className: "BedwarsWalletAmount SmallTextBold",
                children: Cs
              }), xs.filter((Cs => Cs.currency === ss)).map((ss => (0, Vs.jsx)("span", {
                className: "BedwarsWalletFloater SmallTextBold",
                children: `+${ss.amount}`
              }, ss.id)))]
            }, ss)
          }))
        })]
      })
    }
    var MC = ts(39789),
      wC = ts(42517);
    const XC = {
      shown: null,
      waiting: []
    };
    let AC = 1;

    function SC(ss) {
      var Cs, ts;
      const {
        t: os
      } = (0, Xs.F)(), Es = (0, Ss.o)(), Ps = (0, Ss.m)(), [Os, zs] = (0, ks.useState)(XC), hs = (0, ks.useRef)(0), [, ps] = (0, ks.useReducer)((ss => ss + 1), 0), [xs, Ds] = (0, ks.useState)(new Map), [qs, fs] = (0, ks.useState)(null), [Ts, Ms] = (0, ks.useState)(null), ws = (0, ks.useRef)(null);
      ws.current ??= uC(ss.get("hud"));
      const As = ss => {
        const Cs = performance.now();
        zs((ts => function(ss, Cs) {
          return {
            ...ss,
            waiting: [...ss.waiting, Cs].slice(-4)
          }
        }(ts, {
          ...ss,
          id: AC++,
          at: Cs
        })))
      };
      (0, MC.e)((() => {
        const ss = performance.now(),
          Cs = hs.current <= ss;
        hs.current = ss + 4e3, Cs && ps()
      }));
      const us = ss => {
          Ds((Cs => new Map(Cs).set(ss, performance.now() + 1600)))
        },
        ns = (0, ks.useRef)(null);
      (0, Hs.c)("localPlayerAliveSet", (Cs => {
        var ts;
        if (!Cs) return void(ns.current ??= performance.now());
        const ks = ss.get("death"),
          Ps = ns.current;
        if (ns.current = null, null === Ps || !ks || !(0, wC.c)(ks.at, Ps)) return;
        const [, Os, ps, xs, Ds, qs, , , fs] = ks.wire;
        if (fs || "match" !== (null === (ts = ss.get("hud").wire) || void 0 === ts ? void 0 : ts[0])) return;
        const Hs = "player" === Os && "" !== ps,
          Ts = {
            id: AC++,
            at: performance.now(),
            accent: Hs ? {
              team: Ds
            } : {
              tone: "Red"
            },
            iconItem: Hs && "" !== qs ? qs : null,
            icon: "skull",
            title: Hs ? os("respawnPage:killedBy", {
              name: Es(xs)
            }) : Fs(os, Os),
            sub: Hs ? qs : "" === xs ? "" : os(`${Gs}lastHitBy`, {
              name: Es(xs)
            })
          };
        hs.current = 0, zs((ss => function(ss, Cs) {
          return {
            shown: {
              toast: Cs,
              until: Cs.at + 3e3
            },
            waiting: ss.waiting
          }
        }(ss, Ts)))
      })), (0, Ns.e)(rs("bedDestroyed"), (ss => {
        if (!ss) return;
        const [, Cs, ts, , ks, , Ps] = ss.wire;
        Ps ? fs({
          until: performance.now() + 2500,
          value: ss.seq
        }) : (us(Cs), "phase" !== ts && As({
          accent: {
            team: Cs
          },
          iconItem: (0, ls.f)(Cs),
          title: os(`${ls.d}bedDestroyed`, {
            team: (0, ls.i)(os, Cs)
          }),
          sub: "" === ks ? "" : os(`${ls.d}byPlayer`, {
            name: Es(ks)
          })
        }))
      })), (0, Ns.e)(rs("teamEliminated"), (Cs => {
        var ts;
        const ks = null === (ts = ss.get("hud").wire) || void 0 === ts ? void 0 : ts[3];
        if (!Cs || Cs.wire[1] === ks) return;
        const Es = Cs.wire[1];
        us(Es), As({
          accent: {
            team: Es
          },
          iconItem: (0, ls.f)(Es),
          title: os(`${ls.d}teamEliminated`, {
            team: (0, ls.i)(os, Es)
          }),
          sub: ""
        })
      })), (0, Ns.e)(rs("finalKills"), (ss => {
        const Cs = ss.at(-1);
        Cs && Cs.wire[1] === Ps && Ms({
          until: performance.now() + 1800,
          value: {
            id: Cs.seq,
            victimName: Es(Cs.wire[5])
          }
        })
      })), (0, Ns.e)(rs("upgrade"), (ss => {
        if (!ss) return;
        const [, Cs, ts, ks, Os] = ss.wire;
        if (Cs === Ps) return;
        const zs = (0, ls.m)(os, ks, Os);
        As({
          accent: {
            tone: "Cyan"
          },
          iconItem: null,
          title: "" === Cs ? os(`${ls.d}upgradeFree`, {
            upgrade: zs
          }) : os(`${ls.d}upgradeBought`, {
            name: Es(ts),
            upgrade: zs
          }),
          sub: ""
        })
      })), (0, Ns.e)(rs("hud"), (ss => {
        var Cs;
        const ts = uC(ss),
          ks = performance.now();
        if ("match" === (null === (Cs = ss.wire) || void 0 === Cs ? void 0 : Cs[0]))
          for (const [Ps, Os] of null !== (Es = ws.current) && void 0 !== Es ? Es : []) {
            var Es;
            !ts.has(Ps) && Os <= ks + 2e3 && As({
              accent: {
                tone: "bedsGone" === Ps ? "Red" : "Cyan"
              },
              iconItem: (0, ls.u)(Ps),
              title: (0, ls.g)(os, Ps),
              sub: os(`${ls.d}phaseReached_${Ps}`)
            })
          }
        ws.current = ts
      }));
      const vs = performance.now(),
        Vs = hs.current > vs,
        {
          shown: as
        } = Os,
        Bs = null !== as && as.until > vs;
      (0, ks.useEffect)((() => {
        const ss = performance.now();
        zs((Cs => function(ss, Cs, ts) {
          const {
            shown: ks,
            waiting: os
          } = ss, Es = null !== ks && ks.until > Cs;
          if (ts > Cs) return Es ? {
            shown: null,
            waiting: os.length < 4 ? [ks.toast, ...os] : os
          } : ss;
          if (Es) return ss;
          const Ps = os.filter((ss => {
            let {
              at: ks
            } = ss;
            return Cs - Math.max(ks, ts) < 15e3
          }));
          if (0 === Ps.length) return null === ks && 0 === os.length ? ss : XC;
          const [Os, ...zs] = Ps;
          return {
            shown: {
              toast: Os,
              until: Cs + (zs.length > 0 ? 2e3 : 3e3)
            },
            waiting: zs
          }
        }(Cs, ss, hs.current)))
      }), [Os, Bs, Vs]);
      const bs = new Map([...xs].filter((ss => {
          let [, Cs] = ss;
          return Cs > vs
        }))),
        cs = [Bs ? as.until : 0, ...bs.values(), null !== (Cs = null === qs || void 0 === qs ? void 0 : qs.until) && void 0 !== Cs ? Cs : 0, null !== (ts = null === Ts || void 0 === Ts ? void 0 : Ts.until) && void 0 !== ts ? ts : 0, Vs && Os.waiting.length > 0 ? hs.current : 0].filter((ss => ss > vs));
      return (0, DC.b)(cs.length > 0 ? Math.min(...cs) : 0), {
        toast: Bs ? as.toast : null,
        flashes: bs,
        bedLost: qs && qs.until > vs ? qs.value : null,
        stamp: Ts && Ts.until > vs ? Ts.value : null
      }
    }

    function uC(ss) {
      var Cs, ts;
      return new Map((null !== (Cs = null === (ts = ss.wire) || void 0 === ts ? void 0 : ts[6]) && void 0 !== Cs ? Cs : []).map(((Cs, ts) => {
        let [ks] = Cs;
        return [ks, ss.scheduleAt[ts]]
      })))
    }

    function nC(ss) {
      let {
        store: Cs
      } = ss;
      const ts = (0, vs.f)(Cs, "hud"),
        os = (0, Ss.n)(),
        Es = SC(Cs),
        {
          t: Ps
        } = (0, Xs.F)();
      ! function(ss, Cs) {
        (0, ks.useEffect)((() => (0, ms.v)({
          mark: (ts, ks) => function(ss, Cs, ts, ks) {
            const os = null === Cs.victim.id ? (0, ls.w)(Cs.withItem) : null;
            if (null !== os) return {
              tag: null,
              className: "BedwarsBedRow",
              victimName: ks(`${ls.d}bedRow`, {
                team: (0, ls.i)(ks, os)
              })
            };
            const Es = Cs.killer.id !== Cs.victim.id && ss.get("leaderboard").some((ss => {
              let [ts] = ss;
              return ts === Cs.killer.id
            }));
            return ss.get("finalKills").some((ss => {
              let {
                at: ks,
                wire: os
              } = ss;
              return os[4] === Cs.victim.id && (!Es || os[1] === Cs.killer.id) && Math.abs(ks - ts) < 1e3
            })) ? {
              tag: ks(`${ls.d}finalTag`),
              className: null,
              victimName: null
            } : null
          }(ss, ts, ks, Cs)
        })), [ss, Cs]), (0, Ns.e)(rs("finalKills"), ms.o)
      }(Cs, Ps);
      const Os = ts.wire;
      if (!Os || "match" !== Os[0] || os) return null;
      const zs = Os[4];
      return (0, Vs.jsxs)("div", {
        className: "BedwarsHud",
        children: [(0, Vs.jsx)(EC, {
          hud: ts,
          wire: Os,
          moments: Es
        }), !zs && (0, Vs.jsxs)(Vs.Fragment, {
          children: [(0, Vs.jsx)(HC, {}), (0, Vs.jsx)(kC, {
            moments: Es
          })]
        })]
      })
    }
    var vC = ts(42524),
      lC = ts(36709),
      VC = ts(42529);

    function GC(ss) {
      var Cs;
      let {
        store: ts,
        state: ks
      } = ss;
      const {
        t: os
      } = (0, Xs.F)(), Es = (0, Ss.o)(), Ps = (0, wC.d)((0, vs.f)(ts, "death"), ks.alive), Os = (0, vs.f)(ts, "hud").wire, zs = bs(ts);
      (0, lC.i)(ks.showing);
      const [, ps = "other", xs = "", Ds = "", qs = "", fs = "", Hs = []] = null !== Ps && void 0 !== Ps ? Ps : [], Ts = "player" === ps && "" !== xs, Ms = null === Os || void 0 === Os || null === (Cs = Os[5].find((ss => {
        let [Cs] = ss;
        return Cs === Os[3]
      }))) || void 0 === Cs ? void 0 : Cs[1], ws = Ts && (0, Vs.jsxs)(Vs.Fragment, {
        children: [fs && (0, Vs.jsxs)(Vs.Fragment, {
          children: [(0, Vs.jsx)("span", {
            className: "BedwarsDeathItem",
            children: (0, Vs.jsx)(us.c, {
              itemName: fs,
              amount: 0
            })
          }), (0, Vs.jsx)("span", {
            children: fs
          }), (0, Vs.jsx)("span", {
            children: "\xb7"
          })]
        }), (0, Vs.jsx)(Ks, {
          team: qs
        }), (0, Vs.jsx)("span", {
          children: (0, ls.i)(os, qs)
        })]
      }), As = !Ts && "" !== Ds && os(`${Gs}lastHitBy`, {
        name: Es(Ds)
      });
      return (0, Vs.jsxs)("div", {
        className: "BedwarsDeathCard MatchDeathCard",
        style: Ts ? (0, ls.j)(qs) : void 0,
        children: [zs && (0, Vs.jsx)("div", {
          className: "BedwarsDeathResult",
          children: (0, Vs.jsx)(cs, {
            result: zs
          })
        }), (0, Vs.jsx)(VC.c, {
          killerId: Ts ? xs : null,
          eyebrow: Ts && os(`${Gs}killedBy`),
          title: Ts ? Es(Ds) : Fs(os, ps),
          detail: ws || As,
          state: ks
        }), (0, Vs.jsxs)("div", {
          className: "BedwarsDeathLife",
          children: [Os && Ms && (0, Vs.jsxs)("span", {
            className: hs()("BedwarsDeathChip SmallTextBold", "gone" === Ms ? "Bad" : "Good"),
            children: [(0, Vs.jsx)(Ks, {
              team: Os[3],
              gone: "gone" === Ms
            }), os("gone" === Ms ? `${Gs}bedGoneLastLife` : `${Gs}bedSafe`)]
          }), Ps && Hs.map((ss => (0, Vs.jsx)(aC, {
            loss: ss
          }, ss[0]))), Ps && 0 === Hs.length && (0, Vs.jsx)("span", {
            className: "BedwarsDeathChip SmallTextBold Dim",
            children: os(`${Gs}nothingLost`)
          })]
        }), (0, Vs.jsx)("div", {
          className: "BedwarsDeathStatus FullyFancyText",
          children: ks.status
        })]
      })
    }

    function aC(ss) {
      let {
        loss: [Cs, ts, ks]
      } = ss;
      const {
        t: os
      } = (0, Xs.F)();
      return (0, Vs.jsxs)("span", {
        className: "BedwarsDeathChip SmallTextBold",
        children: ["" !== ks && (0, Vs.jsx)("span", {
          className: "BedwarsDeathItem",
          children: (0, Vs.jsx)(us.c, {
            itemName: `${ks} ${Cs}`,
            amount: 0
          })
        }), os(`${Gs}tool_${Cs}`), ": ", (0, Vs.jsx)("s", {
          children: ts
        }), "" !== ks && ` \u2192 ${ks}`]
      })
    }

    function FC(ss) {
      var Cs;
      let {
        store: ts,
        actions: ks,
        showing: os
      } = ss;
      const {
        t: Es
      } = (0, Xs.F)(), Ps = (0, vs.f)(ts, "hud").wire, Os = (0, vs.f)(ts, "eliminations"), zs = (0, vs.f)(ts, "leaderboard"), hs = bs(ts), ps = (0, Ss.m)(), xs = null !== Ps && (null !== hs || "match" === Ps[0] && Ps[4]) && "" !== Ps[3];
      if ((0, lC.i)(os && xs), !Ps || !xs) return (0, Vs.jsx)(Vs.Fragment, {
        children: ks
      });
      const Ds = Ps[3],
        qs = null === (Cs = Os.find((ss => ss.wire[1] === Ds))) || void 0 === Cs ? void 0 : Cs.wire,
        fs = zs.find((ss => ss[0] === ps));
      return (0, Vs.jsxs)("div", {
        className: "BedwarsEliminated",
        children: [(0, Vs.jsxs)("div", {
          className: "BedwarsEliminatedCard",
          children: [hs && (0, Vs.jsx)(cs, {
            result: hs
          }), !hs && (0, Vs.jsxs)(Vs.Fragment, {
            children: [(0, Vs.jsxs)("div", {
              className: "BedwarsEliminatedTitle FullyFancyText",
              children: [(0, Vs.jsx)(Ts.c, {
                name: "skull"
              }), Es(`${Gs}eliminated`)]
            }), (0, Vs.jsxs)("div", {
              className: "BedwarsEliminatedPlace FullyFancyText",
              children: [qs && (0, Vs.jsxs)(Vs.Fragment, {
                children: ["#", qs[2], " ", (0, Vs.jsx)("span", {
                  children: Es(`${Gs}ofTeams`, {
                    teams: String(qs[3])
                  })
                })]
              }), !qs && (0, Vs.jsx)("span", {
                children: Es(`${Gs}teamPlaysOn`)
              })]
            })]
          }), fs && (0, Vs.jsxs)("div", {
            className: "BedwarsEliminatedStats",
            children: [(0, Vs.jsx)(Ss.k, {
              value: String(fs[4]),
              label: Es(`${Gs}finalKills`)
            }), (0, Vs.jsx)(Ss.k, {
              value: String(fs[5]),
              label: Es(`${Gs}bedsBroken`)
            }), (0, Vs.jsx)(Ss.k, {
              value: String(fs[3]),
              label: Es(`${Gs}kills`)
            })]
          })]
        }), (0, Vs.jsx)("div", {
          className: "BedwarsEliminatedActions",
          children: ks
        })]
      })
    }
    var BC = ts(2701),
      bC = ts(36664),
      cC = ts(39708),
      KC = ts(39710),
      RC = ts(36505),
      LC = ts(5972),
      gC = ts(42534);

    function UC(ss) {
      var Cs;
      let {
        store: ts
      } = ss;
      const os = (0, vs.f)(ts, "roundEnd"),
        [Es, , , Ps = ""] = null !== (Cs = (0, vs.f)(ts, "hud").wire) && void 0 !== Cs ? Cs : [],
        Os = (0, Hs.g)("localPlayerAlive"),
        zs = (0, ns.l)(os.lobbyAt),
        hs = (0, Ss.n)(),
        [ps, xs] = (0, ks.useState)(0),
        {
          isUiHidden: Ds
        } = (0, qs.j)(["isUiHidden"]),
        fs = !1 === (0, cC.i)(),
        Ts = "roundEnd" === os.wire[0] && "ended" === Es && Os && zs > 0 && !hs && ps !== os.lobbyAt && !Ds && fs;
      return (0, lC.q)(Ts), (0, Vs.jsx)(RC.b, {
        showing: Ts,
        globallyUniqueKey: "BedwarsResults",
        children: "roundEnd" === os.wire[0] && (0, Vs.jsx)(yC, {
          wire: os.wire,
          myTeam: Ps,
          secondsLeft: zs,
          close: () => {
            xs(os.lobbyAt)
          }
        })
      })
    }

    function yC(ss) {
      let {
        wire: Cs,
        myTeam: ts,
        secondsLeft: os,
        close: Es
      } = ss;
      const {
        t: Ps
      } = (0, Xs.F)(), Os = (0, KC.b)(), zs = (0, bC.l)(), [ps] = (0, ks.useState)((() => performance.now())), xs = (0, lC.n)(ps), [, Ds, , qs, fs, Hs, Ms, As, us, ns] = Cs;
      return (0, Vs.jsx)(LC.c, {
        close: Es,
        togglePointerLock: !1,
        closeOnPressBackground: !1,
        className: "BedwarsResultsScreen MatchResultsScreen",
        children: (0, Vs.jsxs)("section", {
          className: hs()("BedwarsResults", "win" === Ds ? "Won" : "Lost"),
          role: "dialog",
          "aria-modal": "true",
          "aria-labelledby": "bedwarsResultsTitle",
          children: [(0, Vs.jsxs)("header", {
            id: "bedwarsResultsTitle",
            className: "BedwarsResultsTop",
            children: [(0, Vs.jsx)(Ss.h, {
              children: Bs(Ps, Cs)
            }), "spectated" !== Ds && "" !== qs && (0, Vs.jsx)("div", {
              className: "BedwarsResultsWhy SmallTextBold",
              style: (0, ls.j)(qs),
              children: Ps(`${Gs}teamWins`, {
                team: (0, ls.i)(Ps, qs)
              })
            })]
          }), (0, Vs.jsxs)("div", {
            className: "BedwarsResultsMid",
            children: [Hs && (0, Vs.jsx)(WC, {
              mvp: Hs
            }), "spectated" !== Ds && (0, Vs.jsxs)("div", {
              className: "BedwarsResultsYou",
              children: [(0, Vs.jsx)(Ss.k, {
                value: String(As),
                label: Ps(`${Gs}finalKills`)
              }), (0, Vs.jsx)(Ss.k, {
                value: String(us),
                label: Ps(`${Gs}bedsBroken`)
              }), (0, Vs.jsx)(Ss.k, {
                value: String(Ms),
                label: Ps(`${Gs}kills`)
              })]
            }), fs.length > 0 && (0, Vs.jsx)("ol", {
              className: "BedwarsResultsPlaces",
              children: fs.map((ss => (0, Vs.jsx)(iC, {
                entry: ss,
                mine: ss[0] === ts && "spectated" !== Ds
              }, ss[0])))
            })]
          }), (0, Vs.jsxs)("div", {
            className: "BedwarsResultsActions",
            children: [(0, Vs.jsxs)(ws.H, {
              onClick: BC.f,
              disabled: !xs,
              touchPressOn: "pointerup",
              children: [(0, Vs.jsx)(Ts.c, {
                name: "door-open"
              }), " ", Ps(`${Gs}leave`)]
            }), (0, Vs.jsx)(ws.c, {
              onClick: Es,
              disabled: !xs,
              touchPressOn: "pointerup",
              children: Ps("sessionBasedGame:stayInLobby")
            }), (0, Vs.jsxs)(ws.h, {
              className: "BedwarsResultsPlayAgain",
              onClick: Os,
              disabled: !xs,
              padDefaultFocus: !0,
              touchPressOn: "pointerup",
              children: [(0, Vs.jsx)(gC.c, {
                secondsLeft: os,
                totalSeconds: Math.round(ns / 1e3),
                done: !1
              }), Ps("respawnPage:playAgain")]
            })]
          }), null !== zs && (0, Vs.jsx)(bC.i, {
            offer: zs
          })]
        })
      })
    }

    function WC(ss) {
      let {
        mvp: [Cs, ts, ks, , , os, Es]
      } = ss;
      const {
        t: Ps
      } = (0, Xs.F)(), Os = (0, Ss.o)();
      return (0, Vs.jsxs)("div", {
        className: "BedwarsResultsMvp",
        style: (0, ls.j)(ks),
        children: [(0, Vs.jsx)("span", {
          className: "BedwarsResultsCrown",
          children: (0, Vs.jsx)(Ts.c, {
            name: "crown"
          })
        }), (0, Vs.jsx)("div", {
          className: "BedwarsResultsMvpHead",
          children: (0, Vs.jsx)(Ss.e, {
            playerId: Cs
          })
        }), (0, Vs.jsx)("div", {
          className: "BedwarsResultsMvpLabel SmallTextBold",
          children: Ps(`${Gs}mvp`)
        }), (0, Vs.jsx)("div", {
          className: "BedwarsResultsMvpName SmallTextBold",
          children: Os(ts)
        }), (0, Vs.jsx)("div", {
          className: "BedwarsResultsMvpStats SmallTextBold",
          children: Ps(`${Gs}mvpStats`, {
            finalKills: String(os),
            beds: String(Es)
          })
        })]
      })
    }

    function iC(ss) {
      let {
        entry: [Cs, ts],
        mine: ks
      } = ss;
      const {
        t: os
      } = (0, Xs.F)();
      return (0, Vs.jsxs)("li", {
        className: hs()("BedwarsResultsPlace SmallTextBold", {
          Mine: ks
        }),
        style: (0, ls.j)(Cs),
        children: [(0, Vs.jsxs)("span", {
          className: "BedwarsResultsPlaceNumber",
          children: ["#", ts]
        }), (0, Vs.jsx)(Ks, {
          team: Cs
        }), (0, Vs.jsx)("span", {
          className: "BedwarsResultsPlaceTeam",
          children: (0, ls.i)(os, Cs)
        })]
      })
    }

    function rC(ss) {
      var Cs, ts;
      let {
        store: os
      } = ss;
      const Ps = "lobby" !== (null !== (Cs = null === (ts = (0, vs.f)(os, "hud").wire) || void 0 === ts ? void 0 : ts[0]) && void 0 !== Cs ? Cs : "lobby");
      return (0, vC.c)(Ps), (0, ks.useEffect)((() => {
        const ss = (0, Es.P)((ss => (0, Vs.jsx)(GC, {
            store: os,
            state: ss
          })), {
            closesOnRespawn: !0
          }),
          Cs = (0, Es.G)(((ss, Cs) => (0, Vs.jsx)(FC, {
            store: os,
            actions: ss,
            showing: Cs
          })));
        return () => {
          ss(), Cs()
        }
      }), [os]), (0, Vs.jsx)(UC, {
        store: os
      })
    }

    function ZC(ss) {
      return (0, Vs.jsxs)(Vs.Fragment, {
        children: [(0, Vs.jsx)(nC, {
          ...ss
        }), (0, Vs.jsx)(rC, {
          ...ss
        }), (0, Vs.jsx)(ds, {
          ...ss
        })]
      })
    }
    const QC = "BedwarsUi",
      JC = function(ss, Cs, ts) {
        let zs;
        const hs = new Zs;
        let ps = null,
          xs = null;
        return {
          plugins: {
            placeAgainstBeds: (0, Ps.d)()
          },
          onCreate: ss => {
            zs = ss, document.body.classList.add(QC), xs = (0, Os.e)(zs), ps = (0, Es.S)((0, ks.createElement)(ZC, {
              store: hs,
              votes: xs
            }), {
              content: (0, ks.createElement)(Rs, {
                store: hs,
                variation: ts
              })
            })
          },
          onClose: () => {
            var ss, Cs;
            document.body.classList.remove(QC), null === (ss = ps) || void 0 === ss || ss(), ps = null, null === (Cs = xs) || void 0 === Cs || Cs.dispose(), xs = null
          },
          onReceivedMessageFromServer: (ss, Cs) => {
            if (hs.sD(ss, Cs), ss === os) {
              var ts;
              const ss = hs.get("lobby").wire;
              null === (ts = xs) || void 0 === ts || ts.onCards("lobby" === ss[0] ? ss[7] : [])
            }
          },
          onPlayerAltAction: (ss, Cs, ts, ks, os, Es) => {
            ((ss, Cs) => {
              if (!Cs || "Mesh" !== zs.getEntityType(Cs)) return;
              const ts = zs.getEntityName(Cs);
              "Upgrades" === ts ? zs.openShop(ss, !1, "Upgrades") : "Items" === ts && zs.openShop(ss, !1, "Recommended")
            })(ss, Es)
          }
        }
      }
  },
  36582: (ss, Cs, ts) => {
    ts.d(Cs, {
      A: () => ps,
      C: () => Ms,
      c: () => Es,
      d: () => os,
      f: () => Os,
      g: () => xs,
      i: () => hs,
      j: () => Ps,
      m: () => fs,
      n: () => Hs,
      q: () => ws,
      u: () => Ds,
      w: () => zs
    });
    var ks = ts(404);
    const os = "bedwarsHud:",
      Es = ["Coal", "Iron Bar", "Diamond", "Moonstone"];

    function Ps(ss) {
      if ("" !== ss) return {
        "--team": (0, ks.db)(ss),
        "--teamText": (0, ks.fb)(ss)
      }
    }

    function Os(ss) {
      return `${(0,ks.ab)(ss)} Bed`
    }

    function zs(ss) {
      const Cs = /^_?(\w+) Bed$/.exec(ss);
      return Cs ? (0, ks.P)(Cs[1]) : null
    }

    function hs(ss, Cs) {
      return ss(`${os}team_${Cs}`)
    }

    function ps(ss, Cs) {
      return [...ss.filter((ss => {
        let [ts] = ss;
        return ts === Cs
      })), ...ss.filter((ss => {
        let [ts] = ss;
        return ts !== Cs
      }))]
    }

    function xs(ss, Cs) {
      return ss(`${os}phase_${Cs}`)
    }

    function Ds(ss) {
      switch (ss) {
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
    const qs = new Set(["armour", "damage", "generator"]);

    function fs(ss, Cs, ts) {
      return qs.has(Cs) ? ss(`${os}upgrade_${Cs}`, {
        level: (0, ks.T)(ts)
      }) : ss("alarm" === Cs && ts >= 2 ? `${os}upgrade_recallAlarm` : `${os}upgrade_${Cs}`)
    }

    function Hs(ss) {
      return ss.chest ? null : Es.map((Cs => {
        let ts = 0;
        for (const os of ss.player) {
          var ks;
          if ((null === os || void 0 === os ? void 0 : os.name) === Cs) ts += null !== (ks = os.amount) && void 0 !== ks ? ks : 1
        }
        return ts
      })).join(",")
    }

    function Ts(ss) {
      return ss.split(",").map(Number)
    }

    function Ms(ss, Cs) {
      const ts = null === Cs ? void 0 : Ts(Cs);
      return Object.fromEntries(Es.map(((Cs, ks) => {
        var os;
        const Es = ss[Cs],
          Ps = null !== (os = null === Es || void 0 === Es ? void 0 : Es.amount) && void 0 !== os ? os : 0,
          Os = null === Es || void 0 === Es ? void 0 : Es.inventoryAmount;
        return [Cs, ts && void 0 !== Os ? Math.max(0, Ps + ts[ks] - Os) : Ps]
      })))
    }

    function ws(ss, Cs) {
      const ts = Ts(Cs);
      return Es.every(((Cs, ks) => {
        var os;
        return (null === (os = ss[Cs]) || void 0 === os ? void 0 : os.inventoryAmount) === ts[ks]
      }))
    }
  },
  41110: (ss, Cs, ts) => {
    ts.d(Cs, {
      d: () => Os
    });
    var ks = ts(404),
      os = ts(40022),
      Es = ts(5914);
    const Ps = ["Leaf Bed", "_Leaf Bed Head", ...ks.ed.flatMap((ss => [`${ss} Bed`, `_${ss} Bed Head`, `${ss} Strongbed`, `_${ss} Strongbed Head`]))];

    function Os() {
      let ss;
      return {
        onCreate(Cs) {
          ss = Cs
        },
        altVetoBlocks: Ps,
        onPlayerAttemptAltAction(Cs, ts, ks, Ps, Os, zs) {
          var hs;
          if ((0, os.e)(ss.getMetaInfo(Os).rootName) && !ss.isEntityInteractable(zs) && (0, Es.e)(null === (hs = ss.LEs(Cs)) || void 0 === hs ? void 0 : hs.typeObj.type)) return "preventAction"
        }
      }
    }
  },
  42505: (ss, Cs, ts) => {
    ts.d(Cs, {
      e: () => Os
    });
    var ks = ts(1325),
      os = ts.n(ks),
      Es = ts(39694),
      Ps = ts(1516);

    function Os(ss) {
      let {
        place: Cs,
        hidden: ts = !1,
        children: ks
      } = ss;
      return "OverHotbar" !== Cs ? (0, Ps.jsx)("div", {
        className: os()("ClientGameCentreSlot", Cs, {
          Hidden: ts
        }),
        children: ks
      }) : (0, Ps.jsx)(Es.d, {
        children: (0, Ps.jsx)("div", {
          className: "ClientGameOverHotbar",
          children: (0, Ps.jsx)("div", {
            className: "ClientGameCentreSlot OverHotbar",
            children: ks
          })
        })
      })
    }
  },
  42485: (ss, Cs, ts) => {
    ts.d(Cs, {
      e: () => Ps
    });
    var ks = ts(2418),
      os = ts(42467),
      Es = ts(1516);

    function Ps(ss) {
      let {
        status: Cs,
        cards: ts
      } = ss;
      const Ps = (0, ks.g)("localPlayerAlive");
      return (0, os.n)() ? null : (0, Es.jsxs)(Es.Fragment, {
        children: [Cs, Ps && ts]
      })
    }
  },
  42490: (ss, Cs, ts) => {
    ts.d(Cs, {
      d: () => Hs,
      g: () => Ms,
      k: () => qs,
      o: () => Ts
    });
    var ks = ts(49),
      os = ts(1325),
      Es = ts.n(os),
      Ps = ts(1679),
      Os = ts(36715),
      zs = ts(39738),
      hs = ts(12),
      ps = ts(1428),
      xs = ts(1516);
    const Ds = 10;

    function qs(ss) {
      let {
        waiting: Cs,
        startsAt: ts,
        children: os
      } = ss;
      const [Es, Ps] = (0, ks.useState)(null), [zs, hs] = (0, ks.useState)(null), {
        top: ps
      } = (0, Os.l)(Es, zs);
      return (0, xs.jsx)("div", {
        ref: hs,
        className: "LobbyStatusContainer",
        style: null === ps ? void 0 : {
          top: ps
        },
        children: (0, xs.jsxs)("div", {
          ref: Ps,
          className: "LobbyStatus",
          children: [(0, xs.jsx)(fs, {
            waiting: Cs,
            startsAt: ts
          }), void 0 !== os && (0, xs.jsx)("div", {
            className: "LobbyStatusRow",
            children: os
          })]
        })
      })
    }

    function fs(ss) {
      let {
        waiting: Cs,
        startsAt: ts
      } = ss;
      const {
        t: ks
      } = (0, ps.F)(), os = (0, zs.l)(Cs ? 0 : ts);
      return (0, xs.jsxs)("div", {
        className: "LobbyCountdown",
        children: [Cs && (0, xs.jsx)("span", {
          className: "LobbyCountdownLabel",
          children: ks("clientGameLobby:waiting")
        }), !Cs && (0, xs.jsxs)(xs.Fragment, {
          children: [(0, xs.jsx)("span", {
            className: "LobbyCountdownLabel",
            children: ks("clientGameLobby:startingIn")
          }), (0, xs.jsx)("span", {
            className: Es()("LobbyCountdownTime", {
              Soon: os < Ds
            }),
            children: (0, zs.e)(os)
          })]
        })]
      })
    }

    function Hs(ss) {
      let {
        count: Cs,
        cap: ts,
        mine: ks,
        style: os,
        label: Ps,
        className: Os,
        title: zs
      } = ss;
      const {
        t: hs
      } = (0, ps.F)();
      return (0, xs.jsxs)("span", {
        className: Es()("LobbyPad", Os, {
          Mine: ks,
          Full: Cs >= ts
        }),
        style: os,
        title: zs,
        children: [Ps, (0, xs.jsx)("span", {
          className: "LobbyPadCount",
          children: hs("clientGameLobby:teamCount", {
            count: Cs,
            cap: ts
          })
        })]
      })
    }

    function Ts(ss) {
      let {
        onPad: Cs
      } = ss;
      const {
        t: ts
      } = (0, ps.F)(), {
        isTouchScreen: ks
      } = (0, hs.j)(["isTouchScreen"]);
      return (0, xs.jsx)("span", {
        className: "LobbyTeamHint",
        children: ts(ks ? "clientGameLobby:teamHintTouch" : Cs ? "clientGameLobby:teamHintSwitch" : "clientGameLobby:teamHintPick")
      })
    }

    function Ms(ss) {
      let {
        count: Cs,
        max: ts
      } = ss;
      const {
        t: ks
      } = (0, ps.F)();
      return (0, xs.jsxs)("span", {
        className: "LobbyPlayers",
        children: [(0, xs.jsx)(Ps.c, {
          name: "user-group"
        }), ks("clientGameLobby:players", {
          count: Cs,
          max: ts
        })]
      })
    }
  },
  42455: (ss, Cs, ts) => {
    ts.d(Cs, {
      c: () => Ps,
      e: () => zs
    });
    var ks = ts(42460),
      os = ts(41608),
      Es = ts(14);
    const Ps = "clientGame:mapVote";
    class Os {
      constructor(ss, Cs) {
        this.vx = ss, this.api = Cs, this.view = {
          hidden: !1,
          pending: null
        }, this.unsent = !1, this.spacingTimer = null, this.cardsKey = "", this.pendingTimer = null, this.vote = ss => {
          this.unsent = !0, this.set({
            hidden: !0,
            pending: ss
          }), this.flush()
        }, this.setHidden = ss => {
          this.set({
            ...this.view,
            hidden: ss
          })
        }
      }
      getView() {
        return this.view
      }
      onCards(ss) {
        const Cs = ss.map((ss => ss[0])).join("\n");
        if (Cs !== this.cardsKey) return this.cardsKey = Cs, this.unsent = !1, void this.set({
          hidden: !1,
          pending: null
        });
        const ts = this.view.pending;
        if (null === ts) return;
        const ks = ss.find((ss => ss[0] === ts));
        (!ks || ks[6] && !this.unsent) && (this.unsent = !1, this.set({
          ...this.view,
          pending: null
        }))
      }
      dispose() {
        this.clearPendingTimer(), null !== this.spacingTimer && (clearTimeout(this.spacingTimer), this.spacingTimer = null)
      }
      flush() {
        const ss = this.view.pending;
        this.unsent && null !== ss && null === this.spacingTimer && (this.unsent = !1, this.api.sendMessageToServer(ks.b, {
          lobbyMapKey: ss
        }), this.spacingTimer = setTimeout((() => {
          this.spacingTimer = null, this.flush()
        }), 1e3), this.clearPendingTimer(), this.pendingTimer = setTimeout((() => {
          this.pendingTimer = null, this.unsent || this.view.pending !== ss || this.set({
            ...this.view,
            pending: null
          })
        }), os.d))
      }
      clearPendingTimer() {
        null !== this.pendingTimer && (clearTimeout(this.pendingTimer), this.pendingTimer = null)
      }
      set(ss) {
        this.view = ss, this.vx(ss)
      }
    }

    function zs(ss) {
      return new Os((ss => {
        Es.j.vx(Ps, ss, !0)
      }), ss)
    }
  },
  42497: (ss, Cs, ts) => {
    ts.d(Cs, {
      b: () => rs
    });
    var ks = ts(49),
      os = ts(1325),
      Es = ts.n(os),
      Ps = ts(42460),
      Os = ts(39694),
      zs = ts(1679),
      hs = ts(36532),
      ps = ts(2438),
      xs = ts(2429),
      Ds = ts(6763),
      qs = ts(3733),
      fs = ts(2301),
      Hs = ts(5982),
      Ts = ts(4159),
      Ms = ts(1762),
      ws = ts(1528),
      Xs = ts(1540),
      As = ts(12),
      Ss = ts(2418),
      us = ts(1428),
      ns = ts(1801),
      vs = ts(42455),
      ls = ts(3959),
      Vs = ts(2491),
      Gs = ts(5334),
      as = ts(1334),
      Fs = ts(14);
    const Bs = 4,
      bs = 1e3,
      cs = [".LobbyStatus"],
      Ks = [...cs, ".ChatIconWrapper", ".ChatInputWrapper"],
      Rs = [...Ks, ".InGameUi .TopRightIcons", ".InGameUi .TopRightElementsRight"],
      Ls = [".BottomMiddleElements > *", "#clientGameHud-bottom > *", ".MiddleTextBottom .MiddleText", ".ControlsTutorialDiv"],
      gs = [...Ls, ".HotBarContainer.Touch .TouchInventoryKey"];
    var Us = ts(1516);
    const ys = "mapVoteStrip",
      Ws = 8;

    function is() {
      const ss = (0, ws.l)();
      return 1 === ss.length && ss[0] === ys && ((0, ws.p)(ys), !0)
    }

    function rs(ss) {
      var Cs, ts, os, Ds, qs;
      let {
        maps: ws,
        myVoteWeight: Ss,
        votes: Ws,
        imageDir: rs,
        mutationLabel: Qs,
        className: Is
      } = ss;
      const {
        t: Ys
      } = (0, us.F)(), ds = Ss > 1, es = (0, ps.c)(), Ns = !ds && es, [ms, sC] = (0, ks.useState)(null), CC = (0, Ms.g)(vs.c, Ws.getView()), {
        isTouchScreen: tC,
        openInGameMenuName: kC,
        openEverythingMenuName: oC,
        loadingOverlayVisible: EC
      } = (0, As.j)(["isTouchScreen", "openInGameMenuName", "openEverythingMenuName", "loadingOverlayVisible"]), PC = function(ss, Cs) {
        const [ts, os] = (0, ks.useState)(null);
        return (0, ks.useLayoutEffect)((() => {
          if (!ss) return;
          const ts = () => {
            const ts = ss.getBoundingClientRect(),
              ks = ss => [...document.querySelectorAll(ss.join(","))].flatMap((ss => {
                const Cs = ss.getBoundingClientRect(),
                  ks = (Cs.left + Cs.right) / 2,
                  os = (0, Vs.c)(ss) && !ss.closest(".HudPreviewStage");
                return Cs.width > 0 && Cs.height > 0 && ks > ts.left && ks < ts.right && os ? [Cs] : []
              })),
              Es = Cs && matchMedia("(orientation: portrait)").matches,
              Ps = Cs && ((0, as.h)(window.innerWidth, window.innerHeight) || matchMedia(as.c).matches);
            let Os = Es ? Ks : cs;
            Ps && (Os = Rs);
            let zs = 0;
            for (const ss of ks(Os)) zs = Math.max(zs, ss.bottom);
            let hs = Es && !Ps ? window.innerHeight / 2 : window.innerHeight;
            for (const ss of ks(Ps ? Ls : gs)) hs = Math.min(hs, ss.top);
            const ps = {
              top: zs + Bs,
              bottom: Math.max(zs + Bs, hs - Bs)
            };
            os((ss => (null === ss || void 0 === ss ? void 0 : ss.top) === ps.top && ss.bottom === ps.bottom ? ss : ps))
          };
          let ks = 0;
          const Es = () => {
            cancelAnimationFrame(ks), ks = requestAnimationFrame(ts)
          };
          ts();
          const Ps = setInterval(ts, bs);
          window.addEventListener("resize", Es);
          const Os = [(0, Fs.l)(ls.g, Es), (0, Fs.l)(Gs.d, Es)];
          return () => {
            clearInterval(Ps), cancelAnimationFrame(ks), window.removeEventListener("resize", Es);
            for (const ss of Os) ss()
          }
        }), [ss, Cs]), ts
      }(ms, tC), OC = null !== kC || null !== oC, zC = (0, Ts.b)(), hC = !tC && !CC.hidden && !OC && !zC;
      (0, Hs.e)(!0, hC, ys, !0);
      const pC = hC && !EC;
      (0, ks.useEffect)((() => {
        if (!pC) return;
        const ss = ss => {
          var Cs;
          ss.isTrusted && "mouse" === ss.pointerType && ss.target === (null === (Cs = (0, Xs.V)().gameRender()) || void 0 === Cs ? void 0 : Cs.canvas) && is() && Ws.setHidden(!0)
        };
        return window.addEventListener("pointerdown", ss, {
          capture: !0
        }), () => {
          window.removeEventListener("pointerdown", ss, {
            capture: !0
          })
        }
      }), [pC, Ws]);
      const xC = Ns && !EC;
      (0, ks.useEffect)((() => {
        xC && (0, xs.d)()
      }), [xC]);
      const DC = null !== (Cs = null !== (ts = CC.pending) && void 0 !== ts ? ts : null === (os = ws.find((ss => ss[6]))) || void 0 === os ? void 0 : os[0]) && void 0 !== Cs ? Cs : null,
        qC = null !== (Ds = null === (qs = ws.find((ss => ss[0] === DC))) || void 0 === qs ? void 0 : qs[1]) && void 0 !== Ds ? Ds : null;
      return EC ? null : CC.hidden ? (0, Us.jsx)(Os.d, {
        children: (0, Us.jsxs)("button", {
          type: "button",
          className: "MapVoteChip",
          "data-over-keys": "",
          ...(0, ns.i)((() => {
            Ws.setHidden(!1)
          }), "pointerup"),
          children: [(0, Us.jsx)("span", {
            className: "MapVoteChipLabel",
            children: Ys("clientGameLobby:mapVote")
          }), (0, Us.jsx)("span", {
            className: "MapVoteChipVote",
            children: null !== qC && void 0 !== qC ? qC : Ys("clientGameLobby:notVoted")
          }), !tC && (0, Us.jsxs)("span", {
            className: "MapVoteChipShop",
            children: [Ys("clientGameLobby:voteInShop"), (0, Us.jsx)(fs.e, {
              noaAction: "OpenShop",
              padHidesKey: !0
            })]
          }), (0, Us.jsx)(zs.c, {
            name: "angle-up"
          })]
        })
      }) : (0, Us.jsx)("div", {
        className: Es()("MapVoteOverlay", {
          Touch: tC
        }),
        style: null === PC ? void 0 : {
          top: PC.top,
          height: PC.bottom - PC.top
        },
        children: (0, Us.jsxs)("div", {
          ref: sC,
          className: Es()("MapVoteStrip", Is, {
            Touch: tC
          }),
          children: [(0, Us.jsxs)("div", {
            className: "MapVoteHeader",
            children: [(0, Us.jsx)("span", {
              className: "MapVoteTitle",
              children: Ys("clientGameLobby:voteTitle")
            }), (0, Us.jsx)("span", {
              className: "MapVoteHint",
              children: Ys("clientGameLobby:voteHint")
            }), (0, Us.jsxs)("button", {
              type: "button",
              className: "MapVoteHide",
              ...(0, ns.i)((() => {
                Ws.setHidden(!0)
              }), "pointerup"),
              children: [Ys("clientGameLobby:hide"), (0, Us.jsx)(zs.c, {
                name: "angle-down"
              })]
            })]
          }), ds && (0, Us.jsx)("div", {
            className: "MapVoteHyperLine",
            children: Ys("hyperMapVote:yourVoteCounts")
          }), (0, Us.jsxs)("div", {
            className: "MapVoteCards",
            style: {
              "--map-cards": ws.length
            },
            children: [ws.map(((ss, Cs) => (0, Us.jsx)(Zs, {
              map: ss,
              chance: (0, Ps.d)(ws, Cs),
              mine: DC === ss[0],
              onVote: ss => {
                Ws.vote(ss), is()
              },
              showHeads: !tC,
              imageDir: rs,
              mutationLabel: Qs(ss[3])
            }, ss[0]))), Ns && (0, Us.jsx)(hs.c, {
              title: Ys("hyperMapVote:popupTitle"),
              buttonText: Ys("homePage:getHyperRank"),
              analyticsClick: {
                id: "map_vote.get_hyper",
                value: "strip"
              },
              touchPressOn: "pointerup",
              onClick: () => {
                (0, xs.b)()
              }
            })]
          })]
        })
      })
    }

    function Zs(ss) {
      let {
        map: Cs,
        chance: ts,
        mine: os,
        onVote: Ps,
        showHeads: Os,
        imageDir: hs,
        mutationLabel: ps
      } = ss;
      const {
        t: xs
      } = (0, us.F)(), [qs, fs, Hs, , Ts, , , Ms, ws] = Cs, [Xs, As] = (0, ks.useState)(!1);
      return (0, Us.jsxs)("button", {
        type: "button",
        className: Es()("MapVoteCard", {
          Mine: os
        }),
        "aria-pressed": os,
        ...(0, ns.i)((() => {
          os || Ps(qs)
        }), "pointerup"),
        children: [(0, Us.jsxs)("div", {
          className: "MapVoteCardImage",
          children: [null !== ws && (0, Us.jsx)(Ds.c, {
            game: {
              schematicId: ws
            }
          }), null === ws && !Xs && (0, Us.jsx)("img", {
            alt: "",
            src: `/textures/games/${hs}/${Hs}`,
            onError: () => {
              As(!0)
            }
          }), Ts && (0, Us.jsx)("span", {
            className: "MapVoteCardNew",
            children: xs("clientGameLobby:new")
          }), null !== ps && (0, Us.jsx)("span", {
            className: "MapVoteCardMutation",
            children: ps
          }), !os && (0, Us.jsx)("span", {
            className: "MapVoteCardVoteLabel",
            children: xs("clientGameLobby:vote")
          }), os && (0, Us.jsx)("span", {
            className: "MapVoteCardCheck",
            children: (0, Us.jsx)(zs.c, {
              name: "check"
            })
          })]
        }), (0, Us.jsxs)("div", {
          className: "MapVoteCardInfo",
          children: [(0, Us.jsx)("span", {
            className: "MapVoteCardName",
            children: fs
          }), (0, Us.jsxs)("span", {
            className: "MapVoteCardVotes",
            children: [Ms.length, (0, Us.jsx)(zs.c, {
              name: "user"
            })]
          })]
        }), (0, Us.jsx)("div", {
          className: "MapVoteCardBar",
          children: (0, Us.jsx)("i", {
            style: {
              width: `${ts}%`
            }
          })
        }), (0, Us.jsxs)("div", {
          className: "MapVoteCardFooter",
          children: [Os && (0, Us.jsx)(Qs, {
            voters: Ms
          }), (0, Us.jsx)("span", {
            className: "MapVoteCardChance",
            children: xs("clientGameLobby:chance", {
              percent: ts
            })
          })]
        })]
      })
    }

    function Qs(ss) {
      let {
        voters: Cs
      } = ss;
      const ts = (0, Ss.g)("players");
      return (0, Us.jsx)("span", {
        className: "MapVoteCardHeads",
        children: Cs.slice(0, Ws).map((ss => {
          var Cs;
          const ks = null === (Cs = ts.byId[ss]) || void 0 === Cs ? void 0 : Cs.cosmetics;
          return ks && (0, Us.jsx)(qs.b, {
            cosmetics: ks
          }, ss)
        }))
      })
    }
  },
  42465: (ss, Cs, ts) => {
    ts.d(Cs, {
      g: () => Ds,
      b: () => fs,
      c: () => qs
    });
    var ks = ts(1325),
      os = ts.n(ks),
      Es = ts(1679),
      Ps = ts(1766),
      Os = ts(5972),
      zs = ts(6768),
      hs = ts(3865),
      ps = ts(42467),
      xs = ts(1516);

    function Ds(ss) {
      let {
        titleId: Cs,
        title: ts,
        meta: ks,
        leading: zs,
        className: ps,
        children: Ds,
        footer: qs
      } = ss;
      return (0, xs.jsx)(Os.c, {
        close: hs.r,
        togglePointerLock: !1,
        className: "MatchBoardOverlay",
        children: (0, xs.jsxs)("section", {
          className: os()("MatchBoard", ps),
          role: "dialog",
          "aria-modal": "true",
          "aria-labelledby": Cs,
          children: [(0, xs.jsxs)("header", {
            className: "MatchBoardHeader",
            children: [zs, (0, xs.jsxs)("h2", {
              id: Cs,
              className: "SmallTextBold",
              children: [(0, xs.jsx)(Es.c, {
                name: "list"
              }), ts]
            }), (0, xs.jsx)("div", {
              className: "MatchBoardMeta SmallTextBold",
              children: ks
            }), (0, xs.jsx)(Ps.e, {
              className: "MatchBoardClose",
              onClick: hs.r
            })]
          }), (0, xs.jsx)("div", {
            className: "MatchBoardColumns",
            children: Ds
          }), qs && (0, xs.jsx)("footer", {
            className: "MatchBoardFooter SmallTextBold",
            children: qs
          })]
        })
      })
    }

    function qs(ss) {
      let {
        columns: Cs,
        teamStyle: ts,
        rows: ks,
        getRowKey: Es,
        renderRow: Ps,
        className: Os
      } = ss;
      return (0, xs.jsx)("div", {
        className: os()("MatchBoardColumn", Os),
        style: ts,
        children: (0, xs.jsx)(zs.d, {
          className: os()("MatchBoardTable", {
            Team: void 0 !== ts
          }),
          columns: Cs,
          rows: ks,
          getRowKey: Es,
          renderRow: Ps
        })
      })
    }

    function fs(ss) {
      let {
        playerId: Cs,
        name: ts,
        mine: ks,
        dead: Es,
        values: Ps,
        lead: Os,
        note: zs,
        style: hs
      } = ss;
      return (0, xs.jsxs)("tr", {
        className: os()({
          Mine: ks,
          Dead: Es
        }),
        style: hs,
        children: [(0, xs.jsx)("td", {
          children: (0, xs.jsxs)("span", {
            className: "MatchBoardName",
            children: [Os, (0, xs.jsx)(ps.e, {
              playerId: Cs
            }), (0, xs.jsx)("span", {
              className: "MatchBoardNameText",
              children: ts
            }), zs && (0, xs.jsx)("small", {
              className: "MatchBoardNote",
              children: zs
            })]
          })
        }), Ps.map(((ss, Cs) => (0, xs.jsx)("td", {
          children: ss
        }, Cs)))]
      })
    }
  },
  42534: (ss, Cs, ts) => {
    ts.d(Cs, {
      c: () => hs
    });
    var ks = ts(1325),
      os = ts.n(ks),
      Es = ts(1679),
      Ps = ts(1516);
    const Os = 19,
      zs = 2 * Math.PI * Os;

    function hs(ss) {
      let {
        secondsLeft: Cs,
        totalSeconds: ts,
        done: ks,
        className: hs
      } = ss;
      const ps = ts > 0 ? Math.min(1, Cs / ts) : 0;
      return (0, Ps.jsxs)("div", {
        className: os()("MatchCountdownRing", hs),
        children: [(0, Ps.jsxs)("svg", {
          viewBox: "0 0 44 44",
          children: [(0, Ps.jsx)("circle", {
            className: "MatchCountdownRingTrack",
            cx: "22",
            cy: "22",
            r: Os
          }), (0, Ps.jsx)("circle", {
            className: "MatchCountdownRingFill",
            cx: "22",
            cy: "22",
            r: Os,
            strokeDasharray: zs,
            strokeDashoffset: zs * (1 - (ks ? 0 : ps))
          })]
        }), (0, Ps.jsxs)("b", {
          className: "FullyFancyText",
          children: [ks && (0, Ps.jsx)(Es.c, {
            name: "check"
          }), !ks && Cs]
        })]
      })
    }
  },
  42529: (ss, Cs, ts) => {
    ts.d(Cs, {
      c: () => Os
    });
    var ks = ts(1679),
      os = ts(42534),
      Es = ts(42467),
      Ps = ts(1516);

    function Os(ss) {
      let {
        killerId: Cs,
        eyebrow: ts,
        title: Os,
        detail: zs,
        state: hs
      } = ss;
      return (0, Ps.jsxs)("div", {
        className: "MatchDeathKiller",
        children: [null !== Cs && (0, Ps.jsx)("div", {
          className: "MatchDeathHead",
          children: (0, Ps.jsx)(Es.e, {
            playerId: Cs
          })
        }), null === Cs && (0, Ps.jsx)("div", {
          className: "MatchDeathHead MatchDeathSkull",
          children: (0, Ps.jsx)(ks.c, {
            name: "skull"
          })
        }), (0, Ps.jsxs)("div", {
          className: "MatchDeathWho",
          children: [ts && (0, Ps.jsx)("div", {
            className: "MatchDeathEyebrow SmallTextBold",
            children: ts
          }), (0, Ps.jsx)("div", {
            className: "MatchDeathName FullyFancyText",
            children: Os
          }), zs && (0, Ps.jsx)("div", {
            className: "MatchDeathDetail SmallTextBold",
            children: zs
          })]
        }), (0, Ps.jsx)(os.c, {
          secondsLeft: hs.secondsLeft,
          totalSeconds: hs.totalSeconds,
          done: hs.alive || hs.secondsLeft <= 0
        })]
      })
    }
  },
  42467: (ss, Cs, ts) => {
    ts.d(Cs, {
      e: () => xs,
      h: () => Hs,
      k: () => fs,
      m: () => Ds,
      n: () => qs,
      o: () => ps
    });
    var ks = ts(49),
      os = ts(1325),
      Es = ts.n(os),
      Ps = ts(2418),
      Os = ts(3733),
      zs = ts(1469),
      hs = ts(1516);

    function ps() {
      const ss = (0, Ps.g)("hiddenPlayerNames");
      return (0, ks.useCallback)((Cs => "" === Cs ? "" : (0, zs.e)(Cs, ss)), [ss])
    }

    function xs(ss) {
      var Cs;
      let {
        playerId: ts
      } = ss;
      const ks = null === (Cs = (0, Ps.g)("players").byId[ts]) || void 0 === Cs ? void 0 : Cs.cosmetics;
      return (0, hs.jsx)(Os.b, {
        cosmetics: null !== ks && void 0 !== ks ? ks : {}
      })
    }

    function Ds() {
      return (0, Ps.d)("players", (ss => ss.localId))
    }

    function qs() {
      return (0, Ps.d)("connectedGame", (ss => ss.replay))
    }

    function fs(ss) {
      let {
        icon: Cs,
        value: ts,
        label: ks,
        gold: os = !1
      } = ss;
      return (0, hs.jsxs)("div", {
        className: "MatchStat",
        children: [(0, hs.jsxs)("b", {
          className: Es()("FullyFancyText", {
            Gold: os
          }),
          children: [Cs, ts]
        }), (0, hs.jsx)("span", {
          className: "SmallTextBold",
          children: ks
        })]
      })
    }

    function Hs(ss) {
      let {
        children: Cs
      } = ss;
      return (0, hs.jsx)("div", {
        className: "MatchResultsTitle FullyFancyText",
        children: Cs
      })
    }
  },
  42524: (ss, Cs, ts) => {
    ts.d(Cs, {
      c: () => Es
    });
    var ks = ts(49),
      os = ts(3865);

    function Es(ss) {
      (0, ks.useEffect)((() => {
        if (!ss) return;
        const Cs = (0, os.I)(os.F);
        return () => {
          Cs(), (0, os.o)()
        }
      }), [ss])
    }
  },
  42517: (ss, Cs, ts) => {
    ts.d(Cs, {
      c: () => Es,
      d: () => Ps
    });
    var ks = ts(49);
    const os = 3e3;

    function Es(ss, Cs) {
      return ss >= Cs - os
    }

    function Ps(ss, Cs) {
      var ts;
      const os = (0, ks.useRef)(performance.now()),
        Ps = (0, ks.useRef)(Cs);
      !Cs && Ps.current && (os.current = performance.now()), Ps.current = Cs;
      const Os = (0, ks.useRef)(null);
      return ss && Es(ss.at, os.current) && (Os.current = {
        diedAt: os.current,
        wire: ss.wire
      }), (null === (ts = Os.current) || void 0 === ts ? void 0 : ts.diedAt) === os.current ? Os.current.wire : null
    }
  },
  42500: (ss, Cs, ts) => {
    ts.d(Cs, {
      b: () => zs
    });
    var ks = ts(49),
      os = ts(36715),
      Es = ts(2083);
    const Ps = "--clientGameKillfeedOffset",
      Os = .3;

    function zs(ss, Cs) {
      (0, ks.useLayoutEffect)((() => {
        if (!ss || null === Cs) return;
        let ts = null;
        const ks = ss => {
            ts = ss, null === ss ? document.body.style.removeProperty(Ps) : document.body.style.setProperty(Ps, `${ss}px`)
          },
          zs = () => {
            var Cs;
            const Ps = document.querySelector(".InGameUi .Killfeed");
            if (!Ps) return void ks(null);
            const zs = Os * (0, Es.getRemInPx)(),
              hs = Ps.getBoundingClientRect().top - (null !== (Cs = ts) && void 0 !== Cs ? Cs : zs);
            ks(Math.max(Math.ceil(zs), Math.ceil(ss.getBoundingClientRect().bottom + os.d - hs)))
          },
          hs = new ResizeObserver(zs);
        hs.observe(ss);
        const ps = document.querySelector(`.InGameUi .${os.f}`);
        return ps && hs.observe(ps), zs(), window.addEventListener("resize", zs), () => {
          hs.disconnect(), window.removeEventListener("resize", zs), ks(null)
        }
      }), [ss, Cs])
    }
  },
  42509: (ss, Cs, ts) => {
    ts.d(Cs, {
      b: () => os
    });
    var ks = ts(49);

    function os(ss) {
      const [Cs, ts] = (0, ks.useReducer)((ss => ss + 1), 0);
      (0, ks.useEffect)((() => {
        const Cs = ss - performance.now();
        if (0 === ss || Cs <= 0) return;
        const ks = window.setTimeout(ts, Math.ceil(Cs));
        return () => {
          window.clearTimeout(ks)
        }
      }), [ss, Cs])
    }
  },
  42460: (ss, Cs, ts) => {
    ts.d(Cs, {
      b: () => ks,
      d: () => os
    });
    const ks = "lobbyMapVote";

    function os(ss, Cs) {
      const ts = ss.reduce(((ss, Cs) => ss + Cs[5]), 0);
      return 0 === ts ? 0 === ss.length ? 0 : Math.round(100 / ss.length) : Math.round(ss[Cs][5] / ts * 100)
    }
  }
};
Object.freeze(modules);
for (const ss in modules) Object.freeze(modules[ss]);