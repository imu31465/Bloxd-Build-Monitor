export const id = 293;
export const ids = [293];
export const modules = {
  39416: (II, JI, iI) => {
    iI.d(JI, {
      d: () => KI,
      e: () => cI,
      f: () => yI
    });
    var pI = iI(66),
      rI = iI(453),
      mI = iI(4376),
      EI = iI(1639),
      gI = iI(2008),
      wI = iI(1908),
      MI = iI(1566),
      uI = iI(12),
      xI = iI(1441),
      kI = iI(39422),
      eI = iI(39431),
      PI = iI(39464);
    const DI = ["", "postMatch:potgKill", "postMatch:potgDoubleKill", "postMatch:potgTripleKill", "postMatch:potgQuadKill"];

    function LI(II, JI) {
      const iI = 0 === II.kills ? null : JI(1 === II.kills && II.finalKill ? "postMatch:potgFinalKill" : DI[Math.min(II.kills, DI.length - 1)]);
      if (0 === II.beds) return null !== iI && void 0 !== iI ? iI : "";
      if (null === iI) return 1 === II.beds ? JI("postMatch:potgBedBreak") : JI("postMatch:potgBedBreaks", {
        count: String(II.beds)
      });
      const pI = 1 === II.beds ? JI("postMatch:potgBedBreakJoined") : JI("postMatch:potgBedBreaks", {
        count: String(II.beds)
      });
      return JI("postMatch:potgKillsAndBeds", {
        kills: iI,
        beds: pI
      })
    }
    var XI = iI(39471),
      HI = iI(1453);
    let qI = null;
    const hI = new Set;

    function ZI() {
      const II = yI(),
        JI = function() {
          const [II, JI] = (0, pI.useState)(qI);
          return (0, pI.useEffect)((() => {
            const II = () => {
              JI(qI)
            };
            return hI.add(II), II(), () => {
              hI.delete(II)
            }
          }), []), II
        }(),
        iI = (0, XI.j)(),
        rI = (0, kI.c)(),
        {
          isUiHidden: mI
        } = (0, uI.o)(["isUiHidden"]);
      return null === II || JI === II.key || iI || rI || mI ? null : II
    }

    function KI() {
      const II = ZI(),
        JI = function() {
          const {
            isTouchScreen: II,
            menuStack: JI
          } = (0, uI.o)(["isTouchScreen", "menuStack"]);
          return !II && (0, xI.g)(JI) && !(0, xI.h)(JI, rI.r.SHOP) && !(0, xI.h)(JI, rI.r.WORLD_CODE)
        }(),
        {
          crosshairGameView: iI
        } = (0, uI.o)(["crosshairGameView"]);
      return null === II || !JI || iI ? null : (0, HI.jsx)("div", {
        className: "MatchReplayMenuRow",
        children: (0, HI.jsx)(cI, {
          offer: II,
          close: () => {
            ! function(II) {
              qI = II;
              for (const JI of hI) JI()
            }(II.key)
          }
        })
      })
    }

    function yI() {
      const II = (0, mI.m)("matchReplay");
      return null !== II && (0, eI.d)(II.key) ? null : II
    }

    function cI(II) {
      let {
        offer: JI,
        close: iI
      } = II;
      const {
        t: pI
      } = (0, MI.D)();
      return (0, HI.jsxs)(EI.d, {
        level: 2,
        surface: "hud",
        className: "MatchReplayCard",
        children: [null !== JI.play && (0, HI.jsxs)("div", {
          className: "MatchReplayCardText",
          children: [(0, HI.jsx)("div", {
            className: "MatchReplayCardTitle SmallTextBold",
            children: pI("postMatch:playOfTheGame", {
              name: JI.play.name
            })
          }), (0, HI.jsx)("div", {
            className: "MatchReplayCardPlay SmallTextLight",
            children: LI(JI.play, pI)
          })]
        }), (0, HI.jsxs)(gI.k, {
          className: "MatchReplayCardWatch",
          onClick: () => {
            var II, iI;
            (0, eI.i)(JI.key, null !== (II = null === (iI = JI.play) || void 0 === iI ? void 0 : iI.playerEntityId) && void 0 !== II ? II : null).catch(PI.d)
          },
          analyticsClick: {
            id: "post_match.watch_replay"
          },
          touchPressOn: "pointerup",
          children: [(0, HI.jsx)(wI.d, {
            name: "play"
          }), " ", null !== JI.play ? pI("postMatch:watch") : pI("postMatch:watchMatch")]
        }), void 0 !== iI && (0, HI.jsx)(gI.l, {
          className: "MatchReplayCardClose",
          onClick: iI,
          touchPressOn: "pointerup"
        })]
      })
    }
  },
  42517: (II, JI, iI) => {
    iI.d(JI, {
      c: () => EI
    });
    var pI = iI(12286),
      rI = iI(2734),
      mI = iI(2002);

    function EI(II) {
      (0, rI.e)("shotDamageToShow", II);
      const JI = (0, pI.j)(II);
      (0, mI.d)("yourAttackHit", JI), (0, mI.d)("localGunHitmarker", II), (0, mI.d)("damagedByOtherPlayer", JI)
    }
  },
  42463: (II, JI, iI) => {
    iI.d(JI, {
      c: () => wI
    });
    var pI = iI(128),
      rI = iI(12),
      mI = iI(2734),
      EI = iI(1821),
      gI = iI(2083);

    function wI() {
      const II = (0, gI.useNavigatePreserveSearch)(),
        {
          gameNameWithVariation: JI,
          review: iI
        } = (0, mI.n)("connectedGame");
      return () => {
        iI ? (0, gI.navigateToHomePage)() : (0, EI.db)((() => {
          (0, rI.k)("inGameReplay"), II((0, pI.d)(JI))
        }), "video_start")
      }
    }
  },
  45273: (II, JI, iI) => {
    function pI(II) {
      return "CubeBlock" === II || "SlabBlock" === II || "StairsBlock" === II
    }

    function rI(II) {
      return pI(II) || "TwoDBlock" === II
    }
    iI.d(JI, {
      b: () => pI,
      e: () => rI
    })
  },
  66800: (II, JI, iI) => {
    iI.d(JI, {
      c: () => BJ
    });
    var pI = iI(66);
    const rI = "bedwarsLobby";
    var mI = iI(4411),
      EI = iI(66808),
      gI = iI(1427),
      wI = iI.n(gI),
      MI = iI(453),
      uI = iI(441),
      xI = iI(756),
      kI = iI(1429),
      eI = iI(12451),
      PI = iI(2734),
      DI = iI(1908),
      LI = iI(2640),
      XI = iI(2008),
      HI = iI(1566),
      qI = iI(66815),
      hI = iI(66818),
      ZI = iI(2821),
      KI = iI(42480),
      yI = iI(66823),
      cI = iI(39124),
      nI = iI(1453);
    const CI = "bedwarsOverlays:",
      FI = {
        void: `${CI}diedVoid`,
        fall: `${CI}diedFall`,
        mob: `${CI}diedMob`,
        other: "respawnPage:youDied"
      };

    function NI(II, JI) {
      return II(FI["player" === JI ? "other" : JI])
    }

    function AI(II, JI) {
      const [, iI, pI, rI, mI] = JI;
      return "spectated" === iI ? "" === rI ? II(`${CI}matchOver`) : II(`${CI}teamWins`, {
        team: (0, cI.k)(II, rI)
      }) : "win" === iI ? II(`${CI}victory`) : 0 === pI || mI.length <= 2 ? II(`${CI}defeat`) : II(`${CI}placeTitle`, {
        place: String(pI)
      })
    }

    function VI(II) {
      var JI;
      const iI = null === (JI = (0, yI.h)(II, "hud").wire) || void 0 === JI ? void 0 : JI[0],
        {
          wire: pI,
          lobbyAt: rI
        } = (0, yI.h)(II, "roundEnd"),
        mI = (0, KI.i)(rI) > 0;
      return "ended" === iI && "roundEnd" === pI[0] && "spectated" !== pI[1] && mI ? pI : null
    }

    function bI(II) {
      let {
        result: JI
      } = II;
      const {
        t: iI
      } = (0, HI.D)(), pI = JI[3];
      return (0, nI.jsxs)("div", {
        className: wI()("BedwarsResultHeading", {
          Won: "win" === JI[1]
        }),
        children: [(0, nI.jsx)("div", {
          className: "BedwarsResultHeadingTitle FullyFancyText",
          children: AI(iI, JI)
        }), "" !== pI && (0, nI.jsx)("div", {
          className: "BedwarsResultHeadingWinner SmallTextBold",
          style: (0, cI.l)(pI),
          children: iI(`${CI}teamWins`, {
            team: (0, cI.k)(iI, pI)
          })
        })]
      })
    }

    function WI(II) {
      let {
        team: JI,
        gone: iI = !1
      } = II;
      return (0, nI.jsx)("span", {
        className: wI()("BedwarsBedIcon", {
          Gone: iI
        }),
        children: (0, nI.jsx)(ZI.e, {
          itemName: (0, cI.e)(JI),
          amount: 0
        })
      })
    }

    function GI(II) {
      var JI;
      let {
        store: iI,
        titleKey: pI
      } = II;
      const {
        t: rI
      } = (0, HI.D)(), EI = (0, yI.h)(iI, "leaderboard"), gI = (0, yI.h)(iI, "spectators"), uI = (0, hI.j)(), [, xI = "", PI = "", LI = "", , ZI = []] = null !== (JI = (0, yI.h)(iI, "hud").wire) && void 0 !== JI ? JI : [], KI = ZI.filter((II => II[3] > 0)), FI = (0, cI.C)(KI, LI);
      return (0, nI.jsx)(qI.g, {
        titleId: "bedwarsBoardTitle",
        title: rI(`${CI}${pI}`),
        className: wI()("BedwarsBoard", {
          BedwarsBoardCols3: oI(ZI.length)
        }),
        leading: (0, nI.jsxs)(XI.Q, {
          className: "BedwarsBoardLeave",
          onClick: () => {
            (0, eI.b)()
          },
          children: [(0, nI.jsx)(DI.d, {
            name: "arrow-left"
          }), " ", rI(`${CI}leave`)]
        }),
        meta: (0, nI.jsxs)(nI.Fragment, {
          children: [xI && (0, nI.jsx)("span", {
            children: xI
          }), PI && (0, nI.jsx)("span", {
            className: "BedwarsBoardMutation",
            children: PI
          })]
        }),
        footer: (0, nI.jsxs)(nI.Fragment, {
          children: [(0, nI.jsx)("span", {
            className: "BedwarsBoardWatching",
            children: gI.length > 0 && (0, nI.jsxs)(nI.Fragment, {
              children: [(0, nI.jsx)(DI.d, {
                name: "eye"
              }), " ", rI(`${CI}watching`, {
                count: gI.length
              }), " ", (0, nI.jsx)("span", {
                className: "BedwarsBoardWatchingNames",
                children: gI.map(uI).join(", ")
              })]
            })
          }), (0, nI.jsx)(XI.g, {
            onClick: () => {
              (0, mI.n)(), kI.b.openPage(MI.r.LOBBY_LEADERBOARD)
            },
            children: rI(`${CI}lobbyAndPlayers`)
          })]
        }),
        children: FI.map((II => (0, nI.jsx)(jI, {
          team: II,
          mine: II[0] === LI,
          rows: EI.filter((JI => JI[2] === II[0]))
        }, II[0])))
      })
    }

    function jI(II) {
      let {
        team: [JI, iI, pI, , rI],
        mine: mI,
        rows: EI
      } = II;
      const {
        t: gI
      } = (0, HI.D)(), MI = (0, hI.j)(), uI = (0, hI.h)(), xI = (0, PI.n)("lobbyLeaderboardRows"), kI = (0, PI.n)("players"), eI = [{
        key: "name",
        header: (0, nI.jsxs)("span", {
          className: "MatchBoardTeam",
          children: [(0, nI.jsxs)("span", {
            className: "BedwarsBoardTeamName",
            children: [(0, nI.jsx)(WI, {
              team: JI,
              gone: "gone" === iI
            }), (0, cI.k)(gI, JI), mI && (0, nI.jsxs)("span", {
              className: "MatchBoardYou",
              children: [" \xb7 ", gI(`${CI}you`)]
            })]
          }), (0, nI.jsxs)("span", {
            className: "BedwarsBoardBed",
            children: ["gone" !== iI && (0, nI.jsxs)(nI.Fragment, {
              children: [(0, nI.jsx)(DI.d, {
                name: "check"
              }), " ", gI(`${CI}bed`)]
            }), "gone" === iI && !rI && gI(`${CI}alive`, {
              players: String(pI)
            }), "gone" === iI && rI && gI(`${CI}out`)]
          })]
        })
      }, {
        key: "kills",
        header: (0, nI.jsx)("abbr", {
          title: gI(`${CI}kills`),
          children: gI(`${CI}killsShort`)
        })
      }, {
        key: "finalKills",
        header: (0, nI.jsx)("abbr", {
          title: gI(`${CI}finalKills`),
          children: gI(`${CI}finalKillsShort`)
        })
      }, {
        key: "beds",
        header: (0, nI.jsx)("abbr", {
          title: gI(`${CI}bedsBroken`),
          children: gI(`${CI}bedsShort`)
        })
      }];
      return (0, nI.jsx)(qI.f, {
        card: !0,
        className: wI()("BedwarsBoardCard", {
          Mine: mI
        }),
        columns: eI,
        teamStyle: (0, cI.l)(JI),
        rows: EI,
        getRowKey: II => II[0],
        renderRow: II => {
          let [JI, iI, , pI, rI, mI, EI] = II;
          return (0, nI.jsx)(qI.c, {
            playerId: JI,
            name: fI(kI.byId[JI], MI(iI)),
            mine: JI === uI,
            dead: "alive" !== EI,
            note: sI(xI[JI]),
            values: [pI, rI, mI]
          })
        }
      })
    }

    function oI(II) {
      return 3 === II || 5 === II || 6 === II
    }

    function fI(II, JI) {
      var iI;
      if ((null === II || void 0 === II ? void 0 : II.name) !== JI) return JI;
      const pI = null === (iI = II.cosmetics) || void 0 === iI ? void 0 : iI.nameColour;
      return (0, nI.jsx)(LI.c, {
        text: (0, uI.n)(II.ranks, JI, pI === xI.e ? void 0 : pI)
      })
    }

    function sI(II) {
      var JI, iI;
      const pI = null === II || void 0 === II || null === (JI = II.values) || void 0 === JI ? void 0 : JI.rank,
        rI = null === II || void 0 === II || null === (iI = II.values) || void 0 === iI ? void 0 : iI.mmrDisplay;
      return void 0 === pI || void 0 === rI ? null : (0, nI.jsxs)(nI.Fragment, {
        children: [(0, nI.jsx)(LI.c, {
          text: pI
        }), " \xb7 ", (0, nI.jsx)(LI.c, {
          text: rI
        })]
      })
    }
    var tI = iI(66827);
    const SI = ["bedDestroyed", "teamEliminated", "upgrade", "alarm", "death"];

    function TI(II) {
      return `bedwars:${II}`
    }
    class dI extends yI.d {
      constructor() {
        super(TI, {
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
      jx(II, JI) {
        switch (II) {
          case "bedwarsHud":
            return this.receiveHud(JI), !0;
          case rI: {
            const II = JI;
            return this.set("lobby", {
              wire: II,
              startsAt: "lobby" === II[0] ? (0, tI.b)(II[2], this.get("lobby").startsAt) : 0
            }), !0
          }
          case "bedwarsRoundEnd": {
            const II = JI;
            return this.set("roundEnd", {
              wire: II,
              lobbyAt: "roundEnd" === II[0] ? performance.now() + II[9] : 0
            }), !0
          }
          case "bedwarsLeaderboard": {
            const [II, iI] = JI;
            return this.set("leaderboard", II), this.set("spectators", iI), !0
          }
          case "bedwarsEvent":
            return this.receiveEvent(JI), !0;
          default:
            return !1
        }
      }
      receiveHud(II) {
        var JI, iI;
        const pI = this.get("hud"),
          rI = (null === (JI = pI.wire) || void 0 === JI ? void 0 : JI[0]) === II[0];
        if (pI.wire && !rI && "lobby" === II[0]) {
          for (const II of SI) this.set(II, null);
          this.set("eliminations", [])
        }
        const mI = new Map(rI && pI.wire ? pI.wire[6].map(((II, JI) => {
            let [iI] = II;
            return [iI, pI.scheduleAt[JI]]
          })) : []),
          [EI, gI] = II[7],
          wI = II[8],
          MI = rI ? null === (iI = pI.wire) || void 0 === iI ? void 0 : iI[8] : null,
          uI = null !== wI && (null === MI || void 0 === MI ? void 0 : MI[0]) === wI[0] && MI[1] === wI[1];
        this.set("hud", {
          wire: II,
          scheduleAt: II[6].map((II => {
            var JI;
            let [iI, pI] = II;
            return (0, tI.b)(pI, null !== (JI = mI.get(iI)) && void 0 !== JI ? JI : 0)
          })),
          shrinkAt: "scheduled" === EI ? (0, tI.b)(gI, pI.shrinkAt) : 0,
          matchEventAt: null === wI ? 0 : (0, tI.b)(wI[2], uI ? pI.matchEventAt : 0)
        })
      }
      receiveEvent(II) {
        switch (II[0]) {
          case "finalKill":
            this.set("finalKills", [...this.get("finalKills").slice(-11), this.entry(II)]);
            break;
          case "bedDestroyed":
            this.set("bedDestroyed", this.entry(II));
            break;
          case "teamEliminated": {
            const JI = this.entry(II);
            this.set("teamEliminated", JI), this.set("eliminations", [...this.get("eliminations"), JI]);
            break
          }
          case "upgrade":
            this.set("upgrade", this.entry(II));
            break;
          case "alarm":
            this.set("alarm", this.entry(II));
            break;
          case "death":
            this.set("death", this.entry(II))
        }
      }
    }
    var aI = iI(66832),
      OI = iI(66838),
      YI = iI(66852);

    function RI(II) {
      let {
        store: JI,
        votes: iI,
        mode: pI
      } = II;
      const rI = (0, yI.h)(JI, "lobby");
      if ("lobby" !== rI.wire[0]) return null;
      const mI = rI.wire;
      return (0, nI.jsx)(aI.e, {
        status: (0, nI.jsx)(QI, {
          wire: mI,
          startsAt: rI.startsAt
        }),
        cards: mI[7].length > 0 && (0, nI.jsx)(YI.b, {
          maps: mI[7],
          myVoteWeight: mI[8],
          mapAdd: mI[9],
          votes: iI,
          imageDir: pI.mapImageDir,
          className: "BedwarsVoteStrip",
          mutationLabel: II => "" === II ? null : II
        })
      })
    }
    const QI = (0, pI.memo)((function(II) {
      let {
        wire: JI,
        startsAt: iI
      } = II;
      const [, pI, , rI, mI, EI, gI] = JI, {
        t: wI
      } = (0, HI.D)();
      return (0, nI.jsxs)(OI.j, {
        waiting: "waiting" === pI,
        startsAt: iI,
        children: [EI.length > 0 && (0, nI.jsxs)("span", {
          className: "BedwarsLobbyTeams",
          children: [(0, nI.jsx)("span", {
            className: "BedwarsLobbyPads",
            children: EI.map((II => {
              let [JI, iI, pI] = II;
              return (0, nI.jsx)(OI.e, {
                className: "BedwarsLobbyPad",
                label: gI === JI ? (0, cI.k)(wI, JI) : void 0,
                title: (0, cI.k)(wI, JI),
                count: iI,
                cap: pI,
                mine: gI === JI,
                style: (0, cI.l)(JI)
              }, JI)
            }))
          }), (0, nI.jsx)(OI.k, {
            onPad: "" !== gI
          })]
        }), 0 === EI.length && (0, nI.jsx)(OI.g, {
          count: rI,
          max: mI
        })]
      })
    }));
    var UI = iI(2002),
      lI = iI(42262),
      vI = iI(12),
      zI = iI(2803),
      BI = iI(1639),
      IJ = iI(42503),
      JJ = iI(1477),
      iJ = iI(1182),
      pJ = iI(66854),
      rJ = iI(66843),
      mJ = iI(66856);

    function EJ(II) {
      let {
        moments: JI
      } = II;
      const {
        t: iI
      } = (0, HI.D)(), {
        isTouchScreen: pI
      } = (0, vI.o)(["isTouchScreen"]), {
        bedLost: rI,
        stamp: mI
      } = JI;
      return (0, nI.jsxs)(nI.Fragment, {
        children: [null !== rI && (0, nI.jsx)("div", {
          className: "BedwarsBedLostEdge"
        }, rI), null !== mI && (0, nI.jsx)(mJ.e, {
          place: pI ? "BelowCrosshair" : "OverHotbar",
          children: (0, nI.jsxs)("div", {
            className: "BedwarsFinalKillStamp",
            children: [(0, nI.jsxs)(BI.d, {
              as: "b",
              level: 3,
              className: "BedwarsFinalKillLabel SmallTextBold",
              children: [(0, nI.jsx)(DI.d, {
                name: "skull"
              }), iI(`${cI.d}finalKill`)]
            }), (0, nI.jsx)("span", {
              className: "SmallTextBold",
              children: mI.victimName
            })]
          }, mI.id)
        })]
      })
    }

    function gJ(II) {
      let {
        myTeam: JI
      } = II;
      const {
        t: iI
      } = (0, HI.D)();
      return (0, nI.jsxs)("div", {
        className: "BedwarsBedLostBanner",
        children: [(0, nI.jsxs)("div", {
          className: "BedwarsBedLostTitle FullyFancyText",
          children: [(0, nI.jsx)("span", {
            className: "BedwarsBedLostItem",
            children: (0, nI.jsx)(ZI.e, {
              itemName: (0, cI.e)(JI),
              amount: 0
            })
          }), iI(`${cI.d}yourBedDestroyed`)]
        }), (0, nI.jsx)("div", {
          className: "BedwarsBedLostSub SmallTextBold",
          children: iI(`${cI.d}noMoreRespawns`)
        })]
      })
    }

    function wJ(II) {
      let {
        hud: JI,
        wire: iI,
        moments: rI,
        matchEvents: mI,
        onToastsUnder: EI
      } = II;
      const [gI, MI] = (0, pI.useState)(null), [uI, xI] = (0, pI.useState)(null), {
        top: kI
      } = (0, IJ.E)(uI, gI), {
        isTouchScreen: eI
      } = (0, vI.o)(["isTouchScreen"]), PI = (0, iJ.n)(JJ.t) && eI;
      (0, pJ.d)(uI, kI), (0, rJ.b)(uI, kI, EI);
      const [, , , DI, , LI, XI, HI, qI] = iI, hI = null !== rI.toast && (0, nI.jsx)(PJ, {
        toast: rI.toast
      }, `toast-${rI.toast.id}`), ZI = "scheduled" === HI[0] && (0 === XI.length || JI.shrinkAt < JI.scheduleAt[0]);
      return (0, nI.jsxs)("div", {
        ref: MI,
        className: "BedwarsTopHud",
        style: null === kI ? void 0 : {
          top: kI
        },
        children: [(0, nI.jsxs)("div", {
          ref: xI,
          className: "BedwarsTopStatus",
          children: [(0, nI.jsx)("div", {
            className: "BedwarsTeamStrip",
            children: (0, cI.C)(LI, DI).map((II => (0, nI.jsx)(MJ, {
              team: II,
              mine: II[0] === DI,
              flashing: rI.flashes.has(II[0])
            }, II[0])))
          }), (0, nI.jsxs)("div", {
            className: wI()("BedwarsPhaseRow", {
              Events: mI
            }),
            children: [XI.length > 0 && !ZI && (0, nI.jsx)(uJ, {
              phase: XI[0][0],
              endsAt: JI.scheduleAt[0]
            }), "collapsing" === HI[0] && (0, nI.jsx)(kJ, {
              endsAt: 0
            }), ZI && (0, nI.jsx)(kJ, {
              endsAt: JI.shrinkAt
            }), null !== qI && (0, nI.jsx)(xJ, {
              matchEvent: qI,
              endsAt: JI.matchEventAt
            })]
          }), PI && (0, nI.jsxs)("div", {
            className: "BedwarsToastSlot",
            children: [(0, nI.jsx)(PJ, {
              toast: eJ,
              sizer: !0
            }), hI]
          })]
        }), null !== rI.bedLost && (0, nI.jsx)(gJ, {
          myTeam: DI
        }, `bed-${rI.bedLost}`), !PI && hI]
      })
    }

    function MJ(II) {
      let {
        team: JI,
        mine: iI,
        flashing: pI
      } = II;
      const {
        t: rI
      } = (0, HI.D)(), {
        isTouchScreen: mI
      } = (0, vI.o)(["isTouchScreen"]), [EI, gI, MI, uI, xI] = JI, kI = "gone" !== gI;
      return (0, nI.jsxs)(BI.d, {
        level: 3,
        className: wI()("BedwarsTeamChip", {
          Mine: iI,
          Out: xI,
          NoBed: !kI && !xI,
          Flash: pI
        }),
        style: (0, cI.l)(EI),
        children: [xI && (0, nI.jsx)(DI.d, {
          name: "xmark",
          className: "BedwarsTeamChipX"
        }), !xI && kI && (0, nI.jsx)("span", {
          className: "BedwarsTeamChipBed",
          children: (0, nI.jsx)(ZI.e, {
            itemName: (0, cI.e)(EI),
            amount: 0
          })
        }), !xI && !kI && (0, nI.jsx)("span", {
          className: "BedwarsTeamChipCount",
          children: MI
        }), !xI && uI > 1 && (0, nI.jsx)("span", {
          className: "BedwarsTeamChipPips",
          children: Array.from({
            length: uI
          }, ((II, JI) => (0, nI.jsx)("i", {
            className: wI()({
              On: JI < MI
            })
          }, JI)))
        }), iI && !mI && (0, nI.jsx)("span", {
          className: "BedwarsYouTag",
          children: rI(`${cI.d}you`)
        })]
      })
    }

    function uJ(II) {
      let {
        phase: JI,
        endsAt: iI
      } = II;
      const {
        t: pI
      } = (0, HI.D)(), rI = (0, KI.i)(iI), mI = (0, cI.x)(JI);
      return (0, nI.jsxs)(BI.d, {
        level: 3,
        surface: "hud",
        className: wI()("BedwarsPhaseChip SmallTextBold", {
          Red: "bedsGone" === JI,
          Pulse: rI <= 10
        }),
        children: [null !== mI && (0, nI.jsx)("span", {
          className: "BedwarsPhaseItem",
          children: (0, nI.jsx)(ZI.e, {
            itemName: mI,
            amount: 0
          })
        }), null === mI && (0, nI.jsx)(DI.d, {
          name: (0, cI.w)(JI),
          className: "BedwarsPhaseIcon"
        }), (0, nI.jsx)("span", {
          children: (0, cI.h)(pI, JI)
        }), (0, nI.jsx)("b", {
          children: (0, KI.d)(rI)
        })]
      })
    }

    function xJ(II) {
      let {
        matchEvent: JI,
        endsAt: iI
      } = II;
      const {
        t: pI
      } = (0, HI.D)(), rI = (0, KI.i)(iI), [mI, EI, , gI, MI] = JI, uI = pI(`${cI.d}matchEvent_${mI}`), xI = "running" === EI;
      return (0, nI.jsxs)(BI.d, {
        level: 3,
        surface: "hud",
        className: wI()("BedwarsPhaseChip BedwarsEventChip SmallTextBold", {
          Pulse: !xI && rI <= 10
        }),
        style: {
          "--event": MI
        },
        children: [(0, nI.jsx)("span", {
          className: "BedwarsEventIcon",
          children: (0, nI.jsx)(zI.b, {
            icon: gI,
            style: {
              color: MI,
              fontSize: "1em"
            }
          })
        }), !xI && (0, nI.jsx)("span", {
          children: pI(`${cI.d}matchEventIn`, {
            name: uI
          })
        }), xI && (0, nI.jsxs)(nI.Fragment, {
          children: [(0, nI.jsx)("span", {
            className: "BedwarsEventName",
            children: uI
          }), (0, nI.jsx)(DI.d, {
            name: "shield-halved",
            className: "BedwarsEventSafeIcon"
          }), (0, nI.jsx)("span", {
            className: "BedwarsEventSafe",
            children: pI(`${cI.d}bedsSafe`)
          })]
        }), (0, nI.jsx)("b", {
          children: (0, KI.d)(rI)
        })]
      })
    }

    function kJ(II) {
      let {
        endsAt: JI
      } = II;
      const {
        t: iI
      } = (0, HI.D)(), pI = (0, KI.i)(JI);
      return (0, nI.jsxs)(BI.d, {
        level: 3,
        surface: "hud",
        className: wI()("BedwarsPhaseChip Red SmallTextBold", {
          Pulse: 0 !== JI && pI <= 10
        }),
        children: [(0, nI.jsx)(DI.d, {
          name: "triangle-exclamation",
          className: "BedwarsPhaseIcon"
        }), (0, nI.jsx)("span", {
          children: iI(0 === JI ? `${cI.d}arenaCollapsing` : `${cI.d}arenaCollapse`)
        }), 0 !== JI && (0, nI.jsx)("b", {
          children: (0, KI.d)(pI)
        })]
      })
    }
    const eJ = {
      id: 0,
      at: 0,
      accent: {
        tone: "Red"
      },
      iconItem: (0, cI.e)("Red"),
      title: "\xa0",
      sub: ""
    };

    function PJ(II) {
      let {
        toast: JI,
        sizer: iI = !1
      } = II;
      const {
        accent: pI,
        iconItem: rI,
        icon: mI = "arrow-up",
        title: EI,
        sub: gI
      } = JI, MI = "team" in pI ? pI.team : null;
      return (0, nI.jsxs)(BI.d, {
        level: 3,
        surface: "hud",
        className: wI()("BedwarsToast SmallTextBold", "tone" in pI ? pI.tone : "Team", {
          BedwarsToastSizer: iI
        }),
        style: null === MI ? void 0 : (0, cI.l)(MI),
        "aria-hidden": iI || void 0,
        children: [null !== rI && (0, nI.jsx)("span", {
          className: "BedwarsToastItem",
          children: (0, nI.jsx)(ZI.e, {
            itemName: rI,
            amount: 0
          })
        }), null === rI && (0, nI.jsx)(DI.d, {
          name: mI,
          className: "BedwarsToastIcon"
        }), (0, nI.jsx)("span", {
          className: "BedwarsToastTitle",
          children: EI
        }), "" !== gI && (0, nI.jsx)("span", {
          className: "BedwarsToastSub",
          children: gI
        })]
      })
    }
    var DJ = iI(1441),
      LJ = iI(4376),
      XJ = iI(42458),
      HJ = iI(66865);
    const qJ = "BedwarsWalletAboveBars";
    let hJ = 1;

    function ZJ() {
      const II = (0, LJ.m)("currencyAmounts");
      return II ? (0, nI.jsx)(XJ.f, {
        placement: "statBars",
        children: (0, nI.jsx)(KJ, {
          currencies: II
        })
      }) : null
    }

    function KJ(II) {
      let {
        currencies: JI
      } = II;
      const [iI, rI] = (0, pI.useState)(null), [mI, EI] = (0, pI.useState)(null), gI = function(II, JI) {
        const [iI, rI] = (0, pI.useState)(!1);
        return (0, pI.useLayoutEffect)((() => {
          const iI = null === II || void 0 === II ? void 0 : II.closest(".BottomScreenStatBarList");
          if (!II || !JI || !iI) return;
          const pI = () => {
            const pI = iI.getBoundingClientRect(),
              mI = iI.querySelector(".BottomScreenStatBarWrapper"),
              EI = pI.left + JI.getBoundingClientRect().width,
              gI = mI ? mI.getBoundingClientRect().left - 8 : pI.right;
            rI(gI - EI < II.scrollWidth)
          };
          pI();
          const mI = new ResizeObserver(pI);
          mI.observe(iI), mI.observe(II), mI.observe(JI);
          const EI = new MutationObserver(pI);
          return EI.observe(iI, {
            childList: !0
          }), () => {
            mI.disconnect(), EI.disconnect()
          }
        }), [II, JI]), (0, pI.useEffect)((() => (document.body.classList.toggle(qJ, iI), () => {
          document.body.classList.remove(qJ)
        })), [iI]), iI
      }(iI, mI), uI = function(II) {
        const JI = (0, PI.l)("inventory", cI.q),
          iI = (0, pI.useRef)(!1);
        null === JI ? iI.current = !1 : !iI.current && (0, cI.u)(II, JI) && (iI.current = !0);
        const rI = iI.current ? JI : null;
        return (0, pI.useMemo)((() => (0, cI.G)(II, rI)), [II, rI])
      }(JI), xI = function(II) {
        var JI, iI;
        const rI = (0, DJ.h)((0, kI.f)(), MI.r.SHOP),
          [mI, EI] = (0, pI.useState)([]),
          gI = (0, pI.useRef)({}),
          wI = (0, pI.useRef)({}),
          uI = (0, pI.useRef)(0);
        (0, pI.useEffect)((() => {
          let JI = !1;
          for (const pI of cI.b) {
            const mI = II[pI],
              EI = gI.current[pI];
            var iI;
            if (gI.current[pI] = mI, void 0 !== EI && mI > EI && !rI) wI.current[pI] = (null !== (iI = wI.current[pI]) && void 0 !== iI ? iI : 0) + mI - EI, JI = !0
          }
          JI && (window.clearTimeout(uI.current), uI.current = window.setTimeout((() => {
            const II = performance.now(),
              JI = cI.b.flatMap((JI => {
                var iI;
                const pI = null !== (iI = wI.current[JI]) && void 0 !== iI ? iI : 0;
                return pI > 0 ? [{
                  id: hJ++,
                  currency: JI,
                  amount: pI,
                  until: II + 1200
                }] : []
              }));
            wI.current = {}, EI((iI => [...iI.filter((JI => {
              let {
                until: iI
              } = JI;
              return iI > II
            })), ...JI]))
          }), 600))
        }), [II, rI]), (0, pI.useEffect)((() => () => {
          window.clearTimeout(uI.current)
        }), []);
        const xI = performance.now(),
          eI = mI.filter((II => {
            let {
              until: JI
            } = II;
            return JI > xI
          }));
        return (0, HJ.c)(null !== (JI = null === (iI = eI[0]) || void 0 === iI ? void 0 : iI.until) && void 0 !== JI ? JI : 0), eI
      }((0, pI.useMemo)((() => (0, cI.G)(JI, null)), [JI]));
      return (0, nI.jsxs)(nI.Fragment, {
        children: [(0, nI.jsx)("span", {
          ref: EI,
          className: "BedwarsWalletReach"
        }), (0, nI.jsx)("div", {
          ref: rI,
          className: wI()("BedwarsWallet", {
            AboveBars: gI
          }),
          children: cI.b.map((II => {
            const JI = uI[II];
            return (0, nI.jsxs)(BI.d, {
              level: 3,
              surface: "hud",
              className: wI()("BedwarsWalletChip", {
                Zero: 0 === JI
              }),
              children: [(0, nI.jsx)("span", {
                className: "BedwarsWalletIcon",
                children: (0, nI.jsx)(ZI.e, {
                  itemName: II,
                  amount: 0
                })
              }), (0, nI.jsx)("span", {
                className: "BedwarsWalletAmount SmallTextBold",
                children: JI
              }), xI.filter((JI => JI.currency === II)).map((II => (0, nI.jsx)("span", {
                className: "BedwarsWalletFloater SmallTextBold",
                children: `+${II.amount}`
              }, II.id)))]
            }, II)
          }))
        })]
      })
    }
    var yJ = iI(42517),
      cJ = iI(66868);
    const nJ = {
      shown: null,
      waiting: []
    };

    function CJ(II) {
      if (II.length <= 4) return II;
      const JI = II.reduce(((II, JI) => JI.at < II.at ? JI : II));
      return II.filter((II => II !== JI))
    }
    let FJ = 1;

    function NJ(II, JI) {
      var iI, rI;
      const {
        t: mI
      } = (0, HI.D)(), EI = (0, hI.j)(), gI = (0, hI.h)(), [wI, MI] = (0, pI.useState)(nJ), uI = (0, pI.useRef)(0), xI = (0, pI.useRef)(0);
      (0, pI.useEffect)((() => {
        if (JI) return () => {
          xI.current = performance.now()
        }
      }), [JI]);
      const [, kI] = (0, pI.useReducer)((II => II + 1), 0), [eI, DI] = (0, pI.useState)(new Map), [LI, XI] = (0, pI.useState)(null), [qI, ZI] = (0, pI.useState)(null), KI = (0, pI.useRef)(null);
      KI.current ??= AJ(II.get("hud"));
      const yI = II => {
        const JI = performance.now();
        MI((iI => function(II, JI) {
          return {
            ...II,
            waiting: CJ([...II.waiting, JI])
          }
        }(iI, {
          ...II,
          id: FJ++,
          at: JI
        })))
      };
      (0, yJ.c)((() => {
        const II = performance.now(),
          JI = uI.current <= II;
        uI.current = II + 4e3, JI && kI()
      }));
      const nI = II => {
          DI((JI => new Map(JI).set(II, performance.now() + 1600)))
        },
        FI = (0, pI.useRef)(null);
      (0, PI.e)("localPlayerAliveSet", (JI => {
        var iI;
        if (!JI) return void(FI.current ??= performance.now());
        const pI = II.get("death"),
          rI = FI.current;
        if (FI.current = null, null === rI || !pI || !(0, cJ.e)(pI.at, rI)) return;
        const [, gI, wI, xI, kI, eI, , , PI] = pI.wire;
        if (PI || "match" !== (null === (iI = II.get("hud").wire) || void 0 === iI ? void 0 : iI[0])) return;
        const DI = "player" === gI && "" !== wI,
          LI = {
            id: FJ++,
            at: performance.now(),
            accent: DI ? {
              team: kI
            } : {
              tone: "Red"
            },
            iconItem: DI && "" !== eI ? eI : null,
            icon: "skull",
            title: DI ? mI("respawnPage:killedBy", {
              name: EI(xI)
            }) : NI(mI, gI),
            sub: DI ? eI : "" === xI ? "" : mI(`${CI}lastHitBy`, {
              name: EI(xI)
            })
          };
        uI.current = 0, MI((II => function(II, JI) {
          return {
            shown: {
              toast: JI,
              until: JI.at + 3e3
            },
            waiting: II.waiting
          }
        }(II, LI)))
      })), (0, UI.d)(TI("bedDestroyed"), (II => {
        if (!II) return;
        const [, JI, iI, , pI, , rI] = II.wire;
        rI ? XI({
          until: performance.now() + 2500,
          value: II.seq
        }) : (nI(JI), "phase" !== iI && yI({
          accent: {
            team: JI
          },
          iconItem: (0, cI.e)(JI),
          title: mI(`${cI.d}bedDestroyed`, {
            team: (0, cI.k)(mI, JI)
          }),
          sub: "" === pI ? "" : mI(`${cI.d}byPlayer`, {
            name: EI(pI)
          })
        }))
      })), (0, UI.d)(TI("teamEliminated"), (JI => {
        var iI;
        const pI = null === (iI = II.get("hud").wire) || void 0 === iI ? void 0 : iI[3];
        if (!JI || JI.wire[1] === pI) return;
        const rI = JI.wire[1];
        nI(rI), yI({
          accent: {
            team: rI
          },
          iconItem: (0, cI.e)(rI),
          title: mI(`${cI.d}teamEliminated`, {
            team: (0, cI.k)(mI, rI)
          }),
          sub: ""
        })
      })), (0, UI.d)(TI("finalKills"), (II => {
        const JI = II.at(-1);
        JI && JI.wire[1] === gI && ZI({
          until: performance.now() + 1800,
          value: {
            id: JI.seq,
            victimName: EI(JI.wire[5])
          }
        })
      })), (0, UI.d)(TI("upgrade"), (II => {
        if (!II) return;
        const [, JI, iI, pI, rI] = II.wire;
        if (JI === gI) return;
        const wI = (0, cI.o)(mI, pI, rI);
        yI({
          accent: {
            tone: "Cyan"
          },
          iconItem: null,
          title: "" === JI ? mI(`${cI.d}upgradeFree`, {
            upgrade: wI
          }) : mI(`${cI.d}upgradeBought`, {
            name: EI(iI),
            upgrade: wI
          }),
          sub: ""
        })
      })), (0, UI.d)(TI("hud"), (II => {
        var JI;
        const iI = AJ(II),
          pI = performance.now();
        if ("match" === (null === (JI = II.wire) || void 0 === JI ? void 0 : JI[0]))
          for (const [EI, gI] of null !== (rI = KI.current) && void 0 !== rI ? rI : []) {
            var rI;
            !iI.has(EI) && gI <= pI + 2e3 && yI({
              accent: {
                tone: "bedsGone" === EI ? "Red" : "Cyan"
              },
              iconItem: (0, cI.x)(EI),
              title: (0, cI.h)(mI, EI),
              sub: mI(`${cI.d}phaseReached_${EI}`)
            })
          }
        KI.current = iI
      }));
      const AI = performance.now(),
        VI = uI.current > AI,
        bI = VI || JI,
        {
          shown: WI
        } = wI,
        GI = null !== WI && WI.until > AI;
      (0, pI.useEffect)((() => {
        const II = performance.now();
        MI((iI => function(II, JI, iI) {
          const {
            shown: pI,
            waiting: rI
          } = II, mI = null !== pI && pI.until > JI;
          if (iI > JI) return mI ? {
            shown: null,
            waiting: CJ([pI.toast, ...rI])
          } : II;
          if (mI) return II;
          const EI = rI.filter((II => {
            let {
              at: pI
            } = II;
            return JI - Math.max(pI, iI) < 15e3
          }));
          if (0 === EI.length) return null === pI && 0 === rI.length ? II : nJ;
          const [gI, ...wI] = EI;
          return {
            shown: {
              toast: gI,
              until: JI + (wI.length > 0 ? 2e3 : 3e3)
            },
            waiting: wI
          }
        }(iI, II, JI ? 1 / 0 : Math.max(uI.current, xI.current))))
      }), [wI, GI, VI, JI]);
      const jI = new Map([...eI].filter((II => {
          let [, JI] = II;
          return JI > AI
        }))),
        oI = [GI ? WI.until : 0, ...jI.values(), null !== (iI = null === LI || void 0 === LI ? void 0 : LI.until) && void 0 !== iI ? iI : 0, null !== (rI = null === qI || void 0 === qI ? void 0 : qI.until) && void 0 !== rI ? rI : 0, VI && wI.waiting.length > 0 ? uI.current : 0].filter((II => II > AI));
      return (0, HJ.c)(oI.length > 0 ? Math.min(...oI) : 0), {
        toast: GI && !bI ? WI.toast : null,
        flashes: jI,
        bedLost: LI && LI.until > AI ? LI.value : null,
        stamp: qI && qI.until > AI ? qI.value : null
      }
    }

    function AJ(II) {
      var JI, iI;
      return new Map((null !== (JI = null === (iI = II.wire) || void 0 === iI ? void 0 : iI[6]) && void 0 !== JI ? JI : []).map(((JI, iI) => {
        let [pI] = JI;
        return [pI, II.scheduleAt[iI]]
      })))
    }

    function VJ(II) {
      let {
        store: JI,
        mode: iI
      } = II;
      const rI = (0, yI.h)(JI, "hud"),
        mI = (0, hI.i)(),
        [EI, gI] = (0, pI.useState)(!1),
        wI = NJ(JI, EI),
        {
          t: MI
        } = (0, HI.D)();
      ! function(II, JI) {
        (0, pI.useEffect)((() => (0, lI.s)({
          mark: (iI, pI) => function(II, JI, iI, pI) {
            const rI = null === JI.victim.id ? (0, cI.B)(JI.withItem) : null;
            if (null !== rI) return {
              tag: null,
              className: "BedwarsBedRow",
              victimName: pI(`${cI.d}bedRow`, {
                team: (0, cI.k)(pI, rI)
              })
            };
            const mI = JI.killer.id !== JI.victim.id && II.get("leaderboard").some((II => {
              let [iI] = II;
              return iI === JI.killer.id
            }));
            return II.get("finalKills").some((II => {
              let {
                at: pI,
                wire: rI
              } = II;
              return rI[4] === JI.victim.id && (!mI || rI[1] === JI.killer.id) && Math.abs(pI - iI) < 1e3
            })) ? {
              tag: pI(`${cI.d}finalTag`),
              className: null,
              victimName: null
            } : null
          }(II, iI, pI, JI)
        })), [II, JI]), (0, UI.d)(TI("finalKills"), lI.l)
      }(JI, MI);
      const uI = rI.wire;
      if (!uI || "match" !== uI[0] || mI) return null;
      const xI = uI[4];
      return (0, nI.jsxs)("div", {
        className: "BedwarsHud",
        children: [(0, nI.jsx)(wJ, {
          hud: rI,
          wire: uI,
          moments: wI,
          matchEvents: iI.matchEvents,
          onToastsUnder: gI
        }), !xI && (0, nI.jsxs)(nI.Fragment, {
          children: [iI.wallet && (0, nI.jsx)(ZJ, {}), (0, nI.jsx)(EJ, {
            moments: wI
          })]
        })]
      })
    }
    var bJ = iI(66872),
      WJ = iI(39471),
      GJ = iI(66880);

    function jJ(II) {
      var JI;
      let {
        store: iI,
        state: pI,
        noTierLossKey: rI
      } = II;
      const {
        t: mI
      } = (0, HI.D)(), EI = (0, hI.j)(), gI = (0, cJ.i)((0, yI.h)(iI, "death"), pI.alive), MI = (0, yI.h)(iI, "hud").wire, uI = VI(iI);
      (0, WJ.h)(pI.showing);
      const [, xI = "other", kI = "", eI = "", PI = "", DI = "", LI = []] = null !== gI && void 0 !== gI ? gI : [], XI = "player" === xI && "" !== kI, qI = null === MI || void 0 === MI || null === (JI = MI[5].find((II => {
        let [JI] = II;
        return JI === MI[3]
      }))) || void 0 === JI ? void 0 : JI[1], KI = XI && (0, nI.jsxs)(nI.Fragment, {
        children: [DI && (0, nI.jsxs)(nI.Fragment, {
          children: [(0, nI.jsx)("span", {
            className: "BedwarsDeathItem",
            children: (0, nI.jsx)(ZI.e, {
              itemName: DI,
              amount: 0
            })
          }), (0, nI.jsx)("span", {
            children: DI
          }), (0, nI.jsx)("span", {
            children: "\xb7"
          })]
        }), (0, nI.jsx)(WI, {
          team: PI
        }), (0, nI.jsx)("span", {
          children: (0, cI.k)(mI, PI)
        })]
      }), FI = !XI && "" !== eI && mI(`${CI}lastHitBy`, {
        name: EI(eI)
      });
      return (0, nI.jsxs)("div", {
        className: "BedwarsDeathCard MatchDeathCard",
        style: XI ? (0, cI.l)(PI) : void 0,
        children: [uI && (0, nI.jsx)(BI.d, {
          level: 3,
          surface: "panel",
          className: "BedwarsDeathResult",
          children: (0, nI.jsx)(bI, {
            result: uI
          })
        }), (0, nI.jsx)(GJ.d, {
          killerId: XI ? kI : null,
          eyebrow: XI && mI(`${CI}killedBy`),
          title: XI ? EI(eI) : NI(mI, xI),
          detail: KI || FI,
          state: pI
        }), (0, nI.jsxs)("div", {
          className: "BedwarsDeathLife",
          children: [MI && qI && (0, nI.jsxs)(BI.d, {
            as: "span",
            level: 3,
            surface: "card",
            className: wI()("BedwarsDeathChip SmallTextBold", "gone" === qI ? "Bad" : "Good"),
            children: [(0, nI.jsx)(WI, {
              team: MI[3],
              gone: "gone" === qI
            }), mI("gone" === qI ? `${CI}bedGoneLastLife` : `${CI}bedSafe`)]
          }), gI && LI.map((II => (0, nI.jsx)(oJ, {
            loss: II
          }, II[0]))), gI && 0 === LI.length && (0, nI.jsx)(BI.d, {
            as: "span",
            level: 3,
            surface: "card",
            className: "BedwarsDeathChip SmallTextBold Dim",
            children: mI(`${CI}${rI}`)
          })]
        }), (0, nI.jsx)("div", {
          className: "BedwarsDeathStatus FullyFancyText",
          children: pI.status
        })]
      })
    }

    function oJ(II) {
      let {
        loss: [JI, iI, pI]
      } = II;
      const {
        t: rI
      } = (0, HI.D)();
      return (0, nI.jsxs)(BI.d, {
        as: "span",
        level: 3,
        surface: "card",
        className: "BedwarsDeathChip SmallTextBold",
        children: ["" !== pI && (0, nI.jsx)("span", {
          className: "BedwarsDeathItem",
          children: (0, nI.jsx)(ZI.e, {
            itemName: `${pI} ${JI}`,
            amount: 0
          })
        }), rI(`${CI}tool_${JI}`), ": ", (0, nI.jsx)("s", {
          children: iI
        }), "" !== pI && ` \u2192 ${pI}`]
      })
    }

    function fJ(II) {
      var JI;
      let {
        store: iI,
        actions: rI,
        showing: mI
      } = II;
      const {
        t: EI
      } = (0, HI.D)(), gI = (0, yI.h)(iI, "hud").wire, wI = (0, yI.h)(iI, "eliminations"), MI = (0, yI.h)(iI, "leaderboard"), uI = VI(iI), xI = (0, hI.h)(), [kI, eI] = (0, pI.useState)(null);
      (0, pI.useLayoutEffect)((() => {
        const II = null === kI || void 0 === kI ? void 0 : kI.parentElement;
        if (!kI || !II) return;
        const JI = () => {
          II.style.setProperty("--bwCardWidth", `${kI.offsetWidth+1}px`);
          const JI = [...II.querySelectorAll(".RespawnActionLabel")].some((II => II.offsetHeight > 1.6 * parseFloat(getComputedStyle(II).fontSize)));
          II.classList.toggle("BedwarsEliminatedWrapped", JI)
        };
        JI();
        const iI = new ResizeObserver(JI);
        iI.observe(kI), iI.observe(II);
        const pI = II.querySelector(".BedwarsEliminatedActions");
        return pI && iI.observe(pI), () => {
          iI.disconnect()
        }
      }), [kI]);
      const PI = null !== gI && (null !== uI || "match" === gI[0] && gI[4]) && "" !== gI[3];
      if ((0, WJ.h)(mI && PI), !gI || !PI) return (0, nI.jsx)(nI.Fragment, {
        children: rI
      });
      const LI = gI[3],
        XI = null === (JI = wI.find((II => II.wire[1] === LI))) || void 0 === JI ? void 0 : JI.wire,
        qI = MI.find((II => II[0] === xI));
      return (0, nI.jsxs)("div", {
        className: "BedwarsEliminated",
        children: [(0, nI.jsxs)(BI.d, {
          level: 3,
          surface: "panel",
          ref: eI,
          className: "BedwarsEliminatedCard",
          children: [uI && (0, nI.jsx)(bI, {
            result: uI
          }), !uI && (0, nI.jsxs)(nI.Fragment, {
            children: [(0, nI.jsxs)("div", {
              className: "BedwarsEliminatedTitle FullyFancyText",
              children: [(0, nI.jsx)(DI.d, {
                name: "skull"
              }), EI(`${CI}eliminated`)]
            }), (0, nI.jsxs)("div", {
              className: "BedwarsEliminatedPlace FullyFancyText",
              children: [XI && (0, nI.jsxs)(nI.Fragment, {
                children: ["#", XI[2], " ", (0, nI.jsx)("span", {
                  children: EI(`${CI}ofTeams`, {
                    teams: String(XI[3])
                  })
                })]
              }), !XI && (0, nI.jsx)("span", {
                children: EI(`${CI}teamPlaysOn`)
              })]
            })]
          }), qI && (0, nI.jsxs)("div", {
            className: "BedwarsEliminatedStats",
            children: [(0, nI.jsx)(hI.f, {
              surface: "card",
              value: String(qI[4]),
              label: EI(`${CI}finalKills`)
            }), (0, nI.jsx)(hI.f, {
              surface: "card",
              value: String(qI[5]),
              label: EI(`${CI}bedsBroken`)
            }), (0, nI.jsx)(hI.f, {
              surface: "card",
              value: String(qI[3]),
              label: EI(`${CI}kills`)
            })]
          })]
        }), (0, nI.jsx)("div", {
          className: "BedwarsEliminatedActions",
          children: rI
        })]
      })
    }
    var sJ = iI(3044),
      tJ = iI(39416),
      SJ = iI(6712),
      TJ = iI(42463),
      dJ = iI(39038),
      aJ = iI(7080),
      OJ = iI(66886);

    function YJ(II) {
      var JI;
      let {
        store: iI
      } = II;
      const rI = (0, yI.h)(iI, "roundEnd"),
        [mI, , , EI = ""] = null !== (JI = (0, yI.h)(iI, "hud").wire) && void 0 !== JI ? JI : [],
        gI = (0, PI.n)("localPlayerAlive"),
        wI = (0, KI.i)(rI.lobbyAt),
        MI = (0, hI.i)(),
        [uI, xI] = (0, pI.useState)(0),
        {
          isUiHidden: kI
        } = (0, vI.o)(["isUiHidden"]),
        eI = !1 === (0, SJ.i)(),
        DI = "roundEnd" === rI.wire[0] && "ended" === mI && gI && wI > 0 && !MI && uI !== rI.lobbyAt && !kI && eI;
      return (0, WJ.t)(DI), (0, nI.jsx)(dJ.e, {
        showing: DI,
        globallyUniqueKey: "BedwarsResults",
        children: "roundEnd" === rI.wire[0] && (0, nI.jsx)(RJ, {
          wire: rI.wire,
          myTeam: EI,
          secondsLeft: wI,
          close: () => {
            xI(rI.lobbyAt)
          }
        })
      })
    }

    function RJ(II) {
      let {
        wire: JI,
        myTeam: iI,
        secondsLeft: rI,
        close: mI
      } = II;
      const {
        t: EI
      } = (0, HI.D)(), gI = (0, TJ.c)(), MI = (0, tJ.f)(), [uI] = (0, pI.useState)((() => performance.now())), xI = (0, WJ.m)(uI), [, kI, , eI, PI, LI, qI, ZI, KI, yI] = JI;
      return (0, nI.jsx)(aJ.c, {
        close: mI,
        togglePointerLock: !1,
        closeOnPressBackground: !1,
        className: "BedwarsResultsScreen MatchResultsScreen",
        children: (0, nI.jsxs)("section", {
          className: wI()("BedwarsResults", "win" === kI ? "Won" : "Lost"),
          role: "dialog",
          "aria-modal": "true",
          "aria-labelledby": "bedwarsResultsTitle",
          children: [(0, nI.jsxs)("header", {
            id: "bedwarsResultsTitle",
            className: "BedwarsResultsTop",
            children: [(0, nI.jsx)(hI.d, {
              children: AI(EI, JI)
            }), "spectated" !== kI && "" !== eI && (0, nI.jsx)("div", {
              className: "BedwarsResultsWhy SmallTextBold",
              style: (0, cI.l)(eI),
              children: EI(`${CI}teamWins`, {
                team: (0, cI.k)(EI, eI)
              })
            })]
          }), (0, nI.jsxs)("div", {
            className: "BedwarsResultsMid",
            children: [LI && (0, nI.jsx)(QJ, {
              mvp: LI
            }), "spectated" !== kI && (0, nI.jsxs)("div", {
              className: "BedwarsResultsYou",
              children: [(0, nI.jsx)(hI.f, {
                surface: "hud",
                value: String(ZI),
                label: EI(`${CI}finalKills`)
              }), (0, nI.jsx)(hI.f, {
                surface: "hud",
                value: String(KI),
                label: EI(`${CI}bedsBroken`)
              }), (0, nI.jsx)(hI.f, {
                surface: "hud",
                value: String(qI),
                label: EI(`${CI}kills`)
              })]
            }), PI.length > 0 && (0, nI.jsx)("ol", {
              className: "BedwarsResultsPlaces",
              children: PI.map((II => (0, nI.jsx)(UJ, {
                entry: II,
                mine: II[0] === iI && "spectated" !== kI
              }, II[0])))
            })]
          }), (0, nI.jsxs)("div", {
            className: "BedwarsResultsActions",
            children: [(0, nI.jsxs)(XI.Q, {
              onClick: sJ.e,
              disabled: !xI,
              touchPressOn: "pointerup",
              children: [(0, nI.jsx)(DI.d, {
                name: "door-open"
              }), " ", EI(`${CI}leave`)]
            }), (0, nI.jsx)(XI.g, {
              onClick: mI,
              disabled: !xI,
              touchPressOn: "pointerup",
              children: EI("sessionBasedGame:stayInLobby")
            }), (0, nI.jsxs)(XI.p, {
              className: "BedwarsResultsPlayAgain",
              onClick: gI,
              disabled: !xI,
              padDefaultFocus: !0,
              touchPressOn: "pointerup",
              children: [(0, nI.jsx)(OJ.d, {
                secondsLeft: rI,
                totalSeconds: Math.round(yI / 1e3),
                done: !1
              }), EI("respawnPage:playAgain")]
            })]
          }), null !== MI && (0, nI.jsx)(tJ.e, {
            offer: MI
          })]
        })
      })
    }

    function QJ(II) {
      let {
        mvp: [JI, iI, pI, , , rI, mI]
      } = II;
      const {
        t: EI
      } = (0, HI.D)(), gI = (0, hI.j)();
      return (0, nI.jsxs)(BI.d, {
        level: 3,
        surface: "panel",
        className: "BedwarsResultsMvp",
        style: (0, cI.l)(pI),
        children: [(0, nI.jsx)("span", {
          className: "BedwarsResultsCrown",
          children: (0, nI.jsx)(DI.d, {
            name: "crown"
          })
        }), (0, nI.jsx)("div", {
          className: "BedwarsResultsMvpHead",
          children: (0, nI.jsx)(hI.b, {
            playerId: JI
          })
        }), (0, nI.jsx)("div", {
          className: "BedwarsResultsMvpLabel SmallTextBold",
          children: EI(`${CI}mvp`)
        }), (0, nI.jsx)("div", {
          className: "BedwarsResultsMvpName SmallTextBold",
          children: gI(iI)
        }), (0, nI.jsx)("div", {
          className: "BedwarsResultsMvpStats SmallTextBold",
          children: EI(`${CI}mvpStats`, {
            finalKills: String(rI),
            beds: String(mI)
          })
        })]
      })
    }

    function UJ(II) {
      let {
        entry: [JI, iI],
        mine: pI
      } = II;
      const {
        t: rI
      } = (0, HI.D)();
      return (0, nI.jsxs)("li", {
        className: wI()("BedwarsResultsPlace SmallTextBold", {
          Mine: pI
        }),
        style: (0, cI.l)(JI),
        children: [(0, nI.jsxs)("span", {
          className: "BedwarsResultsPlaceNumber",
          children: ["#", iI]
        }), (0, nI.jsx)(WI, {
          team: JI
        }), (0, nI.jsx)("span", {
          className: "BedwarsResultsPlaceTeam",
          children: (0, cI.k)(rI, JI)
        })]
      })
    }

    function lJ(II) {
      var JI, iI;
      let {
        store: rI,
        mode: EI
      } = II;
      const gI = "lobby" !== (null !== (JI = null === (iI = (0, yI.h)(rI, "hud").wire) || void 0 === iI ? void 0 : iI[0]) && void 0 !== JI ? JI : "lobby");
      return (0, bJ.e)(gI), (0, pI.useEffect)((() => {
        const II = (0, mI.P)((II => (0, nI.jsx)(jJ, {
            store: rI,
            state: II,
            noTierLossKey: EI.noTierLossKey
          })), {
            closesOnRespawn: !0
          }),
          JI = (0, mI.I)(((II, JI) => (0, nI.jsx)(fJ, {
            store: rI,
            actions: II,
            showing: JI
          })));
        return () => {
          II(), JI()
        }
      }), [rI, EI.noTierLossKey]), (0, nI.jsx)(YJ, {
        store: rI
      })
    }

    function vJ(II) {
      return (0, nI.jsxs)(nI.Fragment, {
        children: [(0, nI.jsx)(VJ, {
          ...II
        }), (0, nI.jsx)(lJ, {
          ...II
        }), (0, nI.jsx)(RI, {
          ...II
        })]
      })
    }
    const zJ = "BedwarsUi";
    class BJ {
      constructor(II) {
        this.mode = II, this.store = new dI, this.votes = null, this.unregisterUi = null
      }
      open(II) {
        let JI = arguments.length > 1 && void 0 !== arguments[1] ? arguments[1] : null;
        document.body.classList.add(zJ);
        const iI = (0, EI.g)(II);
        this.votes = iI, this.unregisterUi = (0, mI.S)((0, pI.createElement)(pI.Fragment, null, (0, pI.createElement)(vJ, {
          store: this.store,
          votes: iI,
          mode: this.mode
        }), JI), {
          content: (0, pI.createElement)(GI, {
            store: this.store,
            titleKey: this.mode.boardTitleKey
          })
        })
      }
      close() {
        var II, JI;
        document.body.classList.remove(zJ), null === (II = this.unregisterUi) || void 0 === II || II.call(this), this.unregisterUi = null, null === (JI = this.votes) || void 0 === JI || JI.dispose(), this.votes = null
      }
      jx(II, JI) {
        if (this.store.jx(II, JI) && II === rI) {
          var iI;
          const II = this.store.get("lobby").wire;
          null === (iI = this.votes) || void 0 === iI || iI.onCards("lobby" === II[0] ? II[7] : [])
        }
      }
    }
  },
  39124: (II, JI, iI) => {
    iI.d(JI, {
      B: () => wI,
      C: () => uI,
      G: () => HI,
      b: () => mI,
      d: () => rI,
      e: () => gI,
      h: () => xI,
      k: () => MI,
      l: () => EI,
      o: () => DI,
      q: () => LI,
      u: () => qI,
      w: () => eI,
      x: () => kI
    });
    var pI = iI(468);
    const rI = "bedwarsHud:",
      mI = ["Coal", "Iron Bar", "Diamond", "Moonstone"];

    function EI(II) {
      if ("" !== II) return {
        "--team": (0, pI.V)(II),
        "--teamText": (0, pI.Z)(II)
      }
    }

    function gI(II) {
      return `${(0,pI.T)(II)} Bed`
    }

    function wI(II) {
      const JI = /^_?(\w+) Bed$/.exec(II);
      return JI ? (0, pI.K)(JI[1]) : null
    }

    function MI(II, JI) {
      return II(`${rI}team_${JI}`)
    }

    function uI(II, JI) {
      return [...II.filter((II => {
        let [iI] = II;
        return iI === JI
      })), ...II.filter((II => {
        let [iI] = II;
        return iI !== JI
      }))]
    }

    function xI(II, JI) {
      return II(`${rI}phase_${JI}`)
    }

    function kI(II) {
      switch (II) {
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

    function eI(II) {
      return "slowerRespawns" === II ? "hourglass" : "shield-halved"
    }
    const PI = new Set(["armour", "damage", "generator", "fortune", "bedTrap"]);

    function DI(II, JI, iI) {
      return PI.has(JI) ? II(`${rI}upgrade_${JI}`, {
        level: (0, pI.M)(iI)
      }) : II("alarm" === JI && iI >= 2 ? `${rI}upgrade_recallAlarm` : `${rI}upgrade_${JI}`)
    }

    function LI(II) {
      return II.chest ? null : mI.map((JI => {
        let iI = 0;
        for (const rI of II.player) {
          var pI;
          if ((null === rI || void 0 === rI ? void 0 : rI.name) === JI) iI += null !== (pI = rI.amount) && void 0 !== pI ? pI : 1
        }
        return iI
      })).join(",")
    }

    function XI(II) {
      return II.split(",").map(Number)
    }

    function HI(II, JI) {
      const iI = null === JI ? void 0 : XI(JI);
      return Object.fromEntries(mI.map(((JI, pI) => {
        var rI;
        const mI = II[JI],
          EI = null !== (rI = null === mI || void 0 === mI ? void 0 : mI.amount) && void 0 !== rI ? rI : 0,
          gI = null === mI || void 0 === mI ? void 0 : mI.inventoryAmount;
        return [JI, iI && void 0 !== gI ? Math.max(0, EI + iI[pI] - gI) : EI]
      })))
    }

    function qI(II, JI) {
      const iI = XI(JI);
      return mI.every(((JI, pI) => {
        var rI;
        return (null === (rI = II[JI]) || void 0 === rI ? void 0 : rI.inventoryAmount) === iI[pI]
      }))
    }
  },
  66792: (II, JI, iI) => {
    iI.d(JI, {
      d: () => gI
    });
    var pI = iI(468),
      rI = iI(42755),
      mI = iI(45273);
    const EI = ["Leaf Bed", "_Leaf Bed Head", ...pI.Qc.flatMap((II => [`${II} Bed`, `_${II} Bed Head`, `${II} Strongbed`, `_${II} Strongbed Head`]))];

    function gI() {
      let II;
      return {
        onCreate(JI) {
          II = JI
        },
        altVetoBlocks: EI,
        onPlayerAttemptAltAction(JI, iI, pI, EI, gI, wI) {
          var MI;
          if ((0, rI.e)(II.getMetaInfo(gI).rootName) && !II.isEntityInteractable(wI) && (0, mI.e)(null === (MI = II.eT(JI)) || void 0 === MI ? void 0 : MI.typeObj.type)) return "preventAction"
        }
      }
    }
  },
  42755: (II, JI, iI) => {
    function pI(II) {
      return II.includes("Leaf Bed")
    }

    function rI(II) {
      return / Bed(?: Head)?(?:\||$)/.test(II) && !pI(II)
    }

    function mI(II) {
      return II.includes(" Strongbed")
    }

    function EI(II) {
      return pI(II) || rI(II) || mI(II)
    }
    iI.d(JI, {
      e: () => EI,
      g: () => pI,
      i: () => mI,
      k: () => rI
    })
  }
};
Object.freeze(modules);
for (const II in modules) Object.freeze(modules[II]);