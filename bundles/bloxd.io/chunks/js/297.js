export const id = 297;
export const ids = [297];
export const modules = {
  39282: (kk, Rk, jk) => {
    jk.d(Rk, {
      b: () => Sk,
      c: () => nk,
      f: () => qk
    });
    var rk = jk(76),
      Yk = jk(460),
      Qk = jk(4311),
      wk = jk(1606),
      Tk = jk(1970),
      ck = jk(1867),
      yk = jk(1528),
      Uk = jk(21),
      Ak = jk(1397),
      Ck = jk(39285),
      Ek = jk(39291),
      Gk = jk(39325);
    const Lk = ["", "postMatch:potgKill", "postMatch:potgDoubleKill", "postMatch:potgTripleKill", "postMatch:potgQuadKill"];

    function Dk(kk, Rk) {
      const jk = 0 === kk.kills ? null : Rk(1 === kk.kills && kk.finalKill ? "postMatch:potgFinalKill" : Lk[Math.min(kk.kills, Lk.length - 1)]);
      if (0 === kk.beds) return null !== jk && void 0 !== jk ? jk : "";
      if (null === jk) return 1 === kk.beds ? Rk("postMatch:potgBedBreak") : Rk("postMatch:potgBedBreaks", {
        count: String(kk.beds)
      });
      const rk = 1 === kk.beds ? Rk("postMatch:potgBedBreakJoined") : Rk("postMatch:potgBedBreaks", {
        count: String(kk.beds)
      });
      return Rk("postMatch:potgKillsAndBeds", {
        kills: jk,
        beds: rk
      })
    }
    var bk = jk(39332),
      Bk = jk(1413);
    let Ik = null;
    const dk = new Set;

    function lk() {
      const kk = qk(),
        Rk = function() {
          const [kk, Rk] = (0, rk.useState)(Ik);
          return (0, rk.useEffect)((() => {
            const kk = () => {
              Rk(Ik)
            };
            return dk.add(kk), kk(), () => {
              dk.delete(kk)
            }
          }), []), kk
        }(),
        jk = (0, bk.g)(),
        Yk = (0, Ck.c)(),
        {
          isUiHidden: Qk
        } = (0, Uk.p)(["isUiHidden"]);
      return null === kk || Rk === kk.key || jk || Yk || Qk ? null : kk
    }

    function Sk() {
      const kk = lk(),
        Rk = function() {
          const {
            isTouchScreen: kk,
            menuStack: Rk
          } = (0, Uk.p)(["isTouchScreen", "menuStack"]);
          return !kk && (0, Ak.g)(Rk) && !(0, Ak.h)(Rk, Yk.r.SHOP) && !(0, Ak.h)(Rk, Yk.r.WORLD_CODE)
        }(),
        {
          crosshairGameView: jk
        } = (0, Uk.p)(["crosshairGameView"]);
      return null === kk || !Rk || jk ? null : (0, Bk.jsx)("div", {
        className: "MatchReplayMenuRow",
        children: (0, Bk.jsx)(nk, {
          offer: kk,
          close: () => {
            ! function(kk) {
              Ik = kk;
              for (const Rk of dk) Rk()
            }(kk.key)
          }
        })
      })
    }

    function qk() {
      const kk = (0, Qk.i)("matchReplay");
      return null !== kk && (0, Ek.d)(kk.key) ? null : kk
    }

    function nk(kk) {
      let {
        offer: Rk,
        close: jk
      } = kk;
      const {
        t: rk
      } = (0, yk.D)();
      return (0, Bk.jsxs)(wk.b, {
        level: 2,
        surface: "hud",
        className: "MatchReplayCard",
        children: [null !== Rk.play && (0, Bk.jsxs)("div", {
          className: "MatchReplayCardText",
          children: [(0, Bk.jsx)("div", {
            className: "MatchReplayCardTitle SmallTextBold",
            children: rk("postMatch:playOfTheGame", {
              name: Rk.play.name
            })
          }), (0, Bk.jsx)("div", {
            className: "MatchReplayCardPlay SmallTextLight",
            children: Dk(Rk.play, rk)
          })]
        }), (0, Bk.jsxs)(Tk.e, {
          className: "MatchReplayCardWatch",
          onClick: () => {
            var kk, jk;
            (0, Ek.i)(Rk.key, null !== (kk = null === (jk = Rk.play) || void 0 === jk ? void 0 : jk.playerEntityId) && void 0 !== kk ? kk : null).catch(Gk.d)
          },
          analyticsClick: {
            id: "post_match.watch_replay"
          },
          touchPressOn: "pointerup",
          children: [(0, Bk.jsx)(ck.e, {
            name: "play"
          }), " ", null !== Rk.play ? rk("postMatch:watch") : rk("postMatch:watchMatch")]
        }), void 0 !== jk && (0, Bk.jsx)(Tk.f, {
          className: "MatchReplayCardClose",
          onClick: jk,
          touchPressOn: "pointerup"
        })]
      })
    }
  },
  42294: (kk, Rk, jk) => {
    jk.d(Rk, {
      b: () => wk
    });
    var rk = jk(12591),
      Yk = jk(2663),
      Qk = jk(1963);

    function wk(kk) {
      (0, Yk.d)("shotDamageToShow", kk);
      const Rk = (0, rk.l)(kk);
      (0, Qk.e)("yourAttackHit", Rk), (0, Qk.e)("localGunHitmarker", kk), (0, Qk.e)("damagedByOtherPlayer", Rk)
    }
  },
  42239: (kk, Rk, jk) => {
    jk.d(Rk, {
      c: () => ck
    });
    var rk = jk(138),
      Yk = jk(21),
      Qk = jk(2663),
      wk = jk(1787),
      Tk = jk(2034);

    function ck() {
      const kk = (0, Tk.useNavigatePreserveSearch)(),
        {
          gameNameWithVariation: Rk,
          review: jk
        } = (0, Qk.i)("connectedGame");
      return () => {
        jk ? (0, Tk.navigateToHomePage)() : (0, wk.sb)((() => {
          (0, Yk.m)("inGameReplay"), kk((0, rk.e)(Rk))
        }), "video_start")
      }
    }
  },
  44798: (kk, Rk, jk) => {
    function rk(kk) {
      return "CubeBlock" === kk || "SlabBlock" === kk || "StairsBlock" === kk
    }

    function Yk(kk) {
      return rk(kk) || "TwoDBlock" === kk
    }
    jk.d(Rk, {
      b: () => rk,
      f: () => Yk
    })
  },
  66210: (kk, Rk, jk) => {
    jk.d(Rk, {
      d: () => kj
    });
    var rk = jk(76);
    const Yk = "bedwarsLobby";
    var Qk = jk(4343),
      wk = jk(66217),
      Tk = jk(1383),
      ck = jk.n(Tk),
      yk = jk(460),
      Uk = jk(446),
      Ak = jk(757),
      Ck = jk(1386),
      Ek = jk(12762),
      Gk = jk(2663),
      Lk = jk(1867),
      Dk = jk(2571),
      bk = jk(1970),
      Bk = jk(1528),
      Ik = jk(66226),
      dk = jk(66234),
      lk = jk(2757),
      Sk = jk(42260),
      qk = jk(66241),
      nk = jk(39135),
      Kk = jk(1413);
    const ak = "bedwarsOverlays:",
      pk = {
        void: `${ak}diedVoid`,
        fall: `${ak}diedFall`,
        mob: `${ak}diedMob`,
        other: "respawnPage:youDied"
      };

    function zk(kk, Rk) {
      return kk(pk["player" === Rk ? "other" : Rk])
    }

    function Fk(kk, Rk) {
      const [, jk, rk, Yk, Qk] = Rk;
      return "spectated" === jk ? "" === Yk ? kk(`${ak}matchOver`) : kk(`${ak}teamWins`, {
        team: (0, nk.n)(kk, Yk)
      }) : "win" === jk ? kk(`${ak}victory`) : 0 === rk || Qk.length <= 2 ? kk(`${ak}defeat`) : kk(`${ak}placeTitle`, {
        place: String(rk)
      })
    }

    function Hk(kk) {
      var Rk;
      const jk = null === (Rk = (0, qk.g)(kk, "hud").wire) || void 0 === Rk ? void 0 : Rk[0],
        {
          wire: rk,
          lobbyAt: Yk
        } = (0, qk.g)(kk, "roundEnd"),
        Qk = (0, Sk.h)(Yk) > 0;
      return "ended" === jk && "roundEnd" === rk[0] && "spectated" !== rk[1] && Qk ? rk : null
    }

    function Zk(kk) {
      let {
        result: Rk
      } = kk;
      const {
        t: jk
      } = (0, Bk.D)(), rk = Rk[3];
      return (0, Kk.jsxs)("div", {
        className: ck()("BedwarsResultHeading", {
          Won: "win" === Rk[1]
        }),
        children: [(0, Kk.jsx)("div", {
          className: "BedwarsResultHeadingTitle FullyFancyText",
          children: Fk(jk, Rk)
        }), "" !== rk && (0, Kk.jsx)("div", {
          className: "BedwarsResultHeadingWinner SmallTextBold",
          style: (0, nk.r)(rk),
          children: jk(`${ak}teamWins`, {
            team: (0, nk.n)(jk, rk)
          })
        })]
      })
    }

    function tk(kk) {
      let {
        team: Rk,
        gone: jk = !1
      } = kk;
      return (0, Kk.jsx)("span", {
        className: ck()("BedwarsBedIcon", {
          Gone: jk
        }),
        children: (0, Kk.jsx)(lk.c, {
          itemName: (0, nk.i)(Rk),
          amount: 0
        })
      })
    }

    function Xk(kk) {
      var Rk;
      let {
        store: jk,
        titleKey: rk
      } = kk;
      const {
        t: Yk
      } = (0, Bk.D)(), wk = (0, qk.g)(jk, "leaderboard"), Tk = (0, qk.g)(jk, "spectators"), Uk = (0, dk.r)(), [, Ak = "", Gk = "", Dk = "", , lk = []] = null !== (Rk = (0, qk.g)(jk, "hud").wire) && void 0 !== Rk ? Rk : [], Sk = lk.filter((kk => kk[3] > 0)), pk = (0, nk.E)(Sk, Dk);
      return (0, Kk.jsx)(Ik.h, {
        titleId: "bedwarsBoardTitle",
        title: Yk(`${ak}${rk}`),
        className: ck()("BedwarsBoard", {
          BedwarsBoardCols3: Jk(lk.length)
        }),
        leading: (0, Kk.jsxs)(bk.T, {
          className: "BedwarsBoardLeave",
          onClick: () => {
            (0, Ek.c)()
          },
          children: [(0, Kk.jsx)(Lk.e, {
            name: "arrow-left"
          }), " ", Yk(`${ak}leave`)]
        }),
        meta: (0, Kk.jsxs)(Kk.Fragment, {
          children: [Ak && (0, Kk.jsx)("span", {
            children: Ak
          }), Gk && (0, Kk.jsx)("span", {
            className: "BedwarsBoardMutation",
            children: Gk
          })]
        }),
        footer: (0, Kk.jsxs)(Kk.Fragment, {
          children: [(0, Kk.jsx)("span", {
            className: "BedwarsBoardWatching",
            children: Tk.length > 0 && (0, Kk.jsxs)(Kk.Fragment, {
              children: [(0, Kk.jsx)(Lk.e, {
                name: "eye"
              }), " ", Yk(`${ak}watching`, {
                count: Tk.length
              }), " ", (0, Kk.jsx)("span", {
                className: "BedwarsBoardWatchingNames",
                children: Tk.map(Uk).join(", ")
              })]
            })
          }), (0, Kk.jsx)(bk.d, {
            onClick: () => {
              (0, Qk.o)(), Ck.g.openPage(yk.r.LOBBY_LEADERBOARD)
            },
            children: Yk(`${ak}lobbyAndPlayers`)
          })]
        }),
        children: pk.map((kk => (0, Kk.jsx)(xk, {
          team: kk,
          mine: kk[0] === Dk,
          rows: wk.filter((Rk => Rk[2] === kk[0]))
        }, kk[0])))
      })
    }

    function xk(kk) {
      let {
        team: [Rk, jk, rk, , Yk],
        mine: Qk,
        rows: wk
      } = kk;
      const {
        t: Tk
      } = (0, Bk.D)(), yk = (0, dk.r)(), Uk = (0, dk.l)(), Ak = (0, Gk.i)("lobbyLeaderboardRows"), Ck = (0, Gk.i)("players"), Ek = [{
        key: "name",
        header: (0, Kk.jsxs)("span", {
          className: "MatchBoardTeam",
          children: [(0, Kk.jsxs)("span", {
            className: "BedwarsBoardTeamName",
            children: [(0, Kk.jsx)(tk, {
              team: Rk,
              gone: "gone" === jk
            }), (0, nk.n)(Tk, Rk), Qk && (0, Kk.jsxs)("span", {
              className: "MatchBoardYou",
              children: [" \xb7 ", Tk(`${ak}you`)]
            })]
          }), (0, Kk.jsxs)("span", {
            className: "BedwarsBoardBed",
            children: ["gone" !== jk && (0, Kk.jsxs)(Kk.Fragment, {
              children: [(0, Kk.jsx)(Lk.e, {
                name: "check"
              }), " ", Tk(`${ak}bed`)]
            }), "gone" === jk && !Yk && Tk(`${ak}alive`, {
              players: String(rk)
            }), "gone" === jk && Yk && Tk(`${ak}out`)]
          })]
        })
      }, {
        key: "kills",
        header: (0, Kk.jsx)("abbr", {
          title: Tk(`${ak}kills`),
          children: Tk(`${ak}killsShort`)
        })
      }, {
        key: "finalKills",
        header: (0, Kk.jsx)("abbr", {
          title: Tk(`${ak}finalKills`),
          children: Tk(`${ak}finalKillsShort`)
        })
      }, {
        key: "beds",
        header: (0, Kk.jsx)("abbr", {
          title: Tk(`${ak}bedsBroken`),
          children: Tk(`${ak}bedsShort`)
        })
      }];
      return (0, Kk.jsx)(Ik.e, {
        card: !0,
        className: ck()("BedwarsBoardCard", {
          Mine: Qk
        }),
        columns: Ek,
        teamStyle: (0, nk.r)(Rk),
        rows: wk,
        getRowKey: kk => kk[0],
        renderRow: kk => {
          let [Rk, jk, , rk, Yk, Qk, wk] = kk;
          return (0, Kk.jsx)(Ik.d, {
            playerId: Rk,
            name: Nk(Ck.byId[Rk], yk(jk)),
            mine: Rk === Uk,
            dead: "alive" !== wk,
            note: vk(Ak[Rk]),
            values: [rk, Yk, Qk]
          })
        }
      })
    }

    function Jk(kk) {
      return 3 === kk || 5 === kk || 6 === kk
    }

    function Nk(kk, Rk) {
      var jk;
      if ((null === kk || void 0 === kk ? void 0 : kk.name) !== Rk) return Rk;
      const rk = null === (jk = kk.cosmetics) || void 0 === jk ? void 0 : jk.nameColour;
      return (0, Kk.jsx)(Dk.e, {
        text: (0, Uk.q)(kk.ranks, Rk, rk === Ak.e ? void 0 : rk)
      })
    }

    function vk(kk) {
      var Rk, jk;
      const rk = null === kk || void 0 === kk || null === (Rk = kk.values) || void 0 === Rk ? void 0 : Rk.rank,
        Yk = null === kk || void 0 === kk || null === (jk = kk.values) || void 0 === jk ? void 0 : jk.mmrDisplay;
      return void 0 === rk || void 0 === Yk ? null : (0, Kk.jsxs)(Kk.Fragment, {
        children: [(0, Kk.jsx)(Dk.e, {
          text: rk
        }), " \xb7 ", (0, Kk.jsx)(Dk.e, {
          text: Yk
        })]
      })
    }
    var fk = jk(66244);
    const ik = ["bedDestroyed", "teamEliminated", "upgrade", "alarm", "death"];

    function Vk(kk) {
      return `bedwars:${kk}`
    }
    class sk extends qk.e {
      constructor() {
        super(Vk, {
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
      xA(kk, Rk) {
        switch (kk) {
          case "bedwarsHud":
            return this.receiveHud(Rk), !0;
          case Yk: {
            const kk = Rk;
            return this.set("lobby", {
              wire: kk,
              startsAt: "lobby" === kk[0] ? (0, fk.c)(kk[2], this.get("lobby").startsAt) : 0
            }), !0
          }
          case "bedwarsRoundEnd": {
            const kk = Rk;
            return this.set("roundEnd", {
              wire: kk,
              lobbyAt: "roundEnd" === kk[0] ? performance.now() + kk[9] : 0
            }), !0
          }
          case "bedwarsLeaderboard": {
            const [kk, jk] = Rk;
            return this.set("leaderboard", kk), this.set("spectators", jk), !0
          }
          case "bedwarsEvent":
            return this.receiveEvent(Rk), !0;
          default:
            return !1
        }
      }
      receiveHud(kk) {
        var Rk, jk;
        const rk = this.get("hud"),
          Yk = (null === (Rk = rk.wire) || void 0 === Rk ? void 0 : Rk[0]) === kk[0];
        if (rk.wire && !Yk && "lobby" === kk[0]) {
          for (const kk of ik) this.set(kk, null);
          this.set("eliminations", [])
        }
        const Qk = new Map(Yk && rk.wire ? rk.wire[6].map(((kk, Rk) => {
            let [jk] = kk;
            return [jk, rk.scheduleAt[Rk]]
          })) : []),
          [wk, Tk] = kk[7],
          ck = kk[8],
          yk = Yk ? null === (jk = rk.wire) || void 0 === jk ? void 0 : jk[8] : null,
          Uk = null !== ck && (null === yk || void 0 === yk ? void 0 : yk[0]) === ck[0] && yk[1] === ck[1];
        this.set("hud", {
          wire: kk,
          scheduleAt: kk[6].map((kk => {
            var Rk;
            let [jk, rk] = kk;
            return (0, fk.c)(rk, null !== (Rk = Qk.get(jk)) && void 0 !== Rk ? Rk : 0)
          })),
          shrinkAt: "scheduled" === wk ? (0, fk.c)(Tk, rk.shrinkAt) : 0,
          matchEventAt: null === ck ? 0 : (0, fk.c)(ck[2], Uk ? rk.matchEventAt : 0)
        })
      }
      receiveEvent(kk) {
        switch (kk[0]) {
          case "finalKill":
            this.set("finalKills", [...this.get("finalKills").slice(-11), this.entry(kk)]);
            break;
          case "bedDestroyed":
            this.set("bedDestroyed", this.entry(kk));
            break;
          case "teamEliminated": {
            const Rk = this.entry(kk);
            this.set("teamEliminated", Rk), this.set("eliminations", [...this.get("eliminations"), Rk]);
            break
          }
          case "upgrade":
            this.set("upgrade", this.entry(kk));
            break;
          case "alarm":
            this.set("alarm", this.entry(kk));
            break;
          case "death":
            this.set("death", this.entry(kk))
        }
      }
    }
    var uk = jk(66248),
      Pk = jk(66257),
      mk = jk(66280);

    function hk(kk) {
      let {
        store: Rk,
        votes: jk,
        mode: rk
      } = kk;
      const Yk = (0, qk.g)(Rk, "lobby");
      if ("lobby" !== Yk.wire[0]) return null;
      const Qk = Yk.wire;
      return (0, Kk.jsx)(uk.e, {
        status: (0, Kk.jsx)(gk, {
          wire: Qk,
          startsAt: Yk.startsAt
        }),
        cards: Qk[7].length > 0 && (0, Kk.jsx)(mk.e, {
          maps: Qk[7],
          myVoteWeight: Qk[8],
          mapAdd: Qk[9],
          votes: jk,
          imageDir: rk.mapImageDir,
          className: "BedwarsVoteStrip",
          mutationLabel: kk => "" === kk ? null : kk
        })
      })
    }
    const gk = (0, rk.memo)((function(kk) {
      let {
        wire: Rk,
        startsAt: jk
      } = kk;
      const [, rk, , Yk, Qk, wk, Tk] = Rk, {
        t: ck
      } = (0, Bk.D)();
      return (0, Kk.jsxs)(Pk.i, {
        waiting: "waiting" === rk,
        startsAt: jk,
        children: [wk.length > 0 && (0, Kk.jsxs)("span", {
          className: "BedwarsLobbyTeams",
          children: [(0, Kk.jsx)("span", {
            className: "BedwarsLobbyPads",
            children: wk.map((kk => {
              let [Rk, jk, rk] = kk;
              return (0, Kk.jsx)(Pk.b, {
                className: "BedwarsLobbyPad",
                label: Tk === Rk ? (0, nk.n)(ck, Rk) : void 0,
                title: (0, nk.n)(ck, Rk),
                count: jk,
                cap: rk,
                mine: Tk === Rk,
                style: (0, nk.r)(Rk)
              }, Rk)
            }))
          }), (0, Kk.jsx)(Pk.j, {
            onPad: "" !== Tk
          })]
        }), 0 === wk.length && (0, Kk.jsx)(Pk.e, {
          count: Yk,
          max: Qk
        })]
      })
    }));
    var ek = jk(1963),
      Wk = jk(42042),
      Ok = jk(21),
      Mk = jk(2738),
      kR = jk(1606),
      RR = jk(42278),
      jR = jk(1445),
      rR = jk(1178),
      YR = jk(66282),
      QR = jk(66262),
      wR = jk(66286);

    function TR(kk) {
      let {
        moments: Rk
      } = kk;
      const {
        t: jk
      } = (0, Bk.D)(), {
        isTouchScreen: rk
      } = (0, Ok.p)(["isTouchScreen"]), {
        bedLost: Yk,
        stamp: Qk
      } = Rk;
      return (0, Kk.jsxs)(Kk.Fragment, {
        children: [null !== Yk && (0, Kk.jsx)("div", {
          className: "BedwarsBedLostEdge"
        }, Yk), null !== Qk && (0, Kk.jsx)(wR.e, {
          place: rk ? "BelowCrosshair" : "OverHotbar",
          children: (0, Kk.jsxs)("div", {
            className: "BedwarsFinalKillStamp",
            children: [(0, Kk.jsxs)(kR.b, {
              as: "b",
              level: 3,
              className: "BedwarsFinalKillLabel SmallTextBold",
              children: [(0, Kk.jsx)(Lk.e, {
                name: "skull"
              }), jk(`${nk.h}finalKill`)]
            }), (0, Kk.jsx)("span", {
              className: "SmallTextBold",
              children: Qk.victimName
            })]
          }, Qk.id)
        })]
      })
    }

    function cR(kk) {
      let {
        myTeam: Rk
      } = kk;
      const {
        t: jk
      } = (0, Bk.D)();
      return (0, Kk.jsxs)("div", {
        className: "BedwarsBedLostBanner",
        children: [(0, Kk.jsxs)("div", {
          className: "BedwarsBedLostTitle FullyFancyText",
          children: [(0, Kk.jsx)("span", {
            className: "BedwarsBedLostItem",
            children: (0, Kk.jsx)(lk.c, {
              itemName: (0, nk.i)(Rk),
              amount: 0
            })
          }), jk(`${nk.h}yourBedDestroyed`)]
        }), (0, Kk.jsx)("div", {
          className: "BedwarsBedLostSub SmallTextBold",
          children: jk(`${nk.h}noMoreRespawns`)
        })]
      })
    }

    function yR(kk) {
      let {
        hud: Rk,
        wire: jk,
        moments: Yk,
        matchEvents: Qk,
        onToastsUnder: wk
      } = kk;
      const [Tk, yk] = (0, rk.useState)(null), [Uk, Ak] = (0, rk.useState)(null), {
        top: Ck
      } = (0, RR.y)(Uk, Tk), {
        isTouchScreen: Ek
      } = (0, Ok.p)(["isTouchScreen"]), Gk = (0, rR.o)(jR.n) && Ek;
      (0, YR.b)(Uk, Ck), (0, QR.e)(Uk, Ck, wk);
      const [, , , Lk, , Dk, bk, Bk, Ik] = jk, dk = null !== Yk.toast && (0, Kk.jsx)(LR, {
        toast: Yk.toast
      }, `toast-${Yk.toast.id}`), lk = "scheduled" === Bk[0] && (0 === bk.length || Rk.shrinkAt < Rk.scheduleAt[0]);
      return (0, Kk.jsxs)("div", {
        ref: yk,
        className: "BedwarsTopHud",
        style: null === Ck ? void 0 : {
          top: Ck
        },
        children: [(0, Kk.jsxs)("div", {
          ref: Ak,
          className: "BedwarsTopStatus",
          children: [(0, Kk.jsx)("div", {
            className: "BedwarsTeamStrip",
            children: (0, nk.E)(Dk, Lk).map((kk => (0, Kk.jsx)(UR, {
              team: kk,
              mine: kk[0] === Lk,
              flashing: Yk.flashes.has(kk[0])
            }, kk[0])))
          }), (0, Kk.jsxs)("div", {
            className: ck()("BedwarsPhaseRow", {
              Events: Qk
            }),
            children: [bk.length > 0 && !lk && (0, Kk.jsx)(AR, {
              phase: bk[0][0],
              endsAt: Rk.scheduleAt[0]
            }), "collapsing" === Bk[0] && (0, Kk.jsx)(ER, {
              endsAt: 0
            }), lk && (0, Kk.jsx)(ER, {
              endsAt: Rk.shrinkAt
            }), null !== Ik && (0, Kk.jsx)(CR, {
              matchEvent: Ik,
              endsAt: Rk.matchEventAt
            })]
          }), Gk && (0, Kk.jsxs)("div", {
            className: "BedwarsToastSlot",
            children: [(0, Kk.jsx)(LR, {
              toast: GR,
              sizer: !0
            }), dk]
          })]
        }), null !== Yk.bedLost && (0, Kk.jsx)(cR, {
          myTeam: Lk
        }, `bed-${Yk.bedLost}`), !Gk && dk]
      })
    }

    function UR(kk) {
      let {
        team: Rk,
        mine: jk,
        flashing: rk
      } = kk;
      const {
        t: Yk
      } = (0, Bk.D)(), {
        isTouchScreen: Qk
      } = (0, Ok.p)(["isTouchScreen"]), [wk, Tk, yk, Uk, Ak] = Rk, Ck = "gone" !== Tk;
      return (0, Kk.jsxs)(kR.b, {
        level: 3,
        className: ck()("BedwarsTeamChip", {
          Mine: jk,
          Out: Ak,
          NoBed: !Ck && !Ak,
          Flash: rk
        }),
        style: (0, nk.r)(wk),
        children: [Ak && (0, Kk.jsx)(Lk.e, {
          name: "xmark",
          className: "BedwarsTeamChipX"
        }), !Ak && Ck && (0, Kk.jsx)("span", {
          className: "BedwarsTeamChipBed",
          children: (0, Kk.jsx)(lk.c, {
            itemName: (0, nk.i)(wk),
            amount: 0
          })
        }), !Ak && !Ck && (0, Kk.jsx)("span", {
          className: "BedwarsTeamChipCount",
          children: yk
        }), !Ak && Uk > 1 && (0, Kk.jsx)("span", {
          className: "BedwarsTeamChipPips",
          children: Array.from({
            length: Uk
          }, ((kk, Rk) => (0, Kk.jsx)("i", {
            className: ck()({
              On: Rk < yk
            })
          }, Rk)))
        }), jk && !Qk && (0, Kk.jsx)("span", {
          className: "BedwarsYouTag",
          children: Yk(`${nk.h}you`)
        })]
      })
    }

    function AR(kk) {
      let {
        phase: Rk,
        endsAt: jk
      } = kk;
      const {
        t: rk
      } = (0, Bk.D)(), Yk = (0, Sk.h)(jk), Qk = (0, nk.B)(Rk);
      return (0, Kk.jsxs)(kR.b, {
        level: 3,
        surface: "hud",
        className: ck()("BedwarsPhaseChip SmallTextBold", {
          Red: "bedsGone" === Rk,
          Pulse: Yk <= 10
        }),
        children: [null !== Qk && (0, Kk.jsx)("span", {
          className: "BedwarsPhaseItem",
          children: (0, Kk.jsx)(lk.c, {
            itemName: Qk,
            amount: 0
          })
        }), null === Qk && (0, Kk.jsx)(Lk.e, {
          name: (0, nk.A)(Rk),
          className: "BedwarsPhaseIcon"
        }), (0, Kk.jsx)("span", {
          children: (0, nk.k)(rk, Rk)
        }), (0, Kk.jsx)("b", {
          children: (0, Sk.c)(Yk)
        })]
      })
    }

    function CR(kk) {
      let {
        matchEvent: Rk,
        endsAt: jk
      } = kk;
      const {
        t: rk
      } = (0, Bk.D)(), Yk = (0, Sk.h)(jk), [Qk, wk, , Tk, yk] = Rk, Uk = rk(`${nk.h}matchEvent_${Qk}`), Ak = "running" === wk;
      return (0, Kk.jsxs)(kR.b, {
        level: 3,
        surface: "hud",
        className: ck()("BedwarsPhaseChip BedwarsEventChip SmallTextBold", {
          Pulse: !Ak && Yk <= 10
        }),
        style: {
          "--event": yk
        },
        children: [(0, Kk.jsx)("span", {
          className: "BedwarsEventIcon",
          children: (0, Kk.jsx)(Mk.e, {
            icon: Tk,
            style: {
              color: yk,
              fontSize: "1em"
            }
          })
        }), !Ak && (0, Kk.jsx)("span", {
          children: rk(`${nk.h}matchEventIn`, {
            name: Uk
          })
        }), Ak && (0, Kk.jsxs)(Kk.Fragment, {
          children: [(0, Kk.jsx)("span", {
            className: "BedwarsEventName",
            children: Uk
          }), (0, Kk.jsx)(Lk.e, {
            name: "shield-halved",
            className: "BedwarsEventSafeIcon"
          }), (0, Kk.jsx)("span", {
            className: "BedwarsEventSafe",
            children: rk(`${nk.h}bedsSafe`)
          })]
        }), (0, Kk.jsx)("b", {
          children: (0, Sk.c)(Yk)
        })]
      })
    }

    function ER(kk) {
      let {
        endsAt: Rk
      } = kk;
      const {
        t: jk
      } = (0, Bk.D)(), rk = (0, Sk.h)(Rk);
      return (0, Kk.jsxs)(kR.b, {
        level: 3,
        surface: "hud",
        className: ck()("BedwarsPhaseChip Red SmallTextBold", {
          Pulse: 0 !== Rk && rk <= 10
        }),
        children: [(0, Kk.jsx)(Lk.e, {
          name: "triangle-exclamation",
          className: "BedwarsPhaseIcon"
        }), (0, Kk.jsx)("span", {
          children: jk(0 === Rk ? `${nk.h}arenaCollapsing` : `${nk.h}arenaCollapse`)
        }), 0 !== Rk && (0, Kk.jsx)("b", {
          children: (0, Sk.c)(rk)
        })]
      })
    }
    const GR = {
      id: 0,
      at: 0,
      accent: {
        tone: "Red"
      },
      iconItem: (0, nk.i)("Red"),
      title: "\xa0",
      sub: ""
    };

    function LR(kk) {
      let {
        toast: Rk,
        sizer: jk = !1
      } = kk;
      const {
        accent: rk,
        iconItem: Yk,
        icon: Qk = "arrow-up",
        title: wk,
        sub: Tk
      } = Rk, yk = "team" in rk ? rk.team : null;
      return (0, Kk.jsxs)(kR.b, {
        level: 3,
        surface: "hud",
        className: ck()("BedwarsToast SmallTextBold", "tone" in rk ? rk.tone : "Team", {
          BedwarsToastSizer: jk
        }),
        style: null === yk ? void 0 : (0, nk.r)(yk),
        "aria-hidden": jk || void 0,
        children: [null !== Yk && (0, Kk.jsx)("span", {
          className: "BedwarsToastItem",
          children: (0, Kk.jsx)(lk.c, {
            itemName: Yk,
            amount: 0
          })
        }), null === Yk && (0, Kk.jsx)(Lk.e, {
          name: Qk,
          className: "BedwarsToastIcon"
        }), (0, Kk.jsx)("span", {
          className: "BedwarsToastTitle",
          children: wk
        }), "" !== Tk && (0, Kk.jsx)("span", {
          className: "BedwarsToastSub",
          children: Tk
        })]
      })
    }
    var DR = jk(1397),
      bR = jk(4311),
      BR = jk(42236),
      IR = jk(66294);
    const dR = "BedwarsWalletAboveBars";
    let lR = 1;

    function SR() {
      const kk = (0, bR.i)("currencyAmounts");
      return kk ? (0, Kk.jsx)(BR.f, {
        placement: "statBars",
        children: (0, Kk.jsx)(qR, {
          currencies: kk
        })
      }) : null
    }

    function qR(kk) {
      let {
        currencies: Rk
      } = kk;
      const [jk, Yk] = (0, rk.useState)(null), [Qk, wk] = (0, rk.useState)(null), Tk = function(kk, Rk) {
        const [jk, Yk] = (0, rk.useState)(!1);
        return (0, rk.useLayoutEffect)((() => {
          const jk = null === kk || void 0 === kk ? void 0 : kk.closest(".BottomScreenStatBarList");
          if (!kk || !Rk || !jk) return;
          const rk = () => {
            const rk = jk.getBoundingClientRect(),
              Qk = jk.querySelector(".BottomScreenStatBarWrapper"),
              wk = rk.left + Rk.getBoundingClientRect().width,
              Tk = Qk ? Qk.getBoundingClientRect().left - 8 : rk.right;
            Yk(Tk - wk < kk.scrollWidth)
          };
          rk();
          const Qk = new ResizeObserver(rk);
          Qk.observe(jk), Qk.observe(kk), Qk.observe(Rk);
          const wk = new MutationObserver(rk);
          return wk.observe(jk, {
            childList: !0
          }), () => {
            Qk.disconnect(), wk.disconnect()
          }
        }), [kk, Rk]), (0, rk.useEffect)((() => (document.body.classList.toggle(dR, jk), () => {
          document.body.classList.remove(dR)
        })), [jk]), jk
      }(jk, Qk), Uk = function(kk) {
        const Rk = (0, Gk.h)("inventory", nk.w),
          jk = (0, rk.useRef)(!1);
        null === Rk ? jk.current = !1 : !jk.current && (0, nk.x)(kk, Rk) && (jk.current = !0);
        const Yk = jk.current ? Rk : null;
        return (0, rk.useMemo)((() => (0, nk.H)(kk, Yk)), [kk, Yk])
      }(Rk), Ak = function(kk) {
        var Rk, jk;
        const Yk = (0, DR.h)((0, Ck.l)(), yk.r.SHOP),
          [Qk, wk] = (0, rk.useState)([]),
          Tk = (0, rk.useRef)({}),
          ck = (0, rk.useRef)({}),
          Uk = (0, rk.useRef)(0);
        (0, rk.useEffect)((() => {
          let Rk = !1;
          for (const rk of nk.e) {
            const Qk = kk[rk],
              wk = Tk.current[rk];
            var jk;
            if (Tk.current[rk] = Qk, void 0 !== wk && Qk > wk && !Yk) ck.current[rk] = (null !== (jk = ck.current[rk]) && void 0 !== jk ? jk : 0) + Qk - wk, Rk = !0
          }
          Rk && (window.clearTimeout(Uk.current), Uk.current = window.setTimeout((() => {
            const kk = performance.now(),
              Rk = nk.e.flatMap((Rk => {
                var jk;
                const rk = null !== (jk = ck.current[Rk]) && void 0 !== jk ? jk : 0;
                return rk > 0 ? [{
                  id: lR++,
                  currency: Rk,
                  amount: rk,
                  until: kk + 1200
                }] : []
              }));
            ck.current = {}, wk((jk => [...jk.filter((Rk => {
              let {
                until: jk
              } = Rk;
              return jk > kk
            })), ...Rk]))
          }), 600))
        }), [kk, Yk]), (0, rk.useEffect)((() => () => {
          window.clearTimeout(Uk.current)
        }), []);
        const Ak = performance.now(),
          Ek = Qk.filter((kk => {
            let {
              until: Rk
            } = kk;
            return Rk > Ak
          }));
        return (0, IR.e)(null !== (Rk = null === (jk = Ek[0]) || void 0 === jk ? void 0 : jk.until) && void 0 !== Rk ? Rk : 0), Ek
      }((0, rk.useMemo)((() => (0, nk.H)(Rk, null)), [Rk]));
      return (0, Kk.jsxs)(Kk.Fragment, {
        children: [(0, Kk.jsx)("span", {
          ref: wk,
          className: "BedwarsWalletReach"
        }), (0, Kk.jsx)("div", {
          ref: Yk,
          className: ck()("BedwarsWallet", {
            AboveBars: Tk
          }),
          children: nk.e.map((kk => {
            const Rk = Uk[kk];
            return (0, Kk.jsxs)(kR.b, {
              level: 3,
              surface: "hud",
              className: ck()("BedwarsWalletChip", {
                Zero: 0 === Rk
              }),
              children: [(0, Kk.jsx)("span", {
                className: "BedwarsWalletIcon",
                children: (0, Kk.jsx)(lk.c, {
                  itemName: kk,
                  amount: 0
                })
              }), (0, Kk.jsx)("span", {
                className: "BedwarsWalletAmount SmallTextBold",
                children: Rk
              }), Ak.filter((Rk => Rk.currency === kk)).map((kk => (0, Kk.jsx)("span", {
                className: "BedwarsWalletFloater SmallTextBold",
                children: `+${kk.amount}`
              }, kk.id)))]
            }, kk)
          }))
        })]
      })
    }
    var nR = jk(42294),
      KR = jk(66299);
    const aR = {
      shown: null,
      waiting: []
    };

    function pR(kk) {
      if (kk.length <= 4) return kk;
      const Rk = kk.reduce(((kk, Rk) => Rk.at < kk.at ? Rk : kk));
      return kk.filter((kk => kk !== Rk))
    }
    let zR = 1;

    function FR(kk, Rk) {
      var jk, Yk;
      const {
        t: Qk
      } = (0, Bk.D)(), wk = (0, dk.r)(), Tk = (0, dk.l)(), [ck, yk] = (0, rk.useState)(aR), Uk = (0, rk.useRef)(0), Ak = (0, rk.useRef)(0);
      (0, rk.useEffect)((() => {
        if (Rk) return () => {
          Ak.current = performance.now()
        }
      }), [Rk]);
      const [, Ck] = (0, rk.useReducer)((kk => kk + 1), 0), [Ek, Lk] = (0, rk.useState)(new Map), [Dk, bk] = (0, rk.useState)(null), [Ik, lk] = (0, rk.useState)(null), Sk = (0, rk.useRef)(null);
      Sk.current ??= HR(kk.get("hud"));
      const qk = kk => {
        const Rk = performance.now();
        yk((jk => function(kk, Rk) {
          return {
            ...kk,
            waiting: pR([...kk.waiting, Rk])
          }
        }(jk, {
          ...kk,
          id: zR++,
          at: Rk
        })))
      };
      (0, nR.b)((() => {
        const kk = performance.now(),
          Rk = Uk.current <= kk;
        Uk.current = kk + 4e3, Rk && Ck()
      }));
      const Kk = kk => {
          Lk((Rk => new Map(Rk).set(kk, performance.now() + 1600)))
        },
        pk = (0, rk.useRef)(null);
      (0, Gk.d)("localPlayerAliveSet", (Rk => {
        var jk;
        if (!Rk) return void(pk.current ??= performance.now());
        const rk = kk.get("death"),
          Yk = pk.current;
        if (pk.current = null, null === Yk || !rk || !(0, KR.e)(rk.at, Yk)) return;
        const [, Tk, ck, Ak, Ck, Ek, , , Gk] = rk.wire;
        if (Gk || "match" !== (null === (jk = kk.get("hud").wire) || void 0 === jk ? void 0 : jk[0])) return;
        const Lk = "player" === Tk && "" !== ck,
          Dk = {
            id: zR++,
            at: performance.now(),
            accent: Lk ? {
              team: Ck
            } : {
              tone: "Red"
            },
            iconItem: Lk && "" !== Ek ? Ek : null,
            icon: "skull",
            title: Lk ? Qk("respawnPage:killedBy", {
              name: wk(Ak)
            }) : zk(Qk, Tk),
            sub: Lk ? Ek : "" === Ak ? "" : Qk(`${ak}lastHitBy`, {
              name: wk(Ak)
            })
          };
        Uk.current = 0, yk((kk => function(kk, Rk) {
          return {
            shown: {
              toast: Rk,
              until: Rk.at + 3e3
            },
            waiting: kk.waiting
          }
        }(kk, Dk)))
      })), (0, ek.e)(Vk("bedDestroyed"), (kk => {
        if (!kk) return;
        const [, Rk, jk, , rk, , Yk] = kk.wire;
        Yk ? bk({
          until: performance.now() + 2500,
          value: kk.seq
        }) : (Kk(Rk), "phase" !== jk && qk({
          accent: {
            team: Rk
          },
          iconItem: (0, nk.i)(Rk),
          title: Qk(`${nk.h}bedDestroyed`, {
            team: (0, nk.n)(Qk, Rk)
          }),
          sub: "" === rk ? "" : Qk(`${nk.h}byPlayer`, {
            name: wk(rk)
          })
        }))
      })), (0, ek.e)(Vk("teamEliminated"), (Rk => {
        var jk;
        const rk = null === (jk = kk.get("hud").wire) || void 0 === jk ? void 0 : jk[3];
        if (!Rk || Rk.wire[1] === rk) return;
        const Yk = Rk.wire[1];
        Kk(Yk), qk({
          accent: {
            team: Yk
          },
          iconItem: (0, nk.i)(Yk),
          title: Qk(`${nk.h}teamEliminated`, {
            team: (0, nk.n)(Qk, Yk)
          }),
          sub: ""
        })
      })), (0, ek.e)(Vk("finalKills"), (kk => {
        const Rk = kk.at(-1);
        Rk && Rk.wire[1] === Tk && lk({
          until: performance.now() + 1800,
          value: {
            id: Rk.seq,
            victimName: wk(Rk.wire[5])
          }
        })
      })), (0, ek.e)(Vk("upgrade"), (kk => {
        if (!kk) return;
        const [, Rk, jk, rk, Yk] = kk.wire;
        if (Rk === Tk) return;
        const ck = (0, nk.s)(Qk, rk, Yk);
        qk({
          accent: {
            tone: "Cyan"
          },
          iconItem: null,
          title: "" === Rk ? Qk(`${nk.h}upgradeFree`, {
            upgrade: ck
          }) : Qk(`${nk.h}upgradeBought`, {
            name: wk(jk),
            upgrade: ck
          }),
          sub: ""
        })
      })), (0, ek.e)(Vk("hud"), (kk => {
        var Rk;
        const jk = HR(kk),
          rk = performance.now();
        if ("match" === (null === (Rk = kk.wire) || void 0 === Rk ? void 0 : Rk[0]))
          for (const [wk, Tk] of null !== (Yk = Sk.current) && void 0 !== Yk ? Yk : []) {
            var Yk;
            !jk.has(wk) && Tk <= rk + 2e3 && qk({
              accent: {
                tone: "bedsGone" === wk ? "Red" : "Cyan"
              },
              iconItem: (0, nk.B)(wk),
              title: (0, nk.k)(Qk, wk),
              sub: Qk(`${nk.h}phaseReached_${wk}`)
            })
          }
        Sk.current = jk
      }));
      const Fk = performance.now(),
        Hk = Uk.current > Fk,
        Zk = Hk || Rk,
        {
          shown: tk
        } = ck,
        Xk = null !== tk && tk.until > Fk;
      (0, rk.useEffect)((() => {
        const kk = performance.now();
        yk((jk => function(kk, Rk, jk) {
          const {
            shown: rk,
            waiting: Yk
          } = kk, Qk = null !== rk && rk.until > Rk;
          if (jk > Rk) return Qk ? {
            shown: null,
            waiting: pR([rk.toast, ...Yk])
          } : kk;
          if (Qk) return kk;
          const wk = Yk.filter((kk => {
            let {
              at: rk
            } = kk;
            return Rk - Math.max(rk, jk) < 15e3
          }));
          if (0 === wk.length) return null === rk && 0 === Yk.length ? kk : aR;
          const [Tk, ...ck] = wk;
          return {
            shown: {
              toast: Tk,
              until: Rk + (ck.length > 0 ? 2e3 : 3e3)
            },
            waiting: ck
          }
        }(jk, kk, Rk ? 1 / 0 : Math.max(Uk.current, Ak.current))))
      }), [ck, Xk, Hk, Rk]);
      const xk = new Map([...Ek].filter((kk => {
          let [, Rk] = kk;
          return Rk > Fk
        }))),
        Jk = [Xk ? tk.until : 0, ...xk.values(), null !== (jk = null === Dk || void 0 === Dk ? void 0 : Dk.until) && void 0 !== jk ? jk : 0, null !== (Yk = null === Ik || void 0 === Ik ? void 0 : Ik.until) && void 0 !== Yk ? Yk : 0, Hk && ck.waiting.length > 0 ? Uk.current : 0].filter((kk => kk > Fk));
      return (0, IR.e)(Jk.length > 0 ? Math.min(...Jk) : 0), {
        toast: Xk && !Zk ? tk.toast : null,
        flashes: xk,
        bedLost: Dk && Dk.until > Fk ? Dk.value : null,
        stamp: Ik && Ik.until > Fk ? Ik.value : null
      }
    }

    function HR(kk) {
      var Rk, jk;
      return new Map((null !== (Rk = null === (jk = kk.wire) || void 0 === jk ? void 0 : jk[6]) && void 0 !== Rk ? Rk : []).map(((Rk, jk) => {
        let [rk] = Rk;
        return [rk, kk.scheduleAt[jk]]
      })))
    }

    function ZR(kk) {
      let {
        store: Rk,
        mode: jk
      } = kk;
      const Yk = (0, qk.g)(Rk, "hud"),
        Qk = (0, dk.n)(),
        [wk, Tk] = (0, rk.useState)(!1),
        ck = FR(Rk, wk),
        {
          t: yk
        } = (0, Bk.D)();
      ! function(kk, Rk) {
        (0, rk.useEffect)((() => (0, Wk.u)({
          mark: (jk, rk) => function(kk, Rk, jk, rk) {
            const Yk = null === Rk.victim.id ? (0, nk.C)(Rk.withItem) : null;
            if (null !== Yk) return {
              tag: null,
              className: "BedwarsBedRow",
              victimName: rk(`${nk.h}bedRow`, {
                team: (0, nk.n)(rk, Yk)
              })
            };
            const Qk = Rk.killer.id !== Rk.victim.id && kk.get("leaderboard").some((kk => {
              let [jk] = kk;
              return jk === Rk.killer.id
            }));
            return kk.get("finalKills").some((kk => {
              let {
                at: rk,
                wire: Yk
              } = kk;
              return Yk[4] === Rk.victim.id && (!Qk || Yk[1] === Rk.killer.id) && Math.abs(rk - jk) < 1e3
            })) ? {
              tag: rk(`${nk.h}finalTag`),
              className: null,
              victimName: null
            } : null
          }(kk, jk, rk, Rk)
        })), [kk, Rk]), (0, ek.e)(Vk("finalKills"), Wk.p)
      }(Rk, yk);
      const Uk = Yk.wire;
      if (!Uk || "match" !== Uk[0] || Qk) return null;
      const Ak = Uk[4];
      return (0, Kk.jsxs)("div", {
        className: "BedwarsHud",
        children: [(0, Kk.jsx)(yR, {
          hud: Yk,
          wire: Uk,
          moments: ck,
          matchEvents: jk.matchEvents,
          onToastsUnder: Tk
        }), !Ak && (0, Kk.jsxs)(Kk.Fragment, {
          children: [jk.wallet && (0, Kk.jsx)(SR, {}), (0, Kk.jsx)(TR, {
            moments: ck
          })]
        })]
      })
    }
    var oR = jk(66302),
      tR = jk(39332),
      XR = jk(66311);

    function xR(kk) {
      var Rk;
      let {
        store: jk,
        state: rk,
        noTierLossKey: Yk
      } = kk;
      const {
        t: Qk
      } = (0, Bk.D)(), wk = (0, dk.r)(), Tk = (0, KR.h)((0, qk.g)(jk, "death"), rk.alive), yk = (0, qk.g)(jk, "hud").wire, Uk = Hk(jk);
      (0, tR.f)(rk.showing);
      const [, Ak = "other", Ck = "", Ek = "", Gk = "", Lk = "", Dk = []] = null !== Tk && void 0 !== Tk ? Tk : [], bk = "player" === Ak && "" !== Ck, Ik = null === yk || void 0 === yk || null === (Rk = yk[5].find((kk => {
        let [Rk] = kk;
        return Rk === yk[3]
      }))) || void 0 === Rk ? void 0 : Rk[1], Sk = bk && (0, Kk.jsxs)(Kk.Fragment, {
        children: [Lk && (0, Kk.jsxs)(Kk.Fragment, {
          children: [(0, Kk.jsx)("span", {
            className: "BedwarsDeathItem",
            children: (0, Kk.jsx)(lk.c, {
              itemName: Lk,
              amount: 0
            })
          }), (0, Kk.jsx)("span", {
            className: "BedwarsDeathWeapon",
            children: Lk
          }), (0, Kk.jsx)("span", {
            children: "\xb7"
          })]
        }), (0, Kk.jsx)(tk, {
          team: Gk
        }), (0, Kk.jsx)("span", {
          children: (0, nk.n)(Qk, Gk)
        })]
      }), pk = !bk && "" !== Ek && Qk(`${ak}lastHitBy`, {
        name: wk(Ek)
      });
      return (0, Kk.jsxs)("div", {
        className: "BedwarsDeathCard MatchDeathCard",
        style: bk ? (0, nk.r)(Gk) : void 0,
        children: [Uk && (0, Kk.jsx)(kR.b, {
          level: 3,
          surface: "panel",
          className: "BedwarsDeathResult",
          children: (0, Kk.jsx)(Zk, {
            result: Uk
          })
        }), (0, Kk.jsx)(XR.e, {
          killerId: bk ? Ck : null,
          eyebrow: bk && Qk(`${ak}killedBy`),
          title: bk ? wk(Ek) : zk(Qk, Ak),
          detail: Sk || pk,
          state: rk
        }), (0, Kk.jsxs)("div", {
          className: "BedwarsDeathLife",
          children: [yk && Ik && (0, Kk.jsxs)(kR.b, {
            as: "span",
            level: 3,
            surface: "card",
            className: ck()("BedwarsDeathChip SmallTextBold", "gone" === Ik ? "Bad" : "Good"),
            children: [(0, Kk.jsx)(tk, {
              team: yk[3],
              gone: "gone" === Ik
            }), Qk("gone" === Ik ? `${ak}bedGoneLastLife` : `${ak}bedSafe`)]
          }), Tk && Dk.map((kk => (0, Kk.jsx)(JR, {
            loss: kk
          }, kk[0]))), Tk && 0 === Dk.length && (0, Kk.jsx)(kR.b, {
            as: "span",
            level: 3,
            surface: "card",
            className: "BedwarsDeathChip SmallTextBold Dim",
            children: Qk(`${ak}${Yk}`)
          })]
        }), (0, Kk.jsx)("div", {
          className: "BedwarsDeathStatus FullyFancyText",
          children: rk.status
        })]
      })
    }

    function JR(kk) {
      let {
        loss: [Rk, jk, rk]
      } = kk;
      const {
        t: Yk
      } = (0, Bk.D)();
      return (0, Kk.jsxs)(kR.b, {
        as: "span",
        level: 3,
        surface: "card",
        className: "BedwarsDeathChip SmallTextBold",
        children: ["" !== rk && (0, Kk.jsx)("span", {
          className: "BedwarsDeathItem",
          children: (0, Kk.jsx)(lk.c, {
            itemName: `${rk} ${Rk}`,
            amount: 0
          })
        }), Yk(`${ak}tool_${Rk}`), ": ", (0, Kk.jsx)("s", {
          children: jk
        }), "" !== rk && ` \u2192 ${rk}`]
      })
    }

    function NR(kk) {
      var Rk;
      let {
        store: jk,
        actions: Yk,
        showing: Qk
      } = kk;
      const {
        t: wk
      } = (0, Bk.D)(), Tk = (0, qk.g)(jk, "hud").wire, ck = (0, qk.g)(jk, "eliminations"), yk = (0, qk.g)(jk, "leaderboard"), Uk = Hk(jk), Ak = (0, dk.l)(), [Ck, Ek] = (0, rk.useState)(null);
      (0, rk.useLayoutEffect)((() => {
        const kk = null === Ck || void 0 === Ck ? void 0 : Ck.parentElement;
        if (!Ck || !kk) return;
        const Rk = () => {
          kk.style.setProperty("--bwCardWidth", `${Ck.offsetWidth+1}px`);
          const Rk = [...kk.querySelectorAll(".RespawnActionLabel")].some((kk => kk.offsetHeight > 1.6 * parseFloat(getComputedStyle(kk).fontSize)));
          kk.classList.toggle("BedwarsEliminatedWrapped", Rk)
        };
        Rk();
        const jk = new ResizeObserver(Rk);
        jk.observe(Ck), jk.observe(kk);
        const rk = kk.querySelector(".BedwarsEliminatedActions");
        return rk && jk.observe(rk), () => {
          jk.disconnect()
        }
      }), [Ck]);
      const Gk = null !== Tk && (null !== Uk || "match" === Tk[0] && Tk[4]) && "" !== Tk[3];
      if ((0, tR.f)(Qk && Gk), !Tk || !Gk) return (0, Kk.jsx)(Kk.Fragment, {
        children: Yk
      });
      const Dk = Tk[3],
        bk = null === (Rk = ck.find((kk => kk.wire[1] === Dk))) || void 0 === Rk ? void 0 : Rk.wire,
        Ik = yk.find((kk => kk[0] === Ak));
      return (0, Kk.jsxs)("div", {
        className: "BedwarsEliminated",
        children: [(0, Kk.jsxs)(kR.b, {
          level: 3,
          surface: "panel",
          ref: Ek,
          className: "BedwarsEliminatedCard",
          children: [Uk && (0, Kk.jsx)(Zk, {
            result: Uk
          }), !Uk && (0, Kk.jsxs)(Kk.Fragment, {
            children: [(0, Kk.jsxs)("div", {
              className: "BedwarsEliminatedTitle FullyFancyText",
              children: [(0, Kk.jsx)(Lk.e, {
                name: "skull"
              }), wk(`${ak}eliminated`)]
            }), (0, Kk.jsxs)("div", {
              className: "BedwarsEliminatedPlace FullyFancyText",
              children: [bk && (0, Kk.jsxs)(Kk.Fragment, {
                children: ["#", bk[2], " ", (0, Kk.jsx)("span", {
                  children: wk(`${ak}ofTeams`, {
                    teams: String(bk[3])
                  })
                })]
              }), !bk && (0, Kk.jsx)("span", {
                children: wk(`${ak}teamPlaysOn`)
              })]
            })]
          }), Ik && (0, Kk.jsxs)("div", {
            className: "BedwarsEliminatedStats",
            children: [(0, Kk.jsx)(dk.k, {
              surface: "card",
              value: String(Ik[4]),
              label: wk(`${ak}finalKills`)
            }), (0, Kk.jsx)(dk.k, {
              surface: "card",
              value: String(Ik[5]),
              label: wk(`${ak}bedsBroken`)
            }), (0, Kk.jsx)(dk.k, {
              surface: "card",
              value: String(Ik[3]),
              label: wk(`${ak}kills`)
            })]
          })]
        }), (0, Kk.jsx)("div", {
          className: "BedwarsEliminatedActions",
          children: Yk
        })]
      })
    }
    var vR = jk(3027),
      fR = jk(39282),
      iR = jk(6665),
      VR = jk(42239),
      sR = jk(39079),
      uR = jk(6988),
      PR = jk(66318);

    function mR(kk) {
      var Rk;
      let {
        store: jk
      } = kk;
      const Yk = (0, qk.g)(jk, "roundEnd"),
        [Qk, , , wk = ""] = null !== (Rk = (0, qk.g)(jk, "hud").wire) && void 0 !== Rk ? Rk : [],
        Tk = (0, Gk.i)("localPlayerAlive"),
        ck = (0, Sk.h)(Yk.lobbyAt),
        yk = (0, dk.n)(),
        [Uk, Ak] = (0, rk.useState)(0),
        {
          isUiHidden: Ck
        } = (0, Ok.p)(["isUiHidden"]),
        Ek = !1 === (0, iR.o)(),
        Lk = "roundEnd" === Yk.wire[0] && "ended" === Qk && Tk && ck > 0 && !yk && Uk !== Yk.lobbyAt && !Ck && Ek;
      return (0, tR.o)(Lk), (0, Kk.jsx)(sR.b, {
        showing: Lk,
        globallyUniqueKey: "BedwarsResults",
        children: "roundEnd" === Yk.wire[0] && (0, Kk.jsx)(hR, {
          wire: Yk.wire,
          myTeam: wk,
          secondsLeft: ck,
          close: () => {
            Ak(Yk.lobbyAt)
          }
        })
      })
    }

    function hR(kk) {
      let {
        wire: Rk,
        myTeam: jk,
        secondsLeft: Yk,
        close: Qk
      } = kk;
      const {
        t: wk
      } = (0, Bk.D)(), Tk = (0, VR.c)(), yk = (0, fR.f)(), [Uk] = (0, rk.useState)((() => performance.now())), Ak = (0, tR.j)(Uk), [, Ck, , Ek, Gk, Dk, Ik, lk, Sk, qk] = Rk;
      return (0, Kk.jsx)(uR.e, {
        close: Qk,
        togglePointerLock: !1,
        closeOnPressBackground: !1,
        className: "BedwarsResultsScreen MatchResultsScreen",
        children: (0, Kk.jsxs)("section", {
          className: ck()("BedwarsResults", "win" === Ck ? "Won" : "Lost"),
          role: "dialog",
          "aria-modal": "true",
          "aria-labelledby": "bedwarsResultsTitle",
          children: [(0, Kk.jsxs)("header", {
            id: "bedwarsResultsTitle",
            className: "BedwarsResultsTop",
            children: [(0, Kk.jsx)(dk.h, {
              children: Fk(wk, Rk)
            }), "spectated" !== Ck && "" !== Ek && (0, Kk.jsx)("div", {
              className: "BedwarsResultsWhy SmallTextBold",
              style: (0, nk.r)(Ek),
              children: wk(`${ak}teamWins`, {
                team: (0, nk.n)(wk, Ek)
              })
            })]
          }), (0, Kk.jsxs)("div", {
            className: "BedwarsResultsMid",
            children: [Dk && (0, Kk.jsx)(gR, {
              mvp: Dk
            }), "spectated" !== Ck && (0, Kk.jsxs)("div", {
              className: "BedwarsResultsYou",
              children: [(0, Kk.jsx)(dk.k, {
                surface: "hud",
                value: String(lk),
                label: wk(`${ak}finalKills`)
              }), (0, Kk.jsx)(dk.k, {
                surface: "hud",
                value: String(Sk),
                label: wk(`${ak}bedsBroken`)
              }), (0, Kk.jsx)(dk.k, {
                surface: "hud",
                value: String(Ik),
                label: wk(`${ak}kills`)
              })]
            }), Gk.length > 0 && (0, Kk.jsx)("ol", {
              className: "BedwarsResultsPlaces",
              children: Gk.map((kk => (0, Kk.jsx)(eR, {
                entry: kk,
                mine: kk[0] === jk && "spectated" !== Ck
              }, kk[0])))
            })]
          }), (0, Kk.jsxs)("div", {
            className: "BedwarsResultsActions",
            children: [(0, Kk.jsxs)(bk.T, {
              onClick: vR.f,
              disabled: !Ak,
              touchPressOn: "pointerup",
              children: [(0, Kk.jsx)(Lk.e, {
                name: "door-open"
              }), " ", wk(`${ak}leave`)]
            }), (0, Kk.jsx)(bk.d, {
              onClick: Qk,
              disabled: !Ak,
              touchPressOn: "pointerup",
              children: wk("sessionBasedGame:stayInLobby")
            }), (0, Kk.jsxs)(bk.j, {
              className: "BedwarsResultsPlayAgain",
              onClick: Tk,
              disabled: !Ak,
              padDefaultFocus: !0,
              touchPressOn: "pointerup",
              children: [(0, Kk.jsx)(PR.c, {
                secondsLeft: Yk,
                totalSeconds: Math.round(qk / 1e3),
                done: !1
              }), wk("respawnPage:playAgain")]
            })]
          }), null !== yk && (0, Kk.jsx)(fR.c, {
            offer: yk
          })]
        })
      })
    }

    function gR(kk) {
      let {
        mvp: [Rk, jk, rk, , , Yk, Qk]
      } = kk;
      const {
        t: wk
      } = (0, Bk.D)(), Tk = (0, dk.r)();
      return (0, Kk.jsxs)(kR.b, {
        level: 3,
        surface: "panel",
        className: "BedwarsResultsMvp",
        style: (0, nk.r)(rk),
        children: [(0, Kk.jsx)("span", {
          className: "BedwarsResultsCrown",
          children: (0, Kk.jsx)(Lk.e, {
            name: "crown"
          })
        }), (0, Kk.jsx)("div", {
          className: "BedwarsResultsMvpHead",
          children: (0, Kk.jsx)(dk.d, {
            playerId: Rk
          })
        }), (0, Kk.jsx)("div", {
          className: "BedwarsResultsMvpLabel SmallTextBold",
          children: wk(`${ak}mvp`)
        }), (0, Kk.jsx)("div", {
          className: "BedwarsResultsMvpName SmallTextBold",
          children: Tk(jk)
        }), (0, Kk.jsx)("div", {
          className: "BedwarsResultsMvpStats SmallTextBold",
          children: wk(`${ak}mvpStats`, {
            finalKills: String(Yk),
            beds: String(Qk)
          })
        })]
      })
    }

    function eR(kk) {
      let {
        entry: [Rk, jk],
        mine: rk
      } = kk;
      const {
        t: Yk
      } = (0, Bk.D)();
      return (0, Kk.jsxs)("li", {
        className: ck()("BedwarsResultsPlace SmallTextBold", {
          Mine: rk
        }),
        style: (0, nk.r)(Rk),
        children: [(0, Kk.jsxs)("span", {
          className: "BedwarsResultsPlaceNumber",
          children: ["#", jk]
        }), (0, Kk.jsx)(tk, {
          team: Rk
        }), (0, Kk.jsx)("span", {
          className: "BedwarsResultsPlaceTeam",
          children: (0, nk.n)(Yk, Rk)
        })]
      })
    }

    function WR(kk) {
      var Rk, jk;
      let {
        store: Yk,
        mode: wk
      } = kk;
      const Tk = "lobby" !== (null !== (Rk = null === (jk = (0, qk.g)(Yk, "hud").wire) || void 0 === jk ? void 0 : jk[0]) && void 0 !== Rk ? Rk : "lobby");
      return (0, oR.c)(Tk), (0, rk.useEffect)((() => {
        const kk = (0, Qk.S)((kk => (0, Kk.jsx)(xR, {
            store: Yk,
            state: kk,
            noTierLossKey: wk.noTierLossKey
          })), {
            closesOnRespawn: !0
          }),
          Rk = (0, Qk.J)(((kk, Rk) => (0, Kk.jsx)(NR, {
            store: Yk,
            actions: kk,
            showing: Rk
          })));
        return () => {
          kk(), Rk()
        }
      }), [Yk, wk.noTierLossKey]), (0, Kk.jsx)(mR, {
        store: Yk
      })
    }

    function OR(kk) {
      return (0, Kk.jsxs)(Kk.Fragment, {
        children: [(0, Kk.jsx)(ZR, {
          ...kk
        }), (0, Kk.jsx)(WR, {
          ...kk
        }), (0, Kk.jsx)(hk, {
          ...kk
        })]
      })
    }
    const MR = "BedwarsUi";
    class kj {
      constructor(kk) {
        this.mode = kk, this.store = new sk, this.votes = null, this.unregisterUi = null
      }
      open(kk) {
        let Rk = arguments.length > 1 && void 0 !== arguments[1] ? arguments[1] : null;
        document.body.classList.add(MR);
        const jk = (0, wk.f)(kk);
        this.votes = jk, this.unregisterUi = (0, Qk.V)((0, rk.createElement)(rk.Fragment, null, (0, rk.createElement)(OR, {
          store: this.store,
          votes: jk,
          mode: this.mode
        }), Rk), {
          content: (0, rk.createElement)(Xk, {
            store: this.store,
            titleKey: this.mode.boardTitleKey
          })
        })
      }
      close() {
        var kk, Rk;
        document.body.classList.remove(MR), null === (kk = this.unregisterUi) || void 0 === kk || kk.call(this), this.unregisterUi = null, null === (Rk = this.votes) || void 0 === Rk || Rk.dispose(), this.votes = null
      }
      xA(kk, Rk) {
        if (this.store.xA(kk, Rk) && kk === Yk) {
          var jk;
          const kk = this.store.get("lobby").wire;
          null === (jk = this.votes) || void 0 === jk || jk.onCards("lobby" === kk[0] ? kk[7] : [])
        }
      }
    }
  },
  39135: (kk, Rk, jk) => {
    jk.d(Rk, {
      A: () => Ek,
      B: () => Ck,
      C: () => ck,
      E: () => Uk,
      H: () => Bk,
      e: () => Qk,
      h: () => Yk,
      i: () => Tk,
      k: () => Ak,
      n: () => yk,
      r: () => wk,
      s: () => Lk,
      w: () => Dk,
      x: () => Ik
    });
    var rk = jk(472);
    const Yk = "bedwarsHud:",
      Qk = ["Coal", "Iron Bar", "Diamond", "Moonstone"];

    function wk(kk) {
      if ("" !== kk) return {
        "--team": (0, rk.S)(kk),
        "--teamText": (0, rk.U)(kk)
      }
    }

    function Tk(kk) {
      return `${(0,rk.Q)(kk)} Bed`
    }

    function ck(kk) {
      const Rk = /^_?(\w+) Bed$/.exec(kk);
      return Rk ? (0, rk.J)(Rk[1]) : null
    }

    function yk(kk, Rk) {
      return kk(`${Yk}team_${Rk}`)
    }

    function Uk(kk, Rk) {
      return [...kk.filter((kk => {
        let [jk] = kk;
        return jk === Rk
      })), ...kk.filter((kk => {
        let [jk] = kk;
        return jk !== Rk
      }))]
    }

    function Ak(kk, Rk) {
      return kk(`${Yk}phase_${Rk}`)
    }

    function Ck(kk) {
      switch (kk) {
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

    function Ek(kk) {
      return "slowerRespawns" === kk ? "hourglass" : "shield-halved"
    }
    const Gk = new Set(["armour", "damage", "generator", "fortune", "bedTrap"]);

    function Lk(kk, Rk, jk) {
      return Gk.has(Rk) ? kk(`${Yk}upgrade_${Rk}`, {
        level: (0, rk.K)(jk)
      }) : kk("alarm" === Rk && jk >= 2 ? `${Yk}upgrade_recallAlarm` : `${Yk}upgrade_${Rk}`)
    }

    function Dk(kk) {
      return kk.chest ? null : Qk.map((Rk => {
        let jk = 0;
        for (const Yk of kk.player) {
          var rk;
          if ((null === Yk || void 0 === Yk ? void 0 : Yk.name) === Rk) jk += null !== (rk = Yk.amount) && void 0 !== rk ? rk : 1
        }
        return jk
      })).join(",")
    }

    function bk(kk) {
      return kk.split(",").map(Number)
    }

    function Bk(kk, Rk) {
      const jk = null === Rk ? void 0 : bk(Rk);
      return Object.fromEntries(Qk.map(((Rk, rk) => {
        var Yk;
        const Qk = kk[Rk],
          wk = null !== (Yk = null === Qk || void 0 === Qk ? void 0 : Qk.amount) && void 0 !== Yk ? Yk : 0,
          Tk = null === Qk || void 0 === Qk ? void 0 : Qk.inventoryAmount;
        return [Rk, jk && void 0 !== Tk ? Math.max(0, wk + jk[rk] - Tk) : wk]
      })))
    }

    function Ik(kk, Rk) {
      const jk = bk(Rk);
      return Qk.every(((Rk, rk) => {
        var Yk;
        return (null === (Yk = kk[Rk]) || void 0 === Yk ? void 0 : Yk.inventoryAmount) === jk[rk]
      }))
    }
  },
  66203: (kk, Rk, jk) => {
    jk.d(Rk, {
      d: () => Tk
    });
    var rk = jk(472),
      Yk = jk(42545),
      Qk = jk(44798);
    const wk = ["Leaf Bed", "_Leaf Bed Head", ...rk.Sc.flatMap((kk => [`${kk} Bed`, `_${kk} Bed Head`, `${kk} Strongbed`, `_${kk} Strongbed Head`]))];

    function Tk() {
      let kk;
      return {
        onCreate(Rk) {
          kk = Rk
        },
        altVetoBlocks: wk,
        onPlayerAttemptAltAction(Rk, jk, rk, wk, Tk, ck) {
          var yk;
          if ((0, Yk.e)(kk.getMetaInfo(Tk).rootName) && !kk.isEntityInteractable(ck) && (0, Qk.f)(null === (yk = kk.YV(Rk)) || void 0 === yk ? void 0 : yk.typeObj.type)) return "preventAction"
        }
      }
    }
  },
  42545: (kk, Rk, jk) => {
    function rk(kk) {
      return kk.includes("Leaf Bed")
    }

    function Yk(kk) {
      return / Bed(?: Head)?(?:\||$)/.test(kk) && !rk(kk)
    }

    function Qk(kk) {
      return kk.includes(" Strongbed")
    }

    function wk(kk) {
      return rk(kk) || Yk(kk) || Qk(kk)
    }
    jk.d(Rk, {
      e: () => wk,
      i: () => rk,
      k: () => Qk,
      n: () => Yk
    })
  }
};
Object.freeze(modules);
for (const kk in modules) Object.freeze(modules[kk]);