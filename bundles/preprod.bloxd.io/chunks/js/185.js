export const id = 185;
export const ids = [185];
export const modules = {
  36615: (II, RI, sI) => {
    sI.d(RI, {
      c: () => OI
    });
    var WI = sI(1872),
      QI = sI(1867),
      TI = sI(2596),
      eI = sI(2405),
      gI = sI(1575);

    function MI(II) {
      return Array.isArray(II) ? II.map((II => "object" === typeof II && "style" in II && II.style ? {
        ...II,
        style: {
          ...II.style,
          colour: void 0,
          color: void 0
        }
      } : II)) : II
    }

    function OI(II) {
      var RI, sI;
      let {
        title: OI,
        buttonText: lI,
        onClick: AI,
        analyticsClick: cI,
        touchPressOn: zI
      } = II;
      return (0, gI.jsxs)("div", {
        className: "ShopHyperOffer",
        "data-pad-focusable": !0,
        ...(0, WI.getAnalyticsClickAttributes)(cI),
        ...zI ? (0, QI.c)(AI, zI) : {
          onClick: AI
        },
        children: [(0, gI.jsx)(TI.e, {
          className: "ShopHyperOfferLogo"
        }), (0, gI.jsx)("div", {
          className: "ShopHyperOfferTitle",
          children: (0, gI.jsx)(eI.c, {
            text: null !== (RI = MI(OI)) && void 0 !== RI ? RI : ""
          })
        }), (0, gI.jsx)("div", {
          className: "ShopHyperOfferButton",
          children: (0, gI.jsx)(eI.c, {
            text: null !== (sI = MI(lI)) && void 0 !== sI ? sI : ""
          })
        })]
      })
    }
  },
  10843: (II, RI, sI) => {
    sI.d(RI, {
      b: () => MI
    });
    var WI = sI(30),
      QI = sI(2768),
      TI = sI(1703),
      eI = sI(1766),
      gI = sI(5682);
    const MI = async () => {
      if ((0, eI.h)()) {
        if (!0 !== await TI.NotificationProvider.showPromptPopup({
            title: "controller:menusLeaveGameTitle",
            confirmText: "controller:menusLeaveGameLeave",
            cancelText: "controller:menusLeaveGameStay",
            destructive: !0
          }).getResult() || "inGame" !== WI.b.get("gameState")) return
      }
      const II = await (0, gI.b)();
      "stay" !== II && "inGame" === WI.b.get("gameState") && ("save" === II && (0, gI.f)(), (0, QI.f)())
    }
  },
  42519: (II, RI, sI) => {
    sI.d(RI, {
      b: () => QI
    });
    const WI = 1e3;

    function QI(II, RI) {
      const sI = performance.now() + II;
      return 0 !== RI && Math.abs(sI - RI) < WI ? RI : sI
    }
  },
  42512: (II, RI, sI) => {
    sI.d(RI, {
      e: () => TI,
      h: () => eI
    });
    var WI = sI(35),
      QI = sI(1769);
    class TI {
      constructor(II, RI) {
        this.sliceEvent = II, this.slices = RI, this.seq = 0
      }
      get(II) {
        return this.slices[II]
      }
      set(II, RI) {
        this.slices[II] = RI, WI.m.QA(this.sliceEvent(II), RI, !0)
      }
      entry(II) {
        return {
          seq: ++this.seq,
          at: performance.now(),
          wire: II
        }
      }
    }

    function eI(II, RI) {
      return (0, QI.e)(II.sliceEvent(RI), (() => II.get(RI)))
    }
  },
  42485: (II, RI, sI) => {
    sI.r(RI), sI.d(RI, {
      default: () => YR
    });
    var WI = sI(73);
    const QI = "bedwarsLobby";
    var TI = sI(3878),
      eI = sI(41202),
      gI = sI(42490),
      MI = sI(1368),
      OI = sI.n(MI),
      lI = sI(406),
      AI = sI(1498),
      cI = sI(724),
      zI = sI(30),
      JI = sI(10843),
      qI = sI(2488),
      XI = sI(1747),
      wI = sI(2405),
      EI = sI(1829),
      kI = sI(1468),
      bI = sI(42502),
      xI = sI(42509),
      SI = sI(2579),
      HI = sI(39796),
      pI = sI(42512),
      vI = sI(36654),
      KI = sI(1575);
    const rI = "bedwarsOverlays:",
      dI = {
        void: `${rI}diedVoid`,
        fall: `${rI}diedFall`,
        mob: `${rI}diedMob`,
        other: "respawnPage:youDied"
      };

    function jI(II, RI) {
      return II(dI["player" === RI ? "other" : RI])
    }

    function nI(II, RI) {
      const [, sI, WI, QI, TI] = RI;
      return "spectated" === sI ? "" === QI ? II(`${rI}matchOver`) : II(`${rI}teamWins`, {
        team: (0, vI.m)(II, QI)
      }) : "win" === sI ? II(`${rI}victory`) : 0 === WI || TI.length <= 2 ? II(`${rI}defeat`) : II(`${rI}placeTitle`, {
        place: String(WI)
      })
    }

    function ZI(II) {
      var RI;
      const sI = null === (RI = (0, pI.h)(II, "hud").wire) || void 0 === RI ? void 0 : RI[0],
        {
          wire: WI,
          lobbyAt: QI
        } = (0, pI.h)(II, "roundEnd"),
        TI = (0, HI.k)(QI) > 0;
      return "ended" === sI && "roundEnd" === WI[0] && "spectated" !== WI[1] && TI ? WI : null
    }

    function LI(II) {
      let {
        result: RI
      } = II;
      const {
        t: sI
      } = (0, kI.H)(), WI = RI[3];
      return (0, KI.jsxs)("div", {
        className: OI()("BedwarsResultHeading", {
          Won: "win" === RI[1]
        }),
        children: [(0, KI.jsx)("div", {
          className: "BedwarsResultHeadingTitle FullyFancyText",
          children: nI(sI, RI)
        }), "" !== WI && (0, KI.jsx)("div", {
          className: "BedwarsResultHeadingWinner SmallTextBold",
          style: (0, vI.q)(WI),
          children: sI(`${rI}teamWins`, {
            team: (0, vI.m)(sI, WI)
          })
        })]
      })
    }

    function CI(II) {
      let {
        team: RI,
        gone: sI = !1
      } = II;
      return (0, KI.jsx)("span", {
        className: OI()("BedwarsBedIcon", {
          Gone: sI
        }),
        children: (0, KI.jsx)(SI.d, {
          itemName: (0, vI.j)(RI),
          amount: 0
        })
      })
    }

    function FI(II) {
      var RI;
      let {
        store: sI,
        variation: WI
      } = II;
      const {
        t: QI
      } = (0, kI.H)(), eI = (0, pI.h)(sI, "leaderboard"), gI = (0, pI.h)(sI, "spectators"), MI = (0, xI.x)(), [, AI = "", cI = "", qI = "", , wI = []] = null !== (RI = (0, pI.h)(sI, "hud").wire) && void 0 !== RI ? RI : [], SI = wI.filter((II => II[3] > 0)), HI = (0, vI.C)(SI, qI);
      return (0, KI.jsx)(bI.j, {
        titleId: "bedwarsBoardTitle",
        title: QI(`${rI}mode_${null!==WI&&void 0!==WI?WI:"4v4v4v4"}`),
        className: OI()("BedwarsBoard", {
          BedwarsBoardCols3: mI(wI.length)
        }),
        leading: (0, KI.jsxs)(EI.R, {
          className: "BedwarsBoardLeave",
          onClick: () => {
            (0, JI.b)()
          },
          children: [(0, KI.jsx)(XI.b, {
            name: "arrow-left"
          }), " ", QI(`${rI}leave`)]
        }),
        meta: (0, KI.jsxs)(KI.Fragment, {
          children: [AI && (0, KI.jsx)("span", {
            children: AI
          }), cI && (0, KI.jsx)("span", {
            className: "BedwarsBoardMutation",
            children: cI
          })]
        }),
        footer: (0, KI.jsxs)(KI.Fragment, {
          children: [(0, KI.jsx)("span", {
            className: "BedwarsBoardWatching",
            children: gI.length > 0 && (0, KI.jsxs)(KI.Fragment, {
              children: [(0, KI.jsx)(XI.b, {
                name: "eye"
              }), " ", QI(`${rI}watching`, {
                count: gI.length
              }), " ", (0, KI.jsx)("span", {
                className: "BedwarsBoardWatchingNames",
                children: gI.map(MI).join(", ")
              })]
            })
          }), (0, KI.jsx)(EI.g, {
            onClick: () => {
              (0, TI.n)(), zI.b.set({
                openEverythingMenuName: lI.p.LOBBY_LEADERBOARD
              })
            },
            children: QI(`${rI}lobbyAndPlayers`)
          })]
        }),
        children: HI.map((II => (0, KI.jsx)(iI, {
          team: II,
          mine: II[0] === qI,
          rows: eI.filter((RI => RI[2] === II[0]))
        }, II[0])))
      })
    }

    function iI(II) {
      let {
        team: [RI, sI, WI, , QI],
        mine: TI,
        rows: eI
      } = II;
      const {
        t: gI
      } = (0, kI.H)(), MI = (0, xI.x)(), lI = (0, xI.p)(), AI = (0, qI.g)("lobbyLeaderboardRows"), cI = (0, qI.g)("players"), zI = [{
        key: "name",
        header: (0, KI.jsxs)("span", {
          className: "MatchBoardTeam",
          children: [(0, KI.jsxs)("span", {
            className: "BedwarsBoardTeamName",
            children: [(0, KI.jsx)(CI, {
              team: RI,
              gone: "gone" === sI
            }), (0, vI.m)(gI, RI), TI && (0, KI.jsxs)("span", {
              className: "MatchBoardYou",
              children: [" \xb7 ", gI(`${rI}you`)]
            })]
          }), (0, KI.jsxs)("span", {
            className: "BedwarsBoardBed",
            children: ["gone" !== sI && (0, KI.jsxs)(KI.Fragment, {
              children: [(0, KI.jsx)(XI.b, {
                name: "check"
              }), " ", gI(`${rI}bed`)]
            }), "gone" === sI && !QI && gI(`${rI}alive`, {
              players: String(WI)
            }), "gone" === sI && QI && gI(`${rI}out`)]
          })]
        })
      }, {
        key: "kills",
        header: (0, KI.jsx)("abbr", {
          title: gI(`${rI}kills`),
          children: gI(`${rI}killsShort`)
        })
      }, {
        key: "finalKills",
        header: (0, KI.jsx)("abbr", {
          title: gI(`${rI}finalKills`),
          children: gI(`${rI}finalKillsShort`)
        })
      }, {
        key: "beds",
        header: (0, KI.jsx)("abbr", {
          title: gI(`${rI}bedsBroken`),
          children: gI(`${rI}bedsShort`)
        })
      }];
      return (0, KI.jsx)(bI.i, {
        className: OI()("BedwarsBoardCard", {
          Mine: TI
        }),
        columns: zI,
        teamStyle: (0, vI.q)(RI),
        rows: eI,
        getRowKey: II => II[0],
        renderRow: II => {
          let [RI, sI, , WI, QI, TI, eI] = II;
          return (0, KI.jsx)(bI.e, {
            playerId: RI,
            name: VI(cI.byId[RI], MI(sI)),
            mine: RI === lI,
            dead: "alive" !== eI,
            note: DI(AI[RI]),
            values: [WI, QI, TI]
          })
        }
      })
    }

    function mI(II) {
      return 3 === II || 5 === II || 6 === II
    }

    function VI(II, RI) {
      var sI;
      if ((null === II || void 0 === II ? void 0 : II.name) !== RI) return RI;
      const WI = null === (sI = II.cosmetics) || void 0 === sI ? void 0 : sI.nameColour;
      return (0, KI.jsx)(wI.c, {
        text: (0, AI.w)(II.ranks, RI, WI === cI.c ? void 0 : WI)
      })
    }

    function DI(II) {
      var RI, sI;
      const WI = null === II || void 0 === II || null === (RI = II.values) || void 0 === RI ? void 0 : RI.rank,
        QI = null === II || void 0 === II || null === (sI = II.values) || void 0 === sI ? void 0 : sI.mmrDisplay;
      return void 0 === WI || void 0 === QI ? null : (0, KI.jsxs)(KI.Fragment, {
        children: [(0, KI.jsx)(wI.c, {
          text: WI
        }), " \xb7 ", (0, KI.jsx)(wI.c, {
          text: QI
        })]
      })
    }
    var BI = sI(42519);
    const tI = ["bedDestroyed", "teamEliminated", "upgrade", "alarm", "death"];

    function fI(II) {
      return `bedwars:${II}`
    }
    class YI extends pI.e {
      constructor() {
        super(fI, {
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
      rA(II, RI) {
        switch (II) {
          case "bedwarsHud":
            return this.receiveHud(RI), !0;
          case QI: {
            const II = RI;
            return this.set("lobby", {
              wire: II,
              startsAt: "lobby" === II[0] ? (0, BI.b)(II[2], this.get("lobby").startsAt) : 0
            }), !0
          }
          case "bedwarsRoundEnd": {
            const II = RI;
            return this.set("roundEnd", {
              wire: II,
              lobbyAt: "roundEnd" === II[0] ? performance.now() + II[9] : 0
            }), !0
          }
          case "bedwarsLeaderboard": {
            const [II, sI] = RI;
            return this.set("leaderboard", II), this.set("spectators", sI), !0
          }
          case "bedwarsEvent":
            return this.receiveEvent(RI), !0;
          default:
            return !1
        }
      }
      receiveHud(II) {
        var RI;
        const sI = this.get("hud"),
          WI = (null === (RI = sI.wire) || void 0 === RI ? void 0 : RI[0]) === II[0];
        if (sI.wire && !WI && "lobby" === II[0]) {
          for (const II of tI) this.set(II, null);
          this.set("eliminations", [])
        }
        const QI = new Map(WI && sI.wire ? sI.wire[6].map(((II, RI) => {
            let [WI] = II;
            return [WI, sI.scheduleAt[RI]]
          })) : []),
          [TI, eI] = II[7];
        this.set("hud", {
          wire: II,
          scheduleAt: II[6].map((II => {
            var RI;
            let [sI, WI] = II;
            return (0, BI.b)(WI, null !== (RI = QI.get(sI)) && void 0 !== RI ? RI : 0)
          })),
          shrinkAt: "scheduled" === TI ? (0, BI.b)(eI, sI.shrinkAt) : 0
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
            const RI = this.entry(II);
            this.set("teamEliminated", RI), this.set("eliminations", [...this.get("eliminations"), RI]);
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
    var UI = sI(42521),
      GI = sI(42530),
      uI = sI(42535);

    function NI(II) {
      let {
        store: RI,
        votes: sI
      } = II;
      const WI = (0, pI.h)(RI, "lobby");
      if ("lobby" !== WI.wire[0]) return null;
      const QI = WI.wire;
      return (0, KI.jsx)(UI.e, {
        status: (0, KI.jsx)(aI, {
          wire: QI,
          startsAt: WI.startsAt
        }),
        cards: QI[7].length > 0 && (0, KI.jsx)(uI.e, {
          maps: QI[7],
          myVoteWeight: QI[8],
          votes: sI,
          imageDir: "bedwars",
          className: "BedwarsVoteStrip",
          mutationLabel: II => "" === II ? null : II
        })
      })
    }
    const aI = (0, WI.memo)((function(II) {
      let {
        wire: RI,
        startsAt: sI
      } = II;
      const [, WI, , QI, TI, eI, gI] = RI, {
        t: MI
      } = (0, kI.H)();
      return (0, KI.jsxs)(GI.i, {
        waiting: "waiting" === WI,
        startsAt: sI,
        children: [eI.length > 0 && (0, KI.jsxs)("span", {
          className: "BedwarsLobbyTeams",
          children: [(0, KI.jsx)("span", {
            className: "BedwarsLobbyPads",
            children: eI.map((II => {
              let [RI, sI, WI] = II;
              return (0, KI.jsx)(GI.e, {
                className: "BedwarsLobbyPad",
                label: gI === RI ? (0, vI.m)(MI, RI) : void 0,
                title: (0, vI.m)(MI, RI),
                count: sI,
                cap: WI,
                mine: gI === RI,
                style: (0, vI.q)(RI)
              }, RI)
            }))
          }), (0, KI.jsx)(GI.m, {
            onPad: "" !== gI
          })]
        }), 0 === eI.length && (0, KI.jsx)(GI.g, {
          count: QI,
          max: TI
        })]
      })
    }));
    var oI = sI(1825),
      PI = sI(39672),
      yI = sI(36787),
      hI = sI(42539),
      IR = sI(42541);

    function RR(II) {
      let {
        moments: RI
      } = II;
      const {
        t: sI
      } = (0, kI.H)(), {
        isTouchScreen: WI
      } = (0, zI.n)(["isTouchScreen"]), {
        bedLost: QI,
        stamp: TI
      } = RI;
      return (0, KI.jsxs)(KI.Fragment, {
        children: [null !== QI && (0, KI.jsx)("div", {
          className: "BedwarsBedLostEdge"
        }, QI), null !== TI && (0, KI.jsx)(IR.d, {
          place: WI ? "BelowCrosshair" : "OverHotbar",
          children: (0, KI.jsxs)("div", {
            className: "BedwarsFinalKillStamp",
            children: [(0, KI.jsxs)("b", {
              className: "SmallTextBold",
              children: [(0, KI.jsx)(XI.b, {
                name: "skull"
              }), sI(`${vI.f}finalKill`)]
            }), (0, KI.jsx)("span", {
              className: "SmallTextBold",
              children: TI.victimName
            })]
          }, TI.id)
        })]
      })
    }

    function sR(II) {
      let {
        myTeam: RI
      } = II;
      const {
        t: sI
      } = (0, kI.H)();
      return (0, KI.jsxs)("div", {
        className: "BedwarsBedLostBanner",
        children: [(0, KI.jsxs)("div", {
          className: "BedwarsBedLostTitle FullyFancyText",
          children: [(0, KI.jsx)("span", {
            className: "BedwarsBedLostItem",
            children: (0, KI.jsx)(SI.d, {
              itemName: (0, vI.j)(RI),
              amount: 0
            })
          }), sI(`${vI.f}yourBedDestroyed`)]
        }), (0, KI.jsx)("div", {
          className: "BedwarsBedLostSub SmallTextBold",
          children: sI(`${vI.f}noMoreRespawns`)
        })]
      })
    }

    function WR(II) {
      let {
        hud: RI,
        wire: sI,
        moments: QI
      } = II;
      const [TI, eI] = (0, WI.useState)(null), [gI, MI] = (0, WI.useState)(null), OI = (0, yI.l)(gI, TI);
      (0, hI.d)(gI, OI);
      const [, , , lI, , AI, cI, zI] = sI, JI = "scheduled" === zI[0] && (0 === cI.length || RI.shrinkAt < RI.scheduleAt[0]);
      return (0, KI.jsxs)("div", {
        ref: eI,
        className: "BedwarsTopHud",
        style: null === OI ? void 0 : {
          top: OI
        },
        children: [(0, KI.jsxs)("div", {
          ref: MI,
          className: "BedwarsTopStatus",
          children: [(0, KI.jsx)("div", {
            className: "BedwarsTeamStrip",
            children: (0, vI.C)(AI, lI).map((II => (0, KI.jsx)(QR, {
              team: II,
              mine: II[0] === lI,
              flashing: QI.flashes.has(II[0])
            }, II[0])))
          }), (0, KI.jsxs)("div", {
            className: "BedwarsPhaseRow",
            children: [cI.length > 0 && !JI && (0, KI.jsx)(TR, {
              phase: cI[0][0],
              endsAt: RI.scheduleAt[0]
            }), "collapsing" === zI[0] && (0, KI.jsx)(eR, {
              endsAt: 0
            }), JI && (0, KI.jsx)(eR, {
              endsAt: RI.shrinkAt
            })]
          })]
        }), null !== QI.bedLost && (0, KI.jsx)(sR, {
          myTeam: lI
        }, QI.bedLost), null !== QI.toast && (0, KI.jsx)(gR, {
          toast: QI.toast
        }, QI.toast.id)]
      })
    }

    function QR(II) {
      let {
        team: RI,
        mine: sI,
        flashing: WI
      } = II;
      const {
        t: QI
      } = (0, kI.H)(), {
        isTouchScreen: TI
      } = (0, zI.n)(["isTouchScreen"]), [eI, gI, MI, lI, AI] = RI, cI = "gone" !== gI;
      return (0, KI.jsxs)("div", {
        className: OI()("BedwarsTeamChip", {
          Mine: sI,
          Out: AI,
          NoBed: !cI && !AI,
          Flash: WI
        }),
        style: (0, vI.q)(eI),
        children: [AI && (0, KI.jsx)(XI.b, {
          name: "xmark",
          className: "BedwarsTeamChipX"
        }), !AI && cI && (0, KI.jsx)("span", {
          className: "BedwarsTeamChipBed",
          children: (0, KI.jsx)(SI.d, {
            itemName: (0, vI.j)(eI),
            amount: 0
          })
        }), !AI && !cI && (0, KI.jsx)("span", {
          className: "BedwarsTeamChipCount",
          children: MI
        }), !AI && lI > 1 && (0, KI.jsx)("span", {
          className: "BedwarsTeamChipPips",
          children: Array.from({
            length: lI
          }, ((II, RI) => (0, KI.jsx)("i", {
            className: OI()({
              On: RI < MI
            })
          }, RI)))
        }), sI && !TI && (0, KI.jsx)("span", {
          className: "BedwarsYouTag",
          children: QI(`${vI.f}you`)
        })]
      })
    }

    function TR(II) {
      let {
        phase: RI,
        endsAt: sI
      } = II;
      const {
        t: WI
      } = (0, kI.H)(), QI = (0, HI.k)(sI), TI = (0, vI.x)(RI);
      return (0, KI.jsxs)("div", {
        className: OI()("BedwarsPhaseChip SmallTextBold", {
          Red: "bedsGone" === RI,
          Pulse: QI <= 10
        }),
        children: [null !== TI && (0, KI.jsx)("span", {
          className: "BedwarsPhaseItem",
          children: (0, KI.jsx)(SI.d, {
            itemName: TI,
            amount: 0
          })
        }), null === TI && (0, KI.jsx)(XI.b, {
          name: "shield-halved",
          className: "BedwarsPhaseIcon"
        }), (0, KI.jsx)("span", {
          children: (0, vI.l)(WI, RI)
        }), (0, KI.jsx)("b", {
          children: (0, HI.e)(QI)
        })]
      })
    }

    function eR(II) {
      let {
        endsAt: RI
      } = II;
      const {
        t: sI
      } = (0, kI.H)(), WI = (0, HI.k)(RI);
      return (0, KI.jsxs)("div", {
        className: OI()("BedwarsPhaseChip Red SmallTextBold", {
          Pulse: 0 !== RI && WI <= 10
        }),
        children: [(0, KI.jsx)(XI.b, {
          name: "triangle-exclamation",
          className: "BedwarsPhaseIcon"
        }), (0, KI.jsx)("span", {
          children: sI(0 === RI ? `${vI.f}arenaCollapsing` : `${vI.f}arenaCollapse`)
        }), 0 !== RI && (0, KI.jsx)("b", {
          children: (0, HI.e)(WI)
        })]
      })
    }

    function gR(II) {
      let {
        toast: RI
      } = II;
      const {
        accent: sI,
        iconItem: WI,
        icon: QI = "arrow-up",
        title: TI,
        sub: eI
      } = RI, gI = "team" in sI ? sI.team : null;
      return (0, KI.jsxs)("div", {
        className: OI()("BedwarsToast SmallTextBold", "tone" in sI ? sI.tone : "Team"),
        style: null === gI ? void 0 : (0, vI.q)(gI),
        children: [null !== WI && (0, KI.jsx)("span", {
          className: "BedwarsToastItem",
          children: (0, KI.jsx)(SI.d, {
            itemName: WI,
            amount: 0
          })
        }), null === WI && (0, KI.jsx)(XI.b, {
          name: QI,
          className: "BedwarsToastIcon"
        }), (0, KI.jsx)("span", {
          className: "BedwarsToastTitle",
          children: TI
        }), "" !== eI && (0, KI.jsx)("span", {
          className: "BedwarsToastSub",
          children: eI
        })]
      })
    }
    var MR = sI(3850),
      OR = sI(39761),
      lR = sI(42546);
    const AR = "BedwarsWalletAboveBars";
    let cR = 1;

    function zR() {
      const II = (0, MR.f)("currencyAmounts");
      return II ? (0, KI.jsx)(OR.d, {
        placement: "statBars",
        children: (0, KI.jsx)(JR, {
          currencies: II
        })
      }) : null
    }

    function JR(II) {
      let {
        currencies: RI
      } = II;
      const [sI, QI] = (0, WI.useState)(null), [TI, eI] = (0, WI.useState)(null), gI = function(II, RI) {
        const [sI, QI] = (0, WI.useState)(!1);
        return (0, WI.useLayoutEffect)((() => {
          const sI = null === II || void 0 === II ? void 0 : II.closest(".BottomScreenStatBarList");
          if (!II || !RI || !sI) return;
          const WI = () => {
            const WI = sI.getBoundingClientRect(),
              TI = sI.querySelector(".BottomScreenStatBarWrapper"),
              eI = WI.left + RI.getBoundingClientRect().width,
              gI = TI ? TI.getBoundingClientRect().left - 8 : WI.right;
            QI(gI - eI < II.scrollWidth)
          };
          WI();
          const TI = new ResizeObserver(WI);
          TI.observe(sI), TI.observe(II), TI.observe(RI);
          const eI = new MutationObserver(WI);
          return eI.observe(sI, {
            childList: !0
          }), () => {
            TI.disconnect(), eI.disconnect()
          }
        }), [II, RI]), (0, WI.useEffect)((() => (document.body.classList.toggle(AR, sI), () => {
          document.body.classList.remove(AR)
        })), [sI]), sI
      }(sI, TI), MI = function(II) {
        const RI = (0, qI.e)("inventory", vI.s),
          sI = (0, WI.useRef)(!1);
        null === RI ? sI.current = !1 : !sI.current && (0, vI.t)(II, RI) && (sI.current = !0);
        const QI = sI.current ? RI : null;
        return (0, WI.useMemo)((() => (0, vI.D)(II, QI)), [II, QI])
      }(RI), AI = function(II) {
        var RI, sI;
        const {
          openEverythingMenuName: QI
        } = (0, zI.n)(["openEverythingMenuName"]), TI = QI === lI.p.SHOP, [eI, gI] = (0, WI.useState)([]), MI = (0, WI.useRef)({}), OI = (0, WI.useRef)({}), AI = (0, WI.useRef)(0);
        (0, WI.useEffect)((() => {
          let RI = !1;
          for (const WI of vI.b) {
            const QI = II[WI],
              eI = MI.current[WI];
            var sI;
            if (MI.current[WI] = QI, void 0 !== eI && QI > eI && !TI) OI.current[WI] = (null !== (sI = OI.current[WI]) && void 0 !== sI ? sI : 0) + QI - eI, RI = !0
          }
          RI && (window.clearTimeout(AI.current), AI.current = window.setTimeout((() => {
            const II = performance.now(),
              RI = vI.b.flatMap((RI => {
                var sI;
                const WI = null !== (sI = OI.current[RI]) && void 0 !== sI ? sI : 0;
                return WI > 0 ? [{
                  id: cR++,
                  currency: RI,
                  amount: WI,
                  until: II + 1200
                }] : []
              }));
            OI.current = {}, gI((sI => [...sI.filter((RI => {
              let {
                until: sI
              } = RI;
              return sI > II
            })), ...RI]))
          }), 600))
        }), [II, TI]), (0, WI.useEffect)((() => () => {
          window.clearTimeout(AI.current)
        }), []);
        const cI = performance.now(),
          JI = eI.filter((II => {
            let {
              until: RI
            } = II;
            return RI > cI
          }));
        return (0, lR.e)(null !== (RI = null === (sI = JI[0]) || void 0 === sI ? void 0 : sI.until) && void 0 !== RI ? RI : 0), JI
      }((0, WI.useMemo)((() => (0, vI.D)(RI, null)), [RI]));
      return (0, KI.jsxs)(KI.Fragment, {
        children: [(0, KI.jsx)("span", {
          ref: eI,
          className: "BedwarsWalletReach"
        }), (0, KI.jsx)("div", {
          ref: QI,
          className: OI()("BedwarsWallet", {
            AboveBars: gI
          }),
          children: vI.b.map((II => {
            const RI = MI[II];
            return (0, KI.jsxs)("div", {
              className: OI()("BedwarsWalletChip", {
                Zero: 0 === RI
              }),
              children: [(0, KI.jsx)("span", {
                className: "BedwarsWalletIcon",
                children: (0, KI.jsx)(SI.d, {
                  itemName: II,
                  amount: 0
                })
              }), (0, KI.jsx)("span", {
                className: "BedwarsWalletAmount SmallTextBold",
                children: RI
              }), AI.filter((RI => RI.currency === II)).map((II => (0, KI.jsx)("span", {
                className: "BedwarsWalletFloater SmallTextBold",
                children: `+${II.amount}`
              }, II.id)))]
            }, II)
          }))
        })]
      })
    }
    var qR = sI(39850),
      XR = sI(42548);
    const wR = {
      shown: null,
      waiting: []
    };
    let ER = 1;

    function kR(II) {
      var RI, sI;
      const {
        t: QI
      } = (0, kI.H)(), TI = (0, xI.x)(), eI = (0, xI.p)(), [gI, MI] = (0, WI.useState)(wR), OI = (0, WI.useRef)(0), [, lI] = (0, WI.useReducer)((II => II + 1), 0), [AI, cI] = (0, WI.useState)(new Map), [zI, JI] = (0, WI.useState)(null), [XI, wI] = (0, WI.useState)(null), EI = (0, WI.useRef)(null);
      EI.current ??= bR(II.get("hud"));
      const bI = II => {
        const RI = performance.now();
        MI((sI => function(II, RI) {
          return {
            ...II,
            waiting: [...II.waiting, RI].slice(-4)
          }
        }(sI, {
          ...II,
          id: ER++,
          at: RI
        })))
      };
      (0, qR.e)((() => {
        const II = performance.now(),
          RI = OI.current <= II;
        OI.current = II + 4e3, RI && lI()
      }));
      const SI = II => {
          cI((RI => new Map(RI).set(II, performance.now() + 1600)))
        },
        HI = (0, WI.useRef)(null);
      (0, qI.b)("localPlayerAliveSet", (RI => {
        var sI;
        if (!RI) return void(HI.current ??= performance.now());
        const WI = II.get("death"),
          eI = HI.current;
        if (HI.current = null, null === eI || !WI || !(0, XR.e)(WI.at, eI)) return;
        const [, gI, lI, AI, cI, zI, , , JI] = WI.wire;
        if (JI || "match" !== (null === (sI = II.get("hud").wire) || void 0 === sI ? void 0 : sI[0])) return;
        const qI = "player" === gI && "" !== lI,
          XI = {
            id: ER++,
            at: performance.now(),
            accent: qI ? {
              team: cI
            } : {
              tone: "Red"
            },
            iconItem: qI && "" !== zI ? zI : null,
            icon: "skull",
            title: qI ? QI("respawnPage:killedBy", {
              name: TI(AI)
            }) : jI(QI, gI),
            sub: qI ? zI : "" === AI ? "" : QI(`${rI}lastHitBy`, {
              name: TI(AI)
            })
          };
        OI.current = 0, MI((II => function(II, RI) {
          return {
            shown: {
              toast: RI,
              until: RI.at + 3e3
            },
            waiting: II.waiting
          }
        }(II, XI)))
      })), (0, oI.g)(fI("bedDestroyed"), (II => {
        if (!II) return;
        const [, RI, sI, , WI, , eI] = II.wire;
        eI ? JI({
          until: performance.now() + 2500,
          value: II.seq
        }) : (SI(RI), "phase" !== sI && bI({
          accent: {
            team: RI
          },
          iconItem: (0, vI.j)(RI),
          title: QI(`${vI.f}bedDestroyed`, {
            team: (0, vI.m)(QI, RI)
          }),
          sub: "" === WI ? "" : QI(`${vI.f}byPlayer`, {
            name: TI(WI)
          })
        }))
      })), (0, oI.g)(fI("teamEliminated"), (RI => {
        var sI;
        const WI = null === (sI = II.get("hud").wire) || void 0 === sI ? void 0 : sI[3];
        if (!RI || RI.wire[1] === WI) return;
        const TI = RI.wire[1];
        SI(TI), bI({
          accent: {
            team: TI
          },
          iconItem: (0, vI.j)(TI),
          title: QI(`${vI.f}teamEliminated`, {
            team: (0, vI.m)(QI, TI)
          }),
          sub: ""
        })
      })), (0, oI.g)(fI("finalKills"), (II => {
        const RI = II.at(-1);
        RI && RI.wire[1] === eI && wI({
          until: performance.now() + 1800,
          value: {
            id: RI.seq,
            victimName: TI(RI.wire[5])
          }
        })
      })), (0, oI.g)(fI("upgrade"), (II => {
        if (!II) return;
        const [, RI, sI, WI, gI] = II.wire;
        if (RI === eI) return;
        const MI = (0, vI.r)(QI, WI, gI);
        bI({
          accent: {
            tone: "Cyan"
          },
          iconItem: null,
          title: "" === RI ? QI(`${vI.f}upgradeFree`, {
            upgrade: MI
          }) : QI(`${vI.f}upgradeBought`, {
            name: TI(sI),
            upgrade: MI
          }),
          sub: ""
        })
      })), (0, oI.g)(fI("hud"), (II => {
        var RI;
        const sI = bR(II),
          WI = performance.now();
        if ("match" === (null === (RI = II.wire) || void 0 === RI ? void 0 : RI[0]))
          for (const [eI, gI] of null !== (TI = EI.current) && void 0 !== TI ? TI : []) {
            var TI;
            !sI.has(eI) && gI <= WI + 2e3 && bI({
              accent: {
                tone: "bedsGone" === eI ? "Red" : "Cyan"
              },
              iconItem: (0, vI.x)(eI),
              title: (0, vI.l)(QI, eI),
              sub: QI(`${vI.f}phaseReached_${eI}`)
            })
          }
        EI.current = sI
      }));
      const pI = performance.now(),
        KI = OI.current > pI,
        {
          shown: dI
        } = gI,
        nI = null !== dI && dI.until > pI;
      (0, WI.useEffect)((() => {
        const II = performance.now();
        MI((RI => function(II, RI, sI) {
          const {
            shown: WI,
            waiting: QI
          } = II, TI = null !== WI && WI.until > RI;
          if (sI > RI) return TI ? {
            shown: null,
            waiting: QI.length < 4 ? [WI.toast, ...QI] : QI
          } : II;
          if (TI) return II;
          const eI = QI.filter((II => {
            let {
              at: WI
            } = II;
            return RI - Math.max(WI, sI) < 15e3
          }));
          if (0 === eI.length) return null === WI && 0 === QI.length ? II : wR;
          const [gI, ...MI] = eI;
          return {
            shown: {
              toast: gI,
              until: RI + (MI.length > 0 ? 2e3 : 3e3)
            },
            waiting: MI
          }
        }(RI, II, OI.current)))
      }), [gI, nI, KI]);
      const ZI = new Map([...AI].filter((II => {
          let [, RI] = II;
          return RI > pI
        }))),
        LI = [nI ? dI.until : 0, ...ZI.values(), null !== (RI = null === zI || void 0 === zI ? void 0 : zI.until) && void 0 !== RI ? RI : 0, null !== (sI = null === XI || void 0 === XI ? void 0 : XI.until) && void 0 !== sI ? sI : 0, KI && gI.waiting.length > 0 ? OI.current : 0].filter((II => II > pI));
      return (0, lR.e)(LI.length > 0 ? Math.min(...LI) : 0), {
        toast: nI ? dI.toast : null,
        flashes: ZI,
        bedLost: zI && zI.until > pI ? zI.value : null,
        stamp: XI && XI.until > pI ? XI.value : null
      }
    }

    function bR(II) {
      var RI, sI;
      return new Map((null !== (RI = null === (sI = II.wire) || void 0 === sI ? void 0 : sI[6]) && void 0 !== RI ? RI : []).map(((RI, sI) => {
        let [WI] = RI;
        return [WI, II.scheduleAt[sI]]
      })))
    }

    function xR(II) {
      let {
        store: RI
      } = II;
      const sI = (0, pI.h)(RI, "hud"),
        QI = (0, xI.t)(),
        TI = kR(RI),
        {
          t: eI
        } = (0, kI.H)();
      ! function(II, RI) {
        (0, WI.useEffect)((() => (0, PI.r)({
          mark: (sI, WI) => function(II, RI, sI, WI) {
            const QI = null === RI.victim.id ? (0, vI.B)(RI.withItem) : null;
            if (null !== QI) return {
              tag: null,
              className: "BedwarsBedRow",
              victimName: WI(`${vI.f}bedRow`, {
                team: (0, vI.m)(WI, QI)
              })
            };
            const TI = RI.killer.id !== RI.victim.id && II.get("leaderboard").some((II => {
              let [sI] = II;
              return sI === RI.killer.id
            }));
            return II.get("finalKills").some((II => {
              let {
                at: WI,
                wire: QI
              } = II;
              return QI[4] === RI.victim.id && (!TI || QI[1] === RI.killer.id) && Math.abs(WI - sI) < 1e3
            })) ? {
              tag: WI(`${vI.f}finalTag`),
              className: null,
              victimName: null
            } : null
          }(II, sI, WI, RI)
        })), [II, RI]), (0, oI.g)(fI("finalKills"), PI.m)
      }(RI, eI);
      const gI = sI.wire;
      if (!gI || "match" !== gI[0] || QI) return null;
      const MI = gI[4];
      return (0, KI.jsxs)("div", {
        className: "BedwarsHud",
        children: [(0, KI.jsx)(WR, {
          hud: sI,
          wire: gI,
          moments: TI
        }), !MI && (0, KI.jsxs)(KI.Fragment, {
          children: [(0, KI.jsx)(zR, {}), (0, KI.jsx)(RR, {
            moments: TI
          })]
        })]
      })
    }
    var SR = sI(42551),
      HR = sI(36784),
      pR = sI(42558);

    function vR(II) {
      var RI;
      let {
        store: sI,
        state: WI
      } = II;
      const {
        t: QI
      } = (0, kI.H)(), TI = (0, xI.x)(), eI = (0, XR.g)((0, pI.h)(sI, "death"), WI.alive), gI = (0, pI.h)(sI, "hud").wire, MI = ZI(sI);
      (0, HR.f)(WI.showing);
      const [, lI = "other", AI = "", cI = "", zI = "", JI = "", qI = []] = null !== eI && void 0 !== eI ? eI : [], XI = "player" === lI && "" !== AI, wI = null === gI || void 0 === gI || null === (RI = gI[5].find((II => {
        let [RI] = II;
        return RI === gI[3]
      }))) || void 0 === RI ? void 0 : RI[1], EI = XI && (0, KI.jsxs)(KI.Fragment, {
        children: [JI && (0, KI.jsxs)(KI.Fragment, {
          children: [(0, KI.jsx)("span", {
            className: "BedwarsDeathItem",
            children: (0, KI.jsx)(SI.d, {
              itemName: JI,
              amount: 0
            })
          }), (0, KI.jsx)("span", {
            children: JI
          }), (0, KI.jsx)("span", {
            children: "\xb7"
          })]
        }), (0, KI.jsx)(CI, {
          team: zI
        }), (0, KI.jsx)("span", {
          children: (0, vI.m)(QI, zI)
        })]
      }), bI = !XI && "" !== cI && QI(`${rI}lastHitBy`, {
        name: TI(cI)
      });
      return (0, KI.jsxs)("div", {
        className: "BedwarsDeathCard MatchDeathCard",
        style: XI ? (0, vI.q)(zI) : void 0,
        children: [MI && (0, KI.jsx)("div", {
          className: "BedwarsDeathResult",
          children: (0, KI.jsx)(LI, {
            result: MI
          })
        }), (0, KI.jsx)(pR.c, {
          killerId: XI ? AI : null,
          eyebrow: XI && QI(`${rI}killedBy`),
          title: XI ? TI(cI) : jI(QI, lI),
          detail: EI || bI,
          state: WI
        }), (0, KI.jsxs)("div", {
          className: "BedwarsDeathLife",
          children: [gI && wI && (0, KI.jsxs)("span", {
            className: OI()("BedwarsDeathChip SmallTextBold", "gone" === wI ? "Bad" : "Good"),
            children: [(0, KI.jsx)(CI, {
              team: gI[3],
              gone: "gone" === wI
            }), QI("gone" === wI ? `${rI}bedGoneLastLife` : `${rI}bedSafe`)]
          }), eI && qI.map((II => (0, KI.jsx)(KR, {
            loss: II
          }, II[0]))), eI && 0 === qI.length && (0, KI.jsx)("span", {
            className: "BedwarsDeathChip SmallTextBold Dim",
            children: QI(`${rI}nothingLost`)
          })]
        }), (0, KI.jsx)("div", {
          className: "BedwarsDeathStatus FullyFancyText",
          children: WI.status
        })]
      })
    }

    function KR(II) {
      let {
        loss: [RI, sI, WI]
      } = II;
      const {
        t: QI
      } = (0, kI.H)();
      return (0, KI.jsxs)("span", {
        className: "BedwarsDeathChip SmallTextBold",
        children: ["" !== WI && (0, KI.jsx)("span", {
          className: "BedwarsDeathItem",
          children: (0, KI.jsx)(SI.d, {
            itemName: `${WI} ${RI}`,
            amount: 0
          })
        }), QI(`${rI}tool_${RI}`), ": ", (0, KI.jsx)("s", {
          children: sI
        }), "" !== WI && ` \u2192 ${WI}`]
      })
    }

    function rR(II) {
      var RI;
      let {
        store: sI,
        actions: WI,
        showing: QI
      } = II;
      const {
        t: TI
      } = (0, kI.H)(), eI = (0, pI.h)(sI, "hud").wire, gI = (0, pI.h)(sI, "eliminations"), MI = (0, pI.h)(sI, "leaderboard"), OI = ZI(sI), lI = (0, xI.p)(), AI = null !== eI && (null !== OI || "match" === eI[0] && eI[4]) && "" !== eI[3];
      if ((0, HR.f)(QI && AI), !eI || !AI) return (0, KI.jsx)(KI.Fragment, {
        children: WI
      });
      const cI = eI[3],
        zI = null === (RI = gI.find((II => II.wire[1] === cI))) || void 0 === RI ? void 0 : RI.wire,
        JI = MI.find((II => II[0] === lI));
      return (0, KI.jsxs)("div", {
        className: "BedwarsEliminated",
        children: [(0, KI.jsxs)("div", {
          className: "BedwarsEliminatedCard",
          children: [OI && (0, KI.jsx)(LI, {
            result: OI
          }), !OI && (0, KI.jsxs)(KI.Fragment, {
            children: [(0, KI.jsxs)("div", {
              className: "BedwarsEliminatedTitle FullyFancyText",
              children: [(0, KI.jsx)(XI.b, {
                name: "skull"
              }), TI(`${rI}eliminated`)]
            }), (0, KI.jsxs)("div", {
              className: "BedwarsEliminatedPlace FullyFancyText",
              children: [zI && (0, KI.jsxs)(KI.Fragment, {
                children: ["#", zI[2], " ", (0, KI.jsx)("span", {
                  children: TI(`${rI}ofTeams`, {
                    teams: String(zI[3])
                  })
                })]
              }), !zI && (0, KI.jsx)("span", {
                children: TI(`${rI}teamPlaysOn`)
              })]
            })]
          }), JI && (0, KI.jsxs)("div", {
            className: "BedwarsEliminatedStats",
            children: [(0, KI.jsx)(xI.l, {
              value: String(JI[4]),
              label: TI(`${rI}finalKills`)
            }), (0, KI.jsx)(xI.l, {
              value: String(JI[5]),
              label: TI(`${rI}bedsBroken`)
            }), (0, KI.jsx)(xI.l, {
              value: String(JI[3]),
              label: TI(`${rI}kills`)
            })]
          })]
        }), (0, KI.jsx)("div", {
          className: "BedwarsEliminatedActions",
          children: WI
        })]
      })
    }
    var dR = sI(2768),
      jR = sI(36740),
      nR = sI(39766),
      ZR = sI(39774),
      LR = sI(36594),
      CR = sI(6030),
      FR = sI(42565);

    function iR(II) {
      var RI;
      let {
        store: sI
      } = II;
      const QI = (0, pI.h)(sI, "roundEnd"),
        [TI, , , eI = ""] = null !== (RI = (0, pI.h)(sI, "hud").wire) && void 0 !== RI ? RI : [],
        gI = (0, qI.g)("localPlayerAlive"),
        MI = (0, HI.k)(QI.lobbyAt),
        OI = (0, xI.t)(),
        [lI, AI] = (0, WI.useState)(0),
        {
          isUiHidden: cI
        } = (0, zI.n)(["isUiHidden"]),
        JI = !1 === (0, nR.g)(),
        XI = "roundEnd" === QI.wire[0] && "ended" === TI && gI && MI > 0 && !OI && lI !== QI.lobbyAt && !cI && JI;
      return (0, HR.p)(XI), (0, KI.jsx)(LR.b, {
        showing: XI,
        globallyUniqueKey: "BedwarsResults",
        children: "roundEnd" === QI.wire[0] && (0, KI.jsx)(mR, {
          wire: QI.wire,
          myTeam: eI,
          secondsLeft: MI,
          close: () => {
            AI(QI.lobbyAt)
          }
        })
      })
    }

    function mR(II) {
      let {
        wire: RI,
        myTeam: sI,
        secondsLeft: QI,
        close: TI
      } = II;
      const {
        t: eI
      } = (0, kI.H)(), gI = (0, ZR.d)(), MI = (0, jR.m)(), [lI] = (0, WI.useState)((() => performance.now())), AI = (0, HR.l)(lI), [, cI, , zI, JI, qI, wI, bI, SI, HI] = RI;
      return (0, KI.jsx)(CR.c, {
        close: TI,
        togglePointerLock: !1,
        closeOnPressBackground: !1,
        className: "BedwarsResultsScreen MatchResultsScreen",
        children: (0, KI.jsxs)("section", {
          className: OI()("BedwarsResults", "win" === cI ? "Won" : "Lost"),
          role: "dialog",
          "aria-modal": "true",
          "aria-labelledby": "bedwarsResultsTitle",
          children: [(0, KI.jsxs)("header", {
            id: "bedwarsResultsTitle",
            className: "BedwarsResultsTop",
            children: [(0, KI.jsx)(xI.i, {
              children: nI(eI, RI)
            }), "spectated" !== cI && "" !== zI && (0, KI.jsx)("div", {
              className: "BedwarsResultsWhy SmallTextBold",
              style: (0, vI.q)(zI),
              children: eI(`${rI}teamWins`, {
                team: (0, vI.m)(eI, zI)
              })
            })]
          }), (0, KI.jsxs)("div", {
            className: "BedwarsResultsMid",
            children: [qI && (0, KI.jsx)(VR, {
              mvp: qI
            }), "spectated" !== cI && (0, KI.jsxs)("div", {
              className: "BedwarsResultsYou",
              children: [(0, KI.jsx)(xI.l, {
                value: String(bI),
                label: eI(`${rI}finalKills`)
              }), (0, KI.jsx)(xI.l, {
                value: String(SI),
                label: eI(`${rI}bedsBroken`)
              }), (0, KI.jsx)(xI.l, {
                value: String(wI),
                label: eI(`${rI}kills`)
              })]
            }), JI.length > 0 && (0, KI.jsx)("ol", {
              className: "BedwarsResultsPlaces",
              children: JI.map((II => (0, KI.jsx)(DR, {
                entry: II,
                mine: II[0] === sI && "spectated" !== cI
              }, II[0])))
            })]
          }), (0, KI.jsxs)("div", {
            className: "BedwarsResultsActions",
            children: [(0, KI.jsxs)(EI.R, {
              onClick: dR.f,
              disabled: !AI,
              touchPressOn: "pointerup",
              children: [(0, KI.jsx)(XI.b, {
                name: "door-open"
              }), " ", eI(`${rI}leave`)]
            }), (0, KI.jsx)(EI.g, {
              onClick: TI,
              disabled: !AI,
              touchPressOn: "pointerup",
              children: eI("sessionBasedGame:stayInLobby")
            }), (0, KI.jsxs)(EI.s, {
              className: "BedwarsResultsPlayAgain",
              onClick: gI,
              disabled: !AI,
              padDefaultFocus: !0,
              touchPressOn: "pointerup",
              children: [(0, KI.jsx)(FR.e, {
                secondsLeft: QI,
                totalSeconds: Math.round(HI / 1e3),
                done: !1
              }), eI("respawnPage:playAgain")]
            })]
          }), null !== MI && (0, KI.jsx)(jR.l, {
            offer: MI
          })]
        })
      })
    }

    function VR(II) {
      let {
        mvp: [RI, sI, WI, , , QI, TI]
      } = II;
      const {
        t: eI
      } = (0, kI.H)(), gI = (0, xI.x)();
      return (0, KI.jsxs)("div", {
        className: "BedwarsResultsMvp",
        style: (0, vI.q)(WI),
        children: [(0, KI.jsx)("span", {
          className: "BedwarsResultsCrown",
          children: (0, KI.jsx)(XI.b, {
            name: "crown"
          })
        }), (0, KI.jsx)("div", {
          className: "BedwarsResultsMvpHead",
          children: (0, KI.jsx)(xI.e, {
            playerId: RI
          })
        }), (0, KI.jsx)("div", {
          className: "BedwarsResultsMvpLabel SmallTextBold",
          children: eI(`${rI}mvp`)
        }), (0, KI.jsx)("div", {
          className: "BedwarsResultsMvpName SmallTextBold",
          children: gI(sI)
        }), (0, KI.jsx)("div", {
          className: "BedwarsResultsMvpStats SmallTextBold",
          children: eI(`${rI}mvpStats`, {
            finalKills: String(QI),
            beds: String(TI)
          })
        })]
      })
    }

    function DR(II) {
      let {
        entry: [RI, sI],
        mine: WI
      } = II;
      const {
        t: QI
      } = (0, kI.H)();
      return (0, KI.jsxs)("li", {
        className: OI()("BedwarsResultsPlace SmallTextBold", {
          Mine: WI
        }),
        style: (0, vI.q)(RI),
        children: [(0, KI.jsxs)("span", {
          className: "BedwarsResultsPlaceNumber",
          children: ["#", sI]
        }), (0, KI.jsx)(CI, {
          team: RI
        }), (0, KI.jsx)("span", {
          className: "BedwarsResultsPlaceTeam",
          children: (0, vI.m)(QI, RI)
        })]
      })
    }

    function BR(II) {
      var RI, sI;
      let {
        store: QI
      } = II;
      const eI = "lobby" !== (null !== (RI = null === (sI = (0, pI.h)(QI, "hud").wire) || void 0 === sI ? void 0 : sI[0]) && void 0 !== RI ? RI : "lobby");
      return (0, SR.d)(eI), (0, WI.useEffect)((() => {
        const II = (0, TI.L)((II => (0, KI.jsx)(vR, {
            store: QI,
            state: II
          })), {
            closesOnRespawn: !0
          }),
          RI = (0, TI.D)(((II, RI) => (0, KI.jsx)(rR, {
            store: QI,
            actions: II,
            showing: RI
          })));
        return () => {
          II(), RI()
        }
      }), [QI]), (0, KI.jsx)(iR, {
        store: QI
      })
    }

    function tR(II) {
      return (0, KI.jsxs)(KI.Fragment, {
        children: [(0, KI.jsx)(xR, {
          ...II
        }), (0, KI.jsx)(BR, {
          ...II
        }), (0, KI.jsx)(NI, {
          ...II
        })]
      })
    }
    const fR = "BedwarsUi",
      YR = function(II, RI, sI) {
        let MI;
        const OI = new YI;
        let lI = null,
          AI = null;
        return {
          plugins: {
            placeAgainstBeds: (0, eI.e)()
          },
          onCreate: II => {
            MI = II, document.body.classList.add(fR), AI = (0, gI.e)(MI), lI = (0, TI.N)((0, WI.createElement)(tR, {
              store: OI,
              votes: AI
            }), {
              content: (0, WI.createElement)(FI, {
                store: OI,
                variation: sI
              })
            })
          },
          onClose: () => {
            var II, RI;
            document.body.classList.remove(fR), null === (II = lI) || void 0 === II || II(), lI = null, null === (RI = AI) || void 0 === RI || RI.dispose(), AI = null
          },
          onReceivedMessageFromServer: (II, RI) => {
            if (OI.rA(II, RI), II === QI) {
              var sI;
              const II = OI.get("lobby").wire;
              null === (sI = AI) || void 0 === sI || sI.onCards("lobby" === II[0] ? II[7] : [])
            }
          },
          onPlayerAltAction: (II, RI, sI, WI, QI, TI) => {
            ((II, RI) => {
              if (!RI || "Mesh" !== MI.getEntityType(RI)) return;
              const sI = MI.getEntityName(RI);
              "Upgrades" === sI ? MI.openShop(II, !1, "Upgrades") : "Items" === sI && MI.openShop(II, !1, "Recommended")
            })(II, TI)
          }
        }
      }
  },
  36654: (II, RI, sI) => {
    sI.d(RI, {
      B: () => MI,
      C: () => lI,
      D: () => wI,
      b: () => TI,
      f: () => QI,
      j: () => gI,
      l: () => AI,
      m: () => OI,
      q: () => eI,
      r: () => JI,
      s: () => qI,
      t: () => EI,
      x: () => cI
    });
    var WI = sI(421);
    const QI = "bedwarsHud:",
      TI = ["Coal", "Iron Bar", "Diamond", "Moonstone"];

    function eI(II) {
      if ("" !== II) return {
        "--team": (0, WI.db)(II),
        "--teamText": (0, WI.hb)(II)
      }
    }

    function gI(II) {
      return `${(0,WI.bb)(II)} Bed`
    }

    function MI(II) {
      const RI = /^_?(\w+) Bed$/.exec(II);
      return RI ? (0, WI.V)(RI[1]) : null
    }

    function OI(II, RI) {
      return II(`${QI}team_${RI}`)
    }

    function lI(II, RI) {
      return [...II.filter((II => {
        let [sI] = II;
        return sI === RI
      })), ...II.filter((II => {
        let [sI] = II;
        return sI !== RI
      }))]
    }

    function AI(II, RI) {
      return II(`${QI}phase_${RI}`)
    }

    function cI(II) {
      switch (II) {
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
    const zI = new Set(["armour", "damage", "generator"]);

    function JI(II, RI, sI) {
      return zI.has(RI) ? II(`${QI}upgrade_${RI}`, {
        level: (0, WI.Z)(sI)
      }) : II("alarm" === RI && sI >= 2 ? `${QI}upgrade_recallAlarm` : `${QI}upgrade_${RI}`)
    }

    function qI(II) {
      return II.chest ? null : TI.map((RI => {
        let sI = 0;
        for (const QI of II.player) {
          var WI;
          if ((null === QI || void 0 === QI ? void 0 : QI.name) === RI) sI += null !== (WI = QI.amount) && void 0 !== WI ? WI : 1
        }
        return sI
      })).join(",")
    }

    function XI(II) {
      return II.split(",").map(Number)
    }

    function wI(II, RI) {
      const sI = null === RI ? void 0 : XI(RI);
      return Object.fromEntries(TI.map(((RI, WI) => {
        var QI;
        const TI = II[RI],
          eI = null !== (QI = null === TI || void 0 === TI ? void 0 : TI.amount) && void 0 !== QI ? QI : 0,
          gI = null === TI || void 0 === TI ? void 0 : TI.inventoryAmount;
        return [RI, sI && void 0 !== gI ? Math.max(0, eI + sI[WI] - gI) : eI]
      })))
    }

    function EI(II, RI) {
      const sI = XI(RI);
      return TI.every(((RI, WI) => {
        var QI;
        return (null === (QI = II[RI]) || void 0 === QI ? void 0 : QI.inventoryAmount) === sI[WI]
      }))
    }
  },
  41202: (II, RI, sI) => {
    sI.d(RI, {
      e: () => gI
    });
    var WI = sI(421),
      QI = sI(40078),
      TI = sI(5984);
    const eI = ["Leaf Bed", "_Leaf Bed Head", ...WI.fd.flatMap((II => [`${II} Bed`, `_${II} Bed Head`, `${II} Strongbed`, `_${II} Strongbed Head`]))];

    function gI() {
      let II;
      return {
        onCreate(RI) {
          II = RI
        },
        altVetoBlocks: eI,
        onPlayerAttemptAltAction(RI, sI, WI, eI, gI, MI) {
          var OI;
          if ((0, QI.d)(II.getMetaInfo(gI).rootName) && !II.isEntityInteractable(MI) && (0, TI.f)(null === (OI = II.VQI(RI)) || void 0 === OI ? void 0 : OI.typeObj.type)) return "preventAction"
        }
      }
    }
  },
  42541: (II, RI, sI) => {
    sI.d(RI, {
      d: () => gI
    });
    var WI = sI(1368),
      QI = sI.n(WI),
      TI = sI(39761),
      eI = sI(1575);

    function gI(II) {
      let {
        place: RI,
        hidden: sI = !1,
        children: WI
      } = II;
      return "OverHotbar" !== RI ? (0, eI.jsx)("div", {
        className: QI()("ClientGameCentreSlot", RI, {
          Hidden: sI
        }),
        children: WI
      }) : (0, eI.jsx)(TI.d, {
        children: (0, eI.jsx)("div", {
          className: "ClientGameOverHotbar",
          children: (0, eI.jsx)("div", {
            className: "ClientGameCentreSlot OverHotbar",
            children: WI
          })
        })
      })
    }
  },
  42521: (II, RI, sI) => {
    sI.d(RI, {
      e: () => eI
    });
    var WI = sI(2488),
      QI = sI(42509),
      TI = sI(1575);

    function eI(II) {
      let {
        status: RI,
        cards: sI
      } = II;
      const eI = (0, WI.g)("localPlayerAlive");
      return (0, QI.t)() ? null : (0, TI.jsxs)(TI.Fragment, {
        children: [RI, eI && sI]
      })
    }
  },
  42530: (II, RI, sI) => {
    sI.d(RI, {
      e: () => qI,
      g: () => wI,
      i: () => zI,
      m: () => XI
    });
    var WI = sI(73),
      QI = sI(1368),
      TI = sI.n(QI),
      eI = sI(1747),
      gI = sI(36787),
      MI = sI(39796),
      OI = sI(30),
      lI = sI(1468),
      AI = sI(1575);
    const cI = 10;

    function zI(II) {
      let {
        waiting: RI,
        startsAt: sI,
        children: QI
      } = II;
      const [TI, eI] = (0, WI.useState)(null), [MI, OI] = (0, WI.useState)(null), lI = (0, gI.l)(TI, MI);
      return (0, AI.jsx)("div", {
        ref: OI,
        className: "LobbyStatusContainer",
        style: null === lI ? void 0 : {
          top: lI
        },
        children: (0, AI.jsxs)("div", {
          ref: eI,
          className: "LobbyStatus",
          children: [(0, AI.jsx)(JI, {
            waiting: RI,
            startsAt: sI
          }), void 0 !== QI && (0, AI.jsx)("div", {
            className: "LobbyStatusRow",
            children: QI
          })]
        })
      })
    }

    function JI(II) {
      let {
        waiting: RI,
        startsAt: sI
      } = II;
      const {
        t: WI
      } = (0, lI.H)(), QI = (0, MI.k)(RI ? 0 : sI);
      return (0, AI.jsxs)("div", {
        className: "LobbyCountdown",
        children: [RI && (0, AI.jsx)("span", {
          className: "LobbyCountdownLabel",
          children: WI("clientGameLobby:waiting")
        }), !RI && (0, AI.jsxs)(AI.Fragment, {
          children: [(0, AI.jsx)("span", {
            className: "LobbyCountdownLabel",
            children: WI("clientGameLobby:startingIn")
          }), (0, AI.jsx)("span", {
            className: TI()("LobbyCountdownTime", {
              Soon: QI < cI
            }),
            children: (0, MI.e)(QI)
          })]
        })]
      })
    }

    function qI(II) {
      let {
        count: RI,
        cap: sI,
        mine: WI,
        style: QI,
        label: eI,
        className: gI,
        title: MI
      } = II;
      const {
        t: OI
      } = (0, lI.H)();
      return (0, AI.jsxs)("span", {
        className: TI()("LobbyPad", gI, {
          Mine: WI,
          Full: RI >= sI
        }),
        style: QI,
        title: MI,
        children: [eI, (0, AI.jsx)("span", {
          className: "LobbyPadCount",
          children: OI("clientGameLobby:teamCount", {
            count: RI,
            cap: sI
          })
        })]
      })
    }

    function XI(II) {
      let {
        onPad: RI
      } = II;
      const {
        t: sI
      } = (0, lI.H)(), {
        isTouchScreen: WI
      } = (0, OI.n)(["isTouchScreen"]);
      return (0, AI.jsx)("span", {
        className: "LobbyTeamHint",
        children: sI(WI ? "clientGameLobby:teamHintTouch" : RI ? "clientGameLobby:teamHintSwitch" : "clientGameLobby:teamHintPick")
      })
    }

    function wI(II) {
      let {
        count: RI,
        max: sI
      } = II;
      const {
        t: WI
      } = (0, lI.H)();
      return (0, AI.jsxs)("span", {
        className: "LobbyPlayers",
        children: [(0, AI.jsx)(eI.b, {
          name: "user-group"
        }), WI("clientGameLobby:players", {
          count: RI,
          max: sI
        })]
      })
    }
  },
  42490: (II, RI, sI) => {
    sI.d(RI, {
      b: () => eI,
      e: () => MI
    });
    var WI = sI(42495),
      QI = sI(41668),
      TI = sI(35);
    const eI = "clientGame:mapVote";
    class gI {
      constructor(II, RI) {
        this.QA = II, this.api = RI, this.view = {
          hidden: !1,
          pending: null
        }, this.unsent = !1, this.spacingTimer = null, this.cardsKey = "", this.pendingTimer = null, this.vote = II => {
          this.unsent = !0, this.set({
            hidden: !0,
            pending: II
          }), this.flush()
        }, this.setHidden = II => {
          this.set({
            ...this.view,
            hidden: II
          })
        }
      }
      getView() {
        return this.view
      }
      onCards(II) {
        const RI = II.map((II => II[0])).join("\n");
        if (RI !== this.cardsKey) return this.cardsKey = RI, this.unsent = !1, void this.set({
          hidden: !1,
          pending: null
        });
        const sI = this.view.pending;
        if (null === sI) return;
        const WI = II.find((II => II[0] === sI));
        (!WI || WI[6] && !this.unsent) && (this.unsent = !1, this.set({
          ...this.view,
          pending: null
        }))
      }
      dispose() {
        this.clearPendingTimer(), null !== this.spacingTimer && (clearTimeout(this.spacingTimer), this.spacingTimer = null)
      }
      flush() {
        const II = this.view.pending;
        this.unsent && null !== II && null === this.spacingTimer && (this.unsent = !1, this.api.sendMessageToServer(WI.d, {
          lobbyMapKey: II
        }), this.spacingTimer = setTimeout((() => {
          this.spacingTimer = null, this.flush()
        }), 1e3), this.clearPendingTimer(), this.pendingTimer = setTimeout((() => {
          this.pendingTimer = null, this.unsent || this.view.pending !== II || this.set({
            ...this.view,
            pending: null
          })
        }), QI.b))
      }
      clearPendingTimer() {
        null !== this.pendingTimer && (clearTimeout(this.pendingTimer), this.pendingTimer = null)
      }
      set(II) {
        this.view = II, this.QA(II)
      }
    }

    function MI(II) {
      return new gI((II => {
        TI.m.QA(eI, II, !0)
      }), II)
    }
  },
  42535: (II, RI, sI) => {
    sI.d(RI, {
      e: () => iI
    });
    var WI = sI(73),
      QI = sI(1368),
      TI = sI.n(QI),
      eI = sI(42495),
      gI = sI(39761),
      MI = sI(1747),
      OI = sI(36615),
      lI = sI(2526),
      AI = sI(2510),
      cI = sI(6546),
      zI = sI(3742),
      JI = sI(2412),
      qI = sI(6036),
      XI = sI(4157),
      wI = sI(1825),
      EI = sI(1587),
      kI = sI(1605),
      bI = sI(30),
      xI = sI(2488),
      SI = sI(1468),
      HI = sI(1867),
      pI = sI(42490),
      vI = sI(2590);
    const KI = 4,
      rI = 1e3,
      dI = [".LobbyStatus"],
      jI = [...dI, ".ChatIconWrapper", ".ChatInputWrapper"],
      nI = [".BottomMiddleElements > *", "#clientGameHud-bottom > *", ".MiddleTextBottom .MiddleText", ".HotBarContainer.Touch .TouchInventoryKey", ".ControlsTutorialDiv"];
    var ZI = sI(1575);
    const LI = "mapVoteStrip",
      CI = 8;

    function FI() {
      const II = (0, EI.o)();
      return 1 === II.length && II[0] === LI && ((0, EI.r)(LI), !0)
    }

    function iI(II) {
      var RI, sI, QI, cI, zI;
      let {
        maps: EI,
        myVoteWeight: xI,
        votes: CI,
        imageDir: iI,
        mutationLabel: VI,
        className: DI
      } = II;
      const {
        t: BI
      } = (0, SI.H)(), tI = xI > 1, fI = (0, lI.g)(), YI = !tI && fI, [UI, GI] = (0, WI.useState)(null), uI = (0, wI.i)(pI.b, CI.getView()), {
        isTouchScreen: NI,
        openInGameMenuName: aI,
        openEverythingMenuName: oI,
        loadingOverlayVisible: PI
      } = (0, bI.n)(["isTouchScreen", "openInGameMenuName", "openEverythingMenuName", "loadingOverlayVisible"]), yI = function(II, RI) {
        const [sI, QI] = (0, WI.useState)(null);
        return (0, WI.useLayoutEffect)((() => {
          if (!II) return;
          const sI = () => {
            const sI = II.getBoundingClientRect(),
              WI = II => [...document.querySelectorAll(II.join(","))].flatMap((II => {
                const RI = II.getBoundingClientRect(),
                  WI = (RI.left + RI.right) / 2;
                return RI.width > 0 && RI.height > 0 && WI > sI.left && WI < sI.right && (0, vI.b)(II) ? [RI] : []
              })),
              TI = RI && matchMedia("(orientation: portrait)").matches;
            let eI = 0;
            for (const II of WI(TI ? jI : dI)) eI = Math.max(eI, II.bottom);
            let gI = TI ? window.innerHeight / 2 : window.innerHeight;
            for (const II of WI(nI)) gI = Math.min(gI, II.top);
            const MI = {
              top: eI + KI,
              bottom: Math.max(eI + KI, gI - KI)
            };
            QI((II => (null === II || void 0 === II ? void 0 : II.top) === MI.top && II.bottom === MI.bottom ? II : MI))
          };
          sI();
          const WI = setInterval(sI, rI);
          return window.addEventListener("resize", sI), () => {
            clearInterval(WI), window.removeEventListener("resize", sI)
          }
        }), [II, RI]), sI
      }(UI, NI), hI = null !== aI || null !== oI, IR = (0, XI.e)(), RR = !NI && !uI.hidden && !hI && !IR;
      (0, qI.d)(!0, RR, LI, !0);
      const sR = RR && !PI;
      (0, WI.useEffect)((() => {
        if (!sR) return;
        const II = II => {
          var RI;
          II.isTrusted && "mouse" === II.pointerType && II.target === (null === (RI = (0, kI.ab)().gameRender()) || void 0 === RI ? void 0 : RI.canvas) && FI() && CI.setHidden(!0)
        };
        return window.addEventListener("pointerdown", II, {
          capture: !0
        }), () => {
          window.removeEventListener("pointerdown", II, {
            capture: !0
          })
        }
      }), [sR, CI]);
      const WR = YI && !PI;
      (0, WI.useEffect)((() => {
        WR && (0, AI.g)()
      }), [WR]);
      const QR = null !== (RI = null !== (sI = uI.pending) && void 0 !== sI ? sI : null === (QI = EI.find((II => II[6]))) || void 0 === QI ? void 0 : QI[0]) && void 0 !== RI ? RI : null,
        TR = null !== (cI = null === (zI = EI.find((II => II[0] === QR))) || void 0 === zI ? void 0 : zI[1]) && void 0 !== cI ? cI : null;
      return PI ? null : uI.hidden ? (0, ZI.jsx)(gI.d, {
        children: (0, ZI.jsxs)("button", {
          type: "button",
          className: "MapVoteChip",
          "data-over-keys": "",
          ...(0, HI.c)((() => {
            CI.setHidden(!1)
          }), "pointerup"),
          children: [(0, ZI.jsx)("span", {
            className: "MapVoteChipLabel",
            children: BI("clientGameLobby:mapVote")
          }), (0, ZI.jsx)("span", {
            className: "MapVoteChipVote",
            children: null !== TR && void 0 !== TR ? TR : BI("clientGameLobby:notVoted")
          }), !NI && (0, ZI.jsxs)("span", {
            className: "MapVoteChipShop",
            children: [BI("clientGameLobby:voteInShop"), (0, ZI.jsx)(JI.e, {
              noaAction: "OpenShop",
              padHidesKey: !0
            })]
          }), (0, ZI.jsx)(MI.b, {
            name: "angle-up"
          })]
        })
      }) : (0, ZI.jsx)("div", {
        className: TI()("MapVoteOverlay", {
          Touch: NI
        }),
        style: null === yI ? void 0 : {
          top: yI.top,
          height: yI.bottom - yI.top
        },
        children: (0, ZI.jsxs)("div", {
          ref: GI,
          className: TI()("MapVoteStrip", DI, {
            Touch: NI
          }),
          children: [(0, ZI.jsxs)("div", {
            className: "MapVoteHeader",
            children: [(0, ZI.jsx)("span", {
              className: "MapVoteTitle",
              children: BI("clientGameLobby:voteTitle")
            }), (0, ZI.jsx)("span", {
              className: "MapVoteHint",
              children: BI("clientGameLobby:voteHint")
            }), (0, ZI.jsxs)("button", {
              type: "button",
              className: "MapVoteHide",
              ...(0, HI.c)((() => {
                CI.setHidden(!0)
              }), "pointerup"),
              children: [BI("clientGameLobby:hide"), (0, ZI.jsx)(MI.b, {
                name: "angle-down"
              })]
            })]
          }), tI && (0, ZI.jsx)("div", {
            className: "MapVoteHyperLine",
            children: BI("hyperMapVote:yourVoteCounts")
          }), (0, ZI.jsxs)("div", {
            className: "MapVoteCards",
            style: {
              "--map-cards": EI.length
            },
            children: [EI.map(((II, RI) => (0, ZI.jsx)(mI, {
              map: II,
              chance: (0, eI.e)(EI, RI),
              mine: QR === II[0],
              onVote: II => {
                CI.vote(II), FI()
              },
              showHeads: !NI,
              imageDir: iI,
              mutationLabel: VI(II[3])
            }, II[0]))), YI && (0, ZI.jsx)(OI.c, {
              title: BI("hyperMapVote:popupTitle"),
              buttonText: BI("homePage:getHyperRank"),
              analyticsClick: {
                id: "map_vote.get_hyper",
                value: "strip"
              },
              touchPressOn: "pointerup",
              onClick: () => {
                (0, AI.c)()
              }
            })]
          })]
        })
      })
    }

    function mI(II) {
      let {
        map: RI,
        chance: sI,
        mine: QI,
        onVote: eI,
        showHeads: gI,
        imageDir: OI,
        mutationLabel: lI
      } = II;
      const {
        t: AI
      } = (0, SI.H)(), [zI, JI, qI, , XI, , , wI, EI] = RI, [kI, bI] = (0, WI.useState)(!1);
      return (0, ZI.jsxs)("button", {
        type: "button",
        className: TI()("MapVoteCard", {
          Mine: QI
        }),
        "aria-pressed": QI,
        ...(0, HI.c)((() => {
          QI || eI(zI)
        }), "pointerup"),
        children: [(0, ZI.jsxs)("div", {
          className: "MapVoteCardImage",
          children: [null !== EI && (0, ZI.jsx)(cI.e, {
            game: {
              schematicId: EI
            }
          }), null === EI && !kI && (0, ZI.jsx)("img", {
            alt: "",
            src: `/textures/games/${OI}/${qI}`,
            onError: () => {
              bI(!0)
            }
          }), XI && (0, ZI.jsx)("span", {
            className: "MapVoteCardNew",
            children: AI("clientGameLobby:new")
          }), null !== lI && (0, ZI.jsx)("span", {
            className: "MapVoteCardMutation",
            children: lI
          }), !QI && (0, ZI.jsx)("span", {
            className: "MapVoteCardVoteLabel",
            children: AI("clientGameLobby:vote")
          }), QI && (0, ZI.jsx)("span", {
            className: "MapVoteCardCheck",
            children: (0, ZI.jsx)(MI.b, {
              name: "check"
            })
          })]
        }), (0, ZI.jsxs)("div", {
          className: "MapVoteCardInfo",
          children: [(0, ZI.jsx)("span", {
            className: "MapVoteCardName",
            children: JI
          }), (0, ZI.jsxs)("span", {
            className: "MapVoteCardVotes",
            children: [wI.length, (0, ZI.jsx)(MI.b, {
              name: "user"
            })]
          })]
        }), (0, ZI.jsx)("div", {
          className: "MapVoteCardBar",
          children: (0, ZI.jsx)("i", {
            style: {
              width: `${sI}%`
            }
          })
        }), (0, ZI.jsxs)("div", {
          className: "MapVoteCardFooter",
          children: [gI && (0, ZI.jsx)(VI, {
            voters: wI
          }), (0, ZI.jsx)("span", {
            className: "MapVoteCardChance",
            children: AI("clientGameLobby:chance", {
              percent: sI
            })
          })]
        })]
      })
    }

    function VI(II) {
      let {
        voters: RI
      } = II;
      const sI = (0, xI.g)("players");
      return (0, ZI.jsx)("span", {
        className: "MapVoteCardHeads",
        children: RI.slice(0, CI).map((II => {
          var RI;
          const WI = null === (RI = sI.byId[II]) || void 0 === RI ? void 0 : RI.cosmetics;
          return WI && (0, ZI.jsx)(zI.d, {
            cosmetics: WI
          }, II)
        }))
      })
    }
  },
  42502: (II, RI, sI) => {
    sI.d(RI, {
      j: () => cI,
      e: () => JI,
      i: () => zI
    });
    var WI = sI(1368),
      QI = sI.n(WI),
      TI = sI(1747),
      eI = sI(1829),
      gI = sI(6030),
      MI = sI(6555),
      OI = sI(3878),
      lI = sI(42509),
      AI = sI(1575);

    function cI(II) {
      let {
        titleId: RI,
        title: sI,
        meta: WI,
        leading: MI,
        className: lI,
        children: cI,
        footer: zI
      } = II;
      return (0, AI.jsx)(gI.c, {
        close: OI.p,
        togglePointerLock: !1,
        className: "MatchBoardOverlay",
        children: (0, AI.jsxs)("section", {
          className: QI()("MatchBoard", lI),
          role: "dialog",
          "aria-modal": "true",
          "aria-labelledby": RI,
          children: [(0, AI.jsxs)("header", {
            className: "MatchBoardHeader",
            children: [MI, (0, AI.jsxs)("h2", {
              id: RI,
              className: "SmallTextBold",
              children: [(0, AI.jsx)(TI.b, {
                name: "list"
              }), sI]
            }), (0, AI.jsx)("div", {
              className: "MatchBoardMeta SmallTextBold",
              children: WI
            }), (0, AI.jsx)(eI.o, {
              className: "MatchBoardClose",
              onClick: OI.p
            })]
          }), (0, AI.jsx)("div", {
            className: "MatchBoardColumns",
            children: cI
          }), zI && (0, AI.jsx)("footer", {
            className: "MatchBoardFooter SmallTextBold",
            children: zI
          })]
        })
      })
    }

    function zI(II) {
      let {
        columns: RI,
        teamStyle: sI,
        rows: WI,
        getRowKey: TI,
        renderRow: eI,
        className: gI
      } = II;
      return (0, AI.jsx)("div", {
        className: QI()("MatchBoardColumn", gI),
        style: sI,
        children: (0, AI.jsx)(MI.b, {
          className: QI()("MatchBoardTable", {
            Team: void 0 !== sI
          }),
          columns: RI,
          rows: WI,
          getRowKey: TI,
          renderRow: eI
        })
      })
    }

    function JI(II) {
      let {
        playerId: RI,
        name: sI,
        mine: WI,
        dead: TI,
        values: eI,
        lead: gI,
        note: MI,
        style: OI
      } = II;
      return (0, AI.jsxs)("tr", {
        className: QI()({
          Mine: WI,
          Dead: TI
        }),
        style: OI,
        children: [(0, AI.jsx)("td", {
          children: (0, AI.jsxs)("span", {
            className: "MatchBoardName",
            children: [gI, (0, AI.jsx)(lI.e, {
              playerId: RI
            }), (0, AI.jsx)("span", {
              className: "MatchBoardNameText",
              children: sI
            }), MI && (0, AI.jsx)("small", {
              className: "MatchBoardNote",
              children: MI
            })]
          })
        }), eI.map(((II, RI) => (0, AI.jsx)("td", {
          children: II
        }, RI)))]
      })
    }
  },
  42565: (II, RI, sI) => {
    sI.d(RI, {
      e: () => OI
    });
    var WI = sI(1368),
      QI = sI.n(WI),
      TI = sI(1747),
      eI = sI(1575);
    const gI = 19,
      MI = 2 * Math.PI * gI;

    function OI(II) {
      let {
        secondsLeft: RI,
        totalSeconds: sI,
        done: WI,
        className: OI
      } = II;
      const lI = sI > 0 ? Math.min(1, RI / sI) : 0;
      return (0, eI.jsxs)("div", {
        className: QI()("MatchCountdownRing", OI),
        children: [(0, eI.jsxs)("svg", {
          viewBox: "0 0 44 44",
          children: [(0, eI.jsx)("circle", {
            className: "MatchCountdownRingTrack",
            cx: "22",
            cy: "22",
            r: gI
          }), (0, eI.jsx)("circle", {
            className: "MatchCountdownRingFill",
            cx: "22",
            cy: "22",
            r: gI,
            strokeDasharray: MI,
            strokeDashoffset: MI * (1 - (WI ? 0 : lI))
          })]
        }), (0, eI.jsxs)("b", {
          className: "FullyFancyText",
          children: [WI && (0, eI.jsx)(TI.b, {
            name: "check"
          }), !WI && RI]
        })]
      })
    }
  },
  42558: (II, RI, sI) => {
    sI.d(RI, {
      c: () => gI
    });
    var WI = sI(1747),
      QI = sI(42565),
      TI = sI(42509),
      eI = sI(1575);

    function gI(II) {
      let {
        killerId: RI,
        eyebrow: sI,
        title: gI,
        detail: MI,
        state: OI
      } = II;
      return (0, eI.jsxs)("div", {
        className: "MatchDeathKiller",
        children: [null !== RI && (0, eI.jsx)("div", {
          className: "MatchDeathHead",
          children: (0, eI.jsx)(TI.e, {
            playerId: RI
          })
        }), null === RI && (0, eI.jsx)("div", {
          className: "MatchDeathHead MatchDeathSkull",
          children: (0, eI.jsx)(WI.b, {
            name: "skull"
          })
        }), (0, eI.jsxs)("div", {
          className: "MatchDeathWho",
          children: [sI && (0, eI.jsx)("div", {
            className: "MatchDeathEyebrow SmallTextBold",
            children: sI
          }), (0, eI.jsx)("div", {
            className: "MatchDeathName FullyFancyText",
            children: gI
          }), MI && (0, eI.jsx)("div", {
            className: "MatchDeathDetail SmallTextBold",
            children: MI
          })]
        }), (0, eI.jsx)(QI.e, {
          secondsLeft: OI.secondsLeft,
          totalSeconds: OI.totalSeconds,
          done: OI.alive || OI.secondsLeft <= 0
        })]
      })
    }
  },
  42509: (II, RI, sI) => {
    sI.d(RI, {
      e: () => AI,
      i: () => qI,
      l: () => JI,
      p: () => cI,
      t: () => zI,
      x: () => lI
    });
    var WI = sI(73),
      QI = sI(1368),
      TI = sI.n(QI),
      eI = sI(2488),
      gI = sI(3742),
      MI = sI(1535),
      OI = sI(1575);

    function lI() {
      const II = (0, eI.g)("hiddenPlayerNames");
      return (0, WI.useCallback)((RI => "" === RI ? "" : (0, MI.e)(RI, II)), [II])
    }

    function AI(II) {
      var RI;
      let {
        playerId: sI
      } = II;
      const WI = null === (RI = (0, eI.g)("players").byId[sI]) || void 0 === RI ? void 0 : RI.cosmetics;
      return (0, OI.jsx)(gI.d, {
        cosmetics: null !== WI && void 0 !== WI ? WI : {}
      })
    }

    function cI() {
      return (0, eI.e)("players", (II => II.localId))
    }

    function zI() {
      return (0, eI.e)("connectedGame", (II => II.replay))
    }

    function JI(II) {
      let {
        icon: RI,
        value: sI,
        label: WI,
        gold: QI = !1
      } = II;
      return (0, OI.jsxs)("div", {
        className: "MatchStat",
        children: [(0, OI.jsxs)("b", {
          className: TI()("FullyFancyText", {
            Gold: QI
          }),
          children: [RI, sI]
        }), (0, OI.jsx)("span", {
          className: "SmallTextBold",
          children: WI
        })]
      })
    }

    function qI(II) {
      let {
        children: RI
      } = II;
      return (0, OI.jsx)("div", {
        className: "MatchResultsTitle FullyFancyText",
        children: RI
      })
    }
  },
  42551: (II, RI, sI) => {
    sI.d(RI, {
      d: () => TI
    });
    var WI = sI(73),
      QI = sI(3878);

    function TI(II) {
      (0, WI.useEffect)((() => {
        if (!II) return;
        const RI = (0, QI.G)(QI.B);
        return () => {
          RI(), (0, QI.n)()
        }
      }), [II])
    }
  },
  42548: (II, RI, sI) => {
    sI.d(RI, {
      e: () => TI,
      g: () => eI
    });
    var WI = sI(73);
    const QI = 3e3;

    function TI(II, RI) {
      return II >= RI - QI
    }

    function eI(II, RI) {
      var sI;
      const QI = (0, WI.useRef)(performance.now()),
        eI = (0, WI.useRef)(RI);
      !RI && eI.current && (QI.current = performance.now()), eI.current = RI;
      const gI = (0, WI.useRef)(null);
      return II && TI(II.at, QI.current) && (gI.current = {
        diedAt: QI.current,
        wire: II.wire
      }), (null === (sI = gI.current) || void 0 === sI ? void 0 : sI.diedAt) === QI.current ? gI.current.wire : null
    }
  },
  42539: (II, RI, sI) => {
    sI.d(RI, {
      d: () => MI
    });
    var WI = sI(73),
      QI = sI(36787),
      TI = sI(2200);
    const eI = "--clientGameKillfeedOffset",
      gI = .3;

    function MI(II, RI) {
      (0, WI.useLayoutEffect)((() => {
        if (!II || null === RI) return;
        let sI = null;
        const WI = II => {
            sI = II, null === II ? document.body.style.removeProperty(eI) : document.body.style.setProperty(eI, `${II}px`)
          },
          MI = () => {
            var RI;
            const eI = document.querySelector(".InGameUi .Killfeed");
            if (!eI) return void WI(null);
            const MI = gI * (0, TI.getRemInPx)(),
              OI = eI.getBoundingClientRect().top - (null !== (RI = sI) && void 0 !== RI ? RI : MI);
            WI(Math.max(Math.ceil(MI), Math.ceil(II.getBoundingClientRect().bottom + QI.d - OI)))
          },
          OI = new ResizeObserver(MI);
        OI.observe(II);
        const lI = document.querySelector(`.InGameUi .${QI.i}`);
        return lI && OI.observe(lI), MI(), window.addEventListener("resize", MI), () => {
          OI.disconnect(), window.removeEventListener("resize", MI), WI(null)
        }
      }), [II, RI])
    }
  },
  42546: (II, RI, sI) => {
    sI.d(RI, {
      e: () => QI
    });
    var WI = sI(73);

    function QI(II) {
      const [RI, sI] = (0, WI.useReducer)((II => II + 1), 0);
      (0, WI.useEffect)((() => {
        const RI = II - performance.now();
        if (0 === II || RI <= 0) return;
        const WI = window.setTimeout(sI, Math.ceil(RI));
        return () => {
          window.clearTimeout(WI)
        }
      }), [II, RI])
    }
  },
  42495: (II, RI, sI) => {
    sI.d(RI, {
      d: () => WI,
      e: () => QI
    });
    const WI = "lobbyMapVote";

    function QI(II, RI) {
      const sI = II.reduce(((II, RI) => II + RI[5]), 0);
      return 0 === sI ? 0 === II.length ? 0 : Math.round(100 / II.length) : Math.round(II[RI][5] / sI * 100)
    }
  }
};
Object.freeze(modules);
for (const II in modules) Object.freeze(modules[II]);