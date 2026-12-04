export const id = 185;
export const ids = [185];
export const modules = {
  36681: (ss, ds, xs) => {
    xs.d(ds, {
      d: () => Es
    });
    var fs = xs(1807),
      Bs = xs(1805),
      Gs = xs(2515),
      Ys = xs(2307),
      Xs = xs(1518);

    function rs(ss) {
      return Array.isArray(ss) ? ss.map((ss => "object" === typeof ss && "style" in ss && ss.style ? {
        ...ss,
        style: {
          ...ss.style,
          colour: void 0,
          color: void 0
        }
      } : ss)) : ss
    }

    function Es(ss) {
      var ds, xs;
      let {
        title: Es,
        buttonText: qs,
        onClick: Ns,
        analyticsClick: Ks,
        touchPressOn: ws
      } = ss;
      return (0, Xs.jsxs)("div", {
        className: "ShopHyperOffer",
        "data-pad-focusable": !0,
        ...(0, fs.getAnalyticsClickAttributes)(Ks),
        ...ws ? (0, Bs.f)(Ns, ws) : {
          onClick: Ns
        },
        children: [(0, Xs.jsx)(Gs.e, {
          className: "ShopHyperOfferLogo"
        }), (0, Xs.jsx)("div", {
          className: "ShopHyperOfferTitle",
          children: (0, Xs.jsx)(Ys.e, {
            text: null !== (ds = rs(Es)) && void 0 !== ds ? ds : ""
          })
        }), (0, Xs.jsx)("div", {
          className: "ShopHyperOfferButton",
          children: (0, Xs.jsx)(Ys.e, {
            text: null !== (xs = rs(qs)) && void 0 !== xs ? xs : ""
          })
        })]
      })
    }
  },
  10893: (ss, ds, xs) => {
    xs.d(ds, {
      c: () => rs
    });
    var fs = xs(16),
      Bs = xs(2709),
      Gs = xs(1636),
      Ys = xs(1704),
      Xs = xs(5571);
    const rs = async () => {
      if ((0, Ys.j)()) {
        if (!0 !== await Gs.NotificationProvider.showPromptPopup({
            title: "controller:menusLeaveGameTitle",
            confirmText: "controller:menusLeaveGameLeave",
            cancelText: "controller:menusLeaveGameStay",
            destructive: !0
          }).getResult() || "inGame" !== fs.c.get("gameState")) return
      }
      const ss = await (0, Xs.e)();
      "stay" !== ss && "inGame" === fs.c.get("gameState") && ("save" === ss && (0, Xs.m)(), (0, Bs.f)())
    }
  },
  42627: (ss, ds, xs) => {
    xs.d(ds, {
      c: () => Bs
    });
    const fs = 1e3;

    function Bs(ss, ds) {
      const xs = performance.now() + ss;
      return 0 !== ds && Math.abs(xs - ds) < fs ? ds : xs
    }
  },
  42624: (ss, ds, xs) => {
    xs.d(ds, {
      c: () => Gs,
      d: () => Ys
    });
    var fs = xs(19),
      Bs = xs(1713);
    class Gs {
      constructor(ss, ds) {
        this.sliceEvent = ss, this.slices = ds, this.seq = 0
      }
      get(ss) {
        return this.slices[ss]
      }
      set(ss, ds) {
        this.slices[ss] = ds, fs.k.EE(this.sliceEvent(ss), ds, !0)
      }
      entry(ss) {
        return {
          seq: ++this.seq,
          at: performance.now(),
          wire: ss
        }
      }
    }

    function Ys(ss, ds) {
      return (0, Bs.b)(ss.sliceEvent(ds), (() => ss.get(ds)))
    }
  },
  42591: (ss, ds, xs) => {
    xs.r(ds), xs.d(ds, {
      default: () => Qj
    });
    var fs = xs(66);
    const Bs = "bedwarsLobby";
    var Gs = xs(3872),
      Ys = xs(41280),
      Xs = xs(42597),
      rs = xs(1311),
      Es = xs.n(rs),
      qs = xs(447),
      Ns = xs(439),
      Ks = xs(721),
      ws = xs(16),
      Ls = xs(10893),
      Vs = xs(2421),
      Fs = xs(1676),
      is = xs(2307),
      Os = xs(1774),
      ps = xs(1418),
      us = xs(42610),
      gs = xs(42617),
      es = xs(2492),
      Rs = xs(39838),
      Ss = xs(42624),
      bs = xs(36728),
      Ws = xs(1518);
    const cs = "bedwarsOverlays:",
      Hs = {
        void: `${cs}diedVoid`,
        fall: `${cs}diedFall`,
        mob: `${cs}diedMob`,
        other: "respawnPage:youDied"
      };

    function vs(ss, ds) {
      return ss(Hs["player" === ds ? "other" : ds])
    }

    function Us(ss, ds) {
      const [, xs, fs, Bs, Gs] = ds;
      return "spectated" === xs ? "" === Bs ? ss(`${cs}matchOver`) : ss(`${cs}teamWins`, {
        team: (0, bs.j)(ss, Bs)
      }) : "win" === xs ? ss(`${cs}victory`) : 0 === fs || Gs.length <= 2 ? ss(`${cs}defeat`) : ss(`${cs}placeTitle`, {
        place: String(fs)
      })
    }

    function Ts(ss) {
      var ds;
      const xs = null === (ds = (0, Ss.d)(ss, "hud").wire) || void 0 === ds ? void 0 : ds[0],
        {
          wire: fs,
          lobbyAt: Bs
        } = (0, Ss.d)(ss, "roundEnd"),
        Gs = (0, Rs.f)(Bs) > 0;
      return "ended" === xs && "roundEnd" === fs[0] && "spectated" !== fs[1] && Gs ? fs : null
    }

    function ys(ss) {
      let {
        result: ds
      } = ss;
      const {
        t: xs
      } = (0, ps.I)(), fs = ds[3];
      return (0, Ws.jsxs)("div", {
        className: Es()("BedwarsResultHeading", {
          Won: "win" === ds[1]
        }),
        children: [(0, Ws.jsx)("div", {
          className: "BedwarsResultHeadingTitle FullyFancyText",
          children: Us(xs, ds)
        }), "" !== fs && (0, Ws.jsx)("div", {
          className: "BedwarsResultHeadingWinner SmallTextBold",
          style: (0, bs.n)(fs),
          children: xs(`${cs}teamWins`, {
            team: (0, bs.j)(xs, fs)
          })
        })]
      })
    }

    function Zs(ss) {
      let {
        team: ds,
        gone: xs = !1
      } = ss;
      return (0, Ws.jsx)("span", {
        className: Es()("BedwarsBedIcon", {
          Gone: xs
        }),
        children: (0, Ws.jsx)(es.d, {
          itemName: (0, bs.g)(ds),
          amount: 0
        })
      })
    }

    function Cs(ss) {
      var ds;
      let {
        store: xs,
        variation: fs
      } = ss;
      const {
        t: Bs
      } = (0, ps.I)(), Ys = (0, Ss.d)(xs, "leaderboard"), Xs = (0, Ss.d)(xs, "spectators"), rs = (0, gs.r)(), [, Ns = "", Ks = "", Vs = "", , is = []] = null !== (ds = (0, Ss.d)(xs, "hud").wire) && void 0 !== ds ? ds : [], es = is.filter((ss => ss[3] > 0)), Rs = (0, bs.z)(es, Vs);
      return (0, Ws.jsx)(us.k, {
        titleId: "bedwarsBoardTitle",
        title: Bs(`${cs}mode_${null!==fs&&void 0!==fs?fs:"4v4v4v4"}`),
        className: Es()("BedwarsBoard", {
          BedwarsBoardCols3: zs(is.length)
        }),
        leading: (0, Ws.jsxs)(Os.Q, {
          className: "BedwarsBoardLeave",
          onClick: () => {
            (0, Ls.c)()
          },
          children: [(0, Ws.jsx)(Fs.e, {
            name: "arrow-left"
          }), " ", Bs(`${cs}leave`)]
        }),
        meta: (0, Ws.jsxs)(Ws.Fragment, {
          children: [Ns && (0, Ws.jsx)("span", {
            children: Ns
          }), Ks && (0, Ws.jsx)("span", {
            className: "BedwarsBoardMutation",
            children: Ks
          })]
        }),
        footer: (0, Ws.jsxs)(Ws.Fragment, {
          children: [(0, Ws.jsx)("span", {
            className: "BedwarsBoardWatching",
            children: Xs.length > 0 && (0, Ws.jsxs)(Ws.Fragment, {
              children: [(0, Ws.jsx)(Fs.e, {
                name: "eye"
              }), " ", Bs(`${cs}watching`, {
                count: Xs.length
              }), " ", (0, Ws.jsx)("span", {
                className: "BedwarsBoardWatchingNames",
                children: Xs.map(rs).join(", ")
              })]
            })
          }), (0, Ws.jsx)(Os.e, {
            onClick: () => {
              (0, Gs.p)(), ws.c.set({
                openEverythingMenuName: qs.u.LOBBY_LEADERBOARD
              })
            },
            children: Bs(`${cs}lobbyAndPlayers`)
          })]
        }),
        children: Rs.map((ss => (0, Ws.jsx)(As, {
          team: ss,
          mine: ss[0] === Vs,
          rows: Ys.filter((ds => ds[2] === ss[0]))
        }, ss[0])))
      })
    }

    function As(ss) {
      let {
        team: [ds, xs, fs, , Bs],
        mine: Gs,
        rows: Ys
      } = ss;
      const {
        t: Xs
      } = (0, ps.I)(), rs = (0, gs.r)(), qs = (0, gs.l)(), Ns = (0, Vs.j)("lobbyLeaderboardRows"), Ks = (0, Vs.j)("players"), ws = [{
        key: "name",
        header: (0, Ws.jsxs)("span", {
          className: "MatchBoardTeam",
          children: [(0, Ws.jsxs)("span", {
            className: "BedwarsBoardTeamName",
            children: [(0, Ws.jsx)(Zs, {
              team: ds,
              gone: "gone" === xs
            }), (0, bs.j)(Xs, ds), Gs && (0, Ws.jsxs)("span", {
              className: "MatchBoardYou",
              children: [" \xb7 ", Xs(`${cs}you`)]
            })]
          }), (0, Ws.jsxs)("span", {
            className: "BedwarsBoardBed",
            children: ["gone" !== xs && (0, Ws.jsxs)(Ws.Fragment, {
              children: [(0, Ws.jsx)(Fs.e, {
                name: "check"
              }), " ", Xs(`${cs}bed`)]
            }), "gone" === xs && !Bs && Xs(`${cs}alive`, {
              players: String(fs)
            }), "gone" === xs && Bs && Xs(`${cs}out`)]
          })]
        })
      }, {
        key: "kills",
        header: (0, Ws.jsx)("abbr", {
          title: Xs(`${cs}kills`),
          children: Xs(`${cs}killsShort`)
        })
      }, {
        key: "finalKills",
        header: (0, Ws.jsx)("abbr", {
          title: Xs(`${cs}finalKills`),
          children: Xs(`${cs}finalKillsShort`)
        })
      }, {
        key: "beds",
        header: (0, Ws.jsx)("abbr", {
          title: Xs(`${cs}bedsBroken`),
          children: Xs(`${cs}bedsShort`)
        })
      }];
      return (0, Ws.jsx)(us.h, {
        className: Es()("BedwarsBoardCard", {
          Mine: Gs
        }),
        columns: ws,
        teamStyle: (0, bs.n)(ds),
        rows: Ys,
        getRowKey: ss => ss[0],
        renderRow: ss => {
          let [ds, xs, , fs, Bs, Gs, Ys] = ss;
          return (0, Ws.jsx)(us.d, {
            playerId: ds,
            name: as(Ks.byId[ds], rs(xs)),
            mine: ds === qs,
            dead: "alive" !== Ys,
            note: ls(Ns[ds]),
            values: [fs, Bs, Gs]
          })
        }
      })
    }

    function zs(ss) {
      return 3 === ss || 5 === ss || 6 === ss
    }

    function as(ss, ds) {
      var xs;
      if ((null === ss || void 0 === ss ? void 0 : ss.name) !== ds) return ds;
      const fs = null === (xs = ss.cosmetics) || void 0 === xs ? void 0 : xs.nameColour;
      return (0, Ws.jsx)(is.e, {
        text: (0, Ns.s)(ss.ranks, ds, fs === Ks.d ? void 0 : fs)
      })
    }

    function ls(ss) {
      var ds, xs;
      const fs = null === ss || void 0 === ss || null === (ds = ss.values) || void 0 === ds ? void 0 : ds.rank,
        Bs = null === ss || void 0 === ss || null === (xs = ss.values) || void 0 === xs ? void 0 : xs.mmrDisplay;
      return void 0 === fs || void 0 === Bs ? null : (0, Ws.jsxs)(Ws.Fragment, {
        children: [(0, Ws.jsx)(is.e, {
          text: fs
        }), " \xb7 ", (0, Ws.jsx)(is.e, {
          text: Bs
        })]
      })
    }
    var os = xs(42627);
    const ms = ["bedDestroyed", "teamEliminated", "upgrade", "alarm", "death"];

    function Is(ss) {
      return `bedwars:${ss}`
    }
    class Qs extends Ss.c {
      constructor() {
        super(Is, {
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
      ZE(ss, ds) {
        switch (ss) {
          case "bedwarsHud":
            return this.receiveHud(ds), !0;
          case Bs: {
            const ss = ds;
            return this.set("lobby", {
              wire: ss,
              startsAt: "lobby" === ss[0] ? (0, os.c)(ss[2], this.get("lobby").startsAt) : 0
            }), !0
          }
          case "bedwarsRoundEnd": {
            const ss = ds;
            return this.set("roundEnd", {
              wire: ss,
              lobbyAt: "roundEnd" === ss[0] ? performance.now() + ss[9] : 0
            }), !0
          }
          case "bedwarsLeaderboard": {
            const [ss, xs] = ds;
            return this.set("leaderboard", ss), this.set("spectators", xs), !0
          }
          case "bedwarsEvent":
            return this.receiveEvent(ds), !0;
          default:
            return !1
        }
      }
      receiveHud(ss) {
        var ds;
        const xs = this.get("hud"),
          fs = (null === (ds = xs.wire) || void 0 === ds ? void 0 : ds[0]) === ss[0];
        if (xs.wire && !fs && "lobby" === ss[0]) {
          for (const ss of ms) this.set(ss, null);
          this.set("eliminations", [])
        }
        const Bs = new Map(fs && xs.wire ? xs.wire[6].map(((ss, ds) => {
            let [fs] = ss;
            return [fs, xs.scheduleAt[ds]]
          })) : []),
          [Gs, Ys] = ss[7];
        this.set("hud", {
          wire: ss,
          scheduleAt: ss[6].map((ss => {
            var ds;
            let [xs, fs] = ss;
            return (0, os.c)(fs, null !== (ds = Bs.get(xs)) && void 0 !== ds ? ds : 0)
          })),
          shrinkAt: "scheduled" === Gs ? (0, os.c)(Ys, xs.shrinkAt) : 0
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
            const ds = this.entry(ss);
            this.set("teamEliminated", ds), this.set("eliminations", [...this.get("eliminations"), ds]);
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
    var ks = xs(42636),
      Ps = xs(42641),
      ns = xs(42648);

    function Ms(ss) {
      let {
        store: ds,
        votes: xs
      } = ss;
      const fs = (0, Ss.d)(ds, "lobby");
      if ("lobby" !== fs.wire[0]) return null;
      const Bs = fs.wire;
      return (0, Ws.jsx)(ks.b, {
        status: (0, Ws.jsx)(ts, {
          wire: Bs,
          startsAt: fs.startsAt
        }),
        cards: Bs[7].length > 0 && (0, Ws.jsx)(ns.d, {
          maps: Bs[7],
          myVoteWeight: Bs[8],
          votes: xs,
          imageDir: "bedwars",
          className: "BedwarsVoteStrip",
          mutationLabel: ss => "" === ss ? null : ss
        })
      })
    }
    const ts = (0, fs.memo)((function(ss) {
      let {
        wire: ds,
        startsAt: xs
      } = ss;
      const [, fs, , Bs, Gs, Ys, Xs] = ds, {
        t: rs
      } = (0, ps.I)();
      return (0, Ws.jsxs)(Ps.g, {
        waiting: "waiting" === fs,
        startsAt: xs,
        children: [Ys.length > 0 && (0, Ws.jsxs)("span", {
          className: "BedwarsLobbyTeams",
          children: [(0, Ws.jsx)("span", {
            className: "BedwarsLobbyPads",
            children: Ys.map((ss => {
              let [ds, xs, fs] = ss;
              return (0, Ws.jsx)(Ps.c, {
                className: "BedwarsLobbyPad",
                label: Xs === ds ? (0, bs.j)(rs, ds) : void 0,
                title: (0, bs.j)(rs, ds),
                count: xs,
                cap: fs,
                mine: Xs === ds,
                style: (0, bs.n)(ds)
              }, ds)
            }))
          }), (0, Ws.jsx)(Ps.k, {
            onPad: "" !== Xs
          })]
        }), 0 === Ys.length && (0, Ws.jsx)(Ps.f, {
          count: Bs,
          max: Gs
        })]
      })
    }));
    var hs = xs(1765),
      Ds = xs(39711),
      sj = xs(36875),
      jj = xs(42654),
      dj = xs(42663);

    function xj(ss) {
      let {
        moments: ds
      } = ss;
      const {
        t: xs
      } = (0, ps.I)(), {
        isTouchScreen: fs
      } = (0, ws.o)(["isTouchScreen"]), {
        bedLost: Bs,
        stamp: Gs
      } = ds;
      return (0, Ws.jsxs)(Ws.Fragment, {
        children: [null !== Bs && (0, Ws.jsx)("div", {
          className: "BedwarsBedLostEdge"
        }, Bs), null !== Gs && (0, Ws.jsx)(dj.b, {
          place: fs ? "BelowCrosshair" : "OverHotbar",
          children: (0, Ws.jsxs)("div", {
            className: "BedwarsFinalKillStamp",
            children: [(0, Ws.jsxs)("b", {
              className: "SmallTextBold",
              children: [(0, Ws.jsx)(Fs.e, {
                name: "skull"
              }), xs(`${bs.c}finalKill`)]
            }), (0, Ws.jsx)("span", {
              className: "SmallTextBold",
              children: Gs.victimName
            })]
          }, Gs.id)
        })]
      })
    }

    function fj(ss) {
      let {
        myTeam: ds
      } = ss;
      const {
        t: xs
      } = (0, ps.I)();
      return (0, Ws.jsxs)("div", {
        className: "BedwarsBedLostBanner",
        children: [(0, Ws.jsxs)("div", {
          className: "BedwarsBedLostTitle FullyFancyText",
          children: [(0, Ws.jsx)("span", {
            className: "BedwarsBedLostItem",
            children: (0, Ws.jsx)(es.d, {
              itemName: (0, bs.g)(ds),
              amount: 0
            })
          }), xs(`${bs.c}yourBedDestroyed`)]
        }), (0, Ws.jsx)("div", {
          className: "BedwarsBedLostSub SmallTextBold",
          children: xs(`${bs.c}noMoreRespawns`)
        })]
      })
    }

    function Jj(ss) {
      let {
        hud: ds,
        wire: xs,
        moments: Bs
      } = ss;
      const [Gs, Ys] = (0, fs.useState)(null), [Xs, rs] = (0, fs.useState)(null), Es = (0, sj.s)(Xs, Gs);
      (0, jj.c)(Xs, Es);
      const [, , , qs, , Ns, Ks, ws] = xs, Ls = "scheduled" === ws[0] && (0 === Ks.length || ds.shrinkAt < ds.scheduleAt[0]);
      return (0, Ws.jsxs)("div", {
        ref: Ys,
        className: "BedwarsTopHud",
        style: null === Es ? void 0 : {
          top: Es
        },
        children: [(0, Ws.jsxs)("div", {
          ref: rs,
          className: "BedwarsTopStatus",
          children: [(0, Ws.jsx)("div", {
            className: "BedwarsTeamStrip",
            children: (0, bs.z)(Ns, qs).map((ss => (0, Ws.jsx)(Bj, {
              team: ss,
              mine: ss[0] === qs,
              flashing: Bs.flashes.has(ss[0])
            }, ss[0])))
          }), (0, Ws.jsxs)("div", {
            className: "BedwarsPhaseRow",
            children: [Ks.length > 0 && !Ls && (0, Ws.jsx)(Gj, {
              phase: Ks[0][0],
              endsAt: ds.scheduleAt[0]
            }), "collapsing" === ws[0] && (0, Ws.jsx)(Yj, {
              endsAt: 0
            }), Ls && (0, Ws.jsx)(Yj, {
              endsAt: ds.shrinkAt
            })]
          })]
        }), null !== Bs.bedLost && (0, Ws.jsx)(fj, {
          myTeam: qs
        }, Bs.bedLost), null !== Bs.toast && (0, Ws.jsx)(Xj, {
          toast: Bs.toast
        }, Bs.toast.id)]
      })
    }

    function Bj(ss) {
      let {
        team: ds,
        mine: xs,
        flashing: fs
      } = ss;
      const {
        t: Bs
      } = (0, ps.I)(), {
        isTouchScreen: Gs
      } = (0, ws.o)(["isTouchScreen"]), [Ys, Xs, rs, qs, Ns] = ds, Ks = "gone" !== Xs;
      return (0, Ws.jsxs)("div", {
        className: Es()("BedwarsTeamChip", {
          Mine: xs,
          Out: Ns,
          NoBed: !Ks && !Ns,
          Flash: fs
        }),
        style: (0, bs.n)(Ys),
        children: [Ns && (0, Ws.jsx)(Fs.e, {
          name: "xmark",
          className: "BedwarsTeamChipX"
        }), !Ns && Ks && (0, Ws.jsx)("span", {
          className: "BedwarsTeamChipBed",
          children: (0, Ws.jsx)(es.d, {
            itemName: (0, bs.g)(Ys),
            amount: 0
          })
        }), !Ns && !Ks && (0, Ws.jsx)("span", {
          className: "BedwarsTeamChipCount",
          children: rs
        }), !Ns && qs > 1 && (0, Ws.jsx)("span", {
          className: "BedwarsTeamChipPips",
          children: Array.from({
            length: qs
          }, ((ss, ds) => (0, Ws.jsx)("i", {
            className: Es()({
              On: ds < rs
            })
          }, ds)))
        }), xs && !Gs && (0, Ws.jsx)("span", {
          className: "BedwarsYouTag",
          children: Bs(`${bs.c}you`)
        })]
      })
    }

    function Gj(ss) {
      let {
        phase: ds,
        endsAt: xs
      } = ss;
      const {
        t: fs
      } = (0, ps.I)(), Bs = (0, Rs.f)(xs), Gs = (0, bs.w)(ds);
      return (0, Ws.jsxs)("div", {
        className: Es()("BedwarsPhaseChip SmallTextBold", {
          Red: "bedsGone" === ds,
          Pulse: Bs <= 10
        }),
        children: [null !== Gs && (0, Ws.jsx)("span", {
          className: "BedwarsPhaseItem",
          children: (0, Ws.jsx)(es.d, {
            itemName: Gs,
            amount: 0
          })
        }), null === Gs && (0, Ws.jsx)(Fs.e, {
          name: "shield-halved",
          className: "BedwarsPhaseIcon"
        }), (0, Ws.jsx)("span", {
          children: (0, bs.h)(fs, ds)
        }), (0, Ws.jsx)("b", {
          children: (0, Rs.b)(Bs)
        })]
      })
    }

    function Yj(ss) {
      let {
        endsAt: ds
      } = ss;
      const {
        t: xs
      } = (0, ps.I)(), fs = (0, Rs.f)(ds);
      return (0, Ws.jsxs)("div", {
        className: Es()("BedwarsPhaseChip Red SmallTextBold", {
          Pulse: 0 !== ds && fs <= 10
        }),
        children: [(0, Ws.jsx)(Fs.e, {
          name: "triangle-exclamation",
          className: "BedwarsPhaseIcon"
        }), (0, Ws.jsx)("span", {
          children: xs(0 === ds ? `${bs.c}arenaCollapsing` : `${bs.c}arenaCollapse`)
        }), 0 !== ds && (0, Ws.jsx)("b", {
          children: (0, Rs.b)(fs)
        })]
      })
    }

    function Xj(ss) {
      let {
        toast: ds
      } = ss;
      const {
        accent: xs,
        iconItem: fs,
        icon: Bs = "arrow-up",
        title: Gs,
        sub: Ys
      } = ds, Xs = "team" in xs ? xs.team : null;
      return (0, Ws.jsxs)("div", {
        className: Es()("BedwarsToast SmallTextBold", "tone" in xs ? xs.tone : "Team"),
        style: null === Xs ? void 0 : (0, bs.n)(Xs),
        children: [null !== fs && (0, Ws.jsx)("span", {
          className: "BedwarsToastItem",
          children: (0, Ws.jsx)(es.d, {
            itemName: fs,
            amount: 0
          })
        }), null === fs && (0, Ws.jsx)(Fs.e, {
          name: Bs,
          className: "BedwarsToastIcon"
        }), (0, Ws.jsx)("span", {
          className: "BedwarsToastTitle",
          children: Gs
        }), "" !== Ys && (0, Ws.jsx)("span", {
          className: "BedwarsToastSub",
          children: Ys
        })]
      })
    }
    var rj = xs(3847),
      Ej = xs(39810),
      qj = xs(42669);
    const Nj = "BedwarsWalletAboveBars";
    let Kj = 1;

    function wj() {
      const ss = (0, rj.g)("currencyAmounts");
      return ss ? (0, Ws.jsx)(Ej.h, {
        placement: "statBars",
        children: (0, Ws.jsx)(Lj, {
          currencies: ss
        })
      }) : null
    }

    function Lj(ss) {
      let {
        currencies: ds
      } = ss;
      const [xs, Bs] = (0, fs.useState)(null), [Gs, Ys] = (0, fs.useState)(null), Xs = function(ss, ds) {
        const [xs, Bs] = (0, fs.useState)(!1);
        return (0, fs.useLayoutEffect)((() => {
          const xs = null === ss || void 0 === ss ? void 0 : ss.closest(".BottomScreenStatBarList");
          if (!ss || !ds || !xs) return;
          const fs = () => {
            const fs = xs.getBoundingClientRect(),
              Gs = xs.querySelector(".BottomScreenStatBarWrapper"),
              Ys = fs.left + ds.getBoundingClientRect().width,
              Xs = Gs ? Gs.getBoundingClientRect().left - 8 : fs.right;
            Bs(Xs - Ys < ss.scrollWidth)
          };
          fs();
          const Gs = new ResizeObserver(fs);
          Gs.observe(xs), Gs.observe(ss), Gs.observe(ds);
          const Ys = new MutationObserver(fs);
          return Ys.observe(xs, {
            childList: !0
          }), () => {
            Gs.disconnect(), Ys.disconnect()
          }
        }), [ss, ds]), (0, fs.useEffect)((() => (document.body.classList.toggle(Nj, xs), () => {
          document.body.classList.remove(Nj)
        })), [xs]), xs
      }(xs, Gs), rs = function(ss) {
        const ds = (0, Vs.h)("inventory", bs.q),
          xs = (0, fs.useRef)(!1);
        null === ds ? xs.current = !1 : !xs.current && (0, bs.s)(ss, ds) && (xs.current = !0);
        const Bs = xs.current ? ds : null;
        return (0, fs.useMemo)((() => (0, bs.A)(ss, Bs)), [ss, Bs])
      }(ds), Ns = function(ss) {
        var ds, xs;
        const {
          openEverythingMenuName: Bs
        } = (0, ws.o)(["openEverythingMenuName"]), Gs = Bs === qs.u.SHOP, [Ys, Xs] = (0, fs.useState)([]), rs = (0, fs.useRef)({}), Es = (0, fs.useRef)({}), Ns = (0, fs.useRef)(0);
        (0, fs.useEffect)((() => {
          let ds = !1;
          for (const fs of bs.b) {
            const Bs = ss[fs],
              Ys = rs.current[fs];
            var xs;
            if (rs.current[fs] = Bs, void 0 !== Ys && Bs > Ys && !Gs) Es.current[fs] = (null !== (xs = Es.current[fs]) && void 0 !== xs ? xs : 0) + Bs - Ys, ds = !0
          }
          ds && (window.clearTimeout(Ns.current), Ns.current = window.setTimeout((() => {
            const ss = performance.now(),
              ds = bs.b.flatMap((ds => {
                var xs;
                const fs = null !== (xs = Es.current[ds]) && void 0 !== xs ? xs : 0;
                return fs > 0 ? [{
                  id: Kj++,
                  currency: ds,
                  amount: fs,
                  until: ss + 1200
                }] : []
              }));
            Es.current = {}, Xs((xs => [...xs.filter((ds => {
              let {
                until: xs
              } = ds;
              return xs > ss
            })), ...ds]))
          }), 600))
        }), [ss, Gs]), (0, fs.useEffect)((() => () => {
          window.clearTimeout(Ns.current)
        }), []);
        const Ks = performance.now(),
          Ls = Ys.filter((ss => {
            let {
              until: ds
            } = ss;
            return ds > Ks
          }));
        return (0, qj.c)(null !== (ds = null === (xs = Ls[0]) || void 0 === xs ? void 0 : xs.until) && void 0 !== ds ? ds : 0), Ls
      }((0, fs.useMemo)((() => (0, bs.A)(ds, null)), [ds]));
      return (0, Ws.jsxs)(Ws.Fragment, {
        children: [(0, Ws.jsx)("span", {
          ref: Ys,
          className: "BedwarsWalletReach"
        }), (0, Ws.jsx)("div", {
          ref: Bs,
          className: Es()("BedwarsWallet", {
            AboveBars: Xs
          }),
          children: bs.b.map((ss => {
            const ds = rs[ss];
            return (0, Ws.jsxs)("div", {
              className: Es()("BedwarsWalletChip", {
                Zero: 0 === ds
              }),
              children: [(0, Ws.jsx)("span", {
                className: "BedwarsWalletIcon",
                children: (0, Ws.jsx)(es.d, {
                  itemName: ss,
                  amount: 0
                })
              }), (0, Ws.jsx)("span", {
                className: "BedwarsWalletAmount SmallTextBold",
                children: ds
              }), Ns.filter((ds => ds.currency === ss)).map((ss => (0, Ws.jsx)("span", {
                className: "BedwarsWalletFloater SmallTextBold",
                children: `+${ss.amount}`
              }, ss.id)))]
            }, ss)
          }))
        })]
      })
    }
    var Vj = xs(39876),
      Fj = xs(42673);
    const ij = {
      shown: null,
      waiting: []
    };
    let Oj = 1;

    function pj(ss) {
      var ds, xs;
      const {
        t: Bs
      } = (0, ps.I)(), Gs = (0, gs.r)(), Ys = (0, gs.l)(), [Xs, rs] = (0, fs.useState)(ij), Es = (0, fs.useRef)(0), [, qs] = (0, fs.useReducer)((ss => ss + 1), 0), [Ns, Ks] = (0, fs.useState)(new Map), [ws, Ls] = (0, fs.useState)(null), [Fs, is] = (0, fs.useState)(null), Os = (0, fs.useRef)(null);
      Os.current ??= uj(ss.get("hud"));
      const us = ss => {
        const ds = performance.now();
        rs((xs => function(ss, ds) {
          return {
            ...ss,
            waiting: [...ss.waiting, ds].slice(-4)
          }
        }(xs, {
          ...ss,
          id: Oj++,
          at: ds
        })))
      };
      (0, Vj.c)((() => {
        const ss = performance.now(),
          ds = Es.current <= ss;
        Es.current = ss + 4e3, ds && qs()
      }));
      const es = ss => {
          Ks((ds => new Map(ds).set(ss, performance.now() + 1600)))
        },
        Rs = (0, fs.useRef)(null);
      (0, Vs.d)("localPlayerAliveSet", (ds => {
        var xs;
        if (!ds) return void(Rs.current ??= performance.now());
        const fs = ss.get("death"),
          Ys = Rs.current;
        if (Rs.current = null, null === Ys || !fs || !(0, Fj.b)(fs.at, Ys)) return;
        const [, Xs, qs, Ns, Ks, ws, , , Ls] = fs.wire;
        if (Ls || "match" !== (null === (xs = ss.get("hud").wire) || void 0 === xs ? void 0 : xs[0])) return;
        const Vs = "player" === Xs && "" !== qs,
          Fs = {
            id: Oj++,
            at: performance.now(),
            accent: Vs ? {
              team: Ks
            } : {
              tone: "Red"
            },
            iconItem: Vs && "" !== ws ? ws : null,
            icon: "skull",
            title: Vs ? Bs("respawnPage:killedBy", {
              name: Gs(Ns)
            }) : vs(Bs, Xs),
            sub: Vs ? ws : "" === Ns ? "" : Bs(`${cs}lastHitBy`, {
              name: Gs(Ns)
            })
          };
        Es.current = 0, rs((ss => function(ss, ds) {
          return {
            shown: {
              toast: ds,
              until: ds.at + 3e3
            },
            waiting: ss.waiting
          }
        }(ss, Fs)))
      })), (0, hs.e)(Is("bedDestroyed"), (ss => {
        if (!ss) return;
        const [, ds, xs, , fs, , Ys] = ss.wire;
        Ys ? Ls({
          until: performance.now() + 2500,
          value: ss.seq
        }) : (es(ds), "phase" !== xs && us({
          accent: {
            team: ds
          },
          iconItem: (0, bs.g)(ds),
          title: Bs(`${bs.c}bedDestroyed`, {
            team: (0, bs.j)(Bs, ds)
          }),
          sub: "" === fs ? "" : Bs(`${bs.c}byPlayer`, {
            name: Gs(fs)
          })
        }))
      })), (0, hs.e)(Is("teamEliminated"), (ds => {
        var xs;
        const fs = null === (xs = ss.get("hud").wire) || void 0 === xs ? void 0 : xs[3];
        if (!ds || ds.wire[1] === fs) return;
        const Gs = ds.wire[1];
        es(Gs), us({
          accent: {
            team: Gs
          },
          iconItem: (0, bs.g)(Gs),
          title: Bs(`${bs.c}teamEliminated`, {
            team: (0, bs.j)(Bs, Gs)
          }),
          sub: ""
        })
      })), (0, hs.e)(Is("finalKills"), (ss => {
        const ds = ss.at(-1);
        ds && ds.wire[1] === Ys && is({
          until: performance.now() + 1800,
          value: {
            id: ds.seq,
            victimName: Gs(ds.wire[5])
          }
        })
      })), (0, hs.e)(Is("upgrade"), (ss => {
        if (!ss) return;
        const [, ds, xs, fs, Xs] = ss.wire;
        if (ds === Ys) return;
        const rs = (0, bs.o)(Bs, fs, Xs);
        us({
          accent: {
            tone: "Cyan"
          },
          iconItem: null,
          title: "" === ds ? Bs(`${bs.c}upgradeFree`, {
            upgrade: rs
          }) : Bs(`${bs.c}upgradeBought`, {
            name: Gs(xs),
            upgrade: rs
          }),
          sub: ""
        })
      })), (0, hs.e)(Is("hud"), (ss => {
        var ds;
        const xs = uj(ss),
          fs = performance.now();
        if ("match" === (null === (ds = ss.wire) || void 0 === ds ? void 0 : ds[0]))
          for (const [Ys, Xs] of null !== (Gs = Os.current) && void 0 !== Gs ? Gs : []) {
            var Gs;
            !xs.has(Ys) && Xs <= fs + 2e3 && us({
              accent: {
                tone: "bedsGone" === Ys ? "Red" : "Cyan"
              },
              iconItem: (0, bs.w)(Ys),
              title: (0, bs.h)(Bs, Ys),
              sub: Bs(`${bs.c}phaseReached_${Ys}`)
            })
          }
        Os.current = xs
      }));
      const Ss = performance.now(),
        Ws = Es.current > Ss,
        {
          shown: Hs
        } = Xs,
        Us = null !== Hs && Hs.until > Ss;
      (0, fs.useEffect)((() => {
        const ss = performance.now();
        rs((ds => function(ss, ds, xs) {
          const {
            shown: fs,
            waiting: Bs
          } = ss, Gs = null !== fs && fs.until > ds;
          if (xs > ds) return Gs ? {
            shown: null,
            waiting: Bs.length < 4 ? [fs.toast, ...Bs] : Bs
          } : ss;
          if (Gs) return ss;
          const Ys = Bs.filter((ss => {
            let {
              at: fs
            } = ss;
            return ds - Math.max(fs, xs) < 15e3
          }));
          if (0 === Ys.length) return null === fs && 0 === Bs.length ? ss : ij;
          const [Xs, ...rs] = Ys;
          return {
            shown: {
              toast: Xs,
              until: ds + (rs.length > 0 ? 2e3 : 3e3)
            },
            waiting: rs
          }
        }(ds, ss, Es.current)))
      }), [Xs, Us, Ws]);
      const Ts = new Map([...Ns].filter((ss => {
          let [, ds] = ss;
          return ds > Ss
        }))),
        ys = [Us ? Hs.until : 0, ...Ts.values(), null !== (ds = null === ws || void 0 === ws ? void 0 : ws.until) && void 0 !== ds ? ds : 0, null !== (xs = null === Fs || void 0 === Fs ? void 0 : Fs.until) && void 0 !== xs ? xs : 0, Ws && Xs.waiting.length > 0 ? Es.current : 0].filter((ss => ss > Ss));
      return (0, qj.c)(ys.length > 0 ? Math.min(...ys) : 0), {
        toast: Us ? Hs.toast : null,
        flashes: Ts,
        bedLost: ws && ws.until > Ss ? ws.value : null,
        stamp: Fs && Fs.until > Ss ? Fs.value : null
      }
    }

    function uj(ss) {
      var ds, xs;
      return new Map((null !== (ds = null === (xs = ss.wire) || void 0 === xs ? void 0 : xs[6]) && void 0 !== ds ? ds : []).map(((ds, xs) => {
        let [fs] = ds;
        return [fs, ss.scheduleAt[xs]]
      })))
    }

    function gj(ss) {
      let {
        store: ds
      } = ss;
      const xs = (0, Ss.d)(ds, "hud"),
        Bs = (0, gs.n)(),
        Gs = pj(ds),
        {
          t: Ys
        } = (0, ps.I)();
      ! function(ss, ds) {
        (0, fs.useEffect)((() => (0, Ds.k)({
          mark: (xs, fs) => function(ss, ds, xs, fs) {
            const Bs = null === ds.victim.id ? (0, bs.y)(ds.withItem) : null;
            if (null !== Bs) return {
              tag: null,
              className: "BedwarsBedRow",
              victimName: fs(`${bs.c}bedRow`, {
                team: (0, bs.j)(fs, Bs)
              })
            };
            const Gs = ds.killer.id !== ds.victim.id && ss.get("leaderboard").some((ss => {
              let [xs] = ss;
              return xs === ds.killer.id
            }));
            return ss.get("finalKills").some((ss => {
              let {
                at: fs,
                wire: Bs
              } = ss;
              return Bs[4] === ds.victim.id && (!Gs || Bs[1] === ds.killer.id) && Math.abs(fs - xs) < 1e3
            })) ? {
              tag: fs(`${bs.c}finalTag`),
              className: null,
              victimName: null
            } : null
          }(ss, xs, fs, ds)
        })), [ss, ds]), (0, hs.e)(Is("finalKills"), Ds.g)
      }(ds, Ys);
      const Xs = xs.wire;
      if (!Xs || "match" !== Xs[0] || Bs) return null;
      const rs = Xs[4];
      return (0, Ws.jsxs)("div", {
        className: "BedwarsHud",
        children: [(0, Ws.jsx)(Jj, {
          hud: xs,
          wire: Xs,
          moments: Gs
        }), !rs && (0, Ws.jsxs)(Ws.Fragment, {
          children: [(0, Ws.jsx)(wj, {}), (0, Ws.jsx)(xj, {
            moments: Gs
          })]
        })]
      })
    }
    var ej = xs(42679),
      Rj = xs(36869),
      Sj = xs(42682);

    function bj(ss) {
      var ds;
      let {
        store: xs,
        state: fs
      } = ss;
      const {
        t: Bs
      } = (0, ps.I)(), Gs = (0, gs.r)(), Ys = (0, Fj.e)((0, Ss.d)(xs, "death"), fs.alive), Xs = (0, Ss.d)(xs, "hud").wire, rs = Ts(xs);
      (0, Rj.i)(fs.showing);
      const [, qs = "other", Ns = "", Ks = "", ws = "", Ls = "", Vs = []] = null !== Ys && void 0 !== Ys ? Ys : [], Fs = "player" === qs && "" !== Ns, is = null === Xs || void 0 === Xs || null === (ds = Xs[5].find((ss => {
        let [ds] = ss;
        return ds === Xs[3]
      }))) || void 0 === ds ? void 0 : ds[1], Os = Fs && (0, Ws.jsxs)(Ws.Fragment, {
        children: [Ls && (0, Ws.jsxs)(Ws.Fragment, {
          children: [(0, Ws.jsx)("span", {
            className: "BedwarsDeathItem",
            children: (0, Ws.jsx)(es.d, {
              itemName: Ls,
              amount: 0
            })
          }), (0, Ws.jsx)("span", {
            children: Ls
          }), (0, Ws.jsx)("span", {
            children: "\xb7"
          })]
        }), (0, Ws.jsx)(Zs, {
          team: ws
        }), (0, Ws.jsx)("span", {
          children: (0, bs.j)(Bs, ws)
        })]
      }), us = !Fs && "" !== Ks && Bs(`${cs}lastHitBy`, {
        name: Gs(Ks)
      });
      return (0, Ws.jsxs)("div", {
        className: "BedwarsDeathCard MatchDeathCard",
        style: Fs ? (0, bs.n)(ws) : void 0,
        children: [rs && (0, Ws.jsx)("div", {
          className: "BedwarsDeathResult",
          children: (0, Ws.jsx)(ys, {
            result: rs
          })
        }), (0, Ws.jsx)(Sj.c, {
          killerId: Fs ? Ns : null,
          eyebrow: Fs && Bs(`${cs}killedBy`),
          title: Fs ? Gs(Ks) : vs(Bs, qs),
          detail: Os || us,
          state: fs
        }), (0, Ws.jsxs)("div", {
          className: "BedwarsDeathLife",
          children: [Xs && is && (0, Ws.jsxs)("span", {
            className: Es()("BedwarsDeathChip SmallTextBold", "gone" === is ? "Bad" : "Good"),
            children: [(0, Ws.jsx)(Zs, {
              team: Xs[3],
              gone: "gone" === is
            }), Bs("gone" === is ? `${cs}bedGoneLastLife` : `${cs}bedSafe`)]
          }), Ys && Vs.map((ss => (0, Ws.jsx)(Wj, {
            loss: ss
          }, ss[0]))), Ys && 0 === Vs.length && (0, Ws.jsx)("span", {
            className: "BedwarsDeathChip SmallTextBold Dim",
            children: Bs(`${cs}nothingLost`)
          })]
        }), (0, Ws.jsx)("div", {
          className: "BedwarsDeathStatus FullyFancyText",
          children: fs.status
        })]
      })
    }

    function Wj(ss) {
      let {
        loss: [ds, xs, fs]
      } = ss;
      const {
        t: Bs
      } = (0, ps.I)();
      return (0, Ws.jsxs)("span", {
        className: "BedwarsDeathChip SmallTextBold",
        children: ["" !== fs && (0, Ws.jsx)("span", {
          className: "BedwarsDeathItem",
          children: (0, Ws.jsx)(es.d, {
            itemName: `${fs} ${ds}`,
            amount: 0
          })
        }), Bs(`${cs}tool_${ds}`), ": ", (0, Ws.jsx)("s", {
          children: xs
        }), "" !== fs && ` \u2192 ${fs}`]
      })
    }

    function cj(ss) {
      var ds;
      let {
        store: xs,
        actions: fs,
        showing: Bs
      } = ss;
      const {
        t: Gs
      } = (0, ps.I)(), Ys = (0, Ss.d)(xs, "hud").wire, Xs = (0, Ss.d)(xs, "eliminations"), rs = (0, Ss.d)(xs, "leaderboard"), Es = Ts(xs), qs = (0, gs.l)(), Ns = null !== Ys && (null !== Es || "match" === Ys[0] && Ys[4]) && "" !== Ys[3];
      if ((0, Rj.i)(Bs && Ns), !Ys || !Ns) return (0, Ws.jsx)(Ws.Fragment, {
        children: fs
      });
      const Ks = Ys[3],
        ws = null === (ds = Xs.find((ss => ss.wire[1] === Ks))) || void 0 === ds ? void 0 : ds.wire,
        Ls = rs.find((ss => ss[0] === qs));
      return (0, Ws.jsxs)("div", {
        className: "BedwarsEliminated",
        children: [(0, Ws.jsxs)("div", {
          className: "BedwarsEliminatedCard",
          children: [Es && (0, Ws.jsx)(ys, {
            result: Es
          }), !Es && (0, Ws.jsxs)(Ws.Fragment, {
            children: [(0, Ws.jsxs)("div", {
              className: "BedwarsEliminatedTitle FullyFancyText",
              children: [(0, Ws.jsx)(Fs.e, {
                name: "skull"
              }), Gs(`${cs}eliminated`)]
            }), (0, Ws.jsxs)("div", {
              className: "BedwarsEliminatedPlace FullyFancyText",
              children: [ws && (0, Ws.jsxs)(Ws.Fragment, {
                children: ["#", ws[2], " ", (0, Ws.jsx)("span", {
                  children: Gs(`${cs}ofTeams`, {
                    teams: String(ws[3])
                  })
                })]
              }), !ws && (0, Ws.jsx)("span", {
                children: Gs(`${cs}teamPlaysOn`)
              })]
            })]
          }), Ls && (0, Ws.jsxs)("div", {
            className: "BedwarsEliminatedStats",
            children: [(0, Ws.jsx)(gs.i, {
              value: String(Ls[4]),
              label: Gs(`${cs}finalKills`)
            }), (0, Ws.jsx)(gs.i, {
              value: String(Ls[5]),
              label: Gs(`${cs}bedsBroken`)
            }), (0, Ws.jsx)(gs.i, {
              value: String(Ls[3]),
              label: Gs(`${cs}kills`)
            })]
          })]
        }), (0, Ws.jsx)("div", {
          className: "BedwarsEliminatedActions",
          children: fs
        })]
      })
    }
    var Hj = xs(2709),
      vj = xs(36814),
      Uj = xs(39815),
      Tj = xs(39821),
      yj = xs(36659),
      Zj = xs(5944),
      Cj = xs(42687);

    function Aj(ss) {
      var ds;
      let {
        store: xs
      } = ss;
      const Bs = (0, Ss.d)(xs, "roundEnd"),
        [Gs, , , Ys = ""] = null !== (ds = (0, Ss.d)(xs, "hud").wire) && void 0 !== ds ? ds : [],
        Xs = (0, Vs.j)("localPlayerAlive"),
        rs = (0, Rs.f)(Bs.lobbyAt),
        Es = (0, gs.n)(),
        [qs, Ns] = (0, fs.useState)(0),
        {
          isUiHidden: Ks
        } = (0, ws.o)(["isUiHidden"]),
        Ls = !1 === (0, Uj.j)(),
        Fs = "roundEnd" === Bs.wire[0] && "ended" === Gs && Xs && rs > 0 && !Es && qs !== Bs.lobbyAt && !Ks && Ls;
      return (0, Rj.r)(Fs), (0, Ws.jsx)(yj.e, {
        showing: Fs,
        globallyUniqueKey: "BedwarsResults",
        children: "roundEnd" === Bs.wire[0] && (0, Ws.jsx)(zj, {
          wire: Bs.wire,
          myTeam: Ys,
          secondsLeft: rs,
          close: () => {
            Ns(Bs.lobbyAt)
          }
        })
      })
    }

    function zj(ss) {
      let {
        wire: ds,
        myTeam: xs,
        secondsLeft: Bs,
        close: Gs
      } = ss;
      const {
        t: Ys
      } = (0, ps.I)(), Xs = (0, Tj.e)(), rs = (0, vj.j)(), [qs] = (0, fs.useState)((() => performance.now())), Ns = (0, Rj.n)(qs), [, Ks, , ws, Ls, Vs, is, us, es, Rs] = ds;
      return (0, Ws.jsx)(Zj.e, {
        close: Gs,
        togglePointerLock: !1,
        closeOnPressBackground: !1,
        className: "BedwarsResultsScreen MatchResultsScreen",
        children: (0, Ws.jsxs)("section", {
          className: Es()("BedwarsResults", "win" === Ks ? "Won" : "Lost"),
          role: "dialog",
          "aria-modal": "true",
          "aria-labelledby": "bedwarsResultsTitle",
          children: [(0, Ws.jsxs)("header", {
            id: "bedwarsResultsTitle",
            className: "BedwarsResultsTop",
            children: [(0, Ws.jsx)(gs.g, {
              children: Us(Ys, ds)
            }), "spectated" !== Ks && "" !== ws && (0, Ws.jsx)("div", {
              className: "BedwarsResultsWhy SmallTextBold",
              style: (0, bs.n)(ws),
              children: Ys(`${cs}teamWins`, {
                team: (0, bs.j)(Ys, ws)
              })
            })]
          }), (0, Ws.jsxs)("div", {
            className: "BedwarsResultsMid",
            children: [Vs && (0, Ws.jsx)(aj, {
              mvp: Vs
            }), "spectated" !== Ks && (0, Ws.jsxs)("div", {
              className: "BedwarsResultsYou",
              children: [(0, Ws.jsx)(gs.i, {
                value: String(us),
                label: Ys(`${cs}finalKills`)
              }), (0, Ws.jsx)(gs.i, {
                value: String(es),
                label: Ys(`${cs}bedsBroken`)
              }), (0, Ws.jsx)(gs.i, {
                value: String(is),
                label: Ys(`${cs}kills`)
              })]
            }), Ls.length > 0 && (0, Ws.jsx)("ol", {
              className: "BedwarsResultsPlaces",
              children: Ls.map((ss => (0, Ws.jsx)(lj, {
                entry: ss,
                mine: ss[0] === xs && "spectated" !== Ks
              }, ss[0])))
            })]
          }), (0, Ws.jsxs)("div", {
            className: "BedwarsResultsActions",
            children: [(0, Ws.jsxs)(Os.Q, {
              onClick: Hj.f,
              disabled: !Ns,
              touchPressOn: "pointerup",
              children: [(0, Ws.jsx)(Fs.e, {
                name: "door-open"
              }), " ", Ys(`${cs}leave`)]
            }), (0, Ws.jsx)(Os.e, {
              onClick: Gs,
              disabled: !Ns,
              touchPressOn: "pointerup",
              children: Ys("sessionBasedGame:stayInLobby")
            }), (0, Ws.jsxs)(Os.l, {
              className: "BedwarsResultsPlayAgain",
              onClick: Xs,
              disabled: !Ns,
              padDefaultFocus: !0,
              touchPressOn: "pointerup",
              children: [(0, Ws.jsx)(Cj.c, {
                secondsLeft: Bs,
                totalSeconds: Math.round(Rs / 1e3),
                done: !1
              }), Ys("respawnPage:playAgain")]
            })]
          }), null !== rs && (0, Ws.jsx)(vj.i, {
            offer: rs
          })]
        })
      })
    }

    function aj(ss) {
      let {
        mvp: [ds, xs, fs, , , Bs, Gs]
      } = ss;
      const {
        t: Ys
      } = (0, ps.I)(), Xs = (0, gs.r)();
      return (0, Ws.jsxs)("div", {
        className: "BedwarsResultsMvp",
        style: (0, bs.n)(fs),
        children: [(0, Ws.jsx)("span", {
          className: "BedwarsResultsCrown",
          children: (0, Ws.jsx)(Fs.e, {
            name: "crown"
          })
        }), (0, Ws.jsx)("div", {
          className: "BedwarsResultsMvpHead",
          children: (0, Ws.jsx)(gs.e, {
            playerId: ds
          })
        }), (0, Ws.jsx)("div", {
          className: "BedwarsResultsMvpLabel SmallTextBold",
          children: Ys(`${cs}mvp`)
        }), (0, Ws.jsx)("div", {
          className: "BedwarsResultsMvpName SmallTextBold",
          children: Xs(xs)
        }), (0, Ws.jsx)("div", {
          className: "BedwarsResultsMvpStats SmallTextBold",
          children: Ys(`${cs}mvpStats`, {
            finalKills: String(Bs),
            beds: String(Gs)
          })
        })]
      })
    }

    function lj(ss) {
      let {
        entry: [ds, xs],
        mine: fs
      } = ss;
      const {
        t: Bs
      } = (0, ps.I)();
      return (0, Ws.jsxs)("li", {
        className: Es()("BedwarsResultsPlace SmallTextBold", {
          Mine: fs
        }),
        style: (0, bs.n)(ds),
        children: [(0, Ws.jsxs)("span", {
          className: "BedwarsResultsPlaceNumber",
          children: ["#", xs]
        }), (0, Ws.jsx)(Zs, {
          team: ds
        }), (0, Ws.jsx)("span", {
          className: "BedwarsResultsPlaceTeam",
          children: (0, bs.j)(Bs, ds)
        })]
      })
    }

    function oj(ss) {
      var ds, xs;
      let {
        store: Bs
      } = ss;
      const Ys = "lobby" !== (null !== (ds = null === (xs = (0, Ss.d)(Bs, "hud").wire) || void 0 === xs ? void 0 : xs[0]) && void 0 !== ds ? ds : "lobby");
      return (0, ej.d)(Ys), (0, fs.useEffect)((() => {
        const ss = (0, Gs.O)((ss => (0, Ws.jsx)(bj, {
            store: Bs,
            state: ss
          })), {
            closesOnRespawn: !0
          }),
          ds = (0, Gs.H)(((ss, ds) => (0, Ws.jsx)(cj, {
            store: Bs,
            actions: ss,
            showing: ds
          })));
        return () => {
          ss(), ds()
        }
      }), [Bs]), (0, Ws.jsx)(Aj, {
        store: Bs
      })
    }

    function mj(ss) {
      return (0, Ws.jsxs)(Ws.Fragment, {
        children: [(0, Ws.jsx)(gj, {
          ...ss
        }), (0, Ws.jsx)(oj, {
          ...ss
        }), (0, Ws.jsx)(Ms, {
          ...ss
        })]
      })
    }
    const Ij = "BedwarsUi",
      Qj = function(ss, ds, xs) {
        let rs;
        const Es = new Qs;
        let qs = null,
          Ns = null;
        return {
          plugins: {
            placeAgainstBeds: (0, Ys.d)()
          },
          onCreate: ss => {
            rs = ss, document.body.classList.add(Ij), Ns = (0, Xs.g)(rs), qs = (0, Gs.P)((0, fs.createElement)(mj, {
              store: Es,
              votes: Ns
            }), {
              content: (0, fs.createElement)(Cs, {
                store: Es,
                variation: xs
              })
            })
          },
          onClose: () => {
            var ss, ds;
            document.body.classList.remove(Ij), null === (ss = qs) || void 0 === ss || ss(), qs = null, null === (ds = Ns) || void 0 === ds || ds.dispose(), Ns = null
          },
          onReceivedMessageFromServer: (ss, ds) => {
            if (Es.ZE(ss, ds), ss === Bs) {
              var xs;
              const ss = Es.get("lobby").wire;
              null === (xs = Ns) || void 0 === xs || xs.onCards("lobby" === ss[0] ? ss[7] : [])
            }
          },
          onPlayerAltAction: (ss, ds, xs, fs, Bs, Gs) => {
            ((ss, ds) => {
              if (!ds || "Mesh" !== rs.getEntityType(ds)) return;
              const xs = rs.getEntityName(ds);
              "Upgrades" === xs ? rs.openShop(ss, !1, "Upgrades") : "Items" === xs && rs.openShop(ss, !1, "Recommended")
            })(ss, Gs)
          }
        }
      }
  },
  36728: (ss, ds, xs) => {
    xs.d(ds, {
      A: () => is,
      b: () => Gs,
      c: () => Bs,
      g: () => Xs,
      h: () => Ns,
      j: () => Es,
      n: () => Ys,
      o: () => Ls,
      q: () => Vs,
      s: () => Os,
      w: () => Ks,
      y: () => rs,
      z: () => qs
    });
    var fs = xs(456);
    const Bs = "bedwarsHud:",
      Gs = ["Coal", "Iron Bar", "Diamond", "Moonstone"];

    function Ys(ss) {
      if ("" !== ss) return {
        "--team": (0, fs.hb)(ss),
        "--teamText": (0, fs.jb)(ss)
      }
    }

    function Xs(ss) {
      return `${(0,fs.eb)(ss)} Bed`
    }

    function rs(ss) {
      const ds = /^_?(\w+) Bed$/.exec(ss);
      return ds ? (0, fs.V)(ds[1]) : null
    }

    function Es(ss, ds) {
      return ss(`${Bs}team_${ds}`)
    }

    function qs(ss, ds) {
      return [...ss.filter((ss => {
        let [xs] = ss;
        return xs === ds
      })), ...ss.filter((ss => {
        let [xs] = ss;
        return xs !== ds
      }))]
    }

    function Ns(ss, ds) {
      return ss(`${Bs}phase_${ds}`)
    }

    function Ks(ss) {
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
    const ws = new Set(["armour", "damage", "generator"]);

    function Ls(ss, ds, xs) {
      return ws.has(ds) ? ss(`${Bs}upgrade_${ds}`, {
        level: (0, fs.X)(xs)
      }) : ss("alarm" === ds && xs >= 2 ? `${Bs}upgrade_recallAlarm` : `${Bs}upgrade_${ds}`)
    }

    function Vs(ss) {
      return ss.chest ? null : Gs.map((ds => {
        let xs = 0;
        for (const Bs of ss.player) {
          var fs;
          if ((null === Bs || void 0 === Bs ? void 0 : Bs.name) === ds) xs += null !== (fs = Bs.amount) && void 0 !== fs ? fs : 1
        }
        return xs
      })).join(",")
    }

    function Fs(ss) {
      return ss.split(",").map(Number)
    }

    function is(ss, ds) {
      const xs = null === ds ? void 0 : Fs(ds);
      return Object.fromEntries(Gs.map(((ds, fs) => {
        var Bs;
        const Gs = ss[ds],
          Ys = null !== (Bs = null === Gs || void 0 === Gs ? void 0 : Gs.amount) && void 0 !== Bs ? Bs : 0,
          Xs = null === Gs || void 0 === Gs ? void 0 : Gs.inventoryAmount;
        return [ds, xs && void 0 !== Xs ? Math.max(0, Ys + xs[fs] - Xs) : Ys]
      })))
    }

    function Os(ss, ds) {
      const xs = Fs(ds);
      return Gs.every(((ds, fs) => {
        var Bs;
        return (null === (Bs = ss[ds]) || void 0 === Bs ? void 0 : Bs.inventoryAmount) === xs[fs]
      }))
    }
  },
  41280: (ss, ds, xs) => {
    xs.d(ds, {
      d: () => Xs
    });
    var fs = xs(456),
      Bs = xs(40110),
      Gs = xs(5881);
    const Ys = ["Leaf Bed", "_Leaf Bed Head", ...fs.ld.flatMap((ss => [`${ss} Bed`, `_${ss} Bed Head`, `${ss} Strongbed`, `_${ss} Strongbed Head`]))];

    function Xs() {
      let ss;
      return {
        onCreate(ds) {
          ss = ds
        },
        altVetoBlocks: Ys,
        onPlayerAttemptAltAction(ds, xs, fs, Ys, Xs, rs) {
          var Es;
          if ((0, Bs.c)(ss.getMetaInfo(Xs).rootName) && !ss.isEntityInteractable(rs) && (0, Gs.c)(null === (Es = ss.dBs(ds)) || void 0 === Es ? void 0 : Es.typeObj.type)) return "preventAction"
        }
      }
    }
  },
  42663: (ss, ds, xs) => {
    xs.d(ds, {
      b: () => Xs
    });
    var fs = xs(1311),
      Bs = xs.n(fs),
      Gs = xs(39810),
      Ys = xs(1518);

    function Xs(ss) {
      let {
        place: ds,
        hidden: xs = !1,
        children: fs
      } = ss;
      return "OverHotbar" !== ds ? (0, Ys.jsx)("div", {
        className: Bs()("ClientGameCentreSlot", ds, {
          Hidden: xs
        }),
        children: fs
      }) : (0, Ys.jsx)(Gs.h, {
        children: (0, Ys.jsx)("div", {
          className: "ClientGameOverHotbar",
          children: (0, Ys.jsx)("div", {
            className: "ClientGameCentreSlot OverHotbar",
            children: fs
          })
        })
      })
    }
  },
  42636: (ss, ds, xs) => {
    xs.d(ds, {
      b: () => Ys
    });
    var fs = xs(2421),
      Bs = xs(42617),
      Gs = xs(1518);

    function Ys(ss) {
      let {
        status: ds,
        cards: xs
      } = ss;
      const Ys = (0, fs.j)("localPlayerAlive");
      return (0, Bs.n)() ? null : (0, Gs.jsxs)(Gs.Fragment, {
        children: [ds, Ys && xs]
      })
    }
  },
  42641: (ss, ds, xs) => {
    xs.d(ds, {
      c: () => Vs,
      f: () => is,
      g: () => ws,
      k: () => Fs
    });
    var fs = xs(66),
      Bs = xs(1311),
      Gs = xs.n(Bs),
      Ys = xs(1676),
      Xs = xs(36875),
      rs = xs(39838),
      Es = xs(16),
      qs = xs(1418),
      Ns = xs(1518);
    const Ks = 10;

    function ws(ss) {
      let {
        waiting: ds,
        startsAt: xs,
        children: Bs
      } = ss;
      const [Gs, Ys] = (0, fs.useState)(null), [rs, Es] = (0, fs.useState)(null), qs = (0, Xs.s)(Gs, rs);
      return (0, Ns.jsx)("div", {
        ref: Es,
        className: "LobbyStatusContainer",
        style: null === qs ? void 0 : {
          top: qs
        },
        children: (0, Ns.jsxs)("div", {
          ref: Ys,
          className: "LobbyStatus",
          children: [(0, Ns.jsx)(Ls, {
            waiting: ds,
            startsAt: xs
          }), void 0 !== Bs && (0, Ns.jsx)("div", {
            className: "LobbyStatusRow",
            children: Bs
          })]
        })
      })
    }

    function Ls(ss) {
      let {
        waiting: ds,
        startsAt: xs
      } = ss;
      const {
        t: fs
      } = (0, qs.I)(), Bs = (0, rs.f)(ds ? 0 : xs);
      return (0, Ns.jsxs)("div", {
        className: "LobbyCountdown",
        children: [ds && (0, Ns.jsx)("span", {
          className: "LobbyCountdownLabel",
          children: fs("clientGameLobby:waiting")
        }), !ds && (0, Ns.jsxs)(Ns.Fragment, {
          children: [(0, Ns.jsx)("span", {
            className: "LobbyCountdownLabel",
            children: fs("clientGameLobby:startingIn")
          }), (0, Ns.jsx)("span", {
            className: Gs()("LobbyCountdownTime", {
              Soon: Bs < Ks
            }),
            children: (0, rs.b)(Bs)
          })]
        })]
      })
    }

    function Vs(ss) {
      let {
        count: ds,
        cap: xs,
        mine: fs,
        style: Bs,
        label: Ys,
        className: Xs,
        title: rs
      } = ss;
      const {
        t: Es
      } = (0, qs.I)();
      return (0, Ns.jsxs)("span", {
        className: Gs()("LobbyPad", Xs, {
          Mine: fs,
          Full: ds >= xs
        }),
        style: Bs,
        title: rs,
        children: [Ys, (0, Ns.jsx)("span", {
          className: "LobbyPadCount",
          children: Es("clientGameLobby:teamCount", {
            count: ds,
            cap: xs
          })
        })]
      })
    }

    function Fs(ss) {
      let {
        onPad: ds
      } = ss;
      const {
        t: xs
      } = (0, qs.I)(), {
        isTouchScreen: fs
      } = (0, Es.o)(["isTouchScreen"]);
      return (0, Ns.jsx)("span", {
        className: "LobbyTeamHint",
        children: xs(fs ? "clientGameLobby:teamHintTouch" : ds ? "clientGameLobby:teamHintSwitch" : "clientGameLobby:teamHintPick")
      })
    }

    function is(ss) {
      let {
        count: ds,
        max: xs
      } = ss;
      const {
        t: fs
      } = (0, qs.I)();
      return (0, Ns.jsxs)("span", {
        className: "LobbyPlayers",
        children: [(0, Ns.jsx)(Ys.e, {
          name: "user-group"
        }), fs("clientGameLobby:players", {
          count: ds,
          max: xs
        })]
      })
    }
  },
  42597: (ss, ds, xs) => {
    xs.d(ds, {
      d: () => Ys,
      g: () => rs
    });
    var fs = xs(42601),
      Bs = xs(41751),
      Gs = xs(19);
    const Ys = "clientGame:mapVote";
    class Xs {
      constructor(ss, ds) {
        this.EE = ss, this.api = ds, this.view = {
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
        const ds = ss.map((ss => ss[0])).join("\n");
        if (ds !== this.cardsKey) return this.cardsKey = ds, this.unsent = !1, void this.set({
          hidden: !1,
          pending: null
        });
        const xs = this.view.pending;
        if (null === xs) return;
        const fs = ss.find((ss => ss[0] === xs));
        (!fs || fs[6] && !this.unsent) && (this.unsent = !1, this.set({
          ...this.view,
          pending: null
        }))
      }
      dispose() {
        this.clearPendingTimer(), null !== this.spacingTimer && (clearTimeout(this.spacingTimer), this.spacingTimer = null)
      }
      flush() {
        const ss = this.view.pending;
        this.unsent && null !== ss && null === this.spacingTimer && (this.unsent = !1, this.api.sendMessageToServer(fs.b, {
          lobbyMapKey: ss
        }), this.spacingTimer = setTimeout((() => {
          this.spacingTimer = null, this.flush()
        }), 1e3), this.clearPendingTimer(), this.pendingTimer = setTimeout((() => {
          this.pendingTimer = null, this.unsent || this.view.pending !== ss || this.set({
            ...this.view,
            pending: null
          })
        }), Bs.b))
      }
      clearPendingTimer() {
        null !== this.pendingTimer && (clearTimeout(this.pendingTimer), this.pendingTimer = null)
      }
      set(ss) {
        this.view = ss, this.EE(ss)
      }
    }

    function rs(ss) {
      return new Xs((ss => {
        Gs.k.EE(Ys, ss, !0)
      }), ss)
    }
  },
  42648: (ss, ds, xs) => {
    xs.d(ds, {
      d: () => Is
    });
    var fs = xs(66),
      Bs = xs(1311),
      Gs = xs.n(Bs),
      Ys = xs(42601),
      Xs = xs(39810),
      rs = xs(1676),
      Es = xs(36681),
      qs = xs(2450),
      Ns = xs(2441),
      Ks = xs(6705),
      ws = xs(3745),
      Ls = xs(2314),
      Vs = xs(5948),
      Fs = xs(4126),
      is = xs(1765),
      Os = xs(1530),
      ps = xs(1536),
      us = xs(16),
      gs = xs(2421),
      es = xs(1418),
      Rs = xs(1805),
      Ss = xs(42597),
      bs = xs(3953),
      Ws = xs(2509),
      cs = xs(5282),
      Hs = xs(1325),
      vs = xs(19);
    const Us = 4,
      Ts = 1e3,
      ys = [".LobbyStatus"],
      Zs = [...ys, ".ChatIconWrapper", ".ChatInputWrapper"],
      Cs = [...Zs, ".InGameUi .TopRightIcons", ".InGameUi .TopRightElementsRight"],
      As = [".BottomMiddleElements > *", "#clientGameHud-bottom > *", ".MiddleTextBottom .MiddleText", ".ControlsTutorialDiv"],
      zs = [...As, ".HotBarContainer.Touch .TouchInventoryKey"];
    var as = xs(1518);
    const ls = "mapVoteStrip",
      os = 8;

    function ms() {
      const ss = (0, Os.p)();
      return 1 === ss.length && ss[0] === ls && ((0, Os.q)(ls), !0)
    }

    function Is(ss) {
      var ds, xs, Bs, Ks, ws;
      let {
        maps: Os,
        myVoteWeight: gs,
        votes: os,
        imageDir: Is,
        mutationLabel: ks,
        className: Ps
      } = ss;
      const {
        t: ns
      } = (0, es.I)(), Ms = gs > 1, ts = (0, qs.f)(), hs = !Ms && ts, [Ds, sj] = (0, fs.useState)(null), jj = (0, is.f)(Ss.d, os.getView()), {
        isTouchScreen: dj,
        openInGameMenuName: xj,
        openEverythingMenuName: fj,
        loadingOverlayVisible: Jj
      } = (0, us.o)(["isTouchScreen", "openInGameMenuName", "openEverythingMenuName", "loadingOverlayVisible"]), Bj = function(ss, ds) {
        const [xs, Bs] = (0, fs.useState)(null);
        return (0, fs.useLayoutEffect)((() => {
          if (!ss) return;
          const xs = () => {
            const xs = ss.getBoundingClientRect(),
              fs = ss => [...document.querySelectorAll(ss.join(","))].flatMap((ss => {
                const ds = ss.getBoundingClientRect(),
                  fs = (ds.left + ds.right) / 2,
                  Bs = (0, Ws.e)(ss) && !ss.closest(".HudPreviewStage");
                return ds.width > 0 && ds.height > 0 && fs > xs.left && fs < xs.right && Bs ? [ds] : []
              })),
              Gs = ds && matchMedia("(orientation: portrait)").matches,
              Ys = ds && ((0, Hs.h)(window.innerWidth, window.innerHeight) || matchMedia(Hs.d).matches);
            let Xs = Gs ? Zs : ys;
            Ys && (Xs = Cs);
            let rs = 0;
            for (const ss of fs(Xs)) rs = Math.max(rs, ss.bottom);
            let Es = Gs && !Ys ? window.innerHeight / 2 : window.innerHeight;
            for (const ss of fs(Ys ? As : zs)) Es = Math.min(Es, ss.top);
            const qs = {
              top: rs + Us,
              bottom: Math.max(rs + Us, Es - Us)
            };
            Bs((ss => (null === ss || void 0 === ss ? void 0 : ss.top) === qs.top && ss.bottom === qs.bottom ? ss : qs))
          };
          let fs = 0;
          const Gs = () => {
            cancelAnimationFrame(fs), fs = requestAnimationFrame(xs)
          };
          xs();
          const Ys = setInterval(xs, Ts);
          window.addEventListener("resize", Gs);
          const Xs = [(0, vs.m)(bs.e, Gs), (0, vs.m)(cs.b, Gs)];
          return () => {
            clearInterval(Ys), cancelAnimationFrame(fs), window.removeEventListener("resize", Gs);
            for (const ss of Xs) ss()
          }
        }), [ss, ds]), xs
      }(Ds, dj), Gj = null !== xj || null !== fj, Yj = (0, Fs.b)(), Xj = !dj && !jj.hidden && !Gj && !Yj;
      (0, Vs.c)(!0, Xj, ls, !0);
      const rj = Xj && !Jj;
      (0, fs.useEffect)((() => {
        if (!rj) return;
        const ss = ss => {
          var ds;
          ss.isTrusted && "mouse" === ss.pointerType && ss.target === (null === (ds = (0, ps.bb)().gameRender()) || void 0 === ds ? void 0 : ds.canvas) && ms() && os.setHidden(!0)
        };
        return window.addEventListener("pointerdown", ss, {
          capture: !0
        }), () => {
          window.removeEventListener("pointerdown", ss, {
            capture: !0
          })
        }
      }), [rj, os]);
      const Ej = hs && !Jj;
      (0, fs.useEffect)((() => {
        Ej && (0, Ns.e)()
      }), [Ej]);
      const qj = null !== (ds = null !== (xs = jj.pending) && void 0 !== xs ? xs : null === (Bs = Os.find((ss => ss[6]))) || void 0 === Bs ? void 0 : Bs[0]) && void 0 !== ds ? ds : null,
        Nj = null !== (Ks = null === (ws = Os.find((ss => ss[0] === qj))) || void 0 === ws ? void 0 : ws[1]) && void 0 !== Ks ? Ks : null;
      return Jj ? null : jj.hidden ? (0, as.jsx)(Xs.h, {
        children: (0, as.jsxs)("button", {
          type: "button",
          className: "MapVoteChip",
          "data-over-keys": "",
          ...(0, Rs.f)((() => {
            os.setHidden(!1)
          }), "pointerup"),
          children: [(0, as.jsx)("span", {
            className: "MapVoteChipLabel",
            children: ns("clientGameLobby:mapVote")
          }), (0, as.jsx)("span", {
            className: "MapVoteChipVote",
            children: null !== Nj && void 0 !== Nj ? Nj : ns("clientGameLobby:notVoted")
          }), !dj && (0, as.jsxs)("span", {
            className: "MapVoteChipShop",
            children: [ns("clientGameLobby:voteInShop"), (0, as.jsx)(Ls.d, {
              noaAction: "OpenShop",
              padHidesKey: !0
            })]
          }), (0, as.jsx)(rs.e, {
            name: "angle-up"
          })]
        })
      }) : (0, as.jsx)("div", {
        className: Gs()("MapVoteOverlay", {
          Touch: dj
        }),
        style: null === Bj ? void 0 : {
          top: Bj.top,
          height: Bj.bottom - Bj.top
        },
        children: (0, as.jsxs)("div", {
          ref: sj,
          className: Gs()("MapVoteStrip", Ps, {
            Touch: dj
          }),
          children: [(0, as.jsxs)("div", {
            className: "MapVoteHeader",
            children: [(0, as.jsx)("span", {
              className: "MapVoteTitle",
              children: ns("clientGameLobby:voteTitle")
            }), (0, as.jsx)("span", {
              className: "MapVoteHint",
              children: ns("clientGameLobby:voteHint")
            }), (0, as.jsxs)("button", {
              type: "button",
              className: "MapVoteHide",
              ...(0, Rs.f)((() => {
                os.setHidden(!0)
              }), "pointerup"),
              children: [ns("clientGameLobby:hide"), (0, as.jsx)(rs.e, {
                name: "angle-down"
              })]
            })]
          }), Ms && (0, as.jsx)("div", {
            className: "MapVoteHyperLine",
            children: ns("hyperMapVote:yourVoteCounts")
          }), (0, as.jsxs)("div", {
            className: "MapVoteCards",
            style: {
              "--map-cards": Os.length
            },
            children: [Os.map(((ss, ds) => (0, as.jsx)(Qs, {
              map: ss,
              chance: (0, Ys.f)(Os, ds),
              mine: qj === ss[0],
              onVote: ss => {
                os.vote(ss), ms()
              },
              showHeads: !dj,
              imageDir: Is,
              mutationLabel: ks(ss[3])
            }, ss[0]))), hs && (0, as.jsx)(Es.d, {
              title: ns("hyperMapVote:popupTitle"),
              buttonText: ns("homePage:getHyperRank"),
              analyticsClick: {
                id: "map_vote.get_hyper",
                value: "strip"
              },
              touchPressOn: "pointerup",
              onClick: () => {
                (0, Ns.b)()
              }
            })]
          })]
        })
      })
    }

    function Qs(ss) {
      let {
        map: ds,
        chance: xs,
        mine: Bs,
        onVote: Ys,
        showHeads: Xs,
        imageDir: Es,
        mutationLabel: qs
      } = ss;
      const {
        t: Ns
      } = (0, es.I)(), [ws, Ls, Vs, , Fs, , , is, Os] = ds, [ps, us] = (0, fs.useState)(!1);
      return (0, as.jsxs)("button", {
        type: "button",
        className: Gs()("MapVoteCard", {
          Mine: Bs
        }),
        "aria-pressed": Bs,
        ...(0, Rs.f)((() => {
          Bs || Ys(ws)
        }), "pointerup"),
        children: [(0, as.jsxs)("div", {
          className: "MapVoteCardImage",
          children: [null !== Os && (0, as.jsx)(Ks.b, {
            game: {
              schematicId: Os
            }
          }), null === Os && !ps && (0, as.jsx)("img", {
            alt: "",
            src: `/textures/games/${Es}/${Vs}`,
            onError: () => {
              us(!0)
            }
          }), Fs && (0, as.jsx)("span", {
            className: "MapVoteCardNew",
            children: Ns("clientGameLobby:new")
          }), null !== qs && (0, as.jsx)("span", {
            className: "MapVoteCardMutation",
            children: qs
          }), !Bs && (0, as.jsx)("span", {
            className: "MapVoteCardVoteLabel",
            children: Ns("clientGameLobby:vote")
          }), Bs && (0, as.jsx)("span", {
            className: "MapVoteCardCheck",
            children: (0, as.jsx)(rs.e, {
              name: "check"
            })
          })]
        }), (0, as.jsxs)("div", {
          className: "MapVoteCardInfo",
          children: [(0, as.jsx)("span", {
            className: "MapVoteCardName",
            children: Ls
          }), (0, as.jsxs)("span", {
            className: "MapVoteCardVotes",
            children: [is.length, (0, as.jsx)(rs.e, {
              name: "user"
            })]
          })]
        }), (0, as.jsx)("div", {
          className: "MapVoteCardBar",
          children: (0, as.jsx)("i", {
            style: {
              width: `${xs}%`
            }
          })
        }), (0, as.jsxs)("div", {
          className: "MapVoteCardFooter",
          children: [Xs && (0, as.jsx)(ks, {
            voters: is
          }), (0, as.jsx)("span", {
            className: "MapVoteCardChance",
            children: Ns("clientGameLobby:chance", {
              percent: xs
            })
          })]
        })]
      })
    }

    function ks(ss) {
      let {
        voters: ds
      } = ss;
      const xs = (0, gs.j)("players");
      return (0, as.jsx)("span", {
        className: "MapVoteCardHeads",
        children: ds.slice(0, os).map((ss => {
          var ds;
          const fs = null === (ds = xs.byId[ss]) || void 0 === ds ? void 0 : ds.cosmetics;
          return fs && (0, as.jsx)(ws.e, {
            cosmetics: fs
          }, ss)
        }))
      })
    }
  },
  42610: (ss, ds, xs) => {
    xs.d(ds, {
      k: () => Ks,
      d: () => Ls,
      h: () => ws
    });
    var fs = xs(1311),
      Bs = xs.n(fs),
      Gs = xs(1676),
      Ys = xs(1774),
      Xs = xs(5944),
      rs = xs(6708),
      Es = xs(3872),
      qs = xs(42617),
      Ns = xs(1518);

    function Ks(ss) {
      let {
        titleId: ds,
        title: xs,
        meta: fs,
        leading: rs,
        className: qs,
        children: Ks,
        footer: ws
      } = ss;
      return (0, Ns.jsx)(Xs.e, {
        close: Es.q,
        togglePointerLock: !1,
        className: "MatchBoardOverlay",
        children: (0, Ns.jsxs)("section", {
          className: Bs()("MatchBoard", qs),
          role: "dialog",
          "aria-modal": "true",
          "aria-labelledby": ds,
          children: [(0, Ns.jsxs)("header", {
            className: "MatchBoardHeader",
            children: [rs, (0, Ns.jsxs)("h2", {
              id: ds,
              className: "SmallTextBold",
              children: [(0, Ns.jsx)(Gs.e, {
                name: "list"
              }), xs]
            }), (0, Ns.jsx)("div", {
              className: "MatchBoardMeta SmallTextBold",
              children: fs
            }), (0, Ns.jsx)(Ys.i, {
              className: "MatchBoardClose",
              onClick: Es.q
            })]
          }), (0, Ns.jsx)("div", {
            className: "MatchBoardColumns",
            children: Ks
          }), ws && (0, Ns.jsx)("footer", {
            className: "MatchBoardFooter SmallTextBold",
            children: ws
          })]
        })
      })
    }

    function ws(ss) {
      let {
        columns: ds,
        teamStyle: xs,
        rows: fs,
        getRowKey: Gs,
        renderRow: Ys,
        className: Xs
      } = ss;
      return (0, Ns.jsx)("div", {
        className: Bs()("MatchBoardColumn", Xs),
        style: xs,
        children: (0, Ns.jsx)(rs.b, {
          className: Bs()("MatchBoardTable", {
            Team: void 0 !== xs
          }),
          columns: ds,
          rows: fs,
          getRowKey: Gs,
          renderRow: Ys
        })
      })
    }

    function Ls(ss) {
      let {
        playerId: ds,
        name: xs,
        mine: fs,
        dead: Gs,
        values: Ys,
        lead: Xs,
        note: rs,
        style: Es
      } = ss;
      return (0, Ns.jsxs)("tr", {
        className: Bs()({
          Mine: fs,
          Dead: Gs
        }),
        style: Es,
        children: [(0, Ns.jsx)("td", {
          children: (0, Ns.jsxs)("span", {
            className: "MatchBoardName",
            children: [Xs, (0, Ns.jsx)(qs.e, {
              playerId: ds
            }), (0, Ns.jsx)("span", {
              className: "MatchBoardNameText",
              children: xs
            }), rs && (0, Ns.jsx)("small", {
              className: "MatchBoardNote",
              children: rs
            })]
          })
        }), Ys.map(((ss, ds) => (0, Ns.jsx)("td", {
          children: ss
        }, ds)))]
      })
    }
  },
  42687: (ss, ds, xs) => {
    xs.d(ds, {
      c: () => Es
    });
    var fs = xs(1311),
      Bs = xs.n(fs),
      Gs = xs(1676),
      Ys = xs(1518);
    const Xs = 19,
      rs = 2 * Math.PI * Xs;

    function Es(ss) {
      let {
        secondsLeft: ds,
        totalSeconds: xs,
        done: fs,
        className: Es
      } = ss;
      const qs = xs > 0 ? Math.min(1, ds / xs) : 0;
      return (0, Ys.jsxs)("div", {
        className: Bs()("MatchCountdownRing", Es),
        children: [(0, Ys.jsxs)("svg", {
          viewBox: "0 0 44 44",
          children: [(0, Ys.jsx)("circle", {
            className: "MatchCountdownRingTrack",
            cx: "22",
            cy: "22",
            r: Xs
          }), (0, Ys.jsx)("circle", {
            className: "MatchCountdownRingFill",
            cx: "22",
            cy: "22",
            r: Xs,
            strokeDasharray: rs,
            strokeDashoffset: rs * (1 - (fs ? 0 : qs))
          })]
        }), (0, Ys.jsxs)("b", {
          className: "FullyFancyText",
          children: [fs && (0, Ys.jsx)(Gs.e, {
            name: "check"
          }), !fs && ds]
        })]
      })
    }
  },
  42682: (ss, ds, xs) => {
    xs.d(ds, {
      c: () => Xs
    });
    var fs = xs(1676),
      Bs = xs(42687),
      Gs = xs(42617),
      Ys = xs(1518);

    function Xs(ss) {
      let {
        killerId: ds,
        eyebrow: xs,
        title: Xs,
        detail: rs,
        state: Es
      } = ss;
      return (0, Ys.jsxs)("div", {
        className: "MatchDeathKiller",
        children: [null !== ds && (0, Ys.jsx)("div", {
          className: "MatchDeathHead",
          children: (0, Ys.jsx)(Gs.e, {
            playerId: ds
          })
        }), null === ds && (0, Ys.jsx)("div", {
          className: "MatchDeathHead MatchDeathSkull",
          children: (0, Ys.jsx)(fs.e, {
            name: "skull"
          })
        }), (0, Ys.jsxs)("div", {
          className: "MatchDeathWho",
          children: [xs && (0, Ys.jsx)("div", {
            className: "MatchDeathEyebrow SmallTextBold",
            children: xs
          }), (0, Ys.jsx)("div", {
            className: "MatchDeathName FullyFancyText",
            children: Xs
          }), rs && (0, Ys.jsx)("div", {
            className: "MatchDeathDetail SmallTextBold",
            children: rs
          })]
        }), (0, Ys.jsx)(Bs.c, {
          secondsLeft: Es.secondsLeft,
          totalSeconds: Es.totalSeconds,
          done: Es.alive || Es.secondsLeft <= 0
        })]
      })
    }
  },
  42617: (ss, ds, xs) => {
    xs.d(ds, {
      e: () => Ns,
      g: () => Vs,
      i: () => Ls,
      l: () => Ks,
      n: () => ws,
      r: () => qs
    });
    var fs = xs(66),
      Bs = xs(1311),
      Gs = xs.n(Bs),
      Ys = xs(2421),
      Xs = xs(3745),
      rs = xs(1492),
      Es = xs(1518);

    function qs() {
      const ss = (0, Ys.j)("hiddenPlayerNames");
      return (0, fs.useCallback)((ds => "" === ds ? "" : (0, rs.e)(ds, ss)), [ss])
    }

    function Ns(ss) {
      var ds;
      let {
        playerId: xs
      } = ss;
      const fs = null === (ds = (0, Ys.j)("players").byId[xs]) || void 0 === ds ? void 0 : ds.cosmetics;
      return (0, Es.jsx)(Xs.e, {
        cosmetics: null !== fs && void 0 !== fs ? fs : {}
      })
    }

    function Ks() {
      return (0, Ys.h)("players", (ss => ss.localId))
    }

    function ws() {
      return (0, Ys.h)("connectedGame", (ss => ss.replay))
    }

    function Ls(ss) {
      let {
        icon: ds,
        value: xs,
        label: fs,
        gold: Bs = !1
      } = ss;
      return (0, Es.jsxs)("div", {
        className: "MatchStat",
        children: [(0, Es.jsxs)("b", {
          className: Gs()("FullyFancyText", {
            Gold: Bs
          }),
          children: [ds, xs]
        }), (0, Es.jsx)("span", {
          className: "SmallTextBold",
          children: fs
        })]
      })
    }

    function Vs(ss) {
      let {
        children: ds
      } = ss;
      return (0, Es.jsx)("div", {
        className: "MatchResultsTitle FullyFancyText",
        children: ds
      })
    }
  },
  42679: (ss, ds, xs) => {
    xs.d(ds, {
      d: () => Gs
    });
    var fs = xs(66),
      Bs = xs(3872);

    function Gs(ss) {
      (0, fs.useEffect)((() => {
        if (!ss) return;
        const ds = (0, Bs.J)(Bs.D);
        return () => {
          ds(), (0, Bs.p)()
        }
      }), [ss])
    }
  },
  42673: (ss, ds, xs) => {
    xs.d(ds, {
      b: () => Gs,
      e: () => Ys
    });
    var fs = xs(66);
    const Bs = 3e3;

    function Gs(ss, ds) {
      return ss >= ds - Bs
    }

    function Ys(ss, ds) {
      var xs;
      const Bs = (0, fs.useRef)(performance.now()),
        Ys = (0, fs.useRef)(ds);
      !ds && Ys.current && (Bs.current = performance.now()), Ys.current = ds;
      const Xs = (0, fs.useRef)(null);
      return ss && Gs(ss.at, Bs.current) && (Xs.current = {
        diedAt: Bs.current,
        wire: ss.wire
      }), (null === (xs = Xs.current) || void 0 === xs ? void 0 : xs.diedAt) === Bs.current ? Xs.current.wire : null
    }
  },
  42654: (ss, ds, xs) => {
    xs.d(ds, {
      c: () => rs
    });
    var fs = xs(66),
      Bs = xs(36875),
      Gs = xs(2102);
    const Ys = "--clientGameKillfeedOffset",
      Xs = .3;

    function rs(ss, ds) {
      (0, fs.useLayoutEffect)((() => {
        if (!ss || null === ds) return;
        let xs = null;
        const fs = ss => {
            xs = ss, null === ss ? document.body.style.removeProperty(Ys) : document.body.style.setProperty(Ys, `${ss}px`)
          },
          rs = () => {
            var ds;
            const Ys = document.querySelector(".InGameUi .Killfeed");
            if (!Ys) return void fs(null);
            const rs = Xs * (0, Gs.getRemInPx)(),
              Es = Ys.getBoundingClientRect().top - (null !== (ds = xs) && void 0 !== ds ? ds : rs);
            fs(Math.max(Math.ceil(rs), Math.ceil(ss.getBoundingClientRect().bottom + Bs.c - Es)))
          },
          Es = new ResizeObserver(rs);
        Es.observe(ss);
        const qs = document.querySelector(`.InGameUi .${Bs.k}`);
        return qs && Es.observe(qs), rs(), window.addEventListener("resize", rs), () => {
          Es.disconnect(), window.removeEventListener("resize", rs), fs(null)
        }
      }), [ss, ds])
    }
  },
  42669: (ss, ds, xs) => {
    xs.d(ds, {
      c: () => Bs
    });
    var fs = xs(66);

    function Bs(ss) {
      const [ds, xs] = (0, fs.useReducer)((ss => ss + 1), 0);
      (0, fs.useEffect)((() => {
        const ds = ss - performance.now();
        if (0 === ss || ds <= 0) return;
        const fs = window.setTimeout(xs, Math.ceil(ds));
        return () => {
          window.clearTimeout(fs)
        }
      }), [ss, ds])
    }
  },
  42601: (ss, ds, xs) => {
    xs.d(ds, {
      b: () => fs,
      f: () => Bs
    });
    const fs = "lobbyMapVote";

    function Bs(ss, ds) {
      const xs = ss.reduce(((ss, ds) => ss + ds[5]), 0);
      return 0 === xs ? 0 === ss.length ? 0 : Math.round(100 / ss.length) : Math.round(ss[ds][5] / xs * 100)
    }
  }
};
Object.freeze(modules);
for (const ss in modules) Object.freeze(modules[ss]);