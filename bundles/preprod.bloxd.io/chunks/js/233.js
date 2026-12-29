export const id = 233;
export const ids = [233];
export const modules = {
  40339: (kk, ek, Ck) => {
    Ck.d(ek, {
      c: () => Rk,
      g: () => pk,
      j: () => lk
    });
    var Xk = Ck(62),
      Sk = Ck(447),
      Tk = Ck(4762),
      wk = Ck(1579),
      ik = Ck(2007),
      Gk = Ck(1917),
      Vk = Ck(1510),
      Yk = Ck(21),
      dk = Ck(1386),
      uk = Ck(40345),
      Kk = Ck(10958),
      Qk = Ck(40350);
    const Jk = ["", "postMatch:potgKill", "postMatch:potgDoubleKill", "postMatch:potgTripleKill", "postMatch:potgQuadKill"];

    function Pk(kk, ek) {
      const Ck = 0 === kk.kills ? null : ek(1 === kk.kills && kk.finalKill ? "postMatch:potgFinalKill" : Jk[Math.min(kk.kills, Jk.length - 1)]);
      if (0 === kk.beds) return null !== Ck && void 0 !== Ck ? Ck : "";
      if (null === Ck) return 1 === kk.beds ? ek("postMatch:potgBedBreak") : ek("postMatch:potgBedBreaks", {
        count: String(kk.beds)
      });
      const Xk = 1 === kk.beds ? ek("postMatch:potgBedBreakJoined") : ek("postMatch:potgBedBreaks", {
        count: String(kk.beds)
      });
      return ek("postMatch:potgKillsAndBeds", {
        kills: Ck,
        beds: Xk
      })
    }
    var xk = Ck(40356),
      ck = Ck(1402);
    let Ak = null;
    const yk = new Set;

    function Uk() {
      const kk = lk(),
        ek = function() {
          const [kk, ek] = (0, Xk.useState)(Ak);
          return (0, Xk.useEffect)((() => {
            const kk = () => {
              ek(Ak)
            };
            return yk.add(kk), kk(), () => {
              yk.delete(kk)
            }
          }), []), kk
        }(),
        Ck = (0, xk.j)(),
        Sk = (0, uk.e)(),
        {
          isUiHidden: Tk
        } = (0, Yk.r)(["isUiHidden"]);
      return null === kk || ek === kk.key || Ck || Sk || Tk ? null : kk
    }

    function Rk() {
      const kk = Uk(),
        ek = function() {
          const {
            isTouchScreen: kk,
            menuStack: ek
          } = (0, Yk.r)(["isTouchScreen", "menuStack"]);
          return !kk && (0, dk.e)(ek) && !(0, dk.k)(ek, Sk.q.SHOP) && !(0, dk.k)(ek, Sk.q.WORLD_CODE)
        }(),
        {
          crosshairGameView: Ck
        } = (0, Yk.r)(["crosshairGameView"]);
      return null === kk || !ek || Ck ? null : (0, ck.jsx)("div", {
        className: "MatchReplayMenuRow",
        children: (0, ck.jsx)(pk, {
          offer: kk,
          close: () => {
            ! function(kk) {
              Ak = kk;
              for (const ek of yk) ek()
            }(kk.key)
          }
        })
      })
    }

    function lk() {
      const kk = (0, Tk.i)("matchReplay");
      return null !== kk && (0, Kk.h)(kk.key) ? null : kk
    }

    function pk(kk) {
      let {
        offer: ek,
        close: Ck
      } = kk;
      const {
        t: Xk
      } = (0, Vk.D)();
      return (0, ck.jsxs)(wk.e, {
        level: 2,
        surface: "hud",
        className: "MatchReplayCard",
        children: [null !== ek.play && (0, ck.jsxs)("div", {
          className: "MatchReplayCardText",
          children: [(0, ck.jsx)("div", {
            className: "MatchReplayCardTitle SmallTextBold",
            children: Xk("postMatch:playOfTheGame", {
              name: ek.play.name
            })
          }), (0, ck.jsx)("div", {
            className: "MatchReplayCardPlay SmallTextLight",
            children: Pk(ek.play, Xk)
          })]
        }), (0, ck.jsxs)(ik.g, {
          className: "MatchReplayCardWatch",
          onClick: () => {
            var kk, Ck;
            (0, Kk.l)(ek.key, null !== (kk = null === (Ck = ek.play) || void 0 === Ck ? void 0 : Ck.playerEntityId) && void 0 !== kk ? kk : null).catch(Qk.d)
          },
          analyticsClick: {
            id: "post_match.watch_replay"
          },
          touchPressOn: "pointerup",
          children: [(0, ck.jsx)(Gk.c, {
            name: "play"
          }), " ", null !== ek.play ? Xk("postMatch:watch") : Xk("postMatch:watchMatch")]
        }), void 0 !== Ck && (0, ck.jsx)(ik.h, {
          className: "MatchReplayCardClose",
          onClick: Ck,
          touchPressOn: "pointerup"
        })]
      })
    }
  },
  40356: (kk, ek, Ck) => {
    Ck.d(ek, {
      d: () => Pk,
      f: () => xk,
      j: () => Gk,
      n: () => Yk,
      q: () => uk,
      s: () => Jk
    });
    var Xk = Ck(62),
      Sk = Ck(1631),
      Tk = Ck(21);
    let wk = !1;
    const ik = new Sk.d;

    function Gk() {
      const [kk, ek] = (0, Xk.useState)(wk);
      return (0, Xk.useEffect)((() => (ek(wk), ik.add(ek))), []), kk
    }
    const Vk = 800;

    function Yk(kk) {
      return Ak(kk + Vk)
    }
    const dk = 600;

    function uk(kk) {
      return Ak(kk + dk)
    }
    let Kk = 0,
      Qk = 0;

    function Jk(kk) {
      (0, Xk.useEffect)((() => {
        if (kk) return ck(Kk + 1, Qk), () => {
          ck(Kk - 1, Qk)
        }
      }), [kk])
    }

    function Pk(kk) {
      (0, Xk.useEffect)((() => {
        if (kk) return Tk.b.set({
          isChatFoldedByPostMatch: !0
        }), () => {
          Tk.b.set({
            isChatFoldedByPostMatch: !1
          })
        }
      }), [kk])
    }

    function xk(kk) {
      (0, Xk.useEffect)((() => {
        if (kk) return ck(Kk, Qk + 1), () => {
          ck(Kk, Qk - 1)
        }
      }), [kk])
    }

    function ck(kk, ek) {
      Kk = kk, Qk = ek, Tk.b.set({
        isUiHiddenByPostMatch: kk > 0
      });
      const Ck = kk + ek > 0;
      Ck !== wk && (wk = Ck, ik.forEach((kk => {
        kk(Ck)
      })))
    }

    function Ak(kk) {
      const [ek, Ck] = (0, Xk.useState)(null);
      return (0, Xk.useEffect)((() => {
        const ek = kk - performance.now();
        if (ek <= 0) return void Ck(kk);
        const Xk = window.setTimeout((() => {
          Ck(kk)
        }), ek);
        return () => {
          window.clearTimeout(Xk)
        }
      }), [kk]), ek === kk || performance.now() >= kk
    }
  },
  40350: (kk, ek, Ck) => {
    Ck.d(ek, {
      b: () => Tk,
      d: () => ik,
      f: () => wk
    });
    var Xk = Ck(1874),
      Sk = Ck(10969);
    const Tk = "Failed to load recording";

    function wk(kk, ek, Ck) {
      var Tk;
      console.error(ek), Xk.NotificationProvider.showAlertPopup({
        title: kk,
        subtitle: null !== (Tk = (0, Sk.o)(ek)) && void 0 !== Tk ? Tk : Ck,
        confirmText: "OK"
      })
    }

    function ik(kk) {
      wk(Tk, kk, Sk.d.cantOpen.text)
    }
  },
  40345: (kk, ek, Ck) => {
    Ck.d(ek, {
      e: () => Tk
    });
    var Xk = Ck(2816),
      Sk = Ck(7246);

    function Tk() {
      const kk = (0, Sk.o)(),
        ek = (0, Xk.h)("replay", (kk => null !== kk));
      return kk || ek
    }
  },
  43108: (kk, ek, Ck) => {
    Ck.d(ek, {
      b: () => wk
    });
    var Xk = Ck(62),
      Sk = Ck(13626),
      Tk = Ck(2816);

    function wk(kk) {
      (0, Tk.c)("shotDamageToShow", kk);
      const ek = (0, Xk.useRef)(kk);
      (0, Xk.useLayoutEffect)((() => {
        ek.current = kk
      })), (0, Xk.useEffect)((() => (0, Sk.o)((() => {
        ek.current()
      }))), [])
    }
  },
  43068: (kk, ek, Ck) => {
    Ck.d(ek, {
      d: () => Gk
    });
    var Xk = Ck(132),
      Sk = Ck(21),
      Tk = Ck(2816),
      wk = Ck(1797),
      ik = Ck(2079);

    function Gk() {
      const kk = (0, ik.useNavigatePreserveSearch)(),
        {
          gameNameWithVariation: ek,
          review: Ck
        } = (0, Tk.i)("connectedGame");
      return () => {
        Ck ? (0, ik.navigateToHomePage)() : (0, wk.ob)((() => {
          (0, Sk.n)("inGameReplay"), kk((0, Xk.d)(ek))
        }), "video_start")
      }
    }
  },
  13799: (kk, ek, Ck) => {
    Ck.d(ek, {
      e: () => Gk
    });
    var Xk = Ck(21),
      Sk = Ck(3187),
      Tk = Ck(1874),
      wk = Ck(1935),
      ik = Ck(7372);
    const Gk = async () => {
      if ((0, wk.m)()) {
        if (!0 !== await Tk.NotificationProvider.showPromptPopup({
            title: "controller:menusLeaveGameTitle",
            confirmText: "controller:menusLeaveGameLeave",
            cancelText: "controller:menusLeaveGameStay",
            tone: "destructive"
          }).getResult() || "inGame" !== Xk.b.get("gameState")) return
      }
      const kk = await (0, ik.c)();
      "stay" !== kk && "inGame" === Xk.b.get("gameState") && ("save" === kk && (0, ik.g)(), (0, Sk.f)())
    }
  },
  66213: (kk, ek, Ck) => {
    Ck.d(ek, {
      d: () => CC
    });
    var Xk = Ck(62);
    const Sk = "bedwarsLobby";
    var Tk = Ck(4791),
      wk = Ck(66218),
      ik = Ck(1363),
      Gk = Ck.n(ik),
      Vk = Ck(447),
      Yk = Ck(745),
      dk = Ck(413),
      uk = Ck(1369),
      Kk = Ck(13799),
      Qk = Ck(2816),
      Jk = Ck(1917),
      Pk = Ck(2721),
      xk = Ck(2007),
      ck = Ck(1510),
      Ak = Ck(66230),
      yk = Ck(66235),
      Uk = Ck(2921),
      Rk = Ck(43072),
      lk = Ck(66239),
      pk = Ck(40149),
      nk = Ck(1402);
    const fk = "bedwarsOverlays:",
      Zk = {
        void: `${fk}diedVoid`,
        fall: `${fk}diedFall`,
        mob: `${fk}diedMob`,
        other: "respawnPage:youDied"
      };

    function ak(kk, ek) {
      return kk(Zk["player" === ek ? "other" : ek])
    }

    function qk(kk, ek) {
      const [, Ck, Xk, Sk, Tk] = ek;
      return "spectated" === Ck ? "" === Sk ? kk(`${fk}matchOver`) : kk(`${fk}teamWins`, {
        team: (0, pk.j)(kk, Sk)
      }) : "win" === Ck ? kk(`${fk}victory`) : 0 === Xk || Tk.length <= 2 ? kk(`${fk}defeat`) : kk(`${fk}placeTitle`, {
        place: String(Xk)
      })
    }

    function bk(kk) {
      var ek;
      const Ck = null === (ek = (0, lk.e)(kk, "hud").wire) || void 0 === ek ? void 0 : ek[0],
        {
          wire: Xk,
          lobbyAt: Sk
        } = (0, lk.e)(kk, "roundEnd"),
        Tk = (0, Rk.g)(Sk) > 0;
      return "ended" === Ck && "roundEnd" === Xk[0] && "spectated" !== Xk[1] && Tk ? Xk : null
    }

    function rk(kk) {
      let {
        result: ek
      } = kk;
      const {
        t: Ck
      } = (0, ck.D)(), Xk = ek[3];
      return (0, nk.jsxs)("div", {
        className: Gk()("BedwarsResultHeading", {
          Won: "win" === ek[1]
        }),
        children: [(0, nk.jsx)("div", {
          className: "BedwarsResultHeadingTitle FullyFancyText",
          children: qk(Ck, ek)
        }), "" !== Xk && (0, nk.jsx)("div", {
          className: "BedwarsResultHeadingWinner SmallTextBold",
          style: (0, pk.n)(Xk),
          children: Ck(`${fk}teamWins`, {
            team: (0, pk.j)(Ck, Xk)
          })
        })]
      })
    }

    function Mk(kk) {
      let {
        team: ek,
        gone: Ck = !1
      } = kk;
      return (0, nk.jsx)("span", {
        className: Gk()("BedwarsBedIcon", {
          Gone: Ck
        }),
        children: (0, nk.jsx)(Uk.d, {
          itemName: (0, pk.g)(ek),
          amount: 0
        })
      })
    }

    function jk(kk) {
      var ek;
      let {
        store: Ck,
        titleKey: Xk
      } = kk;
      const {
        t: Sk
      } = (0, ck.D)(), wk = (0, lk.e)(Ck, "leaderboard"), ik = (0, lk.e)(Ck, "spectators"), Yk = (0, yk.q)(), [, dk = "", Qk = "", Pk = "", , Uk = []] = null !== (ek = (0, lk.e)(Ck, "hud").wire) && void 0 !== ek ? ek : [], Rk = Uk.filter((kk => kk[3] > 0)), Zk = (0, pk.G)(Rk, Pk);
      return (0, nk.jsx)(Ak.k, {
        titleId: "bedwarsBoardTitle",
        title: Sk(`${fk}${Xk}`),
        className: Gk()("BedwarsBoard", {
          BedwarsBoardCols3: zk(Uk.length)
        }),
        leading: (0, nk.jsxs)(xk.S, {
          className: "BedwarsBoardLeave",
          onClick: () => {
            (0, Kk.e)()
          },
          children: [(0, nk.jsx)(Jk.c, {
            name: "arrow-left"
          }), " ", Sk(`${fk}leave`)]
        }),
        meta: (0, nk.jsxs)(nk.Fragment, {
          children: [dk && (0, nk.jsx)("span", {
            children: dk
          }), Qk && (0, nk.jsx)("span", {
            className: "BedwarsBoardMutation",
            children: Qk
          })]
        }),
        footer: (0, nk.jsxs)(nk.Fragment, {
          children: [(0, nk.jsx)("span", {
            className: "BedwarsBoardWatching",
            children: ik.length > 0 && (0, nk.jsxs)(nk.Fragment, {
              children: [(0, nk.jsx)(Jk.c, {
                name: "eye"
              }), " ", Sk(`${fk}watching`, {
                count: ik.length
              }), " ", (0, nk.jsx)("span", {
                className: "BedwarsBoardWatchingNames",
                children: ik.map(Yk).join(", ")
              })]
            })
          }), (0, nk.jsx)(xk.d, {
            onClick: () => {
              (0, Tk.m)(), uk.g.openPage(Vk.q.LOBBY_LEADERBOARD)
            },
            children: Sk(`${fk}lobbyAndPlayers`)
          })]
        }),
        children: Zk.map((kk => (0, nk.jsx)(Lk, {
          team: kk,
          mine: kk[0] === Pk,
          rows: wk.filter((ek => ek[2] === kk[0]))
        }, kk[0])))
      })
    }

    function Lk(kk) {
      let {
        team: [ek, Ck, Xk, , Sk],
        mine: Tk,
        rows: wk
      } = kk;
      const {
        t: ik
      } = (0, ck.D)(), Vk = (0, yk.q)(), Yk = (0, yk.j)(), dk = (0, Qk.i)("lobbyLeaderboardRows"), uk = (0, Qk.i)("players"), Kk = [{
        key: "name",
        header: (0, nk.jsxs)("span", {
          className: "MatchBoardTeam",
          children: [(0, nk.jsxs)("span", {
            className: "BedwarsBoardTeamName",
            children: [(0, nk.jsx)(Mk, {
              team: ek,
              gone: "gone" === Ck
            }), (0, pk.j)(ik, ek), Tk && (0, nk.jsxs)("span", {
              className: "MatchBoardYou",
              children: [" \xb7 ", ik(`${fk}you`)]
            })]
          }), (0, nk.jsxs)("span", {
            className: "BedwarsBoardBed",
            children: ["gone" !== Ck && (0, nk.jsxs)(nk.Fragment, {
              children: [(0, nk.jsx)(Jk.c, {
                name: "check"
              }), " ", ik(`${fk}bed`)]
            }), "gone" === Ck && !Sk && ik(`${fk}alive`, {
              players: String(Xk)
            }), "gone" === Ck && Sk && ik(`${fk}out`)]
          })]
        })
      }, {
        key: "kills",
        header: (0, nk.jsx)("abbr", {
          title: ik(`${fk}kills`),
          children: ik(`${fk}killsShort`)
        })
      }, {
        key: "finalKills",
        header: (0, nk.jsx)("abbr", {
          title: ik(`${fk}finalKills`),
          children: ik(`${fk}finalKillsShort`)
        })
      }, {
        key: "beds",
        header: (0, nk.jsx)("abbr", {
          title: ik(`${fk}bedsBroken`),
          children: ik(`${fk}bedsShort`)
        })
      }];
      return (0, nk.jsx)(Ak.g, {
        card: !0,
        className: Gk()("BedwarsBoardCard", {
          Mine: Tk
        }),
        columns: Kk,
        teamStyle: (0, pk.n)(ek),
        rows: wk,
        getRowKey: kk => kk[0],
        renderRow: kk => {
          let [ek, Ck, , Xk, Sk, Tk, wk] = kk;
          return (0, nk.jsx)(Ak.c, {
            playerId: ek,
            name: hk(uk.byId[ek], Vk(Ck)),
            mine: ek === Yk,
            dead: "alive" !== wk,
            note: Dk(dk[ek]),
            values: [Xk, Sk, Tk]
          })
        }
      })
    }

    function zk(kk) {
      return 3 === kk || 5 === kk || 6 === kk
    }

    function hk(kk, ek) {
      var Ck;
      if ((null === kk || void 0 === kk ? void 0 : kk.name) !== ek) return ek;
      const Xk = null === (Ck = kk.cosmetics) || void 0 === Ck ? void 0 : Ck.nameColour;
      return (0, nk.jsx)(Pk.c, {
        text: (0, Yk.r)(kk.ranks, ek, Xk === dk.d ? void 0 : Xk)
      })
    }

    function Dk(kk) {
      var ek, Ck;
      const Xk = null === kk || void 0 === kk || null === (ek = kk.values) || void 0 === ek ? void 0 : ek.rank,
        Sk = null === kk || void 0 === kk || null === (Ck = kk.values) || void 0 === Ck ? void 0 : Ck.mmrDisplay;
      return void 0 === Xk || void 0 === Sk ? null : (0, nk.jsxs)(nk.Fragment, {
        children: [(0, nk.jsx)(Pk.c, {
          text: Xk
        }), " \xb7 ", (0, nk.jsx)(Pk.c, {
          text: Sk
        })]
      })
    }
    var Ek = Ck(66247);
    const sk = ["bedDestroyed", "teamEliminated", "upgrade", "alarm", "death"];

    function Ik(kk) {
      return `bedwars:${kk}`
    }
    class tk extends lk.d {
      constructor() {
        super(Ik, {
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
      Rd(kk, ek) {
        switch (kk) {
          case "bedwarsHud":
            return this.receiveHud(ek), !0;
          case Sk: {
            const kk = ek;
            return this.set("lobby", {
              wire: kk,
              startsAt: "lobby" === kk[0] ? (0, Ek.e)(kk[2], this.get("lobby").startsAt) : 0
            }), !0
          }
          case "bedwarsRoundEnd": {
            const kk = ek;
            return this.set("roundEnd", {
              wire: kk,
              lobbyAt: "roundEnd" === kk[0] ? performance.now() + kk[9] : 0
            }), !0
          }
          case "bedwarsLeaderboard": {
            const [kk, Ck] = ek;
            return this.set("leaderboard", kk), this.set("spectators", Ck), !0
          }
          case "bedwarsEvent":
            return this.receiveEvent(ek), !0;
          default:
            return !1
        }
      }
      receiveHud(kk) {
        var ek, Ck;
        const Xk = this.get("hud"),
          Sk = (null === (ek = Xk.wire) || void 0 === ek ? void 0 : ek[0]) === kk[0];
        if (Xk.wire && !Sk && "lobby" === kk[0]) {
          for (const kk of sk) this.set(kk, null);
          this.set("eliminations", [])
        }
        const Tk = new Map(Sk && Xk.wire ? Xk.wire[6].map(((kk, ek) => {
            let [Ck] = kk;
            return [Ck, Xk.scheduleAt[ek]]
          })) : []),
          [wk, ik] = kk[7],
          Gk = kk[8],
          Vk = Sk ? null === (Ck = Xk.wire) || void 0 === Ck ? void 0 : Ck[8] : null,
          Yk = null !== Gk && (null === Vk || void 0 === Vk ? void 0 : Vk[0]) === Gk[0] && Vk[1] === Gk[1];
        this.set("hud", {
          wire: kk,
          scheduleAt: kk[6].map((kk => {
            var ek;
            let [Ck, Xk] = kk;
            return (0, Ek.e)(Xk, null !== (ek = Tk.get(Ck)) && void 0 !== ek ? ek : 0)
          })),
          shrinkAt: "scheduled" === wk ? (0, Ek.e)(ik, Xk.shrinkAt) : 0,
          matchEventAt: null === Gk ? 0 : (0, Ek.e)(Gk[2], Yk ? Xk.matchEventAt : 0)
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
            const ek = this.entry(kk);
            this.set("teamEliminated", ek), this.set("eliminations", [...this.get("eliminations"), ek]);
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
    var Wk = Ck(66256),
      Hk = Ck(66259),
      vk = Ck(66284);

    function mk(kk) {
      let {
        store: ek,
        votes: Ck,
        mode: Xk
      } = kk;
      const Sk = (0, lk.e)(ek, "lobby");
      if ("lobby" !== Sk.wire[0]) return null;
      const Tk = Sk.wire;
      return (0, nk.jsx)(Wk.c, {
        status: (0, nk.jsx)(Ok, {
          wire: Tk,
          startsAt: Sk.startsAt
        }),
        cards: Tk[7].length > 0 && (0, nk.jsx)(vk.e, {
          maps: Tk[7],
          myVoteWeight: Tk[8],
          mapAdd: Tk[9],
          votes: Ck,
          imageDir: Xk.mapImageDir,
          className: "BedwarsVoteStrip",
          mutationLabel: kk => "" === kk ? null : kk
        })
      })
    }
    const Ok = (0, Xk.memo)((function(kk) {
      let {
        wire: ek,
        startsAt: Ck
      } = kk;
      const [, Xk, , Sk, Tk, wk, ik] = ek, {
        t: Gk
      } = (0, ck.D)();
      return (0, nk.jsxs)(Hk.g, {
        waiting: "waiting" === Xk,
        startsAt: Ck,
        children: [wk.length > 0 && (0, nk.jsxs)("span", {
          className: "BedwarsLobbyTeams",
          children: [(0, nk.jsx)("span", {
            className: "BedwarsLobbyPads",
            children: wk.map((kk => {
              let [ek, Ck, Xk] = kk;
              return (0, nk.jsx)(Hk.e, {
                className: "BedwarsLobbyPad",
                label: ik === ek ? (0, pk.j)(Gk, ek) : void 0,
                title: (0, pk.j)(Gk, ek),
                count: Ck,
                cap: Xk,
                mine: ik === ek,
                style: (0, pk.n)(ek)
              }, ek)
            }))
          }), (0, nk.jsx)(Hk.k, {
            onPad: "" !== ik
          })]
        }), 0 === wk.length && (0, nk.jsx)(Hk.f, {
          count: Sk,
          max: Tk
        })]
      })
    }));
    var gk = Ck(1994),
      Nk = Ck(42994),
      Bk = Ck(21),
      Fk = Ck(2901),
      ke = Ck(1579),
      ee = Ck(7323),
      Ce = Ck(1411),
      Xe = Ck(1168),
      Se = Ck(66293),
      oe = Ck(66266);
    const Te = "--bedwarsStatusEnd",
      we = "data-bedwars-beside";
    var ie = Ck(66301);

    function Ge(kk) {
      let {
        moments: ek
      } = kk;
      const {
        t: Ck
      } = (0, ck.D)(), {
        isTouchScreen: Xk
      } = (0, Bk.r)(["isTouchScreen"]), {
        bedLost: Sk,
        stamp: Tk
      } = ek;
      return (0, nk.jsxs)(nk.Fragment, {
        children: [null !== Sk && (0, nk.jsx)("div", {
          className: "BedwarsBedLostEdge"
        }, Sk), null !== Tk && (0, nk.jsx)(ie.d, {
          place: Xk ? "BelowCrosshair" : "OverHotbar",
          children: (0, nk.jsxs)("div", {
            className: "BedwarsFinalKillStamp",
            children: [(0, nk.jsxs)(ke.e, {
              as: "b",
              level: 3,
              className: "BedwarsFinalKillLabel SmallTextBold",
              children: [(0, nk.jsx)(Jk.c, {
                name: "skull"
              }), Ck(`${pk.e}finalKill`)]
            }), (0, nk.jsx)("span", {
              className: "SmallTextBold",
              children: Tk.victimName
            })]
          }, Tk.id)
        })]
      })
    }

    function Ve(kk) {
      let {
        myTeam: ek
      } = kk;
      const {
        t: Ck
      } = (0, ck.D)();
      return (0, nk.jsxs)("div", {
        className: "BedwarsBedLostBanner",
        children: [(0, nk.jsxs)("div", {
          className: "BedwarsBedLostTitle FullyFancyText",
          children: [(0, nk.jsx)("span", {
            className: "BedwarsBedLostItem",
            children: (0, nk.jsx)(Uk.d, {
              itemName: (0, pk.g)(ek),
              amount: 0
            })
          }), Ck(`${pk.e}yourBedDestroyed`)]
        }), (0, nk.jsx)("div", {
          className: "BedwarsBedLostSub SmallTextBold",
          children: Ck(`${pk.e}noMoreRespawns`)
        })]
      })
    }

    function Ye(kk) {
      var ek;
      let {
        hud: Ck,
        wire: Sk,
        moments: Tk,
        matchEvents: wk,
        onToastsUnder: ik
      } = kk;
      const [Vk, Yk] = (0, Xk.useState)(null), [dk, uk] = (0, Xk.useState)(null), {
        top: Kk
      } = (0, ee.O)(dk, Vk), {
        isTouchScreen: Qk
      } = (0, Bk.r)(["isTouchScreen"]), Jk = (0, Xe.m)(Ce.l) && Qk, [, , , Pk, , xk, ck, Ak, yk] = Sk, Uk = (0, Xe.m)(Ce.q) && Qk && 2 === xk.length;
      (0, Se.b)(dk, Uk ? null : Kk),
      function(kk, ek) {
        const Ck = null !== kk;
        (0, Xk.useLayoutEffect)((() => Ck ? (0, Nk.v)() : void 0), [Ck]), (0, Xk.useLayoutEffect)((() => {
          if (!kk) return;
          const ek = [...kk.querySelectorAll(".BedwarsTeamStrip, .BedwarsPhaseRow")];
          let Ck = 0;
          const Xk = () => {
              Ck = Math.max(Ck, ...ek.map((kk => Math.ceil(kk.getBoundingClientRect().right)))), document.body.style.setProperty(Te, `${Ck}px`)
            },
            Sk = () => {
              Ck = 0, Xk()
            };
          document.body.toggleAttribute(we, !0), Xk();
          const Tk = new ResizeObserver(Xk);
          for (const kk of ek) Tk.observe(kk);
          return window.addEventListener("resize", Sk), () => {
            Tk.disconnect(), window.removeEventListener("resize", Sk), document.body.toggleAttribute(we, !1), document.body.style.removeProperty(Te)
          }
        }), [kk, ek])
      }(Uk ? dk : null, null === (ek = ck[0]) || void 0 === ek ? void 0 : ek[0]), (0, oe.d)(dk, Kk, ik);
      const Rk = null !== Tk.toast && (0, nk.jsx)(Pe, {
          toast: Tk.toast
        }, `toast-${Tk.toast.id}`),
        lk = "scheduled" === Ak[0] && (0 === ck.length || Ck.shrinkAt < Ck.scheduleAt[0]);
      return (0, nk.jsxs)("div", {
        ref: Yk,
        className: "BedwarsTopHud",
        style: null === Kk ? void 0 : {
          top: Kk
        },
        children: [(0, nk.jsxs)("div", {
          ref: uk,
          className: Gk()("BedwarsTopStatus", {
            Beside: Uk
          }),
          children: [(0, nk.jsx)("div", {
            className: "BedwarsTeamStrip",
            children: (0, pk.G)(xk, Pk).map((kk => (0, nk.jsx)(de, {
              team: kk,
              mine: kk[0] === Pk,
              flashing: Tk.flashes.has(kk[0])
            }, kk[0])))
          }), (0, nk.jsxs)("div", {
            className: Gk()("BedwarsPhaseRow", {
              Events: wk
            }),
            children: [ck.length > 0 && !lk && (0, nk.jsx)(ue, {
              phase: ck[0][0],
              endsAt: Ck.scheduleAt[0]
            }), "collapsing" === Ak[0] && (0, nk.jsx)(Qe, {
              endsAt: 0
            }), lk && (0, nk.jsx)(Qe, {
              endsAt: Ck.shrinkAt
            }), null !== yk && (0, nk.jsx)(Ke, {
              matchEvent: yk,
              endsAt: Ck.matchEventAt
            })]
          }), Jk && (0, nk.jsxs)("div", {
            className: "BedwarsToastSlot",
            children: [(0, nk.jsx)(Pe, {
              toast: Je,
              sizer: !0
            }), Rk]
          })]
        }), null !== Tk.bedLost && (0, nk.jsx)(Ve, {
          myTeam: Pk
        }, `bed-${Tk.bedLost}`), !Jk && Rk]
      })
    }

    function de(kk) {
      let {
        team: ek,
        mine: Ck,
        flashing: Xk
      } = kk;
      const {
        t: Sk
      } = (0, ck.D)(), {
        isTouchScreen: Tk
      } = (0, Bk.r)(["isTouchScreen"]), [wk, ik, Vk, Yk, dk] = ek, uk = "gone" !== ik;
      return (0, nk.jsxs)(ke.e, {
        level: 3,
        className: Gk()("BedwarsTeamChip", {
          Mine: Ck,
          Out: dk,
          NoBed: !uk && !dk,
          Flash: Xk
        }),
        style: (0, pk.n)(wk),
        children: [dk && (0, nk.jsx)(Jk.c, {
          name: "xmark",
          className: "BedwarsTeamChipX"
        }), !dk && uk && (0, nk.jsx)("span", {
          className: "BedwarsTeamChipBed",
          children: (0, nk.jsx)(Uk.d, {
            itemName: (0, pk.g)(wk),
            amount: 0
          })
        }), !dk && !uk && (0, nk.jsx)("span", {
          className: "BedwarsTeamChipCount",
          children: Vk
        }), !dk && Yk > 1 && (0, nk.jsx)("span", {
          className: "BedwarsTeamChipPips",
          children: Array.from({
            length: Yk
          }, ((kk, ek) => (0, nk.jsx)("i", {
            className: Gk()({
              On: ek < Vk
            })
          }, ek)))
        }), Ck && !Tk && (0, nk.jsx)("span", {
          className: "BedwarsYouTag",
          children: Sk(`${pk.e}you`)
        })]
      })
    }

    function ue(kk) {
      let {
        phase: ek,
        endsAt: Ck
      } = kk;
      const {
        t: Xk
      } = (0, ck.D)(), Sk = (0, Rk.g)(Ck), Tk = (0, pk.A)(ek);
      return (0, nk.jsxs)(ke.e, {
        level: 3,
        surface: "hud",
        className: Gk()("BedwarsPhaseChip SmallTextBold", {
          Red: "bedsGone" === ek,
          Pulse: Sk <= 10
        }),
        children: [null !== Tk && (0, nk.jsx)("span", {
          className: "BedwarsPhaseItem",
          children: (0, nk.jsx)(Uk.d, {
            itemName: Tk,
            amount: 0
          })
        }), null === Tk && (0, nk.jsx)(Jk.c, {
          name: (0, pk.w)(ek),
          className: "BedwarsPhaseIcon"
        }), (0, nk.jsx)("span", {
          children: (0, pk.i)(Xk, ek)
        }), (0, nk.jsx)("b", {
          children: (0, Rk.c)(Sk)
        })]
      })
    }

    function Ke(kk) {
      let {
        matchEvent: ek,
        endsAt: Ck
      } = kk;
      const {
        t: Xk
      } = (0, ck.D)(), Sk = (0, Rk.g)(Ck), [Tk, wk, , ik, Vk] = ek, Yk = Xk(`${pk.e}matchEvent_${Tk}`), dk = "running" === wk;
      return (0, nk.jsxs)(ke.e, {
        level: 3,
        surface: "hud",
        className: Gk()("BedwarsPhaseChip BedwarsEventChip SmallTextBold", {
          Pulse: !dk && Sk <= 10
        }),
        style: {
          "--event": Vk
        },
        children: [(0, nk.jsx)("span", {
          className: "BedwarsEventIcon",
          children: (0, nk.jsx)(Fk.e, {
            icon: ik,
            style: {
              color: Vk,
              fontSize: "1em"
            }
          })
        }), !dk && (0, nk.jsx)("span", {
          children: Xk(`${pk.e}matchEventIn`, {
            name: Yk
          })
        }), dk && (0, nk.jsxs)(nk.Fragment, {
          children: [(0, nk.jsx)("span", {
            className: "BedwarsEventName",
            children: Yk
          }), (0, nk.jsx)(Jk.c, {
            name: "shield-halved",
            className: "BedwarsEventSafeIcon"
          }), (0, nk.jsx)("span", {
            className: "BedwarsEventSafe",
            children: Xk(`${pk.e}bedsSafe`)
          })]
        }), (0, nk.jsx)("b", {
          children: (0, Rk.c)(Sk)
        })]
      })
    }

    function Qe(kk) {
      let {
        endsAt: ek
      } = kk;
      const {
        t: Ck
      } = (0, ck.D)(), Xk = (0, Rk.g)(ek);
      return (0, nk.jsxs)(ke.e, {
        level: 3,
        surface: "hud",
        className: Gk()("BedwarsPhaseChip Red SmallTextBold", {
          Pulse: 0 !== ek && Xk <= 10
        }),
        children: [(0, nk.jsx)(Jk.c, {
          name: "triangle-exclamation",
          className: "BedwarsPhaseIcon"
        }), (0, nk.jsx)("span", {
          children: Ck(0 === ek ? `${pk.e}arenaCollapsing` : `${pk.e}arenaCollapse`)
        }), 0 !== ek && (0, nk.jsx)("b", {
          children: (0, Rk.c)(Xk)
        })]
      })
    }
    const Je = {
      id: 0,
      at: 0,
      accent: {
        tone: "Red"
      },
      iconItem: (0, pk.g)("Red"),
      title: "\xa0",
      sub: ""
    };

    function Pe(kk) {
      let {
        toast: ek,
        sizer: Ck = !1
      } = kk;
      const {
        accent: Xk,
        iconItem: Sk,
        icon: Tk = "arrow-up",
        title: wk,
        sub: ik
      } = ek, Vk = "team" in Xk ? Xk.team : null;
      return (0, nk.jsxs)(ke.e, {
        level: 3,
        surface: "hud",
        className: Gk()("BedwarsToast SmallTextBold", "tone" in Xk ? Xk.tone : "Team", {
          BedwarsToastSizer: Ck
        }),
        style: null === Vk ? void 0 : (0, pk.n)(Vk),
        "aria-hidden": Ck || void 0,
        children: [null !== Sk && (0, nk.jsx)("span", {
          className: "BedwarsToastItem",
          children: (0, nk.jsx)(Uk.d, {
            itemName: Sk,
            amount: 0
          })
        }), null === Sk && (0, nk.jsx)(Jk.c, {
          name: Tk,
          className: "BedwarsToastIcon"
        }), (0, nk.jsx)("span", {
          className: "BedwarsToastTitle",
          children: wk
        }), "" !== ik && (0, nk.jsx)("span", {
          className: "BedwarsToastSub",
          children: ik
        })]
      })
    }
    var xe = Ck(1386),
      ce = Ck(4762),
      Ae = Ck(43062),
      ye = Ck(66306);
    const Ue = "BedwarsWalletAboveBars";
    let Re = 1;

    function le() {
      const kk = (0, ce.i)("currencyAmounts");
      return kk ? (0, nk.jsx)(Ae.f, {
        placement: "statBars",
        children: (0, nk.jsx)(pe, {
          currencies: kk
        })
      }) : null
    }

    function pe(kk) {
      let {
        currencies: ek
      } = kk;
      const [Ck, Sk] = (0, Xk.useState)(null), [Tk, wk] = (0, Xk.useState)(null), ik = function(kk, ek) {
        const [Ck, Sk] = (0, Xk.useState)(!1);
        return (0, Xk.useLayoutEffect)((() => {
          const Ck = null === kk || void 0 === kk ? void 0 : kk.closest(".BottomScreenStatBarList");
          if (!kk || !ek || !Ck) return;
          const Xk = () => {
            const Xk = Ck.getBoundingClientRect(),
              Tk = Ck.querySelector(".BottomScreenStatBarWrapper"),
              wk = Xk.left + ek.getBoundingClientRect().width,
              ik = Tk ? Tk.getBoundingClientRect().left - 8 : Xk.right;
            Sk(ik - wk < kk.scrollWidth)
          };
          Xk();
          const Tk = new ResizeObserver(Xk);
          Tk.observe(Ck), Tk.observe(kk), Tk.observe(ek);
          const wk = new MutationObserver(Xk);
          return wk.observe(Ck, {
            childList: !0
          }), () => {
            Tk.disconnect(), wk.disconnect()
          }
        }), [kk, ek]), (0, Xk.useEffect)((() => (document.body.classList.toggle(Ue, Ck), () => {
          document.body.classList.remove(Ue)
        })), [Ck]), Ck
      }(Ck, Tk), Yk = function(kk) {
        const ek = (0, Qk.h)("inventory", pk.r),
          Ck = (0, Xk.useRef)(!1);
        null === ek ? Ck.current = !1 : !Ck.current && (0, pk.t)(kk, ek) && (Ck.current = !0);
        const Sk = Ck.current ? ek : null;
        return (0, Xk.useMemo)((() => (0, pk.J)(kk, Sk)), [kk, Sk])
      }(ek), dk = function(kk) {
        var ek, Ck;
        const Sk = (0, xe.k)((0, uk.m)(), Vk.q.SHOP),
          [Tk, wk] = (0, Xk.useState)([]),
          ik = (0, Xk.useRef)({}),
          Gk = (0, Xk.useRef)({}),
          Yk = (0, Xk.useRef)(0);
        (0, Xk.useEffect)((() => {
          let ek = !1;
          for (const Xk of pk.b) {
            const Tk = kk[Xk],
              wk = ik.current[Xk];
            var Ck;
            if (ik.current[Xk] = Tk, void 0 !== wk && Tk > wk && !Sk) Gk.current[Xk] = (null !== (Ck = Gk.current[Xk]) && void 0 !== Ck ? Ck : 0) + Tk - wk, ek = !0
          }
          ek && (window.clearTimeout(Yk.current), Yk.current = window.setTimeout((() => {
            const kk = performance.now(),
              ek = pk.b.flatMap((ek => {
                var Ck;
                const Xk = null !== (Ck = Gk.current[ek]) && void 0 !== Ck ? Ck : 0;
                return Xk > 0 ? [{
                  id: Re++,
                  currency: ek,
                  amount: Xk,
                  until: kk + 1200
                }] : []
              }));
            Gk.current = {}, wk((Ck => [...Ck.filter((ek => {
              let {
                until: Ck
              } = ek;
              return Ck > kk
            })), ...ek]))
          }), 600))
        }), [kk, Sk]), (0, Xk.useEffect)((() => () => {
          window.clearTimeout(Yk.current)
        }), []);
        const dk = performance.now(),
          Kk = Tk.filter((kk => {
            let {
              until: ek
            } = kk;
            return ek > dk
          }));
        return (0, ye.e)(null !== (ek = null === (Ck = Kk[0]) || void 0 === Ck ? void 0 : Ck.until) && void 0 !== ek ? ek : 0), Kk
      }((0, Xk.useMemo)((() => (0, pk.J)(ek, null)), [ek]));
      return (0, nk.jsxs)(nk.Fragment, {
        children: [(0, nk.jsx)("span", {
          ref: wk,
          className: "BedwarsWalletReach"
        }), (0, nk.jsx)("div", {
          ref: Sk,
          className: Gk()("BedwarsWallet", {
            AboveBars: ik
          }),
          children: pk.b.map((kk => {
            const ek = Yk[kk];
            return (0, nk.jsxs)(ke.e, {
              level: 3,
              surface: "hud",
              className: Gk()("BedwarsWalletChip", {
                Zero: 0 === ek
              }),
              children: [(0, nk.jsx)("span", {
                className: "BedwarsWalletIcon",
                children: (0, nk.jsx)(Uk.d, {
                  itemName: kk,
                  amount: 0
                })
              }), (0, nk.jsx)("span", {
                className: "BedwarsWalletAmount SmallTextBold",
                children: ek
              }), dk.filter((ek => ek.currency === kk)).map((kk => (0, nk.jsx)("span", {
                className: "BedwarsWalletFloater SmallTextBold",
                children: `+${kk.amount}`
              }, kk.id)))]
            }, kk)
          }))
        })]
      })
    }
    var ne = Ck(43108),
      fe = Ck(66314);
    const Ze = {
      shown: null,
      waiting: []
    };

    function ae(kk) {
      if (kk.length <= 4) return kk;
      const ek = kk.reduce(((kk, ek) => ek.at < kk.at ? ek : kk));
      return kk.filter((kk => kk !== ek))
    }
    let qe = 1;

    function be(kk, ek) {
      var Ck, Sk;
      const {
        t: Tk
      } = (0, ck.D)(), wk = (0, yk.q)(), ik = (0, yk.j)(), [Gk, Vk] = (0, Xk.useState)(Ze), Yk = (0, Xk.useRef)(0), dk = (0, Xk.useRef)(0);
      (0, Xk.useEffect)((() => {
        if (ek) return () => {
          dk.current = performance.now()
        }
      }), [ek]);
      const [, uk] = (0, Xk.useReducer)((kk => kk + 1), 0), [Kk, Jk] = (0, Xk.useState)(new Map), [Pk, xk] = (0, Xk.useState)(null), [Ak, Uk] = (0, Xk.useState)(null), Rk = (0, Xk.useRef)(null);
      Rk.current ??= re(kk.get("hud"));
      const lk = kk => {
        const ek = performance.now();
        Vk((Ck => function(kk, ek) {
          return {
            ...kk,
            waiting: ae([...kk.waiting, ek])
          }
        }(Ck, {
          ...kk,
          id: qe++,
          at: ek
        })))
      };
      (0, ne.b)((() => {
        const kk = performance.now(),
          ek = Yk.current <= kk;
        Yk.current = kk + 4e3, ek && uk()
      }));
      const nk = kk => {
          Jk((ek => new Map(ek).set(kk, performance.now() + 1600)))
        },
        Zk = (0, Xk.useRef)(null);
      (0, Qk.c)("localPlayerAliveSet", (ek => {
        var Ck;
        if (!ek) return void(Zk.current ??= performance.now());
        const Xk = kk.get("death"),
          Sk = Zk.current;
        if (Zk.current = null, null === Sk || !Xk || !(0, fe.d)(Xk.at, Sk)) return;
        const [, ik, Gk, dk, uk, Kk, , , Qk] = Xk.wire;
        if (Qk || "match" !== (null === (Ck = kk.get("hud").wire) || void 0 === Ck ? void 0 : Ck[0])) return;
        const Jk = "player" === ik && "" !== Gk,
          Pk = {
            id: qe++,
            at: performance.now(),
            accent: Jk ? {
              team: uk
            } : {
              tone: "Red"
            },
            iconItem: Jk && "" !== Kk ? Kk : null,
            icon: "skull",
            title: Jk ? Tk("respawnPage:killedBy", {
              name: wk(dk)
            }) : ak(Tk, ik),
            sub: Jk ? Kk : "" === dk ? "" : Tk(`${fk}lastHitBy`, {
              name: wk(dk)
            })
          };
        Yk.current = 0, Vk((kk => function(kk, ek) {
          return {
            shown: {
              toast: ek,
              until: ek.at + 3e3
            },
            waiting: kk.waiting
          }
        }(kk, Pk)))
      })), (0, gk.h)(Ik("bedDestroyed"), (kk => {
        if (!kk) return;
        const [, ek, Ck, , Xk, , Sk] = kk.wire;
        Sk ? xk({
          until: performance.now() + 2500,
          value: kk.seq
        }) : (nk(ek), "phase" !== Ck && lk({
          accent: {
            team: ek
          },
          iconItem: (0, pk.g)(ek),
          title: Tk(`${pk.e}bedDestroyed`, {
            team: (0, pk.j)(Tk, ek)
          }),
          sub: "" === Xk ? "" : Tk(`${pk.e}byPlayer`, {
            name: wk(Xk)
          })
        }))
      })), (0, gk.h)(Ik("teamEliminated"), (ek => {
        var Ck;
        const Xk = null === (Ck = kk.get("hud").wire) || void 0 === Ck ? void 0 : Ck[3];
        if (!ek || ek.wire[1] === Xk) return;
        const Sk = ek.wire[1];
        nk(Sk), lk({
          accent: {
            team: Sk
          },
          iconItem: (0, pk.g)(Sk),
          title: Tk(`${pk.e}teamEliminated`, {
            team: (0, pk.j)(Tk, Sk)
          }),
          sub: ""
        })
      })), (0, gk.h)(Ik("finalKills"), (kk => {
        const ek = kk.at(-1);
        ek && ek.wire[1] === ik && Uk({
          until: performance.now() + 1800,
          value: {
            id: ek.seq,
            victimName: wk(ek.wire[5])
          }
        })
      })), (0, gk.h)(Ik("upgrade"), (kk => {
        if (!kk) return;
        const [, ek, Ck, Xk, Sk] = kk.wire;
        if (ek === ik) return;
        const Gk = (0, pk.p)(Tk, Xk, Sk);
        lk({
          accent: {
            tone: "Cyan"
          },
          iconItem: null,
          title: "" === ek ? Tk(`${pk.e}upgradeFree`, {
            upgrade: Gk
          }) : Tk(`${pk.e}upgradeBought`, {
            name: wk(Ck),
            upgrade: Gk
          }),
          sub: ""
        })
      })), (0, gk.h)(Ik("hud"), (kk => {
        var ek;
        const Ck = re(kk),
          Xk = performance.now();
        if ("match" === (null === (ek = kk.wire) || void 0 === ek ? void 0 : ek[0]))
          for (const [wk, ik] of null !== (Sk = Rk.current) && void 0 !== Sk ? Sk : []) {
            var Sk;
            !Ck.has(wk) && ik <= Xk + 2e3 && lk({
              accent: {
                tone: "bedsGone" === wk ? "Red" : "Cyan"
              },
              iconItem: (0, pk.A)(wk),
              title: (0, pk.i)(Tk, wk),
              sub: Tk(`${pk.e}phaseReached_${wk}`)
            })
          }
        Rk.current = Ck
      }));
      const qk = performance.now(),
        bk = Yk.current > qk,
        rk = bk || ek,
        {
          shown: Mk
        } = Gk,
        jk = null !== Mk && Mk.until > qk;
      (0, Xk.useEffect)((() => {
        const kk = performance.now();
        Vk((Ck => function(kk, ek, Ck) {
          const {
            shown: Xk,
            waiting: Sk
          } = kk, Tk = null !== Xk && Xk.until > ek;
          if (Ck > ek) return Tk ? {
            shown: null,
            waiting: ae([Xk.toast, ...Sk])
          } : kk;
          if (Tk) return kk;
          const wk = Sk.filter((kk => {
            let {
              at: Xk
            } = kk;
            return ek - Math.max(Xk, Ck) < 15e3
          }));
          if (0 === wk.length) return null === Xk && 0 === Sk.length ? kk : Ze;
          const [ik, ...Gk] = wk;
          return {
            shown: {
              toast: ik,
              until: ek + (Gk.length > 0 ? 2e3 : 3e3)
            },
            waiting: Gk
          }
        }(Ck, kk, ek ? 1 / 0 : Math.max(Yk.current, dk.current))))
      }), [Gk, jk, bk, ek]);
      const Lk = new Map([...Kk].filter((kk => {
          let [, ek] = kk;
          return ek > qk
        }))),
        zk = [jk ? Mk.until : 0, ...Lk.values(), null !== (Ck = null === Pk || void 0 === Pk ? void 0 : Pk.until) && void 0 !== Ck ? Ck : 0, null !== (Sk = null === Ak || void 0 === Ak ? void 0 : Ak.until) && void 0 !== Sk ? Sk : 0, bk && Gk.waiting.length > 0 ? Yk.current : 0].filter((kk => kk > qk));
      return (0, ye.e)(zk.length > 0 ? Math.min(...zk) : 0), {
        toast: jk && !rk ? Mk.toast : null,
        flashes: Lk,
        bedLost: Pk && Pk.until > qk ? Pk.value : null,
        stamp: Ak && Ak.until > qk ? Ak.value : null
      }
    }

    function re(kk) {
      var ek, Ck;
      return new Map((null !== (ek = null === (Ck = kk.wire) || void 0 === Ck ? void 0 : Ck[6]) && void 0 !== ek ? ek : []).map(((ek, Ck) => {
        let [Xk] = ek;
        return [Xk, kk.scheduleAt[Ck]]
      })))
    }

    function Me(kk) {
      let {
        store: ek,
        mode: Ck
      } = kk;
      const Sk = (0, lk.e)(ek, "hud"),
        Tk = (0, yk.m)(),
        [wk, ik] = (0, Xk.useState)(!1),
        Gk = be(ek, wk),
        {
          t: Vk
        } = (0, ck.D)();
      ! function(kk, ek) {
        (0, Xk.useEffect)((() => (0, Nk.u)({
          mark: (Ck, Xk) => function(kk, ek, Ck, Xk) {
            const Sk = null === ek.victim.id ? (0, pk.C)(ek.withItem) : null;
            if (null !== Sk) return {
              tag: null,
              className: "BedwarsBedRow",
              victimName: Xk(`${pk.e}bedRow`, {
                team: (0, pk.j)(Xk, Sk)
              })
            };
            const Tk = ek.killer.id !== ek.victim.id && kk.get("leaderboard").some((kk => {
              let [Ck] = kk;
              return Ck === ek.killer.id
            }));
            return kk.get("finalKills").some((kk => {
              let {
                at: Xk,
                wire: Sk
              } = kk;
              return Sk[4] === ek.victim.id && (!Tk || Sk[1] === ek.killer.id) && Math.abs(Xk - Ck) < 1e3
            })) ? {
              tag: Xk(`${pk.e}finalTag`),
              className: null,
              victimName: null
            } : null
          }(kk, Ck, Xk, ek)
        })), [kk, ek]), (0, gk.h)(Ik("finalKills"), Nk.p)
      }(ek, Vk);
      const Yk = Sk.wire;
      if (!Yk || "match" !== Yk[0] || Tk) return null;
      const dk = Yk[4];
      return (0, nk.jsxs)("div", {
        className: "BedwarsHud",
        children: [(0, nk.jsx)(Ye, {
          hud: Sk,
          wire: Yk,
          moments: Gk,
          matchEvents: Ck.matchEvents,
          onToastsUnder: ik
        }), !dk && (0, nk.jsxs)(nk.Fragment, {
          children: [Ck.wallet && (0, nk.jsx)(le, {}), (0, nk.jsx)(Ge, {
            moments: Gk
          })]
        })]
      })
    }
    var je = Ck(66319),
      Le = Ck(40356),
      ze = Ck(66322);

    function he(kk) {
      var ek;
      let {
        store: Ck,
        state: Xk,
        noTierLossKey: Sk
      } = kk;
      const {
        t: Tk
      } = (0, ck.D)(), wk = (0, yk.q)(), ik = (0, fe.f)((0, lk.e)(Ck, "death"), Xk.alive), Vk = (0, lk.e)(Ck, "hud").wire, Yk = bk(Ck);
      (0, Le.f)(Xk.showing);
      const [, dk = "other", uk = "", Kk = "", Qk = "", Jk = "", Pk = []] = null !== ik && void 0 !== ik ? ik : [], xk = "player" === dk && "" !== uk, Ak = null === Vk || void 0 === Vk || null === (ek = Vk[5].find((kk => {
        let [ek] = kk;
        return ek === Vk[3]
      }))) || void 0 === ek ? void 0 : ek[1], Rk = xk && (0, nk.jsxs)(nk.Fragment, {
        children: [Jk && (0, nk.jsxs)(nk.Fragment, {
          children: [(0, nk.jsx)("span", {
            className: "BedwarsDeathItem",
            children: (0, nk.jsx)(Uk.d, {
              itemName: Jk,
              amount: 0
            })
          }), (0, nk.jsx)("span", {
            className: "BedwarsDeathWeapon",
            children: Jk
          }), (0, nk.jsx)("span", {
            children: "\xb7"
          })]
        }), (0, nk.jsx)(Mk, {
          team: Qk
        }), (0, nk.jsx)("span", {
          children: (0, pk.j)(Tk, Qk)
        })]
      }), Zk = !xk && "" !== Kk && Tk(`${fk}lastHitBy`, {
        name: wk(Kk)
      });
      return (0, nk.jsxs)("div", {
        className: "BedwarsDeathCard MatchDeathCard",
        style: xk ? (0, pk.n)(Qk) : void 0,
        children: [Yk && (0, nk.jsx)(ke.e, {
          level: 3,
          surface: "panel",
          className: "BedwarsDeathResult",
          children: (0, nk.jsx)(rk, {
            result: Yk
          })
        }), (0, nk.jsx)(ze.b, {
          killerId: xk ? uk : null,
          eyebrow: xk && Tk(`${fk}killedBy`),
          title: xk ? wk(Kk) : ak(Tk, dk),
          detail: Rk || Zk,
          state: Xk
        }), (0, nk.jsxs)("div", {
          className: "BedwarsDeathLife",
          children: [Vk && Ak && (0, nk.jsxs)(ke.e, {
            as: "span",
            level: 3,
            surface: "card",
            className: Gk()("BedwarsDeathChip SmallTextBold", "gone" === Ak ? "Bad" : "Good"),
            children: [(0, nk.jsx)(Mk, {
              team: Vk[3],
              gone: "gone" === Ak
            }), Tk("gone" === Ak ? `${fk}bedGoneLastLife` : `${fk}bedSafe`)]
          }), ik && Pk.map((kk => (0, nk.jsx)(De, {
            loss: kk
          }, kk[0]))), ik && 0 === Pk.length && (0, nk.jsx)(ke.e, {
            as: "span",
            level: 3,
            surface: "card",
            className: "BedwarsDeathChip SmallTextBold Dim",
            children: Tk(`${fk}${Sk}`)
          })]
        }), (0, nk.jsx)("div", {
          className: "BedwarsDeathStatus FullyFancyText",
          children: Xk.status
        })]
      })
    }

    function De(kk) {
      let {
        loss: [ek, Ck, Xk]
      } = kk;
      const {
        t: Sk
      } = (0, ck.D)();
      return (0, nk.jsxs)(ke.e, {
        as: "span",
        level: 3,
        surface: "card",
        className: "BedwarsDeathChip SmallTextBold",
        children: ["" !== Xk && (0, nk.jsx)("span", {
          className: "BedwarsDeathItem",
          children: (0, nk.jsx)(Uk.d, {
            itemName: `${Xk} ${ek}`,
            amount: 0
          })
        }), Sk(`${fk}tool_${ek}`), ": ", (0, nk.jsx)("s", {
          children: Ck
        }), "" !== Xk && ` \u2192 ${Xk}`]
      })
    }

    function Ee(kk) {
      var ek;
      let {
        store: Ck,
        actions: Sk,
        showing: Tk
      } = kk;
      const {
        t: wk
      } = (0, ck.D)(), ik = (0, lk.e)(Ck, "hud").wire, Gk = (0, lk.e)(Ck, "eliminations"), Vk = (0, lk.e)(Ck, "leaderboard"), Yk = bk(Ck), dk = (0, yk.j)(), [uk, Kk] = (0, Xk.useState)(null);
      (0, Xk.useLayoutEffect)((() => {
        const kk = null === uk || void 0 === uk ? void 0 : uk.parentElement;
        if (!uk || !kk) return;
        const ek = () => {
          kk.style.setProperty("--bwCardWidth", `${uk.offsetWidth+1}px`);
          const ek = [...kk.querySelectorAll(".RespawnActionLabel")].some((kk => kk.offsetHeight > 1.6 * parseFloat(getComputedStyle(kk).fontSize)));
          kk.classList.toggle("BedwarsEliminatedWrapped", ek)
        };
        ek();
        const Ck = new ResizeObserver(ek);
        Ck.observe(uk), Ck.observe(kk);
        const Xk = kk.querySelector(".BedwarsEliminatedActions");
        return Xk && Ck.observe(Xk), () => {
          Ck.disconnect()
        }
      }), [uk]);
      const Qk = null !== ik && (null !== Yk || "match" === ik[0] && ik[4]) && "" !== ik[3];
      if ((0, Le.f)(Tk && Qk), !ik || !Qk) return (0, nk.jsx)(nk.Fragment, {
        children: Sk
      });
      const Pk = ik[3],
        xk = null === (ek = Gk.find((kk => kk.wire[1] === Pk))) || void 0 === ek ? void 0 : ek.wire,
        Ak = Vk.find((kk => kk[0] === dk));
      return (0, nk.jsxs)("div", {
        className: "BedwarsEliminated",
        children: [(0, nk.jsxs)(ke.e, {
          level: 3,
          surface: "panel",
          ref: Kk,
          className: "BedwarsEliminatedCard",
          children: [Yk && (0, nk.jsx)(rk, {
            result: Yk
          }), !Yk && (0, nk.jsxs)(nk.Fragment, {
            children: [(0, nk.jsxs)("div", {
              className: "BedwarsEliminatedTitle FullyFancyText",
              children: [(0, nk.jsx)(Jk.c, {
                name: "skull"
              }), wk(`${fk}eliminated`)]
            }), (0, nk.jsxs)("div", {
              className: "BedwarsEliminatedPlace FullyFancyText",
              children: [xk && (0, nk.jsxs)(nk.Fragment, {
                children: ["#", xk[2], " ", (0, nk.jsx)("span", {
                  children: wk(`${fk}ofTeams`, {
                    teams: String(xk[3])
                  })
                })]
              }), !xk && (0, nk.jsx)("span", {
                children: wk(`${fk}teamPlaysOn`)
              })]
            })]
          }), Ak && (0, nk.jsxs)("div", {
            className: "BedwarsEliminatedStats",
            children: [(0, nk.jsx)(yk.f, {
              surface: "card",
              value: String(Ak[4]),
              label: wk(`${fk}finalKills`)
            }), (0, nk.jsx)(yk.f, {
              surface: "card",
              value: String(Ak[5]),
              label: wk(`${fk}bedsBroken`)
            }), (0, nk.jsx)(yk.f, {
              surface: "card",
              value: String(Ak[3]),
              label: wk(`${fk}kills`)
            })]
          })]
        }), (0, nk.jsx)("div", {
          className: "BedwarsEliminatedActions",
          children: Sk
        })]
      })
    }
    var se = Ck(3187),
      Ie = Ck(40339),
      te = Ck(7332),
      We = Ck(43068),
      He = Ck(40088),
      ve = Ck(7714),
      me = Ck(66324);

    function Oe(kk) {
      var ek;
      let {
        store: Ck
      } = kk;
      const Sk = (0, lk.e)(Ck, "roundEnd"),
        [Tk, , , wk = ""] = null !== (ek = (0, lk.e)(Ck, "hud").wire) && void 0 !== ek ? ek : [],
        ik = (0, Qk.i)("localPlayerAlive"),
        Gk = (0, Rk.g)(Sk.lobbyAt),
        Vk = (0, yk.m)(),
        [Yk, dk] = (0, Xk.useState)(0),
        {
          isUiHidden: uk
        } = (0, Bk.r)(["isUiHidden"]),
        Kk = !1 === (0, te.l)(),
        Jk = "roundEnd" === Sk.wire[0] && "ended" === Tk && ik && Gk > 0 && !Vk && Yk !== Sk.lobbyAt && !uk && Kk;
      return (0, Le.s)(Jk), (0, nk.jsx)(He.d, {
        showing: Jk,
        globallyUniqueKey: "BedwarsResults",
        children: "roundEnd" === Sk.wire[0] && (0, nk.jsx)(ge, {
          wire: Sk.wire,
          myTeam: wk,
          secondsLeft: Gk,
          close: () => {
            dk(Sk.lobbyAt)
          }
        })
      })
    }

    function ge(kk) {
      let {
        wire: ek,
        myTeam: Ck,
        secondsLeft: Sk,
        close: Tk
      } = kk;
      const {
        t: wk
      } = (0, ck.D)(), ik = (0, We.d)(), Vk = (0, Ie.j)(), [Yk] = (0, Xk.useState)((() => performance.now())), dk = (0, Le.n)(Yk), [, uk, , Kk, Qk, Pk, Ak, Uk, Rk, lk] = ek;
      return (0, nk.jsx)(ve.e, {
        close: Tk,
        togglePointerLock: !1,
        closeOnPressBackground: !1,
        className: "BedwarsResultsScreen MatchResultsScreen",
        children: (0, nk.jsxs)("section", {
          className: Gk()("BedwarsResults", "win" === uk ? "Won" : "Lost"),
          role: "dialog",
          "aria-modal": "true",
          "aria-labelledby": "bedwarsResultsTitle",
          children: [(0, nk.jsxs)("header", {
            id: "bedwarsResultsTitle",
            className: "BedwarsResultsTop",
            children: [(0, nk.jsx)(yk.e, {
              children: qk(wk, ek)
            }), "spectated" !== uk && "" !== Kk && (0, nk.jsx)("div", {
              className: "BedwarsResultsWhy SmallTextBold",
              style: (0, pk.n)(Kk),
              children: wk(`${fk}teamWins`, {
                team: (0, pk.j)(wk, Kk)
              })
            })]
          }), (0, nk.jsxs)("div", {
            className: "BedwarsResultsMid",
            children: [Pk && (0, nk.jsx)(Ne, {
              mvp: Pk
            }), "spectated" !== uk && (0, nk.jsxs)("div", {
              className: "BedwarsResultsYou",
              children: [(0, nk.jsx)(yk.f, {
                surface: "hud",
                value: String(Uk),
                label: wk(`${fk}finalKills`)
              }), (0, nk.jsx)(yk.f, {
                surface: "hud",
                value: String(Rk),
                label: wk(`${fk}bedsBroken`)
              }), (0, nk.jsx)(yk.f, {
                surface: "hud",
                value: String(Ak),
                label: wk(`${fk}kills`)
              })]
            }), Qk.length > 0 && (0, nk.jsx)("ol", {
              className: "BedwarsResultsPlaces",
              children: Qk.map((kk => (0, nk.jsx)(Be, {
                entry: kk,
                mine: kk[0] === Ck && "spectated" !== uk
              }, kk[0])))
            })]
          }), (0, nk.jsxs)("div", {
            className: "BedwarsResultsActions",
            children: [(0, nk.jsxs)(xk.S, {
              onClick: se.f,
              disabled: !dk,
              touchPressOn: "pointerup",
              children: [(0, nk.jsx)(Jk.c, {
                name: "door-open"
              }), " ", wk(`${fk}leave`)]
            }), (0, nk.jsx)(xk.d, {
              onClick: Tk,
              disabled: !dk,
              touchPressOn: "pointerup",
              children: wk("sessionBasedGame:stayInLobby")
            }), (0, nk.jsxs)(xk.i, {
              className: "BedwarsResultsPlayAgain",
              onClick: ik,
              disabled: !dk,
              padDefaultFocus: !0,
              touchPressOn: "pointerup",
              children: [(0, nk.jsx)(me.b, {
                secondsLeft: Sk,
                totalSeconds: Math.round(lk / 1e3),
                done: !1
              }), wk("respawnPage:playAgain")]
            })]
          }), null !== Vk && (0, nk.jsx)(Ie.g, {
            offer: Vk
          })]
        })
      })
    }

    function Ne(kk) {
      let {
        mvp: [ek, Ck, Xk, , , Sk, Tk]
      } = kk;
      const {
        t: wk
      } = (0, ck.D)(), ik = (0, yk.q)();
      return (0, nk.jsxs)(ke.e, {
        level: 3,
        surface: "panel",
        className: "BedwarsResultsMvp",
        style: (0, pk.n)(Xk),
        children: [(0, nk.jsx)("span", {
          className: "BedwarsResultsCrown",
          children: (0, nk.jsx)(Jk.c, {
            name: "crown"
          })
        }), (0, nk.jsx)("div", {
          className: "BedwarsResultsMvpHead",
          children: (0, nk.jsx)(yk.b, {
            playerId: ek
          })
        }), (0, nk.jsx)("div", {
          className: "BedwarsResultsMvpLabel SmallTextBold",
          children: wk(`${fk}mvp`)
        }), (0, nk.jsx)("div", {
          className: "BedwarsResultsMvpName SmallTextBold",
          children: ik(Ck)
        }), (0, nk.jsx)("div", {
          className: "BedwarsResultsMvpStats SmallTextBold",
          children: wk(`${fk}mvpStats`, {
            finalKills: String(Sk),
            beds: String(Tk)
          })
        })]
      })
    }

    function Be(kk) {
      let {
        entry: [ek, Ck],
        mine: Xk
      } = kk;
      const {
        t: Sk
      } = (0, ck.D)();
      return (0, nk.jsxs)("li", {
        className: Gk()("BedwarsResultsPlace SmallTextBold", {
          Mine: Xk
        }),
        style: (0, pk.n)(ek),
        children: [(0, nk.jsxs)("span", {
          className: "BedwarsResultsPlaceNumber",
          children: ["#", Ck]
        }), (0, nk.jsx)(Mk, {
          team: ek
        }), (0, nk.jsx)("span", {
          className: "BedwarsResultsPlaceTeam",
          children: (0, pk.j)(Sk, ek)
        })]
      })
    }

    function Fe(kk) {
      var ek, Ck;
      let {
        store: Sk,
        mode: wk
      } = kk;
      const ik = "lobby" !== (null !== (ek = null === (Ck = (0, lk.e)(Sk, "hud").wire) || void 0 === Ck ? void 0 : Ck[0]) && void 0 !== ek ? ek : "lobby");
      return (0, je.b)(ik), (0, Xk.useEffect)((() => {
        const kk = (0, Tk.L)((kk => (0, nk.jsx)(he, {
            store: Sk,
            state: kk,
            noTierLossKey: wk.noTierLossKey
          })), {
            closesOnRespawn: !0
          }),
          ek = (0, Tk.C)(((kk, ek) => (0, nk.jsx)(Ee, {
            store: Sk,
            actions: kk,
            showing: ek
          })));
        return () => {
          kk(), ek()
        }
      }), [Sk, wk.noTierLossKey]), (0, nk.jsx)(Oe, {
        store: Sk
      })
    }

    function kC(kk) {
      return (0, nk.jsxs)(nk.Fragment, {
        children: [(0, nk.jsx)(Me, {
          ...kk
        }), (0, nk.jsx)(Fe, {
          ...kk
        }), (0, nk.jsx)(mk, {
          ...kk
        })]
      })
    }
    const eC = "BedwarsUi";
    class CC {
      constructor(kk) {
        this.mode = kk, this.store = new tk, this.votes = null, this.unregisterUi = null
      }
      open(kk) {
        let ek = arguments.length > 1 && void 0 !== arguments[1] ? arguments[1] : null;
        document.body.classList.add(eC);
        const Ck = (0, wk.i)(kk);
        this.votes = Ck, this.unregisterUi = (0, Tk.P)((0, Xk.createElement)(Xk.Fragment, null, (0, Xk.createElement)(kC, {
          store: this.store,
          votes: Ck,
          mode: this.mode
        }), ek), {
          content: (0, Xk.createElement)(jk, {
            store: this.store,
            titleKey: this.mode.boardTitleKey
          })
        })
      }
      close() {
        var kk, ek;
        document.body.classList.remove(eC), null === (kk = this.unregisterUi) || void 0 === kk || kk.call(this), this.unregisterUi = null, null === (ek = this.votes) || void 0 === ek || ek.dispose(), this.votes = null
      }
      Rd(kk, ek) {
        if (this.store.Rd(kk, ek) && kk === Sk) {
          var Ck;
          const kk = this.store.get("lobby").wire;
          null === (Ck = this.votes) || void 0 === Ck || Ck.onCards("lobby" === kk[0] ? kk[7] : [])
        }
      }
    }
  },
  40149: (kk, ek, Ck) => {
    Ck.d(ek, {
      A: () => uk,
      C: () => Gk,
      G: () => Yk,
      J: () => ck,
      b: () => Tk,
      e: () => Sk,
      g: () => ik,
      i: () => dk,
      j: () => Vk,
      n: () => wk,
      p: () => Jk,
      r: () => Pk,
      t: () => Ak,
      w: () => Kk
    });
    var Xk = Ck(156);
    const Sk = "bedwarsHud:",
      Tk = ["Coal", "Iron Bar", "Diamond", "Moonstone"];

    function wk(kk) {
      if ("" !== kk) return {
        "--team": (0, Xk.L)(kk),
        "--teamText": (0, Xk.P)(kk)
      }
    }

    function ik(kk) {
      return `${(0,Xk.I)(kk)} Bed`
    }

    function Gk(kk) {
      const ek = /^_?(\w+) Bed$/.exec(kk);
      return ek ? (0, Xk.B)(ek[1]) : null
    }

    function Vk(kk, ek) {
      return kk(`${Sk}team_${ek}`)
    }

    function Yk(kk, ek) {
      return [...kk.filter((kk => {
        let [Ck] = kk;
        return Ck === ek
      })), ...kk.filter((kk => {
        let [Ck] = kk;
        return Ck !== ek
      }))]
    }

    function dk(kk, ek) {
      return kk(`${Sk}phase_${ek}`)
    }

    function uk(kk) {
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

    function Kk(kk) {
      return "slowerRespawns" === kk ? "hourglass" : "shield-halved"
    }
    const Qk = new Set(["armour", "damage", "generator", "fortune", "bedTrap"]);

    function Jk(kk, ek, Ck) {
      return Qk.has(ek) ? kk(`${Sk}upgrade_${ek}`, {
        level: (0, Xk.C)(Ck)
      }) : kk("alarm" === ek && Ck >= 2 ? `${Sk}upgrade_recallAlarm` : `${Sk}upgrade_${ek}`)
    }

    function Pk(kk) {
      return kk.chest ? null : Tk.map((ek => {
        let Ck = 0;
        for (const Sk of kk.player) {
          var Xk;
          if ((null === Sk || void 0 === Sk ? void 0 : Sk.name) === ek) Ck += null !== (Xk = Sk.amount) && void 0 !== Xk ? Xk : 1
        }
        return Ck
      })).join(",")
    }

    function xk(kk) {
      return kk.split(",").map(Number)
    }

    function ck(kk, ek) {
      const Ck = null === ek ? void 0 : xk(ek);
      return Object.fromEntries(Tk.map(((ek, Xk) => {
        var Sk;
        const Tk = kk[ek],
          wk = null !== (Sk = null === Tk || void 0 === Tk ? void 0 : Tk.amount) && void 0 !== Sk ? Sk : 0,
          ik = null === Tk || void 0 === Tk ? void 0 : Tk.inventoryAmount;
        return [ek, Ck && void 0 !== ik ? Math.max(0, wk + Ck[Xk] - ik) : wk]
      })))
    }

    function Ak(kk, ek) {
      const Ck = xk(ek);
      return Tk.every(((ek, Xk) => {
        var Sk;
        return (null === (Sk = kk[ek]) || void 0 === Sk ? void 0 : Sk.inventoryAmount) === Ck[Xk]
      }))
    }
  },
  66209: (kk, ek, Ck) => {
    Ck.d(ek, {
      b: () => wk
    });
    var Xk = Ck(156),
      Sk = Ck(43355);
    const Tk = ["Leaf Bed", "_Leaf Bed Head", ...Xk.tc.flatMap((kk => [`${kk} Bed`, `_${kk} Bed Head`, `${kk} Strongbed`, `_${kk} Strongbed Head`]))];

    function wk() {
      let kk;
      return {
        onCreate(ek) {
          kk = ek
        },
        altVetoBlocks: Tk,
        onPlayerAttemptAltAction(ek, Ck, Xk, Tk, wk, ik) {
          var Gk, Vk;
          if ((0, Sk.e)(kk.getMetaInfo(wk).rootName) && (!kk.isEntityInteractable(ik) && (function(kk) {
              return "CubeBlock" === kk || "SlabBlock" === kk || "StairsBlock" === kk
            }(Vk = null === (Gk = kk.zW(ek)) || void 0 === Gk ? void 0 : Gk.typeObj.type) || "TwoDBlock" === Vk))) return "preventAction"
        }
      }
    }
  },
  43355: (kk, ek, Ck) => {
    function Xk(kk) {
      return kk.includes("Leaf Bed")
    }

    function Sk(kk) {
      return / Bed(?: Head)?(?:\||$)/.test(kk) && !Xk(kk)
    }

    function Tk(kk) {
      return kk.includes(" Strongbed")
    }

    function wk(kk) {
      return Xk(kk) || Sk(kk) || Tk(kk)
    }
    Ck.d(ek, {
      e: () => wk,
      g: () => Xk,
      i: () => Tk,
      j: () => Sk
    })
  }
};
Object.freeze(modules);
for (const kk in modules) Object.freeze(modules[kk]);