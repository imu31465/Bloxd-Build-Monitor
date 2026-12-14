export const id = 204;
export const ids = [204];
export const modules = {
  40532: (TT, wT, NT) => {
    NT.d(wT, {
      d: () => xT
    });
    var dT = NT(11405),
      yT = NT(2541),
      rT = NT(1826);

    function xT(TT) {
      (0, yT.e)("shotDamageToShow", TT);
      const wT = (0, dT.j)(TT);
      (0, rT.i)("yourAttackHit", wT), (0, rT.i)("localGunHitmarker", TT), (0, rT.i)("damagedByOtherPlayer", wT)
    }
  },
  40481: (TT, wT, NT) => {
    NT.d(wT, {
      e: () => GT
    });
    var dT = NT(136),
      yT = NT(26),
      rT = NT(2541),
      xT = NT(1693),
      YT = NT(1891);

    function GT() {
      const TT = (0, YT.useNavigatePreserveSearch)(),
        {
          gameNameWithVariation: wT,
          review: NT
        } = (0, rT.m)("connectedGame");
      return () => {
        NT ? (0, YT.navigateToHomePage)() : (0, xT.qb)((() => {
          (0, yT.f)("inGameReplay"), TT((0, dT.c)(wT))
        }), "video_start")
      }
    }
  },
  42446: (TT, wT, NT) => {
    function dT(TT) {
      return "CubeBlock" === TT || "SlabBlock" === TT || "StairsBlock" === TT
    }

    function yT(TT) {
      return dT(TT) || "TwoDBlock" === TT
    }
    NT.d(wT, {
      c: () => dT,
      e: () => yT
    })
  },
  11561: (TT, wT, NT) => {
    NT.d(wT, {
      e: () => GT
    });
    var dT = NT(26),
      yT = NT(2834),
      rT = NT(1720),
      xT = NT(1777),
      YT = NT(6197);
    const GT = async () => {
      if ((0, xT.j)()) {
        if (!0 !== await rT.NotificationProvider.showPromptPopup({
            title: "controller:menusLeaveGameTitle",
            confirmText: "controller:menusLeaveGameLeave",
            cancelText: "controller:menusLeaveGameStay",
            destructive: !0
          }).getResult() || "inGame" !== dT.b.get("gameState")) return
      }
      const TT = await (0, YT.e)();
      "stay" !== TT && "inGame" === dT.b.get("gameState") && ("save" === TT && (0, YT.i)(), (0, yT.g)())
    }
  },
  64133: (TT, wT, NT) => {
    NT.d(wT, {
      b: () => Hw
    });
    var dT = NT(78);
    const yT = "bedwarsLobby";
    var rT = NT(4103),
      xT = NT(64140),
      YT = NT(1318),
      GT = NT.n(YT),
      oT = NT(425),
      VT = NT(414),
      hT = NT(706),
      mT = NT(26),
      WT = NT(11561),
      BT = NT(2541),
      FT = NT(1763),
      RT = NT(2445),
      ST = NT(1828),
      AT = NT(1414),
      DT = NT(64148),
      MT = NT(64150),
      uT = NT(2628),
      fT = NT(40498),
      kT = NT(64154),
      XT = NT(37395),
      UT = NT(1513);
    const lT = "bedwarsOverlays:",
      bT = {
        void: `${lT}diedVoid`,
        fall: `${lT}diedFall`,
        mob: `${lT}diedMob`,
        other: "respawnPage:youDied"
      };

    function gT(TT, wT) {
      return TT(bT["player" === wT ? "other" : wT])
    }

    function eT(TT, wT) {
      const [, NT, dT, yT, rT] = wT;
      return "spectated" === NT ? "" === yT ? TT(`${lT}matchOver`) : TT(`${lT}teamWins`, {
        team: (0, XT.m)(TT, yT)
      }) : "win" === NT ? TT(`${lT}victory`) : 0 === dT || rT.length <= 2 ? TT(`${lT}defeat`) : TT(`${lT}placeTitle`, {
        place: String(dT)
      })
    }

    function LT(TT) {
      var wT;
      const NT = null === (wT = (0, kT.d)(TT, "hud").wire) || void 0 === wT ? void 0 : wT[0],
        {
          wire: dT,
          lobbyAt: yT
        } = (0, kT.d)(TT, "roundEnd"),
        rT = (0, fT.i)(yT) > 0;
      return "ended" === NT && "roundEnd" === dT[0] && "spectated" !== dT[1] && rT ? dT : null
    }

    function ET(TT) {
      let {
        result: wT
      } = TT;
      const {
        t: NT
      } = (0, AT.G)(), dT = wT[3];
      return (0, UT.jsxs)("div", {
        className: GT()("BedwarsResultHeading", {
          Won: "win" === wT[1]
        }),
        children: [(0, UT.jsx)("div", {
          className: "BedwarsResultHeadingTitle FullyFancyText",
          children: eT(NT, wT)
        }), "" !== dT && (0, UT.jsx)("div", {
          className: "BedwarsResultHeadingWinner SmallTextBold",
          style: (0, XT.p)(dT),
          children: NT(`${lT}teamWins`, {
            team: (0, XT.m)(NT, dT)
          })
        })]
      })
    }

    function iT(TT) {
      let {
        team: wT,
        gone: NT = !1
      } = TT;
      return (0, UT.jsx)("span", {
        className: GT()("BedwarsBedIcon", {
          Gone: NT
        }),
        children: (0, UT.jsx)(uT.b, {
          itemName: (0, XT.k)(wT),
          amount: 0
        })
      })
    }

    function cT(TT) {
      var wT;
      let {
        store: NT,
        titleKey: dT
      } = TT;
      const {
        t: yT
      } = (0, AT.G)(), xT = (0, kT.d)(NT, "leaderboard"), YT = (0, kT.d)(NT, "spectators"), VT = (0, MT.l)(), [, hT = "", BT = "", RT = "", , uT = []] = null !== (wT = (0, kT.d)(NT, "hud").wire) && void 0 !== wT ? wT : [], fT = uT.filter((TT => TT[3] > 0)), bT = (0, XT.I)(fT, RT);
      return (0, UT.jsx)(DT.g, {
        titleId: "bedwarsBoardTitle",
        title: yT(`${lT}${dT}`),
        className: GT()("BedwarsBoard", {
          BedwarsBoardCols3: jT(uT.length)
        }),
        leading: (0, UT.jsxs)(ST.Q, {
          className: "BedwarsBoardLeave",
          onClick: () => {
            (0, WT.e)()
          },
          children: [(0, UT.jsx)(FT.d, {
            name: "arrow-left"
          }), " ", yT(`${lT}leave`)]
        }),
        meta: (0, UT.jsxs)(UT.Fragment, {
          children: [hT && (0, UT.jsx)("span", {
            children: hT
          }), BT && (0, UT.jsx)("span", {
            className: "BedwarsBoardMutation",
            children: BT
          })]
        }),
        footer: (0, UT.jsxs)(UT.Fragment, {
          children: [(0, UT.jsx)("span", {
            className: "BedwarsBoardWatching",
            children: YT.length > 0 && (0, UT.jsxs)(UT.Fragment, {
              children: [(0, UT.jsx)(FT.d, {
                name: "eye"
              }), " ", yT(`${lT}watching`, {
                count: YT.length
              }), " ", (0, UT.jsx)("span", {
                className: "BedwarsBoardWatchingNames",
                children: YT.map(VT).join(", ")
              })]
            })
          }), (0, UT.jsx)(ST.f, {
            onClick: () => {
              (0, rT.m)(), mT.b.set({
                openEverythingMenuName: oT.i.LOBBY_LEADERBOARD
              })
            },
            children: yT(`${lT}lobbyAndPlayers`)
          })]
        }),
        children: bT.map((TT => (0, UT.jsx)(KT, {
          team: TT,
          mine: TT[0] === RT,
          rows: xT.filter((wT => wT[2] === TT[0]))
        }, TT[0])))
      })
    }

    function KT(TT) {
      let {
        team: [wT, NT, dT, , yT],
        mine: rT,
        rows: xT
      } = TT;
      const {
        t: YT
      } = (0, AT.G)(), oT = (0, MT.l)(), VT = (0, MT.g)(), hT = (0, BT.m)("lobbyLeaderboardRows"), mT = (0, BT.m)("players"), WT = [{
        key: "name",
        header: (0, UT.jsxs)("span", {
          className: "MatchBoardTeam",
          children: [(0, UT.jsxs)("span", {
            className: "BedwarsBoardTeamName",
            children: [(0, UT.jsx)(iT, {
              team: wT,
              gone: "gone" === NT
            }), (0, XT.m)(YT, wT), rT && (0, UT.jsxs)("span", {
              className: "MatchBoardYou",
              children: [" \xb7 ", YT(`${lT}you`)]
            })]
          }), (0, UT.jsxs)("span", {
            className: "BedwarsBoardBed",
            children: ["gone" !== NT && (0, UT.jsxs)(UT.Fragment, {
              children: [(0, UT.jsx)(FT.d, {
                name: "check"
              }), " ", YT(`${lT}bed`)]
            }), "gone" === NT && !yT && YT(`${lT}alive`, {
              players: String(dT)
            }), "gone" === NT && yT && YT(`${lT}out`)]
          })]
        })
      }, {
        key: "kills",
        header: (0, UT.jsx)("abbr", {
          title: YT(`${lT}kills`),
          children: YT(`${lT}killsShort`)
        })
      }, {
        key: "finalKills",
        header: (0, UT.jsx)("abbr", {
          title: YT(`${lT}finalKills`),
          children: YT(`${lT}finalKillsShort`)
        })
      }, {
        key: "beds",
        header: (0, UT.jsx)("abbr", {
          title: YT(`${lT}bedsBroken`),
          children: YT(`${lT}bedsShort`)
        })
      }];
      return (0, UT.jsx)(DT.e, {
        card: !0,
        className: GT()("BedwarsBoardCard", {
          Mine: rT
        }),
        columns: WT,
        teamStyle: (0, XT.p)(wT),
        rows: xT,
        getRowKey: TT => TT[0],
        renderRow: TT => {
          let [wT, NT, , dT, yT, rT, xT] = TT;
          return (0, UT.jsx)(DT.d, {
            playerId: wT,
            name: PT(mT.byId[wT], oT(NT)),
            mine: wT === VT,
            dead: "alive" !== xT,
            note: qT(hT[wT]),
            values: [dT, yT, rT]
          })
        }
      })
    }

    function jT(TT) {
      return 3 === TT || 5 === TT || 6 === TT
    }

    function PT(TT, wT) {
      var NT;
      if ((null === TT || void 0 === TT ? void 0 : TT.name) !== wT) return wT;
      const dT = null === (NT = TT.cosmetics) || void 0 === NT ? void 0 : NT.nameColour;
      return (0, UT.jsx)(RT.d, {
        text: (0, VT.p)(TT.ranks, wT, dT === hT.c ? void 0 : dT)
      })
    }

    function qT(TT) {
      var wT, NT;
      const dT = null === TT || void 0 === TT || null === (wT = TT.values) || void 0 === wT ? void 0 : wT.rank,
        yT = null === TT || void 0 === TT || null === (NT = TT.values) || void 0 === NT ? void 0 : NT.mmrDisplay;
      return void 0 === dT || void 0 === yT ? null : (0, UT.jsxs)(UT.Fragment, {
        children: [(0, UT.jsx)(RT.d, {
          text: dT
        }), " \xb7 ", (0, UT.jsx)(RT.d, {
          text: yT
        })]
      })
    }
    var zT = NT(64163);
    const sT = ["bedDestroyed", "teamEliminated", "upgrade", "alarm", "death"];

    function aT(TT) {
      return `bedwars:${TT}`
    }
    class pT extends kT.c {
      constructor() {
        super(aT, {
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
      Qh(TT, wT) {
        switch (TT) {
          case "bedwarsHud":
            return this.receiveHud(wT), !0;
          case yT: {
            const TT = wT;
            return this.set("lobby", {
              wire: TT,
              startsAt: "lobby" === TT[0] ? (0, zT.c)(TT[2], this.get("lobby").startsAt) : 0
            }), !0
          }
          case "bedwarsRoundEnd": {
            const TT = wT;
            return this.set("roundEnd", {
              wire: TT,
              lobbyAt: "roundEnd" === TT[0] ? performance.now() + TT[9] : 0
            }), !0
          }
          case "bedwarsLeaderboard": {
            const [TT, NT] = wT;
            return this.set("leaderboard", TT), this.set("spectators", NT), !0
          }
          case "bedwarsEvent":
            return this.receiveEvent(wT), !0;
          default:
            return !1
        }
      }
      receiveHud(TT) {
        var wT, NT;
        const dT = this.get("hud"),
          yT = (null === (wT = dT.wire) || void 0 === wT ? void 0 : wT[0]) === TT[0];
        if (dT.wire && !yT && "lobby" === TT[0]) {
          for (const TT of sT) this.set(TT, null);
          this.set("eliminations", [])
        }
        const rT = new Map(yT && dT.wire ? dT.wire[6].map(((TT, wT) => {
            let [NT] = TT;
            return [NT, dT.scheduleAt[wT]]
          })) : []),
          [xT, YT] = TT[7],
          GT = TT[8],
          oT = yT ? null === (NT = dT.wire) || void 0 === NT ? void 0 : NT[8] : null,
          VT = null !== GT && (null === oT || void 0 === oT ? void 0 : oT[0]) === GT[0] && oT[1] === GT[1];
        this.set("hud", {
          wire: TT,
          scheduleAt: TT[6].map((TT => {
            var wT;
            let [NT, dT] = TT;
            return (0, zT.c)(dT, null !== (wT = rT.get(NT)) && void 0 !== wT ? wT : 0)
          })),
          shrinkAt: "scheduled" === xT ? (0, zT.c)(YT, dT.shrinkAt) : 0,
          matchEventAt: null === GT ? 0 : (0, zT.c)(GT[2], VT ? dT.matchEventAt : 0)
        })
      }
      receiveEvent(TT) {
        switch (TT[0]) {
          case "finalKill":
            this.set("finalKills", [...this.get("finalKills").slice(-11), this.entry(TT)]);
            break;
          case "bedDestroyed":
            this.set("bedDestroyed", this.entry(TT));
            break;
          case "teamEliminated": {
            const wT = this.entry(TT);
            this.set("teamEliminated", wT), this.set("eliminations", [...this.get("eliminations"), wT]);
            break
          }
          case "upgrade":
            this.set("upgrade", this.entry(TT));
            break;
          case "alarm":
            this.set("alarm", this.entry(TT));
            break;
          case "death":
            this.set("death", this.entry(TT))
        }
      }
    }
    var nT = NT(64172),
      vT = NT(64177),
      JT = NT(64185);

    function OT(TT) {
      let {
        store: wT,
        votes: NT,
        mode: dT
      } = TT;
      const yT = (0, kT.d)(wT, "lobby");
      if ("lobby" !== yT.wire[0]) return null;
      const rT = yT.wire;
      return (0, UT.jsx)(nT.b, {
        status: (0, UT.jsx)(CT, {
          wire: rT,
          startsAt: yT.startsAt
        }),
        cards: rT[7].length > 0 && (0, UT.jsx)(JT.e, {
          maps: rT[7],
          myVoteWeight: rT[8],
          mapAdd: rT[9],
          votes: NT,
          imageDir: dT.mapImageDir,
          className: "BedwarsVoteStrip",
          mutationLabel: TT => "" === TT ? null : TT
        })
      })
    }
    const CT = (0, dT.memo)((function(TT) {
      let {
        wire: wT,
        startsAt: NT
      } = TT;
      const [, dT, , yT, rT, xT, YT] = wT, {
        t: GT
      } = (0, AT.G)();
      return (0, UT.jsxs)(vT.g, {
        waiting: "waiting" === dT,
        startsAt: NT,
        children: [xT.length > 0 && (0, UT.jsxs)("span", {
          className: "BedwarsLobbyTeams",
          children: [(0, UT.jsx)("span", {
            className: "BedwarsLobbyPads",
            children: xT.map((TT => {
              let [wT, NT, dT] = TT;
              return (0, UT.jsx)(vT.d, {
                className: "BedwarsLobbyPad",
                label: YT === wT ? (0, XT.m)(GT, wT) : void 0,
                title: (0, XT.m)(GT, wT),
                count: NT,
                cap: dT,
                mine: YT === wT,
                style: (0, XT.p)(wT)
              }, wT)
            }))
          }), (0, UT.jsx)(vT.h, {
            onPad: "" !== YT
          })]
        }), 0 === xT.length && (0, UT.jsx)(vT.e, {
          count: yT,
          max: rT
        })]
      })
    }));
    var ZT = NT(1826),
      IT = NT(40270),
      tT = NT(2613),
      QT = NT(1501),
      HT = NT(37589),
      Tw = NT(1332),
      ww = NT(1134),
      Nw = NT(64193),
      dw = NT(64195);
    const yw = {
      offsetVar: "--clientGameToastsOffset",
      gapRem: .6,
      find: TT => {
        const wT = document.querySelector(HT.i);
        return wT && (0, HT.A)(wT, TT) ? wT : null
      },
      watch: HT.i
    };
    var rw = NT(64202);

    function xw(TT) {
      let {
        moments: wT
      } = TT;
      const {
        t: NT
      } = (0, AT.G)(), {
        isTouchScreen: dT
      } = (0, mT.i)(["isTouchScreen"]), {
        bedLost: yT,
        stamp: rT
      } = wT;
      return (0, UT.jsxs)(UT.Fragment, {
        children: [null !== yT && (0, UT.jsx)("div", {
          className: "BedwarsBedLostEdge"
        }, yT), null !== rT && (0, UT.jsx)(rw.b, {
          place: dT ? "BelowCrosshair" : "OverHotbar",
          children: (0, UT.jsxs)("div", {
            className: "BedwarsFinalKillStamp",
            children: [(0, UT.jsxs)("b", {
              className: "SmallTextBold",
              children: [(0, UT.jsx)(FT.d, {
                name: "skull"
              }), NT(`${XT.h}finalKill`)]
            }), (0, UT.jsx)("span", {
              className: "SmallTextBold",
              children: rT.victimName
            })]
          }, rT.id)
        })]
      })
    }

    function Yw(TT) {
      let {
        myTeam: wT
      } = TT;
      const {
        t: NT
      } = (0, AT.G)();
      return (0, UT.jsxs)("div", {
        className: "BedwarsBedLostBanner",
        children: [(0, UT.jsxs)("div", {
          className: "BedwarsBedLostTitle FullyFancyText",
          children: [(0, UT.jsx)("span", {
            className: "BedwarsBedLostItem",
            children: (0, UT.jsx)(uT.b, {
              itemName: (0, XT.k)(wT),
              amount: 0
            })
          }), NT(`${XT.h}yourBedDestroyed`)]
        }), (0, UT.jsx)("div", {
          className: "BedwarsBedLostSub SmallTextBold",
          children: NT(`${XT.h}noMoreRespawns`)
        })]
      })
    }

    function Gw(TT) {
      let {
        hud: wT,
        wire: NT,
        moments: yT,
        matchEvents: rT,
        onToastsUnder: xT
      } = TT;
      const [YT, oT] = (0, dT.useState)(null), [VT, hT] = (0, dT.useState)(null), {
        top: WT
      } = (0, HT.F)(VT, YT), {
        isTouchScreen: BT
      } = (0, mT.i)(["isTouchScreen"]), FT = (0, ww.p)(Tw.k) && BT;
      (0, Nw.e)(VT, WT),
      function(TT, wT, NT) {
        (0, dw.c)(TT, wT, yw, NT && (TT => {
          NT(null !== TT && (0, HT.B)(TT.part, TT.rect))
        }))
      }(VT, WT, xT);
      const [, , , RT, , ST, AT, DT, MT] = NT, uT = null !== yT.toast && (0, UT.jsx)(Bw, {
        toast: yT.toast
      }, `toast-${yT.toast.id}`), fT = "scheduled" === DT[0] && (0 === AT.length || wT.shrinkAt < wT.scheduleAt[0]);
      return (0, UT.jsxs)("div", {
        ref: oT,
        className: "BedwarsTopHud",
        style: null === WT ? void 0 : {
          top: WT
        },
        children: [(0, UT.jsxs)("div", {
          ref: hT,
          className: "BedwarsTopStatus",
          children: [(0, UT.jsx)("div", {
            className: "BedwarsTeamStrip",
            children: (0, XT.I)(ST, RT).map((TT => (0, UT.jsx)(ow, {
              team: TT,
              mine: TT[0] === RT,
              flashing: yT.flashes.has(TT[0])
            }, TT[0])))
          }), (0, UT.jsxs)("div", {
            className: GT()("BedwarsPhaseRow", {
              Events: rT
            }),
            children: [AT.length > 0 && !fT && (0, UT.jsx)(Vw, {
              phase: AT[0][0],
              endsAt: wT.scheduleAt[0]
            }), "collapsing" === DT[0] && (0, UT.jsx)(mw, {
              endsAt: 0
            }), fT && (0, UT.jsx)(mw, {
              endsAt: wT.shrinkAt
            }), null !== MT && (0, UT.jsx)(hw, {
              matchEvent: MT,
              endsAt: wT.matchEventAt
            })]
          }), FT && (0, UT.jsxs)("div", {
            className: "BedwarsToastSlot",
            children: [(0, UT.jsx)(Bw, {
              toast: Ww,
              sizer: !0
            }), uT]
          })]
        }), null !== yT.bedLost && (0, UT.jsx)(Yw, {
          myTeam: RT
        }, `bed-${yT.bedLost}`), !FT && uT]
      })
    }

    function ow(TT) {
      let {
        team: wT,
        mine: NT,
        flashing: dT
      } = TT;
      const {
        t: yT
      } = (0, AT.G)(), {
        isTouchScreen: rT
      } = (0, mT.i)(["isTouchScreen"]), [xT, YT, oT, VT, hT] = wT, WT = "gone" !== YT;
      return (0, UT.jsxs)("div", {
        className: GT()("BedwarsTeamChip", {
          Mine: NT,
          Out: hT,
          NoBed: !WT && !hT,
          Flash: dT
        }),
        style: (0, XT.p)(xT),
        children: [hT && (0, UT.jsx)(FT.d, {
          name: "xmark",
          className: "BedwarsTeamChipX"
        }), !hT && WT && (0, UT.jsx)("span", {
          className: "BedwarsTeamChipBed",
          children: (0, UT.jsx)(uT.b, {
            itemName: (0, XT.k)(xT),
            amount: 0
          })
        }), !hT && !WT && (0, UT.jsx)("span", {
          className: "BedwarsTeamChipCount",
          children: oT
        }), !hT && VT > 1 && (0, UT.jsx)("span", {
          className: "BedwarsTeamChipPips",
          children: Array.from({
            length: VT
          }, ((TT, wT) => (0, UT.jsx)("i", {
            className: GT()({
              On: wT < oT
            })
          }, wT)))
        }), NT && !rT && (0, UT.jsx)("span", {
          className: "BedwarsYouTag",
          children: yT(`${XT.h}you`)
        })]
      })
    }

    function Vw(TT) {
      let {
        phase: wT,
        endsAt: NT
      } = TT;
      const {
        t: dT
      } = (0, AT.G)(), yT = (0, fT.i)(NT), rT = (0, XT.B)(wT);
      return (0, UT.jsxs)(QT.d, {
        level: 3,
        surface: "hud",
        className: GT()("BedwarsPhaseChip SmallTextBold", {
          Red: "bedsGone" === wT,
          Pulse: yT <= 10
        }),
        children: [null !== rT && (0, UT.jsx)("span", {
          className: "BedwarsPhaseItem",
          children: (0, UT.jsx)(uT.b, {
            itemName: rT,
            amount: 0
          })
        }), null === rT && (0, UT.jsx)(FT.d, {
          name: (0, XT.A)(wT),
          className: "BedwarsPhaseIcon"
        }), (0, UT.jsx)("span", {
          children: (0, XT.l)(dT, wT)
        }), (0, UT.jsx)("b", {
          children: (0, fT.b)(yT)
        })]
      })
    }

    function hw(TT) {
      let {
        matchEvent: wT,
        endsAt: NT
      } = TT;
      const {
        t: dT
      } = (0, AT.G)(), yT = (0, fT.i)(NT), [rT, xT, , YT, oT] = wT, VT = dT(`${XT.h}matchEvent_${rT}`), hT = "running" === xT;
      return (0, UT.jsxs)(QT.d, {
        level: 3,
        surface: "hud",
        className: GT()("BedwarsPhaseChip BedwarsEventChip SmallTextBold", {
          Pulse: !hT && yT <= 10
        }),
        style: {
          "--event": oT
        },
        children: [(0, UT.jsx)("span", {
          className: "BedwarsEventIcon",
          children: (0, UT.jsx)(tT.d, {
            icon: YT,
            style: {
              color: oT,
              fontSize: "1em"
            }
          })
        }), !hT && (0, UT.jsx)("span", {
          children: dT(`${XT.h}matchEventIn`, {
            name: VT
          })
        }), hT && (0, UT.jsxs)(UT.Fragment, {
          children: [(0, UT.jsx)("span", {
            className: "BedwarsEventName",
            children: VT
          }), (0, UT.jsx)(FT.d, {
            name: "shield-halved",
            className: "BedwarsEventSafeIcon"
          }), (0, UT.jsx)("span", {
            className: "BedwarsEventSafe",
            children: dT(`${XT.h}bedsSafe`)
          })]
        }), (0, UT.jsx)("b", {
          children: (0, fT.b)(yT)
        })]
      })
    }

    function mw(TT) {
      let {
        endsAt: wT
      } = TT;
      const {
        t: NT
      } = (0, AT.G)(), dT = (0, fT.i)(wT);
      return (0, UT.jsxs)(QT.d, {
        level: 3,
        surface: "hud",
        className: GT()("BedwarsPhaseChip Red SmallTextBold", {
          Pulse: 0 !== wT && dT <= 10
        }),
        children: [(0, UT.jsx)(FT.d, {
          name: "triangle-exclamation",
          className: "BedwarsPhaseIcon"
        }), (0, UT.jsx)("span", {
          children: NT(0 === wT ? `${XT.h}arenaCollapsing` : `${XT.h}arenaCollapse`)
        }), 0 !== wT && (0, UT.jsx)("b", {
          children: (0, fT.b)(dT)
        })]
      })
    }
    const Ww = {
      id: 0,
      at: 0,
      accent: {
        tone: "Red"
      },
      iconItem: (0, XT.k)("Red"),
      title: "\xa0",
      sub: ""
    };

    function Bw(TT) {
      let {
        toast: wT,
        sizer: NT = !1
      } = TT;
      const {
        accent: dT,
        iconItem: yT,
        icon: rT = "arrow-up",
        title: xT,
        sub: YT
      } = wT, oT = "team" in dT ? dT.team : null;
      return (0, UT.jsxs)("div", {
        className: GT()("BedwarsToast SmallTextBold", "tone" in dT ? dT.tone : "Team", {
          BedwarsToastSizer: NT
        }),
        style: null === oT ? void 0 : (0, XT.p)(oT),
        "aria-hidden": NT || void 0,
        children: [null !== yT && (0, UT.jsx)("span", {
          className: "BedwarsToastItem",
          children: (0, UT.jsx)(uT.b, {
            itemName: yT,
            amount: 0
          })
        }), null === yT && (0, UT.jsx)(FT.d, {
          name: rT,
          className: "BedwarsToastIcon"
        }), (0, UT.jsx)("span", {
          className: "BedwarsToastTitle",
          children: xT
        }), "" !== YT && (0, UT.jsx)("span", {
          className: "BedwarsToastSub",
          children: YT
        })]
      })
    }
    var Fw = NT(4081),
      Rw = NT(40474),
      Sw = NT(64207);
    const Aw = "BedwarsWalletAboveBars";
    let Dw = 1;

    function Mw() {
      const TT = (0, Fw.l)("currencyAmounts");
      return TT ? (0, UT.jsx)(Rw.g, {
        placement: "statBars",
        children: (0, UT.jsx)(uw, {
          currencies: TT
        })
      }) : null
    }

    function uw(TT) {
      let {
        currencies: wT
      } = TT;
      const [NT, yT] = (0, dT.useState)(null), [rT, xT] = (0, dT.useState)(null), YT = function(TT, wT) {
        const [NT, yT] = (0, dT.useState)(!1);
        return (0, dT.useLayoutEffect)((() => {
          const NT = null === TT || void 0 === TT ? void 0 : TT.closest(".BottomScreenStatBarList");
          if (!TT || !wT || !NT) return;
          const dT = () => {
            const dT = NT.getBoundingClientRect(),
              rT = NT.querySelector(".BottomScreenStatBarWrapper"),
              xT = dT.left + wT.getBoundingClientRect().width,
              YT = rT ? rT.getBoundingClientRect().left - 8 : dT.right;
            yT(YT - xT < TT.scrollWidth)
          };
          dT();
          const rT = new ResizeObserver(dT);
          rT.observe(NT), rT.observe(TT), rT.observe(wT);
          const xT = new MutationObserver(dT);
          return xT.observe(NT, {
            childList: !0
          }), () => {
            rT.disconnect(), xT.disconnect()
          }
        }), [TT, wT]), (0, dT.useEffect)((() => (document.body.classList.toggle(Aw, NT), () => {
          document.body.classList.remove(Aw)
        })), [NT]), NT
      }(NT, rT), VT = function(TT) {
        const wT = (0, BT.i)("inventory", XT.u),
          NT = (0, dT.useRef)(!1);
        null === wT ? NT.current = !1 : !NT.current && (0, XT.x)(TT, wT) && (NT.current = !0);
        const yT = NT.current ? wT : null;
        return (0, dT.useMemo)((() => (0, XT.K)(TT, yT)), [TT, yT])
      }(wT), hT = function(TT) {
        var wT, NT;
        const {
          openEverythingMenuName: yT
        } = (0, mT.i)(["openEverythingMenuName"]), rT = yT === oT.i.SHOP, [xT, YT] = (0, dT.useState)([]), GT = (0, dT.useRef)({}), VT = (0, dT.useRef)({}), hT = (0, dT.useRef)(0);
        (0, dT.useEffect)((() => {
          let wT = !1;
          for (const dT of XT.d) {
            const yT = TT[dT],
              xT = GT.current[dT];
            var NT;
            if (GT.current[dT] = yT, void 0 !== xT && yT > xT && !rT) VT.current[dT] = (null !== (NT = VT.current[dT]) && void 0 !== NT ? NT : 0) + yT - xT, wT = !0
          }
          wT && (window.clearTimeout(hT.current), hT.current = window.setTimeout((() => {
            const TT = performance.now(),
              wT = XT.d.flatMap((wT => {
                var NT;
                const dT = null !== (NT = VT.current[wT]) && void 0 !== NT ? NT : 0;
                return dT > 0 ? [{
                  id: Dw++,
                  currency: wT,
                  amount: dT,
                  until: TT + 1200
                }] : []
              }));
            VT.current = {}, YT((NT => [...NT.filter((wT => {
              let {
                until: NT
              } = wT;
              return NT > TT
            })), ...wT]))
          }), 600))
        }), [TT, rT]), (0, dT.useEffect)((() => () => {
          window.clearTimeout(hT.current)
        }), []);
        const WT = performance.now(),
          BT = xT.filter((TT => {
            let {
              until: wT
            } = TT;
            return wT > WT
          }));
        return (0, Sw.b)(null !== (wT = null === (NT = BT[0]) || void 0 === NT ? void 0 : NT.until) && void 0 !== wT ? wT : 0), BT
      }((0, dT.useMemo)((() => (0, XT.K)(wT, null)), [wT]));
      return (0, UT.jsxs)(UT.Fragment, {
        children: [(0, UT.jsx)("span", {
          ref: xT,
          className: "BedwarsWalletReach"
        }), (0, UT.jsx)("div", {
          ref: yT,
          className: GT()("BedwarsWallet", {
            AboveBars: YT
          }),
          children: XT.d.map((TT => {
            const wT = VT[TT];
            return (0, UT.jsxs)(QT.d, {
              level: 3,
              surface: "hud",
              className: GT()("BedwarsWalletChip", {
                Zero: 0 === wT
              }),
              children: [(0, UT.jsx)("span", {
                className: "BedwarsWalletIcon",
                children: (0, UT.jsx)(uT.b, {
                  itemName: TT,
                  amount: 0
                })
              }), (0, UT.jsx)("span", {
                className: "BedwarsWalletAmount SmallTextBold",
                children: wT
              }), hT.filter((wT => wT.currency === TT)).map((TT => (0, UT.jsx)("span", {
                className: "BedwarsWalletFloater SmallTextBold",
                children: `+${TT.amount}`
              }, TT.id)))]
            }, TT)
          }))
        })]
      })
    }
    var fw = NT(40532),
      kw = NT(64211);
    const Xw = {
      shown: null,
      waiting: []
    };

    function Uw(TT) {
      if (TT.length <= 4) return TT;
      const wT = TT.reduce(((TT, wT) => wT.at < TT.at ? wT : TT));
      return TT.filter((TT => TT !== wT))
    }
    let lw = 1;

    function bw(TT, wT) {
      var NT, yT;
      const {
        t: rT
      } = (0, AT.G)(), xT = (0, MT.l)(), YT = (0, MT.g)(), [GT, oT] = (0, dT.useState)(Xw), VT = (0, dT.useRef)(0), hT = (0, dT.useRef)(0);
      (0, dT.useEffect)((() => {
        if (wT) return () => {
          hT.current = performance.now()
        }
      }), [wT]);
      const [, mT] = (0, dT.useReducer)((TT => TT + 1), 0), [WT, FT] = (0, dT.useState)(new Map), [RT, ST] = (0, dT.useState)(null), [DT, uT] = (0, dT.useState)(null), fT = (0, dT.useRef)(null);
      fT.current ??= gw(TT.get("hud"));
      const kT = TT => {
        const wT = performance.now();
        oT((NT => function(TT, wT) {
          return {
            ...TT,
            waiting: Uw([...TT.waiting, wT])
          }
        }(NT, {
          ...TT,
          id: lw++,
          at: wT
        })))
      };
      (0, fw.d)((() => {
        const TT = performance.now(),
          wT = VT.current <= TT;
        VT.current = TT + 4e3, wT && mT()
      }));
      const UT = TT => {
          FT((wT => new Map(wT).set(TT, performance.now() + 1600)))
        },
        bT = (0, dT.useRef)(null);
      (0, BT.e)("localPlayerAliveSet", (wT => {
        var NT;
        if (!wT) return void(bT.current ??= performance.now());
        const dT = TT.get("death"),
          yT = bT.current;
        if (bT.current = null, null === yT || !dT || !(0, kw.c)(dT.at, yT)) return;
        const [, YT, GT, hT, mT, WT, , , BT] = dT.wire;
        if (BT || "match" !== (null === (NT = TT.get("hud").wire) || void 0 === NT ? void 0 : NT[0])) return;
        const FT = "player" === YT && "" !== GT,
          RT = {
            id: lw++,
            at: performance.now(),
            accent: FT ? {
              team: mT
            } : {
              tone: "Red"
            },
            iconItem: FT && "" !== WT ? WT : null,
            icon: "skull",
            title: FT ? rT("respawnPage:killedBy", {
              name: xT(hT)
            }) : gT(rT, YT),
            sub: FT ? WT : "" === hT ? "" : rT(`${lT}lastHitBy`, {
              name: xT(hT)
            })
          };
        VT.current = 0, oT((TT => function(TT, wT) {
          return {
            shown: {
              toast: wT,
              until: wT.at + 3e3
            },
            waiting: TT.waiting
          }
        }(TT, RT)))
      })), (0, ZT.i)(aT("bedDestroyed"), (TT => {
        if (!TT) return;
        const [, wT, NT, , dT, , yT] = TT.wire;
        yT ? ST({
          until: performance.now() + 2500,
          value: TT.seq
        }) : (UT(wT), "phase" !== NT && kT({
          accent: {
            team: wT
          },
          iconItem: (0, XT.k)(wT),
          title: rT(`${XT.h}bedDestroyed`, {
            team: (0, XT.m)(rT, wT)
          }),
          sub: "" === dT ? "" : rT(`${XT.h}byPlayer`, {
            name: xT(dT)
          })
        }))
      })), (0, ZT.i)(aT("teamEliminated"), (wT => {
        var NT;
        const dT = null === (NT = TT.get("hud").wire) || void 0 === NT ? void 0 : NT[3];
        if (!wT || wT.wire[1] === dT) return;
        const yT = wT.wire[1];
        UT(yT), kT({
          accent: {
            team: yT
          },
          iconItem: (0, XT.k)(yT),
          title: rT(`${XT.h}teamEliminated`, {
            team: (0, XT.m)(rT, yT)
          }),
          sub: ""
        })
      })), (0, ZT.i)(aT("finalKills"), (TT => {
        const wT = TT.at(-1);
        wT && wT.wire[1] === YT && uT({
          until: performance.now() + 1800,
          value: {
            id: wT.seq,
            victimName: xT(wT.wire[5])
          }
        })
      })), (0, ZT.i)(aT("upgrade"), (TT => {
        if (!TT) return;
        const [, wT, NT, dT, yT] = TT.wire;
        if (wT === YT) return;
        const GT = (0, XT.r)(rT, dT, yT);
        kT({
          accent: {
            tone: "Cyan"
          },
          iconItem: null,
          title: "" === wT ? rT(`${XT.h}upgradeFree`, {
            upgrade: GT
          }) : rT(`${XT.h}upgradeBought`, {
            name: xT(NT),
            upgrade: GT
          }),
          sub: ""
        })
      })), (0, ZT.i)(aT("hud"), (TT => {
        var wT;
        const NT = gw(TT),
          dT = performance.now();
        if ("match" === (null === (wT = TT.wire) || void 0 === wT ? void 0 : wT[0]))
          for (const [xT, YT] of null !== (yT = fT.current) && void 0 !== yT ? yT : []) {
            var yT;
            !NT.has(xT) && YT <= dT + 2e3 && kT({
              accent: {
                tone: "bedsGone" === xT ? "Red" : "Cyan"
              },
              iconItem: (0, XT.B)(xT),
              title: (0, XT.l)(rT, xT),
              sub: rT(`${XT.h}phaseReached_${xT}`)
            })
          }
        fT.current = NT
      }));
      const eT = performance.now(),
        LT = VT.current > eT,
        ET = LT || wT,
        {
          shown: iT
        } = GT,
        cT = null !== iT && iT.until > eT;
      (0, dT.useEffect)((() => {
        const TT = performance.now();
        oT((NT => function(TT, wT, NT) {
          const {
            shown: dT,
            waiting: yT
          } = TT, rT = null !== dT && dT.until > wT;
          if (NT > wT) return rT ? {
            shown: null,
            waiting: Uw([dT.toast, ...yT])
          } : TT;
          if (rT) return TT;
          const xT = yT.filter((TT => {
            let {
              at: dT
            } = TT;
            return wT - Math.max(dT, NT) < 15e3
          }));
          if (0 === xT.length) return null === dT && 0 === yT.length ? TT : Xw;
          const [YT, ...GT] = xT;
          return {
            shown: {
              toast: YT,
              until: wT + (GT.length > 0 ? 2e3 : 3e3)
            },
            waiting: GT
          }
        }(NT, TT, wT ? 1 / 0 : Math.max(VT.current, hT.current))))
      }), [GT, cT, LT, wT]);
      const KT = new Map([...WT].filter((TT => {
          let [, wT] = TT;
          return wT > eT
        }))),
        jT = [cT ? iT.until : 0, ...KT.values(), null !== (NT = null === RT || void 0 === RT ? void 0 : RT.until) && void 0 !== NT ? NT : 0, null !== (yT = null === DT || void 0 === DT ? void 0 : DT.until) && void 0 !== yT ? yT : 0, LT && GT.waiting.length > 0 ? VT.current : 0].filter((TT => TT > eT));
      return (0, Sw.b)(jT.length > 0 ? Math.min(...jT) : 0), {
        toast: cT && !ET ? iT.toast : null,
        flashes: KT,
        bedLost: RT && RT.until > eT ? RT.value : null,
        stamp: DT && DT.until > eT ? DT.value : null
      }
    }

    function gw(TT) {
      var wT, NT;
      return new Map((null !== (wT = null === (NT = TT.wire) || void 0 === NT ? void 0 : NT[6]) && void 0 !== wT ? wT : []).map(((wT, NT) => {
        let [dT] = wT;
        return [dT, TT.scheduleAt[NT]]
      })))
    }

    function ew(TT) {
      let {
        store: wT,
        mode: NT
      } = TT;
      const yT = (0, kT.d)(wT, "hud"),
        rT = (0, MT.j)(),
        [xT, YT] = (0, dT.useState)(!1),
        GT = bw(wT, xT),
        {
          t: oT
        } = (0, AT.G)();
      ! function(TT, wT) {
        (0, dT.useEffect)((() => (0, IT.s)({
          mark: (NT, dT) => function(TT, wT, NT, dT) {
            const yT = null === wT.victim.id ? (0, XT.E)(wT.withItem) : null;
            if (null !== yT) return {
              tag: null,
              className: "BedwarsBedRow",
              victimName: dT(`${XT.h}bedRow`, {
                team: (0, XT.m)(dT, yT)
              })
            };
            const rT = wT.killer.id !== wT.victim.id && TT.get("leaderboard").some((TT => {
              let [NT] = TT;
              return NT === wT.killer.id
            }));
            return TT.get("finalKills").some((TT => {
              let {
                at: dT,
                wire: yT
              } = TT;
              return yT[4] === wT.victim.id && (!rT || yT[1] === wT.killer.id) && Math.abs(dT - NT) < 1e3
            })) ? {
              tag: dT(`${XT.h}finalTag`),
              className: null,
              victimName: null
            } : null
          }(TT, NT, dT, wT)
        })), [TT, wT]), (0, ZT.i)(aT("finalKills"), IT.o)
      }(wT, oT);
      const VT = yT.wire;
      if (!VT || "match" !== VT[0] || rT) return null;
      const hT = VT[4];
      return (0, UT.jsxs)("div", {
        className: "BedwarsHud",
        children: [(0, UT.jsx)(Gw, {
          hud: yT,
          wire: VT,
          moments: GT,
          matchEvents: NT.matchEvents,
          onToastsUnder: YT
        }), !hT && (0, UT.jsxs)(UT.Fragment, {
          children: [NT.wallet && (0, UT.jsx)(Mw, {}), (0, UT.jsx)(xw, {
            moments: GT
          })]
        })]
      })
    }
    var Lw = NT(64216),
      Ew = NT(37580),
      iw = NT(64224);

    function Kw(TT) {
      var wT;
      let {
        store: NT,
        state: dT,
        noTierLossKey: yT
      } = TT;
      const {
        t: rT
      } = (0, AT.G)(), xT = (0, MT.l)(), YT = (0, kw.f)((0, kT.d)(NT, "death"), dT.alive), oT = (0, kT.d)(NT, "hud").wire, VT = LT(NT);
      (0, Ew.c)(dT.showing);
      const [, hT = "other", mT = "", WT = "", BT = "", FT = "", RT = []] = null !== YT && void 0 !== YT ? YT : [], ST = "player" === hT && "" !== mT, DT = null === oT || void 0 === oT || null === (wT = oT[5].find((TT => {
        let [wT] = TT;
        return wT === oT[3]
      }))) || void 0 === wT ? void 0 : wT[1], fT = ST && (0, UT.jsxs)(UT.Fragment, {
        children: [FT && (0, UT.jsxs)(UT.Fragment, {
          children: [(0, UT.jsx)("span", {
            className: "BedwarsDeathItem",
            children: (0, UT.jsx)(uT.b, {
              itemName: FT,
              amount: 0
            })
          }), (0, UT.jsx)("span", {
            children: FT
          }), (0, UT.jsx)("span", {
            children: "\xb7"
          })]
        }), (0, UT.jsx)(iT, {
          team: BT
        }), (0, UT.jsx)("span", {
          children: (0, XT.m)(rT, BT)
        })]
      }), bT = !ST && "" !== WT && rT(`${lT}lastHitBy`, {
        name: xT(WT)
      });
      return (0, UT.jsxs)("div", {
        className: "BedwarsDeathCard MatchDeathCard",
        style: ST ? (0, XT.p)(BT) : void 0,
        children: [VT && (0, UT.jsx)(QT.d, {
          level: 2,
          surface: "panel",
          className: "BedwarsDeathResult",
          children: (0, UT.jsx)(ET, {
            result: VT
          })
        }), (0, UT.jsx)(iw.b, {
          killerId: ST ? mT : null,
          eyebrow: ST && rT(`${lT}killedBy`),
          title: ST ? xT(WT) : gT(rT, hT),
          detail: fT || bT,
          state: dT
        }), (0, UT.jsxs)("div", {
          className: "BedwarsDeathLife",
          children: [oT && DT && (0, UT.jsxs)(QT.d, {
            as: "span",
            level: 2,
            surface: "card",
            className: GT()("BedwarsDeathChip SmallTextBold", "gone" === DT ? "Bad" : "Good"),
            children: [(0, UT.jsx)(iT, {
              team: oT[3],
              gone: "gone" === DT
            }), rT("gone" === DT ? `${lT}bedGoneLastLife` : `${lT}bedSafe`)]
          }), YT && RT.map((TT => (0, UT.jsx)(jw, {
            loss: TT
          }, TT[0]))), YT && 0 === RT.length && (0, UT.jsx)(QT.d, {
            as: "span",
            level: 2,
            surface: "card",
            className: "BedwarsDeathChip SmallTextBold Dim",
            children: rT(`${lT}${yT}`)
          })]
        }), (0, UT.jsx)("div", {
          className: "BedwarsDeathStatus FullyFancyText",
          children: dT.status
        })]
      })
    }

    function jw(TT) {
      let {
        loss: [wT, NT, dT]
      } = TT;
      const {
        t: yT
      } = (0, AT.G)();
      return (0, UT.jsxs)(QT.d, {
        as: "span",
        level: 2,
        surface: "card",
        className: "BedwarsDeathChip SmallTextBold",
        children: ["" !== dT && (0, UT.jsx)("span", {
          className: "BedwarsDeathItem",
          children: (0, UT.jsx)(uT.b, {
            itemName: `${dT} ${wT}`,
            amount: 0
          })
        }), yT(`${lT}tool_${wT}`), ": ", (0, UT.jsx)("s", {
          children: NT
        }), "" !== dT && ` \u2192 ${dT}`]
      })
    }

    function Pw(TT) {
      var wT;
      let {
        store: NT,
        actions: yT,
        showing: rT
      } = TT;
      const {
        t: xT
      } = (0, AT.G)(), YT = (0, kT.d)(NT, "hud").wire, GT = (0, kT.d)(NT, "eliminations"), oT = (0, kT.d)(NT, "leaderboard"), VT = LT(NT), hT = (0, MT.g)(), [mT, WT] = (0, dT.useState)(null);
      (0, dT.useLayoutEffect)((() => {
        const TT = null === mT || void 0 === mT ? void 0 : mT.parentElement;
        if (!mT || !TT) return;
        const wT = () => {
          TT.style.setProperty("--bwCardWidth", `${mT.offsetWidth+1}px`);
          const wT = [...TT.querySelectorAll(".RespawnActionLabel")].some((TT => TT.offsetHeight > 1.6 * parseFloat(getComputedStyle(TT).fontSize)));
          TT.classList.toggle("BedwarsEliminatedWrapped", wT)
        };
        wT();
        const NT = new ResizeObserver(wT);
        NT.observe(mT), NT.observe(TT);
        const dT = TT.querySelector(".BedwarsEliminatedActions");
        return dT && NT.observe(dT), () => {
          NT.disconnect()
        }
      }), [mT]);
      const BT = null !== YT && (null !== VT || "match" === YT[0] && YT[4]) && "" !== YT[3];
      if ((0, Ew.c)(rT && BT), !YT || !BT) return (0, UT.jsx)(UT.Fragment, {
        children: yT
      });
      const RT = YT[3],
        ST = null === (wT = GT.find((TT => TT.wire[1] === RT))) || void 0 === wT ? void 0 : wT.wire,
        DT = oT.find((TT => TT[0] === hT));
      return (0, UT.jsxs)("div", {
        className: "BedwarsEliminated",
        children: [(0, UT.jsxs)(QT.d, {
          level: 2,
          surface: "panel",
          ref: WT,
          className: "BedwarsEliminatedCard",
          children: [VT && (0, UT.jsx)(ET, {
            result: VT
          }), !VT && (0, UT.jsxs)(UT.Fragment, {
            children: [(0, UT.jsxs)("div", {
              className: "BedwarsEliminatedTitle FullyFancyText",
              children: [(0, UT.jsx)(FT.d, {
                name: "skull"
              }), xT(`${lT}eliminated`)]
            }), (0, UT.jsxs)("div", {
              className: "BedwarsEliminatedPlace FullyFancyText",
              children: [ST && (0, UT.jsxs)(UT.Fragment, {
                children: ["#", ST[2], " ", (0, UT.jsx)("span", {
                  children: xT(`${lT}ofTeams`, {
                    teams: String(ST[3])
                  })
                })]
              }), !ST && (0, UT.jsx)("span", {
                children: xT(`${lT}teamPlaysOn`)
              })]
            })]
          }), DT && (0, UT.jsxs)("div", {
            className: "BedwarsEliminatedStats",
            children: [(0, UT.jsx)(MT.e, {
              surface: "card",
              value: String(DT[4]),
              label: xT(`${lT}finalKills`)
            }), (0, UT.jsx)(MT.e, {
              surface: "card",
              value: String(DT[5]),
              label: xT(`${lT}bedsBroken`)
            }), (0, UT.jsx)(MT.e, {
              surface: "card",
              value: String(DT[3]),
              label: xT(`${lT}kills`)
            })]
          })]
        }), (0, UT.jsx)("div", {
          className: "BedwarsEliminatedActions",
          children: yT
        })]
      })
    }
    var qw = NT(2834),
      zw = NT(37516),
      sw = NT(6183),
      aw = NT(40481),
      pw = NT(37346),
      nw = NT(6490),
      vw = NT(64232);

    function Jw(TT) {
      var wT;
      let {
        store: NT
      } = TT;
      const yT = (0, kT.d)(NT, "roundEnd"),
        [rT, , , xT = ""] = null !== (wT = (0, kT.d)(NT, "hud").wire) && void 0 !== wT ? wT : [],
        YT = (0, BT.m)("localPlayerAlive"),
        GT = (0, fT.i)(yT.lobbyAt),
        oT = (0, MT.j)(),
        [VT, hT] = (0, dT.useState)(0),
        {
          isUiHidden: WT
        } = (0, mT.i)(["isUiHidden"]),
        FT = !1 === (0, sw.l)(),
        RT = "roundEnd" === yT.wire[0] && "ended" === rT && YT && GT > 0 && !oT && VT !== yT.lobbyAt && !WT && FT;
      return (0, Ew.n)(RT), (0, UT.jsx)(pw.e, {
        showing: RT,
        globallyUniqueKey: "BedwarsResults",
        children: "roundEnd" === yT.wire[0] && (0, UT.jsx)(Ow, {
          wire: yT.wire,
          myTeam: xT,
          secondsLeft: GT,
          close: () => {
            hT(yT.lobbyAt)
          }
        })
      })
    }

    function Ow(TT) {
      let {
        wire: wT,
        myTeam: NT,
        secondsLeft: yT,
        close: rT
      } = TT;
      const {
        t: xT
      } = (0, AT.G)(), YT = (0, aw.e)(), oT = (0, zw.k)(), [VT] = (0, dT.useState)((() => performance.now())), hT = (0, Ew.j)(VT), [, mT, , WT, BT, RT, DT, uT, fT, kT] = wT;
      return (0, UT.jsx)(nw.e, {
        close: rT,
        togglePointerLock: !1,
        closeOnPressBackground: !1,
        className: "BedwarsResultsScreen MatchResultsScreen",
        children: (0, UT.jsxs)("section", {
          className: GT()("BedwarsResults", "win" === mT ? "Won" : "Lost"),
          role: "dialog",
          "aria-modal": "true",
          "aria-labelledby": "bedwarsResultsTitle",
          children: [(0, UT.jsxs)("header", {
            id: "bedwarsResultsTitle",
            className: "BedwarsResultsTop",
            children: [(0, UT.jsx)(MT.c, {
              children: eT(xT, wT)
            }), "spectated" !== mT && "" !== WT && (0, UT.jsx)("div", {
              className: "BedwarsResultsWhy SmallTextBold",
              style: (0, XT.p)(WT),
              children: xT(`${lT}teamWins`, {
                team: (0, XT.m)(xT, WT)
              })
            })]
          }), (0, UT.jsxs)("div", {
            className: "BedwarsResultsMid",
            children: [RT && (0, UT.jsx)(Cw, {
              mvp: RT
            }), "spectated" !== mT && (0, UT.jsxs)("div", {
              className: "BedwarsResultsYou",
              children: [(0, UT.jsx)(MT.e, {
                surface: "hud",
                value: String(uT),
                label: xT(`${lT}finalKills`)
              }), (0, UT.jsx)(MT.e, {
                surface: "hud",
                value: String(fT),
                label: xT(`${lT}bedsBroken`)
              }), (0, UT.jsx)(MT.e, {
                surface: "hud",
                value: String(DT),
                label: xT(`${lT}kills`)
              })]
            }), BT.length > 0 && (0, UT.jsx)("ol", {
              className: "BedwarsResultsPlaces",
              children: BT.map((TT => (0, UT.jsx)(Zw, {
                entry: TT,
                mine: TT[0] === NT && "spectated" !== mT
              }, TT[0])))
            })]
          }), (0, UT.jsxs)("div", {
            className: "BedwarsResultsActions",
            children: [(0, UT.jsxs)(ST.Q, {
              onClick: qw.g,
              disabled: !hT,
              touchPressOn: "pointerup",
              children: [(0, UT.jsx)(FT.d, {
                name: "door-open"
              }), " ", xT(`${lT}leave`)]
            }), (0, UT.jsx)(ST.f, {
              onClick: rT,
              disabled: !hT,
              touchPressOn: "pointerup",
              children: xT("sessionBasedGame:stayInLobby")
            }), (0, UT.jsxs)(ST.m, {
              className: "BedwarsResultsPlayAgain",
              onClick: YT,
              disabled: !hT,
              padDefaultFocus: !0,
              touchPressOn: "pointerup",
              children: [(0, UT.jsx)(vw.b, {
                secondsLeft: yT,
                totalSeconds: Math.round(kT / 1e3),
                done: !1
              }), xT("respawnPage:playAgain")]
            })]
          }), null !== oT && (0, UT.jsx)(zw.i, {
            offer: oT
          })]
        })
      })
    }

    function Cw(TT) {
      let {
        mvp: [wT, NT, dT, , , yT, rT]
      } = TT;
      const {
        t: xT
      } = (0, AT.G)(), YT = (0, MT.l)();
      return (0, UT.jsxs)(QT.d, {
        level: 3,
        surface: "panel",
        className: "BedwarsResultsMvp",
        style: (0, XT.p)(dT),
        children: [(0, UT.jsx)("span", {
          className: "BedwarsResultsCrown",
          children: (0, UT.jsx)(FT.d, {
            name: "crown"
          })
        }), (0, UT.jsx)("div", {
          className: "BedwarsResultsMvpHead",
          children: (0, UT.jsx)(MT.b, {
            playerId: wT
          })
        }), (0, UT.jsx)("div", {
          className: "BedwarsResultsMvpLabel SmallTextBold",
          children: xT(`${lT}mvp`)
        }), (0, UT.jsx)("div", {
          className: "BedwarsResultsMvpName SmallTextBold",
          children: YT(NT)
        }), (0, UT.jsx)("div", {
          className: "BedwarsResultsMvpStats SmallTextBold",
          children: xT(`${lT}mvpStats`, {
            finalKills: String(yT),
            beds: String(rT)
          })
        })]
      })
    }

    function Zw(TT) {
      let {
        entry: [wT, NT],
        mine: dT
      } = TT;
      const {
        t: yT
      } = (0, AT.G)();
      return (0, UT.jsxs)("li", {
        className: GT()("BedwarsResultsPlace SmallTextBold", {
          Mine: dT
        }),
        style: (0, XT.p)(wT),
        children: [(0, UT.jsxs)("span", {
          className: "BedwarsResultsPlaceNumber",
          children: ["#", NT]
        }), (0, UT.jsx)(iT, {
          team: wT
        }), (0, UT.jsx)("span", {
          className: "BedwarsResultsPlaceTeam",
          children: (0, XT.m)(yT, wT)
        })]
      })
    }

    function Iw(TT) {
      var wT, NT;
      let {
        store: yT,
        mode: xT
      } = TT;
      const YT = "lobby" !== (null !== (wT = null === (NT = (0, kT.d)(yT, "hud").wire) || void 0 === NT ? void 0 : NT[0]) && void 0 !== wT ? wT : "lobby");
      return (0, Lw.c)(YT), (0, dT.useEffect)((() => {
        const TT = (0, rT.T)((TT => (0, UT.jsx)(Kw, {
            store: yT,
            state: TT,
            noTierLossKey: xT.noTierLossKey
          })), {
            closesOnRespawn: !0
          }),
          wT = (0, rT.J)(((TT, wT) => (0, UT.jsx)(Pw, {
            store: yT,
            actions: TT,
            showing: wT
          })));
        return () => {
          TT(), wT()
        }
      }), [yT, xT.noTierLossKey]), (0, UT.jsx)(Jw, {
        store: yT
      })
    }

    function tw(TT) {
      return (0, UT.jsxs)(UT.Fragment, {
        children: [(0, UT.jsx)(ew, {
          ...TT
        }), (0, UT.jsx)(Iw, {
          ...TT
        }), (0, UT.jsx)(OT, {
          ...TT
        })]
      })
    }
    const Qw = "BedwarsUi";
    class Hw {
      constructor(TT) {
        this.mode = TT, this.store = new pT, this.votes = null, this.unregisterUi = null
      }
      open(TT) {
        let wT = arguments.length > 1 && void 0 !== arguments[1] ? arguments[1] : null;
        document.body.classList.add(Qw);
        const NT = (0, xT.h)(TT);
        this.votes = NT, this.unregisterUi = (0, rT.W)((0, dT.createElement)(dT.Fragment, null, (0, dT.createElement)(tw, {
          store: this.store,
          votes: NT,
          mode: this.mode
        }), wT), {
          content: (0, dT.createElement)(cT, {
            store: this.store,
            titleKey: this.mode.boardTitleKey
          })
        })
      }
      close() {
        var TT, wT;
        document.body.classList.remove(Qw), null === (TT = this.unregisterUi) || void 0 === TT || TT.call(this), this.unregisterUi = null, null === (wT = this.votes) || void 0 === wT || wT.dispose(), this.votes = null
      }
      Qh(TT, wT) {
        if (this.store.Qh(TT, wT) && TT === yT) {
          var NT;
          const TT = this.store.get("lobby").wire;
          null === (NT = this.votes) || void 0 === NT || NT.onCards("lobby" === TT[0] ? TT[7] : [])
        }
      }
    }
  },
  37395: (TT, wT, NT) => {
    NT.d(wT, {
      A: () => WT,
      B: () => mT,
      E: () => GT,
      I: () => VT,
      K: () => AT,
      d: () => rT,
      h: () => yT,
      k: () => YT,
      l: () => hT,
      m: () => oT,
      p: () => xT,
      r: () => FT,
      u: () => RT,
      x: () => DT
    });
    var dT = NT(433);
    const yT = "bedwarsHud:",
      rT = ["Coal", "Iron Bar", "Diamond", "Moonstone"];

    function xT(TT) {
      if ("" !== TT) return {
        "--team": (0, dT.W)(TT),
        "--teamText": (0, dT.Z)(TT)
      }
    }

    function YT(TT) {
      return `${(0,dT.S)(TT)} Bed`
    }

    function GT(TT) {
      const wT = /^_?(\w+) Bed$/.exec(TT);
      return wT ? (0, dT.J)(wT[1]) : null
    }

    function oT(TT, wT) {
      return TT(`${yT}team_${wT}`)
    }

    function VT(TT, wT) {
      return [...TT.filter((TT => {
        let [NT] = TT;
        return NT === wT
      })), ...TT.filter((TT => {
        let [NT] = TT;
        return NT !== wT
      }))]
    }

    function hT(TT, wT) {
      return TT(`${yT}phase_${wT}`)
    }

    function mT(TT) {
      switch (TT) {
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

    function WT(TT) {
      return "slowerRespawns" === TT ? "hourglass" : "shield-halved"
    }
    const BT = new Set(["armour", "damage", "generator", "fortune", "bedTrap"]);

    function FT(TT, wT, NT) {
      return BT.has(wT) ? TT(`${yT}upgrade_${wT}`, {
        level: (0, dT.L)(NT)
      }) : TT("alarm" === wT && NT >= 2 ? `${yT}upgrade_recallAlarm` : `${yT}upgrade_${wT}`)
    }

    function RT(TT) {
      return TT.chest ? null : rT.map((wT => {
        let NT = 0;
        for (const yT of TT.player) {
          var dT;
          if ((null === yT || void 0 === yT ? void 0 : yT.name) === wT) NT += null !== (dT = yT.amount) && void 0 !== dT ? dT : 1
        }
        return NT
      })).join(",")
    }

    function ST(TT) {
      return TT.split(",").map(Number)
    }

    function AT(TT, wT) {
      const NT = null === wT ? void 0 : ST(wT);
      return Object.fromEntries(rT.map(((wT, dT) => {
        var yT;
        const rT = TT[wT],
          xT = null !== (yT = null === rT || void 0 === rT ? void 0 : rT.amount) && void 0 !== yT ? yT : 0,
          YT = null === rT || void 0 === rT ? void 0 : rT.inventoryAmount;
        return [wT, NT && void 0 !== YT ? Math.max(0, xT + NT[dT] - YT) : xT]
      })))
    }

    function DT(TT, wT) {
      const NT = ST(wT);
      return rT.every(((wT, dT) => {
        var yT;
        return (null === (yT = TT[wT]) || void 0 === yT ? void 0 : yT.inventoryAmount) === NT[dT]
      }))
    }
  },
  64126: (TT, wT, NT) => {
    NT.d(wT, {
      d: () => YT
    });
    var dT = NT(433),
      yT = NT(40729),
      rT = NT(42446);
    const xT = ["Leaf Bed", "_Leaf Bed Head", ...dT.Ic.flatMap((TT => [`${TT} Bed`, `_${TT} Bed Head`, `${TT} Strongbed`, `_${TT} Strongbed Head`]))];

    function YT() {
      let TT;
      return {
        onCreate(wT) {
          TT = wT
        },
        altVetoBlocks: xT,
        onPlayerAttemptAltAction(wT, NT, dT, xT, YT, GT) {
          var oT;
          if ((0, yT.e)(TT.getMetaInfo(YT).rootName) && !TT.isEntityInteractable(GT) && (0, rT.e)(null === (oT = TT.nH(wT)) || void 0 === oT ? void 0 : oT.typeObj.type)) return "preventAction"
        }
      }
    }
  },
  40729: (TT, wT, NT) => {
    function dT(TT) {
      return TT.includes("Leaf Bed")
    }

    function yT(TT) {
      return / Bed(?: Head)?(?:\||$)/.test(TT) && !dT(TT)
    }

    function rT(TT) {
      return TT.includes(" Strongbed")
    }

    function xT(TT) {
      return dT(TT) || yT(TT) || rT(TT)
    }
    NT.d(wT, {
      e: () => xT,
      i: () => dT,
      j: () => rT,
      k: () => yT
    })
  }
};
Object.freeze(modules);
for (const TT in modules) Object.freeze(modules[TT]);