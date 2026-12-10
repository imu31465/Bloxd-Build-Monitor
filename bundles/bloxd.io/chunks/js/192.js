export const id = 192;
export const ids = [192];
export const modules = {
  37331: (ss, ws, Gs) => {
    Gs.d(ws, {
      d: () => Us
    });
    var us = Gs(1294),
      ns = Gs.n(us),
      cs = Gs(1781),
      Es = Gs(1773),
      Ks = Gs(2467),
      bs = Gs(2277),
      os = Gs(1481);

    function Zs(ss) {
      return Array.isArray(ss) ? ss.map((ss => "object" === typeof ss && "style" in ss && ss.style ? {
        ...ss,
        style: {
          ...ss.style,
          colour: void 0,
          color: void 0
        }
      } : ss)) : ss
    }

    function Us(ss) {
      var ws, Gs;
      let {
        title: us,
        buttonText: Us,
        onClick: Ps,
        analyticsClick: xs,
        touchPressOn: qs,
        compact: ks = !1
      } = ss;
      return (0, os.jsxs)("div", {
        className: ns()("ShopHyperOffer", {
          Compact: ks
        }),
        "data-pad-focusable": !0,
        ...(0, cs.getAnalyticsClickAttributes)(xs),
        ...qs ? (0, Es.f)(Ps, qs) : {
          onClick: Ps
        },
        children: [(0, os.jsx)(Ks.d, {
          className: "ShopHyperOfferLogo"
        }), (0, os.jsx)("div", {
          className: "ShopHyperOfferTitle",
          children: (0, os.jsx)(bs.b, {
            text: null !== (ws = Zs(us)) && void 0 !== ws ? ws : ""
          })
        }), !ks && void 0 !== Us && (0, os.jsx)("div", {
          className: "ShopHyperOfferButton",
          children: (0, os.jsx)(bs.b, {
            text: null !== (Gs = Zs(Us)) && void 0 !== Gs ? Gs : ""
          })
        })]
      })
    }
  },
  11395: (ss, ws, Gs) => {
    Gs.d(ws, {
      b: () => bs
    });
    var us = Gs(22),
      ns = Gs(2649),
      cs = Gs(1618),
      Es = Gs(1675),
      Ks = Gs(5996);
    const bs = async () => {
      if ((0, Es.n)()) {
        if (!0 !== await cs.NotificationProvider.showPromptPopup({
            title: "controller:menusLeaveGameTitle",
            confirmText: "controller:menusLeaveGameLeave",
            cancelText: "controller:menusLeaveGameStay",
            destructive: !0
          }).getResult() || "inGame" !== us.e.get("gameState")) return
      }
      const ss = await (0, Ks.d)();
      "stay" !== ss && "inGame" === us.e.get("gameState") && ("save" === ss && (0, Ks.i)(), (0, ns.i)())
    }
  },
  43345: (ss, ws, Gs) => {
    Gs.d(ws, {
      c: () => ns
    });
    const us = 1e3;

    function ns(ss, ws) {
      const Gs = performance.now() + ss;
      return 0 !== ws && Math.abs(Gs - ws) < us ? ws : Gs
    }
  },
  43337: (ss, ws, Gs) => {
    Gs.d(ws, {
      b: () => cs,
      c: () => Es
    });
    var us = Gs(25),
      ns = Gs(1683);
    class cs {
      constructor(ss, ws) {
        this.sliceEvent = ss, this.slices = ws, this.seq = 0
      }
      get(ss) {
        return this.slices[ss]
      }
      set(ss, ws) {
        this.slices[ss] = ws, us.j.bo(this.sliceEvent(ss), ws, !0)
      }
      entry(ss) {
        return {
          seq: ++this.seq,
          at: performance.now(),
          wire: ss
        }
      }
    }

    function Es(ss, ws) {
      return (0, ns.b)(ss.sliceEvent(ws), (() => ss.get(ws)))
    }
  },
  43312: (ss, ws, Gs) => {
    Gs.r(ws), Gs.d(ws, {
      default: () => aw
    });
    var us = Gs(67);
    const ns = "bedwarsLobby";
    var cs = Gs(3925),
      Es = Gs(42013),
      Ks = Gs(43321),
      bs = Gs(1294),
      os = Gs.n(bs),
      Zs = Gs(405),
      Us = Gs(394),
      Ps = Gs(674),
      xs = Gs(22),
      qs = Gs(11395),
      ks = Gs(2365),
      Qs = Gs(1656),
      Ms = Gs(2277),
      ls = Gs(1733),
      Cs = Gs(1389),
      ms = Gs(43325),
      gs = Gs(43329),
      rs = Gs(2437),
      Ds = Gs(40655),
      ys = Gs(43337),
      Fs = Gs(37381),
      zs = Gs(1481);
    const Os = "bedwarsOverlays:",
      Is = {
        void: `${Os}diedVoid`,
        fall: `${Os}diedFall`,
        mob: `${Os}diedMob`,
        other: "respawnPage:youDied"
      };

    function es(ss, ws) {
      return ss(Is["player" === ws ? "other" : ws])
    }

    function Bs(ss, ws) {
      const [, Gs, us, ns, cs] = ws;
      return "spectated" === Gs ? "" === ns ? ss(`${Os}matchOver`) : ss(`${Os}teamWins`, {
        team: (0, Fs.n)(ss, ns)
      }) : "win" === Gs ? ss(`${Os}victory`) : 0 === us || cs.length <= 2 ? ss(`${Os}defeat`) : ss(`${Os}placeTitle`, {
        place: String(us)
      })
    }

    function Hs(ss) {
      var ws;
      const Gs = null === (ws = (0, ys.c)(ss, "hud").wire) || void 0 === ws ? void 0 : ws[0],
        {
          wire: us,
          lobbyAt: ns
        } = (0, ys.c)(ss, "roundEnd"),
        cs = (0, Ds.k)(ns) > 0;
      return "ended" === Gs && "roundEnd" === us[0] && "spectated" !== us[1] && cs ? us : null
    }

    function Ts(ss) {
      let {
        result: ws
      } = ss;
      const {
        t: Gs
      } = (0, Cs.B)(), us = ws[3];
      return (0, zs.jsxs)("div", {
        className: os()("BedwarsResultHeading", {
          Won: "win" === ws[1]
        }),
        children: [(0, zs.jsx)("div", {
          className: "BedwarsResultHeadingTitle FullyFancyText",
          children: Bs(Gs, ws)
        }), "" !== us && (0, zs.jsx)("div", {
          className: "BedwarsResultHeadingWinner SmallTextBold",
          style: (0, Fs.r)(us),
          children: Gs(`${Os}teamWins`, {
            team: (0, Fs.n)(Gs, us)
          })
        })]
      })
    }

    function hs(ss) {
      let {
        team: ws,
        gone: Gs = !1
      } = ss;
      return (0, zs.jsx)("span", {
        className: os()("BedwarsBedIcon", {
          Gone: Gs
        }),
        children: (0, zs.jsx)(rs.e, {
          itemName: (0, Fs.k)(ws),
          amount: 0
        })
      })
    }

    function Ss(ss) {
      var ws;
      let {
        store: Gs,
        variation: us
      } = ss;
      const {
        t: ns
      } = (0, Cs.B)(), Es = (0, ys.c)(Gs, "leaderboard"), Ks = (0, ys.c)(Gs, "spectators"), bs = (0, gs.p)(), [, Us = "", Ps = "", ks = "", , Ms = []] = null !== (ws = (0, ys.c)(Gs, "hud").wire) && void 0 !== ws ? ws : [], rs = Ms.filter((ss => ss[3] > 0)), Ds = (0, Fs.L)(rs, ks);
      return (0, zs.jsx)(ms.j, {
        titleId: "bedwarsBoardTitle",
        title: ns(`${Os}mode_${null!==us&&void 0!==us?us:"4v4v4v4"}`),
        className: os()("BedwarsBoard", {
          BedwarsBoardCols3: Rs(Ms.length)
        }),
        leading: (0, zs.jsxs)(ls.X, {
          className: "BedwarsBoardLeave",
          onClick: () => {
            (0, qs.b)()
          },
          children: [(0, zs.jsx)(Qs.e, {
            name: "arrow-left"
          }), " ", ns(`${Os}leave`)]
        }),
        meta: (0, zs.jsxs)(zs.Fragment, {
          children: [Us && (0, zs.jsx)("span", {
            children: Us
          }), Ps && (0, zs.jsx)("span", {
            className: "BedwarsBoardMutation",
            children: Ps
          })]
        }),
        footer: (0, zs.jsxs)(zs.Fragment, {
          children: [(0, zs.jsx)("span", {
            className: "BedwarsBoardWatching",
            children: Ks.length > 0 && (0, zs.jsxs)(zs.Fragment, {
              children: [(0, zs.jsx)(Qs.e, {
                name: "eye"
              }), " ", ns(`${Os}watching`, {
                count: Ks.length
              }), " ", (0, zs.jsx)("span", {
                className: "BedwarsBoardWatchingNames",
                children: Ks.map(bs).join(", ")
              })]
            })
          }), (0, zs.jsx)(ls.h, {
            onClick: () => {
              (0, cs.p)(), xs.e.set({
                openEverythingMenuName: Zs.u.LOBBY_LEADERBOARD
              })
            },
            children: ns(`${Os}lobbyAndPlayers`)
          })]
        }),
        children: Ds.map((ss => (0, zs.jsx)(ts, {
          team: ss,
          mine: ss[0] === ks,
          rows: Es.filter((ws => ws[2] === ss[0]))
        }, ss[0])))
      })
    }

    function ts(ss) {
      let {
        team: [ws, Gs, us, , ns],
        mine: cs,
        rows: Es
      } = ss;
      const {
        t: Ks
      } = (0, Cs.B)(), bs = (0, gs.p)(), Zs = (0, gs.j)(), Us = (0, ks.f)("lobbyLeaderboardRows"), Ps = (0, ks.f)("players"), xs = [{
        key: "name",
        header: (0, zs.jsxs)("span", {
          className: "MatchBoardTeam",
          children: [(0, zs.jsxs)("span", {
            className: "BedwarsBoardTeamName",
            children: [(0, zs.jsx)(hs, {
              team: ws,
              gone: "gone" === Gs
            }), (0, Fs.n)(Ks, ws), cs && (0, zs.jsxs)("span", {
              className: "MatchBoardYou",
              children: [" \xb7 ", Ks(`${Os}you`)]
            })]
          }), (0, zs.jsxs)("span", {
            className: "BedwarsBoardBed",
            children: ["gone" !== Gs && (0, zs.jsxs)(zs.Fragment, {
              children: [(0, zs.jsx)(Qs.e, {
                name: "check"
              }), " ", Ks(`${Os}bed`)]
            }), "gone" === Gs && !ns && Ks(`${Os}alive`, {
              players: String(us)
            }), "gone" === Gs && ns && Ks(`${Os}out`)]
          })]
        })
      }, {
        key: "kills",
        header: (0, zs.jsx)("abbr", {
          title: Ks(`${Os}kills`),
          children: Ks(`${Os}killsShort`)
        })
      }, {
        key: "finalKills",
        header: (0, zs.jsx)("abbr", {
          title: Ks(`${Os}finalKills`),
          children: Ks(`${Os}finalKillsShort`)
        })
      }, {
        key: "beds",
        header: (0, zs.jsx)("abbr", {
          title: Ks(`${Os}bedsBroken`),
          children: Ks(`${Os}bedsShort`)
        })
      }];
      return (0, zs.jsx)(ms.g, {
        className: os()("BedwarsBoardCard", {
          Mine: cs
        }),
        columns: xs,
        teamStyle: (0, Fs.r)(ws),
        rows: Es,
        getRowKey: ss => ss[0],
        renderRow: ss => {
          let [ws, Gs, , us, ns, cs, Es] = ss;
          return (0, zs.jsx)(ms.c, {
            playerId: ws,
            name: Ws(Ps.byId[ws], bs(Gs)),
            mine: ws === Zs,
            dead: "alive" !== Es,
            note: Vs(Us[ws]),
            values: [us, ns, cs]
          })
        }
      })
    }

    function Rs(ss) {
      return 3 === ss || 5 === ss || 6 === ss
    }

    function Ws(ss, ws) {
      var Gs;
      if ((null === ss || void 0 === ss ? void 0 : ss.name) !== ws) return ws;
      const us = null === (Gs = ss.cosmetics) || void 0 === Gs ? void 0 : Gs.nameColour;
      return (0, zs.jsx)(Ms.b, {
        text: (0, Us.r)(ss.ranks, ws, us === Ps.b ? void 0 : us)
      })
    }

    function Vs(ss) {
      var ws, Gs;
      const us = null === ss || void 0 === ss || null === (ws = ss.values) || void 0 === ws ? void 0 : ws.rank,
        ns = null === ss || void 0 === ss || null === (Gs = ss.values) || void 0 === Gs ? void 0 : Gs.mmrDisplay;
      return void 0 === us || void 0 === ns ? null : (0, zs.jsxs)(zs.Fragment, {
        children: [(0, zs.jsx)(Ms.b, {
          text: us
        }), " \xb7 ", (0, zs.jsx)(Ms.b, {
          text: ns
        })]
      })
    }
    var Ls = Gs(43345);
    const ps = ["bedDestroyed", "teamEliminated", "upgrade", "alarm", "death"];

    function vs(ss) {
      return `bedwars:${ss}`
    }
    class Ys extends ys.b {
      constructor() {
        super(vs, {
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
      Wo(ss, ws) {
        switch (ss) {
          case "bedwarsHud":
            return this.receiveHud(ws), !0;
          case ns: {
            const ss = ws;
            return this.set("lobby", {
              wire: ss,
              startsAt: "lobby" === ss[0] ? (0, Ls.c)(ss[2], this.get("lobby").startsAt) : 0
            }), !0
          }
          case "bedwarsRoundEnd": {
            const ss = ws;
            return this.set("roundEnd", {
              wire: ss,
              lobbyAt: "roundEnd" === ss[0] ? performance.now() + ss[9] : 0
            }), !0
          }
          case "bedwarsLeaderboard": {
            const [ss, Gs] = ws;
            return this.set("leaderboard", ss), this.set("spectators", Gs), !0
          }
          case "bedwarsEvent":
            return this.receiveEvent(ws), !0;
          default:
            return !1
        }
      }
      receiveHud(ss) {
        var ws;
        const Gs = this.get("hud"),
          us = (null === (ws = Gs.wire) || void 0 === ws ? void 0 : ws[0]) === ss[0];
        if (Gs.wire && !us && "lobby" === ss[0]) {
          for (const ss of ps) this.set(ss, null);
          this.set("eliminations", [])
        }
        const ns = new Map(us && Gs.wire ? Gs.wire[6].map(((ss, ws) => {
            let [us] = ss;
            return [us, Gs.scheduleAt[ws]]
          })) : []),
          [cs, Es] = ss[7];
        this.set("hud", {
          wire: ss,
          scheduleAt: ss[6].map((ss => {
            var ws;
            let [Gs, us] = ss;
            return (0, Ls.c)(us, null !== (ws = ns.get(Gs)) && void 0 !== ws ? ws : 0)
          })),
          shrinkAt: "scheduled" === cs ? (0, Ls.c)(Es, Gs.shrinkAt) : 0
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
            const ws = this.entry(ss);
            this.set("teamEliminated", ws), this.set("eliminations", [...this.get("eliminations"), ws]);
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
    var as = Gs(43354),
      fs = Gs(43357),
      Ns = Gs(43359);

    function Xs(ss) {
      let {
        store: ws,
        votes: Gs
      } = ss;
      const us = (0, ys.c)(ws, "lobby");
      if ("lobby" !== us.wire[0]) return null;
      const ns = us.wire;
      return (0, zs.jsx)(as.e, {
        status: (0, zs.jsx)(As, {
          wire: ns,
          startsAt: us.startsAt
        }),
        cards: ns[7].length > 0 && (0, zs.jsx)(Ns.d, {
          maps: ns[7],
          myVoteWeight: ns[8],
          mapAdd: ns[9],
          votes: Gs,
          imageDir: "bedwars",
          className: "BedwarsVoteStrip",
          mutationLabel: ss => "" === ss ? null : ss
        })
      })
    }
    const As = (0, us.memo)((function(ss) {
      let {
        wire: ws,
        startsAt: Gs
      } = ss;
      const [, us, , ns, cs, Es, Ks] = ws, {
        t: bs
      } = (0, Cs.B)();
      return (0, zs.jsxs)(fs.j, {
        waiting: "waiting" === us,
        startsAt: Gs,
        children: [Es.length > 0 && (0, zs.jsxs)("span", {
          className: "BedwarsLobbyTeams",
          children: [(0, zs.jsx)("span", {
            className: "BedwarsLobbyPads",
            children: Es.map((ss => {
              let [ws, Gs, us] = ss;
              return (0, zs.jsx)(fs.c, {
                className: "BedwarsLobbyPad",
                label: Ks === ws ? (0, Fs.n)(bs, ws) : void 0,
                title: (0, Fs.n)(bs, ws),
                count: Gs,
                cap: us,
                mine: Ks === ws,
                style: (0, Fs.r)(ws)
              }, ws)
            }))
          }), (0, zs.jsx)(fs.n, {
            onPad: "" !== Ks
          })]
        }), 0 === Es.length && (0, zs.jsx)(fs.g, {
          count: ns,
          max: cs
        })]
      })
    }));
    var ds = Gs(1730),
      is = Gs(40445),
      sw = Gs(37527),
      ww = Gs(43361),
      Gw = Gs(43364);

    function uw(ss) {
      let {
        moments: ws
      } = ss;
      const {
        t: Gs
      } = (0, Cs.B)(), {
        isTouchScreen: us
      } = (0, xs.t)(["isTouchScreen"]), {
        bedLost: ns,
        stamp: cs
      } = ws;
      return (0, zs.jsxs)(zs.Fragment, {
        children: [null !== ns && (0, zs.jsx)("div", {
          className: "BedwarsBedLostEdge"
        }, ns), null !== cs && (0, zs.jsx)(Gw.d, {
          place: us ? "BelowCrosshair" : "OverHotbar",
          children: (0, zs.jsxs)("div", {
            className: "BedwarsFinalKillStamp",
            children: [(0, zs.jsxs)("b", {
              className: "SmallTextBold",
              children: [(0, zs.jsx)(Qs.e, {
                name: "skull"
              }), Gs(`${Fs.g}finalKill`)]
            }), (0, zs.jsx)("span", {
              className: "SmallTextBold",
              children: cs.victimName
            })]
          }, cs.id)
        })]
      })
    }

    function nw(ss) {
      let {
        myTeam: ws
      } = ss;
      const {
        t: Gs
      } = (0, Cs.B)();
      return (0, zs.jsxs)("div", {
        className: "BedwarsBedLostBanner",
        children: [(0, zs.jsxs)("div", {
          className: "BedwarsBedLostTitle FullyFancyText",
          children: [(0, zs.jsx)("span", {
            className: "BedwarsBedLostItem",
            children: (0, zs.jsx)(rs.e, {
              itemName: (0, Fs.k)(ws),
              amount: 0
            })
          }), Gs(`${Fs.g}yourBedDestroyed`)]
        }), (0, zs.jsx)("div", {
          className: "BedwarsBedLostSub SmallTextBold",
          children: Gs(`${Fs.g}noMoreRespawns`)
        })]
      })
    }

    function Ew(ss) {
      let {
        hud: ws,
        wire: Gs,
        moments: ns
      } = ss;
      const [cs, Es] = (0, us.useState)(null), [Ks, bs] = (0, us.useState)(null), {
        top: os
      } = (0, sw.q)(Ks, cs);
      (0, ww.e)(Ks, os);
      const [, , , Zs, , Us, Ps, xs] = Gs, qs = "scheduled" === xs[0] && (0 === Ps.length || ws.shrinkAt < ws.scheduleAt[0]);
      return (0, zs.jsxs)("div", {
        ref: Es,
        className: "BedwarsTopHud",
        style: null === os ? void 0 : {
          top: os
        },
        children: [(0, zs.jsxs)("div", {
          ref: bs,
          className: "BedwarsTopStatus",
          children: [(0, zs.jsx)("div", {
            className: "BedwarsTeamStrip",
            children: (0, Fs.L)(Us, Zs).map((ss => (0, zs.jsx)(Jw, {
              team: ss,
              mine: ss[0] === Zs,
              flashing: ns.flashes.has(ss[0])
            }, ss[0])))
          }), (0, zs.jsxs)("div", {
            className: "BedwarsPhaseRow",
            children: [Ps.length > 0 && !qs && (0, zs.jsx)(Kw, {
              phase: Ps[0][0],
              endsAt: ws.scheduleAt[0]
            }), "collapsing" === xs[0] && (0, zs.jsx)(jw, {
              endsAt: 0
            }), qs && (0, zs.jsx)(jw, {
              endsAt: ws.shrinkAt
            })]
          })]
        }), null !== ns.bedLost && (0, zs.jsx)(nw, {
          myTeam: Zs
        }, ns.bedLost), null !== ns.toast && (0, zs.jsx)(bw, {
          toast: ns.toast
        }, ns.toast.id)]
      })
    }

    function Jw(ss) {
      let {
        team: ws,
        mine: Gs,
        flashing: us
      } = ss;
      const {
        t: ns
      } = (0, Cs.B)(), {
        isTouchScreen: cs
      } = (0, xs.t)(["isTouchScreen"]), [Es, Ks, bs, Zs, Us] = ws, Ps = "gone" !== Ks;
      return (0, zs.jsxs)("div", {
        className: os()("BedwarsTeamChip", {
          Mine: Gs,
          Out: Us,
          NoBed: !Ps && !Us,
          Flash: us
        }),
        style: (0, Fs.r)(Es),
        children: [Us && (0, zs.jsx)(Qs.e, {
          name: "xmark",
          className: "BedwarsTeamChipX"
        }), !Us && Ps && (0, zs.jsx)("span", {
          className: "BedwarsTeamChipBed",
          children: (0, zs.jsx)(rs.e, {
            itemName: (0, Fs.k)(Es),
            amount: 0
          })
        }), !Us && !Ps && (0, zs.jsx)("span", {
          className: "BedwarsTeamChipCount",
          children: bs
        }), !Us && Zs > 1 && (0, zs.jsx)("span", {
          className: "BedwarsTeamChipPips",
          children: Array.from({
            length: Zs
          }, ((ss, ws) => (0, zs.jsx)("i", {
            className: os()({
              On: ws < bs
            })
          }, ws)))
        }), Gs && !cs && (0, zs.jsx)("span", {
          className: "BedwarsYouTag",
          children: ns(`${Fs.g}you`)
        })]
      })
    }

    function Kw(ss) {
      let {
        phase: ws,
        endsAt: Gs
      } = ss;
      const {
        t: us
      } = (0, Cs.B)(), ns = (0, Ds.k)(Gs), cs = (0, Fs.E)(ws);
      return (0, zs.jsxs)("div", {
        className: os()("BedwarsPhaseChip SmallTextBold", {
          Red: "bedsGone" === ws,
          Pulse: ns <= 10
        }),
        children: [null !== cs && (0, zs.jsx)("span", {
          className: "BedwarsPhaseItem",
          children: (0, zs.jsx)(rs.e, {
            itemName: cs,
            amount: 0
          })
        }), null === cs && (0, zs.jsx)(Qs.e, {
          name: "shield-halved",
          className: "BedwarsPhaseIcon"
        }), (0, zs.jsx)("span", {
          children: (0, Fs.l)(us, ws)
        }), (0, zs.jsx)("b", {
          children: (0, Ds.d)(ns)
        })]
      })
    }

    function jw(ss) {
      let {
        endsAt: ws
      } = ss;
      const {
        t: Gs
      } = (0, Cs.B)(), us = (0, Ds.k)(ws);
      return (0, zs.jsxs)("div", {
        className: os()("BedwarsPhaseChip Red SmallTextBold", {
          Pulse: 0 !== ws && us <= 10
        }),
        children: [(0, zs.jsx)(Qs.e, {
          name: "triangle-exclamation",
          className: "BedwarsPhaseIcon"
        }), (0, zs.jsx)("span", {
          children: Gs(0 === ws ? `${Fs.g}arenaCollapsing` : `${Fs.g}arenaCollapse`)
        }), 0 !== ws && (0, zs.jsx)("b", {
          children: (0, Ds.d)(us)
        })]
      })
    }

    function bw(ss) {
      let {
        toast: ws
      } = ss;
      const {
        accent: Gs,
        iconItem: us,
        icon: ns = "arrow-up",
        title: cs,
        sub: Es
      } = ws, Ks = "team" in Gs ? Gs.team : null;
      return (0, zs.jsxs)("div", {
        className: os()("BedwarsToast SmallTextBold", "tone" in Gs ? Gs.tone : "Team"),
        style: null === Ks ? void 0 : (0, Fs.r)(Ks),
        children: [null !== us && (0, zs.jsx)("span", {
          className: "BedwarsToastItem",
          children: (0, zs.jsx)(rs.e, {
            itemName: us,
            amount: 0
          })
        }), null === us && (0, zs.jsx)(Qs.e, {
          name: ns,
          className: "BedwarsToastIcon"
        }), (0, zs.jsx)("span", {
          className: "BedwarsToastTitle",
          children: cs
        }), "" !== Es && (0, zs.jsx)("span", {
          className: "BedwarsToastSub",
          children: Es
        })]
      })
    }
    var ow = Gs(3882),
      Zw = Gs(40631),
      Uw = Gs(43371);
    const Pw = "BedwarsWalletAboveBars";
    let xw = 1;

    function qw() {
      const ss = (0, ow.i)("currencyAmounts");
      return ss ? (0, zs.jsx)(Zw.h, {
        placement: "statBars",
        children: (0, zs.jsx)(kw, {
          currencies: ss
        })
      }) : null
    }

    function kw(ss) {
      let {
        currencies: ws
      } = ss;
      const [Gs, ns] = (0, us.useState)(null), [cs, Es] = (0, us.useState)(null), Ks = function(ss, ws) {
        const [Gs, ns] = (0, us.useState)(!1);
        return (0, us.useLayoutEffect)((() => {
          const Gs = null === ss || void 0 === ss ? void 0 : ss.closest(".BottomScreenStatBarList");
          if (!ss || !ws || !Gs) return;
          const us = () => {
            const us = Gs.getBoundingClientRect(),
              cs = Gs.querySelector(".BottomScreenStatBarWrapper"),
              Es = us.left + ws.getBoundingClientRect().width,
              Ks = cs ? cs.getBoundingClientRect().left - 8 : us.right;
            ns(Ks - Es < ss.scrollWidth)
          };
          us();
          const cs = new ResizeObserver(us);
          cs.observe(Gs), cs.observe(ss), cs.observe(ws);
          const Es = new MutationObserver(us);
          return Es.observe(Gs, {
            childList: !0
          }), () => {
            cs.disconnect(), Es.disconnect()
          }
        }), [ss, ws]), (0, us.useEffect)((() => (document.body.classList.toggle(Pw, Gs), () => {
          document.body.classList.remove(Pw)
        })), [Gs]), Gs
      }(Gs, cs), bs = function(ss) {
        const ws = (0, ks.e)("inventory", Fs.z),
          Gs = (0, us.useRef)(!1);
        null === ws ? Gs.current = !1 : !Gs.current && (0, Fs.B)(ss, ws) && (Gs.current = !0);
        const ns = Gs.current ? ws : null;
        return (0, us.useMemo)((() => (0, Fs.O)(ss, ns)), [ss, ns])
      }(ws), Us = function(ss) {
        var ws, Gs;
        const {
          openEverythingMenuName: ns
        } = (0, xs.t)(["openEverythingMenuName"]), cs = ns === Zs.u.SHOP, [Es, Ks] = (0, us.useState)([]), bs = (0, us.useRef)({}), os = (0, us.useRef)({}), Us = (0, us.useRef)(0);
        (0, us.useEffect)((() => {
          let ws = !1;
          for (const us of Fs.d) {
            const ns = ss[us],
              Es = bs.current[us];
            var Gs;
            if (bs.current[us] = ns, void 0 !== Es && ns > Es && !cs) os.current[us] = (null !== (Gs = os.current[us]) && void 0 !== Gs ? Gs : 0) + ns - Es, ws = !0
          }
          ws && (window.clearTimeout(Us.current), Us.current = window.setTimeout((() => {
            const ss = performance.now(),
              ws = Fs.d.flatMap((ws => {
                var Gs;
                const us = null !== (Gs = os.current[ws]) && void 0 !== Gs ? Gs : 0;
                return us > 0 ? [{
                  id: xw++,
                  currency: ws,
                  amount: us,
                  until: ss + 1200
                }] : []
              }));
            os.current = {}, Ks((Gs => [...Gs.filter((ws => {
              let {
                until: Gs
              } = ws;
              return Gs > ss
            })), ...ws]))
          }), 600))
        }), [ss, cs]), (0, us.useEffect)((() => () => {
          window.clearTimeout(Us.current)
        }), []);
        const Ps = performance.now(),
          qs = Es.filter((ss => {
            let {
              until: ws
            } = ss;
            return ws > Ps
          }));
        return (0, Uw.d)(null !== (ws = null === (Gs = qs[0]) || void 0 === Gs ? void 0 : Gs.until) && void 0 !== ws ? ws : 0), qs
      }((0, us.useMemo)((() => (0, Fs.O)(ws, null)), [ws]));
      return (0, zs.jsxs)(zs.Fragment, {
        children: [(0, zs.jsx)("span", {
          ref: Es,
          className: "BedwarsWalletReach"
        }), (0, zs.jsx)("div", {
          ref: ns,
          className: os()("BedwarsWallet", {
            AboveBars: Ks
          }),
          children: Fs.d.map((ss => {
            const ws = bs[ss];
            return (0, zs.jsxs)("div", {
              className: os()("BedwarsWalletChip", {
                Zero: 0 === ws
              }),
              children: [(0, zs.jsx)("span", {
                className: "BedwarsWalletIcon",
                children: (0, zs.jsx)(rs.e, {
                  itemName: ss,
                  amount: 0
                })
              }), (0, zs.jsx)("span", {
                className: "BedwarsWalletAmount SmallTextBold",
                children: ws
              }), Us.filter((ws => ws.currency === ss)).map((ss => (0, zs.jsx)("span", {
                className: "BedwarsWalletFloater SmallTextBold",
                children: `+${ss.amount}`
              }, ss.id)))]
            }, ss)
          }))
        })]
      })
    }
    var Qw = Gs(40704),
      Mw = Gs(43377);
    const lw = {
      shown: null,
      waiting: []
    };
    let Cw = 1;

    function mw(ss) {
      var ws, Gs;
      const {
        t: ns
      } = (0, Cs.B)(), cs = (0, gs.p)(), Es = (0, gs.j)(), [Ks, bs] = (0, us.useState)(lw), os = (0, us.useRef)(0), [, Zs] = (0, us.useReducer)((ss => ss + 1), 0), [Us, Ps] = (0, us.useState)(new Map), [xs, qs] = (0, us.useState)(null), [Qs, Ms] = (0, us.useState)(null), ls = (0, us.useRef)(null);
      ls.current ??= gw(ss.get("hud"));
      const ms = ss => {
        const ws = performance.now();
        bs((Gs => function(ss, ws) {
          return {
            ...ss,
            waiting: [...ss.waiting, ws].slice(-4)
          }
        }(Gs, {
          ...ss,
          id: Cw++,
          at: ws
        })))
      };
      (0, Qw.d)((() => {
        const ss = performance.now(),
          ws = os.current <= ss;
        os.current = ss + 4e3, ws && Zs()
      }));
      const rs = ss => {
          Ps((ws => new Map(ws).set(ss, performance.now() + 1600)))
        },
        Ds = (0, us.useRef)(null);
      (0, ks.b)("localPlayerAliveSet", (ws => {
        var Gs;
        if (!ws) return void(Ds.current ??= performance.now());
        const us = ss.get("death"),
          Es = Ds.current;
        if (Ds.current = null, null === Es || !us || !(0, Mw.d)(us.at, Es)) return;
        const [, Ks, Zs, Us, Ps, xs, , , qs] = us.wire;
        if (qs || "match" !== (null === (Gs = ss.get("hud").wire) || void 0 === Gs ? void 0 : Gs[0])) return;
        const ks = "player" === Ks && "" !== Zs,
          Qs = {
            id: Cw++,
            at: performance.now(),
            accent: ks ? {
              team: Ps
            } : {
              tone: "Red"
            },
            iconItem: ks && "" !== xs ? xs : null,
            icon: "skull",
            title: ks ? ns("respawnPage:killedBy", {
              name: cs(Us)
            }) : es(ns, Ks),
            sub: ks ? xs : "" === Us ? "" : ns(`${Os}lastHitBy`, {
              name: cs(Us)
            })
          };
        os.current = 0, bs((ss => function(ss, ws) {
          return {
            shown: {
              toast: ws,
              until: ws.at + 3e3
            },
            waiting: ss.waiting
          }
        }(ss, Qs)))
      })), (0, ds.i)(vs("bedDestroyed"), (ss => {
        if (!ss) return;
        const [, ws, Gs, , us, , Es] = ss.wire;
        Es ? qs({
          until: performance.now() + 2500,
          value: ss.seq
        }) : (rs(ws), "phase" !== Gs && ms({
          accent: {
            team: ws
          },
          iconItem: (0, Fs.k)(ws),
          title: ns(`${Fs.g}bedDestroyed`, {
            team: (0, Fs.n)(ns, ws)
          }),
          sub: "" === us ? "" : ns(`${Fs.g}byPlayer`, {
            name: cs(us)
          })
        }))
      })), (0, ds.i)(vs("teamEliminated"), (ws => {
        var Gs;
        const us = null === (Gs = ss.get("hud").wire) || void 0 === Gs ? void 0 : Gs[3];
        if (!ws || ws.wire[1] === us) return;
        const cs = ws.wire[1];
        rs(cs), ms({
          accent: {
            team: cs
          },
          iconItem: (0, Fs.k)(cs),
          title: ns(`${Fs.g}teamEliminated`, {
            team: (0, Fs.n)(ns, cs)
          }),
          sub: ""
        })
      })), (0, ds.i)(vs("finalKills"), (ss => {
        const ws = ss.at(-1);
        ws && ws.wire[1] === Es && Ms({
          until: performance.now() + 1800,
          value: {
            id: ws.seq,
            victimName: cs(ws.wire[5])
          }
        })
      })), (0, ds.i)(vs("upgrade"), (ss => {
        if (!ss) return;
        const [, ws, Gs, us, Ks] = ss.wire;
        if (ws === Es) return;
        const bs = (0, Fs.v)(ns, us, Ks);
        ms({
          accent: {
            tone: "Cyan"
          },
          iconItem: null,
          title: "" === ws ? ns(`${Fs.g}upgradeFree`, {
            upgrade: bs
          }) : ns(`${Fs.g}upgradeBought`, {
            name: cs(Gs),
            upgrade: bs
          }),
          sub: ""
        })
      })), (0, ds.i)(vs("hud"), (ss => {
        var ws;
        const Gs = gw(ss),
          us = performance.now();
        if ("match" === (null === (ws = ss.wire) || void 0 === ws ? void 0 : ws[0]))
          for (const [Es, Ks] of null !== (cs = ls.current) && void 0 !== cs ? cs : []) {
            var cs;
            !Gs.has(Es) && Ks <= us + 2e3 && ms({
              accent: {
                tone: "bedsGone" === Es ? "Red" : "Cyan"
              },
              iconItem: (0, Fs.E)(Es),
              title: (0, Fs.l)(ns, Es),
              sub: ns(`${Fs.g}phaseReached_${Es}`)
            })
          }
        ls.current = Gs
      }));
      const ys = performance.now(),
        zs = os.current > ys,
        {
          shown: Is
        } = Ks,
        Bs = null !== Is && Is.until > ys;
      (0, us.useEffect)((() => {
        const ss = performance.now();
        bs((ws => function(ss, ws, Gs) {
          const {
            shown: us,
            waiting: ns
          } = ss, cs = null !== us && us.until > ws;
          if (Gs > ws) return cs ? {
            shown: null,
            waiting: ns.length < 4 ? [us.toast, ...ns] : ns
          } : ss;
          if (cs) return ss;
          const Es = ns.filter((ss => {
            let {
              at: us
            } = ss;
            return ws - Math.max(us, Gs) < 15e3
          }));
          if (0 === Es.length) return null === us && 0 === ns.length ? ss : lw;
          const [Ks, ...bs] = Es;
          return {
            shown: {
              toast: Ks,
              until: ws + (bs.length > 0 ? 2e3 : 3e3)
            },
            waiting: bs
          }
        }(ws, ss, os.current)))
      }), [Ks, Bs, zs]);
      const Hs = new Map([...Us].filter((ss => {
          let [, ws] = ss;
          return ws > ys
        }))),
        Ts = [Bs ? Is.until : 0, ...Hs.values(), null !== (ws = null === xs || void 0 === xs ? void 0 : xs.until) && void 0 !== ws ? ws : 0, null !== (Gs = null === Qs || void 0 === Qs ? void 0 : Qs.until) && void 0 !== Gs ? Gs : 0, zs && Ks.waiting.length > 0 ? os.current : 0].filter((ss => ss > ys));
      return (0, Uw.d)(Ts.length > 0 ? Math.min(...Ts) : 0), {
        toast: Bs ? Is.toast : null,
        flashes: Hs,
        bedLost: xs && xs.until > ys ? xs.value : null,
        stamp: Qs && Qs.until > ys ? Qs.value : null
      }
    }

    function gw(ss) {
      var ws, Gs;
      return new Map((null !== (ws = null === (Gs = ss.wire) || void 0 === Gs ? void 0 : Gs[6]) && void 0 !== ws ? ws : []).map(((ws, Gs) => {
        let [us] = ws;
        return [us, ss.scheduleAt[Gs]]
      })))
    }

    function rw(ss) {
      let {
        store: ws
      } = ss;
      const Gs = (0, ys.c)(ws, "hud"),
        ns = (0, gs.n)(),
        cs = mw(ws),
        {
          t: Es
        } = (0, Cs.B)();
      ! function(ss, ws) {
        (0, us.useEffect)((() => (0, is.p)({
          mark: (Gs, us) => function(ss, ws, Gs, us) {
            const ns = null === ws.victim.id ? (0, Fs.H)(ws.withItem) : null;
            if (null !== ns) return {
              tag: null,
              className: "BedwarsBedRow",
              victimName: us(`${Fs.g}bedRow`, {
                team: (0, Fs.n)(us, ns)
              })
            };
            const cs = ws.killer.id !== ws.victim.id && ss.get("leaderboard").some((ss => {
              let [Gs] = ss;
              return Gs === ws.killer.id
            }));
            return ss.get("finalKills").some((ss => {
              let {
                at: us,
                wire: ns
              } = ss;
              return ns[4] === ws.victim.id && (!cs || ns[1] === ws.killer.id) && Math.abs(us - Gs) < 1e3
            })) ? {
              tag: us(`${Fs.g}finalTag`),
              className: null,
              victimName: null
            } : null
          }(ss, Gs, us, ws)
        })), [ss, ws]), (0, ds.i)(vs("finalKills"), is.k)
      }(ws, Es);
      const Ks = Gs.wire;
      if (!Ks || "match" !== Ks[0] || ns) return null;
      const bs = Ks[4];
      return (0, zs.jsxs)("div", {
        className: "BedwarsHud",
        children: [(0, zs.jsx)(Ew, {
          hud: Gs,
          wire: Ks,
          moments: cs
        }), !bs && (0, zs.jsxs)(zs.Fragment, {
          children: [(0, zs.jsx)(qw, {}), (0, zs.jsx)(uw, {
            moments: cs
          })]
        })]
      })
    }
    var Dw = Gs(43386),
      yw = Gs(37522),
      Fw = Gs(43393);

    function zw(ss) {
      var ws;
      let {
        store: Gs,
        state: us
      } = ss;
      const {
        t: ns
      } = (0, Cs.B)(), cs = (0, gs.p)(), Es = (0, Mw.e)((0, ys.c)(Gs, "death"), us.alive), Ks = (0, ys.c)(Gs, "hud").wire, bs = Hs(Gs);
      (0, yw.g)(us.showing);
      const [, Zs = "other", Us = "", Ps = "", xs = "", qs = "", ks = []] = null !== Es && void 0 !== Es ? Es : [], Qs = "player" === Zs && "" !== Us, Ms = null === Ks || void 0 === Ks || null === (ws = Ks[5].find((ss => {
        let [ws] = ss;
        return ws === Ks[3]
      }))) || void 0 === ws ? void 0 : ws[1], ls = Qs && (0, zs.jsxs)(zs.Fragment, {
        children: [qs && (0, zs.jsxs)(zs.Fragment, {
          children: [(0, zs.jsx)("span", {
            className: "BedwarsDeathItem",
            children: (0, zs.jsx)(rs.e, {
              itemName: qs,
              amount: 0
            })
          }), (0, zs.jsx)("span", {
            children: qs
          }), (0, zs.jsx)("span", {
            children: "\xb7"
          })]
        }), (0, zs.jsx)(hs, {
          team: xs
        }), (0, zs.jsx)("span", {
          children: (0, Fs.n)(ns, xs)
        })]
      }), ms = !Qs && "" !== Ps && ns(`${Os}lastHitBy`, {
        name: cs(Ps)
      });
      return (0, zs.jsxs)("div", {
        className: "BedwarsDeathCard MatchDeathCard",
        style: Qs ? (0, Fs.r)(xs) : void 0,
        children: [bs && (0, zs.jsx)("div", {
          className: "BedwarsDeathResult",
          children: (0, zs.jsx)(Ts, {
            result: bs
          })
        }), (0, zs.jsx)(Fw.c, {
          killerId: Qs ? Us : null,
          eyebrow: Qs && ns(`${Os}killedBy`),
          title: Qs ? cs(Ps) : es(ns, Zs),
          detail: ls || ms,
          state: us
        }), (0, zs.jsxs)("div", {
          className: "BedwarsDeathLife",
          children: [Ks && Ms && (0, zs.jsxs)("span", {
            className: os()("BedwarsDeathChip SmallTextBold", "gone" === Ms ? "Bad" : "Good"),
            children: [(0, zs.jsx)(hs, {
              team: Ks[3],
              gone: "gone" === Ms
            }), ns("gone" === Ms ? `${Os}bedGoneLastLife` : `${Os}bedSafe`)]
          }), Es && ks.map((ss => (0, zs.jsx)(Ow, {
            loss: ss
          }, ss[0]))), Es && 0 === ks.length && (0, zs.jsx)("span", {
            className: "BedwarsDeathChip SmallTextBold Dim",
            children: ns(`${Os}nothingLost`)
          })]
        }), (0, zs.jsx)("div", {
          className: "BedwarsDeathStatus FullyFancyText",
          children: us.status
        })]
      })
    }

    function Ow(ss) {
      let {
        loss: [ws, Gs, us]
      } = ss;
      const {
        t: ns
      } = (0, Cs.B)();
      return (0, zs.jsxs)("span", {
        className: "BedwarsDeathChip SmallTextBold",
        children: ["" !== us && (0, zs.jsx)("span", {
          className: "BedwarsDeathItem",
          children: (0, zs.jsx)(rs.e, {
            itemName: `${us} ${ws}`,
            amount: 0
          })
        }), ns(`${Os}tool_${ws}`), ": ", (0, zs.jsx)("s", {
          children: Gs
        }), "" !== us && ` \u2192 ${us}`]
      })
    }

    function Iw(ss) {
      var ws;
      let {
        store: Gs,
        actions: us,
        showing: ns
      } = ss;
      const {
        t: cs
      } = (0, Cs.B)(), Es = (0, ys.c)(Gs, "hud").wire, Ks = (0, ys.c)(Gs, "eliminations"), bs = (0, ys.c)(Gs, "leaderboard"), os = Hs(Gs), Zs = (0, gs.j)(), Us = null !== Es && (null !== os || "match" === Es[0] && Es[4]) && "" !== Es[3];
      if ((0, yw.g)(ns && Us), !Es || !Us) return (0, zs.jsx)(zs.Fragment, {
        children: us
      });
      const Ps = Es[3],
        xs = null === (ws = Ks.find((ss => ss.wire[1] === Ps))) || void 0 === ws ? void 0 : ws.wire,
        qs = bs.find((ss => ss[0] === Zs));
      return (0, zs.jsxs)("div", {
        className: "BedwarsEliminated",
        children: [(0, zs.jsxs)("div", {
          className: "BedwarsEliminatedCard",
          children: [os && (0, zs.jsx)(Ts, {
            result: os
          }), !os && (0, zs.jsxs)(zs.Fragment, {
            children: [(0, zs.jsxs)("div", {
              className: "BedwarsEliminatedTitle FullyFancyText",
              children: [(0, zs.jsx)(Qs.e, {
                name: "skull"
              }), cs(`${Os}eliminated`)]
            }), (0, zs.jsxs)("div", {
              className: "BedwarsEliminatedPlace FullyFancyText",
              children: [xs && (0, zs.jsxs)(zs.Fragment, {
                children: ["#", xs[2], " ", (0, zs.jsx)("span", {
                  children: cs(`${Os}ofTeams`, {
                    teams: String(xs[3])
                  })
                })]
              }), !xs && (0, zs.jsx)("span", {
                children: cs(`${Os}teamPlaysOn`)
              })]
            })]
          }), qs && (0, zs.jsxs)("div", {
            className: "BedwarsEliminatedStats",
            children: [(0, zs.jsx)(gs.i, {
              value: String(qs[4]),
              label: cs(`${Os}finalKills`)
            }), (0, zs.jsx)(gs.i, {
              value: String(qs[5]),
              label: cs(`${Os}bedsBroken`)
            }), (0, zs.jsx)(gs.i, {
              value: String(qs[3]),
              label: cs(`${Os}kills`)
            })]
          })]
        }), (0, zs.jsx)("div", {
          className: "BedwarsEliminatedActions",
          children: us
        })]
      })
    }
    var ew = Gs(2649),
      Bw = Gs(37462),
      Hw = Gs(5987),
      Tw = Gs(40639),
      hw = Gs(37308),
      Sw = Gs(6336),
      tw = Gs(43400);

    function Rw(ss) {
      var ws;
      let {
        store: Gs
      } = ss;
      const ns = (0, ys.c)(Gs, "roundEnd"),
        [cs, , , Es = ""] = null !== (ws = (0, ys.c)(Gs, "hud").wire) && void 0 !== ws ? ws : [],
        Ks = (0, ks.f)("localPlayerAlive"),
        bs = (0, Ds.k)(ns.lobbyAt),
        os = (0, gs.n)(),
        [Zs, Us] = (0, us.useState)(0),
        {
          isUiHidden: Ps
        } = (0, xs.t)(["isUiHidden"]),
        qs = !1 === (0, Hw.i)(),
        Qs = "roundEnd" === ns.wire[0] && "ended" === cs && Ks && bs > 0 && !os && Zs !== ns.lobbyAt && !Ps && qs;
      return (0, yw.p)(Qs), (0, zs.jsx)(hw.e, {
        showing: Qs,
        globallyUniqueKey: "BedwarsResults",
        children: "roundEnd" === ns.wire[0] && (0, zs.jsx)(Ww, {
          wire: ns.wire,
          myTeam: Es,
          secondsLeft: bs,
          close: () => {
            Us(ns.lobbyAt)
          }
        })
      })
    }

    function Ww(ss) {
      let {
        wire: ws,
        myTeam: Gs,
        secondsLeft: ns,
        close: cs
      } = ss;
      const {
        t: Es
      } = (0, Cs.B)(), Ks = (0, Tw.e)(), bs = (0, Bw.m)(), [Zs] = (0, us.useState)((() => performance.now())), Us = (0, yw.n)(Zs), [, Ps, , xs, qs, ks, Ms, ms, rs, Ds] = ws;
      return (0, zs.jsx)(Sw.b, {
        close: cs,
        togglePointerLock: !1,
        closeOnPressBackground: !1,
        className: "BedwarsResultsScreen MatchResultsScreen",
        children: (0, zs.jsxs)("section", {
          className: os()("BedwarsResults", "win" === Ps ? "Won" : "Lost"),
          role: "dialog",
          "aria-modal": "true",
          "aria-labelledby": "bedwarsResultsTitle",
          children: [(0, zs.jsxs)("header", {
            id: "bedwarsResultsTitle",
            className: "BedwarsResultsTop",
            children: [(0, zs.jsx)(gs.g, {
              children: Bs(Es, ws)
            }), "spectated" !== Ps && "" !== xs && (0, zs.jsx)("div", {
              className: "BedwarsResultsWhy SmallTextBold",
              style: (0, Fs.r)(xs),
              children: Es(`${Os}teamWins`, {
                team: (0, Fs.n)(Es, xs)
              })
            })]
          }), (0, zs.jsxs)("div", {
            className: "BedwarsResultsMid",
            children: [ks && (0, zs.jsx)(Vw, {
              mvp: ks
            }), "spectated" !== Ps && (0, zs.jsxs)("div", {
              className: "BedwarsResultsYou",
              children: [(0, zs.jsx)(gs.i, {
                value: String(ms),
                label: Es(`${Os}finalKills`)
              }), (0, zs.jsx)(gs.i, {
                value: String(rs),
                label: Es(`${Os}bedsBroken`)
              }), (0, zs.jsx)(gs.i, {
                value: String(Ms),
                label: Es(`${Os}kills`)
              })]
            }), qs.length > 0 && (0, zs.jsx)("ol", {
              className: "BedwarsResultsPlaces",
              children: qs.map((ss => (0, zs.jsx)(Lw, {
                entry: ss,
                mine: ss[0] === Gs && "spectated" !== Ps
              }, ss[0])))
            })]
          }), (0, zs.jsxs)("div", {
            className: "BedwarsResultsActions",
            children: [(0, zs.jsxs)(ls.X, {
              onClick: ew.i,
              disabled: !Us,
              touchPressOn: "pointerup",
              children: [(0, zs.jsx)(Qs.e, {
                name: "door-open"
              }), " ", Es(`${Os}leave`)]
            }), (0, zs.jsx)(ls.h, {
              onClick: cs,
              disabled: !Us,
              touchPressOn: "pointerup",
              children: Es("sessionBasedGame:stayInLobby")
            }), (0, zs.jsxs)(ls.q, {
              className: "BedwarsResultsPlayAgain",
              onClick: Ks,
              disabled: !Us,
              padDefaultFocus: !0,
              touchPressOn: "pointerup",
              children: [(0, zs.jsx)(tw.d, {
                secondsLeft: ns,
                totalSeconds: Math.round(Ds / 1e3),
                done: !1
              }), Es("respawnPage:playAgain")]
            })]
          }), null !== bs && (0, zs.jsx)(Bw.l, {
            offer: bs
          })]
        })
      })
    }

    function Vw(ss) {
      let {
        mvp: [ws, Gs, us, , , ns, cs]
      } = ss;
      const {
        t: Es
      } = (0, Cs.B)(), Ks = (0, gs.p)();
      return (0, zs.jsxs)("div", {
        className: "BedwarsResultsMvp",
        style: (0, Fs.r)(us),
        children: [(0, zs.jsx)("span", {
          className: "BedwarsResultsCrown",
          children: (0, zs.jsx)(Qs.e, {
            name: "crown"
          })
        }), (0, zs.jsx)("div", {
          className: "BedwarsResultsMvpHead",
          children: (0, zs.jsx)(gs.c, {
            playerId: ws
          })
        }), (0, zs.jsx)("div", {
          className: "BedwarsResultsMvpLabel SmallTextBold",
          children: Es(`${Os}mvp`)
        }), (0, zs.jsx)("div", {
          className: "BedwarsResultsMvpName SmallTextBold",
          children: Ks(Gs)
        }), (0, zs.jsx)("div", {
          className: "BedwarsResultsMvpStats SmallTextBold",
          children: Es(`${Os}mvpStats`, {
            finalKills: String(ns),
            beds: String(cs)
          })
        })]
      })
    }

    function Lw(ss) {
      let {
        entry: [ws, Gs],
        mine: us
      } = ss;
      const {
        t: ns
      } = (0, Cs.B)();
      return (0, zs.jsxs)("li", {
        className: os()("BedwarsResultsPlace SmallTextBold", {
          Mine: us
        }),
        style: (0, Fs.r)(ws),
        children: [(0, zs.jsxs)("span", {
          className: "BedwarsResultsPlaceNumber",
          children: ["#", Gs]
        }), (0, zs.jsx)(hs, {
          team: ws
        }), (0, zs.jsx)("span", {
          className: "BedwarsResultsPlaceTeam",
          children: (0, Fs.n)(ns, ws)
        })]
      })
    }

    function pw(ss) {
      var ws, Gs;
      let {
        store: ns
      } = ss;
      const Es = "lobby" !== (null !== (ws = null === (Gs = (0, ys.c)(ns, "hud").wire) || void 0 === Gs ? void 0 : Gs[0]) && void 0 !== ws ? ws : "lobby");
      return (0, Dw.c)(Es), (0, us.useEffect)((() => {
        const ss = (0, cs.V)((ss => (0, zs.jsx)(zw, {
            store: ns,
            state: ss
          })), {
            closesOnRespawn: !0
          }),
          ws = (0, cs.K)(((ss, ws) => (0, zs.jsx)(Iw, {
            store: ns,
            actions: ss,
            showing: ws
          })));
        return () => {
          ss(), ws()
        }
      }), [ns]), (0, zs.jsx)(Rw, {
        store: ns
      })
    }

    function vw(ss) {
      return (0, zs.jsxs)(zs.Fragment, {
        children: [(0, zs.jsx)(rw, {
          ...ss
        }), (0, zs.jsx)(pw, {
          ...ss
        }), (0, zs.jsx)(Xs, {
          ...ss
        })]
      })
    }
    const Yw = "BedwarsUi",
      aw = function(ss, ws, Gs) {
        let bs;
        const os = new Ys;
        let Zs = null,
          Us = null;
        return {
          plugins: {
            placeAgainstBeds: (0, Es.d)()
          },
          onCreate: ss => {
            bs = ss, document.body.classList.add(Yw), Us = (0, Ks.e)(bs), Zs = (0, cs.Z)((0, us.createElement)(vw, {
              store: os,
              votes: Us
            }), {
              content: (0, us.createElement)(Ss, {
                store: os,
                variation: Gs
              })
            })
          },
          onClose: () => {
            var ss, ws;
            document.body.classList.remove(Yw), null === (ss = Zs) || void 0 === ss || ss(), Zs = null, null === (ws = Us) || void 0 === ws || ws.dispose(), Us = null
          },
          onReceivedMessageFromServer: (ss, ws) => {
            if (os.Wo(ss, ws), ss === ns) {
              var Gs;
              const ss = os.get("lobby").wire;
              null === (Gs = Us) || void 0 === Gs || Gs.onCards("lobby" === ss[0] ? ss[7] : [])
            }
          },
          onPlayerAltAction: (ss, ws, Gs, us, ns, cs) => {
            ((ss, ws) => {
              if (!ws || "Mesh" !== bs.getEntityType(ws)) return;
              const Gs = bs.getEntityName(ws);
              "Upgrades" === Gs ? bs.openShop(ss, !1, "Upgrades") : "Items" === Gs && bs.openShop(ss, !1, "Recommended")
            })(ss, cs)
          }
        }
      }
  },
  37381: (ss, ws, Gs) => {
    Gs.d(ws, {
      B: () => ls,
      E: () => Ps,
      H: () => bs,
      L: () => Zs,
      O: () => Ms,
      d: () => cs,
      g: () => ns,
      k: () => Ks,
      l: () => Us,
      n: () => os,
      r: () => Es,
      v: () => qs,
      z: () => ks
    });
    var us = Gs(418);
    const ns = "bedwarsHud:",
      cs = ["Coal", "Iron Bar", "Diamond", "Moonstone"];

    function Es(ss) {
      if ("" !== ss) return {
        "--team": (0, us._)(ss),
        "--teamText": (0, us.cb)(ss)
      }
    }

    function Ks(ss) {
      return `${(0,us.X)(ss)} Bed`
    }

    function bs(ss) {
      const ws = /^_?(\w+) Bed$/.exec(ss);
      return ws ? (0, us.Q)(ws[1]) : null
    }

    function os(ss, ws) {
      return ss(`${ns}team_${ws}`)
    }

    function Zs(ss, ws) {
      return [...ss.filter((ss => {
        let [Gs] = ss;
        return Gs === ws
      })), ...ss.filter((ss => {
        let [Gs] = ss;
        return Gs !== ws
      }))]
    }

    function Us(ss, ws) {
      return ss(`${ns}phase_${ws}`)
    }

    function Ps(ss) {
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
    const xs = new Set(["armour", "damage", "generator"]);

    function qs(ss, ws, Gs) {
      return xs.has(ws) ? ss(`${ns}upgrade_${ws}`, {
        level: (0, us.S)(Gs)
      }) : ss("alarm" === ws && Gs >= 2 ? `${ns}upgrade_recallAlarm` : `${ns}upgrade_${ws}`)
    }

    function ks(ss) {
      return ss.chest ? null : cs.map((ws => {
        let Gs = 0;
        for (const ns of ss.player) {
          var us;
          if ((null === ns || void 0 === ns ? void 0 : ns.name) === ws) Gs += null !== (us = ns.amount) && void 0 !== us ? us : 1
        }
        return Gs
      })).join(",")
    }

    function Qs(ss) {
      return ss.split(",").map(Number)
    }

    function Ms(ss, ws) {
      const Gs = null === ws ? void 0 : Qs(ws);
      return Object.fromEntries(cs.map(((ws, us) => {
        var ns;
        const cs = ss[ws],
          Es = null !== (ns = null === cs || void 0 === cs ? void 0 : cs.amount) && void 0 !== ns ? ns : 0,
          Ks = null === cs || void 0 === cs ? void 0 : cs.inventoryAmount;
        return [ws, Gs && void 0 !== Ks ? Math.max(0, Es + Gs[us] - Ks) : Es]
      })))
    }

    function ls(ss, ws) {
      const Gs = Qs(ws);
      return cs.every(((ws, us) => {
        var ns;
        return (null === (ns = ss[ws]) || void 0 === ns ? void 0 : ns.inventoryAmount) === Gs[us]
      }))
    }
  },
  42013: (ss, ws, Gs) => {
    Gs.d(ws, {
      d: () => Ks
    });
    var us = Gs(418),
      ns = Gs(40936),
      cs = Gs(6285);
    const Es = ["Leaf Bed", "_Leaf Bed Head", ...us.Yc.flatMap((ss => [`${ss} Bed`, `_${ss} Bed Head`, `${ss} Strongbed`, `_${ss} Strongbed Head`]))];

    function Ks() {
      let ss;
      return {
        onCreate(ws) {
          ss = ws
        },
        altVetoBlocks: Es,
        onPlayerAttemptAltAction(ws, Gs, us, Es, Ks, bs) {
          var os;
          if ((0, ns.e)(ss.getMetaInfo(Ks).rootName) && !ss.isEntityInteractable(bs) && (0, cs.d)(null === (os = ss.Lcs(ws)) || void 0 === os ? void 0 : os.typeObj.type)) return "preventAction"
        }
      }
    }
  },
  43364: (ss, ws, Gs) => {
    Gs.d(ws, {
      d: () => Ks
    });
    var us = Gs(1294),
      ns = Gs.n(us),
      cs = Gs(40631),
      Es = Gs(1481);

    function Ks(ss) {
      let {
        place: ws,
        hidden: Gs = !1,
        children: us
      } = ss;
      return "OverHotbar" !== ws ? (0, Es.jsx)("div", {
        className: ns()("ClientGameCentreSlot", ws, {
          Hidden: Gs
        }),
        children: us
      }) : (0, Es.jsx)(cs.h, {
        children: (0, Es.jsx)("div", {
          className: "ClientGameOverHotbar",
          children: (0, Es.jsx)("div", {
            className: "ClientGameCentreSlot OverHotbar",
            children: us
          })
        })
      })
    }
  },
  43354: (ss, ws, Gs) => {
    Gs.d(ws, {
      e: () => Es
    });
    var us = Gs(2365),
      ns = Gs(43329),
      cs = Gs(1481);

    function Es(ss) {
      let {
        status: ws,
        cards: Gs
      } = ss;
      const Es = (0, us.f)("localPlayerAlive");
      return (0, ns.n)() ? null : (0, cs.jsxs)(cs.Fragment, {
        children: [ws, Es && Gs]
      })
    }
  },
  43357: (ss, ws, Gs) => {
    Gs.d(ws, {
      c: () => ks,
      g: () => Ms,
      j: () => xs,
      n: () => Qs
    });
    var us = Gs(67),
      ns = Gs(1294),
      cs = Gs.n(ns),
      Es = Gs(1656),
      Ks = Gs(37527),
      bs = Gs(40655),
      os = Gs(22),
      Zs = Gs(1389),
      Us = Gs(1481);
    const Ps = 10;

    function xs(ss) {
      let {
        waiting: ws,
        waitingFor: Gs,
        startsAt: ns,
        lead: cs,
        children: Es
      } = ss;
      const [bs, os] = (0, us.useState)(null), [Zs, Ps] = (0, us.useState)(null), {
        top: xs
      } = (0, Ks.q)(bs, Zs);
      return (0, Us.jsx)("div", {
        ref: Ps,
        className: "LobbyStatusContainer",
        style: null === xs ? void 0 : {
          top: xs
        },
        children: (0, Us.jsxs)("div", {
          ref: os,
          className: "LobbyStatus",
          children: [(0, Us.jsx)(qs, {
            waiting: ws,
            waitingFor: Gs,
            startsAt: ns,
            lead: cs
          }), void 0 !== Es && (0, Us.jsx)("div", {
            className: "LobbyStatusRow",
            children: Es
          })]
        })
      })
    }

    function qs(ss) {
      let {
        waiting: ws,
        waitingFor: Gs,
        startsAt: us,
        lead: ns
      } = ss;
      const {
        t: Es
      } = (0, Zs.B)(), Ks = (0, bs.k)(ws ? 0 : us);
      return (0, Us.jsxs)("div", {
        className: "LobbyCountdown",
        children: [void 0 !== ns && (0, Us.jsx)("span", {
          className: "LobbyCountdownLead",
          children: ns
        }), ws && (0, Us.jsx)("span", {
          className: "LobbyCountdownLabel",
          children: void 0 === Gs ? Es("clientGameLobby:waiting") : Es(1 === Gs ? "clientGameLobby:waitingFor_one" : "clientGameLobby:waitingFor_many", {
            count: Gs
          })
        }), !ws && (0, Us.jsxs)(Us.Fragment, {
          children: [(0, Us.jsx)("span", {
            className: "LobbyCountdownLabel",
            children: Es("clientGameLobby:startingIn")
          }), (0, Us.jsx)("span", {
            className: cs()("LobbyCountdownTime", {
              Soon: Ks < Ps
            }),
            children: (0, bs.d)(Ks)
          })]
        })]
      })
    }

    function ks(ss) {
      let {
        count: ws,
        cap: Gs,
        mine: us,
        style: ns,
        label: Es,
        className: Ks,
        title: bs
      } = ss;
      const {
        t: os
      } = (0, Zs.B)();
      return (0, Us.jsxs)("span", {
        className: cs()("LobbyPad", Ks, {
          Mine: us,
          Full: ws >= Gs
        }),
        style: ns,
        title: bs,
        children: [Es, (0, Us.jsx)("span", {
          className: "LobbyPadCount",
          children: os("clientGameLobby:teamCount", {
            count: ws,
            cap: Gs
          })
        })]
      })
    }

    function Qs(ss) {
      let {
        onPad: ws
      } = ss;
      const {
        t: Gs
      } = (0, Zs.B)(), {
        isTouchScreen: us
      } = (0, os.t)(["isTouchScreen"]);
      return (0, Us.jsx)("span", {
        className: "LobbyTeamHint",
        children: Gs(us ? "clientGameLobby:teamHintTouch" : ws ? "clientGameLobby:teamHintSwitch" : "clientGameLobby:teamHintPick")
      })
    }

    function Ms(ss) {
      let {
        count: ws,
        max: Gs
      } = ss;
      const {
        t: us
      } = (0, Zs.B)();
      return (0, Us.jsxs)("span", {
        className: "LobbyPlayers",
        children: [(0, Us.jsx)(Es.e, {
          name: "user-group"
        }), us("clientGameLobby:players", {
          count: ws,
          max: Gs
        })]
      })
    }
  },
  43321: (ss, ws, Gs) => {
    Gs.d(ws, {
      d: () => Es,
      e: () => bs
    });
    var us = Gs(43323),
      ns = Gs(42455),
      cs = Gs(25);
    const Es = "clientGame:mapVote";
    class Ks {
      constructor(ss, ws) {
        this.bo = ss, this.api = ws, this.view = {
          hidden: !1,
          pending: null
        }, this.unsent = !1, this.spacingTimer = null, this.cardsKey = "", this.pendingTimer = null, this.vote = ss => {
          this.unsent = !0, this.set({
            hidden: !0,
            pending: ss
          }), this.flush()
        }, this.addMap = (ss, ws) => {
          this.api.sendMessageToServer(us.f, {
            lobbyMapKey: ss,
            shownPrice: ws
          })
        }, this.showAddMap = ss => {
          this.api.sendMessageToServer(us.j, {
            shown: ss
          })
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
        const ws = ss.map((ss => ss[0])).join("\n");
        if (ws !== this.cardsKey) return this.cardsKey = ws, this.unsent = !1, void this.set({
          hidden: !1,
          pending: null
        });
        const Gs = this.view.pending;
        if (null === Gs) return;
        const us = ss.find((ss => ss[0] === Gs));
        (!us || us[6] && !this.unsent) && (this.unsent = !1, this.set({
          ...this.view,
          pending: null
        }))
      }
      dispose() {
        this.clearPendingTimer(), null !== this.spacingTimer && (clearTimeout(this.spacingTimer), this.spacingTimer = null)
      }
      flush() {
        const ss = this.view.pending;
        this.unsent && null !== ss && null === this.spacingTimer && (this.unsent = !1, this.api.sendMessageToServer(us.n, {
          lobbyMapKey: ss
        }), this.spacingTimer = setTimeout((() => {
          this.spacingTimer = null, this.flush()
        }), 1e3), this.clearPendingTimer(), this.pendingTimer = setTimeout((() => {
          this.pendingTimer = null, this.unsent || this.view.pending !== ss || this.set({
            ...this.view,
            pending: null
          })
        }), ns.b))
      }
      clearPendingTimer() {
        null !== this.pendingTimer && (clearTimeout(this.pendingTimer), this.pendingTimer = null)
      }
      set(ss) {
        this.view = ss, this.bo(ss)
      }
    }

    function bs(ss) {
      return new Ks((ss => {
        cs.j.bo(Es, ss, !0)
      }), ss)
    }
  },
  43359: (ss, ws, Gs) => {
    Gs.d(ws, {
      d: () => xw
    });
    var us = Gs(67),
      ns = Gs(1294),
      cs = Gs.n(ns),
      Es = Gs(43323),
      Ks = Gs(40631),
      bs = Gs(1656),
      os = Gs(37331),
      Zs = Gs(2396),
      Us = Gs(2384),
      Ps = Gs(7185),
      xs = Gs(3841),
      qs = Gs(2280),
      ks = Gs(6342),
      Qs = Gs(4772),
      Ms = Gs(1730),
      ls = Gs(1490),
      Cs = Gs(1505),
      ms = Gs(22),
      gs = Gs(2365),
      rs = Gs(1389),
      Ds = Gs(1773),
      ys = Gs(43321),
      Fs = Gs(924),
      zs = Gs(129);
    const Os = {
      [Es.c]: {
        price: 150,
        games: ["bedwars", "shooting"],
        liveFlag: Fs.t
      }
    };
    new RegExp("^[A-Za-z0-9_-]{1,64}$");

    function Is(ss) {
      var ws;
      let Gs = arguments.length > 1 && void 0 !== arguments[1] ? arguments[1] : Os;
      return null !== (ws = (0, zs.b)(Gs, ss)) && void 0 !== ws ? ws : null
    }
    var es = Gs(42455),
      Bs = Gs(2010),
      Hs = Gs(4308);
    var Ts = Gs(3850),
      hs = Gs(2309),
      Ss = Gs(1546),
      ts = Gs(1449),
      Rs = Gs(4230),
      Ws = Gs(1481);
    const Vs = 1e4,
      Ls = 6e4;
    let ps = null;

    function vs() {
      var ss, ws;
      return null !== (ss = null === (ws = Is(Es.c)) || void 0 === ws ? void 0 : ws.price) && void 0 !== ss ? ss : null
    }

    function Ys(ss, ws, Gs, ns) {
      const {
        t: cs
      } = (0, rs.B)(), [Ks, bs] = (0, us.useState)(!1), [os, Zs] = (0, us.useState)(!1), Us = ns && "open" === (null === ss || void 0 === ss ? void 0 : ss[0]) ? ss[1] : null, Ps = ns && "pending" === (null === ss || void 0 === ss ? void 0 : ss[0]);
      (0, us.useEffect)((() => {
        if (!ns) return;
        ws.showAddMap(!0);
        const ss = setInterval((() => {
          ws.showAddMap(!0)
        }), Vs);
        return () => {
          clearInterval(ss), ws.showAddMap(!1)
        }
      }), [ns, ws]), (0, us.useEffect)((() => {
        if (!os) return;
        const ss = setTimeout((() => {
          Zs(!1)
        }), es.b);
        return () => {
          clearTimeout(ss)
        }
      }), [os, ss]);
      const xs = Ps || void 0 !== ss && null !== ss && "open" !== ss[0];
      (0, us.useEffect)((() => {
        xs && os && Zs(!1)
      }), [xs, os]), (0, us.useEffect)((() => {
        null === Us && bs(!1)
      }), [Us]);
      return {
        maps: Us,
        adding: Ps || os,
        pickerOpen: Ks && null !== Us,
        pressAdd: () => {
          (0, Bs.d)({
            id: "map_vote.add_map"
          }), bs(!0)
        },
        pressBack: () => {
          (0, Bs.d)({
            id: "map_vote.add_map_back"
          }), bs(!1)
        },
        buy: ss => {
          const [us, ns, Ks] = ss;
          (0, Bs.d)({
            id: "map_vote.add_map_pick",
            value: us
          });
          const os = function() {
            var ss, ws;
            const Gs = null !== (ss = null === (ws = Rs.premiumCurrencyWalletStore.getState().data) || void 0 === ws ? void 0 : ws.balance) && void 0 !== ss ? ss : null,
              us = vs();
            if (null === Gs || null === us) return null;
            return Gs < us ? "short" : "decline"
          }();
          (async function(ss, ws, Gs) {
            const us = Is(ss);
            return null === us ? null : await (0, Hs.j)(ws, Gs, us.price, `inGameItem:${ss}`) ? us.price : null
          })(Es.c, cs("mapPick:confirmTitle", {
            map: ns
          }), (0, Ws.jsx)(as, {
            name: ns,
            src: `/textures/games/${Gs}/${Ks}`
          })).then((ss => {
            (0, Bs.d)({
              id: "map_vote.add_map_confirm",
              value: null !== ss ? "buy" : null !== os && void 0 !== os ? os : "unknown"
            }), null !== ss && (bs(!1), Zs(!0), ws.addMap(us, ss))
          }))
        }
      }
    }

    function as(ss) {
      let {
        name: ws,
        src: Gs
      } = ss;
      const {
        t: us
      } = (0, rs.B)();
      return (0, Ws.jsxs)("div", {
        className: "MapAddConfirmCard",
        children: [(0, Ws.jsx)("img", {
          alt: "",
          src: Gs
        }), (0, Ws.jsx)("div", {
          className: "MapAddConfirmName",
          children: ws
        }), (0, Ws.jsx)("div", {
          className: "MapAddConfirmText",
          children: us("mapPick:confirmText")
        })]
      })
    }

    function fs(ss) {
      let {
        price: ws
      } = ss;
      return (0, Ws.jsxs)("span", {
        className: "MapAddPrice",
        children: [(0, Ws.jsx)(Ts.e, {}), ws]
      })
    }

    function Ns(ss) {
      let {
        adding: ws,
        price: Gs,
        onOpen: us
      } = ss;
      const {
        t: ns
      } = (0, rs.B)();
      return (0, Ws.jsxs)("button", {
        type: "button",
        className: "MapAddHeaderButton",
        disabled: ws,
        ...(0, Ds.f)(us, "pointerup"),
        children: [(0, Ws.jsx)(bs.e, {
          name: "plus"
        }), ns(ws ? "mapPick:adding" : "mapPick:addMapShort"), !ws && (0, Ws.jsx)(fs, {
          price: Gs
        })]
      })
    }

    function Xs(ss) {
      let {
        maps: ws,
        imageDir: Gs,
        onPick: us,
        onBack: ns
      } = ss;
      const {
        t: cs
      } = (0, rs.B)();
      return (0, Ws.jsxs)("div", {
        className: "MapAddPicker",
        children: [(0, Ws.jsxs)("div", {
          className: "MapVoteHeader MapAddPickerHeader",
          children: [(0, Ws.jsx)("span", {
            className: "MapVoteTitle",
            children: cs("mapPick:pickTitle")
          }), (0, Ws.jsxs)("button", {
            type: "button",
            className: "MapVoteHide",
            ...(0, Ds.f)(ns, "pointerup"),
            children: [(0, Ws.jsx)(bs.e, {
              name: "arrow-left"
            }), cs("mapPick:back")]
          })]
        }), (0, Ws.jsx)("div", {
          className: "MapAddPickerMaps",
          children: ws.map((ss => {
            const [ws, ns, cs] = ss;
            return (0, Ws.jsx)(As, {
              name: ns,
              src: `/textures/games/${Gs}/${cs}`,
              onPick: () => {
                us(ss)
              }
            }, ws)
          }))
        })]
      })
    }

    function As(ss) {
      let {
        name: ws,
        src: Gs,
        onPick: ns
      } = ss;
      const [cs, Es] = (0, us.useState)(!1);
      return (0, Ws.jsxs)("button", {
        type: "button",
        className: "MapAddPickerMap",
        ...(0, Ds.f)(ns, "pointerup"),
        children: [(0, Ws.jsx)("span", {
          className: "MapAddPickerMapImage",
          children: !cs && (0, Ws.jsx)("img", {
            alt: "",
            src: Gs,
            onError: () => {
              Es(!0)
            }
          })
        }), (0, Ws.jsx)("span", {
          className: "MapAddPickerMapName",
          children: ws
        })]
      })
    }

    function ds(ss) {
      var ws;
      let {
        addedBy: Gs
      } = ss;
      const {
        t: us
      } = (0, rs.B)(), ns = null === (ws = (0, gs.f)("players").byId[Gs]) || void 0 === ws ? void 0 : ws.name, cs = ns ? us("mapPick:addedBy", {
        player: (0, ts.g)(ns, hs.gameBridge.latest("hiddenPlayerNames"))
      }) : us("mapPick:addedTag");
      return (0, Ws.jsxs)("span", {
        className: "MapVoteCardAdded",
        children: [(0, Ws.jsx)(bs.e, {
          name: "plus"
        }), (0, Ws.jsx)("span", {
          className: "MapVoteCardAddedText",
          children: cs
        })]
      })
    }
    var is = Gs(4020),
      sw = Gs(2459),
      ww = Gs(5733),
      Gw = Gs(1307),
      uw = Gs(25);
    const nw = 4,
      Ew = 1e3,
      Jw = [".LobbyStatus"],
      Kw = [...Jw, ".ChatIconWrapper", ".ChatInputWrapper"],
      jw = [...Kw, ".InGameUi .TopRightIcons", ".InGameUi .TopRightElementsRight"],
      bw = [".BottomMiddleElements > *", "#clientGameHud-bottom > *", ".MiddleTextBottom .MiddleText", ".ControlsTutorialDiv"],
      ow = [...bw, ".HotBarContainer.Touch .TouchInventoryKey"];
    const Zw = "mapVoteStrip",
      Uw = 8;

    function Pw() {
      const ss = (0, ls.p)();
      return 1 === ss.length && ss[0] === Zw && ((0, ls.t)(Zw), !0)
    }

    function xw(ss) {
      var ws, Gs, ns, Ps, xs;
      let {
        maps: ls,
        myVoteWeight: gs,
        votes: zs,
        imageDir: Os,
        mutationLabel: Is,
        className: es,
        mapAdd: Hs
      } = ss;
      const {
        t: Ts
      } = (0, rs.B)(), hs = gs > 1, ts = (0, Zs.g)(), Rs = !hs && ts, [Vs, as] = (0, us.useState)(null), fs = (0, Ms.k)(ys.d, zs.getView()), {
        isTouchScreen: As,
        openInGameMenuName: ds,
        openEverythingMenuName: Uw,
        loadingOverlayVisible: xw
      } = (0, ms.t)(["isTouchScreen", "openInGameMenuName", "openEverythingMenuName", "loadingOverlayVisible"]), kw = function(ss, ws) {
        const [Gs, ns] = (0, us.useState)(null);
        return (0, us.useLayoutEffect)((() => {
          if (!ss) return;
          const Gs = () => {
            const Gs = ss.getBoundingClientRect(),
              us = ss => [...document.querySelectorAll(ss.join(","))].flatMap((ss => {
                const ws = ss.getBoundingClientRect(),
                  us = (ws.left + ws.right) / 2,
                  ns = (0, sw.c)(ss) && !ss.closest(".HudPreviewStage");
                return ws.width > 0 && ws.height > 0 && us > Gs.left && us < Gs.right && ns ? [ws] : []
              })),
              cs = ws && matchMedia("(orientation: portrait)").matches,
              Es = ws && ((0, Gw.l)(window.innerWidth, window.innerHeight) || matchMedia(Gw.g).matches);
            let Ks = cs ? Kw : Jw;
            Es && (Ks = jw);
            let bs = 0;
            for (const ss of us(Ks)) bs = Math.max(bs, ss.bottom);
            let os = cs && !Es ? window.innerHeight / 2 : window.innerHeight;
            for (const ss of us(Es ? bw : ow)) os = Math.min(os, ss.top);
            const Zs = {
              top: bs + nw,
              bottom: Math.max(bs + nw, os - nw)
            };
            ns((ss => (null === ss || void 0 === ss ? void 0 : ss.top) === Zs.top && ss.bottom === Zs.bottom ? ss : Zs))
          };
          let us = 0;
          const cs = () => {
            cancelAnimationFrame(us), us = requestAnimationFrame(Gs)
          };
          Gs();
          const Es = setInterval(Gs, Ew);
          window.addEventListener("resize", cs);
          const Ks = [(0, uw.n)(is.f, cs), (0, uw.n)(ww.d, cs)];
          return () => {
            clearInterval(Es), cancelAnimationFrame(us), window.removeEventListener("resize", cs);
            for (const ss of Ks) ss()
          }
        }), [ss, ws]), Gs
      }(Vs, As), Qw = function() {
        const ss = !1,
          [ws, Gs] = (0, us.useState)(!0 === ps);
        return (0, us.useEffect)((() => {
          let ss = !0;
          return (0, Ss.m)(Fs.t, {
            maxAgeMs: Ls
          }).catch((() => null)).then((ws => {
            ps = null !== ws && void 0 !== ws ? ws : ps, ss && Gs(!0 === ps)
          })), () => {
            ss = !1
          }
        }), [ss]), ws
      }(), Mw = Ys(Hs, zs, Os, Qw), lw = vs(), Cw = Qw && null !== lw && (null !== Mw.maps || Mw.adding), mw = null !== ds || null !== Uw;
      ! function(ss) {
        const ws = (0, us.useRef)(!1);
        (0, us.useEffect)((() => {
          ss && !ws.current && (ws.current = !0, (0, Bs.d)({
            id: "map_vote.add_map_shown"
          }))
        }), [ss])
      }(Cw && !Mw.adding && !fs.hidden && !xw && !mw);
      const gw = (0, Qs.e)(),
        rw = !As && !fs.hidden && !mw && !gw;
      (0, ks.d)(!0, rw, Zw, !0);
      const Dw = rw && !xw;
      (0, us.useEffect)((() => {
        if (!Dw) return;
        const ss = ss => {
          var ws;
          ss.isTrusted && "mouse" === ss.pointerType && ss.target === (null === (ws = (0, Cs.cb)().gameRender()) || void 0 === ws ? void 0 : ws.canvas) && Pw() && zs.setHidden(!0)
        };
        return window.addEventListener("pointerdown", ss, {
          capture: !0
        }), () => {
          window.removeEventListener("pointerdown", ss, {
            capture: !0
          })
        }
      }), [Dw, zs]);
      const yw = Rs && !xw;
      (0, us.useEffect)((() => {
        yw && (0, Us.e)()
      }), [yw]);
      const Fw = null !== (ws = null !== (Gs = fs.pending) && void 0 !== Gs ? Gs : null === (ns = ls.find((ss => ss[6]))) || void 0 === ns ? void 0 : ns[0]) && void 0 !== ws ? ws : null,
        zw = null !== (Ps = null === (xs = ls.find((ss => ss[0] === Fw))) || void 0 === xs ? void 0 : xs[1]) && void 0 !== Ps ? Ps : null;
      return xw ? null : fs.hidden ? (0, Ws.jsx)(Ks.h, {
        children: (0, Ws.jsxs)("button", {
          type: "button",
          className: "MapVoteChip",
          "data-over-keys": "",
          ...(0, Ds.f)((() => {
            zs.setHidden(!1)
          }), "pointerup"),
          children: [(0, Ws.jsx)("span", {
            className: "MapVoteChipLabel",
            children: Ts("clientGameLobby:mapVote")
          }), (0, Ws.jsx)("span", {
            className: "MapVoteChipVote",
            children: null !== zw && void 0 !== zw ? zw : Ts("clientGameLobby:notVoted")
          }), !As && (0, Ws.jsxs)("span", {
            className: "MapVoteChipShop",
            children: [Ts("clientGameLobby:voteInShop"), (0, Ws.jsx)(qs.c, {
              noaAction: "OpenShop",
              padHidesKey: !0
            })]
          }), (0, Ws.jsx)(bs.e, {
            name: "angle-up"
          })]
        })
      }) : (0, Ws.jsx)("div", {
        className: cs()("MapVoteOverlay", {
          Touch: As
        }),
        style: null === kw ? void 0 : {
          top: kw.top,
          height: kw.bottom - kw.top
        },
        children: (0, Ws.jsxs)("div", {
          ref: as,
          className: cs()("MapVoteStrip", es, {
            Touch: As
          }),
          children: [(0, Ws.jsxs)("div", {
            className: "MapVoteHeader",
            children: [(0, Ws.jsx)("span", {
              className: "MapVoteTitle",
              children: Ts("clientGameLobby:voteTitle")
            }), (0, Ws.jsx)("span", {
              className: "MapVoteHint",
              children: Ts("clientGameLobby:voteHint")
            }), Rs && (0, Ws.jsx)(os.d, {
              title: Ts("hyperMapVote:popupTitle"),
              compact: !0,
              analyticsClick: {
                id: "map_vote.get_hyper",
                value: "strip"
              },
              touchPressOn: "pointerup",
              onClick: () => {
                (0, Us.d)()
              }
            }), Cw && (0, Ws.jsx)(Ns, {
              adding: Mw.adding,
              price: lw,
              onOpen: () => {
                Mw.adding || Mw.pressAdd()
              }
            }), (0, Ws.jsxs)("button", {
              type: "button",
              className: "MapVoteHide",
              ...(0, Ds.f)((() => {
                zs.setHidden(!0)
              }), "pointerup"),
              children: [Ts("clientGameLobby:hide"), (0, Ws.jsx)(bs.e, {
                name: "angle-down"
              })]
            })]
          }), hs && (0, Ws.jsx)("div", {
            className: "MapVoteHyperLine",
            children: Ts("hyperMapVote:yourVoteCounts")
          }), Mw.pickerOpen && null !== Mw.maps && (0, Ws.jsx)(Xs, {
            maps: Mw.maps,
            imageDir: Os,
            onPick: Mw.buy,
            onBack: Mw.pressBack
          }), (0, Ws.jsx)("div", {
            className: "MapVoteCards",
            hidden: Mw.pickerOpen,
            style: {
              "--map-cards": ls.length
            },
            children: ls.map(((ss, ws) => (0, Ws.jsx)(qw, {
              map: ss,
              chance: (0, Es.q)(ls, ws),
              mine: Fw === ss[0],
              onVote: ss => {
                zs.vote(ss), Pw()
              },
              showHeads: !As,
              imageDir: Os,
              mutationLabel: Is(ss[3]),
              addShown: Qw
            }, ss[0])))
          })]
        })
      })
    }

    function qw(ss) {
      let {
        map: ws,
        chance: Gs,
        mine: ns,
        onVote: Es,
        showHeads: Ks,
        imageDir: os,
        mutationLabel: Zs,
        addShown: Us
      } = ss;
      const {
        t: xs
      } = (0, rs.B)(), [qs, ks, Qs, , Ms, , , ls, Cs, ms] = ws, [gs, ys] = (0, us.useState)(!1);
      return (0, Ws.jsxs)("button", {
        type: "button",
        className: cs()("MapVoteCard", {
          Mine: ns
        }),
        "aria-pressed": ns,
        ...(0, Ds.f)((() => {
          ns || Es(qs)
        }), "pointerup"),
        children: [(0, Ws.jsxs)("div", {
          className: "MapVoteCardImage",
          children: [null !== Cs && (0, Ws.jsx)(Ps.c, {
            game: {
              schematicId: Cs
            }
          }), null === Cs && !gs && (0, Ws.jsx)("img", {
            alt: "",
            src: `/textures/games/${os}/${Qs}`,
            onError: () => {
              ys(!0)
            }
          }), Ms && (0, Ws.jsx)("span", {
            className: "MapVoteCardNew",
            children: xs("clientGameLobby:new")
          }), ms && Us && (0, Ws.jsx)(ds, {
            addedBy: ms
          }), null !== Zs && (0, Ws.jsx)("span", {
            className: "MapVoteCardMutation",
            children: Zs
          }), !ns && (0, Ws.jsx)("span", {
            className: "MapVoteCardVoteLabel",
            children: xs("clientGameLobby:vote")
          }), ns && (0, Ws.jsx)("span", {
            className: "MapVoteCardCheck",
            children: (0, Ws.jsx)(bs.e, {
              name: "check"
            })
          })]
        }), (0, Ws.jsxs)("div", {
          className: "MapVoteCardInfo",
          children: [(0, Ws.jsx)("span", {
            className: "MapVoteCardName",
            children: ks
          }), (0, Ws.jsxs)("span", {
            className: "MapVoteCardVotes",
            children: [ls.length, (0, Ws.jsx)(bs.e, {
              name: "user"
            })]
          })]
        }), (0, Ws.jsx)("div", {
          className: "MapVoteCardBar",
          children: (0, Ws.jsx)("i", {
            style: {
              width: `${Gs}%`
            }
          })
        }), (0, Ws.jsxs)("div", {
          className: "MapVoteCardFooter",
          children: [Ks && (0, Ws.jsx)(kw, {
            voters: ls
          }), (0, Ws.jsx)("span", {
            className: "MapVoteCardChance",
            children: xs("clientGameLobby:chance", {
              percent: Gs
            })
          })]
        })]
      })
    }

    function kw(ss) {
      let {
        voters: ws
      } = ss;
      const Gs = (0, gs.f)("players");
      return (0, Ws.jsx)("span", {
        className: "MapVoteCardHeads",
        children: ws.slice(0, Uw).map((ss => {
          var ws;
          const us = null === (ws = Gs.byId[ss]) || void 0 === ws ? void 0 : ws.cosmetics;
          return us && (0, Ws.jsx)(xs.e, {
            cosmetics: us
          }, ss)
        }))
      })
    }
  },
  43325: (ss, ws, Gs) => {
    Gs.d(ws, {
      j: () => Ps,
      c: () => qs,
      g: () => xs
    });
    var us = Gs(1294),
      ns = Gs.n(us),
      cs = Gs(1656),
      Es = Gs(1733),
      Ks = Gs(6336),
      bs = Gs(7190),
      os = Gs(3925),
      Zs = Gs(43329),
      Us = Gs(1481);

    function Ps(ss) {
      let {
        titleId: ws,
        title: Gs,
        meta: us,
        leading: bs,
        className: Zs,
        children: Ps,
        footer: xs
      } = ss;
      return (0, Us.jsx)(Ks.b, {
        close: os.s,
        togglePointerLock: !1,
        className: "MatchBoardOverlay",
        children: (0, Us.jsxs)("section", {
          className: ns()("MatchBoard", Zs),
          role: "dialog",
          "aria-modal": "true",
          "aria-labelledby": ws,
          children: [(0, Us.jsxs)("header", {
            className: "MatchBoardHeader",
            children: [bs, (0, Us.jsxs)("h2", {
              id: ws,
              className: "SmallTextBold",
              children: [(0, Us.jsx)(cs.e, {
                name: "list"
              }), Gs]
            }), (0, Us.jsx)("div", {
              className: "MatchBoardMeta SmallTextBold",
              children: us
            }), (0, Us.jsx)(Es.n, {
              className: "MatchBoardClose",
              onClick: os.s
            })]
          }), (0, Us.jsx)("div", {
            className: "MatchBoardColumns",
            children: Ps
          }), xs && (0, Us.jsx)("footer", {
            className: "MatchBoardFooter SmallTextBold",
            children: xs
          })]
        })
      })
    }

    function xs(ss) {
      let {
        columns: ws,
        teamStyle: Gs,
        rows: us,
        getRowKey: cs,
        renderRow: Es,
        className: Ks
      } = ss;
      return (0, Us.jsx)("div", {
        className: ns()("MatchBoardColumn", Ks),
        style: Gs,
        children: (0, Us.jsx)(bs.d, {
          className: ns()("MatchBoardTable", {
            Team: void 0 !== Gs
          }),
          columns: ws,
          rows: us,
          getRowKey: cs,
          renderRow: Es
        })
      })
    }

    function qs(ss) {
      let {
        playerId: ws,
        name: Gs,
        mine: us,
        dead: cs,
        values: Es,
        lead: Ks,
        note: bs,
        style: os
      } = ss;
      return (0, Us.jsxs)("tr", {
        className: ns()({
          Mine: us,
          Dead: cs
        }),
        style: os,
        children: [(0, Us.jsx)("td", {
          children: (0, Us.jsxs)("span", {
            className: "MatchBoardName",
            children: [Ks, (0, Us.jsx)(Zs.c, {
              playerId: ws
            }), (0, Us.jsx)("span", {
              className: "MatchBoardNameText",
              children: Gs
            }), bs && (0, Us.jsx)("small", {
              className: "MatchBoardNote",
              children: bs
            })]
          })
        }), Es.map(((ss, ws) => (0, Us.jsx)("td", {
          children: ss
        }, ws)))]
      })
    }
  },
  43400: (ss, ws, Gs) => {
    Gs.d(ws, {
      d: () => os
    });
    var us = Gs(1294),
      ns = Gs.n(us),
      cs = Gs(1656),
      Es = Gs(1481);
    const Ks = 19,
      bs = 2 * Math.PI * Ks;

    function os(ss) {
      let {
        secondsLeft: ws,
        totalSeconds: Gs,
        done: us,
        className: os
      } = ss;
      const Zs = Gs > 0 ? Math.min(1, ws / Gs) : 0;
      return (0, Es.jsxs)("div", {
        className: ns()("MatchCountdownRing", os),
        children: [(0, Es.jsxs)("svg", {
          viewBox: "0 0 44 44",
          children: [(0, Es.jsx)("circle", {
            className: "MatchCountdownRingTrack",
            cx: "22",
            cy: "22",
            r: Ks
          }), (0, Es.jsx)("circle", {
            className: "MatchCountdownRingFill",
            cx: "22",
            cy: "22",
            r: Ks,
            strokeDasharray: bs,
            strokeDashoffset: bs * (1 - (us ? 0 : Zs))
          })]
        }), (0, Es.jsxs)("b", {
          className: "FullyFancyText",
          children: [us && (0, Es.jsx)(cs.e, {
            name: "check"
          }), !us && ws]
        })]
      })
    }
  },
  43393: (ss, ws, Gs) => {
    Gs.d(ws, {
      c: () => Ks
    });
    var us = Gs(1656),
      ns = Gs(43400),
      cs = Gs(43329),
      Es = Gs(1481);

    function Ks(ss) {
      let {
        killerId: ws,
        eyebrow: Gs,
        title: Ks,
        detail: bs,
        state: os
      } = ss;
      return (0, Es.jsxs)("div", {
        className: "MatchDeathKiller",
        children: [null !== ws && (0, Es.jsx)("div", {
          className: "MatchDeathHead",
          children: (0, Es.jsx)(cs.c, {
            playerId: ws
          })
        }), null === ws && (0, Es.jsx)("div", {
          className: "MatchDeathHead MatchDeathSkull",
          children: (0, Es.jsx)(us.e, {
            name: "skull"
          })
        }), (0, Es.jsxs)("div", {
          className: "MatchDeathWho",
          children: [Gs && (0, Es.jsx)("div", {
            className: "MatchDeathEyebrow SmallTextBold",
            children: Gs
          }), (0, Es.jsx)("div", {
            className: "MatchDeathName FullyFancyText",
            children: Ks
          }), bs && (0, Es.jsx)("div", {
            className: "MatchDeathDetail SmallTextBold",
            children: bs
          })]
        }), (0, Es.jsx)(ns.d, {
          secondsLeft: os.secondsLeft,
          totalSeconds: os.totalSeconds,
          done: os.alive || os.secondsLeft <= 0
        })]
      })
    }
  },
  43329: (ss, ws, Gs) => {
    Gs.d(ws, {
      c: () => Us,
      g: () => ks,
      i: () => qs,
      j: () => Ps,
      n: () => xs,
      p: () => Zs
    });
    var us = Gs(67),
      ns = Gs(1294),
      cs = Gs.n(ns),
      Es = Gs(2365),
      Ks = Gs(3841),
      bs = Gs(1449),
      os = Gs(1481);

    function Zs() {
      const ss = (0, Es.f)("hiddenPlayerNames");
      return (0, us.useCallback)((ws => "" === ws ? "" : (0, bs.g)(ws, ss)), [ss])
    }

    function Us(ss) {
      var ws;
      let {
        playerId: Gs
      } = ss;
      const us = null === (ws = (0, Es.f)("players").byId[Gs]) || void 0 === ws ? void 0 : ws.cosmetics;
      return (0, os.jsx)(Ks.e, {
        cosmetics: null !== us && void 0 !== us ? us : {}
      })
    }

    function Ps() {
      return (0, Es.e)("players", (ss => ss.localId))
    }

    function xs() {
      return (0, Es.e)("connectedGame", (ss => ss.replay))
    }

    function qs(ss) {
      let {
        icon: ws,
        value: Gs,
        label: us,
        gold: ns = !1
      } = ss;
      return (0, os.jsxs)("div", {
        className: "MatchStat",
        children: [(0, os.jsxs)("b", {
          className: cs()("FullyFancyText", {
            Gold: ns
          }),
          children: [ws, Gs]
        }), (0, os.jsx)("span", {
          className: "SmallTextBold",
          children: us
        })]
      })
    }

    function ks(ss) {
      let {
        children: ws
      } = ss;
      return (0, os.jsx)("div", {
        className: "MatchResultsTitle FullyFancyText",
        children: ws
      })
    }
  },
  43386: (ss, ws, Gs) => {
    Gs.d(ws, {
      c: () => cs
    });
    var us = Gs(67),
      ns = Gs(3925);

    function cs(ss) {
      (0, us.useEffect)((() => {
        if (!ss) return;
        const ws = (0, ns.N)(ns.I);
        return () => {
          ws(), (0, ns.p)()
        }
      }), [ss])
    }
  },
  43377: (ss, ws, Gs) => {
    Gs.d(ws, {
      d: () => cs,
      e: () => Es
    });
    var us = Gs(67);
    const ns = 3e3;

    function cs(ss, ws) {
      return ss >= ws - ns
    }

    function Es(ss, ws) {
      var Gs;
      const ns = (0, us.useRef)(performance.now()),
        Es = (0, us.useRef)(ws);
      !ws && Es.current && (ns.current = performance.now()), Es.current = ws;
      const Ks = (0, us.useRef)(null);
      return ss && cs(ss.at, ns.current) && (Ks.current = {
        diedAt: ns.current,
        wire: ss.wire
      }), (null === (Gs = Ks.current) || void 0 === Gs ? void 0 : Gs.diedAt) === ns.current ? Ks.current.wire : null
    }
  },
  43361: (ss, ws, Gs) => {
    Gs.d(ws, {
      e: () => bs
    });
    var us = Gs(67),
      ns = Gs(37527),
      cs = Gs(2090);
    const Es = "--clientGameKillfeedOffset",
      Ks = .3;

    function bs(ss, ws) {
      (0, us.useLayoutEffect)((() => {
        if (!ss || null === ws) return;
        let Gs = null;
        const us = ss => {
            Gs = ss, null === ss ? document.body.style.removeProperty(Es) : document.body.style.setProperty(Es, `${ss}px`)
          },
          bs = () => {
            var ws;
            const Es = document.querySelector(".InGameUi .Killfeed");
            if (!Es) return void us(null);
            const bs = Ks * (0, cs.getRemInPx)(),
              os = Es.getBoundingClientRect().top - (null !== (ws = Gs) && void 0 !== ws ? ws : bs);
            us(Math.max(Math.ceil(bs), Math.ceil(ss.getBoundingClientRect().bottom + ns.d - os)))
          },
          os = new ResizeObserver(bs);
        os.observe(ss);
        const Zs = document.querySelector(`.InGameUi .${ns.i}`);
        return Zs && os.observe(Zs), bs(), window.addEventListener("resize", bs), () => {
          os.disconnect(), window.removeEventListener("resize", bs), us(null)
        }
      }), [ss, ws])
    }
  },
  43371: (ss, ws, Gs) => {
    Gs.d(ws, {
      d: () => ns
    });
    var us = Gs(67);

    function ns(ss) {
      const [ws, Gs] = (0, us.useReducer)((ss => ss + 1), 0);
      (0, us.useEffect)((() => {
        const ws = ss - performance.now();
        if (0 === ss || ws <= 0) return;
        const us = window.setTimeout(Gs, Math.ceil(ws));
        return () => {
          window.clearTimeout(us)
        }
      }), [ss, ws])
    }
  },
  43323: (ss, ws, Gs) => {
    Gs.d(ws, {
      c: () => Ks,
      f: () => cs,
      j: () => Es,
      n: () => us,
      q: () => ns
    });
    const us = "lobbyMapVote";

    function ns(ss, ws) {
      const Gs = ss.reduce(((ss, ws) => ss + ws[5]), 0);
      return 0 === Gs ? 0 === ss.length ? 0 : Math.round(100 / ss.length) : Math.round(ss[ws][5] / Gs * 100)
    }
    const cs = "lobbyMapAdd",
      Es = "lobbyMapAddShown",
      Ks = "addMapToVote"
  }
};
Object.freeze(modules);
for (const ss in modules) Object.freeze(modules[ss]);