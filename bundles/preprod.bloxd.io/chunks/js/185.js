export const id = 185;
export const ids = [185];
export const modules = {
  36460: (FF, cF, IF) => {
    IF.d(cF, {
      d: () => oF
    });
    var KF = IF(1745),
      sF = IF(1740),
      AF = IF(2460),
      uF = IF(2249),
      iF = IF(1490);

    function bF(FF) {
      return Array.isArray(FF) ? FF.map((FF => "object" === typeof FF && "style" in FF && FF.style ? {
        ...FF,
        style: {
          ...FF.style,
          colour: void 0,
          color: void 0
        }
      } : FF)) : FF
    }

    function oF(FF) {
      var cF, IF;
      let {
        title: oF,
        buttonText: rF,
        onClick: GF,
        analyticsClick: kF,
        touchPressOn: QF
      } = FF;
      return (0, iF.jsxs)("div", {
        className: "ShopHyperOffer",
        "data-pad-focusable": !0,
        ...(0, KF.getAnalyticsClickAttributes)(kF),
        ...QF ? (0, sF.h)(GF, QF) : {
          onClick: GF
        },
        children: [(0, iF.jsx)(AF.e, {
          className: "ShopHyperOfferLogo"
        }), (0, iF.jsx)("div", {
          className: "ShopHyperOfferTitle",
          children: (0, iF.jsx)(uF.d, {
            text: null !== (cF = bF(oF)) && void 0 !== cF ? cF : ""
          })
        }), (0, iF.jsx)("div", {
          className: "ShopHyperOfferButton",
          children: (0, iF.jsx)(uF.d, {
            text: null !== (IF = bF(rF)) && void 0 !== IF ? IF : ""
          })
        })]
      })
    }
  },
  10837: (FF, cF, IF) => {
    IF.d(cF, {
      e: () => bF
    });
    var KF = IF(26),
      sF = IF(2618),
      AF = IF(1590),
      uF = IF(1649),
      iF = IF(5523);
    const bF = async () => {
      if ((0, uF.h)()) {
        if (!0 !== await AF.NotificationProvider.showPromptPopup({
            title: "controller:menusLeaveGameTitle",
            confirmText: "controller:menusLeaveGameLeave",
            cancelText: "controller:menusLeaveGameStay",
            destructive: !0
          }).getResult() || "inGame" !== KF.c.get("gameState")) return
      }
      const FF = await (0, iF.d)();
      "stay" !== FF && "inGame" === KF.c.get("gameState") && ("save" === FF && (0, iF.i)(), (0, sF.i)())
    }
  },
  42324: (FF, cF, IF) => {
    IF.d(cF, {
      b: () => sF
    });
    const KF = 1e3;

    function sF(FF, cF) {
      const IF = performance.now() + FF;
      return 0 !== cF && Math.abs(IF - cF) < KF ? cF : IF
    }
  },
  42321: (FF, cF, IF) => {
    IF.d(cF, {
      c: () => AF,
      f: () => uF
    });
    var KF = IF(34),
      sF = IF(1657);
    class AF {
      constructor(FF, cF) {
        this.sliceEvent = FF, this.slices = cF, this.seq = 0
      }
      get(FF) {
        return this.slices[FF]
      }
      set(FF, cF) {
        this.slices[FF] = cF, KF.k.YG(this.sliceEvent(FF), cF, !0)
      }
      entry(FF) {
        return {
          seq: ++this.seq,
          at: performance.now(),
          wire: FF
        }
      }
    }

    function uF(FF, cF) {
      return (0, sF.c)(FF.sliceEvent(cF), (() => FF.get(cF)))
    }
  },
  42290: (FF, cF, IF) => {
    IF.r(cF), IF.d(cF, {
      default: () => mc
    });
    var KF = IF(83);
    const sF = "bedwarsLobby";
    var AF = IF(3793),
      uF = IF(41011),
      iF = IF(42293),
      bF = IF(1294),
      oF = IF.n(bF),
      rF = IF(440),
      GF = IF(432),
      kF = IF(718),
      QF = IF(26),
      YF = IF(10837),
      zF = IF(2361),
      BF = IF(1625),
      JF = IF(2249),
      SF = IF(1714),
      VF = IF(1393),
      tF = IF(42307),
      RF = IF(42313),
      pF = IF(2441),
      fF = IF(39684),
      MF = IF(42321),
      eF = IF(36513),
      DF = IF(1490);
    const LF = "bedwarsOverlays:",
      CF = {
        void: `${LF}diedVoid`,
        fall: `${LF}diedFall`,
        mob: `${LF}diedMob`,
        other: "respawnPage:youDied"
      };

    function xF(FF, cF) {
      return FF(CF["player" === cF ? "other" : cF])
    }

    function aF(FF, cF) {
      const [, IF, KF, sF, AF] = cF;
      return "spectated" === IF ? "" === sF ? FF(`${LF}matchOver`) : FF(`${LF}teamWins`, {
        team: (0, eF.m)(FF, sF)
      }) : "win" === IF ? FF(`${LF}victory`) : 0 === KF || AF.length <= 2 ? FF(`${LF}defeat`) : FF(`${LF}placeTitle`, {
        place: String(KF)
      })
    }

    function qF(FF) {
      var cF;
      const IF = null === (cF = (0, MF.f)(FF, "hud").wire) || void 0 === cF ? void 0 : cF[0],
        {
          wire: KF,
          lobbyAt: sF
        } = (0, MF.f)(FF, "roundEnd"),
        AF = (0, fF.f)(sF) > 0;
      return "ended" === IF && "roundEnd" === KF[0] && "spectated" !== KF[1] && AF ? KF : null
    }

    function PF(FF) {
      let {
        result: cF
      } = FF;
      const {
        t: IF
      } = (0, VF.F)(), KF = cF[3];
      return (0, DF.jsxs)("div", {
        className: oF()("BedwarsResultHeading", {
          Won: "win" === cF[1]
        }),
        children: [(0, DF.jsx)("div", {
          className: "BedwarsResultHeadingTitle FullyFancyText",
          children: aF(IF, cF)
        }), "" !== KF && (0, DF.jsx)("div", {
          className: "BedwarsResultHeadingWinner SmallTextBold",
          style: (0, eF.n)(KF),
          children: IF(`${LF}teamWins`, {
            team: (0, eF.m)(IF, KF)
          })
        })]
      })
    }

    function TF(FF) {
      let {
        team: cF,
        gone: IF = !1
      } = FF;
      return (0, DF.jsx)("span", {
        className: oF()("BedwarsBedIcon", {
          Gone: IF
        }),
        children: (0, DF.jsx)(pF.c, {
          itemName: (0, eF.j)(cF),
          amount: 0
        })
      })
    }

    function dF(FF) {
      var cF;
      let {
        store: IF,
        variation: KF
      } = FF;
      const {
        t: sF
      } = (0, VF.F)(), uF = (0, MF.f)(IF, "leaderboard"), iF = (0, MF.f)(IF, "spectators"), bF = (0, RF.p)(), [, GF = "", kF = "", zF = "", , JF = []] = null !== (cF = (0, MF.f)(IF, "hud").wire) && void 0 !== cF ? cF : [], pF = JF.filter((FF => FF[3] > 0)), fF = (0, eF.F)(pF, zF);
      return (0, DF.jsx)(tF.g, {
        titleId: "bedwarsBoardTitle",
        title: sF(`${LF}mode_${null!==KF&&void 0!==KF?KF:"4v4v4v4"}`),
        className: oF()("BedwarsBoard", {
          BedwarsBoardCols3: yF(JF.length)
        }),
        leading: (0, DF.jsxs)(SF.J, {
          className: "BedwarsBoardLeave",
          onClick: () => {
            (0, YF.e)()
          },
          children: [(0, DF.jsx)(BF.b, {
            name: "arrow-left"
          }), " ", sF(`${LF}leave`)]
        }),
        meta: (0, DF.jsxs)(DF.Fragment, {
          children: [GF && (0, DF.jsx)("span", {
            children: GF
          }), kF && (0, DF.jsx)("span", {
            className: "BedwarsBoardMutation",
            children: kF
          })]
        }),
        footer: (0, DF.jsxs)(DF.Fragment, {
          children: [(0, DF.jsx)("span", {
            className: "BedwarsBoardWatching",
            children: iF.length > 0 && (0, DF.jsxs)(DF.Fragment, {
              children: [(0, DF.jsx)(BF.b, {
                name: "eye"
              }), " ", sF(`${LF}watching`, {
                count: iF.length
              }), " ", (0, DF.jsx)("span", {
                className: "BedwarsBoardWatchingNames",
                children: iF.map(bF).join(", ")
              })]
            })
          }), (0, DF.jsx)(SF.e, {
            onClick: () => {
              (0, AF.m)(), QF.c.set({
                openEverythingMenuName: rF.q.LOBBY_LEADERBOARD
              })
            },
            children: sF(`${LF}lobbyAndPlayers`)
          })]
        }),
        children: fF.map((FF => (0, DF.jsx)(XF, {
          team: FF,
          mine: FF[0] === zF,
          rows: uF.filter((cF => cF[2] === FF[0]))
        }, FF[0])))
      })
    }

    function XF(FF) {
      let {
        team: [cF, IF, KF, , sF],
        mine: AF,
        rows: uF
      } = FF;
      const {
        t: iF
      } = (0, VF.F)(), bF = (0, RF.p)(), rF = (0, RF.m)(), GF = (0, zF.h)("lobbyLeaderboardRows"), kF = (0, zF.h)("players"), QF = [{
        key: "name",
        header: (0, DF.jsxs)("span", {
          className: "MatchBoardTeam",
          children: [(0, DF.jsxs)("span", {
            className: "BedwarsBoardTeamName",
            children: [(0, DF.jsx)(TF, {
              team: cF,
              gone: "gone" === IF
            }), (0, eF.m)(iF, cF), AF && (0, DF.jsxs)("span", {
              className: "MatchBoardYou",
              children: [" \xb7 ", iF(`${LF}you`)]
            })]
          }), (0, DF.jsxs)("span", {
            className: "BedwarsBoardBed",
            children: ["gone" !== IF && (0, DF.jsxs)(DF.Fragment, {
              children: [(0, DF.jsx)(BF.b, {
                name: "check"
              }), " ", iF(`${LF}bed`)]
            }), "gone" === IF && !sF && iF(`${LF}alive`, {
              players: String(KF)
            }), "gone" === IF && sF && iF(`${LF}out`)]
          })]
        })
      }, {
        key: "kills",
        header: (0, DF.jsx)("abbr", {
          title: iF(`${LF}kills`),
          children: iF(`${LF}killsShort`)
        })
      }, {
        key: "finalKills",
        header: (0, DF.jsx)("abbr", {
          title: iF(`${LF}finalKills`),
          children: iF(`${LF}finalKillsShort`)
        })
      }, {
        key: "beds",
        header: (0, DF.jsx)("abbr", {
          title: iF(`${LF}bedsBroken`),
          children: iF(`${LF}bedsShort`)
        })
      }];
      return (0, DF.jsx)(tF.d, {
        className: oF()("BedwarsBoardCard", {
          Mine: AF
        }),
        columns: QF,
        teamStyle: (0, eF.n)(cF),
        rows: uF,
        getRowKey: FF => FF[0],
        renderRow: FF => {
          let [cF, IF, , KF, sF, AF, uF] = FF;
          return (0, DF.jsx)(tF.c, {
            playerId: cF,
            name: lF(kF.byId[cF], bF(IF)),
            mine: cF === rF,
            dead: "alive" !== uF,
            note: HF(GF[cF]),
            values: [KF, sF, AF]
          })
        }
      })
    }

    function yF(FF) {
      return 3 === FF || 5 === FF || 6 === FF
    }

    function lF(FF, cF) {
      var IF;
      if ((null === FF || void 0 === FF ? void 0 : FF.name) !== cF) return cF;
      const KF = null === (IF = FF.cosmetics) || void 0 === IF ? void 0 : IF.nameColour;
      return (0, DF.jsx)(JF.d, {
        text: (0, GF.x)(FF.ranks, cF, KF === kF.e ? void 0 : KF)
      })
    }

    function HF(FF) {
      var cF, IF;
      const KF = null === FF || void 0 === FF || null === (cF = FF.values) || void 0 === cF ? void 0 : cF.rank,
        sF = null === FF || void 0 === FF || null === (IF = FF.values) || void 0 === IF ? void 0 : IF.mmrDisplay;
      return void 0 === KF || void 0 === sF ? null : (0, DF.jsxs)(DF.Fragment, {
        children: [(0, DF.jsx)(JF.d, {
          text: KF
        }), " \xb7 ", (0, DF.jsx)(JF.d, {
          text: sF
        })]
      })
    }
    var OF = IF(42324);
    const UF = ["bedDestroyed", "teamEliminated", "upgrade", "alarm", "death"];

    function hF(FF) {
      return `bedwars:${FF}`
    }
    class mF extends MF.c {
      constructor() {
        super(hF, {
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
      OG(FF, cF) {
        switch (FF) {
          case "bedwarsHud":
            return this.receiveHud(cF), !0;
          case sF: {
            const FF = cF;
            return this.set("lobby", {
              wire: FF,
              startsAt: "lobby" === FF[0] ? (0, OF.b)(FF[2], this.get("lobby").startsAt) : 0
            }), !0
          }
          case "bedwarsRoundEnd": {
            const FF = cF;
            return this.set("roundEnd", {
              wire: FF,
              lobbyAt: "roundEnd" === FF[0] ? performance.now() + FF[9] : 0
            }), !0
          }
          case "bedwarsLeaderboard": {
            const [FF, IF] = cF;
            return this.set("leaderboard", FF), this.set("spectators", IF), !0
          }
          case "bedwarsEvent":
            return this.receiveEvent(cF), !0;
          default:
            return !1
        }
      }
      receiveHud(FF) {
        var cF;
        const IF = this.get("hud"),
          KF = (null === (cF = IF.wire) || void 0 === cF ? void 0 : cF[0]) === FF[0];
        if (IF.wire && !KF && "lobby" === FF[0]) {
          for (const FF of UF) this.set(FF, null);
          this.set("eliminations", [])
        }
        const sF = new Map(KF && IF.wire ? IF.wire[6].map(((FF, cF) => {
            let [KF] = FF;
            return [KF, IF.scheduleAt[cF]]
          })) : []),
          [AF, uF] = FF[7];
        this.set("hud", {
          wire: FF,
          scheduleAt: FF[6].map((FF => {
            var cF;
            let [IF, KF] = FF;
            return (0, OF.b)(KF, null !== (cF = sF.get(IF)) && void 0 !== cF ? cF : 0)
          })),
          shrinkAt: "scheduled" === AF ? (0, OF.b)(uF, IF.shrinkAt) : 0
        })
      }
      receiveEvent(FF) {
        switch (FF[0]) {
          case "finalKill":
            this.set("finalKills", [...this.get("finalKills").slice(-11), this.entry(FF)]);
            break;
          case "bedDestroyed":
            this.set("bedDestroyed", this.entry(FF));
            break;
          case "teamEliminated": {
            const cF = this.entry(FF);
            this.set("teamEliminated", cF), this.set("eliminations", [...this.get("eliminations"), cF]);
            break
          }
          case "upgrade":
            this.set("upgrade", this.entry(FF));
            break;
          case "alarm":
            this.set("alarm", this.entry(FF));
            break;
          case "death":
            this.set("death", this.entry(FF))
        }
      }
    }
    var nF = IF(42328),
      ZF = IF(42330),
      jF = IF(42334);

    function NF(FF) {
      let {
        store: cF,
        votes: IF
      } = FF;
      const KF = (0, MF.f)(cF, "lobby");
      if ("lobby" !== KF.wire[0]) return null;
      const sF = KF.wire;
      return (0, DF.jsx)(nF.c, {
        status: (0, DF.jsx)(wF, {
          wire: sF,
          startsAt: KF.startsAt
        }),
        cards: sF[7].length > 0 && (0, DF.jsx)(jF.b, {
          maps: sF[7],
          myVoteWeight: sF[8],
          votes: IF,
          imageDir: "bedwars",
          className: "BedwarsVoteStrip",
          mutationLabel: FF => "" === FF ? null : FF
        })
      })
    }
    const wF = (0, KF.memo)((function(FF) {
      let {
        wire: cF,
        startsAt: IF
      } = FF;
      const [, KF, , sF, AF, uF, iF] = cF, {
        t: bF
      } = (0, VF.F)();
      return (0, DF.jsxs)(ZF.j, {
        waiting: "waiting" === KF,
        startsAt: IF,
        children: [uF.length > 0 && (0, DF.jsxs)("span", {
          className: "BedwarsLobbyTeams",
          children: [(0, DF.jsx)("span", {
            className: "BedwarsLobbyPads",
            children: uF.map((FF => {
              let [cF, IF, KF] = FF;
              return (0, DF.jsx)(ZF.c, {
                className: "BedwarsLobbyPad",
                label: iF === cF ? (0, eF.m)(bF, cF) : void 0,
                title: (0, eF.m)(bF, cF),
                count: IF,
                cap: KF,
                mine: iF === cF,
                style: (0, eF.n)(cF)
              }, cF)
            }))
          }), (0, DF.jsx)(ZF.n, {
            onPad: "" !== iF
          })]
        }), 0 === uF.length && (0, DF.jsx)(ZF.g, {
          count: sF,
          max: AF
        })]
      })
    }));
    var EF = IF(1710),
      gF = IF(39550),
      WF = IF(36654),
      vF = IF(42339),
      Fc = IF(42344);

    function cc(FF) {
      let {
        moments: cF
      } = FF;
      const {
        t: IF
      } = (0, VF.F)(), {
        isTouchScreen: KF
      } = (0, QF.n)(["isTouchScreen"]), {
        bedLost: sF,
        stamp: AF
      } = cF;
      return (0, DF.jsxs)(DF.Fragment, {
        children: [null !== sF && (0, DF.jsx)("div", {
          className: "BedwarsBedLostEdge"
        }, sF), null !== AF && (0, DF.jsx)(Fc.b, {
          place: KF ? "BelowCrosshair" : "OverHotbar",
          children: (0, DF.jsxs)("div", {
            className: "BedwarsFinalKillStamp",
            children: [(0, DF.jsxs)("b", {
              className: "SmallTextBold",
              children: [(0, DF.jsx)(BF.b, {
                name: "skull"
              }), IF(`${eF.g}finalKill`)]
            }), (0, DF.jsx)("span", {
              className: "SmallTextBold",
              children: AF.victimName
            })]
          }, AF.id)
        })]
      })
    }

    function Ic(FF) {
      let {
        myTeam: cF
      } = FF;
      const {
        t: IF
      } = (0, VF.F)();
      return (0, DF.jsxs)("div", {
        className: "BedwarsBedLostBanner",
        children: [(0, DF.jsxs)("div", {
          className: "BedwarsBedLostTitle FullyFancyText",
          children: [(0, DF.jsx)("span", {
            className: "BedwarsBedLostItem",
            children: (0, DF.jsx)(pF.c, {
              itemName: (0, eF.j)(cF),
              amount: 0
            })
          }), IF(`${eF.g}yourBedDestroyed`)]
        }), (0, DF.jsx)("div", {
          className: "BedwarsBedLostSub SmallTextBold",
          children: IF(`${eF.g}noMoreRespawns`)
        })]
      })
    }

    function Kc(FF) {
      let {
        hud: cF,
        wire: IF,
        moments: sF
      } = FF;
      const [AF, uF] = (0, KF.useState)(null), [iF, bF] = (0, KF.useState)(null), {
        top: oF
      } = (0, WF.r)(iF, AF);
      (0, vF.c)(iF, oF);
      const [, , , rF, , GF, kF, QF] = IF, YF = "scheduled" === QF[0] && (0 === kF.length || cF.shrinkAt < cF.scheduleAt[0]);
      return (0, DF.jsxs)("div", {
        ref: uF,
        className: "BedwarsTopHud",
        style: null === oF ? void 0 : {
          top: oF
        },
        children: [(0, DF.jsxs)("div", {
          ref: bF,
          className: "BedwarsTopStatus",
          children: [(0, DF.jsx)("div", {
            className: "BedwarsTeamStrip",
            children: (0, eF.F)(GF, rF).map((FF => (0, DF.jsx)(sc, {
              team: FF,
              mine: FF[0] === rF,
              flashing: sF.flashes.has(FF[0])
            }, FF[0])))
          }), (0, DF.jsxs)("div", {
            className: "BedwarsPhaseRow",
            children: [kF.length > 0 && !YF && (0, DF.jsx)(Ac, {
              phase: kF[0][0],
              endsAt: cF.scheduleAt[0]
            }), "collapsing" === QF[0] && (0, DF.jsx)(uc, {
              endsAt: 0
            }), YF && (0, DF.jsx)(uc, {
              endsAt: cF.shrinkAt
            })]
          })]
        }), null !== sF.bedLost && (0, DF.jsx)(Ic, {
          myTeam: rF
        }, sF.bedLost), null !== sF.toast && (0, DF.jsx)(ic, {
          toast: sF.toast
        }, sF.toast.id)]
      })
    }

    function sc(FF) {
      let {
        team: cF,
        mine: IF,
        flashing: KF
      } = FF;
      const {
        t: sF
      } = (0, VF.F)(), {
        isTouchScreen: AF
      } = (0, QF.n)(["isTouchScreen"]), [uF, iF, bF, rF, GF] = cF, kF = "gone" !== iF;
      return (0, DF.jsxs)("div", {
        className: oF()("BedwarsTeamChip", {
          Mine: IF,
          Out: GF,
          NoBed: !kF && !GF,
          Flash: KF
        }),
        style: (0, eF.n)(uF),
        children: [GF && (0, DF.jsx)(BF.b, {
          name: "xmark",
          className: "BedwarsTeamChipX"
        }), !GF && kF && (0, DF.jsx)("span", {
          className: "BedwarsTeamChipBed",
          children: (0, DF.jsx)(pF.c, {
            itemName: (0, eF.j)(uF),
            amount: 0
          })
        }), !GF && !kF && (0, DF.jsx)("span", {
          className: "BedwarsTeamChipCount",
          children: bF
        }), !GF && rF > 1 && (0, DF.jsx)("span", {
          className: "BedwarsTeamChipPips",
          children: Array.from({
            length: rF
          }, ((FF, cF) => (0, DF.jsx)("i", {
            className: oF()({
              On: cF < bF
            })
          }, cF)))
        }), IF && !AF && (0, DF.jsx)("span", {
          className: "BedwarsYouTag",
          children: sF(`${eF.g}you`)
        })]
      })
    }

    function Ac(FF) {
      let {
        phase: cF,
        endsAt: IF
      } = FF;
      const {
        t: KF
      } = (0, VF.F)(), sF = (0, fF.f)(IF), AF = (0, eF.z)(cF);
      return (0, DF.jsxs)("div", {
        className: oF()("BedwarsPhaseChip SmallTextBold", {
          Red: "bedsGone" === cF,
          Pulse: sF <= 10
        }),
        children: [null !== AF && (0, DF.jsx)("span", {
          className: "BedwarsPhaseItem",
          children: (0, DF.jsx)(pF.c, {
            itemName: AF,
            amount: 0
          })
        }), null === AF && (0, DF.jsx)(BF.b, {
          name: "shield-halved",
          className: "BedwarsPhaseIcon"
        }), (0, DF.jsx)("span", {
          children: (0, eF.l)(KF, cF)
        }), (0, DF.jsx)("b", {
          children: (0, fF.d)(sF)
        })]
      })
    }

    function uc(FF) {
      let {
        endsAt: cF
      } = FF;
      const {
        t: IF
      } = (0, VF.F)(), KF = (0, fF.f)(cF);
      return (0, DF.jsxs)("div", {
        className: oF()("BedwarsPhaseChip Red SmallTextBold", {
          Pulse: 0 !== cF && KF <= 10
        }),
        children: [(0, DF.jsx)(BF.b, {
          name: "triangle-exclamation",
          className: "BedwarsPhaseIcon"
        }), (0, DF.jsx)("span", {
          children: IF(0 === cF ? `${eF.g}arenaCollapsing` : `${eF.g}arenaCollapse`)
        }), 0 !== cF && (0, DF.jsx)("b", {
          children: (0, fF.d)(KF)
        })]
      })
    }

    function ic(FF) {
      let {
        toast: cF
      } = FF;
      const {
        accent: IF,
        iconItem: KF,
        icon: sF = "arrow-up",
        title: AF,
        sub: uF
      } = cF, iF = "team" in IF ? IF.team : null;
      return (0, DF.jsxs)("div", {
        className: oF()("BedwarsToast SmallTextBold", "tone" in IF ? IF.tone : "Team"),
        style: null === iF ? void 0 : (0, eF.n)(iF),
        children: [null !== KF && (0, DF.jsx)("span", {
          className: "BedwarsToastItem",
          children: (0, DF.jsx)(pF.c, {
            itemName: KF,
            amount: 0
          })
        }), null === KF && (0, DF.jsx)(BF.b, {
          name: sF,
          className: "BedwarsToastIcon"
        }), (0, DF.jsx)("span", {
          className: "BedwarsToastTitle",
          children: AF
        }), "" !== uF && (0, DF.jsx)("span", {
          className: "BedwarsToastSub",
          children: uF
        })]
      })
    }
    var bc = IF(3761),
      oc = IF(39651),
      rc = IF(42351);
    const Gc = "BedwarsWalletAboveBars";
    let kc = 1;

    function Qc() {
      const FF = (0, bc.e)("currencyAmounts");
      return FF ? (0, DF.jsx)(oc.i, {
        placement: "statBars",
        children: (0, DF.jsx)(Yc, {
          currencies: FF
        })
      }) : null
    }

    function Yc(FF) {
      let {
        currencies: cF
      } = FF;
      const [IF, sF] = (0, KF.useState)(null), [AF, uF] = (0, KF.useState)(null), iF = function(FF, cF) {
        const [IF, sF] = (0, KF.useState)(!1);
        return (0, KF.useLayoutEffect)((() => {
          const IF = null === FF || void 0 === FF ? void 0 : FF.closest(".BottomScreenStatBarList");
          if (!FF || !cF || !IF) return;
          const KF = () => {
            const KF = IF.getBoundingClientRect(),
              AF = IF.querySelector(".BottomScreenStatBarWrapper"),
              uF = KF.left + cF.getBoundingClientRect().width,
              iF = AF ? AF.getBoundingClientRect().left - 8 : KF.right;
            sF(iF - uF < FF.scrollWidth)
          };
          KF();
          const AF = new ResizeObserver(KF);
          AF.observe(IF), AF.observe(FF), AF.observe(cF);
          const uF = new MutationObserver(KF);
          return uF.observe(IF, {
            childList: !0
          }), () => {
            AF.disconnect(), uF.disconnect()
          }
        }), [FF, cF]), (0, KF.useEffect)((() => (document.body.classList.toggle(Gc, IF), () => {
          document.body.classList.remove(Gc)
        })), [IF]), IF
      }(IF, AF), bF = function(FF) {
        const cF = (0, zF.d)("inventory", eF.r),
          IF = (0, KF.useRef)(!1);
        null === cF ? IF.current = !1 : !IF.current && (0, eF.v)(FF, cF) && (IF.current = !0);
        const sF = IF.current ? cF : null;
        return (0, KF.useMemo)((() => (0, eF.J)(FF, sF)), [FF, sF])
      }(cF), GF = function(FF) {
        var cF, IF;
        const {
          openEverythingMenuName: sF
        } = (0, QF.n)(["openEverythingMenuName"]), AF = sF === rF.q.SHOP, [uF, iF] = (0, KF.useState)([]), bF = (0, KF.useRef)({}), oF = (0, KF.useRef)({}), GF = (0, KF.useRef)(0);
        (0, KF.useEffect)((() => {
          let cF = !1;
          for (const KF of eF.c) {
            const sF = FF[KF],
              uF = bF.current[KF];
            var IF;
            if (bF.current[KF] = sF, void 0 !== uF && sF > uF && !AF) oF.current[KF] = (null !== (IF = oF.current[KF]) && void 0 !== IF ? IF : 0) + sF - uF, cF = !0
          }
          cF && (window.clearTimeout(GF.current), GF.current = window.setTimeout((() => {
            const FF = performance.now(),
              cF = eF.c.flatMap((cF => {
                var IF;
                const KF = null !== (IF = oF.current[cF]) && void 0 !== IF ? IF : 0;
                return KF > 0 ? [{
                  id: kc++,
                  currency: cF,
                  amount: KF,
                  until: FF + 1200
                }] : []
              }));
            oF.current = {}, iF((IF => [...IF.filter((cF => {
              let {
                until: IF
              } = cF;
              return IF > FF
            })), ...cF]))
          }), 600))
        }), [FF, AF]), (0, KF.useEffect)((() => () => {
          window.clearTimeout(GF.current)
        }), []);
        const kF = performance.now(),
          YF = uF.filter((FF => {
            let {
              until: cF
            } = FF;
            return cF > kF
          }));
        return (0, rc.b)(null !== (cF = null === (IF = YF[0]) || void 0 === IF ? void 0 : IF.until) && void 0 !== cF ? cF : 0), YF
      }((0, KF.useMemo)((() => (0, eF.J)(cF, null)), [cF]));
      return (0, DF.jsxs)(DF.Fragment, {
        children: [(0, DF.jsx)("span", {
          ref: uF,
          className: "BedwarsWalletReach"
        }), (0, DF.jsx)("div", {
          ref: sF,
          className: oF()("BedwarsWallet", {
            AboveBars: iF
          }),
          children: eF.c.map((FF => {
            const cF = bF[FF];
            return (0, DF.jsxs)("div", {
              className: oF()("BedwarsWalletChip", {
                Zero: 0 === cF
              }),
              children: [(0, DF.jsx)("span", {
                className: "BedwarsWalletIcon",
                children: (0, DF.jsx)(pF.c, {
                  itemName: FF,
                  amount: 0
                })
              }), (0, DF.jsx)("span", {
                className: "BedwarsWalletAmount SmallTextBold",
                children: cF
              }), GF.filter((cF => cF.currency === FF)).map((FF => (0, DF.jsx)("span", {
                className: "BedwarsWalletFloater SmallTextBold",
                children: `+${FF.amount}`
              }, FF.id)))]
            }, FF)
          }))
        })]
      })
    }
    var zc = IF(39732),
      Bc = IF(42356);
    const Jc = {
      shown: null,
      waiting: []
    };
    let Sc = 1;

    function Vc(FF) {
      var cF, IF;
      const {
        t: sF
      } = (0, VF.F)(), AF = (0, RF.p)(), uF = (0, RF.m)(), [iF, bF] = (0, KF.useState)(Jc), oF = (0, KF.useRef)(0), [, rF] = (0, KF.useReducer)((FF => FF + 1), 0), [GF, kF] = (0, KF.useState)(new Map), [QF, YF] = (0, KF.useState)(null), [BF, JF] = (0, KF.useState)(null), SF = (0, KF.useRef)(null);
      SF.current ??= tc(FF.get("hud"));
      const tF = FF => {
        const cF = performance.now();
        bF((IF => function(FF, cF) {
          return {
            ...FF,
            waiting: [...FF.waiting, cF].slice(-4)
          }
        }(IF, {
          ...FF,
          id: Sc++,
          at: cF
        })))
      };
      (0, zc.b)((() => {
        const FF = performance.now(),
          cF = oF.current <= FF;
        oF.current = FF + 4e3, cF && rF()
      }));
      const pF = FF => {
          kF((cF => new Map(cF).set(FF, performance.now() + 1600)))
        },
        fF = (0, KF.useRef)(null);
      (0, zF.c)("localPlayerAliveSet", (cF => {
        var IF;
        if (!cF) return void(fF.current ??= performance.now());
        const KF = FF.get("death"),
          uF = fF.current;
        if (fF.current = null, null === uF || !KF || !(0, Bc.d)(KF.at, uF)) return;
        const [, iF, rF, GF, kF, QF, , , YF] = KF.wire;
        if (YF || "match" !== (null === (IF = FF.get("hud").wire) || void 0 === IF ? void 0 : IF[0])) return;
        const zF = "player" === iF && "" !== rF,
          BF = {
            id: Sc++,
            at: performance.now(),
            accent: zF ? {
              team: kF
            } : {
              tone: "Red"
            },
            iconItem: zF && "" !== QF ? QF : null,
            icon: "skull",
            title: zF ? sF("respawnPage:killedBy", {
              name: AF(GF)
            }) : xF(sF, iF),
            sub: zF ? QF : "" === GF ? "" : sF(`${LF}lastHitBy`, {
              name: AF(GF)
            })
          };
        oF.current = 0, bF((FF => function(FF, cF) {
          return {
            shown: {
              toast: cF,
              until: cF.at + 3e3
            },
            waiting: FF.waiting
          }
        }(FF, BF)))
      })), (0, EF.e)(hF("bedDestroyed"), (FF => {
        if (!FF) return;
        const [, cF, IF, , KF, , uF] = FF.wire;
        uF ? YF({
          until: performance.now() + 2500,
          value: FF.seq
        }) : (pF(cF), "phase" !== IF && tF({
          accent: {
            team: cF
          },
          iconItem: (0, eF.j)(cF),
          title: sF(`${eF.g}bedDestroyed`, {
            team: (0, eF.m)(sF, cF)
          }),
          sub: "" === KF ? "" : sF(`${eF.g}byPlayer`, {
            name: AF(KF)
          })
        }))
      })), (0, EF.e)(hF("teamEliminated"), (cF => {
        var IF;
        const KF = null === (IF = FF.get("hud").wire) || void 0 === IF ? void 0 : IF[3];
        if (!cF || cF.wire[1] === KF) return;
        const AF = cF.wire[1];
        pF(AF), tF({
          accent: {
            team: AF
          },
          iconItem: (0, eF.j)(AF),
          title: sF(`${eF.g}teamEliminated`, {
            team: (0, eF.m)(sF, AF)
          }),
          sub: ""
        })
      })), (0, EF.e)(hF("finalKills"), (FF => {
        const cF = FF.at(-1);
        cF && cF.wire[1] === uF && JF({
          until: performance.now() + 1800,
          value: {
            id: cF.seq,
            victimName: AF(cF.wire[5])
          }
        })
      })), (0, EF.e)(hF("upgrade"), (FF => {
        if (!FF) return;
        const [, cF, IF, KF, iF] = FF.wire;
        if (cF === uF) return;
        const bF = (0, eF.o)(sF, KF, iF);
        tF({
          accent: {
            tone: "Cyan"
          },
          iconItem: null,
          title: "" === cF ? sF(`${eF.g}upgradeFree`, {
            upgrade: bF
          }) : sF(`${eF.g}upgradeBought`, {
            name: AF(IF),
            upgrade: bF
          }),
          sub: ""
        })
      })), (0, EF.e)(hF("hud"), (FF => {
        var cF;
        const IF = tc(FF),
          KF = performance.now();
        if ("match" === (null === (cF = FF.wire) || void 0 === cF ? void 0 : cF[0]))
          for (const [uF, iF] of null !== (AF = SF.current) && void 0 !== AF ? AF : []) {
            var AF;
            !IF.has(uF) && iF <= KF + 2e3 && tF({
              accent: {
                tone: "bedsGone" === uF ? "Red" : "Cyan"
              },
              iconItem: (0, eF.z)(uF),
              title: (0, eF.l)(sF, uF),
              sub: sF(`${eF.g}phaseReached_${uF}`)
            })
          }
        SF.current = IF
      }));
      const MF = performance.now(),
        DF = oF.current > MF,
        {
          shown: CF
        } = iF,
        aF = null !== CF && CF.until > MF;
      (0, KF.useEffect)((() => {
        const FF = performance.now();
        bF((cF => function(FF, cF, IF) {
          const {
            shown: KF,
            waiting: sF
          } = FF, AF = null !== KF && KF.until > cF;
          if (IF > cF) return AF ? {
            shown: null,
            waiting: sF.length < 4 ? [KF.toast, ...sF] : sF
          } : FF;
          if (AF) return FF;
          const uF = sF.filter((FF => {
            let {
              at: KF
            } = FF;
            return cF - Math.max(KF, IF) < 15e3
          }));
          if (0 === uF.length) return null === KF && 0 === sF.length ? FF : Jc;
          const [iF, ...bF] = uF;
          return {
            shown: {
              toast: iF,
              until: cF + (bF.length > 0 ? 2e3 : 3e3)
            },
            waiting: bF
          }
        }(cF, FF, oF.current)))
      }), [iF, aF, DF]);
      const qF = new Map([...GF].filter((FF => {
          let [, cF] = FF;
          return cF > MF
        }))),
        PF = [aF ? CF.until : 0, ...qF.values(), null !== (cF = null === QF || void 0 === QF ? void 0 : QF.until) && void 0 !== cF ? cF : 0, null !== (IF = null === BF || void 0 === BF ? void 0 : BF.until) && void 0 !== IF ? IF : 0, DF && iF.waiting.length > 0 ? oF.current : 0].filter((FF => FF > MF));
      return (0, rc.b)(PF.length > 0 ? Math.min(...PF) : 0), {
        toast: aF ? CF.toast : null,
        flashes: qF,
        bedLost: QF && QF.until > MF ? QF.value : null,
        stamp: BF && BF.until > MF ? BF.value : null
      }
    }

    function tc(FF) {
      var cF, IF;
      return new Map((null !== (cF = null === (IF = FF.wire) || void 0 === IF ? void 0 : IF[6]) && void 0 !== cF ? cF : []).map(((cF, IF) => {
        let [KF] = cF;
        return [KF, FF.scheduleAt[IF]]
      })))
    }

    function Rc(FF) {
      let {
        store: cF
      } = FF;
      const IF = (0, MF.f)(cF, "hud"),
        sF = (0, RF.n)(),
        AF = Vc(cF),
        {
          t: uF
        } = (0, VF.F)();
      ! function(FF, cF) {
        (0, KF.useEffect)((() => (0, gF.s)({
          mark: (IF, KF) => function(FF, cF, IF, KF) {
            const sF = null === cF.victim.id ? (0, eF.B)(cF.withItem) : null;
            if (null !== sF) return {
              tag: null,
              className: "BedwarsBedRow",
              victimName: KF(`${eF.g}bedRow`, {
                team: (0, eF.m)(KF, sF)
              })
            };
            const AF = cF.killer.id !== cF.victim.id && FF.get("leaderboard").some((FF => {
              let [IF] = FF;
              return IF === cF.killer.id
            }));
            return FF.get("finalKills").some((FF => {
              let {
                at: KF,
                wire: sF
              } = FF;
              return sF[4] === cF.victim.id && (!AF || sF[1] === cF.killer.id) && Math.abs(KF - IF) < 1e3
            })) ? {
              tag: KF(`${eF.g}finalTag`),
              className: null,
              victimName: null
            } : null
          }(FF, IF, KF, cF)
        })), [FF, cF]), (0, EF.e)(hF("finalKills"), gF.n)
      }(cF, uF);
      const iF = IF.wire;
      if (!iF || "match" !== iF[0] || sF) return null;
      const bF = iF[4];
      return (0, DF.jsxs)("div", {
        className: "BedwarsHud",
        children: [(0, DF.jsx)(Kc, {
          hud: IF,
          wire: iF,
          moments: AF
        }), !bF && (0, DF.jsxs)(DF.Fragment, {
          children: [(0, DF.jsx)(Qc, {}), (0, DF.jsx)(cc, {
            moments: AF
          })]
        })]
      })
    }
    var pc = IF(42363),
      fc = IF(36649),
      Mc = IF(42372);

    function ec(FF) {
      var cF;
      let {
        store: IF,
        state: KF
      } = FF;
      const {
        t: sF
      } = (0, VF.F)(), AF = (0, RF.p)(), uF = (0, Bc.h)((0, MF.f)(IF, "death"), KF.alive), iF = (0, MF.f)(IF, "hud").wire, bF = qF(IF);
      (0, fc.f)(KF.showing);
      const [, rF = "other", GF = "", kF = "", QF = "", YF = "", zF = []] = null !== uF && void 0 !== uF ? uF : [], BF = "player" === rF && "" !== GF, JF = null === iF || void 0 === iF || null === (cF = iF[5].find((FF => {
        let [cF] = FF;
        return cF === iF[3]
      }))) || void 0 === cF ? void 0 : cF[1], SF = BF && (0, DF.jsxs)(DF.Fragment, {
        children: [YF && (0, DF.jsxs)(DF.Fragment, {
          children: [(0, DF.jsx)("span", {
            className: "BedwarsDeathItem",
            children: (0, DF.jsx)(pF.c, {
              itemName: YF,
              amount: 0
            })
          }), (0, DF.jsx)("span", {
            children: YF
          }), (0, DF.jsx)("span", {
            children: "\xb7"
          })]
        }), (0, DF.jsx)(TF, {
          team: QF
        }), (0, DF.jsx)("span", {
          children: (0, eF.m)(sF, QF)
        })]
      }), tF = !BF && "" !== kF && sF(`${LF}lastHitBy`, {
        name: AF(kF)
      });
      return (0, DF.jsxs)("div", {
        className: "BedwarsDeathCard MatchDeathCard",
        style: BF ? (0, eF.n)(QF) : void 0,
        children: [bF && (0, DF.jsx)("div", {
          className: "BedwarsDeathResult",
          children: (0, DF.jsx)(PF, {
            result: bF
          })
        }), (0, DF.jsx)(Mc.b, {
          killerId: BF ? GF : null,
          eyebrow: BF && sF(`${LF}killedBy`),
          title: BF ? AF(kF) : xF(sF, rF),
          detail: SF || tF,
          state: KF
        }), (0, DF.jsxs)("div", {
          className: "BedwarsDeathLife",
          children: [iF && JF && (0, DF.jsxs)("span", {
            className: oF()("BedwarsDeathChip SmallTextBold", "gone" === JF ? "Bad" : "Good"),
            children: [(0, DF.jsx)(TF, {
              team: iF[3],
              gone: "gone" === JF
            }), sF("gone" === JF ? `${LF}bedGoneLastLife` : `${LF}bedSafe`)]
          }), uF && zF.map((FF => (0, DF.jsx)(Dc, {
            loss: FF
          }, FF[0]))), uF && 0 === zF.length && (0, DF.jsx)("span", {
            className: "BedwarsDeathChip SmallTextBold Dim",
            children: sF(`${LF}nothingLost`)
          })]
        }), (0, DF.jsx)("div", {
          className: "BedwarsDeathStatus FullyFancyText",
          children: KF.status
        })]
      })
    }

    function Dc(FF) {
      let {
        loss: [cF, IF, KF]
      } = FF;
      const {
        t: sF
      } = (0, VF.F)();
      return (0, DF.jsxs)("span", {
        className: "BedwarsDeathChip SmallTextBold",
        children: ["" !== KF && (0, DF.jsx)("span", {
          className: "BedwarsDeathItem",
          children: (0, DF.jsx)(pF.c, {
            itemName: `${KF} ${cF}`,
            amount: 0
          })
        }), sF(`${LF}tool_${cF}`), ": ", (0, DF.jsx)("s", {
          children: IF
        }), "" !== KF && ` \u2192 ${KF}`]
      })
    }

    function Lc(FF) {
      var cF;
      let {
        store: IF,
        actions: KF,
        showing: sF
      } = FF;
      const {
        t: AF
      } = (0, VF.F)(), uF = (0, MF.f)(IF, "hud").wire, iF = (0, MF.f)(IF, "eliminations"), bF = (0, MF.f)(IF, "leaderboard"), oF = qF(IF), rF = (0, RF.m)(), GF = null !== uF && (null !== oF || "match" === uF[0] && uF[4]) && "" !== uF[3];
      if ((0, fc.f)(sF && GF), !uF || !GF) return (0, DF.jsx)(DF.Fragment, {
        children: KF
      });
      const kF = uF[3],
        QF = null === (cF = iF.find((FF => FF.wire[1] === kF))) || void 0 === cF ? void 0 : cF.wire,
        YF = bF.find((FF => FF[0] === rF));
      return (0, DF.jsxs)("div", {
        className: "BedwarsEliminated",
        children: [(0, DF.jsxs)("div", {
          className: "BedwarsEliminatedCard",
          children: [oF && (0, DF.jsx)(PF, {
            result: oF
          }), !oF && (0, DF.jsxs)(DF.Fragment, {
            children: [(0, DF.jsxs)("div", {
              className: "BedwarsEliminatedTitle FullyFancyText",
              children: [(0, DF.jsx)(BF.b, {
                name: "skull"
              }), AF(`${LF}eliminated`)]
            }), (0, DF.jsxs)("div", {
              className: "BedwarsEliminatedPlace FullyFancyText",
              children: [QF && (0, DF.jsxs)(DF.Fragment, {
                children: ["#", QF[2], " ", (0, DF.jsx)("span", {
                  children: AF(`${LF}ofTeams`, {
                    teams: String(QF[3])
                  })
                })]
              }), !QF && (0, DF.jsx)("span", {
                children: AF(`${LF}teamPlaysOn`)
              })]
            })]
          }), YF && (0, DF.jsxs)("div", {
            className: "BedwarsEliminatedStats",
            children: [(0, DF.jsx)(RF.l, {
              value: String(YF[4]),
              label: AF(`${LF}finalKills`)
            }), (0, DF.jsx)(RF.l, {
              value: String(YF[5]),
              label: AF(`${LF}bedsBroken`)
            }), (0, DF.jsx)(RF.l, {
              value: String(YF[3]),
              label: AF(`${LF}kills`)
            })]
          })]
        }), (0, DF.jsx)("div", {
          className: "BedwarsEliminatedActions",
          children: KF
        })]
      })
    }
    var Cc = IF(2618),
      xc = IF(36600),
      ac = IF(39659),
      qc = IF(39662),
      Pc = IF(36439),
      Tc = IF(5858),
      dc = IF(42377);

    function Xc(FF) {
      var cF;
      let {
        store: IF
      } = FF;
      const sF = (0, MF.f)(IF, "roundEnd"),
        [AF, , , uF = ""] = null !== (cF = (0, MF.f)(IF, "hud").wire) && void 0 !== cF ? cF : [],
        iF = (0, zF.h)("localPlayerAlive"),
        bF = (0, fF.f)(sF.lobbyAt),
        oF = (0, RF.n)(),
        [rF, GF] = (0, KF.useState)(0),
        {
          isUiHidden: kF
        } = (0, QF.n)(["isUiHidden"]),
        YF = !1 === (0, ac.j)(),
        BF = "roundEnd" === sF.wire[0] && "ended" === AF && iF && bF > 0 && !oF && rF !== sF.lobbyAt && !kF && YF;
      return (0, fc.o)(BF), (0, DF.jsx)(Pc.e, {
        showing: BF,
        globallyUniqueKey: "BedwarsResults",
        children: "roundEnd" === sF.wire[0] && (0, DF.jsx)(yc, {
          wire: sF.wire,
          myTeam: uF,
          secondsLeft: bF,
          close: () => {
            GF(sF.lobbyAt)
          }
        })
      })
    }

    function yc(FF) {
      let {
        wire: cF,
        myTeam: IF,
        secondsLeft: sF,
        close: AF
      } = FF;
      const {
        t: uF
      } = (0, VF.F)(), iF = (0, qc.b)(), bF = (0, xc.h)(), [rF] = (0, KF.useState)((() => performance.now())), GF = (0, fc.k)(rF), [, kF, , QF, YF, zF, JF, tF, pF, fF] = cF;
      return (0, DF.jsx)(Tc.c, {
        close: AF,
        togglePointerLock: !1,
        closeOnPressBackground: !1,
        className: "BedwarsResultsScreen MatchResultsScreen",
        children: (0, DF.jsxs)("section", {
          className: oF()("BedwarsResults", "win" === kF ? "Won" : "Lost"),
          role: "dialog",
          "aria-modal": "true",
          "aria-labelledby": "bedwarsResultsTitle",
          children: [(0, DF.jsxs)("header", {
            id: "bedwarsResultsTitle",
            className: "BedwarsResultsTop",
            children: [(0, DF.jsx)(RF.h, {
              children: aF(uF, cF)
            }), "spectated" !== kF && "" !== QF && (0, DF.jsx)("div", {
              className: "BedwarsResultsWhy SmallTextBold",
              style: (0, eF.n)(QF),
              children: uF(`${LF}teamWins`, {
                team: (0, eF.m)(uF, QF)
              })
            })]
          }), (0, DF.jsxs)("div", {
            className: "BedwarsResultsMid",
            children: [zF && (0, DF.jsx)(lc, {
              mvp: zF
            }), "spectated" !== kF && (0, DF.jsxs)("div", {
              className: "BedwarsResultsYou",
              children: [(0, DF.jsx)(RF.l, {
                value: String(tF),
                label: uF(`${LF}finalKills`)
              }), (0, DF.jsx)(RF.l, {
                value: String(pF),
                label: uF(`${LF}bedsBroken`)
              }), (0, DF.jsx)(RF.l, {
                value: String(JF),
                label: uF(`${LF}kills`)
              })]
            }), YF.length > 0 && (0, DF.jsx)("ol", {
              className: "BedwarsResultsPlaces",
              children: YF.map((FF => (0, DF.jsx)(Hc, {
                entry: FF,
                mine: FF[0] === IF && "spectated" !== kF
              }, FF[0])))
            })]
          }), (0, DF.jsxs)("div", {
            className: "BedwarsResultsActions",
            children: [(0, DF.jsxs)(SF.J, {
              onClick: Cc.i,
              disabled: !GF,
              touchPressOn: "pointerup",
              children: [(0, DF.jsx)(BF.b, {
                name: "door-open"
              }), " ", uF(`${LF}leave`)]
            }), (0, DF.jsx)(SF.e, {
              onClick: AF,
              disabled: !GF,
              touchPressOn: "pointerup",
              children: uF("sessionBasedGame:stayInLobby")
            }), (0, DF.jsxs)(SF.m, {
              className: "BedwarsResultsPlayAgain",
              onClick: iF,
              disabled: !GF,
              padDefaultFocus: !0,
              touchPressOn: "pointerup",
              children: [(0, DF.jsx)(dc.b, {
                secondsLeft: sF,
                totalSeconds: Math.round(fF / 1e3),
                done: !1
              }), uF("respawnPage:playAgain")]
            })]
          }), null !== bF && (0, DF.jsx)(xc.f, {
            offer: bF
          })]
        })
      })
    }

    function lc(FF) {
      let {
        mvp: [cF, IF, KF, , , sF, AF]
      } = FF;
      const {
        t: uF
      } = (0, VF.F)(), iF = (0, RF.p)();
      return (0, DF.jsxs)("div", {
        className: "BedwarsResultsMvp",
        style: (0, eF.n)(KF),
        children: [(0, DF.jsx)("span", {
          className: "BedwarsResultsCrown",
          children: (0, DF.jsx)(BF.b, {
            name: "crown"
          })
        }), (0, DF.jsx)("div", {
          className: "BedwarsResultsMvpHead",
          children: (0, DF.jsx)(RF.e, {
            playerId: cF
          })
        }), (0, DF.jsx)("div", {
          className: "BedwarsResultsMvpLabel SmallTextBold",
          children: uF(`${LF}mvp`)
        }), (0, DF.jsx)("div", {
          className: "BedwarsResultsMvpName SmallTextBold",
          children: iF(IF)
        }), (0, DF.jsx)("div", {
          className: "BedwarsResultsMvpStats SmallTextBold",
          children: uF(`${LF}mvpStats`, {
            finalKills: String(sF),
            beds: String(AF)
          })
        })]
      })
    }

    function Hc(FF) {
      let {
        entry: [cF, IF],
        mine: KF
      } = FF;
      const {
        t: sF
      } = (0, VF.F)();
      return (0, DF.jsxs)("li", {
        className: oF()("BedwarsResultsPlace SmallTextBold", {
          Mine: KF
        }),
        style: (0, eF.n)(cF),
        children: [(0, DF.jsxs)("span", {
          className: "BedwarsResultsPlaceNumber",
          children: ["#", IF]
        }), (0, DF.jsx)(TF, {
          team: cF
        }), (0, DF.jsx)("span", {
          className: "BedwarsResultsPlaceTeam",
          children: (0, eF.m)(sF, cF)
        })]
      })
    }

    function Oc(FF) {
      var cF, IF;
      let {
        store: sF
      } = FF;
      const uF = "lobby" !== (null !== (cF = null === (IF = (0, MF.f)(sF, "hud").wire) || void 0 === IF ? void 0 : IF[0]) && void 0 !== cF ? cF : "lobby");
      return (0, pc.b)(uF), (0, KF.useEffect)((() => {
        const FF = (0, AF.X)((FF => (0, DF.jsx)(ec, {
            store: sF,
            state: FF
          })), {
            closesOnRespawn: !0
          }),
          cF = (0, AF.Q)(((FF, cF) => (0, DF.jsx)(Lc, {
            store: sF,
            actions: FF,
            showing: cF
          })));
        return () => {
          FF(), cF()
        }
      }), [sF]), (0, DF.jsx)(Xc, {
        store: sF
      })
    }

    function Uc(FF) {
      return (0, DF.jsxs)(DF.Fragment, {
        children: [(0, DF.jsx)(Rc, {
          ...FF
        }), (0, DF.jsx)(Oc, {
          ...FF
        }), (0, DF.jsx)(NF, {
          ...FF
        })]
      })
    }
    const hc = "BedwarsUi",
      mc = function(FF, cF, IF) {
        let bF;
        const oF = new mF;
        let rF = null,
          GF = null;
        return {
          plugins: {
            placeAgainstBeds: (0, uF.d)()
          },
          onCreate: FF => {
            bF = FF, document.body.classList.add(hc), GF = (0, iF.e)(bF), rF = (0, AF.Y)((0, KF.createElement)(Uc, {
              store: oF,
              votes: GF
            }), {
              content: (0, KF.createElement)(dF, {
                store: oF,
                variation: IF
              })
            })
          },
          onClose: () => {
            var FF, cF;
            document.body.classList.remove(hc), null === (FF = rF) || void 0 === FF || FF(), rF = null, null === (cF = GF) || void 0 === cF || cF.dispose(), GF = null
          },
          onReceivedMessageFromServer: (FF, cF) => {
            if (oF.OG(FF, cF), FF === sF) {
              var IF;
              const FF = oF.get("lobby").wire;
              null === (IF = GF) || void 0 === IF || IF.onCards("lobby" === FF[0] ? FF[7] : [])
            }
          },
          onPlayerAltAction: (FF, cF, IF, KF, sF, AF) => {
            ((FF, cF) => {
              if (!cF || "Mesh" !== bF.getEntityType(cF)) return;
              const IF = bF.getEntityName(cF);
              "Upgrades" === IF ? bF.openShop(FF, !1, "Upgrades") : "Items" === IF && bF.openShop(FF, !1, "Recommended")
            })(FF, AF)
          }
        }
      }
  },
  36513: (FF, cF, IF) => {
    IF.d(cF, {
      B: () => bF,
      F: () => rF,
      J: () => JF,
      c: () => AF,
      g: () => sF,
      j: () => iF,
      l: () => GF,
      m: () => oF,
      n: () => uF,
      o: () => YF,
      r: () => zF,
      v: () => SF,
      z: () => kF
    });
    var KF = IF(450);
    const sF = "bedwarsHud:",
      AF = ["Coal", "Iron Bar", "Diamond", "Moonstone"];

    function uF(FF) {
      if ("" !== FF) return {
        "--team": (0, KF.db)(FF),
        "--teamText": (0, KF.fb)(FF)
      }
    }

    function iF(FF) {
      return `${(0,KF.$)(FF)} Bed`
    }

    function bF(FF) {
      const cF = /^_?(\w+) Bed$/.exec(FF);
      return cF ? (0, KF.Q)(cF[1]) : null
    }

    function oF(FF, cF) {
      return FF(`${sF}team_${cF}`)
    }

    function rF(FF, cF) {
      return [...FF.filter((FF => {
        let [IF] = FF;
        return IF === cF
      })), ...FF.filter((FF => {
        let [IF] = FF;
        return IF !== cF
      }))]
    }

    function GF(FF, cF) {
      return FF(`${sF}phase_${cF}`)
    }

    function kF(FF) {
      switch (FF) {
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
    const QF = new Set(["armour", "damage", "generator"]);

    function YF(FF, cF, IF) {
      return QF.has(cF) ? FF(`${sF}upgrade_${cF}`, {
        level: (0, KF.R)(IF)
      }) : FF("alarm" === cF && IF >= 2 ? `${sF}upgrade_recallAlarm` : `${sF}upgrade_${cF}`)
    }

    function zF(FF) {
      return FF.chest ? null : AF.map((cF => {
        let IF = 0;
        for (const sF of FF.player) {
          var KF;
          if ((null === sF || void 0 === sF ? void 0 : sF.name) === cF) IF += null !== (KF = sF.amount) && void 0 !== KF ? KF : 1
        }
        return IF
      })).join(",")
    }

    function BF(FF) {
      return FF.split(",").map(Number)
    }

    function JF(FF, cF) {
      const IF = null === cF ? void 0 : BF(cF);
      return Object.fromEntries(AF.map(((cF, KF) => {
        var sF;
        const AF = FF[cF],
          uF = null !== (sF = null === AF || void 0 === AF ? void 0 : AF.amount) && void 0 !== sF ? sF : 0,
          iF = null === AF || void 0 === AF ? void 0 : AF.inventoryAmount;
        return [cF, IF && void 0 !== iF ? Math.max(0, uF + IF[KF] - iF) : uF]
      })))
    }

    function SF(FF, cF) {
      const IF = BF(cF);
      return AF.every(((cF, KF) => {
        var sF;
        return (null === (sF = FF[cF]) || void 0 === sF ? void 0 : sF.inventoryAmount) === IF[KF]
      }))
    }
  },
  41011: (FF, cF, IF) => {
    IF.d(cF, {
      d: () => iF
    });
    var KF = IF(450),
      sF = IF(39930),
      AF = IF(5801);
    const uF = ["Leaf Bed", "_Leaf Bed Head", ...KF.Zc.flatMap((FF => [`${FF} Bed`, `_${FF} Bed Head`, `${FF} Strongbed`, `_${FF} Strongbed Head`]))];

    function iF() {
      let FF;
      return {
        onCreate(cF) {
          FF = cF
        },
        altVetoBlocks: uF,
        onPlayerAttemptAltAction(cF, IF, KF, uF, iF, bF) {
          var oF;
          if ((0, sF.b)(FF.getMetaInfo(iF).rootName) && !FF.isEntityInteractable(bF) && (0, AF.d)(null === (oF = FF.nsF(cF)) || void 0 === oF ? void 0 : oF.typeObj.type)) return "preventAction"
        }
      }
    }
  },
  42344: (FF, cF, IF) => {
    IF.d(cF, {
      b: () => iF
    });
    var KF = IF(1294),
      sF = IF.n(KF),
      AF = IF(39651),
      uF = IF(1490);

    function iF(FF) {
      let {
        place: cF,
        hidden: IF = !1,
        children: KF
      } = FF;
      return "OverHotbar" !== cF ? (0, uF.jsx)("div", {
        className: sF()("ClientGameCentreSlot", cF, {
          Hidden: IF
        }),
        children: KF
      }) : (0, uF.jsx)(AF.i, {
        children: (0, uF.jsx)("div", {
          className: "ClientGameOverHotbar",
          children: (0, uF.jsx)("div", {
            className: "ClientGameCentreSlot OverHotbar",
            children: KF
          })
        })
      })
    }
  },
  42328: (FF, cF, IF) => {
    IF.d(cF, {
      c: () => uF
    });
    var KF = IF(2361),
      sF = IF(42313),
      AF = IF(1490);

    function uF(FF) {
      let {
        status: cF,
        cards: IF
      } = FF;
      const uF = (0, KF.h)("localPlayerAlive");
      return (0, sF.n)() ? null : (0, AF.jsxs)(AF.Fragment, {
        children: [cF, uF && IF]
      })
    }
  },
  42330: (FF, cF, IF) => {
    IF.d(cF, {
      c: () => zF,
      g: () => JF,
      j: () => QF,
      n: () => BF
    });
    var KF = IF(83),
      sF = IF(1294),
      AF = IF.n(sF),
      uF = IF(1625),
      iF = IF(36654),
      bF = IF(39684),
      oF = IF(26),
      rF = IF(1393),
      GF = IF(1490);
    const kF = 10;

    function QF(FF) {
      let {
        waiting: cF,
        startsAt: IF,
        children: sF
      } = FF;
      const [AF, uF] = (0, KF.useState)(null), [bF, oF] = (0, KF.useState)(null), {
        top: rF
      } = (0, iF.r)(AF, bF);
      return (0, GF.jsx)("div", {
        ref: oF,
        className: "LobbyStatusContainer",
        style: null === rF ? void 0 : {
          top: rF
        },
        children: (0, GF.jsxs)("div", {
          ref: uF,
          className: "LobbyStatus",
          children: [(0, GF.jsx)(YF, {
            waiting: cF,
            startsAt: IF
          }), void 0 !== sF && (0, GF.jsx)("div", {
            className: "LobbyStatusRow",
            children: sF
          })]
        })
      })
    }

    function YF(FF) {
      let {
        waiting: cF,
        startsAt: IF
      } = FF;
      const {
        t: KF
      } = (0, rF.F)(), sF = (0, bF.f)(cF ? 0 : IF);
      return (0, GF.jsxs)("div", {
        className: "LobbyCountdown",
        children: [cF && (0, GF.jsx)("span", {
          className: "LobbyCountdownLabel",
          children: KF("clientGameLobby:waiting")
        }), !cF && (0, GF.jsxs)(GF.Fragment, {
          children: [(0, GF.jsx)("span", {
            className: "LobbyCountdownLabel",
            children: KF("clientGameLobby:startingIn")
          }), (0, GF.jsx)("span", {
            className: AF()("LobbyCountdownTime", {
              Soon: sF < kF
            }),
            children: (0, bF.d)(sF)
          })]
        })]
      })
    }

    function zF(FF) {
      let {
        count: cF,
        cap: IF,
        mine: KF,
        style: sF,
        label: uF,
        className: iF,
        title: bF
      } = FF;
      const {
        t: oF
      } = (0, rF.F)();
      return (0, GF.jsxs)("span", {
        className: AF()("LobbyPad", iF, {
          Mine: KF,
          Full: cF >= IF
        }),
        style: sF,
        title: bF,
        children: [uF, (0, GF.jsx)("span", {
          className: "LobbyPadCount",
          children: oF("clientGameLobby:teamCount", {
            count: cF,
            cap: IF
          })
        })]
      })
    }

    function BF(FF) {
      let {
        onPad: cF
      } = FF;
      const {
        t: IF
      } = (0, rF.F)(), {
        isTouchScreen: KF
      } = (0, oF.n)(["isTouchScreen"]);
      return (0, GF.jsx)("span", {
        className: "LobbyTeamHint",
        children: IF(KF ? "clientGameLobby:teamHintTouch" : cF ? "clientGameLobby:teamHintSwitch" : "clientGameLobby:teamHintPick")
      })
    }

    function JF(FF) {
      let {
        count: cF,
        max: IF
      } = FF;
      const {
        t: KF
      } = (0, rF.F)();
      return (0, GF.jsxs)("span", {
        className: "LobbyPlayers",
        children: [(0, GF.jsx)(uF.b, {
          name: "user-group"
        }), KF("clientGameLobby:players", {
          count: cF,
          max: IF
        })]
      })
    }
  },
  42293: (FF, cF, IF) => {
    IF.d(cF, {
      c: () => uF,
      e: () => bF
    });
    var KF = IF(42300),
      sF = IF(41499),
      AF = IF(34);
    const uF = "clientGame:mapVote";
    class iF {
      constructor(FF, cF) {
        this.YG = FF, this.api = cF, this.view = {
          hidden: !1,
          pending: null
        }, this.unsent = !1, this.spacingTimer = null, this.cardsKey = "", this.pendingTimer = null, this.vote = FF => {
          this.unsent = !0, this.set({
            hidden: !0,
            pending: FF
          }), this.flush()
        }, this.setHidden = FF => {
          this.set({
            ...this.view,
            hidden: FF
          })
        }
      }
      getView() {
        return this.view
      }
      onCards(FF) {
        const cF = FF.map((FF => FF[0])).join("\n");
        if (cF !== this.cardsKey) return this.cardsKey = cF, this.unsent = !1, void this.set({
          hidden: !1,
          pending: null
        });
        const IF = this.view.pending;
        if (null === IF) return;
        const KF = FF.find((FF => FF[0] === IF));
        (!KF || KF[6] && !this.unsent) && (this.unsent = !1, this.set({
          ...this.view,
          pending: null
        }))
      }
      dispose() {
        this.clearPendingTimer(), null !== this.spacingTimer && (clearTimeout(this.spacingTimer), this.spacingTimer = null)
      }
      flush() {
        const FF = this.view.pending;
        this.unsent && null !== FF && null === this.spacingTimer && (this.unsent = !1, this.api.sendMessageToServer(KF.d, {
          lobbyMapKey: FF
        }), this.spacingTimer = setTimeout((() => {
          this.spacingTimer = null, this.flush()
        }), 1e3), this.clearPendingTimer(), this.pendingTimer = setTimeout((() => {
          this.pendingTimer = null, this.unsent || this.view.pending !== FF || this.set({
            ...this.view,
            pending: null
          })
        }), sF.c))
      }
      clearPendingTimer() {
        null !== this.pendingTimer && (clearTimeout(this.pendingTimer), this.pendingTimer = null)
      }
      set(FF) {
        this.view = FF, this.YG(FF)
      }
    }

    function bF(FF) {
      return new iF((FF => {
        AF.k.YG(uF, FF, !0)
      }), FF)
    }
  },
  42334: (FF, cF, IF) => {
    IF.d(cF, {
      b: () => hF
    });
    var KF = IF(83),
      sF = IF(1294),
      AF = IF.n(sF),
      uF = IF(42300),
      iF = IF(39651),
      bF = IF(1625),
      oF = IF(36460),
      rF = IF(2381),
      GF = IF(2373),
      kF = IF(6604),
      QF = IF(3675),
      YF = IF(2257),
      zF = IF(5869),
      BF = IF(4061),
      JF = IF(1710),
      SF = IF(1496),
      VF = IF(1509),
      tF = IF(26),
      RF = IF(2361),
      pF = IF(1393),
      fF = IF(1740),
      MF = IF(42293),
      eF = IF(3874),
      DF = IF(2454),
      LF = IF(5187),
      CF = IF(1307),
      xF = IF(34);
    const aF = 4,
      qF = 1e3,
      PF = [".LobbyStatus"],
      TF = [...PF, ".ChatIconWrapper", ".ChatInputWrapper"],
      dF = [...TF, ".InGameUi .TopRightIcons", ".InGameUi .TopRightElementsRight"],
      XF = [".BottomMiddleElements > *", "#clientGameHud-bottom > *", ".MiddleTextBottom .MiddleText", ".ControlsTutorialDiv"],
      yF = [...XF, ".HotBarContainer.Touch .TouchInventoryKey"];
    var lF = IF(1490);
    const HF = "mapVoteStrip",
      OF = 8;

    function UF() {
      const FF = (0, SF.p)();
      return 1 === FF.length && FF[0] === HF && ((0, SF.r)(HF), !0)
    }

    function hF(FF) {
      var cF, IF, sF, kF, QF;
      let {
        maps: SF,
        myVoteWeight: RF,
        votes: OF,
        imageDir: hF,
        mutationLabel: nF,
        className: ZF
      } = FF;
      const {
        t: jF
      } = (0, pF.F)(), NF = RF > 1, wF = (0, rF.e)(), EF = !NF && wF, [gF, WF] = (0, KF.useState)(null), vF = (0, JF.g)(MF.c, OF.getView()), {
        isTouchScreen: Fc,
        openInGameMenuName: cc,
        openEverythingMenuName: Ic,
        loadingOverlayVisible: Kc
      } = (0, tF.n)(["isTouchScreen", "openInGameMenuName", "openEverythingMenuName", "loadingOverlayVisible"]), sc = function(FF, cF) {
        const [IF, sF] = (0, KF.useState)(null);
        return (0, KF.useLayoutEffect)((() => {
          if (!FF) return;
          const IF = () => {
            const IF = FF.getBoundingClientRect(),
              KF = FF => [...document.querySelectorAll(FF.join(","))].flatMap((FF => {
                const cF = FF.getBoundingClientRect(),
                  KF = (cF.left + cF.right) / 2,
                  sF = (0, DF.c)(FF) && !FF.closest(".HudPreviewStage");
                return cF.width > 0 && cF.height > 0 && KF > IF.left && KF < IF.right && sF ? [cF] : []
              })),
              AF = cF && matchMedia("(orientation: portrait)").matches,
              uF = cF && ((0, CF.h)(window.innerWidth, window.innerHeight) || matchMedia(CF.c).matches);
            let iF = AF ? TF : PF;
            uF && (iF = dF);
            let bF = 0;
            for (const FF of KF(iF)) bF = Math.max(bF, FF.bottom);
            let oF = AF && !uF ? window.innerHeight / 2 : window.innerHeight;
            for (const FF of KF(uF ? XF : yF)) oF = Math.min(oF, FF.top);
            const rF = {
              top: bF + aF,
              bottom: Math.max(bF + aF, oF - aF)
            };
            sF((FF => (null === FF || void 0 === FF ? void 0 : FF.top) === rF.top && FF.bottom === rF.bottom ? FF : rF))
          };
          let KF = 0;
          const AF = () => {
            cancelAnimationFrame(KF), KF = requestAnimationFrame(IF)
          };
          IF();
          const uF = setInterval(IF, qF);
          window.addEventListener("resize", AF);
          const iF = [(0, xF.o)(eF.e, AF), (0, xF.o)(LF.b, AF)];
          return () => {
            clearInterval(uF), cancelAnimationFrame(KF), window.removeEventListener("resize", AF);
            for (const FF of iF) FF()
          }
        }), [FF, cF]), IF
      }(gF, Fc), Ac = null !== cc || null !== Ic, uc = (0, BF.d)(), ic = !Fc && !vF.hidden && !Ac && !uc;
      (0, zF.e)(!0, ic, HF, !0);
      const bc = ic && !Kc;
      (0, KF.useEffect)((() => {
        if (!bc) return;
        const FF = FF => {
          var cF;
          FF.isTrusted && "mouse" === FF.pointerType && FF.target === (null === (cF = (0, VF.U)().gameRender()) || void 0 === cF ? void 0 : cF.canvas) && UF() && OF.setHidden(!0)
        };
        return window.addEventListener("pointerdown", FF, {
          capture: !0
        }), () => {
          window.removeEventListener("pointerdown", FF, {
            capture: !0
          })
        }
      }), [bc, OF]);
      const oc = EF && !Kc;
      (0, KF.useEffect)((() => {
        oc && (0, GF.e)()
      }), [oc]);
      const rc = null !== (cF = null !== (IF = vF.pending) && void 0 !== IF ? IF : null === (sF = SF.find((FF => FF[6]))) || void 0 === sF ? void 0 : sF[0]) && void 0 !== cF ? cF : null,
        Gc = null !== (kF = null === (QF = SF.find((FF => FF[0] === rc))) || void 0 === QF ? void 0 : QF[1]) && void 0 !== kF ? kF : null;
      return Kc ? null : vF.hidden ? (0, lF.jsx)(iF.i, {
        children: (0, lF.jsxs)("button", {
          type: "button",
          className: "MapVoteChip",
          "data-over-keys": "",
          ...(0, fF.h)((() => {
            OF.setHidden(!1)
          }), "pointerup"),
          children: [(0, lF.jsx)("span", {
            className: "MapVoteChipLabel",
            children: jF("clientGameLobby:mapVote")
          }), (0, lF.jsx)("span", {
            className: "MapVoteChipVote",
            children: null !== Gc && void 0 !== Gc ? Gc : jF("clientGameLobby:notVoted")
          }), !Fc && (0, lF.jsxs)("span", {
            className: "MapVoteChipShop",
            children: [jF("clientGameLobby:voteInShop"), (0, lF.jsx)(YF.d, {
              noaAction: "OpenShop",
              padHidesKey: !0
            })]
          }), (0, lF.jsx)(bF.b, {
            name: "angle-up"
          })]
        })
      }) : (0, lF.jsx)("div", {
        className: AF()("MapVoteOverlay", {
          Touch: Fc
        }),
        style: null === sc ? void 0 : {
          top: sc.top,
          height: sc.bottom - sc.top
        },
        children: (0, lF.jsxs)("div", {
          ref: WF,
          className: AF()("MapVoteStrip", ZF, {
            Touch: Fc
          }),
          children: [(0, lF.jsxs)("div", {
            className: "MapVoteHeader",
            children: [(0, lF.jsx)("span", {
              className: "MapVoteTitle",
              children: jF("clientGameLobby:voteTitle")
            }), (0, lF.jsx)("span", {
              className: "MapVoteHint",
              children: jF("clientGameLobby:voteHint")
            }), (0, lF.jsxs)("button", {
              type: "button",
              className: "MapVoteHide",
              ...(0, fF.h)((() => {
                OF.setHidden(!0)
              }), "pointerup"),
              children: [jF("clientGameLobby:hide"), (0, lF.jsx)(bF.b, {
                name: "angle-down"
              })]
            })]
          }), NF && (0, lF.jsx)("div", {
            className: "MapVoteHyperLine",
            children: jF("hyperMapVote:yourVoteCounts")
          }), (0, lF.jsxs)("div", {
            className: "MapVoteCards",
            style: {
              "--map-cards": SF.length
            },
            children: [SF.map(((FF, cF) => (0, lF.jsx)(mF, {
              map: FF,
              chance: (0, uF.e)(SF, cF),
              mine: rc === FF[0],
              onVote: FF => {
                OF.vote(FF), UF()
              },
              showHeads: !Fc,
              imageDir: hF,
              mutationLabel: nF(FF[3])
            }, FF[0]))), EF && (0, lF.jsx)(oF.d, {
              title: jF("hyperMapVote:popupTitle"),
              buttonText: jF("homePage:getHyperRank"),
              analyticsClick: {
                id: "map_vote.get_hyper",
                value: "strip"
              },
              touchPressOn: "pointerup",
              onClick: () => {
                (0, GF.d)()
              }
            })]
          })]
        })
      })
    }

    function mF(FF) {
      let {
        map: cF,
        chance: IF,
        mine: sF,
        onVote: uF,
        showHeads: iF,
        imageDir: oF,
        mutationLabel: rF
      } = FF;
      const {
        t: GF
      } = (0, pF.F)(), [QF, YF, zF, , BF, , , JF, SF] = cF, [VF, tF] = (0, KF.useState)(!1);
      return (0, lF.jsxs)("button", {
        type: "button",
        className: AF()("MapVoteCard", {
          Mine: sF
        }),
        "aria-pressed": sF,
        ...(0, fF.h)((() => {
          sF || uF(QF)
        }), "pointerup"),
        children: [(0, lF.jsxs)("div", {
          className: "MapVoteCardImage",
          children: [null !== SF && (0, lF.jsx)(kF.e, {
            game: {
              schematicId: SF
            }
          }), null === SF && !VF && (0, lF.jsx)("img", {
            alt: "",
            src: `/textures/games/${oF}/${zF}`,
            onError: () => {
              tF(!0)
            }
          }), BF && (0, lF.jsx)("span", {
            className: "MapVoteCardNew",
            children: GF("clientGameLobby:new")
          }), null !== rF && (0, lF.jsx)("span", {
            className: "MapVoteCardMutation",
            children: rF
          }), !sF && (0, lF.jsx)("span", {
            className: "MapVoteCardVoteLabel",
            children: GF("clientGameLobby:vote")
          }), sF && (0, lF.jsx)("span", {
            className: "MapVoteCardCheck",
            children: (0, lF.jsx)(bF.b, {
              name: "check"
            })
          })]
        }), (0, lF.jsxs)("div", {
          className: "MapVoteCardInfo",
          children: [(0, lF.jsx)("span", {
            className: "MapVoteCardName",
            children: YF
          }), (0, lF.jsxs)("span", {
            className: "MapVoteCardVotes",
            children: [JF.length, (0, lF.jsx)(bF.b, {
              name: "user"
            })]
          })]
        }), (0, lF.jsx)("div", {
          className: "MapVoteCardBar",
          children: (0, lF.jsx)("i", {
            style: {
              width: `${IF}%`
            }
          })
        }), (0, lF.jsxs)("div", {
          className: "MapVoteCardFooter",
          children: [iF && (0, lF.jsx)(nF, {
            voters: JF
          }), (0, lF.jsx)("span", {
            className: "MapVoteCardChance",
            children: GF("clientGameLobby:chance", {
              percent: IF
            })
          })]
        })]
      })
    }

    function nF(FF) {
      let {
        voters: cF
      } = FF;
      const IF = (0, RF.h)("players");
      return (0, lF.jsx)("span", {
        className: "MapVoteCardHeads",
        children: cF.slice(0, OF).map((FF => {
          var cF;
          const KF = null === (cF = IF.byId[FF]) || void 0 === cF ? void 0 : cF.cosmetics;
          return KF && (0, lF.jsx)(QF.b, {
            cosmetics: KF
          }, FF)
        }))
      })
    }
  },
  42307: (FF, cF, IF) => {
    IF.d(cF, {
      g: () => kF,
      c: () => YF,
      d: () => QF
    });
    var KF = IF(1294),
      sF = IF.n(KF),
      AF = IF(1625),
      uF = IF(1714),
      iF = IF(5858),
      bF = IF(6609),
      oF = IF(3793),
      rF = IF(42313),
      GF = IF(1490);

    function kF(FF) {
      let {
        titleId: cF,
        title: IF,
        meta: KF,
        leading: bF,
        className: rF,
        children: kF,
        footer: QF
      } = FF;
      return (0, GF.jsx)(iF.c, {
        close: oF.p,
        togglePointerLock: !1,
        className: "MatchBoardOverlay",
        children: (0, GF.jsxs)("section", {
          className: sF()("MatchBoard", rF),
          role: "dialog",
          "aria-modal": "true",
          "aria-labelledby": cF,
          children: [(0, GF.jsxs)("header", {
            className: "MatchBoardHeader",
            children: [bF, (0, GF.jsxs)("h2", {
              id: cF,
              className: "SmallTextBold",
              children: [(0, GF.jsx)(AF.b, {
                name: "list"
              }), IF]
            }), (0, GF.jsx)("div", {
              className: "MatchBoardMeta SmallTextBold",
              children: KF
            }), (0, GF.jsx)(uF.j, {
              className: "MatchBoardClose",
              onClick: oF.p
            })]
          }), (0, GF.jsx)("div", {
            className: "MatchBoardColumns",
            children: kF
          }), QF && (0, GF.jsx)("footer", {
            className: "MatchBoardFooter SmallTextBold",
            children: QF
          })]
        })
      })
    }

    function QF(FF) {
      let {
        columns: cF,
        teamStyle: IF,
        rows: KF,
        getRowKey: AF,
        renderRow: uF,
        className: iF
      } = FF;
      return (0, GF.jsx)("div", {
        className: sF()("MatchBoardColumn", iF),
        style: IF,
        children: (0, GF.jsx)(bF.c, {
          className: sF()("MatchBoardTable", {
            Team: void 0 !== IF
          }),
          columns: cF,
          rows: KF,
          getRowKey: AF,
          renderRow: uF
        })
      })
    }

    function YF(FF) {
      let {
        playerId: cF,
        name: IF,
        mine: KF,
        dead: AF,
        values: uF,
        lead: iF,
        note: bF,
        style: oF
      } = FF;
      return (0, GF.jsxs)("tr", {
        className: sF()({
          Mine: KF,
          Dead: AF
        }),
        style: oF,
        children: [(0, GF.jsx)("td", {
          children: (0, GF.jsxs)("span", {
            className: "MatchBoardName",
            children: [iF, (0, GF.jsx)(rF.e, {
              playerId: cF
            }), (0, GF.jsx)("span", {
              className: "MatchBoardNameText",
              children: IF
            }), bF && (0, GF.jsx)("small", {
              className: "MatchBoardNote",
              children: bF
            })]
          })
        }), uF.map(((FF, cF) => (0, GF.jsx)("td", {
          children: FF
        }, cF)))]
      })
    }
  },
  42377: (FF, cF, IF) => {
    IF.d(cF, {
      b: () => oF
    });
    var KF = IF(1294),
      sF = IF.n(KF),
      AF = IF(1625),
      uF = IF(1490);
    const iF = 19,
      bF = 2 * Math.PI * iF;

    function oF(FF) {
      let {
        secondsLeft: cF,
        totalSeconds: IF,
        done: KF,
        className: oF
      } = FF;
      const rF = IF > 0 ? Math.min(1, cF / IF) : 0;
      return (0, uF.jsxs)("div", {
        className: sF()("MatchCountdownRing", oF),
        children: [(0, uF.jsxs)("svg", {
          viewBox: "0 0 44 44",
          children: [(0, uF.jsx)("circle", {
            className: "MatchCountdownRingTrack",
            cx: "22",
            cy: "22",
            r: iF
          }), (0, uF.jsx)("circle", {
            className: "MatchCountdownRingFill",
            cx: "22",
            cy: "22",
            r: iF,
            strokeDasharray: bF,
            strokeDashoffset: bF * (1 - (KF ? 0 : rF))
          })]
        }), (0, uF.jsxs)("b", {
          className: "FullyFancyText",
          children: [KF && (0, uF.jsx)(AF.b, {
            name: "check"
          }), !KF && cF]
        })]
      })
    }
  },
  42372: (FF, cF, IF) => {
    IF.d(cF, {
      b: () => iF
    });
    var KF = IF(1625),
      sF = IF(42377),
      AF = IF(42313),
      uF = IF(1490);

    function iF(FF) {
      let {
        killerId: cF,
        eyebrow: IF,
        title: iF,
        detail: bF,
        state: oF
      } = FF;
      return (0, uF.jsxs)("div", {
        className: "MatchDeathKiller",
        children: [null !== cF && (0, uF.jsx)("div", {
          className: "MatchDeathHead",
          children: (0, uF.jsx)(AF.e, {
            playerId: cF
          })
        }), null === cF && (0, uF.jsx)("div", {
          className: "MatchDeathHead MatchDeathSkull",
          children: (0, uF.jsx)(KF.b, {
            name: "skull"
          })
        }), (0, uF.jsxs)("div", {
          className: "MatchDeathWho",
          children: [IF && (0, uF.jsx)("div", {
            className: "MatchDeathEyebrow SmallTextBold",
            children: IF
          }), (0, uF.jsx)("div", {
            className: "MatchDeathName FullyFancyText",
            children: iF
          }), bF && (0, uF.jsx)("div", {
            className: "MatchDeathDetail SmallTextBold",
            children: bF
          })]
        }), (0, uF.jsx)(sF.b, {
          secondsLeft: oF.secondsLeft,
          totalSeconds: oF.totalSeconds,
          done: oF.alive || oF.secondsLeft <= 0
        })]
      })
    }
  },
  42313: (FF, cF, IF) => {
    IF.d(cF, {
      e: () => GF,
      h: () => zF,
      l: () => YF,
      m: () => kF,
      n: () => QF,
      p: () => rF
    });
    var KF = IF(83),
      sF = IF(1294),
      AF = IF.n(sF),
      uF = IF(2361),
      iF = IF(3675),
      bF = IF(1460),
      oF = IF(1490);

    function rF() {
      const FF = (0, uF.h)("hiddenPlayerNames");
      return (0, KF.useCallback)((cF => "" === cF ? "" : (0, bF.g)(cF, FF)), [FF])
    }

    function GF(FF) {
      var cF;
      let {
        playerId: IF
      } = FF;
      const KF = null === (cF = (0, uF.h)("players").byId[IF]) || void 0 === cF ? void 0 : cF.cosmetics;
      return (0, oF.jsx)(iF.b, {
        cosmetics: null !== KF && void 0 !== KF ? KF : {}
      })
    }

    function kF() {
      return (0, uF.d)("players", (FF => FF.localId))
    }

    function QF() {
      return (0, uF.d)("connectedGame", (FF => FF.replay))
    }

    function YF(FF) {
      let {
        icon: cF,
        value: IF,
        label: KF,
        gold: sF = !1
      } = FF;
      return (0, oF.jsxs)("div", {
        className: "MatchStat",
        children: [(0, oF.jsxs)("b", {
          className: AF()("FullyFancyText", {
            Gold: sF
          }),
          children: [cF, IF]
        }), (0, oF.jsx)("span", {
          className: "SmallTextBold",
          children: KF
        })]
      })
    }

    function zF(FF) {
      let {
        children: cF
      } = FF;
      return (0, oF.jsx)("div", {
        className: "MatchResultsTitle FullyFancyText",
        children: cF
      })
    }
  },
  42363: (FF, cF, IF) => {
    IF.d(cF, {
      b: () => AF
    });
    var KF = IF(83),
      sF = IF(3793);

    function AF(FF) {
      (0, KF.useEffect)((() => {
        if (!FF) return;
        const cF = (0, sF.S)(sF.N);
        return () => {
          cF(), (0, sF.m)()
        }
      }), [FF])
    }
  },
  42356: (FF, cF, IF) => {
    IF.d(cF, {
      d: () => AF,
      h: () => uF
    });
    var KF = IF(83);
    const sF = 3e3;

    function AF(FF, cF) {
      return FF >= cF - sF
    }

    function uF(FF, cF) {
      var IF;
      const sF = (0, KF.useRef)(performance.now()),
        uF = (0, KF.useRef)(cF);
      !cF && uF.current && (sF.current = performance.now()), uF.current = cF;
      const iF = (0, KF.useRef)(null);
      return FF && AF(FF.at, sF.current) && (iF.current = {
        diedAt: sF.current,
        wire: FF.wire
      }), (null === (IF = iF.current) || void 0 === IF ? void 0 : IF.diedAt) === sF.current ? iF.current.wire : null
    }
  },
  42339: (FF, cF, IF) => {
    IF.d(cF, {
      c: () => bF
    });
    var KF = IF(83),
      sF = IF(36654),
      AF = IF(2029);
    const uF = "--clientGameKillfeedOffset",
      iF = .3;

    function bF(FF, cF) {
      (0, KF.useLayoutEffect)((() => {
        if (!FF || null === cF) return;
        let IF = null;
        const KF = FF => {
            IF = FF, null === FF ? document.body.style.removeProperty(uF) : document.body.style.setProperty(uF, `${FF}px`)
          },
          bF = () => {
            var cF;
            const uF = document.querySelector(".InGameUi .Killfeed");
            if (!uF) return void KF(null);
            const bF = iF * (0, AF.getRemInPx)(),
              oF = uF.getBoundingClientRect().top - (null !== (cF = IF) && void 0 !== cF ? cF : bF);
            KF(Math.max(Math.ceil(bF), Math.ceil(FF.getBoundingClientRect().bottom + sF.e - oF)))
          },
          oF = new ResizeObserver(bF);
        oF.observe(FF);
        const rF = document.querySelector(`.InGameUi .${sF.l}`);
        return rF && oF.observe(rF), bF(), window.addEventListener("resize", bF), () => {
          oF.disconnect(), window.removeEventListener("resize", bF), KF(null)
        }
      }), [FF, cF])
    }
  },
  42351: (FF, cF, IF) => {
    IF.d(cF, {
      b: () => sF
    });
    var KF = IF(83);

    function sF(FF) {
      const [cF, IF] = (0, KF.useReducer)((FF => FF + 1), 0);
      (0, KF.useEffect)((() => {
        const cF = FF - performance.now();
        if (0 === FF || cF <= 0) return;
        const KF = window.setTimeout(IF, Math.ceil(cF));
        return () => {
          window.clearTimeout(KF)
        }
      }), [FF, cF])
    }
  },
  42300: (FF, cF, IF) => {
    IF.d(cF, {
      d: () => KF,
      e: () => sF
    });
    const KF = "lobbyMapVote";

    function sF(FF, cF) {
      const IF = FF.reduce(((FF, cF) => FF + cF[5]), 0);
      return 0 === IF ? 0 === FF.length ? 0 : Math.round(100 / FF.length) : Math.round(FF[cF][5] / IF * 100)
    }
  }
};
Object.freeze(modules);
for (const FF in modules) Object.freeze(modules[FF]);