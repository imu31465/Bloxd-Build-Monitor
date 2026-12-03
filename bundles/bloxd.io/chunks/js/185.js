export const id = 185;
export const ids = [185];
export const modules = {
  36751: (UU, uU, FU) => {
    FU.d(uU, {
      d: () => dU
    });
    var tU = FU(1833),
      aU = FU(1828),
      gU = FU(2557),
      pU = FU(2363),
      nU = FU(1548);

    function NU(UU) {
      return Array.isArray(UU) ? UU.map((UU => "object" === typeof UU && "style" in UU && UU.style ? {
        ...UU,
        style: {
          ...UU.style,
          colour: void 0,
          color: void 0
        }
      } : UU)) : UU
    }

    function dU(UU) {
      var uU, FU;
      let {
        title: dU,
        buttonText: AU,
        onClick: oU,
        analyticsClick: WU,
        touchPressOn: KU
      } = UU;
      return (0, nU.jsxs)("div", {
        className: "ShopHyperOffer",
        "data-pad-focusable": !0,
        ...(0, tU.getAnalyticsClickAttributes)(WU),
        ...KU ? (0, aU.d)(oU, KU) : {
          onClick: oU
        },
        children: [(0, nU.jsx)(gU.b, {
          className: "ShopHyperOfferLogo"
        }), (0, nU.jsx)("div", {
          className: "ShopHyperOfferTitle",
          children: (0, nU.jsx)(pU.c, {
            text: null !== (uU = NU(dU)) && void 0 !== uU ? uU : ""
          })
        }), (0, nU.jsx)("div", {
          className: "ShopHyperOfferButton",
          children: (0, nU.jsx)(pU.c, {
            text: null !== (FU = NU(AU)) && void 0 !== FU ? FU : ""
          })
        })]
      })
    }
  },
  10833: (UU, uU, FU) => {
    FU.d(uU, {
      d: () => NU
    });
    var tU = FU(22),
      aU = FU(2747),
      gU = FU(1667),
      pU = FU(1727),
      nU = FU(5740);
    const NU = async () => {
      if ((0, pU.m)()) {
        if (!0 !== await gU.NotificationProvider.showPromptPopup({
            title: "controller:menusLeaveGameTitle",
            confirmText: "controller:menusLeaveGameLeave",
            cancelText: "controller:menusLeaveGameStay",
            destructive: !0
          }).getResult() || "inGame" !== tU.d.get("gameState")) return
      }
      const UU = await (0, nU.e)();
      "stay" !== UU && "inGame" === tU.d.get("gameState") && ("save" === UU && (0, nU.i)(), (0, aU.e)())
    }
  },
  42679: (UU, uU, FU) => {
    FU.d(uU, {
      e: () => aU
    });
    const tU = 1e3;

    function aU(UU, uU) {
      const FU = performance.now() + UU;
      return 0 !== uU && Math.abs(FU - uU) < tU ? uU : FU
    }
  },
  42677: (UU, uU, FU) => {
    FU.d(uU, {
      b: () => gU,
      d: () => pU
    });
    var tU = FU(25),
      aU = FU(1730);
    class gU {
      constructor(UU, uU) {
        this.sliceEvent = UU, this.slices = uU, this.seq = 0
      }
      get(UU) {
        return this.slices[UU]
      }
      set(UU, uU) {
        this.slices[UU] = uU, tU.h.ao(this.sliceEvent(UU), uU, !0)
      }
      entry(UU) {
        return {
          seq: ++this.seq,
          at: performance.now(),
          wire: UU
        }
      }
    }

    function pU(UU, uU) {
      return (0, aU.c)(UU.sliceEvent(uU), (() => UU.get(uU)))
    }
  },
  42646: (UU, uU, FU) => {
    FU.r(uU), FU.d(uU, {
      default: () => fu
    });
    var tU = FU(55);
    const aU = "bedwarsLobby";
    var gU = FU(3919),
      pU = FU(41375),
      nU = FU(42654),
      NU = FU(1331),
      dU = FU.n(NU),
      AU = FU(371),
      oU = FU(1471),
      WU = FU(703),
      KU = FU(22),
      xU = FU(10833),
      LU = FU(2453),
      eU = FU(1712),
      bU = FU(2363),
      qU = FU(1796),
      CU = FU(1424),
      vU = FU(42665),
      iU = FU(42668),
      sU = FU(2539),
      GU = FU(39982),
      PU = FU(42677),
      hU = FU(36788),
      EU = FU(1548);
    const yU = "bedwarsOverlays:",
      cU = {
        void: `${yU}diedVoid`,
        fall: `${yU}diedFall`,
        mob: `${yU}diedMob`,
        other: "respawnPage:youDied"
      };

    function zU(UU, uU) {
      return UU(cU["player" === uU ? "other" : uU])
    }

    function JU(UU, uU) {
      const [, FU, tU, aU, gU] = uU;
      return "spectated" === FU ? "" === aU ? UU(`${yU}matchOver`) : UU(`${yU}teamWins`, {
        team: (0, hU.m)(UU, aU)
      }) : "win" === FU ? UU(`${yU}victory`) : 0 === tU || gU.length <= 2 ? UU(`${yU}defeat`) : UU(`${yU}placeTitle`, {
        place: String(tU)
      })
    }

    function SU(UU) {
      var uU;
      const FU = null === (uU = (0, PU.d)(UU, "hud").wire) || void 0 === uU ? void 0 : uU[0],
        {
          wire: tU,
          lobbyAt: aU
        } = (0, PU.d)(UU, "roundEnd"),
        gU = (0, GU.j)(aU) > 0;
      return "ended" === FU && "roundEnd" === tU[0] && "spectated" !== tU[1] && gU ? tU : null
    }

    function ZU(UU) {
      let {
        result: uU
      } = UU;
      const {
        t: FU
      } = (0, CU.C)(), tU = uU[3];
      return (0, EU.jsxs)("div", {
        className: dU()("BedwarsResultHeading", {
          Won: "win" === uU[1]
        }),
        children: [(0, EU.jsx)("div", {
          className: "BedwarsResultHeadingTitle FullyFancyText",
          children: JU(FU, uU)
        }), "" !== tU && (0, EU.jsx)("div", {
          className: "BedwarsResultHeadingWinner SmallTextBold",
          style: (0, hU.n)(tU),
          children: FU(`${yU}teamWins`, {
            team: (0, hU.m)(FU, tU)
          })
        })]
      })
    }

    function jU(UU) {
      let {
        team: uU,
        gone: FU = !1
      } = UU;
      return (0, EU.jsx)("span", {
        className: dU()("BedwarsBedIcon", {
          Gone: FU
        }),
        children: (0, EU.jsx)(sU.e, {
          itemName: (0, hU.i)(uU),
          amount: 0
        })
      })
    }

    function QU(UU) {
      var uU;
      let {
        store: FU,
        variation: tU
      } = UU;
      const {
        t: aU
      } = (0, CU.C)(), pU = (0, PU.d)(FU, "leaderboard"), nU = (0, PU.d)(FU, "spectators"), NU = (0, iU.t)(), [, oU = "", WU = "", LU = "", , bU = []] = null !== (uU = (0, PU.d)(FU, "hud").wire) && void 0 !== uU ? uU : [], sU = bU.filter((UU => UU[3] > 0)), GU = (0, hU.D)(sU, LU);
      return (0, EU.jsx)(vU.j, {
        titleId: "bedwarsBoardTitle",
        title: aU(`${yU}mode_${null!==tU&&void 0!==tU?tU:"4v4v4v4"}`),
        className: dU()("BedwarsBoard", {
          BedwarsBoardCols3: IU(bU.length)
        }),
        leading: (0, EU.jsxs)(qU.W, {
          className: "BedwarsBoardLeave",
          onClick: () => {
            (0, xU.d)()
          },
          children: [(0, EU.jsx)(eU.c, {
            name: "arrow-left"
          }), " ", aU(`${yU}leave`)]
        }),
        meta: (0, EU.jsxs)(EU.Fragment, {
          children: [oU && (0, EU.jsx)("span", {
            children: oU
          }), WU && (0, EU.jsx)("span", {
            className: "BedwarsBoardMutation",
            children: WU
          })]
        }),
        footer: (0, EU.jsxs)(EU.Fragment, {
          children: [(0, EU.jsx)("span", {
            className: "BedwarsBoardWatching",
            children: nU.length > 0 && (0, EU.jsxs)(EU.Fragment, {
              children: [(0, EU.jsx)(eU.c, {
                name: "eye"
              }), " ", aU(`${yU}watching`, {
                count: nU.length
              }), " ", (0, EU.jsx)("span", {
                className: "BedwarsBoardWatchingNames",
                children: nU.map(NU).join(", ")
              })]
            })
          }), (0, EU.jsx)(qU.f, {
            onClick: () => {
              (0, gU.l)(), KU.d.set({
                openEverythingMenuName: AU.q.LOBBY_LEADERBOARD
              })
            },
            children: aU(`${yU}lobbyAndPlayers`)
          })]
        }),
        children: GU.map((UU => (0, EU.jsx)(rU, {
          team: UU,
          mine: UU[0] === LU,
          rows: pU.filter((uU => uU[2] === UU[0]))
        }, UU[0])))
      })
    }

    function rU(UU) {
      let {
        team: [uU, FU, tU, , aU],
        mine: gU,
        rows: pU
      } = UU;
      const {
        t: nU
      } = (0, CU.C)(), NU = (0, iU.t)(), AU = (0, iU.l)(), oU = (0, LU.h)("lobbyLeaderboardRows"), WU = (0, LU.h)("players"), KU = [{
        key: "name",
        header: (0, EU.jsxs)("span", {
          className: "MatchBoardTeam",
          children: [(0, EU.jsxs)("span", {
            className: "BedwarsBoardTeamName",
            children: [(0, EU.jsx)(jU, {
              team: uU,
              gone: "gone" === FU
            }), (0, hU.m)(nU, uU), gU && (0, EU.jsxs)("span", {
              className: "MatchBoardYou",
              children: [" \xb7 ", nU(`${yU}you`)]
            })]
          }), (0, EU.jsxs)("span", {
            className: "BedwarsBoardBed",
            children: ["gone" !== FU && (0, EU.jsxs)(EU.Fragment, {
              children: [(0, EU.jsx)(eU.c, {
                name: "check"
              }), " ", nU(`${yU}bed`)]
            }), "gone" === FU && !aU && nU(`${yU}alive`, {
              players: String(tU)
            }), "gone" === FU && aU && nU(`${yU}out`)]
          })]
        })
      }, {
        key: "kills",
        header: (0, EU.jsx)("abbr", {
          title: nU(`${yU}kills`),
          children: nU(`${yU}killsShort`)
        })
      }, {
        key: "finalKills",
        header: (0, EU.jsx)("abbr", {
          title: nU(`${yU}finalKills`),
          children: nU(`${yU}finalKillsShort`)
        })
      }, {
        key: "beds",
        header: (0, EU.jsx)("abbr", {
          title: nU(`${yU}bedsBroken`),
          children: nU(`${yU}bedsShort`)
        })
      }];
      return (0, EU.jsx)(vU.g, {
        className: dU()("BedwarsBoardCard", {
          Mine: gU
        }),
        columns: KU,
        teamStyle: (0, hU.n)(uU),
        rows: pU,
        getRowKey: UU => UU[0],
        renderRow: UU => {
          let [uU, FU, , tU, aU, gU, pU] = UU;
          return (0, EU.jsx)(vU.d, {
            playerId: uU,
            name: kU(WU.byId[uU], NU(FU)),
            mine: uU === AU,
            dead: "alive" !== pU,
            note: BU(oU[uU]),
            values: [tU, aU, gU]
          })
        }
      })
    }

    function IU(UU) {
      return 3 === UU || 5 === UU || 6 === UU
    }

    function kU(UU, uU) {
      var FU;
      if ((null === UU || void 0 === UU ? void 0 : UU.name) !== uU) return uU;
      const tU = null === (FU = UU.cosmetics) || void 0 === FU ? void 0 : FU.nameColour;
      return (0, EU.jsx)(bU.c, {
        text: (0, oU.s)(UU.ranks, uU, tU === WU.b ? void 0 : tU)
      })
    }

    function BU(UU) {
      var uU, FU;
      const tU = null === UU || void 0 === UU || null === (uU = UU.values) || void 0 === uU ? void 0 : uU.rank,
        aU = null === UU || void 0 === UU || null === (FU = UU.values) || void 0 === FU ? void 0 : FU.mmrDisplay;
      return void 0 === tU || void 0 === aU ? null : (0, EU.jsxs)(EU.Fragment, {
        children: [(0, EU.jsx)(bU.c, {
          text: tU
        }), " \xb7 ", (0, EU.jsx)(bU.c, {
          text: aU
        })]
      })
    }
    var MU = FU(42679);
    const XU = ["bedDestroyed", "teamEliminated", "upgrade", "alarm", "death"];

    function RU(UU) {
      return `bedwars:${UU}`
    }
    class fU extends PU.b {
      constructor() {
        super(RU, {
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
      ro(UU, uU) {
        switch (UU) {
          case "bedwarsHud":
            return this.receiveHud(uU), !0;
          case aU: {
            const UU = uU;
            return this.set("lobby", {
              wire: UU,
              startsAt: "lobby" === UU[0] ? (0, MU.e)(UU[2], this.get("lobby").startsAt) : 0
            }), !0
          }
          case "bedwarsRoundEnd": {
            const UU = uU;
            return this.set("roundEnd", {
              wire: UU,
              lobbyAt: "roundEnd" === UU[0] ? performance.now() + UU[9] : 0
            }), !0
          }
          case "bedwarsLeaderboard": {
            const [UU, FU] = uU;
            return this.set("leaderboard", UU), this.set("spectators", FU), !0
          }
          case "bedwarsEvent":
            return this.receiveEvent(uU), !0;
          default:
            return !1
        }
      }
      receiveHud(UU) {
        var uU;
        const FU = this.get("hud"),
          tU = (null === (uU = FU.wire) || void 0 === uU ? void 0 : uU[0]) === UU[0];
        if (FU.wire && !tU && "lobby" === UU[0]) {
          for (const UU of XU) this.set(UU, null);
          this.set("eliminations", [])
        }
        const aU = new Map(tU && FU.wire ? FU.wire[6].map(((UU, uU) => {
            let [tU] = UU;
            return [tU, FU.scheduleAt[uU]]
          })) : []),
          [gU, pU] = UU[7];
        this.set("hud", {
          wire: UU,
          scheduleAt: UU[6].map((UU => {
            var uU;
            let [FU, tU] = UU;
            return (0, MU.e)(tU, null !== (uU = aU.get(FU)) && void 0 !== uU ? uU : 0)
          })),
          shrinkAt: "scheduled" === gU ? (0, MU.e)(pU, FU.shrinkAt) : 0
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
            const uU = this.entry(UU);
            this.set("teamEliminated", uU), this.set("eliminations", [...this.get("eliminations"), uU]);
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
    var lU = FU(42687),
      OU = FU(42691),
      TU = FU(42699);

    function HU(UU) {
      let {
        store: uU,
        votes: FU
      } = UU;
      const tU = (0, PU.d)(uU, "lobby");
      if ("lobby" !== tU.wire[0]) return null;
      const aU = tU.wire;
      return (0, EU.jsx)(lU.b, {
        status: (0, EU.jsx)(mU, {
          wire: aU,
          startsAt: tU.startsAt
        }),
        cards: aU[7].length > 0 && (0, EU.jsx)(TU.e, {
          maps: aU[7],
          myVoteWeight: aU[8],
          votes: FU,
          imageDir: "bedwars",
          className: "BedwarsVoteStrip",
          mutationLabel: UU => "" === UU ? null : UU
        })
      })
    }
    const mU = (0, tU.memo)((function(UU) {
      let {
        wire: uU,
        startsAt: FU
      } = UU;
      const [, tU, , aU, gU, pU, nU] = uU, {
        t: NU
      } = (0, CU.C)();
      return (0, EU.jsxs)(OU.f, {
        waiting: "waiting" === tU,
        startsAt: FU,
        children: [pU.length > 0 && (0, EU.jsxs)("span", {
          className: "BedwarsLobbyTeams",
          children: [(0, EU.jsx)("span", {
            className: "BedwarsLobbyPads",
            children: pU.map((UU => {
              let [uU, FU, tU] = UU;
              return (0, EU.jsx)(OU.b, {
                className: "BedwarsLobbyPad",
                label: nU === uU ? (0, hU.m)(NU, uU) : void 0,
                title: (0, hU.m)(NU, uU),
                count: FU,
                cap: tU,
                mine: nU === uU,
                style: (0, hU.n)(uU)
              }, uU)
            }))
          }), (0, EU.jsx)(OU.i, {
            onPad: "" !== nU
          })]
        }), 0 === pU.length && (0, EU.jsx)(OU.e, {
          count: aU,
          max: gU
        })]
      })
    }));
    var wU = FU(1789),
      YU = FU(39864),
      VU = FU(36932),
      DU = FU(42705),
      Uu = FU(42707);

    function uu(UU) {
      let {
        moments: uU
      } = UU;
      const {
        t: FU
      } = (0, CU.C)(), {
        isTouchScreen: tU
      } = (0, KU.m)(["isTouchScreen"]), {
        bedLost: aU,
        stamp: gU
      } = uU;
      return (0, EU.jsxs)(EU.Fragment, {
        children: [null !== aU && (0, EU.jsx)("div", {
          className: "BedwarsBedLostEdge"
        }, aU), null !== gU && (0, EU.jsx)(Uu.c, {
          place: tU ? "BelowCrosshair" : "OverHotbar",
          children: (0, EU.jsxs)("div", {
            className: "BedwarsFinalKillStamp",
            children: [(0, EU.jsxs)("b", {
              className: "SmallTextBold",
              children: [(0, EU.jsx)(eU.c, {
                name: "skull"
              }), FU(`${hU.g}finalKill`)]
            }), (0, EU.jsx)("span", {
              className: "SmallTextBold",
              children: gU.victimName
            })]
          }, gU.id)
        })]
      })
    }

    function Fu(UU) {
      let {
        myTeam: uU
      } = UU;
      const {
        t: FU
      } = (0, CU.C)();
      return (0, EU.jsxs)("div", {
        className: "BedwarsBedLostBanner",
        children: [(0, EU.jsxs)("div", {
          className: "BedwarsBedLostTitle FullyFancyText",
          children: [(0, EU.jsx)("span", {
            className: "BedwarsBedLostItem",
            children: (0, EU.jsx)(sU.e, {
              itemName: (0, hU.i)(uU),
              amount: 0
            })
          }), FU(`${hU.g}yourBedDestroyed`)]
        }), (0, EU.jsx)("div", {
          className: "BedwarsBedLostSub SmallTextBold",
          children: FU(`${hU.g}noMoreRespawns`)
        })]
      })
    }

    function tu(UU) {
      let {
        hud: uU,
        wire: FU,
        moments: aU
      } = UU;
      const [gU, pU] = (0, tU.useState)(null), [nU, NU] = (0, tU.useState)(null), dU = (0, VU.l)(nU, gU);
      (0, DU.c)(nU, dU);
      const [, , , AU, , oU, WU, KU] = FU, xU = "scheduled" === KU[0] && (0 === WU.length || uU.shrinkAt < uU.scheduleAt[0]);
      return (0, EU.jsxs)("div", {
        ref: pU,
        className: "BedwarsTopHud",
        style: null === dU ? void 0 : {
          top: dU
        },
        children: [(0, EU.jsxs)("div", {
          ref: NU,
          className: "BedwarsTopStatus",
          children: [(0, EU.jsx)("div", {
            className: "BedwarsTeamStrip",
            children: (0, hU.D)(oU, AU).map((UU => (0, EU.jsx)(au, {
              team: UU,
              mine: UU[0] === AU,
              flashing: aU.flashes.has(UU[0])
            }, UU[0])))
          }), (0, EU.jsxs)("div", {
            className: "BedwarsPhaseRow",
            children: [WU.length > 0 && !xU && (0, EU.jsx)(gu, {
              phase: WU[0][0],
              endsAt: uU.scheduleAt[0]
            }), "collapsing" === KU[0] && (0, EU.jsx)(pu, {
              endsAt: 0
            }), xU && (0, EU.jsx)(pu, {
              endsAt: uU.shrinkAt
            })]
          })]
        }), null !== aU.bedLost && (0, EU.jsx)(Fu, {
          myTeam: AU
        }, aU.bedLost), null !== aU.toast && (0, EU.jsx)(nu, {
          toast: aU.toast
        }, aU.toast.id)]
      })
    }

    function au(UU) {
      let {
        team: uU,
        mine: FU,
        flashing: tU
      } = UU;
      const {
        t: aU
      } = (0, CU.C)(), {
        isTouchScreen: gU
      } = (0, KU.m)(["isTouchScreen"]), [pU, nU, NU, AU, oU] = uU, WU = "gone" !== nU;
      return (0, EU.jsxs)("div", {
        className: dU()("BedwarsTeamChip", {
          Mine: FU,
          Out: oU,
          NoBed: !WU && !oU,
          Flash: tU
        }),
        style: (0, hU.n)(pU),
        children: [oU && (0, EU.jsx)(eU.c, {
          name: "xmark",
          className: "BedwarsTeamChipX"
        }), !oU && WU && (0, EU.jsx)("span", {
          className: "BedwarsTeamChipBed",
          children: (0, EU.jsx)(sU.e, {
            itemName: (0, hU.i)(pU),
            amount: 0
          })
        }), !oU && !WU && (0, EU.jsx)("span", {
          className: "BedwarsTeamChipCount",
          children: NU
        }), !oU && AU > 1 && (0, EU.jsx)("span", {
          className: "BedwarsTeamChipPips",
          children: Array.from({
            length: AU
          }, ((UU, uU) => (0, EU.jsx)("i", {
            className: dU()({
              On: uU < NU
            })
          }, uU)))
        }), FU && !gU && (0, EU.jsx)("span", {
          className: "BedwarsYouTag",
          children: aU(`${hU.g}you`)
        })]
      })
    }

    function gu(UU) {
      let {
        phase: uU,
        endsAt: FU
      } = UU;
      const {
        t: tU
      } = (0, CU.C)(), aU = (0, GU.j)(FU), gU = (0, hU.z)(uU);
      return (0, EU.jsxs)("div", {
        className: dU()("BedwarsPhaseChip SmallTextBold", {
          Red: "bedsGone" === uU,
          Pulse: aU <= 10
        }),
        children: [null !== gU && (0, EU.jsx)("span", {
          className: "BedwarsPhaseItem",
          children: (0, EU.jsx)(sU.e, {
            itemName: gU,
            amount: 0
          })
        }), null === gU && (0, EU.jsx)(eU.c, {
          name: "shield-halved",
          className: "BedwarsPhaseIcon"
        }), (0, EU.jsx)("span", {
          children: (0, hU.l)(tU, uU)
        }), (0, EU.jsx)("b", {
          children: (0, GU.d)(aU)
        })]
      })
    }

    function pu(UU) {
      let {
        endsAt: uU
      } = UU;
      const {
        t: FU
      } = (0, CU.C)(), tU = (0, GU.j)(uU);
      return (0, EU.jsxs)("div", {
        className: dU()("BedwarsPhaseChip Red SmallTextBold", {
          Pulse: 0 !== uU && tU <= 10
        }),
        children: [(0, EU.jsx)(eU.c, {
          name: "triangle-exclamation",
          className: "BedwarsPhaseIcon"
        }), (0, EU.jsx)("span", {
          children: FU(0 === uU ? `${hU.g}arenaCollapsing` : `${hU.g}arenaCollapse`)
        }), 0 !== uU && (0, EU.jsx)("b", {
          children: (0, GU.d)(tU)
        })]
      })
    }

    function nu(UU) {
      let {
        toast: uU
      } = UU;
      const {
        accent: FU,
        iconItem: tU,
        icon: aU = "arrow-up",
        title: gU,
        sub: pU
      } = uU, nU = "team" in FU ? FU.team : null;
      return (0, EU.jsxs)("div", {
        className: dU()("BedwarsToast SmallTextBold", "tone" in FU ? FU.tone : "Team"),
        style: null === nU ? void 0 : (0, hU.n)(nU),
        children: [null !== tU && (0, EU.jsx)("span", {
          className: "BedwarsToastItem",
          children: (0, EU.jsx)(sU.e, {
            itemName: tU,
            amount: 0
          })
        }), null === tU && (0, EU.jsx)(eU.c, {
          name: aU,
          className: "BedwarsToastIcon"
        }), (0, EU.jsx)("span", {
          className: "BedwarsToastTitle",
          children: gU
        }), "" !== pU && (0, EU.jsx)("span", {
          className: "BedwarsToastSub",
          children: pU
        })]
      })
    }
    var Nu = FU(3888),
      du = FU(39947),
      Au = FU(42715);
    const ou = "BedwarsWalletAboveBars";
    let Wu = 1;

    function Ku() {
      const UU = (0, Nu.i)("currencyAmounts");
      return UU ? (0, EU.jsx)(du.g, {
        placement: "statBars",
        children: (0, EU.jsx)(xu, {
          currencies: UU
        })
      }) : null
    }

    function xu(UU) {
      let {
        currencies: uU
      } = UU;
      const [FU, aU] = (0, tU.useState)(null), [gU, pU] = (0, tU.useState)(null), nU = function(UU, uU) {
        const [FU, aU] = (0, tU.useState)(!1);
        return (0, tU.useLayoutEffect)((() => {
          const FU = null === UU || void 0 === UU ? void 0 : UU.closest(".BottomScreenStatBarList");
          if (!UU || !uU || !FU) return;
          const tU = () => {
            const tU = FU.getBoundingClientRect(),
              gU = FU.querySelector(".BottomScreenStatBarWrapper"),
              pU = tU.left + uU.getBoundingClientRect().width,
              nU = gU ? gU.getBoundingClientRect().left - 8 : tU.right;
            aU(nU - pU < UU.scrollWidth)
          };
          tU();
          const gU = new ResizeObserver(tU);
          gU.observe(FU), gU.observe(UU), gU.observe(uU);
          const pU = new MutationObserver(tU);
          return pU.observe(FU, {
            childList: !0
          }), () => {
            gU.disconnect(), pU.disconnect()
          }
        }), [UU, uU]), (0, tU.useEffect)((() => (document.body.classList.toggle(ou, FU), () => {
          document.body.classList.remove(ou)
        })), [FU]), FU
      }(FU, gU), NU = function(UU) {
        const uU = (0, LU.g)("inventory", hU.t),
          FU = (0, tU.useRef)(!1);
        null === uU ? FU.current = !1 : !FU.current && (0, hU.v)(UU, uU) && (FU.current = !0);
        const aU = FU.current ? uU : null;
        return (0, tU.useMemo)((() => (0, hU.G)(UU, aU)), [UU, aU])
      }(uU), oU = function(UU) {
        var uU, FU;
        const {
          openEverythingMenuName: aU
        } = (0, KU.m)(["openEverythingMenuName"]), gU = aU === AU.q.SHOP, [pU, nU] = (0, tU.useState)([]), NU = (0, tU.useRef)({}), dU = (0, tU.useRef)({}), oU = (0, tU.useRef)(0);
        (0, tU.useEffect)((() => {
          let uU = !1;
          for (const tU of hU.d) {
            const aU = UU[tU],
              pU = NU.current[tU];
            var FU;
            if (NU.current[tU] = aU, void 0 !== pU && aU > pU && !gU) dU.current[tU] = (null !== (FU = dU.current[tU]) && void 0 !== FU ? FU : 0) + aU - pU, uU = !0
          }
          uU && (window.clearTimeout(oU.current), oU.current = window.setTimeout((() => {
            const UU = performance.now(),
              uU = hU.d.flatMap((uU => {
                var FU;
                const tU = null !== (FU = dU.current[uU]) && void 0 !== FU ? FU : 0;
                return tU > 0 ? [{
                  id: Wu++,
                  currency: uU,
                  amount: tU,
                  until: UU + 1200
                }] : []
              }));
            dU.current = {}, nU((FU => [...FU.filter((uU => {
              let {
                until: FU
              } = uU;
              return FU > UU
            })), ...uU]))
          }), 600))
        }), [UU, gU]), (0, tU.useEffect)((() => () => {
          window.clearTimeout(oU.current)
        }), []);
        const WU = performance.now(),
          xU = pU.filter((UU => {
            let {
              until: uU
            } = UU;
            return uU > WU
          }));
        return (0, Au.d)(null !== (uU = null === (FU = xU[0]) || void 0 === FU ? void 0 : FU.until) && void 0 !== uU ? uU : 0), xU
      }((0, tU.useMemo)((() => (0, hU.G)(uU, null)), [uU]));
      return (0, EU.jsxs)(EU.Fragment, {
        children: [(0, EU.jsx)("span", {
          ref: pU,
          className: "BedwarsWalletReach"
        }), (0, EU.jsx)("div", {
          ref: aU,
          className: dU()("BedwarsWallet", {
            AboveBars: nU
          }),
          children: hU.d.map((UU => {
            const uU = NU[UU];
            return (0, EU.jsxs)("div", {
              className: dU()("BedwarsWalletChip", {
                Zero: 0 === uU
              }),
              children: [(0, EU.jsx)("span", {
                className: "BedwarsWalletIcon",
                children: (0, EU.jsx)(sU.e, {
                  itemName: UU,
                  amount: 0
                })
              }), (0, EU.jsx)("span", {
                className: "BedwarsWalletAmount SmallTextBold",
                children: uU
              }), oU.filter((uU => uU.currency === UU)).map((UU => (0, EU.jsx)("span", {
                className: "BedwarsWalletFloater SmallTextBold",
                children: `+${UU.amount}`
              }, UU.id)))]
            }, UU)
          }))
        })]
      })
    }
    var Lu = FU(40037),
      eu = FU(42720);
    const bu = {
      shown: null,
      waiting: []
    };
    let qu = 1;

    function Cu(UU) {
      var uU, FU;
      const {
        t: aU
      } = (0, CU.C)(), gU = (0, iU.t)(), pU = (0, iU.l)(), [nU, NU] = (0, tU.useState)(bu), dU = (0, tU.useRef)(0), [, AU] = (0, tU.useReducer)((UU => UU + 1), 0), [oU, WU] = (0, tU.useState)(new Map), [KU, xU] = (0, tU.useState)(null), [eU, bU] = (0, tU.useState)(null), qU = (0, tU.useRef)(null);
      qU.current ??= vu(UU.get("hud"));
      const vU = UU => {
        const uU = performance.now();
        NU((FU => function(UU, uU) {
          return {
            ...UU,
            waiting: [...UU.waiting, uU].slice(-4)
          }
        }(FU, {
          ...UU,
          id: qu++,
          at: uU
        })))
      };
      (0, Lu.b)((() => {
        const UU = performance.now(),
          uU = dU.current <= UU;
        dU.current = UU + 4e3, uU && AU()
      }));
      const sU = UU => {
          WU((uU => new Map(uU).set(UU, performance.now() + 1600)))
        },
        GU = (0, tU.useRef)(null);
      (0, LU.c)("localPlayerAliveSet", (uU => {
        var FU;
        if (!uU) return void(GU.current ??= performance.now());
        const tU = UU.get("death"),
          pU = GU.current;
        if (GU.current = null, null === pU || !tU || !(0, eu.c)(tU.at, pU)) return;
        const [, nU, AU, oU, WU, KU, , , xU] = tU.wire;
        if (xU || "match" !== (null === (FU = UU.get("hud").wire) || void 0 === FU ? void 0 : FU[0])) return;
        const LU = "player" === nU && "" !== AU,
          eU = {
            id: qu++,
            at: performance.now(),
            accent: LU ? {
              team: WU
            } : {
              tone: "Red"
            },
            iconItem: LU && "" !== KU ? KU : null,
            icon: "skull",
            title: LU ? aU("respawnPage:killedBy", {
              name: gU(oU)
            }) : zU(aU, nU),
            sub: LU ? KU : "" === oU ? "" : aU(`${yU}lastHitBy`, {
              name: gU(oU)
            })
          };
        dU.current = 0, NU((UU => function(UU, uU) {
          return {
            shown: {
              toast: uU,
              until: uU.at + 3e3
            },
            waiting: UU.waiting
          }
        }(UU, eU)))
      })), (0, wU.d)(RU("bedDestroyed"), (UU => {
        if (!UU) return;
        const [, uU, FU, , tU, , pU] = UU.wire;
        pU ? xU({
          until: performance.now() + 2500,
          value: UU.seq
        }) : (sU(uU), "phase" !== FU && vU({
          accent: {
            team: uU
          },
          iconItem: (0, hU.i)(uU),
          title: aU(`${hU.g}bedDestroyed`, {
            team: (0, hU.m)(aU, uU)
          }),
          sub: "" === tU ? "" : aU(`${hU.g}byPlayer`, {
            name: gU(tU)
          })
        }))
      })), (0, wU.d)(RU("teamEliminated"), (uU => {
        var FU;
        const tU = null === (FU = UU.get("hud").wire) || void 0 === FU ? void 0 : FU[3];
        if (!uU || uU.wire[1] === tU) return;
        const gU = uU.wire[1];
        sU(gU), vU({
          accent: {
            team: gU
          },
          iconItem: (0, hU.i)(gU),
          title: aU(`${hU.g}teamEliminated`, {
            team: (0, hU.m)(aU, gU)
          }),
          sub: ""
        })
      })), (0, wU.d)(RU("finalKills"), (UU => {
        const uU = UU.at(-1);
        uU && uU.wire[1] === pU && bU({
          until: performance.now() + 1800,
          value: {
            id: uU.seq,
            victimName: gU(uU.wire[5])
          }
        })
      })), (0, wU.d)(RU("upgrade"), (UU => {
        if (!UU) return;
        const [, uU, FU, tU, nU] = UU.wire;
        if (uU === pU) return;
        const NU = (0, hU.r)(aU, tU, nU);
        vU({
          accent: {
            tone: "Cyan"
          },
          iconItem: null,
          title: "" === uU ? aU(`${hU.g}upgradeFree`, {
            upgrade: NU
          }) : aU(`${hU.g}upgradeBought`, {
            name: gU(FU),
            upgrade: NU
          }),
          sub: ""
        })
      })), (0, wU.d)(RU("hud"), (UU => {
        var uU;
        const FU = vu(UU),
          tU = performance.now();
        if ("match" === (null === (uU = UU.wire) || void 0 === uU ? void 0 : uU[0]))
          for (const [pU, nU] of null !== (gU = qU.current) && void 0 !== gU ? gU : []) {
            var gU;
            !FU.has(pU) && nU <= tU + 2e3 && vU({
              accent: {
                tone: "bedsGone" === pU ? "Red" : "Cyan"
              },
              iconItem: (0, hU.z)(pU),
              title: (0, hU.l)(aU, pU),
              sub: aU(`${hU.g}phaseReached_${pU}`)
            })
          }
        qU.current = FU
      }));
      const PU = performance.now(),
        EU = dU.current > PU,
        {
          shown: cU
        } = nU,
        JU = null !== cU && cU.until > PU;
      (0, tU.useEffect)((() => {
        const UU = performance.now();
        NU((uU => function(UU, uU, FU) {
          const {
            shown: tU,
            waiting: aU
          } = UU, gU = null !== tU && tU.until > uU;
          if (FU > uU) return gU ? {
            shown: null,
            waiting: aU.length < 4 ? [tU.toast, ...aU] : aU
          } : UU;
          if (gU) return UU;
          const pU = aU.filter((UU => {
            let {
              at: tU
            } = UU;
            return uU - Math.max(tU, FU) < 15e3
          }));
          if (0 === pU.length) return null === tU && 0 === aU.length ? UU : bu;
          const [nU, ...NU] = pU;
          return {
            shown: {
              toast: nU,
              until: uU + (NU.length > 0 ? 2e3 : 3e3)
            },
            waiting: NU
          }
        }(uU, UU, dU.current)))
      }), [nU, JU, EU]);
      const SU = new Map([...oU].filter((UU => {
          let [, uU] = UU;
          return uU > PU
        }))),
        ZU = [JU ? cU.until : 0, ...SU.values(), null !== (uU = null === KU || void 0 === KU ? void 0 : KU.until) && void 0 !== uU ? uU : 0, null !== (FU = null === eU || void 0 === eU ? void 0 : eU.until) && void 0 !== FU ? FU : 0, EU && nU.waiting.length > 0 ? dU.current : 0].filter((UU => UU > PU));
      return (0, Au.d)(ZU.length > 0 ? Math.min(...ZU) : 0), {
        toast: JU ? cU.toast : null,
        flashes: SU,
        bedLost: KU && KU.until > PU ? KU.value : null,
        stamp: eU && eU.until > PU ? eU.value : null
      }
    }

    function vu(UU) {
      var uU, FU;
      return new Map((null !== (uU = null === (FU = UU.wire) || void 0 === FU ? void 0 : FU[6]) && void 0 !== uU ? uU : []).map(((uU, FU) => {
        let [tU] = uU;
        return [tU, UU.scheduleAt[FU]]
      })))
    }

    function iu(UU) {
      let {
        store: uU
      } = UU;
      const FU = (0, PU.d)(uU, "hud"),
        aU = (0, iU.p)(),
        gU = Cu(uU),
        {
          t: pU
        } = (0, CU.C)();
      ! function(UU, uU) {
        (0, tU.useEffect)((() => (0, YU.r)({
          mark: (FU, tU) => function(UU, uU, FU, tU) {
            const aU = null === uU.victim.id ? (0, hU.B)(uU.withItem) : null;
            if (null !== aU) return {
              tag: null,
              className: "BedwarsBedRow",
              victimName: tU(`${hU.g}bedRow`, {
                team: (0, hU.m)(tU, aU)
              })
            };
            const gU = uU.killer.id !== uU.victim.id && UU.get("leaderboard").some((UU => {
              let [FU] = UU;
              return FU === uU.killer.id
            }));
            return UU.get("finalKills").some((UU => {
              let {
                at: tU,
                wire: aU
              } = UU;
              return aU[4] === uU.victim.id && (!gU || aU[1] === uU.killer.id) && Math.abs(tU - FU) < 1e3
            })) ? {
              tag: tU(`${hU.g}finalTag`),
              className: null,
              victimName: null
            } : null
          }(UU, FU, tU, uU)
        })), [UU, uU]), (0, wU.d)(RU("finalKills"), YU.k)
      }(uU, pU);
      const nU = FU.wire;
      if (!nU || "match" !== nU[0] || aU) return null;
      const NU = nU[4];
      return (0, EU.jsxs)("div", {
        className: "BedwarsHud",
        children: [(0, EU.jsx)(tu, {
          hud: FU,
          wire: nU,
          moments: gU
        }), !NU && (0, EU.jsxs)(EU.Fragment, {
          children: [(0, EU.jsx)(Ku, {}), (0, EU.jsx)(uu, {
            moments: gU
          })]
        })]
      })
    }
    var su = FU(42723),
      Gu = FU(36925),
      Pu = FU(42730);

    function hu(UU) {
      var uU;
      let {
        store: FU,
        state: tU
      } = UU;
      const {
        t: aU
      } = (0, CU.C)(), gU = (0, iU.t)(), pU = (0, eu.d)((0, PU.d)(FU, "death"), tU.alive), nU = (0, PU.d)(FU, "hud").wire, NU = SU(FU);
      (0, Gu.h)(tU.showing);
      const [, AU = "other", oU = "", WU = "", KU = "", xU = "", LU = []] = null !== pU && void 0 !== pU ? pU : [], eU = "player" === AU && "" !== oU, bU = null === nU || void 0 === nU || null === (uU = nU[5].find((UU => {
        let [uU] = UU;
        return uU === nU[3]
      }))) || void 0 === uU ? void 0 : uU[1], qU = eU && (0, EU.jsxs)(EU.Fragment, {
        children: [xU && (0, EU.jsxs)(EU.Fragment, {
          children: [(0, EU.jsx)("span", {
            className: "BedwarsDeathItem",
            children: (0, EU.jsx)(sU.e, {
              itemName: xU,
              amount: 0
            })
          }), (0, EU.jsx)("span", {
            children: xU
          }), (0, EU.jsx)("span", {
            children: "\xb7"
          })]
        }), (0, EU.jsx)(jU, {
          team: KU
        }), (0, EU.jsx)("span", {
          children: (0, hU.m)(aU, KU)
        })]
      }), vU = !eU && "" !== WU && aU(`${yU}lastHitBy`, {
        name: gU(WU)
      });
      return (0, EU.jsxs)("div", {
        className: "BedwarsDeathCard MatchDeathCard",
        style: eU ? (0, hU.n)(KU) : void 0,
        children: [NU && (0, EU.jsx)("div", {
          className: "BedwarsDeathResult",
          children: (0, EU.jsx)(ZU, {
            result: NU
          })
        }), (0, EU.jsx)(Pu.c, {
          killerId: eU ? oU : null,
          eyebrow: eU && aU(`${yU}killedBy`),
          title: eU ? gU(WU) : zU(aU, AU),
          detail: qU || vU,
          state: tU
        }), (0, EU.jsxs)("div", {
          className: "BedwarsDeathLife",
          children: [nU && bU && (0, EU.jsxs)("span", {
            className: dU()("BedwarsDeathChip SmallTextBold", "gone" === bU ? "Bad" : "Good"),
            children: [(0, EU.jsx)(jU, {
              team: nU[3],
              gone: "gone" === bU
            }), aU("gone" === bU ? `${yU}bedGoneLastLife` : `${yU}bedSafe`)]
          }), pU && LU.map((UU => (0, EU.jsx)(Eu, {
            loss: UU
          }, UU[0]))), pU && 0 === LU.length && (0, EU.jsx)("span", {
            className: "BedwarsDeathChip SmallTextBold Dim",
            children: aU(`${yU}nothingLost`)
          })]
        }), (0, EU.jsx)("div", {
          className: "BedwarsDeathStatus FullyFancyText",
          children: tU.status
        })]
      })
    }

    function Eu(UU) {
      let {
        loss: [uU, FU, tU]
      } = UU;
      const {
        t: aU
      } = (0, CU.C)();
      return (0, EU.jsxs)("span", {
        className: "BedwarsDeathChip SmallTextBold",
        children: ["" !== tU && (0, EU.jsx)("span", {
          className: "BedwarsDeathItem",
          children: (0, EU.jsx)(sU.e, {
            itemName: `${tU} ${uU}`,
            amount: 0
          })
        }), aU(`${yU}tool_${uU}`), ": ", (0, EU.jsx)("s", {
          children: FU
        }), "" !== tU && ` \u2192 ${tU}`]
      })
    }

    function yu(UU) {
      var uU;
      let {
        store: FU,
        actions: tU,
        showing: aU
      } = UU;
      const {
        t: gU
      } = (0, CU.C)(), pU = (0, PU.d)(FU, "hud").wire, nU = (0, PU.d)(FU, "eliminations"), NU = (0, PU.d)(FU, "leaderboard"), dU = SU(FU), AU = (0, iU.l)(), oU = null !== pU && (null !== dU || "match" === pU[0] && pU[4]) && "" !== pU[3];
      if ((0, Gu.h)(aU && oU), !pU || !oU) return (0, EU.jsx)(EU.Fragment, {
        children: tU
      });
      const WU = pU[3],
        KU = null === (uU = nU.find((UU => UU.wire[1] === WU))) || void 0 === uU ? void 0 : uU.wire,
        xU = NU.find((UU => UU[0] === AU));
      return (0, EU.jsxs)("div", {
        className: "BedwarsEliminated",
        children: [(0, EU.jsxs)("div", {
          className: "BedwarsEliminatedCard",
          children: [dU && (0, EU.jsx)(ZU, {
            result: dU
          }), !dU && (0, EU.jsxs)(EU.Fragment, {
            children: [(0, EU.jsxs)("div", {
              className: "BedwarsEliminatedTitle FullyFancyText",
              children: [(0, EU.jsx)(eU.c, {
                name: "skull"
              }), gU(`${yU}eliminated`)]
            }), (0, EU.jsxs)("div", {
              className: "BedwarsEliminatedPlace FullyFancyText",
              children: [KU && (0, EU.jsxs)(EU.Fragment, {
                children: ["#", KU[2], " ", (0, EU.jsx)("span", {
                  children: gU(`${yU}ofTeams`, {
                    teams: String(KU[3])
                  })
                })]
              }), !KU && (0, EU.jsx)("span", {
                children: gU(`${yU}teamPlaysOn`)
              })]
            })]
          }), xU && (0, EU.jsxs)("div", {
            className: "BedwarsEliminatedStats",
            children: [(0, EU.jsx)(iU.j, {
              value: String(xU[4]),
              label: gU(`${yU}finalKills`)
            }), (0, EU.jsx)(iU.j, {
              value: String(xU[5]),
              label: gU(`${yU}bedsBroken`)
            }), (0, EU.jsx)(iU.j, {
              value: String(xU[3]),
              label: gU(`${yU}kills`)
            })]
          })]
        }), (0, EU.jsx)("div", {
          className: "BedwarsEliminatedActions",
          children: tU
        })]
      })
    }
    var cu = FU(2747),
      zu = FU(36878),
      Ju = FU(39954),
      Su = FU(39961),
      Zu = FU(36733),
      ju = FU(6043),
      Qu = FU(42734);

    function ru(UU) {
      var uU;
      let {
        store: FU
      } = UU;
      const aU = (0, PU.d)(FU, "roundEnd"),
        [gU, , , pU = ""] = null !== (uU = (0, PU.d)(FU, "hud").wire) && void 0 !== uU ? uU : [],
        nU = (0, LU.h)("localPlayerAlive"),
        NU = (0, GU.j)(aU.lobbyAt),
        dU = (0, iU.p)(),
        [AU, oU] = (0, tU.useState)(0),
        {
          isUiHidden: WU
        } = (0, KU.m)(["isUiHidden"]),
        xU = !1 === (0, Ju.d)(),
        eU = "roundEnd" === aU.wire[0] && "ended" === gU && nU && NU > 0 && !dU && AU !== aU.lobbyAt && !WU && xU;
      return (0, Gu.l)(eU), (0, EU.jsx)(Zu.e, {
        showing: eU,
        globallyUniqueKey: "BedwarsResults",
        children: "roundEnd" === aU.wire[0] && (0, EU.jsx)(Iu, {
          wire: aU.wire,
          myTeam: pU,
          secondsLeft: NU,
          close: () => {
            oU(aU.lobbyAt)
          }
        })
      })
    }

    function Iu(UU) {
      let {
        wire: uU,
        myTeam: FU,
        secondsLeft: aU,
        close: gU
      } = UU;
      const {
        t: pU
      } = (0, CU.C)(), nU = (0, Su.e)(), NU = (0, zu.p)(), [AU] = (0, tU.useState)((() => performance.now())), oU = (0, Gu.j)(AU), [, WU, , KU, xU, LU, bU, vU, sU, GU] = uU;
      return (0, EU.jsx)(ju.c, {
        close: gU,
        togglePointerLock: !1,
        closeOnPressBackground: !1,
        className: "BedwarsResultsScreen MatchResultsScreen",
        children: (0, EU.jsxs)("section", {
          className: dU()("BedwarsResults", "win" === WU ? "Won" : "Lost"),
          role: "dialog",
          "aria-modal": "true",
          "aria-labelledby": "bedwarsResultsTitle",
          children: [(0, EU.jsxs)("header", {
            id: "bedwarsResultsTitle",
            className: "BedwarsResultsTop",
            children: [(0, EU.jsx)(iU.g, {
              children: JU(pU, uU)
            }), "spectated" !== WU && "" !== KU && (0, EU.jsx)("div", {
              className: "BedwarsResultsWhy SmallTextBold",
              style: (0, hU.n)(KU),
              children: pU(`${yU}teamWins`, {
                team: (0, hU.m)(pU, KU)
              })
            })]
          }), (0, EU.jsxs)("div", {
            className: "BedwarsResultsMid",
            children: [LU && (0, EU.jsx)(ku, {
              mvp: LU
            }), "spectated" !== WU && (0, EU.jsxs)("div", {
              className: "BedwarsResultsYou",
              children: [(0, EU.jsx)(iU.j, {
                value: String(vU),
                label: pU(`${yU}finalKills`)
              }), (0, EU.jsx)(iU.j, {
                value: String(sU),
                label: pU(`${yU}bedsBroken`)
              }), (0, EU.jsx)(iU.j, {
                value: String(bU),
                label: pU(`${yU}kills`)
              })]
            }), xU.length > 0 && (0, EU.jsx)("ol", {
              className: "BedwarsResultsPlaces",
              children: xU.map((UU => (0, EU.jsx)(Bu, {
                entry: UU,
                mine: UU[0] === FU && "spectated" !== WU
              }, UU[0])))
            })]
          }), (0, EU.jsxs)("div", {
            className: "BedwarsResultsActions",
            children: [(0, EU.jsxs)(qU.W, {
              onClick: cu.e,
              disabled: !oU,
              touchPressOn: "pointerup",
              children: [(0, EU.jsx)(eU.c, {
                name: "door-open"
              }), " ", pU(`${yU}leave`)]
            }), (0, EU.jsx)(qU.f, {
              onClick: gU,
              disabled: !oU,
              touchPressOn: "pointerup",
              children: pU("sessionBasedGame:stayInLobby")
            }), (0, EU.jsxs)(qU.r, {
              className: "BedwarsResultsPlayAgain",
              onClick: nU,
              disabled: !oU,
              padDefaultFocus: !0,
              touchPressOn: "pointerup",
              children: [(0, EU.jsx)(Qu.b, {
                secondsLeft: aU,
                totalSeconds: Math.round(GU / 1e3),
                done: !1
              }), pU("respawnPage:playAgain")]
            })]
          }), null !== NU && (0, EU.jsx)(zu.l, {
            offer: NU
          })]
        })
      })
    }

    function ku(UU) {
      let {
        mvp: [uU, FU, tU, , , aU, gU]
      } = UU;
      const {
        t: pU
      } = (0, CU.C)(), nU = (0, iU.t)();
      return (0, EU.jsxs)("div", {
        className: "BedwarsResultsMvp",
        style: (0, hU.n)(tU),
        children: [(0, EU.jsx)("span", {
          className: "BedwarsResultsCrown",
          children: (0, EU.jsx)(eU.c, {
            name: "crown"
          })
        }), (0, EU.jsx)("div", {
          className: "BedwarsResultsMvpHead",
          children: (0, EU.jsx)(iU.d, {
            playerId: uU
          })
        }), (0, EU.jsx)("div", {
          className: "BedwarsResultsMvpLabel SmallTextBold",
          children: pU(`${yU}mvp`)
        }), (0, EU.jsx)("div", {
          className: "BedwarsResultsMvpName SmallTextBold",
          children: nU(FU)
        }), (0, EU.jsx)("div", {
          className: "BedwarsResultsMvpStats SmallTextBold",
          children: pU(`${yU}mvpStats`, {
            finalKills: String(aU),
            beds: String(gU)
          })
        })]
      })
    }

    function Bu(UU) {
      let {
        entry: [uU, FU],
        mine: tU
      } = UU;
      const {
        t: aU
      } = (0, CU.C)();
      return (0, EU.jsxs)("li", {
        className: dU()("BedwarsResultsPlace SmallTextBold", {
          Mine: tU
        }),
        style: (0, hU.n)(uU),
        children: [(0, EU.jsxs)("span", {
          className: "BedwarsResultsPlaceNumber",
          children: ["#", FU]
        }), (0, EU.jsx)(jU, {
          team: uU
        }), (0, EU.jsx)("span", {
          className: "BedwarsResultsPlaceTeam",
          children: (0, hU.m)(aU, uU)
        })]
      })
    }

    function Mu(UU) {
      var uU, FU;
      let {
        store: aU
      } = UU;
      const pU = "lobby" !== (null !== (uU = null === (FU = (0, PU.d)(aU, "hud").wire) || void 0 === FU ? void 0 : FU[0]) && void 0 !== uU ? uU : "lobby");
      return (0, su.d)(pU), (0, tU.useEffect)((() => {
        const UU = (0, gU.K)((UU => (0, EU.jsx)(hu, {
            store: aU,
            state: UU
          })), {
            closesOnRespawn: !0
          }),
          uU = (0, gU.F)(((UU, uU) => (0, EU.jsx)(yu, {
            store: aU,
            actions: UU,
            showing: uU
          })));
        return () => {
          UU(), uU()
        }
      }), [aU]), (0, EU.jsx)(ru, {
        store: aU
      })
    }

    function Xu(UU) {
      return (0, EU.jsxs)(EU.Fragment, {
        children: [(0, EU.jsx)(iu, {
          ...UU
        }), (0, EU.jsx)(Mu, {
          ...UU
        }), (0, EU.jsx)(HU, {
          ...UU
        })]
      })
    }
    const Ru = "BedwarsUi",
      fu = function(UU, uU, FU) {
        let NU;
        const dU = new fU;
        let AU = null,
          oU = null;
        return {
          plugins: {
            placeAgainstBeds: (0, pU.e)()
          },
          onCreate: UU => {
            NU = UU, document.body.classList.add(Ru), oU = (0, nU.h)(NU), AU = (0, gU.O)((0, tU.createElement)(Xu, {
              store: dU,
              votes: oU
            }), {
              content: (0, tU.createElement)(QU, {
                store: dU,
                variation: FU
              })
            })
          },
          onClose: () => {
            var UU, uU;
            document.body.classList.remove(Ru), null === (UU = AU) || void 0 === UU || UU(), AU = null, null === (uU = oU) || void 0 === uU || uU.dispose(), oU = null
          },
          onReceivedMessageFromServer: (UU, uU) => {
            if (dU.ro(UU, uU), UU === aU) {
              var FU;
              const UU = dU.get("lobby").wire;
              null === (FU = oU) || void 0 === FU || FU.onCards("lobby" === UU[0] ? UU[7] : [])
            }
          },
          onPlayerAltAction: (UU, uU, FU, tU, aU, gU) => {
            ((UU, uU) => {
              if (!uU || "Mesh" !== NU.getEntityType(uU)) return;
              const FU = NU.getEntityName(uU);
              "Upgrades" === FU ? NU.openShop(UU, !1, "Upgrades") : "Items" === FU && NU.openShop(UU, !1, "Recommended")
            })(UU, gU)
          }
        }
      }
  },
  36788: (UU, uU, FU) => {
    FU.d(uU, {
      B: () => NU,
      D: () => AU,
      G: () => bU,
      d: () => gU,
      g: () => aU,
      i: () => nU,
      l: () => oU,
      m: () => dU,
      n: () => pU,
      r: () => xU,
      t: () => LU,
      v: () => qU,
      z: () => WU
    });
    var tU = FU(384);
    const aU = "bedwarsHud:",
      gU = ["Coal", "Iron Bar", "Diamond", "Moonstone"];

    function pU(UU) {
      if ("" !== UU) return {
        "--team": (0, tU.X)(UU),
        "--teamText": (0, tU.Z)(UU)
      }
    }

    function nU(UU) {
      return `${(0,tU.U)(UU)} Bed`
    }

    function NU(UU) {
      const uU = /^_?(\w+) Bed$/.exec(UU);
      return uU ? (0, tU.M)(uU[1]) : null
    }

    function dU(UU, uU) {
      return UU(`${aU}team_${uU}`)
    }

    function AU(UU, uU) {
      return [...UU.filter((UU => {
        let [FU] = UU;
        return FU === uU
      })), ...UU.filter((UU => {
        let [FU] = UU;
        return FU !== uU
      }))]
    }

    function oU(UU, uU) {
      return UU(`${aU}phase_${uU}`)
    }

    function WU(UU) {
      switch (UU) {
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
    const KU = new Set(["armour", "damage", "generator"]);

    function xU(UU, uU, FU) {
      return KU.has(uU) ? UU(`${aU}upgrade_${uU}`, {
        level: (0, tU.P)(FU)
      }) : UU("alarm" === uU && FU >= 2 ? `${aU}upgrade_recallAlarm` : `${aU}upgrade_${uU}`)
    }

    function LU(UU) {
      return UU.chest ? null : gU.map((uU => {
        let FU = 0;
        for (const aU of UU.player) {
          var tU;
          if ((null === aU || void 0 === aU ? void 0 : aU.name) === uU) FU += null !== (tU = aU.amount) && void 0 !== tU ? tU : 1
        }
        return FU
      })).join(",")
    }

    function eU(UU) {
      return UU.split(",").map(Number)
    }

    function bU(UU, uU) {
      const FU = null === uU ? void 0 : eU(uU);
      return Object.fromEntries(gU.map(((uU, tU) => {
        var aU;
        const gU = UU[uU],
          pU = null !== (aU = null === gU || void 0 === gU ? void 0 : gU.amount) && void 0 !== aU ? aU : 0,
          nU = null === gU || void 0 === gU ? void 0 : gU.inventoryAmount;
        return [uU, FU && void 0 !== nU ? Math.max(0, pU + FU[tU] - nU) : pU]
      })))
    }

    function qU(UU, uU) {
      const FU = eU(uU);
      return gU.every(((uU, tU) => {
        var aU;
        return (null === (aU = UU[uU]) || void 0 === aU ? void 0 : aU.inventoryAmount) === FU[tU]
      }))
    }
  },
  41375: (UU, uU, FU) => {
    FU.d(uU, {
      e: () => nU
    });
    var tU = FU(384),
      aU = FU(40242),
      gU = FU(5995);
    const pU = ["Leaf Bed", "_Leaf Bed Head", ...tU.Rc.flatMap((UU => [`${UU} Bed`, `_${UU} Bed Head`, `${UU} Strongbed`, `_${UU} Strongbed Head`]))];

    function nU() {
      let UU;
      return {
        onCreate(uU) {
          UU = uU
        },
        altVetoBlocks: pU,
        onPlayerAttemptAltAction(uU, FU, tU, pU, nU, NU) {
          var dU;
          if ((0, aU.e)(UU.getMetaInfo(nU).rootName) && !UU.isEntityInteractable(NU) && (0, gU.e)(null === (dU = UU.kaU(uU)) || void 0 === dU ? void 0 : dU.typeObj.type)) return "preventAction"
        }
      }
    }
  },
  42707: (UU, uU, FU) => {
    FU.d(uU, {
      c: () => nU
    });
    var tU = FU(1331),
      aU = FU.n(tU),
      gU = FU(39947),
      pU = FU(1548);

    function nU(UU) {
      let {
        place: uU,
        hidden: FU = !1,
        children: tU
      } = UU;
      return "OverHotbar" !== uU ? (0, pU.jsx)("div", {
        className: aU()("ClientGameCentreSlot", uU, {
          Hidden: FU
        }),
        children: tU
      }) : (0, pU.jsx)(gU.g, {
        children: (0, pU.jsx)("div", {
          className: "ClientGameOverHotbar",
          children: (0, pU.jsx)("div", {
            className: "ClientGameCentreSlot OverHotbar",
            children: tU
          })
        })
      })
    }
  },
  42687: (UU, uU, FU) => {
    FU.d(uU, {
      b: () => pU
    });
    var tU = FU(2453),
      aU = FU(42668),
      gU = FU(1548);

    function pU(UU) {
      let {
        status: uU,
        cards: FU
      } = UU;
      const pU = (0, tU.h)("localPlayerAlive");
      return (0, aU.p)() ? null : (0, gU.jsxs)(gU.Fragment, {
        children: [uU, pU && FU]
      })
    }
  },
  42691: (UU, uU, FU) => {
    FU.d(uU, {
      b: () => LU,
      e: () => bU,
      f: () => KU,
      i: () => eU
    });
    var tU = FU(55),
      aU = FU(1331),
      gU = FU.n(aU),
      pU = FU(1712),
      nU = FU(36932),
      NU = FU(39982),
      dU = FU(22),
      AU = FU(1424),
      oU = FU(1548);
    const WU = 10;

    function KU(UU) {
      let {
        waiting: uU,
        startsAt: FU,
        children: aU
      } = UU;
      const [gU, pU] = (0, tU.useState)(null), [NU, dU] = (0, tU.useState)(null), AU = (0, nU.l)(gU, NU);
      return (0, oU.jsx)("div", {
        ref: dU,
        className: "LobbyStatusContainer",
        style: null === AU ? void 0 : {
          top: AU
        },
        children: (0, oU.jsxs)("div", {
          ref: pU,
          className: "LobbyStatus",
          children: [(0, oU.jsx)(xU, {
            waiting: uU,
            startsAt: FU
          }), void 0 !== aU && (0, oU.jsx)("div", {
            className: "LobbyStatusRow",
            children: aU
          })]
        })
      })
    }

    function xU(UU) {
      let {
        waiting: uU,
        startsAt: FU
      } = UU;
      const {
        t: tU
      } = (0, AU.C)(), aU = (0, NU.j)(uU ? 0 : FU);
      return (0, oU.jsxs)("div", {
        className: "LobbyCountdown",
        children: [uU && (0, oU.jsx)("span", {
          className: "LobbyCountdownLabel",
          children: tU("clientGameLobby:waiting")
        }), !uU && (0, oU.jsxs)(oU.Fragment, {
          children: [(0, oU.jsx)("span", {
            className: "LobbyCountdownLabel",
            children: tU("clientGameLobby:startingIn")
          }), (0, oU.jsx)("span", {
            className: gU()("LobbyCountdownTime", {
              Soon: aU < WU
            }),
            children: (0, NU.d)(aU)
          })]
        })]
      })
    }

    function LU(UU) {
      let {
        count: uU,
        cap: FU,
        mine: tU,
        style: aU,
        label: pU,
        className: nU,
        title: NU
      } = UU;
      const {
        t: dU
      } = (0, AU.C)();
      return (0, oU.jsxs)("span", {
        className: gU()("LobbyPad", nU, {
          Mine: tU,
          Full: uU >= FU
        }),
        style: aU,
        title: NU,
        children: [pU, (0, oU.jsx)("span", {
          className: "LobbyPadCount",
          children: dU("clientGameLobby:teamCount", {
            count: uU,
            cap: FU
          })
        })]
      })
    }

    function eU(UU) {
      let {
        onPad: uU
      } = UU;
      const {
        t: FU
      } = (0, AU.C)(), {
        isTouchScreen: tU
      } = (0, dU.m)(["isTouchScreen"]);
      return (0, oU.jsx)("span", {
        className: "LobbyTeamHint",
        children: FU(tU ? "clientGameLobby:teamHintTouch" : uU ? "clientGameLobby:teamHintSwitch" : "clientGameLobby:teamHintPick")
      })
    }

    function bU(UU) {
      let {
        count: uU,
        max: FU
      } = UU;
      const {
        t: tU
      } = (0, AU.C)();
      return (0, oU.jsxs)("span", {
        className: "LobbyPlayers",
        children: [(0, oU.jsx)(pU.c, {
          name: "user-group"
        }), tU("clientGameLobby:players", {
          count: uU,
          max: FU
        })]
      })
    }
  },
  42654: (UU, uU, FU) => {
    FU.d(uU, {
      e: () => pU,
      h: () => NU
    });
    var tU = FU(42657),
      aU = FU(41801),
      gU = FU(25);
    const pU = "clientGame:mapVote";
    class nU {
      constructor(UU, uU) {
        this.ao = UU, this.api = uU, this.view = {
          hidden: !1,
          pending: null
        }, this.unsent = !1, this.spacingTimer = null, this.cardsKey = "", this.pendingTimer = null, this.vote = UU => {
          this.unsent = !0, this.set({
            hidden: !0,
            pending: UU
          }), this.flush()
        }, this.setHidden = UU => {
          this.set({
            ...this.view,
            hidden: UU
          })
        }
      }
      getView() {
        return this.view
      }
      onCards(UU) {
        const uU = UU.map((UU => UU[0])).join("\n");
        if (uU !== this.cardsKey) return this.cardsKey = uU, this.unsent = !1, void this.set({
          hidden: !1,
          pending: null
        });
        const FU = this.view.pending;
        if (null === FU) return;
        const tU = UU.find((UU => UU[0] === FU));
        (!tU || tU[6] && !this.unsent) && (this.unsent = !1, this.set({
          ...this.view,
          pending: null
        }))
      }
      dispose() {
        this.clearPendingTimer(), null !== this.spacingTimer && (clearTimeout(this.spacingTimer), this.spacingTimer = null)
      }
      flush() {
        const UU = this.view.pending;
        this.unsent && null !== UU && null === this.spacingTimer && (this.unsent = !1, this.api.sendMessageToServer(tU.c, {
          lobbyMapKey: UU
        }), this.spacingTimer = setTimeout((() => {
          this.spacingTimer = null, this.flush()
        }), 1e3), this.clearPendingTimer(), this.pendingTimer = setTimeout((() => {
          this.pendingTimer = null, this.unsent || this.view.pending !== UU || this.set({
            ...this.view,
            pending: null
          })
        }), aU.d))
      }
      clearPendingTimer() {
        null !== this.pendingTimer && (clearTimeout(this.pendingTimer), this.pendingTimer = null)
      }
      set(UU) {
        this.view = UU, this.ao(UU)
      }
    }

    function NU(UU) {
      return new nU((UU => {
        gU.h.ao(pU, UU, !0)
      }), UU)
    }
  },
  42699: (UU, uU, FU) => {
    FU.d(uU, {
      e: () => rU
    });
    var tU = FU(55),
      aU = FU(1331),
      gU = FU.n(aU),
      pU = FU(42657),
      nU = FU(39947),
      NU = FU(1712),
      dU = FU(36751),
      AU = FU(2489),
      oU = FU(2473),
      WU = FU(6513),
      KU = FU(3763),
      xU = FU(2365),
      LU = FU(6053),
      eU = FU(4199),
      bU = FU(1789),
      qU = FU(1565),
      CU = FU(1576),
      vU = FU(22),
      iU = FU(2453),
      sU = FU(1424),
      GU = FU(1828),
      PU = FU(42654),
      hU = FU(2549);
    const EU = 4,
      yU = 1e3,
      cU = [".LobbyStatus"],
      zU = [...cU, ".ChatIconWrapper", ".ChatInputWrapper"],
      JU = [".BottomMiddleElements > *", "#clientGameHud-bottom > *", ".MiddleTextBottom .MiddleText", ".HotBarContainer.Touch .TouchInventoryKey", ".ControlsTutorialDiv"];
    var SU = FU(1548);
    const ZU = "mapVoteStrip",
      jU = 8;

    function QU() {
      const UU = (0, qU.s)();
      return 1 === UU.length && UU[0] === ZU && ((0, qU.w)(ZU), !0)
    }

    function rU(UU) {
      var uU, FU, aU, WU, KU;
      let {
        maps: qU,
        myVoteWeight: iU,
        votes: jU,
        imageDir: rU,
        mutationLabel: kU,
        className: BU
      } = UU;
      const {
        t: MU
      } = (0, sU.C)(), XU = iU > 1, RU = (0, AU.e)(), fU = !XU && RU, [lU, OU] = (0, tU.useState)(null), TU = (0, bU.h)(PU.e, jU.getView()), {
        isTouchScreen: HU,
        openInGameMenuName: mU,
        openEverythingMenuName: wU,
        loadingOverlayVisible: YU
      } = (0, vU.m)(["isTouchScreen", "openInGameMenuName", "openEverythingMenuName", "loadingOverlayVisible"]), VU = function(UU, uU) {
        const [FU, aU] = (0, tU.useState)(null);
        return (0, tU.useLayoutEffect)((() => {
          if (!UU) return;
          const FU = () => {
            const FU = UU.getBoundingClientRect(),
              tU = UU => [...document.querySelectorAll(UU.join(","))].flatMap((UU => {
                const uU = UU.getBoundingClientRect(),
                  tU = (uU.left + uU.right) / 2;
                return uU.width > 0 && uU.height > 0 && tU > FU.left && tU < FU.right && (0, hU.d)(UU) ? [uU] : []
              })),
              gU = uU && matchMedia("(orientation: portrait)").matches;
            let pU = 0;
            for (const UU of tU(gU ? zU : cU)) pU = Math.max(pU, UU.bottom);
            let nU = gU ? window.innerHeight / 2 : window.innerHeight;
            for (const UU of tU(JU)) nU = Math.min(nU, UU.top);
            const NU = {
              top: pU + EU,
              bottom: Math.max(pU + EU, nU - EU)
            };
            aU((UU => (null === UU || void 0 === UU ? void 0 : UU.top) === NU.top && UU.bottom === NU.bottom ? UU : NU))
          };
          FU();
          const tU = setInterval(FU, yU);
          return window.addEventListener("resize", FU), () => {
            clearInterval(tU), window.removeEventListener("resize", FU)
          }
        }), [UU, uU]), FU
      }(lU, HU), DU = null !== mU || null !== wU, Uu = (0, eU.b)(), uu = !HU && !TU.hidden && !DU && !Uu;
      (0, LU.d)(!0, uu, ZU, !0);
      const Fu = uu && !YU;
      (0, tU.useEffect)((() => {
        if (!Fu) return;
        const UU = UU => {
          var uU;
          UU.isTrusted && "mouse" === UU.pointerType && UU.target === (null === (uU = (0, CU.O)().gameRender()) || void 0 === uU ? void 0 : uU.canvas) && QU() && jU.setHidden(!0)
        };
        return window.addEventListener("pointerdown", UU, {
          capture: !0
        }), () => {
          window.removeEventListener("pointerdown", UU, {
            capture: !0
          })
        }
      }), [Fu, jU]);
      const tu = fU && !YU;
      (0, tU.useEffect)((() => {
        tu && (0, oU.f)()
      }), [tu]);
      const au = null !== (uU = null !== (FU = TU.pending) && void 0 !== FU ? FU : null === (aU = qU.find((UU => UU[6]))) || void 0 === aU ? void 0 : aU[0]) && void 0 !== uU ? uU : null,
        gu = null !== (WU = null === (KU = qU.find((UU => UU[0] === au))) || void 0 === KU ? void 0 : KU[1]) && void 0 !== WU ? WU : null;
      return YU ? null : TU.hidden ? (0, SU.jsx)(nU.g, {
        children: (0, SU.jsxs)("button", {
          type: "button",
          className: "MapVoteChip",
          "data-over-keys": "",
          ...(0, GU.d)((() => {
            jU.setHidden(!1)
          }), "pointerup"),
          children: [(0, SU.jsx)("span", {
            className: "MapVoteChipLabel",
            children: MU("clientGameLobby:mapVote")
          }), (0, SU.jsx)("span", {
            className: "MapVoteChipVote",
            children: null !== gu && void 0 !== gu ? gu : MU("clientGameLobby:notVoted")
          }), !HU && (0, SU.jsxs)("span", {
            className: "MapVoteChipShop",
            children: [MU("clientGameLobby:voteInShop"), (0, SU.jsx)(xU.d, {
              noaAction: "OpenShop",
              padHidesKey: !0
            })]
          }), (0, SU.jsx)(NU.c, {
            name: "angle-up"
          })]
        })
      }) : (0, SU.jsx)("div", {
        className: gU()("MapVoteOverlay", {
          Touch: HU
        }),
        style: null === VU ? void 0 : {
          top: VU.top,
          height: VU.bottom - VU.top
        },
        children: (0, SU.jsxs)("div", {
          ref: OU,
          className: gU()("MapVoteStrip", BU, {
            Touch: HU
          }),
          children: [(0, SU.jsxs)("div", {
            className: "MapVoteHeader",
            children: [(0, SU.jsx)("span", {
              className: "MapVoteTitle",
              children: MU("clientGameLobby:voteTitle")
            }), (0, SU.jsx)("span", {
              className: "MapVoteHint",
              children: MU("clientGameLobby:voteHint")
            }), (0, SU.jsxs)("button", {
              type: "button",
              className: "MapVoteHide",
              ...(0, GU.d)((() => {
                jU.setHidden(!0)
              }), "pointerup"),
              children: [MU("clientGameLobby:hide"), (0, SU.jsx)(NU.c, {
                name: "angle-down"
              })]
            })]
          }), XU && (0, SU.jsx)("div", {
            className: "MapVoteHyperLine",
            children: MU("hyperMapVote:yourVoteCounts")
          }), (0, SU.jsxs)("div", {
            className: "MapVoteCards",
            style: {
              "--map-cards": qU.length
            },
            children: [qU.map(((UU, uU) => (0, SU.jsx)(IU, {
              map: UU,
              chance: (0, pU.d)(qU, uU),
              mine: au === UU[0],
              onVote: UU => {
                jU.vote(UU), QU()
              },
              showHeads: !HU,
              imageDir: rU,
              mutationLabel: kU(UU[3])
            }, UU[0]))), fU && (0, SU.jsx)(dU.d, {
              title: MU("hyperMapVote:popupTitle"),
              buttonText: MU("homePage:getHyperRank"),
              analyticsClick: {
                id: "map_vote.get_hyper",
                value: "strip"
              },
              touchPressOn: "pointerup",
              onClick: () => {
                (0, oU.d)()
              }
            })]
          })]
        })
      })
    }

    function IU(UU) {
      let {
        map: uU,
        chance: FU,
        mine: aU,
        onVote: pU,
        showHeads: nU,
        imageDir: dU,
        mutationLabel: AU
      } = UU;
      const {
        t: oU
      } = (0, sU.C)(), [KU, xU, LU, , eU, , , bU, qU] = uU, [CU, vU] = (0, tU.useState)(!1);
      return (0, SU.jsxs)("button", {
        type: "button",
        className: gU()("MapVoteCard", {
          Mine: aU
        }),
        "aria-pressed": aU,
        ...(0, GU.d)((() => {
          aU || pU(KU)
        }), "pointerup"),
        children: [(0, SU.jsxs)("div", {
          className: "MapVoteCardImage",
          children: [null !== qU && (0, SU.jsx)(WU.b, {
            game: {
              schematicId: qU
            }
          }), null === qU && !CU && (0, SU.jsx)("img", {
            alt: "",
            src: `/textures/games/${dU}/${LU}`,
            onError: () => {
              vU(!0)
            }
          }), eU && (0, SU.jsx)("span", {
            className: "MapVoteCardNew",
            children: oU("clientGameLobby:new")
          }), null !== AU && (0, SU.jsx)("span", {
            className: "MapVoteCardMutation",
            children: AU
          }), !aU && (0, SU.jsx)("span", {
            className: "MapVoteCardVoteLabel",
            children: oU("clientGameLobby:vote")
          }), aU && (0, SU.jsx)("span", {
            className: "MapVoteCardCheck",
            children: (0, SU.jsx)(NU.c, {
              name: "check"
            })
          })]
        }), (0, SU.jsxs)("div", {
          className: "MapVoteCardInfo",
          children: [(0, SU.jsx)("span", {
            className: "MapVoteCardName",
            children: xU
          }), (0, SU.jsxs)("span", {
            className: "MapVoteCardVotes",
            children: [bU.length, (0, SU.jsx)(NU.c, {
              name: "user"
            })]
          })]
        }), (0, SU.jsx)("div", {
          className: "MapVoteCardBar",
          children: (0, SU.jsx)("i", {
            style: {
              width: `${FU}%`
            }
          })
        }), (0, SU.jsxs)("div", {
          className: "MapVoteCardFooter",
          children: [nU && (0, SU.jsx)(kU, {
            voters: bU
          }), (0, SU.jsx)("span", {
            className: "MapVoteCardChance",
            children: oU("clientGameLobby:chance", {
              percent: FU
            })
          })]
        })]
      })
    }

    function kU(UU) {
      let {
        voters: uU
      } = UU;
      const FU = (0, iU.h)("players");
      return (0, SU.jsx)("span", {
        className: "MapVoteCardHeads",
        children: uU.slice(0, jU).map((UU => {
          var uU;
          const tU = null === (uU = FU.byId[UU]) || void 0 === uU ? void 0 : uU.cosmetics;
          return tU && (0, SU.jsx)(KU.d, {
            cosmetics: tU
          }, UU)
        }))
      })
    }
  },
  42665: (UU, uU, FU) => {
    FU.d(uU, {
      j: () => WU,
      d: () => xU,
      g: () => KU
    });
    var tU = FU(1331),
      aU = FU.n(tU),
      gU = FU(1712),
      pU = FU(1796),
      nU = FU(6043),
      NU = FU(6522),
      dU = FU(3919),
      AU = FU(42668),
      oU = FU(1548);

    function WU(UU) {
      let {
        titleId: uU,
        title: FU,
        meta: tU,
        leading: NU,
        className: AU,
        children: WU,
        footer: KU
      } = UU;
      return (0, oU.jsx)(nU.c, {
        close: dU.o,
        togglePointerLock: !1,
        className: "MatchBoardOverlay",
        children: (0, oU.jsxs)("section", {
          className: aU()("MatchBoard", AU),
          role: "dialog",
          "aria-modal": "true",
          "aria-labelledby": uU,
          children: [(0, oU.jsxs)("header", {
            className: "MatchBoardHeader",
            children: [NU, (0, oU.jsxs)("h2", {
              id: uU,
              className: "SmallTextBold",
              children: [(0, oU.jsx)(gU.c, {
                name: "list"
              }), FU]
            }), (0, oU.jsx)("div", {
              className: "MatchBoardMeta SmallTextBold",
              children: tU
            }), (0, oU.jsx)(pU.n, {
              className: "MatchBoardClose",
              onClick: dU.o
            })]
          }), (0, oU.jsx)("div", {
            className: "MatchBoardColumns",
            children: WU
          }), KU && (0, oU.jsx)("footer", {
            className: "MatchBoardFooter SmallTextBold",
            children: KU
          })]
        })
      })
    }

    function KU(UU) {
      let {
        columns: uU,
        teamStyle: FU,
        rows: tU,
        getRowKey: gU,
        renderRow: pU,
        className: nU
      } = UU;
      return (0, oU.jsx)("div", {
        className: aU()("MatchBoardColumn", nU),
        style: FU,
        children: (0, oU.jsx)(NU.e, {
          className: aU()("MatchBoardTable", {
            Team: void 0 !== FU
          }),
          columns: uU,
          rows: tU,
          getRowKey: gU,
          renderRow: pU
        })
      })
    }

    function xU(UU) {
      let {
        playerId: uU,
        name: FU,
        mine: tU,
        dead: gU,
        values: pU,
        lead: nU,
        note: NU,
        style: dU
      } = UU;
      return (0, oU.jsxs)("tr", {
        className: aU()({
          Mine: tU,
          Dead: gU
        }),
        style: dU,
        children: [(0, oU.jsx)("td", {
          children: (0, oU.jsxs)("span", {
            className: "MatchBoardName",
            children: [nU, (0, oU.jsx)(AU.d, {
              playerId: uU
            }), (0, oU.jsx)("span", {
              className: "MatchBoardNameText",
              children: FU
            }), NU && (0, oU.jsx)("small", {
              className: "MatchBoardNote",
              children: NU
            })]
          })
        }), pU.map(((UU, uU) => (0, oU.jsx)("td", {
          children: UU
        }, uU)))]
      })
    }
  },
  42734: (UU, uU, FU) => {
    FU.d(uU, {
      b: () => dU
    });
    var tU = FU(1331),
      aU = FU.n(tU),
      gU = FU(1712),
      pU = FU(1548);
    const nU = 19,
      NU = 2 * Math.PI * nU;

    function dU(UU) {
      let {
        secondsLeft: uU,
        totalSeconds: FU,
        done: tU,
        className: dU
      } = UU;
      const AU = FU > 0 ? Math.min(1, uU / FU) : 0;
      return (0, pU.jsxs)("div", {
        className: aU()("MatchCountdownRing", dU),
        children: [(0, pU.jsxs)("svg", {
          viewBox: "0 0 44 44",
          children: [(0, pU.jsx)("circle", {
            className: "MatchCountdownRingTrack",
            cx: "22",
            cy: "22",
            r: nU
          }), (0, pU.jsx)("circle", {
            className: "MatchCountdownRingFill",
            cx: "22",
            cy: "22",
            r: nU,
            strokeDasharray: NU,
            strokeDashoffset: NU * (1 - (tU ? 0 : AU))
          })]
        }), (0, pU.jsxs)("b", {
          className: "FullyFancyText",
          children: [tU && (0, pU.jsx)(gU.c, {
            name: "check"
          }), !tU && uU]
        })]
      })
    }
  },
  42730: (UU, uU, FU) => {
    FU.d(uU, {
      c: () => nU
    });
    var tU = FU(1712),
      aU = FU(42734),
      gU = FU(42668),
      pU = FU(1548);

    function nU(UU) {
      let {
        killerId: uU,
        eyebrow: FU,
        title: nU,
        detail: NU,
        state: dU
      } = UU;
      return (0, pU.jsxs)("div", {
        className: "MatchDeathKiller",
        children: [null !== uU && (0, pU.jsx)("div", {
          className: "MatchDeathHead",
          children: (0, pU.jsx)(gU.d, {
            playerId: uU
          })
        }), null === uU && (0, pU.jsx)("div", {
          className: "MatchDeathHead MatchDeathSkull",
          children: (0, pU.jsx)(tU.c, {
            name: "skull"
          })
        }), (0, pU.jsxs)("div", {
          className: "MatchDeathWho",
          children: [FU && (0, pU.jsx)("div", {
            className: "MatchDeathEyebrow SmallTextBold",
            children: FU
          }), (0, pU.jsx)("div", {
            className: "MatchDeathName FullyFancyText",
            children: nU
          }), NU && (0, pU.jsx)("div", {
            className: "MatchDeathDetail SmallTextBold",
            children: NU
          })]
        }), (0, pU.jsx)(aU.b, {
          secondsLeft: dU.secondsLeft,
          totalSeconds: dU.totalSeconds,
          done: dU.alive || dU.secondsLeft <= 0
        })]
      })
    }
  },
  42668: (UU, uU, FU) => {
    FU.d(uU, {
      d: () => oU,
      g: () => LU,
      j: () => xU,
      l: () => WU,
      p: () => KU,
      t: () => AU
    });
    var tU = FU(55),
      aU = FU(1331),
      gU = FU.n(aU),
      pU = FU(2453),
      nU = FU(3763),
      NU = FU(1512),
      dU = FU(1548);

    function AU() {
      const UU = (0, pU.h)("hiddenPlayerNames");
      return (0, tU.useCallback)((uU => "" === uU ? "" : (0, NU.g)(uU, UU)), [UU])
    }

    function oU(UU) {
      var uU;
      let {
        playerId: FU
      } = UU;
      const tU = null === (uU = (0, pU.h)("players").byId[FU]) || void 0 === uU ? void 0 : uU.cosmetics;
      return (0, dU.jsx)(nU.d, {
        cosmetics: null !== tU && void 0 !== tU ? tU : {}
      })
    }

    function WU() {
      return (0, pU.g)("players", (UU => UU.localId))
    }

    function KU() {
      return (0, pU.g)("connectedGame", (UU => UU.replay))
    }

    function xU(UU) {
      let {
        icon: uU,
        value: FU,
        label: tU,
        gold: aU = !1
      } = UU;
      return (0, dU.jsxs)("div", {
        className: "MatchStat",
        children: [(0, dU.jsxs)("b", {
          className: gU()("FullyFancyText", {
            Gold: aU
          }),
          children: [uU, FU]
        }), (0, dU.jsx)("span", {
          className: "SmallTextBold",
          children: tU
        })]
      })
    }

    function LU(UU) {
      let {
        children: uU
      } = UU;
      return (0, dU.jsx)("div", {
        className: "MatchResultsTitle FullyFancyText",
        children: uU
      })
    }
  },
  42723: (UU, uU, FU) => {
    FU.d(uU, {
      d: () => gU
    });
    var tU = FU(55),
      aU = FU(3919);

    function gU(UU) {
      (0, tU.useEffect)((() => {
        if (!UU) return;
        const uU = (0, aU.H)(aU.E);
        return () => {
          uU(), (0, aU.l)()
        }
      }), [UU])
    }
  },
  42720: (UU, uU, FU) => {
    FU.d(uU, {
      c: () => gU,
      d: () => pU
    });
    var tU = FU(55);
    const aU = 3e3;

    function gU(UU, uU) {
      return UU >= uU - aU
    }

    function pU(UU, uU) {
      var FU;
      const aU = (0, tU.useRef)(performance.now()),
        pU = (0, tU.useRef)(uU);
      !uU && pU.current && (aU.current = performance.now()), pU.current = uU;
      const nU = (0, tU.useRef)(null);
      return UU && gU(UU.at, aU.current) && (nU.current = {
        diedAt: aU.current,
        wire: UU.wire
      }), (null === (FU = nU.current) || void 0 === FU ? void 0 : FU.diedAt) === aU.current ? nU.current.wire : null
    }
  },
  42705: (UU, uU, FU) => {
    FU.d(uU, {
      c: () => NU
    });
    var tU = FU(55),
      aU = FU(36932),
      gU = FU(2155);
    const pU = "--clientGameKillfeedOffset",
      nU = .3;

    function NU(UU, uU) {
      (0, tU.useLayoutEffect)((() => {
        if (!UU || null === uU) return;
        let FU = null;
        const tU = UU => {
            FU = UU, null === UU ? document.body.style.removeProperty(pU) : document.body.style.setProperty(pU, `${UU}px`)
          },
          NU = () => {
            var uU;
            const pU = document.querySelector(".InGameUi .Killfeed");
            if (!pU) return void tU(null);
            const NU = nU * (0, gU.getRemInPx)(),
              dU = pU.getBoundingClientRect().top - (null !== (uU = FU) && void 0 !== uU ? uU : NU);
            tU(Math.max(Math.ceil(NU), Math.ceil(UU.getBoundingClientRect().bottom + aU.b - dU)))
          },
          dU = new ResizeObserver(NU);
        dU.observe(UU);
        const AU = document.querySelector(`.InGameUi .${aU.f}`);
        return AU && dU.observe(AU), NU(), window.addEventListener("resize", NU), () => {
          dU.disconnect(), window.removeEventListener("resize", NU), tU(null)
        }
      }), [UU, uU])
    }
  },
  42715: (UU, uU, FU) => {
    FU.d(uU, {
      d: () => aU
    });
    var tU = FU(55);

    function aU(UU) {
      const [uU, FU] = (0, tU.useReducer)((UU => UU + 1), 0);
      (0, tU.useEffect)((() => {
        const uU = UU - performance.now();
        if (0 === UU || uU <= 0) return;
        const tU = window.setTimeout(FU, Math.ceil(uU));
        return () => {
          window.clearTimeout(tU)
        }
      }), [UU, uU])
    }
  },
  42657: (UU, uU, FU) => {
    FU.d(uU, {
      c: () => tU,
      d: () => aU
    });
    const tU = "lobbyMapVote";

    function aU(UU, uU) {
      const FU = UU.reduce(((UU, uU) => UU + uU[5]), 0);
      return 0 === FU ? 0 === UU.length ? 0 : Math.round(100 / UU.length) : Math.round(UU[uU][5] / FU * 100)
    }
  }
};
Object.freeze(modules);
for (const UU in modules) Object.freeze(modules[UU]);