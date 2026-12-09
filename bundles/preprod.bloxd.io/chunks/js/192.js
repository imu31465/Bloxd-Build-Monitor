export const id = 192;
export const ids = [192];
export const modules = {
  37449: (tt, pt, ht) => {
    ht.d(pt, {
      b: () => mt
    });
    var Lt = ht(1330),
      Rt = ht.n(Lt),
      At = ht(1797),
      bt = ht(1790),
      Ut = ht(2521),
      Gt = ht(2353),
      et = ht(1504);

    function kt(tt) {
      return Array.isArray(tt) ? tt.map((tt => "object" === typeof tt && "style" in tt && tt.style ? {
        ...tt,
        style: {
          ...tt.style,
          colour: void 0,
          color: void 0
        }
      } : tt)) : tt
    }

    function mt(tt) {
      var pt, ht;
      let {
        title: Lt,
        buttonText: mt,
        onClick: Tt,
        analyticsClick: Ot,
        touchPressOn: rt,
        compact: ft = !1
      } = tt;
      return (0, et.jsxs)("div", {
        className: Rt()("ShopHyperOffer", {
          Compact: ft
        }),
        "data-pad-focusable": !0,
        ...(0, At.getAnalyticsClickAttributes)(Ot),
        ...rt ? (0, bt.g)(Tt, rt) : {
          onClick: Tt
        },
        children: [(0, et.jsx)(Ut.d, {
          className: "ShopHyperOfferLogo"
        }), (0, et.jsx)("div", {
          className: "ShopHyperOfferTitle",
          children: (0, et.jsx)(Gt.c, {
            text: null !== (pt = kt(Lt)) && void 0 !== pt ? pt : ""
          })
        }), !ft && void 0 !== mt && (0, et.jsx)("div", {
          className: "ShopHyperOfferButton",
          children: (0, et.jsx)(Gt.c, {
            text: null !== (ht = kt(mt)) && void 0 !== ht ? ht : ""
          })
        })]
      })
    }
  },
  11473: (tt, pt, ht) => {
    ht.d(pt, {
      d: () => Gt
    });
    var Lt = ht(22),
      Rt = ht(2689),
      At = ht(1631),
      bt = ht(1702),
      Ut = ht(6070);
    const Gt = async () => {
      if ((0, bt.j)()) {
        if (!0 !== await At.NotificationProvider.showPromptPopup({
            title: "controller:menusLeaveGameTitle",
            confirmText: "controller:menusLeaveGameLeave",
            cancelText: "controller:menusLeaveGameStay",
            destructive: !0
          }).getResult() || "inGame" !== Lt.b.get("gameState")) return
      }
      const tt = await (0, Ut.e)();
      "stay" !== tt && "inGame" === Lt.b.get("gameState") && ("save" === tt && (0, Ut.h)(), (0, Rt.f)())
    }
  },
  43669: (tt, pt, ht) => {
    ht.d(pt, {
      e: () => Rt
    });
    const Lt = 1e3;

    function Rt(tt, pt) {
      const ht = performance.now() + tt;
      return 0 !== pt && Math.abs(ht - pt) < Lt ? pt : ht
    }
  },
  43665: (tt, pt, ht) => {
    ht.d(pt, {
      c: () => At,
      g: () => bt
    });
    var Lt = ht(26),
      Rt = ht(1706);
    class At {
      constructor(tt, pt) {
        this.sliceEvent = tt, this.slices = pt, this.seq = 0
      }
      get(tt) {
        return this.slices[tt]
      }
      set(tt, pt) {
        this.slices[tt] = pt, Lt.m.bm(this.sliceEvent(tt), pt, !0)
      }
      entry(tt) {
        return {
          seq: ++this.seq,
          at: performance.now(),
          wire: tt
        }
      }
    }

    function bt(tt, pt) {
      return (0, Rt.c)(tt.sliceEvent(pt), (() => tt.get(pt)))
    }
  },
  43632: (tt, pt, ht) => {
    ht.r(pt), ht.d(pt, {
      default: () => Hp
    });
    var Lt = ht(64);
    const Rt = "bedwarsLobby";
    var At = ht(3981),
      bt = ht(42245),
      Ut = ht(43637),
      Gt = ht(1330),
      et = ht.n(Gt),
      kt = ht(424),
      mt = ht(417),
      Tt = ht(702),
      Ot = ht(22),
      rt = ht(11473),
      ft = ht(2444),
      Kt = ht(1679),
      it = ht(2353),
      qt = ht(1762),
      ot = ht(1418),
      It = ht(43650),
      Qt = ht(43656),
      Yt = ht(2509),
      Bt = ht(40803),
      Dt = ht(43665),
      Mt = ht(37485),
      Ct = ht(1504);
    const jt = "bedwarsOverlays:",
      lt = {
        void: `${jt}diedVoid`,
        fall: `${jt}diedFall`,
        mob: `${jt}diedMob`,
        other: "respawnPage:youDied"
      };

    function Xt(tt, pt) {
      return tt(lt["player" === pt ? "other" : pt])
    }

    function st(tt, pt) {
      const [, ht, Lt, Rt, At] = pt;
      return "spectated" === ht ? "" === Rt ? tt(`${jt}matchOver`) : tt(`${jt}teamWins`, {
        team: (0, Mt.j)(tt, Rt)
      }) : "win" === ht ? tt(`${jt}victory`) : 0 === Lt || At.length <= 2 ? tt(`${jt}defeat`) : tt(`${jt}placeTitle`, {
        place: String(Lt)
      })
    }

    function dt(tt) {
      var pt;
      const ht = null === (pt = (0, Dt.g)(tt, "hud").wire) || void 0 === pt ? void 0 : pt[0],
        {
          wire: Lt,
          lobbyAt: Rt
        } = (0, Dt.g)(tt, "roundEnd"),
        At = (0, Bt.l)(Rt) > 0;
      return "ended" === ht && "roundEnd" === Lt[0] && "spectated" !== Lt[1] && At ? Lt : null
    }

    function Wt(tt) {
      let {
        result: pt
      } = tt;
      const {
        t: ht
      } = (0, ot.A)(), Lt = pt[3];
      return (0, Ct.jsxs)("div", {
        className: et()("BedwarsResultHeading", {
          Won: "win" === pt[1]
        }),
        children: [(0, Ct.jsx)("div", {
          className: "BedwarsResultHeadingTitle FullyFancyText",
          children: st(ht, pt)
        }), "" !== Lt && (0, Ct.jsx)("div", {
          className: "BedwarsResultHeadingWinner SmallTextBold",
          style: (0, Mt.k)(Lt),
          children: ht(`${jt}teamWins`, {
            team: (0, Mt.j)(ht, Lt)
          })
        })]
      })
    }

    function ut(tt) {
      let {
        team: pt,
        gone: ht = !1
      } = tt;
      return (0, Ct.jsx)("span", {
        className: et()("BedwarsBedIcon", {
          Gone: ht
        }),
        children: (0, Ct.jsx)(Yt.e, {
          itemName: (0, Mt.h)(pt),
          amount: 0
        })
      })
    }

    function Pt(tt) {
      var pt;
      let {
        store: ht,
        variation: Lt
      } = tt;
      const {
        t: Rt
      } = (0, ot.A)(), bt = (0, Dt.g)(ht, "leaderboard"), Ut = (0, Dt.g)(ht, "spectators"), Gt = (0, Qt.k)(), [, mt = "", Tt = "", ft = "", , it = []] = null !== (pt = (0, Dt.g)(ht, "hud").wire) && void 0 !== pt ? pt : [], Yt = it.filter((tt => tt[3] > 0)), Bt = (0, Mt.y)(Yt, ft);
      return (0, Ct.jsx)(It.k, {
        titleId: "bedwarsBoardTitle",
        title: Rt(`${jt}mode_${null!==Lt&&void 0!==Lt?Lt:"4v4v4v4"}`),
        className: et()("BedwarsBoard", {
          BedwarsBoardCols3: Ft(it.length)
        }),
        leading: (0, Ct.jsxs)(qt.J, {
          className: "BedwarsBoardLeave",
          onClick: () => {
            (0, rt.d)()
          },
          children: [(0, Ct.jsx)(Kt.e, {
            name: "arrow-left"
          }), " ", Rt(`${jt}leave`)]
        }),
        meta: (0, Ct.jsxs)(Ct.Fragment, {
          children: [mt && (0, Ct.jsx)("span", {
            children: mt
          }), Tt && (0, Ct.jsx)("span", {
            className: "BedwarsBoardMutation",
            children: Tt
          })]
        }),
        footer: (0, Ct.jsxs)(Ct.Fragment, {
          children: [(0, Ct.jsx)("span", {
            className: "BedwarsBoardWatching",
            children: Ut.length > 0 && (0, Ct.jsxs)(Ct.Fragment, {
              children: [(0, Ct.jsx)(Kt.e, {
                name: "eye"
              }), " ", Rt(`${jt}watching`, {
                count: Ut.length
              }), " ", (0, Ct.jsx)("span", {
                className: "BedwarsBoardWatchingNames",
                children: Ut.map(Gt).join(", ")
              })]
            })
          }), (0, Ct.jsx)(qt.e, {
            onClick: () => {
              (0, At.i)(), Ot.b.set({
                openEverythingMenuName: kt.q.LOBBY_LEADERBOARD
              })
            },
            children: Rt(`${jt}lobbyAndPlayers`)
          })]
        }),
        children: Bt.map((tt => (0, Ct.jsx)(gt, {
          team: tt,
          mine: tt[0] === ft,
          rows: bt.filter((pt => pt[2] === tt[0]))
        }, tt[0])))
      })
    }

    function gt(tt) {
      let {
        team: [pt, ht, Lt, , Rt],
        mine: At,
        rows: bt
      } = tt;
      const {
        t: Ut
      } = (0, ot.A)(), Gt = (0, Qt.k)(), kt = (0, Qt.e)(), mt = (0, ft.i)("lobbyLeaderboardRows"), Tt = (0, ft.i)("players"), Ot = [{
        key: "name",
        header: (0, Ct.jsxs)("span", {
          className: "MatchBoardTeam",
          children: [(0, Ct.jsxs)("span", {
            className: "BedwarsBoardTeamName",
            children: [(0, Ct.jsx)(ut, {
              team: pt,
              gone: "gone" === ht
            }), (0, Mt.j)(Ut, pt), At && (0, Ct.jsxs)("span", {
              className: "MatchBoardYou",
              children: [" \xb7 ", Ut(`${jt}you`)]
            })]
          }), (0, Ct.jsxs)("span", {
            className: "BedwarsBoardBed",
            children: ["gone" !== ht && (0, Ct.jsxs)(Ct.Fragment, {
              children: [(0, Ct.jsx)(Kt.e, {
                name: "check"
              }), " ", Ut(`${jt}bed`)]
            }), "gone" === ht && !Rt && Ut(`${jt}alive`, {
              players: String(Lt)
            }), "gone" === ht && Rt && Ut(`${jt}out`)]
          })]
        })
      }, {
        key: "kills",
        header: (0, Ct.jsx)("abbr", {
          title: Ut(`${jt}kills`),
          children: Ut(`${jt}killsShort`)
        })
      }, {
        key: "finalKills",
        header: (0, Ct.jsx)("abbr", {
          title: Ut(`${jt}finalKills`),
          children: Ut(`${jt}finalKillsShort`)
        })
      }, {
        key: "beds",
        header: (0, Ct.jsx)("abbr", {
          title: Ut(`${jt}bedsBroken`),
          children: Ut(`${jt}bedsShort`)
        })
      }];
      return (0, Ct.jsx)(It.g, {
        className: et()("BedwarsBoardCard", {
          Mine: At
        }),
        columns: Ot,
        teamStyle: (0, Mt.k)(pt),
        rows: bt,
        getRowKey: tt => tt[0],
        renderRow: tt => {
          let [pt, ht, , Lt, Rt, At, bt] = tt;
          return (0, Ct.jsx)(It.e, {
            playerId: pt,
            name: nt(Tt.byId[pt], Gt(ht)),
            mine: pt === kt,
            dead: "alive" !== bt,
            note: vt(mt[pt]),
            values: [Lt, Rt, At]
          })
        }
      })
    }

    function Ft(tt) {
      return 3 === tt || 5 === tt || 6 === tt
    }

    function nt(tt, pt) {
      var ht;
      if ((null === tt || void 0 === tt ? void 0 : tt.name) !== pt) return pt;
      const Lt = null === (ht = tt.cosmetics) || void 0 === ht ? void 0 : ht.nameColour;
      return (0, Ct.jsx)(it.c, {
        text: (0, mt.x)(tt.ranks, pt, Lt === Tt.e ? void 0 : Lt)
      })
    }

    function vt(tt) {
      var pt, ht;
      const Lt = null === tt || void 0 === tt || null === (pt = tt.values) || void 0 === pt ? void 0 : pt.rank,
        Rt = null === tt || void 0 === tt || null === (ht = tt.values) || void 0 === ht ? void 0 : ht.mmrDisplay;
      return void 0 === Lt || void 0 === Rt ? null : (0, Ct.jsxs)(Ct.Fragment, {
        children: [(0, Ct.jsx)(it.c, {
          text: Lt
        }), " \xb7 ", (0, Ct.jsx)(it.c, {
          text: Rt
        })]
      })
    }
    var Zt = ht(43669);
    const yt = ["bedDestroyed", "teamEliminated", "upgrade", "alarm", "death"];

    function Nt(tt) {
      return `bedwars:${tt}`
    }
    class wt extends Dt.c {
      constructor() {
        super(Nt, {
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
      dm(tt, pt) {
        switch (tt) {
          case "bedwarsHud":
            return this.receiveHud(pt), !0;
          case Rt: {
            const tt = pt;
            return this.set("lobby", {
              wire: tt,
              startsAt: "lobby" === tt[0] ? (0, Zt.e)(tt[2], this.get("lobby").startsAt) : 0
            }), !0
          }
          case "bedwarsRoundEnd": {
            const tt = pt;
            return this.set("roundEnd", {
              wire: tt,
              lobbyAt: "roundEnd" === tt[0] ? performance.now() + tt[9] : 0
            }), !0
          }
          case "bedwarsLeaderboard": {
            const [tt, ht] = pt;
            return this.set("leaderboard", tt), this.set("spectators", ht), !0
          }
          case "bedwarsEvent":
            return this.receiveEvent(pt), !0;
          default:
            return !1
        }
      }
      receiveHud(tt) {
        var pt;
        const ht = this.get("hud"),
          Lt = (null === (pt = ht.wire) || void 0 === pt ? void 0 : pt[0]) === tt[0];
        if (ht.wire && !Lt && "lobby" === tt[0]) {
          for (const tt of yt) this.set(tt, null);
          this.set("eliminations", [])
        }
        const Rt = new Map(Lt && ht.wire ? ht.wire[6].map(((tt, pt) => {
            let [Lt] = tt;
            return [Lt, ht.scheduleAt[pt]]
          })) : []),
          [At, bt] = tt[7];
        this.set("hud", {
          wire: tt,
          scheduleAt: tt[6].map((tt => {
            var pt;
            let [ht, Lt] = tt;
            return (0, Zt.e)(Lt, null !== (pt = Rt.get(ht)) && void 0 !== pt ? pt : 0)
          })),
          shrinkAt: "scheduled" === At ? (0, Zt.e)(bt, ht.shrinkAt) : 0
        })
      }
      receiveEvent(tt) {
        switch (tt[0]) {
          case "finalKill":
            this.set("finalKills", [...this.get("finalKills").slice(-11), this.entry(tt)]);
            break;
          case "bedDestroyed":
            this.set("bedDestroyed", this.entry(tt));
            break;
          case "teamEliminated": {
            const pt = this.entry(tt);
            this.set("teamEliminated", pt), this.set("eliminations", [...this.get("eliminations"), pt]);
            break
          }
          case "upgrade":
            this.set("upgrade", this.entry(tt));
            break;
          case "alarm":
            this.set("alarm", this.entry(tt));
            break;
          case "death":
            this.set("death", this.entry(tt))
        }
      }
    }
    var xt = ht(43674),
      Ht = ht(43677),
      Vt = ht(43686);

    function ct(tt) {
      let {
        store: pt,
        votes: ht
      } = tt;
      const Lt = (0, Dt.g)(pt, "lobby");
      if ("lobby" !== Lt.wire[0]) return null;
      const Rt = Lt.wire;
      return (0, Ct.jsx)(xt.e, {
        status: (0, Ct.jsx)(zt, {
          wire: Rt,
          startsAt: Lt.startsAt
        }),
        cards: Rt[7].length > 0 && (0, Ct.jsx)(Vt.c, {
          maps: Rt[7],
          myVoteWeight: Rt[8],
          mapAdd: Rt[9],
          votes: ht,
          imageDir: "bedwars",
          className: "BedwarsVoteStrip",
          mutationLabel: tt => "" === tt ? null : tt
        })
      })
    }
    const zt = (0, Lt.memo)((function(tt) {
      let {
        wire: pt,
        startsAt: ht
      } = tt;
      const [, Lt, , Rt, At, bt, Ut] = pt, {
        t: Gt
      } = (0, ot.A)();
      return (0, Ct.jsxs)(Ht.j, {
        waiting: "waiting" === Lt,
        startsAt: ht,
        children: [bt.length > 0 && (0, Ct.jsxs)("span", {
          className: "BedwarsLobbyTeams",
          children: [(0, Ct.jsx)("span", {
            className: "BedwarsLobbyPads",
            children: bt.map((tt => {
              let [pt, ht, Lt] = tt;
              return (0, Ct.jsx)(Ht.e, {
                className: "BedwarsLobbyPad",
                label: Ut === pt ? (0, Mt.j)(Gt, pt) : void 0,
                title: (0, Mt.j)(Gt, pt),
                count: ht,
                cap: Lt,
                mine: Ut === pt,
                style: (0, Mt.k)(pt)
              }, pt)
            }))
          }), (0, Ct.jsx)(Ht.m, {
            onPad: "" !== Ut
          })]
        }), 0 === bt.length && (0, Ct.jsx)(Ht.g, {
          count: Rt,
          max: At
        })]
      })
    }));
    var Et = ht(1760),
      St = ht(40585),
      Jt = ht(37614),
      tp = ht(43692),
      pp = ht(43694);

    function hp(tt) {
      let {
        moments: pt
      } = tt;
      const {
        t: ht
      } = (0, ot.A)(), {
        isTouchScreen: Lt
      } = (0, Ot.l)(["isTouchScreen"]), {
        bedLost: Rt,
        stamp: At
      } = pt;
      return (0, Ct.jsxs)(Ct.Fragment, {
        children: [null !== Rt && (0, Ct.jsx)("div", {
          className: "BedwarsBedLostEdge"
        }, Rt), null !== At && (0, Ct.jsx)(pp.b, {
          place: Lt ? "BelowCrosshair" : "OverHotbar",
          children: (0, Ct.jsxs)("div", {
            className: "BedwarsFinalKillStamp",
            children: [(0, Ct.jsxs)("b", {
              className: "SmallTextBold",
              children: [(0, Ct.jsx)(Kt.e, {
                name: "skull"
              }), ht(`${Mt.g}finalKill`)]
            }), (0, Ct.jsx)("span", {
              className: "SmallTextBold",
              children: At.victimName
            })]
          }, At.id)
        })]
      })
    }

    function Lp(tt) {
      let {
        myTeam: pt
      } = tt;
      const {
        t: ht
      } = (0, ot.A)();
      return (0, Ct.jsxs)("div", {
        className: "BedwarsBedLostBanner",
        children: [(0, Ct.jsxs)("div", {
          className: "BedwarsBedLostTitle FullyFancyText",
          children: [(0, Ct.jsx)("span", {
            className: "BedwarsBedLostItem",
            children: (0, Ct.jsx)(Yt.e, {
              itemName: (0, Mt.h)(pt),
              amount: 0
            })
          }), ht(`${Mt.g}yourBedDestroyed`)]
        }), (0, Ct.jsx)("div", {
          className: "BedwarsBedLostSub SmallTextBold",
          children: ht(`${Mt.g}noMoreRespawns`)
        })]
      })
    }

    function Rp(tt) {
      let {
        hud: pt,
        wire: ht,
        moments: Rt
      } = tt;
      const [At, bt] = (0, Lt.useState)(null), [Ut, Gt] = (0, Lt.useState)(null), {
        top: et
      } = (0, Jt.r)(Ut, At);
      (0, tp.d)(Ut, et);
      const [, , , kt, , mt, Tt, Ot] = ht, rt = "scheduled" === Ot[0] && (0 === Tt.length || pt.shrinkAt < pt.scheduleAt[0]);
      return (0, Ct.jsxs)("div", {
        ref: bt,
        className: "BedwarsTopHud",
        style: null === et ? void 0 : {
          top: et
        },
        children: [(0, Ct.jsxs)("div", {
          ref: Gt,
          className: "BedwarsTopStatus",
          children: [(0, Ct.jsx)("div", {
            className: "BedwarsTeamStrip",
            children: (0, Mt.y)(mt, kt).map((tt => (0, Ct.jsx)(Ap, {
              team: tt,
              mine: tt[0] === kt,
              flashing: Rt.flashes.has(tt[0])
            }, tt[0])))
          }), (0, Ct.jsxs)("div", {
            className: "BedwarsPhaseRow",
            children: [Tt.length > 0 && !rt && (0, Ct.jsx)(bp, {
              phase: Tt[0][0],
              endsAt: pt.scheduleAt[0]
            }), "collapsing" === Ot[0] && (0, Ct.jsx)(Up, {
              endsAt: 0
            }), rt && (0, Ct.jsx)(Up, {
              endsAt: pt.shrinkAt
            })]
          })]
        }), null !== Rt.bedLost && (0, Ct.jsx)(Lp, {
          myTeam: kt
        }, Rt.bedLost), null !== Rt.toast && (0, Ct.jsx)(Gp, {
          toast: Rt.toast
        }, Rt.toast.id)]
      })
    }

    function Ap(tt) {
      let {
        team: pt,
        mine: ht,
        flashing: Lt
      } = tt;
      const {
        t: Rt
      } = (0, ot.A)(), {
        isTouchScreen: At
      } = (0, Ot.l)(["isTouchScreen"]), [bt, Ut, Gt, kt, mt] = pt, Tt = "gone" !== Ut;
      return (0, Ct.jsxs)("div", {
        className: et()("BedwarsTeamChip", {
          Mine: ht,
          Out: mt,
          NoBed: !Tt && !mt,
          Flash: Lt
        }),
        style: (0, Mt.k)(bt),
        children: [mt && (0, Ct.jsx)(Kt.e, {
          name: "xmark",
          className: "BedwarsTeamChipX"
        }), !mt && Tt && (0, Ct.jsx)("span", {
          className: "BedwarsTeamChipBed",
          children: (0, Ct.jsx)(Yt.e, {
            itemName: (0, Mt.h)(bt),
            amount: 0
          })
        }), !mt && !Tt && (0, Ct.jsx)("span", {
          className: "BedwarsTeamChipCount",
          children: Gt
        }), !mt && kt > 1 && (0, Ct.jsx)("span", {
          className: "BedwarsTeamChipPips",
          children: Array.from({
            length: kt
          }, ((tt, pt) => (0, Ct.jsx)("i", {
            className: et()({
              On: pt < Gt
            })
          }, pt)))
        }), ht && !At && (0, Ct.jsx)("span", {
          className: "BedwarsYouTag",
          children: Rt(`${Mt.g}you`)
        })]
      })
    }

    function bp(tt) {
      let {
        phase: pt,
        endsAt: ht
      } = tt;
      const {
        t: Lt
      } = (0, ot.A)(), Rt = (0, Bt.l)(ht), At = (0, Mt.u)(pt);
      return (0, Ct.jsxs)("div", {
        className: et()("BedwarsPhaseChip SmallTextBold", {
          Red: "bedsGone" === pt,
          Pulse: Rt <= 10
        }),
        children: [null !== At && (0, Ct.jsx)("span", {
          className: "BedwarsPhaseItem",
          children: (0, Ct.jsx)(Yt.e, {
            itemName: At,
            amount: 0
          })
        }), null === At && (0, Ct.jsx)(Kt.e, {
          name: "shield-halved",
          className: "BedwarsPhaseIcon"
        }), (0, Ct.jsx)("span", {
          children: (0, Mt.i)(Lt, pt)
        }), (0, Ct.jsx)("b", {
          children: (0, Bt.e)(Rt)
        })]
      })
    }

    function Up(tt) {
      let {
        endsAt: pt
      } = tt;
      const {
        t: ht
      } = (0, ot.A)(), Lt = (0, Bt.l)(pt);
      return (0, Ct.jsxs)("div", {
        className: et()("BedwarsPhaseChip Red SmallTextBold", {
          Pulse: 0 !== pt && Lt <= 10
        }),
        children: [(0, Ct.jsx)(Kt.e, {
          name: "triangle-exclamation",
          className: "BedwarsPhaseIcon"
        }), (0, Ct.jsx)("span", {
          children: ht(0 === pt ? `${Mt.g}arenaCollapsing` : `${Mt.g}arenaCollapse`)
        }), 0 !== pt && (0, Ct.jsx)("b", {
          children: (0, Bt.e)(Lt)
        })]
      })
    }

    function Gp(tt) {
      let {
        toast: pt
      } = tt;
      const {
        accent: ht,
        iconItem: Lt,
        icon: Rt = "arrow-up",
        title: At,
        sub: bt
      } = pt, Ut = "team" in ht ? ht.team : null;
      return (0, Ct.jsxs)("div", {
        className: et()("BedwarsToast SmallTextBold", "tone" in ht ? ht.tone : "Team"),
        style: null === Ut ? void 0 : (0, Mt.k)(Ut),
        children: [null !== Lt && (0, Ct.jsx)("span", {
          className: "BedwarsToastItem",
          children: (0, Ct.jsx)(Yt.e, {
            itemName: Lt,
            amount: 0
          })
        }), null === Lt && (0, Ct.jsx)(Kt.e, {
          name: Rt,
          className: "BedwarsToastIcon"
        }), (0, Ct.jsx)("span", {
          className: "BedwarsToastTitle",
          children: At
        }), "" !== bt && (0, Ct.jsx)("span", {
          className: "BedwarsToastSub",
          children: bt
        })]
      })
    }
    var ep = ht(3941),
      kp = ht(40774),
      mp = ht(43698);
    const Tp = "BedwarsWalletAboveBars";
    let Op = 1;

    function rp() {
      const tt = (0, ep.j)("currencyAmounts");
      return tt ? (0, Ct.jsx)(kp.i, {
        placement: "statBars",
        children: (0, Ct.jsx)(fp, {
          currencies: tt
        })
      }) : null
    }

    function fp(tt) {
      let {
        currencies: pt
      } = tt;
      const [ht, Rt] = (0, Lt.useState)(null), [At, bt] = (0, Lt.useState)(null), Ut = function(tt, pt) {
        const [ht, Rt] = (0, Lt.useState)(!1);
        return (0, Lt.useLayoutEffect)((() => {
          const ht = null === tt || void 0 === tt ? void 0 : tt.closest(".BottomScreenStatBarList");
          if (!tt || !pt || !ht) return;
          const Lt = () => {
            const Lt = ht.getBoundingClientRect(),
              At = ht.querySelector(".BottomScreenStatBarWrapper"),
              bt = Lt.left + pt.getBoundingClientRect().width,
              Ut = At ? At.getBoundingClientRect().left - 8 : Lt.right;
            Rt(Ut - bt < tt.scrollWidth)
          };
          Lt();
          const At = new ResizeObserver(Lt);
          At.observe(ht), At.observe(tt), At.observe(pt);
          const bt = new MutationObserver(Lt);
          return bt.observe(ht, {
            childList: !0
          }), () => {
            At.disconnect(), bt.disconnect()
          }
        }), [tt, pt]), (0, Lt.useEffect)((() => (document.body.classList.toggle(Tp, ht), () => {
          document.body.classList.remove(Tp)
        })), [ht]), ht
      }(ht, At), Gt = function(tt) {
        const pt = (0, ft.h)("inventory", Mt.q),
          ht = (0, Lt.useRef)(!1);
        null === pt ? ht.current = !1 : !ht.current && (0, Mt.t)(tt, pt) && (ht.current = !0);
        const Rt = ht.current ? pt : null;
        return (0, Lt.useMemo)((() => (0, Mt.A)(tt, Rt)), [tt, Rt])
      }(pt), mt = function(tt) {
        var pt, ht;
        const {
          openEverythingMenuName: Rt
        } = (0, Ot.l)(["openEverythingMenuName"]), At = Rt === kt.q.SHOP, [bt, Ut] = (0, Lt.useState)([]), Gt = (0, Lt.useRef)({}), et = (0, Lt.useRef)({}), mt = (0, Lt.useRef)(0);
        (0, Lt.useEffect)((() => {
          let pt = !1;
          for (const Lt of Mt.d) {
            const Rt = tt[Lt],
              bt = Gt.current[Lt];
            var ht;
            if (Gt.current[Lt] = Rt, void 0 !== bt && Rt > bt && !At) et.current[Lt] = (null !== (ht = et.current[Lt]) && void 0 !== ht ? ht : 0) + Rt - bt, pt = !0
          }
          pt && (window.clearTimeout(mt.current), mt.current = window.setTimeout((() => {
            const tt = performance.now(),
              pt = Mt.d.flatMap((pt => {
                var ht;
                const Lt = null !== (ht = et.current[pt]) && void 0 !== ht ? ht : 0;
                return Lt > 0 ? [{
                  id: Op++,
                  currency: pt,
                  amount: Lt,
                  until: tt + 1200
                }] : []
              }));
            et.current = {}, Ut((ht => [...ht.filter((pt => {
              let {
                until: ht
              } = pt;
              return ht > tt
            })), ...pt]))
          }), 600))
        }), [tt, At]), (0, Lt.useEffect)((() => () => {
          window.clearTimeout(mt.current)
        }), []);
        const Tt = performance.now(),
          rt = bt.filter((tt => {
            let {
              until: pt
            } = tt;
            return pt > Tt
          }));
        return (0, mp.c)(null !== (pt = null === (ht = rt[0]) || void 0 === ht ? void 0 : ht.until) && void 0 !== pt ? pt : 0), rt
      }((0, Lt.useMemo)((() => (0, Mt.A)(pt, null)), [pt]));
      return (0, Ct.jsxs)(Ct.Fragment, {
        children: [(0, Ct.jsx)("span", {
          ref: bt,
          className: "BedwarsWalletReach"
        }), (0, Ct.jsx)("div", {
          ref: Rt,
          className: et()("BedwarsWallet", {
            AboveBars: Ut
          }),
          children: Mt.d.map((tt => {
            const pt = Gt[tt];
            return (0, Ct.jsxs)("div", {
              className: et()("BedwarsWalletChip", {
                Zero: 0 === pt
              }),
              children: [(0, Ct.jsx)("span", {
                className: "BedwarsWalletIcon",
                children: (0, Ct.jsx)(Yt.e, {
                  itemName: tt,
                  amount: 0
                })
              }), (0, Ct.jsx)("span", {
                className: "BedwarsWalletAmount SmallTextBold",
                children: pt
              }), mt.filter((pt => pt.currency === tt)).map((tt => (0, Ct.jsx)("span", {
                className: "BedwarsWalletFloater SmallTextBold",
                children: `+${tt.amount}`
              }, tt.id)))]
            }, tt)
          }))
        })]
      })
    }
    var Kp = ht(40850),
      ip = ht(43706);
    const qp = {
      shown: null,
      waiting: []
    };
    let op = 1;

    function Ip(tt) {
      var pt, ht;
      const {
        t: Rt
      } = (0, ot.A)(), At = (0, Qt.k)(), bt = (0, Qt.e)(), [Ut, Gt] = (0, Lt.useState)(qp), et = (0, Lt.useRef)(0), [, kt] = (0, Lt.useReducer)((tt => tt + 1), 0), [mt, Tt] = (0, Lt.useState)(new Map), [Ot, rt] = (0, Lt.useState)(null), [Kt, it] = (0, Lt.useState)(null), qt = (0, Lt.useRef)(null);
      qt.current ??= Qp(tt.get("hud"));
      const It = tt => {
        const pt = performance.now();
        Gt((ht => function(tt, pt) {
          return {
            ...tt,
            waiting: [...tt.waiting, pt].slice(-4)
          }
        }(ht, {
          ...tt,
          id: op++,
          at: pt
        })))
      };
      (0, Kp.b)((() => {
        const tt = performance.now(),
          pt = et.current <= tt;
        et.current = tt + 4e3, pt && kt()
      }));
      const Yt = tt => {
          Tt((pt => new Map(pt).set(tt, performance.now() + 1600)))
        },
        Bt = (0, Lt.useRef)(null);
      (0, ft.b)("localPlayerAliveSet", (pt => {
        var ht;
        if (!pt) return void(Bt.current ??= performance.now());
        const Lt = tt.get("death"),
          bt = Bt.current;
        if (Bt.current = null, null === bt || !Lt || !(0, ip.e)(Lt.at, bt)) return;
        const [, Ut, kt, mt, Tt, Ot, , , rt] = Lt.wire;
        if (rt || "match" !== (null === (ht = tt.get("hud").wire) || void 0 === ht ? void 0 : ht[0])) return;
        const ft = "player" === Ut && "" !== kt,
          Kt = {
            id: op++,
            at: performance.now(),
            accent: ft ? {
              team: Tt
            } : {
              tone: "Red"
            },
            iconItem: ft && "" !== Ot ? Ot : null,
            icon: "skull",
            title: ft ? Rt("respawnPage:killedBy", {
              name: At(mt)
            }) : Xt(Rt, Ut),
            sub: ft ? Ot : "" === mt ? "" : Rt(`${jt}lastHitBy`, {
              name: At(mt)
            })
          };
        et.current = 0, Gt((tt => function(tt, pt) {
          return {
            shown: {
              toast: pt,
              until: pt.at + 3e3
            },
            waiting: tt.waiting
          }
        }(tt, Kt)))
      })), (0, Et.e)(Nt("bedDestroyed"), (tt => {
        if (!tt) return;
        const [, pt, ht, , Lt, , bt] = tt.wire;
        bt ? rt({
          until: performance.now() + 2500,
          value: tt.seq
        }) : (Yt(pt), "phase" !== ht && It({
          accent: {
            team: pt
          },
          iconItem: (0, Mt.h)(pt),
          title: Rt(`${Mt.g}bedDestroyed`, {
            team: (0, Mt.j)(Rt, pt)
          }),
          sub: "" === Lt ? "" : Rt(`${Mt.g}byPlayer`, {
            name: At(Lt)
          })
        }))
      })), (0, Et.e)(Nt("teamEliminated"), (pt => {
        var ht;
        const Lt = null === (ht = tt.get("hud").wire) || void 0 === ht ? void 0 : ht[3];
        if (!pt || pt.wire[1] === Lt) return;
        const At = pt.wire[1];
        Yt(At), It({
          accent: {
            team: At
          },
          iconItem: (0, Mt.h)(At),
          title: Rt(`${Mt.g}teamEliminated`, {
            team: (0, Mt.j)(Rt, At)
          }),
          sub: ""
        })
      })), (0, Et.e)(Nt("finalKills"), (tt => {
        const pt = tt.at(-1);
        pt && pt.wire[1] === bt && it({
          until: performance.now() + 1800,
          value: {
            id: pt.seq,
            victimName: At(pt.wire[5])
          }
        })
      })), (0, Et.e)(Nt("upgrade"), (tt => {
        if (!tt) return;
        const [, pt, ht, Lt, Ut] = tt.wire;
        if (pt === bt) return;
        const Gt = (0, Mt.o)(Rt, Lt, Ut);
        It({
          accent: {
            tone: "Cyan"
          },
          iconItem: null,
          title: "" === pt ? Rt(`${Mt.g}upgradeFree`, {
            upgrade: Gt
          }) : Rt(`${Mt.g}upgradeBought`, {
            name: At(ht),
            upgrade: Gt
          }),
          sub: ""
        })
      })), (0, Et.e)(Nt("hud"), (tt => {
        var pt;
        const ht = Qp(tt),
          Lt = performance.now();
        if ("match" === (null === (pt = tt.wire) || void 0 === pt ? void 0 : pt[0]))
          for (const [bt, Ut] of null !== (At = qt.current) && void 0 !== At ? At : []) {
            var At;
            !ht.has(bt) && Ut <= Lt + 2e3 && It({
              accent: {
                tone: "bedsGone" === bt ? "Red" : "Cyan"
              },
              iconItem: (0, Mt.u)(bt),
              title: (0, Mt.i)(Rt, bt),
              sub: Rt(`${Mt.g}phaseReached_${bt}`)
            })
          }
        qt.current = ht
      }));
      const Dt = performance.now(),
        Ct = et.current > Dt,
        {
          shown: lt
        } = Ut,
        st = null !== lt && lt.until > Dt;
      (0, Lt.useEffect)((() => {
        const tt = performance.now();
        Gt((pt => function(tt, pt, ht) {
          const {
            shown: Lt,
            waiting: Rt
          } = tt, At = null !== Lt && Lt.until > pt;
          if (ht > pt) return At ? {
            shown: null,
            waiting: Rt.length < 4 ? [Lt.toast, ...Rt] : Rt
          } : tt;
          if (At) return tt;
          const bt = Rt.filter((tt => {
            let {
              at: Lt
            } = tt;
            return pt - Math.max(Lt, ht) < 15e3
          }));
          if (0 === bt.length) return null === Lt && 0 === Rt.length ? tt : qp;
          const [Ut, ...Gt] = bt;
          return {
            shown: {
              toast: Ut,
              until: pt + (Gt.length > 0 ? 2e3 : 3e3)
            },
            waiting: Gt
          }
        }(pt, tt, et.current)))
      }), [Ut, st, Ct]);
      const dt = new Map([...mt].filter((tt => {
          let [, pt] = tt;
          return pt > Dt
        }))),
        Wt = [st ? lt.until : 0, ...dt.values(), null !== (pt = null === Ot || void 0 === Ot ? void 0 : Ot.until) && void 0 !== pt ? pt : 0, null !== (ht = null === Kt || void 0 === Kt ? void 0 : Kt.until) && void 0 !== ht ? ht : 0, Ct && Ut.waiting.length > 0 ? et.current : 0].filter((tt => tt > Dt));
      return (0, mp.c)(Wt.length > 0 ? Math.min(...Wt) : 0), {
        toast: st ? lt.toast : null,
        flashes: dt,
        bedLost: Ot && Ot.until > Dt ? Ot.value : null,
        stamp: Kt && Kt.until > Dt ? Kt.value : null
      }
    }

    function Qp(tt) {
      var pt, ht;
      return new Map((null !== (pt = null === (ht = tt.wire) || void 0 === ht ? void 0 : ht[6]) && void 0 !== pt ? pt : []).map(((pt, ht) => {
        let [Lt] = pt;
        return [Lt, tt.scheduleAt[ht]]
      })))
    }

    function Yp(tt) {
      let {
        store: pt
      } = tt;
      const ht = (0, Dt.g)(pt, "hud"),
        Rt = (0, Qt.g)(),
        At = Ip(pt),
        {
          t: bt
        } = (0, ot.A)();
      ! function(tt, pt) {
        (0, Lt.useEffect)((() => (0, St.r)({
          mark: (ht, Lt) => function(tt, pt, ht, Lt) {
            const Rt = null === pt.victim.id ? (0, Mt.v)(pt.withItem) : null;
            if (null !== Rt) return {
              tag: null,
              className: "BedwarsBedRow",
              victimName: Lt(`${Mt.g}bedRow`, {
                team: (0, Mt.j)(Lt, Rt)
              })
            };
            const At = pt.killer.id !== pt.victim.id && tt.get("leaderboard").some((tt => {
              let [ht] = tt;
              return ht === pt.killer.id
            }));
            return tt.get("finalKills").some((tt => {
              let {
                at: Lt,
                wire: Rt
              } = tt;
              return Rt[4] === pt.victim.id && (!At || Rt[1] === pt.killer.id) && Math.abs(Lt - ht) < 1e3
            })) ? {
              tag: Lt(`${Mt.g}finalTag`),
              className: null,
              victimName: null
            } : null
          }(tt, ht, Lt, pt)
        })), [tt, pt]), (0, Et.e)(Nt("finalKills"), St.k)
      }(pt, bt);
      const Ut = ht.wire;
      if (!Ut || "match" !== Ut[0] || Rt) return null;
      const Gt = Ut[4];
      return (0, Ct.jsxs)("div", {
        className: "BedwarsHud",
        children: [(0, Ct.jsx)(Rp, {
          hud: ht,
          wire: Ut,
          moments: At
        }), !Gt && (0, Ct.jsxs)(Ct.Fragment, {
          children: [(0, Ct.jsx)(rp, {}), (0, Ct.jsx)(hp, {
            moments: At
          })]
        })]
      })
    }
    var Bp = ht(43714),
      Dp = ht(37611),
      Mp = ht(43723);

    function Cp(tt) {
      var pt;
      let {
        store: ht,
        state: Lt
      } = tt;
      const {
        t: Rt
      } = (0, ot.A)(), At = (0, Qt.k)(), bt = (0, ip.g)((0, Dt.g)(ht, "death"), Lt.alive), Ut = (0, Dt.g)(ht, "hud").wire, Gt = dt(ht);
      (0, Dp.d)(Lt.showing);
      const [, kt = "other", mt = "", Tt = "", Ot = "", rt = "", ft = []] = null !== bt && void 0 !== bt ? bt : [], Kt = "player" === kt && "" !== mt, it = null === Ut || void 0 === Ut || null === (pt = Ut[5].find((tt => {
        let [pt] = tt;
        return pt === Ut[3]
      }))) || void 0 === pt ? void 0 : pt[1], qt = Kt && (0, Ct.jsxs)(Ct.Fragment, {
        children: [rt && (0, Ct.jsxs)(Ct.Fragment, {
          children: [(0, Ct.jsx)("span", {
            className: "BedwarsDeathItem",
            children: (0, Ct.jsx)(Yt.e, {
              itemName: rt,
              amount: 0
            })
          }), (0, Ct.jsx)("span", {
            children: rt
          }), (0, Ct.jsx)("span", {
            children: "\xb7"
          })]
        }), (0, Ct.jsx)(ut, {
          team: Ot
        }), (0, Ct.jsx)("span", {
          children: (0, Mt.j)(Rt, Ot)
        })]
      }), It = !Kt && "" !== Tt && Rt(`${jt}lastHitBy`, {
        name: At(Tt)
      });
      return (0, Ct.jsxs)("div", {
        className: "BedwarsDeathCard MatchDeathCard",
        style: Kt ? (0, Mt.k)(Ot) : void 0,
        children: [Gt && (0, Ct.jsx)("div", {
          className: "BedwarsDeathResult",
          children: (0, Ct.jsx)(Wt, {
            result: Gt
          })
        }), (0, Ct.jsx)(Mp.d, {
          killerId: Kt ? mt : null,
          eyebrow: Kt && Rt(`${jt}killedBy`),
          title: Kt ? At(Tt) : Xt(Rt, kt),
          detail: qt || It,
          state: Lt
        }), (0, Ct.jsxs)("div", {
          className: "BedwarsDeathLife",
          children: [Ut && it && (0, Ct.jsxs)("span", {
            className: et()("BedwarsDeathChip SmallTextBold", "gone" === it ? "Bad" : "Good"),
            children: [(0, Ct.jsx)(ut, {
              team: Ut[3],
              gone: "gone" === it
            }), Rt("gone" === it ? `${jt}bedGoneLastLife` : `${jt}bedSafe`)]
          }), bt && ft.map((tt => (0, Ct.jsx)(jp, {
            loss: tt
          }, tt[0]))), bt && 0 === ft.length && (0, Ct.jsx)("span", {
            className: "BedwarsDeathChip SmallTextBold Dim",
            children: Rt(`${jt}nothingLost`)
          })]
        }), (0, Ct.jsx)("div", {
          className: "BedwarsDeathStatus FullyFancyText",
          children: Lt.status
        })]
      })
    }

    function jp(tt) {
      let {
        loss: [pt, ht, Lt]
      } = tt;
      const {
        t: Rt
      } = (0, ot.A)();
      return (0, Ct.jsxs)("span", {
        className: "BedwarsDeathChip SmallTextBold",
        children: ["" !== Lt && (0, Ct.jsx)("span", {
          className: "BedwarsDeathItem",
          children: (0, Ct.jsx)(Yt.e, {
            itemName: `${Lt} ${pt}`,
            amount: 0
          })
        }), Rt(`${jt}tool_${pt}`), ": ", (0, Ct.jsx)("s", {
          children: ht
        }), "" !== Lt && ` \u2192 ${Lt}`]
      })
    }

    function lp(tt) {
      var pt;
      let {
        store: ht,
        actions: Lt,
        showing: Rt
      } = tt;
      const {
        t: At
      } = (0, ot.A)(), bt = (0, Dt.g)(ht, "hud").wire, Ut = (0, Dt.g)(ht, "eliminations"), Gt = (0, Dt.g)(ht, "leaderboard"), et = dt(ht), kt = (0, Qt.e)(), mt = null !== bt && (null !== et || "match" === bt[0] && bt[4]) && "" !== bt[3];
      if ((0, Dp.d)(Rt && mt), !bt || !mt) return (0, Ct.jsx)(Ct.Fragment, {
        children: Lt
      });
      const Tt = bt[3],
        Ot = null === (pt = Ut.find((tt => tt.wire[1] === Tt))) || void 0 === pt ? void 0 : pt.wire,
        rt = Gt.find((tt => tt[0] === kt));
      return (0, Ct.jsxs)("div", {
        className: "BedwarsEliminated",
        children: [(0, Ct.jsxs)("div", {
          className: "BedwarsEliminatedCard",
          children: [et && (0, Ct.jsx)(Wt, {
            result: et
          }), !et && (0, Ct.jsxs)(Ct.Fragment, {
            children: [(0, Ct.jsxs)("div", {
              className: "BedwarsEliminatedTitle FullyFancyText",
              children: [(0, Ct.jsx)(Kt.e, {
                name: "skull"
              }), At(`${jt}eliminated`)]
            }), (0, Ct.jsxs)("div", {
              className: "BedwarsEliminatedPlace FullyFancyText",
              children: [Ot && (0, Ct.jsxs)(Ct.Fragment, {
                children: ["#", Ot[2], " ", (0, Ct.jsx)("span", {
                  children: At(`${jt}ofTeams`, {
                    teams: String(Ot[3])
                  })
                })]
              }), !Ot && (0, Ct.jsx)("span", {
                children: At(`${jt}teamPlaysOn`)
              })]
            })]
          }), rt && (0, Ct.jsxs)("div", {
            className: "BedwarsEliminatedStats",
            children: [(0, Ct.jsx)(Qt.d, {
              value: String(rt[4]),
              label: At(`${jt}finalKills`)
            }), (0, Ct.jsx)(Qt.d, {
              value: String(rt[5]),
              label: At(`${jt}bedsBroken`)
            }), (0, Ct.jsx)(Qt.d, {
              value: String(rt[3]),
              label: At(`${jt}kills`)
            })]
          })]
        }), (0, Ct.jsx)("div", {
          className: "BedwarsEliminatedActions",
          children: Lt
        })]
      })
    }
    var Xp = ht(2689),
      sp = ht(37552),
      dp = ht(6049),
      Wp = ht(40782),
      Pp = ht(37430),
      gp = ht(6434),
      Fp = ht(43727);

    function np(tt) {
      var pt;
      let {
        store: ht
      } = tt;
      const Rt = (0, Dt.g)(ht, "roundEnd"),
        [At, , , bt = ""] = null !== (pt = (0, Dt.g)(ht, "hud").wire) && void 0 !== pt ? pt : [],
        Ut = (0, ft.i)("localPlayerAlive"),
        Gt = (0, Bt.l)(Rt.lobbyAt),
        et = (0, Qt.g)(),
        [kt, mt] = (0, Lt.useState)(0),
        {
          isUiHidden: Tt
        } = (0, Ot.l)(["isUiHidden"]),
        rt = !1 === (0, dp.h)(),
        Kt = "roundEnd" === Rt.wire[0] && "ended" === At && Ut && Gt > 0 && !et && kt !== Rt.lobbyAt && !Tt && rt;
      return (0, Dp.n)(Kt), (0, Ct.jsx)(Pp.c, {
        showing: Kt,
        globallyUniqueKey: "BedwarsResults",
        children: "roundEnd" === Rt.wire[0] && (0, Ct.jsx)(vp, {
          wire: Rt.wire,
          myTeam: bt,
          secondsLeft: Gt,
          close: () => {
            mt(Rt.lobbyAt)
          }
        })
      })
    }

    function vp(tt) {
      let {
        wire: pt,
        myTeam: ht,
        secondsLeft: Rt,
        close: At
      } = tt;
      const {
        t: bt
      } = (0, ot.A)(), Ut = (0, Wp.b)(), Gt = (0, sp.m)(), [kt] = (0, Lt.useState)((() => performance.now())), mt = (0, Dp.k)(kt), [, Tt, , Ot, rt, ft, it, It, Yt, Bt] = pt;
      return (0, Ct.jsx)(gp.b, {
        close: At,
        togglePointerLock: !1,
        closeOnPressBackground: !1,
        className: "BedwarsResultsScreen MatchResultsScreen",
        children: (0, Ct.jsxs)("section", {
          className: et()("BedwarsResults", "win" === Tt ? "Won" : "Lost"),
          role: "dialog",
          "aria-modal": "true",
          "aria-labelledby": "bedwarsResultsTitle",
          children: [(0, Ct.jsxs)("header", {
            id: "bedwarsResultsTitle",
            className: "BedwarsResultsTop",
            children: [(0, Ct.jsx)(Qt.c, {
              children: st(bt, pt)
            }), "spectated" !== Tt && "" !== Ot && (0, Ct.jsx)("div", {
              className: "BedwarsResultsWhy SmallTextBold",
              style: (0, Mt.k)(Ot),
              children: bt(`${jt}teamWins`, {
                team: (0, Mt.j)(bt, Ot)
              })
            })]
          }), (0, Ct.jsxs)("div", {
            className: "BedwarsResultsMid",
            children: [ft && (0, Ct.jsx)(Zp, {
              mvp: ft
            }), "spectated" !== Tt && (0, Ct.jsxs)("div", {
              className: "BedwarsResultsYou",
              children: [(0, Ct.jsx)(Qt.d, {
                value: String(It),
                label: bt(`${jt}finalKills`)
              }), (0, Ct.jsx)(Qt.d, {
                value: String(Yt),
                label: bt(`${jt}bedsBroken`)
              }), (0, Ct.jsx)(Qt.d, {
                value: String(it),
                label: bt(`${jt}kills`)
              })]
            }), rt.length > 0 && (0, Ct.jsx)("ol", {
              className: "BedwarsResultsPlaces",
              children: rt.map((tt => (0, Ct.jsx)(yp, {
                entry: tt,
                mine: tt[0] === ht && "spectated" !== Tt
              }, tt[0])))
            })]
          }), (0, Ct.jsxs)("div", {
            className: "BedwarsResultsActions",
            children: [(0, Ct.jsxs)(qt.J, {
              onClick: Xp.f,
              disabled: !mt,
              touchPressOn: "pointerup",
              children: [(0, Ct.jsx)(Kt.e, {
                name: "door-open"
              }), " ", bt(`${jt}leave`)]
            }), (0, Ct.jsx)(qt.e, {
              onClick: At,
              disabled: !mt,
              touchPressOn: "pointerup",
              children: bt("sessionBasedGame:stayInLobby")
            }), (0, Ct.jsxs)(qt.m, {
              className: "BedwarsResultsPlayAgain",
              onClick: Ut,
              disabled: !mt,
              padDefaultFocus: !0,
              touchPressOn: "pointerup",
              children: [(0, Ct.jsx)(Fp.b, {
                secondsLeft: Rt,
                totalSeconds: Math.round(Bt / 1e3),
                done: !1
              }), bt("respawnPage:playAgain")]
            })]
          }), null !== Gt && (0, Ct.jsx)(sp.i, {
            offer: Gt
          })]
        })
      })
    }

    function Zp(tt) {
      let {
        mvp: [pt, ht, Lt, , , Rt, At]
      } = tt;
      const {
        t: bt
      } = (0, ot.A)(), Ut = (0, Qt.k)();
      return (0, Ct.jsxs)("div", {
        className: "BedwarsResultsMvp",
        style: (0, Mt.k)(Lt),
        children: [(0, Ct.jsx)("span", {
          className: "BedwarsResultsCrown",
          children: (0, Ct.jsx)(Kt.e, {
            name: "crown"
          })
        }), (0, Ct.jsx)("div", {
          className: "BedwarsResultsMvpHead",
          children: (0, Ct.jsx)(Qt.b, {
            playerId: pt
          })
        }), (0, Ct.jsx)("div", {
          className: "BedwarsResultsMvpLabel SmallTextBold",
          children: bt(`${jt}mvp`)
        }), (0, Ct.jsx)("div", {
          className: "BedwarsResultsMvpName SmallTextBold",
          children: Ut(ht)
        }), (0, Ct.jsx)("div", {
          className: "BedwarsResultsMvpStats SmallTextBold",
          children: bt(`${jt}mvpStats`, {
            finalKills: String(Rt),
            beds: String(At)
          })
        })]
      })
    }

    function yp(tt) {
      let {
        entry: [pt, ht],
        mine: Lt
      } = tt;
      const {
        t: Rt
      } = (0, ot.A)();
      return (0, Ct.jsxs)("li", {
        className: et()("BedwarsResultsPlace SmallTextBold", {
          Mine: Lt
        }),
        style: (0, Mt.k)(pt),
        children: [(0, Ct.jsxs)("span", {
          className: "BedwarsResultsPlaceNumber",
          children: ["#", ht]
        }), (0, Ct.jsx)(ut, {
          team: pt
        }), (0, Ct.jsx)("span", {
          className: "BedwarsResultsPlaceTeam",
          children: (0, Mt.j)(Rt, pt)
        })]
      })
    }

    function Np(tt) {
      var pt, ht;
      let {
        store: Rt
      } = tt;
      const bt = "lobby" !== (null !== (pt = null === (ht = (0, Dt.g)(Rt, "hud").wire) || void 0 === ht ? void 0 : ht[0]) && void 0 !== pt ? pt : "lobby");
      return (0, Bp.e)(bt), (0, Lt.useEffect)((() => {
        const tt = (0, At.I)((tt => (0, Ct.jsx)(Cp, {
            store: Rt,
            state: tt
          })), {
            closesOnRespawn: !0
          }),
          pt = (0, At.z)(((tt, pt) => (0, Ct.jsx)(lp, {
            store: Rt,
            actions: tt,
            showing: pt
          })));
        return () => {
          tt(), pt()
        }
      }), [Rt]), (0, Ct.jsx)(np, {
        store: Rt
      })
    }

    function wp(tt) {
      return (0, Ct.jsxs)(Ct.Fragment, {
        children: [(0, Ct.jsx)(Yp, {
          ...tt
        }), (0, Ct.jsx)(Np, {
          ...tt
        }), (0, Ct.jsx)(ct, {
          ...tt
        })]
      })
    }
    const xp = "BedwarsUi",
      Hp = function(tt, pt, ht) {
        let Gt;
        const et = new wt;
        let kt = null,
          mt = null;
        return {
          plugins: {
            placeAgainstBeds: (0, bt.d)()
          },
          onCreate: tt => {
            Gt = tt, document.body.classList.add(xp), mt = (0, Ut.h)(Gt), kt = (0, At.L)((0, Lt.createElement)(wp, {
              store: et,
              votes: mt
            }), {
              content: (0, Lt.createElement)(Pt, {
                store: et,
                variation: ht
              })
            })
          },
          onClose: () => {
            var tt, pt;
            document.body.classList.remove(xp), null === (tt = kt) || void 0 === tt || tt(), kt = null, null === (pt = mt) || void 0 === pt || pt.dispose(), mt = null
          },
          onReceivedMessageFromServer: (tt, pt) => {
            if (et.dm(tt, pt), tt === Rt) {
              var ht;
              const tt = et.get("lobby").wire;
              null === (ht = mt) || void 0 === ht || ht.onCards("lobby" === tt[0] ? tt[7] : [])
            }
          },
          onPlayerAltAction: (tt, pt, ht, Lt, Rt, At) => {
            ((tt, pt) => {
              if (!pt || "Mesh" !== Gt.getEntityType(pt)) return;
              const ht = Gt.getEntityName(pt);
              "Upgrades" === ht ? Gt.openShop(tt, !1, "Upgrades") : "Items" === ht && Gt.openShop(tt, !1, "Recommended")
            })(tt, At)
          }
        }
      }
  },
  37485: (tt, pt, ht) => {
    ht.d(pt, {
      A: () => it,
      d: () => At,
      g: () => Rt,
      h: () => Ut,
      i: () => mt,
      j: () => et,
      k: () => bt,
      o: () => rt,
      q: () => ft,
      t: () => qt,
      u: () => Tt,
      v: () => Gt,
      y: () => kt
    });
    var Lt = ht(432);
    const Rt = "bedwarsHud:",
      At = ["Coal", "Iron Bar", "Diamond", "Moonstone"];

    function bt(tt) {
      if ("" !== tt) return {
        "--team": (0, Lt.Z)(tt),
        "--teamText": (0, Lt._)(tt)
      }
    }

    function Ut(tt) {
      return `${(0,Lt.X)(tt)} Bed`
    }

    function Gt(tt) {
      const pt = /^_?(\w+) Bed$/.exec(tt);
      return pt ? (0, Lt.O)(pt[1]) : null
    }

    function et(tt, pt) {
      return tt(`${Rt}team_${pt}`)
    }

    function kt(tt, pt) {
      return [...tt.filter((tt => {
        let [ht] = tt;
        return ht === pt
      })), ...tt.filter((tt => {
        let [ht] = tt;
        return ht !== pt
      }))]
    }

    function mt(tt, pt) {
      return tt(`${Rt}phase_${pt}`)
    }

    function Tt(tt) {
      switch (tt) {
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
    const Ot = new Set(["armour", "damage", "generator"]);

    function rt(tt, pt, ht) {
      return Ot.has(pt) ? tt(`${Rt}upgrade_${pt}`, {
        level: (0, Lt.P)(ht)
      }) : tt("alarm" === pt && ht >= 2 ? `${Rt}upgrade_recallAlarm` : `${Rt}upgrade_${pt}`)
    }

    function ft(tt) {
      return tt.chest ? null : At.map((pt => {
        let ht = 0;
        for (const Rt of tt.player) {
          var Lt;
          if ((null === Rt || void 0 === Rt ? void 0 : Rt.name) === pt) ht += null !== (Lt = Rt.amount) && void 0 !== Lt ? Lt : 1
        }
        return ht
      })).join(",")
    }

    function Kt(tt) {
      return tt.split(",").map(Number)
    }

    function it(tt, pt) {
      const ht = null === pt ? void 0 : Kt(pt);
      return Object.fromEntries(At.map(((pt, Lt) => {
        var Rt;
        const At = tt[pt],
          bt = null !== (Rt = null === At || void 0 === At ? void 0 : At.amount) && void 0 !== Rt ? Rt : 0,
          Ut = null === At || void 0 === At ? void 0 : At.inventoryAmount;
        return [pt, ht && void 0 !== Ut ? Math.max(0, bt + ht[Lt] - Ut) : bt]
      })))
    }

    function qt(tt, pt) {
      const ht = Kt(pt);
      return At.every(((pt, Lt) => {
        var Rt;
        return (null === (Rt = tt[pt]) || void 0 === Rt ? void 0 : Rt.inventoryAmount) === ht[Lt]
      }))
    }
  },
  42245: (tt, pt, ht) => {
    ht.d(pt, {
      d: () => Ut
    });
    var Lt = ht(432),
      Rt = ht(41070),
      At = ht(6379);
    const bt = ["Leaf Bed", "_Leaf Bed Head", ...Lt.Tc.flatMap((tt => [`${tt} Bed`, `_${tt} Bed Head`, `${tt} Strongbed`, `_${tt} Strongbed Head`]))];

    function Ut() {
      let tt;
      return {
        onCreate(pt) {
          tt = pt
        },
        altVetoBlocks: bt,
        onPlayerAttemptAltAction(pt, ht, Lt, bt, Ut, Gt) {
          var et;
          if ((0, Rt.d)(tt.getMetaInfo(Ut).rootName) && !tt.isEntityInteractable(Gt) && (0, At.h)(null === (et = tt.oAt(pt)) || void 0 === et ? void 0 : et.typeObj.type)) return "preventAction"
        }
      }
    }
  },
  43694: (tt, pt, ht) => {
    ht.d(pt, {
      b: () => Ut
    });
    var Lt = ht(1330),
      Rt = ht.n(Lt),
      At = ht(40774),
      bt = ht(1504);

    function Ut(tt) {
      let {
        place: pt,
        hidden: ht = !1,
        children: Lt
      } = tt;
      return "OverHotbar" !== pt ? (0, bt.jsx)("div", {
        className: Rt()("ClientGameCentreSlot", pt, {
          Hidden: ht
        }),
        children: Lt
      }) : (0, bt.jsx)(At.i, {
        children: (0, bt.jsx)("div", {
          className: "ClientGameOverHotbar",
          children: (0, bt.jsx)("div", {
            className: "ClientGameCentreSlot OverHotbar",
            children: Lt
          })
        })
      })
    }
  },
  43674: (tt, pt, ht) => {
    ht.d(pt, {
      e: () => bt
    });
    var Lt = ht(2444),
      Rt = ht(43656),
      At = ht(1504);

    function bt(tt) {
      let {
        status: pt,
        cards: ht
      } = tt;
      const bt = (0, Lt.i)("localPlayerAlive");
      return (0, Rt.g)() ? null : (0, At.jsxs)(At.Fragment, {
        children: [pt, bt && ht]
      })
    }
  },
  43677: (tt, pt, ht) => {
    ht.d(pt, {
      e: () => ft,
      g: () => it,
      j: () => Ot,
      m: () => Kt
    });
    var Lt = ht(64),
      Rt = ht(1330),
      At = ht.n(Rt),
      bt = ht(1679),
      Ut = ht(37614),
      Gt = ht(40803),
      et = ht(22),
      kt = ht(1418),
      mt = ht(1504);
    const Tt = 10;

    function Ot(tt) {
      let {
        waiting: pt,
        waitingFor: ht,
        startsAt: Rt,
        lead: At,
        children: bt
      } = tt;
      const [Gt, et] = (0, Lt.useState)(null), [kt, Tt] = (0, Lt.useState)(null), {
        top: Ot
      } = (0, Ut.r)(Gt, kt);
      return (0, mt.jsx)("div", {
        ref: Tt,
        className: "LobbyStatusContainer",
        style: null === Ot ? void 0 : {
          top: Ot
        },
        children: (0, mt.jsxs)("div", {
          ref: et,
          className: "LobbyStatus",
          children: [(0, mt.jsx)(rt, {
            waiting: pt,
            waitingFor: ht,
            startsAt: Rt,
            lead: At
          }), void 0 !== bt && (0, mt.jsx)("div", {
            className: "LobbyStatusRow",
            children: bt
          })]
        })
      })
    }

    function rt(tt) {
      let {
        waiting: pt,
        waitingFor: ht,
        startsAt: Lt,
        lead: Rt
      } = tt;
      const {
        t: bt
      } = (0, kt.A)(), Ut = (0, Gt.l)(pt ? 0 : Lt);
      return (0, mt.jsxs)("div", {
        className: "LobbyCountdown",
        children: [void 0 !== Rt && (0, mt.jsx)("span", {
          className: "LobbyCountdownLead",
          children: Rt
        }), pt && (0, mt.jsx)("span", {
          className: "LobbyCountdownLabel",
          children: void 0 === ht ? bt("clientGameLobby:waiting") : bt(1 === ht ? "clientGameLobby:waitingFor_one" : "clientGameLobby:waitingFor_many", {
            count: ht
          })
        }), !pt && (0, mt.jsxs)(mt.Fragment, {
          children: [(0, mt.jsx)("span", {
            className: "LobbyCountdownLabel",
            children: bt("clientGameLobby:startingIn")
          }), (0, mt.jsx)("span", {
            className: At()("LobbyCountdownTime", {
              Soon: Ut < Tt
            }),
            children: (0, Gt.e)(Ut)
          })]
        })]
      })
    }

    function ft(tt) {
      let {
        count: pt,
        cap: ht,
        mine: Lt,
        style: Rt,
        label: bt,
        className: Ut,
        title: Gt
      } = tt;
      const {
        t: et
      } = (0, kt.A)();
      return (0, mt.jsxs)("span", {
        className: At()("LobbyPad", Ut, {
          Mine: Lt,
          Full: pt >= ht
        }),
        style: Rt,
        title: Gt,
        children: [bt, (0, mt.jsx)("span", {
          className: "LobbyPadCount",
          children: et("clientGameLobby:teamCount", {
            count: pt,
            cap: ht
          })
        })]
      })
    }

    function Kt(tt) {
      let {
        onPad: pt
      } = tt;
      const {
        t: ht
      } = (0, kt.A)(), {
        isTouchScreen: Lt
      } = (0, et.l)(["isTouchScreen"]);
      return (0, mt.jsx)("span", {
        className: "LobbyTeamHint",
        children: ht(Lt ? "clientGameLobby:teamHintTouch" : pt ? "clientGameLobby:teamHintSwitch" : "clientGameLobby:teamHintPick")
      })
    }

    function it(tt) {
      let {
        count: pt,
        max: ht
      } = tt;
      const {
        t: Lt
      } = (0, kt.A)();
      return (0, mt.jsxs)("span", {
        className: "LobbyPlayers",
        children: [(0, mt.jsx)(bt.e, {
          name: "user-group"
        }), Lt("clientGameLobby:players", {
          count: pt,
          max: ht
        })]
      })
    }
  },
  43637: (tt, pt, ht) => {
    ht.d(pt, {
      e: () => bt,
      h: () => Gt
    });
    var Lt = ht(43641),
      Rt = ht(42693),
      At = ht(26);
    const bt = "clientGame:mapVote";
    class Ut {
      constructor(tt, pt) {
        this.bm = tt, this.api = pt, this.view = {
          hidden: !1,
          pending: null
        }, this.unsent = !1, this.spacingTimer = null, this.cardsKey = "", this.pendingTimer = null, this.vote = tt => {
          this.unsent = !0, this.set({
            hidden: !0,
            pending: tt
          }), this.flush()
        }, this.addMap = (tt, pt) => {
          this.api.sendMessageToServer(Lt.h, {
            lobbyMapKey: tt,
            shownPrice: pt
          })
        }, this.showAddMap = tt => {
          this.api.sendMessageToServer(Lt.i, {
            shown: tt
          })
        }, this.setHidden = tt => {
          this.set({
            ...this.view,
            hidden: tt
          })
        }
      }
      getView() {
        return this.view
      }
      onCards(tt) {
        const pt = tt.map((tt => tt[0])).join("\n");
        if (pt !== this.cardsKey) return this.cardsKey = pt, this.unsent = !1, void this.set({
          hidden: !1,
          pending: null
        });
        const ht = this.view.pending;
        if (null === ht) return;
        const Lt = tt.find((tt => tt[0] === ht));
        (!Lt || Lt[6] && !this.unsent) && (this.unsent = !1, this.set({
          ...this.view,
          pending: null
        }))
      }
      dispose() {
        this.clearPendingTimer(), null !== this.spacingTimer && (clearTimeout(this.spacingTimer), this.spacingTimer = null)
      }
      flush() {
        const tt = this.view.pending;
        this.unsent && null !== tt && null === this.spacingTimer && (this.unsent = !1, this.api.sendMessageToServer(Lt.k, {
          lobbyMapKey: tt
        }), this.spacingTimer = setTimeout((() => {
          this.spacingTimer = null, this.flush()
        }), 1e3), this.clearPendingTimer(), this.pendingTimer = setTimeout((() => {
          this.pendingTimer = null, this.unsent || this.view.pending !== tt || this.set({
            ...this.view,
            pending: null
          })
        }), Rt.b))
      }
      clearPendingTimer() {
        null !== this.pendingTimer && (clearTimeout(this.pendingTimer), this.pendingTimer = null)
      }
      set(tt) {
        this.view = tt, this.bm(tt)
      }
    }

    function Gt(tt) {
      return new Ut((tt => {
        At.m.bm(bt, tt, !0)
      }), tt)
    }
  },
  43686: (tt, pt, ht) => {
    ht.d(pt, {
      c: () => Op
    });
    var Lt = ht(64),
      Rt = ht(1330),
      At = ht.n(Rt),
      bt = ht(43641),
      Ut = ht(40774),
      Gt = ht(1679),
      et = ht(37449),
      kt = ht(2468),
      mt = ht(2456),
      Tt = ht(7235),
      Ot = ht(3896),
      rt = ht(2357),
      ft = ht(6450),
      Kt = ht(4837),
      it = ht(1760),
      qt = ht(1516),
      ot = ht(1526),
      It = ht(22),
      Qt = ht(2444),
      Yt = ht(1418),
      Bt = ht(1790),
      Dt = ht(43637),
      Mt = ht(957),
      Ct = ht(131);
    const jt = {
      [bt.d]: {
        price: 150,
        games: ["bedwars", "shooting"],
        liveFlag: Mt.r
      }
    };
    new RegExp("^[A-Za-z0-9_-]{1,64}$");

    function lt(tt) {
      var pt;
      let ht = arguments.length > 1 && void 0 !== arguments[1] ? arguments[1] : jt;
      return null !== (pt = (0, Ct.b)(ht, tt)) && void 0 !== pt ? pt : null
    }
    var Xt = ht(42693),
      st = ht(2066),
      dt = ht(4344);
    var Wt = ht(3907),
      ut = ht(2391),
      Pt = ht(1565),
      gt = ht(1472),
      Ft = ht(4269),
      nt = ht(1504);
    const vt = 1e4,
      Zt = 6e4;
    let yt = null;

    function Nt() {
      var tt, pt;
      return null !== (tt = null === (pt = lt(bt.d)) || void 0 === pt ? void 0 : pt.price) && void 0 !== tt ? tt : null
    }

    function wt(tt, pt, ht, Rt) {
      const {
        t: At
      } = (0, Yt.A)(), [Ut, Gt] = (0, Lt.useState)(!1), [et, kt] = (0, Lt.useState)(!1), mt = Rt && "open" === (null === tt || void 0 === tt ? void 0 : tt[0]) ? tt[1] : null, Tt = Rt && "pending" === (null === tt || void 0 === tt ? void 0 : tt[0]);
      (0, Lt.useEffect)((() => {
        if (!Rt) return;
        pt.showAddMap(!0);
        const tt = setInterval((() => {
          pt.showAddMap(!0)
        }), vt);
        return () => {
          clearInterval(tt), pt.showAddMap(!1)
        }
      }), [Rt, pt]), (0, Lt.useEffect)((() => {
        if (!et) return;
        const tt = setTimeout((() => {
          kt(!1)
        }), Xt.b);
        return () => {
          clearTimeout(tt)
        }
      }), [et, tt]);
      const Ot = Tt || void 0 !== tt && null !== tt && "open" !== tt[0];
      (0, Lt.useEffect)((() => {
        Ot && et && kt(!1)
      }), [Ot, et]), (0, Lt.useEffect)((() => {
        null === mt && Gt(!1)
      }), [mt]);
      return {
        maps: mt,
        adding: Tt || et,
        pickerOpen: Ut && null !== mt,
        pressAdd: () => {
          (0, st.g)({
            id: "map_vote.add_map"
          }), Gt(!0)
        },
        pressBack: () => {
          (0, st.g)({
            id: "map_vote.add_map_back"
          }), Gt(!1)
        },
        buy: tt => {
          const [Lt, Rt, Ut] = tt;
          (0, st.g)({
            id: "map_vote.add_map_pick",
            value: Lt
          });
          const et = function() {
            var tt, pt;
            const ht = null !== (tt = null === (pt = Ft.premiumCurrencyWalletStore.getState().data) || void 0 === pt ? void 0 : pt.balance) && void 0 !== tt ? tt : null,
              Lt = Nt();
            if (null === ht || null === Lt) return null;
            return ht < Lt ? "short" : "decline"
          }();
          (async function(tt, pt, ht) {
            const Lt = lt(tt);
            return null === Lt ? null : await (0, dt.h)(pt, ht, Lt.price, `inGameItem:${tt}`) ? Lt.price : null
          })(bt.d, At("mapPick:confirmTitle", {
            map: Rt
          }), (0, nt.jsx)(xt, {
            name: Rt,
            src: `/textures/games/${ht}/${Ut}`
          })).then((tt => {
            (0, st.g)({
              id: "map_vote.add_map_confirm",
              value: null !== tt ? "buy" : null !== et && void 0 !== et ? et : "unknown"
            }), null !== tt && (Gt(!1), kt(!0), pt.addMap(Lt, tt))
          }))
        }
      }
    }

    function xt(tt) {
      let {
        name: pt,
        src: ht
      } = tt;
      const {
        t: Lt
      } = (0, Yt.A)();
      return (0, nt.jsxs)("div", {
        className: "MapAddConfirmCard",
        children: [(0, nt.jsx)("img", {
          alt: "",
          src: ht
        }), (0, nt.jsx)("div", {
          className: "MapAddConfirmName",
          children: pt
        }), (0, nt.jsx)("div", {
          className: "MapAddConfirmText",
          children: Lt("mapPick:confirmText")
        })]
      })
    }

    function Ht(tt) {
      let {
        price: pt
      } = tt;
      return (0, nt.jsxs)("span", {
        className: "MapAddPrice",
        children: [(0, nt.jsx)(Wt.f, {}), pt]
      })
    }

    function Vt(tt) {
      let {
        adding: pt,
        price: ht,
        onOpen: Lt
      } = tt;
      const {
        t: Rt
      } = (0, Yt.A)();
      return (0, nt.jsxs)("button", {
        type: "button",
        className: "MapAddHeaderButton",
        disabled: pt,
        ...(0, Bt.g)(Lt, "pointerup"),
        children: [(0, nt.jsx)(Gt.e, {
          name: "plus"
        }), Rt(pt ? "mapPick:adding" : "mapPick:addMapShort"), !pt && (0, nt.jsx)(Ht, {
          price: ht
        })]
      })
    }

    function ct(tt) {
      let {
        maps: pt,
        imageDir: ht,
        onPick: Lt,
        onBack: Rt
      } = tt;
      const {
        t: At
      } = (0, Yt.A)();
      return (0, nt.jsxs)("div", {
        className: "MapAddPicker",
        children: [(0, nt.jsxs)("div", {
          className: "MapVoteHeader MapAddPickerHeader",
          children: [(0, nt.jsx)("span", {
            className: "MapVoteTitle",
            children: At("mapPick:pickTitle")
          }), (0, nt.jsxs)("button", {
            type: "button",
            className: "MapVoteHide",
            ...(0, Bt.g)(Rt, "pointerup"),
            children: [(0, nt.jsx)(Gt.e, {
              name: "arrow-left"
            }), At("mapPick:back")]
          })]
        }), (0, nt.jsx)("div", {
          className: "MapAddPickerMaps",
          children: pt.map((tt => {
            const [pt, Rt, At] = tt;
            return (0, nt.jsx)(zt, {
              name: Rt,
              src: `/textures/games/${ht}/${At}`,
              onPick: () => {
                Lt(tt)
              }
            }, pt)
          }))
        })]
      })
    }

    function zt(tt) {
      let {
        name: pt,
        src: ht,
        onPick: Rt
      } = tt;
      const [At, bt] = (0, Lt.useState)(!1);
      return (0, nt.jsxs)("button", {
        type: "button",
        className: "MapAddPickerMap",
        ...(0, Bt.g)(Rt, "pointerup"),
        children: [(0, nt.jsx)("span", {
          className: "MapAddPickerMapImage",
          children: !At && (0, nt.jsx)("img", {
            alt: "",
            src: ht,
            onError: () => {
              bt(!0)
            }
          })
        }), (0, nt.jsx)("span", {
          className: "MapAddPickerMapName",
          children: pt
        })]
      })
    }

    function Et(tt) {
      var pt;
      let {
        addedBy: ht
      } = tt;
      const {
        t: Lt
      } = (0, Yt.A)(), Rt = null === (pt = (0, Qt.i)("players").byId[ht]) || void 0 === pt ? void 0 : pt.name, At = Rt ? Lt("mapPick:addedBy", {
        player: (0, gt.g)(Rt, ut.gameBridge.latest("hiddenPlayerNames"))
      }) : Lt("mapPick:addedTag");
      return (0, nt.jsxs)("span", {
        className: "MapVoteCardAdded",
        children: [(0, nt.jsx)(Gt.e, {
          name: "plus"
        }), (0, nt.jsx)("span", {
          className: "MapVoteCardAddedText",
          children: At
        })]
      })
    }
    var St = ht(4079),
      Jt = ht(2518),
      tp = ht(5789),
      pp = ht(1339),
      hp = ht(26);
    const Lp = 4,
      Rp = 1e3,
      Ap = [".LobbyStatus"],
      bp = [...Ap, ".ChatIconWrapper", ".ChatInputWrapper"],
      Up = [...bp, ".InGameUi .TopRightIcons", ".InGameUi .TopRightElementsRight"],
      Gp = [".BottomMiddleElements > *", "#clientGameHud-bottom > *", ".MiddleTextBottom .MiddleText", ".ControlsTutorialDiv"],
      ep = [...Gp, ".HotBarContainer.Touch .TouchInventoryKey"];
    const kp = "mapVoteStrip",
      mp = 8;

    function Tp() {
      const tt = (0, qt.s)();
      return 1 === tt.length && tt[0] === kp && ((0, qt.u)(kp), !0)
    }

    function Op(tt) {
      var pt, ht, Rt, Tt, Ot;
      let {
        maps: qt,
        myVoteWeight: Qt,
        votes: Ct,
        imageDir: jt,
        mutationLabel: lt,
        className: Xt,
        mapAdd: dt
      } = tt;
      const {
        t: Wt
      } = (0, Yt.A)(), ut = Qt > 1, gt = (0, kt.g)(), Ft = !ut && gt, [vt, xt] = (0, Lt.useState)(null), Ht = (0, it.i)(Dt.e, Ct.getView()), {
        isTouchScreen: zt,
        openInGameMenuName: Et,
        openEverythingMenuName: mp,
        loadingOverlayVisible: Op
      } = (0, It.l)(["isTouchScreen", "openInGameMenuName", "openEverythingMenuName", "loadingOverlayVisible"]), fp = function(tt, pt) {
        const [ht, Rt] = (0, Lt.useState)(null);
        return (0, Lt.useLayoutEffect)((() => {
          if (!tt) return;
          const ht = () => {
            const ht = tt.getBoundingClientRect(),
              Lt = tt => [...document.querySelectorAll(tt.join(","))].flatMap((tt => {
                const pt = tt.getBoundingClientRect(),
                  Lt = (pt.left + pt.right) / 2,
                  Rt = (0, Jt.b)(tt) && !tt.closest(".HudPreviewStage");
                return pt.width > 0 && pt.height > 0 && Lt > ht.left && Lt < ht.right && Rt ? [pt] : []
              })),
              At = pt && matchMedia("(orientation: portrait)").matches,
              bt = pt && ((0, pp.q)(window.innerWidth, window.innerHeight) || matchMedia(pp.i).matches);
            let Ut = At ? bp : Ap;
            bt && (Ut = Up);
            let Gt = 0;
            for (const tt of Lt(Ut)) Gt = Math.max(Gt, tt.bottom);
            let et = At && !bt ? window.innerHeight / 2 : window.innerHeight;
            for (const tt of Lt(bt ? Gp : ep)) et = Math.min(et, tt.top);
            const kt = {
              top: Gt + Lp,
              bottom: Math.max(Gt + Lp, et - Lp)
            };
            Rt((tt => (null === tt || void 0 === tt ? void 0 : tt.top) === kt.top && tt.bottom === kt.bottom ? tt : kt))
          };
          let Lt = 0;
          const At = () => {
            cancelAnimationFrame(Lt), Lt = requestAnimationFrame(ht)
          };
          ht();
          const bt = setInterval(ht, Rp);
          window.addEventListener("resize", At);
          const Ut = [(0, hp.o)(St.f, At), (0, hp.o)(tp.c, At)];
          return () => {
            clearInterval(bt), cancelAnimationFrame(Lt), window.removeEventListener("resize", At);
            for (const tt of Ut) tt()
          }
        }), [tt, pt]), ht
      }(vt, zt), Kp = function() {
        const tt = !1,
          [pt, ht] = (0, Lt.useState)(!0 === yt);
        return (0, Lt.useEffect)((() => {
          let tt = !0;
          return (0, Pt.h)(Mt.r, {
            maxAgeMs: Zt
          }).catch((() => null)).then((pt => {
            yt = null !== pt && void 0 !== pt ? pt : yt, tt && ht(!0 === yt)
          })), () => {
            tt = !1
          }
        }), [tt]), pt
      }(), ip = wt(dt, Ct, jt, Kp), qp = Nt(), op = Kp && null !== qp && (null !== ip.maps || ip.adding), Ip = null !== Et || null !== mp;
      ! function(tt) {
        const pt = (0, Lt.useRef)(!1);
        (0, Lt.useEffect)((() => {
          tt && !pt.current && (pt.current = !0, (0, st.g)({
            id: "map_vote.add_map_shown"
          }))
        }), [tt])
      }(op && !ip.adding && !Ht.hidden && !Op && !Ip);
      const Qp = (0, Kt.c)(),
        Yp = !zt && !Ht.hidden && !Ip && !Qp;
      (0, ft.b)(!0, Yp, kp, !0);
      const Bp = Yp && !Op;
      (0, Lt.useEffect)((() => {
        if (!Bp) return;
        const tt = tt => {
          var pt;
          tt.isTrusted && "mouse" === tt.pointerType && tt.target === (null === (pt = (0, ot.O)().gameRender()) || void 0 === pt ? void 0 : pt.canvas) && Tp() && Ct.setHidden(!0)
        };
        return window.addEventListener("pointerdown", tt, {
          capture: !0
        }), () => {
          window.removeEventListener("pointerdown", tt, {
            capture: !0
          })
        }
      }), [Bp, Ct]);
      const Dp = Ft && !Op;
      (0, Lt.useEffect)((() => {
        Dp && (0, mt.f)()
      }), [Dp]);
      const Mp = null !== (pt = null !== (ht = Ht.pending) && void 0 !== ht ? ht : null === (Rt = qt.find((tt => tt[6]))) || void 0 === Rt ? void 0 : Rt[0]) && void 0 !== pt ? pt : null,
        Cp = null !== (Tt = null === (Ot = qt.find((tt => tt[0] === Mp))) || void 0 === Ot ? void 0 : Ot[1]) && void 0 !== Tt ? Tt : null;
      return Op ? null : Ht.hidden ? (0, nt.jsx)(Ut.i, {
        children: (0, nt.jsxs)("button", {
          type: "button",
          className: "MapVoteChip",
          "data-over-keys": "",
          ...(0, Bt.g)((() => {
            Ct.setHidden(!1)
          }), "pointerup"),
          children: [(0, nt.jsx)("span", {
            className: "MapVoteChipLabel",
            children: Wt("clientGameLobby:mapVote")
          }), (0, nt.jsx)("span", {
            className: "MapVoteChipVote",
            children: null !== Cp && void 0 !== Cp ? Cp : Wt("clientGameLobby:notVoted")
          }), !zt && (0, nt.jsxs)("span", {
            className: "MapVoteChipShop",
            children: [Wt("clientGameLobby:voteInShop"), (0, nt.jsx)(rt.e, {
              noaAction: "OpenShop",
              padHidesKey: !0
            })]
          }), (0, nt.jsx)(Gt.e, {
            name: "angle-up"
          })]
        })
      }) : (0, nt.jsx)("div", {
        className: At()("MapVoteOverlay", {
          Touch: zt
        }),
        style: null === fp ? void 0 : {
          top: fp.top,
          height: fp.bottom - fp.top
        },
        children: (0, nt.jsxs)("div", {
          ref: xt,
          className: At()("MapVoteStrip", Xt, {
            Touch: zt
          }),
          children: [(0, nt.jsxs)("div", {
            className: "MapVoteHeader",
            children: [(0, nt.jsx)("span", {
              className: "MapVoteTitle",
              children: Wt("clientGameLobby:voteTitle")
            }), (0, nt.jsx)("span", {
              className: "MapVoteHint",
              children: Wt("clientGameLobby:voteHint")
            }), Ft && (0, nt.jsx)(et.b, {
              title: Wt("hyperMapVote:popupTitle"),
              compact: !0,
              analyticsClick: {
                id: "map_vote.get_hyper",
                value: "strip"
              },
              touchPressOn: "pointerup",
              onClick: () => {
                (0, mt.b)()
              }
            }), op && (0, nt.jsx)(Vt, {
              adding: ip.adding,
              price: qp,
              onOpen: () => {
                ip.adding || ip.pressAdd()
              }
            }), (0, nt.jsxs)("button", {
              type: "button",
              className: "MapVoteHide",
              ...(0, Bt.g)((() => {
                Ct.setHidden(!0)
              }), "pointerup"),
              children: [Wt("clientGameLobby:hide"), (0, nt.jsx)(Gt.e, {
                name: "angle-down"
              })]
            })]
          }), ut && (0, nt.jsx)("div", {
            className: "MapVoteHyperLine",
            children: Wt("hyperMapVote:yourVoteCounts")
          }), ip.pickerOpen && null !== ip.maps && (0, nt.jsx)(ct, {
            maps: ip.maps,
            imageDir: jt,
            onPick: ip.buy,
            onBack: ip.pressBack
          }), (0, nt.jsx)("div", {
            className: "MapVoteCards",
            hidden: ip.pickerOpen,
            style: {
              "--map-cards": qt.length
            },
            children: qt.map(((tt, pt) => (0, nt.jsx)(rp, {
              map: tt,
              chance: (0, bt.l)(qt, pt),
              mine: Mp === tt[0],
              onVote: tt => {
                Ct.vote(tt), Tp()
              },
              showHeads: !zt,
              imageDir: jt,
              mutationLabel: lt(tt[3]),
              addShown: Kp
            }, tt[0])))
          })]
        })
      })
    }

    function rp(tt) {
      let {
        map: pt,
        chance: ht,
        mine: Rt,
        onVote: bt,
        showHeads: Ut,
        imageDir: et,
        mutationLabel: kt,
        addShown: mt
      } = tt;
      const {
        t: Ot
      } = (0, Yt.A)(), [rt, ft, Kt, , it, , , qt, ot, It] = pt, [Qt, Dt] = (0, Lt.useState)(!1);
      return (0, nt.jsxs)("button", {
        type: "button",
        className: At()("MapVoteCard", {
          Mine: Rt
        }),
        "aria-pressed": Rt,
        ...(0, Bt.g)((() => {
          Rt || bt(rt)
        }), "pointerup"),
        children: [(0, nt.jsxs)("div", {
          className: "MapVoteCardImage",
          children: [null !== ot && (0, nt.jsx)(Tt.b, {
            game: {
              schematicId: ot
            }
          }), null === ot && !Qt && (0, nt.jsx)("img", {
            alt: "",
            src: `/textures/games/${et}/${Kt}`,
            onError: () => {
              Dt(!0)
            }
          }), it && (0, nt.jsx)("span", {
            className: "MapVoteCardNew",
            children: Ot("clientGameLobby:new")
          }), It && mt && (0, nt.jsx)(Et, {
            addedBy: It
          }), null !== kt && (0, nt.jsx)("span", {
            className: "MapVoteCardMutation",
            children: kt
          }), !Rt && (0, nt.jsx)("span", {
            className: "MapVoteCardVoteLabel",
            children: Ot("clientGameLobby:vote")
          }), Rt && (0, nt.jsx)("span", {
            className: "MapVoteCardCheck",
            children: (0, nt.jsx)(Gt.e, {
              name: "check"
            })
          })]
        }), (0, nt.jsxs)("div", {
          className: "MapVoteCardInfo",
          children: [(0, nt.jsx)("span", {
            className: "MapVoteCardName",
            children: ft
          }), (0, nt.jsxs)("span", {
            className: "MapVoteCardVotes",
            children: [qt.length, (0, nt.jsx)(Gt.e, {
              name: "user"
            })]
          })]
        }), (0, nt.jsx)("div", {
          className: "MapVoteCardBar",
          children: (0, nt.jsx)("i", {
            style: {
              width: `${ht}%`
            }
          })
        }), (0, nt.jsxs)("div", {
          className: "MapVoteCardFooter",
          children: [Ut && (0, nt.jsx)(fp, {
            voters: qt
          }), (0, nt.jsx)("span", {
            className: "MapVoteCardChance",
            children: Ot("clientGameLobby:chance", {
              percent: ht
            })
          })]
        })]
      })
    }

    function fp(tt) {
      let {
        voters: pt
      } = tt;
      const ht = (0, Qt.i)("players");
      return (0, nt.jsx)("span", {
        className: "MapVoteCardHeads",
        children: pt.slice(0, mp).map((tt => {
          var pt;
          const Lt = null === (pt = ht.byId[tt]) || void 0 === pt ? void 0 : pt.cosmetics;
          return Lt && (0, nt.jsx)(Ot.d, {
            cosmetics: Lt
          }, tt)
        }))
      })
    }
  },
  43650: (tt, pt, ht) => {
    ht.d(pt, {
      k: () => Tt,
      e: () => rt,
      g: () => Ot
    });
    var Lt = ht(1330),
      Rt = ht.n(Lt),
      At = ht(1679),
      bt = ht(1762),
      Ut = ht(6434),
      Gt = ht(7243),
      et = ht(3981),
      kt = ht(43656),
      mt = ht(1504);

    function Tt(tt) {
      let {
        titleId: pt,
        title: ht,
        meta: Lt,
        leading: Gt,
        className: kt,
        children: Tt,
        footer: Ot
      } = tt;
      return (0, mt.jsx)(Ut.b, {
        close: et.j,
        togglePointerLock: !1,
        className: "MatchBoardOverlay",
        children: (0, mt.jsxs)("section", {
          className: Rt()("MatchBoard", kt),
          role: "dialog",
          "aria-modal": "true",
          "aria-labelledby": pt,
          children: [(0, mt.jsxs)("header", {
            className: "MatchBoardHeader",
            children: [Gt, (0, mt.jsxs)("h2", {
              id: pt,
              className: "SmallTextBold",
              children: [(0, mt.jsx)(At.e, {
                name: "list"
              }), ht]
            }), (0, mt.jsx)("div", {
              className: "MatchBoardMeta SmallTextBold",
              children: Lt
            }), (0, mt.jsx)(bt.k, {
              className: "MatchBoardClose",
              onClick: et.j
            })]
          }), (0, mt.jsx)("div", {
            className: "MatchBoardColumns",
            children: Tt
          }), Ot && (0, mt.jsx)("footer", {
            className: "MatchBoardFooter SmallTextBold",
            children: Ot
          })]
        })
      })
    }

    function Ot(tt) {
      let {
        columns: pt,
        teamStyle: ht,
        rows: Lt,
        getRowKey: At,
        renderRow: bt,
        className: Ut
      } = tt;
      return (0, mt.jsx)("div", {
        className: Rt()("MatchBoardColumn", Ut),
        style: ht,
        children: (0, mt.jsx)(Gt.c, {
          className: Rt()("MatchBoardTable", {
            Team: void 0 !== ht
          }),
          columns: pt,
          rows: Lt,
          getRowKey: At,
          renderRow: bt
        })
      })
    }

    function rt(tt) {
      let {
        playerId: pt,
        name: ht,
        mine: Lt,
        dead: At,
        values: bt,
        lead: Ut,
        note: Gt,
        style: et
      } = tt;
      return (0, mt.jsxs)("tr", {
        className: Rt()({
          Mine: Lt,
          Dead: At
        }),
        style: et,
        children: [(0, mt.jsx)("td", {
          children: (0, mt.jsxs)("span", {
            className: "MatchBoardName",
            children: [Ut, (0, mt.jsx)(kt.b, {
              playerId: pt
            }), (0, mt.jsx)("span", {
              className: "MatchBoardNameText",
              children: ht
            }), Gt && (0, mt.jsx)("small", {
              className: "MatchBoardNote",
              children: Gt
            })]
          })
        }), bt.map(((tt, pt) => (0, mt.jsx)("td", {
          children: tt
        }, pt)))]
      })
    }
  },
  43727: (tt, pt, ht) => {
    ht.d(pt, {
      b: () => et
    });
    var Lt = ht(1330),
      Rt = ht.n(Lt),
      At = ht(1679),
      bt = ht(1504);
    const Ut = 19,
      Gt = 2 * Math.PI * Ut;

    function et(tt) {
      let {
        secondsLeft: pt,
        totalSeconds: ht,
        done: Lt,
        className: et
      } = tt;
      const kt = ht > 0 ? Math.min(1, pt / ht) : 0;
      return (0, bt.jsxs)("div", {
        className: Rt()("MatchCountdownRing", et),
        children: [(0, bt.jsxs)("svg", {
          viewBox: "0 0 44 44",
          children: [(0, bt.jsx)("circle", {
            className: "MatchCountdownRingTrack",
            cx: "22",
            cy: "22",
            r: Ut
          }), (0, bt.jsx)("circle", {
            className: "MatchCountdownRingFill",
            cx: "22",
            cy: "22",
            r: Ut,
            strokeDasharray: Gt,
            strokeDashoffset: Gt * (1 - (Lt ? 0 : kt))
          })]
        }), (0, bt.jsxs)("b", {
          className: "FullyFancyText",
          children: [Lt && (0, bt.jsx)(At.e, {
            name: "check"
          }), !Lt && pt]
        })]
      })
    }
  },
  43723: (tt, pt, ht) => {
    ht.d(pt, {
      d: () => Ut
    });
    var Lt = ht(1679),
      Rt = ht(43727),
      At = ht(43656),
      bt = ht(1504);

    function Ut(tt) {
      let {
        killerId: pt,
        eyebrow: ht,
        title: Ut,
        detail: Gt,
        state: et
      } = tt;
      return (0, bt.jsxs)("div", {
        className: "MatchDeathKiller",
        children: [null !== pt && (0, bt.jsx)("div", {
          className: "MatchDeathHead",
          children: (0, bt.jsx)(At.b, {
            playerId: pt
          })
        }), null === pt && (0, bt.jsx)("div", {
          className: "MatchDeathHead MatchDeathSkull",
          children: (0, bt.jsx)(Lt.e, {
            name: "skull"
          })
        }), (0, bt.jsxs)("div", {
          className: "MatchDeathWho",
          children: [ht && (0, bt.jsx)("div", {
            className: "MatchDeathEyebrow SmallTextBold",
            children: ht
          }), (0, bt.jsx)("div", {
            className: "MatchDeathName FullyFancyText",
            children: Ut
          }), Gt && (0, bt.jsx)("div", {
            className: "MatchDeathDetail SmallTextBold",
            children: Gt
          })]
        }), (0, bt.jsx)(Rt.b, {
          secondsLeft: et.secondsLeft,
          totalSeconds: et.totalSeconds,
          done: et.alive || et.secondsLeft <= 0
        })]
      })
    }
  },
  43656: (tt, pt, ht) => {
    ht.d(pt, {
      b: () => mt,
      c: () => ft,
      d: () => rt,
      e: () => Tt,
      g: () => Ot,
      k: () => kt
    });
    var Lt = ht(64),
      Rt = ht(1330),
      At = ht.n(Rt),
      bt = ht(2444),
      Ut = ht(3896),
      Gt = ht(1472),
      et = ht(1504);

    function kt() {
      const tt = (0, bt.i)("hiddenPlayerNames");
      return (0, Lt.useCallback)((pt => "" === pt ? "" : (0, Gt.g)(pt, tt)), [tt])
    }

    function mt(tt) {
      var pt;
      let {
        playerId: ht
      } = tt;
      const Lt = null === (pt = (0, bt.i)("players").byId[ht]) || void 0 === pt ? void 0 : pt.cosmetics;
      return (0, et.jsx)(Ut.d, {
        cosmetics: null !== Lt && void 0 !== Lt ? Lt : {}
      })
    }

    function Tt() {
      return (0, bt.h)("players", (tt => tt.localId))
    }

    function Ot() {
      return (0, bt.h)("connectedGame", (tt => tt.replay))
    }

    function rt(tt) {
      let {
        icon: pt,
        value: ht,
        label: Lt,
        gold: Rt = !1
      } = tt;
      return (0, et.jsxs)("div", {
        className: "MatchStat",
        children: [(0, et.jsxs)("b", {
          className: At()("FullyFancyText", {
            Gold: Rt
          }),
          children: [pt, ht]
        }), (0, et.jsx)("span", {
          className: "SmallTextBold",
          children: Lt
        })]
      })
    }

    function ft(tt) {
      let {
        children: pt
      } = tt;
      return (0, et.jsx)("div", {
        className: "MatchResultsTitle FullyFancyText",
        children: pt
      })
    }
  },
  43714: (tt, pt, ht) => {
    ht.d(pt, {
      e: () => At
    });
    var Lt = ht(64),
      Rt = ht(3981);

    function At(tt) {
      (0, Lt.useEffect)((() => {
        if (!tt) return;
        const pt = (0, Rt.D)(Rt.x);
        return () => {
          pt(), (0, Rt.i)()
        }
      }), [tt])
    }
  },
  43706: (tt, pt, ht) => {
    ht.d(pt, {
      e: () => At,
      g: () => bt
    });
    var Lt = ht(64);
    const Rt = 3e3;

    function At(tt, pt) {
      return tt >= pt - Rt
    }

    function bt(tt, pt) {
      var ht;
      const Rt = (0, Lt.useRef)(performance.now()),
        bt = (0, Lt.useRef)(pt);
      !pt && bt.current && (Rt.current = performance.now()), bt.current = pt;
      const Ut = (0, Lt.useRef)(null);
      return tt && At(tt.at, Rt.current) && (Ut.current = {
        diedAt: Rt.current,
        wire: tt.wire
      }), (null === (ht = Ut.current) || void 0 === ht ? void 0 : ht.diedAt) === Rt.current ? Ut.current.wire : null
    }
  },
  43692: (tt, pt, ht) => {
    ht.d(pt, {
      d: () => Gt
    });
    var Lt = ht(64),
      Rt = ht(37614),
      At = ht(2169);
    const bt = "--clientGameKillfeedOffset",
      Ut = .3;

    function Gt(tt, pt) {
      (0, Lt.useLayoutEffect)((() => {
        if (!tt || null === pt) return;
        let ht = null;
        const Lt = tt => {
            ht = tt, null === tt ? document.body.style.removeProperty(bt) : document.body.style.setProperty(bt, `${tt}px`)
          },
          Gt = () => {
            var pt;
            const bt = document.querySelector(".InGameUi .Killfeed");
            if (!bt) return void Lt(null);
            const Gt = Ut * (0, At.getRemInPx)(),
              et = bt.getBoundingClientRect().top - (null !== (pt = ht) && void 0 !== pt ? pt : Gt);
            Lt(Math.max(Math.ceil(Gt), Math.ceil(tt.getBoundingClientRect().bottom + Rt.c - et)))
          },
          et = new ResizeObserver(Gt);
        et.observe(tt);
        const kt = document.querySelector(`.InGameUi .${Rt.i}`);
        return kt && et.observe(kt), Gt(), window.addEventListener("resize", Gt), () => {
          et.disconnect(), window.removeEventListener("resize", Gt), Lt(null)
        }
      }), [tt, pt])
    }
  },
  43698: (tt, pt, ht) => {
    ht.d(pt, {
      c: () => Rt
    });
    var Lt = ht(64);

    function Rt(tt) {
      const [pt, ht] = (0, Lt.useReducer)((tt => tt + 1), 0);
      (0, Lt.useEffect)((() => {
        const pt = tt - performance.now();
        if (0 === tt || pt <= 0) return;
        const Lt = window.setTimeout(ht, Math.ceil(pt));
        return () => {
          window.clearTimeout(Lt)
        }
      }), [tt, pt])
    }
  },
  43641: (tt, pt, ht) => {
    ht.d(pt, {
      d: () => Ut,
      h: () => At,
      i: () => bt,
      k: () => Lt,
      l: () => Rt
    });
    const Lt = "lobbyMapVote";

    function Rt(tt, pt) {
      const ht = tt.reduce(((tt, pt) => tt + pt[5]), 0);
      return 0 === ht ? 0 === tt.length ? 0 : Math.round(100 / tt.length) : Math.round(tt[pt][5] / ht * 100)
    }
    const At = "lobbyMapAdd",
      bt = "lobbyMapAddShown",
      Ut = "addMapToVote"
  }
};
Object.freeze(modules);
for (const tt in modules) Object.freeze(modules[tt]);