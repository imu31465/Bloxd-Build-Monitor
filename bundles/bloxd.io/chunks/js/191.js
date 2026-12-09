export const id = 191;
export const ids = [191];
export const modules = {
  37120: (ee, Qe, je) => {
    je.d(Qe, {
      c: () => Ke
    });
    var le = je(1315),
      Me = je.n(le),
      ae = je(1815),
      Re = je(1813),
      ne = je(2540),
      Ye = je(2320),
      re = je(1515);

    function oe(ee) {
      return Array.isArray(ee) ? ee.map((ee => "object" === typeof ee && "style" in ee && ee.style ? {
        ...ee,
        style: {
          ...ee.style,
          colour: void 0,
          color: void 0
        }
      } : ee)) : ee
    }

    function Ke(ee) {
      var Qe, je;
      let {
        title: le,
        buttonText: Ke,
        onClick: ie,
        analyticsClick: Ae,
        touchPressOn: we,
        compact: fe = !1
      } = ee;
      return (0, re.jsxs)("div", {
        className: Me()("ShopHyperOffer", {
          Compact: fe
        }),
        "data-pad-focusable": !0,
        ...(0, ae.getAnalyticsClickAttributes)(Ae),
        ...we ? (0, Re.g)(ie, we) : {
          onClick: ie
        },
        children: [(0, re.jsx)(ne.c, {
          className: "ShopHyperOfferLogo"
        }), (0, re.jsx)("div", {
          className: "ShopHyperOfferTitle",
          children: (0, re.jsx)(Ye.e, {
            text: null !== (Qe = oe(le)) && void 0 !== Qe ? Qe : ""
          })
        }), !fe && void 0 !== Ke && (0, re.jsx)("div", {
          className: "ShopHyperOfferButton",
          children: (0, re.jsx)(Ye.e, {
            text: null !== (je = oe(Ke)) && void 0 !== je ? je : ""
          })
        })]
      })
    }
  },
  11178: (ee, Qe, je) => {
    je.d(Qe, {
      c: () => Ye
    });
    var le = je(20),
      Me = je(2716),
      ae = je(1638),
      Re = je(1704),
      ne = je(5799);
    const Ye = async () => {
      if ((0, Re.k)()) {
        if (!0 !== await ae.NotificationProvider.showPromptPopup({
            title: "controller:menusLeaveGameTitle",
            confirmText: "controller:menusLeaveGameLeave",
            cancelText: "controller:menusLeaveGameStay",
            destructive: !0
          }).getResult() || "inGame" !== le.d.get("gameState")) return
      }
      const ee = await (0, ne.c)();
      "stay" !== ee && "inGame" === le.d.get("gameState") && ("save" === ee && (0, ne.f)(), (0, Me.f)())
    }
  },
  43316: (ee, Qe, je) => {
    je.d(Qe, {
      c: () => Me
    });
    const le = 1e3;

    function Me(ee, Qe) {
      const je = performance.now() + ee;
      return 0 !== Qe && Math.abs(je - Qe) < le ? Qe : je
    }
  },
  43309: (ee, Qe, je) => {
    je.d(Qe, {
      d: () => ae,
      e: () => Re
    });
    var le = je(28),
      Me = je(1709);
    class ae {
      constructor(ee, Qe) {
        this.sliceEvent = ee, this.slices = Qe, this.seq = 0
      }
      get(ee) {
        return this.slices[ee]
      }
      set(ee, Qe) {
        this.slices[ee] = Qe, le.i.iK(this.sliceEvent(ee), Qe, !0)
      }
      entry(ee) {
        return {
          seq: ++this.seq,
          at: performance.now(),
          wire: ee
        }
      }
    }

    function Re(ee, Qe) {
      return (0, Me.d)(ee.sliceEvent(Qe), (() => ee.get(Qe)))
    }
  },
  43281: (ee, Qe, je) => {
    je.r(Qe), je.d(Qe, {
      default: () => dQ
    });
    var le = je(69);
    const Me = "bedwarsLobby";
    var ae = je(3916),
      Re = je(41897),
      ne = je(43285),
      Ye = je(1315),
      re = je.n(Ye),
      oe = je(439),
      Ke = je(430),
      ie = je(706),
      Ae = je(20),
      we = je(11178),
      fe = je(2434),
      Ne = je(1676),
      Pe = je(2320),
      me = je(1768),
      pe = je(1412),
      ce = je(43301),
      ve = je(43307),
      Se = je(2516),
      he = je(40467),
      Ge = je(43309),
      Fe = je(37161),
      ge = je(1515);
    const te = "bedwarsOverlays:",
      Be = {
        void: `${te}diedVoid`,
        fall: `${te}diedFall`,
        mob: `${te}diedMob`,
        other: "respawnPage:youDied"
      };

    function ze(ee, Qe) {
      return ee(Be["player" === Qe ? "other" : Qe])
    }

    function Le(ee, Qe) {
      const [, je, le, Me, ae] = Qe;
      return "spectated" === je ? "" === Me ? ee(`${te}matchOver`) : ee(`${te}teamWins`, {
        team: (0, Fe.o)(ee, Me)
      }) : "win" === je ? ee(`${te}victory`) : 0 === le || ae.length <= 2 ? ee(`${te}defeat`) : ee(`${te}placeTitle`, {
        place: String(le)
      })
    }

    function Te(ee) {
      var Qe;
      const je = null === (Qe = (0, Ge.e)(ee, "hud").wire) || void 0 === Qe ? void 0 : Qe[0],
        {
          wire: le,
          lobbyAt: Me
        } = (0, Ge.e)(ee, "roundEnd"),
        ae = (0, he.h)(Me) > 0;
      return "ended" === je && "roundEnd" === le[0] && "spectated" !== le[1] && ae ? le : null
    }

    function Ue(ee) {
      let {
        result: Qe
      } = ee;
      const {
        t: je
      } = (0, pe.F)(), le = Qe[3];
      return (0, ge.jsxs)("div", {
        className: re()("BedwarsResultHeading", {
          Won: "win" === Qe[1]
        }),
        children: [(0, ge.jsx)("div", {
          className: "BedwarsResultHeadingTitle FullyFancyText",
          children: Le(je, Qe)
        }), "" !== le && (0, ge.jsx)("div", {
          className: "BedwarsResultHeadingWinner SmallTextBold",
          style: (0, Fe.r)(le),
          children: je(`${te}teamWins`, {
            team: (0, Fe.o)(je, le)
          })
        })]
      })
    }

    function qe(ee) {
      let {
        team: Qe,
        gone: je = !1
      } = ee;
      return (0, ge.jsx)("span", {
        className: re()("BedwarsBedIcon", {
          Gone: je
        }),
        children: (0, ge.jsx)(Se.c, {
          itemName: (0, Fe.i)(Qe),
          amount: 0
        })
      })
    }

    function Je(ee) {
      var Qe;
      let {
        store: je,
        variation: le
      } = ee;
      const {
        t: Me
      } = (0, pe.F)(), Re = (0, Ge.e)(je, "leaderboard"), ne = (0, Ge.e)(je, "spectators"), Ye = (0, ve.q)(), [, Ke = "", ie = "", fe = "", , Pe = []] = null !== (Qe = (0, Ge.e)(je, "hud").wire) && void 0 !== Qe ? Qe : [], Se = Pe.filter((ee => ee[3] > 0)), he = (0, Fe.I)(Se, fe);
      return (0, ge.jsx)(ce.j, {
        titleId: "bedwarsBoardTitle",
        title: Me(`${te}mode_${null!==le&&void 0!==le?le:"4v4v4v4"}`),
        className: re()("BedwarsBoard", {
          BedwarsBoardCols3: Ce(Pe.length)
        }),
        leading: (0, ge.jsxs)(me.T, {
          className: "BedwarsBoardLeave",
          onClick: () => {
            (0, we.c)()
          },
          children: [(0, ge.jsx)(Ne.e, {
            name: "arrow-left"
          }), " ", Me(`${te}leave`)]
        }),
        meta: (0, ge.jsxs)(ge.Fragment, {
          children: [Ke && (0, ge.jsx)("span", {
            children: Ke
          }), ie && (0, ge.jsx)("span", {
            className: "BedwarsBoardMutation",
            children: ie
          })]
        }),
        footer: (0, ge.jsxs)(ge.Fragment, {
          children: [(0, ge.jsx)("span", {
            className: "BedwarsBoardWatching",
            children: ne.length > 0 && (0, ge.jsxs)(ge.Fragment, {
              children: [(0, ge.jsx)(Ne.e, {
                name: "eye"
              }), " ", Me(`${te}watching`, {
                count: ne.length
              }), " ", (0, ge.jsx)("span", {
                className: "BedwarsBoardWatchingNames",
                children: ne.map(Ye).join(", ")
              })]
            })
          }), (0, ge.jsx)(me.i, {
            onClick: () => {
              (0, ae.r)(), Ae.d.set({
                openEverythingMenuName: oe.r.LOBBY_LEADERBOARD
              })
            },
            children: Me(`${te}lobbyAndPlayers`)
          })]
        }),
        children: he.map((ee => (0, ge.jsx)(We, {
          team: ee,
          mine: ee[0] === fe,
          rows: Re.filter((Qe => Qe[2] === ee[0]))
        }, ee[0])))
      })
    }

    function We(ee) {
      let {
        team: [Qe, je, le, , Me],
        mine: ae,
        rows: Re
      } = ee;
      const {
        t: ne
      } = (0, pe.F)(), Ye = (0, ve.q)(), oe = (0, ve.l)(), Ke = (0, fe.m)("lobbyLeaderboardRows"), ie = (0, fe.m)("players"), Ae = [{
        key: "name",
        header: (0, ge.jsxs)("span", {
          className: "MatchBoardTeam",
          children: [(0, ge.jsxs)("span", {
            className: "BedwarsBoardTeamName",
            children: [(0, ge.jsx)(qe, {
              team: Qe,
              gone: "gone" === je
            }), (0, Fe.o)(ne, Qe), ae && (0, ge.jsxs)("span", {
              className: "MatchBoardYou",
              children: [" \xb7 ", ne(`${te}you`)]
            })]
          }), (0, ge.jsxs)("span", {
            className: "BedwarsBoardBed",
            children: ["gone" !== je && (0, ge.jsxs)(ge.Fragment, {
              children: [(0, ge.jsx)(Ne.e, {
                name: "check"
              }), " ", ne(`${te}bed`)]
            }), "gone" === je && !Me && ne(`${te}alive`, {
              players: String(le)
            }), "gone" === je && Me && ne(`${te}out`)]
          })]
        })
      }, {
        key: "kills",
        header: (0, ge.jsx)("abbr", {
          title: ne(`${te}kills`),
          children: ne(`${te}killsShort`)
        })
      }, {
        key: "finalKills",
        header: (0, ge.jsx)("abbr", {
          title: ne(`${te}finalKills`),
          children: ne(`${te}finalKillsShort`)
        })
      }, {
        key: "beds",
        header: (0, ge.jsx)("abbr", {
          title: ne(`${te}bedsBroken`),
          children: ne(`${te}bedsShort`)
        })
      }];
      return (0, ge.jsx)(ce.f, {
        className: re()("BedwarsBoardCard", {
          Mine: ae
        }),
        columns: Ae,
        teamStyle: (0, Fe.r)(Qe),
        rows: Re,
        getRowKey: ee => ee[0],
        renderRow: ee => {
          let [Qe, je, , le, Me, ae, Re] = ee;
          return (0, ge.jsx)(ce.b, {
            playerId: Qe,
            name: ye(ie.byId[Qe], Ye(je)),
            mine: Qe === oe,
            dead: "alive" !== Re,
            note: Ie(Ke[Qe]),
            values: [le, Me, ae]
          })
        }
      })
    }

    function Ce(ee) {
      return 3 === ee || 5 === ee || 6 === ee
    }

    function ye(ee, Qe) {
      var je;
      if ((null === ee || void 0 === ee ? void 0 : ee.name) !== Qe) return Qe;
      const le = null === (je = ee.cosmetics) || void 0 === je ? void 0 : je.nameColour;
      return (0, ge.jsx)(Pe.e, {
        text: (0, Ke.w)(ee.ranks, Qe, le === ie.b ? void 0 : le)
      })
    }

    function Ie(ee) {
      var Qe, je;
      const le = null === ee || void 0 === ee || null === (Qe = ee.values) || void 0 === Qe ? void 0 : Qe.rank,
        Me = null === ee || void 0 === ee || null === (je = ee.values) || void 0 === je ? void 0 : je.mmrDisplay;
      return void 0 === le || void 0 === Me ? null : (0, ge.jsxs)(ge.Fragment, {
        children: [(0, ge.jsx)(Pe.e, {
          text: le
        }), " \xb7 ", (0, ge.jsx)(Pe.e, {
          text: Me
        })]
      })
    }
    var He = je(43316);
    const se = ["bedDestroyed", "teamEliminated", "upgrade", "alarm", "death"];

    function be(ee) {
      return `bedwars:${ee}`
    }
    class de extends Ge.d {
      constructor() {
        super(be, {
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
      WK(ee, Qe) {
        switch (ee) {
          case "bedwarsHud":
            return this.receiveHud(Qe), !0;
          case Me: {
            const ee = Qe;
            return this.set("lobby", {
              wire: ee,
              startsAt: "lobby" === ee[0] ? (0, He.c)(ee[2], this.get("lobby").startsAt) : 0
            }), !0
          }
          case "bedwarsRoundEnd": {
            const ee = Qe;
            return this.set("roundEnd", {
              wire: ee,
              lobbyAt: "roundEnd" === ee[0] ? performance.now() + ee[9] : 0
            }), !0
          }
          case "bedwarsLeaderboard": {
            const [ee, je] = Qe;
            return this.set("leaderboard", ee), this.set("spectators", je), !0
          }
          case "bedwarsEvent":
            return this.receiveEvent(Qe), !0;
          default:
            return !1
        }
      }
      receiveHud(ee) {
        var Qe;
        const je = this.get("hud"),
          le = (null === (Qe = je.wire) || void 0 === Qe ? void 0 : Qe[0]) === ee[0];
        if (je.wire && !le && "lobby" === ee[0]) {
          for (const ee of se) this.set(ee, null);
          this.set("eliminations", [])
        }
        const Me = new Map(le && je.wire ? je.wire[6].map(((ee, Qe) => {
            let [le] = ee;
            return [le, je.scheduleAt[Qe]]
          })) : []),
          [ae, Re] = ee[7];
        this.set("hud", {
          wire: ee,
          scheduleAt: ee[6].map((ee => {
            var Qe;
            let [je, le] = ee;
            return (0, He.c)(le, null !== (Qe = Me.get(je)) && void 0 !== Qe ? Qe : 0)
          })),
          shrinkAt: "scheduled" === ae ? (0, He.c)(Re, je.shrinkAt) : 0
        })
      }
      receiveEvent(ee) {
        switch (ee[0]) {
          case "finalKill":
            this.set("finalKills", [...this.get("finalKills").slice(-11), this.entry(ee)]);
            break;
          case "bedDestroyed":
            this.set("bedDestroyed", this.entry(ee));
            break;
          case "teamEliminated": {
            const Qe = this.entry(ee);
            this.set("teamEliminated", Qe), this.set("eliminations", [...this.get("eliminations"), Qe]);
            break
          }
          case "upgrade":
            this.set("upgrade", this.entry(ee));
            break;
          case "alarm":
            this.set("alarm", this.entry(ee));
            break;
          case "death":
            this.set("death", this.entry(ee))
        }
      }
    }
    var ke = je(43325),
      Oe = je(43327),
      Xe = je(43329);

    function xe(ee) {
      let {
        store: Qe,
        votes: je
      } = ee;
      const le = (0, Ge.e)(Qe, "lobby");
      if ("lobby" !== le.wire[0]) return null;
      const Me = le.wire;
      return (0, ge.jsx)(ke.c, {
        status: (0, ge.jsx)(Ee, {
          wire: Me,
          startsAt: le.startsAt
        }),
        cards: Me[7].length > 0 && (0, ge.jsx)(Xe.b, {
          maps: Me[7],
          myVoteWeight: Me[8],
          mapAdd: Me[9],
          votes: je,
          imageDir: "bedwars",
          className: "BedwarsVoteStrip",
          mutationLabel: ee => "" === ee ? null : ee
        })
      })
    }
    const Ee = (0, le.memo)((function(ee) {
      let {
        wire: Qe,
        startsAt: je
      } = ee;
      const [, le, , Me, ae, Re, ne] = Qe, {
        t: Ye
      } = (0, pe.F)();
      return (0, ge.jsxs)(Oe.l, {
        waiting: "waiting" === le,
        startsAt: je,
        children: [Re.length > 0 && (0, ge.jsxs)("span", {
          className: "BedwarsLobbyTeams",
          children: [(0, ge.jsx)("span", {
            className: "BedwarsLobbyPads",
            children: Re.map((ee => {
              let [Qe, je, le] = ee;
              return (0, ge.jsx)(Oe.e, {
                className: "BedwarsLobbyPad",
                label: ne === Qe ? (0, Fe.o)(Ye, Qe) : void 0,
                title: (0, Fe.o)(Ye, Qe),
                count: je,
                cap: le,
                mine: ne === Qe,
                style: (0, Fe.r)(Qe)
              }, Qe)
            }))
          }), (0, ge.jsx)(Oe.n, {
            onPad: "" !== ne
          })]
        }), 0 === Re.length && (0, ge.jsx)(Oe.i, {
          count: Me,
          max: ae
        })]
      })
    }));
    var Ve = je(1765),
      ue = je(40248),
      Ze = je(37294),
      De = je(43338),
      eQ = je(43343);

    function QQ(ee) {
      let {
        moments: Qe
      } = ee;
      const {
        t: je
      } = (0, pe.F)(), {
        isTouchScreen: le
      } = (0, Ae.n)(["isTouchScreen"]), {
        bedLost: Me,
        stamp: ae
      } = Qe;
      return (0, ge.jsxs)(ge.Fragment, {
        children: [null !== Me && (0, ge.jsx)("div", {
          className: "BedwarsBedLostEdge"
        }, Me), null !== ae && (0, ge.jsx)(eQ.b, {
          place: le ? "BelowCrosshair" : "OverHotbar",
          children: (0, ge.jsxs)("div", {
            className: "BedwarsFinalKillStamp",
            children: [(0, ge.jsxs)("b", {
              className: "SmallTextBold",
              children: [(0, ge.jsx)(Ne.e, {
                name: "skull"
              }), je(`${Fe.e}finalKill`)]
            }), (0, ge.jsx)("span", {
              className: "SmallTextBold",
              children: ae.victimName
            })]
          }, ae.id)
        })]
      })
    }

    function jQ(ee) {
      let {
        myTeam: Qe
      } = ee;
      const {
        t: je
      } = (0, pe.F)();
      return (0, ge.jsxs)("div", {
        className: "BedwarsBedLostBanner",
        children: [(0, ge.jsxs)("div", {
          className: "BedwarsBedLostTitle FullyFancyText",
          children: [(0, ge.jsx)("span", {
            className: "BedwarsBedLostItem",
            children: (0, ge.jsx)(Se.c, {
              itemName: (0, Fe.i)(Qe),
              amount: 0
            })
          }), je(`${Fe.e}yourBedDestroyed`)]
        }), (0, ge.jsx)("div", {
          className: "BedwarsBedLostSub SmallTextBold",
          children: je(`${Fe.e}noMoreRespawns`)
        })]
      })
    }

    function lQ(ee) {
      let {
        hud: Qe,
        wire: je,
        moments: Me
      } = ee;
      const [ae, Re] = (0, le.useState)(null), [ne, Ye] = (0, le.useState)(null), {
        top: re
      } = (0, Ze.q)(ne, ae);
      (0, De.e)(ne, re);
      const [, , , oe, , Ke, ie, Ae] = je, we = "scheduled" === Ae[0] && (0 === ie.length || Qe.shrinkAt < Qe.scheduleAt[0]);
      return (0, ge.jsxs)("div", {
        ref: Re,
        className: "BedwarsTopHud",
        style: null === re ? void 0 : {
          top: re
        },
        children: [(0, ge.jsxs)("div", {
          ref: Ye,
          className: "BedwarsTopStatus",
          children: [(0, ge.jsx)("div", {
            className: "BedwarsTeamStrip",
            children: (0, Fe.I)(Ke, oe).map((ee => (0, ge.jsx)(MQ, {
              team: ee,
              mine: ee[0] === oe,
              flashing: Me.flashes.has(ee[0])
            }, ee[0])))
          }), (0, ge.jsxs)("div", {
            className: "BedwarsPhaseRow",
            children: [ie.length > 0 && !we && (0, ge.jsx)(aQ, {
              phase: ie[0][0],
              endsAt: Qe.scheduleAt[0]
            }), "collapsing" === Ae[0] && (0, ge.jsx)(RQ, {
              endsAt: 0
            }), we && (0, ge.jsx)(RQ, {
              endsAt: Qe.shrinkAt
            })]
          })]
        }), null !== Me.bedLost && (0, ge.jsx)(jQ, {
          myTeam: oe
        }, Me.bedLost), null !== Me.toast && (0, ge.jsx)(nQ, {
          toast: Me.toast
        }, Me.toast.id)]
      })
    }

    function MQ(ee) {
      let {
        team: Qe,
        mine: je,
        flashing: le
      } = ee;
      const {
        t: Me
      } = (0, pe.F)(), {
        isTouchScreen: ae
      } = (0, Ae.n)(["isTouchScreen"]), [Re, ne, Ye, oe, Ke] = Qe, ie = "gone" !== ne;
      return (0, ge.jsxs)("div", {
        className: re()("BedwarsTeamChip", {
          Mine: je,
          Out: Ke,
          NoBed: !ie && !Ke,
          Flash: le
        }),
        style: (0, Fe.r)(Re),
        children: [Ke && (0, ge.jsx)(Ne.e, {
          name: "xmark",
          className: "BedwarsTeamChipX"
        }), !Ke && ie && (0, ge.jsx)("span", {
          className: "BedwarsTeamChipBed",
          children: (0, ge.jsx)(Se.c, {
            itemName: (0, Fe.i)(Re),
            amount: 0
          })
        }), !Ke && !ie && (0, ge.jsx)("span", {
          className: "BedwarsTeamChipCount",
          children: Ye
        }), !Ke && oe > 1 && (0, ge.jsx)("span", {
          className: "BedwarsTeamChipPips",
          children: Array.from({
            length: oe
          }, ((ee, Qe) => (0, ge.jsx)("i", {
            className: re()({
              On: Qe < Ye
            })
          }, Qe)))
        }), je && !ae && (0, ge.jsx)("span", {
          className: "BedwarsYouTag",
          children: Me(`${Fe.e}you`)
        })]
      })
    }

    function aQ(ee) {
      let {
        phase: Qe,
        endsAt: je
      } = ee;
      const {
        t: le
      } = (0, pe.F)(), Me = (0, he.h)(je), ae = (0, Fe.C)(Qe);
      return (0, ge.jsxs)("div", {
        className: re()("BedwarsPhaseChip SmallTextBold", {
          Red: "bedsGone" === Qe,
          Pulse: Me <= 10
        }),
        children: [null !== ae && (0, ge.jsx)("span", {
          className: "BedwarsPhaseItem",
          children: (0, ge.jsx)(Se.c, {
            itemName: ae,
            amount: 0
          })
        }), null === ae && (0, ge.jsx)(Ne.e, {
          name: "shield-halved",
          className: "BedwarsPhaseIcon"
        }), (0, ge.jsx)("span", {
          children: (0, Fe.l)(le, Qe)
        }), (0, ge.jsx)("b", {
          children: (0, he.d)(Me)
        })]
      })
    }

    function RQ(ee) {
      let {
        endsAt: Qe
      } = ee;
      const {
        t: je
      } = (0, pe.F)(), le = (0, he.h)(Qe);
      return (0, ge.jsxs)("div", {
        className: re()("BedwarsPhaseChip Red SmallTextBold", {
          Pulse: 0 !== Qe && le <= 10
        }),
        children: [(0, ge.jsx)(Ne.e, {
          name: "triangle-exclamation",
          className: "BedwarsPhaseIcon"
        }), (0, ge.jsx)("span", {
          children: je(0 === Qe ? `${Fe.e}arenaCollapsing` : `${Fe.e}arenaCollapse`)
        }), 0 !== Qe && (0, ge.jsx)("b", {
          children: (0, he.d)(le)
        })]
      })
    }

    function nQ(ee) {
      let {
        toast: Qe
      } = ee;
      const {
        accent: je,
        iconItem: le,
        icon: Me = "arrow-up",
        title: ae,
        sub: Re
      } = Qe, ne = "team" in je ? je.team : null;
      return (0, ge.jsxs)("div", {
        className: re()("BedwarsToast SmallTextBold", "tone" in je ? je.tone : "Team"),
        style: null === ne ? void 0 : (0, Fe.r)(ne),
        children: [null !== le && (0, ge.jsx)("span", {
          className: "BedwarsToastItem",
          children: (0, ge.jsx)(Se.c, {
            itemName: le,
            amount: 0
          })
        }), null === le && (0, ge.jsx)(Ne.e, {
          name: Me,
          className: "BedwarsToastIcon"
        }), (0, ge.jsx)("span", {
          className: "BedwarsToastTitle",
          children: ae
        }), "" !== Re && (0, ge.jsx)("span", {
          className: "BedwarsToastSub",
          children: Re
        })]
      })
    }
    var YQ = je(3888),
      rQ = je(40440),
      oQ = je(43352);
    const KQ = "BedwarsWalletAboveBars";
    let iQ = 1;

    function AQ() {
      const ee = (0, YQ.k)("currencyAmounts");
      return ee ? (0, ge.jsx)(rQ.e, {
        placement: "statBars",
        children: (0, ge.jsx)(wQ, {
          currencies: ee
        })
      }) : null
    }

    function wQ(ee) {
      let {
        currencies: Qe
      } = ee;
      const [je, Me] = (0, le.useState)(null), [ae, Re] = (0, le.useState)(null), ne = function(ee, Qe) {
        const [je, Me] = (0, le.useState)(!1);
        return (0, le.useLayoutEffect)((() => {
          const je = null === ee || void 0 === ee ? void 0 : ee.closest(".BottomScreenStatBarList");
          if (!ee || !Qe || !je) return;
          const le = () => {
            const le = je.getBoundingClientRect(),
              ae = je.querySelector(".BottomScreenStatBarWrapper"),
              Re = le.left + Qe.getBoundingClientRect().width,
              ne = ae ? ae.getBoundingClientRect().left - 8 : le.right;
            Me(ne - Re < ee.scrollWidth)
          };
          le();
          const ae = new ResizeObserver(le);
          ae.observe(je), ae.observe(ee), ae.observe(Qe);
          const Re = new MutationObserver(le);
          return Re.observe(je, {
            childList: !0
          }), () => {
            ae.disconnect(), Re.disconnect()
          }
        }), [ee, Qe]), (0, le.useEffect)((() => (document.body.classList.toggle(KQ, je), () => {
          document.body.classList.remove(KQ)
        })), [je]), je
      }(je, ae), Ye = function(ee) {
        const Qe = (0, fe.i)("inventory", Fe.z),
          je = (0, le.useRef)(!1);
        null === Qe ? je.current = !1 : !je.current && (0, Fe.A)(ee, Qe) && (je.current = !0);
        const Me = je.current ? Qe : null;
        return (0, le.useMemo)((() => (0, Fe.L)(ee, Me)), [ee, Me])
      }(Qe), Ke = function(ee) {
        var Qe, je;
        const {
          openEverythingMenuName: Me
        } = (0, Ae.n)(["openEverythingMenuName"]), ae = Me === oe.r.SHOP, [Re, ne] = (0, le.useState)([]), Ye = (0, le.useRef)({}), re = (0, le.useRef)({}), Ke = (0, le.useRef)(0);
        (0, le.useEffect)((() => {
          let Qe = !1;
          for (const le of Fe.c) {
            const Me = ee[le],
              Re = Ye.current[le];
            var je;
            if (Ye.current[le] = Me, void 0 !== Re && Me > Re && !ae) re.current[le] = (null !== (je = re.current[le]) && void 0 !== je ? je : 0) + Me - Re, Qe = !0
          }
          Qe && (window.clearTimeout(Ke.current), Ke.current = window.setTimeout((() => {
            const ee = performance.now(),
              Qe = Fe.c.flatMap((Qe => {
                var je;
                const le = null !== (je = re.current[Qe]) && void 0 !== je ? je : 0;
                return le > 0 ? [{
                  id: iQ++,
                  currency: Qe,
                  amount: le,
                  until: ee + 1200
                }] : []
              }));
            re.current = {}, ne((je => [...je.filter((Qe => {
              let {
                until: je
              } = Qe;
              return je > ee
            })), ...Qe]))
          }), 600))
        }), [ee, ae]), (0, le.useEffect)((() => () => {
          window.clearTimeout(Ke.current)
        }), []);
        const ie = performance.now(),
          we = Re.filter((ee => {
            let {
              until: Qe
            } = ee;
            return Qe > ie
          }));
        return (0, oQ.d)(null !== (Qe = null === (je = we[0]) || void 0 === je ? void 0 : je.until) && void 0 !== Qe ? Qe : 0), we
      }((0, le.useMemo)((() => (0, Fe.L)(Qe, null)), [Qe]));
      return (0, ge.jsxs)(ge.Fragment, {
        children: [(0, ge.jsx)("span", {
          ref: Re,
          className: "BedwarsWalletReach"
        }), (0, ge.jsx)("div", {
          ref: Me,
          className: re()("BedwarsWallet", {
            AboveBars: ne
          }),
          children: Fe.c.map((ee => {
            const Qe = Ye[ee];
            return (0, ge.jsxs)("div", {
              className: re()("BedwarsWalletChip", {
                Zero: 0 === Qe
              }),
              children: [(0, ge.jsx)("span", {
                className: "BedwarsWalletIcon",
                children: (0, ge.jsx)(Se.c, {
                  itemName: ee,
                  amount: 0
                })
              }), (0, ge.jsx)("span", {
                className: "BedwarsWalletAmount SmallTextBold",
                children: Qe
              }), Ke.filter((Qe => Qe.currency === ee)).map((ee => (0, ge.jsx)("span", {
                className: "BedwarsWalletFloater SmallTextBold",
                children: `+${ee.amount}`
              }, ee.id)))]
            }, ee)
          }))
        })]
      })
    }
    var fQ = je(40516),
      NQ = je(43359);
    const PQ = {
      shown: null,
      waiting: []
    };
    let mQ = 1;

    function pQ(ee) {
      var Qe, je;
      const {
        t: Me
      } = (0, pe.F)(), ae = (0, ve.q)(), Re = (0, ve.l)(), [ne, Ye] = (0, le.useState)(PQ), re = (0, le.useRef)(0), [, oe] = (0, le.useReducer)((ee => ee + 1), 0), [Ke, ie] = (0, le.useState)(new Map), [Ae, we] = (0, le.useState)(null), [Ne, Pe] = (0, le.useState)(null), me = (0, le.useRef)(null);
      me.current ??= cQ(ee.get("hud"));
      const ce = ee => {
        const Qe = performance.now();
        Ye((je => function(ee, Qe) {
          return {
            ...ee,
            waiting: [...ee.waiting, Qe].slice(-4)
          }
        }(je, {
          ...ee,
          id: mQ++,
          at: Qe
        })))
      };
      (0, fQ.c)((() => {
        const ee = performance.now(),
          Qe = re.current <= ee;
        re.current = ee + 4e3, Qe && oe()
      }));
      const Se = ee => {
          ie((Qe => new Map(Qe).set(ee, performance.now() + 1600)))
        },
        he = (0, le.useRef)(null);
      (0, fe.d)("localPlayerAliveSet", (Qe => {
        var je;
        if (!Qe) return void(he.current ??= performance.now());
        const le = ee.get("death"),
          Re = he.current;
        if (he.current = null, null === Re || !le || !(0, NQ.e)(le.at, Re)) return;
        const [, ne, oe, Ke, ie, Ae, , , we] = le.wire;
        if (we || "match" !== (null === (je = ee.get("hud").wire) || void 0 === je ? void 0 : je[0])) return;
        const fe = "player" === ne && "" !== oe,
          Ne = {
            id: mQ++,
            at: performance.now(),
            accent: fe ? {
              team: ie
            } : {
              tone: "Red"
            },
            iconItem: fe && "" !== Ae ? Ae : null,
            icon: "skull",
            title: fe ? Me("respawnPage:killedBy", {
              name: ae(Ke)
            }) : ze(Me, ne),
            sub: fe ? Ae : "" === Ke ? "" : Me(`${te}lastHitBy`, {
              name: ae(Ke)
            })
          };
        re.current = 0, Ye((ee => function(ee, Qe) {
          return {
            shown: {
              toast: Qe,
              until: Qe.at + 3e3
            },
            waiting: ee.waiting
          }
        }(ee, Ne)))
      })), (0, Ve.e)(be("bedDestroyed"), (ee => {
        if (!ee) return;
        const [, Qe, je, , le, , Re] = ee.wire;
        Re ? we({
          until: performance.now() + 2500,
          value: ee.seq
        }) : (Se(Qe), "phase" !== je && ce({
          accent: {
            team: Qe
          },
          iconItem: (0, Fe.i)(Qe),
          title: Me(`${Fe.e}bedDestroyed`, {
            team: (0, Fe.o)(Me, Qe)
          }),
          sub: "" === le ? "" : Me(`${Fe.e}byPlayer`, {
            name: ae(le)
          })
        }))
      })), (0, Ve.e)(be("teamEliminated"), (Qe => {
        var je;
        const le = null === (je = ee.get("hud").wire) || void 0 === je ? void 0 : je[3];
        if (!Qe || Qe.wire[1] === le) return;
        const ae = Qe.wire[1];
        Se(ae), ce({
          accent: {
            team: ae
          },
          iconItem: (0, Fe.i)(ae),
          title: Me(`${Fe.e}teamEliminated`, {
            team: (0, Fe.o)(Me, ae)
          }),
          sub: ""
        })
      })), (0, Ve.e)(be("finalKills"), (ee => {
        const Qe = ee.at(-1);
        Qe && Qe.wire[1] === Re && Pe({
          until: performance.now() + 1800,
          value: {
            id: Qe.seq,
            victimName: ae(Qe.wire[5])
          }
        })
      })), (0, Ve.e)(be("upgrade"), (ee => {
        if (!ee) return;
        const [, Qe, je, le, ne] = ee.wire;
        if (Qe === Re) return;
        const Ye = (0, Fe.v)(Me, le, ne);
        ce({
          accent: {
            tone: "Cyan"
          },
          iconItem: null,
          title: "" === Qe ? Me(`${Fe.e}upgradeFree`, {
            upgrade: Ye
          }) : Me(`${Fe.e}upgradeBought`, {
            name: ae(je),
            upgrade: Ye
          }),
          sub: ""
        })
      })), (0, Ve.e)(be("hud"), (ee => {
        var Qe;
        const je = cQ(ee),
          le = performance.now();
        if ("match" === (null === (Qe = ee.wire) || void 0 === Qe ? void 0 : Qe[0]))
          for (const [Re, ne] of null !== (ae = me.current) && void 0 !== ae ? ae : []) {
            var ae;
            !je.has(Re) && ne <= le + 2e3 && ce({
              accent: {
                tone: "bedsGone" === Re ? "Red" : "Cyan"
              },
              iconItem: (0, Fe.C)(Re),
              title: (0, Fe.l)(Me, Re),
              sub: Me(`${Fe.e}phaseReached_${Re}`)
            })
          }
        me.current = je
      }));
      const Ge = performance.now(),
        ge = re.current > Ge,
        {
          shown: Be
        } = ne,
        Le = null !== Be && Be.until > Ge;
      (0, le.useEffect)((() => {
        const ee = performance.now();
        Ye((Qe => function(ee, Qe, je) {
          const {
            shown: le,
            waiting: Me
          } = ee, ae = null !== le && le.until > Qe;
          if (je > Qe) return ae ? {
            shown: null,
            waiting: Me.length < 4 ? [le.toast, ...Me] : Me
          } : ee;
          if (ae) return ee;
          const Re = Me.filter((ee => {
            let {
              at: le
            } = ee;
            return Qe - Math.max(le, je) < 15e3
          }));
          if (0 === Re.length) return null === le && 0 === Me.length ? ee : PQ;
          const [ne, ...Ye] = Re;
          return {
            shown: {
              toast: ne,
              until: Qe + (Ye.length > 0 ? 2e3 : 3e3)
            },
            waiting: Ye
          }
        }(Qe, ee, re.current)))
      }), [ne, Le, ge]);
      const Te = new Map([...Ke].filter((ee => {
          let [, Qe] = ee;
          return Qe > Ge
        }))),
        Ue = [Le ? Be.until : 0, ...Te.values(), null !== (Qe = null === Ae || void 0 === Ae ? void 0 : Ae.until) && void 0 !== Qe ? Qe : 0, null !== (je = null === Ne || void 0 === Ne ? void 0 : Ne.until) && void 0 !== je ? je : 0, ge && ne.waiting.length > 0 ? re.current : 0].filter((ee => ee > Ge));
      return (0, oQ.d)(Ue.length > 0 ? Math.min(...Ue) : 0), {
        toast: Le ? Be.toast : null,
        flashes: Te,
        bedLost: Ae && Ae.until > Ge ? Ae.value : null,
        stamp: Ne && Ne.until > Ge ? Ne.value : null
      }
    }

    function cQ(ee) {
      var Qe, je;
      return new Map((null !== (Qe = null === (je = ee.wire) || void 0 === je ? void 0 : je[6]) && void 0 !== Qe ? Qe : []).map(((Qe, je) => {
        let [le] = Qe;
        return [le, ee.scheduleAt[je]]
      })))
    }

    function vQ(ee) {
      let {
        store: Qe
      } = ee;
      const je = (0, Ge.e)(Qe, "hud"),
        Me = (0, ve.o)(),
        ae = pQ(Qe),
        {
          t: Re
        } = (0, pe.F)();
      ! function(ee, Qe) {
        (0, le.useEffect)((() => (0, ue.s)({
          mark: (je, le) => function(ee, Qe, je, le) {
            const Me = null === Qe.victim.id ? (0, Fe.F)(Qe.withItem) : null;
            if (null !== Me) return {
              tag: null,
              className: "BedwarsBedRow",
              victimName: le(`${Fe.e}bedRow`, {
                team: (0, Fe.o)(le, Me)
              })
            };
            const ae = Qe.killer.id !== Qe.victim.id && ee.get("leaderboard").some((ee => {
              let [je] = ee;
              return je === Qe.killer.id
            }));
            return ee.get("finalKills").some((ee => {
              let {
                at: le,
                wire: Me
              } = ee;
              return Me[4] === Qe.victim.id && (!ae || Me[1] === Qe.killer.id) && Math.abs(le - je) < 1e3
            })) ? {
              tag: le(`${Fe.e}finalTag`),
              className: null,
              victimName: null
            } : null
          }(ee, je, le, Qe)
        })), [ee, Qe]), (0, Ve.e)(be("finalKills"), ue.m)
      }(Qe, Re);
      const ne = je.wire;
      if (!ne || "match" !== ne[0] || Me) return null;
      const Ye = ne[4];
      return (0, ge.jsxs)("div", {
        className: "BedwarsHud",
        children: [(0, ge.jsx)(lQ, {
          hud: je,
          wire: ne,
          moments: ae
        }), !Ye && (0, ge.jsxs)(ge.Fragment, {
          children: [(0, ge.jsx)(AQ, {}), (0, ge.jsx)(QQ, {
            moments: ae
          })]
        })]
      })
    }
    var SQ = je(43362),
      hQ = je(37287),
      GQ = je(43366);

    function FQ(ee) {
      var Qe;
      let {
        store: je,
        state: le
      } = ee;
      const {
        t: Me
      } = (0, pe.F)(), ae = (0, ve.q)(), Re = (0, NQ.h)((0, Ge.e)(je, "death"), le.alive), ne = (0, Ge.e)(je, "hud").wire, Ye = Te(je);
      (0, hQ.e)(le.showing);
      const [, oe = "other", Ke = "", ie = "", Ae = "", we = "", fe = []] = null !== Re && void 0 !== Re ? Re : [], Ne = "player" === oe && "" !== Ke, Pe = null === ne || void 0 === ne || null === (Qe = ne[5].find((ee => {
        let [Qe] = ee;
        return Qe === ne[3]
      }))) || void 0 === Qe ? void 0 : Qe[1], me = Ne && (0, ge.jsxs)(ge.Fragment, {
        children: [we && (0, ge.jsxs)(ge.Fragment, {
          children: [(0, ge.jsx)("span", {
            className: "BedwarsDeathItem",
            children: (0, ge.jsx)(Se.c, {
              itemName: we,
              amount: 0
            })
          }), (0, ge.jsx)("span", {
            children: we
          }), (0, ge.jsx)("span", {
            children: "\xb7"
          })]
        }), (0, ge.jsx)(qe, {
          team: Ae
        }), (0, ge.jsx)("span", {
          children: (0, Fe.o)(Me, Ae)
        })]
      }), ce = !Ne && "" !== ie && Me(`${te}lastHitBy`, {
        name: ae(ie)
      });
      return (0, ge.jsxs)("div", {
        className: "BedwarsDeathCard MatchDeathCard",
        style: Ne ? (0, Fe.r)(Ae) : void 0,
        children: [Ye && (0, ge.jsx)("div", {
          className: "BedwarsDeathResult",
          children: (0, ge.jsx)(Ue, {
            result: Ye
          })
        }), (0, ge.jsx)(GQ.b, {
          killerId: Ne ? Ke : null,
          eyebrow: Ne && Me(`${te}killedBy`),
          title: Ne ? ae(ie) : ze(Me, oe),
          detail: me || ce,
          state: le
        }), (0, ge.jsxs)("div", {
          className: "BedwarsDeathLife",
          children: [ne && Pe && (0, ge.jsxs)("span", {
            className: re()("BedwarsDeathChip SmallTextBold", "gone" === Pe ? "Bad" : "Good"),
            children: [(0, ge.jsx)(qe, {
              team: ne[3],
              gone: "gone" === Pe
            }), Me("gone" === Pe ? `${te}bedGoneLastLife` : `${te}bedSafe`)]
          }), Re && fe.map((ee => (0, ge.jsx)(gQ, {
            loss: ee
          }, ee[0]))), Re && 0 === fe.length && (0, ge.jsx)("span", {
            className: "BedwarsDeathChip SmallTextBold Dim",
            children: Me(`${te}nothingLost`)
          })]
        }), (0, ge.jsx)("div", {
          className: "BedwarsDeathStatus FullyFancyText",
          children: le.status
        })]
      })
    }

    function gQ(ee) {
      let {
        loss: [Qe, je, le]
      } = ee;
      const {
        t: Me
      } = (0, pe.F)();
      return (0, ge.jsxs)("span", {
        className: "BedwarsDeathChip SmallTextBold",
        children: ["" !== le && (0, ge.jsx)("span", {
          className: "BedwarsDeathItem",
          children: (0, ge.jsx)(Se.c, {
            itemName: `${le} ${Qe}`,
            amount: 0
          })
        }), Me(`${te}tool_${Qe}`), ": ", (0, ge.jsx)("s", {
          children: je
        }), "" !== le && ` \u2192 ${le}`]
      })
    }

    function tQ(ee) {
      var Qe;
      let {
        store: je,
        actions: le,
        showing: Me
      } = ee;
      const {
        t: ae
      } = (0, pe.F)(), Re = (0, Ge.e)(je, "hud").wire, ne = (0, Ge.e)(je, "eliminations"), Ye = (0, Ge.e)(je, "leaderboard"), re = Te(je), oe = (0, ve.l)(), Ke = null !== Re && (null !== re || "match" === Re[0] && Re[4]) && "" !== Re[3];
      if ((0, hQ.e)(Me && Ke), !Re || !Ke) return (0, ge.jsx)(ge.Fragment, {
        children: le
      });
      const ie = Re[3],
        Ae = null === (Qe = ne.find((ee => ee.wire[1] === ie))) || void 0 === Qe ? void 0 : Qe.wire,
        we = Ye.find((ee => ee[0] === oe));
      return (0, ge.jsxs)("div", {
        className: "BedwarsEliminated",
        children: [(0, ge.jsxs)("div", {
          className: "BedwarsEliminatedCard",
          children: [re && (0, ge.jsx)(Ue, {
            result: re
          }), !re && (0, ge.jsxs)(ge.Fragment, {
            children: [(0, ge.jsxs)("div", {
              className: "BedwarsEliminatedTitle FullyFancyText",
              children: [(0, ge.jsx)(Ne.e, {
                name: "skull"
              }), ae(`${te}eliminated`)]
            }), (0, ge.jsxs)("div", {
              className: "BedwarsEliminatedPlace FullyFancyText",
              children: [Ae && (0, ge.jsxs)(ge.Fragment, {
                children: ["#", Ae[2], " ", (0, ge.jsx)("span", {
                  children: ae(`${te}ofTeams`, {
                    teams: String(Ae[3])
                  })
                })]
              }), !Ae && (0, ge.jsx)("span", {
                children: ae(`${te}teamPlaysOn`)
              })]
            })]
          }), we && (0, ge.jsxs)("div", {
            className: "BedwarsEliminatedStats",
            children: [(0, ge.jsx)(ve.h, {
              value: String(we[4]),
              label: ae(`${te}finalKills`)
            }), (0, ge.jsx)(ve.h, {
              value: String(we[5]),
              label: ae(`${te}bedsBroken`)
            }), (0, ge.jsx)(ve.h, {
              value: String(we[3]),
              label: ae(`${te}kills`)
            })]
          })]
        }), (0, ge.jsx)("div", {
          className: "BedwarsEliminatedActions",
          children: le
        })]
      })
    }
    var BQ = je(2716),
      zQ = je(37240),
      LQ = je(5787),
      TQ = je(40445),
      UQ = je(37090),
      qQ = je(6152),
      JQ = je(43375);

    function WQ(ee) {
      var Qe;
      let {
        store: je
      } = ee;
      const Me = (0, Ge.e)(je, "roundEnd"),
        [ae, , , Re = ""] = null !== (Qe = (0, Ge.e)(je, "hud").wire) && void 0 !== Qe ? Qe : [],
        ne = (0, fe.m)("localPlayerAlive"),
        Ye = (0, he.h)(Me.lobbyAt),
        re = (0, ve.o)(),
        [oe, Ke] = (0, le.useState)(0),
        {
          isUiHidden: ie
        } = (0, Ae.n)(["isUiHidden"]),
        we = !1 === (0, LQ.h)(),
        Ne = "roundEnd" === Me.wire[0] && "ended" === ae && ne && Ye > 0 && !re && oe !== Me.lobbyAt && !ie && we;
      return (0, hQ.l)(Ne), (0, ge.jsx)(UQ.e, {
        showing: Ne,
        globallyUniqueKey: "BedwarsResults",
        children: "roundEnd" === Me.wire[0] && (0, ge.jsx)(CQ, {
          wire: Me.wire,
          myTeam: Re,
          secondsLeft: Ye,
          close: () => {
            Ke(Me.lobbyAt)
          }
        })
      })
    }

    function CQ(ee) {
      let {
        wire: Qe,
        myTeam: je,
        secondsLeft: Me,
        close: ae
      } = ee;
      const {
        t: Re
      } = (0, pe.F)(), ne = (0, TQ.c)(), Ye = (0, zQ.m)(), [oe] = (0, le.useState)((() => performance.now())), Ke = (0, hQ.j)(oe), [, ie, , Ae, we, fe, Pe, ce, Se, he] = Qe;
      return (0, ge.jsx)(qQ.d, {
        close: ae,
        togglePointerLock: !1,
        closeOnPressBackground: !1,
        className: "BedwarsResultsScreen MatchResultsScreen",
        children: (0, ge.jsxs)("section", {
          className: re()("BedwarsResults", "win" === ie ? "Won" : "Lost"),
          role: "dialog",
          "aria-modal": "true",
          "aria-labelledby": "bedwarsResultsTitle",
          children: [(0, ge.jsxs)("header", {
            id: "bedwarsResultsTitle",
            className: "BedwarsResultsTop",
            children: [(0, ge.jsx)(ve.e, {
              children: Le(Re, Qe)
            }), "spectated" !== ie && "" !== Ae && (0, ge.jsx)("div", {
              className: "BedwarsResultsWhy SmallTextBold",
              style: (0, Fe.r)(Ae),
              children: Re(`${te}teamWins`, {
                team: (0, Fe.o)(Re, Ae)
              })
            })]
          }), (0, ge.jsxs)("div", {
            className: "BedwarsResultsMid",
            children: [fe && (0, ge.jsx)(yQ, {
              mvp: fe
            }), "spectated" !== ie && (0, ge.jsxs)("div", {
              className: "BedwarsResultsYou",
              children: [(0, ge.jsx)(ve.h, {
                value: String(ce),
                label: Re(`${te}finalKills`)
              }), (0, ge.jsx)(ve.h, {
                value: String(Se),
                label: Re(`${te}bedsBroken`)
              }), (0, ge.jsx)(ve.h, {
                value: String(Pe),
                label: Re(`${te}kills`)
              })]
            }), we.length > 0 && (0, ge.jsx)("ol", {
              className: "BedwarsResultsPlaces",
              children: we.map((ee => (0, ge.jsx)(IQ, {
                entry: ee,
                mine: ee[0] === je && "spectated" !== ie
              }, ee[0])))
            })]
          }), (0, ge.jsxs)("div", {
            className: "BedwarsResultsActions",
            children: [(0, ge.jsxs)(me.T, {
              onClick: BQ.f,
              disabled: !Ke,
              touchPressOn: "pointerup",
              children: [(0, ge.jsx)(Ne.e, {
                name: "door-open"
              }), " ", Re(`${te}leave`)]
            }), (0, ge.jsx)(me.i, {
              onClick: ae,
              disabled: !Ke,
              touchPressOn: "pointerup",
              children: Re("sessionBasedGame:stayInLobby")
            }), (0, ge.jsxs)(me.t, {
              className: "BedwarsResultsPlayAgain",
              onClick: ne,
              disabled: !Ke,
              padDefaultFocus: !0,
              touchPressOn: "pointerup",
              children: [(0, ge.jsx)(JQ.c, {
                secondsLeft: Me,
                totalSeconds: Math.round(he / 1e3),
                done: !1
              }), Re("respawnPage:playAgain")]
            })]
          }), null !== Ye && (0, ge.jsx)(zQ.j, {
            offer: Ye
          })]
        })
      })
    }

    function yQ(ee) {
      let {
        mvp: [Qe, je, le, , , Me, ae]
      } = ee;
      const {
        t: Re
      } = (0, pe.F)(), ne = (0, ve.q)();
      return (0, ge.jsxs)("div", {
        className: "BedwarsResultsMvp",
        style: (0, Fe.r)(le),
        children: [(0, ge.jsx)("span", {
          className: "BedwarsResultsCrown",
          children: (0, ge.jsx)(Ne.e, {
            name: "crown"
          })
        }), (0, ge.jsx)("div", {
          className: "BedwarsResultsMvpHead",
          children: (0, ge.jsx)(ve.b, {
            playerId: Qe
          })
        }), (0, ge.jsx)("div", {
          className: "BedwarsResultsMvpLabel SmallTextBold",
          children: Re(`${te}mvp`)
        }), (0, ge.jsx)("div", {
          className: "BedwarsResultsMvpName SmallTextBold",
          children: ne(je)
        }), (0, ge.jsx)("div", {
          className: "BedwarsResultsMvpStats SmallTextBold",
          children: Re(`${te}mvpStats`, {
            finalKills: String(Me),
            beds: String(ae)
          })
        })]
      })
    }

    function IQ(ee) {
      let {
        entry: [Qe, je],
        mine: le
      } = ee;
      const {
        t: Me
      } = (0, pe.F)();
      return (0, ge.jsxs)("li", {
        className: re()("BedwarsResultsPlace SmallTextBold", {
          Mine: le
        }),
        style: (0, Fe.r)(Qe),
        children: [(0, ge.jsxs)("span", {
          className: "BedwarsResultsPlaceNumber",
          children: ["#", je]
        }), (0, ge.jsx)(qe, {
          team: Qe
        }), (0, ge.jsx)("span", {
          className: "BedwarsResultsPlaceTeam",
          children: (0, Fe.o)(Me, Qe)
        })]
      })
    }

    function HQ(ee) {
      var Qe, je;
      let {
        store: Me
      } = ee;
      const Re = "lobby" !== (null !== (Qe = null === (je = (0, Ge.e)(Me, "hud").wire) || void 0 === je ? void 0 : je[0]) && void 0 !== Qe ? Qe : "lobby");
      return (0, SQ.e)(Re), (0, le.useEffect)((() => {
        const ee = (0, ae.R)((ee => (0, ge.jsx)(FQ, {
            store: Me,
            state: ee
          })), {
            closesOnRespawn: !0
          }),
          Qe = (0, ae.L)(((ee, Qe) => (0, ge.jsx)(tQ, {
            store: Me,
            actions: ee,
            showing: Qe
          })));
        return () => {
          ee(), Qe()
        }
      }), [Me]), (0, ge.jsx)(WQ, {
        store: Me
      })
    }

    function sQ(ee) {
      return (0, ge.jsxs)(ge.Fragment, {
        children: [(0, ge.jsx)(vQ, {
          ...ee
        }), (0, ge.jsx)(HQ, {
          ...ee
        }), (0, ge.jsx)(xe, {
          ...ee
        })]
      })
    }
    const bQ = "BedwarsUi",
      dQ = function(ee, Qe, je) {
        let Ye;
        const re = new de;
        let oe = null,
          Ke = null;
        return {
          plugins: {
            placeAgainstBeds: (0, Re.c)()
          },
          onCreate: ee => {
            Ye = ee, document.body.classList.add(bQ), Ke = (0, ne.g)(Ye), oe = (0, ae.T)((0, le.createElement)(sQ, {
              store: re,
              votes: Ke
            }), {
              content: (0, le.createElement)(Je, {
                store: re,
                variation: je
              })
            })
          },
          onClose: () => {
            var ee, Qe;
            document.body.classList.remove(bQ), null === (ee = oe) || void 0 === ee || ee(), oe = null, null === (Qe = Ke) || void 0 === Qe || Qe.dispose(), Ke = null
          },
          onReceivedMessageFromServer: (ee, Qe) => {
            if (re.WK(ee, Qe), ee === Me) {
              var je;
              const ee = re.get("lobby").wire;
              null === (je = Ke) || void 0 === je || je.onCards("lobby" === ee[0] ? ee[7] : [])
            }
          },
          onPlayerAltAction: (ee, Qe, je, le, Me, ae) => {
            ((ee, Qe) => {
              if (!Qe || "Mesh" !== Ye.getEntityType(Qe)) return;
              const je = Ye.getEntityName(Qe);
              "Upgrades" === je ? Ye.openShop(ee, !1, "Upgrades") : "Items" === je && Ye.openShop(ee, !1, "Recommended")
            })(ee, ae)
          }
        }
      }
  },
  37161: (ee, Qe, je) => {
    je.d(Qe, {
      A: () => me,
      C: () => ie,
      F: () => Ye,
      I: () => oe,
      L: () => Pe,
      c: () => ae,
      e: () => Me,
      i: () => ne,
      l: () => Ke,
      o: () => re,
      r: () => Re,
      v: () => we,
      z: () => fe
    });
    var le = je(450);
    const Me = "bedwarsHud:",
      ae = ["Coal", "Iron Bar", "Diamond", "Moonstone"];

    function Re(ee) {
      if ("" !== ee) return {
        "--team": (0, le.bb)(ee),
        "--teamText": (0, le.cb)(ee)
      }
    }

    function ne(ee) {
      return `${(0,le.Z)(ee)} Bed`
    }

    function Ye(ee) {
      const Qe = /^_?(\w+) Bed$/.exec(ee);
      return Qe ? (0, le.S)(Qe[1]) : null
    }

    function re(ee, Qe) {
      return ee(`${Me}team_${Qe}`)
    }

    function oe(ee, Qe) {
      return [...ee.filter((ee => {
        let [je] = ee;
        return je === Qe
      })), ...ee.filter((ee => {
        let [je] = ee;
        return je !== Qe
      }))]
    }

    function Ke(ee, Qe) {
      return ee(`${Me}phase_${Qe}`)
    }

    function ie(ee) {
      switch (ee) {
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
    const Ae = new Set(["armour", "damage", "generator"]);

    function we(ee, Qe, je) {
      return Ae.has(Qe) ? ee(`${Me}upgrade_${Qe}`, {
        level: (0, le.T)(je)
      }) : ee("alarm" === Qe && je >= 2 ? `${Me}upgrade_recallAlarm` : `${Me}upgrade_${Qe}`)
    }

    function fe(ee) {
      return ee.chest ? null : ae.map((Qe => {
        let je = 0;
        for (const Me of ee.player) {
          var le;
          if ((null === Me || void 0 === Me ? void 0 : Me.name) === Qe) je += null !== (le = Me.amount) && void 0 !== le ? le : 1
        }
        return je
      })).join(",")
    }

    function Ne(ee) {
      return ee.split(",").map(Number)
    }

    function Pe(ee, Qe) {
      const je = null === Qe ? void 0 : Ne(Qe);
      return Object.fromEntries(ae.map(((Qe, le) => {
        var Me;
        const ae = ee[Qe],
          Re = null !== (Me = null === ae || void 0 === ae ? void 0 : ae.amount) && void 0 !== Me ? Me : 0,
          ne = null === ae || void 0 === ae ? void 0 : ae.inventoryAmount;
        return [Qe, je && void 0 !== ne ? Math.max(0, Re + je[le] - ne) : Re]
      })))
    }

    function me(ee, Qe) {
      const je = Ne(Qe);
      return ae.every(((Qe, le) => {
        var Me;
        return (null === (Me = ee[Qe]) || void 0 === Me ? void 0 : Me.inventoryAmount) === je[le]
      }))
    }
  },
  41897: (ee, Qe, je) => {
    je.d(Qe, {
      c: () => ne
    });
    var le = je(450),
      Me = je(40737),
      ae = je(6094);
    const Re = ["Leaf Bed", "_Leaf Bed Head", ...le.Pc.flatMap((ee => [`${ee} Bed`, `_${ee} Bed Head`, `${ee} Strongbed`, `_${ee} Strongbed Head`]))];

    function ne() {
      let ee;
      return {
        onCreate(Qe) {
          ee = Qe
        },
        altVetoBlocks: Re,
        onPlayerAttemptAltAction(Qe, je, le, Re, ne, Ye) {
          var re;
          if ((0, Me.d)(ee.getMetaInfo(ne).rootName) && !ee.isEntityInteractable(Ye) && (0, ae.d)(null === (re = ee.wae(Qe)) || void 0 === re ? void 0 : re.typeObj.type)) return "preventAction"
        }
      }
    }
  },
  43343: (ee, Qe, je) => {
    je.d(Qe, {
      b: () => ne
    });
    var le = je(1315),
      Me = je.n(le),
      ae = je(40440),
      Re = je(1515);

    function ne(ee) {
      let {
        place: Qe,
        hidden: je = !1,
        children: le
      } = ee;
      return "OverHotbar" !== Qe ? (0, Re.jsx)("div", {
        className: Me()("ClientGameCentreSlot", Qe, {
          Hidden: je
        }),
        children: le
      }) : (0, Re.jsx)(ae.e, {
        children: (0, Re.jsx)("div", {
          className: "ClientGameOverHotbar",
          children: (0, Re.jsx)("div", {
            className: "ClientGameCentreSlot OverHotbar",
            children: le
          })
        })
      })
    }
  },
  43325: (ee, Qe, je) => {
    je.d(Qe, {
      c: () => Re
    });
    var le = je(2434),
      Me = je(43307),
      ae = je(1515);

    function Re(ee) {
      let {
        status: Qe,
        cards: je
      } = ee;
      const Re = (0, le.m)("localPlayerAlive");
      return (0, Me.o)() ? null : (0, ae.jsxs)(ae.Fragment, {
        children: [Qe, Re && je]
      })
    }
  },
  43327: (ee, Qe, je) => {
    je.d(Qe, {
      e: () => fe,
      i: () => Pe,
      l: () => Ae,
      n: () => Ne
    });
    var le = je(69),
      Me = je(1315),
      ae = je.n(Me),
      Re = je(1676),
      ne = je(37294),
      Ye = je(40467),
      re = je(20),
      oe = je(1412),
      Ke = je(1515);
    const ie = 10;

    function Ae(ee) {
      let {
        waiting: Qe,
        startsAt: je,
        children: Me
      } = ee;
      const [ae, Re] = (0, le.useState)(null), [Ye, re] = (0, le.useState)(null), {
        top: oe
      } = (0, ne.q)(ae, Ye);
      return (0, Ke.jsx)("div", {
        ref: re,
        className: "LobbyStatusContainer",
        style: null === oe ? void 0 : {
          top: oe
        },
        children: (0, Ke.jsxs)("div", {
          ref: Re,
          className: "LobbyStatus",
          children: [(0, Ke.jsx)(we, {
            waiting: Qe,
            startsAt: je
          }), void 0 !== Me && (0, Ke.jsx)("div", {
            className: "LobbyStatusRow",
            children: Me
          })]
        })
      })
    }

    function we(ee) {
      let {
        waiting: Qe,
        startsAt: je
      } = ee;
      const {
        t: le
      } = (0, oe.F)(), Me = (0, Ye.h)(Qe ? 0 : je);
      return (0, Ke.jsxs)("div", {
        className: "LobbyCountdown",
        children: [Qe && (0, Ke.jsx)("span", {
          className: "LobbyCountdownLabel",
          children: le("clientGameLobby:waiting")
        }), !Qe && (0, Ke.jsxs)(Ke.Fragment, {
          children: [(0, Ke.jsx)("span", {
            className: "LobbyCountdownLabel",
            children: le("clientGameLobby:startingIn")
          }), (0, Ke.jsx)("span", {
            className: ae()("LobbyCountdownTime", {
              Soon: Me < ie
            }),
            children: (0, Ye.d)(Me)
          })]
        })]
      })
    }

    function fe(ee) {
      let {
        count: Qe,
        cap: je,
        mine: le,
        style: Me,
        label: Re,
        className: ne,
        title: Ye
      } = ee;
      const {
        t: re
      } = (0, oe.F)();
      return (0, Ke.jsxs)("span", {
        className: ae()("LobbyPad", ne, {
          Mine: le,
          Full: Qe >= je
        }),
        style: Me,
        title: Ye,
        children: [Re, (0, Ke.jsx)("span", {
          className: "LobbyPadCount",
          children: re("clientGameLobby:teamCount", {
            count: Qe,
            cap: je
          })
        })]
      })
    }

    function Ne(ee) {
      let {
        onPad: Qe
      } = ee;
      const {
        t: je
      } = (0, oe.F)(), {
        isTouchScreen: le
      } = (0, re.n)(["isTouchScreen"]);
      return (0, Ke.jsx)("span", {
        className: "LobbyTeamHint",
        children: je(le ? "clientGameLobby:teamHintTouch" : Qe ? "clientGameLobby:teamHintSwitch" : "clientGameLobby:teamHintPick")
      })
    }

    function Pe(ee) {
      let {
        count: Qe,
        max: je
      } = ee;
      const {
        t: le
      } = (0, oe.F)();
      return (0, Ke.jsxs)("span", {
        className: "LobbyPlayers",
        children: [(0, Ke.jsx)(Re.e, {
          name: "user-group"
        }), le("clientGameLobby:players", {
          count: Qe,
          max: je
        })]
      })
    }
  },
  43285: (ee, Qe, je) => {
    je.d(Qe, {
      d: () => Re,
      g: () => Ye
    });
    var le = je(43293),
      Me = je(42376),
      ae = je(28);
    const Re = "clientGame:mapVote";
    class ne {
      constructor(ee, Qe) {
        this.iK = ee, this.api = Qe, this.view = {
          hidden: !1,
          pending: null
        }, this.unsent = !1, this.spacingTimer = null, this.cardsKey = "", this.pendingTimer = null, this.vote = ee => {
          this.unsent = !0, this.set({
            hidden: !0,
            pending: ee
          }), this.flush()
        }, this.addMap = (ee, Qe) => {
          this.api.sendMessageToServer(le.f, {
            lobbyMapKey: ee,
            shownPrice: Qe
          })
        }, this.showAddMap = ee => {
          this.api.sendMessageToServer(le.j, {
            shown: ee
          })
        }, this.setHidden = ee => {
          this.set({
            ...this.view,
            hidden: ee
          })
        }
      }
      getView() {
        return this.view
      }
      onCards(ee) {
        const Qe = ee.map((ee => ee[0])).join("\n");
        if (Qe !== this.cardsKey) return this.cardsKey = Qe, this.unsent = !1, void this.set({
          hidden: !1,
          pending: null
        });
        const je = this.view.pending;
        if (null === je) return;
        const le = ee.find((ee => ee[0] === je));
        (!le || le[6] && !this.unsent) && (this.unsent = !1, this.set({
          ...this.view,
          pending: null
        }))
      }
      dispose() {
        this.clearPendingTimer(), null !== this.spacingTimer && (clearTimeout(this.spacingTimer), this.spacingTimer = null)
      }
      flush() {
        const ee = this.view.pending;
        this.unsent && null !== ee && null === this.spacingTimer && (this.unsent = !1, this.api.sendMessageToServer(le.n, {
          lobbyMapKey: ee
        }), this.spacingTimer = setTimeout((() => {
          this.spacingTimer = null, this.flush()
        }), 1e3), this.clearPendingTimer(), this.pendingTimer = setTimeout((() => {
          this.pendingTimer = null, this.unsent || this.view.pending !== ee || this.set({
            ...this.view,
            pending: null
          })
        }), Me.e))
      }
      clearPendingTimer() {
        null !== this.pendingTimer && (clearTimeout(this.pendingTimer), this.pendingTimer = null)
      }
      set(ee) {
        this.view = ee, this.iK(ee)
      }
    }

    function Ye(ee) {
      return new ne((ee => {
        ae.i.iK(Re, ee, !0)
      }), ee)
    }
  },
  43329: (ee, Qe, je) => {
    je.d(Qe, {
      b: () => iQ
    });
    var le = je(69),
      Me = je(1315),
      ae = je.n(Me),
      Re = je(43293),
      ne = je(40440),
      Ye = je(1676),
      re = je(37120),
      oe = je(2471),
      Ke = je(2456),
      ie = je(6941),
      Ae = je(3830),
      we = je(2328),
      fe = je(6160),
      Ne = je(4743),
      Pe = je(1765),
      me = je(1521),
      pe = je(1532),
      ce = je(20),
      ve = je(2434),
      Se = je(1412),
      he = je(1813),
      Ge = je(43285),
      Fe = je(957),
      ge = je(151);
    const te = {
      [Re.c]: {
        price: 150,
        games: ["bedwars", "shooting"],
        liveFlag: Fe.r
      }
    };
    new RegExp("^[A-Za-z0-9_-]{1,64}$");

    function Be(ee) {
      var Qe;
      let je = arguments.length > 1 && void 0 !== arguments[1] ? arguments[1] : te;
      return null !== (Qe = (0, ge.c)(je, ee)) && void 0 !== Qe ? Qe : null
    }
    var ze = je(42376),
      Le = je(2039),
      Te = je(4287);
    var Ue = je(3838),
      qe = je(2379),
      Je = je(1583),
      We = je(1486),
      Ce = je(4205),
      ye = je(1515);
    const Ie = 1e4,
      He = 6e4;
    let se = null;

    function be() {
      var ee, Qe;
      return null !== (ee = null === (Qe = Be(Re.c)) || void 0 === Qe ? void 0 : Qe.price) && void 0 !== ee ? ee : null
    }

    function de(ee, Qe, je, Me) {
      const {
        t: ae
      } = (0, Se.F)(), [ne, Ye] = (0, le.useState)(!1), [re, oe] = (0, le.useState)(!1), Ke = Me && "open" === (null === ee || void 0 === ee ? void 0 : ee[0]) ? ee[1] : null, ie = Me && "pending" === (null === ee || void 0 === ee ? void 0 : ee[0]);
      (0, le.useEffect)((() => {
        if (!Me) return;
        Qe.showAddMap(!0);
        const ee = setInterval((() => {
          Qe.showAddMap(!0)
        }), Ie);
        return () => {
          clearInterval(ee), Qe.showAddMap(!1)
        }
      }), [Me, Qe]), (0, le.useEffect)((() => {
        if (!re) return;
        const ee = setTimeout((() => {
          oe(!1)
        }), ze.e);
        return () => {
          clearTimeout(ee)
        }
      }), [re, ee]);
      const Ae = ie || void 0 !== ee && null !== ee && "open" !== ee[0];
      (0, le.useEffect)((() => {
        Ae && re && oe(!1)
      }), [Ae, re]), (0, le.useEffect)((() => {
        null === Ke && Ye(!1)
      }), [Ke]);
      return {
        maps: Ke,
        adding: ie || re,
        pickerOpen: ne && null !== Ke,
        pressAdd: () => {
          (0, Le.h)({
            id: "map_vote.add_map"
          }), Ye(!0)
        },
        pressBack: () => {
          (0, Le.h)({
            id: "map_vote.add_map_back"
          }), Ye(!1)
        },
        buy: ee => {
          const [le, Me, ne] = ee;
          (0, Le.h)({
            id: "map_vote.add_map_pick",
            value: le
          });
          const re = function() {
            var ee, Qe;
            const je = null !== (ee = null === (Qe = Ce.premiumCurrencyWalletStore.getState().data) || void 0 === Qe ? void 0 : Qe.balance) && void 0 !== ee ? ee : null,
              le = be();
            if (null === je || null === le) return null;
            return je < le ? "short" : "decline"
          }();
          (async function(ee, Qe, je) {
            const le = Be(ee);
            return null === le ? null : await (0, Te.q)(Qe, je, le.price, `inGameItem:${ee}`) ? le.price : null
          })(Re.c, ae("mapPick:confirmTitle", {
            map: Me
          }), (0, ye.jsx)(ke, {
            name: Me,
            src: `/textures/games/${je}/${ne}`
          })).then((ee => {
            (0, Le.h)({
              id: "map_vote.add_map_confirm",
              value: null !== ee ? "buy" : null !== re && void 0 !== re ? re : "unknown"
            }), null !== ee && (Ye(!1), oe(!0), Qe.addMap(le, ee))
          }))
        }
      }
    }

    function ke(ee) {
      let {
        name: Qe,
        src: je
      } = ee;
      const {
        t: le
      } = (0, Se.F)();
      return (0, ye.jsxs)("div", {
        className: "MapAddConfirmCard",
        children: [(0, ye.jsx)("img", {
          alt: "",
          src: je
        }), (0, ye.jsx)("div", {
          className: "MapAddConfirmName",
          children: Qe
        }), (0, ye.jsx)("div", {
          className: "MapAddConfirmText",
          children: le("mapPick:confirmText")
        })]
      })
    }

    function Oe(ee) {
      let {
        price: Qe
      } = ee;
      return (0, ye.jsxs)("span", {
        className: "MapAddPrice",
        children: [(0, ye.jsx)(Ue.i, {}), Qe]
      })
    }

    function Xe(ee) {
      let {
        adding: Qe,
        price: je,
        onOpen: le
      } = ee;
      const {
        t: Me
      } = (0, Se.F)();
      return (0, ye.jsxs)("button", {
        type: "button",
        className: "MapAddHeaderButton",
        disabled: Qe,
        ...(0, he.g)(le, "pointerup"),
        children: [(0, ye.jsx)(Ye.e, {
          name: "plus"
        }), Me(Qe ? "mapPick:adding" : "mapPick:addMapShort"), !Qe && (0, ye.jsx)(Oe, {
          price: je
        })]
      })
    }

    function xe(ee) {
      let {
        maps: Qe,
        imageDir: je,
        onPick: le,
        onBack: Me
      } = ee;
      const {
        t: ae
      } = (0, Se.F)();
      return (0, ye.jsxs)("div", {
        className: "MapAddPicker",
        children: [(0, ye.jsxs)("div", {
          className: "MapVoteHeader MapAddPickerHeader",
          children: [(0, ye.jsx)("span", {
            className: "MapVoteTitle",
            children: ae("mapPick:pickTitle")
          }), (0, ye.jsxs)("button", {
            type: "button",
            className: "MapVoteHide",
            ...(0, he.g)(Me, "pointerup"),
            children: [(0, ye.jsx)(Ye.e, {
              name: "arrow-left"
            }), ae("mapPick:back")]
          })]
        }), (0, ye.jsx)("div", {
          className: "MapAddPickerMaps",
          children: Qe.map((ee => {
            const [Qe, Me, ae] = ee;
            return (0, ye.jsx)(Ee, {
              name: Me,
              src: `/textures/games/${je}/${ae}`,
              onPick: () => {
                le(ee)
              }
            }, Qe)
          }))
        })]
      })
    }

    function Ee(ee) {
      let {
        name: Qe,
        src: je,
        onPick: Me
      } = ee;
      const [ae, Re] = (0, le.useState)(!1);
      return (0, ye.jsxs)("button", {
        type: "button",
        className: "MapAddPickerMap",
        ...(0, he.g)(Me, "pointerup"),
        children: [(0, ye.jsx)("span", {
          className: "MapAddPickerMapImage",
          children: !ae && (0, ye.jsx)("img", {
            alt: "",
            src: je,
            onError: () => {
              Re(!0)
            }
          })
        }), (0, ye.jsx)("span", {
          className: "MapAddPickerMapName",
          children: Qe
        })]
      })
    }

    function Ve(ee) {
      var Qe;
      let {
        addedBy: je
      } = ee;
      const {
        t: le
      } = (0, Se.F)(), Me = null === (Qe = (0, ve.m)("players").byId[je]) || void 0 === Qe ? void 0 : Qe.name, ae = Me ? le("mapPick:addedBy", {
        player: (0, We.g)(Me, qe.gameBridge.latest("hiddenPlayerNames"))
      }) : le("mapPick:addedTag");
      return (0, ye.jsxs)("span", {
        className: "MapVoteCardAdded",
        children: [(0, ye.jsx)(Ye.e, {
          name: "plus"
        }), (0, ye.jsx)("span", {
          className: "MapVoteCardAddedText",
          children: ae
        })]
      })
    }
    var ue = je(4005),
      Ze = je(2538),
      De = je(5546),
      eQ = je(1329),
      QQ = je(28);
    const jQ = 4,
      lQ = 1e3,
      MQ = [".LobbyStatus"],
      aQ = [...MQ, ".ChatIconWrapper", ".ChatInputWrapper"],
      RQ = [...aQ, ".InGameUi .TopRightIcons", ".InGameUi .TopRightElementsRight"],
      nQ = [".BottomMiddleElements > *", "#clientGameHud-bottom > *", ".MiddleTextBottom .MiddleText", ".ControlsTutorialDiv"],
      YQ = [...nQ, ".HotBarContainer.Touch .TouchInventoryKey"];
    const rQ = "mapVoteStrip",
      oQ = 8;

    function KQ() {
      const ee = (0, me.l)();
      return 1 === ee.length && ee[0] === rQ && ((0, me.n)(rQ), !0)
    }

    function iQ(ee) {
      var Qe, je, Me, ie, Ae;
      let {
        maps: me,
        myVoteWeight: ve,
        votes: ge,
        imageDir: te,
        mutationLabel: Be,
        className: ze,
        mapAdd: Te
      } = ee;
      const {
        t: Ue
      } = (0, Se.F)(), qe = ve > 1, We = (0, oe.c)(), Ce = !qe && We, [Ie, ke] = (0, le.useState)(null), Oe = (0, Pe.f)(Ge.d, ge.getView()), {
        isTouchScreen: Ee,
        openInGameMenuName: Ve,
        openEverythingMenuName: oQ,
        loadingOverlayVisible: iQ
      } = (0, ce.n)(["isTouchScreen", "openInGameMenuName", "openEverythingMenuName", "loadingOverlayVisible"]), wQ = function(ee, Qe) {
        const [je, Me] = (0, le.useState)(null);
        return (0, le.useLayoutEffect)((() => {
          if (!ee) return;
          const je = () => {
            const je = ee.getBoundingClientRect(),
              le = ee => [...document.querySelectorAll(ee.join(","))].flatMap((ee => {
                const Qe = ee.getBoundingClientRect(),
                  le = (Qe.left + Qe.right) / 2,
                  Me = (0, Ze.e)(ee) && !ee.closest(".HudPreviewStage");
                return Qe.width > 0 && Qe.height > 0 && le > je.left && le < je.right && Me ? [Qe] : []
              })),
              ae = Qe && matchMedia("(orientation: portrait)").matches,
              Re = Qe && ((0, eQ.j)(window.innerWidth, window.innerHeight) || matchMedia(eQ.d).matches);
            let ne = ae ? aQ : MQ;
            Re && (ne = RQ);
            let Ye = 0;
            for (const ee of le(ne)) Ye = Math.max(Ye, ee.bottom);
            let re = ae && !Re ? window.innerHeight / 2 : window.innerHeight;
            for (const ee of le(Re ? nQ : YQ)) re = Math.min(re, ee.top);
            const oe = {
              top: Ye + jQ,
              bottom: Math.max(Ye + jQ, re - jQ)
            };
            Me((ee => (null === ee || void 0 === ee ? void 0 : ee.top) === oe.top && ee.bottom === oe.bottom ? ee : oe))
          };
          let le = 0;
          const ae = () => {
            cancelAnimationFrame(le), le = requestAnimationFrame(je)
          };
          je();
          const Re = setInterval(je, lQ);
          window.addEventListener("resize", ae);
          const ne = [(0, QQ.k)(ue.e, ae), (0, QQ.k)(De.d, ae)];
          return () => {
            clearInterval(Re), cancelAnimationFrame(le), window.removeEventListener("resize", ae);
            for (const ee of ne) ee()
          }
        }), [ee, Qe]), je
      }(Ie, Ee), fQ = function() {
        const ee = !1,
          [Qe, je] = (0, le.useState)(!0 === se);
        return (0, le.useEffect)((() => {
          let ee = !0;
          return (0, Je.n)(Fe.r, {
            maxAgeMs: He
          }).catch((() => null)).then((Qe => {
            se = null !== Qe && void 0 !== Qe ? Qe : se, ee && je(!0 === se)
          })), () => {
            ee = !1
          }
        }), [ee]), Qe
      }(), NQ = de(Te, ge, te, fQ), PQ = be(), mQ = fQ && null !== PQ && (null !== NQ.maps || NQ.adding), pQ = null !== Ve || null !== oQ;
      ! function(ee) {
        const Qe = (0, le.useRef)(!1);
        (0, le.useEffect)((() => {
          ee && !Qe.current && (Qe.current = !0, (0, Le.h)({
            id: "map_vote.add_map_shown"
          }))
        }), [ee])
      }(mQ && !NQ.adding && !Oe.hidden && !iQ && !pQ);
      const cQ = (0, Ne.b)(),
        vQ = !Ee && !Oe.hidden && !pQ && !cQ;
      (0, fe.b)(!0, vQ, rQ, !0);
      const SQ = vQ && !iQ;
      (0, le.useEffect)((() => {
        if (!SQ) return;
        const ee = ee => {
          var Qe;
          ee.isTrusted && "mouse" === ee.pointerType && ee.target === (null === (Qe = (0, pe.ab)().gameRender()) || void 0 === Qe ? void 0 : Qe.canvas) && KQ() && ge.setHidden(!0)
        };
        return window.addEventListener("pointerdown", ee, {
          capture: !0
        }), () => {
          window.removeEventListener("pointerdown", ee, {
            capture: !0
          })
        }
      }), [SQ, ge]);
      const hQ = Ce && !iQ;
      (0, le.useEffect)((() => {
        hQ && (0, Ke.d)()
      }), [hQ]);
      const GQ = null !== (Qe = null !== (je = Oe.pending) && void 0 !== je ? je : null === (Me = me.find((ee => ee[6]))) || void 0 === Me ? void 0 : Me[0]) && void 0 !== Qe ? Qe : null,
        FQ = null !== (ie = null === (Ae = me.find((ee => ee[0] === GQ))) || void 0 === Ae ? void 0 : Ae[1]) && void 0 !== ie ? ie : null;
      return iQ ? null : Oe.hidden ? (0, ye.jsx)(ne.e, {
        children: (0, ye.jsxs)("button", {
          type: "button",
          className: "MapVoteChip",
          "data-over-keys": "",
          ...(0, he.g)((() => {
            ge.setHidden(!1)
          }), "pointerup"),
          children: [(0, ye.jsx)("span", {
            className: "MapVoteChipLabel",
            children: Ue("clientGameLobby:mapVote")
          }), (0, ye.jsx)("span", {
            className: "MapVoteChipVote",
            children: null !== FQ && void 0 !== FQ ? FQ : Ue("clientGameLobby:notVoted")
          }), !Ee && (0, ye.jsxs)("span", {
            className: "MapVoteChipShop",
            children: [Ue("clientGameLobby:voteInShop"), (0, ye.jsx)(we.b, {
              noaAction: "OpenShop",
              padHidesKey: !0
            })]
          }), (0, ye.jsx)(Ye.e, {
            name: "angle-up"
          })]
        })
      }) : (0, ye.jsx)("div", {
        className: ae()("MapVoteOverlay", {
          Touch: Ee
        }),
        style: null === wQ ? void 0 : {
          top: wQ.top,
          height: wQ.bottom - wQ.top
        },
        children: (0, ye.jsxs)("div", {
          ref: ke,
          className: ae()("MapVoteStrip", ze, {
            Touch: Ee
          }),
          children: [(0, ye.jsxs)("div", {
            className: "MapVoteHeader",
            children: [(0, ye.jsx)("span", {
              className: "MapVoteTitle",
              children: Ue("clientGameLobby:voteTitle")
            }), (0, ye.jsx)("span", {
              className: "MapVoteHint",
              children: Ue("clientGameLobby:voteHint")
            }), Ce && (0, ye.jsx)(re.c, {
              title: Ue("hyperMapVote:popupTitle"),
              compact: !0,
              analyticsClick: {
                id: "map_vote.get_hyper",
                value: "strip"
              },
              touchPressOn: "pointerup",
              onClick: () => {
                (0, Ke.c)()
              }
            }), mQ && (0, ye.jsx)(Xe, {
              adding: NQ.adding,
              price: PQ,
              onOpen: () => {
                NQ.adding || NQ.pressAdd()
              }
            }), (0, ye.jsxs)("button", {
              type: "button",
              className: "MapVoteHide",
              ...(0, he.g)((() => {
                ge.setHidden(!0)
              }), "pointerup"),
              children: [Ue("clientGameLobby:hide"), (0, ye.jsx)(Ye.e, {
                name: "angle-down"
              })]
            })]
          }), qe && (0, ye.jsx)("div", {
            className: "MapVoteHyperLine",
            children: Ue("hyperMapVote:yourVoteCounts")
          }), NQ.pickerOpen && null !== NQ.maps && (0, ye.jsx)(xe, {
            maps: NQ.maps,
            imageDir: te,
            onPick: NQ.buy,
            onBack: NQ.pressBack
          }), (0, ye.jsx)("div", {
            className: "MapVoteCards",
            hidden: NQ.pickerOpen,
            style: {
              "--map-cards": me.length
            },
            children: me.map(((ee, Qe) => (0, ye.jsx)(AQ, {
              map: ee,
              chance: (0, Re.r)(me, Qe),
              mine: GQ === ee[0],
              onVote: ee => {
                ge.vote(ee), KQ()
              },
              showHeads: !Ee,
              imageDir: te,
              mutationLabel: Be(ee[3]),
              addShown: fQ
            }, ee[0])))
          })]
        })
      })
    }

    function AQ(ee) {
      let {
        map: Qe,
        chance: je,
        mine: Me,
        onVote: Re,
        showHeads: ne,
        imageDir: re,
        mutationLabel: oe,
        addShown: Ke
      } = ee;
      const {
        t: Ae
      } = (0, Se.F)(), [we, fe, Ne, , Pe, , , me, pe, ce] = Qe, [ve, Ge] = (0, le.useState)(!1);
      return (0, ye.jsxs)("button", {
        type: "button",
        className: ae()("MapVoteCard", {
          Mine: Me
        }),
        "aria-pressed": Me,
        ...(0, he.g)((() => {
          Me || Re(we)
        }), "pointerup"),
        children: [(0, ye.jsxs)("div", {
          className: "MapVoteCardImage",
          children: [null !== pe && (0, ye.jsx)(ie.b, {
            game: {
              schematicId: pe
            }
          }), null === pe && !ve && (0, ye.jsx)("img", {
            alt: "",
            src: `/textures/games/${re}/${Ne}`,
            onError: () => {
              Ge(!0)
            }
          }), Pe && (0, ye.jsx)("span", {
            className: "MapVoteCardNew",
            children: Ae("clientGameLobby:new")
          }), ce && Ke && (0, ye.jsx)(Ve, {
            addedBy: ce
          }), null !== oe && (0, ye.jsx)("span", {
            className: "MapVoteCardMutation",
            children: oe
          }), !Me && (0, ye.jsx)("span", {
            className: "MapVoteCardVoteLabel",
            children: Ae("clientGameLobby:vote")
          }), Me && (0, ye.jsx)("span", {
            className: "MapVoteCardCheck",
            children: (0, ye.jsx)(Ye.e, {
              name: "check"
            })
          })]
        }), (0, ye.jsxs)("div", {
          className: "MapVoteCardInfo",
          children: [(0, ye.jsx)("span", {
            className: "MapVoteCardName",
            children: fe
          }), (0, ye.jsxs)("span", {
            className: "MapVoteCardVotes",
            children: [me.length, (0, ye.jsx)(Ye.e, {
              name: "user"
            })]
          })]
        }), (0, ye.jsx)("div", {
          className: "MapVoteCardBar",
          children: (0, ye.jsx)("i", {
            style: {
              width: `${je}%`
            }
          })
        }), (0, ye.jsxs)("div", {
          className: "MapVoteCardFooter",
          children: [ne && (0, ye.jsx)(wQ, {
            voters: me
          }), (0, ye.jsx)("span", {
            className: "MapVoteCardChance",
            children: Ae("clientGameLobby:chance", {
              percent: je
            })
          })]
        })]
      })
    }

    function wQ(ee) {
      let {
        voters: Qe
      } = ee;
      const je = (0, ve.m)("players");
      return (0, ye.jsx)("span", {
        className: "MapVoteCardHeads",
        children: Qe.slice(0, oQ).map((ee => {
          var Qe;
          const le = null === (Qe = je.byId[ee]) || void 0 === Qe ? void 0 : Qe.cosmetics;
          return le && (0, ye.jsx)(Ae.d, {
            cosmetics: le
          }, ee)
        }))
      })
    }
  },
  43301: (ee, Qe, je) => {
    je.d(Qe, {
      j: () => ie,
      b: () => we,
      f: () => Ae
    });
    var le = je(1315),
      Me = je.n(le),
      ae = je(1676),
      Re = je(1768),
      ne = je(6152),
      Ye = je(6950),
      re = je(3916),
      oe = je(43307),
      Ke = je(1515);

    function ie(ee) {
      let {
        titleId: Qe,
        title: je,
        meta: le,
        leading: Ye,
        className: oe,
        children: ie,
        footer: Ae
      } = ee;
      return (0, Ke.jsx)(ne.d, {
        close: re.s,
        togglePointerLock: !1,
        className: "MatchBoardOverlay",
        children: (0, Ke.jsxs)("section", {
          className: Me()("MatchBoard", oe),
          role: "dialog",
          "aria-modal": "true",
          "aria-labelledby": Qe,
          children: [(0, Ke.jsxs)("header", {
            className: "MatchBoardHeader",
            children: [Ye, (0, Ke.jsxs)("h2", {
              id: Qe,
              className: "SmallTextBold",
              children: [(0, Ke.jsx)(ae.e, {
                name: "list"
              }), je]
            }), (0, Ke.jsx)("div", {
              className: "MatchBoardMeta SmallTextBold",
              children: le
            }), (0, Ke.jsx)(Re.p, {
              className: "MatchBoardClose",
              onClick: re.s
            })]
          }), (0, Ke.jsx)("div", {
            className: "MatchBoardColumns",
            children: ie
          }), Ae && (0, Ke.jsx)("footer", {
            className: "MatchBoardFooter SmallTextBold",
            children: Ae
          })]
        })
      })
    }

    function Ae(ee) {
      let {
        columns: Qe,
        teamStyle: je,
        rows: le,
        getRowKey: ae,
        renderRow: Re,
        className: ne
      } = ee;
      return (0, Ke.jsx)("div", {
        className: Me()("MatchBoardColumn", ne),
        style: je,
        children: (0, Ke.jsx)(Ye.b, {
          className: Me()("MatchBoardTable", {
            Team: void 0 !== je
          }),
          columns: Qe,
          rows: le,
          getRowKey: ae,
          renderRow: Re
        })
      })
    }

    function we(ee) {
      let {
        playerId: Qe,
        name: je,
        mine: le,
        dead: ae,
        values: Re,
        lead: ne,
        note: Ye,
        style: re
      } = ee;
      return (0, Ke.jsxs)("tr", {
        className: Me()({
          Mine: le,
          Dead: ae
        }),
        style: re,
        children: [(0, Ke.jsx)("td", {
          children: (0, Ke.jsxs)("span", {
            className: "MatchBoardName",
            children: [ne, (0, Ke.jsx)(oe.b, {
              playerId: Qe
            }), (0, Ke.jsx)("span", {
              className: "MatchBoardNameText",
              children: je
            }), Ye && (0, Ke.jsx)("small", {
              className: "MatchBoardNote",
              children: Ye
            })]
          })
        }), Re.map(((ee, Qe) => (0, Ke.jsx)("td", {
          children: ee
        }, Qe)))]
      })
    }
  },
  43375: (ee, Qe, je) => {
    je.d(Qe, {
      c: () => re
    });
    var le = je(1315),
      Me = je.n(le),
      ae = je(1676),
      Re = je(1515);
    const ne = 19,
      Ye = 2 * Math.PI * ne;

    function re(ee) {
      let {
        secondsLeft: Qe,
        totalSeconds: je,
        done: le,
        className: re
      } = ee;
      const oe = je > 0 ? Math.min(1, Qe / je) : 0;
      return (0, Re.jsxs)("div", {
        className: Me()("MatchCountdownRing", re),
        children: [(0, Re.jsxs)("svg", {
          viewBox: "0 0 44 44",
          children: [(0, Re.jsx)("circle", {
            className: "MatchCountdownRingTrack",
            cx: "22",
            cy: "22",
            r: ne
          }), (0, Re.jsx)("circle", {
            className: "MatchCountdownRingFill",
            cx: "22",
            cy: "22",
            r: ne,
            strokeDasharray: Ye,
            strokeDashoffset: Ye * (1 - (le ? 0 : oe))
          })]
        }), (0, Re.jsxs)("b", {
          className: "FullyFancyText",
          children: [le && (0, Re.jsx)(ae.e, {
            name: "check"
          }), !le && Qe]
        })]
      })
    }
  },
  43366: (ee, Qe, je) => {
    je.d(Qe, {
      b: () => ne
    });
    var le = je(1676),
      Me = je(43375),
      ae = je(43307),
      Re = je(1515);

    function ne(ee) {
      let {
        killerId: Qe,
        eyebrow: je,
        title: ne,
        detail: Ye,
        state: re
      } = ee;
      return (0, Re.jsxs)("div", {
        className: "MatchDeathKiller",
        children: [null !== Qe && (0, Re.jsx)("div", {
          className: "MatchDeathHead",
          children: (0, Re.jsx)(ae.b, {
            playerId: Qe
          })
        }), null === Qe && (0, Re.jsx)("div", {
          className: "MatchDeathHead MatchDeathSkull",
          children: (0, Re.jsx)(le.e, {
            name: "skull"
          })
        }), (0, Re.jsxs)("div", {
          className: "MatchDeathWho",
          children: [je && (0, Re.jsx)("div", {
            className: "MatchDeathEyebrow SmallTextBold",
            children: je
          }), (0, Re.jsx)("div", {
            className: "MatchDeathName FullyFancyText",
            children: ne
          }), Ye && (0, Re.jsx)("div", {
            className: "MatchDeathDetail SmallTextBold",
            children: Ye
          })]
        }), (0, Re.jsx)(Me.c, {
          secondsLeft: re.secondsLeft,
          totalSeconds: re.totalSeconds,
          done: re.alive || re.secondsLeft <= 0
        })]
      })
    }
  },
  43307: (ee, Qe, je) => {
    je.d(Qe, {
      b: () => Ke,
      e: () => fe,
      h: () => we,
      l: () => ie,
      o: () => Ae,
      q: () => oe
    });
    var le = je(69),
      Me = je(1315),
      ae = je.n(Me),
      Re = je(2434),
      ne = je(3830),
      Ye = je(1486),
      re = je(1515);

    function oe() {
      const ee = (0, Re.m)("hiddenPlayerNames");
      return (0, le.useCallback)((Qe => "" === Qe ? "" : (0, Ye.g)(Qe, ee)), [ee])
    }

    function Ke(ee) {
      var Qe;
      let {
        playerId: je
      } = ee;
      const le = null === (Qe = (0, Re.m)("players").byId[je]) || void 0 === Qe ? void 0 : Qe.cosmetics;
      return (0, re.jsx)(ne.d, {
        cosmetics: null !== le && void 0 !== le ? le : {}
      })
    }

    function ie() {
      return (0, Re.i)("players", (ee => ee.localId))
    }

    function Ae() {
      return (0, Re.i)("connectedGame", (ee => ee.replay))
    }

    function we(ee) {
      let {
        icon: Qe,
        value: je,
        label: le,
        gold: Me = !1
      } = ee;
      return (0, re.jsxs)("div", {
        className: "MatchStat",
        children: [(0, re.jsxs)("b", {
          className: ae()("FullyFancyText", {
            Gold: Me
          }),
          children: [Qe, je]
        }), (0, re.jsx)("span", {
          className: "SmallTextBold",
          children: le
        })]
      })
    }

    function fe(ee) {
      let {
        children: Qe
      } = ee;
      return (0, re.jsx)("div", {
        className: "MatchResultsTitle FullyFancyText",
        children: Qe
      })
    }
  },
  43362: (ee, Qe, je) => {
    je.d(Qe, {
      e: () => ae
    });
    var le = je(69),
      Me = je(3916);

    function ae(ee) {
      (0, le.useEffect)((() => {
        if (!ee) return;
        const Qe = (0, Me.O)(Me.H);
        return () => {
          Qe(), (0, Me.r)()
        }
      }), [ee])
    }
  },
  43359: (ee, Qe, je) => {
    je.d(Qe, {
      e: () => ae,
      h: () => Re
    });
    var le = je(69);
    const Me = 3e3;

    function ae(ee, Qe) {
      return ee >= Qe - Me
    }

    function Re(ee, Qe) {
      var je;
      const Me = (0, le.useRef)(performance.now()),
        Re = (0, le.useRef)(Qe);
      !Qe && Re.current && (Me.current = performance.now()), Re.current = Qe;
      const ne = (0, le.useRef)(null);
      return ee && ae(ee.at, Me.current) && (ne.current = {
        diedAt: Me.current,
        wire: ee.wire
      }), (null === (je = ne.current) || void 0 === je ? void 0 : je.diedAt) === Me.current ? ne.current.wire : null
    }
  },
  43338: (ee, Qe, je) => {
    je.d(Qe, {
      e: () => Ye
    });
    var le = je(69),
      Me = je(37294),
      ae = je(2119);
    const Re = "--clientGameKillfeedOffset",
      ne = .3;

    function Ye(ee, Qe) {
      (0, le.useLayoutEffect)((() => {
        if (!ee || null === Qe) return;
        let je = null;
        const le = ee => {
            je = ee, null === ee ? document.body.style.removeProperty(Re) : document.body.style.setProperty(Re, `${ee}px`)
          },
          Ye = () => {
            var Qe;
            const Re = document.querySelector(".InGameUi .Killfeed");
            if (!Re) return void le(null);
            const Ye = ne * (0, ae.getRemInPx)(),
              re = Re.getBoundingClientRect().top - (null !== (Qe = je) && void 0 !== Qe ? Qe : Ye);
            le(Math.max(Math.ceil(Ye), Math.ceil(ee.getBoundingClientRect().bottom + Me.d - re)))
          },
          re = new ResizeObserver(Ye);
        re.observe(ee);
        const oe = document.querySelector(`.InGameUi .${Me.j}`);
        return oe && re.observe(oe), Ye(), window.addEventListener("resize", Ye), () => {
          re.disconnect(), window.removeEventListener("resize", Ye), le(null)
        }
      }), [ee, Qe])
    }
  },
  43352: (ee, Qe, je) => {
    je.d(Qe, {
      d: () => Me
    });
    var le = je(69);

    function Me(ee) {
      const [Qe, je] = (0, le.useReducer)((ee => ee + 1), 0);
      (0, le.useEffect)((() => {
        const Qe = ee - performance.now();
        if (0 === ee || Qe <= 0) return;
        const le = window.setTimeout(je, Math.ceil(Qe));
        return () => {
          window.clearTimeout(le)
        }
      }), [ee, Qe])
    }
  },
  43293: (ee, Qe, je) => {
    je.d(Qe, {
      c: () => ne,
      f: () => ae,
      j: () => Re,
      n: () => le,
      r: () => Me
    });
    const le = "lobbyMapVote";

    function Me(ee, Qe) {
      const je = ee.reduce(((ee, Qe) => ee + Qe[5]), 0);
      return 0 === je ? 0 === ee.length ? 0 : Math.round(100 / ee.length) : Math.round(ee[Qe][5] / je * 100)
    }
    const ae = "lobbyMapAdd",
      Re = "lobbyMapAddShown",
      ne = "addMapToVote"
  }
};
Object.freeze(modules);
for (const ee in modules) Object.freeze(modules[ee]);