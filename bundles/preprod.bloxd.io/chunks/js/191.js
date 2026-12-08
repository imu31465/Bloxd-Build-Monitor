export const id = 191;
export const ids = [191];
export const modules = {
  37115: (PP, JP, RP) => {
    RP.d(JP, {
      d: () => gP
    });
    var AP = RP(1337),
      fP = RP.n(AP),
      sP = RP(1826),
      SP = RP(1817),
      GP = RP(2563),
      lP = RP(2359),
      wP = RP(1536);

    function IP(PP) {
      return Array.isArray(PP) ? PP.map((PP => "object" === typeof PP && "style" in PP && PP.style ? {
        ...PP,
        style: {
          ...PP.style,
          colour: void 0,
          color: void 0
        }
      } : PP)) : PP
    }

    function gP(PP) {
      var JP, RP;
      let {
        title: AP,
        buttonText: gP,
        onClick: jP,
        analyticsClick: vP,
        touchPressOn: yP,
        compact: zP = !1
      } = PP;
      return (0, wP.jsxs)("div", {
        className: fP()("ShopHyperOffer", {
          Compact: zP
        }),
        "data-pad-focusable": !0,
        ...(0, sP.getAnalyticsClickAttributes)(vP),
        ...yP ? (0, SP.f)(jP, yP) : {
          onClick: jP
        },
        children: [(0, wP.jsx)(GP.d, {
          className: "ShopHyperOfferLogo"
        }), (0, wP.jsx)("div", {
          className: "ShopHyperOfferTitle",
          children: (0, wP.jsx)(lP.d, {
            text: null !== (JP = IP(AP)) && void 0 !== JP ? JP : ""
          })
        }), !zP && void 0 !== gP && (0, wP.jsx)("div", {
          className: "ShopHyperOfferButton",
          children: (0, wP.jsx)(lP.d, {
            text: null !== (RP = IP(gP)) && void 0 !== RP ? RP : ""
          })
        })]
      })
    }
  },
  11192: (PP, JP, RP) => {
    RP.d(JP, {
      e: () => lP
    });
    var AP = RP(16),
      fP = RP(2769),
      sP = RP(1658),
      SP = RP(1725),
      GP = RP(5834);
    const lP = async () => {
      if ((0, SP.m)()) {
        if (!0 !== await sP.NotificationProvider.showPromptPopup({
            title: "controller:menusLeaveGameTitle",
            confirmText: "controller:menusLeaveGameLeave",
            cancelText: "controller:menusLeaveGameStay",
            destructive: !0
          }).getResult() || "inGame" !== AP.e.get("gameState")) return
      }
      const PP = await (0, GP.e)();
      "stay" !== PP && "inGame" === AP.e.get("gameState") && ("save" === PP && (0, GP.j)(), (0, fP.d)())
    }
  },
  43360: (PP, JP, RP) => {
    RP.d(JP, {
      b: () => fP
    });
    const AP = 1e3;

    function fP(PP, JP) {
      const RP = performance.now() + PP;
      return 0 !== JP && Math.abs(RP - JP) < AP ? JP : RP
    }
  },
  43353: (PP, JP, RP) => {
    RP.d(JP, {
      c: () => sP,
      e: () => SP
    });
    var AP = RP(23),
      fP = RP(1729);
    class sP {
      constructor(PP, JP) {
        this.sliceEvent = PP, this.slices = JP, this.seq = 0
      }
      get(PP) {
        return this.slices[PP]
      }
      set(PP, JP) {
        this.slices[PP] = JP, AP.m.lg(this.sliceEvent(PP), JP, !0)
      }
      entry(PP) {
        return {
          seq: ++this.seq,
          at: performance.now(),
          wire: PP
        }
      }
    }

    function SP(PP, JP) {
      return (0, fP.e)(PP.sliceEvent(JP), (() => PP.get(JP)))
    }
  },
  43332: (PP, JP, RP) => {
    RP.r(JP), RP.d(JP, {
      default: () => BJ
    });
    var AP = RP(71);
    const fP = "bedwarsLobby";
    var sP = RP(3902),
      SP = RP(41970),
      GP = RP(43338),
      lP = RP(1337),
      wP = RP.n(lP),
      IP = RP(445),
      gP = RP(433),
      jP = RP(752),
      vP = RP(16),
      yP = RP(11192),
      zP = RP(2460),
      pP = RP(1706),
      xP = RP(2359),
      LP = RP(1784),
      HP = RP(1442),
      ZP = RP(43347),
      nP = RP(43350),
      DP = RP(2537),
      TP = RP(40511),
      hP = RP(43353),
      aP = RP(37173),
      YP = RP(1536);
    const iP = "bedwarsOverlays:",
      WP = {
        void: `${iP}diedVoid`,
        fall: `${iP}diedFall`,
        mob: `${iP}diedMob`,
        other: "respawnPage:youDied"
      };

    function mP(PP, JP) {
      return PP(WP["player" === JP ? "other" : JP])
    }

    function OP(PP, JP) {
      const [, RP, AP, fP, sP] = JP;
      return "spectated" === RP ? "" === fP ? PP(`${iP}matchOver`) : PP(`${iP}teamWins`, {
        team: (0, aP.l)(PP, fP)
      }) : "win" === RP ? PP(`${iP}victory`) : 0 === AP || sP.length <= 2 ? PP(`${iP}defeat`) : PP(`${iP}placeTitle`, {
        place: String(AP)
      })
    }

    function rP(PP) {
      var JP;
      const RP = null === (JP = (0, hP.e)(PP, "hud").wire) || void 0 === JP ? void 0 : JP[0],
        {
          wire: AP,
          lobbyAt: fP
        } = (0, hP.e)(PP, "roundEnd"),
        sP = (0, TP.g)(fP) > 0;
      return "ended" === RP && "roundEnd" === AP[0] && "spectated" !== AP[1] && sP ? AP : null
    }

    function XP(PP) {
      let {
        result: JP
      } = PP;
      const {
        t: RP
      } = (0, HP.A)(), AP = JP[3];
      return (0, YP.jsxs)("div", {
        className: wP()("BedwarsResultHeading", {
          Won: "win" === JP[1]
        }),
        children: [(0, YP.jsx)("div", {
          className: "BedwarsResultHeadingTitle FullyFancyText",
          children: OP(RP, JP)
        }), "" !== AP && (0, YP.jsx)("div", {
          className: "BedwarsResultHeadingWinner SmallTextBold",
          style: (0, aP.o)(AP),
          children: RP(`${iP}teamWins`, {
            team: (0, aP.l)(RP, AP)
          })
        })]
      })
    }

    function oP(PP) {
      let {
        team: JP,
        gone: RP = !1
      } = PP;
      return (0, YP.jsx)("span", {
        className: wP()("BedwarsBedIcon", {
          Gone: RP
        }),
        children: (0, YP.jsx)(DP.d, {
          itemName: (0, aP.h)(JP),
          amount: 0
        })
      })
    }

    function NP(PP) {
      var JP;
      let {
        store: RP,
        variation: AP
      } = PP;
      const {
        t: fP
      } = (0, HP.A)(), SP = (0, hP.e)(RP, "leaderboard"), GP = (0, hP.e)(RP, "spectators"), lP = (0, nP.o)(), [, gP = "", jP = "", zP = "", , xP = []] = null !== (JP = (0, hP.e)(RP, "hud").wire) && void 0 !== JP ? JP : [], DP = xP.filter((PP => PP[3] > 0)), TP = (0, aP.I)(DP, zP);
      return (0, YP.jsx)(ZP.f, {
        titleId: "bedwarsBoardTitle",
        title: fP(`${iP}mode_${null!==AP&&void 0!==AP?AP:"4v4v4v4"}`),
        className: wP()("BedwarsBoard", {
          BedwarsBoardCols3: FP(xP.length)
        }),
        leading: (0, YP.jsxs)(LP.J, {
          className: "BedwarsBoardLeave",
          onClick: () => {
            (0, yP.e)()
          },
          children: [(0, YP.jsx)(pP.b, {
            name: "arrow-left"
          }), " ", fP(`${iP}leave`)]
        }),
        meta: (0, YP.jsxs)(YP.Fragment, {
          children: [gP && (0, YP.jsx)("span", {
            children: gP
          }), jP && (0, YP.jsx)("span", {
            className: "BedwarsBoardMutation",
            children: jP
          })]
        }),
        footer: (0, YP.jsxs)(YP.Fragment, {
          children: [(0, YP.jsx)("span", {
            className: "BedwarsBoardWatching",
            children: GP.length > 0 && (0, YP.jsxs)(YP.Fragment, {
              children: [(0, YP.jsx)(pP.b, {
                name: "eye"
              }), " ", fP(`${iP}watching`, {
                count: GP.length
              }), " ", (0, YP.jsx)("span", {
                className: "BedwarsBoardWatchingNames",
                children: GP.map(lP).join(", ")
              })]
            })
          }), (0, YP.jsx)(LP.c, {
            onClick: () => {
              (0, sP.q)(), vP.e.set({
                openEverythingMenuName: IP.r.LOBBY_LEADERBOARD
              })
            },
            children: fP(`${iP}lobbyAndPlayers`)
          })]
        }),
        children: TP.map((PP => (0, YP.jsx)(cP, {
          team: PP,
          mine: PP[0] === zP,
          rows: SP.filter((JP => JP[2] === PP[0]))
        }, PP[0])))
      })
    }

    function cP(PP) {
      let {
        team: [JP, RP, AP, , fP],
        mine: sP,
        rows: SP
      } = PP;
      const {
        t: GP
      } = (0, HP.A)(), lP = (0, nP.o)(), IP = (0, nP.l)(), gP = (0, zP.l)("lobbyLeaderboardRows"), jP = (0, zP.l)("players"), vP = [{
        key: "name",
        header: (0, YP.jsxs)("span", {
          className: "MatchBoardTeam",
          children: [(0, YP.jsxs)("span", {
            className: "BedwarsBoardTeamName",
            children: [(0, YP.jsx)(oP, {
              team: JP,
              gone: "gone" === RP
            }), (0, aP.l)(GP, JP), sP && (0, YP.jsxs)("span", {
              className: "MatchBoardYou",
              children: [" \xb7 ", GP(`${iP}you`)]
            })]
          }), (0, YP.jsxs)("span", {
            className: "BedwarsBoardBed",
            children: ["gone" !== RP && (0, YP.jsxs)(YP.Fragment, {
              children: [(0, YP.jsx)(pP.b, {
                name: "check"
              }), " ", GP(`${iP}bed`)]
            }), "gone" === RP && !fP && GP(`${iP}alive`, {
              players: String(AP)
            }), "gone" === RP && fP && GP(`${iP}out`)]
          })]
        })
      }, {
        key: "kills",
        header: (0, YP.jsx)("abbr", {
          title: GP(`${iP}kills`),
          children: GP(`${iP}killsShort`)
        })
      }, {
        key: "finalKills",
        header: (0, YP.jsx)("abbr", {
          title: GP(`${iP}finalKills`),
          children: GP(`${iP}finalKillsShort`)
        })
      }, {
        key: "beds",
        header: (0, YP.jsx)("abbr", {
          title: GP(`${iP}bedsBroken`),
          children: GP(`${iP}bedsShort`)
        })
      }];
      return (0, YP.jsx)(ZP.c, {
        className: wP()("BedwarsBoardCard", {
          Mine: sP
        }),
        columns: vP,
        teamStyle: (0, aP.o)(JP),
        rows: SP,
        getRowKey: PP => PP[0],
        renderRow: PP => {
          let [JP, RP, , AP, fP, sP, SP] = PP;
          return (0, YP.jsx)(ZP.b, {
            playerId: JP,
            name: kP(jP.byId[JP], lP(RP)),
            mine: JP === IP,
            dead: "alive" !== SP,
            note: qP(gP[JP]),
            values: [AP, fP, sP]
          })
        }
      })
    }

    function FP(PP) {
      return 3 === PP || 5 === PP || 6 === PP
    }

    function kP(PP, JP) {
      var RP;
      if ((null === PP || void 0 === PP ? void 0 : PP.name) !== JP) return JP;
      const AP = null === (RP = PP.cosmetics) || void 0 === RP ? void 0 : RP.nameColour;
      return (0, YP.jsx)(xP.d, {
        text: (0, gP.E)(PP.ranks, JP, AP === jP.b ? void 0 : AP)
      })
    }

    function qP(PP) {
      var JP, RP;
      const AP = null === PP || void 0 === PP || null === (JP = PP.values) || void 0 === JP ? void 0 : JP.rank,
        fP = null === PP || void 0 === PP || null === (RP = PP.values) || void 0 === RP ? void 0 : RP.mmrDisplay;
      return void 0 === AP || void 0 === fP ? null : (0, YP.jsxs)(YP.Fragment, {
        children: [(0, YP.jsx)(xP.d, {
          text: AP
        }), " \xb7 ", (0, YP.jsx)(xP.d, {
          text: fP
        })]
      })
    }
    var eP = RP(43360);
    const dP = ["bedDestroyed", "teamEliminated", "upgrade", "alarm", "death"];

    function KP(PP) {
      return `bedwars:${PP}`
    }
    class BP extends hP.c {
      constructor() {
        super(KP, {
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
      Xg(PP, JP) {
        switch (PP) {
          case "bedwarsHud":
            return this.receiveHud(JP), !0;
          case fP: {
            const PP = JP;
            return this.set("lobby", {
              wire: PP,
              startsAt: "lobby" === PP[0] ? (0, eP.b)(PP[2], this.get("lobby").startsAt) : 0
            }), !0
          }
          case "bedwarsRoundEnd": {
            const PP = JP;
            return this.set("roundEnd", {
              wire: PP,
              lobbyAt: "roundEnd" === PP[0] ? performance.now() + PP[9] : 0
            }), !0
          }
          case "bedwarsLeaderboard": {
            const [PP, RP] = JP;
            return this.set("leaderboard", PP), this.set("spectators", RP), !0
          }
          case "bedwarsEvent":
            return this.receiveEvent(JP), !0;
          default:
            return !1
        }
      }
      receiveHud(PP) {
        var JP;
        const RP = this.get("hud"),
          AP = (null === (JP = RP.wire) || void 0 === JP ? void 0 : JP[0]) === PP[0];
        if (RP.wire && !AP && "lobby" === PP[0]) {
          for (const PP of dP) this.set(PP, null);
          this.set("eliminations", [])
        }
        const fP = new Map(AP && RP.wire ? RP.wire[6].map(((PP, JP) => {
            let [AP] = PP;
            return [AP, RP.scheduleAt[JP]]
          })) : []),
          [sP, SP] = PP[7];
        this.set("hud", {
          wire: PP,
          scheduleAt: PP[6].map((PP => {
            var JP;
            let [RP, AP] = PP;
            return (0, eP.b)(AP, null !== (JP = fP.get(RP)) && void 0 !== JP ? JP : 0)
          })),
          shrinkAt: "scheduled" === sP ? (0, eP.b)(SP, RP.shrinkAt) : 0
        })
      }
      receiveEvent(PP) {
        switch (PP[0]) {
          case "finalKill":
            this.set("finalKills", [...this.get("finalKills").slice(-11), this.entry(PP)]);
            break;
          case "bedDestroyed":
            this.set("bedDestroyed", this.entry(PP));
            break;
          case "teamEliminated": {
            const JP = this.entry(PP);
            this.set("teamEliminated", JP), this.set("eliminations", [...this.get("eliminations"), JP]);
            break
          }
          case "upgrade":
            this.set("upgrade", this.entry(PP));
            break;
          case "alarm":
            this.set("alarm", this.entry(PP));
            break;
          case "death":
            this.set("death", this.entry(PP))
        }
      }
    }
    var QP = RP(43364),
      CP = RP(43366),
      MP = RP(43370);

    function UP(PP) {
      let {
        store: JP,
        votes: RP
      } = PP;
      const AP = (0, hP.e)(JP, "lobby");
      if ("lobby" !== AP.wire[0]) return null;
      const fP = AP.wire;
      return (0, YP.jsx)(QP.c, {
        status: (0, YP.jsx)(tP, {
          wire: fP,
          startsAt: AP.startsAt
        }),
        cards: fP[7].length > 0 && (0, YP.jsx)(MP.e, {
          maps: fP[7],
          myVoteWeight: fP[8],
          mapAdd: fP[9],
          votes: RP,
          imageDir: "bedwars",
          className: "BedwarsVoteStrip",
          mutationLabel: PP => "" === PP ? null : PP
        })
      })
    }
    const tP = (0, AP.memo)((function(PP) {
      let {
        wire: JP,
        startsAt: RP
      } = PP;
      const [, AP, , fP, sP, SP, GP] = JP, {
        t: lP
      } = (0, HP.A)();
      return (0, YP.jsxs)(CP.h, {
        waiting: "waiting" === AP,
        startsAt: RP,
        children: [SP.length > 0 && (0, YP.jsxs)("span", {
          className: "BedwarsLobbyTeams",
          children: [(0, YP.jsx)("span", {
            className: "BedwarsLobbyPads",
            children: SP.map((PP => {
              let [JP, RP, AP] = PP;
              return (0, YP.jsx)(CP.c, {
                className: "BedwarsLobbyPad",
                label: GP === JP ? (0, aP.l)(lP, JP) : void 0,
                title: (0, aP.l)(lP, JP),
                count: RP,
                cap: AP,
                mine: GP === JP,
                style: (0, aP.o)(JP)
              }, JP)
            }))
          }), (0, YP.jsx)(CP.j, {
            onPad: "" !== GP
          })]
        }), 0 === SP.length && (0, YP.jsx)(CP.d, {
          count: fP,
          max: sP
        })]
      })
    }));
    var bP = RP(1781),
      VP = RP(40250),
      EP = RP(37305),
      uP = RP(43377),
      PJ = RP(43384);

    function JJ(PP) {
      let {
        moments: JP
      } = PP;
      const {
        t: RP
      } = (0, HP.A)(), {
        isTouchScreen: AP
      } = (0, vP.q)(["isTouchScreen"]), {
        bedLost: fP,
        stamp: sP
      } = JP;
      return (0, YP.jsxs)(YP.Fragment, {
        children: [null !== fP && (0, YP.jsx)("div", {
          className: "BedwarsBedLostEdge"
        }, fP), null !== sP && (0, YP.jsx)(PJ.d, {
          place: AP ? "BelowCrosshair" : "OverHotbar",
          children: (0, YP.jsxs)("div", {
            className: "BedwarsFinalKillStamp",
            children: [(0, YP.jsxs)("b", {
              className: "SmallTextBold",
              children: [(0, YP.jsx)(pP.b, {
                name: "skull"
              }), RP(`${aP.d}finalKill`)]
            }), (0, YP.jsx)("span", {
              className: "SmallTextBold",
              children: sP.victimName
            })]
          }, sP.id)
        })]
      })
    }

    function RJ(PP) {
      let {
        myTeam: JP
      } = PP;
      const {
        t: RP
      } = (0, HP.A)();
      return (0, YP.jsxs)("div", {
        className: "BedwarsBedLostBanner",
        children: [(0, YP.jsxs)("div", {
          className: "BedwarsBedLostTitle FullyFancyText",
          children: [(0, YP.jsx)("span", {
            className: "BedwarsBedLostItem",
            children: (0, YP.jsx)(DP.d, {
              itemName: (0, aP.h)(JP),
              amount: 0
            })
          }), RP(`${aP.d}yourBedDestroyed`)]
        }), (0, YP.jsx)("div", {
          className: "BedwarsBedLostSub SmallTextBold",
          children: RP(`${aP.d}noMoreRespawns`)
        })]
      })
    }

    function AJ(PP) {
      let {
        hud: JP,
        wire: RP,
        moments: fP
      } = PP;
      const [sP, SP] = (0, AP.useState)(null), [GP, lP] = (0, AP.useState)(null), {
        top: wP
      } = (0, EP.s)(GP, sP);
      (0, uP.c)(GP, wP);
      const [, , , IP, , gP, jP, vP] = RP, yP = "scheduled" === vP[0] && (0 === jP.length || JP.shrinkAt < JP.scheduleAt[0]);
      return (0, YP.jsxs)("div", {
        ref: SP,
        className: "BedwarsTopHud",
        style: null === wP ? void 0 : {
          top: wP
        },
        children: [(0, YP.jsxs)("div", {
          ref: lP,
          className: "BedwarsTopStatus",
          children: [(0, YP.jsx)("div", {
            className: "BedwarsTeamStrip",
            children: (0, aP.I)(gP, IP).map((PP => (0, YP.jsx)(fJ, {
              team: PP,
              mine: PP[0] === IP,
              flashing: fP.flashes.has(PP[0])
            }, PP[0])))
          }), (0, YP.jsxs)("div", {
            className: "BedwarsPhaseRow",
            children: [jP.length > 0 && !yP && (0, YP.jsx)(sJ, {
              phase: jP[0][0],
              endsAt: JP.scheduleAt[0]
            }), "collapsing" === vP[0] && (0, YP.jsx)(SJ, {
              endsAt: 0
            }), yP && (0, YP.jsx)(SJ, {
              endsAt: JP.shrinkAt
            })]
          })]
        }), null !== fP.bedLost && (0, YP.jsx)(RJ, {
          myTeam: IP
        }, fP.bedLost), null !== fP.toast && (0, YP.jsx)(GJ, {
          toast: fP.toast
        }, fP.toast.id)]
      })
    }

    function fJ(PP) {
      let {
        team: JP,
        mine: RP,
        flashing: AP
      } = PP;
      const {
        t: fP
      } = (0, HP.A)(), {
        isTouchScreen: sP
      } = (0, vP.q)(["isTouchScreen"]), [SP, GP, lP, IP, gP] = JP, jP = "gone" !== GP;
      return (0, YP.jsxs)("div", {
        className: wP()("BedwarsTeamChip", {
          Mine: RP,
          Out: gP,
          NoBed: !jP && !gP,
          Flash: AP
        }),
        style: (0, aP.o)(SP),
        children: [gP && (0, YP.jsx)(pP.b, {
          name: "xmark",
          className: "BedwarsTeamChipX"
        }), !gP && jP && (0, YP.jsx)("span", {
          className: "BedwarsTeamChipBed",
          children: (0, YP.jsx)(DP.d, {
            itemName: (0, aP.h)(SP),
            amount: 0
          })
        }), !gP && !jP && (0, YP.jsx)("span", {
          className: "BedwarsTeamChipCount",
          children: lP
        }), !gP && IP > 1 && (0, YP.jsx)("span", {
          className: "BedwarsTeamChipPips",
          children: Array.from({
            length: IP
          }, ((PP, JP) => (0, YP.jsx)("i", {
            className: wP()({
              On: JP < lP
            })
          }, JP)))
        }), RP && !sP && (0, YP.jsx)("span", {
          className: "BedwarsYouTag",
          children: fP(`${aP.d}you`)
        })]
      })
    }

    function sJ(PP) {
      let {
        phase: JP,
        endsAt: RP
      } = PP;
      const {
        t: AP
      } = (0, HP.A)(), fP = (0, TP.g)(RP), sP = (0, aP.B)(JP);
      return (0, YP.jsxs)("div", {
        className: wP()("BedwarsPhaseChip SmallTextBold", {
          Red: "bedsGone" === JP,
          Pulse: fP <= 10
        }),
        children: [null !== sP && (0, YP.jsx)("span", {
          className: "BedwarsPhaseItem",
          children: (0, YP.jsx)(DP.d, {
            itemName: sP,
            amount: 0
          })
        }), null === sP && (0, YP.jsx)(pP.b, {
          name: "shield-halved",
          className: "BedwarsPhaseIcon"
        }), (0, YP.jsx)("span", {
          children: (0, aP.k)(AP, JP)
        }), (0, YP.jsx)("b", {
          children: (0, TP.b)(fP)
        })]
      })
    }

    function SJ(PP) {
      let {
        endsAt: JP
      } = PP;
      const {
        t: RP
      } = (0, HP.A)(), AP = (0, TP.g)(JP);
      return (0, YP.jsxs)("div", {
        className: wP()("BedwarsPhaseChip Red SmallTextBold", {
          Pulse: 0 !== JP && AP <= 10
        }),
        children: [(0, YP.jsx)(pP.b, {
          name: "triangle-exclamation",
          className: "BedwarsPhaseIcon"
        }), (0, YP.jsx)("span", {
          children: RP(0 === JP ? `${aP.d}arenaCollapsing` : `${aP.d}arenaCollapse`)
        }), 0 !== JP && (0, YP.jsx)("b", {
          children: (0, TP.b)(AP)
        })]
      })
    }

    function GJ(PP) {
      let {
        toast: JP
      } = PP;
      const {
        accent: RP,
        iconItem: AP,
        icon: fP = "arrow-up",
        title: sP,
        sub: SP
      } = JP, GP = "team" in RP ? RP.team : null;
      return (0, YP.jsxs)("div", {
        className: wP()("BedwarsToast SmallTextBold", "tone" in RP ? RP.tone : "Team"),
        style: null === GP ? void 0 : (0, aP.o)(GP),
        children: [null !== AP && (0, YP.jsx)("span", {
          className: "BedwarsToastItem",
          children: (0, YP.jsx)(DP.d, {
            itemName: AP,
            amount: 0
          })
        }), null === AP && (0, YP.jsx)(pP.b, {
          name: fP,
          className: "BedwarsToastIcon"
        }), (0, YP.jsx)("span", {
          className: "BedwarsToastTitle",
          children: sP
        }), "" !== SP && (0, YP.jsx)("span", {
          className: "BedwarsToastSub",
          children: SP
        })]
      })
    }
    var lJ = RP(3867),
      wJ = RP(40473),
      IJ = RP(43393);
    const gJ = "BedwarsWalletAboveBars";
    let jJ = 1;

    function vJ() {
      const PP = (0, lJ.j)("currencyAmounts");
      return PP ? (0, YP.jsx)(wJ.f, {
        placement: "statBars",
        children: (0, YP.jsx)(yJ, {
          currencies: PP
        })
      }) : null
    }

    function yJ(PP) {
      let {
        currencies: JP
      } = PP;
      const [RP, fP] = (0, AP.useState)(null), [sP, SP] = (0, AP.useState)(null), GP = function(PP, JP) {
        const [RP, fP] = (0, AP.useState)(!1);
        return (0, AP.useLayoutEffect)((() => {
          const RP = null === PP || void 0 === PP ? void 0 : PP.closest(".BottomScreenStatBarList");
          if (!PP || !JP || !RP) return;
          const AP = () => {
            const AP = RP.getBoundingClientRect(),
              sP = RP.querySelector(".BottomScreenStatBarWrapper"),
              SP = AP.left + JP.getBoundingClientRect().width,
              GP = sP ? sP.getBoundingClientRect().left - 8 : AP.right;
            fP(GP - SP < PP.scrollWidth)
          };
          AP();
          const sP = new ResizeObserver(AP);
          sP.observe(RP), sP.observe(PP), sP.observe(JP);
          const SP = new MutationObserver(AP);
          return SP.observe(RP, {
            childList: !0
          }), () => {
            sP.disconnect(), SP.disconnect()
          }
        }), [PP, JP]), (0, AP.useEffect)((() => (document.body.classList.toggle(gJ, RP), () => {
          document.body.classList.remove(gJ)
        })), [RP]), RP
      }(RP, sP), lP = function(PP) {
        const JP = (0, zP.i)("inventory", aP.w),
          RP = (0, AP.useRef)(!1);
        null === JP ? RP.current = !1 : !RP.current && (0, aP.x)(PP, JP) && (RP.current = !0);
        const fP = RP.current ? JP : null;
        return (0, AP.useMemo)((() => (0, aP.K)(PP, fP)), [PP, fP])
      }(JP), gP = function(PP) {
        var JP, RP;
        const {
          openEverythingMenuName: fP
        } = (0, vP.q)(["openEverythingMenuName"]), sP = fP === IP.r.SHOP, [SP, GP] = (0, AP.useState)([]), lP = (0, AP.useRef)({}), wP = (0, AP.useRef)({}), gP = (0, AP.useRef)(0);
        (0, AP.useEffect)((() => {
          let JP = !1;
          for (const AP of aP.b) {
            const fP = PP[AP],
              SP = lP.current[AP];
            var RP;
            if (lP.current[AP] = fP, void 0 !== SP && fP > SP && !sP) wP.current[AP] = (null !== (RP = wP.current[AP]) && void 0 !== RP ? RP : 0) + fP - SP, JP = !0
          }
          JP && (window.clearTimeout(gP.current), gP.current = window.setTimeout((() => {
            const PP = performance.now(),
              JP = aP.b.flatMap((JP => {
                var RP;
                const AP = null !== (RP = wP.current[JP]) && void 0 !== RP ? RP : 0;
                return AP > 0 ? [{
                  id: jJ++,
                  currency: JP,
                  amount: AP,
                  until: PP + 1200
                }] : []
              }));
            wP.current = {}, GP((RP => [...RP.filter((JP => {
              let {
                until: RP
              } = JP;
              return RP > PP
            })), ...JP]))
          }), 600))
        }), [PP, sP]), (0, AP.useEffect)((() => () => {
          window.clearTimeout(gP.current)
        }), []);
        const jP = performance.now(),
          yP = SP.filter((PP => {
            let {
              until: JP
            } = PP;
            return JP > jP
          }));
        return (0, IJ.e)(null !== (JP = null === (RP = yP[0]) || void 0 === RP ? void 0 : RP.until) && void 0 !== JP ? JP : 0), yP
      }((0, AP.useMemo)((() => (0, aP.K)(JP, null)), [JP]));
      return (0, YP.jsxs)(YP.Fragment, {
        children: [(0, YP.jsx)("span", {
          ref: SP,
          className: "BedwarsWalletReach"
        }), (0, YP.jsx)("div", {
          ref: fP,
          className: wP()("BedwarsWallet", {
            AboveBars: GP
          }),
          children: aP.b.map((PP => {
            const JP = lP[PP];
            return (0, YP.jsxs)("div", {
              className: wP()("BedwarsWalletChip", {
                Zero: 0 === JP
              }),
              children: [(0, YP.jsx)("span", {
                className: "BedwarsWalletIcon",
                children: (0, YP.jsx)(DP.d, {
                  itemName: PP,
                  amount: 0
                })
              }), (0, YP.jsx)("span", {
                className: "BedwarsWalletAmount SmallTextBold",
                children: JP
              }), gP.filter((JP => JP.currency === PP)).map((PP => (0, YP.jsx)("span", {
                className: "BedwarsWalletFloater SmallTextBold",
                children: `+${PP.amount}`
              }, PP.id)))]
            }, PP)
          }))
        })]
      })
    }
    var zJ = RP(40559),
      pJ = RP(43398);
    const xJ = {
      shown: null,
      waiting: []
    };
    let LJ = 1;

    function HJ(PP) {
      var JP, RP;
      const {
        t: fP
      } = (0, HP.A)(), sP = (0, nP.o)(), SP = (0, nP.l)(), [GP, lP] = (0, AP.useState)(xJ), wP = (0, AP.useRef)(0), [, IP] = (0, AP.useReducer)((PP => PP + 1), 0), [gP, jP] = (0, AP.useState)(new Map), [vP, yP] = (0, AP.useState)(null), [pP, xP] = (0, AP.useState)(null), LP = (0, AP.useRef)(null);
      LP.current ??= ZJ(PP.get("hud"));
      const ZP = PP => {
        const JP = performance.now();
        lP((RP => function(PP, JP) {
          return {
            ...PP,
            waiting: [...PP.waiting, JP].slice(-4)
          }
        }(RP, {
          ...PP,
          id: LJ++,
          at: JP
        })))
      };
      (0, zJ.d)((() => {
        const PP = performance.now(),
          JP = wP.current <= PP;
        wP.current = PP + 4e3, JP && IP()
      }));
      const DP = PP => {
          jP((JP => new Map(JP).set(PP, performance.now() + 1600)))
        },
        TP = (0, AP.useRef)(null);
      (0, zP.e)("localPlayerAliveSet", (JP => {
        var RP;
        if (!JP) return void(TP.current ??= performance.now());
        const AP = PP.get("death"),
          SP = TP.current;
        if (TP.current = null, null === SP || !AP || !(0, pJ.c)(AP.at, SP)) return;
        const [, GP, IP, gP, jP, vP, , , yP] = AP.wire;
        if (yP || "match" !== (null === (RP = PP.get("hud").wire) || void 0 === RP ? void 0 : RP[0])) return;
        const zP = "player" === GP && "" !== IP,
          pP = {
            id: LJ++,
            at: performance.now(),
            accent: zP ? {
              team: jP
            } : {
              tone: "Red"
            },
            iconItem: zP && "" !== vP ? vP : null,
            icon: "skull",
            title: zP ? fP("respawnPage:killedBy", {
              name: sP(gP)
            }) : mP(fP, GP),
            sub: zP ? vP : "" === gP ? "" : fP(`${iP}lastHitBy`, {
              name: sP(gP)
            })
          };
        wP.current = 0, lP((PP => function(PP, JP) {
          return {
            shown: {
              toast: JP,
              until: JP.at + 3e3
            },
            waiting: PP.waiting
          }
        }(PP, pP)))
      })), (0, bP.h)(KP("bedDestroyed"), (PP => {
        if (!PP) return;
        const [, JP, RP, , AP, , SP] = PP.wire;
        SP ? yP({
          until: performance.now() + 2500,
          value: PP.seq
        }) : (DP(JP), "phase" !== RP && ZP({
          accent: {
            team: JP
          },
          iconItem: (0, aP.h)(JP),
          title: fP(`${aP.d}bedDestroyed`, {
            team: (0, aP.l)(fP, JP)
          }),
          sub: "" === AP ? "" : fP(`${aP.d}byPlayer`, {
            name: sP(AP)
          })
        }))
      })), (0, bP.h)(KP("teamEliminated"), (JP => {
        var RP;
        const AP = null === (RP = PP.get("hud").wire) || void 0 === RP ? void 0 : RP[3];
        if (!JP || JP.wire[1] === AP) return;
        const sP = JP.wire[1];
        DP(sP), ZP({
          accent: {
            team: sP
          },
          iconItem: (0, aP.h)(sP),
          title: fP(`${aP.d}teamEliminated`, {
            team: (0, aP.l)(fP, sP)
          }),
          sub: ""
        })
      })), (0, bP.h)(KP("finalKills"), (PP => {
        const JP = PP.at(-1);
        JP && JP.wire[1] === SP && xP({
          until: performance.now() + 1800,
          value: {
            id: JP.seq,
            victimName: sP(JP.wire[5])
          }
        })
      })), (0, bP.h)(KP("upgrade"), (PP => {
        if (!PP) return;
        const [, JP, RP, AP, GP] = PP.wire;
        if (JP === SP) return;
        const lP = (0, aP.s)(fP, AP, GP);
        ZP({
          accent: {
            tone: "Cyan"
          },
          iconItem: null,
          title: "" === JP ? fP(`${aP.d}upgradeFree`, {
            upgrade: lP
          }) : fP(`${aP.d}upgradeBought`, {
            name: sP(RP),
            upgrade: lP
          }),
          sub: ""
        })
      })), (0, bP.h)(KP("hud"), (PP => {
        var JP;
        const RP = ZJ(PP),
          AP = performance.now();
        if ("match" === (null === (JP = PP.wire) || void 0 === JP ? void 0 : JP[0]))
          for (const [SP, GP] of null !== (sP = LP.current) && void 0 !== sP ? sP : []) {
            var sP;
            !RP.has(SP) && GP <= AP + 2e3 && ZP({
              accent: {
                tone: "bedsGone" === SP ? "Red" : "Cyan"
              },
              iconItem: (0, aP.B)(SP),
              title: (0, aP.k)(fP, SP),
              sub: fP(`${aP.d}phaseReached_${SP}`)
            })
          }
        LP.current = RP
      }));
      const hP = performance.now(),
        YP = wP.current > hP,
        {
          shown: WP
        } = GP,
        OP = null !== WP && WP.until > hP;
      (0, AP.useEffect)((() => {
        const PP = performance.now();
        lP((JP => function(PP, JP, RP) {
          const {
            shown: AP,
            waiting: fP
          } = PP, sP = null !== AP && AP.until > JP;
          if (RP > JP) return sP ? {
            shown: null,
            waiting: fP.length < 4 ? [AP.toast, ...fP] : fP
          } : PP;
          if (sP) return PP;
          const SP = fP.filter((PP => {
            let {
              at: AP
            } = PP;
            return JP - Math.max(AP, RP) < 15e3
          }));
          if (0 === SP.length) return null === AP && 0 === fP.length ? PP : xJ;
          const [GP, ...lP] = SP;
          return {
            shown: {
              toast: GP,
              until: JP + (lP.length > 0 ? 2e3 : 3e3)
            },
            waiting: lP
          }
        }(JP, PP, wP.current)))
      }), [GP, OP, YP]);
      const rP = new Map([...gP].filter((PP => {
          let [, JP] = PP;
          return JP > hP
        }))),
        XP = [OP ? WP.until : 0, ...rP.values(), null !== (JP = null === vP || void 0 === vP ? void 0 : vP.until) && void 0 !== JP ? JP : 0, null !== (RP = null === pP || void 0 === pP ? void 0 : pP.until) && void 0 !== RP ? RP : 0, YP && GP.waiting.length > 0 ? wP.current : 0].filter((PP => PP > hP));
      return (0, IJ.e)(XP.length > 0 ? Math.min(...XP) : 0), {
        toast: OP ? WP.toast : null,
        flashes: rP,
        bedLost: vP && vP.until > hP ? vP.value : null,
        stamp: pP && pP.until > hP ? pP.value : null
      }
    }

    function ZJ(PP) {
      var JP, RP;
      return new Map((null !== (JP = null === (RP = PP.wire) || void 0 === RP ? void 0 : RP[6]) && void 0 !== JP ? JP : []).map(((JP, RP) => {
        let [AP] = JP;
        return [AP, PP.scheduleAt[RP]]
      })))
    }

    function nJ(PP) {
      let {
        store: JP
      } = PP;
      const RP = (0, hP.e)(JP, "hud"),
        fP = (0, nP.m)(),
        sP = HJ(JP),
        {
          t: SP
        } = (0, HP.A)();
      ! function(PP, JP) {
        (0, AP.useEffect)((() => (0, VP.q)({
          mark: (RP, AP) => function(PP, JP, RP, AP) {
            const fP = null === JP.victim.id ? (0, aP.F)(JP.withItem) : null;
            if (null !== fP) return {
              tag: null,
              className: "BedwarsBedRow",
              victimName: AP(`${aP.d}bedRow`, {
                team: (0, aP.l)(AP, fP)
              })
            };
            const sP = JP.killer.id !== JP.victim.id && PP.get("leaderboard").some((PP => {
              let [RP] = PP;
              return RP === JP.killer.id
            }));
            return PP.get("finalKills").some((PP => {
              let {
                at: AP,
                wire: fP
              } = PP;
              return fP[4] === JP.victim.id && (!sP || fP[1] === JP.killer.id) && Math.abs(AP - RP) < 1e3
            })) ? {
              tag: AP(`${aP.d}finalTag`),
              className: null,
              victimName: null
            } : null
          }(PP, RP, AP, JP)
        })), [PP, JP]), (0, bP.h)(KP("finalKills"), VP.l)
      }(JP, SP);
      const GP = RP.wire;
      if (!GP || "match" !== GP[0] || fP) return null;
      const lP = GP[4];
      return (0, YP.jsxs)("div", {
        className: "BedwarsHud",
        children: [(0, YP.jsx)(AJ, {
          hud: RP,
          wire: GP,
          moments: sP
        }), !lP && (0, YP.jsxs)(YP.Fragment, {
          children: [(0, YP.jsx)(vJ, {}), (0, YP.jsx)(JJ, {
            moments: sP
          })]
        })]
      })
    }
    var DJ = RP(43402),
      TJ = RP(37296),
      hJ = RP(43405);

    function aJ(PP) {
      var JP;
      let {
        store: RP,
        state: AP
      } = PP;
      const {
        t: fP
      } = (0, HP.A)(), sP = (0, nP.o)(), SP = (0, pJ.e)((0, hP.e)(RP, "death"), AP.alive), GP = (0, hP.e)(RP, "hud").wire, lP = rP(RP);
      (0, TJ.c)(AP.showing);
      const [, IP = "other", gP = "", jP = "", vP = "", yP = "", zP = []] = null !== SP && void 0 !== SP ? SP : [], pP = "player" === IP && "" !== gP, xP = null === GP || void 0 === GP || null === (JP = GP[5].find((PP => {
        let [JP] = PP;
        return JP === GP[3]
      }))) || void 0 === JP ? void 0 : JP[1], LP = pP && (0, YP.jsxs)(YP.Fragment, {
        children: [yP && (0, YP.jsxs)(YP.Fragment, {
          children: [(0, YP.jsx)("span", {
            className: "BedwarsDeathItem",
            children: (0, YP.jsx)(DP.d, {
              itemName: yP,
              amount: 0
            })
          }), (0, YP.jsx)("span", {
            children: yP
          }), (0, YP.jsx)("span", {
            children: "\xb7"
          })]
        }), (0, YP.jsx)(oP, {
          team: vP
        }), (0, YP.jsx)("span", {
          children: (0, aP.l)(fP, vP)
        })]
      }), ZP = !pP && "" !== jP && fP(`${iP}lastHitBy`, {
        name: sP(jP)
      });
      return (0, YP.jsxs)("div", {
        className: "BedwarsDeathCard MatchDeathCard",
        style: pP ? (0, aP.o)(vP) : void 0,
        children: [lP && (0, YP.jsx)("div", {
          className: "BedwarsDeathResult",
          children: (0, YP.jsx)(XP, {
            result: lP
          })
        }), (0, YP.jsx)(hJ.d, {
          killerId: pP ? gP : null,
          eyebrow: pP && fP(`${iP}killedBy`),
          title: pP ? sP(jP) : mP(fP, IP),
          detail: LP || ZP,
          state: AP
        }), (0, YP.jsxs)("div", {
          className: "BedwarsDeathLife",
          children: [GP && xP && (0, YP.jsxs)("span", {
            className: wP()("BedwarsDeathChip SmallTextBold", "gone" === xP ? "Bad" : "Good"),
            children: [(0, YP.jsx)(oP, {
              team: GP[3],
              gone: "gone" === xP
            }), fP("gone" === xP ? `${iP}bedGoneLastLife` : `${iP}bedSafe`)]
          }), SP && zP.map((PP => (0, YP.jsx)(YJ, {
            loss: PP
          }, PP[0]))), SP && 0 === zP.length && (0, YP.jsx)("span", {
            className: "BedwarsDeathChip SmallTextBold Dim",
            children: fP(`${iP}nothingLost`)
          })]
        }), (0, YP.jsx)("div", {
          className: "BedwarsDeathStatus FullyFancyText",
          children: AP.status
        })]
      })
    }

    function YJ(PP) {
      let {
        loss: [JP, RP, AP]
      } = PP;
      const {
        t: fP
      } = (0, HP.A)();
      return (0, YP.jsxs)("span", {
        className: "BedwarsDeathChip SmallTextBold",
        children: ["" !== AP && (0, YP.jsx)("span", {
          className: "BedwarsDeathItem",
          children: (0, YP.jsx)(DP.d, {
            itemName: `${AP} ${JP}`,
            amount: 0
          })
        }), fP(`${iP}tool_${JP}`), ": ", (0, YP.jsx)("s", {
          children: RP
        }), "" !== AP && ` \u2192 ${AP}`]
      })
    }

    function iJ(PP) {
      var JP;
      let {
        store: RP,
        actions: AP,
        showing: fP
      } = PP;
      const {
        t: sP
      } = (0, HP.A)(), SP = (0, hP.e)(RP, "hud").wire, GP = (0, hP.e)(RP, "eliminations"), lP = (0, hP.e)(RP, "leaderboard"), wP = rP(RP), IP = (0, nP.l)(), gP = null !== SP && (null !== wP || "match" === SP[0] && SP[4]) && "" !== SP[3];
      if ((0, TJ.c)(fP && gP), !SP || !gP) return (0, YP.jsx)(YP.Fragment, {
        children: AP
      });
      const jP = SP[3],
        vP = null === (JP = GP.find((PP => PP.wire[1] === jP))) || void 0 === JP ? void 0 : JP.wire,
        yP = lP.find((PP => PP[0] === IP));
      return (0, YP.jsxs)("div", {
        className: "BedwarsEliminated",
        children: [(0, YP.jsxs)("div", {
          className: "BedwarsEliminatedCard",
          children: [wP && (0, YP.jsx)(XP, {
            result: wP
          }), !wP && (0, YP.jsxs)(YP.Fragment, {
            children: [(0, YP.jsxs)("div", {
              className: "BedwarsEliminatedTitle FullyFancyText",
              children: [(0, YP.jsx)(pP.b, {
                name: "skull"
              }), sP(`${iP}eliminated`)]
            }), (0, YP.jsxs)("div", {
              className: "BedwarsEliminatedPlace FullyFancyText",
              children: [vP && (0, YP.jsxs)(YP.Fragment, {
                children: ["#", vP[2], " ", (0, YP.jsx)("span", {
                  children: sP(`${iP}ofTeams`, {
                    teams: String(vP[3])
                  })
                })]
              }), !vP && (0, YP.jsx)("span", {
                children: sP(`${iP}teamPlaysOn`)
              })]
            })]
          }), yP && (0, YP.jsxs)("div", {
            className: "BedwarsEliminatedStats",
            children: [(0, YP.jsx)(nP.i, {
              value: String(yP[4]),
              label: sP(`${iP}finalKills`)
            }), (0, YP.jsx)(nP.i, {
              value: String(yP[5]),
              label: sP(`${iP}bedsBroken`)
            }), (0, YP.jsx)(nP.i, {
              value: String(yP[3]),
              label: sP(`${iP}kills`)
            })]
          })]
        }), (0, YP.jsx)("div", {
          className: "BedwarsEliminatedActions",
          children: AP
        })]
      })
    }
    var WJ = RP(2769),
      mJ = RP(37250),
      OJ = RP(5820),
      rJ = RP(40480),
      XJ = RP(37095),
      oJ = RP(6166),
      NJ = RP(43411);

    function cJ(PP) {
      var JP;
      let {
        store: RP
      } = PP;
      const fP = (0, hP.e)(RP, "roundEnd"),
        [sP, , , SP = ""] = null !== (JP = (0, hP.e)(RP, "hud").wire) && void 0 !== JP ? JP : [],
        GP = (0, zP.l)("localPlayerAlive"),
        lP = (0, TP.g)(fP.lobbyAt),
        wP = (0, nP.m)(),
        [IP, gP] = (0, AP.useState)(0),
        {
          isUiHidden: jP
        } = (0, vP.q)(["isUiHidden"]),
        yP = !1 === (0, OJ.g)(),
        pP = "roundEnd" === fP.wire[0] && "ended" === sP && GP && lP > 0 && !wP && IP !== fP.lobbyAt && !jP && yP;
      return (0, TJ.j)(pP), (0, YP.jsx)(XJ.e, {
        showing: pP,
        globallyUniqueKey: "BedwarsResults",
        children: "roundEnd" === fP.wire[0] && (0, YP.jsx)(FJ, {
          wire: fP.wire,
          myTeam: SP,
          secondsLeft: lP,
          close: () => {
            gP(fP.lobbyAt)
          }
        })
      })
    }

    function FJ(PP) {
      let {
        wire: JP,
        myTeam: RP,
        secondsLeft: fP,
        close: sP
      } = PP;
      const {
        t: SP
      } = (0, HP.A)(), GP = (0, rJ.c)(), lP = (0, mJ.m)(), [IP] = (0, AP.useState)((() => performance.now())), gP = (0, TJ.h)(IP), [, jP, , vP, yP, zP, xP, ZP, DP, TP] = JP;
      return (0, YP.jsx)(oJ.e, {
        close: sP,
        togglePointerLock: !1,
        closeOnPressBackground: !1,
        className: "BedwarsResultsScreen MatchResultsScreen",
        children: (0, YP.jsxs)("section", {
          className: wP()("BedwarsResults", "win" === jP ? "Won" : "Lost"),
          role: "dialog",
          "aria-modal": "true",
          "aria-labelledby": "bedwarsResultsTitle",
          children: [(0, YP.jsxs)("header", {
            id: "bedwarsResultsTitle",
            className: "BedwarsResultsTop",
            children: [(0, YP.jsx)(nP.h, {
              children: OP(SP, JP)
            }), "spectated" !== jP && "" !== vP && (0, YP.jsx)("div", {
              className: "BedwarsResultsWhy SmallTextBold",
              style: (0, aP.o)(vP),
              children: SP(`${iP}teamWins`, {
                team: (0, aP.l)(SP, vP)
              })
            })]
          }), (0, YP.jsxs)("div", {
            className: "BedwarsResultsMid",
            children: [zP && (0, YP.jsx)(kJ, {
              mvp: zP
            }), "spectated" !== jP && (0, YP.jsxs)("div", {
              className: "BedwarsResultsYou",
              children: [(0, YP.jsx)(nP.i, {
                value: String(ZP),
                label: SP(`${iP}finalKills`)
              }), (0, YP.jsx)(nP.i, {
                value: String(DP),
                label: SP(`${iP}bedsBroken`)
              }), (0, YP.jsx)(nP.i, {
                value: String(xP),
                label: SP(`${iP}kills`)
              })]
            }), yP.length > 0 && (0, YP.jsx)("ol", {
              className: "BedwarsResultsPlaces",
              children: yP.map((PP => (0, YP.jsx)(qJ, {
                entry: PP,
                mine: PP[0] === RP && "spectated" !== jP
              }, PP[0])))
            })]
          }), (0, YP.jsxs)("div", {
            className: "BedwarsResultsActions",
            children: [(0, YP.jsxs)(LP.J, {
              onClick: WJ.d,
              disabled: !gP,
              touchPressOn: "pointerup",
              children: [(0, YP.jsx)(pP.b, {
                name: "door-open"
              }), " ", SP(`${iP}leave`)]
            }), (0, YP.jsx)(LP.c, {
              onClick: sP,
              disabled: !gP,
              touchPressOn: "pointerup",
              children: SP("sessionBasedGame:stayInLobby")
            }), (0, YP.jsxs)(LP.j, {
              className: "BedwarsResultsPlayAgain",
              onClick: GP,
              disabled: !gP,
              padDefaultFocus: !0,
              touchPressOn: "pointerup",
              children: [(0, YP.jsx)(NJ.e, {
                secondsLeft: fP,
                totalSeconds: Math.round(TP / 1e3),
                done: !1
              }), SP("respawnPage:playAgain")]
            })]
          }), null !== lP && (0, YP.jsx)(mJ.k, {
            offer: lP
          })]
        })
      })
    }

    function kJ(PP) {
      let {
        mvp: [JP, RP, AP, , , fP, sP]
      } = PP;
      const {
        t: SP
      } = (0, HP.A)(), GP = (0, nP.o)();
      return (0, YP.jsxs)("div", {
        className: "BedwarsResultsMvp",
        style: (0, aP.o)(AP),
        children: [(0, YP.jsx)("span", {
          className: "BedwarsResultsCrown",
          children: (0, YP.jsx)(pP.b, {
            name: "crown"
          })
        }), (0, YP.jsx)("div", {
          className: "BedwarsResultsMvpHead",
          children: (0, YP.jsx)(nP.e, {
            playerId: JP
          })
        }), (0, YP.jsx)("div", {
          className: "BedwarsResultsMvpLabel SmallTextBold",
          children: SP(`${iP}mvp`)
        }), (0, YP.jsx)("div", {
          className: "BedwarsResultsMvpName SmallTextBold",
          children: GP(RP)
        }), (0, YP.jsx)("div", {
          className: "BedwarsResultsMvpStats SmallTextBold",
          children: SP(`${iP}mvpStats`, {
            finalKills: String(fP),
            beds: String(sP)
          })
        })]
      })
    }

    function qJ(PP) {
      let {
        entry: [JP, RP],
        mine: AP
      } = PP;
      const {
        t: fP
      } = (0, HP.A)();
      return (0, YP.jsxs)("li", {
        className: wP()("BedwarsResultsPlace SmallTextBold", {
          Mine: AP
        }),
        style: (0, aP.o)(JP),
        children: [(0, YP.jsxs)("span", {
          className: "BedwarsResultsPlaceNumber",
          children: ["#", RP]
        }), (0, YP.jsx)(oP, {
          team: JP
        }), (0, YP.jsx)("span", {
          className: "BedwarsResultsPlaceTeam",
          children: (0, aP.l)(fP, JP)
        })]
      })
    }

    function eJ(PP) {
      var JP, RP;
      let {
        store: fP
      } = PP;
      const SP = "lobby" !== (null !== (JP = null === (RP = (0, hP.e)(fP, "hud").wire) || void 0 === RP ? void 0 : RP[0]) && void 0 !== JP ? JP : "lobby");
      return (0, DJ.c)(SP), (0, AP.useEffect)((() => {
        const PP = (0, sP.Q)((PP => (0, YP.jsx)(aJ, {
            store: fP,
            state: PP
          })), {
            closesOnRespawn: !0
          }),
          JP = (0, sP.H)(((PP, JP) => (0, YP.jsx)(iJ, {
            store: fP,
            actions: PP,
            showing: JP
          })));
        return () => {
          PP(), JP()
        }
      }), [fP]), (0, YP.jsx)(cJ, {
        store: fP
      })
    }

    function dJ(PP) {
      return (0, YP.jsxs)(YP.Fragment, {
        children: [(0, YP.jsx)(nJ, {
          ...PP
        }), (0, YP.jsx)(eJ, {
          ...PP
        }), (0, YP.jsx)(UP, {
          ...PP
        })]
      })
    }
    const KJ = "BedwarsUi",
      BJ = function(PP, JP, RP) {
        let lP;
        const wP = new BP;
        let IP = null,
          gP = null;
        return {
          plugins: {
            placeAgainstBeds: (0, SP.c)()
          },
          onCreate: PP => {
            lP = PP, document.body.classList.add(KJ), gP = (0, GP.e)(lP), IP = (0, sP.R)((0, AP.createElement)(dJ, {
              store: wP,
              votes: gP
            }), {
              content: (0, AP.createElement)(NP, {
                store: wP,
                variation: RP
              })
            })
          },
          onClose: () => {
            var PP, JP;
            document.body.classList.remove(KJ), null === (PP = IP) || void 0 === PP || PP(), IP = null, null === (JP = gP) || void 0 === JP || JP.dispose(), gP = null
          },
          onReceivedMessageFromServer: (PP, JP) => {
            if (wP.Xg(PP, JP), PP === fP) {
              var RP;
              const PP = wP.get("lobby").wire;
              null === (RP = gP) || void 0 === RP || RP.onCards("lobby" === PP[0] ? PP[7] : [])
            }
          },
          onPlayerAltAction: (PP, JP, RP, AP, fP, sP) => {
            ((PP, JP) => {
              if (!JP || "Mesh" !== lP.getEntityType(JP)) return;
              const RP = lP.getEntityName(JP);
              "Upgrades" === RP ? lP.openShop(PP, !1, "Upgrades") : "Items" === RP && lP.openShop(PP, !1, "Recommended")
            })(PP, sP)
          }
        }
      }
  },
  37173: (PP, JP, RP) => {
    RP.d(JP, {
      B: () => jP,
      F: () => lP,
      I: () => IP,
      K: () => xP,
      b: () => sP,
      d: () => fP,
      h: () => GP,
      k: () => gP,
      l: () => wP,
      o: () => SP,
      s: () => yP,
      w: () => zP,
      x: () => LP
    });
    var AP = RP(457);
    const fP = "bedwarsHud:",
      sP = ["Coal", "Iron Bar", "Diamond", "Moonstone"];

    function SP(PP) {
      if ("" !== PP) return {
        "--team": (0, AP.db)(PP),
        "--teamText": (0, AP.eb)(PP)
      }
    }

    function GP(PP) {
      return `${(0,AP.$)(PP)} Bed`
    }

    function lP(PP) {
      const JP = /^_?(\w+) Bed$/.exec(PP);
      return JP ? (0, AP.T)(JP[1]) : null
    }

    function wP(PP, JP) {
      return PP(`${fP}team_${JP}`)
    }

    function IP(PP, JP) {
      return [...PP.filter((PP => {
        let [RP] = PP;
        return RP === JP
      })), ...PP.filter((PP => {
        let [RP] = PP;
        return RP !== JP
      }))]
    }

    function gP(PP, JP) {
      return PP(`${fP}phase_${JP}`)
    }

    function jP(PP) {
      switch (PP) {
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
    const vP = new Set(["armour", "damage", "generator"]);

    function yP(PP, JP, RP) {
      return vP.has(JP) ? PP(`${fP}upgrade_${JP}`, {
        level: (0, AP.W)(RP)
      }) : PP("alarm" === JP && RP >= 2 ? `${fP}upgrade_recallAlarm` : `${fP}upgrade_${JP}`)
    }

    function zP(PP) {
      return PP.chest ? null : sP.map((JP => {
        let RP = 0;
        for (const fP of PP.player) {
          var AP;
          if ((null === fP || void 0 === fP ? void 0 : fP.name) === JP) RP += null !== (AP = fP.amount) && void 0 !== AP ? AP : 1
        }
        return RP
      })).join(",")
    }

    function pP(PP) {
      return PP.split(",").map(Number)
    }

    function xP(PP, JP) {
      const RP = null === JP ? void 0 : pP(JP);
      return Object.fromEntries(sP.map(((JP, AP) => {
        var fP;
        const sP = PP[JP],
          SP = null !== (fP = null === sP || void 0 === sP ? void 0 : sP.amount) && void 0 !== fP ? fP : 0,
          GP = null === sP || void 0 === sP ? void 0 : sP.inventoryAmount;
        return [JP, RP && void 0 !== GP ? Math.max(0, SP + RP[AP] - GP) : SP]
      })))
    }

    function LP(PP, JP) {
      const RP = pP(JP);
      return sP.every(((JP, AP) => {
        var fP;
        return (null === (fP = PP[JP]) || void 0 === fP ? void 0 : fP.inventoryAmount) === RP[AP]
      }))
    }
  },
  41970: (PP, JP, RP) => {
    RP.d(JP, {
      c: () => GP
    });
    var AP = RP(457),
      fP = RP(40815),
      sP = RP(6113);
    const SP = ["Leaf Bed", "_Leaf Bed Head", ...AP.id.flatMap((PP => [`${PP} Bed`, `_${PP} Bed Head`, `${PP} Strongbed`, `_${PP} Strongbed Head`]))];

    function GP() {
      let PP;
      return {
        onCreate(JP) {
          PP = JP
        },
        altVetoBlocks: SP,
        onPlayerAttemptAltAction(JP, RP, AP, SP, GP, lP) {
          var wP;
          if ((0, fP.d)(PP.getMetaInfo(GP).rootName) && !PP.isEntityInteractable(lP) && (0, sP.d)(null === (wP = PP.hsP(JP)) || void 0 === wP ? void 0 : wP.typeObj.type)) return "preventAction"
        }
      }
    }
  },
  43384: (PP, JP, RP) => {
    RP.d(JP, {
      d: () => GP
    });
    var AP = RP(1337),
      fP = RP.n(AP),
      sP = RP(40473),
      SP = RP(1536);

    function GP(PP) {
      let {
        place: JP,
        hidden: RP = !1,
        children: AP
      } = PP;
      return "OverHotbar" !== JP ? (0, SP.jsx)("div", {
        className: fP()("ClientGameCentreSlot", JP, {
          Hidden: RP
        }),
        children: AP
      }) : (0, SP.jsx)(sP.f, {
        children: (0, SP.jsx)("div", {
          className: "ClientGameOverHotbar",
          children: (0, SP.jsx)("div", {
            className: "ClientGameCentreSlot OverHotbar",
            children: AP
          })
        })
      })
    }
  },
  43364: (PP, JP, RP) => {
    RP.d(JP, {
      c: () => SP
    });
    var AP = RP(2460),
      fP = RP(43350),
      sP = RP(1536);

    function SP(PP) {
      let {
        status: JP,
        cards: RP
      } = PP;
      const SP = (0, AP.l)("localPlayerAlive");
      return (0, fP.m)() ? null : (0, sP.jsxs)(sP.Fragment, {
        children: [JP, SP && RP]
      })
    }
  },
  43366: (PP, JP, RP) => {
    RP.d(JP, {
      c: () => zP,
      d: () => xP,
      h: () => vP,
      j: () => pP
    });
    var AP = RP(71),
      fP = RP(1337),
      sP = RP.n(fP),
      SP = RP(1706),
      GP = RP(37305),
      lP = RP(40511),
      wP = RP(16),
      IP = RP(1442),
      gP = RP(1536);
    const jP = 10;

    function vP(PP) {
      let {
        waiting: JP,
        startsAt: RP,
        children: fP
      } = PP;
      const [sP, SP] = (0, AP.useState)(null), [lP, wP] = (0, AP.useState)(null), {
        top: IP
      } = (0, GP.s)(sP, lP);
      return (0, gP.jsx)("div", {
        ref: wP,
        className: "LobbyStatusContainer",
        style: null === IP ? void 0 : {
          top: IP
        },
        children: (0, gP.jsxs)("div", {
          ref: SP,
          className: "LobbyStatus",
          children: [(0, gP.jsx)(yP, {
            waiting: JP,
            startsAt: RP
          }), void 0 !== fP && (0, gP.jsx)("div", {
            className: "LobbyStatusRow",
            children: fP
          })]
        })
      })
    }

    function yP(PP) {
      let {
        waiting: JP,
        startsAt: RP
      } = PP;
      const {
        t: AP
      } = (0, IP.A)(), fP = (0, lP.g)(JP ? 0 : RP);
      return (0, gP.jsxs)("div", {
        className: "LobbyCountdown",
        children: [JP && (0, gP.jsx)("span", {
          className: "LobbyCountdownLabel",
          children: AP("clientGameLobby:waiting")
        }), !JP && (0, gP.jsxs)(gP.Fragment, {
          children: [(0, gP.jsx)("span", {
            className: "LobbyCountdownLabel",
            children: AP("clientGameLobby:startingIn")
          }), (0, gP.jsx)("span", {
            className: sP()("LobbyCountdownTime", {
              Soon: fP < jP
            }),
            children: (0, lP.b)(fP)
          })]
        })]
      })
    }

    function zP(PP) {
      let {
        count: JP,
        cap: RP,
        mine: AP,
        style: fP,
        label: SP,
        className: GP,
        title: lP
      } = PP;
      const {
        t: wP
      } = (0, IP.A)();
      return (0, gP.jsxs)("span", {
        className: sP()("LobbyPad", GP, {
          Mine: AP,
          Full: JP >= RP
        }),
        style: fP,
        title: lP,
        children: [SP, (0, gP.jsx)("span", {
          className: "LobbyPadCount",
          children: wP("clientGameLobby:teamCount", {
            count: JP,
            cap: RP
          })
        })]
      })
    }

    function pP(PP) {
      let {
        onPad: JP
      } = PP;
      const {
        t: RP
      } = (0, IP.A)(), {
        isTouchScreen: AP
      } = (0, wP.q)(["isTouchScreen"]);
      return (0, gP.jsx)("span", {
        className: "LobbyTeamHint",
        children: RP(AP ? "clientGameLobby:teamHintTouch" : JP ? "clientGameLobby:teamHintSwitch" : "clientGameLobby:teamHintPick")
      })
    }

    function xP(PP) {
      let {
        count: JP,
        max: RP
      } = PP;
      const {
        t: AP
      } = (0, IP.A)();
      return (0, gP.jsxs)("span", {
        className: "LobbyPlayers",
        children: [(0, gP.jsx)(SP.b, {
          name: "user-group"
        }), AP("clientGameLobby:players", {
          count: JP,
          max: RP
        })]
      })
    }
  },
  43338: (PP, JP, RP) => {
    RP.d(JP, {
      d: () => SP,
      e: () => lP
    });
    var AP = RP(43340),
      fP = RP(42420),
      sP = RP(23);
    const SP = "clientGame:mapVote";
    class GP {
      constructor(PP, JP) {
        this.lg = PP, this.api = JP, this.view = {
          hidden: !1,
          pending: null
        }, this.unsent = !1, this.spacingTimer = null, this.cardsKey = "", this.pendingTimer = null, this.vote = PP => {
          this.unsent = !0, this.set({
            hidden: !0,
            pending: PP
          }), this.flush()
        }, this.addMap = (PP, JP) => {
          this.api.sendMessageToServer(AP.g, {
            lobbyMapKey: PP,
            shownPrice: JP
          })
        }, this.showAddMap = PP => {
          this.api.sendMessageToServer(AP.k, {
            shown: PP
          })
        }, this.setHidden = PP => {
          this.set({
            ...this.view,
            hidden: PP
          })
        }
      }
      getView() {
        return this.view
      }
      onCards(PP) {
        const JP = PP.map((PP => PP[0])).join("\n");
        if (JP !== this.cardsKey) return this.cardsKey = JP, this.unsent = !1, void this.set({
          hidden: !1,
          pending: null
        });
        const RP = this.view.pending;
        if (null === RP) return;
        const AP = PP.find((PP => PP[0] === RP));
        (!AP || AP[6] && !this.unsent) && (this.unsent = !1, this.set({
          ...this.view,
          pending: null
        }))
      }
      dispose() {
        this.clearPendingTimer(), null !== this.spacingTimer && (clearTimeout(this.spacingTimer), this.spacingTimer = null)
      }
      flush() {
        const PP = this.view.pending;
        this.unsent && null !== PP && null === this.spacingTimer && (this.unsent = !1, this.api.sendMessageToServer(AP.l, {
          lobbyMapKey: PP
        }), this.spacingTimer = setTimeout((() => {
          this.spacingTimer = null, this.flush()
        }), 1e3), this.clearPendingTimer(), this.pendingTimer = setTimeout((() => {
          this.pendingTimer = null, this.unsent || this.view.pending !== PP || this.set({
            ...this.view,
            pending: null
          })
        }), fP.b))
      }
      clearPendingTimer() {
        null !== this.pendingTimer && (clearTimeout(this.pendingTimer), this.pendingTimer = null)
      }
      set(PP) {
        this.view = PP, this.lg(PP)
      }
    }

    function lP(PP) {
      return new GP((PP => {
        sP.m.lg(SP, PP, !0)
      }), PP)
    }
  },
  43370: (PP, JP, RP) => {
    RP.d(JP, {
      e: () => jJ
    });
    var AP = RP(71),
      fP = RP(1337),
      sP = RP.n(fP),
      SP = RP(43340),
      GP = RP(40473),
      lP = RP(1706),
      wP = RP(37115),
      IP = RP(2486),
      gP = RP(2475),
      jP = RP(6957),
      vP = RP(3816),
      yP = RP(2367),
      zP = RP(6177),
      pP = RP(4739),
      xP = RP(1781),
      LP = RP(1548),
      HP = RP(1554),
      ZP = RP(16),
      nP = RP(2460),
      DP = RP(1442),
      TP = RP(1817),
      hP = RP(43338),
      aP = RP(997),
      YP = RP(151);
    const iP = {
      [SP.c]: {
        price: 150,
        games: ["bedwars", "shooting"],
        liveFlag: aP.s
      }
    };
    new RegExp("^[A-Za-z0-9_-]{1,64}$");

    function WP(PP) {
      var JP;
      let RP = arguments.length > 1 && void 0 !== arguments[1] ? arguments[1] : iP;
      return null !== (JP = (0, YP.b)(RP, PP)) && void 0 !== JP ? JP : null
    }
    var mP = RP(42420),
      OP = RP(2060),
      rP = RP(4278);
    var XP = RP(3825),
      oP = RP(2404),
      NP = RP(1600),
      cP = RP(1500),
      FP = RP(4214),
      kP = RP(1536);
    const qP = 1e4,
      eP = 6e4;
    let dP = null;

    function KP() {
      var PP, JP;
      return null !== (PP = null === (JP = WP(SP.c)) || void 0 === JP ? void 0 : JP.price) && void 0 !== PP ? PP : null
    }

    function BP(PP, JP, RP, fP) {
      const {
        t: sP
      } = (0, DP.A)(), [GP, lP] = (0, AP.useState)(!1), [wP, IP] = (0, AP.useState)(!1), gP = fP && "open" === (null === PP || void 0 === PP ? void 0 : PP[0]) ? PP[1] : null, jP = fP && "pending" === (null === PP || void 0 === PP ? void 0 : PP[0]);
      (0, AP.useEffect)((() => {
        if (!fP) return;
        JP.showAddMap(!0);
        const PP = setInterval((() => {
          JP.showAddMap(!0)
        }), qP);
        return () => {
          clearInterval(PP), JP.showAddMap(!1)
        }
      }), [fP, JP]), (0, AP.useEffect)((() => {
        if (!wP) return;
        const PP = setTimeout((() => {
          IP(!1)
        }), mP.b);
        return () => {
          clearTimeout(PP)
        }
      }), [wP, PP]);
      const vP = jP || void 0 !== PP && null !== PP && "open" !== PP[0];
      (0, AP.useEffect)((() => {
        vP && wP && IP(!1)
      }), [vP, wP]), (0, AP.useEffect)((() => {
        null === gP && lP(!1)
      }), [gP]);
      return {
        maps: gP,
        adding: jP || wP,
        pickerOpen: GP && null !== gP,
        pressAdd: () => {
          (0, OP.i)({
            id: "map_vote.add_map"
          }), lP(!0)
        },
        pressBack: () => {
          (0, OP.i)({
            id: "map_vote.add_map_back"
          }), lP(!1)
        },
        buy: PP => {
          const [AP, fP, GP] = PP;
          (0, OP.i)({
            id: "map_vote.add_map_pick",
            value: AP
          });
          const wP = function() {
            var PP, JP;
            const RP = null !== (PP = null === (JP = FP.premiumCurrencyWalletStore.getState().data) || void 0 === JP ? void 0 : JP.balance) && void 0 !== PP ? PP : null,
              AP = KP();
            if (null === RP || null === AP) return null;
            return RP < AP ? "short" : "decline"
          }();
          (async function(PP, JP, RP) {
            const AP = WP(PP);
            return null === AP ? null : await (0, rP.i)(JP, RP, AP.price, `inGameItem:${PP}`) ? AP.price : null
          })(SP.c, sP("mapPick:confirmTitle", {
            map: fP
          }), (0, kP.jsx)(QP, {
            name: fP,
            src: `/textures/games/${RP}/${GP}`
          })).then((PP => {
            (0, OP.i)({
              id: "map_vote.add_map_confirm",
              value: null !== PP ? "buy" : null !== wP && void 0 !== wP ? wP : "unknown"
            }), null !== PP && (lP(!1), IP(!0), JP.addMap(AP, PP))
          }))
        }
      }
    }

    function QP(PP) {
      let {
        name: JP,
        src: RP
      } = PP;
      const {
        t: AP
      } = (0, DP.A)();
      return (0, kP.jsxs)("div", {
        className: "MapAddConfirmCard",
        children: [(0, kP.jsx)("img", {
          alt: "",
          src: RP
        }), (0, kP.jsx)("div", {
          className: "MapAddConfirmName",
          children: JP
        }), (0, kP.jsx)("div", {
          className: "MapAddConfirmText",
          children: AP("mapPick:confirmText")
        })]
      })
    }

    function CP(PP) {
      let {
        price: JP
      } = PP;
      return (0, kP.jsxs)("span", {
        className: "MapAddPrice",
        children: [(0, kP.jsx)(XP.g, {}), JP]
      })
    }

    function MP(PP) {
      let {
        adding: JP,
        price: RP,
        onOpen: AP
      } = PP;
      const {
        t: fP
      } = (0, DP.A)();
      return (0, kP.jsxs)("button", {
        type: "button",
        className: "MapAddHeaderButton",
        disabled: JP,
        ...(0, TP.f)(AP, "pointerup"),
        children: [(0, kP.jsx)(lP.b, {
          name: "plus"
        }), fP(JP ? "mapPick:adding" : "mapPick:addMapShort"), !JP && (0, kP.jsx)(CP, {
          price: RP
        })]
      })
    }

    function UP(PP) {
      let {
        maps: JP,
        imageDir: RP,
        onPick: AP,
        onBack: fP
      } = PP;
      const {
        t: sP
      } = (0, DP.A)();
      return (0, kP.jsxs)("div", {
        className: "MapAddPicker",
        children: [(0, kP.jsxs)("div", {
          className: "MapVoteHeader MapAddPickerHeader",
          children: [(0, kP.jsx)("span", {
            className: "MapVoteTitle",
            children: sP("mapPick:pickTitle")
          }), (0, kP.jsxs)("button", {
            type: "button",
            className: "MapVoteHide",
            ...(0, TP.f)(fP, "pointerup"),
            children: [(0, kP.jsx)(lP.b, {
              name: "arrow-left"
            }), sP("mapPick:back")]
          })]
        }), (0, kP.jsx)("div", {
          className: "MapAddPickerMaps",
          children: JP.map((PP => {
            const [JP, fP, sP] = PP;
            return (0, kP.jsx)(tP, {
              name: fP,
              src: `/textures/games/${RP}/${sP}`,
              onPick: () => {
                AP(PP)
              }
            }, JP)
          }))
        })]
      })
    }

    function tP(PP) {
      let {
        name: JP,
        src: RP,
        onPick: fP
      } = PP;
      const [sP, SP] = (0, AP.useState)(!1);
      return (0, kP.jsxs)("button", {
        type: "button",
        className: "MapAddPickerMap",
        ...(0, TP.f)(fP, "pointerup"),
        children: [(0, kP.jsx)("span", {
          className: "MapAddPickerMapImage",
          children: !sP && (0, kP.jsx)("img", {
            alt: "",
            src: RP,
            onError: () => {
              SP(!0)
            }
          })
        }), (0, kP.jsx)("span", {
          className: "MapAddPickerMapName",
          children: JP
        })]
      })
    }

    function bP(PP) {
      var JP;
      let {
        addedBy: RP
      } = PP;
      const {
        t: AP
      } = (0, DP.A)(), fP = null === (JP = (0, nP.l)("players").byId[RP]) || void 0 === JP ? void 0 : JP.name, sP = fP ? AP("mapPick:addedBy", {
        player: (0, cP.h)(fP, oP.gameBridge.latest("hiddenPlayerNames"))
      }) : AP("mapPick:addedTag");
      return (0, kP.jsxs)("span", {
        className: "MapVoteCardAdded",
        children: [(0, kP.jsx)(lP.b, {
          name: "plus"
        }), (0, kP.jsx)("span", {
          className: "MapVoteCardAddedText",
          children: sP
        })]
      })
    }
    var VP = RP(4003),
      EP = RP(2556),
      uP = RP(5573),
      PJ = RP(1348),
      JJ = RP(23);
    const RJ = 4,
      AJ = 1e3,
      fJ = [".LobbyStatus"],
      sJ = [...fJ, ".ChatIconWrapper", ".ChatInputWrapper"],
      SJ = [...sJ, ".InGameUi .TopRightIcons", ".InGameUi .TopRightElementsRight"],
      GJ = [".BottomMiddleElements > *", "#clientGameHud-bottom > *", ".MiddleTextBottom .MiddleText", ".ControlsTutorialDiv"],
      lJ = [...GJ, ".HotBarContainer.Touch .TouchInventoryKey"];
    const wJ = "mapVoteStrip",
      IJ = 8;

    function gJ() {
      const PP = (0, LP.o)();
      return 1 === PP.length && PP[0] === wJ && ((0, LP.p)(wJ), !0)
    }

    function jJ(PP) {
      var JP, RP, fP, jP, vP;
      let {
        maps: LP,
        myVoteWeight: nP,
        votes: YP,
        imageDir: iP,
        mutationLabel: WP,
        className: mP,
        mapAdd: rP
      } = PP;
      const {
        t: XP
      } = (0, DP.A)(), oP = nP > 1, cP = (0, IP.e)(), FP = !oP && cP, [qP, QP] = (0, AP.useState)(null), CP = (0, xP.l)(hP.d, YP.getView()), {
        isTouchScreen: tP,
        openInGameMenuName: bP,
        openEverythingMenuName: IJ,
        loadingOverlayVisible: jJ
      } = (0, ZP.q)(["isTouchScreen", "openInGameMenuName", "openEverythingMenuName", "loadingOverlayVisible"]), yJ = function(PP, JP) {
        const [RP, fP] = (0, AP.useState)(null);
        return (0, AP.useLayoutEffect)((() => {
          if (!PP) return;
          const RP = () => {
            const RP = PP.getBoundingClientRect(),
              AP = PP => [...document.querySelectorAll(PP.join(","))].flatMap((PP => {
                const JP = PP.getBoundingClientRect(),
                  AP = (JP.left + JP.right) / 2,
                  fP = (0, EP.e)(PP) && !PP.closest(".HudPreviewStage");
                return JP.width > 0 && JP.height > 0 && AP > RP.left && AP < RP.right && fP ? [JP] : []
              })),
              sP = JP && matchMedia("(orientation: portrait)").matches,
              SP = JP && ((0, PJ.m)(window.innerWidth, window.innerHeight) || matchMedia(PJ.e).matches);
            let GP = sP ? sJ : fJ;
            SP && (GP = SJ);
            let lP = 0;
            for (const PP of AP(GP)) lP = Math.max(lP, PP.bottom);
            let wP = sP && !SP ? window.innerHeight / 2 : window.innerHeight;
            for (const PP of AP(SP ? GJ : lJ)) wP = Math.min(wP, PP.top);
            const IP = {
              top: lP + RJ,
              bottom: Math.max(lP + RJ, wP - RJ)
            };
            fP((PP => (null === PP || void 0 === PP ? void 0 : PP.top) === IP.top && PP.bottom === IP.bottom ? PP : IP))
          };
          let AP = 0;
          const sP = () => {
            cancelAnimationFrame(AP), AP = requestAnimationFrame(RP)
          };
          RP();
          const SP = setInterval(RP, AJ);
          window.addEventListener("resize", sP);
          const GP = [(0, JJ.o)(VP.f, sP), (0, JJ.o)(uP.e, sP)];
          return () => {
            clearInterval(SP), cancelAnimationFrame(AP), window.removeEventListener("resize", sP);
            for (const PP of GP) PP()
          }
        }), [PP, JP]), RP
      }(qP, tP), zJ = function() {
        const PP = !1,
          [JP, RP] = (0, AP.useState)(!0 === dP);
        return (0, AP.useEffect)((() => {
          let PP = !0;
          return (0, NP.m)(aP.s, {
            maxAgeMs: eP
          }).catch((() => null)).then((JP => {
            dP = null !== JP && void 0 !== JP ? JP : dP, PP && RP(!0 === dP)
          })), () => {
            PP = !1
          }
        }), [PP]), JP
      }(), pJ = BP(rP, YP, iP, zJ), xJ = KP(), LJ = zJ && null !== xJ && (null !== pJ.maps || pJ.adding), HJ = null !== bP || null !== IJ;
      ! function(PP) {
        const JP = (0, AP.useRef)(!1);
        (0, AP.useEffect)((() => {
          PP && !JP.current && (JP.current = !0, (0, OP.i)({
            id: "map_vote.add_map_shown"
          }))
        }), [PP])
      }(LJ && !pJ.adding && !CP.hidden && !jJ && !HJ);
      const ZJ = (0, pP.d)(),
        nJ = !tP && !CP.hidden && !HJ && !ZJ;
      (0, zP.e)(!0, nJ, wJ, !0);
      const DJ = nJ && !jJ;
      (0, AP.useEffect)((() => {
        if (!DJ) return;
        const PP = PP => {
          var JP;
          PP.isTrusted && "mouse" === PP.pointerType && PP.target === (null === (JP = (0, HP.U)().gameRender()) || void 0 === JP ? void 0 : JP.canvas) && gJ() && YP.setHidden(!0)
        };
        return window.addEventListener("pointerdown", PP, {
          capture: !0
        }), () => {
          window.removeEventListener("pointerdown", PP, {
            capture: !0
          })
        }
      }), [DJ, YP]);
      const TJ = FP && !jJ;
      (0, AP.useEffect)((() => {
        TJ && (0, gP.e)()
      }), [TJ]);
      const hJ = null !== (JP = null !== (RP = CP.pending) && void 0 !== RP ? RP : null === (fP = LP.find((PP => PP[6]))) || void 0 === fP ? void 0 : fP[0]) && void 0 !== JP ? JP : null,
        aJ = null !== (jP = null === (vP = LP.find((PP => PP[0] === hJ))) || void 0 === vP ? void 0 : vP[1]) && void 0 !== jP ? jP : null;
      return jJ ? null : CP.hidden ? (0, kP.jsx)(GP.f, {
        children: (0, kP.jsxs)("button", {
          type: "button",
          className: "MapVoteChip",
          "data-over-keys": "",
          ...(0, TP.f)((() => {
            YP.setHidden(!1)
          }), "pointerup"),
          children: [(0, kP.jsx)("span", {
            className: "MapVoteChipLabel",
            children: XP("clientGameLobby:mapVote")
          }), (0, kP.jsx)("span", {
            className: "MapVoteChipVote",
            children: null !== aJ && void 0 !== aJ ? aJ : XP("clientGameLobby:notVoted")
          }), !tP && (0, kP.jsxs)("span", {
            className: "MapVoteChipShop",
            children: [XP("clientGameLobby:voteInShop"), (0, kP.jsx)(yP.b, {
              noaAction: "OpenShop",
              padHidesKey: !0
            })]
          }), (0, kP.jsx)(lP.b, {
            name: "angle-up"
          })]
        })
      }) : (0, kP.jsx)("div", {
        className: sP()("MapVoteOverlay", {
          Touch: tP
        }),
        style: null === yJ ? void 0 : {
          top: yJ.top,
          height: yJ.bottom - yJ.top
        },
        children: (0, kP.jsxs)("div", {
          ref: QP,
          className: sP()("MapVoteStrip", mP, {
            Touch: tP
          }),
          children: [(0, kP.jsxs)("div", {
            className: "MapVoteHeader",
            children: [(0, kP.jsx)("span", {
              className: "MapVoteTitle",
              children: XP("clientGameLobby:voteTitle")
            }), (0, kP.jsx)("span", {
              className: "MapVoteHint",
              children: XP("clientGameLobby:voteHint")
            }), FP && (0, kP.jsx)(wP.d, {
              title: XP("hyperMapVote:popupTitle"),
              compact: !0,
              analyticsClick: {
                id: "map_vote.get_hyper",
                value: "strip"
              },
              touchPressOn: "pointerup",
              onClick: () => {
                (0, gP.d)()
              }
            }), LJ && (0, kP.jsx)(MP, {
              adding: pJ.adding,
              price: xJ,
              onOpen: () => {
                pJ.adding || pJ.pressAdd()
              }
            }), (0, kP.jsxs)("button", {
              type: "button",
              className: "MapVoteHide",
              ...(0, TP.f)((() => {
                YP.setHidden(!0)
              }), "pointerup"),
              children: [XP("clientGameLobby:hide"), (0, kP.jsx)(lP.b, {
                name: "angle-down"
              })]
            })]
          }), oP && (0, kP.jsx)("div", {
            className: "MapVoteHyperLine",
            children: XP("hyperMapVote:yourVoteCounts")
          }), pJ.pickerOpen && null !== pJ.maps && (0, kP.jsx)(UP, {
            maps: pJ.maps,
            imageDir: iP,
            onPick: pJ.buy,
            onBack: pJ.pressBack
          }), (0, kP.jsx)("div", {
            className: "MapVoteCards",
            hidden: pJ.pickerOpen,
            style: {
              "--map-cards": LP.length
            },
            children: LP.map(((PP, JP) => (0, kP.jsx)(vJ, {
              map: PP,
              chance: (0, SP.m)(LP, JP),
              mine: hJ === PP[0],
              onVote: PP => {
                YP.vote(PP), gJ()
              },
              showHeads: !tP,
              imageDir: iP,
              mutationLabel: WP(PP[3]),
              addShown: zJ
            }, PP[0])))
          })]
        })
      })
    }

    function vJ(PP) {
      let {
        map: JP,
        chance: RP,
        mine: fP,
        onVote: SP,
        showHeads: GP,
        imageDir: wP,
        mutationLabel: IP,
        addShown: gP
      } = PP;
      const {
        t: vP
      } = (0, DP.A)(), [yP, zP, pP, , xP, , , LP, HP, ZP] = JP, [nP, hP] = (0, AP.useState)(!1);
      return (0, kP.jsxs)("button", {
        type: "button",
        className: sP()("MapVoteCard", {
          Mine: fP
        }),
        "aria-pressed": fP,
        ...(0, TP.f)((() => {
          fP || SP(yP)
        }), "pointerup"),
        children: [(0, kP.jsxs)("div", {
          className: "MapVoteCardImage",
          children: [null !== HP && (0, kP.jsx)(jP.e, {
            game: {
              schematicId: HP
            }
          }), null === HP && !nP && (0, kP.jsx)("img", {
            alt: "",
            src: `/textures/games/${wP}/${pP}`,
            onError: () => {
              hP(!0)
            }
          }), xP && (0, kP.jsx)("span", {
            className: "MapVoteCardNew",
            children: vP("clientGameLobby:new")
          }), ZP && gP && (0, kP.jsx)(bP, {
            addedBy: ZP
          }), null !== IP && (0, kP.jsx)("span", {
            className: "MapVoteCardMutation",
            children: IP
          }), !fP && (0, kP.jsx)("span", {
            className: "MapVoteCardVoteLabel",
            children: vP("clientGameLobby:vote")
          }), fP && (0, kP.jsx)("span", {
            className: "MapVoteCardCheck",
            children: (0, kP.jsx)(lP.b, {
              name: "check"
            })
          })]
        }), (0, kP.jsxs)("div", {
          className: "MapVoteCardInfo",
          children: [(0, kP.jsx)("span", {
            className: "MapVoteCardName",
            children: zP
          }), (0, kP.jsxs)("span", {
            className: "MapVoteCardVotes",
            children: [LP.length, (0, kP.jsx)(lP.b, {
              name: "user"
            })]
          })]
        }), (0, kP.jsx)("div", {
          className: "MapVoteCardBar",
          children: (0, kP.jsx)("i", {
            style: {
              width: `${RP}%`
            }
          })
        }), (0, kP.jsxs)("div", {
          className: "MapVoteCardFooter",
          children: [GP && (0, kP.jsx)(yJ, {
            voters: LP
          }), (0, kP.jsx)("span", {
            className: "MapVoteCardChance",
            children: vP("clientGameLobby:chance", {
              percent: RP
            })
          })]
        })]
      })
    }

    function yJ(PP) {
      let {
        voters: JP
      } = PP;
      const RP = (0, nP.l)("players");
      return (0, kP.jsx)("span", {
        className: "MapVoteCardHeads",
        children: JP.slice(0, IJ).map((PP => {
          var JP;
          const AP = null === (JP = RP.byId[PP]) || void 0 === JP ? void 0 : JP.cosmetics;
          return AP && (0, kP.jsx)(vP.b, {
            cosmetics: AP
          }, PP)
        }))
      })
    }
  },
  43347: (PP, JP, RP) => {
    RP.d(JP, {
      f: () => jP,
      b: () => yP,
      c: () => vP
    });
    var AP = RP(1337),
      fP = RP.n(AP),
      sP = RP(1706),
      SP = RP(1784),
      GP = RP(6166),
      lP = RP(6963),
      wP = RP(3902),
      IP = RP(43350),
      gP = RP(1536);

    function jP(PP) {
      let {
        titleId: JP,
        title: RP,
        meta: AP,
        leading: lP,
        className: IP,
        children: jP,
        footer: vP
      } = PP;
      return (0, gP.jsx)(GP.e, {
        close: wP.s,
        togglePointerLock: !1,
        className: "MatchBoardOverlay",
        children: (0, gP.jsxs)("section", {
          className: fP()("MatchBoard", IP),
          role: "dialog",
          "aria-modal": "true",
          "aria-labelledby": JP,
          children: [(0, gP.jsxs)("header", {
            className: "MatchBoardHeader",
            children: [lP, (0, gP.jsxs)("h2", {
              id: JP,
              className: "SmallTextBold",
              children: [(0, gP.jsx)(sP.b, {
                name: "list"
              }), RP]
            }), (0, gP.jsx)("div", {
              className: "MatchBoardMeta SmallTextBold",
              children: AP
            }), (0, gP.jsx)(SP.g, {
              className: "MatchBoardClose",
              onClick: wP.s
            })]
          }), (0, gP.jsx)("div", {
            className: "MatchBoardColumns",
            children: jP
          }), vP && (0, gP.jsx)("footer", {
            className: "MatchBoardFooter SmallTextBold",
            children: vP
          })]
        })
      })
    }

    function vP(PP) {
      let {
        columns: JP,
        teamStyle: RP,
        rows: AP,
        getRowKey: sP,
        renderRow: SP,
        className: GP
      } = PP;
      return (0, gP.jsx)("div", {
        className: fP()("MatchBoardColumn", GP),
        style: RP,
        children: (0, gP.jsx)(lP.c, {
          className: fP()("MatchBoardTable", {
            Team: void 0 !== RP
          }),
          columns: JP,
          rows: AP,
          getRowKey: sP,
          renderRow: SP
        })
      })
    }

    function yP(PP) {
      let {
        playerId: JP,
        name: RP,
        mine: AP,
        dead: sP,
        values: SP,
        lead: GP,
        note: lP,
        style: wP
      } = PP;
      return (0, gP.jsxs)("tr", {
        className: fP()({
          Mine: AP,
          Dead: sP
        }),
        style: wP,
        children: [(0, gP.jsx)("td", {
          children: (0, gP.jsxs)("span", {
            className: "MatchBoardName",
            children: [GP, (0, gP.jsx)(IP.e, {
              playerId: JP
            }), (0, gP.jsx)("span", {
              className: "MatchBoardNameText",
              children: RP
            }), lP && (0, gP.jsx)("small", {
              className: "MatchBoardNote",
              children: lP
            })]
          })
        }), SP.map(((PP, JP) => (0, gP.jsx)("td", {
          children: PP
        }, JP)))]
      })
    }
  },
  43411: (PP, JP, RP) => {
    RP.d(JP, {
      e: () => wP
    });
    var AP = RP(1337),
      fP = RP.n(AP),
      sP = RP(1706),
      SP = RP(1536);
    const GP = 19,
      lP = 2 * Math.PI * GP;

    function wP(PP) {
      let {
        secondsLeft: JP,
        totalSeconds: RP,
        done: AP,
        className: wP
      } = PP;
      const IP = RP > 0 ? Math.min(1, JP / RP) : 0;
      return (0, SP.jsxs)("div", {
        className: fP()("MatchCountdownRing", wP),
        children: [(0, SP.jsxs)("svg", {
          viewBox: "0 0 44 44",
          children: [(0, SP.jsx)("circle", {
            className: "MatchCountdownRingTrack",
            cx: "22",
            cy: "22",
            r: GP
          }), (0, SP.jsx)("circle", {
            className: "MatchCountdownRingFill",
            cx: "22",
            cy: "22",
            r: GP,
            strokeDasharray: lP,
            strokeDashoffset: lP * (1 - (AP ? 0 : IP))
          })]
        }), (0, SP.jsxs)("b", {
          className: "FullyFancyText",
          children: [AP && (0, SP.jsx)(sP.b, {
            name: "check"
          }), !AP && JP]
        })]
      })
    }
  },
  43405: (PP, JP, RP) => {
    RP.d(JP, {
      d: () => GP
    });
    var AP = RP(1706),
      fP = RP(43411),
      sP = RP(43350),
      SP = RP(1536);

    function GP(PP) {
      let {
        killerId: JP,
        eyebrow: RP,
        title: GP,
        detail: lP,
        state: wP
      } = PP;
      return (0, SP.jsxs)("div", {
        className: "MatchDeathKiller",
        children: [null !== JP && (0, SP.jsx)("div", {
          className: "MatchDeathHead",
          children: (0, SP.jsx)(sP.e, {
            playerId: JP
          })
        }), null === JP && (0, SP.jsx)("div", {
          className: "MatchDeathHead MatchDeathSkull",
          children: (0, SP.jsx)(AP.b, {
            name: "skull"
          })
        }), (0, SP.jsxs)("div", {
          className: "MatchDeathWho",
          children: [RP && (0, SP.jsx)("div", {
            className: "MatchDeathEyebrow SmallTextBold",
            children: RP
          }), (0, SP.jsx)("div", {
            className: "MatchDeathName FullyFancyText",
            children: GP
          }), lP && (0, SP.jsx)("div", {
            className: "MatchDeathDetail SmallTextBold",
            children: lP
          })]
        }), (0, SP.jsx)(fP.e, {
          secondsLeft: wP.secondsLeft,
          totalSeconds: wP.totalSeconds,
          done: wP.alive || wP.secondsLeft <= 0
        })]
      })
    }
  },
  43350: (PP, JP, RP) => {
    RP.d(JP, {
      e: () => gP,
      h: () => zP,
      i: () => yP,
      l: () => jP,
      m: () => vP,
      o: () => IP
    });
    var AP = RP(71),
      fP = RP(1337),
      sP = RP.n(fP),
      SP = RP(2460),
      GP = RP(3816),
      lP = RP(1500),
      wP = RP(1536);

    function IP() {
      const PP = (0, SP.l)("hiddenPlayerNames");
      return (0, AP.useCallback)((JP => "" === JP ? "" : (0, lP.h)(JP, PP)), [PP])
    }

    function gP(PP) {
      var JP;
      let {
        playerId: RP
      } = PP;
      const AP = null === (JP = (0, SP.l)("players").byId[RP]) || void 0 === JP ? void 0 : JP.cosmetics;
      return (0, wP.jsx)(GP.b, {
        cosmetics: null !== AP && void 0 !== AP ? AP : {}
      })
    }

    function jP() {
      return (0, SP.i)("players", (PP => PP.localId))
    }

    function vP() {
      return (0, SP.i)("connectedGame", (PP => PP.replay))
    }

    function yP(PP) {
      let {
        icon: JP,
        value: RP,
        label: AP,
        gold: fP = !1
      } = PP;
      return (0, wP.jsxs)("div", {
        className: "MatchStat",
        children: [(0, wP.jsxs)("b", {
          className: sP()("FullyFancyText", {
            Gold: fP
          }),
          children: [JP, RP]
        }), (0, wP.jsx)("span", {
          className: "SmallTextBold",
          children: AP
        })]
      })
    }

    function zP(PP) {
      let {
        children: JP
      } = PP;
      return (0, wP.jsx)("div", {
        className: "MatchResultsTitle FullyFancyText",
        children: JP
      })
    }
  },
  43402: (PP, JP, RP) => {
    RP.d(JP, {
      c: () => sP
    });
    var AP = RP(71),
      fP = RP(3902);

    function sP(PP) {
      (0, AP.useEffect)((() => {
        if (!PP) return;
        const JP = (0, fP.L)(fP.E);
        return () => {
          JP(), (0, fP.q)()
        }
      }), [PP])
    }
  },
  43398: (PP, JP, RP) => {
    RP.d(JP, {
      c: () => sP,
      e: () => SP
    });
    var AP = RP(71);
    const fP = 3e3;

    function sP(PP, JP) {
      return PP >= JP - fP
    }

    function SP(PP, JP) {
      var RP;
      const fP = (0, AP.useRef)(performance.now()),
        SP = (0, AP.useRef)(JP);
      !JP && SP.current && (fP.current = performance.now()), SP.current = JP;
      const GP = (0, AP.useRef)(null);
      return PP && sP(PP.at, fP.current) && (GP.current = {
        diedAt: fP.current,
        wire: PP.wire
      }), (null === (RP = GP.current) || void 0 === RP ? void 0 : RP.diedAt) === fP.current ? GP.current.wire : null
    }
  },
  43377: (PP, JP, RP) => {
    RP.d(JP, {
      c: () => lP
    });
    var AP = RP(71),
      fP = RP(37305),
      sP = RP(2160);
    const SP = "--clientGameKillfeedOffset",
      GP = .3;

    function lP(PP, JP) {
      (0, AP.useLayoutEffect)((() => {
        if (!PP || null === JP) return;
        let RP = null;
        const AP = PP => {
            RP = PP, null === PP ? document.body.style.removeProperty(SP) : document.body.style.setProperty(SP, `${PP}px`)
          },
          lP = () => {
            var JP;
            const SP = document.querySelector(".InGameUi .Killfeed");
            if (!SP) return void AP(null);
            const lP = GP * (0, sP.getRemInPx)(),
              wP = SP.getBoundingClientRect().top - (null !== (JP = RP) && void 0 !== JP ? JP : lP);
            AP(Math.max(Math.ceil(lP), Math.ceil(PP.getBoundingClientRect().bottom + fP.e - wP)))
          },
          wP = new ResizeObserver(lP);
        wP.observe(PP);
        const IP = document.querySelector(`.InGameUi .${fP.l}`);
        return IP && wP.observe(IP), lP(), window.addEventListener("resize", lP), () => {
          wP.disconnect(), window.removeEventListener("resize", lP), AP(null)
        }
      }), [PP, JP])
    }
  },
  43393: (PP, JP, RP) => {
    RP.d(JP, {
      e: () => fP
    });
    var AP = RP(71);

    function fP(PP) {
      const [JP, RP] = (0, AP.useReducer)((PP => PP + 1), 0);
      (0, AP.useEffect)((() => {
        const JP = PP - performance.now();
        if (0 === PP || JP <= 0) return;
        const AP = window.setTimeout(RP, Math.ceil(JP));
        return () => {
          window.clearTimeout(AP)
        }
      }), [PP, JP])
    }
  },
  43340: (PP, JP, RP) => {
    RP.d(JP, {
      c: () => GP,
      g: () => sP,
      k: () => SP,
      l: () => AP,
      m: () => fP
    });
    const AP = "lobbyMapVote";

    function fP(PP, JP) {
      const RP = PP.reduce(((PP, JP) => PP + JP[5]), 0);
      return 0 === RP ? 0 === PP.length ? 0 : Math.round(100 / PP.length) : Math.round(PP[JP][5] / RP * 100)
    }
    const sP = "lobbyMapAdd",
      SP = "lobbyMapAddShown",
      GP = "addMapToVote"
  }
};
Object.freeze(modules);
for (const PP in modules) Object.freeze(modules[PP]);