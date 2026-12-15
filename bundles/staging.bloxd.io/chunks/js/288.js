export const id = 288;
export const ids = [288];
export const modules = {
  42173: (DD, JD, FD) => {
    FD.d(JD, {
      c: () => xD
    });
    var kD = FD(11944),
      sD = FD(2772),
      UD = FD(1855);

    function xD(DD) {
      (0, sD.e)("shotDamageToShow", DD);
      const JD = (0, kD.l)(DD);
      (0, UD.f)("yourAttackHit", JD), (0, UD.f)("localGunHitmarker", DD), (0, UD.f)("damagedByOtherPlayer", JD)
    }
  },
  42128: (DD, JD, FD) => {
    FD.d(JD, {
      e: () => uD
    });
    var kD = FD(123),
      sD = FD(18),
      UD = FD(2772),
      xD = FD(1710),
      dD = FD(1942);

    function uD() {
      const DD = (0, dD.useNavigatePreserveSearch)(),
        {
          gameNameWithVariation: JD,
          review: FD
        } = (0, UD.l)("connectedGame");
      return () => {
        FD ? (0, dD.navigateToHomePage)() : (0, xD.ab)((() => {
          (0, sD.m)("inGameReplay"), DD((0, kD.c)(JD))
        }), "video_start")
      }
    }
  },
  44844: (DD, JD, FD) => {
    function kD(DD) {
      return "CubeBlock" === DD || "SlabBlock" === DD || "StairsBlock" === DD
    }

    function sD(DD) {
      return kD(DD) || "TwoDBlock" === DD
    }
    FD.d(JD, {
      b: () => kD,
      f: () => sD
    })
  },
  66320: (DD, JD, FD) => {
    FD.d(JD, {
      d: () => AJ
    });
    var kD = FD(66);
    const sD = "bedwarsLobby";
    var UD = FD(4181),
      xD = FD(66323),
      dD = FD(1319),
      uD = FD.n(dD),
      pD = FD(414),
      zD = FD(409),
      jD = FD(702),
      tD = FD(1324),
      eD = FD(12098),
      yD = FD(2772),
      hD = FD(1788),
      rD = FD(2677),
      GD = FD(1862),
      BD = FD(1447),
      LD = FD(66332),
      SD = FD(66335),
      fD = FD(2822),
      nD = FD(42142),
      qD = FD(66337),
      ID = FD(38779),
      cD = FD(1349);
    const CD = "bedwarsOverlays:",
      ZD = {
        void: `${CD}diedVoid`,
        fall: `${CD}diedFall`,
        mob: `${CD}diedMob`,
        other: "respawnPage:youDied"
      };

    function VD(DD, JD) {
      return DD(ZD["player" === JD ? "other" : JD])
    }

    function bD(DD, JD) {
      const [, FD, kD, sD, UD] = JD;
      return "spectated" === FD ? "" === sD ? DD(`${CD}matchOver`) : DD(`${CD}teamWins`, {
        team: (0, ID.i)(DD, sD)
      }) : "win" === FD ? DD(`${CD}victory`) : 0 === kD || UD.length <= 2 ? DD(`${CD}defeat`) : DD(`${CD}placeTitle`, {
        place: String(kD)
      })
    }

    function TD(DD) {
      var JD;
      const FD = null === (JD = (0, qD.f)(DD, "hud").wire) || void 0 === JD ? void 0 : JD[0],
        {
          wire: kD,
          lobbyAt: sD
        } = (0, qD.f)(DD, "roundEnd"),
        UD = (0, nD.f)(sD) > 0;
      return "ended" === FD && "roundEnd" === kD[0] && "spectated" !== kD[1] && UD ? kD : null
    }

    function iD(DD) {
      let {
        result: JD
      } = DD;
      const {
        t: FD
      } = (0, BD.I)(), kD = JD[3];
      return (0, cD.jsxs)("div", {
        className: uD()("BedwarsResultHeading", {
          Won: "win" === JD[1]
        }),
        children: [(0, cD.jsx)("div", {
          className: "BedwarsResultHeadingTitle FullyFancyText",
          children: bD(FD, JD)
        }), "" !== kD && (0, cD.jsx)("div", {
          className: "BedwarsResultHeadingWinner SmallTextBold",
          style: (0, ID.m)(kD),
          children: FD(`${CD}teamWins`, {
            team: (0, ID.i)(FD, kD)
          })
        })]
      })
    }

    function mD(DD) {
      let {
        team: JD,
        gone: FD = !1
      } = DD;
      return (0, cD.jsx)("span", {
        className: uD()("BedwarsBedIcon", {
          Gone: FD
        }),
        children: (0, cD.jsx)(fD.c, {
          itemName: (0, ID.f)(JD),
          amount: 0
        })
      })
    }

    function KD(DD) {
      var JD;
      let {
        store: FD,
        titleKey: kD
      } = DD;
      const {
        t: sD
      } = (0, BD.I)(), xD = (0, qD.f)(FD, "leaderboard"), dD = (0, qD.f)(FD, "spectators"), zD = (0, SD.n)(), [, jD = "", yD = "", rD = "", , fD = []] = null !== (JD = (0, qD.f)(FD, "hud").wire) && void 0 !== JD ? JD : [], nD = fD.filter((DD => DD[3] > 0)), ZD = (0, ID.C)(nD, rD);
      return (0, cD.jsx)(LD.j, {
        titleId: "bedwarsBoardTitle",
        title: sD(`${CD}${kD}`),
        className: uD()("BedwarsBoard", {
          BedwarsBoardCols3: YD(fD.length)
        }),
        leading: (0, cD.jsxs)(GD.S, {
          className: "BedwarsBoardLeave",
          onClick: () => {
            (0, eD.e)()
          },
          children: [(0, cD.jsx)(hD.e, {
            name: "arrow-left"
          }), " ", sD(`${CD}leave`)]
        }),
        meta: (0, cD.jsxs)(cD.Fragment, {
          children: [jD && (0, cD.jsx)("span", {
            children: jD
          }), yD && (0, cD.jsx)("span", {
            className: "BedwarsBoardMutation",
            children: yD
          })]
        }),
        footer: (0, cD.jsxs)(cD.Fragment, {
          children: [(0, cD.jsx)("span", {
            className: "BedwarsBoardWatching",
            children: dD.length > 0 && (0, cD.jsxs)(cD.Fragment, {
              children: [(0, cD.jsx)(hD.e, {
                name: "eye"
              }), " ", sD(`${CD}watching`, {
                count: dD.length
              }), " ", (0, cD.jsx)("span", {
                className: "BedwarsBoardWatchingNames",
                children: dD.map(zD).join(", ")
              })]
            })
          }), (0, cD.jsx)(GD.h, {
            onClick: () => {
              (0, UD.k)(), tD.d.openPage(pD.n.LOBBY_LEADERBOARD)
            },
            children: sD(`${CD}lobbyAndPlayers`)
          })]
        }),
        children: ZD.map((DD => (0, cD.jsx)(ED, {
          team: DD,
          mine: DD[0] === rD,
          rows: xD.filter((JD => JD[2] === DD[0]))
        }, DD[0])))
      })
    }

    function ED(DD) {
      let {
        team: [JD, FD, kD, , sD],
        mine: UD,
        rows: xD
      } = DD;
      const {
        t: dD
      } = (0, BD.I)(), pD = (0, SD.n)(), zD = (0, SD.i)(), jD = (0, yD.l)("lobbyLeaderboardRows"), tD = (0, yD.l)("players"), eD = [{
        key: "name",
        header: (0, cD.jsxs)("span", {
          className: "MatchBoardTeam",
          children: [(0, cD.jsxs)("span", {
            className: "BedwarsBoardTeamName",
            children: [(0, cD.jsx)(mD, {
              team: JD,
              gone: "gone" === FD
            }), (0, ID.i)(dD, JD), UD && (0, cD.jsxs)("span", {
              className: "MatchBoardYou",
              children: [" \xb7 ", dD(`${CD}you`)]
            })]
          }), (0, cD.jsxs)("span", {
            className: "BedwarsBoardBed",
            children: ["gone" !== FD && (0, cD.jsxs)(cD.Fragment, {
              children: [(0, cD.jsx)(hD.e, {
                name: "check"
              }), " ", dD(`${CD}bed`)]
            }), "gone" === FD && !sD && dD(`${CD}alive`, {
              players: String(kD)
            }), "gone" === FD && sD && dD(`${CD}out`)]
          })]
        })
      }, {
        key: "kills",
        header: (0, cD.jsx)("abbr", {
          title: dD(`${CD}kills`),
          children: dD(`${CD}killsShort`)
        })
      }, {
        key: "finalKills",
        header: (0, cD.jsx)("abbr", {
          title: dD(`${CD}finalKills`),
          children: dD(`${CD}finalKillsShort`)
        })
      }, {
        key: "beds",
        header: (0, cD.jsx)("abbr", {
          title: dD(`${CD}bedsBroken`),
          children: dD(`${CD}bedsShort`)
        })
      }];
      return (0, cD.jsx)(LD.f, {
        card: !0,
        className: uD()("BedwarsBoardCard", {
          Mine: UD
        }),
        columns: eD,
        teamStyle: (0, ID.m)(JD),
        rows: xD,
        getRowKey: DD => DD[0],
        renderRow: DD => {
          let [JD, FD, , kD, sD, UD, xD] = DD;
          return (0, cD.jsx)(LD.e, {
            playerId: JD,
            name: MD(tD.byId[JD], pD(FD)),
            mine: JD === zD,
            dead: "alive" !== xD,
            note: ND(jD[JD]),
            values: [kD, sD, UD]
          })
        }
      })
    }

    function YD(DD) {
      return 3 === DD || 5 === DD || 6 === DD
    }

    function MD(DD, JD) {
      var FD;
      if ((null === DD || void 0 === DD ? void 0 : DD.name) !== JD) return JD;
      const kD = null === (FD = DD.cosmetics) || void 0 === FD ? void 0 : FD.nameColour;
      return (0, cD.jsx)(rD.d, {
        text: (0, zD.s)(DD.ranks, JD, kD === jD.e ? void 0 : kD)
      })
    }

    function ND(DD) {
      var JD, FD;
      const kD = null === DD || void 0 === DD || null === (JD = DD.values) || void 0 === JD ? void 0 : JD.rank,
        sD = null === DD || void 0 === DD || null === (FD = DD.values) || void 0 === FD ? void 0 : FD.mmrDisplay;
      return void 0 === kD || void 0 === sD ? null : (0, cD.jsxs)(cD.Fragment, {
        children: [(0, cD.jsx)(rD.d, {
          text: kD
        }), " \xb7 ", (0, cD.jsx)(rD.d, {
          text: sD
        })]
      })
    }
    var aD = FD(66339);
    const RD = ["bedDestroyed", "teamEliminated", "upgrade", "alarm", "death"];

    function HD(DD) {
      return `bedwars:${DD}`
    }
    class oD extends qD.e {
      constructor() {
        super(HD, {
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
      mj(DD, JD) {
        switch (DD) {
          case "bedwarsHud":
            return this.receiveHud(JD), !0;
          case sD: {
            const DD = JD;
            return this.set("lobby", {
              wire: DD,
              startsAt: "lobby" === DD[0] ? (0, aD.c)(DD[2], this.get("lobby").startsAt) : 0
            }), !0
          }
          case "bedwarsRoundEnd": {
            const DD = JD;
            return this.set("roundEnd", {
              wire: DD,
              lobbyAt: "roundEnd" === DD[0] ? performance.now() + DD[9] : 0
            }), !0
          }
          case "bedwarsLeaderboard": {
            const [DD, FD] = JD;
            return this.set("leaderboard", DD), this.set("spectators", FD), !0
          }
          case "bedwarsEvent":
            return this.receiveEvent(JD), !0;
          default:
            return !1
        }
      }
      receiveHud(DD) {
        var JD, FD;
        const kD = this.get("hud"),
          sD = (null === (JD = kD.wire) || void 0 === JD ? void 0 : JD[0]) === DD[0];
        if (kD.wire && !sD && "lobby" === DD[0]) {
          for (const DD of RD) this.set(DD, null);
          this.set("eliminations", [])
        }
        const UD = new Map(sD && kD.wire ? kD.wire[6].map(((DD, JD) => {
            let [FD] = DD;
            return [FD, kD.scheduleAt[JD]]
          })) : []),
          [xD, dD] = DD[7],
          uD = DD[8],
          pD = sD ? null === (FD = kD.wire) || void 0 === FD ? void 0 : FD[8] : null,
          zD = null !== uD && (null === pD || void 0 === pD ? void 0 : pD[0]) === uD[0] && pD[1] === uD[1];
        this.set("hud", {
          wire: DD,
          scheduleAt: DD[6].map((DD => {
            var JD;
            let [FD, kD] = DD;
            return (0, aD.c)(kD, null !== (JD = UD.get(FD)) && void 0 !== JD ? JD : 0)
          })),
          shrinkAt: "scheduled" === xD ? (0, aD.c)(dD, kD.shrinkAt) : 0,
          matchEventAt: null === uD ? 0 : (0, aD.c)(uD[2], zD ? kD.matchEventAt : 0)
        })
      }
      receiveEvent(DD) {
        switch (DD[0]) {
          case "finalKill":
            this.set("finalKills", [...this.get("finalKills").slice(-11), this.entry(DD)]);
            break;
          case "bedDestroyed":
            this.set("bedDestroyed", this.entry(DD));
            break;
          case "teamEliminated": {
            const JD = this.entry(DD);
            this.set("teamEliminated", JD), this.set("eliminations", [...this.get("eliminations"), JD]);
            break
          }
          case "upgrade":
            this.set("upgrade", this.entry(DD));
            break;
          case "alarm":
            this.set("alarm", this.entry(DD));
            break;
          case "death":
            this.set("death", this.entry(DD))
        }
      }
    }
    var gD = FD(66346),
      vD = FD(66351),
      PD = FD(66367);

    function lD(DD) {
      let {
        store: JD,
        votes: FD,
        mode: kD
      } = DD;
      const sD = (0, qD.f)(JD, "lobby");
      if ("lobby" !== sD.wire[0]) return null;
      const UD = sD.wire;
      return (0, cD.jsx)(gD.b, {
        status: (0, cD.jsx)(OD, {
          wire: UD,
          startsAt: sD.startsAt
        }),
        cards: UD[7].length > 0 && (0, cD.jsx)(PD.e, {
          maps: UD[7],
          myVoteWeight: UD[8],
          mapAdd: UD[9],
          votes: FD,
          imageDir: kD.mapImageDir,
          className: "BedwarsVoteStrip",
          mutationLabel: DD => "" === DD ? null : DD
        })
      })
    }
    const OD = (0, kD.memo)((function(DD) {
      let {
        wire: JD,
        startsAt: FD
      } = DD;
      const [, kD, , sD, UD, xD, dD] = JD, {
        t: uD
      } = (0, BD.I)();
      return (0, cD.jsxs)(vD.h, {
        waiting: "waiting" === kD,
        startsAt: FD,
        children: [xD.length > 0 && (0, cD.jsxs)("span", {
          className: "BedwarsLobbyTeams",
          children: [(0, cD.jsx)("span", {
            className: "BedwarsLobbyPads",
            children: xD.map((DD => {
              let [JD, FD, kD] = DD;
              return (0, cD.jsx)(vD.b, {
                className: "BedwarsLobbyPad",
                label: dD === JD ? (0, ID.i)(uD, JD) : void 0,
                title: (0, ID.i)(uD, JD),
                count: FD,
                cap: kD,
                mine: dD === JD,
                style: (0, ID.m)(JD)
              }, JD)
            }))
          }), (0, cD.jsx)(vD.j, {
            onPad: "" !== dD
          })]
        }), 0 === xD.length && (0, cD.jsx)(vD.e, {
          count: sD,
          max: UD
        })]
      })
    }));
    var QD = FD(1855),
      XD = FD(41912),
      wD = FD(18),
      WD = FD(2811),
      AD = FD(1530),
      DJ = FD(39071),
      JJ = FD(1377),
      FJ = FD(1127),
      kJ = FD(66375),
      sJ = FD(66356),
      UJ = FD(66382);

    function xJ(DD) {
      let {
        moments: JD
      } = DD;
      const {
        t: FD
      } = (0, BD.I)(), {
        isTouchScreen: kD
      } = (0, wD.p)(["isTouchScreen"]), {
        bedLost: sD,
        stamp: UD
      } = JD;
      return (0, cD.jsxs)(cD.Fragment, {
        children: [null !== sD && (0, cD.jsx)("div", {
          className: "BedwarsBedLostEdge"
        }, sD), null !== UD && (0, cD.jsx)(UJ.c, {
          place: kD ? "BelowCrosshair" : "OverHotbar",
          children: (0, cD.jsxs)("div", {
            className: "BedwarsFinalKillStamp",
            children: [(0, cD.jsxs)("b", {
              className: "SmallTextBold",
              children: [(0, cD.jsx)(hD.e, {
                name: "skull"
              }), FD(`${ID.d}finalKill`)]
            }), (0, cD.jsx)("span", {
              className: "SmallTextBold",
              children: UD.victimName
            })]
          }, UD.id)
        })]
      })
    }

    function dJ(DD) {
      let {
        myTeam: JD
      } = DD;
      const {
        t: FD
      } = (0, BD.I)();
      return (0, cD.jsxs)("div", {
        className: "BedwarsBedLostBanner",
        children: [(0, cD.jsxs)("div", {
          className: "BedwarsBedLostTitle FullyFancyText",
          children: [(0, cD.jsx)("span", {
            className: "BedwarsBedLostItem",
            children: (0, cD.jsx)(fD.c, {
              itemName: (0, ID.f)(JD),
              amount: 0
            })
          }), FD(`${ID.d}yourBedDestroyed`)]
        }), (0, cD.jsx)("div", {
          className: "BedwarsBedLostSub SmallTextBold",
          children: FD(`${ID.d}noMoreRespawns`)
        })]
      })
    }

    function uJ(DD) {
      let {
        hud: JD,
        wire: FD,
        moments: sD,
        matchEvents: UD,
        onToastsUnder: xD
      } = DD;
      const [dD, pD] = (0, kD.useState)(null), [zD, jD] = (0, kD.useState)(null), {
        top: tD
      } = (0, DJ.G)(zD, dD), {
        isTouchScreen: eD
      } = (0, wD.p)(["isTouchScreen"]), yD = (0, FJ.n)(JJ.i) && eD;
      (0, kJ.b)(zD, tD), (0, sJ.c)(zD, tD, xD);
      const [, , , hD, , rD, GD, BD, LD] = FD, SD = null !== sD.toast && (0, cD.jsx)(yJ, {
        toast: sD.toast
      }, `toast-${sD.toast.id}`), fD = "scheduled" === BD[0] && (0 === GD.length || JD.shrinkAt < JD.scheduleAt[0]);
      return (0, cD.jsxs)("div", {
        ref: pD,
        className: "BedwarsTopHud",
        style: null === tD ? void 0 : {
          top: tD
        },
        children: [(0, cD.jsxs)("div", {
          ref: jD,
          className: "BedwarsTopStatus",
          children: [(0, cD.jsx)("div", {
            className: "BedwarsTeamStrip",
            children: (0, ID.C)(rD, hD).map((DD => (0, cD.jsx)(pJ, {
              team: DD,
              mine: DD[0] === hD,
              flashing: sD.flashes.has(DD[0])
            }, DD[0])))
          }), (0, cD.jsxs)("div", {
            className: uD()("BedwarsPhaseRow", {
              Events: UD
            }),
            children: [GD.length > 0 && !fD && (0, cD.jsx)(zJ, {
              phase: GD[0][0],
              endsAt: JD.scheduleAt[0]
            }), "collapsing" === BD[0] && (0, cD.jsx)(tJ, {
              endsAt: 0
            }), fD && (0, cD.jsx)(tJ, {
              endsAt: JD.shrinkAt
            }), null !== LD && (0, cD.jsx)(jJ, {
              matchEvent: LD,
              endsAt: JD.matchEventAt
            })]
          }), yD && (0, cD.jsxs)("div", {
            className: "BedwarsToastSlot",
            children: [(0, cD.jsx)(yJ, {
              toast: eJ,
              sizer: !0
            }), SD]
          })]
        }), null !== sD.bedLost && (0, cD.jsx)(dJ, {
          myTeam: hD
        }, `bed-${sD.bedLost}`), !yD && SD]
      })
    }

    function pJ(DD) {
      let {
        team: JD,
        mine: FD,
        flashing: kD
      } = DD;
      const {
        t: sD
      } = (0, BD.I)(), {
        isTouchScreen: UD
      } = (0, wD.p)(["isTouchScreen"]), [xD, dD, pD, zD, jD] = JD, tD = "gone" !== dD;
      return (0, cD.jsxs)("div", {
        className: uD()("BedwarsTeamChip", {
          Mine: FD,
          Out: jD,
          NoBed: !tD && !jD,
          Flash: kD
        }),
        style: (0, ID.m)(xD),
        children: [jD && (0, cD.jsx)(hD.e, {
          name: "xmark",
          className: "BedwarsTeamChipX"
        }), !jD && tD && (0, cD.jsx)("span", {
          className: "BedwarsTeamChipBed",
          children: (0, cD.jsx)(fD.c, {
            itemName: (0, ID.f)(xD),
            amount: 0
          })
        }), !jD && !tD && (0, cD.jsx)("span", {
          className: "BedwarsTeamChipCount",
          children: pD
        }), !jD && zD > 1 && (0, cD.jsx)("span", {
          className: "BedwarsTeamChipPips",
          children: Array.from({
            length: zD
          }, ((DD, JD) => (0, cD.jsx)("i", {
            className: uD()({
              On: JD < pD
            })
          }, JD)))
        }), FD && !UD && (0, cD.jsx)("span", {
          className: "BedwarsYouTag",
          children: sD(`${ID.d}you`)
        })]
      })
    }

    function zJ(DD) {
      let {
        phase: JD,
        endsAt: FD
      } = DD;
      const {
        t: kD
      } = (0, BD.I)(), sD = (0, nD.f)(FD), UD = (0, ID.u)(JD);
      return (0, cD.jsxs)(AD.e, {
        level: 3,
        surface: "hud",
        className: uD()("BedwarsPhaseChip SmallTextBold", {
          Red: "bedsGone" === JD,
          Pulse: sD <= 10
        }),
        children: [null !== UD && (0, cD.jsx)("span", {
          className: "BedwarsPhaseItem",
          children: (0, cD.jsx)(fD.c, {
            itemName: UD,
            amount: 0
          })
        }), null === UD && (0, cD.jsx)(hD.e, {
          name: (0, ID.t)(JD),
          className: "BedwarsPhaseIcon"
        }), (0, cD.jsx)("span", {
          children: (0, ID.h)(kD, JD)
        }), (0, cD.jsx)("b", {
          children: (0, nD.b)(sD)
        })]
      })
    }

    function jJ(DD) {
      let {
        matchEvent: JD,
        endsAt: FD
      } = DD;
      const {
        t: kD
      } = (0, BD.I)(), sD = (0, nD.f)(FD), [UD, xD, , dD, pD] = JD, zD = kD(`${ID.d}matchEvent_${UD}`), jD = "running" === xD;
      return (0, cD.jsxs)(AD.e, {
        level: 3,
        surface: "hud",
        className: uD()("BedwarsPhaseChip BedwarsEventChip SmallTextBold", {
          Pulse: !jD && sD <= 10
        }),
        style: {
          "--event": pD
        },
        children: [(0, cD.jsx)("span", {
          className: "BedwarsEventIcon",
          children: (0, cD.jsx)(WD.d, {
            icon: dD,
            style: {
              color: pD,
              fontSize: "1em"
            }
          })
        }), !jD && (0, cD.jsx)("span", {
          children: kD(`${ID.d}matchEventIn`, {
            name: zD
          })
        }), jD && (0, cD.jsxs)(cD.Fragment, {
          children: [(0, cD.jsx)("span", {
            className: "BedwarsEventName",
            children: zD
          }), (0, cD.jsx)(hD.e, {
            name: "shield-halved",
            className: "BedwarsEventSafeIcon"
          }), (0, cD.jsx)("span", {
            className: "BedwarsEventSafe",
            children: kD(`${ID.d}bedsSafe`)
          })]
        }), (0, cD.jsx)("b", {
          children: (0, nD.b)(sD)
        })]
      })
    }

    function tJ(DD) {
      let {
        endsAt: JD
      } = DD;
      const {
        t: FD
      } = (0, BD.I)(), kD = (0, nD.f)(JD);
      return (0, cD.jsxs)(AD.e, {
        level: 3,
        surface: "hud",
        className: uD()("BedwarsPhaseChip Red SmallTextBold", {
          Pulse: 0 !== JD && kD <= 10
        }),
        children: [(0, cD.jsx)(hD.e, {
          name: "triangle-exclamation",
          className: "BedwarsPhaseIcon"
        }), (0, cD.jsx)("span", {
          children: FD(0 === JD ? `${ID.d}arenaCollapsing` : `${ID.d}arenaCollapse`)
        }), 0 !== JD && (0, cD.jsx)("b", {
          children: (0, nD.b)(kD)
        })]
      })
    }
    const eJ = {
      id: 0,
      at: 0,
      accent: {
        tone: "Red"
      },
      iconItem: (0, ID.f)("Red"),
      title: "\xa0",
      sub: ""
    };

    function yJ(DD) {
      let {
        toast: JD,
        sizer: FD = !1
      } = DD;
      const {
        accent: kD,
        iconItem: sD,
        icon: UD = "arrow-up",
        title: xD,
        sub: dD
      } = JD, pD = "team" in kD ? kD.team : null;
      return (0, cD.jsxs)("div", {
        className: uD()("BedwarsToast SmallTextBold", "tone" in kD ? kD.tone : "Team", {
          BedwarsToastSizer: FD
        }),
        style: null === pD ? void 0 : (0, ID.m)(pD),
        "aria-hidden": FD || void 0,
        children: [null !== sD && (0, cD.jsx)("span", {
          className: "BedwarsToastItem",
          children: (0, cD.jsx)(fD.c, {
            itemName: sD,
            amount: 0
          })
        }), null === sD && (0, cD.jsx)(hD.e, {
          name: UD,
          className: "BedwarsToastIcon"
        }), (0, cD.jsx)("span", {
          className: "BedwarsToastTitle",
          children: xD
        }), "" !== dD && (0, cD.jsx)("span", {
          className: "BedwarsToastSub",
          children: dD
        })]
      })
    }
    var hJ = FD(1334),
      rJ = FD(4150),
      GJ = FD(42121),
      BJ = FD(66389);
    const LJ = "BedwarsWalletAboveBars";
    let SJ = 1;

    function fJ() {
      const DD = (0, rJ.n)("currencyAmounts");
      return DD ? (0, cD.jsx)(GJ.c, {
        placement: "statBars",
        children: (0, cD.jsx)(nJ, {
          currencies: DD
        })
      }) : null
    }

    function nJ(DD) {
      let {
        currencies: JD
      } = DD;
      const [FD, sD] = (0, kD.useState)(null), [UD, xD] = (0, kD.useState)(null), dD = function(DD, JD) {
        const [FD, sD] = (0, kD.useState)(!1);
        return (0, kD.useLayoutEffect)((() => {
          const FD = null === DD || void 0 === DD ? void 0 : DD.closest(".BottomScreenStatBarList");
          if (!DD || !JD || !FD) return;
          const kD = () => {
            const kD = FD.getBoundingClientRect(),
              UD = FD.querySelector(".BottomScreenStatBarWrapper"),
              xD = kD.left + JD.getBoundingClientRect().width,
              dD = UD ? UD.getBoundingClientRect().left - 8 : kD.right;
            sD(dD - xD < DD.scrollWidth)
          };
          kD();
          const UD = new ResizeObserver(kD);
          UD.observe(FD), UD.observe(DD), UD.observe(JD);
          const xD = new MutationObserver(kD);
          return xD.observe(FD, {
            childList: !0
          }), () => {
            UD.disconnect(), xD.disconnect()
          }
        }), [DD, JD]), (0, kD.useEffect)((() => (document.body.classList.toggle(LJ, FD), () => {
          document.body.classList.remove(LJ)
        })), [FD]), FD
      }(FD, UD), zD = function(DD) {
        const JD = (0, yD.h)("inventory", ID.p),
          FD = (0, kD.useRef)(!1);
        null === JD ? FD.current = !1 : !FD.current && (0, ID.s)(DD, JD) && (FD.current = !0);
        const sD = FD.current ? JD : null;
        return (0, kD.useMemo)((() => (0, ID.F)(DD, sD)), [DD, sD])
      }(JD), jD = function(DD) {
        var JD, FD;
        const sD = (0, hJ.l)((0, tD.h)(), pD.n.SHOP),
          [UD, xD] = (0, kD.useState)([]),
          dD = (0, kD.useRef)({}),
          uD = (0, kD.useRef)({}),
          zD = (0, kD.useRef)(0);
        (0, kD.useEffect)((() => {
          let JD = !1;
          for (const kD of ID.c) {
            const UD = DD[kD],
              xD = dD.current[kD];
            var FD;
            if (dD.current[kD] = UD, void 0 !== xD && UD > xD && !sD) uD.current[kD] = (null !== (FD = uD.current[kD]) && void 0 !== FD ? FD : 0) + UD - xD, JD = !0
          }
          JD && (window.clearTimeout(zD.current), zD.current = window.setTimeout((() => {
            const DD = performance.now(),
              JD = ID.c.flatMap((JD => {
                var FD;
                const kD = null !== (FD = uD.current[JD]) && void 0 !== FD ? FD : 0;
                return kD > 0 ? [{
                  id: SJ++,
                  currency: JD,
                  amount: kD,
                  until: DD + 1200
                }] : []
              }));
            uD.current = {}, xD((FD => [...FD.filter((JD => {
              let {
                until: FD
              } = JD;
              return FD > DD
            })), ...JD]))
          }), 600))
        }), [DD, sD]), (0, kD.useEffect)((() => () => {
          window.clearTimeout(zD.current)
        }), []);
        const jD = performance.now(),
          eD = UD.filter((DD => {
            let {
              until: JD
            } = DD;
            return JD > jD
          }));
        return (0, BJ.d)(null !== (JD = null === (FD = eD[0]) || void 0 === FD ? void 0 : FD.until) && void 0 !== JD ? JD : 0), eD
      }((0, kD.useMemo)((() => (0, ID.F)(JD, null)), [JD]));
      return (0, cD.jsxs)(cD.Fragment, {
        children: [(0, cD.jsx)("span", {
          ref: xD,
          className: "BedwarsWalletReach"
        }), (0, cD.jsx)("div", {
          ref: sD,
          className: uD()("BedwarsWallet", {
            AboveBars: dD
          }),
          children: ID.c.map((DD => {
            const JD = zD[DD];
            return (0, cD.jsxs)(AD.e, {
              level: 3,
              surface: "hud",
              className: uD()("BedwarsWalletChip", {
                Zero: 0 === JD
              }),
              children: [(0, cD.jsx)("span", {
                className: "BedwarsWalletIcon",
                children: (0, cD.jsx)(fD.c, {
                  itemName: DD,
                  amount: 0
                })
              }), (0, cD.jsx)("span", {
                className: "BedwarsWalletAmount SmallTextBold",
                children: JD
              }), jD.filter((JD => JD.currency === DD)).map((DD => (0, cD.jsx)("span", {
                className: "BedwarsWalletFloater SmallTextBold",
                children: `+${DD.amount}`
              }, DD.id)))]
            }, DD)
          }))
        })]
      })
    }
    var qJ = FD(42173),
      IJ = FD(66392);
    const cJ = {
      shown: null,
      waiting: []
    };

    function CJ(DD) {
      if (DD.length <= 4) return DD;
      const JD = DD.reduce(((DD, JD) => JD.at < DD.at ? JD : DD));
      return DD.filter((DD => DD !== JD))
    }
    let ZJ = 1;

    function VJ(DD, JD) {
      var FD, sD;
      const {
        t: UD
      } = (0, BD.I)(), xD = (0, SD.n)(), dD = (0, SD.i)(), [uD, pD] = (0, kD.useState)(cJ), zD = (0, kD.useRef)(0), jD = (0, kD.useRef)(0);
      (0, kD.useEffect)((() => {
        if (JD) return () => {
          jD.current = performance.now()
        }
      }), [JD]);
      const [, tD] = (0, kD.useReducer)((DD => DD + 1), 0), [eD, hD] = (0, kD.useState)(new Map), [rD, GD] = (0, kD.useState)(null), [LD, fD] = (0, kD.useState)(null), nD = (0, kD.useRef)(null);
      nD.current ??= bJ(DD.get("hud"));
      const qD = DD => {
        const JD = performance.now();
        pD((FD => function(DD, JD) {
          return {
            ...DD,
            waiting: CJ([...DD.waiting, JD])
          }
        }(FD, {
          ...DD,
          id: ZJ++,
          at: JD
        })))
      };
      (0, qJ.c)((() => {
        const DD = performance.now(),
          JD = zD.current <= DD;
        zD.current = DD + 4e3, JD && tD()
      }));
      const cD = DD => {
          hD((JD => new Map(JD).set(DD, performance.now() + 1600)))
        },
        ZD = (0, kD.useRef)(null);
      (0, yD.e)("localPlayerAliveSet", (JD => {
        var FD;
        if (!JD) return void(ZD.current ??= performance.now());
        const kD = DD.get("death"),
          sD = ZD.current;
        if (ZD.current = null, null === sD || !kD || !(0, IJ.b)(kD.at, sD)) return;
        const [, dD, uD, jD, tD, eD, , , yD] = kD.wire;
        if (yD || "match" !== (null === (FD = DD.get("hud").wire) || void 0 === FD ? void 0 : FD[0])) return;
        const hD = "player" === dD && "" !== uD,
          rD = {
            id: ZJ++,
            at: performance.now(),
            accent: hD ? {
              team: tD
            } : {
              tone: "Red"
            },
            iconItem: hD && "" !== eD ? eD : null,
            icon: "skull",
            title: hD ? UD("respawnPage:killedBy", {
              name: xD(jD)
            }) : VD(UD, dD),
            sub: hD ? eD : "" === jD ? "" : UD(`${CD}lastHitBy`, {
              name: xD(jD)
            })
          };
        zD.current = 0, pD((DD => function(DD, JD) {
          return {
            shown: {
              toast: JD,
              until: JD.at + 3e3
            },
            waiting: DD.waiting
          }
        }(DD, rD)))
      })), (0, QD.f)(HD("bedDestroyed"), (DD => {
        if (!DD) return;
        const [, JD, FD, , kD, , sD] = DD.wire;
        sD ? GD({
          until: performance.now() + 2500,
          value: DD.seq
        }) : (cD(JD), "phase" !== FD && qD({
          accent: {
            team: JD
          },
          iconItem: (0, ID.f)(JD),
          title: UD(`${ID.d}bedDestroyed`, {
            team: (0, ID.i)(UD, JD)
          }),
          sub: "" === kD ? "" : UD(`${ID.d}byPlayer`, {
            name: xD(kD)
          })
        }))
      })), (0, QD.f)(HD("teamEliminated"), (JD => {
        var FD;
        const kD = null === (FD = DD.get("hud").wire) || void 0 === FD ? void 0 : FD[3];
        if (!JD || JD.wire[1] === kD) return;
        const sD = JD.wire[1];
        cD(sD), qD({
          accent: {
            team: sD
          },
          iconItem: (0, ID.f)(sD),
          title: UD(`${ID.d}teamEliminated`, {
            team: (0, ID.i)(UD, sD)
          }),
          sub: ""
        })
      })), (0, QD.f)(HD("finalKills"), (DD => {
        const JD = DD.at(-1);
        JD && JD.wire[1] === dD && fD({
          until: performance.now() + 1800,
          value: {
            id: JD.seq,
            victimName: xD(JD.wire[5])
          }
        })
      })), (0, QD.f)(HD("upgrade"), (DD => {
        if (!DD) return;
        const [, JD, FD, kD, sD] = DD.wire;
        if (JD === dD) return;
        const uD = (0, ID.o)(UD, kD, sD);
        qD({
          accent: {
            tone: "Cyan"
          },
          iconItem: null,
          title: "" === JD ? UD(`${ID.d}upgradeFree`, {
            upgrade: uD
          }) : UD(`${ID.d}upgradeBought`, {
            name: xD(FD),
            upgrade: uD
          }),
          sub: ""
        })
      })), (0, QD.f)(HD("hud"), (DD => {
        var JD;
        const FD = bJ(DD),
          kD = performance.now();
        if ("match" === (null === (JD = DD.wire) || void 0 === JD ? void 0 : JD[0]))
          for (const [xD, dD] of null !== (sD = nD.current) && void 0 !== sD ? sD : []) {
            var sD;
            !FD.has(xD) && dD <= kD + 2e3 && qD({
              accent: {
                tone: "bedsGone" === xD ? "Red" : "Cyan"
              },
              iconItem: (0, ID.u)(xD),
              title: (0, ID.h)(UD, xD),
              sub: UD(`${ID.d}phaseReached_${xD}`)
            })
          }
        nD.current = FD
      }));
      const bD = performance.now(),
        TD = zD.current > bD,
        iD = TD || JD,
        {
          shown: mD
        } = uD,
        KD = null !== mD && mD.until > bD;
      (0, kD.useEffect)((() => {
        const DD = performance.now();
        pD((FD => function(DD, JD, FD) {
          const {
            shown: kD,
            waiting: sD
          } = DD, UD = null !== kD && kD.until > JD;
          if (FD > JD) return UD ? {
            shown: null,
            waiting: CJ([kD.toast, ...sD])
          } : DD;
          if (UD) return DD;
          const xD = sD.filter((DD => {
            let {
              at: kD
            } = DD;
            return JD - Math.max(kD, FD) < 15e3
          }));
          if (0 === xD.length) return null === kD && 0 === sD.length ? DD : cJ;
          const [dD, ...uD] = xD;
          return {
            shown: {
              toast: dD,
              until: JD + (uD.length > 0 ? 2e3 : 3e3)
            },
            waiting: uD
          }
        }(FD, DD, JD ? 1 / 0 : Math.max(zD.current, jD.current))))
      }), [uD, KD, TD, JD]);
      const ED = new Map([...eD].filter((DD => {
          let [, JD] = DD;
          return JD > bD
        }))),
        YD = [KD ? mD.until : 0, ...ED.values(), null !== (FD = null === rD || void 0 === rD ? void 0 : rD.until) && void 0 !== FD ? FD : 0, null !== (sD = null === LD || void 0 === LD ? void 0 : LD.until) && void 0 !== sD ? sD : 0, TD && uD.waiting.length > 0 ? zD.current : 0].filter((DD => DD > bD));
      return (0, BJ.d)(YD.length > 0 ? Math.min(...YD) : 0), {
        toast: KD && !iD ? mD.toast : null,
        flashes: ED,
        bedLost: rD && rD.until > bD ? rD.value : null,
        stamp: LD && LD.until > bD ? LD.value : null
      }
    }

    function bJ(DD) {
      var JD, FD;
      return new Map((null !== (JD = null === (FD = DD.wire) || void 0 === FD ? void 0 : FD[6]) && void 0 !== JD ? JD : []).map(((JD, FD) => {
        let [kD] = JD;
        return [kD, DD.scheduleAt[FD]]
      })))
    }

    function TJ(DD) {
      let {
        store: JD,
        mode: FD
      } = DD;
      const sD = (0, qD.f)(JD, "hud"),
        UD = (0, SD.k)(),
        [xD, dD] = (0, kD.useState)(!1),
        uD = VJ(JD, xD),
        {
          t: pD
        } = (0, BD.I)();
      ! function(DD, JD) {
        (0, kD.useEffect)((() => (0, XD.s)({
          mark: (FD, kD) => function(DD, JD, FD, kD) {
            const sD = null === JD.victim.id ? (0, ID.y)(JD.withItem) : null;
            if (null !== sD) return {
              tag: null,
              className: "BedwarsBedRow",
              victimName: kD(`${ID.d}bedRow`, {
                team: (0, ID.i)(kD, sD)
              })
            };
            const UD = JD.killer.id !== JD.victim.id && DD.get("leaderboard").some((DD => {
              let [FD] = DD;
              return FD === JD.killer.id
            }));
            return DD.get("finalKills").some((DD => {
              let {
                at: kD,
                wire: sD
              } = DD;
              return sD[4] === JD.victim.id && (!UD || sD[1] === JD.killer.id) && Math.abs(kD - FD) < 1e3
            })) ? {
              tag: kD(`${ID.d}finalTag`),
              className: null,
              victimName: null
            } : null
          }(DD, FD, kD, JD)
        })), [DD, JD]), (0, QD.f)(HD("finalKills"), XD.p)
      }(JD, pD);
      const zD = sD.wire;
      if (!zD || "match" !== zD[0] || UD) return null;
      const jD = zD[4];
      return (0, cD.jsxs)("div", {
        className: "BedwarsHud",
        children: [(0, cD.jsx)(uJ, {
          hud: sD,
          wire: zD,
          moments: uD,
          matchEvents: FD.matchEvents,
          onToastsUnder: dD
        }), !jD && (0, cD.jsxs)(cD.Fragment, {
          children: [FD.wallet && (0, cD.jsx)(fJ, {}), (0, cD.jsx)(xJ, {
            moments: uD
          })]
        })]
      })
    }
    var iJ = FD(66395),
      mJ = FD(39064),
      KJ = FD(66403);

    function EJ(DD) {
      var JD;
      let {
        store: FD,
        state: kD,
        noTierLossKey: sD
      } = DD;
      const {
        t: UD
      } = (0, BD.I)(), xD = (0, SD.n)(), dD = (0, IJ.d)((0, qD.f)(FD, "death"), kD.alive), pD = (0, qD.f)(FD, "hud").wire, zD = TD(FD);
      (0, mJ.f)(kD.showing);
      const [, jD = "other", tD = "", eD = "", yD = "", hD = "", rD = []] = null !== dD && void 0 !== dD ? dD : [], GD = "player" === jD && "" !== tD, LD = null === pD || void 0 === pD || null === (JD = pD[5].find((DD => {
        let [JD] = DD;
        return JD === pD[3]
      }))) || void 0 === JD ? void 0 : JD[1], nD = GD && (0, cD.jsxs)(cD.Fragment, {
        children: [hD && (0, cD.jsxs)(cD.Fragment, {
          children: [(0, cD.jsx)("span", {
            className: "BedwarsDeathItem",
            children: (0, cD.jsx)(fD.c, {
              itemName: hD,
              amount: 0
            })
          }), (0, cD.jsx)("span", {
            children: hD
          }), (0, cD.jsx)("span", {
            children: "\xb7"
          })]
        }), (0, cD.jsx)(mD, {
          team: yD
        }), (0, cD.jsx)("span", {
          children: (0, ID.i)(UD, yD)
        })]
      }), ZD = !GD && "" !== eD && UD(`${CD}lastHitBy`, {
        name: xD(eD)
      });
      return (0, cD.jsxs)("div", {
        className: "BedwarsDeathCard MatchDeathCard",
        style: GD ? (0, ID.m)(yD) : void 0,
        children: [zD && (0, cD.jsx)(AD.e, {
          level: 2,
          surface: "panel",
          className: "BedwarsDeathResult",
          children: (0, cD.jsx)(iD, {
            result: zD
          })
        }), (0, cD.jsx)(KJ.b, {
          killerId: GD ? tD : null,
          eyebrow: GD && UD(`${CD}killedBy`),
          title: GD ? xD(eD) : VD(UD, jD),
          detail: nD || ZD,
          state: kD
        }), (0, cD.jsxs)("div", {
          className: "BedwarsDeathLife",
          children: [pD && LD && (0, cD.jsxs)(AD.e, {
            as: "span",
            level: 2,
            surface: "card",
            className: uD()("BedwarsDeathChip SmallTextBold", "gone" === LD ? "Bad" : "Good"),
            children: [(0, cD.jsx)(mD, {
              team: pD[3],
              gone: "gone" === LD
            }), UD("gone" === LD ? `${CD}bedGoneLastLife` : `${CD}bedSafe`)]
          }), dD && rD.map((DD => (0, cD.jsx)(YJ, {
            loss: DD
          }, DD[0]))), dD && 0 === rD.length && (0, cD.jsx)(AD.e, {
            as: "span",
            level: 2,
            surface: "card",
            className: "BedwarsDeathChip SmallTextBold Dim",
            children: UD(`${CD}${sD}`)
          })]
        }), (0, cD.jsx)("div", {
          className: "BedwarsDeathStatus FullyFancyText",
          children: kD.status
        })]
      })
    }

    function YJ(DD) {
      let {
        loss: [JD, FD, kD]
      } = DD;
      const {
        t: sD
      } = (0, BD.I)();
      return (0, cD.jsxs)(AD.e, {
        as: "span",
        level: 2,
        surface: "card",
        className: "BedwarsDeathChip SmallTextBold",
        children: ["" !== kD && (0, cD.jsx)("span", {
          className: "BedwarsDeathItem",
          children: (0, cD.jsx)(fD.c, {
            itemName: `${kD} ${JD}`,
            amount: 0
          })
        }), sD(`${CD}tool_${JD}`), ": ", (0, cD.jsx)("s", {
          children: FD
        }), "" !== kD && ` \u2192 ${kD}`]
      })
    }

    function MJ(DD) {
      var JD;
      let {
        store: FD,
        actions: sD,
        showing: UD
      } = DD;
      const {
        t: xD
      } = (0, BD.I)(), dD = (0, qD.f)(FD, "hud").wire, uD = (0, qD.f)(FD, "eliminations"), pD = (0, qD.f)(FD, "leaderboard"), zD = TD(FD), jD = (0, SD.i)(), [tD, eD] = (0, kD.useState)(null);
      (0, kD.useLayoutEffect)((() => {
        const DD = null === tD || void 0 === tD ? void 0 : tD.parentElement;
        if (!tD || !DD) return;
        const JD = () => {
          DD.style.setProperty("--bwCardWidth", `${tD.offsetWidth+1}px`);
          const JD = [...DD.querySelectorAll(".RespawnActionLabel")].some((DD => DD.offsetHeight > 1.6 * parseFloat(getComputedStyle(DD).fontSize)));
          DD.classList.toggle("BedwarsEliminatedWrapped", JD)
        };
        JD();
        const FD = new ResizeObserver(JD);
        FD.observe(tD), FD.observe(DD);
        const kD = DD.querySelector(".BedwarsEliminatedActions");
        return kD && FD.observe(kD), () => {
          FD.disconnect()
        }
      }), [tD]);
      const yD = null !== dD && (null !== zD || "match" === dD[0] && dD[4]) && "" !== dD[3];
      if ((0, mJ.f)(UD && yD), !dD || !yD) return (0, cD.jsx)(cD.Fragment, {
        children: sD
      });
      const rD = dD[3],
        GD = null === (JD = uD.find((DD => DD.wire[1] === rD))) || void 0 === JD ? void 0 : JD.wire,
        LD = pD.find((DD => DD[0] === jD));
      return (0, cD.jsxs)("div", {
        className: "BedwarsEliminated",
        children: [(0, cD.jsxs)(AD.e, {
          level: 2,
          surface: "panel",
          ref: eD,
          className: "BedwarsEliminatedCard",
          children: [zD && (0, cD.jsx)(iD, {
            result: zD
          }), !zD && (0, cD.jsxs)(cD.Fragment, {
            children: [(0, cD.jsxs)("div", {
              className: "BedwarsEliminatedTitle FullyFancyText",
              children: [(0, cD.jsx)(hD.e, {
                name: "skull"
              }), xD(`${CD}eliminated`)]
            }), (0, cD.jsxs)("div", {
              className: "BedwarsEliminatedPlace FullyFancyText",
              children: [GD && (0, cD.jsxs)(cD.Fragment, {
                children: ["#", GD[2], " ", (0, cD.jsx)("span", {
                  children: xD(`${CD}ofTeams`, {
                    teams: String(GD[3])
                  })
                })]
              }), !GD && (0, cD.jsx)("span", {
                children: xD(`${CD}teamPlaysOn`)
              })]
            })]
          }), LD && (0, cD.jsxs)("div", {
            className: "BedwarsEliminatedStats",
            children: [(0, cD.jsx)(SD.h, {
              surface: "card",
              value: String(LD[4]),
              label: xD(`${CD}finalKills`)
            }), (0, cD.jsx)(SD.h, {
              surface: "card",
              value: String(LD[5]),
              label: xD(`${CD}bedsBroken`)
            }), (0, cD.jsx)(SD.h, {
              surface: "card",
              value: String(LD[3]),
              label: xD(`${CD}kills`)
            })]
          })]
        }), (0, cD.jsx)("div", {
          className: "BedwarsEliminatedActions",
          children: sD
        })]
      })
    }
    var NJ = FD(3031),
      aJ = FD(39011),
      RJ = FD(6437),
      HJ = FD(42128),
      oJ = FD(38704),
      gJ = FD(6738),
      vJ = FD(66411);

    function PJ(DD) {
      var JD;
      let {
        store: FD
      } = DD;
      const sD = (0, qD.f)(FD, "roundEnd"),
        [UD, , , xD = ""] = null !== (JD = (0, qD.f)(FD, "hud").wire) && void 0 !== JD ? JD : [],
        dD = (0, yD.l)("localPlayerAlive"),
        uD = (0, nD.f)(sD.lobbyAt),
        pD = (0, SD.k)(),
        [zD, jD] = (0, kD.useState)(0),
        {
          isUiHidden: tD
        } = (0, wD.p)(["isUiHidden"]),
        eD = !1 === (0, RJ.g)(),
        hD = "roundEnd" === sD.wire[0] && "ended" === UD && dD && uD > 0 && !pD && zD !== sD.lobbyAt && !tD && eD;
      return (0, mJ.l)(hD), (0, cD.jsx)(oJ.d, {
        showing: hD,
        globallyUniqueKey: "BedwarsResults",
        children: "roundEnd" === sD.wire[0] && (0, cD.jsx)(lJ, {
          wire: sD.wire,
          myTeam: xD,
          secondsLeft: uD,
          close: () => {
            jD(sD.lobbyAt)
          }
        })
      })
    }

    function lJ(DD) {
      let {
        wire: JD,
        myTeam: FD,
        secondsLeft: sD,
        close: UD
      } = DD;
      const {
        t: xD
      } = (0, BD.I)(), dD = (0, HJ.e)(), pD = (0, aJ.h)(), [zD] = (0, kD.useState)((() => performance.now())), jD = (0, mJ.j)(zD), [, tD, , eD, yD, rD, LD, fD, nD, qD] = JD;
      return (0, cD.jsx)(gJ.d, {
        close: UD,
        togglePointerLock: !1,
        closeOnPressBackground: !1,
        className: "BedwarsResultsScreen MatchResultsScreen",
        children: (0, cD.jsxs)("section", {
          className: uD()("BedwarsResults", "win" === tD ? "Won" : "Lost"),
          role: "dialog",
          "aria-modal": "true",
          "aria-labelledby": "bedwarsResultsTitle",
          children: [(0, cD.jsxs)("header", {
            id: "bedwarsResultsTitle",
            className: "BedwarsResultsTop",
            children: [(0, cD.jsx)(SD.d, {
              children: bD(xD, JD)
            }), "spectated" !== tD && "" !== eD && (0, cD.jsx)("div", {
              className: "BedwarsResultsWhy SmallTextBold",
              style: (0, ID.m)(eD),
              children: xD(`${CD}teamWins`, {
                team: (0, ID.i)(xD, eD)
              })
            })]
          }), (0, cD.jsxs)("div", {
            className: "BedwarsResultsMid",
            children: [rD && (0, cD.jsx)(OJ, {
              mvp: rD
            }), "spectated" !== tD && (0, cD.jsxs)("div", {
              className: "BedwarsResultsYou",
              children: [(0, cD.jsx)(SD.h, {
                surface: "hud",
                value: String(fD),
                label: xD(`${CD}finalKills`)
              }), (0, cD.jsx)(SD.h, {
                surface: "hud",
                value: String(nD),
                label: xD(`${CD}bedsBroken`)
              }), (0, cD.jsx)(SD.h, {
                surface: "hud",
                value: String(LD),
                label: xD(`${CD}kills`)
              })]
            }), yD.length > 0 && (0, cD.jsx)("ol", {
              className: "BedwarsResultsPlaces",
              children: yD.map((DD => (0, cD.jsx)(QJ, {
                entry: DD,
                mine: DD[0] === FD && "spectated" !== tD
              }, DD[0])))
            })]
          }), (0, cD.jsxs)("div", {
            className: "BedwarsResultsActions",
            children: [(0, cD.jsxs)(GD.S, {
              onClick: NJ.h,
              disabled: !jD,
              touchPressOn: "pointerup",
              children: [(0, cD.jsx)(hD.e, {
                name: "door-open"
              }), " ", xD(`${CD}leave`)]
            }), (0, cD.jsx)(GD.h, {
              onClick: UD,
              disabled: !jD,
              touchPressOn: "pointerup",
              children: xD("sessionBasedGame:stayInLobby")
            }), (0, cD.jsxs)(GD.q, {
              className: "BedwarsResultsPlayAgain",
              onClick: dD,
              disabled: !jD,
              padDefaultFocus: !0,
              touchPressOn: "pointerup",
              children: [(0, cD.jsx)(vJ.d, {
                secondsLeft: sD,
                totalSeconds: Math.round(qD / 1e3),
                done: !1
              }), xD("respawnPage:playAgain")]
            })]
          }), null !== pD && (0, cD.jsx)(aJ.f, {
            offer: pD
          })]
        })
      })
    }

    function OJ(DD) {
      let {
        mvp: [JD, FD, kD, , , sD, UD]
      } = DD;
      const {
        t: xD
      } = (0, BD.I)(), dD = (0, SD.n)();
      return (0, cD.jsxs)(AD.e, {
        level: 3,
        surface: "panel",
        className: "BedwarsResultsMvp",
        style: (0, ID.m)(kD),
        children: [(0, cD.jsx)("span", {
          className: "BedwarsResultsCrown",
          children: (0, cD.jsx)(hD.e, {
            name: "crown"
          })
        }), (0, cD.jsx)("div", {
          className: "BedwarsResultsMvpHead",
          children: (0, cD.jsx)(SD.c, {
            playerId: JD
          })
        }), (0, cD.jsx)("div", {
          className: "BedwarsResultsMvpLabel SmallTextBold",
          children: xD(`${CD}mvp`)
        }), (0, cD.jsx)("div", {
          className: "BedwarsResultsMvpName SmallTextBold",
          children: dD(FD)
        }), (0, cD.jsx)("div", {
          className: "BedwarsResultsMvpStats SmallTextBold",
          children: xD(`${CD}mvpStats`, {
            finalKills: String(sD),
            beds: String(UD)
          })
        })]
      })
    }

    function QJ(DD) {
      let {
        entry: [JD, FD],
        mine: kD
      } = DD;
      const {
        t: sD
      } = (0, BD.I)();
      return (0, cD.jsxs)("li", {
        className: uD()("BedwarsResultsPlace SmallTextBold", {
          Mine: kD
        }),
        style: (0, ID.m)(JD),
        children: [(0, cD.jsxs)("span", {
          className: "BedwarsResultsPlaceNumber",
          children: ["#", FD]
        }), (0, cD.jsx)(mD, {
          team: JD
        }), (0, cD.jsx)("span", {
          className: "BedwarsResultsPlaceTeam",
          children: (0, ID.i)(sD, JD)
        })]
      })
    }

    function XJ(DD) {
      var JD, FD;
      let {
        store: sD,
        mode: xD
      } = DD;
      const dD = "lobby" !== (null !== (JD = null === (FD = (0, qD.f)(sD, "hud").wire) || void 0 === FD ? void 0 : FD[0]) && void 0 !== JD ? JD : "lobby");
      return (0, iJ.e)(dD), (0, kD.useEffect)((() => {
        const DD = (0, UD.L)((DD => (0, cD.jsx)(EJ, {
            store: sD,
            state: DD,
            noTierLossKey: xD.noTierLossKey
          })), {
            closesOnRespawn: !0
          }),
          JD = (0, UD.D)(((DD, JD) => (0, cD.jsx)(MJ, {
            store: sD,
            actions: DD,
            showing: JD
          })));
        return () => {
          DD(), JD()
        }
      }), [sD, xD.noTierLossKey]), (0, cD.jsx)(PJ, {
        store: sD
      })
    }

    function wJ(DD) {
      return (0, cD.jsxs)(cD.Fragment, {
        children: [(0, cD.jsx)(TJ, {
          ...DD
        }), (0, cD.jsx)(XJ, {
          ...DD
        }), (0, cD.jsx)(lD, {
          ...DD
        })]
      })
    }
    const WJ = "BedwarsUi";
    class AJ {
      constructor(DD) {
        this.mode = DD, this.store = new oD, this.votes = null, this.unregisterUi = null
      }
      open(DD) {
        let JD = arguments.length > 1 && void 0 !== arguments[1] ? arguments[1] : null;
        document.body.classList.add(WJ);
        const FD = (0, xD.f)(DD);
        this.votes = FD, this.unregisterUi = (0, UD.M)((0, kD.createElement)(kD.Fragment, null, (0, kD.createElement)(wJ, {
          store: this.store,
          votes: FD,
          mode: this.mode
        }), JD), {
          content: (0, kD.createElement)(KD, {
            store: this.store,
            titleKey: this.mode.boardTitleKey
          })
        })
      }
      close() {
        var DD, JD;
        document.body.classList.remove(WJ), null === (DD = this.unregisterUi) || void 0 === DD || DD.call(this), this.unregisterUi = null, null === (JD = this.votes) || void 0 === JD || JD.dispose(), this.votes = null
      }
      mj(DD, JD) {
        if (this.store.mj(DD, JD) && DD === sD) {
          var FD;
          const DD = this.store.get("lobby").wire;
          null === (FD = this.votes) || void 0 === FD || FD.onCards("lobby" === DD[0] ? DD[7] : [])
        }
      }
    }
  },
  38779: (DD, JD, FD) => {
    FD.d(JD, {
      C: () => zD,
      F: () => BD,
      c: () => UD,
      d: () => sD,
      f: () => dD,
      h: () => jD,
      i: () => pD,
      m: () => xD,
      o: () => hD,
      p: () => rD,
      s: () => LD,
      t: () => eD,
      u: () => tD,
      y: () => uD
    });
    var kD = FD(424);
    const sD = "bedwarsHud:",
      UD = ["Coal", "Iron Bar", "Diamond", "Moonstone"];

    function xD(DD) {
      if ("" !== DD) return {
        "--team": (0, kD.W)(DD),
        "--teamText": (0, kD._)(DD)
      }
    }

    function dD(DD) {
      return `${(0,kD.U)(DD)} Bed`
    }

    function uD(DD) {
      const JD = /^_?(\w+) Bed$/.exec(DD);
      return JD ? (0, kD.K)(JD[1]) : null
    }

    function pD(DD, JD) {
      return DD(`${sD}team_${JD}`)
    }

    function zD(DD, JD) {
      return [...DD.filter((DD => {
        let [FD] = DD;
        return FD === JD
      })), ...DD.filter((DD => {
        let [FD] = DD;
        return FD !== JD
      }))]
    }

    function jD(DD, JD) {
      return DD(`${sD}phase_${JD}`)
    }

    function tD(DD) {
      switch (DD) {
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

    function eD(DD) {
      return "slowerRespawns" === DD ? "hourglass" : "shield-halved"
    }
    const yD = new Set(["armour", "damage", "generator", "fortune", "bedTrap"]);

    function hD(DD, JD, FD) {
      return yD.has(JD) ? DD(`${sD}upgrade_${JD}`, {
        level: (0, kD.O)(FD)
      }) : DD("alarm" === JD && FD >= 2 ? `${sD}upgrade_recallAlarm` : `${sD}upgrade_${JD}`)
    }

    function rD(DD) {
      return DD.chest ? null : UD.map((JD => {
        let FD = 0;
        for (const sD of DD.player) {
          var kD;
          if ((null === sD || void 0 === sD ? void 0 : sD.name) === JD) FD += null !== (kD = sD.amount) && void 0 !== kD ? kD : 1
        }
        return FD
      })).join(",")
    }

    function GD(DD) {
      return DD.split(",").map(Number)
    }

    function BD(DD, JD) {
      const FD = null === JD ? void 0 : GD(JD);
      return Object.fromEntries(UD.map(((JD, kD) => {
        var sD;
        const UD = DD[JD],
          xD = null !== (sD = null === UD || void 0 === UD ? void 0 : UD.amount) && void 0 !== sD ? sD : 0,
          dD = null === UD || void 0 === UD ? void 0 : UD.inventoryAmount;
        return [JD, FD && void 0 !== dD ? Math.max(0, xD + FD[kD] - dD) : xD]
      })))
    }

    function LD(DD, JD) {
      const FD = GD(JD);
      return UD.every(((JD, kD) => {
        var sD;
        return (null === (sD = DD[JD]) || void 0 === sD ? void 0 : sD.inventoryAmount) === FD[kD]
      }))
    }
  },
  66312: (DD, JD, FD) => {
    FD.d(JD, {
      c: () => dD
    });
    var kD = FD(424),
      sD = FD(42404),
      UD = FD(44844);
    const xD = ["Leaf Bed", "_Leaf Bed Head", ...kD.Vc.flatMap((DD => [`${DD} Bed`, `_${DD} Bed Head`, `${DD} Strongbed`, `_${DD} Strongbed Head`]))];

    function dD() {
      let DD;
      return {
        onCreate(JD) {
          DD = JD
        },
        altVetoBlocks: xD,
        onPlayerAttemptAltAction(JD, FD, kD, xD, dD, uD) {
          var pD;
          if ((0, sD.c)(DD.getMetaInfo(dD).rootName) && !DD.isEntityInteractable(uD) && (0, UD.f)(null === (pD = DD.dN(JD)) || void 0 === pD ? void 0 : pD.typeObj.type)) return "preventAction"
        }
      }
    }
  },
  42404: (DD, JD, FD) => {
    function kD(DD) {
      return DD.includes("Leaf Bed")
    }

    function sD(DD) {
      return / Bed(?: Head)?(?:\||$)/.test(DD) && !kD(DD)
    }

    function UD(DD) {
      return DD.includes(" Strongbed")
    }

    function xD(DD) {
      return kD(DD) || sD(DD) || UD(DD)
    }
    FD.d(JD, {
      c: () => xD,
      g: () => kD,
      i: () => UD,
      j: () => sD
    })
  }
};
Object.freeze(modules);
for (const DD in modules) Object.freeze(modules[DD]);