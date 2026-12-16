export const id = 293;
export const ids = [293];
export const modules = {
  39025: (ww, Pw, Uw) => {
    Uw.d(Pw, {
      d: () => Aw,
      e: () => dw,
      i: () => lw
    });
    var Fw = Uw(76),
      Dw = Uw(459),
      uw = Uw(4325),
      jw = Uw(1597),
      pw = Uw(1943),
      ow = Uw(1853),
      Lw = Uw(1527),
      Kw = Uw(18),
      tw = Uw(1409),
      ew = Uw(39027),
      Qw = Uw(39034),
      hw = Uw(39070);
    const Ew = ["", "postMatch:potgKill", "postMatch:potgDoubleKill", "postMatch:potgTripleKill", "postMatch:potgQuadKill"];

    function Zw(ww, Pw) {
      const Uw = 0 === ww.kills ? null : Pw(1 === ww.kills && ww.finalKill ? "postMatch:potgFinalKill" : Ew[Math.min(ww.kills, Ew.length - 1)]);
      if (0 === ww.beds) return null !== Uw && void 0 !== Uw ? Uw : "";
      if (null === Uw) return 1 === ww.beds ? Pw("postMatch:potgBedBreak") : Pw("postMatch:potgBedBreaks", {
        count: String(ww.beds)
      });
      const Fw = 1 === ww.beds ? Pw("postMatch:potgBedBreakJoined") : Pw("postMatch:potgBedBreaks", {
        count: String(ww.beds)
      });
      return Pw("postMatch:potgKillsAndBeds", {
        kills: Uw,
        beds: Fw
      })
    }
    var gw = Uw(39079),
      Ww = Uw(1428);
    let nw = null;
    const sw = new Set;

    function aw() {
      const ww = lw(),
        Pw = function() {
          const [ww, Pw] = (0, Fw.useState)(nw);
          return (0, Fw.useEffect)((() => {
            const ww = () => {
              Pw(nw)
            };
            return sw.add(ww), ww(), () => {
              sw.delete(ww)
            }
          }), []), ww
        }(),
        Uw = (0, gw.g)(),
        Dw = (0, ew.c)(),
        {
          isUiHidden: uw
        } = (0, Kw.p)(["isUiHidden"]);
      return null === ww || Pw === ww.key || Uw || Dw || uw ? null : ww
    }

    function Aw() {
      const ww = aw(),
        Pw = function() {
          const {
            isTouchScreen: ww,
            menuStack: Pw
          } = (0, Kw.p)(["isTouchScreen", "menuStack"]);
          return !ww && (0, tw.f)(Pw) && !(0, tw.i)(Pw, Dw.p.SHOP) && !(0, tw.i)(Pw, Dw.p.WORLD_CODE)
        }(),
        {
          crosshairGameView: Uw
        } = (0, Kw.p)(["crosshairGameView"]);
      return null === ww || !Pw || Uw ? null : (0, Ww.jsx)("div", {
        className: "MatchReplayMenuRow",
        children: (0, Ww.jsx)(dw, {
          offer: ww,
          close: () => {
            ! function(ww) {
              nw = ww;
              for (const Pw of sw) Pw()
            }(ww.key)
          }
        })
      })
    }

    function lw() {
      const ww = (0, uw.n)("matchReplay");
      return null !== ww && (0, Qw.c)(ww.key) ? null : ww
    }

    function dw(ww) {
      let {
        offer: Pw,
        close: Uw
      } = ww;
      const {
        t: Fw
      } = (0, Lw.F)();
      return (0, Ww.jsxs)(jw.d, {
        level: 2,
        surface: "hud",
        className: "MatchReplayCard",
        children: [null !== Pw.play && (0, Ww.jsxs)("div", {
          className: "MatchReplayCardText",
          children: [(0, Ww.jsx)("div", {
            className: "MatchReplayCardTitle SmallTextBold",
            children: Fw("postMatch:playOfTheGame", {
              name: Pw.play.name
            })
          }), (0, Ww.jsx)("div", {
            className: "MatchReplayCardPlay SmallTextLight",
            children: Zw(Pw.play, Fw)
          })]
        }), (0, Ww.jsxs)(pw.k, {
          className: "MatchReplayCardWatch",
          onClick: () => {
            var ww, Uw;
            (0, Qw.f)(Pw.key, null !== (ww = null === (Uw = Pw.play) || void 0 === Uw ? void 0 : Uw.playerEntityId) && void 0 !== ww ? ww : null).catch(hw.g)
          },
          analyticsClick: {
            id: "post_match.watch_replay"
          },
          touchPressOn: "pointerup",
          children: [(0, Ww.jsx)(ow.b, {
            name: "play"
          }), " ", null !== Pw.play ? Fw("postMatch:watch") : Fw("postMatch:watchMatch")]
        }), void 0 !== Uw && (0, Ww.jsx)(pw.l, {
          className: "MatchReplayCardClose",
          onClick: Uw,
          touchPressOn: "pointerup"
        })]
      })
    }
  },
  42054: (ww, Pw, Uw) => {
    Uw.d(Pw, {
      d: () => jw
    });
    var Fw = Uw(12080),
      Dw = Uw(2683),
      uw = Uw(1938);

    function jw(ww) {
      (0, Dw.c)("shotDamageToShow", ww);
      const Pw = (0, Fw.h)(ww);
      (0, uw.i)("yourAttackHit", Pw), (0, uw.i)("localGunHitmarker", ww), (0, uw.i)("damagedByOtherPlayer", Pw)
    }
  },
  41995: (ww, Pw, Uw) => {
    Uw.d(Pw, {
      e: () => ow
    });
    var Fw = Uw(148),
      Dw = Uw(18),
      uw = Uw(2683),
      jw = Uw(1768),
      pw = Uw(2014);

    function ow() {
      const ww = (0, pw.useNavigatePreserveSearch)(),
        {
          gameNameWithVariation: Pw,
          review: Uw
        } = (0, uw.i)("connectedGame");
      return () => {
        Uw ? (0, pw.navigateToHomePage)() : (0, jw.gb)((() => {
          (0, Dw.m)("inGameReplay"), ww((0, Fw.b)(Pw))
        }), "video_start")
      }
    }
  },
  44715: (ww, Pw, Uw) => {
    function Fw(ww) {
      return "CubeBlock" === ww || "SlabBlock" === ww || "StairsBlock" === ww
    }

    function Dw(ww) {
      return Fw(ww) || "TwoDBlock" === ww
    }
    Uw.d(Pw, {
      e: () => Fw,
      g: () => Dw
    })
  },
  66290: (ww, Pw, Uw) => {
    Uw.d(Pw, {
      b: () => wU
    });
    var Fw = Uw(76);
    const Dw = "bedwarsLobby";
    var uw = Uw(4349),
      jw = Uw(66297),
      pw = Uw(1390),
      ow = Uw.n(pw),
      Lw = Uw(459),
      Kw = Uw(448),
      tw = Uw(769),
      ew = Uw(1392),
      Qw = Uw(12235),
      hw = Uw(2683),
      Ew = Uw(1853),
      Zw = Uw(2581),
      gw = Uw(1943),
      Ww = Uw(1527),
      nw = Uw(66303),
      sw = Uw(66309),
      aw = Uw(2780),
      Aw = Uw(42019),
      lw = Uw(66311),
      dw = Uw(38751),
      Hw = Uw(1428);
    const qw = "bedwarsOverlays:",
      Mw = {
        void: `${qw}diedVoid`,
        fall: `${qw}diedFall`,
        mob: `${qw}diedMob`,
        other: "respawnPage:youDied"
      };

    function mw(ww, Pw) {
      return ww(Mw["player" === Pw ? "other" : Pw])
    }

    function fw(ww, Pw) {
      const [, Uw, Fw, Dw, uw] = Pw;
      return "spectated" === Uw ? "" === Dw ? ww(`${qw}matchOver`) : ww(`${qw}teamWins`, {
        team: (0, dw.l)(ww, Dw)
      }) : "win" === Uw ? ww(`${qw}victory`) : 0 === Fw || uw.length <= 2 ? ww(`${qw}defeat`) : ww(`${qw}placeTitle`, {
        place: String(Fw)
      })
    }

    function Bw(ww) {
      var Pw;
      const Uw = null === (Pw = (0, lw.f)(ww, "hud").wire) || void 0 === Pw ? void 0 : Pw[0],
        {
          wire: Fw,
          lobbyAt: Dw
        } = (0, lw.f)(ww, "roundEnd"),
        uw = (0, Aw.f)(Dw) > 0;
      return "ended" === Uw && "roundEnd" === Fw[0] && "spectated" !== Fw[1] && uw ? Fw : null
    }

    function zw(ww) {
      let {
        result: Pw
      } = ww;
      const {
        t: Uw
      } = (0, Ww.F)(), Fw = Pw[3];
      return (0, Hw.jsxs)("div", {
        className: ow()("BedwarsResultHeading", {
          Won: "win" === Pw[1]
        }),
        children: [(0, Hw.jsx)("div", {
          className: "BedwarsResultHeadingTitle FullyFancyText",
          children: fw(Uw, Pw)
        }), "" !== Fw && (0, Hw.jsx)("div", {
          className: "BedwarsResultHeadingWinner SmallTextBold",
          style: (0, dw.o)(Fw),
          children: Uw(`${qw}teamWins`, {
            team: (0, dw.l)(Uw, Fw)
          })
        })]
      })
    }

    function Yw(ww) {
      let {
        team: Pw,
        gone: Uw = !1
      } = ww;
      return (0, Hw.jsx)("span", {
        className: ow()("BedwarsBedIcon", {
          Gone: Uw
        }),
        children: (0, Hw.jsx)(aw.e, {
          itemName: (0, dw.i)(Pw),
          amount: 0
        })
      })
    }

    function Sw(ww) {
      var Pw;
      let {
        store: Uw,
        titleKey: Fw
      } = ww;
      const {
        t: Dw
      } = (0, Ww.F)(), jw = (0, lw.f)(Uw, "leaderboard"), pw = (0, lw.f)(Uw, "spectators"), Kw = (0, sw.t)(), [, tw = "", hw = "", Zw = "", , aw = []] = null !== (Pw = (0, lw.f)(Uw, "hud").wire) && void 0 !== Pw ? Pw : [], Aw = aw.filter((ww => ww[3] > 0)), Mw = (0, dw.F)(Aw, Zw);
      return (0, Hw.jsx)(nw.l, {
        titleId: "bedwarsBoardTitle",
        title: Dw(`${qw}${Fw}`),
        className: ow()("BedwarsBoard", {
          BedwarsBoardCols3: kw(aw.length)
        }),
        leading: (0, Hw.jsxs)(gw.P, {
          className: "BedwarsBoardLeave",
          onClick: () => {
            (0, Qw.b)()
          },
          children: [(0, Hw.jsx)(Ew.b, {
            name: "arrow-left"
          }), " ", Dw(`${qw}leave`)]
        }),
        meta: (0, Hw.jsxs)(Hw.Fragment, {
          children: [tw && (0, Hw.jsx)("span", {
            children: tw
          }), hw && (0, Hw.jsx)("span", {
            className: "BedwarsBoardMutation",
            children: hw
          })]
        }),
        footer: (0, Hw.jsxs)(Hw.Fragment, {
          children: [(0, Hw.jsx)("span", {
            className: "BedwarsBoardWatching",
            children: pw.length > 0 && (0, Hw.jsxs)(Hw.Fragment, {
              children: [(0, Hw.jsx)(Ew.b, {
                name: "eye"
              }), " ", Dw(`${qw}watching`, {
                count: pw.length
              }), " ", (0, Hw.jsx)("span", {
                className: "BedwarsBoardWatchingNames",
                children: pw.map(Kw).join(", ")
              })]
            })
          }), (0, Hw.jsx)(gw.g, {
            onClick: () => {
              (0, uw.o)(), ew.b.openPage(Lw.p.LOBBY_LEADERBOARD)
            },
            children: Dw(`${qw}lobbyAndPlayers`)
          })]
        }),
        children: Mw.map((ww => (0, Hw.jsx)(iw, {
          team: ww,
          mine: ww[0] === Zw,
          rows: jw.filter((Pw => Pw[2] === ww[0]))
        }, ww[0])))
      })
    }

    function iw(ww) {
      let {
        team: [Pw, Uw, Fw, , Dw],
        mine: uw,
        rows: jw
      } = ww;
      const {
        t: pw
      } = (0, Ww.F)(), Lw = (0, sw.t)(), Kw = (0, sw.l)(), tw = (0, hw.i)("lobbyLeaderboardRows"), ew = (0, hw.i)("players"), Qw = [{
        key: "name",
        header: (0, Hw.jsxs)("span", {
          className: "MatchBoardTeam",
          children: [(0, Hw.jsxs)("span", {
            className: "BedwarsBoardTeamName",
            children: [(0, Hw.jsx)(Yw, {
              team: Pw,
              gone: "gone" === Uw
            }), (0, dw.l)(pw, Pw), uw && (0, Hw.jsxs)("span", {
              className: "MatchBoardYou",
              children: [" \xb7 ", pw(`${qw}you`)]
            })]
          }), (0, Hw.jsxs)("span", {
            className: "BedwarsBoardBed",
            children: ["gone" !== Uw && (0, Hw.jsxs)(Hw.Fragment, {
              children: [(0, Hw.jsx)(Ew.b, {
                name: "check"
              }), " ", pw(`${qw}bed`)]
            }), "gone" === Uw && !Dw && pw(`${qw}alive`, {
              players: String(Fw)
            }), "gone" === Uw && Dw && pw(`${qw}out`)]
          })]
        })
      }, {
        key: "kills",
        header: (0, Hw.jsx)("abbr", {
          title: pw(`${qw}kills`),
          children: pw(`${qw}killsShort`)
        })
      }, {
        key: "finalKills",
        header: (0, Hw.jsx)("abbr", {
          title: pw(`${qw}finalKills`),
          children: pw(`${qw}finalKillsShort`)
        })
      }, {
        key: "beds",
        header: (0, Hw.jsx)("abbr", {
          title: pw(`${qw}bedsBroken`),
          children: pw(`${qw}bedsShort`)
        })
      }];
      return (0, Hw.jsx)(nw.i, {
        card: !0,
        className: ow()("BedwarsBoardCard", {
          Mine: uw
        }),
        columns: Qw,
        teamStyle: (0, dw.o)(Pw),
        rows: jw,
        getRowKey: ww => ww[0],
        renderRow: ww => {
          let [Pw, Uw, , Fw, Dw, uw, jw] = ww;
          return (0, Hw.jsx)(nw.e, {
            playerId: Pw,
            name: xw(ew.byId[Pw], Lw(Uw)),
            mine: Pw === Kw,
            dead: "alive" !== jw,
            note: Gw(tw[Pw]),
            values: [Fw, Dw, uw]
          })
        }
      })
    }

    function kw(ww) {
      return 3 === ww || 5 === ww || 6 === ww
    }

    function xw(ww, Pw) {
      var Uw;
      if ((null === ww || void 0 === ww ? void 0 : ww.name) !== Pw) return Pw;
      const Fw = null === (Uw = ww.cosmetics) || void 0 === Uw ? void 0 : Uw.nameColour;
      return (0, Hw.jsx)(Zw.d, {
        text: (0, Kw.v)(ww.ranks, Pw, Fw === tw.d ? void 0 : Fw)
      })
    }

    function Gw(ww) {
      var Pw, Uw;
      const Fw = null === ww || void 0 === ww || null === (Pw = ww.values) || void 0 === Pw ? void 0 : Pw.rank,
        Dw = null === ww || void 0 === ww || null === (Uw = ww.values) || void 0 === Uw ? void 0 : Uw.mmrDisplay;
      return void 0 === Fw || void 0 === Dw ? null : (0, Hw.jsxs)(Hw.Fragment, {
        children: [(0, Hw.jsx)(Zw.d, {
          text: Fw
        }), " \xb7 ", (0, Hw.jsx)(Zw.d, {
          text: Dw
        })]
      })
    }
    var vw = Uw(66318);
    const Cw = ["bedDestroyed", "teamEliminated", "upgrade", "alarm", "death"];

    function yw(ww) {
      return `bedwars:${ww}`
    }
    class Rw extends lw.e {
      constructor() {
        super(yw, {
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
      Gt(ww, Pw) {
        switch (ww) {
          case "bedwarsHud":
            return this.receiveHud(Pw), !0;
          case Dw: {
            const ww = Pw;
            return this.set("lobby", {
              wire: ww,
              startsAt: "lobby" === ww[0] ? (0, vw.c)(ww[2], this.get("lobby").startsAt) : 0
            }), !0
          }
          case "bedwarsRoundEnd": {
            const ww = Pw;
            return this.set("roundEnd", {
              wire: ww,
              lobbyAt: "roundEnd" === ww[0] ? performance.now() + ww[9] : 0
            }), !0
          }
          case "bedwarsLeaderboard": {
            const [ww, Uw] = Pw;
            return this.set("leaderboard", ww), this.set("spectators", Uw), !0
          }
          case "bedwarsEvent":
            return this.receiveEvent(Pw), !0;
          default:
            return !1
        }
      }
      receiveHud(ww) {
        var Pw, Uw;
        const Fw = this.get("hud"),
          Dw = (null === (Pw = Fw.wire) || void 0 === Pw ? void 0 : Pw[0]) === ww[0];
        if (Fw.wire && !Dw && "lobby" === ww[0]) {
          for (const ww of Cw) this.set(ww, null);
          this.set("eliminations", [])
        }
        const uw = new Map(Dw && Fw.wire ? Fw.wire[6].map(((ww, Pw) => {
            let [Uw] = ww;
            return [Uw, Fw.scheduleAt[Pw]]
          })) : []),
          [jw, pw] = ww[7],
          ow = ww[8],
          Lw = Dw ? null === (Uw = Fw.wire) || void 0 === Uw ? void 0 : Uw[8] : null,
          Kw = null !== ow && (null === Lw || void 0 === Lw ? void 0 : Lw[0]) === ow[0] && Lw[1] === ow[1];
        this.set("hud", {
          wire: ww,
          scheduleAt: ww[6].map((ww => {
            var Pw;
            let [Uw, Fw] = ww;
            return (0, vw.c)(Fw, null !== (Pw = uw.get(Uw)) && void 0 !== Pw ? Pw : 0)
          })),
          shrinkAt: "scheduled" === jw ? (0, vw.c)(pw, Fw.shrinkAt) : 0,
          matchEventAt: null === ow ? 0 : (0, vw.c)(ow[2], Kw ? Fw.matchEventAt : 0)
        })
      }
      receiveEvent(ww) {
        switch (ww[0]) {
          case "finalKill":
            this.set("finalKills", [...this.get("finalKills").slice(-11), this.entry(ww)]);
            break;
          case "bedDestroyed":
            this.set("bedDestroyed", this.entry(ww));
            break;
          case "teamEliminated": {
            const Pw = this.entry(ww);
            this.set("teamEliminated", Pw), this.set("eliminations", [...this.get("eliminations"), Pw]);
            break
          }
          case "upgrade":
            this.set("upgrade", this.entry(ww));
            break;
          case "alarm":
            this.set("alarm", this.entry(ww));
            break;
          case "death":
            this.set("death", this.entry(ww))
        }
      }
    }
    var Ow = Uw(66326),
      Tw = Uw(66330),
      Jw = Uw(66343);

    function Vw(ww) {
      let {
        store: Pw,
        votes: Uw,
        mode: Fw
      } = ww;
      const Dw = (0, lw.f)(Pw, "lobby");
      if ("lobby" !== Dw.wire[0]) return null;
      const uw = Dw.wire;
      return (0, Hw.jsx)(Ow.d, {
        status: (0, Hw.jsx)(rw, {
          wire: uw,
          startsAt: Dw.startsAt
        }),
        cards: uw[7].length > 0 && (0, Hw.jsx)(Jw.d, {
          maps: uw[7],
          myVoteWeight: uw[8],
          mapAdd: uw[9],
          votes: Uw,
          imageDir: Fw.mapImageDir,
          className: "BedwarsVoteStrip",
          mutationLabel: ww => "" === ww ? null : ww
        })
      })
    }
    const rw = (0, Fw.memo)((function(ww) {
      let {
        wire: Pw,
        startsAt: Uw
      } = ww;
      const [, Fw, , Dw, uw, jw, pw] = Pw, {
        t: ow
      } = (0, Ww.F)();
      return (0, Hw.jsxs)(Tw.g, {
        waiting: "waiting" === Fw,
        startsAt: Uw,
        children: [jw.length > 0 && (0, Hw.jsxs)("span", {
          className: "BedwarsLobbyTeams",
          children: [(0, Hw.jsx)("span", {
            className: "BedwarsLobbyPads",
            children: jw.map((ww => {
              let [Pw, Uw, Fw] = ww;
              return (0, Hw.jsx)(Tw.c, {
                className: "BedwarsLobbyPad",
                label: pw === Pw ? (0, dw.l)(ow, Pw) : void 0,
                title: (0, dw.l)(ow, Pw),
                count: Uw,
                cap: Fw,
                mine: pw === Pw,
                style: (0, dw.o)(Pw)
              }, Pw)
            }))
          }), (0, Hw.jsx)(Tw.h, {
            onPad: "" !== pw
          })]
        }), 0 === jw.length && (0, Hw.jsx)(Tw.e, {
          count: Dw,
          max: uw
        })]
      })
    }));
    var Iw = Uw(1938),
      Xw = Uw(41801),
      Nw = Uw(18),
      bw = Uw(2767),
      wP = Uw(1597),
      PP = Uw(42038),
      UP = Uw(1448),
      FP = Uw(1182),
      DP = Uw(66345),
      uP = Uw(66332),
      jP = Uw(66351);

    function pP(ww) {
      let {
        moments: Pw
      } = ww;
      const {
        t: Uw
      } = (0, Ww.F)(), {
        isTouchScreen: Fw
      } = (0, Nw.p)(["isTouchScreen"]), {
        bedLost: Dw,
        stamp: uw
      } = Pw;
      return (0, Hw.jsxs)(Hw.Fragment, {
        children: [null !== Dw && (0, Hw.jsx)("div", {
          className: "BedwarsBedLostEdge"
        }, Dw), null !== uw && (0, Hw.jsx)(jP.d, {
          place: Fw ? "BelowCrosshair" : "OverHotbar",
          children: (0, Hw.jsxs)("div", {
            className: "BedwarsFinalKillStamp",
            children: [(0, Hw.jsxs)(wP.d, {
              as: "b",
              level: 3,
              className: "BedwarsFinalKillLabel SmallTextBold",
              children: [(0, Hw.jsx)(Ew.b, {
                name: "skull"
              }), Uw(`${dw.f}finalKill`)]
            }), (0, Hw.jsx)("span", {
              className: "SmallTextBold",
              children: uw.victimName
            })]
          }, uw.id)
        })]
      })
    }

    function oP(ww) {
      let {
        myTeam: Pw
      } = ww;
      const {
        t: Uw
      } = (0, Ww.F)();
      return (0, Hw.jsxs)("div", {
        className: "BedwarsBedLostBanner",
        children: [(0, Hw.jsxs)("div", {
          className: "BedwarsBedLostTitle FullyFancyText",
          children: [(0, Hw.jsx)("span", {
            className: "BedwarsBedLostItem",
            children: (0, Hw.jsx)(aw.e, {
              itemName: (0, dw.i)(Pw),
              amount: 0
            })
          }), Uw(`${dw.f}yourBedDestroyed`)]
        }), (0, Hw.jsx)("div", {
          className: "BedwarsBedLostSub SmallTextBold",
          children: Uw(`${dw.f}noMoreRespawns`)
        })]
      })
    }

    function LP(ww) {
      let {
        hud: Pw,
        wire: Uw,
        moments: Dw,
        matchEvents: uw,
        onToastsUnder: jw
      } = ww;
      const [pw, Lw] = (0, Fw.useState)(null), [Kw, tw] = (0, Fw.useState)(null), {
        top: ew
      } = (0, PP.A)(Kw, pw), {
        isTouchScreen: Qw
      } = (0, Nw.p)(["isTouchScreen"]), hw = (0, FP.k)(UP.s) && Qw;
      (0, DP.c)(Kw, ew), (0, uP.d)(Kw, ew, jw);
      const [, , , Ew, , Zw, gw, Ww, nw] = Uw, sw = null !== Dw.toast && (0, Hw.jsx)(EP, {
        toast: Dw.toast
      }, `toast-${Dw.toast.id}`), aw = "scheduled" === Ww[0] && (0 === gw.length || Pw.shrinkAt < Pw.scheduleAt[0]);
      return (0, Hw.jsxs)("div", {
        ref: Lw,
        className: "BedwarsTopHud",
        style: null === ew ? void 0 : {
          top: ew
        },
        children: [(0, Hw.jsxs)("div", {
          ref: tw,
          className: "BedwarsTopStatus",
          children: [(0, Hw.jsx)("div", {
            className: "BedwarsTeamStrip",
            children: (0, dw.F)(Zw, Ew).map((ww => (0, Hw.jsx)(KP, {
              team: ww,
              mine: ww[0] === Ew,
              flashing: Dw.flashes.has(ww[0])
            }, ww[0])))
          }), (0, Hw.jsxs)("div", {
            className: ow()("BedwarsPhaseRow", {
              Events: uw
            }),
            children: [gw.length > 0 && !aw && (0, Hw.jsx)(tP, {
              phase: gw[0][0],
              endsAt: Pw.scheduleAt[0]
            }), "collapsing" === Ww[0] && (0, Hw.jsx)(QP, {
              endsAt: 0
            }), aw && (0, Hw.jsx)(QP, {
              endsAt: Pw.shrinkAt
            }), null !== nw && (0, Hw.jsx)(eP, {
              matchEvent: nw,
              endsAt: Pw.matchEventAt
            })]
          }), hw && (0, Hw.jsxs)("div", {
            className: "BedwarsToastSlot",
            children: [(0, Hw.jsx)(EP, {
              toast: hP,
              sizer: !0
            }), sw]
          })]
        }), null !== Dw.bedLost && (0, Hw.jsx)(oP, {
          myTeam: Ew
        }, `bed-${Dw.bedLost}`), !hw && sw]
      })
    }

    function KP(ww) {
      let {
        team: Pw,
        mine: Uw,
        flashing: Fw
      } = ww;
      const {
        t: Dw
      } = (0, Ww.F)(), {
        isTouchScreen: uw
      } = (0, Nw.p)(["isTouchScreen"]), [jw, pw, Lw, Kw, tw] = Pw, ew = "gone" !== pw;
      return (0, Hw.jsxs)(wP.d, {
        level: 3,
        className: ow()("BedwarsTeamChip", {
          Mine: Uw,
          Out: tw,
          NoBed: !ew && !tw,
          Flash: Fw
        }),
        style: (0, dw.o)(jw),
        children: [tw && (0, Hw.jsx)(Ew.b, {
          name: "xmark",
          className: "BedwarsTeamChipX"
        }), !tw && ew && (0, Hw.jsx)("span", {
          className: "BedwarsTeamChipBed",
          children: (0, Hw.jsx)(aw.e, {
            itemName: (0, dw.i)(jw),
            amount: 0
          })
        }), !tw && !ew && (0, Hw.jsx)("span", {
          className: "BedwarsTeamChipCount",
          children: Lw
        }), !tw && Kw > 1 && (0, Hw.jsx)("span", {
          className: "BedwarsTeamChipPips",
          children: Array.from({
            length: Kw
          }, ((ww, Pw) => (0, Hw.jsx)("i", {
            className: ow()({
              On: Pw < Lw
            })
          }, Pw)))
        }), Uw && !uw && (0, Hw.jsx)("span", {
          className: "BedwarsYouTag",
          children: Dw(`${dw.f}you`)
        })]
      })
    }

    function tP(ww) {
      let {
        phase: Pw,
        endsAt: Uw
      } = ww;
      const {
        t: Fw
      } = (0, Ww.F)(), Dw = (0, Aw.f)(Uw), uw = (0, dw.C)(Pw);
      return (0, Hw.jsxs)(wP.d, {
        level: 3,
        surface: "hud",
        className: ow()("BedwarsPhaseChip SmallTextBold", {
          Red: "bedsGone" === Pw,
          Pulse: Dw <= 10
        }),
        children: [null !== uw && (0, Hw.jsx)("span", {
          className: "BedwarsPhaseItem",
          children: (0, Hw.jsx)(aw.e, {
            itemName: uw,
            amount: 0
          })
        }), null === uw && (0, Hw.jsx)(Ew.b, {
          name: (0, dw.B)(Pw),
          className: "BedwarsPhaseIcon"
        }), (0, Hw.jsx)("span", {
          children: (0, dw.j)(Fw, Pw)
        }), (0, Hw.jsx)("b", {
          children: (0, Aw.d)(Dw)
        })]
      })
    }

    function eP(ww) {
      let {
        matchEvent: Pw,
        endsAt: Uw
      } = ww;
      const {
        t: Fw
      } = (0, Ww.F)(), Dw = (0, Aw.f)(Uw), [uw, jw, , pw, Lw] = Pw, Kw = Fw(`${dw.f}matchEvent_${uw}`), tw = "running" === jw;
      return (0, Hw.jsxs)(wP.d, {
        level: 3,
        surface: "hud",
        className: ow()("BedwarsPhaseChip BedwarsEventChip SmallTextBold", {
          Pulse: !tw && Dw <= 10
        }),
        style: {
          "--event": Lw
        },
        children: [(0, Hw.jsx)("span", {
          className: "BedwarsEventIcon",
          children: (0, Hw.jsx)(bw.c, {
            icon: pw,
            style: {
              color: Lw,
              fontSize: "1em"
            }
          })
        }), !tw && (0, Hw.jsx)("span", {
          children: Fw(`${dw.f}matchEventIn`, {
            name: Kw
          })
        }), tw && (0, Hw.jsxs)(Hw.Fragment, {
          children: [(0, Hw.jsx)("span", {
            className: "BedwarsEventName",
            children: Kw
          }), (0, Hw.jsx)(Ew.b, {
            name: "shield-halved",
            className: "BedwarsEventSafeIcon"
          }), (0, Hw.jsx)("span", {
            className: "BedwarsEventSafe",
            children: Fw(`${dw.f}bedsSafe`)
          })]
        }), (0, Hw.jsx)("b", {
          children: (0, Aw.d)(Dw)
        })]
      })
    }

    function QP(ww) {
      let {
        endsAt: Pw
      } = ww;
      const {
        t: Uw
      } = (0, Ww.F)(), Fw = (0, Aw.f)(Pw);
      return (0, Hw.jsxs)(wP.d, {
        level: 3,
        surface: "hud",
        className: ow()("BedwarsPhaseChip Red SmallTextBold", {
          Pulse: 0 !== Pw && Fw <= 10
        }),
        children: [(0, Hw.jsx)(Ew.b, {
          name: "triangle-exclamation",
          className: "BedwarsPhaseIcon"
        }), (0, Hw.jsx)("span", {
          children: Uw(0 === Pw ? `${dw.f}arenaCollapsing` : `${dw.f}arenaCollapse`)
        }), 0 !== Pw && (0, Hw.jsx)("b", {
          children: (0, Aw.d)(Fw)
        })]
      })
    }
    const hP = {
      id: 0,
      at: 0,
      accent: {
        tone: "Red"
      },
      iconItem: (0, dw.i)("Red"),
      title: "\xa0",
      sub: ""
    };

    function EP(ww) {
      let {
        toast: Pw,
        sizer: Uw = !1
      } = ww;
      const {
        accent: Fw,
        iconItem: Dw,
        icon: uw = "arrow-up",
        title: jw,
        sub: pw
      } = Pw, Lw = "team" in Fw ? Fw.team : null;
      return (0, Hw.jsxs)(wP.d, {
        level: 3,
        surface: "hud",
        className: ow()("BedwarsToast SmallTextBold", "tone" in Fw ? Fw.tone : "Team", {
          BedwarsToastSizer: Uw
        }),
        style: null === Lw ? void 0 : (0, dw.o)(Lw),
        "aria-hidden": Uw || void 0,
        children: [null !== Dw && (0, Hw.jsx)("span", {
          className: "BedwarsToastItem",
          children: (0, Hw.jsx)(aw.e, {
            itemName: Dw,
            amount: 0
          })
        }), null === Dw && (0, Hw.jsx)(Ew.b, {
          name: uw,
          className: "BedwarsToastIcon"
        }), (0, Hw.jsx)("span", {
          className: "BedwarsToastTitle",
          children: jw
        }), "" !== pw && (0, Hw.jsx)("span", {
          className: "BedwarsToastSub",
          children: pw
        })]
      })
    }
    var ZP = Uw(1409),
      gP = Uw(4325),
      WP = Uw(41992),
      nP = Uw(66357);
    const sP = "BedwarsWalletAboveBars";
    let aP = 1;

    function AP() {
      const ww = (0, gP.n)("currencyAmounts");
      return ww ? (0, Hw.jsx)(WP.f, {
        placement: "statBars",
        children: (0, Hw.jsx)(lP, {
          currencies: ww
        })
      }) : null
    }

    function lP(ww) {
      let {
        currencies: Pw
      } = ww;
      const [Uw, Dw] = (0, Fw.useState)(null), [uw, jw] = (0, Fw.useState)(null), pw = function(ww, Pw) {
        const [Uw, Dw] = (0, Fw.useState)(!1);
        return (0, Fw.useLayoutEffect)((() => {
          const Uw = null === ww || void 0 === ww ? void 0 : ww.closest(".BottomScreenStatBarList");
          if (!ww || !Pw || !Uw) return;
          const Fw = () => {
            const Fw = Uw.getBoundingClientRect(),
              uw = Uw.querySelector(".BottomScreenStatBarWrapper"),
              jw = Fw.left + Pw.getBoundingClientRect().width,
              pw = uw ? uw.getBoundingClientRect().left - 8 : Fw.right;
            Dw(pw - jw < ww.scrollWidth)
          };
          Fw();
          const uw = new ResizeObserver(Fw);
          uw.observe(Uw), uw.observe(ww), uw.observe(Pw);
          const jw = new MutationObserver(Fw);
          return jw.observe(Uw, {
            childList: !0
          }), () => {
            uw.disconnect(), jw.disconnect()
          }
        }), [ww, Pw]), (0, Fw.useEffect)((() => (document.body.classList.toggle(sP, Uw), () => {
          document.body.classList.remove(sP)
        })), [Uw]), Uw
      }(Uw, uw), Kw = function(ww) {
        const Pw = (0, hw.h)("inventory", dw.t),
          Uw = (0, Fw.useRef)(!1);
        null === Pw ? Uw.current = !1 : !Uw.current && (0, dw.x)(ww, Pw) && (Uw.current = !0);
        const Dw = Uw.current ? Pw : null;
        return (0, Fw.useMemo)((() => (0, dw.G)(ww, Dw)), [ww, Dw])
      }(Pw), tw = function(ww) {
        var Pw, Uw;
        const Dw = (0, ZP.i)((0, ew.i)(), Lw.p.SHOP),
          [uw, jw] = (0, Fw.useState)([]),
          pw = (0, Fw.useRef)({}),
          ow = (0, Fw.useRef)({}),
          Kw = (0, Fw.useRef)(0);
        (0, Fw.useEffect)((() => {
          let Pw = !1;
          for (const Fw of dw.b) {
            const uw = ww[Fw],
              jw = pw.current[Fw];
            var Uw;
            if (pw.current[Fw] = uw, void 0 !== jw && uw > jw && !Dw) ow.current[Fw] = (null !== (Uw = ow.current[Fw]) && void 0 !== Uw ? Uw : 0) + uw - jw, Pw = !0
          }
          Pw && (window.clearTimeout(Kw.current), Kw.current = window.setTimeout((() => {
            const ww = performance.now(),
              Pw = dw.b.flatMap((Pw => {
                var Uw;
                const Fw = null !== (Uw = ow.current[Pw]) && void 0 !== Uw ? Uw : 0;
                return Fw > 0 ? [{
                  id: aP++,
                  currency: Pw,
                  amount: Fw,
                  until: ww + 1200
                }] : []
              }));
            ow.current = {}, jw((Uw => [...Uw.filter((Pw => {
              let {
                until: Uw
              } = Pw;
              return Uw > ww
            })), ...Pw]))
          }), 600))
        }), [ww, Dw]), (0, Fw.useEffect)((() => () => {
          window.clearTimeout(Kw.current)
        }), []);
        const tw = performance.now(),
          Qw = uw.filter((ww => {
            let {
              until: Pw
            } = ww;
            return Pw > tw
          }));
        return (0, nP.c)(null !== (Pw = null === (Uw = Qw[0]) || void 0 === Uw ? void 0 : Uw.until) && void 0 !== Pw ? Pw : 0), Qw
      }((0, Fw.useMemo)((() => (0, dw.G)(Pw, null)), [Pw]));
      return (0, Hw.jsxs)(Hw.Fragment, {
        children: [(0, Hw.jsx)("span", {
          ref: jw,
          className: "BedwarsWalletReach"
        }), (0, Hw.jsx)("div", {
          ref: Dw,
          className: ow()("BedwarsWallet", {
            AboveBars: pw
          }),
          children: dw.b.map((ww => {
            const Pw = Kw[ww];
            return (0, Hw.jsxs)(wP.d, {
              level: 3,
              surface: "hud",
              className: ow()("BedwarsWalletChip", {
                Zero: 0 === Pw
              }),
              children: [(0, Hw.jsx)("span", {
                className: "BedwarsWalletIcon",
                children: (0, Hw.jsx)(aw.e, {
                  itemName: ww,
                  amount: 0
                })
              }), (0, Hw.jsx)("span", {
                className: "BedwarsWalletAmount SmallTextBold",
                children: Pw
              }), tw.filter((Pw => Pw.currency === ww)).map((ww => (0, Hw.jsx)("span", {
                className: "BedwarsWalletFloater SmallTextBold",
                children: `+${ww.amount}`
              }, ww.id)))]
            }, ww)
          }))
        })]
      })
    }
    var dP = Uw(42054),
      HP = Uw(66364);
    const qP = {
      shown: null,
      waiting: []
    };

    function MP(ww) {
      if (ww.length <= 4) return ww;
      const Pw = ww.reduce(((ww, Pw) => Pw.at < ww.at ? Pw : ww));
      return ww.filter((ww => ww !== Pw))
    }
    let mP = 1;

    function fP(ww, Pw) {
      var Uw, Dw;
      const {
        t: uw
      } = (0, Ww.F)(), jw = (0, sw.t)(), pw = (0, sw.l)(), [ow, Lw] = (0, Fw.useState)(qP), Kw = (0, Fw.useRef)(0), tw = (0, Fw.useRef)(0);
      (0, Fw.useEffect)((() => {
        if (Pw) return () => {
          tw.current = performance.now()
        }
      }), [Pw]);
      const [, ew] = (0, Fw.useReducer)((ww => ww + 1), 0), [Qw, Ew] = (0, Fw.useState)(new Map), [Zw, gw] = (0, Fw.useState)(null), [nw, aw] = (0, Fw.useState)(null), Aw = (0, Fw.useRef)(null);
      Aw.current ??= BP(ww.get("hud"));
      const lw = ww => {
        const Pw = performance.now();
        Lw((Uw => function(ww, Pw) {
          return {
            ...ww,
            waiting: MP([...ww.waiting, Pw])
          }
        }(Uw, {
          ...ww,
          id: mP++,
          at: Pw
        })))
      };
      (0, dP.d)((() => {
        const ww = performance.now(),
          Pw = Kw.current <= ww;
        Kw.current = ww + 4e3, Pw && ew()
      }));
      const Hw = ww => {
          Ew((Pw => new Map(Pw).set(ww, performance.now() + 1600)))
        },
        Mw = (0, Fw.useRef)(null);
      (0, hw.c)("localPlayerAliveSet", (Pw => {
        var Uw;
        if (!Pw) return void(Mw.current ??= performance.now());
        const Fw = ww.get("death"),
          Dw = Mw.current;
        if (Mw.current = null, null === Dw || !Fw || !(0, HP.d)(Fw.at, Dw)) return;
        const [, pw, ow, tw, ew, Qw, , , hw] = Fw.wire;
        if (hw || "match" !== (null === (Uw = ww.get("hud").wire) || void 0 === Uw ? void 0 : Uw[0])) return;
        const Ew = "player" === pw && "" !== ow,
          Zw = {
            id: mP++,
            at: performance.now(),
            accent: Ew ? {
              team: ew
            } : {
              tone: "Red"
            },
            iconItem: Ew && "" !== Qw ? Qw : null,
            icon: "skull",
            title: Ew ? uw("respawnPage:killedBy", {
              name: jw(tw)
            }) : mw(uw, pw),
            sub: Ew ? Qw : "" === tw ? "" : uw(`${qw}lastHitBy`, {
              name: jw(tw)
            })
          };
        Kw.current = 0, Lw((ww => function(ww, Pw) {
          return {
            shown: {
              toast: Pw,
              until: Pw.at + 3e3
            },
            waiting: ww.waiting
          }
        }(ww, Zw)))
      })), (0, Iw.i)(yw("bedDestroyed"), (ww => {
        if (!ww) return;
        const [, Pw, Uw, , Fw, , Dw] = ww.wire;
        Dw ? gw({
          until: performance.now() + 2500,
          value: ww.seq
        }) : (Hw(Pw), "phase" !== Uw && lw({
          accent: {
            team: Pw
          },
          iconItem: (0, dw.i)(Pw),
          title: uw(`${dw.f}bedDestroyed`, {
            team: (0, dw.l)(uw, Pw)
          }),
          sub: "" === Fw ? "" : uw(`${dw.f}byPlayer`, {
            name: jw(Fw)
          })
        }))
      })), (0, Iw.i)(yw("teamEliminated"), (Pw => {
        var Uw;
        const Fw = null === (Uw = ww.get("hud").wire) || void 0 === Uw ? void 0 : Uw[3];
        if (!Pw || Pw.wire[1] === Fw) return;
        const Dw = Pw.wire[1];
        Hw(Dw), lw({
          accent: {
            team: Dw
          },
          iconItem: (0, dw.i)(Dw),
          title: uw(`${dw.f}teamEliminated`, {
            team: (0, dw.l)(uw, Dw)
          }),
          sub: ""
        })
      })), (0, Iw.i)(yw("finalKills"), (ww => {
        const Pw = ww.at(-1);
        Pw && Pw.wire[1] === pw && aw({
          until: performance.now() + 1800,
          value: {
            id: Pw.seq,
            victimName: jw(Pw.wire[5])
          }
        })
      })), (0, Iw.i)(yw("upgrade"), (ww => {
        if (!ww) return;
        const [, Pw, Uw, Fw, Dw] = ww.wire;
        if (Pw === pw) return;
        const ow = (0, dw.p)(uw, Fw, Dw);
        lw({
          accent: {
            tone: "Cyan"
          },
          iconItem: null,
          title: "" === Pw ? uw(`${dw.f}upgradeFree`, {
            upgrade: ow
          }) : uw(`${dw.f}upgradeBought`, {
            name: jw(Uw),
            upgrade: ow
          }),
          sub: ""
        })
      })), (0, Iw.i)(yw("hud"), (ww => {
        var Pw;
        const Uw = BP(ww),
          Fw = performance.now();
        if ("match" === (null === (Pw = ww.wire) || void 0 === Pw ? void 0 : Pw[0]))
          for (const [jw, pw] of null !== (Dw = Aw.current) && void 0 !== Dw ? Dw : []) {
            var Dw;
            !Uw.has(jw) && pw <= Fw + 2e3 && lw({
              accent: {
                tone: "bedsGone" === jw ? "Red" : "Cyan"
              },
              iconItem: (0, dw.C)(jw),
              title: (0, dw.j)(uw, jw),
              sub: uw(`${dw.f}phaseReached_${jw}`)
            })
          }
        Aw.current = Uw
      }));
      const fw = performance.now(),
        Bw = Kw.current > fw,
        zw = Bw || Pw,
        {
          shown: Yw
        } = ow,
        Sw = null !== Yw && Yw.until > fw;
      (0, Fw.useEffect)((() => {
        const ww = performance.now();
        Lw((Uw => function(ww, Pw, Uw) {
          const {
            shown: Fw,
            waiting: Dw
          } = ww, uw = null !== Fw && Fw.until > Pw;
          if (Uw > Pw) return uw ? {
            shown: null,
            waiting: MP([Fw.toast, ...Dw])
          } : ww;
          if (uw) return ww;
          const jw = Dw.filter((ww => {
            let {
              at: Fw
            } = ww;
            return Pw - Math.max(Fw, Uw) < 15e3
          }));
          if (0 === jw.length) return null === Fw && 0 === Dw.length ? ww : qP;
          const [pw, ...ow] = jw;
          return {
            shown: {
              toast: pw,
              until: Pw + (ow.length > 0 ? 2e3 : 3e3)
            },
            waiting: ow
          }
        }(Uw, ww, Pw ? 1 / 0 : Math.max(Kw.current, tw.current))))
      }), [ow, Sw, Bw, Pw]);
      const iw = new Map([...Qw].filter((ww => {
          let [, Pw] = ww;
          return Pw > fw
        }))),
        kw = [Sw ? Yw.until : 0, ...iw.values(), null !== (Uw = null === Zw || void 0 === Zw ? void 0 : Zw.until) && void 0 !== Uw ? Uw : 0, null !== (Dw = null === nw || void 0 === nw ? void 0 : nw.until) && void 0 !== Dw ? Dw : 0, Bw && ow.waiting.length > 0 ? Kw.current : 0].filter((ww => ww > fw));
      return (0, nP.c)(kw.length > 0 ? Math.min(...kw) : 0), {
        toast: Sw && !zw ? Yw.toast : null,
        flashes: iw,
        bedLost: Zw && Zw.until > fw ? Zw.value : null,
        stamp: nw && nw.until > fw ? nw.value : null
      }
    }

    function BP(ww) {
      var Pw, Uw;
      return new Map((null !== (Pw = null === (Uw = ww.wire) || void 0 === Uw ? void 0 : Uw[6]) && void 0 !== Pw ? Pw : []).map(((Pw, Uw) => {
        let [Fw] = Pw;
        return [Fw, ww.scheduleAt[Uw]]
      })))
    }

    function zP(ww) {
      let {
        store: Pw,
        mode: Uw
      } = ww;
      const Dw = (0, lw.f)(Pw, "hud"),
        uw = (0, sw.p)(),
        [jw, pw] = (0, Fw.useState)(!1),
        ow = fP(Pw, jw),
        {
          t: Lw
        } = (0, Ww.F)();
      ! function(ww, Pw) {
        (0, Fw.useEffect)((() => (0, Xw.o)({
          mark: (Uw, Fw) => function(ww, Pw, Uw, Fw) {
            const Dw = null === Pw.victim.id ? (0, dw.D)(Pw.withItem) : null;
            if (null !== Dw) return {
              tag: null,
              className: "BedwarsBedRow",
              victimName: Fw(`${dw.f}bedRow`, {
                team: (0, dw.l)(Fw, Dw)
              })
            };
            const uw = Pw.killer.id !== Pw.victim.id && ww.get("leaderboard").some((ww => {
              let [Uw] = ww;
              return Uw === Pw.killer.id
            }));
            return ww.get("finalKills").some((ww => {
              let {
                at: Fw,
                wire: Dw
              } = ww;
              return Dw[4] === Pw.victim.id && (!uw || Dw[1] === Pw.killer.id) && Math.abs(Fw - Uw) < 1e3
            })) ? {
              tag: Fw(`${dw.f}finalTag`),
              className: null,
              victimName: null
            } : null
          }(ww, Uw, Fw, Pw)
        })), [ww, Pw]), (0, Iw.i)(yw("finalKills"), Xw.j)
      }(Pw, Lw);
      const Kw = Dw.wire;
      if (!Kw || "match" !== Kw[0] || uw) return null;
      const tw = Kw[4];
      return (0, Hw.jsxs)("div", {
        className: "BedwarsHud",
        children: [(0, Hw.jsx)(LP, {
          hud: Dw,
          wire: Kw,
          moments: ow,
          matchEvents: Uw.matchEvents,
          onToastsUnder: pw
        }), !tw && (0, Hw.jsxs)(Hw.Fragment, {
          children: [Uw.wallet && (0, Hw.jsx)(AP, {}), (0, Hw.jsx)(pP, {
            moments: ow
          })]
        })]
      })
    }
    var YP = Uw(66369),
      SP = Uw(39079),
      iP = Uw(66376);

    function kP(ww) {
      var Pw;
      let {
        store: Uw,
        state: Fw,
        noTierLossKey: Dw
      } = ww;
      const {
        t: uw
      } = (0, Ww.F)(), jw = (0, sw.t)(), pw = (0, HP.f)((0, lw.f)(Uw, "death"), Fw.alive), Lw = (0, lw.f)(Uw, "hud").wire, Kw = Bw(Uw);
      (0, SP.d)(Fw.showing);
      const [, tw = "other", ew = "", Qw = "", hw = "", Ew = "", Zw = []] = null !== pw && void 0 !== pw ? pw : [], gw = "player" === tw && "" !== ew, nw = null === Lw || void 0 === Lw || null === (Pw = Lw[5].find((ww => {
        let [Pw] = ww;
        return Pw === Lw[3]
      }))) || void 0 === Pw ? void 0 : Pw[1], Aw = gw && (0, Hw.jsxs)(Hw.Fragment, {
        children: [Ew && (0, Hw.jsxs)(Hw.Fragment, {
          children: [(0, Hw.jsx)("span", {
            className: "BedwarsDeathItem",
            children: (0, Hw.jsx)(aw.e, {
              itemName: Ew,
              amount: 0
            })
          }), (0, Hw.jsx)("span", {
            children: Ew
          }), (0, Hw.jsx)("span", {
            children: "\xb7"
          })]
        }), (0, Hw.jsx)(Yw, {
          team: hw
        }), (0, Hw.jsx)("span", {
          children: (0, dw.l)(uw, hw)
        })]
      }), Mw = !gw && "" !== Qw && uw(`${qw}lastHitBy`, {
        name: jw(Qw)
      });
      return (0, Hw.jsxs)("div", {
        className: "BedwarsDeathCard MatchDeathCard",
        style: gw ? (0, dw.o)(hw) : void 0,
        children: [Kw && (0, Hw.jsx)(wP.d, {
          level: 3,
          surface: "panel",
          className: "BedwarsDeathResult",
          children: (0, Hw.jsx)(zw, {
            result: Kw
          })
        }), (0, Hw.jsx)(iP.b, {
          killerId: gw ? ew : null,
          eyebrow: gw && uw(`${qw}killedBy`),
          title: gw ? jw(Qw) : mw(uw, tw),
          detail: Aw || Mw,
          state: Fw
        }), (0, Hw.jsxs)("div", {
          className: "BedwarsDeathLife",
          children: [Lw && nw && (0, Hw.jsxs)(wP.d, {
            as: "span",
            level: 3,
            surface: "card",
            className: ow()("BedwarsDeathChip SmallTextBold", "gone" === nw ? "Bad" : "Good"),
            children: [(0, Hw.jsx)(Yw, {
              team: Lw[3],
              gone: "gone" === nw
            }), uw("gone" === nw ? `${qw}bedGoneLastLife` : `${qw}bedSafe`)]
          }), pw && Zw.map((ww => (0, Hw.jsx)(xP, {
            loss: ww
          }, ww[0]))), pw && 0 === Zw.length && (0, Hw.jsx)(wP.d, {
            as: "span",
            level: 3,
            surface: "card",
            className: "BedwarsDeathChip SmallTextBold Dim",
            children: uw(`${qw}${Dw}`)
          })]
        }), (0, Hw.jsx)("div", {
          className: "BedwarsDeathStatus FullyFancyText",
          children: Fw.status
        })]
      })
    }

    function xP(ww) {
      let {
        loss: [Pw, Uw, Fw]
      } = ww;
      const {
        t: Dw
      } = (0, Ww.F)();
      return (0, Hw.jsxs)(wP.d, {
        as: "span",
        level: 3,
        surface: "card",
        className: "BedwarsDeathChip SmallTextBold",
        children: ["" !== Fw && (0, Hw.jsx)("span", {
          className: "BedwarsDeathItem",
          children: (0, Hw.jsx)(aw.e, {
            itemName: `${Fw} ${Pw}`,
            amount: 0
          })
        }), Dw(`${qw}tool_${Pw}`), ": ", (0, Hw.jsx)("s", {
          children: Uw
        }), "" !== Fw && ` \u2192 ${Fw}`]
      })
    }

    function GP(ww) {
      var Pw;
      let {
        store: Uw,
        actions: Dw,
        showing: uw
      } = ww;
      const {
        t: jw
      } = (0, Ww.F)(), pw = (0, lw.f)(Uw, "hud").wire, ow = (0, lw.f)(Uw, "eliminations"), Lw = (0, lw.f)(Uw, "leaderboard"), Kw = Bw(Uw), tw = (0, sw.l)(), [ew, Qw] = (0, Fw.useState)(null);
      (0, Fw.useLayoutEffect)((() => {
        const ww = null === ew || void 0 === ew ? void 0 : ew.parentElement;
        if (!ew || !ww) return;
        const Pw = () => {
          ww.style.setProperty("--bwCardWidth", `${ew.offsetWidth+1}px`);
          const Pw = [...ww.querySelectorAll(".RespawnActionLabel")].some((ww => ww.offsetHeight > 1.6 * parseFloat(getComputedStyle(ww).fontSize)));
          ww.classList.toggle("BedwarsEliminatedWrapped", Pw)
        };
        Pw();
        const Uw = new ResizeObserver(Pw);
        Uw.observe(ew), Uw.observe(ww);
        const Fw = ww.querySelector(".BedwarsEliminatedActions");
        return Fw && Uw.observe(Fw), () => {
          Uw.disconnect()
        }
      }), [ew]);
      const hw = null !== pw && (null !== Kw || "match" === pw[0] && pw[4]) && "" !== pw[3];
      if ((0, SP.d)(uw && hw), !pw || !hw) return (0, Hw.jsx)(Hw.Fragment, {
        children: Dw
      });
      const Zw = pw[3],
        gw = null === (Pw = ow.find((ww => ww.wire[1] === Zw))) || void 0 === Pw ? void 0 : Pw.wire,
        nw = Lw.find((ww => ww[0] === tw));
      return (0, Hw.jsxs)("div", {
        className: "BedwarsEliminated",
        children: [(0, Hw.jsxs)(wP.d, {
          level: 3,
          surface: "panel",
          ref: Qw,
          className: "BedwarsEliminatedCard",
          children: [Kw && (0, Hw.jsx)(zw, {
            result: Kw
          }), !Kw && (0, Hw.jsxs)(Hw.Fragment, {
            children: [(0, Hw.jsxs)("div", {
              className: "BedwarsEliminatedTitle FullyFancyText",
              children: [(0, Hw.jsx)(Ew.b, {
                name: "skull"
              }), jw(`${qw}eliminated`)]
            }), (0, Hw.jsxs)("div", {
              className: "BedwarsEliminatedPlace FullyFancyText",
              children: [gw && (0, Hw.jsxs)(Hw.Fragment, {
                children: ["#", gw[2], " ", (0, Hw.jsx)("span", {
                  children: jw(`${qw}ofTeams`, {
                    teams: String(gw[3])
                  })
                })]
              }), !gw && (0, Hw.jsx)("span", {
                children: jw(`${qw}teamPlaysOn`)
              })]
            })]
          }), nw && (0, Hw.jsxs)("div", {
            className: "BedwarsEliminatedStats",
            children: [(0, Hw.jsx)(sw.i, {
              surface: "card",
              value: String(nw[4]),
              label: jw(`${qw}finalKills`)
            }), (0, Hw.jsx)(sw.i, {
              surface: "card",
              value: String(nw[5]),
              label: jw(`${qw}bedsBroken`)
            }), (0, Hw.jsx)(sw.i, {
              surface: "card",
              value: String(nw[3]),
              label: jw(`${qw}kills`)
            })]
          })]
        }), (0, Hw.jsx)("div", {
          className: "BedwarsEliminatedActions",
          children: Dw
        })]
      })
    }
    var vP = Uw(3018),
      CP = Uw(39025),
      yP = Uw(6606),
      RP = Uw(41995),
      OP = Uw(38667),
      cP = Uw(6985),
      TP = Uw(66378);

    function JP(ww) {
      var Pw;
      let {
        store: Uw
      } = ww;
      const Dw = (0, lw.f)(Uw, "roundEnd"),
        [uw, , , jw = ""] = null !== (Pw = (0, lw.f)(Uw, "hud").wire) && void 0 !== Pw ? Pw : [],
        pw = (0, hw.i)("localPlayerAlive"),
        ow = (0, Aw.f)(Dw.lobbyAt),
        Lw = (0, sw.p)(),
        [Kw, tw] = (0, Fw.useState)(0),
        {
          isUiHidden: ew
        } = (0, Nw.p)(["isUiHidden"]),
        Qw = !1 === (0, yP.j)(),
        Ew = "roundEnd" === Dw.wire[0] && "ended" === uw && pw && ow > 0 && !Lw && Kw !== Dw.lobbyAt && !ew && Qw;
      return (0, SP.q)(Ew), (0, Hw.jsx)(OP.d, {
        showing: Ew,
        globallyUniqueKey: "BedwarsResults",
        children: "roundEnd" === Dw.wire[0] && (0, Hw.jsx)(VP, {
          wire: Dw.wire,
          myTeam: jw,
          secondsLeft: ow,
          close: () => {
            tw(Dw.lobbyAt)
          }
        })
      })
    }

    function VP(ww) {
      let {
        wire: Pw,
        myTeam: Uw,
        secondsLeft: Dw,
        close: uw
      } = ww;
      const {
        t: jw
      } = (0, Ww.F)(), pw = (0, RP.e)(), Lw = (0, CP.i)(), [Kw] = (0, Fw.useState)((() => performance.now())), tw = (0, SP.k)(Kw), [, ew, , Qw, hw, Zw, nw, aw, Aw, lw] = Pw;
      return (0, Hw.jsx)(cP.e, {
        close: uw,
        togglePointerLock: !1,
        closeOnPressBackground: !1,
        className: "BedwarsResultsScreen MatchResultsScreen",
        children: (0, Hw.jsxs)("section", {
          className: ow()("BedwarsResults", "win" === ew ? "Won" : "Lost"),
          role: "dialog",
          "aria-modal": "true",
          "aria-labelledby": "bedwarsResultsTitle",
          children: [(0, Hw.jsxs)("header", {
            id: "bedwarsResultsTitle",
            className: "BedwarsResultsTop",
            children: [(0, Hw.jsx)(sw.g, {
              children: fw(jw, Pw)
            }), "spectated" !== ew && "" !== Qw && (0, Hw.jsx)("div", {
              className: "BedwarsResultsWhy SmallTextBold",
              style: (0, dw.o)(Qw),
              children: jw(`${qw}teamWins`, {
                team: (0, dw.l)(jw, Qw)
              })
            })]
          }), (0, Hw.jsxs)("div", {
            className: "BedwarsResultsMid",
            children: [Zw && (0, Hw.jsx)(rP, {
              mvp: Zw
            }), "spectated" !== ew && (0, Hw.jsxs)("div", {
              className: "BedwarsResultsYou",
              children: [(0, Hw.jsx)(sw.i, {
                surface: "hud",
                value: String(aw),
                label: jw(`${qw}finalKills`)
              }), (0, Hw.jsx)(sw.i, {
                surface: "hud",
                value: String(Aw),
                label: jw(`${qw}bedsBroken`)
              }), (0, Hw.jsx)(sw.i, {
                surface: "hud",
                value: String(nw),
                label: jw(`${qw}kills`)
              })]
            }), hw.length > 0 && (0, Hw.jsx)("ol", {
              className: "BedwarsResultsPlaces",
              children: hw.map((ww => (0, Hw.jsx)(IP, {
                entry: ww,
                mine: ww[0] === Uw && "spectated" !== ew
              }, ww[0])))
            })]
          }), (0, Hw.jsxs)("div", {
            className: "BedwarsResultsActions",
            children: [(0, Hw.jsxs)(gw.P, {
              onClick: vP.g,
              disabled: !tw,
              touchPressOn: "pointerup",
              children: [(0, Hw.jsx)(Ew.b, {
                name: "door-open"
              }), " ", jw(`${qw}leave`)]
            }), (0, Hw.jsx)(gw.g, {
              onClick: uw,
              disabled: !tw,
              touchPressOn: "pointerup",
              children: jw("sessionBasedGame:stayInLobby")
            }), (0, Hw.jsxs)(gw.n, {
              className: "BedwarsResultsPlayAgain",
              onClick: pw,
              disabled: !tw,
              padDefaultFocus: !0,
              touchPressOn: "pointerup",
              children: [(0, Hw.jsx)(TP.c, {
                secondsLeft: Dw,
                totalSeconds: Math.round(lw / 1e3),
                done: !1
              }), jw("respawnPage:playAgain")]
            })]
          }), null !== Lw && (0, Hw.jsx)(CP.e, {
            offer: Lw
          })]
        })
      })
    }

    function rP(ww) {
      let {
        mvp: [Pw, Uw, Fw, , , Dw, uw]
      } = ww;
      const {
        t: jw
      } = (0, Ww.F)(), pw = (0, sw.t)();
      return (0, Hw.jsxs)(wP.d, {
        level: 3,
        surface: "panel",
        className: "BedwarsResultsMvp",
        style: (0, dw.o)(Fw),
        children: [(0, Hw.jsx)("span", {
          className: "BedwarsResultsCrown",
          children: (0, Hw.jsx)(Ew.b, {
            name: "crown"
          })
        }), (0, Hw.jsx)("div", {
          className: "BedwarsResultsMvpHead",
          children: (0, Hw.jsx)(sw.c, {
            playerId: Pw
          })
        }), (0, Hw.jsx)("div", {
          className: "BedwarsResultsMvpLabel SmallTextBold",
          children: jw(`${qw}mvp`)
        }), (0, Hw.jsx)("div", {
          className: "BedwarsResultsMvpName SmallTextBold",
          children: pw(Uw)
        }), (0, Hw.jsx)("div", {
          className: "BedwarsResultsMvpStats SmallTextBold",
          children: jw(`${qw}mvpStats`, {
            finalKills: String(Dw),
            beds: String(uw)
          })
        })]
      })
    }

    function IP(ww) {
      let {
        entry: [Pw, Uw],
        mine: Fw
      } = ww;
      const {
        t: Dw
      } = (0, Ww.F)();
      return (0, Hw.jsxs)("li", {
        className: ow()("BedwarsResultsPlace SmallTextBold", {
          Mine: Fw
        }),
        style: (0, dw.o)(Pw),
        children: [(0, Hw.jsxs)("span", {
          className: "BedwarsResultsPlaceNumber",
          children: ["#", Uw]
        }), (0, Hw.jsx)(Yw, {
          team: Pw
        }), (0, Hw.jsx)("span", {
          className: "BedwarsResultsPlaceTeam",
          children: (0, dw.l)(Dw, Pw)
        })]
      })
    }

    function XP(ww) {
      var Pw, Uw;
      let {
        store: Dw,
        mode: jw
      } = ww;
      const pw = "lobby" !== (null !== (Pw = null === (Uw = (0, lw.f)(Dw, "hud").wire) || void 0 === Uw ? void 0 : Uw[0]) && void 0 !== Pw ? Pw : "lobby");
      return (0, YP.c)(pw), (0, Fw.useEffect)((() => {
        const ww = (0, uw.V)((ww => (0, Hw.jsx)(kP, {
            store: Dw,
            state: ww,
            noTierLossKey: jw.noTierLossKey
          })), {
            closesOnRespawn: !0
          }),
          Pw = (0, uw.O)(((ww, Pw) => (0, Hw.jsx)(GP, {
            store: Dw,
            actions: ww,
            showing: Pw
          })));
        return () => {
          ww(), Pw()
        }
      }), [Dw, jw.noTierLossKey]), (0, Hw.jsx)(JP, {
        store: Dw
      })
    }

    function NP(ww) {
      return (0, Hw.jsxs)(Hw.Fragment, {
        children: [(0, Hw.jsx)(zP, {
          ...ww
        }), (0, Hw.jsx)(XP, {
          ...ww
        }), (0, Hw.jsx)(Vw, {
          ...ww
        })]
      })
    }
    const bP = "BedwarsUi";
    class wU {
      constructor(ww) {
        this.mode = ww, this.store = new Rw, this.votes = null, this.unregisterUi = null
      }
      open(ww) {
        let Pw = arguments.length > 1 && void 0 !== arguments[1] ? arguments[1] : null;
        document.body.classList.add(bP);
        const Uw = (0, jw.h)(ww);
        this.votes = Uw, this.unregisterUi = (0, uw.W)((0, Fw.createElement)(Fw.Fragment, null, (0, Fw.createElement)(NP, {
          store: this.store,
          votes: Uw,
          mode: this.mode
        }), Pw), {
          content: (0, Fw.createElement)(Sw, {
            store: this.store,
            titleKey: this.mode.boardTitleKey
          })
        })
      }
      close() {
        var ww, Pw;
        document.body.classList.remove(bP), null === (ww = this.unregisterUi) || void 0 === ww || ww.call(this), this.unregisterUi = null, null === (Pw = this.votes) || void 0 === Pw || Pw.dispose(), this.votes = null
      }
      Gt(ww, Pw) {
        if (this.store.Gt(ww, Pw) && ww === Dw) {
          var Uw;
          const ww = this.store.get("lobby").wire;
          null === (Uw = this.votes) || void 0 === Uw || Uw.onCards("lobby" === ww[0] ? ww[7] : [])
        }
      }
    }
  },
  38751: (ww, Pw, Uw) => {
    Uw.d(Pw, {
      B: () => Qw,
      C: () => ew,
      D: () => ow,
      F: () => Kw,
      G: () => Ww,
      b: () => uw,
      f: () => Dw,
      i: () => pw,
      j: () => tw,
      l: () => Lw,
      o: () => jw,
      p: () => Ew,
      t: () => Zw,
      x: () => nw
    });
    var Fw = Uw(472);
    const Dw = "bedwarsHud:",
      uw = ["Coal", "Iron Bar", "Diamond", "Moonstone"];

    function jw(ww) {
      if ("" !== ww) return {
        "--team": (0, Fw.U)(ww),
        "--teamText": (0, Fw.Y)(ww)
      }
    }

    function pw(ww) {
      return `${(0,Fw.Q)(ww)} Bed`
    }

    function ow(ww) {
      const Pw = /^_?(\w+) Bed$/.exec(ww);
      return Pw ? (0, Fw.G)(Pw[1]) : null
    }

    function Lw(ww, Pw) {
      return ww(`${Dw}team_${Pw}`)
    }

    function Kw(ww, Pw) {
      return [...ww.filter((ww => {
        let [Uw] = ww;
        return Uw === Pw
      })), ...ww.filter((ww => {
        let [Uw] = ww;
        return Uw !== Pw
      }))]
    }

    function tw(ww, Pw) {
      return ww(`${Dw}phase_${Pw}`)
    }

    function ew(ww) {
      switch (ww) {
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

    function Qw(ww) {
      return "slowerRespawns" === ww ? "hourglass" : "shield-halved"
    }
    const hw = new Set(["armour", "damage", "generator", "fortune", "bedTrap"]);

    function Ew(ww, Pw, Uw) {
      return hw.has(Pw) ? ww(`${Dw}upgrade_${Pw}`, {
        level: (0, Fw.I)(Uw)
      }) : ww("alarm" === Pw && Uw >= 2 ? `${Dw}upgrade_recallAlarm` : `${Dw}upgrade_${Pw}`)
    }

    function Zw(ww) {
      return ww.chest ? null : uw.map((Pw => {
        let Uw = 0;
        for (const Dw of ww.player) {
          var Fw;
          if ((null === Dw || void 0 === Dw ? void 0 : Dw.name) === Pw) Uw += null !== (Fw = Dw.amount) && void 0 !== Fw ? Fw : 1
        }
        return Uw
      })).join(",")
    }

    function gw(ww) {
      return ww.split(",").map(Number)
    }

    function Ww(ww, Pw) {
      const Uw = null === Pw ? void 0 : gw(Pw);
      return Object.fromEntries(uw.map(((Pw, Fw) => {
        var Dw;
        const uw = ww[Pw],
          jw = null !== (Dw = null === uw || void 0 === uw ? void 0 : uw.amount) && void 0 !== Dw ? Dw : 0,
          pw = null === uw || void 0 === uw ? void 0 : uw.inventoryAmount;
        return [Pw, Uw && void 0 !== pw ? Math.max(0, jw + Uw[Fw] - pw) : jw]
      })))
    }

    function nw(ww, Pw) {
      const Uw = gw(Pw);
      return uw.every(((Pw, Fw) => {
        var Dw;
        return (null === (Dw = ww[Pw]) || void 0 === Dw ? void 0 : Dw.inventoryAmount) === Uw[Fw]
      }))
    }
  },
  66281: (ww, Pw, Uw) => {
    Uw.d(Pw, {
      b: () => pw
    });
    var Fw = Uw(472),
      Dw = Uw(42286),
      uw = Uw(44715);
    const jw = ["Leaf Bed", "_Leaf Bed Head", ...Fw.Mc.flatMap((ww => [`${ww} Bed`, `_${ww} Bed Head`, `${ww} Strongbed`, `_${ww} Strongbed Head`]))];

    function pw() {
      let ww;
      return {
        onCreate(Pw) {
          ww = Pw
        },
        altVetoBlocks: jw,
        onPlayerAttemptAltAction(Pw, Uw, Fw, jw, pw, ow) {
          var Lw;
          if ((0, Dw.d)(ww.getMetaInfo(pw).rootName) && !ww.isEntityInteractable(ow) && (0, uw.g)(null === (Lw = ww.oR(Pw)) || void 0 === Lw ? void 0 : Lw.typeObj.type)) return "preventAction"
        }
      }
    }
  },
  42286: (ww, Pw, Uw) => {
    function Fw(ww) {
      return ww.includes("Leaf Bed")
    }

    function Dw(ww) {
      return / Bed(?: Head)?(?:\||$)/.test(ww) && !Fw(ww)
    }

    function uw(ww) {
      return ww.includes(" Strongbed")
    }

    function jw(ww) {
      return Fw(ww) || Dw(ww) || uw(ww)
    }
    Uw.d(Pw, {
      d: () => jw,
      f: () => Fw,
      j: () => uw,
      k: () => Dw
    })
  }
};
Object.freeze(modules);
for (const ww in modules) Object.freeze(modules[ww]);