export const id = 297;
export const ids = [297];
export const modules = {
  39588: (UU, jU, eU) => {
    eU.d(jU, {
      e: () => RU,
      h: () => SU,
      j: () => LU
    });
    var nU = eU(70),
      FU = eU(460),
      OU = eU(4340),
      pU = eU(1621),
      KU = eU(1979),
      TU = eU(1899),
      wU = eU(1527),
      qU = eU(15),
      uU = eU(1424),
      AU = eU(39597),
      lU = eU(39601),
      JU = eU(39637);
    const WU = ["", "postMatch:potgKill", "postMatch:potgDoubleKill", "postMatch:potgTripleKill", "postMatch:potgQuadKill"];

    function aU(UU, jU) {
      const eU = 0 === UU.kills ? null : jU(1 === UU.kills && UU.finalKill ? "postMatch:potgFinalKill" : WU[Math.min(UU.kills, WU.length - 1)]);
      if (0 === UU.beds) return null !== eU && void 0 !== eU ? eU : "";
      if (null === eU) return 1 === UU.beds ? jU("postMatch:potgBedBreak") : jU("postMatch:potgBedBreaks", {
        count: String(UU.beds)
      });
      const nU = 1 === UU.beds ? jU("postMatch:potgBedBreakJoined") : jU("postMatch:potgBedBreaks", {
        count: String(UU.beds)
      });
      return jU("postMatch:potgKillsAndBeds", {
        kills: eU,
        beds: nU
      })
    }
    var zU = eU(39640),
      fU = eU(1435);
    let tU = null;
    const HU = new Set;

    function DU() {
      const UU = LU(),
        jU = function() {
          const [UU, jU] = (0, nU.useState)(tU);
          return (0, nU.useEffect)((() => {
            const UU = () => {
              jU(tU)
            };
            return HU.add(UU), UU(), () => {
              HU.delete(UU)
            }
          }), []), UU
        }(),
        eU = (0, zU.g)(),
        FU = (0, AU.b)(),
        {
          isUiHidden: OU
        } = (0, qU.p)(["isUiHidden"]);
      return null === UU || jU === UU.key || eU || FU || OU ? null : UU
    }

    function RU() {
      const UU = DU(),
        jU = function() {
          const {
            isTouchScreen: UU,
            menuStack: jU
          } = (0, qU.p)(["isTouchScreen", "menuStack"]);
          return !UU && (0, uU.e)(jU) && !(0, uU.g)(jU, FU.q.SHOP) && !(0, uU.g)(jU, FU.q.WORLD_CODE)
        }(),
        {
          crosshairGameView: eU
        } = (0, qU.p)(["crosshairGameView"]);
      return null === UU || !jU || eU ? null : (0, fU.jsx)("div", {
        className: "MatchReplayMenuRow",
        children: (0, fU.jsx)(SU, {
          offer: UU,
          close: () => {
            ! function(UU) {
              tU = UU;
              for (const jU of HU) jU()
            }(UU.key)
          }
        })
      })
    }

    function LU() {
      const UU = (0, OU.h)("matchReplay");
      return null !== UU && (0, lU.b)(UU.key) ? null : UU
    }

    function SU(UU) {
      let {
        offer: jU,
        close: eU
      } = UU;
      const {
        t: nU
      } = (0, wU.P)();
      return (0, fU.jsxs)(pU.c, {
        level: 2,
        surface: "hud",
        className: "MatchReplayCard",
        children: [null !== jU.play && (0, fU.jsxs)("div", {
          className: "MatchReplayCardText",
          children: [(0, fU.jsx)("div", {
            className: "MatchReplayCardTitle SmallTextBold",
            children: nU("postMatch:playOfTheGame", {
              name: jU.play.name
            })
          }), (0, fU.jsx)("div", {
            className: "MatchReplayCardPlay SmallTextLight",
            children: aU(jU.play, nU)
          })]
        }), (0, fU.jsxs)(KU.i, {
          className: "MatchReplayCardWatch",
          onClick: () => {
            var UU, eU;
            (0, lU.h)(jU.key, null !== (UU = null === (eU = jU.play) || void 0 === eU ? void 0 : eU.playerEntityId) && void 0 !== UU ? UU : null).catch(JU.d)
          },
          analyticsClick: {
            id: "post_match.watch_replay"
          },
          touchPressOn: "pointerup",
          children: [(0, fU.jsx)(TU.c, {
            name: "play"
          }), " ", null !== jU.play ? nU("postMatch:watch") : nU("postMatch:watchMatch")]
        }), void 0 !== eU && (0, fU.jsx)(KU.l, {
          className: "MatchReplayCardClose",
          onClick: eU,
          touchPressOn: "pointerup"
        })]
      })
    }
  },
  42501: (UU, jU, eU) => {
    eU.d(jU, {
      e: () => pU
    });
    var nU = eU(12896),
      FU = eU(2742),
      OU = eU(1970);

    function pU(UU) {
      (0, FU.b)("shotDamageToShow", UU);
      const jU = (0, nU.h)(UU);
      (0, OU.f)("yourAttackHit", jU), (0, OU.f)("localGunHitmarker", UU), (0, OU.f)("damagedByOtherPlayer", jU)
    }
  },
  42438: (UU, jU, eU) => {
    eU.d(jU, {
      d: () => TU
    });
    var nU = eU(127),
      FU = eU(15),
      OU = eU(2742),
      pU = eU(1812),
      KU = eU(2037);

    function TU() {
      const UU = (0, KU.useNavigatePreserveSearch)(),
        {
          gameNameWithVariation: jU,
          review: eU
        } = (0, OU.j)("connectedGame");
      return () => {
        eU ? (0, KU.navigateToHomePage)() : (0, pU.lb)((() => {
          (0, FU.m)("inGameReplay"), UU((0, nU.e)(jU))
        }), "video_start")
      }
    }
  },
  45106: (UU, jU, eU) => {
    function nU(UU) {
      return "CubeBlock" === UU || "SlabBlock" === UU || "StairsBlock" === UU
    }

    function FU(UU) {
      return nU(UU) || "TwoDBlock" === UU
    }
    eU.d(jU, {
      c: () => nU,
      d: () => FU
    })
  },
  66434: (UU, jU, eU) => {
    eU.d(jU, {
      d: () => dj
    });
    var nU = eU(70);
    const FU = "bedwarsLobby";
    var OU = eU(4375),
      pU = eU(66436),
      KU = eU(1406),
      TU = eU.n(KU),
      wU = eU(460),
      qU = eU(448),
      uU = eU(763),
      AU = eU(1414),
      lU = eU(13052),
      JU = eU(2742),
      WU = eU(1899),
      aU = eU(2648),
      zU = eU(1979),
      fU = eU(1527),
      tU = eU(66445),
      HU = eU(66451),
      DU = eU(2841),
      RU = eU(42466),
      LU = eU(66457),
      SU = eU(39440),
      cU = eU(1435);
    const NU = "bedwarsOverlays:",
      XU = {
        void: `${NU}diedVoid`,
        fall: `${NU}diedFall`,
        mob: `${NU}diedMob`,
        other: "respawnPage:youDied"
      };

    function oU(UU, jU) {
      return UU(XU["player" === jU ? "other" : jU])
    }

    function EU(UU, jU) {
      const [, eU, nU, FU, OU] = jU;
      return "spectated" === eU ? "" === FU ? UU(`${NU}matchOver`) : UU(`${NU}teamWins`, {
        team: (0, SU.k)(UU, FU)
      }) : "win" === eU ? UU(`${NU}victory`) : 0 === nU || OU.length <= 2 ? UU(`${NU}defeat`) : UU(`${NU}placeTitle`, {
        place: String(nU)
      })
    }

    function BU(UU) {
      var jU;
      const eU = null === (jU = (0, LU.h)(UU, "hud").wire) || void 0 === jU ? void 0 : jU[0],
        {
          wire: nU,
          lobbyAt: FU
        } = (0, LU.h)(UU, "roundEnd"),
        OU = (0, RU.g)(FU) > 0;
      return "ended" === eU && "roundEnd" === nU[0] && "spectated" !== nU[1] && OU ? nU : null
    }

    function ZU(UU) {
      let {
        result: jU
      } = UU;
      const {
        t: eU
      } = (0, fU.P)(), nU = jU[3];
      return (0, cU.jsxs)("div", {
        className: TU()("BedwarsResultHeading", {
          Won: "win" === jU[1]
        }),
        children: [(0, cU.jsx)("div", {
          className: "BedwarsResultHeadingTitle FullyFancyText",
          children: EU(eU, jU)
        }), "" !== nU && (0, cU.jsx)("div", {
          className: "BedwarsResultHeadingWinner SmallTextBold",
          style: (0, SU.n)(nU),
          children: eU(`${NU}teamWins`, {
            team: (0, SU.k)(eU, nU)
          })
        })]
      })
    }

    function rU(UU) {
      let {
        team: jU,
        gone: eU = !1
      } = UU;
      return (0, cU.jsx)("span", {
        className: TU()("BedwarsBedIcon", {
          Gone: eU
        }),
        children: (0, cU.jsx)(DU.c, {
          itemName: (0, SU.f)(jU),
          amount: 0
        })
      })
    }

    function YU(UU) {
      var jU;
      let {
        store: eU,
        titleKey: nU
      } = UU;
      const {
        t: FU
      } = (0, fU.P)(), pU = (0, LU.h)(eU, "leaderboard"), KU = (0, LU.h)(eU, "spectators"), qU = (0, HU.q)(), [, uU = "", JU = "", aU = "", , DU = []] = null !== (jU = (0, LU.h)(eU, "hud").wire) && void 0 !== jU ? jU : [], RU = DU.filter((UU => UU[3] > 0)), XU = (0, SU.E)(RU, aU);
      return (0, cU.jsx)(tU.g, {
        titleId: "bedwarsBoardTitle",
        title: FU(`${NU}${nU}`),
        className: TU()("BedwarsBoard", {
          BedwarsBoardCols3: GU(DU.length)
        }),
        leading: (0, cU.jsxs)(zU.T, {
          className: "BedwarsBoardLeave",
          onClick: () => {
            (0, lU.c)()
          },
          children: [(0, cU.jsx)(WU.c, {
            name: "arrow-left"
          }), " ", FU(`${NU}leave`)]
        }),
        meta: (0, cU.jsxs)(cU.Fragment, {
          children: [uU && (0, cU.jsx)("span", {
            children: uU
          }), JU && (0, cU.jsx)("span", {
            className: "BedwarsBoardMutation",
            children: JU
          })]
        }),
        footer: (0, cU.jsxs)(cU.Fragment, {
          children: [(0, cU.jsx)("span", {
            className: "BedwarsBoardWatching",
            children: KU.length > 0 && (0, cU.jsxs)(cU.Fragment, {
              children: [(0, cU.jsx)(WU.c, {
                name: "eye"
              }), " ", FU(`${NU}watching`, {
                count: KU.length
              }), " ", (0, cU.jsx)("span", {
                className: "BedwarsBoardWatchingNames",
                children: KU.map(qU).join(", ")
              })]
            })
          }), (0, cU.jsx)(zU.f, {
            onClick: () => {
              (0, OU.m)(), AU.d.openPage(wU.q.LOBBY_LEADERBOARD)
            },
            children: FU(`${NU}lobbyAndPlayers`)
          })]
        }),
        children: XU.map((UU => (0, cU.jsx)(IU, {
          team: UU,
          mine: UU[0] === aU,
          rows: pU.filter((jU => jU[2] === UU[0]))
        }, UU[0])))
      })
    }

    function IU(UU) {
      let {
        team: [jU, eU, nU, , FU],
        mine: OU,
        rows: pU
      } = UU;
      const {
        t: KU
      } = (0, fU.P)(), wU = (0, HU.q)(), qU = (0, HU.m)(), uU = (0, JU.j)("lobbyLeaderboardRows"), AU = (0, JU.j)("players"), lU = [{
        key: "name",
        header: (0, cU.jsxs)("span", {
          className: "MatchBoardTeam",
          children: [(0, cU.jsxs)("span", {
            className: "BedwarsBoardTeamName",
            children: [(0, cU.jsx)(rU, {
              team: jU,
              gone: "gone" === eU
            }), (0, SU.k)(KU, jU), OU && (0, cU.jsxs)("span", {
              className: "MatchBoardYou",
              children: [" \xb7 ", KU(`${NU}you`)]
            })]
          }), (0, cU.jsxs)("span", {
            className: "BedwarsBoardBed",
            children: ["gone" !== eU && (0, cU.jsxs)(cU.Fragment, {
              children: [(0, cU.jsx)(WU.c, {
                name: "check"
              }), " ", KU(`${NU}bed`)]
            }), "gone" === eU && !FU && KU(`${NU}alive`, {
              players: String(nU)
            }), "gone" === eU && FU && KU(`${NU}out`)]
          })]
        })
      }, {
        key: "kills",
        header: (0, cU.jsx)("abbr", {
          title: KU(`${NU}kills`),
          children: KU(`${NU}killsShort`)
        })
      }, {
        key: "finalKills",
        header: (0, cU.jsx)("abbr", {
          title: KU(`${NU}finalKills`),
          children: KU(`${NU}finalKillsShort`)
        })
      }, {
        key: "beds",
        header: (0, cU.jsx)("abbr", {
          title: KU(`${NU}bedsBroken`),
          children: KU(`${NU}bedsShort`)
        })
      }];
      return (0, cU.jsx)(tU.f, {
        card: !0,
        className: TU()("BedwarsBoardCard", {
          Mine: OU
        }),
        columns: lU,
        teamStyle: (0, SU.n)(jU),
        rows: pU,
        getRowKey: UU => UU[0],
        renderRow: UU => {
          let [jU, eU, , nU, FU, OU, pU] = UU;
          return (0, cU.jsx)(tU.e, {
            playerId: jU,
            name: hU(AU.byId[jU], wU(eU)),
            mine: jU === qU,
            dead: "alive" !== pU,
            note: VU(uU[jU]),
            values: [nU, FU, OU]
          })
        }
      })
    }

    function GU(UU) {
      return 3 === UU || 5 === UU || 6 === UU
    }

    function hU(UU, jU) {
      var eU;
      if ((null === UU || void 0 === UU ? void 0 : UU.name) !== jU) return jU;
      const nU = null === (eU = UU.cosmetics) || void 0 === eU ? void 0 : eU.nameColour;
      return (0, cU.jsx)(aU.c, {
        text: (0, qU.m)(UU.ranks, jU, nU === uU.e ? void 0 : nU)
      })
    }

    function VU(UU) {
      var jU, eU;
      const nU = null === UU || void 0 === UU || null === (jU = UU.values) || void 0 === jU ? void 0 : jU.rank,
        FU = null === UU || void 0 === UU || null === (eU = UU.values) || void 0 === eU ? void 0 : eU.mmrDisplay;
      return void 0 === nU || void 0 === FU ? null : (0, cU.jsxs)(cU.Fragment, {
        children: [(0, cU.jsx)(aU.c, {
          text: nU
        }), " \xb7 ", (0, cU.jsx)(aU.c, {
          text: FU
        })]
      })
    }
    var yU = eU(66466);
    const iU = ["bedDestroyed", "teamEliminated", "upgrade", "alarm", "death"];

    function gU(UU) {
      return `bedwars:${UU}`
    }
    class QU extends LU.e {
      constructor() {
        super(gU, {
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
      Gu(UU, jU) {
        switch (UU) {
          case "bedwarsHud":
            return this.receiveHud(jU), !0;
          case FU: {
            const UU = jU;
            return this.set("lobby", {
              wire: UU,
              startsAt: "lobby" === UU[0] ? (0, yU.d)(UU[2], this.get("lobby").startsAt) : 0
            }), !0
          }
          case "bedwarsRoundEnd": {
            const UU = jU;
            return this.set("roundEnd", {
              wire: UU,
              lobbyAt: "roundEnd" === UU[0] ? performance.now() + UU[9] : 0
            }), !0
          }
          case "bedwarsLeaderboard": {
            const [UU, eU] = jU;
            return this.set("leaderboard", UU), this.set("spectators", eU), !0
          }
          case "bedwarsEvent":
            return this.receiveEvent(jU), !0;
          default:
            return !1
        }
      }
      receiveHud(UU) {
        var jU, eU;
        const nU = this.get("hud"),
          FU = (null === (jU = nU.wire) || void 0 === jU ? void 0 : jU[0]) === UU[0];
        if (nU.wire && !FU && "lobby" === UU[0]) {
          for (const UU of iU) this.set(UU, null);
          this.set("eliminations", [])
        }
        const OU = new Map(FU && nU.wire ? nU.wire[6].map(((UU, jU) => {
            let [eU] = UU;
            return [eU, nU.scheduleAt[jU]]
          })) : []),
          [pU, KU] = UU[7],
          TU = UU[8],
          wU = FU ? null === (eU = nU.wire) || void 0 === eU ? void 0 : eU[8] : null,
          qU = null !== TU && (null === wU || void 0 === wU ? void 0 : wU[0]) === TU[0] && wU[1] === TU[1];
        this.set("hud", {
          wire: UU,
          scheduleAt: UU[6].map((UU => {
            var jU;
            let [eU, nU] = UU;
            return (0, yU.d)(nU, null !== (jU = OU.get(eU)) && void 0 !== jU ? jU : 0)
          })),
          shrinkAt: "scheduled" === pU ? (0, yU.d)(KU, nU.shrinkAt) : 0,
          matchEventAt: null === TU ? 0 : (0, yU.d)(TU[2], qU ? nU.matchEventAt : 0)
        })
      }
      receiveEvent(UU) {
        switch (UU[0]) {
          case "finalKill":
            this.set("finalKills", [...this.get("finalKills").slice(-11), this.entry(UU)]);
            break;
          case "bedDestroyed":
            this.set("bedDestroyed", this.entry(UU));
            break;
          case "teamEliminated": {
            const jU = this.entry(UU);
            this.set("teamEliminated", jU), this.set("eliminations", [...this.get("eliminations"), jU]);
            break
          }
          case "upgrade":
            this.set("upgrade", this.entry(UU));
            break;
          case "alarm":
            this.set("alarm", this.entry(UU));
            break;
          case "death":
            this.set("death", this.entry(UU))
        }
      }
    }
    var CU = eU(66474),
      mU = eU(66479),
      kU = eU(66497);

    function sU(UU) {
      let {
        store: jU,
        votes: eU,
        mode: nU
      } = UU;
      const FU = (0, LU.h)(jU, "lobby");
      if ("lobby" !== FU.wire[0]) return null;
      const OU = FU.wire;
      return (0, cU.jsx)(CU.d, {
        status: (0, cU.jsx)(bU, {
          wire: OU,
          startsAt: FU.startsAt
        }),
        cards: OU[7].length > 0 && (0, cU.jsx)(kU.c, {
          maps: OU[7],
          myVoteWeight: OU[8],
          mapAdd: OU[9],
          votes: eU,
          imageDir: nU.mapImageDir,
          className: "BedwarsVoteStrip",
          mutationLabel: UU => "" === UU ? null : UU
        })
      })
    }
    const bU = (0, nU.memo)((function(UU) {
      let {
        wire: jU,
        startsAt: eU
      } = UU;
      const [, nU, , FU, OU, pU, KU] = jU, {
        t: TU
      } = (0, fU.P)();
      return (0, cU.jsxs)(mU.h, {
        waiting: "waiting" === nU,
        startsAt: eU,
        children: [pU.length > 0 && (0, cU.jsxs)("span", {
          className: "BedwarsLobbyTeams",
          children: [(0, cU.jsx)("span", {
            className: "BedwarsLobbyPads",
            children: pU.map((UU => {
              let [jU, eU, nU] = UU;
              return (0, cU.jsx)(mU.b, {
                className: "BedwarsLobbyPad",
                label: KU === jU ? (0, SU.k)(TU, jU) : void 0,
                title: (0, SU.k)(TU, jU),
                count: eU,
                cap: nU,
                mine: KU === jU,
                style: (0, SU.n)(jU)
              }, jU)
            }))
          }), (0, cU.jsx)(mU.i, {
            onPad: "" !== KU
          })]
        }), 0 === pU.length && (0, cU.jsx)(mU.f, {
          count: FU,
          max: OU
        })]
      })
    }));
    var MU = eU(1970),
      xU = eU(42257),
      vU = eU(15),
      PU = eU(2825),
      dU = eU(1621),
      Uj = eU(42487),
      jj = eU(1466),
      ej = eU(1173),
      nj = eU(66505),
      Fj = eU(66484),
      Oj = eU(66514);

    function pj(UU) {
      let {
        moments: jU
      } = UU;
      const {
        t: eU
      } = (0, fU.P)(), {
        isTouchScreen: nU
      } = (0, vU.p)(["isTouchScreen"]), {
        bedLost: FU,
        stamp: OU
      } = jU;
      return (0, cU.jsxs)(cU.Fragment, {
        children: [null !== FU && (0, cU.jsx)("div", {
          className: "BedwarsBedLostEdge"
        }, FU), null !== OU && (0, cU.jsx)(Oj.e, {
          place: nU ? "BelowCrosshair" : "OverHotbar",
          children: (0, cU.jsxs)("div", {
            className: "BedwarsFinalKillStamp",
            children: [(0, cU.jsxs)(dU.c, {
              as: "b",
              level: 3,
              className: "BedwarsFinalKillLabel SmallTextBold",
              children: [(0, cU.jsx)(WU.c, {
                name: "skull"
              }), eU(`${SU.d}finalKill`)]
            }), (0, cU.jsx)("span", {
              className: "SmallTextBold",
              children: OU.victimName
            })]
          }, OU.id)
        })]
      })
    }

    function Kj(UU) {
      let {
        myTeam: jU
      } = UU;
      const {
        t: eU
      } = (0, fU.P)();
      return (0, cU.jsxs)("div", {
        className: "BedwarsBedLostBanner",
        children: [(0, cU.jsxs)("div", {
          className: "BedwarsBedLostTitle FullyFancyText",
          children: [(0, cU.jsx)("span", {
            className: "BedwarsBedLostItem",
            children: (0, cU.jsx)(DU.c, {
              itemName: (0, SU.f)(jU),
              amount: 0
            })
          }), eU(`${SU.d}yourBedDestroyed`)]
        }), (0, cU.jsx)("div", {
          className: "BedwarsBedLostSub SmallTextBold",
          children: eU(`${SU.d}noMoreRespawns`)
        })]
      })
    }

    function Tj(UU) {
      let {
        hud: jU,
        wire: eU,
        moments: FU,
        matchEvents: OU,
        onToastsUnder: pU
      } = UU;
      const [KU, wU] = (0, nU.useState)(null), [qU, uU] = (0, nU.useState)(null), {
        top: AU
      } = (0, Uj.K)(qU, KU), {
        isTouchScreen: lU
      } = (0, vU.p)(["isTouchScreen"]), JU = (0, ej.o)(jj.q) && lU;
      (0, nj.b)(qU, AU), (0, Fj.d)(qU, AU, pU);
      const [, , , WU, , aU, zU, fU, tU] = eU, HU = null !== FU.toast && (0, cU.jsx)(Jj, {
        toast: FU.toast
      }, `toast-${FU.toast.id}`), DU = "scheduled" === fU[0] && (0 === zU.length || jU.shrinkAt < jU.scheduleAt[0]);
      return (0, cU.jsxs)("div", {
        ref: wU,
        className: "BedwarsTopHud",
        style: null === AU ? void 0 : {
          top: AU
        },
        children: [(0, cU.jsxs)("div", {
          ref: uU,
          className: "BedwarsTopStatus",
          children: [(0, cU.jsx)("div", {
            className: "BedwarsTeamStrip",
            children: (0, SU.E)(aU, WU).map((UU => (0, cU.jsx)(wj, {
              team: UU,
              mine: UU[0] === WU,
              flashing: FU.flashes.has(UU[0])
            }, UU[0])))
          }), (0, cU.jsxs)("div", {
            className: TU()("BedwarsPhaseRow", {
              Events: OU
            }),
            children: [zU.length > 0 && !DU && (0, cU.jsx)(qj, {
              phase: zU[0][0],
              endsAt: jU.scheduleAt[0]
            }), "collapsing" === fU[0] && (0, cU.jsx)(Aj, {
              endsAt: 0
            }), DU && (0, cU.jsx)(Aj, {
              endsAt: jU.shrinkAt
            }), null !== tU && (0, cU.jsx)(uj, {
              matchEvent: tU,
              endsAt: jU.matchEventAt
            })]
          }), JU && (0, cU.jsxs)("div", {
            className: "BedwarsToastSlot",
            children: [(0, cU.jsx)(Jj, {
              toast: lj,
              sizer: !0
            }), HU]
          })]
        }), null !== FU.bedLost && (0, cU.jsx)(Kj, {
          myTeam: WU
        }, `bed-${FU.bedLost}`), !JU && HU]
      })
    }

    function wj(UU) {
      let {
        team: jU,
        mine: eU,
        flashing: nU
      } = UU;
      const {
        t: FU
      } = (0, fU.P)(), {
        isTouchScreen: OU
      } = (0, vU.p)(["isTouchScreen"]), [pU, KU, wU, qU, uU] = jU, AU = "gone" !== KU;
      return (0, cU.jsxs)(dU.c, {
        level: 3,
        className: TU()("BedwarsTeamChip", {
          Mine: eU,
          Out: uU,
          NoBed: !AU && !uU,
          Flash: nU
        }),
        style: (0, SU.n)(pU),
        children: [uU && (0, cU.jsx)(WU.c, {
          name: "xmark",
          className: "BedwarsTeamChipX"
        }), !uU && AU && (0, cU.jsx)("span", {
          className: "BedwarsTeamChipBed",
          children: (0, cU.jsx)(DU.c, {
            itemName: (0, SU.f)(pU),
            amount: 0
          })
        }), !uU && !AU && (0, cU.jsx)("span", {
          className: "BedwarsTeamChipCount",
          children: wU
        }), !uU && qU > 1 && (0, cU.jsx)("span", {
          className: "BedwarsTeamChipPips",
          children: Array.from({
            length: qU
          }, ((UU, jU) => (0, cU.jsx)("i", {
            className: TU()({
              On: jU < wU
            })
          }, jU)))
        }), eU && !OU && (0, cU.jsx)("span", {
          className: "BedwarsYouTag",
          children: FU(`${SU.d}you`)
        })]
      })
    }

    function qj(UU) {
      let {
        phase: jU,
        endsAt: eU
      } = UU;
      const {
        t: nU
      } = (0, fU.P)(), FU = (0, RU.g)(eU), OU = (0, SU.z)(jU);
      return (0, cU.jsxs)(dU.c, {
        level: 3,
        surface: "hud",
        className: TU()("BedwarsPhaseChip SmallTextBold", {
          Red: "bedsGone" === jU,
          Pulse: FU <= 10
        }),
        children: [null !== OU && (0, cU.jsx)("span", {
          className: "BedwarsPhaseItem",
          children: (0, cU.jsx)(DU.c, {
            itemName: OU,
            amount: 0
          })
        }), null === OU && (0, cU.jsx)(WU.c, {
          name: (0, SU.y)(jU),
          className: "BedwarsPhaseIcon"
        }), (0, cU.jsx)("span", {
          children: (0, SU.g)(nU, jU)
        }), (0, cU.jsx)("b", {
          children: (0, RU.b)(FU)
        })]
      })
    }

    function uj(UU) {
      let {
        matchEvent: jU,
        endsAt: eU
      } = UU;
      const {
        t: nU
      } = (0, fU.P)(), FU = (0, RU.g)(eU), [OU, pU, , KU, wU] = jU, qU = nU(`${SU.d}matchEvent_${OU}`), uU = "running" === pU;
      return (0, cU.jsxs)(dU.c, {
        level: 3,
        surface: "hud",
        className: TU()("BedwarsPhaseChip BedwarsEventChip SmallTextBold", {
          Pulse: !uU && FU <= 10
        }),
        style: {
          "--event": wU
        },
        children: [(0, cU.jsx)("span", {
          className: "BedwarsEventIcon",
          children: (0, cU.jsx)(PU.d, {
            icon: KU,
            style: {
              color: wU,
              fontSize: "1em"
            }
          })
        }), !uU && (0, cU.jsx)("span", {
          children: nU(`${SU.d}matchEventIn`, {
            name: qU
          })
        }), uU && (0, cU.jsxs)(cU.Fragment, {
          children: [(0, cU.jsx)("span", {
            className: "BedwarsEventName",
            children: qU
          }), (0, cU.jsx)(WU.c, {
            name: "shield-halved",
            className: "BedwarsEventSafeIcon"
          }), (0, cU.jsx)("span", {
            className: "BedwarsEventSafe",
            children: nU(`${SU.d}bedsSafe`)
          })]
        }), (0, cU.jsx)("b", {
          children: (0, RU.b)(FU)
        })]
      })
    }

    function Aj(UU) {
      let {
        endsAt: jU
      } = UU;
      const {
        t: eU
      } = (0, fU.P)(), nU = (0, RU.g)(jU);
      return (0, cU.jsxs)(dU.c, {
        level: 3,
        surface: "hud",
        className: TU()("BedwarsPhaseChip Red SmallTextBold", {
          Pulse: 0 !== jU && nU <= 10
        }),
        children: [(0, cU.jsx)(WU.c, {
          name: "triangle-exclamation",
          className: "BedwarsPhaseIcon"
        }), (0, cU.jsx)("span", {
          children: eU(0 === jU ? `${SU.d}arenaCollapsing` : `${SU.d}arenaCollapse`)
        }), 0 !== jU && (0, cU.jsx)("b", {
          children: (0, RU.b)(nU)
        })]
      })
    }
    const lj = {
      id: 0,
      at: 0,
      accent: {
        tone: "Red"
      },
      iconItem: (0, SU.f)("Red"),
      title: "\xa0",
      sub: ""
    };

    function Jj(UU) {
      let {
        toast: jU,
        sizer: eU = !1
      } = UU;
      const {
        accent: nU,
        iconItem: FU,
        icon: OU = "arrow-up",
        title: pU,
        sub: KU
      } = jU, wU = "team" in nU ? nU.team : null;
      return (0, cU.jsxs)(dU.c, {
        level: 3,
        surface: "hud",
        className: TU()("BedwarsToast SmallTextBold", "tone" in nU ? nU.tone : "Team", {
          BedwarsToastSizer: eU
        }),
        style: null === wU ? void 0 : (0, SU.n)(wU),
        "aria-hidden": eU || void 0,
        children: [null !== FU && (0, cU.jsx)("span", {
          className: "BedwarsToastItem",
          children: (0, cU.jsx)(DU.c, {
            itemName: FU,
            amount: 0
          })
        }), null === FU && (0, cU.jsx)(WU.c, {
          name: OU,
          className: "BedwarsToastIcon"
        }), (0, cU.jsx)("span", {
          className: "BedwarsToastTitle",
          children: pU
        }), "" !== KU && (0, cU.jsx)("span", {
          className: "BedwarsToastSub",
          children: KU
        })]
      })
    }
    var Wj = eU(1424),
      aj = eU(4340),
      zj = eU(42433),
      fj = eU(66520);
    const tj = "BedwarsWalletAboveBars";
    let Hj = 1;

    function Dj() {
      const UU = (0, aj.h)("currencyAmounts");
      return UU ? (0, cU.jsx)(zj.g, {
        placement: "statBars",
        children: (0, cU.jsx)(Rj, {
          currencies: UU
        })
      }) : null
    }

    function Rj(UU) {
      let {
        currencies: jU
      } = UU;
      const [eU, FU] = (0, nU.useState)(null), [OU, pU] = (0, nU.useState)(null), KU = function(UU, jU) {
        const [eU, FU] = (0, nU.useState)(!1);
        return (0, nU.useLayoutEffect)((() => {
          const eU = null === UU || void 0 === UU ? void 0 : UU.closest(".BottomScreenStatBarList");
          if (!UU || !jU || !eU) return;
          const nU = () => {
            const nU = eU.getBoundingClientRect(),
              OU = eU.querySelector(".BottomScreenStatBarWrapper"),
              pU = nU.left + jU.getBoundingClientRect().width,
              KU = OU ? OU.getBoundingClientRect().left - 8 : nU.right;
            FU(KU - pU < UU.scrollWidth)
          };
          nU();
          const OU = new ResizeObserver(nU);
          OU.observe(eU), OU.observe(UU), OU.observe(jU);
          const pU = new MutationObserver(nU);
          return pU.observe(eU, {
            childList: !0
          }), () => {
            OU.disconnect(), pU.disconnect()
          }
        }), [UU, jU]), (0, nU.useEffect)((() => (document.body.classList.toggle(tj, eU), () => {
          document.body.classList.remove(tj)
        })), [eU]), eU
      }(eU, OU), qU = function(UU) {
        const jU = (0, JU.h)("inventory", SU.t),
          eU = (0, nU.useRef)(!1);
        null === jU ? eU.current = !1 : !eU.current && (0, SU.u)(UU, jU) && (eU.current = !0);
        const FU = eU.current ? jU : null;
        return (0, nU.useMemo)((() => (0, SU.I)(UU, FU)), [UU, FU])
      }(jU), uU = function(UU) {
        var jU, eU;
        const FU = (0, Wj.g)((0, AU.i)(), wU.q.SHOP),
          [OU, pU] = (0, nU.useState)([]),
          KU = (0, nU.useRef)({}),
          TU = (0, nU.useRef)({}),
          qU = (0, nU.useRef)(0);
        (0, nU.useEffect)((() => {
          let jU = !1;
          for (const nU of SU.c) {
            const OU = UU[nU],
              pU = KU.current[nU];
            var eU;
            if (KU.current[nU] = OU, void 0 !== pU && OU > pU && !FU) TU.current[nU] = (null !== (eU = TU.current[nU]) && void 0 !== eU ? eU : 0) + OU - pU, jU = !0
          }
          jU && (window.clearTimeout(qU.current), qU.current = window.setTimeout((() => {
            const UU = performance.now(),
              jU = SU.c.flatMap((jU => {
                var eU;
                const nU = null !== (eU = TU.current[jU]) && void 0 !== eU ? eU : 0;
                return nU > 0 ? [{
                  id: Hj++,
                  currency: jU,
                  amount: nU,
                  until: UU + 1200
                }] : []
              }));
            TU.current = {}, pU((eU => [...eU.filter((jU => {
              let {
                until: eU
              } = jU;
              return eU > UU
            })), ...jU]))
          }), 600))
        }), [UU, FU]), (0, nU.useEffect)((() => () => {
          window.clearTimeout(qU.current)
        }), []);
        const uU = performance.now(),
          lU = OU.filter((UU => {
            let {
              until: jU
            } = UU;
            return jU > uU
          }));
        return (0, fj.e)(null !== (jU = null === (eU = lU[0]) || void 0 === eU ? void 0 : eU.until) && void 0 !== jU ? jU : 0), lU
      }((0, nU.useMemo)((() => (0, SU.I)(jU, null)), [jU]));
      return (0, cU.jsxs)(cU.Fragment, {
        children: [(0, cU.jsx)("span", {
          ref: pU,
          className: "BedwarsWalletReach"
        }), (0, cU.jsx)("div", {
          ref: FU,
          className: TU()("BedwarsWallet", {
            AboveBars: KU
          }),
          children: SU.c.map((UU => {
            const jU = qU[UU];
            return (0, cU.jsxs)(dU.c, {
              level: 3,
              surface: "hud",
              className: TU()("BedwarsWalletChip", {
                Zero: 0 === jU
              }),
              children: [(0, cU.jsx)("span", {
                className: "BedwarsWalletIcon",
                children: (0, cU.jsx)(DU.c, {
                  itemName: UU,
                  amount: 0
                })
              }), (0, cU.jsx)("span", {
                className: "BedwarsWalletAmount SmallTextBold",
                children: jU
              }), uU.filter((jU => jU.currency === UU)).map((UU => (0, cU.jsx)("span", {
                className: "BedwarsWalletFloater SmallTextBold",
                children: `+${UU.amount}`
              }, UU.id)))]
            }, UU)
          }))
        })]
      })
    }
    var Lj = eU(42501),
      Sj = eU(66528);
    const cj = {
      shown: null,
      waiting: []
    };

    function Nj(UU) {
      if (UU.length <= 4) return UU;
      const jU = UU.reduce(((UU, jU) => jU.at < UU.at ? jU : UU));
      return UU.filter((UU => UU !== jU))
    }
    let Xj = 1;

    function oj(UU, jU) {
      var eU, FU;
      const {
        t: OU
      } = (0, fU.P)(), pU = (0, HU.q)(), KU = (0, HU.m)(), [TU, wU] = (0, nU.useState)(cj), qU = (0, nU.useRef)(0), uU = (0, nU.useRef)(0);
      (0, nU.useEffect)((() => {
        if (jU) return () => {
          uU.current = performance.now()
        }
      }), [jU]);
      const [, AU] = (0, nU.useReducer)((UU => UU + 1), 0), [lU, WU] = (0, nU.useState)(new Map), [aU, zU] = (0, nU.useState)(null), [tU, DU] = (0, nU.useState)(null), RU = (0, nU.useRef)(null);
      RU.current ??= Ej(UU.get("hud"));
      const LU = UU => {
        const jU = performance.now();
        wU((eU => function(UU, jU) {
          return {
            ...UU,
            waiting: Nj([...UU.waiting, jU])
          }
        }(eU, {
          ...UU,
          id: Xj++,
          at: jU
        })))
      };
      (0, Lj.e)((() => {
        const UU = performance.now(),
          jU = qU.current <= UU;
        qU.current = UU + 4e3, jU && AU()
      }));
      const cU = UU => {
          WU((jU => new Map(jU).set(UU, performance.now() + 1600)))
        },
        XU = (0, nU.useRef)(null);
      (0, JU.b)("localPlayerAliveSet", (jU => {
        var eU;
        if (!jU) return void(XU.current ??= performance.now());
        const nU = UU.get("death"),
          FU = XU.current;
        if (XU.current = null, null === FU || !nU || !(0, Sj.e)(nU.at, FU)) return;
        const [, KU, TU, uU, AU, lU, , , JU] = nU.wire;
        if (JU || "match" !== (null === (eU = UU.get("hud").wire) || void 0 === eU ? void 0 : eU[0])) return;
        const WU = "player" === KU && "" !== TU,
          aU = {
            id: Xj++,
            at: performance.now(),
            accent: WU ? {
              team: AU
            } : {
              tone: "Red"
            },
            iconItem: WU && "" !== lU ? lU : null,
            icon: "skull",
            title: WU ? OU("respawnPage:killedBy", {
              name: pU(uU)
            }) : oU(OU, KU),
            sub: WU ? lU : "" === uU ? "" : OU(`${NU}lastHitBy`, {
              name: pU(uU)
            })
          };
        qU.current = 0, wU((UU => function(UU, jU) {
          return {
            shown: {
              toast: jU,
              until: jU.at + 3e3
            },
            waiting: UU.waiting
          }
        }(UU, aU)))
      })), (0, MU.f)(gU("bedDestroyed"), (UU => {
        if (!UU) return;
        const [, jU, eU, , nU, , FU] = UU.wire;
        FU ? zU({
          until: performance.now() + 2500,
          value: UU.seq
        }) : (cU(jU), "phase" !== eU && LU({
          accent: {
            team: jU
          },
          iconItem: (0, SU.f)(jU),
          title: OU(`${SU.d}bedDestroyed`, {
            team: (0, SU.k)(OU, jU)
          }),
          sub: "" === nU ? "" : OU(`${SU.d}byPlayer`, {
            name: pU(nU)
          })
        }))
      })), (0, MU.f)(gU("teamEliminated"), (jU => {
        var eU;
        const nU = null === (eU = UU.get("hud").wire) || void 0 === eU ? void 0 : eU[3];
        if (!jU || jU.wire[1] === nU) return;
        const FU = jU.wire[1];
        cU(FU), LU({
          accent: {
            team: FU
          },
          iconItem: (0, SU.f)(FU),
          title: OU(`${SU.d}teamEliminated`, {
            team: (0, SU.k)(OU, FU)
          }),
          sub: ""
        })
      })), (0, MU.f)(gU("finalKills"), (UU => {
        const jU = UU.at(-1);
        jU && jU.wire[1] === KU && DU({
          until: performance.now() + 1800,
          value: {
            id: jU.seq,
            victimName: pU(jU.wire[5])
          }
        })
      })), (0, MU.f)(gU("upgrade"), (UU => {
        if (!UU) return;
        const [, jU, eU, nU, FU] = UU.wire;
        if (jU === KU) return;
        const TU = (0, SU.q)(OU, nU, FU);
        LU({
          accent: {
            tone: "Cyan"
          },
          iconItem: null,
          title: "" === jU ? OU(`${SU.d}upgradeFree`, {
            upgrade: TU
          }) : OU(`${SU.d}upgradeBought`, {
            name: pU(eU),
            upgrade: TU
          }),
          sub: ""
        })
      })), (0, MU.f)(gU("hud"), (UU => {
        var jU;
        const eU = Ej(UU),
          nU = performance.now();
        if ("match" === (null === (jU = UU.wire) || void 0 === jU ? void 0 : jU[0]))
          for (const [pU, KU] of null !== (FU = RU.current) && void 0 !== FU ? FU : []) {
            var FU;
            !eU.has(pU) && KU <= nU + 2e3 && LU({
              accent: {
                tone: "bedsGone" === pU ? "Red" : "Cyan"
              },
              iconItem: (0, SU.z)(pU),
              title: (0, SU.g)(OU, pU),
              sub: OU(`${SU.d}phaseReached_${pU}`)
            })
          }
        RU.current = eU
      }));
      const EU = performance.now(),
        BU = qU.current > EU,
        ZU = BU || jU,
        {
          shown: rU
        } = TU,
        YU = null !== rU && rU.until > EU;
      (0, nU.useEffect)((() => {
        const UU = performance.now();
        wU((eU => function(UU, jU, eU) {
          const {
            shown: nU,
            waiting: FU
          } = UU, OU = null !== nU && nU.until > jU;
          if (eU > jU) return OU ? {
            shown: null,
            waiting: Nj([nU.toast, ...FU])
          } : UU;
          if (OU) return UU;
          const pU = FU.filter((UU => {
            let {
              at: nU
            } = UU;
            return jU - Math.max(nU, eU) < 15e3
          }));
          if (0 === pU.length) return null === nU && 0 === FU.length ? UU : cj;
          const [KU, ...TU] = pU;
          return {
            shown: {
              toast: KU,
              until: jU + (TU.length > 0 ? 2e3 : 3e3)
            },
            waiting: TU
          }
        }(eU, UU, jU ? 1 / 0 : Math.max(qU.current, uU.current))))
      }), [TU, YU, BU, jU]);
      const IU = new Map([...lU].filter((UU => {
          let [, jU] = UU;
          return jU > EU
        }))),
        GU = [YU ? rU.until : 0, ...IU.values(), null !== (eU = null === aU || void 0 === aU ? void 0 : aU.until) && void 0 !== eU ? eU : 0, null !== (FU = null === tU || void 0 === tU ? void 0 : tU.until) && void 0 !== FU ? FU : 0, BU && TU.waiting.length > 0 ? qU.current : 0].filter((UU => UU > EU));
      return (0, fj.e)(GU.length > 0 ? Math.min(...GU) : 0), {
        toast: YU && !ZU ? rU.toast : null,
        flashes: IU,
        bedLost: aU && aU.until > EU ? aU.value : null,
        stamp: tU && tU.until > EU ? tU.value : null
      }
    }

    function Ej(UU) {
      var jU, eU;
      return new Map((null !== (jU = null === (eU = UU.wire) || void 0 === eU ? void 0 : eU[6]) && void 0 !== jU ? jU : []).map(((jU, eU) => {
        let [nU] = jU;
        return [nU, UU.scheduleAt[eU]]
      })))
    }

    function Bj(UU) {
      let {
        store: jU,
        mode: eU
      } = UU;
      const FU = (0, LU.h)(jU, "hud"),
        OU = (0, HU.o)(),
        [pU, KU] = (0, nU.useState)(!1),
        TU = oj(jU, pU),
        {
          t: wU
        } = (0, fU.P)();
      ! function(UU, jU) {
        (0, nU.useEffect)((() => (0, xU.q)({
          mark: (eU, nU) => function(UU, jU, eU, nU) {
            const FU = null === jU.victim.id ? (0, SU.C)(jU.withItem) : null;
            if (null !== FU) return {
              tag: null,
              className: "BedwarsBedRow",
              victimName: nU(`${SU.d}bedRow`, {
                team: (0, SU.k)(nU, FU)
              })
            };
            const OU = jU.killer.id !== jU.victim.id && UU.get("leaderboard").some((UU => {
              let [eU] = UU;
              return eU === jU.killer.id
            }));
            return UU.get("finalKills").some((UU => {
              let {
                at: nU,
                wire: FU
              } = UU;
              return FU[4] === jU.victim.id && (!OU || FU[1] === jU.killer.id) && Math.abs(nU - eU) < 1e3
            })) ? {
              tag: nU(`${SU.d}finalTag`),
              className: null,
              victimName: null
            } : null
          }(UU, eU, nU, jU)
        })), [UU, jU]), (0, MU.f)(gU("finalKills"), xU.l)
      }(jU, wU);
      const qU = FU.wire;
      if (!qU || "match" !== qU[0] || OU) return null;
      const uU = qU[4];
      return (0, cU.jsxs)("div", {
        className: "BedwarsHud",
        children: [(0, cU.jsx)(Tj, {
          hud: FU,
          wire: qU,
          moments: TU,
          matchEvents: eU.matchEvents,
          onToastsUnder: KU
        }), !uU && (0, cU.jsxs)(cU.Fragment, {
          children: [eU.wallet && (0, cU.jsx)(Dj, {}), (0, cU.jsx)(pj, {
            moments: TU
          })]
        })]
      })
    }
    var Zj = eU(66532),
      rj = eU(39640),
      Yj = eU(66538);

    function Ij(UU) {
      var jU;
      let {
        store: eU,
        state: nU,
        noTierLossKey: FU
      } = UU;
      const {
        t: OU
      } = (0, fU.P)(), pU = (0, HU.q)(), KU = (0, Sj.h)((0, LU.h)(eU, "death"), nU.alive), wU = (0, LU.h)(eU, "hud").wire, qU = BU(eU);
      (0, rj.f)(nU.showing);
      const [, uU = "other", AU = "", lU = "", JU = "", WU = "", aU = []] = null !== KU && void 0 !== KU ? KU : [], zU = "player" === uU && "" !== AU, tU = null === wU || void 0 === wU || null === (jU = wU[5].find((UU => {
        let [jU] = UU;
        return jU === wU[3]
      }))) || void 0 === jU ? void 0 : jU[1], RU = zU && (0, cU.jsxs)(cU.Fragment, {
        children: [WU && (0, cU.jsxs)(cU.Fragment, {
          children: [(0, cU.jsx)("span", {
            className: "BedwarsDeathItem",
            children: (0, cU.jsx)(DU.c, {
              itemName: WU,
              amount: 0
            })
          }), (0, cU.jsx)("span", {
            className: "BedwarsDeathWeapon",
            children: WU
          }), (0, cU.jsx)("span", {
            children: "\xb7"
          })]
        }), (0, cU.jsx)(rU, {
          team: JU
        }), (0, cU.jsx)("span", {
          children: (0, SU.k)(OU, JU)
        })]
      }), XU = !zU && "" !== lU && OU(`${NU}lastHitBy`, {
        name: pU(lU)
      });
      return (0, cU.jsxs)("div", {
        className: "BedwarsDeathCard MatchDeathCard",
        style: zU ? (0, SU.n)(JU) : void 0,
        children: [qU && (0, cU.jsx)(dU.c, {
          level: 3,
          surface: "panel",
          className: "BedwarsDeathResult",
          children: (0, cU.jsx)(ZU, {
            result: qU
          })
        }), (0, cU.jsx)(Yj.d, {
          killerId: zU ? AU : null,
          eyebrow: zU && OU(`${NU}killedBy`),
          title: zU ? pU(lU) : oU(OU, uU),
          detail: RU || XU,
          state: nU
        }), (0, cU.jsxs)("div", {
          className: "BedwarsDeathLife",
          children: [wU && tU && (0, cU.jsxs)(dU.c, {
            as: "span",
            level: 3,
            surface: "card",
            className: TU()("BedwarsDeathChip SmallTextBold", "gone" === tU ? "Bad" : "Good"),
            children: [(0, cU.jsx)(rU, {
              team: wU[3],
              gone: "gone" === tU
            }), OU("gone" === tU ? `${NU}bedGoneLastLife` : `${NU}bedSafe`)]
          }), KU && aU.map((UU => (0, cU.jsx)(Gj, {
            loss: UU
          }, UU[0]))), KU && 0 === aU.length && (0, cU.jsx)(dU.c, {
            as: "span",
            level: 3,
            surface: "card",
            className: "BedwarsDeathChip SmallTextBold Dim",
            children: OU(`${NU}${FU}`)
          })]
        }), (0, cU.jsx)("div", {
          className: "BedwarsDeathStatus FullyFancyText",
          children: nU.status
        })]
      })
    }

    function Gj(UU) {
      let {
        loss: [jU, eU, nU]
      } = UU;
      const {
        t: FU
      } = (0, fU.P)();
      return (0, cU.jsxs)(dU.c, {
        as: "span",
        level: 3,
        surface: "card",
        className: "BedwarsDeathChip SmallTextBold",
        children: ["" !== nU && (0, cU.jsx)("span", {
          className: "BedwarsDeathItem",
          children: (0, cU.jsx)(DU.c, {
            itemName: `${nU} ${jU}`,
            amount: 0
          })
        }), FU(`${NU}tool_${jU}`), ": ", (0, cU.jsx)("s", {
          children: eU
        }), "" !== nU && ` \u2192 ${nU}`]
      })
    }

    function hj(UU) {
      var jU;
      let {
        store: eU,
        actions: FU,
        showing: OU
      } = UU;
      const {
        t: pU
      } = (0, fU.P)(), KU = (0, LU.h)(eU, "hud").wire, TU = (0, LU.h)(eU, "eliminations"), wU = (0, LU.h)(eU, "leaderboard"), qU = BU(eU), uU = (0, HU.m)(), [AU, lU] = (0, nU.useState)(null);
      (0, nU.useLayoutEffect)((() => {
        const UU = null === AU || void 0 === AU ? void 0 : AU.parentElement;
        if (!AU || !UU) return;
        const jU = () => {
          UU.style.setProperty("--bwCardWidth", `${AU.offsetWidth+1}px`);
          const jU = [...UU.querySelectorAll(".RespawnActionLabel")].some((UU => UU.offsetHeight > 1.6 * parseFloat(getComputedStyle(UU).fontSize)));
          UU.classList.toggle("BedwarsEliminatedWrapped", jU)
        };
        jU();
        const eU = new ResizeObserver(jU);
        eU.observe(AU), eU.observe(UU);
        const nU = UU.querySelector(".BedwarsEliminatedActions");
        return nU && eU.observe(nU), () => {
          eU.disconnect()
        }
      }), [AU]);
      const JU = null !== KU && (null !== qU || "match" === KU[0] && KU[4]) && "" !== KU[3];
      if ((0, rj.f)(OU && JU), !KU || !JU) return (0, cU.jsx)(cU.Fragment, {
        children: FU
      });
      const aU = KU[3],
        zU = null === (jU = TU.find((UU => UU.wire[1] === aU))) || void 0 === jU ? void 0 : jU.wire,
        tU = wU.find((UU => UU[0] === uU));
      return (0, cU.jsxs)("div", {
        className: "BedwarsEliminated",
        children: [(0, cU.jsxs)(dU.c, {
          level: 3,
          surface: "panel",
          ref: lU,
          className: "BedwarsEliminatedCard",
          children: [qU && (0, cU.jsx)(ZU, {
            result: qU
          }), !qU && (0, cU.jsxs)(cU.Fragment, {
            children: [(0, cU.jsxs)("div", {
              className: "BedwarsEliminatedTitle FullyFancyText",
              children: [(0, cU.jsx)(WU.c, {
                name: "skull"
              }), pU(`${NU}eliminated`)]
            }), (0, cU.jsxs)("div", {
              className: "BedwarsEliminatedPlace FullyFancyText",
              children: [zU && (0, cU.jsxs)(cU.Fragment, {
                children: ["#", zU[2], " ", (0, cU.jsx)("span", {
                  children: pU(`${NU}ofTeams`, {
                    teams: String(zU[3])
                  })
                })]
              }), !zU && (0, cU.jsx)("span", {
                children: pU(`${NU}teamPlaysOn`)
              })]
            })]
          }), tU && (0, cU.jsxs)("div", {
            className: "BedwarsEliminatedStats",
            children: [(0, cU.jsx)(HU.l, {
              surface: "card",
              value: String(tU[4]),
              label: pU(`${NU}finalKills`)
            }), (0, cU.jsx)(HU.l, {
              surface: "card",
              value: String(tU[5]),
              label: pU(`${NU}bedsBroken`)
            }), (0, cU.jsx)(HU.l, {
              surface: "card",
              value: String(tU[3]),
              label: pU(`${NU}kills`)
            })]
          })]
        }), (0, cU.jsx)("div", {
          className: "BedwarsEliminatedActions",
          children: FU
        })]
      })
    }
    var Vj = eU(3087),
      yj = eU(39588),
      ij = eU(6806),
      gj = eU(42438),
      Qj = eU(39368),
      Cj = eU(7146),
      mj = eU(66542);

    function kj(UU) {
      var jU;
      let {
        store: eU
      } = UU;
      const FU = (0, LU.h)(eU, "roundEnd"),
        [OU, , , pU = ""] = null !== (jU = (0, LU.h)(eU, "hud").wire) && void 0 !== jU ? jU : [],
        KU = (0, JU.j)("localPlayerAlive"),
        TU = (0, RU.g)(FU.lobbyAt),
        wU = (0, HU.o)(),
        [qU, uU] = (0, nU.useState)(0),
        {
          isUiHidden: AU
        } = (0, vU.p)(["isUiHidden"]),
        lU = !1 === (0, ij.m)(),
        WU = "roundEnd" === FU.wire[0] && "ended" === OU && KU && TU > 0 && !wU && qU !== FU.lobbyAt && !AU && lU;
      return (0, rj.o)(WU), (0, cU.jsx)(Qj.c, {
        showing: WU,
        globallyUniqueKey: "BedwarsResults",
        children: "roundEnd" === FU.wire[0] && (0, cU.jsx)(sj, {
          wire: FU.wire,
          myTeam: pU,
          secondsLeft: TU,
          close: () => {
            uU(FU.lobbyAt)
          }
        })
      })
    }

    function sj(UU) {
      let {
        wire: jU,
        myTeam: eU,
        secondsLeft: FU,
        close: OU
      } = UU;
      const {
        t: pU
      } = (0, fU.P)(), KU = (0, gj.d)(), wU = (0, yj.j)(), [qU] = (0, nU.useState)((() => performance.now())), uU = (0, rj.i)(qU), [, AU, , lU, JU, aU, tU, DU, RU, LU] = jU;
      return (0, cU.jsx)(Cj.d, {
        close: OU,
        togglePointerLock: !1,
        closeOnPressBackground: !1,
        className: "BedwarsResultsScreen MatchResultsScreen",
        children: (0, cU.jsxs)("section", {
          className: TU()("BedwarsResults", "win" === AU ? "Won" : "Lost"),
          role: "dialog",
          "aria-modal": "true",
          "aria-labelledby": "bedwarsResultsTitle",
          children: [(0, cU.jsxs)("header", {
            id: "bedwarsResultsTitle",
            className: "BedwarsResultsTop",
            children: [(0, cU.jsx)(HU.i, {
              children: EU(pU, jU)
            }), "spectated" !== AU && "" !== lU && (0, cU.jsx)("div", {
              className: "BedwarsResultsWhy SmallTextBold",
              style: (0, SU.n)(lU),
              children: pU(`${NU}teamWins`, {
                team: (0, SU.k)(pU, lU)
              })
            })]
          }), (0, cU.jsxs)("div", {
            className: "BedwarsResultsMid",
            children: [aU && (0, cU.jsx)(bj, {
              mvp: aU
            }), "spectated" !== AU && (0, cU.jsxs)("div", {
              className: "BedwarsResultsYou",
              children: [(0, cU.jsx)(HU.l, {
                surface: "hud",
                value: String(DU),
                label: pU(`${NU}finalKills`)
              }), (0, cU.jsx)(HU.l, {
                surface: "hud",
                value: String(RU),
                label: pU(`${NU}bedsBroken`)
              }), (0, cU.jsx)(HU.l, {
                surface: "hud",
                value: String(tU),
                label: pU(`${NU}kills`)
              })]
            }), JU.length > 0 && (0, cU.jsx)("ol", {
              className: "BedwarsResultsPlaces",
              children: JU.map((UU => (0, cU.jsx)(Mj, {
                entry: UU,
                mine: UU[0] === eU && "spectated" !== AU
              }, UU[0])))
            })]
          }), (0, cU.jsxs)("div", {
            className: "BedwarsResultsActions",
            children: [(0, cU.jsxs)(zU.T, {
              onClick: Vj.f,
              disabled: !uU,
              touchPressOn: "pointerup",
              children: [(0, cU.jsx)(WU.c, {
                name: "door-open"
              }), " ", pU(`${NU}leave`)]
            }), (0, cU.jsx)(zU.f, {
              onClick: OU,
              disabled: !uU,
              touchPressOn: "pointerup",
              children: pU("sessionBasedGame:stayInLobby")
            }), (0, cU.jsxs)(zU.o, {
              className: "BedwarsResultsPlayAgain",
              onClick: KU,
              disabled: !uU,
              padDefaultFocus: !0,
              touchPressOn: "pointerup",
              children: [(0, cU.jsx)(mj.d, {
                secondsLeft: FU,
                totalSeconds: Math.round(LU / 1e3),
                done: !1
              }), pU("respawnPage:playAgain")]
            })]
          }), null !== wU && (0, cU.jsx)(yj.h, {
            offer: wU
          })]
        })
      })
    }

    function bj(UU) {
      let {
        mvp: [jU, eU, nU, , , FU, OU]
      } = UU;
      const {
        t: pU
      } = (0, fU.P)(), KU = (0, HU.q)();
      return (0, cU.jsxs)(dU.c, {
        level: 3,
        surface: "panel",
        className: "BedwarsResultsMvp",
        style: (0, SU.n)(nU),
        children: [(0, cU.jsx)("span", {
          className: "BedwarsResultsCrown",
          children: (0, cU.jsx)(WU.c, {
            name: "crown"
          })
        }), (0, cU.jsx)("div", {
          className: "BedwarsResultsMvpHead",
          children: (0, cU.jsx)(HU.e, {
            playerId: jU
          })
        }), (0, cU.jsx)("div", {
          className: "BedwarsResultsMvpLabel SmallTextBold",
          children: pU(`${NU}mvp`)
        }), (0, cU.jsx)("div", {
          className: "BedwarsResultsMvpName SmallTextBold",
          children: KU(eU)
        }), (0, cU.jsx)("div", {
          className: "BedwarsResultsMvpStats SmallTextBold",
          children: pU(`${NU}mvpStats`, {
            finalKills: String(FU),
            beds: String(OU)
          })
        })]
      })
    }

    function Mj(UU) {
      let {
        entry: [jU, eU],
        mine: nU
      } = UU;
      const {
        t: FU
      } = (0, fU.P)();
      return (0, cU.jsxs)("li", {
        className: TU()("BedwarsResultsPlace SmallTextBold", {
          Mine: nU
        }),
        style: (0, SU.n)(jU),
        children: [(0, cU.jsxs)("span", {
          className: "BedwarsResultsPlaceNumber",
          children: ["#", eU]
        }), (0, cU.jsx)(rU, {
          team: jU
        }), (0, cU.jsx)("span", {
          className: "BedwarsResultsPlaceTeam",
          children: (0, SU.k)(FU, jU)
        })]
      })
    }

    function xj(UU) {
      var jU, eU;
      let {
        store: FU,
        mode: pU
      } = UU;
      const KU = "lobby" !== (null !== (jU = null === (eU = (0, LU.h)(FU, "hud").wire) || void 0 === eU ? void 0 : eU[0]) && void 0 !== jU ? jU : "lobby");
      return (0, Zj.b)(KU), (0, nU.useEffect)((() => {
        const UU = (0, OU.J)((UU => (0, cU.jsx)(Ij, {
            store: FU,
            state: UU,
            noTierLossKey: pU.noTierLossKey
          })), {
            closesOnRespawn: !0
          }),
          jU = (0, OU.D)(((UU, jU) => (0, cU.jsx)(hj, {
            store: FU,
            actions: UU,
            showing: jU
          })));
        return () => {
          UU(), jU()
        }
      }), [FU, pU.noTierLossKey]), (0, cU.jsx)(kj, {
        store: FU
      })
    }

    function vj(UU) {
      return (0, cU.jsxs)(cU.Fragment, {
        children: [(0, cU.jsx)(Bj, {
          ...UU
        }), (0, cU.jsx)(xj, {
          ...UU
        }), (0, cU.jsx)(sU, {
          ...UU
        })]
      })
    }
    const Pj = "BedwarsUi";
    class dj {
      constructor(UU) {
        this.mode = UU, this.store = new QU, this.votes = null, this.unregisterUi = null
      }
      open(UU) {
        let jU = arguments.length > 1 && void 0 !== arguments[1] ? arguments[1] : null;
        document.body.classList.add(Pj);
        const eU = (0, pU.f)(UU);
        this.votes = eU, this.unregisterUi = (0, OU.K)((0, nU.createElement)(nU.Fragment, null, (0, nU.createElement)(vj, {
          store: this.store,
          votes: eU,
          mode: this.mode
        }), jU), {
          content: (0, nU.createElement)(YU, {
            store: this.store,
            titleKey: this.mode.boardTitleKey
          })
        })
      }
      close() {
        var UU, jU;
        document.body.classList.remove(Pj), null === (UU = this.unregisterUi) || void 0 === UU || UU.call(this), this.unregisterUi = null, null === (jU = this.votes) || void 0 === jU || jU.dispose(), this.votes = null
      }
      Gu(UU, jU) {
        if (this.store.Gu(UU, jU) && UU === FU) {
          var eU;
          const UU = this.store.get("lobby").wire;
          null === (eU = this.votes) || void 0 === eU || eU.onCards("lobby" === UU[0] ? UU[7] : [])
        }
      }
    }
  },
  39440: (UU, jU, eU) => {
    eU.d(jU, {
      C: () => TU,
      E: () => qU,
      I: () => fU,
      c: () => OU,
      d: () => FU,
      f: () => KU,
      g: () => uU,
      k: () => wU,
      n: () => pU,
      q: () => WU,
      t: () => aU,
      u: () => tU,
      y: () => lU,
      z: () => AU
    });
    var nU = eU(474);
    const FU = "bedwarsHud:",
      OU = ["Coal", "Iron Bar", "Diamond", "Moonstone"];

    function pU(UU) {
      if ("" !== UU) return {
        "--team": (0, nU.V)(UU),
        "--teamText": (0, nU.W)(UU)
      }
    }

    function KU(UU) {
      return `${(0,nU.U)(UU)} Bed`
    }

    function TU(UU) {
      const jU = /^_?(\w+) Bed$/.exec(UU);
      return jU ? (0, nU.K)(jU[1]) : null
    }

    function wU(UU, jU) {
      return UU(`${FU}team_${jU}`)
    }

    function qU(UU, jU) {
      return [...UU.filter((UU => {
        let [eU] = UU;
        return eU === jU
      })), ...UU.filter((UU => {
        let [eU] = UU;
        return eU !== jU
      }))]
    }

    function uU(UU, jU) {
      return UU(`${FU}phase_${jU}`)
    }

    function AU(UU) {
      switch (UU) {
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

    function lU(UU) {
      return "slowerRespawns" === UU ? "hourglass" : "shield-halved"
    }
    const JU = new Set(["armour", "damage", "generator", "fortune", "bedTrap"]);

    function WU(UU, jU, eU) {
      return JU.has(jU) ? UU(`${FU}upgrade_${jU}`, {
        level: (0, nU.N)(eU)
      }) : UU("alarm" === jU && eU >= 2 ? `${FU}upgrade_recallAlarm` : `${FU}upgrade_${jU}`)
    }

    function aU(UU) {
      return UU.chest ? null : OU.map((jU => {
        let eU = 0;
        for (const FU of UU.player) {
          var nU;
          if ((null === FU || void 0 === FU ? void 0 : FU.name) === jU) eU += null !== (nU = FU.amount) && void 0 !== nU ? nU : 1
        }
        return eU
      })).join(",")
    }

    function zU(UU) {
      return UU.split(",").map(Number)
    }

    function fU(UU, jU) {
      const eU = null === jU ? void 0 : zU(jU);
      return Object.fromEntries(OU.map(((jU, nU) => {
        var FU;
        const OU = UU[jU],
          pU = null !== (FU = null === OU || void 0 === OU ? void 0 : OU.amount) && void 0 !== FU ? FU : 0,
          KU = null === OU || void 0 === OU ? void 0 : OU.inventoryAmount;
        return [jU, eU && void 0 !== KU ? Math.max(0, pU + eU[nU] - KU) : pU]
      })))
    }

    function tU(UU, jU) {
      const eU = zU(jU);
      return OU.every(((jU, nU) => {
        var FU;
        return (null === (FU = UU[jU]) || void 0 === FU ? void 0 : FU.inventoryAmount) === eU[nU]
      }))
    }
  },
  66432: (UU, jU, eU) => {
    eU.d(jU, {
      d: () => KU
    });
    var nU = eU(474),
      FU = eU(42736),
      OU = eU(45106);
    const pU = ["Leaf Bed", "_Leaf Bed Head", ...nU.Jc.flatMap((UU => [`${UU} Bed`, `_${UU} Bed Head`, `${UU} Strongbed`, `_${UU} Strongbed Head`]))];

    function KU() {
      let UU;
      return {
        onCreate(jU) {
          UU = jU
        },
        altVetoBlocks: pU,
        onPlayerAttemptAltAction(jU, eU, nU, pU, KU, TU) {
          var wU;
          if ((0, FU.c)(UU.getMetaInfo(KU).rootName) && !UU.isEntityInteractable(TU) && (0, OU.d)(null === (wU = UU.yV(jU)) || void 0 === wU ? void 0 : wU.typeObj.type)) return "preventAction"
        }
      }
    }
  },
  42736: (UU, jU, eU) => {
    function nU(UU) {
      return UU.includes("Leaf Bed")
    }

    function FU(UU) {
      return / Bed(?: Head)?(?:\||$)/.test(UU) && !nU(UU)
    }

    function OU(UU) {
      return UU.includes(" Strongbed")
    }

    function pU(UU) {
      return nU(UU) || FU(UU) || OU(UU)
    }
    eU.d(jU, {
      c: () => pU,
      g: () => nU,
      i: () => OU,
      l: () => FU
    })
  }
};
Object.freeze(modules);
for (const UU in modules) Object.freeze(modules[UU]);