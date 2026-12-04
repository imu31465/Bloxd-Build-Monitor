export const id = 185;
export const ids = [185];
export const modules = {
  36435: (ss, Ms, qs) => {
    qs.d(Ms, {
      d: () => Fs
    });
    var Ps = qs(1814),
      as = qs(1812),
      Ys = qs(2522),
      bs = qs(2334),
      gs = qs(1552);

    function vs(ss) {
      return Array.isArray(ss) ? ss.map((ss => "object" === typeof ss && "style" in ss && ss.style ? {
        ...ss,
        style: {
          ...ss.style,
          colour: void 0,
          color: void 0
        }
      } : ss)) : ss
    }

    function Fs(ss) {
      var Ms, qs;
      let {
        title: Fs,
        buttonText: zs,
        onClick: Xs,
        analyticsClick: ds,
        touchPressOn: os
      } = ss;
      return (0, gs.jsxs)("div", {
        className: "ShopHyperOffer",
        "data-pad-focusable": !0,
        ...(0, Ps.getAnalyticsClickAttributes)(ds),
        ...os ? (0, as.h)(Xs, os) : {
          onClick: Xs
        },
        children: [(0, gs.jsx)(Ys.b, {
          className: "ShopHyperOfferLogo"
        }), (0, gs.jsx)("div", {
          className: "ShopHyperOfferTitle",
          children: (0, gs.jsx)(bs.c, {
            text: null !== (Ms = vs(Fs)) && void 0 !== Ms ? Ms : ""
          })
        }), (0, gs.jsx)("div", {
          className: "ShopHyperOfferButton",
          children: (0, gs.jsx)(bs.c, {
            text: null !== (qs = vs(zs)) && void 0 !== qs ? qs : ""
          })
        })]
      })
    }
  },
  10798: (ss, Ms, qs) => {
    qs.d(Ms, {
      e: () => vs
    });
    var Ps = qs(25),
      as = qs(2685),
      Ys = qs(1666),
      bs = qs(1740),
      gs = qs(5550);
    const vs = async () => {
      if ((0, bs.n)()) {
        if (!0 !== await Ys.NotificationProvider.showPromptPopup({
            title: "controller:menusLeaveGameTitle",
            confirmText: "controller:menusLeaveGameLeave",
            cancelText: "controller:menusLeaveGameStay",
            destructive: !0
          }).getResult() || "inGame" !== Ps.d.get("gameState")) return
      }
      const ss = await (0, gs.c)();
      "stay" !== ss && "inGame" === Ps.d.get("gameState") && ("save" === ss && (0, gs.j)(), (0, as.d)())
    }
  },
  42412: (ss, Ms, qs) => {
    qs.d(Ms, {
      c: () => as
    });
    const Ps = 1e3;

    function as(ss, Ms) {
      const qs = performance.now() + ss;
      return 0 !== Ms && Math.abs(qs - Ms) < Ps ? Ms : qs
    }
  },
  42409: (ss, Ms, qs) => {
    qs.d(Ms, {
      d: () => Ys,
      f: () => bs
    });
    var Ps = qs(28),
      as = qs(1745);
    class Ys {
      constructor(ss, Ms) {
        this.sliceEvent = ss, this.slices = Ms, this.seq = 0
      }
      get(ss) {
        return this.slices[ss]
      }
      set(ss, Ms) {
        this.slices[ss] = Ms, Ps.l.ez(this.sliceEvent(ss), Ms, !0)
      }
      entry(ss) {
        return {
          seq: ++this.seq,
          at: performance.now(),
          wire: ss
        }
      }
    }

    function bs(ss, Ms) {
      return (0, as.b)(ss.sliceEvent(Ms), (() => ss.get(Ms)))
    }
  },
  42378: (ss, Ms, qs) => {
    qs.r(Ms), qs.d(Ms, {
      default: () => hM
    });
    var Ps = qs(60);
    const as = "bedwarsLobby";
    var Ys = qs(3841),
      bs = qs(41070),
      gs = qs(42386),
      vs = qs(1345),
      Fs = qs.n(vs),
      zs = qs(436),
      Xs = qs(422),
      ds = qs(747),
      os = qs(25),
      Bs = qs(10798),
      Os = qs(2431),
      is = qs(1713),
      Ds = qs(2334),
      ts = qs(1785),
      Gs = qs(1467),
      Zs = qs(42397),
      Us = qs(42401),
      Qs = qs(2500),
      Ws = qs(39622),
      Es = qs(42409),
      cs = qs(36485),
      Ss = qs(1552);
    const ps = "bedwarsOverlays:",
      Hs = {
        void: `${ps}diedVoid`,
        fall: `${ps}diedFall`,
        mob: `${ps}diedMob`,
        other: "respawnPage:youDied"
      };

    function Ks(ss, Ms) {
      return ss(Hs["player" === Ms ? "other" : Ms])
    }

    function ns(ss, Ms) {
      const [, qs, Ps, as, Ys] = Ms;
      return "spectated" === qs ? "" === as ? ss(`${ps}matchOver`) : ss(`${ps}teamWins`, {
        team: (0, cs.p)(ss, as)
      }) : "win" === qs ? ss(`${ps}victory`) : 0 === Ps || Ys.length <= 2 ? ss(`${ps}defeat`) : ss(`${ps}placeTitle`, {
        place: String(Ps)
      })
    }

    function Is(ss) {
      var Ms;
      const qs = null === (Ms = (0, Es.f)(ss, "hud").wire) || void 0 === Ms ? void 0 : Ms[0],
        {
          wire: Ps,
          lobbyAt: as
        } = (0, Es.f)(ss, "roundEnd"),
        Ys = (0, Ws.l)(as) > 0;
      return "ended" === qs && "roundEnd" === Ps[0] && "spectated" !== Ps[1] && Ys ? Ps : null
    }

    function ks(ss) {
      let {
        result: Ms
      } = ss;
      const {
        t: qs
      } = (0, Gs.H)(), Ps = Ms[3];
      return (0, Ss.jsxs)("div", {
        className: Fs()("BedwarsResultHeading", {
          Won: "win" === Ms[1]
        }),
        children: [(0, Ss.jsx)("div", {
          className: "BedwarsResultHeadingTitle FullyFancyText",
          children: ns(qs, Ms)
        }), "" !== Ps && (0, Ss.jsx)("div", {
          className: "BedwarsResultHeadingWinner SmallTextBold",
          style: (0, cs.s)(Ps),
          children: qs(`${ps}teamWins`, {
            team: (0, cs.p)(qs, Ps)
          })
        })]
      })
    }

    function xs(ss) {
      let {
        team: Ms,
        gone: qs = !1
      } = ss;
      return (0, Ss.jsx)("span", {
        className: Fs()("BedwarsBedIcon", {
          Gone: qs
        }),
        children: (0, Ss.jsx)(Qs.b, {
          itemName: (0, cs.j)(Ms),
          amount: 0
        })
      })
    }

    function Ls(ss) {
      var Ms;
      let {
        store: qs,
        variation: Ps
      } = ss;
      const {
        t: as
      } = (0, Gs.H)(), bs = (0, Es.f)(qs, "leaderboard"), gs = (0, Es.f)(qs, "spectators"), vs = (0, Us.p)(), [, Xs = "", ds = "", Os = "", , Ds = []] = null !== (Ms = (0, Es.f)(qs, "hud").wire) && void 0 !== Ms ? Ms : [], Qs = Ds.filter((ss => ss[3] > 0)), Ws = (0, cs.D)(Qs, Os);
      return (0, Ss.jsx)(Zs.i, {
        titleId: "bedwarsBoardTitle",
        title: as(`${ps}mode_${null!==Ps&&void 0!==Ps?Ps:"4v4v4v4"}`),
        className: Fs()("BedwarsBoard", {
          BedwarsBoardCols3: ls(Ds.length)
        }),
        leading: (0, Ss.jsxs)(ts.J, {
          className: "BedwarsBoardLeave",
          onClick: () => {
            (0, Bs.e)()
          },
          children: [(0, Ss.jsx)(is.c, {
            name: "arrow-left"
          }), " ", as(`${ps}leave`)]
        }),
        meta: (0, Ss.jsxs)(Ss.Fragment, {
          children: [Xs && (0, Ss.jsx)("span", {
            children: Xs
          }), ds && (0, Ss.jsx)("span", {
            className: "BedwarsBoardMutation",
            children: ds
          })]
        }),
        footer: (0, Ss.jsxs)(Ss.Fragment, {
          children: [(0, Ss.jsx)("span", {
            className: "BedwarsBoardWatching",
            children: gs.length > 0 && (0, Ss.jsxs)(Ss.Fragment, {
              children: [(0, Ss.jsx)(is.c, {
                name: "eye"
              }), " ", as(`${ps}watching`, {
                count: gs.length
              }), " ", (0, Ss.jsx)("span", {
                className: "BedwarsBoardWatchingNames",
                children: gs.map(vs).join(", ")
              })]
            })
          }), (0, Ss.jsx)(ts.c, {
            onClick: () => {
              (0, Ys.n)(), os.d.set({
                openEverythingMenuName: zs.q.LOBBY_LEADERBOARD
              })
            },
            children: as(`${ps}lobbyAndPlayers`)
          })]
        }),
        children: Ws.map((ss => (0, Ss.jsx)(Ts, {
          team: ss,
          mine: ss[0] === Os,
          rows: bs.filter((Ms => Ms[2] === ss[0]))
        }, ss[0])))
      })
    }

    function Ts(ss) {
      let {
        team: [Ms, qs, Ps, , as],
        mine: Ys,
        rows: bs
      } = ss;
      const {
        t: gs
      } = (0, Gs.H)(), vs = (0, Us.p)(), zs = (0, Us.j)(), Xs = (0, Os.h)("lobbyLeaderboardRows"), ds = (0, Os.h)("players"), os = [{
        key: "name",
        header: (0, Ss.jsxs)("span", {
          className: "MatchBoardTeam",
          children: [(0, Ss.jsxs)("span", {
            className: "BedwarsBoardTeamName",
            children: [(0, Ss.jsx)(xs, {
              team: Ms,
              gone: "gone" === qs
            }), (0, cs.p)(gs, Ms), Ys && (0, Ss.jsxs)("span", {
              className: "MatchBoardYou",
              children: [" \xb7 ", gs(`${ps}you`)]
            })]
          }), (0, Ss.jsxs)("span", {
            className: "BedwarsBoardBed",
            children: ["gone" !== qs && (0, Ss.jsxs)(Ss.Fragment, {
              children: [(0, Ss.jsx)(is.c, {
                name: "check"
              }), " ", gs(`${ps}bed`)]
            }), "gone" === qs && !as && gs(`${ps}alive`, {
              players: String(Ps)
            }), "gone" === qs && as && gs(`${ps}out`)]
          })]
        })
      }, {
        key: "kills",
        header: (0, Ss.jsx)("abbr", {
          title: gs(`${ps}kills`),
          children: gs(`${ps}killsShort`)
        })
      }, {
        key: "finalKills",
        header: (0, Ss.jsx)("abbr", {
          title: gs(`${ps}finalKills`),
          children: gs(`${ps}finalKillsShort`)
        })
      }, {
        key: "beds",
        header: (0, Ss.jsx)("abbr", {
          title: gs(`${ps}bedsBroken`),
          children: gs(`${ps}bedsShort`)
        })
      }];
      return (0, Ss.jsx)(Zs.f, {
        className: Fs()("BedwarsBoardCard", {
          Mine: Ys
        }),
        columns: os,
        teamStyle: (0, cs.s)(Ms),
        rows: bs,
        getRowKey: ss => ss[0],
        renderRow: ss => {
          let [Ms, qs, , Ps, as, Ys, bs] = ss;
          return (0, Ss.jsx)(Zs.e, {
            playerId: Ms,
            name: As(ds.byId[Ms], vs(qs)),
            mine: Ms === zs,
            dead: "alive" !== bs,
            note: fs(Xs[Ms]),
            values: [Ps, as, Ys]
          })
        }
      })
    }

    function ls(ss) {
      return 3 === ss || 5 === ss || 6 === ss
    }

    function As(ss, Ms) {
      var qs;
      if ((null === ss || void 0 === ss ? void 0 : ss.name) !== Ms) return Ms;
      const Ps = null === (qs = ss.cosmetics) || void 0 === qs ? void 0 : qs.nameColour;
      return (0, Ss.jsx)(Ds.c, {
        text: (0, Xs.u)(ss.ranks, Ms, Ps === ds.c ? void 0 : Ps)
      })
    }

    function fs(ss) {
      var Ms, qs;
      const Ps = null === ss || void 0 === ss || null === (Ms = ss.values) || void 0 === Ms ? void 0 : Ms.rank,
        as = null === ss || void 0 === ss || null === (qs = ss.values) || void 0 === qs ? void 0 : qs.mmrDisplay;
      return void 0 === Ps || void 0 === as ? null : (0, Ss.jsxs)(Ss.Fragment, {
        children: [(0, Ss.jsx)(Ds.c, {
          text: Ps
        }), " \xb7 ", (0, Ss.jsx)(Ds.c, {
          text: as
        })]
      })
    }
    var Rs = qs(42412);
    const ys = ["bedDestroyed", "teamEliminated", "upgrade", "alarm", "death"];

    function Cs(ss) {
      return `bedwars:${ss}`
    }
    class es extends Es.d {
      constructor() {
        super(Cs, {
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
      BX(ss, Ms) {
        switch (ss) {
          case "bedwarsHud":
            return this.receiveHud(Ms), !0;
          case as: {
            const ss = Ms;
            return this.set("lobby", {
              wire: ss,
              startsAt: "lobby" === ss[0] ? (0, Rs.c)(ss[2], this.get("lobby").startsAt) : 0
            }), !0
          }
          case "bedwarsRoundEnd": {
            const ss = Ms;
            return this.set("roundEnd", {
              wire: ss,
              lobbyAt: "roundEnd" === ss[0] ? performance.now() + ss[9] : 0
            }), !0
          }
          case "bedwarsLeaderboard": {
            const [ss, qs] = Ms;
            return this.set("leaderboard", ss), this.set("spectators", qs), !0
          }
          case "bedwarsEvent":
            return this.receiveEvent(Ms), !0;
          default:
            return !1
        }
      }
      receiveHud(ss) {
        var Ms;
        const qs = this.get("hud"),
          Ps = (null === (Ms = qs.wire) || void 0 === Ms ? void 0 : Ms[0]) === ss[0];
        if (qs.wire && !Ps && "lobby" === ss[0]) {
          for (const ss of ys) this.set(ss, null);
          this.set("eliminations", [])
        }
        const as = new Map(Ps && qs.wire ? qs.wire[6].map(((ss, Ms) => {
            let [Ps] = ss;
            return [Ps, qs.scheduleAt[Ms]]
          })) : []),
          [Ys, bs] = ss[7];
        this.set("hud", {
          wire: ss,
          scheduleAt: ss[6].map((ss => {
            var Ms;
            let [qs, Ps] = ss;
            return (0, Rs.c)(Ps, null !== (Ms = as.get(qs)) && void 0 !== Ms ? Ms : 0)
          })),
          shrinkAt: "scheduled" === Ys ? (0, Rs.c)(bs, qs.shrinkAt) : 0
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
            const Ms = this.entry(ss);
            this.set("teamEliminated", Ms), this.set("eliminations", [...this.get("eliminations"), Ms]);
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
    var hs = qs(42416),
      Ns = qs(42420),
      us = qs(42424);

    function Vs(ss) {
      let {
        store: Ms,
        votes: qs
      } = ss;
      const Ps = (0, Es.f)(Ms, "lobby");
      if ("lobby" !== Ps.wire[0]) return null;
      const as = Ps.wire;
      return (0, Ss.jsx)(hs.d, {
        status: (0, Ss.jsx)(ws, {
          wire: as,
          startsAt: Ps.startsAt
        }),
        cards: as[7].length > 0 && (0, Ss.jsx)(us.e, {
          maps: as[7],
          myVoteWeight: as[8],
          votes: qs,
          imageDir: "bedwars",
          className: "BedwarsVoteStrip",
          mutationLabel: ss => "" === ss ? null : ss
        })
      })
    }
    const ws = (0, Ps.memo)((function(ss) {
      let {
        wire: Ms,
        startsAt: qs
      } = ss;
      const [, Ps, , as, Ys, bs, gs] = Ms, {
        t: vs
      } = (0, Gs.H)();
      return (0, Ss.jsxs)(Ns.i, {
        waiting: "waiting" === Ps,
        startsAt: qs,
        children: [bs.length > 0 && (0, Ss.jsxs)("span", {
          className: "BedwarsLobbyTeams",
          children: [(0, Ss.jsx)("span", {
            className: "BedwarsLobbyPads",
            children: bs.map((ss => {
              let [Ms, qs, Ps] = ss;
              return (0, Ss.jsx)(Ns.d, {
                className: "BedwarsLobbyPad",
                label: gs === Ms ? (0, cs.p)(vs, Ms) : void 0,
                title: (0, cs.p)(vs, Ms),
                count: qs,
                cap: Ps,
                mine: gs === Ms,
                style: (0, cs.s)(Ms)
              }, Ms)
            }))
          }), (0, Ss.jsx)(Ns.k, {
            onPad: "" !== gs
          })]
        }), 0 === bs.length && (0, Ss.jsx)(Ns.g, {
          count: as,
          max: Ys
        })]
      })
    }));
    var rs = qs(1777),
      ms = qs(39512),
      sM = qs(36604),
      MM = qs(42427),
      qM = qs(42436);

    function PM(ss) {
      let {
        moments: Ms
      } = ss;
      const {
        t: qs
      } = (0, Gs.H)(), {
        isTouchScreen: Ps
      } = (0, os.p)(["isTouchScreen"]), {
        bedLost: as,
        stamp: Ys
      } = Ms;
      return (0, Ss.jsxs)(Ss.Fragment, {
        children: [null !== as && (0, Ss.jsx)("div", {
          className: "BedwarsBedLostEdge"
        }, as), null !== Ys && (0, Ss.jsx)(qM.c, {
          place: Ps ? "BelowCrosshair" : "OverHotbar",
          children: (0, Ss.jsxs)("div", {
            className: "BedwarsFinalKillStamp",
            children: [(0, Ss.jsxs)("b", {
              className: "SmallTextBold",
              children: [(0, Ss.jsx)(is.c, {
                name: "skull"
              }), qs(`${cs.f}finalKill`)]
            }), (0, Ss.jsx)("span", {
              className: "SmallTextBold",
              children: Ys.victimName
            })]
          }, Ys.id)
        })]
      })
    }

    function aM(ss) {
      let {
        myTeam: Ms
      } = ss;
      const {
        t: qs
      } = (0, Gs.H)();
      return (0, Ss.jsxs)("div", {
        className: "BedwarsBedLostBanner",
        children: [(0, Ss.jsxs)("div", {
          className: "BedwarsBedLostTitle FullyFancyText",
          children: [(0, Ss.jsx)("span", {
            className: "BedwarsBedLostItem",
            children: (0, Ss.jsx)(Qs.b, {
              itemName: (0, cs.j)(Ms),
              amount: 0
            })
          }), qs(`${cs.f}yourBedDestroyed`)]
        }), (0, Ss.jsx)("div", {
          className: "BedwarsBedLostSub SmallTextBold",
          children: qs(`${cs.f}noMoreRespawns`)
        })]
      })
    }

    function YM(ss) {
      let {
        hud: Ms,
        wire: qs,
        moments: as
      } = ss;
      const [Ys, bs] = (0, Ps.useState)(null), [gs, vs] = (0, Ps.useState)(null), {
        top: Fs
      } = (0, sM.o)(gs, Ys);
      (0, MM.b)(gs, Fs);
      const [, , , zs, , Xs, ds, os] = qs, Bs = "scheduled" === os[0] && (0 === ds.length || Ms.shrinkAt < Ms.scheduleAt[0]);
      return (0, Ss.jsxs)("div", {
        ref: bs,
        className: "BedwarsTopHud",
        style: null === Fs ? void 0 : {
          top: Fs
        },
        children: [(0, Ss.jsxs)("div", {
          ref: vs,
          className: "BedwarsTopStatus",
          children: [(0, Ss.jsx)("div", {
            className: "BedwarsTeamStrip",
            children: (0, cs.D)(Xs, zs).map((ss => (0, Ss.jsx)(bM, {
              team: ss,
              mine: ss[0] === zs,
              flashing: as.flashes.has(ss[0])
            }, ss[0])))
          }), (0, Ss.jsxs)("div", {
            className: "BedwarsPhaseRow",
            children: [ds.length > 0 && !Bs && (0, Ss.jsx)(gM, {
              phase: ds[0][0],
              endsAt: Ms.scheduleAt[0]
            }), "collapsing" === os[0] && (0, Ss.jsx)(vM, {
              endsAt: 0
            }), Bs && (0, Ss.jsx)(vM, {
              endsAt: Ms.shrinkAt
            })]
          })]
        }), null !== as.bedLost && (0, Ss.jsx)(aM, {
          myTeam: zs
        }, as.bedLost), null !== as.toast && (0, Ss.jsx)(FM, {
          toast: as.toast
        }, as.toast.id)]
      })
    }

    function bM(ss) {
      let {
        team: Ms,
        mine: qs,
        flashing: Ps
      } = ss;
      const {
        t: as
      } = (0, Gs.H)(), {
        isTouchScreen: Ys
      } = (0, os.p)(["isTouchScreen"]), [bs, gs, vs, zs, Xs] = Ms, ds = "gone" !== gs;
      return (0, Ss.jsxs)("div", {
        className: Fs()("BedwarsTeamChip", {
          Mine: qs,
          Out: Xs,
          NoBed: !ds && !Xs,
          Flash: Ps
        }),
        style: (0, cs.s)(bs),
        children: [Xs && (0, Ss.jsx)(is.c, {
          name: "xmark",
          className: "BedwarsTeamChipX"
        }), !Xs && ds && (0, Ss.jsx)("span", {
          className: "BedwarsTeamChipBed",
          children: (0, Ss.jsx)(Qs.b, {
            itemName: (0, cs.j)(bs),
            amount: 0
          })
        }), !Xs && !ds && (0, Ss.jsx)("span", {
          className: "BedwarsTeamChipCount",
          children: vs
        }), !Xs && zs > 1 && (0, Ss.jsx)("span", {
          className: "BedwarsTeamChipPips",
          children: Array.from({
            length: zs
          }, ((ss, Ms) => (0, Ss.jsx)("i", {
            className: Fs()({
              On: Ms < vs
            })
          }, Ms)))
        }), qs && !Ys && (0, Ss.jsx)("span", {
          className: "BedwarsYouTag",
          children: as(`${cs.f}you`)
        })]
      })
    }

    function gM(ss) {
      let {
        phase: Ms,
        endsAt: qs
      } = ss;
      const {
        t: Ps
      } = (0, Gs.H)(), as = (0, Ws.l)(qs), Ys = (0, cs.z)(Ms);
      return (0, Ss.jsxs)("div", {
        className: Fs()("BedwarsPhaseChip SmallTextBold", {
          Red: "bedsGone" === Ms,
          Pulse: as <= 10
        }),
        children: [null !== Ys && (0, Ss.jsx)("span", {
          className: "BedwarsPhaseItem",
          children: (0, Ss.jsx)(Qs.b, {
            itemName: Ys,
            amount: 0
          })
        }), null === Ys && (0, Ss.jsx)(is.c, {
          name: "shield-halved",
          className: "BedwarsPhaseIcon"
        }), (0, Ss.jsx)("span", {
          children: (0, cs.m)(Ps, Ms)
        }), (0, Ss.jsx)("b", {
          children: (0, Ws.d)(as)
        })]
      })
    }

    function vM(ss) {
      let {
        endsAt: Ms
      } = ss;
      const {
        t: qs
      } = (0, Gs.H)(), Ps = (0, Ws.l)(Ms);
      return (0, Ss.jsxs)("div", {
        className: Fs()("BedwarsPhaseChip Red SmallTextBold", {
          Pulse: 0 !== Ms && Ps <= 10
        }),
        children: [(0, Ss.jsx)(is.c, {
          name: "triangle-exclamation",
          className: "BedwarsPhaseIcon"
        }), (0, Ss.jsx)("span", {
          children: qs(0 === Ms ? `${cs.f}arenaCollapsing` : `${cs.f}arenaCollapse`)
        }), 0 !== Ms && (0, Ss.jsx)("b", {
          children: (0, Ws.d)(Ps)
        })]
      })
    }

    function FM(ss) {
      let {
        toast: Ms
      } = ss;
      const {
        accent: qs,
        iconItem: Ps,
        icon: as = "arrow-up",
        title: Ys,
        sub: bs
      } = Ms, gs = "team" in qs ? qs.team : null;
      return (0, Ss.jsxs)("div", {
        className: Fs()("BedwarsToast SmallTextBold", "tone" in qs ? qs.tone : "Team"),
        style: null === gs ? void 0 : (0, cs.s)(gs),
        children: [null !== Ps && (0, Ss.jsx)("span", {
          className: "BedwarsToastItem",
          children: (0, Ss.jsx)(Qs.b, {
            itemName: Ps,
            amount: 0
          })
        }), null === Ps && (0, Ss.jsx)(is.c, {
          name: as,
          className: "BedwarsToastIcon"
        }), (0, Ss.jsx)("span", {
          className: "BedwarsToastTitle",
          children: Ys
        }), "" !== bs && (0, Ss.jsx)("span", {
          className: "BedwarsToastSub",
          children: bs
        })]
      })
    }
    var zM = qs(3819),
      XM = qs(39585),
      dM = qs(42442);
    const oM = "BedwarsWalletAboveBars";
    let BM = 1;

    function OM() {
      const ss = (0, zM.i)("currencyAmounts");
      return ss ? (0, Ss.jsx)(XM.g, {
        placement: "statBars",
        children: (0, Ss.jsx)(JM, {
          currencies: ss
        })
      }) : null
    }

    function JM(ss) {
      let {
        currencies: Ms
      } = ss;
      const [qs, as] = (0, Ps.useState)(null), [Ys, bs] = (0, Ps.useState)(null), gs = function(ss, Ms) {
        const [qs, as] = (0, Ps.useState)(!1);
        return (0, Ps.useLayoutEffect)((() => {
          const qs = null === ss || void 0 === ss ? void 0 : ss.closest(".BottomScreenStatBarList");
          if (!ss || !Ms || !qs) return;
          const Ps = () => {
            const Ps = qs.getBoundingClientRect(),
              Ys = qs.querySelector(".BottomScreenStatBarWrapper"),
              bs = Ps.left + Ms.getBoundingClientRect().width,
              gs = Ys ? Ys.getBoundingClientRect().left - 8 : Ps.right;
            as(gs - bs < ss.scrollWidth)
          };
          Ps();
          const Ys = new ResizeObserver(Ps);
          Ys.observe(qs), Ys.observe(ss), Ys.observe(Ms);
          const bs = new MutationObserver(Ps);
          return bs.observe(qs, {
            childList: !0
          }), () => {
            Ys.disconnect(), bs.disconnect()
          }
        }), [ss, Ms]), (0, Ps.useEffect)((() => (document.body.classList.toggle(oM, qs), () => {
          document.body.classList.remove(oM)
        })), [qs]), qs
      }(qs, Ys), vs = function(ss) {
        const Ms = (0, Os.f)("inventory", cs.x),
          qs = (0, Ps.useRef)(!1);
        null === Ms ? qs.current = !1 : !qs.current && (0, cs.y)(ss, Ms) && (qs.current = !0);
        const as = qs.current ? Ms : null;
        return (0, Ps.useMemo)((() => (0, cs.H)(ss, as)), [ss, as])
      }(Ms), Xs = function(ss) {
        var Ms, qs;
        const {
          openEverythingMenuName: as
        } = (0, os.p)(["openEverythingMenuName"]), Ys = as === zs.q.SHOP, [bs, gs] = (0, Ps.useState)([]), vs = (0, Ps.useRef)({}), Fs = (0, Ps.useRef)({}), Xs = (0, Ps.useRef)(0);
        (0, Ps.useEffect)((() => {
          let Ms = !1;
          for (const Ps of cs.c) {
            const as = ss[Ps],
              bs = vs.current[Ps];
            var qs;
            if (vs.current[Ps] = as, void 0 !== bs && as > bs && !Ys) Fs.current[Ps] = (null !== (qs = Fs.current[Ps]) && void 0 !== qs ? qs : 0) + as - bs, Ms = !0
          }
          Ms && (window.clearTimeout(Xs.current), Xs.current = window.setTimeout((() => {
            const ss = performance.now(),
              Ms = cs.c.flatMap((Ms => {
                var qs;
                const Ps = null !== (qs = Fs.current[Ms]) && void 0 !== qs ? qs : 0;
                return Ps > 0 ? [{
                  id: BM++,
                  currency: Ms,
                  amount: Ps,
                  until: ss + 1200
                }] : []
              }));
            Fs.current = {}, gs((qs => [...qs.filter((Ms => {
              let {
                until: qs
              } = Ms;
              return qs > ss
            })), ...Ms]))
          }), 600))
        }), [ss, Ys]), (0, Ps.useEffect)((() => () => {
          window.clearTimeout(Xs.current)
        }), []);
        const ds = performance.now(),
          Bs = bs.filter((ss => {
            let {
              until: Ms
            } = ss;
            return Ms > ds
          }));
        return (0, dM.e)(null !== (Ms = null === (qs = Bs[0]) || void 0 === qs ? void 0 : qs.until) && void 0 !== Ms ? Ms : 0), Bs
      }((0, Ps.useMemo)((() => (0, cs.H)(Ms, null)), [Ms]));
      return (0, Ss.jsxs)(Ss.Fragment, {
        children: [(0, Ss.jsx)("span", {
          ref: bs,
          className: "BedwarsWalletReach"
        }), (0, Ss.jsx)("div", {
          ref: as,
          className: Fs()("BedwarsWallet", {
            AboveBars: gs
          }),
          children: cs.c.map((ss => {
            const Ms = vs[ss];
            return (0, Ss.jsxs)("div", {
              className: Fs()("BedwarsWalletChip", {
                Zero: 0 === Ms
              }),
              children: [(0, Ss.jsx)("span", {
                className: "BedwarsWalletIcon",
                children: (0, Ss.jsx)(Qs.b, {
                  itemName: ss,
                  amount: 0
                })
              }), (0, Ss.jsx)("span", {
                className: "BedwarsWalletAmount SmallTextBold",
                children: Ms
              }), Xs.filter((Ms => Ms.currency === ss)).map((ss => (0, Ss.jsx)("span", {
                className: "BedwarsWalletFloater SmallTextBold",
                children: `+${ss.amount}`
              }, ss.id)))]
            }, ss)
          }))
        })]
      })
    }
    var iM = qs(39677),
      DM = qs(42450);
    const tM = {
      shown: null,
      waiting: []
    };
    let GM = 1;

    function ZM(ss) {
      var Ms, qs;
      const {
        t: as
      } = (0, Gs.H)(), Ys = (0, Us.p)(), bs = (0, Us.j)(), [gs, vs] = (0, Ps.useState)(tM), Fs = (0, Ps.useRef)(0), [, zs] = (0, Ps.useReducer)((ss => ss + 1), 0), [Xs, ds] = (0, Ps.useState)(new Map), [os, Bs] = (0, Ps.useState)(null), [is, Ds] = (0, Ps.useState)(null), ts = (0, Ps.useRef)(null);
      ts.current ??= UM(ss.get("hud"));
      const Zs = ss => {
        const Ms = performance.now();
        vs((qs => function(ss, Ms) {
          return {
            ...ss,
            waiting: [...ss.waiting, Ms].slice(-4)
          }
        }(qs, {
          ...ss,
          id: GM++,
          at: Ms
        })))
      };
      (0, iM.d)((() => {
        const ss = performance.now(),
          Ms = Fs.current <= ss;
        Fs.current = ss + 4e3, Ms && zs()
      }));
      const Qs = ss => {
          ds((Ms => new Map(Ms).set(ss, performance.now() + 1600)))
        },
        Ws = (0, Ps.useRef)(null);
      (0, Os.c)("localPlayerAliveSet", (Ms => {
        var qs;
        if (!Ms) return void(Ws.current ??= performance.now());
        const Ps = ss.get("death"),
          bs = Ws.current;
        if (Ws.current = null, null === bs || !Ps || !(0, DM.b)(Ps.at, bs)) return;
        const [, gs, zs, Xs, ds, os, , , Bs] = Ps.wire;
        if (Bs || "match" !== (null === (qs = ss.get("hud").wire) || void 0 === qs ? void 0 : qs[0])) return;
        const Os = "player" === gs && "" !== zs,
          is = {
            id: GM++,
            at: performance.now(),
            accent: Os ? {
              team: ds
            } : {
              tone: "Red"
            },
            iconItem: Os && "" !== os ? os : null,
            icon: "skull",
            title: Os ? as("respawnPage:killedBy", {
              name: Ys(Xs)
            }) : Ks(as, gs),
            sub: Os ? os : "" === Xs ? "" : as(`${ps}lastHitBy`, {
              name: Ys(Xs)
            })
          };
        Fs.current = 0, vs((ss => function(ss, Ms) {
          return {
            shown: {
              toast: Ms,
              until: Ms.at + 3e3
            },
            waiting: ss.waiting
          }
        }(ss, is)))
      })), (0, rs.f)(Cs("bedDestroyed"), (ss => {
        if (!ss) return;
        const [, Ms, qs, , Ps, , bs] = ss.wire;
        bs ? Bs({
          until: performance.now() + 2500,
          value: ss.seq
        }) : (Qs(Ms), "phase" !== qs && Zs({
          accent: {
            team: Ms
          },
          iconItem: (0, cs.j)(Ms),
          title: as(`${cs.f}bedDestroyed`, {
            team: (0, cs.p)(as, Ms)
          }),
          sub: "" === Ps ? "" : as(`${cs.f}byPlayer`, {
            name: Ys(Ps)
          })
        }))
      })), (0, rs.f)(Cs("teamEliminated"), (Ms => {
        var qs;
        const Ps = null === (qs = ss.get("hud").wire) || void 0 === qs ? void 0 : qs[3];
        if (!Ms || Ms.wire[1] === Ps) return;
        const Ys = Ms.wire[1];
        Qs(Ys), Zs({
          accent: {
            team: Ys
          },
          iconItem: (0, cs.j)(Ys),
          title: as(`${cs.f}teamEliminated`, {
            team: (0, cs.p)(as, Ys)
          }),
          sub: ""
        })
      })), (0, rs.f)(Cs("finalKills"), (ss => {
        const Ms = ss.at(-1);
        Ms && Ms.wire[1] === bs && Ds({
          until: performance.now() + 1800,
          value: {
            id: Ms.seq,
            victimName: Ys(Ms.wire[5])
          }
        })
      })), (0, rs.f)(Cs("upgrade"), (ss => {
        if (!ss) return;
        const [, Ms, qs, Ps, gs] = ss.wire;
        if (Ms === bs) return;
        const vs = (0, cs.t)(as, Ps, gs);
        Zs({
          accent: {
            tone: "Cyan"
          },
          iconItem: null,
          title: "" === Ms ? as(`${cs.f}upgradeFree`, {
            upgrade: vs
          }) : as(`${cs.f}upgradeBought`, {
            name: Ys(qs),
            upgrade: vs
          }),
          sub: ""
        })
      })), (0, rs.f)(Cs("hud"), (ss => {
        var Ms;
        const qs = UM(ss),
          Ps = performance.now();
        if ("match" === (null === (Ms = ss.wire) || void 0 === Ms ? void 0 : Ms[0]))
          for (const [bs, gs] of null !== (Ys = ts.current) && void 0 !== Ys ? Ys : []) {
            var Ys;
            !qs.has(bs) && gs <= Ps + 2e3 && Zs({
              accent: {
                tone: "bedsGone" === bs ? "Red" : "Cyan"
              },
              iconItem: (0, cs.z)(bs),
              title: (0, cs.m)(as, bs),
              sub: as(`${cs.f}phaseReached_${bs}`)
            })
          }
        ts.current = qs
      }));
      const Es = performance.now(),
        Ss = Fs.current > Es,
        {
          shown: Hs
        } = gs,
        ns = null !== Hs && Hs.until > Es;
      (0, Ps.useEffect)((() => {
        const ss = performance.now();
        vs((Ms => function(ss, Ms, qs) {
          const {
            shown: Ps,
            waiting: as
          } = ss, Ys = null !== Ps && Ps.until > Ms;
          if (qs > Ms) return Ys ? {
            shown: null,
            waiting: as.length < 4 ? [Ps.toast, ...as] : as
          } : ss;
          if (Ys) return ss;
          const bs = as.filter((ss => {
            let {
              at: Ps
            } = ss;
            return Ms - Math.max(Ps, qs) < 15e3
          }));
          if (0 === bs.length) return null === Ps && 0 === as.length ? ss : tM;
          const [gs, ...vs] = bs;
          return {
            shown: {
              toast: gs,
              until: Ms + (vs.length > 0 ? 2e3 : 3e3)
            },
            waiting: vs
          }
        }(Ms, ss, Fs.current)))
      }), [gs, ns, Ss]);
      const Is = new Map([...Xs].filter((ss => {
          let [, Ms] = ss;
          return Ms > Es
        }))),
        ks = [ns ? Hs.until : 0, ...Is.values(), null !== (Ms = null === os || void 0 === os ? void 0 : os.until) && void 0 !== Ms ? Ms : 0, null !== (qs = null === is || void 0 === is ? void 0 : is.until) && void 0 !== qs ? qs : 0, Ss && gs.waiting.length > 0 ? Fs.current : 0].filter((ss => ss > Es));
      return (0, dM.e)(ks.length > 0 ? Math.min(...ks) : 0), {
        toast: ns ? Hs.toast : null,
        flashes: Is,
        bedLost: os && os.until > Es ? os.value : null,
        stamp: is && is.until > Es ? is.value : null
      }
    }

    function UM(ss) {
      var Ms, qs;
      return new Map((null !== (Ms = null === (qs = ss.wire) || void 0 === qs ? void 0 : qs[6]) && void 0 !== Ms ? Ms : []).map(((Ms, qs) => {
        let [Ps] = Ms;
        return [Ps, ss.scheduleAt[qs]]
      })))
    }

    function QM(ss) {
      let {
        store: Ms
      } = ss;
      const qs = (0, Es.f)(Ms, "hud"),
        as = (0, Us.l)(),
        Ys = ZM(Ms),
        {
          t: bs
        } = (0, Gs.H)();
      ! function(ss, Ms) {
        (0, Ps.useEffect)((() => (0, ms.p)({
          mark: (qs, Ps) => function(ss, Ms, qs, Ps) {
            const as = null === Ms.victim.id ? (0, cs.A)(Ms.withItem) : null;
            if (null !== as) return {
              tag: null,
              className: "BedwarsBedRow",
              victimName: Ps(`${cs.f}bedRow`, {
                team: (0, cs.p)(Ps, as)
              })
            };
            const Ys = Ms.killer.id !== Ms.victim.id && ss.get("leaderboard").some((ss => {
              let [qs] = ss;
              return qs === Ms.killer.id
            }));
            return ss.get("finalKills").some((ss => {
              let {
                at: Ps,
                wire: as
              } = ss;
              return as[4] === Ms.victim.id && (!Ys || as[1] === Ms.killer.id) && Math.abs(Ps - qs) < 1e3
            })) ? {
              tag: Ps(`${cs.f}finalTag`),
              className: null,
              victimName: null
            } : null
          }(ss, qs, Ps, Ms)
        })), [ss, Ms]), (0, rs.f)(Cs("finalKills"), ms.k)
      }(Ms, bs);
      const gs = qs.wire;
      if (!gs || "match" !== gs[0] || as) return null;
      const vs = gs[4];
      return (0, Ss.jsxs)("div", {
        className: "BedwarsHud",
        children: [(0, Ss.jsx)(YM, {
          hud: qs,
          wire: gs,
          moments: Ys
        }), !vs && (0, Ss.jsxs)(Ss.Fragment, {
          children: [(0, Ss.jsx)(OM, {}), (0, Ss.jsx)(PM, {
            moments: Ys
          })]
        })]
      })
    }
    var WM = qs(42457),
      EM = qs(36599),
      cM = qs(42461);

    function SM(ss) {
      var Ms;
      let {
        store: qs,
        state: Ps
      } = ss;
      const {
        t: as
      } = (0, Gs.H)(), Ys = (0, Us.p)(), bs = (0, DM.d)((0, Es.f)(qs, "death"), Ps.alive), gs = (0, Es.f)(qs, "hud").wire, vs = Is(qs);
      (0, EM.f)(Ps.showing);
      const [, zs = "other", Xs = "", ds = "", os = "", Bs = "", Os = []] = null !== bs && void 0 !== bs ? bs : [], is = "player" === zs && "" !== Xs, Ds = null === gs || void 0 === gs || null === (Ms = gs[5].find((ss => {
        let [Ms] = ss;
        return Ms === gs[3]
      }))) || void 0 === Ms ? void 0 : Ms[1], ts = is && (0, Ss.jsxs)(Ss.Fragment, {
        children: [Bs && (0, Ss.jsxs)(Ss.Fragment, {
          children: [(0, Ss.jsx)("span", {
            className: "BedwarsDeathItem",
            children: (0, Ss.jsx)(Qs.b, {
              itemName: Bs,
              amount: 0
            })
          }), (0, Ss.jsx)("span", {
            children: Bs
          }), (0, Ss.jsx)("span", {
            children: "\xb7"
          })]
        }), (0, Ss.jsx)(xs, {
          team: os
        }), (0, Ss.jsx)("span", {
          children: (0, cs.p)(as, os)
        })]
      }), Zs = !is && "" !== ds && as(`${ps}lastHitBy`, {
        name: Ys(ds)
      });
      return (0, Ss.jsxs)("div", {
        className: "BedwarsDeathCard MatchDeathCard",
        style: is ? (0, cs.s)(os) : void 0,
        children: [vs && (0, Ss.jsx)("div", {
          className: "BedwarsDeathResult",
          children: (0, Ss.jsx)(ks, {
            result: vs
          })
        }), (0, Ss.jsx)(cM.b, {
          killerId: is ? Xs : null,
          eyebrow: is && as(`${ps}killedBy`),
          title: is ? Ys(ds) : Ks(as, zs),
          detail: ts || Zs,
          state: Ps
        }), (0, Ss.jsxs)("div", {
          className: "BedwarsDeathLife",
          children: [gs && Ds && (0, Ss.jsxs)("span", {
            className: Fs()("BedwarsDeathChip SmallTextBold", "gone" === Ds ? "Bad" : "Good"),
            children: [(0, Ss.jsx)(xs, {
              team: gs[3],
              gone: "gone" === Ds
            }), as("gone" === Ds ? `${ps}bedGoneLastLife` : `${ps}bedSafe`)]
          }), bs && Os.map((ss => (0, Ss.jsx)(pM, {
            loss: ss
          }, ss[0]))), bs && 0 === Os.length && (0, Ss.jsx)("span", {
            className: "BedwarsDeathChip SmallTextBold Dim",
            children: as(`${ps}nothingLost`)
          })]
        }), (0, Ss.jsx)("div", {
          className: "BedwarsDeathStatus FullyFancyText",
          children: Ps.status
        })]
      })
    }

    function pM(ss) {
      let {
        loss: [Ms, qs, Ps]
      } = ss;
      const {
        t: as
      } = (0, Gs.H)();
      return (0, Ss.jsxs)("span", {
        className: "BedwarsDeathChip SmallTextBold",
        children: ["" !== Ps && (0, Ss.jsx)("span", {
          className: "BedwarsDeathItem",
          children: (0, Ss.jsx)(Qs.b, {
            itemName: `${Ps} ${Ms}`,
            amount: 0
          })
        }), as(`${ps}tool_${Ms}`), ": ", (0, Ss.jsx)("s", {
          children: qs
        }), "" !== Ps && ` \u2192 ${Ps}`]
      })
    }

    function HM(ss) {
      var Ms;
      let {
        store: qs,
        actions: Ps,
        showing: as
      } = ss;
      const {
        t: Ys
      } = (0, Gs.H)(), bs = (0, Es.f)(qs, "hud").wire, gs = (0, Es.f)(qs, "eliminations"), vs = (0, Es.f)(qs, "leaderboard"), Fs = Is(qs), zs = (0, Us.j)(), Xs = null !== bs && (null !== Fs || "match" === bs[0] && bs[4]) && "" !== bs[3];
      if ((0, EM.f)(as && Xs), !bs || !Xs) return (0, Ss.jsx)(Ss.Fragment, {
        children: Ps
      });
      const ds = bs[3],
        os = null === (Ms = gs.find((ss => ss.wire[1] === ds))) || void 0 === Ms ? void 0 : Ms.wire,
        Bs = vs.find((ss => ss[0] === zs));
      return (0, Ss.jsxs)("div", {
        className: "BedwarsEliminated",
        children: [(0, Ss.jsxs)("div", {
          className: "BedwarsEliminatedCard",
          children: [Fs && (0, Ss.jsx)(ks, {
            result: Fs
          }), !Fs && (0, Ss.jsxs)(Ss.Fragment, {
            children: [(0, Ss.jsxs)("div", {
              className: "BedwarsEliminatedTitle FullyFancyText",
              children: [(0, Ss.jsx)(is.c, {
                name: "skull"
              }), Ys(`${ps}eliminated`)]
            }), (0, Ss.jsxs)("div", {
              className: "BedwarsEliminatedPlace FullyFancyText",
              children: [os && (0, Ss.jsxs)(Ss.Fragment, {
                children: ["#", os[2], " ", (0, Ss.jsx)("span", {
                  children: Ys(`${ps}ofTeams`, {
                    teams: String(os[3])
                  })
                })]
              }), !os && (0, Ss.jsx)("span", {
                children: Ys(`${ps}teamPlaysOn`)
              })]
            })]
          }), Bs && (0, Ss.jsxs)("div", {
            className: "BedwarsEliminatedStats",
            children: [(0, Ss.jsx)(Us.i, {
              value: String(Bs[4]),
              label: Ys(`${ps}finalKills`)
            }), (0, Ss.jsx)(Us.i, {
              value: String(Bs[5]),
              label: Ys(`${ps}bedsBroken`)
            }), (0, Ss.jsx)(Us.i, {
              value: String(Bs[3]),
              label: Ys(`${ps}kills`)
            })]
          })]
        }), (0, Ss.jsx)("div", {
          className: "BedwarsEliminatedActions",
          children: Ps
        })]
      })
    }
    var KM = qs(2685),
      nM = qs(36563),
      IM = qs(39595),
      kM = qs(39598),
      xM = qs(36418),
      LM = qs(5876),
      TM = qs(42465);

    function lM(ss) {
      var Ms;
      let {
        store: qs
      } = ss;
      const as = (0, Es.f)(qs, "roundEnd"),
        [Ys, , , bs = ""] = null !== (Ms = (0, Es.f)(qs, "hud").wire) && void 0 !== Ms ? Ms : [],
        gs = (0, Os.h)("localPlayerAlive"),
        vs = (0, Ws.l)(as.lobbyAt),
        Fs = (0, Us.l)(),
        [zs, Xs] = (0, Ps.useState)(0),
        {
          isUiHidden: ds
        } = (0, os.p)(["isUiHidden"]),
        Bs = !1 === (0, IM.h)(),
        is = "roundEnd" === as.wire[0] && "ended" === Ys && gs && vs > 0 && !Fs && zs !== as.lobbyAt && !ds && Bs;
      return (0, EM.o)(is), (0, Ss.jsx)(xM.b, {
        showing: is,
        globallyUniqueKey: "BedwarsResults",
        children: "roundEnd" === as.wire[0] && (0, Ss.jsx)(AM, {
          wire: as.wire,
          myTeam: bs,
          secondsLeft: vs,
          close: () => {
            Xs(as.lobbyAt)
          }
        })
      })
    }

    function AM(ss) {
      let {
        wire: Ms,
        myTeam: qs,
        secondsLeft: as,
        close: Ys
      } = ss;
      const {
        t: bs
      } = (0, Gs.H)(), gs = (0, kM.d)(), vs = (0, nM.k)(), [zs] = (0, Ps.useState)((() => performance.now())), Xs = (0, EM.k)(zs), [, ds, , os, Bs, Os, Ds, Zs, Qs, Ws] = Ms;
      return (0, Ss.jsx)(LM.b, {
        close: Ys,
        togglePointerLock: !1,
        closeOnPressBackground: !1,
        className: "BedwarsResultsScreen MatchResultsScreen",
        children: (0, Ss.jsxs)("section", {
          className: Fs()("BedwarsResults", "win" === ds ? "Won" : "Lost"),
          role: "dialog",
          "aria-modal": "true",
          "aria-labelledby": "bedwarsResultsTitle",
          children: [(0, Ss.jsxs)("header", {
            id: "bedwarsResultsTitle",
            className: "BedwarsResultsTop",
            children: [(0, Ss.jsx)(Us.g, {
              children: ns(bs, Ms)
            }), "spectated" !== ds && "" !== os && (0, Ss.jsx)("div", {
              className: "BedwarsResultsWhy SmallTextBold",
              style: (0, cs.s)(os),
              children: bs(`${ps}teamWins`, {
                team: (0, cs.p)(bs, os)
              })
            })]
          }), (0, Ss.jsxs)("div", {
            className: "BedwarsResultsMid",
            children: [Os && (0, Ss.jsx)(fM, {
              mvp: Os
            }), "spectated" !== ds && (0, Ss.jsxs)("div", {
              className: "BedwarsResultsYou",
              children: [(0, Ss.jsx)(Us.i, {
                value: String(Zs),
                label: bs(`${ps}finalKills`)
              }), (0, Ss.jsx)(Us.i, {
                value: String(Qs),
                label: bs(`${ps}bedsBroken`)
              }), (0, Ss.jsx)(Us.i, {
                value: String(Ds),
                label: bs(`${ps}kills`)
              })]
            }), Bs.length > 0 && (0, Ss.jsx)("ol", {
              className: "BedwarsResultsPlaces",
              children: Bs.map((ss => (0, Ss.jsx)(RM, {
                entry: ss,
                mine: ss[0] === qs && "spectated" !== ds
              }, ss[0])))
            })]
          }), (0, Ss.jsxs)("div", {
            className: "BedwarsResultsActions",
            children: [(0, Ss.jsxs)(ts.J, {
              onClick: KM.d,
              disabled: !Xs,
              touchPressOn: "pointerup",
              children: [(0, Ss.jsx)(is.c, {
                name: "door-open"
              }), " ", bs(`${ps}leave`)]
            }), (0, Ss.jsx)(ts.c, {
              onClick: Ys,
              disabled: !Xs,
              touchPressOn: "pointerup",
              children: bs("sessionBasedGame:stayInLobby")
            }), (0, Ss.jsxs)(ts.j, {
              className: "BedwarsResultsPlayAgain",
              onClick: gs,
              disabled: !Xs,
              padDefaultFocus: !0,
              touchPressOn: "pointerup",
              children: [(0, Ss.jsx)(TM.d, {
                secondsLeft: as,
                totalSeconds: Math.round(Ws / 1e3),
                done: !1
              }), bs("respawnPage:playAgain")]
            })]
          }), null !== vs && (0, Ss.jsx)(nM.g, {
            offer: vs
          })]
        })
      })
    }

    function fM(ss) {
      let {
        mvp: [Ms, qs, Ps, , , as, Ys]
      } = ss;
      const {
        t: bs
      } = (0, Gs.H)(), gs = (0, Us.p)();
      return (0, Ss.jsxs)("div", {
        className: "BedwarsResultsMvp",
        style: (0, cs.s)(Ps),
        children: [(0, Ss.jsx)("span", {
          className: "BedwarsResultsCrown",
          children: (0, Ss.jsx)(is.c, {
            name: "crown"
          })
        }), (0, Ss.jsx)("div", {
          className: "BedwarsResultsMvpHead",
          children: (0, Ss.jsx)(Us.d, {
            playerId: Ms
          })
        }), (0, Ss.jsx)("div", {
          className: "BedwarsResultsMvpLabel SmallTextBold",
          children: bs(`${ps}mvp`)
        }), (0, Ss.jsx)("div", {
          className: "BedwarsResultsMvpName SmallTextBold",
          children: gs(qs)
        }), (0, Ss.jsx)("div", {
          className: "BedwarsResultsMvpStats SmallTextBold",
          children: bs(`${ps}mvpStats`, {
            finalKills: String(as),
            beds: String(Ys)
          })
        })]
      })
    }

    function RM(ss) {
      let {
        entry: [Ms, qs],
        mine: Ps
      } = ss;
      const {
        t: as
      } = (0, Gs.H)();
      return (0, Ss.jsxs)("li", {
        className: Fs()("BedwarsResultsPlace SmallTextBold", {
          Mine: Ps
        }),
        style: (0, cs.s)(Ms),
        children: [(0, Ss.jsxs)("span", {
          className: "BedwarsResultsPlaceNumber",
          children: ["#", qs]
        }), (0, Ss.jsx)(xs, {
          team: Ms
        }), (0, Ss.jsx)("span", {
          className: "BedwarsResultsPlaceTeam",
          children: (0, cs.p)(as, Ms)
        })]
      })
    }

    function yM(ss) {
      var Ms, qs;
      let {
        store: as
      } = ss;
      const bs = "lobby" !== (null !== (Ms = null === (qs = (0, Es.f)(as, "hud").wire) || void 0 === qs ? void 0 : qs[0]) && void 0 !== Ms ? Ms : "lobby");
      return (0, WM.e)(bs), (0, Ps.useEffect)((() => {
        const ss = (0, Ys.K)((ss => (0, Ss.jsx)(SM, {
            store: as,
            state: ss
          })), {
            closesOnRespawn: !0
          }),
          Ms = (0, Ys.E)(((ss, Ms) => (0, Ss.jsx)(HM, {
            store: as,
            actions: ss,
            showing: Ms
          })));
        return () => {
          ss(), Ms()
        }
      }), [as]), (0, Ss.jsx)(lM, {
        store: as
      })
    }

    function CM(ss) {
      return (0, Ss.jsxs)(Ss.Fragment, {
        children: [(0, Ss.jsx)(QM, {
          ...ss
        }), (0, Ss.jsx)(yM, {
          ...ss
        }), (0, Ss.jsx)(Vs, {
          ...ss
        })]
      })
    }
    const eM = "BedwarsUi",
      hM = function(ss, Ms, qs) {
        let vs;
        const Fs = new es;
        let zs = null,
          Xs = null;
        return {
          plugins: {
            placeAgainstBeds: (0, bs.d)()
          },
          onCreate: ss => {
            vs = ss, document.body.classList.add(eM), Xs = (0, gs.f)(vs), zs = (0, Ys.L)((0, Ps.createElement)(CM, {
              store: Fs,
              votes: Xs
            }), {
              content: (0, Ps.createElement)(Ls, {
                store: Fs,
                variation: qs
              })
            })
          },
          onClose: () => {
            var ss, Ms;
            document.body.classList.remove(eM), null === (ss = zs) || void 0 === ss || ss(), zs = null, null === (Ms = Xs) || void 0 === Ms || Ms.dispose(), Xs = null
          },
          onReceivedMessageFromServer: (ss, Ms) => {
            if (Fs.BX(ss, Ms), ss === as) {
              var qs;
              const ss = Fs.get("lobby").wire;
              null === (qs = Xs) || void 0 === qs || qs.onCards("lobby" === ss[0] ? ss[7] : [])
            }
          },
          onPlayerAltAction: (ss, Ms, qs, Ps, as, Ys) => {
            ((ss, Ms) => {
              if (!Ms || "Mesh" !== vs.getEntityType(Ms)) return;
              const qs = vs.getEntityName(Ms);
              "Upgrades" === qs ? vs.openShop(ss, !1, "Upgrades") : "Items" === qs && vs.openShop(ss, !1, "Recommended")
            })(ss, Ys)
          }
        }
      }
  },
  36485: (ss, Ms, qs) => {
    qs.d(Ms, {
      A: () => vs,
      D: () => zs,
      H: () => Ds,
      c: () => Ys,
      f: () => as,
      j: () => gs,
      m: () => Xs,
      p: () => Fs,
      s: () => bs,
      t: () => Bs,
      x: () => Os,
      y: () => ts,
      z: () => ds
    });
    var Ps = qs(450);
    const as = "bedwarsHud:",
      Ys = ["Coal", "Iron Bar", "Diamond", "Moonstone"];

    function bs(ss) {
      if ("" !== ss) return {
        "--team": (0, Ps.$)(ss),
        "--teamText": (0, Ps.db)(ss)
      }
    }

    function gs(ss) {
      return `${(0,Ps.Y)(ss)} Bed`
    }

    function vs(ss) {
      const Ms = /^_?(\w+) Bed$/.exec(ss);
      return Ms ? (0, Ps.O)(Ms[1]) : null
    }

    function Fs(ss, Ms) {
      return ss(`${as}team_${Ms}`)
    }

    function zs(ss, Ms) {
      return [...ss.filter((ss => {
        let [qs] = ss;
        return qs === Ms
      })), ...ss.filter((ss => {
        let [qs] = ss;
        return qs !== Ms
      }))]
    }

    function Xs(ss, Ms) {
      return ss(`${as}phase_${Ms}`)
    }

    function ds(ss) {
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
    const os = new Set(["armour", "damage", "generator"]);

    function Bs(ss, Ms, qs) {
      return os.has(Ms) ? ss(`${as}upgrade_${Ms}`, {
        level: (0, Ps.R)(qs)
      }) : ss("alarm" === Ms && qs >= 2 ? `${as}upgrade_recallAlarm` : `${as}upgrade_${Ms}`)
    }

    function Os(ss) {
      return ss.chest ? null : Ys.map((Ms => {
        let qs = 0;
        for (const as of ss.player) {
          var Ps;
          if ((null === as || void 0 === as ? void 0 : as.name) === Ms) qs += null !== (Ps = as.amount) && void 0 !== Ps ? Ps : 1
        }
        return qs
      })).join(",")
    }

    function is(ss) {
      return ss.split(",").map(Number)
    }

    function Ds(ss, Ms) {
      const qs = null === Ms ? void 0 : is(Ms);
      return Object.fromEntries(Ys.map(((Ms, Ps) => {
        var as;
        const Ys = ss[Ms],
          bs = null !== (as = null === Ys || void 0 === Ys ? void 0 : Ys.amount) && void 0 !== as ? as : 0,
          gs = null === Ys || void 0 === Ys ? void 0 : Ys.inventoryAmount;
        return [Ms, qs && void 0 !== gs ? Math.max(0, bs + qs[Ps] - gs) : bs]
      })))
    }

    function ts(ss, Ms) {
      const qs = is(Ms);
      return Ys.every(((Ms, Ps) => {
        var as;
        return (null === (as = ss[Ms]) || void 0 === as ? void 0 : as.inventoryAmount) === qs[Ps]
      }))
    }
  },
  41070: (ss, Ms, qs) => {
    qs.d(Ms, {
      d: () => gs
    });
    var Ps = qs(450),
      as = qs(39919),
      Ys = qs(5825);
    const bs = ["Leaf Bed", "_Leaf Bed Head", ...Ps.ed.flatMap((ss => [`${ss} Bed`, `_${ss} Bed Head`, `${ss} Strongbed`, `_${ss} Strongbed Head`]))];

    function gs() {
      let ss;
      return {
        onCreate(Ms) {
          ss = Ms
        },
        altVetoBlocks: bs,
        onPlayerAttemptAltAction(Ms, qs, Ps, bs, gs, vs) {
          var Fs;
          if ((0, as.c)(ss.getMetaInfo(gs).rootName) && !ss.isEntityInteractable(vs) && (0, Ys.h)(null === (Fs = ss.DYs(Ms)) || void 0 === Fs ? void 0 : Fs.typeObj.type)) return "preventAction"
        }
      }
    }
  },
  42436: (ss, Ms, qs) => {
    qs.d(Ms, {
      c: () => gs
    });
    var Ps = qs(1345),
      as = qs.n(Ps),
      Ys = qs(39585),
      bs = qs(1552);

    function gs(ss) {
      let {
        place: Ms,
        hidden: qs = !1,
        children: Ps
      } = ss;
      return "OverHotbar" !== Ms ? (0, bs.jsx)("div", {
        className: as()("ClientGameCentreSlot", Ms, {
          Hidden: qs
        }),
        children: Ps
      }) : (0, bs.jsx)(Ys.g, {
        children: (0, bs.jsx)("div", {
          className: "ClientGameOverHotbar",
          children: (0, bs.jsx)("div", {
            className: "ClientGameCentreSlot OverHotbar",
            children: Ps
          })
        })
      })
    }
  },
  42416: (ss, Ms, qs) => {
    qs.d(Ms, {
      d: () => bs
    });
    var Ps = qs(2431),
      as = qs(42401),
      Ys = qs(1552);

    function bs(ss) {
      let {
        status: Ms,
        cards: qs
      } = ss;
      const bs = (0, Ps.h)("localPlayerAlive");
      return (0, as.l)() ? null : (0, Ys.jsxs)(Ys.Fragment, {
        children: [Ms, bs && qs]
      })
    }
  },
  42420: (ss, Ms, qs) => {
    qs.d(Ms, {
      d: () => Os,
      g: () => Ds,
      i: () => os,
      k: () => is
    });
    var Ps = qs(60),
      as = qs(1345),
      Ys = qs.n(as),
      bs = qs(1713),
      gs = qs(36604),
      vs = qs(39622),
      Fs = qs(25),
      zs = qs(1467),
      Xs = qs(1552);
    const ds = 10;

    function os(ss) {
      let {
        waiting: Ms,
        startsAt: qs,
        children: as
      } = ss;
      const [Ys, bs] = (0, Ps.useState)(null), [vs, Fs] = (0, Ps.useState)(null), {
        top: zs
      } = (0, gs.o)(Ys, vs);
      return (0, Xs.jsx)("div", {
        ref: Fs,
        className: "LobbyStatusContainer",
        style: null === zs ? void 0 : {
          top: zs
        },
        children: (0, Xs.jsxs)("div", {
          ref: bs,
          className: "LobbyStatus",
          children: [(0, Xs.jsx)(Bs, {
            waiting: Ms,
            startsAt: qs
          }), void 0 !== as && (0, Xs.jsx)("div", {
            className: "LobbyStatusRow",
            children: as
          })]
        })
      })
    }

    function Bs(ss) {
      let {
        waiting: Ms,
        startsAt: qs
      } = ss;
      const {
        t: Ps
      } = (0, zs.H)(), as = (0, vs.l)(Ms ? 0 : qs);
      return (0, Xs.jsxs)("div", {
        className: "LobbyCountdown",
        children: [Ms && (0, Xs.jsx)("span", {
          className: "LobbyCountdownLabel",
          children: Ps("clientGameLobby:waiting")
        }), !Ms && (0, Xs.jsxs)(Xs.Fragment, {
          children: [(0, Xs.jsx)("span", {
            className: "LobbyCountdownLabel",
            children: Ps("clientGameLobby:startingIn")
          }), (0, Xs.jsx)("span", {
            className: Ys()("LobbyCountdownTime", {
              Soon: as < ds
            }),
            children: (0, vs.d)(as)
          })]
        })]
      })
    }

    function Os(ss) {
      let {
        count: Ms,
        cap: qs,
        mine: Ps,
        style: as,
        label: bs,
        className: gs,
        title: vs
      } = ss;
      const {
        t: Fs
      } = (0, zs.H)();
      return (0, Xs.jsxs)("span", {
        className: Ys()("LobbyPad", gs, {
          Mine: Ps,
          Full: Ms >= qs
        }),
        style: as,
        title: vs,
        children: [bs, (0, Xs.jsx)("span", {
          className: "LobbyPadCount",
          children: Fs("clientGameLobby:teamCount", {
            count: Ms,
            cap: qs
          })
        })]
      })
    }

    function is(ss) {
      let {
        onPad: Ms
      } = ss;
      const {
        t: qs
      } = (0, zs.H)(), {
        isTouchScreen: Ps
      } = (0, Fs.p)(["isTouchScreen"]);
      return (0, Xs.jsx)("span", {
        className: "LobbyTeamHint",
        children: qs(Ps ? "clientGameLobby:teamHintTouch" : Ms ? "clientGameLobby:teamHintSwitch" : "clientGameLobby:teamHintPick")
      })
    }

    function Ds(ss) {
      let {
        count: Ms,
        max: qs
      } = ss;
      const {
        t: Ps
      } = (0, zs.H)();
      return (0, Xs.jsxs)("span", {
        className: "LobbyPlayers",
        children: [(0, Xs.jsx)(bs.c, {
          name: "user-group"
        }), Ps("clientGameLobby:players", {
          count: Ms,
          max: qs
        })]
      })
    }
  },
  42386: (ss, Ms, qs) => {
    qs.d(Ms, {
      c: () => bs,
      f: () => vs
    });
    var Ps = qs(42389),
      as = qs(41539),
      Ys = qs(28);
    const bs = "clientGame:mapVote";
    class gs {
      constructor(ss, Ms) {
        this.ez = ss, this.api = Ms, this.view = {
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
        const Ms = ss.map((ss => ss[0])).join("\n");
        if (Ms !== this.cardsKey) return this.cardsKey = Ms, this.unsent = !1, void this.set({
          hidden: !1,
          pending: null
        });
        const qs = this.view.pending;
        if (null === qs) return;
        const Ps = ss.find((ss => ss[0] === qs));
        (!Ps || Ps[6] && !this.unsent) && (this.unsent = !1, this.set({
          ...this.view,
          pending: null
        }))
      }
      dispose() {
        this.clearPendingTimer(), null !== this.spacingTimer && (clearTimeout(this.spacingTimer), this.spacingTimer = null)
      }
      flush() {
        const ss = this.view.pending;
        this.unsent && null !== ss && null === this.spacingTimer && (this.unsent = !1, this.api.sendMessageToServer(Ps.b, {
          lobbyMapKey: ss
        }), this.spacingTimer = setTimeout((() => {
          this.spacingTimer = null, this.flush()
        }), 1e3), this.clearPendingTimer(), this.pendingTimer = setTimeout((() => {
          this.pendingTimer = null, this.unsent || this.view.pending !== ss || this.set({
            ...this.view,
            pending: null
          })
        }), as.b))
      }
      clearPendingTimer() {
        null !== this.pendingTimer && (clearTimeout(this.pendingTimer), this.pendingTimer = null)
      }
      set(ss) {
        this.view = ss, this.ez(ss)
      }
    }

    function vs(ss) {
      return new gs((ss => {
        Ys.l.ez(bs, ss, !0)
      }), ss)
    }
  },
  42424: (ss, Ms, qs) => {
    qs.d(Ms, {
      e: () => Cs
    });
    var Ps = qs(60),
      as = qs(1345),
      Ys = qs.n(as),
      bs = qs(42389),
      gs = qs(39585),
      vs = qs(1713),
      Fs = qs(36435),
      zs = qs(2453),
      Xs = qs(2446),
      ds = qs(6597),
      os = qs(3729),
      Bs = qs(2336),
      Os = qs(5881),
      is = qs(4107),
      Ds = qs(1777),
      ts = qs(1567),
      Gs = qs(1576),
      Zs = qs(25),
      Us = qs(2431),
      Qs = qs(1467),
      Ws = qs(1812),
      Es = qs(42386),
      cs = qs(3933),
      Ss = qs(2514),
      ps = qs(5226),
      Hs = qs(1359),
      Ks = qs(28);
    const ns = 4,
      Is = 1e3,
      ks = [".LobbyStatus"],
      xs = [...ks, ".ChatIconWrapper", ".ChatInputWrapper"],
      Ls = [...xs, ".InGameUi .TopRightIcons", ".InGameUi .TopRightElementsRight"],
      Ts = [".BottomMiddleElements > *", "#clientGameHud-bottom > *", ".MiddleTextBottom .MiddleText", ".ControlsTutorialDiv"],
      ls = [...Ts, ".HotBarContainer.Touch .TouchInventoryKey"];
    var As = qs(1552);
    const fs = "mapVoteStrip",
      Rs = 8;

    function ys() {
      const ss = (0, ts.q)();
      return 1 === ss.length && ss[0] === fs && ((0, ts.u)(fs), !0)
    }

    function Cs(ss) {
      var Ms, qs, as, ds, os;
      let {
        maps: ts,
        myVoteWeight: Us,
        votes: Rs,
        imageDir: Cs,
        mutationLabel: hs,
        className: Ns
      } = ss;
      const {
        t: us
      } = (0, Qs.H)(), Vs = Us > 1, ws = (0, zs.g)(), rs = !Vs && ws, [ms, sM] = (0, Ps.useState)(null), MM = (0, Ds.i)(Es.c, Rs.getView()), {
        isTouchScreen: qM,
        openInGameMenuName: PM,
        openEverythingMenuName: aM,
        loadingOverlayVisible: YM
      } = (0, Zs.p)(["isTouchScreen", "openInGameMenuName", "openEverythingMenuName", "loadingOverlayVisible"]), bM = function(ss, Ms) {
        const [qs, as] = (0, Ps.useState)(null);
        return (0, Ps.useLayoutEffect)((() => {
          if (!ss) return;
          const qs = () => {
            const qs = ss.getBoundingClientRect(),
              Ps = ss => [...document.querySelectorAll(ss.join(","))].flatMap((ss => {
                const Ms = ss.getBoundingClientRect(),
                  Ps = (Ms.left + Ms.right) / 2,
                  as = (0, Ss.c)(ss) && !ss.closest(".HudPreviewStage");
                return Ms.width > 0 && Ms.height > 0 && Ps > qs.left && Ps < qs.right && as ? [Ms] : []
              })),
              Ys = Ms && matchMedia("(orientation: portrait)").matches,
              bs = Ms && ((0, Hs.g)(window.innerWidth, window.innerHeight) || matchMedia(Hs.b).matches);
            let gs = Ys ? xs : ks;
            bs && (gs = Ls);
            let vs = 0;
            for (const ss of Ps(gs)) vs = Math.max(vs, ss.bottom);
            let Fs = Ys && !bs ? window.innerHeight / 2 : window.innerHeight;
            for (const ss of Ps(bs ? Ts : ls)) Fs = Math.min(Fs, ss.top);
            const zs = {
              top: vs + ns,
              bottom: Math.max(vs + ns, Fs - ns)
            };
            as((ss => (null === ss || void 0 === ss ? void 0 : ss.top) === zs.top && ss.bottom === zs.bottom ? ss : zs))
          };
          let Ps = 0;
          const Ys = () => {
            cancelAnimationFrame(Ps), Ps = requestAnimationFrame(qs)
          };
          qs();
          const bs = setInterval(qs, Is);
          window.addEventListener("resize", Ys);
          const gs = [(0, Ks.o)(cs.c, Ys), (0, Ks.o)(ps.c, Ys)];
          return () => {
            clearInterval(bs), cancelAnimationFrame(Ps), window.removeEventListener("resize", Ys);
            for (const ss of gs) ss()
          }
        }), [ss, Ms]), qs
      }(ms, qM), gM = null !== PM || null !== aM, vM = (0, is.c)(), FM = !qM && !MM.hidden && !gM && !vM;
      (0, Os.c)(!0, FM, fs, !0);
      const zM = FM && !YM;
      (0, Ps.useEffect)((() => {
        if (!zM) return;
        const ss = ss => {
          var Ms;
          ss.isTrusted && "mouse" === ss.pointerType && ss.target === (null === (Ms = (0, Gs.Z)().gameRender()) || void 0 === Ms ? void 0 : Ms.canvas) && ys() && Rs.setHidden(!0)
        };
        return window.addEventListener("pointerdown", ss, {
          capture: !0
        }), () => {
          window.removeEventListener("pointerdown", ss, {
            capture: !0
          })
        }
      }), [zM, Rs]);
      const XM = rs && !YM;
      (0, Ps.useEffect)((() => {
        XM && (0, Xs.c)()
      }), [XM]);
      const dM = null !== (Ms = null !== (qs = MM.pending) && void 0 !== qs ? qs : null === (as = ts.find((ss => ss[6]))) || void 0 === as ? void 0 : as[0]) && void 0 !== Ms ? Ms : null,
        oM = null !== (ds = null === (os = ts.find((ss => ss[0] === dM))) || void 0 === os ? void 0 : os[1]) && void 0 !== ds ? ds : null;
      return YM ? null : MM.hidden ? (0, As.jsx)(gs.g, {
        children: (0, As.jsxs)("button", {
          type: "button",
          className: "MapVoteChip",
          "data-over-keys": "",
          ...(0, Ws.h)((() => {
            Rs.setHidden(!1)
          }), "pointerup"),
          children: [(0, As.jsx)("span", {
            className: "MapVoteChipLabel",
            children: us("clientGameLobby:mapVote")
          }), (0, As.jsx)("span", {
            className: "MapVoteChipVote",
            children: null !== oM && void 0 !== oM ? oM : us("clientGameLobby:notVoted")
          }), !qM && (0, As.jsxs)("span", {
            className: "MapVoteChipShop",
            children: [us("clientGameLobby:voteInShop"), (0, As.jsx)(Bs.e, {
              noaAction: "OpenShop",
              padHidesKey: !0
            })]
          }), (0, As.jsx)(vs.c, {
            name: "angle-up"
          })]
        })
      }) : (0, As.jsx)("div", {
        className: Ys()("MapVoteOverlay", {
          Touch: qM
        }),
        style: null === bM ? void 0 : {
          top: bM.top,
          height: bM.bottom - bM.top
        },
        children: (0, As.jsxs)("div", {
          ref: sM,
          className: Ys()("MapVoteStrip", Ns, {
            Touch: qM
          }),
          children: [(0, As.jsxs)("div", {
            className: "MapVoteHeader",
            children: [(0, As.jsx)("span", {
              className: "MapVoteTitle",
              children: us("clientGameLobby:voteTitle")
            }), (0, As.jsx)("span", {
              className: "MapVoteHint",
              children: us("clientGameLobby:voteHint")
            }), (0, As.jsxs)("button", {
              type: "button",
              className: "MapVoteHide",
              ...(0, Ws.h)((() => {
                Rs.setHidden(!0)
              }), "pointerup"),
              children: [us("clientGameLobby:hide"), (0, As.jsx)(vs.c, {
                name: "angle-down"
              })]
            })]
          }), Vs && (0, As.jsx)("div", {
            className: "MapVoteHyperLine",
            children: us("hyperMapVote:yourVoteCounts")
          }), (0, As.jsxs)("div", {
            className: "MapVoteCards",
            style: {
              "--map-cards": ts.length
            },
            children: [ts.map(((ss, Ms) => (0, As.jsx)(es, {
              map: ss,
              chance: (0, bs.c)(ts, Ms),
              mine: dM === ss[0],
              onVote: ss => {
                Rs.vote(ss), ys()
              },
              showHeads: !qM,
              imageDir: Cs,
              mutationLabel: hs(ss[3])
            }, ss[0]))), rs && (0, As.jsx)(Fs.d, {
              title: us("hyperMapVote:popupTitle"),
              buttonText: us("homePage:getHyperRank"),
              analyticsClick: {
                id: "map_vote.get_hyper",
                value: "strip"
              },
              touchPressOn: "pointerup",
              onClick: () => {
                (0, Xs.b)()
              }
            })]
          })]
        })
      })
    }

    function es(ss) {
      let {
        map: Ms,
        chance: qs,
        mine: as,
        onVote: bs,
        showHeads: gs,
        imageDir: Fs,
        mutationLabel: zs
      } = ss;
      const {
        t: Xs
      } = (0, Qs.H)(), [os, Bs, Os, , is, , , Ds, ts] = Ms, [Gs, Zs] = (0, Ps.useState)(!1);
      return (0, As.jsxs)("button", {
        type: "button",
        className: Ys()("MapVoteCard", {
          Mine: as
        }),
        "aria-pressed": as,
        ...(0, Ws.h)((() => {
          as || bs(os)
        }), "pointerup"),
        children: [(0, As.jsxs)("div", {
          className: "MapVoteCardImage",
          children: [null !== ts && (0, As.jsx)(ds.e, {
            game: {
              schematicId: ts
            }
          }), null === ts && !Gs && (0, As.jsx)("img", {
            alt: "",
            src: `/textures/games/${Fs}/${Os}`,
            onError: () => {
              Zs(!0)
            }
          }), is && (0, As.jsx)("span", {
            className: "MapVoteCardNew",
            children: Xs("clientGameLobby:new")
          }), null !== zs && (0, As.jsx)("span", {
            className: "MapVoteCardMutation",
            children: zs
          }), !as && (0, As.jsx)("span", {
            className: "MapVoteCardVoteLabel",
            children: Xs("clientGameLobby:vote")
          }), as && (0, As.jsx)("span", {
            className: "MapVoteCardCheck",
            children: (0, As.jsx)(vs.c, {
              name: "check"
            })
          })]
        }), (0, As.jsxs)("div", {
          className: "MapVoteCardInfo",
          children: [(0, As.jsx)("span", {
            className: "MapVoteCardName",
            children: Bs
          }), (0, As.jsxs)("span", {
            className: "MapVoteCardVotes",
            children: [Ds.length, (0, As.jsx)(vs.c, {
              name: "user"
            })]
          })]
        }), (0, As.jsx)("div", {
          className: "MapVoteCardBar",
          children: (0, As.jsx)("i", {
            style: {
              width: `${qs}%`
            }
          })
        }), (0, As.jsxs)("div", {
          className: "MapVoteCardFooter",
          children: [gs && (0, As.jsx)(hs, {
            voters: Ds
          }), (0, As.jsx)("span", {
            className: "MapVoteCardChance",
            children: Xs("clientGameLobby:chance", {
              percent: qs
            })
          })]
        })]
      })
    }

    function hs(ss) {
      let {
        voters: Ms
      } = ss;
      const qs = (0, Us.h)("players");
      return (0, As.jsx)("span", {
        className: "MapVoteCardHeads",
        children: Ms.slice(0, Rs).map((ss => {
          var Ms;
          const Ps = null === (Ms = qs.byId[ss]) || void 0 === Ms ? void 0 : Ms.cosmetics;
          return Ps && (0, As.jsx)(os.c, {
            cosmetics: Ps
          }, ss)
        }))
      })
    }
  },
  42397: (ss, Ms, qs) => {
    qs.d(Ms, {
      i: () => ds,
      e: () => Bs,
      f: () => os
    });
    var Ps = qs(1345),
      as = qs.n(Ps),
      Ys = qs(1713),
      bs = qs(1785),
      gs = qs(5876),
      vs = qs(6604),
      Fs = qs(3841),
      zs = qs(42401),
      Xs = qs(1552);

    function ds(ss) {
      let {
        titleId: Ms,
        title: qs,
        meta: Ps,
        leading: vs,
        className: zs,
        children: ds,
        footer: os
      } = ss;
      return (0, Xs.jsx)(gs.b, {
        close: Fs.o,
        togglePointerLock: !1,
        className: "MatchBoardOverlay",
        children: (0, Xs.jsxs)("section", {
          className: as()("MatchBoard", zs),
          role: "dialog",
          "aria-modal": "true",
          "aria-labelledby": Ms,
          children: [(0, Xs.jsxs)("header", {
            className: "MatchBoardHeader",
            children: [vs, (0, Xs.jsxs)("h2", {
              id: Ms,
              className: "SmallTextBold",
              children: [(0, Xs.jsx)(Ys.c, {
                name: "list"
              }), qs]
            }), (0, Xs.jsx)("div", {
              className: "MatchBoardMeta SmallTextBold",
              children: Ps
            }), (0, Xs.jsx)(bs.f, {
              className: "MatchBoardClose",
              onClick: Fs.o
            })]
          }), (0, Xs.jsx)("div", {
            className: "MatchBoardColumns",
            children: ds
          }), os && (0, Xs.jsx)("footer", {
            className: "MatchBoardFooter SmallTextBold",
            children: os
          })]
        })
      })
    }

    function os(ss) {
      let {
        columns: Ms,
        teamStyle: qs,
        rows: Ps,
        getRowKey: Ys,
        renderRow: bs,
        className: gs
      } = ss;
      return (0, Xs.jsx)("div", {
        className: as()("MatchBoardColumn", gs),
        style: qs,
        children: (0, Xs.jsx)(vs.e, {
          className: as()("MatchBoardTable", {
            Team: void 0 !== qs
          }),
          columns: Ms,
          rows: Ps,
          getRowKey: Ys,
          renderRow: bs
        })
      })
    }

    function Bs(ss) {
      let {
        playerId: Ms,
        name: qs,
        mine: Ps,
        dead: Ys,
        values: bs,
        lead: gs,
        note: vs,
        style: Fs
      } = ss;
      return (0, Xs.jsxs)("tr", {
        className: as()({
          Mine: Ps,
          Dead: Ys
        }),
        style: Fs,
        children: [(0, Xs.jsx)("td", {
          children: (0, Xs.jsxs)("span", {
            className: "MatchBoardName",
            children: [gs, (0, Xs.jsx)(zs.d, {
              playerId: Ms
            }), (0, Xs.jsx)("span", {
              className: "MatchBoardNameText",
              children: qs
            }), vs && (0, Xs.jsx)("small", {
              className: "MatchBoardNote",
              children: vs
            })]
          })
        }), bs.map(((ss, Ms) => (0, Xs.jsx)("td", {
          children: ss
        }, Ms)))]
      })
    }
  },
  42465: (ss, Ms, qs) => {
    qs.d(Ms, {
      d: () => Fs
    });
    var Ps = qs(1345),
      as = qs.n(Ps),
      Ys = qs(1713),
      bs = qs(1552);
    const gs = 19,
      vs = 2 * Math.PI * gs;

    function Fs(ss) {
      let {
        secondsLeft: Ms,
        totalSeconds: qs,
        done: Ps,
        className: Fs
      } = ss;
      const zs = qs > 0 ? Math.min(1, Ms / qs) : 0;
      return (0, bs.jsxs)("div", {
        className: as()("MatchCountdownRing", Fs),
        children: [(0, bs.jsxs)("svg", {
          viewBox: "0 0 44 44",
          children: [(0, bs.jsx)("circle", {
            className: "MatchCountdownRingTrack",
            cx: "22",
            cy: "22",
            r: gs
          }), (0, bs.jsx)("circle", {
            className: "MatchCountdownRingFill",
            cx: "22",
            cy: "22",
            r: gs,
            strokeDasharray: vs,
            strokeDashoffset: vs * (1 - (Ps ? 0 : zs))
          })]
        }), (0, bs.jsxs)("b", {
          className: "FullyFancyText",
          children: [Ps && (0, bs.jsx)(Ys.c, {
            name: "check"
          }), !Ps && Ms]
        })]
      })
    }
  },
  42461: (ss, Ms, qs) => {
    qs.d(Ms, {
      b: () => gs
    });
    var Ps = qs(1713),
      as = qs(42465),
      Ys = qs(42401),
      bs = qs(1552);

    function gs(ss) {
      let {
        killerId: Ms,
        eyebrow: qs,
        title: gs,
        detail: vs,
        state: Fs
      } = ss;
      return (0, bs.jsxs)("div", {
        className: "MatchDeathKiller",
        children: [null !== Ms && (0, bs.jsx)("div", {
          className: "MatchDeathHead",
          children: (0, bs.jsx)(Ys.d, {
            playerId: Ms
          })
        }), null === Ms && (0, bs.jsx)("div", {
          className: "MatchDeathHead MatchDeathSkull",
          children: (0, bs.jsx)(Ps.c, {
            name: "skull"
          })
        }), (0, bs.jsxs)("div", {
          className: "MatchDeathWho",
          children: [qs && (0, bs.jsx)("div", {
            className: "MatchDeathEyebrow SmallTextBold",
            children: qs
          }), (0, bs.jsx)("div", {
            className: "MatchDeathName FullyFancyText",
            children: gs
          }), vs && (0, bs.jsx)("div", {
            className: "MatchDeathDetail SmallTextBold",
            children: vs
          })]
        }), (0, bs.jsx)(as.d, {
          secondsLeft: Fs.secondsLeft,
          totalSeconds: Fs.totalSeconds,
          done: Fs.alive || Fs.secondsLeft <= 0
        })]
      })
    }
  },
  42401: (ss, Ms, qs) => {
    qs.d(Ms, {
      d: () => Xs,
      g: () => Os,
      i: () => Bs,
      j: () => ds,
      l: () => os,
      p: () => zs
    });
    var Ps = qs(60),
      as = qs(1345),
      Ys = qs.n(as),
      bs = qs(2431),
      gs = qs(3729),
      vs = qs(1519),
      Fs = qs(1552);

    function zs() {
      const ss = (0, bs.h)("hiddenPlayerNames");
      return (0, Ps.useCallback)((Ms => "" === Ms ? "" : (0, vs.d)(Ms, ss)), [ss])
    }

    function Xs(ss) {
      var Ms;
      let {
        playerId: qs
      } = ss;
      const Ps = null === (Ms = (0, bs.h)("players").byId[qs]) || void 0 === Ms ? void 0 : Ms.cosmetics;
      return (0, Fs.jsx)(gs.c, {
        cosmetics: null !== Ps && void 0 !== Ps ? Ps : {}
      })
    }

    function ds() {
      return (0, bs.f)("players", (ss => ss.localId))
    }

    function os() {
      return (0, bs.f)("connectedGame", (ss => ss.replay))
    }

    function Bs(ss) {
      let {
        icon: Ms,
        value: qs,
        label: Ps,
        gold: as = !1
      } = ss;
      return (0, Fs.jsxs)("div", {
        className: "MatchStat",
        children: [(0, Fs.jsxs)("b", {
          className: Ys()("FullyFancyText", {
            Gold: as
          }),
          children: [Ms, qs]
        }), (0, Fs.jsx)("span", {
          className: "SmallTextBold",
          children: Ps
        })]
      })
    }

    function Os(ss) {
      let {
        children: Ms
      } = ss;
      return (0, Fs.jsx)("div", {
        className: "MatchResultsTitle FullyFancyText",
        children: Ms
      })
    }
  },
  42457: (ss, Ms, qs) => {
    qs.d(Ms, {
      e: () => Ys
    });
    var Ps = qs(60),
      as = qs(3841);

    function Ys(ss) {
      (0, Ps.useEffect)((() => {
        if (!ss) return;
        const Ms = (0, as.H)(as.A);
        return () => {
          Ms(), (0, as.n)()
        }
      }), [ss])
    }
  },
  42450: (ss, Ms, qs) => {
    qs.d(Ms, {
      b: () => Ys,
      d: () => bs
    });
    var Ps = qs(60);
    const as = 3e3;

    function Ys(ss, Ms) {
      return ss >= Ms - as
    }

    function bs(ss, Ms) {
      var qs;
      const as = (0, Ps.useRef)(performance.now()),
        bs = (0, Ps.useRef)(Ms);
      !Ms && bs.current && (as.current = performance.now()), bs.current = Ms;
      const gs = (0, Ps.useRef)(null);
      return ss && Ys(ss.at, as.current) && (gs.current = {
        diedAt: as.current,
        wire: ss.wire
      }), (null === (qs = gs.current) || void 0 === qs ? void 0 : qs.diedAt) === as.current ? gs.current.wire : null
    }
  },
  42427: (ss, Ms, qs) => {
    qs.d(Ms, {
      b: () => vs
    });
    var Ps = qs(60),
      as = qs(36604),
      Ys = qs(2114);
    const bs = "--clientGameKillfeedOffset",
      gs = .3;

    function vs(ss, Ms) {
      (0, Ps.useLayoutEffect)((() => {
        if (!ss || null === Ms) return;
        let qs = null;
        const Ps = ss => {
            qs = ss, null === ss ? document.body.style.removeProperty(bs) : document.body.style.setProperty(bs, `${ss}px`)
          },
          vs = () => {
            var Ms;
            const bs = document.querySelector(".InGameUi .Killfeed");
            if (!bs) return void Ps(null);
            const vs = gs * (0, Ys.getRemInPx)(),
              Fs = bs.getBoundingClientRect().top - (null !== (Ms = qs) && void 0 !== Ms ? Ms : vs);
            Ps(Math.max(Math.ceil(vs), Math.ceil(ss.getBoundingClientRect().bottom + as.c - Fs)))
          },
          Fs = new ResizeObserver(vs);
        Fs.observe(ss);
        const zs = document.querySelector(`.InGameUi .${as.g}`);
        return zs && Fs.observe(zs), vs(), window.addEventListener("resize", vs), () => {
          Fs.disconnect(), window.removeEventListener("resize", vs), Ps(null)
        }
      }), [ss, Ms])
    }
  },
  42442: (ss, Ms, qs) => {
    qs.d(Ms, {
      e: () => as
    });
    var Ps = qs(60);

    function as(ss) {
      const [Ms, qs] = (0, Ps.useReducer)((ss => ss + 1), 0);
      (0, Ps.useEffect)((() => {
        const Ms = ss - performance.now();
        if (0 === ss || Ms <= 0) return;
        const Ps = window.setTimeout(qs, Math.ceil(Ms));
        return () => {
          window.clearTimeout(Ps)
        }
      }), [ss, Ms])
    }
  },
  42389: (ss, Ms, qs) => {
    qs.d(Ms, {
      b: () => Ps,
      c: () => as
    });
    const Ps = "lobbyMapVote";

    function as(ss, Ms) {
      const qs = ss.reduce(((ss, Ms) => ss + Ms[5]), 0);
      return 0 === qs ? 0 === ss.length ? 0 : Math.round(100 / ss.length) : Math.round(ss[Ms][5] / qs * 100)
    }
  }
};
Object.freeze(modules);
for (const ss in modules) Object.freeze(modules[ss]);