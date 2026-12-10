export const id = 192;
export const ids = [192];
export const modules = {
  37423: (NN, nN, eN) => {
    eN.d(nN, {
      c: () => rN
    });
    var tN = eN(1354),
      ON = eN.n(tN),
      VN = eN(1842),
      uN = eN(1837),
      KN = eN(2594),
      HN = eN(2386),
      FN = eN(1521);

    function fN(NN) {
      return Array.isArray(NN) ? NN.map((NN => "object" === typeof NN && "style" in NN && NN.style ? {
        ...NN,
        style: {
          ...NN.style,
          colour: void 0,
          color: void 0
        }
      } : NN)) : NN
    }

    function rN(NN) {
      var nN, eN;
      let {
        title: tN,
        buttonText: rN,
        onClick: dN,
        analyticsClick: LN,
        touchPressOn: BN,
        compact: jN = !1
      } = NN;
      return (0, FN.jsxs)("div", {
        className: ON()("ShopHyperOffer", {
          Compact: jN
        }),
        "data-pad-focusable": !0,
        ...(0, VN.getAnalyticsClickAttributes)(LN),
        ...BN ? (0, uN.e)(dN, BN) : {
          onClick: dN
        },
        children: [(0, FN.jsx)(KN.e, {
          className: "ShopHyperOfferLogo"
        }), (0, FN.jsx)("div", {
          className: "ShopHyperOfferTitle",
          children: (0, FN.jsx)(HN.b, {
            text: null !== (nN = fN(tN)) && void 0 !== nN ? nN : ""
          })
        }), !jN && void 0 !== rN && (0, FN.jsx)("div", {
          className: "ShopHyperOfferButton",
          children: (0, FN.jsx)(HN.b, {
            text: null !== (eN = fN(rN)) && void 0 !== eN ? eN : ""
          })
        })]
      })
    }
  },
  11664: (NN, nN, eN) => {
    eN.d(nN, {
      e: () => HN
    });
    var tN = eN(21),
      ON = eN(2761),
      VN = eN(1666),
      uN = eN(1729),
      KN = eN(6167);
    const HN = async () => {
      if ((0, uN.g)()) {
        if (!0 !== await VN.NotificationProvider.showPromptPopup({
            title: "controller:menusLeaveGameTitle",
            confirmText: "controller:menusLeaveGameLeave",
            cancelText: "controller:menusLeaveGameStay",
            destructive: !0
          }).getResult() || "inGame" !== tN.d.get("gameState")) return
      }
      const NN = await (0, KN.e)();
      "stay" !== NN && "inGame" === tN.d.get("gameState") && ("save" === NN && (0, KN.l)(), (0, ON.g)())
    }
  },
  43656: (NN, nN, eN) => {
    eN.d(nN, {
      b: () => ON
    });
    const tN = 1e3;

    function ON(NN, nN) {
      const eN = performance.now() + NN;
      return 0 !== nN && Math.abs(eN - nN) < tN ? nN : eN
    }
  },
  43647: (NN, nN, eN) => {
    eN.d(nN, {
      c: () => VN,
      g: () => uN
    });
    var tN = eN(27),
      ON = eN(1733);
    class VN {
      constructor(NN, nN) {
        this.sliceEvent = NN, this.slices = nN, this.seq = 0
      }
      get(NN) {
        return this.slices[NN]
      }
      set(NN, nN) {
        this.slices[NN] = nN, tN.k.dr(this.sliceEvent(NN), nN, !0)
      }
      entry(NN) {
        return {
          seq: ++this.seq,
          at: performance.now(),
          wire: NN
        }
      }
    }

    function uN(NN, nN) {
      return (0, ON.d)(NN.sliceEvent(nN), (() => NN.get(nN)))
    }
  },
  43622: (NN, nN, eN) => {
    eN.r(nN), eN.d(nN, {
      default: () => Pn
    });
    var tN = eN(77);
    const ON = "bedwarsLobby";
    var VN = eN(4036),
      uN = eN(42240),
      KN = eN(43625),
      HN = eN(1354),
      FN = eN.n(HN),
      fN = eN(435),
      rN = eN(423),
      dN = eN(728),
      LN = eN(21),
      BN = eN(11664),
      jN = eN(2502),
      TN = eN(1709),
      hN = eN(2386),
      RN = eN(1797),
      XN = eN(1441),
      YN = eN(43638),
      gN = eN(43645),
      JN = eN(2573),
      iN = eN(40824),
      wN = eN(43647),
      ZN = eN(37468),
      bN = eN(1521);
    const GN = "bedwarsOverlays:",
      sN = {
        void: `${GN}diedVoid`,
        fall: `${GN}diedFall`,
        mob: `${GN}diedMob`,
        other: "respawnPage:youDied"
      };

    function cN(NN, nN) {
      return NN(sN["player" === nN ? "other" : nN])
    }

    function oN(NN, nN) {
      const [, eN, tN, ON, VN] = nN;
      return "spectated" === eN ? "" === ON ? NN(`${GN}matchOver`) : NN(`${GN}teamWins`, {
        team: (0, ZN.r)(NN, ON)
      }) : "win" === eN ? NN(`${GN}victory`) : 0 === tN || VN.length <= 2 ? NN(`${GN}defeat`) : NN(`${GN}placeTitle`, {
        place: String(tN)
      })
    }

    function yN(NN) {
      var nN;
      const eN = null === (nN = (0, wN.g)(NN, "hud").wire) || void 0 === nN ? void 0 : nN[0],
        {
          wire: tN,
          lobbyAt: ON
        } = (0, wN.g)(NN, "roundEnd"),
        VN = (0, iN.l)(ON) > 0;
      return "ended" === eN && "roundEnd" === tN[0] && "spectated" !== tN[1] && VN ? tN : null
    }

    function CN(NN) {
      let {
        result: nN
      } = NN;
      const {
        t: eN
      } = (0, XN.D)(), tN = nN[3];
      return (0, bN.jsxs)("div", {
        className: FN()("BedwarsResultHeading", {
          Won: "win" === nN[1]
        }),
        children: [(0, bN.jsx)("div", {
          className: "BedwarsResultHeadingTitle FullyFancyText",
          children: oN(eN, nN)
        }), "" !== tN && (0, bN.jsx)("div", {
          className: "BedwarsResultHeadingWinner SmallTextBold",
          style: (0, ZN.s)(tN),
          children: eN(`${GN}teamWins`, {
            team: (0, ZN.r)(eN, tN)
          })
        })]
      })
    }

    function MN(NN) {
      let {
        team: nN,
        gone: eN = !1
      } = NN;
      return (0, bN.jsx)("span", {
        className: FN()("BedwarsBedIcon", {
          Gone: eN
        }),
        children: (0, bN.jsx)(JN.e, {
          itemName: (0, ZN.l)(nN),
          amount: 0
        })
      })
    }

    function DN(NN) {
      var nN;
      let {
        store: eN,
        variation: tN
      } = NN;
      const {
        t: ON
      } = (0, XN.D)(), uN = (0, wN.g)(eN, "leaderboard"), KN = (0, wN.g)(eN, "spectators"), HN = (0, gN.q)(), [, rN = "", dN = "", jN = "", , hN = []] = null !== (nN = (0, wN.g)(eN, "hud").wire) && void 0 !== nN ? nN : [], JN = hN.filter((NN => NN[3] > 0)), iN = (0, ZN.G)(JN, jN);
      return (0, bN.jsx)(YN.i, {
        titleId: "bedwarsBoardTitle",
        title: ON(`${GN}mode_${null!==tN&&void 0!==tN?tN:"4v4v4v4"}`),
        className: FN()("BedwarsBoard", {
          BedwarsBoardCols3: vN(hN.length)
        }),
        leading: (0, bN.jsxs)(RN.T, {
          className: "BedwarsBoardLeave",
          onClick: () => {
            (0, BN.e)()
          },
          children: [(0, bN.jsx)(TN.d, {
            name: "arrow-left"
          }), " ", ON(`${GN}leave`)]
        }),
        meta: (0, bN.jsxs)(bN.Fragment, {
          children: [rN && (0, bN.jsx)("span", {
            children: rN
          }), dN && (0, bN.jsx)("span", {
            className: "BedwarsBoardMutation",
            children: dN
          })]
        }),
        footer: (0, bN.jsxs)(bN.Fragment, {
          children: [(0, bN.jsx)("span", {
            className: "BedwarsBoardWatching",
            children: KN.length > 0 && (0, bN.jsxs)(bN.Fragment, {
              children: [(0, bN.jsx)(TN.d, {
                name: "eye"
              }), " ", ON(`${GN}watching`, {
                count: KN.length
              }), " ", (0, bN.jsx)("span", {
                className: "BedwarsBoardWatchingNames",
                children: KN.map(HN).join(", ")
              })]
            })
          }), (0, bN.jsx)(RN.f, {
            onClick: () => {
              (0, VN.k)(), LN.d.set({
                openEverythingMenuName: fN.o.LOBBY_LEADERBOARD
              })
            },
            children: ON(`${GN}lobbyAndPlayers`)
          })]
        }),
        children: iN.map((NN => (0, bN.jsx)(pN, {
          team: NN,
          mine: NN[0] === jN,
          rows: uN.filter((nN => nN[2] === NN[0]))
        }, NN[0])))
      })
    }

    function pN(NN) {
      let {
        team: [nN, eN, tN, , ON],
        mine: VN,
        rows: uN
      } = NN;
      const {
        t: KN
      } = (0, XN.D)(), HN = (0, gN.q)(), fN = (0, gN.i)(), rN = (0, jN.k)("lobbyLeaderboardRows"), dN = (0, jN.k)("players"), LN = [{
        key: "name",
        header: (0, bN.jsxs)("span", {
          className: "MatchBoardTeam",
          children: [(0, bN.jsxs)("span", {
            className: "BedwarsBoardTeamName",
            children: [(0, bN.jsx)(MN, {
              team: nN,
              gone: "gone" === eN
            }), (0, ZN.r)(KN, nN), VN && (0, bN.jsxs)("span", {
              className: "MatchBoardYou",
              children: [" \xb7 ", KN(`${GN}you`)]
            })]
          }), (0, bN.jsxs)("span", {
            className: "BedwarsBoardBed",
            children: ["gone" !== eN && (0, bN.jsxs)(bN.Fragment, {
              children: [(0, bN.jsx)(TN.d, {
                name: "check"
              }), " ", KN(`${GN}bed`)]
            }), "gone" === eN && !ON && KN(`${GN}alive`, {
              players: String(tN)
            }), "gone" === eN && ON && KN(`${GN}out`)]
          })]
        })
      }, {
        key: "kills",
        header: (0, bN.jsx)("abbr", {
          title: KN(`${GN}kills`),
          children: KN(`${GN}killsShort`)
        })
      }, {
        key: "finalKills",
        header: (0, bN.jsx)("abbr", {
          title: KN(`${GN}finalKills`),
          children: KN(`${GN}finalKillsShort`)
        })
      }, {
        key: "beds",
        header: (0, bN.jsx)("abbr", {
          title: KN(`${GN}bedsBroken`),
          children: KN(`${GN}bedsShort`)
        })
      }];
      return (0, bN.jsx)(YN.f, {
        className: FN()("BedwarsBoardCard", {
          Mine: VN
        }),
        columns: LN,
        teamStyle: (0, ZN.s)(nN),
        rows: uN,
        getRowKey: NN => NN[0],
        renderRow: NN => {
          let [nN, eN, , tN, ON, VN, uN] = NN;
          return (0, bN.jsx)(YN.c, {
            playerId: nN,
            name: IN(dN.byId[nN], HN(eN)),
            mine: nN === fN,
            dead: "alive" !== uN,
            note: SN(rN[nN]),
            values: [tN, ON, VN]
          })
        }
      })
    }

    function vN(NN) {
      return 3 === NN || 5 === NN || 6 === NN
    }

    function IN(NN, nN) {
      var eN;
      if ((null === NN || void 0 === NN ? void 0 : NN.name) !== nN) return nN;
      const tN = null === (eN = NN.cosmetics) || void 0 === eN ? void 0 : eN.nameColour;
      return (0, bN.jsx)(hN.b, {
        text: (0, rN.t)(NN.ranks, nN, tN === dN.d ? void 0 : tN)
      })
    }

    function SN(NN) {
      var nN, eN;
      const tN = null === NN || void 0 === NN || null === (nN = NN.values) || void 0 === nN ? void 0 : nN.rank,
        ON = null === NN || void 0 === NN || null === (eN = NN.values) || void 0 === eN ? void 0 : eN.mmrDisplay;
      return void 0 === tN || void 0 === ON ? null : (0, bN.jsxs)(bN.Fragment, {
        children: [(0, bN.jsx)(hN.b, {
          text: tN
        }), " \xb7 ", (0, bN.jsx)(hN.b, {
          text: ON
        })]
      })
    }
    var kN = eN(43656);
    const UN = ["bedDestroyed", "teamEliminated", "upgrade", "alarm", "death"];

    function QN(NN) {
      return `bedwars:${NN}`
    }
    class lN extends wN.c {
      constructor() {
        super(QN, {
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
      vr(NN, nN) {
        switch (NN) {
          case "bedwarsHud":
            return this.receiveHud(nN), !0;
          case ON: {
            const NN = nN;
            return this.set("lobby", {
              wire: NN,
              startsAt: "lobby" === NN[0] ? (0, kN.b)(NN[2], this.get("lobby").startsAt) : 0
            }), !0
          }
          case "bedwarsRoundEnd": {
            const NN = nN;
            return this.set("roundEnd", {
              wire: NN,
              lobbyAt: "roundEnd" === NN[0] ? performance.now() + NN[9] : 0
            }), !0
          }
          case "bedwarsLeaderboard": {
            const [NN, eN] = nN;
            return this.set("leaderboard", NN), this.set("spectators", eN), !0
          }
          case "bedwarsEvent":
            return this.receiveEvent(nN), !0;
          default:
            return !1
        }
      }
      receiveHud(NN) {
        var nN;
        const eN = this.get("hud"),
          tN = (null === (nN = eN.wire) || void 0 === nN ? void 0 : nN[0]) === NN[0];
        if (eN.wire && !tN && "lobby" === NN[0]) {
          for (const NN of UN) this.set(NN, null);
          this.set("eliminations", [])
        }
        const ON = new Map(tN && eN.wire ? eN.wire[6].map(((NN, nN) => {
            let [tN] = NN;
            return [tN, eN.scheduleAt[nN]]
          })) : []),
          [VN, uN] = NN[7];
        this.set("hud", {
          wire: NN,
          scheduleAt: NN[6].map((NN => {
            var nN;
            let [eN, tN] = NN;
            return (0, kN.b)(tN, null !== (nN = ON.get(eN)) && void 0 !== nN ? nN : 0)
          })),
          shrinkAt: "scheduled" === VN ? (0, kN.b)(uN, eN.shrinkAt) : 0
        })
      }
      receiveEvent(NN) {
        switch (NN[0]) {
          case "finalKill":
            this.set("finalKills", [...this.get("finalKills").slice(-11), this.entry(NN)]);
            break;
          case "bedDestroyed":
            this.set("bedDestroyed", this.entry(NN));
            break;
          case "teamEliminated": {
            const nN = this.entry(NN);
            this.set("teamEliminated", nN), this.set("eliminations", [...this.get("eliminations"), nN]);
            break
          }
          case "upgrade":
            this.set("upgrade", this.entry(NN));
            break;
          case "alarm":
            this.set("alarm", this.entry(NN));
            break;
          case "death":
            this.set("death", this.entry(NN))
        }
      }
    }
    var xN = eN(43660),
      aN = eN(43668),
      PN = eN(43671);

    function EN(NN) {
      let {
        store: nN,
        votes: eN
      } = NN;
      const tN = (0, wN.g)(nN, "lobby");
      if ("lobby" !== tN.wire[0]) return null;
      const ON = tN.wire;
      return (0, bN.jsx)(xN.c, {
        status: (0, bN.jsx)(mN, {
          wire: ON,
          startsAt: tN.startsAt
        }),
        cards: ON[7].length > 0 && (0, bN.jsx)(PN.e, {
          maps: ON[7],
          myVoteWeight: ON[8],
          mapAdd: ON[9],
          votes: eN,
          imageDir: "bedwars",
          className: "BedwarsVoteStrip",
          mutationLabel: NN => "" === NN ? null : NN
        })
      })
    }
    const mN = (0, tN.memo)((function(NN) {
      let {
        wire: nN,
        startsAt: eN
      } = NN;
      const [, tN, , ON, VN, uN, KN] = nN, {
        t: HN
      } = (0, XN.D)();
      return (0, bN.jsxs)(aN.j, {
        waiting: "waiting" === tN,
        startsAt: eN,
        children: [uN.length > 0 && (0, bN.jsxs)("span", {
          className: "BedwarsLobbyTeams",
          children: [(0, bN.jsx)("span", {
            className: "BedwarsLobbyPads",
            children: uN.map((NN => {
              let [nN, eN, tN] = NN;
              return (0, bN.jsx)(aN.e, {
                className: "BedwarsLobbyPad",
                label: KN === nN ? (0, ZN.r)(HN, nN) : void 0,
                title: (0, ZN.r)(HN, nN),
                count: eN,
                cap: tN,
                mine: KN === nN,
                style: (0, ZN.s)(nN)
              }, nN)
            }))
          }), (0, bN.jsx)(aN.l, {
            onPad: "" !== KN
          })]
        }), 0 === uN.length && (0, bN.jsx)(aN.h, {
          count: ON,
          max: VN
        })]
      })
    }));
    var WN = eN(1791),
      zN = eN(40605),
      qN = eN(37602),
      AN = eN(43676),
      Nn = eN(43681);

    function nn(NN) {
      let {
        moments: nN
      } = NN;
      const {
        t: eN
      } = (0, XN.D)(), {
        isTouchScreen: tN
      } = (0, LN.s)(["isTouchScreen"]), {
        bedLost: ON,
        stamp: VN
      } = nN;
      return (0, bN.jsxs)(bN.Fragment, {
        children: [null !== ON && (0, bN.jsx)("div", {
          className: "BedwarsBedLostEdge"
        }, ON), null !== VN && (0, bN.jsx)(Nn.d, {
          place: tN ? "BelowCrosshair" : "OverHotbar",
          children: (0, bN.jsxs)("div", {
            className: "BedwarsFinalKillStamp",
            children: [(0, bN.jsxs)("b", {
              className: "SmallTextBold",
              children: [(0, bN.jsx)(TN.d, {
                name: "skull"
              }), eN(`${ZN.h}finalKill`)]
            }), (0, bN.jsx)("span", {
              className: "SmallTextBold",
              children: VN.victimName
            })]
          }, VN.id)
        })]
      })
    }

    function en(NN) {
      let {
        myTeam: nN
      } = NN;
      const {
        t: eN
      } = (0, XN.D)();
      return (0, bN.jsxs)("div", {
        className: "BedwarsBedLostBanner",
        children: [(0, bN.jsxs)("div", {
          className: "BedwarsBedLostTitle FullyFancyText",
          children: [(0, bN.jsx)("span", {
            className: "BedwarsBedLostItem",
            children: (0, bN.jsx)(JN.e, {
              itemName: (0, ZN.l)(nN),
              amount: 0
            })
          }), eN(`${ZN.h}yourBedDestroyed`)]
        }), (0, bN.jsx)("div", {
          className: "BedwarsBedLostSub SmallTextBold",
          children: eN(`${ZN.h}noMoreRespawns`)
        })]
      })
    }

    function tn(NN) {
      let {
        hud: nN,
        wire: eN,
        moments: ON
      } = NN;
      const [VN, uN] = (0, tN.useState)(null), [KN, HN] = (0, tN.useState)(null), {
        top: FN
      } = (0, qN.s)(KN, VN);
      (0, AN.e)(KN, FN);
      const [, , , fN, , rN, dN, LN] = eN, BN = "scheduled" === LN[0] && (0 === dN.length || nN.shrinkAt < nN.scheduleAt[0]);
      return (0, bN.jsxs)("div", {
        ref: uN,
        className: "BedwarsTopHud",
        style: null === FN ? void 0 : {
          top: FN
        },
        children: [(0, bN.jsxs)("div", {
          ref: HN,
          className: "BedwarsTopStatus",
          children: [(0, bN.jsx)("div", {
            className: "BedwarsTeamStrip",
            children: (0, ZN.G)(rN, fN).map((NN => (0, bN.jsx)(On, {
              team: NN,
              mine: NN[0] === fN,
              flashing: ON.flashes.has(NN[0])
            }, NN[0])))
          }), (0, bN.jsxs)("div", {
            className: "BedwarsPhaseRow",
            children: [dN.length > 0 && !BN && (0, bN.jsx)(Vn, {
              phase: dN[0][0],
              endsAt: nN.scheduleAt[0]
            }), "collapsing" === LN[0] && (0, bN.jsx)(un, {
              endsAt: 0
            }), BN && (0, bN.jsx)(un, {
              endsAt: nN.shrinkAt
            })]
          })]
        }), null !== ON.bedLost && (0, bN.jsx)(en, {
          myTeam: fN
        }, ON.bedLost), null !== ON.toast && (0, bN.jsx)(Kn, {
          toast: ON.toast
        }, ON.toast.id)]
      })
    }

    function On(NN) {
      let {
        team: nN,
        mine: eN,
        flashing: tN
      } = NN;
      const {
        t: ON
      } = (0, XN.D)(), {
        isTouchScreen: VN
      } = (0, LN.s)(["isTouchScreen"]), [uN, KN, HN, fN, rN] = nN, dN = "gone" !== KN;
      return (0, bN.jsxs)("div", {
        className: FN()("BedwarsTeamChip", {
          Mine: eN,
          Out: rN,
          NoBed: !dN && !rN,
          Flash: tN
        }),
        style: (0, ZN.s)(uN),
        children: [rN && (0, bN.jsx)(TN.d, {
          name: "xmark",
          className: "BedwarsTeamChipX"
        }), !rN && dN && (0, bN.jsx)("span", {
          className: "BedwarsTeamChipBed",
          children: (0, bN.jsx)(JN.e, {
            itemName: (0, ZN.l)(uN),
            amount: 0
          })
        }), !rN && !dN && (0, bN.jsx)("span", {
          className: "BedwarsTeamChipCount",
          children: HN
        }), !rN && fN > 1 && (0, bN.jsx)("span", {
          className: "BedwarsTeamChipPips",
          children: Array.from({
            length: fN
          }, ((NN, nN) => (0, bN.jsx)("i", {
            className: FN()({
              On: nN < HN
            })
          }, nN)))
        }), eN && !VN && (0, bN.jsx)("span", {
          className: "BedwarsYouTag",
          children: ON(`${ZN.h}you`)
        })]
      })
    }

    function Vn(NN) {
      let {
        phase: nN,
        endsAt: eN
      } = NN;
      const {
        t: tN
      } = (0, XN.D)(), ON = (0, iN.l)(eN), VN = (0, ZN.C)(nN);
      return (0, bN.jsxs)("div", {
        className: FN()("BedwarsPhaseChip SmallTextBold", {
          Red: "bedsGone" === nN,
          Pulse: ON <= 10
        }),
        children: [null !== VN && (0, bN.jsx)("span", {
          className: "BedwarsPhaseItem",
          children: (0, bN.jsx)(JN.e, {
            itemName: VN,
            amount: 0
          })
        }), null === VN && (0, bN.jsx)(TN.d, {
          name: "shield-halved",
          className: "BedwarsPhaseIcon"
        }), (0, bN.jsx)("span", {
          children: (0, ZN.n)(tN, nN)
        }), (0, bN.jsx)("b", {
          children: (0, iN.e)(ON)
        })]
      })
    }

    function un(NN) {
      let {
        endsAt: nN
      } = NN;
      const {
        t: eN
      } = (0, XN.D)(), tN = (0, iN.l)(nN);
      return (0, bN.jsxs)("div", {
        className: FN()("BedwarsPhaseChip Red SmallTextBold", {
          Pulse: 0 !== nN && tN <= 10
        }),
        children: [(0, bN.jsx)(TN.d, {
          name: "triangle-exclamation",
          className: "BedwarsPhaseIcon"
        }), (0, bN.jsx)("span", {
          children: eN(0 === nN ? `${ZN.h}arenaCollapsing` : `${ZN.h}arenaCollapse`)
        }), 0 !== nN && (0, bN.jsx)("b", {
          children: (0, iN.e)(tN)
        })]
      })
    }

    function Kn(NN) {
      let {
        toast: nN
      } = NN;
      const {
        accent: eN,
        iconItem: tN,
        icon: ON = "arrow-up",
        title: VN,
        sub: uN
      } = nN, KN = "team" in eN ? eN.team : null;
      return (0, bN.jsxs)("div", {
        className: FN()("BedwarsToast SmallTextBold", "tone" in eN ? eN.tone : "Team"),
        style: null === KN ? void 0 : (0, ZN.s)(KN),
        children: [null !== tN && (0, bN.jsx)("span", {
          className: "BedwarsToastItem",
          children: (0, bN.jsx)(JN.e, {
            itemName: tN,
            amount: 0
          })
        }), null === tN && (0, bN.jsx)(TN.d, {
          name: ON,
          className: "BedwarsToastIcon"
        }), (0, bN.jsx)("span", {
          className: "BedwarsToastTitle",
          children: VN
        }), "" !== uN && (0, bN.jsx)("span", {
          className: "BedwarsToastSub",
          children: uN
        })]
      })
    }
    var Hn = eN(4004),
      Fn = eN(40798),
      fn = eN(43684);
    const rn = "BedwarsWalletAboveBars";
    let dn = 1;

    function Ln() {
      const NN = (0, Hn.k)("currencyAmounts");
      return NN ? (0, bN.jsx)(Fn.g, {
        placement: "statBars",
        children: (0, bN.jsx)(Bn, {
          currencies: NN
        })
      }) : null
    }

    function Bn(NN) {
      let {
        currencies: nN
      } = NN;
      const [eN, ON] = (0, tN.useState)(null), [VN, uN] = (0, tN.useState)(null), KN = function(NN, nN) {
        const [eN, ON] = (0, tN.useState)(!1);
        return (0, tN.useLayoutEffect)((() => {
          const eN = null === NN || void 0 === NN ? void 0 : NN.closest(".BottomScreenStatBarList");
          if (!NN || !nN || !eN) return;
          const tN = () => {
            const tN = eN.getBoundingClientRect(),
              VN = eN.querySelector(".BottomScreenStatBarWrapper"),
              uN = tN.left + nN.getBoundingClientRect().width,
              KN = VN ? VN.getBoundingClientRect().left - 8 : tN.right;
            ON(KN - uN < NN.scrollWidth)
          };
          tN();
          const VN = new ResizeObserver(tN);
          VN.observe(eN), VN.observe(NN), VN.observe(nN);
          const uN = new MutationObserver(tN);
          return uN.observe(eN, {
            childList: !0
          }), () => {
            VN.disconnect(), uN.disconnect()
          }
        }), [NN, nN]), (0, tN.useEffect)((() => (document.body.classList.toggle(rn, eN), () => {
          document.body.classList.remove(rn)
        })), [eN]), eN
      }(eN, VN), HN = function(NN) {
        const nN = (0, jN.g)("inventory", ZN.w),
          eN = (0, tN.useRef)(!1);
        null === nN ? eN.current = !1 : !eN.current && (0, ZN.z)(NN, nN) && (eN.current = !0);
        const ON = eN.current ? nN : null;
        return (0, tN.useMemo)((() => (0, ZN.I)(NN, ON)), [NN, ON])
      }(nN), rN = function(NN) {
        var nN, eN;
        const {
          openEverythingMenuName: ON
        } = (0, LN.s)(["openEverythingMenuName"]), VN = ON === fN.o.SHOP, [uN, KN] = (0, tN.useState)([]), HN = (0, tN.useRef)({}), FN = (0, tN.useRef)({}), rN = (0, tN.useRef)(0);
        (0, tN.useEffect)((() => {
          let nN = !1;
          for (const tN of ZN.e) {
            const ON = NN[tN],
              uN = HN.current[tN];
            var eN;
            if (HN.current[tN] = ON, void 0 !== uN && ON > uN && !VN) FN.current[tN] = (null !== (eN = FN.current[tN]) && void 0 !== eN ? eN : 0) + ON - uN, nN = !0
          }
          nN && (window.clearTimeout(rN.current), rN.current = window.setTimeout((() => {
            const NN = performance.now(),
              nN = ZN.e.flatMap((nN => {
                var eN;
                const tN = null !== (eN = FN.current[nN]) && void 0 !== eN ? eN : 0;
                return tN > 0 ? [{
                  id: dn++,
                  currency: nN,
                  amount: tN,
                  until: NN + 1200
                }] : []
              }));
            FN.current = {}, KN((eN => [...eN.filter((nN => {
              let {
                until: eN
              } = nN;
              return eN > NN
            })), ...nN]))
          }), 600))
        }), [NN, VN]), (0, tN.useEffect)((() => () => {
          window.clearTimeout(rN.current)
        }), []);
        const dN = performance.now(),
          BN = uN.filter((NN => {
            let {
              until: nN
            } = NN;
            return nN > dN
          }));
        return (0, fn.e)(null !== (nN = null === (eN = BN[0]) || void 0 === eN ? void 0 : eN.until) && void 0 !== nN ? nN : 0), BN
      }((0, tN.useMemo)((() => (0, ZN.I)(nN, null)), [nN]));
      return (0, bN.jsxs)(bN.Fragment, {
        children: [(0, bN.jsx)("span", {
          ref: uN,
          className: "BedwarsWalletReach"
        }), (0, bN.jsx)("div", {
          ref: ON,
          className: FN()("BedwarsWallet", {
            AboveBars: KN
          }),
          children: ZN.e.map((NN => {
            const nN = HN[NN];
            return (0, bN.jsxs)("div", {
              className: FN()("BedwarsWalletChip", {
                Zero: 0 === nN
              }),
              children: [(0, bN.jsx)("span", {
                className: "BedwarsWalletIcon",
                children: (0, bN.jsx)(JN.e, {
                  itemName: NN,
                  amount: 0
                })
              }), (0, bN.jsx)("span", {
                className: "BedwarsWalletAmount SmallTextBold",
                children: nN
              }), rN.filter((nN => nN.currency === NN)).map((NN => (0, bN.jsx)("span", {
                className: "BedwarsWalletFloater SmallTextBold",
                children: `+${NN.amount}`
              }, NN.id)))]
            }, NN)
          }))
        })]
      })
    }
    var jn = eN(40863),
      Tn = eN(43691);
    const hn = {
      shown: null,
      waiting: []
    };
    let Rn = 1;

    function Xn(NN) {
      var nN, eN;
      const {
        t: ON
      } = (0, XN.D)(), VN = (0, gN.q)(), uN = (0, gN.i)(), [KN, HN] = (0, tN.useState)(hn), FN = (0, tN.useRef)(0), [, fN] = (0, tN.useReducer)((NN => NN + 1), 0), [rN, dN] = (0, tN.useState)(new Map), [LN, BN] = (0, tN.useState)(null), [TN, hN] = (0, tN.useState)(null), RN = (0, tN.useRef)(null);
      RN.current ??= Yn(NN.get("hud"));
      const YN = NN => {
        const nN = performance.now();
        HN((eN => function(NN, nN) {
          return {
            ...NN,
            waiting: [...NN.waiting, nN].slice(-4)
          }
        }(eN, {
          ...NN,
          id: Rn++,
          at: nN
        })))
      };
      (0, jn.b)((() => {
        const NN = performance.now(),
          nN = FN.current <= NN;
        FN.current = NN + 4e3, nN && fN()
      }));
      const JN = NN => {
          dN((nN => new Map(nN).set(NN, performance.now() + 1600)))
        },
        iN = (0, tN.useRef)(null);
      (0, jN.c)("localPlayerAliveSet", (nN => {
        var eN;
        if (!nN) return void(iN.current ??= performance.now());
        const tN = NN.get("death"),
          uN = iN.current;
        if (iN.current = null, null === uN || !tN || !(0, Tn.e)(tN.at, uN)) return;
        const [, KN, fN, rN, dN, LN, , , BN] = tN.wire;
        if (BN || "match" !== (null === (eN = NN.get("hud").wire) || void 0 === eN ? void 0 : eN[0])) return;
        const jN = "player" === KN && "" !== fN,
          TN = {
            id: Rn++,
            at: performance.now(),
            accent: jN ? {
              team: dN
            } : {
              tone: "Red"
            },
            iconItem: jN && "" !== LN ? LN : null,
            icon: "skull",
            title: jN ? ON("respawnPage:killedBy", {
              name: VN(rN)
            }) : cN(ON, KN),
            sub: jN ? LN : "" === rN ? "" : ON(`${GN}lastHitBy`, {
              name: VN(rN)
            })
          };
        FN.current = 0, HN((NN => function(NN, nN) {
          return {
            shown: {
              toast: nN,
              until: nN.at + 3e3
            },
            waiting: NN.waiting
          }
        }(NN, TN)))
      })), (0, WN.e)(QN("bedDestroyed"), (NN => {
        if (!NN) return;
        const [, nN, eN, , tN, , uN] = NN.wire;
        uN ? BN({
          until: performance.now() + 2500,
          value: NN.seq
        }) : (JN(nN), "phase" !== eN && YN({
          accent: {
            team: nN
          },
          iconItem: (0, ZN.l)(nN),
          title: ON(`${ZN.h}bedDestroyed`, {
            team: (0, ZN.r)(ON, nN)
          }),
          sub: "" === tN ? "" : ON(`${ZN.h}byPlayer`, {
            name: VN(tN)
          })
        }))
      })), (0, WN.e)(QN("teamEliminated"), (nN => {
        var eN;
        const tN = null === (eN = NN.get("hud").wire) || void 0 === eN ? void 0 : eN[3];
        if (!nN || nN.wire[1] === tN) return;
        const VN = nN.wire[1];
        JN(VN), YN({
          accent: {
            team: VN
          },
          iconItem: (0, ZN.l)(VN),
          title: ON(`${ZN.h}teamEliminated`, {
            team: (0, ZN.r)(ON, VN)
          }),
          sub: ""
        })
      })), (0, WN.e)(QN("finalKills"), (NN => {
        const nN = NN.at(-1);
        nN && nN.wire[1] === uN && hN({
          until: performance.now() + 1800,
          value: {
            id: nN.seq,
            victimName: VN(nN.wire[5])
          }
        })
      })), (0, WN.e)(QN("upgrade"), (NN => {
        if (!NN) return;
        const [, nN, eN, tN, KN] = NN.wire;
        if (nN === uN) return;
        const HN = (0, ZN.v)(ON, tN, KN);
        YN({
          accent: {
            tone: "Cyan"
          },
          iconItem: null,
          title: "" === nN ? ON(`${ZN.h}upgradeFree`, {
            upgrade: HN
          }) : ON(`${ZN.h}upgradeBought`, {
            name: VN(eN),
            upgrade: HN
          }),
          sub: ""
        })
      })), (0, WN.e)(QN("hud"), (NN => {
        var nN;
        const eN = Yn(NN),
          tN = performance.now();
        if ("match" === (null === (nN = NN.wire) || void 0 === nN ? void 0 : nN[0]))
          for (const [uN, KN] of null !== (VN = RN.current) && void 0 !== VN ? VN : []) {
            var VN;
            !eN.has(uN) && KN <= tN + 2e3 && YN({
              accent: {
                tone: "bedsGone" === uN ? "Red" : "Cyan"
              },
              iconItem: (0, ZN.C)(uN),
              title: (0, ZN.n)(ON, uN),
              sub: ON(`${ZN.h}phaseReached_${uN}`)
            })
          }
        RN.current = eN
      }));
      const wN = performance.now(),
        bN = FN.current > wN,
        {
          shown: sN
        } = KN,
        oN = null !== sN && sN.until > wN;
      (0, tN.useEffect)((() => {
        const NN = performance.now();
        HN((nN => function(NN, nN, eN) {
          const {
            shown: tN,
            waiting: ON
          } = NN, VN = null !== tN && tN.until > nN;
          if (eN > nN) return VN ? {
            shown: null,
            waiting: ON.length < 4 ? [tN.toast, ...ON] : ON
          } : NN;
          if (VN) return NN;
          const uN = ON.filter((NN => {
            let {
              at: tN
            } = NN;
            return nN - Math.max(tN, eN) < 15e3
          }));
          if (0 === uN.length) return null === tN && 0 === ON.length ? NN : hn;
          const [KN, ...HN] = uN;
          return {
            shown: {
              toast: KN,
              until: nN + (HN.length > 0 ? 2e3 : 3e3)
            },
            waiting: HN
          }
        }(nN, NN, FN.current)))
      }), [KN, oN, bN]);
      const yN = new Map([...rN].filter((NN => {
          let [, nN] = NN;
          return nN > wN
        }))),
        CN = [oN ? sN.until : 0, ...yN.values(), null !== (nN = null === LN || void 0 === LN ? void 0 : LN.until) && void 0 !== nN ? nN : 0, null !== (eN = null === TN || void 0 === TN ? void 0 : TN.until) && void 0 !== eN ? eN : 0, bN && KN.waiting.length > 0 ? FN.current : 0].filter((NN => NN > wN));
      return (0, fn.e)(CN.length > 0 ? Math.min(...CN) : 0), {
        toast: oN ? sN.toast : null,
        flashes: yN,
        bedLost: LN && LN.until > wN ? LN.value : null,
        stamp: TN && TN.until > wN ? TN.value : null
      }
    }

    function Yn(NN) {
      var nN, eN;
      return new Map((null !== (nN = null === (eN = NN.wire) || void 0 === eN ? void 0 : eN[6]) && void 0 !== nN ? nN : []).map(((nN, eN) => {
        let [tN] = nN;
        return [tN, NN.scheduleAt[eN]]
      })))
    }

    function gn(NN) {
      let {
        store: nN
      } = NN;
      const eN = (0, wN.g)(nN, "hud"),
        ON = (0, gN.m)(),
        VN = Xn(nN),
        {
          t: uN
        } = (0, XN.D)();
      ! function(NN, nN) {
        (0, tN.useEffect)((() => (0, zN.n)({
          mark: (eN, tN) => function(NN, nN, eN, tN) {
            const ON = null === nN.victim.id ? (0, ZN.F)(nN.withItem) : null;
            if (null !== ON) return {
              tag: null,
              className: "BedwarsBedRow",
              victimName: tN(`${ZN.h}bedRow`, {
                team: (0, ZN.r)(tN, ON)
              })
            };
            const VN = nN.killer.id !== nN.victim.id && NN.get("leaderboard").some((NN => {
              let [eN] = NN;
              return eN === nN.killer.id
            }));
            return NN.get("finalKills").some((NN => {
              let {
                at: tN,
                wire: ON
              } = NN;
              return ON[4] === nN.victim.id && (!VN || ON[1] === nN.killer.id) && Math.abs(tN - eN) < 1e3
            })) ? {
              tag: tN(`${ZN.h}finalTag`),
              className: null,
              victimName: null
            } : null
          }(NN, eN, tN, nN)
        })), [NN, nN]), (0, WN.e)(QN("finalKills"), zN.j)
      }(nN, uN);
      const KN = eN.wire;
      if (!KN || "match" !== KN[0] || ON) return null;
      const HN = KN[4];
      return (0, bN.jsxs)("div", {
        className: "BedwarsHud",
        children: [(0, bN.jsx)(tn, {
          hud: eN,
          wire: KN,
          moments: VN
        }), !HN && (0, bN.jsxs)(bN.Fragment, {
          children: [(0, bN.jsx)(Ln, {}), (0, bN.jsx)(nn, {
            moments: VN
          })]
        })]
      })
    }
    var Jn = eN(43700),
      wn = eN(37599),
      Zn = eN(43703);

    function bn(NN) {
      var nN;
      let {
        store: eN,
        state: tN
      } = NN;
      const {
        t: ON
      } = (0, XN.D)(), VN = (0, gN.q)(), uN = (0, Tn.f)((0, wN.g)(eN, "death"), tN.alive), KN = (0, wN.g)(eN, "hud").wire, HN = yN(eN);
      (0, wn.c)(tN.showing);
      const [, fN = "other", rN = "", dN = "", LN = "", BN = "", jN = []] = null !== uN && void 0 !== uN ? uN : [], TN = "player" === fN && "" !== rN, hN = null === KN || void 0 === KN || null === (nN = KN[5].find((NN => {
        let [nN] = NN;
        return nN === KN[3]
      }))) || void 0 === nN ? void 0 : nN[1], RN = TN && (0, bN.jsxs)(bN.Fragment, {
        children: [BN && (0, bN.jsxs)(bN.Fragment, {
          children: [(0, bN.jsx)("span", {
            className: "BedwarsDeathItem",
            children: (0, bN.jsx)(JN.e, {
              itemName: BN,
              amount: 0
            })
          }), (0, bN.jsx)("span", {
            children: BN
          }), (0, bN.jsx)("span", {
            children: "\xb7"
          })]
        }), (0, bN.jsx)(MN, {
          team: LN
        }), (0, bN.jsx)("span", {
          children: (0, ZN.r)(ON, LN)
        })]
      }), YN = !TN && "" !== dN && ON(`${GN}lastHitBy`, {
        name: VN(dN)
      });
      return (0, bN.jsxs)("div", {
        className: "BedwarsDeathCard MatchDeathCard",
        style: TN ? (0, ZN.s)(LN) : void 0,
        children: [HN && (0, bN.jsx)("div", {
          className: "BedwarsDeathResult",
          children: (0, bN.jsx)(CN, {
            result: HN
          })
        }), (0, bN.jsx)(Zn.b, {
          killerId: TN ? rN : null,
          eyebrow: TN && ON(`${GN}killedBy`),
          title: TN ? VN(dN) : cN(ON, fN),
          detail: RN || YN,
          state: tN
        }), (0, bN.jsxs)("div", {
          className: "BedwarsDeathLife",
          children: [KN && hN && (0, bN.jsxs)("span", {
            className: FN()("BedwarsDeathChip SmallTextBold", "gone" === hN ? "Bad" : "Good"),
            children: [(0, bN.jsx)(MN, {
              team: KN[3],
              gone: "gone" === hN
            }), ON("gone" === hN ? `${GN}bedGoneLastLife` : `${GN}bedSafe`)]
          }), uN && jN.map((NN => (0, bN.jsx)(Gn, {
            loss: NN
          }, NN[0]))), uN && 0 === jN.length && (0, bN.jsx)("span", {
            className: "BedwarsDeathChip SmallTextBold Dim",
            children: ON(`${GN}nothingLost`)
          })]
        }), (0, bN.jsx)("div", {
          className: "BedwarsDeathStatus FullyFancyText",
          children: tN.status
        })]
      })
    }

    function Gn(NN) {
      let {
        loss: [nN, eN, tN]
      } = NN;
      const {
        t: ON
      } = (0, XN.D)();
      return (0, bN.jsxs)("span", {
        className: "BedwarsDeathChip SmallTextBold",
        children: ["" !== tN && (0, bN.jsx)("span", {
          className: "BedwarsDeathItem",
          children: (0, bN.jsx)(JN.e, {
            itemName: `${tN} ${nN}`,
            amount: 0
          })
        }), ON(`${GN}tool_${nN}`), ": ", (0, bN.jsx)("s", {
          children: eN
        }), "" !== tN && ` \u2192 ${tN}`]
      })
    }

    function sn(NN) {
      var nN;
      let {
        store: eN,
        actions: tN,
        showing: ON
      } = NN;
      const {
        t: VN
      } = (0, XN.D)(), uN = (0, wN.g)(eN, "hud").wire, KN = (0, wN.g)(eN, "eliminations"), HN = (0, wN.g)(eN, "leaderboard"), FN = yN(eN), fN = (0, gN.i)(), rN = null !== uN && (null !== FN || "match" === uN[0] && uN[4]) && "" !== uN[3];
      if ((0, wn.c)(ON && rN), !uN || !rN) return (0, bN.jsx)(bN.Fragment, {
        children: tN
      });
      const dN = uN[3],
        LN = null === (nN = KN.find((NN => NN.wire[1] === dN))) || void 0 === nN ? void 0 : nN.wire,
        BN = HN.find((NN => NN[0] === fN));
      return (0, bN.jsxs)("div", {
        className: "BedwarsEliminated",
        children: [(0, bN.jsxs)("div", {
          className: "BedwarsEliminatedCard",
          children: [FN && (0, bN.jsx)(CN, {
            result: FN
          }), !FN && (0, bN.jsxs)(bN.Fragment, {
            children: [(0, bN.jsxs)("div", {
              className: "BedwarsEliminatedTitle FullyFancyText",
              children: [(0, bN.jsx)(TN.d, {
                name: "skull"
              }), VN(`${GN}eliminated`)]
            }), (0, bN.jsxs)("div", {
              className: "BedwarsEliminatedPlace FullyFancyText",
              children: [LN && (0, bN.jsxs)(bN.Fragment, {
                children: ["#", LN[2], " ", (0, bN.jsx)("span", {
                  children: VN(`${GN}ofTeams`, {
                    teams: String(LN[3])
                  })
                })]
              }), !LN && (0, bN.jsx)("span", {
                children: VN(`${GN}teamPlaysOn`)
              })]
            })]
          }), BN && (0, bN.jsxs)("div", {
            className: "BedwarsEliminatedStats",
            children: [(0, bN.jsx)(gN.f, {
              value: String(BN[4]),
              label: VN(`${GN}finalKills`)
            }), (0, bN.jsx)(gN.f, {
              value: String(BN[5]),
              label: VN(`${GN}bedsBroken`)
            }), (0, bN.jsx)(gN.f, {
              value: String(BN[3]),
              label: VN(`${GN}kills`)
            })]
          })]
        }), (0, bN.jsx)("div", {
          className: "BedwarsEliminatedActions",
          children: tN
        })]
      })
    }
    var cn = eN(2761),
      yn = eN(37548),
      Cn = eN(6152),
      Mn = eN(40804),
      Dn = eN(37406),
      pn = eN(6488),
      vn = eN(43705);

    function In(NN) {
      var nN;
      let {
        store: eN
      } = NN;
      const ON = (0, wN.g)(eN, "roundEnd"),
        [VN, , , uN = ""] = null !== (nN = (0, wN.g)(eN, "hud").wire) && void 0 !== nN ? nN : [],
        KN = (0, jN.k)("localPlayerAlive"),
        HN = (0, iN.l)(ON.lobbyAt),
        FN = (0, gN.m)(),
        [fN, rN] = (0, tN.useState)(0),
        {
          isUiHidden: dN
        } = (0, LN.s)(["isUiHidden"]),
        BN = !1 === (0, Cn.f)(),
        TN = "roundEnd" === ON.wire[0] && "ended" === VN && KN && HN > 0 && !FN && fN !== ON.lobbyAt && !dN && BN;
      return (0, wn.k)(TN), (0, bN.jsx)(Dn.e, {
        showing: TN,
        globallyUniqueKey: "BedwarsResults",
        children: "roundEnd" === ON.wire[0] && (0, bN.jsx)(Sn, {
          wire: ON.wire,
          myTeam: uN,
          secondsLeft: HN,
          close: () => {
            rN(ON.lobbyAt)
          }
        })
      })
    }

    function Sn(NN) {
      let {
        wire: nN,
        myTeam: eN,
        secondsLeft: ON,
        close: VN
      } = NN;
      const {
        t: uN
      } = (0, XN.D)(), KN = (0, Mn.b)(), HN = (0, yn.f)(), [fN] = (0, tN.useState)((() => performance.now())), rN = (0, wn.g)(fN), [, dN, , LN, BN, jN, hN, YN, JN, iN] = nN;
      return (0, bN.jsx)(pn.c, {
        close: VN,
        togglePointerLock: !1,
        closeOnPressBackground: !1,
        className: "BedwarsResultsScreen MatchResultsScreen",
        children: (0, bN.jsxs)("section", {
          className: FN()("BedwarsResults", "win" === dN ? "Won" : "Lost"),
          role: "dialog",
          "aria-modal": "true",
          "aria-labelledby": "bedwarsResultsTitle",
          children: [(0, bN.jsxs)("header", {
            id: "bedwarsResultsTitle",
            className: "BedwarsResultsTop",
            children: [(0, bN.jsx)(gN.e, {
              children: oN(uN, nN)
            }), "spectated" !== dN && "" !== LN && (0, bN.jsx)("div", {
              className: "BedwarsResultsWhy SmallTextBold",
              style: (0, ZN.s)(LN),
              children: uN(`${GN}teamWins`, {
                team: (0, ZN.r)(uN, LN)
              })
            })]
          }), (0, bN.jsxs)("div", {
            className: "BedwarsResultsMid",
            children: [jN && (0, bN.jsx)(kn, {
              mvp: jN
            }), "spectated" !== dN && (0, bN.jsxs)("div", {
              className: "BedwarsResultsYou",
              children: [(0, bN.jsx)(gN.f, {
                value: String(YN),
                label: uN(`${GN}finalKills`)
              }), (0, bN.jsx)(gN.f, {
                value: String(JN),
                label: uN(`${GN}bedsBroken`)
              }), (0, bN.jsx)(gN.f, {
                value: String(hN),
                label: uN(`${GN}kills`)
              })]
            }), BN.length > 0 && (0, bN.jsx)("ol", {
              className: "BedwarsResultsPlaces",
              children: BN.map((NN => (0, bN.jsx)(Un, {
                entry: NN,
                mine: NN[0] === eN && "spectated" !== dN
              }, NN[0])))
            })]
          }), (0, bN.jsxs)("div", {
            className: "BedwarsResultsActions",
            children: [(0, bN.jsxs)(RN.T, {
              onClick: cn.g,
              disabled: !rN,
              touchPressOn: "pointerup",
              children: [(0, bN.jsx)(TN.d, {
                name: "door-open"
              }), " ", uN(`${GN}leave`)]
            }), (0, bN.jsx)(RN.f, {
              onClick: VN,
              disabled: !rN,
              touchPressOn: "pointerup",
              children: uN("sessionBasedGame:stayInLobby")
            }), (0, bN.jsxs)(RN.m, {
              className: "BedwarsResultsPlayAgain",
              onClick: KN,
              disabled: !rN,
              padDefaultFocus: !0,
              touchPressOn: "pointerup",
              children: [(0, bN.jsx)(vn.b, {
                secondsLeft: ON,
                totalSeconds: Math.round(iN / 1e3),
                done: !1
              }), uN("respawnPage:playAgain")]
            })]
          }), null !== HN && (0, bN.jsx)(yn.d, {
            offer: HN
          })]
        })
      })
    }

    function kn(NN) {
      let {
        mvp: [nN, eN, tN, , , ON, VN]
      } = NN;
      const {
        t: uN
      } = (0, XN.D)(), KN = (0, gN.q)();
      return (0, bN.jsxs)("div", {
        className: "BedwarsResultsMvp",
        style: (0, ZN.s)(tN),
        children: [(0, bN.jsx)("span", {
          className: "BedwarsResultsCrown",
          children: (0, bN.jsx)(TN.d, {
            name: "crown"
          })
        }), (0, bN.jsx)("div", {
          className: "BedwarsResultsMvpHead",
          children: (0, bN.jsx)(gN.c, {
            playerId: nN
          })
        }), (0, bN.jsx)("div", {
          className: "BedwarsResultsMvpLabel SmallTextBold",
          children: uN(`${GN}mvp`)
        }), (0, bN.jsx)("div", {
          className: "BedwarsResultsMvpName SmallTextBold",
          children: KN(eN)
        }), (0, bN.jsx)("div", {
          className: "BedwarsResultsMvpStats SmallTextBold",
          children: uN(`${GN}mvpStats`, {
            finalKills: String(ON),
            beds: String(VN)
          })
        })]
      })
    }

    function Un(NN) {
      let {
        entry: [nN, eN],
        mine: tN
      } = NN;
      const {
        t: ON
      } = (0, XN.D)();
      return (0, bN.jsxs)("li", {
        className: FN()("BedwarsResultsPlace SmallTextBold", {
          Mine: tN
        }),
        style: (0, ZN.s)(nN),
        children: [(0, bN.jsxs)("span", {
          className: "BedwarsResultsPlaceNumber",
          children: ["#", eN]
        }), (0, bN.jsx)(MN, {
          team: nN
        }), (0, bN.jsx)("span", {
          className: "BedwarsResultsPlaceTeam",
          children: (0, ZN.r)(ON, nN)
        })]
      })
    }

    function Qn(NN) {
      var nN, eN;
      let {
        store: ON
      } = NN;
      const uN = "lobby" !== (null !== (nN = null === (eN = (0, wN.g)(ON, "hud").wire) || void 0 === eN ? void 0 : eN[0]) && void 0 !== nN ? nN : "lobby");
      return (0, Jn.b)(uN), (0, tN.useEffect)((() => {
        const NN = (0, VN.N)((NN => (0, bN.jsx)(bn, {
            store: ON,
            state: NN
          })), {
            closesOnRespawn: !0
          }),
          nN = (0, VN.H)(((NN, nN) => (0, bN.jsx)(sn, {
            store: ON,
            actions: NN,
            showing: nN
          })));
        return () => {
          NN(), nN()
        }
      }), [ON]), (0, bN.jsx)(In, {
        store: ON
      })
    }

    function xn(NN) {
      return (0, bN.jsxs)(bN.Fragment, {
        children: [(0, bN.jsx)(gn, {
          ...NN
        }), (0, bN.jsx)(Qn, {
          ...NN
        }), (0, bN.jsx)(EN, {
          ...NN
        })]
      })
    }
    const an = "BedwarsUi",
      Pn = function(NN, nN, eN) {
        let HN;
        const FN = new lN;
        let fN = null,
          rN = null;
        return {
          plugins: {
            placeAgainstBeds: (0, uN.e)()
          },
          onCreate: NN => {
            HN = NN, document.body.classList.add(an), rN = (0, KN.f)(HN), fN = (0, VN.R)((0, tN.createElement)(xn, {
              store: FN,
              votes: rN
            }), {
              content: (0, tN.createElement)(DN, {
                store: FN,
                variation: eN
              })
            })
          },
          onClose: () => {
            var NN, nN;
            document.body.classList.remove(an), null === (NN = fN) || void 0 === NN || NN(), fN = null, null === (nN = rN) || void 0 === nN || nN.dispose(), rN = null
          },
          onReceivedMessageFromServer: (NN, nN) => {
            if (FN.vr(NN, nN), NN === ON) {
              var eN;
              const NN = FN.get("lobby").wire;
              null === (eN = rN) || void 0 === eN || eN.onCards("lobby" === NN[0] ? NN[7] : [])
            }
          },
          onPlayerAltAction: (NN, nN, eN, tN, ON, VN) => {
            ((NN, nN) => {
              if (!nN || "Mesh" !== HN.getEntityType(nN)) return;
              const eN = HN.getEntityName(nN);
              "Upgrades" === eN ? HN.openShop(NN, !1, "Upgrades") : "Items" === eN && HN.openShop(NN, !1, "Recommended")
            })(NN, VN)
          }
        }
      }
  },
  37468: (NN, nN, eN) => {
    eN.d(nN, {
      C: () => dN,
      F: () => HN,
      G: () => fN,
      I: () => hN,
      e: () => VN,
      h: () => ON,
      l: () => KN,
      n: () => rN,
      r: () => FN,
      s: () => uN,
      v: () => BN,
      w: () => jN,
      z: () => RN
    });
    var tN = eN(448);
    const ON = "bedwarsHud:",
      VN = ["Coal", "Iron Bar", "Diamond", "Moonstone"];

    function uN(NN) {
      if ("" !== NN) return {
        "--team": (0, tN.eb)(NN),
        "--teamText": (0, tN.gb)(NN)
      }
    }

    function KN(NN) {
      return `${(0,tN.bb)(NN)} Bed`
    }

    function HN(NN) {
      const nN = /^_?(\w+) Bed$/.exec(NN);
      return nN ? (0, tN.W)(nN[1]) : null
    }

    function FN(NN, nN) {
      return NN(`${ON}team_${nN}`)
    }

    function fN(NN, nN) {
      return [...NN.filter((NN => {
        let [eN] = NN;
        return eN === nN
      })), ...NN.filter((NN => {
        let [eN] = NN;
        return eN !== nN
      }))]
    }

    function rN(NN, nN) {
      return NN(`${ON}phase_${nN}`)
    }

    function dN(NN) {
      switch (NN) {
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
    const LN = new Set(["armour", "damage", "generator"]);

    function BN(NN, nN, eN) {
      return LN.has(nN) ? NN(`${ON}upgrade_${nN}`, {
        level: (0, tN.Z)(eN)
      }) : NN("alarm" === nN && eN >= 2 ? `${ON}upgrade_recallAlarm` : `${ON}upgrade_${nN}`)
    }

    function jN(NN) {
      return NN.chest ? null : VN.map((nN => {
        let eN = 0;
        for (const ON of NN.player) {
          var tN;
          if ((null === ON || void 0 === ON ? void 0 : ON.name) === nN) eN += null !== (tN = ON.amount) && void 0 !== tN ? tN : 1
        }
        return eN
      })).join(",")
    }

    function TN(NN) {
      return NN.split(",").map(Number)
    }

    function hN(NN, nN) {
      const eN = null === nN ? void 0 : TN(nN);
      return Object.fromEntries(VN.map(((nN, tN) => {
        var ON;
        const VN = NN[nN],
          uN = null !== (ON = null === VN || void 0 === VN ? void 0 : VN.amount) && void 0 !== ON ? ON : 0,
          KN = null === VN || void 0 === VN ? void 0 : VN.inventoryAmount;
        return [nN, eN && void 0 !== KN ? Math.max(0, uN + eN[tN] - KN) : uN]
      })))
    }

    function RN(NN, nN) {
      const eN = TN(nN);
      return VN.every(((nN, tN) => {
        var ON;
        return (null === (ON = NN[nN]) || void 0 === ON ? void 0 : ON.inventoryAmount) === eN[tN]
      }))
    }
  },
  42240: (NN, nN, eN) => {
    eN.d(nN, {
      e: () => KN
    });
    var tN = eN(448),
      ON = eN(41098),
      VN = eN(6433);
    const uN = ["Leaf Bed", "_Leaf Bed Head", ...tN.qd.flatMap((NN => [`${NN} Bed`, `_${NN} Bed Head`, `${NN} Strongbed`, `_${NN} Strongbed Head`]))];

    function KN() {
      let NN;
      return {
        onCreate(nN) {
          NN = nN
        },
        altVetoBlocks: uN,
        onPlayerAttemptAltAction(nN, eN, tN, uN, KN, HN) {
          var FN;
          if ((0, ON.b)(NN.getMetaInfo(KN).rootName) && !NN.isEntityInteractable(HN) && (0, VN.g)(null === (FN = NN.TVN(nN)) || void 0 === FN ? void 0 : FN.typeObj.type)) return "preventAction"
        }
      }
    }
  },
  43681: (NN, nN, eN) => {
    eN.d(nN, {
      d: () => KN
    });
    var tN = eN(1354),
      ON = eN.n(tN),
      VN = eN(40798),
      uN = eN(1521);

    function KN(NN) {
      let {
        place: nN,
        hidden: eN = !1,
        children: tN
      } = NN;
      return "OverHotbar" !== nN ? (0, uN.jsx)("div", {
        className: ON()("ClientGameCentreSlot", nN, {
          Hidden: eN
        }),
        children: tN
      }) : (0, uN.jsx)(VN.g, {
        children: (0, uN.jsx)("div", {
          className: "ClientGameOverHotbar",
          children: (0, uN.jsx)("div", {
            className: "ClientGameCentreSlot OverHotbar",
            children: tN
          })
        })
      })
    }
  },
  43660: (NN, nN, eN) => {
    eN.d(nN, {
      c: () => uN
    });
    var tN = eN(2502),
      ON = eN(43645),
      VN = eN(1521);

    function uN(NN) {
      let {
        status: nN,
        cards: eN
      } = NN;
      const uN = (0, tN.k)("localPlayerAlive");
      return (0, ON.m)() ? null : (0, VN.jsxs)(VN.Fragment, {
        children: [nN, uN && eN]
      })
    }
  },
  43668: (NN, nN, eN) => {
    eN.d(nN, {
      e: () => jN,
      h: () => hN,
      j: () => LN,
      l: () => TN
    });
    var tN = eN(77),
      ON = eN(1354),
      VN = eN.n(ON),
      uN = eN(1709),
      KN = eN(37602),
      HN = eN(40824),
      FN = eN(21),
      fN = eN(1441),
      rN = eN(1521);
    const dN = 10;

    function LN(NN) {
      let {
        waiting: nN,
        waitingFor: eN,
        startsAt: ON,
        lead: VN,
        children: uN
      } = NN;
      const [HN, FN] = (0, tN.useState)(null), [fN, dN] = (0, tN.useState)(null), {
        top: LN
      } = (0, KN.s)(HN, fN);
      return (0, rN.jsx)("div", {
        ref: dN,
        className: "LobbyStatusContainer",
        style: null === LN ? void 0 : {
          top: LN
        },
        children: (0, rN.jsxs)("div", {
          ref: FN,
          className: "LobbyStatus",
          children: [(0, rN.jsx)(BN, {
            waiting: nN,
            waitingFor: eN,
            startsAt: ON,
            lead: VN
          }), void 0 !== uN && (0, rN.jsx)("div", {
            className: "LobbyStatusRow",
            children: uN
          })]
        })
      })
    }

    function BN(NN) {
      let {
        waiting: nN,
        waitingFor: eN,
        startsAt: tN,
        lead: ON
      } = NN;
      const {
        t: uN
      } = (0, fN.D)(), KN = (0, HN.l)(nN ? 0 : tN);
      return (0, rN.jsxs)("div", {
        className: "LobbyCountdown",
        children: [void 0 !== ON && (0, rN.jsx)("span", {
          className: "LobbyCountdownLead",
          children: ON
        }), nN && (0, rN.jsx)("span", {
          className: "LobbyCountdownLabel",
          children: void 0 === eN ? uN("clientGameLobby:waiting") : uN(1 === eN ? "clientGameLobby:waitingFor_one" : "clientGameLobby:waitingFor_many", {
            count: eN
          })
        }), !nN && (0, rN.jsxs)(rN.Fragment, {
          children: [(0, rN.jsx)("span", {
            className: "LobbyCountdownLabel",
            children: uN("clientGameLobby:startingIn")
          }), (0, rN.jsx)("span", {
            className: VN()("LobbyCountdownTime", {
              Soon: KN < dN
            }),
            children: (0, HN.e)(KN)
          })]
        })]
      })
    }

    function jN(NN) {
      let {
        count: nN,
        cap: eN,
        mine: tN,
        style: ON,
        label: uN,
        className: KN,
        title: HN
      } = NN;
      const {
        t: FN
      } = (0, fN.D)();
      return (0, rN.jsxs)("span", {
        className: VN()("LobbyPad", KN, {
          Mine: tN,
          Full: nN >= eN
        }),
        style: ON,
        title: HN,
        children: [uN, (0, rN.jsx)("span", {
          className: "LobbyPadCount",
          children: FN("clientGameLobby:teamCount", {
            count: nN,
            cap: eN
          })
        })]
      })
    }

    function TN(NN) {
      let {
        onPad: nN
      } = NN;
      const {
        t: eN
      } = (0, fN.D)(), {
        isTouchScreen: tN
      } = (0, FN.s)(["isTouchScreen"]);
      return (0, rN.jsx)("span", {
        className: "LobbyTeamHint",
        children: eN(tN ? "clientGameLobby:teamHintTouch" : nN ? "clientGameLobby:teamHintSwitch" : "clientGameLobby:teamHintPick")
      })
    }

    function hN(NN) {
      let {
        count: nN,
        max: eN
      } = NN;
      const {
        t: tN
      } = (0, fN.D)();
      return (0, rN.jsxs)("span", {
        className: "LobbyPlayers",
        children: [(0, rN.jsx)(uN.d, {
          name: "user-group"
        }), tN("clientGameLobby:players", {
          count: nN,
          max: eN
        })]
      })
    }
  },
  43625: (NN, nN, eN) => {
    eN.d(nN, {
      b: () => uN,
      f: () => HN
    });
    var tN = eN(43634),
      ON = eN(42712),
      VN = eN(27);
    const uN = "clientGame:mapVote";
    class KN {
      constructor(NN, nN) {
        this.dr = NN, this.api = nN, this.view = {
          hidden: !1,
          pending: null
        }, this.unsent = !1, this.spacingTimer = null, this.cardsKey = "", this.pendingTimer = null, this.vote = NN => {
          this.unsent = !0, this.set({
            hidden: !0,
            pending: NN
          }), this.flush()
        }, this.addMap = (NN, nN) => {
          this.api.sendMessageToServer(tN.g, {
            lobbyMapKey: NN,
            shownPrice: nN
          })
        }, this.showAddMap = NN => {
          this.api.sendMessageToServer(tN.h, {
            shown: NN
          })
        }, this.setHidden = NN => {
          this.set({
            ...this.view,
            hidden: NN
          })
        }
      }
      getView() {
        return this.view
      }
      onCards(NN) {
        const nN = NN.map((NN => NN[0])).join("\n");
        if (nN !== this.cardsKey) return this.cardsKey = nN, this.unsent = !1, void this.set({
          hidden: !1,
          pending: null
        });
        const eN = this.view.pending;
        if (null === eN) return;
        const tN = NN.find((NN => NN[0] === eN));
        (!tN || tN[6] && !this.unsent) && (this.unsent = !1, this.set({
          ...this.view,
          pending: null
        }))
      }
      dispose() {
        this.clearPendingTimer(), null !== this.spacingTimer && (clearTimeout(this.spacingTimer), this.spacingTimer = null)
      }
      flush() {
        const NN = this.view.pending;
        this.unsent && null !== NN && null === this.spacingTimer && (this.unsent = !1, this.api.sendMessageToServer(tN.k, {
          lobbyMapKey: NN
        }), this.spacingTimer = setTimeout((() => {
          this.spacingTimer = null, this.flush()
        }), 1e3), this.clearPendingTimer(), this.pendingTimer = setTimeout((() => {
          this.pendingTimer = null, this.unsent || this.view.pending !== NN || this.set({
            ...this.view,
            pending: null
          })
        }), ON.c))
      }
      clearPendingTimer() {
        null !== this.pendingTimer && (clearTimeout(this.pendingTimer), this.pendingTimer = null)
      }
      set(NN) {
        this.view = NN, this.dr(NN)
      }
    }

    function HN(NN) {
      return new KN((NN => {
        VN.k.dr(uN, NN, !0)
      }), NN)
    }
  },
  43671: (NN, nN, eN) => {
    eN.d(nN, {
      e: () => dn
    });
    var tN = eN(77),
      ON = eN(1354),
      VN = eN.n(ON),
      uN = eN(43634),
      KN = eN(40798),
      HN = eN(1709),
      FN = eN(37423),
      fN = eN(2528),
      rN = eN(2517),
      dN = eN(7313),
      LN = eN(3953),
      BN = eN(2392),
      jN = eN(6499),
      TN = eN(4917),
      hN = eN(1791),
      RN = eN(1531),
      XN = eN(1542),
      YN = eN(21),
      gN = eN(2502),
      JN = eN(1441),
      iN = eN(1837),
      wN = eN(43625),
      ZN = eN(980),
      bN = eN(145);
    const GN = {
      [uN.c]: {
        price: 150,
        games: ["bedwars", "shooting"],
        liveFlag: ZN.w
      }
    };
    new RegExp("^[A-Za-z0-9_-]{1,64}$");

    function sN(NN) {
      var nN;
      let eN = arguments.length > 1 && void 0 !== arguments[1] ? arguments[1] : GN;
      return null !== (nN = (0, bN.c)(eN, NN)) && void 0 !== nN ? nN : null
    }
    var cN = eN(42712),
      oN = eN(2080),
      yN = eN(4418);
    var CN = eN(3964),
      MN = eN(2428),
      DN = eN(1596),
      pN = eN(1492),
      vN = eN(4334),
      IN = eN(1521);
    const SN = 1e4,
      kN = 6e4;
    let UN = null;

    function QN() {
      var NN, nN;
      return null !== (NN = null === (nN = sN(uN.c)) || void 0 === nN ? void 0 : nN.price) && void 0 !== NN ? NN : null
    }

    function lN(NN, nN, eN, ON) {
      const {
        t: VN
      } = (0, JN.D)(), [KN, HN] = (0, tN.useState)(!1), [FN, fN] = (0, tN.useState)(!1), rN = ON && "open" === (null === NN || void 0 === NN ? void 0 : NN[0]) ? NN[1] : null, dN = ON && "pending" === (null === NN || void 0 === NN ? void 0 : NN[0]);
      (0, tN.useEffect)((() => {
        if (!ON) return;
        nN.showAddMap(!0);
        const NN = setInterval((() => {
          nN.showAddMap(!0)
        }), SN);
        return () => {
          clearInterval(NN), nN.showAddMap(!1)
        }
      }), [ON, nN]), (0, tN.useEffect)((() => {
        if (!FN) return;
        const NN = setTimeout((() => {
          fN(!1)
        }), cN.c);
        return () => {
          clearTimeout(NN)
        }
      }), [FN, NN]);
      const LN = dN || void 0 !== NN && null !== NN && "open" !== NN[0];
      (0, tN.useEffect)((() => {
        LN && FN && fN(!1)
      }), [LN, FN]), (0, tN.useEffect)((() => {
        null === rN && HN(!1)
      }), [rN]);
      return {
        maps: rN,
        adding: dN || FN,
        pickerOpen: KN && null !== rN,
        pressAdd: () => {
          (0, oN.f)({
            id: "map_vote.add_map"
          }), HN(!0)
        },
        pressBack: () => {
          (0, oN.f)({
            id: "map_vote.add_map_back"
          }), HN(!1)
        },
        buy: NN => {
          const [tN, ON, KN] = NN;
          (0, oN.f)({
            id: "map_vote.add_map_pick",
            value: tN
          });
          const FN = function() {
            var NN, nN;
            const eN = null !== (NN = null === (nN = vN.premiumCurrencyWalletStore.getState().data) || void 0 === nN ? void 0 : nN.balance) && void 0 !== NN ? NN : null,
              tN = QN();
            if (null === eN || null === tN) return null;
            return eN < tN ? "short" : "decline"
          }();
          (async function(NN, nN, eN) {
            const tN = sN(NN);
            return null === tN ? null : await (0, yN.h)(nN, eN, tN.price, `inGameItem:${NN}`) ? tN.price : null
          })(uN.c, VN("mapPick:confirmTitle", {
            map: ON
          }), (0, IN.jsx)(xN, {
            name: ON,
            src: `/textures/games/${eN}/${KN}`
          })).then((NN => {
            (0, oN.f)({
              id: "map_vote.add_map_confirm",
              value: null !== NN ? "buy" : null !== FN && void 0 !== FN ? FN : "unknown"
            }), null !== NN && (HN(!1), fN(!0), nN.addMap(tN, NN))
          }))
        }
      }
    }

    function xN(NN) {
      let {
        name: nN,
        src: eN
      } = NN;
      const {
        t: tN
      } = (0, JN.D)();
      return (0, IN.jsxs)("div", {
        className: "MapAddConfirmCard",
        children: [(0, IN.jsx)("img", {
          alt: "",
          src: eN
        }), (0, IN.jsx)("div", {
          className: "MapAddConfirmName",
          children: nN
        }), (0, IN.jsx)("div", {
          className: "MapAddConfirmText",
          children: tN("mapPick:confirmText")
        })]
      })
    }

    function aN(NN) {
      let {
        price: nN
      } = NN;
      return (0, IN.jsxs)("span", {
        className: "MapAddPrice",
        children: [(0, IN.jsx)(CN.h, {}), nN]
      })
    }

    function PN(NN) {
      let {
        adding: nN,
        price: eN,
        onOpen: tN
      } = NN;
      const {
        t: ON
      } = (0, JN.D)();
      return (0, IN.jsxs)("button", {
        type: "button",
        className: "MapAddHeaderButton",
        disabled: nN,
        ...(0, iN.e)(tN, "pointerup"),
        children: [(0, IN.jsx)(HN.d, {
          name: "plus"
        }), ON(nN ? "mapPick:adding" : "mapPick:addMapShort"), !nN && (0, IN.jsx)(aN, {
          price: eN
        })]
      })
    }

    function EN(NN) {
      let {
        maps: nN,
        imageDir: eN,
        onPick: tN,
        onBack: ON
      } = NN;
      const {
        t: VN
      } = (0, JN.D)();
      return (0, IN.jsxs)("div", {
        className: "MapAddPicker",
        children: [(0, IN.jsxs)("div", {
          className: "MapVoteHeader MapAddPickerHeader",
          children: [(0, IN.jsx)("span", {
            className: "MapVoteTitle",
            children: VN("mapPick:pickTitle")
          }), (0, IN.jsxs)("button", {
            type: "button",
            className: "MapVoteHide",
            ...(0, iN.e)(ON, "pointerup"),
            children: [(0, IN.jsx)(HN.d, {
              name: "arrow-left"
            }), VN("mapPick:back")]
          })]
        }), (0, IN.jsx)("div", {
          className: "MapAddPickerMaps",
          children: nN.map((NN => {
            const [nN, ON, VN] = NN;
            return (0, IN.jsx)(mN, {
              name: ON,
              src: `/textures/games/${eN}/${VN}`,
              onPick: () => {
                tN(NN)
              }
            }, nN)
          }))
        })]
      })
    }

    function mN(NN) {
      let {
        name: nN,
        src: eN,
        onPick: ON
      } = NN;
      const [VN, uN] = (0, tN.useState)(!1);
      return (0, IN.jsxs)("button", {
        type: "button",
        className: "MapAddPickerMap",
        ...(0, iN.e)(ON, "pointerup"),
        children: [(0, IN.jsx)("span", {
          className: "MapAddPickerMapImage",
          children: !VN && (0, IN.jsx)("img", {
            alt: "",
            src: eN,
            onError: () => {
              uN(!0)
            }
          })
        }), (0, IN.jsx)("span", {
          className: "MapAddPickerMapName",
          children: nN
        })]
      })
    }

    function WN(NN) {
      var nN;
      let {
        addedBy: eN
      } = NN;
      const {
        t: tN
      } = (0, JN.D)(), ON = null === (nN = (0, gN.k)("players").byId[eN]) || void 0 === nN ? void 0 : nN.name, VN = ON ? tN("mapPick:addedBy", {
        player: (0, pN.f)(ON, MN.gameBridge.latest("hiddenPlayerNames"))
      }) : tN("mapPick:addedTag");
      return (0, IN.jsxs)("span", {
        className: "MapVoteCardAdded",
        children: [(0, IN.jsx)(HN.d, {
          name: "plus"
        }), (0, IN.jsx)("span", {
          className: "MapVoteCardAddedText",
          children: VN
        })]
      })
    }
    var zN = eN(4130),
      qN = eN(2588),
      AN = eN(5874),
      Nn = eN(1368),
      nn = eN(27);
    const en = 4,
      tn = 1e3,
      On = [".LobbyStatus"],
      Vn = [...On, ".ChatIconWrapper", ".ChatInputWrapper"],
      un = [...Vn, ".InGameUi .TopRightIcons", ".InGameUi .TopRightElementsRight"],
      Kn = [".BottomMiddleElements > *", "#clientGameHud-bottom > *", ".MiddleTextBottom .MiddleText", ".ControlsTutorialDiv"],
      Hn = [...Kn, ".HotBarContainer.Touch .TouchInventoryKey"];
    const Fn = "mapVoteStrip",
      fn = 8;

    function rn() {
      const NN = (0, RN.v)();
      return 1 === NN.length && NN[0] === Fn && ((0, RN.y)(Fn), !0)
    }

    function dn(NN) {
      var nN, eN, ON, dN, LN;
      let {
        maps: RN,
        myVoteWeight: gN,
        votes: bN,
        imageDir: GN,
        mutationLabel: sN,
        className: cN,
        mapAdd: yN
      } = NN;
      const {
        t: CN
      } = (0, JN.D)(), MN = gN > 1, pN = (0, fN.e)(), vN = !MN && pN, [SN, xN] = (0, tN.useState)(null), aN = (0, hN.f)(wN.b, bN.getView()), {
        isTouchScreen: mN,
        openInGameMenuName: WN,
        openEverythingMenuName: fn,
        loadingOverlayVisible: dn
      } = (0, YN.s)(["isTouchScreen", "openInGameMenuName", "openEverythingMenuName", "loadingOverlayVisible"]), Bn = function(NN, nN) {
        const [eN, ON] = (0, tN.useState)(null);
        return (0, tN.useLayoutEffect)((() => {
          if (!NN) return;
          const eN = () => {
            const eN = NN.getBoundingClientRect(),
              tN = NN => [...document.querySelectorAll(NN.join(","))].flatMap((NN => {
                const nN = NN.getBoundingClientRect(),
                  tN = (nN.left + nN.right) / 2,
                  ON = (0, qN.c)(NN) && !NN.closest(".HudPreviewStage");
                return nN.width > 0 && nN.height > 0 && tN > eN.left && tN < eN.right && ON ? [nN] : []
              })),
              VN = nN && matchMedia("(orientation: portrait)").matches,
              uN = nN && ((0, Nn.k)(window.innerWidth, window.innerHeight) || matchMedia(Nn.g).matches);
            let KN = VN ? Vn : On;
            uN && (KN = un);
            let HN = 0;
            for (const NN of tN(KN)) HN = Math.max(HN, NN.bottom);
            let FN = VN && !uN ? window.innerHeight / 2 : window.innerHeight;
            for (const NN of tN(uN ? Kn : Hn)) FN = Math.min(FN, NN.top);
            const fN = {
              top: HN + en,
              bottom: Math.max(HN + en, FN - en)
            };
            ON((NN => (null === NN || void 0 === NN ? void 0 : NN.top) === fN.top && NN.bottom === fN.bottom ? NN : fN))
          };
          let tN = 0;
          const VN = () => {
            cancelAnimationFrame(tN), tN = requestAnimationFrame(eN)
          };
          eN();
          const uN = setInterval(eN, tn);
          window.addEventListener("resize", VN);
          const KN = [(0, nn.l)(zN.f, VN), (0, nn.l)(AN.e, VN)];
          return () => {
            clearInterval(uN), cancelAnimationFrame(tN), window.removeEventListener("resize", VN);
            for (const NN of KN) NN()
          }
        }), [NN, nN]), eN
      }(SN, mN), jn = function() {
        const NN = !1,
          [nN, eN] = (0, tN.useState)(!0 === UN);
        return (0, tN.useEffect)((() => {
          let NN = !0;
          return (0, DN.i)(ZN.w, {
            maxAgeMs: kN
          }).catch((() => null)).then((nN => {
            UN = null !== nN && void 0 !== nN ? nN : UN, NN && eN(!0 === UN)
          })), () => {
            NN = !1
          }
        }), [NN]), nN
      }(), Tn = lN(yN, bN, GN, jn), hn = QN(), Rn = jn && null !== hn && (null !== Tn.maps || Tn.adding), Xn = null !== WN || null !== fn;
      ! function(NN) {
        const nN = (0, tN.useRef)(!1);
        (0, tN.useEffect)((() => {
          NN && !nN.current && (nN.current = !0, (0, oN.f)({
            id: "map_vote.add_map_shown"
          }))
        }), [NN])
      }(Rn && !Tn.adding && !aN.hidden && !dn && !Xn);
      const Yn = (0, TN.e)(),
        gn = !mN && !aN.hidden && !Xn && !Yn;
      (0, jN.e)(!0, gn, Fn, !0);
      const Jn = gn && !dn;
      (0, tN.useEffect)((() => {
        if (!Jn) return;
        const NN = NN => {
          var nN;
          NN.isTrusted && "mouse" === NN.pointerType && NN.target === (null === (nN = (0, XN.W)().gameRender()) || void 0 === nN ? void 0 : nN.canvas) && rn() && bN.setHidden(!0)
        };
        return window.addEventListener("pointerdown", NN, {
          capture: !0
        }), () => {
          window.removeEventListener("pointerdown", NN, {
            capture: !0
          })
        }
      }), [Jn, bN]);
      const wn = vN && !dn;
      (0, tN.useEffect)((() => {
        wn && (0, rN.f)()
      }), [wn]);
      const Zn = null !== (nN = null !== (eN = aN.pending) && void 0 !== eN ? eN : null === (ON = RN.find((NN => NN[6]))) || void 0 === ON ? void 0 : ON[0]) && void 0 !== nN ? nN : null,
        bn = null !== (dN = null === (LN = RN.find((NN => NN[0] === Zn))) || void 0 === LN ? void 0 : LN[1]) && void 0 !== dN ? dN : null;
      return dn ? null : aN.hidden ? (0, IN.jsx)(KN.g, {
        children: (0, IN.jsxs)("button", {
          type: "button",
          className: "MapVoteChip",
          "data-over-keys": "",
          ...(0, iN.e)((() => {
            bN.setHidden(!1)
          }), "pointerup"),
          children: [(0, IN.jsx)("span", {
            className: "MapVoteChipLabel",
            children: CN("clientGameLobby:mapVote")
          }), (0, IN.jsx)("span", {
            className: "MapVoteChipVote",
            children: null !== bn && void 0 !== bn ? bn : CN("clientGameLobby:notVoted")
          }), !mN && (0, IN.jsxs)("span", {
            className: "MapVoteChipShop",
            children: [CN("clientGameLobby:voteInShop"), (0, IN.jsx)(BN.b, {
              noaAction: "OpenShop",
              padHidesKey: !0
            })]
          }), (0, IN.jsx)(HN.d, {
            name: "angle-up"
          })]
        })
      }) : (0, IN.jsx)("div", {
        className: VN()("MapVoteOverlay", {
          Touch: mN
        }),
        style: null === Bn ? void 0 : {
          top: Bn.top,
          height: Bn.bottom - Bn.top
        },
        children: (0, IN.jsxs)("div", {
          ref: xN,
          className: VN()("MapVoteStrip", cN, {
            Touch: mN
          }),
          children: [(0, IN.jsxs)("div", {
            className: "MapVoteHeader",
            children: [(0, IN.jsx)("span", {
              className: "MapVoteTitle",
              children: CN("clientGameLobby:voteTitle")
            }), (0, IN.jsx)("span", {
              className: "MapVoteHint",
              children: CN("clientGameLobby:voteHint")
            }), vN && (0, IN.jsx)(FN.c, {
              title: CN("hyperMapVote:popupTitle"),
              compact: !0,
              analyticsClick: {
                id: "map_vote.get_hyper",
                value: "strip"
              },
              touchPressOn: "pointerup",
              onClick: () => {
                (0, rN.c)()
              }
            }), Rn && (0, IN.jsx)(PN, {
              adding: Tn.adding,
              price: hn,
              onOpen: () => {
                Tn.adding || Tn.pressAdd()
              }
            }), (0, IN.jsxs)("button", {
              type: "button",
              className: "MapVoteHide",
              ...(0, iN.e)((() => {
                bN.setHidden(!0)
              }), "pointerup"),
              children: [CN("clientGameLobby:hide"), (0, IN.jsx)(HN.d, {
                name: "angle-down"
              })]
            })]
          }), MN && (0, IN.jsx)("div", {
            className: "MapVoteHyperLine",
            children: CN("hyperMapVote:yourVoteCounts")
          }), Tn.pickerOpen && null !== Tn.maps && (0, IN.jsx)(EN, {
            maps: Tn.maps,
            imageDir: GN,
            onPick: Tn.buy,
            onBack: Tn.pressBack
          }), (0, IN.jsx)("div", {
            className: "MapVoteCards",
            hidden: Tn.pickerOpen,
            style: {
              "--map-cards": RN.length
            },
            children: RN.map(((NN, nN) => (0, IN.jsx)(Ln, {
              map: NN,
              chance: (0, uN.n)(RN, nN),
              mine: Zn === NN[0],
              onVote: NN => {
                bN.vote(NN), rn()
              },
              showHeads: !mN,
              imageDir: GN,
              mutationLabel: sN(NN[3]),
              addShown: jn
            }, NN[0])))
          })]
        })
      })
    }

    function Ln(NN) {
      let {
        map: nN,
        chance: eN,
        mine: ON,
        onVote: uN,
        showHeads: KN,
        imageDir: FN,
        mutationLabel: fN,
        addShown: rN
      } = NN;
      const {
        t: LN
      } = (0, JN.D)(), [BN, jN, TN, , hN, , , RN, XN, YN] = nN, [gN, wN] = (0, tN.useState)(!1);
      return (0, IN.jsxs)("button", {
        type: "button",
        className: VN()("MapVoteCard", {
          Mine: ON
        }),
        "aria-pressed": ON,
        ...(0, iN.e)((() => {
          ON || uN(BN)
        }), "pointerup"),
        children: [(0, IN.jsxs)("div", {
          className: "MapVoteCardImage",
          children: [null !== XN && (0, IN.jsx)(dN.e, {
            game: {
              schematicId: XN
            }
          }), null === XN && !gN && (0, IN.jsx)("img", {
            alt: "",
            src: `/textures/games/${FN}/${TN}`,
            onError: () => {
              wN(!0)
            }
          }), hN && (0, IN.jsx)("span", {
            className: "MapVoteCardNew",
            children: LN("clientGameLobby:new")
          }), YN && rN && (0, IN.jsx)(WN, {
            addedBy: YN
          }), null !== fN && (0, IN.jsx)("span", {
            className: "MapVoteCardMutation",
            children: fN
          }), !ON && (0, IN.jsx)("span", {
            className: "MapVoteCardVoteLabel",
            children: LN("clientGameLobby:vote")
          }), ON && (0, IN.jsx)("span", {
            className: "MapVoteCardCheck",
            children: (0, IN.jsx)(HN.d, {
              name: "check"
            })
          })]
        }), (0, IN.jsxs)("div", {
          className: "MapVoteCardInfo",
          children: [(0, IN.jsx)("span", {
            className: "MapVoteCardName",
            children: jN
          }), (0, IN.jsxs)("span", {
            className: "MapVoteCardVotes",
            children: [RN.length, (0, IN.jsx)(HN.d, {
              name: "user"
            })]
          })]
        }), (0, IN.jsx)("div", {
          className: "MapVoteCardBar",
          children: (0, IN.jsx)("i", {
            style: {
              width: `${eN}%`
            }
          })
        }), (0, IN.jsxs)("div", {
          className: "MapVoteCardFooter",
          children: [KN && (0, IN.jsx)(Bn, {
            voters: RN
          }), (0, IN.jsx)("span", {
            className: "MapVoteCardChance",
            children: LN("clientGameLobby:chance", {
              percent: eN
            })
          })]
        })]
      })
    }

    function Bn(NN) {
      let {
        voters: nN
      } = NN;
      const eN = (0, gN.k)("players");
      return (0, IN.jsx)("span", {
        className: "MapVoteCardHeads",
        children: nN.slice(0, fn).map((NN => {
          var nN;
          const tN = null === (nN = eN.byId[NN]) || void 0 === nN ? void 0 : nN.cosmetics;
          return tN && (0, IN.jsx)(LN.e, {
            cosmetics: tN
          }, NN)
        }))
      })
    }
  },
  43638: (NN, nN, eN) => {
    eN.d(nN, {
      i: () => dN,
      c: () => BN,
      f: () => LN
    });
    var tN = eN(1354),
      ON = eN.n(tN),
      VN = eN(1709),
      uN = eN(1797),
      KN = eN(6488),
      HN = eN(7320),
      FN = eN(4036),
      fN = eN(43645),
      rN = eN(1521);

    function dN(NN) {
      let {
        titleId: nN,
        title: eN,
        meta: tN,
        leading: HN,
        className: fN,
        children: dN,
        footer: LN
      } = NN;
      return (0, rN.jsx)(KN.c, {
        close: FN.n,
        togglePointerLock: !1,
        className: "MatchBoardOverlay",
        children: (0, rN.jsxs)("section", {
          className: ON()("MatchBoard", fN),
          role: "dialog",
          "aria-modal": "true",
          "aria-labelledby": nN,
          children: [(0, rN.jsxs)("header", {
            className: "MatchBoardHeader",
            children: [HN, (0, rN.jsxs)("h2", {
              id: nN,
              className: "SmallTextBold",
              children: [(0, rN.jsx)(VN.d, {
                name: "list"
              }), eN]
            }), (0, rN.jsx)("div", {
              className: "MatchBoardMeta SmallTextBold",
              children: tN
            }), (0, rN.jsx)(uN.i, {
              className: "MatchBoardClose",
              onClick: FN.n
            })]
          }), (0, rN.jsx)("div", {
            className: "MatchBoardColumns",
            children: dN
          }), LN && (0, rN.jsx)("footer", {
            className: "MatchBoardFooter SmallTextBold",
            children: LN
          })]
        })
      })
    }

    function LN(NN) {
      let {
        columns: nN,
        teamStyle: eN,
        rows: tN,
        getRowKey: VN,
        renderRow: uN,
        className: KN
      } = NN;
      return (0, rN.jsx)("div", {
        className: ON()("MatchBoardColumn", KN),
        style: eN,
        children: (0, rN.jsx)(HN.c, {
          className: ON()("MatchBoardTable", {
            Team: void 0 !== eN
          }),
          columns: nN,
          rows: tN,
          getRowKey: VN,
          renderRow: uN
        })
      })
    }

    function BN(NN) {
      let {
        playerId: nN,
        name: eN,
        mine: tN,
        dead: VN,
        values: uN,
        lead: KN,
        note: HN,
        style: FN
      } = NN;
      return (0, rN.jsxs)("tr", {
        className: ON()({
          Mine: tN,
          Dead: VN
        }),
        style: FN,
        children: [(0, rN.jsx)("td", {
          children: (0, rN.jsxs)("span", {
            className: "MatchBoardName",
            children: [KN, (0, rN.jsx)(fN.c, {
              playerId: nN
            }), (0, rN.jsx)("span", {
              className: "MatchBoardNameText",
              children: eN
            }), HN && (0, rN.jsx)("small", {
              className: "MatchBoardNote",
              children: HN
            })]
          })
        }), uN.map(((NN, nN) => (0, rN.jsx)("td", {
          children: NN
        }, nN)))]
      })
    }
  },
  43705: (NN, nN, eN) => {
    eN.d(nN, {
      b: () => FN
    });
    var tN = eN(1354),
      ON = eN.n(tN),
      VN = eN(1709),
      uN = eN(1521);
    const KN = 19,
      HN = 2 * Math.PI * KN;

    function FN(NN) {
      let {
        secondsLeft: nN,
        totalSeconds: eN,
        done: tN,
        className: FN
      } = NN;
      const fN = eN > 0 ? Math.min(1, nN / eN) : 0;
      return (0, uN.jsxs)("div", {
        className: ON()("MatchCountdownRing", FN),
        children: [(0, uN.jsxs)("svg", {
          viewBox: "0 0 44 44",
          children: [(0, uN.jsx)("circle", {
            className: "MatchCountdownRingTrack",
            cx: "22",
            cy: "22",
            r: KN
          }), (0, uN.jsx)("circle", {
            className: "MatchCountdownRingFill",
            cx: "22",
            cy: "22",
            r: KN,
            strokeDasharray: HN,
            strokeDashoffset: HN * (1 - (tN ? 0 : fN))
          })]
        }), (0, uN.jsxs)("b", {
          className: "FullyFancyText",
          children: [tN && (0, uN.jsx)(VN.d, {
            name: "check"
          }), !tN && nN]
        })]
      })
    }
  },
  43703: (NN, nN, eN) => {
    eN.d(nN, {
      b: () => KN
    });
    var tN = eN(1709),
      ON = eN(43705),
      VN = eN(43645),
      uN = eN(1521);

    function KN(NN) {
      let {
        killerId: nN,
        eyebrow: eN,
        title: KN,
        detail: HN,
        state: FN
      } = NN;
      return (0, uN.jsxs)("div", {
        className: "MatchDeathKiller",
        children: [null !== nN && (0, uN.jsx)("div", {
          className: "MatchDeathHead",
          children: (0, uN.jsx)(VN.c, {
            playerId: nN
          })
        }), null === nN && (0, uN.jsx)("div", {
          className: "MatchDeathHead MatchDeathSkull",
          children: (0, uN.jsx)(tN.d, {
            name: "skull"
          })
        }), (0, uN.jsxs)("div", {
          className: "MatchDeathWho",
          children: [eN && (0, uN.jsx)("div", {
            className: "MatchDeathEyebrow SmallTextBold",
            children: eN
          }), (0, uN.jsx)("div", {
            className: "MatchDeathName FullyFancyText",
            children: KN
          }), HN && (0, uN.jsx)("div", {
            className: "MatchDeathDetail SmallTextBold",
            children: HN
          })]
        }), (0, uN.jsx)(ON.b, {
          secondsLeft: FN.secondsLeft,
          totalSeconds: FN.totalSeconds,
          done: FN.alive || FN.secondsLeft <= 0
        })]
      })
    }
  },
  43645: (NN, nN, eN) => {
    eN.d(nN, {
      c: () => rN,
      e: () => jN,
      f: () => BN,
      i: () => dN,
      m: () => LN,
      q: () => fN
    });
    var tN = eN(77),
      ON = eN(1354),
      VN = eN.n(ON),
      uN = eN(2502),
      KN = eN(3953),
      HN = eN(1492),
      FN = eN(1521);

    function fN() {
      const NN = (0, uN.k)("hiddenPlayerNames");
      return (0, tN.useCallback)((nN => "" === nN ? "" : (0, HN.f)(nN, NN)), [NN])
    }

    function rN(NN) {
      var nN;
      let {
        playerId: eN
      } = NN;
      const tN = null === (nN = (0, uN.k)("players").byId[eN]) || void 0 === nN ? void 0 : nN.cosmetics;
      return (0, FN.jsx)(KN.e, {
        cosmetics: null !== tN && void 0 !== tN ? tN : {}
      })
    }

    function dN() {
      return (0, uN.g)("players", (NN => NN.localId))
    }

    function LN() {
      return (0, uN.g)("connectedGame", (NN => NN.replay))
    }

    function BN(NN) {
      let {
        icon: nN,
        value: eN,
        label: tN,
        gold: ON = !1
      } = NN;
      return (0, FN.jsxs)("div", {
        className: "MatchStat",
        children: [(0, FN.jsxs)("b", {
          className: VN()("FullyFancyText", {
            Gold: ON
          }),
          children: [nN, eN]
        }), (0, FN.jsx)("span", {
          className: "SmallTextBold",
          children: tN
        })]
      })
    }

    function jN(NN) {
      let {
        children: nN
      } = NN;
      return (0, FN.jsx)("div", {
        className: "MatchResultsTitle FullyFancyText",
        children: nN
      })
    }
  },
  43700: (NN, nN, eN) => {
    eN.d(nN, {
      b: () => VN
    });
    var tN = eN(77),
      ON = eN(4036);

    function VN(NN) {
      (0, tN.useEffect)((() => {
        if (!NN) return;
        const nN = (0, ON.K)(ON.D);
        return () => {
          nN(), (0, ON.k)()
        }
      }), [NN])
    }
  },
  43691: (NN, nN, eN) => {
    eN.d(nN, {
      e: () => VN,
      f: () => uN
    });
    var tN = eN(77);
    const ON = 3e3;

    function VN(NN, nN) {
      return NN >= nN - ON
    }

    function uN(NN, nN) {
      var eN;
      const ON = (0, tN.useRef)(performance.now()),
        uN = (0, tN.useRef)(nN);
      !nN && uN.current && (ON.current = performance.now()), uN.current = nN;
      const KN = (0, tN.useRef)(null);
      return NN && VN(NN.at, ON.current) && (KN.current = {
        diedAt: ON.current,
        wire: NN.wire
      }), (null === (eN = KN.current) || void 0 === eN ? void 0 : eN.diedAt) === ON.current ? KN.current.wire : null
    }
  },
  43676: (NN, nN, eN) => {
    eN.d(nN, {
      e: () => HN
    });
    var tN = eN(77),
      ON = eN(37602),
      VN = eN(2152);
    const uN = "--clientGameKillfeedOffset",
      KN = .3;

    function HN(NN, nN) {
      (0, tN.useLayoutEffect)((() => {
        if (!NN || null === nN) return;
        let eN = null;
        const tN = NN => {
            eN = NN, null === NN ? document.body.style.removeProperty(uN) : document.body.style.setProperty(uN, `${NN}px`)
          },
          HN = () => {
            var nN;
            const uN = document.querySelector(".InGameUi .Killfeed");
            if (!uN) return void tN(null);
            const HN = KN * (0, VN.getRemInPx)(),
              FN = uN.getBoundingClientRect().top - (null !== (nN = eN) && void 0 !== nN ? nN : HN);
            tN(Math.max(Math.ceil(HN), Math.ceil(NN.getBoundingClientRect().bottom + ON.b - FN)))
          },
          FN = new ResizeObserver(HN);
        FN.observe(NN);
        const fN = document.querySelector(`.InGameUi .${ON.j}`);
        return fN && FN.observe(fN), HN(), window.addEventListener("resize", HN), () => {
          FN.disconnect(), window.removeEventListener("resize", HN), tN(null)
        }
      }), [NN, nN])
    }
  },
  43684: (NN, nN, eN) => {
    eN.d(nN, {
      e: () => ON
    });
    var tN = eN(77);

    function ON(NN) {
      const [nN, eN] = (0, tN.useReducer)((NN => NN + 1), 0);
      (0, tN.useEffect)((() => {
        const nN = NN - performance.now();
        if (0 === NN || nN <= 0) return;
        const tN = window.setTimeout(eN, Math.ceil(nN));
        return () => {
          window.clearTimeout(tN)
        }
      }), [NN, nN])
    }
  },
  43634: (NN, nN, eN) => {
    eN.d(nN, {
      c: () => KN,
      g: () => VN,
      h: () => uN,
      k: () => tN,
      n: () => ON
    });
    const tN = "lobbyMapVote";

    function ON(NN, nN) {
      const eN = NN.reduce(((NN, nN) => NN + nN[5]), 0);
      return 0 === eN ? 0 === NN.length ? 0 : Math.round(100 / NN.length) : Math.round(NN[nN][5] / eN * 100)
    }
    const VN = "lobbyMapAdd",
      uN = "lobbyMapAddShown",
      KN = "addMapToVote"
  }
};
Object.freeze(modules);
for (const NN in modules) Object.freeze(modules[NN]);