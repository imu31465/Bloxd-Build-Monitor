export const id = 207;
export const ids = [207];
export const modules = {
  41765: (YY, QY, bY) => {
    bY.d(QY, {
      c: () => qY
    });
    var lY = bY(11855),
      HY = bY(2596),
      vY = bY(1897);

    function qY(YY) {
      (0, HY.c)("shotDamageToShow", YY);
      const QY = (0, lY.h)(YY);
      (0, vY.e)("yourAttackHit", QY), (0, vY.e)("localGunHitmarker", YY), (0, vY.e)("damagedByOtherPlayer", QY)
    }
  },
  41707: (YY, QY, bY) => {
    bY.d(QY, {
      c: () => VY
    });
    var lY = bY(124),
      HY = bY(16),
      vY = bY(2596),
      qY = bY(1760),
      BY = bY(1968);

    function VY() {
      const YY = (0, BY.useNavigatePreserveSearch)(),
        {
          gameNameWithVariation: QY,
          review: bY
        } = (0, vY.k)("connectedGame");
      return () => {
        bY ? (0, BY.navigateToHomePage)() : (0, qY.mb)((() => {
          (0, HY.l)("inGameReplay"), YY((0, lY.b)(QY))
        }), "video_start")
      }
    }
  },
  43848: (YY, QY, bY) => {
    function lY(YY) {
      return "CubeBlock" === YY || "SlabBlock" === YY || "StairsBlock" === YY
    }

    function HY(YY) {
      return lY(YY) || "TwoDBlock" === YY
    }
    bY.d(QY, {
      c: () => lY,
      g: () => HY
    })
  },
  12001: (YY, QY, bY) => {
    bY.d(QY, {
      e: () => VY
    });
    var lY = bY(16),
      HY = bY(2875),
      vY = bY(1776),
      qY = bY(1843),
      BY = bY(6356);
    const VY = async () => {
      if ((0, qY.k)()) {
        if (!0 !== await vY.NotificationProvider.showPromptPopup({
            title: "controller:menusLeaveGameTitle",
            confirmText: "controller:menusLeaveGameLeave",
            cancelText: "controller:menusLeaveGameStay",
            destructive: !0
          }).getResult() || "inGame" !== lY.d.get("gameState")) return
      }
      const YY = await (0, BY.d)();
      "stay" !== YY && "inGame" === lY.d.get("gameState") && ("save" === YY && (0, BY.j)(), (0, HY.f)())
    }
  },
  65624: (YY, QY, bY) => {
    bY.d(QY, {
      c: () => Yb
    });
    var lY = bY(64);
    const HY = "bedwarsLobby";
    var vY = bY(4196),
      qY = bY(65626),
      BY = bY(1391),
      VY = bY.n(BY),
      yY = bY(438),
      pY = bY(425),
      ZY = bY(717),
      fY = bY(1393),
      CY = bY(12001),
      oY = bY(2596),
      FY = bY(1813),
      xY = bY(2503),
      KY = bY(1900),
      eY = bY(1517),
      DY = bY(65636),
      GY = bY(65643),
      AY = bY(2676),
      LY = bY(41727),
      mY = bY(65646),
      PY = bY(38435),
      rY = bY(1418);
    const jY = "bedwarsOverlays:",
      cY = {
        void: `${jY}diedVoid`,
        fall: `${jY}diedFall`,
        mob: `${jY}diedMob`,
        other: "respawnPage:youDied"
      };

    function hY(YY, QY) {
      return YY(cY["player" === QY ? "other" : QY])
    }

    function wY(YY, QY) {
      const [, bY, lY, HY, vY] = QY;
      return "spectated" === bY ? "" === HY ? YY(`${jY}matchOver`) : YY(`${jY}teamWins`, {
        team: (0, PY.n)(YY, HY)
      }) : "win" === bY ? YY(`${jY}victory`) : 0 === lY || vY.length <= 2 ? YY(`${jY}defeat`) : YY(`${jY}placeTitle`, {
        place: String(lY)
      })
    }

    function dY(YY) {
      var QY;
      const bY = null === (QY = (0, mY.f)(YY, "hud").wire) || void 0 === QY ? void 0 : QY[0],
        {
          wire: lY,
          lobbyAt: HY
        } = (0, mY.f)(YY, "roundEnd"),
        vY = (0, LY.f)(HY) > 0;
      return "ended" === bY && "roundEnd" === lY[0] && "spectated" !== lY[1] && vY ? lY : null
    }

    function gY(YY) {
      let {
        result: QY
      } = YY;
      const {
        t: bY
      } = (0, eY.B)(), lY = QY[3];
      return (0, rY.jsxs)("div", {
        className: VY()("BedwarsResultHeading", {
          Won: "win" === QY[1]
        }),
        children: [(0, rY.jsx)("div", {
          className: "BedwarsResultHeadingTitle FullyFancyText",
          children: wY(bY, QY)
        }), "" !== lY && (0, rY.jsx)("div", {
          className: "BedwarsResultHeadingWinner SmallTextBold",
          style: (0, PY.r)(lY),
          children: bY(`${jY}teamWins`, {
            team: (0, PY.n)(bY, lY)
          })
        })]
      })
    }

    function zY(YY) {
      let {
        team: QY,
        gone: bY = !1
      } = YY;
      return (0, rY.jsx)("span", {
        className: VY()("BedwarsBedIcon", {
          Gone: bY
        }),
        children: (0, rY.jsx)(AY.d, {
          itemName: (0, PY.f)(QY),
          amount: 0
        })
      })
    }

    function iY(YY) {
      var QY;
      let {
        store: bY,
        titleKey: lY
      } = YY;
      const {
        t: HY
      } = (0, eY.B)(), qY = (0, mY.f)(bY, "leaderboard"), BY = (0, mY.f)(bY, "spectators"), pY = (0, GY.m)(), [, ZY = "", oY = "", xY = "", , AY = []] = null !== (QY = (0, mY.f)(bY, "hud").wire) && void 0 !== QY ? QY : [], LY = AY.filter((YY => YY[3] > 0)), cY = (0, PY.I)(LY, xY);
      return (0, rY.jsx)(DY.j, {
        titleId: "bedwarsBoardTitle",
        title: HY(`${jY}${lY}`),
        className: VY()("BedwarsBoard", {
          BedwarsBoardCols3: OY(AY.length)
        }),
        leading: (0, rY.jsxs)(KY.R, {
          className: "BedwarsBoardLeave",
          onClick: () => {
            (0, CY.e)()
          },
          children: [(0, rY.jsx)(FY.e, {
            name: "arrow-left"
          }), " ", HY(`${jY}leave`)]
        }),
        meta: (0, rY.jsxs)(rY.Fragment, {
          children: [ZY && (0, rY.jsx)("span", {
            children: ZY
          }), oY && (0, rY.jsx)("span", {
            className: "BedwarsBoardMutation",
            children: oY
          })]
        }),
        footer: (0, rY.jsxs)(rY.Fragment, {
          children: [(0, rY.jsx)("span", {
            className: "BedwarsBoardWatching",
            children: BY.length > 0 && (0, rY.jsxs)(rY.Fragment, {
              children: [(0, rY.jsx)(FY.e, {
                name: "eye"
              }), " ", HY(`${jY}watching`, {
                count: BY.length
              }), " ", (0, rY.jsx)("span", {
                className: "BedwarsBoardWatchingNames",
                children: BY.map(pY).join(", ")
              })]
            })
          }), (0, rY.jsx)(KY.e, {
            onClick: () => {
              (0, vY.r)(), fY.c.openPage(yY.n.LOBBY_LEADERBOARD)
            },
            children: HY(`${jY}lobbyAndPlayers`)
          })]
        }),
        children: cY.map((YY => (0, rY.jsx)(uY, {
          team: YY,
          mine: YY[0] === xY,
          rows: qY.filter((QY => QY[2] === YY[0]))
        }, YY[0])))
      })
    }

    function uY(YY) {
      let {
        team: [QY, bY, lY, , HY],
        mine: vY,
        rows: qY
      } = YY;
      const {
        t: BY
      } = (0, eY.B)(), yY = (0, GY.m)(), pY = (0, GY.k)(), ZY = (0, oY.k)("lobbyLeaderboardRows"), fY = (0, oY.k)("players"), CY = [{
        key: "name",
        header: (0, rY.jsxs)("span", {
          className: "MatchBoardTeam",
          children: [(0, rY.jsxs)("span", {
            className: "BedwarsBoardTeamName",
            children: [(0, rY.jsx)(zY, {
              team: QY,
              gone: "gone" === bY
            }), (0, PY.n)(BY, QY), vY && (0, rY.jsxs)("span", {
              className: "MatchBoardYou",
              children: [" \xb7 ", BY(`${jY}you`)]
            })]
          }), (0, rY.jsxs)("span", {
            className: "BedwarsBoardBed",
            children: ["gone" !== bY && (0, rY.jsxs)(rY.Fragment, {
              children: [(0, rY.jsx)(FY.e, {
                name: "check"
              }), " ", BY(`${jY}bed`)]
            }), "gone" === bY && !HY && BY(`${jY}alive`, {
              players: String(lY)
            }), "gone" === bY && HY && BY(`${jY}out`)]
          })]
        })
      }, {
        key: "kills",
        header: (0, rY.jsx)("abbr", {
          title: BY(`${jY}kills`),
          children: BY(`${jY}killsShort`)
        })
      }, {
        key: "finalKills",
        header: (0, rY.jsx)("abbr", {
          title: BY(`${jY}finalKills`),
          children: BY(`${jY}finalKillsShort`)
        })
      }, {
        key: "beds",
        header: (0, rY.jsx)("abbr", {
          title: BY(`${jY}bedsBroken`),
          children: BY(`${jY}bedsShort`)
        })
      }];
      return (0, rY.jsx)(DY.g, {
        card: !0,
        className: VY()("BedwarsBoardCard", {
          Mine: vY
        }),
        columns: CY,
        teamStyle: (0, PY.r)(QY),
        rows: qY,
        getRowKey: YY => YY[0],
        renderRow: YY => {
          let [QY, bY, , lY, HY, vY, qY] = YY;
          return (0, rY.jsx)(DY.e, {
            playerId: QY,
            name: WY(fY.byId[QY], yY(bY)),
            mine: QY === pY,
            dead: "alive" !== qY,
            note: tY(ZY[QY]),
            values: [lY, HY, vY]
          })
        }
      })
    }

    function OY(YY) {
      return 3 === YY || 5 === YY || 6 === YY
    }

    function WY(YY, QY) {
      var bY;
      if ((null === YY || void 0 === YY ? void 0 : YY.name) !== QY) return QY;
      const lY = null === (bY = YY.cosmetics) || void 0 === bY ? void 0 : bY.nameColour;
      return (0, rY.jsx)(xY.b, {
        text: (0, pY.o)(YY.ranks, QY, lY === ZY.e ? void 0 : lY)
      })
    }

    function tY(YY) {
      var QY, bY;
      const lY = null === YY || void 0 === YY || null === (QY = YY.values) || void 0 === QY ? void 0 : QY.rank,
        HY = null === YY || void 0 === YY || null === (bY = YY.values) || void 0 === bY ? void 0 : bY.mmrDisplay;
      return void 0 === lY || void 0 === HY ? null : (0, rY.jsxs)(rY.Fragment, {
        children: [(0, rY.jsx)(xY.b, {
          text: lY
        }), " \xb7 ", (0, rY.jsx)(xY.b, {
          text: HY
        })]
      })
    }
    var EY = bY(65649);
    const UY = ["bedDestroyed", "teamEliminated", "upgrade", "alarm", "death"];

    function NY(YY) {
      return `bedwars:${YY}`
    }
    class IY extends mY.b {
      constructor() {
        super(NY, {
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
      eZ(YY, QY) {
        switch (YY) {
          case "bedwarsHud":
            return this.receiveHud(QY), !0;
          case HY: {
            const YY = QY;
            return this.set("lobby", {
              wire: YY,
              startsAt: "lobby" === YY[0] ? (0, EY.e)(YY[2], this.get("lobby").startsAt) : 0
            }), !0
          }
          case "bedwarsRoundEnd": {
            const YY = QY;
            return this.set("roundEnd", {
              wire: YY,
              lobbyAt: "roundEnd" === YY[0] ? performance.now() + YY[9] : 0
            }), !0
          }
          case "bedwarsLeaderboard": {
            const [YY, bY] = QY;
            return this.set("leaderboard", YY), this.set("spectators", bY), !0
          }
          case "bedwarsEvent":
            return this.receiveEvent(QY), !0;
          default:
            return !1
        }
      }
      receiveHud(YY) {
        var QY, bY;
        const lY = this.get("hud"),
          HY = (null === (QY = lY.wire) || void 0 === QY ? void 0 : QY[0]) === YY[0];
        if (lY.wire && !HY && "lobby" === YY[0]) {
          for (const YY of UY) this.set(YY, null);
          this.set("eliminations", [])
        }
        const vY = new Map(HY && lY.wire ? lY.wire[6].map(((YY, QY) => {
            let [bY] = YY;
            return [bY, lY.scheduleAt[QY]]
          })) : []),
          [qY, BY] = YY[7],
          VY = YY[8],
          yY = HY ? null === (bY = lY.wire) || void 0 === bY ? void 0 : bY[8] : null,
          pY = null !== VY && (null === yY || void 0 === yY ? void 0 : yY[0]) === VY[0] && yY[1] === VY[1];
        this.set("hud", {
          wire: YY,
          scheduleAt: YY[6].map((YY => {
            var QY;
            let [bY, lY] = YY;
            return (0, EY.e)(lY, null !== (QY = vY.get(bY)) && void 0 !== QY ? QY : 0)
          })),
          shrinkAt: "scheduled" === qY ? (0, EY.e)(BY, lY.shrinkAt) : 0,
          matchEventAt: null === VY ? 0 : (0, EY.e)(VY[2], pY ? lY.matchEventAt : 0)
        })
      }
      receiveEvent(YY) {
        switch (YY[0]) {
          case "finalKill":
            this.set("finalKills", [...this.get("finalKills").slice(-11), this.entry(YY)]);
            break;
          case "bedDestroyed":
            this.set("bedDestroyed", this.entry(YY));
            break;
          case "teamEliminated": {
            const QY = this.entry(YY);
            this.set("teamEliminated", QY), this.set("eliminations", [...this.get("eliminations"), QY]);
            break
          }
          case "upgrade":
            this.set("upgrade", this.entry(YY));
            break;
          case "alarm":
            this.set("alarm", this.entry(YY));
            break;
          case "death":
            this.set("death", this.entry(YY))
        }
      }
    }
    var sY = bY(65651),
      nY = bY(65658),
      MY = bY(65664);

    function aY(YY) {
      let {
        store: QY,
        votes: bY,
        mode: lY
      } = YY;
      const HY = (0, mY.f)(QY, "lobby");
      if ("lobby" !== HY.wire[0]) return null;
      const vY = HY.wire;
      return (0, rY.jsx)(sY.b, {
        status: (0, rY.jsx)(XY, {
          wire: vY,
          startsAt: HY.startsAt
        }),
        cards: vY[7].length > 0 && (0, rY.jsx)(MY.d, {
          maps: vY[7],
          myVoteWeight: vY[8],
          mapAdd: vY[9],
          votes: bY,
          imageDir: lY.mapImageDir,
          className: "BedwarsVoteStrip",
          mutationLabel: YY => "" === YY ? null : YY
        })
      })
    }
    const XY = (0, lY.memo)((function(YY) {
      let {
        wire: QY,
        startsAt: bY
      } = YY;
      const [, lY, , HY, vY, qY, BY] = QY, {
        t: VY
      } = (0, eY.B)();
      return (0, rY.jsxs)(nY.k, {
        waiting: "waiting" === lY,
        startsAt: bY,
        children: [qY.length > 0 && (0, rY.jsxs)("span", {
          className: "BedwarsLobbyTeams",
          children: [(0, rY.jsx)("span", {
            className: "BedwarsLobbyPads",
            children: qY.map((YY => {
              let [QY, bY, lY] = YY;
              return (0, rY.jsx)(nY.e, {
                className: "BedwarsLobbyPad",
                label: BY === QY ? (0, PY.n)(VY, QY) : void 0,
                title: (0, PY.n)(VY, QY),
                count: bY,
                cap: lY,
                mine: BY === QY,
                style: (0, PY.r)(QY)
              }, QY)
            }))
          }), (0, rY.jsx)(nY.o, {
            onPad: "" !== BY
          })]
        }), 0 === qY.length && (0, rY.jsx)(nY.h, {
          count: HY,
          max: vY
        })]
      })
    }));
    var TY = bY(1897),
      RY = bY(41519),
      SY = bY(16),
      JY = bY(2656),
      kY = bY(1587),
      YQ = bY(38720),
      QQ = bY(1436),
      bQ = bY(1197),
      lQ = bY(65670),
      HQ = bY(65675);
    const vQ = {
      offsetVar: "--clientGameToastsOffset",
      gapRem: .6,
      find: YY => {
        const QY = document.querySelector(YQ.l);
        return QY && (0, YQ.D)(QY, YY) ? QY : null
      },
      watch: YQ.l
    };
    var qQ = bY(65680);

    function BQ(YY) {
      let {
        moments: QY
      } = YY;
      const {
        t: bY
      } = (0, eY.B)(), {
        isTouchScreen: lY
      } = (0, SY.o)(["isTouchScreen"]), {
        bedLost: HY,
        stamp: vY
      } = QY;
      return (0, rY.jsxs)(rY.Fragment, {
        children: [null !== HY && (0, rY.jsx)("div", {
          className: "BedwarsBedLostEdge"
        }, HY), null !== vY && (0, rY.jsx)(qQ.c, {
          place: lY ? "BelowCrosshair" : "OverHotbar",
          children: (0, rY.jsxs)("div", {
            className: "BedwarsFinalKillStamp",
            children: [(0, rY.jsxs)("b", {
              className: "SmallTextBold",
              children: [(0, rY.jsx)(FY.e, {
                name: "skull"
              }), bY(`${PY.d}finalKill`)]
            }), (0, rY.jsx)("span", {
              className: "SmallTextBold",
              children: vY.victimName
            })]
          }, vY.id)
        })]
      })
    }

    function VQ(YY) {
      let {
        myTeam: QY
      } = YY;
      const {
        t: bY
      } = (0, eY.B)();
      return (0, rY.jsxs)("div", {
        className: "BedwarsBedLostBanner",
        children: [(0, rY.jsxs)("div", {
          className: "BedwarsBedLostTitle FullyFancyText",
          children: [(0, rY.jsx)("span", {
            className: "BedwarsBedLostItem",
            children: (0, rY.jsx)(AY.d, {
              itemName: (0, PY.f)(QY),
              amount: 0
            })
          }), bY(`${PY.d}yourBedDestroyed`)]
        }), (0, rY.jsx)("div", {
          className: "BedwarsBedLostSub SmallTextBold",
          children: bY(`${PY.d}noMoreRespawns`)
        })]
      })
    }

    function yQ(YY) {
      let {
        hud: QY,
        wire: bY,
        moments: HY,
        matchEvents: vY,
        onToastsUnder: qY
      } = YY;
      const [BY, yY] = (0, lY.useState)(null), [pY, ZY] = (0, lY.useState)(null), {
        top: fY
      } = (0, YQ.N)(pY, BY), {
        isTouchScreen: CY
      } = (0, SY.o)(["isTouchScreen"]), oY = (0, bQ.n)(QQ.p) && CY;
      (0, lQ.d)(pY, fY),
      function(YY, QY, bY) {
        (0, HQ.d)(YY, QY, vQ, bY && (YY => {
          bY(null !== YY && (0, YQ.H)(YY.part, YY.rect))
        }))
      }(pY, fY, qY);
      const [, , , FY, , xY, KY, eY, DY] = bY, GY = null !== HY.toast && (0, rY.jsx)(FQ, {
        toast: HY.toast
      }, `toast-${HY.toast.id}`), AY = "scheduled" === eY[0] && (0 === KY.length || QY.shrinkAt < QY.scheduleAt[0]);
      return (0, rY.jsxs)("div", {
        ref: yY,
        className: "BedwarsTopHud",
        style: null === fY ? void 0 : {
          top: fY
        },
        children: [(0, rY.jsxs)("div", {
          ref: ZY,
          className: "BedwarsTopStatus",
          children: [(0, rY.jsx)("div", {
            className: "BedwarsTeamStrip",
            children: (0, PY.I)(xY, FY).map((YY => (0, rY.jsx)(pQ, {
              team: YY,
              mine: YY[0] === FY,
              flashing: HY.flashes.has(YY[0])
            }, YY[0])))
          }), (0, rY.jsxs)("div", {
            className: VY()("BedwarsPhaseRow", {
              Events: vY
            }),
            children: [KY.length > 0 && !AY && (0, rY.jsx)(ZQ, {
              phase: KY[0][0],
              endsAt: QY.scheduleAt[0]
            }), "collapsing" === eY[0] && (0, rY.jsx)(CQ, {
              endsAt: 0
            }), AY && (0, rY.jsx)(CQ, {
              endsAt: QY.shrinkAt
            }), null !== DY && (0, rY.jsx)(fQ, {
              matchEvent: DY,
              endsAt: QY.matchEventAt
            })]
          }), oY && (0, rY.jsxs)("div", {
            className: "BedwarsToastSlot",
            children: [(0, rY.jsx)(FQ, {
              toast: oQ,
              sizer: !0
            }), GY]
          })]
        }), null !== HY.bedLost && (0, rY.jsx)(VQ, {
          myTeam: FY
        }, `bed-${HY.bedLost}`), !oY && GY]
      })
    }

    function pQ(YY) {
      let {
        team: QY,
        mine: bY,
        flashing: lY
      } = YY;
      const {
        t: HY
      } = (0, eY.B)(), {
        isTouchScreen: vY
      } = (0, SY.o)(["isTouchScreen"]), [qY, BY, yY, pY, ZY] = QY, fY = "gone" !== BY;
      return (0, rY.jsxs)("div", {
        className: VY()("BedwarsTeamChip", {
          Mine: bY,
          Out: ZY,
          NoBed: !fY && !ZY,
          Flash: lY
        }),
        style: (0, PY.r)(qY),
        children: [ZY && (0, rY.jsx)(FY.e, {
          name: "xmark",
          className: "BedwarsTeamChipX"
        }), !ZY && fY && (0, rY.jsx)("span", {
          className: "BedwarsTeamChipBed",
          children: (0, rY.jsx)(AY.d, {
            itemName: (0, PY.f)(qY),
            amount: 0
          })
        }), !ZY && !fY && (0, rY.jsx)("span", {
          className: "BedwarsTeamChipCount",
          children: yY
        }), !ZY && pY > 1 && (0, rY.jsx)("span", {
          className: "BedwarsTeamChipPips",
          children: Array.from({
            length: pY
          }, ((YY, QY) => (0, rY.jsx)("i", {
            className: VY()({
              On: QY < yY
            })
          }, QY)))
        }), bY && !vY && (0, rY.jsx)("span", {
          className: "BedwarsYouTag",
          children: HY(`${PY.d}you`)
        })]
      })
    }

    function ZQ(YY) {
      let {
        phase: QY,
        endsAt: bY
      } = YY;
      const {
        t: lY
      } = (0, eY.B)(), HY = (0, LY.f)(bY), vY = (0, PY.E)(QY);
      return (0, rY.jsxs)(kY.c, {
        level: 3,
        surface: "hud",
        className: VY()("BedwarsPhaseChip SmallTextBold", {
          Red: "bedsGone" === QY,
          Pulse: HY <= 10
        }),
        children: [null !== vY && (0, rY.jsx)("span", {
          className: "BedwarsPhaseItem",
          children: (0, rY.jsx)(AY.d, {
            itemName: vY,
            amount: 0
          })
        }), null === vY && (0, rY.jsx)(FY.e, {
          name: (0, PY.A)(QY),
          className: "BedwarsPhaseIcon"
        }), (0, rY.jsx)("span", {
          children: (0, PY.j)(lY, QY)
        }), (0, rY.jsx)("b", {
          children: (0, LY.c)(HY)
        })]
      })
    }

    function fQ(YY) {
      let {
        matchEvent: QY,
        endsAt: bY
      } = YY;
      const {
        t: lY
      } = (0, eY.B)(), HY = (0, LY.f)(bY), [vY, qY, , BY, yY] = QY, pY = lY(`${PY.d}matchEvent_${vY}`), ZY = "running" === qY;
      return (0, rY.jsxs)(kY.c, {
        level: 3,
        surface: "hud",
        className: VY()("BedwarsPhaseChip BedwarsEventChip SmallTextBold", {
          Pulse: !ZY && HY <= 10
        }),
        style: {
          "--event": yY
        },
        children: [(0, rY.jsx)("span", {
          className: "BedwarsEventIcon",
          children: (0, rY.jsx)(JY.c, {
            icon: BY,
            style: {
              color: yY,
              fontSize: "1em"
            }
          })
        }), !ZY && (0, rY.jsx)("span", {
          children: lY(`${PY.d}matchEventIn`, {
            name: pY
          })
        }), ZY && (0, rY.jsxs)(rY.Fragment, {
          children: [(0, rY.jsx)("span", {
            className: "BedwarsEventName",
            children: pY
          }), (0, rY.jsx)(FY.e, {
            name: "shield-halved",
            className: "BedwarsEventSafeIcon"
          }), (0, rY.jsx)("span", {
            className: "BedwarsEventSafe",
            children: lY(`${PY.d}bedsSafe`)
          })]
        }), (0, rY.jsx)("b", {
          children: (0, LY.c)(HY)
        })]
      })
    }

    function CQ(YY) {
      let {
        endsAt: QY
      } = YY;
      const {
        t: bY
      } = (0, eY.B)(), lY = (0, LY.f)(QY);
      return (0, rY.jsxs)(kY.c, {
        level: 3,
        surface: "hud",
        className: VY()("BedwarsPhaseChip Red SmallTextBold", {
          Pulse: 0 !== QY && lY <= 10
        }),
        children: [(0, rY.jsx)(FY.e, {
          name: "triangle-exclamation",
          className: "BedwarsPhaseIcon"
        }), (0, rY.jsx)("span", {
          children: bY(0 === QY ? `${PY.d}arenaCollapsing` : `${PY.d}arenaCollapse`)
        }), 0 !== QY && (0, rY.jsx)("b", {
          children: (0, LY.c)(lY)
        })]
      })
    }
    const oQ = {
      id: 0,
      at: 0,
      accent: {
        tone: "Red"
      },
      iconItem: (0, PY.f)("Red"),
      title: "\xa0",
      sub: ""
    };

    function FQ(YY) {
      let {
        toast: QY,
        sizer: bY = !1
      } = YY;
      const {
        accent: lY,
        iconItem: HY,
        icon: vY = "arrow-up",
        title: qY,
        sub: BY
      } = QY, yY = "team" in lY ? lY.team : null;
      return (0, rY.jsxs)("div", {
        className: VY()("BedwarsToast SmallTextBold", "tone" in lY ? lY.tone : "Team", {
          BedwarsToastSizer: bY
        }),
        style: null === yY ? void 0 : (0, PY.r)(yY),
        "aria-hidden": bY || void 0,
        children: [null !== HY && (0, rY.jsx)("span", {
          className: "BedwarsToastItem",
          children: (0, rY.jsx)(AY.d, {
            itemName: HY,
            amount: 0
          })
        }), null === HY && (0, rY.jsx)(FY.e, {
          name: vY,
          className: "BedwarsToastIcon"
        }), (0, rY.jsx)("span", {
          className: "BedwarsToastTitle",
          children: qY
        }), "" !== BY && (0, rY.jsx)("span", {
          className: "BedwarsToastSub",
          children: BY
        })]
      })
    }
    var xQ = bY(1406),
      KQ = bY(4158),
      eQ = bY(41701),
      DQ = bY(65685);
    const GQ = "BedwarsWalletAboveBars";
    let AQ = 1;

    function LQ() {
      const YY = (0, KQ.k)("currencyAmounts");
      return YY ? (0, rY.jsx)(eQ.g, {
        placement: "statBars",
        children: (0, rY.jsx)(mQ, {
          currencies: YY
        })
      }) : null
    }

    function mQ(YY) {
      let {
        currencies: QY
      } = YY;
      const [bY, HY] = (0, lY.useState)(null), [vY, qY] = (0, lY.useState)(null), BY = function(YY, QY) {
        const [bY, HY] = (0, lY.useState)(!1);
        return (0, lY.useLayoutEffect)((() => {
          const bY = null === YY || void 0 === YY ? void 0 : YY.closest(".BottomScreenStatBarList");
          if (!YY || !QY || !bY) return;
          const lY = () => {
            const lY = bY.getBoundingClientRect(),
              vY = bY.querySelector(".BottomScreenStatBarWrapper"),
              qY = lY.left + QY.getBoundingClientRect().width,
              BY = vY ? vY.getBoundingClientRect().left - 8 : lY.right;
            HY(BY - qY < YY.scrollWidth)
          };
          lY();
          const vY = new ResizeObserver(lY);
          vY.observe(bY), vY.observe(YY), vY.observe(QY);
          const qY = new MutationObserver(lY);
          return qY.observe(bY, {
            childList: !0
          }), () => {
            vY.disconnect(), qY.disconnect()
          }
        }), [YY, QY]), (0, lY.useEffect)((() => (document.body.classList.toggle(GQ, bY), () => {
          document.body.classList.remove(GQ)
        })), [bY]), bY
      }(bY, vY), pY = function(YY) {
        const QY = (0, oY.h)("inventory", PY.x),
          bY = (0, lY.useRef)(!1);
        null === QY ? bY.current = !1 : !bY.current && (0, PY.y)(YY, QY) && (bY.current = !0);
        const HY = bY.current ? QY : null;
        return (0, lY.useMemo)((() => (0, PY.M)(YY, HY)), [YY, HY])
      }(QY), ZY = function(YY) {
        var QY, bY;
        const HY = (0, xQ.k)((0, fY.h)(), yY.n.SHOP),
          [vY, qY] = (0, lY.useState)([]),
          BY = (0, lY.useRef)({}),
          VY = (0, lY.useRef)({}),
          pY = (0, lY.useRef)(0);
        (0, lY.useEffect)((() => {
          let QY = !1;
          for (const lY of PY.c) {
            const vY = YY[lY],
              qY = BY.current[lY];
            var bY;
            if (BY.current[lY] = vY, void 0 !== qY && vY > qY && !HY) VY.current[lY] = (null !== (bY = VY.current[lY]) && void 0 !== bY ? bY : 0) + vY - qY, QY = !0
          }
          QY && (window.clearTimeout(pY.current), pY.current = window.setTimeout((() => {
            const YY = performance.now(),
              QY = PY.c.flatMap((QY => {
                var bY;
                const lY = null !== (bY = VY.current[QY]) && void 0 !== bY ? bY : 0;
                return lY > 0 ? [{
                  id: AQ++,
                  currency: QY,
                  amount: lY,
                  until: YY + 1200
                }] : []
              }));
            VY.current = {}, qY((bY => [...bY.filter((QY => {
              let {
                until: bY
              } = QY;
              return bY > YY
            })), ...QY]))
          }), 600))
        }), [YY, HY]), (0, lY.useEffect)((() => () => {
          window.clearTimeout(pY.current)
        }), []);
        const ZY = performance.now(),
          CY = vY.filter((YY => {
            let {
              until: QY
            } = YY;
            return QY > ZY
          }));
        return (0, DQ.c)(null !== (QY = null === (bY = CY[0]) || void 0 === bY ? void 0 : bY.until) && void 0 !== QY ? QY : 0), CY
      }((0, lY.useMemo)((() => (0, PY.M)(QY, null)), [QY]));
      return (0, rY.jsxs)(rY.Fragment, {
        children: [(0, rY.jsx)("span", {
          ref: qY,
          className: "BedwarsWalletReach"
        }), (0, rY.jsx)("div", {
          ref: HY,
          className: VY()("BedwarsWallet", {
            AboveBars: BY
          }),
          children: PY.c.map((YY => {
            const QY = pY[YY];
            return (0, rY.jsxs)(kY.c, {
              level: 3,
              surface: "hud",
              className: VY()("BedwarsWalletChip", {
                Zero: 0 === QY
              }),
              children: [(0, rY.jsx)("span", {
                className: "BedwarsWalletIcon",
                children: (0, rY.jsx)(AY.d, {
                  itemName: YY,
                  amount: 0
                })
              }), (0, rY.jsx)("span", {
                className: "BedwarsWalletAmount SmallTextBold",
                children: QY
              }), ZY.filter((QY => QY.currency === YY)).map((YY => (0, rY.jsx)("span", {
                className: "BedwarsWalletFloater SmallTextBold",
                children: `+${YY.amount}`
              }, YY.id)))]
            }, YY)
          }))
        })]
      })
    }
    var PQ = bY(41765),
      rQ = bY(65694);
    const jQ = {
      shown: null,
      waiting: []
    };

    function cQ(YY) {
      if (YY.length <= 4) return YY;
      const QY = YY.reduce(((YY, QY) => QY.at < YY.at ? QY : YY));
      return YY.filter((YY => YY !== QY))
    }
    let hQ = 1;

    function wQ(YY, QY) {
      var bY, HY;
      const {
        t: vY
      } = (0, eY.B)(), qY = (0, GY.m)(), BY = (0, GY.k)(), [VY, yY] = (0, lY.useState)(jQ), pY = (0, lY.useRef)(0), ZY = (0, lY.useRef)(0);
      (0, lY.useEffect)((() => {
        if (QY) return () => {
          ZY.current = performance.now()
        }
      }), [QY]);
      const [, fY] = (0, lY.useReducer)((YY => YY + 1), 0), [CY, FY] = (0, lY.useState)(new Map), [xY, KY] = (0, lY.useState)(null), [DY, AY] = (0, lY.useState)(null), LY = (0, lY.useRef)(null);
      LY.current ??= dQ(YY.get("hud"));
      const mY = YY => {
        const QY = performance.now();
        yY((bY => function(YY, QY) {
          return {
            ...YY,
            waiting: cQ([...YY.waiting, QY])
          }
        }(bY, {
          ...YY,
          id: hQ++,
          at: QY
        })))
      };
      (0, PQ.c)((() => {
        const YY = performance.now(),
          QY = pY.current <= YY;
        pY.current = YY + 4e3, QY && fY()
      }));
      const rY = YY => {
          FY((QY => new Map(QY).set(YY, performance.now() + 1600)))
        },
        cY = (0, lY.useRef)(null);
      (0, oY.c)("localPlayerAliveSet", (QY => {
        var bY;
        if (!QY) return void(cY.current ??= performance.now());
        const lY = YY.get("death"),
          HY = cY.current;
        if (cY.current = null, null === HY || !lY || !(0, rQ.d)(lY.at, HY)) return;
        const [, BY, VY, ZY, fY, CY, , , oY] = lY.wire;
        if (oY || "match" !== (null === (bY = YY.get("hud").wire) || void 0 === bY ? void 0 : bY[0])) return;
        const FY = "player" === BY && "" !== VY,
          xY = {
            id: hQ++,
            at: performance.now(),
            accent: FY ? {
              team: fY
            } : {
              tone: "Red"
            },
            iconItem: FY && "" !== CY ? CY : null,
            icon: "skull",
            title: FY ? vY("respawnPage:killedBy", {
              name: qY(ZY)
            }) : hY(vY, BY),
            sub: FY ? CY : "" === ZY ? "" : vY(`${jY}lastHitBy`, {
              name: qY(ZY)
            })
          };
        pY.current = 0, yY((YY => function(YY, QY) {
          return {
            shown: {
              toast: QY,
              until: QY.at + 3e3
            },
            waiting: YY.waiting
          }
        }(YY, xY)))
      })), (0, TY.e)(NY("bedDestroyed"), (YY => {
        if (!YY) return;
        const [, QY, bY, , lY, , HY] = YY.wire;
        HY ? KY({
          until: performance.now() + 2500,
          value: YY.seq
        }) : (rY(QY), "phase" !== bY && mY({
          accent: {
            team: QY
          },
          iconItem: (0, PY.f)(QY),
          title: vY(`${PY.d}bedDestroyed`, {
            team: (0, PY.n)(vY, QY)
          }),
          sub: "" === lY ? "" : vY(`${PY.d}byPlayer`, {
            name: qY(lY)
          })
        }))
      })), (0, TY.e)(NY("teamEliminated"), (QY => {
        var bY;
        const lY = null === (bY = YY.get("hud").wire) || void 0 === bY ? void 0 : bY[3];
        if (!QY || QY.wire[1] === lY) return;
        const HY = QY.wire[1];
        rY(HY), mY({
          accent: {
            team: HY
          },
          iconItem: (0, PY.f)(HY),
          title: vY(`${PY.d}teamEliminated`, {
            team: (0, PY.n)(vY, HY)
          }),
          sub: ""
        })
      })), (0, TY.e)(NY("finalKills"), (YY => {
        const QY = YY.at(-1);
        QY && QY.wire[1] === BY && AY({
          until: performance.now() + 1800,
          value: {
            id: QY.seq,
            victimName: qY(QY.wire[5])
          }
        })
      })), (0, TY.e)(NY("upgrade"), (YY => {
        if (!YY) return;
        const [, QY, bY, lY, HY] = YY.wire;
        if (QY === BY) return;
        const VY = (0, PY.t)(vY, lY, HY);
        mY({
          accent: {
            tone: "Cyan"
          },
          iconItem: null,
          title: "" === QY ? vY(`${PY.d}upgradeFree`, {
            upgrade: VY
          }) : vY(`${PY.d}upgradeBought`, {
            name: qY(bY),
            upgrade: VY
          }),
          sub: ""
        })
      })), (0, TY.e)(NY("hud"), (YY => {
        var QY;
        const bY = dQ(YY),
          lY = performance.now();
        if ("match" === (null === (QY = YY.wire) || void 0 === QY ? void 0 : QY[0]))
          for (const [qY, BY] of null !== (HY = LY.current) && void 0 !== HY ? HY : []) {
            var HY;
            !bY.has(qY) && BY <= lY + 2e3 && mY({
              accent: {
                tone: "bedsGone" === qY ? "Red" : "Cyan"
              },
              iconItem: (0, PY.E)(qY),
              title: (0, PY.j)(vY, qY),
              sub: vY(`${PY.d}phaseReached_${qY}`)
            })
          }
        LY.current = bY
      }));
      const wY = performance.now(),
        dY = pY.current > wY,
        gY = dY || QY,
        {
          shown: zY
        } = VY,
        iY = null !== zY && zY.until > wY;
      (0, lY.useEffect)((() => {
        const YY = performance.now();
        yY((bY => function(YY, QY, bY) {
          const {
            shown: lY,
            waiting: HY
          } = YY, vY = null !== lY && lY.until > QY;
          if (bY > QY) return vY ? {
            shown: null,
            waiting: cQ([lY.toast, ...HY])
          } : YY;
          if (vY) return YY;
          const qY = HY.filter((YY => {
            let {
              at: lY
            } = YY;
            return QY - Math.max(lY, bY) < 15e3
          }));
          if (0 === qY.length) return null === lY && 0 === HY.length ? YY : jQ;
          const [BY, ...VY] = qY;
          return {
            shown: {
              toast: BY,
              until: QY + (VY.length > 0 ? 2e3 : 3e3)
            },
            waiting: VY
          }
        }(bY, YY, QY ? 1 / 0 : Math.max(pY.current, ZY.current))))
      }), [VY, iY, dY, QY]);
      const uY = new Map([...CY].filter((YY => {
          let [, QY] = YY;
          return QY > wY
        }))),
        OY = [iY ? zY.until : 0, ...uY.values(), null !== (bY = null === xY || void 0 === xY ? void 0 : xY.until) && void 0 !== bY ? bY : 0, null !== (HY = null === DY || void 0 === DY ? void 0 : DY.until) && void 0 !== HY ? HY : 0, dY && VY.waiting.length > 0 ? pY.current : 0].filter((YY => YY > wY));
      return (0, DQ.c)(OY.length > 0 ? Math.min(...OY) : 0), {
        toast: iY && !gY ? zY.toast : null,
        flashes: uY,
        bedLost: xY && xY.until > wY ? xY.value : null,
        stamp: DY && DY.until > wY ? DY.value : null
      }
    }

    function dQ(YY) {
      var QY, bY;
      return new Map((null !== (QY = null === (bY = YY.wire) || void 0 === bY ? void 0 : bY[6]) && void 0 !== QY ? QY : []).map(((QY, bY) => {
        let [lY] = QY;
        return [lY, YY.scheduleAt[bY]]
      })))
    }

    function gQ(YY) {
      let {
        store: QY,
        mode: bY
      } = YY;
      const HY = (0, mY.f)(QY, "hud"),
        vY = (0, GY.l)(),
        [qY, BY] = (0, lY.useState)(!1),
        VY = wQ(QY, qY),
        {
          t: yY
        } = (0, eY.B)();
      ! function(YY, QY) {
        (0, lY.useEffect)((() => (0, RY.s)({
          mark: (bY, lY) => function(YY, QY, bY, lY) {
            const HY = null === QY.victim.id ? (0, PY.F)(QY.withItem) : null;
            if (null !== HY) return {
              tag: null,
              className: "BedwarsBedRow",
              victimName: lY(`${PY.d}bedRow`, {
                team: (0, PY.n)(lY, HY)
              })
            };
            const vY = QY.killer.id !== QY.victim.id && YY.get("leaderboard").some((YY => {
              let [bY] = YY;
              return bY === QY.killer.id
            }));
            return YY.get("finalKills").some((YY => {
              let {
                at: lY,
                wire: HY
              } = YY;
              return HY[4] === QY.victim.id && (!vY || HY[1] === QY.killer.id) && Math.abs(lY - bY) < 1e3
            })) ? {
              tag: lY(`${PY.d}finalTag`),
              className: null,
              victimName: null
            } : null
          }(YY, bY, lY, QY)
        })), [YY, QY]), (0, TY.e)(NY("finalKills"), RY.m)
      }(QY, yY);
      const pY = HY.wire;
      if (!pY || "match" !== pY[0] || vY) return null;
      const ZY = pY[4];
      return (0, rY.jsxs)("div", {
        className: "BedwarsHud",
        children: [(0, rY.jsx)(yQ, {
          hud: HY,
          wire: pY,
          moments: VY,
          matchEvents: bY.matchEvents,
          onToastsUnder: BY
        }), !ZY && (0, rY.jsxs)(rY.Fragment, {
          children: [bY.wallet && (0, rY.jsx)(LQ, {}), (0, rY.jsx)(BQ, {
            moments: VY
          })]
        })]
      })
    }
    var zQ = bY(65698),
      iQ = bY(38718),
      uQ = bY(65704);

    function OQ(YY) {
      var QY;
      let {
        store: bY,
        state: lY,
        noTierLossKey: HY
      } = YY;
      const {
        t: vY
      } = (0, eY.B)(), qY = (0, GY.m)(), BY = (0, rQ.g)((0, mY.f)(bY, "death"), lY.alive), yY = (0, mY.f)(bY, "hud").wire, pY = dY(bY);
      (0, iQ.g)(lY.showing);
      const [, ZY = "other", fY = "", CY = "", oY = "", FY = "", xY = []] = null !== BY && void 0 !== BY ? BY : [], KY = "player" === ZY && "" !== fY, DY = null === yY || void 0 === yY || null === (QY = yY[5].find((YY => {
        let [QY] = YY;
        return QY === yY[3]
      }))) || void 0 === QY ? void 0 : QY[1], LY = KY && (0, rY.jsxs)(rY.Fragment, {
        children: [FY && (0, rY.jsxs)(rY.Fragment, {
          children: [(0, rY.jsx)("span", {
            className: "BedwarsDeathItem",
            children: (0, rY.jsx)(AY.d, {
              itemName: FY,
              amount: 0
            })
          }), (0, rY.jsx)("span", {
            children: FY
          }), (0, rY.jsx)("span", {
            children: "\xb7"
          })]
        }), (0, rY.jsx)(zY, {
          team: oY
        }), (0, rY.jsx)("span", {
          children: (0, PY.n)(vY, oY)
        })]
      }), cY = !KY && "" !== CY && vY(`${jY}lastHitBy`, {
        name: qY(CY)
      });
      return (0, rY.jsxs)("div", {
        className: "BedwarsDeathCard MatchDeathCard",
        style: KY ? (0, PY.r)(oY) : void 0,
        children: [pY && (0, rY.jsx)(kY.c, {
          level: 2,
          surface: "panel",
          className: "BedwarsDeathResult",
          children: (0, rY.jsx)(gY, {
            result: pY
          })
        }), (0, rY.jsx)(uQ.d, {
          killerId: KY ? fY : null,
          eyebrow: KY && vY(`${jY}killedBy`),
          title: KY ? qY(CY) : hY(vY, ZY),
          detail: LY || cY,
          state: lY
        }), (0, rY.jsxs)("div", {
          className: "BedwarsDeathLife",
          children: [yY && DY && (0, rY.jsxs)(kY.c, {
            as: "span",
            level: 2,
            surface: "card",
            className: VY()("BedwarsDeathChip SmallTextBold", "gone" === DY ? "Bad" : "Good"),
            children: [(0, rY.jsx)(zY, {
              team: yY[3],
              gone: "gone" === DY
            }), vY("gone" === DY ? `${jY}bedGoneLastLife` : `${jY}bedSafe`)]
          }), BY && xY.map((YY => (0, rY.jsx)(WQ, {
            loss: YY
          }, YY[0]))), BY && 0 === xY.length && (0, rY.jsx)(kY.c, {
            as: "span",
            level: 2,
            surface: "card",
            className: "BedwarsDeathChip SmallTextBold Dim",
            children: vY(`${jY}${HY}`)
          })]
        }), (0, rY.jsx)("div", {
          className: "BedwarsDeathStatus FullyFancyText",
          children: lY.status
        })]
      })
    }

    function WQ(YY) {
      let {
        loss: [QY, bY, lY]
      } = YY;
      const {
        t: HY
      } = (0, eY.B)();
      return (0, rY.jsxs)(kY.c, {
        as: "span",
        level: 2,
        surface: "card",
        className: "BedwarsDeathChip SmallTextBold",
        children: ["" !== lY && (0, rY.jsx)("span", {
          className: "BedwarsDeathItem",
          children: (0, rY.jsx)(AY.d, {
            itemName: `${lY} ${QY}`,
            amount: 0
          })
        }), HY(`${jY}tool_${QY}`), ": ", (0, rY.jsx)("s", {
          children: bY
        }), "" !== lY && ` \u2192 ${lY}`]
      })
    }

    function tQ(YY) {
      var QY;
      let {
        store: bY,
        actions: HY,
        showing: vY
      } = YY;
      const {
        t: qY
      } = (0, eY.B)(), BY = (0, mY.f)(bY, "hud").wire, VY = (0, mY.f)(bY, "eliminations"), yY = (0, mY.f)(bY, "leaderboard"), pY = dY(bY), ZY = (0, GY.k)(), [fY, CY] = (0, lY.useState)(null);
      (0, lY.useLayoutEffect)((() => {
        const YY = null === fY || void 0 === fY ? void 0 : fY.parentElement;
        if (!fY || !YY) return;
        const QY = () => {
          YY.style.setProperty("--bwCardWidth", `${fY.offsetWidth+1}px`);
          const QY = [...YY.querySelectorAll(".RespawnActionLabel")].some((YY => YY.offsetHeight > 1.6 * parseFloat(getComputedStyle(YY).fontSize)));
          YY.classList.toggle("BedwarsEliminatedWrapped", QY)
        };
        QY();
        const bY = new ResizeObserver(QY);
        bY.observe(fY), bY.observe(YY);
        const lY = YY.querySelector(".BedwarsEliminatedActions");
        return lY && bY.observe(lY), () => {
          bY.disconnect()
        }
      }), [fY]);
      const oY = null !== BY && (null !== pY || "match" === BY[0] && BY[4]) && "" !== BY[3];
      if ((0, iQ.g)(vY && oY), !BY || !oY) return (0, rY.jsx)(rY.Fragment, {
        children: HY
      });
      const xY = BY[3],
        KY = null === (QY = VY.find((YY => YY.wire[1] === xY))) || void 0 === QY ? void 0 : QY.wire,
        DY = yY.find((YY => YY[0] === ZY));
      return (0, rY.jsxs)("div", {
        className: "BedwarsEliminated",
        children: [(0, rY.jsxs)(kY.c, {
          level: 2,
          surface: "panel",
          ref: CY,
          className: "BedwarsEliminatedCard",
          children: [pY && (0, rY.jsx)(gY, {
            result: pY
          }), !pY && (0, rY.jsxs)(rY.Fragment, {
            children: [(0, rY.jsxs)("div", {
              className: "BedwarsEliminatedTitle FullyFancyText",
              children: [(0, rY.jsx)(FY.e, {
                name: "skull"
              }), qY(`${jY}eliminated`)]
            }), (0, rY.jsxs)("div", {
              className: "BedwarsEliminatedPlace FullyFancyText",
              children: [KY && (0, rY.jsxs)(rY.Fragment, {
                children: ["#", KY[2], " ", (0, rY.jsx)("span", {
                  children: qY(`${jY}ofTeams`, {
                    teams: String(KY[3])
                  })
                })]
              }), !KY && (0, rY.jsx)("span", {
                children: qY(`${jY}teamPlaysOn`)
              })]
            })]
          }), DY && (0, rY.jsxs)("div", {
            className: "BedwarsEliminatedStats",
            children: [(0, rY.jsx)(GY.h, {
              surface: "card",
              value: String(DY[4]),
              label: qY(`${jY}finalKills`)
            }), (0, rY.jsx)(GY.h, {
              surface: "card",
              value: String(DY[5]),
              label: qY(`${jY}bedsBroken`)
            }), (0, rY.jsx)(GY.h, {
              surface: "card",
              value: String(DY[3]),
              label: qY(`${jY}kills`)
            })]
          })]
        }), (0, rY.jsx)("div", {
          className: "BedwarsEliminatedActions",
          children: HY
        })]
      })
    }
    var EQ = bY(2875),
      UQ = bY(38665),
      NQ = bY(6337),
      IQ = bY(41707),
      sQ = bY(38365),
      nQ = bY(6682),
      MQ = bY(65708);

    function aQ(YY) {
      var QY;
      let {
        store: bY
      } = YY;
      const HY = (0, mY.f)(bY, "roundEnd"),
        [vY, , , qY = ""] = null !== (QY = (0, mY.f)(bY, "hud").wire) && void 0 !== QY ? QY : [],
        BY = (0, oY.k)("localPlayerAlive"),
        VY = (0, LY.f)(HY.lobbyAt),
        yY = (0, GY.l)(),
        [pY, ZY] = (0, lY.useState)(0),
        {
          isUiHidden: fY
        } = (0, SY.o)(["isUiHidden"]),
        CY = !1 === (0, NQ.g)(),
        FY = "roundEnd" === HY.wire[0] && "ended" === vY && BY && VY > 0 && !yY && pY !== HY.lobbyAt && !fY && CY;
      return (0, iQ.r)(FY), (0, rY.jsx)(sQ.b, {
        showing: FY,
        globallyUniqueKey: "BedwarsResults",
        children: "roundEnd" === HY.wire[0] && (0, rY.jsx)(XQ, {
          wire: HY.wire,
          myTeam: qY,
          secondsLeft: VY,
          close: () => {
            ZY(HY.lobbyAt)
          }
        })
      })
    }

    function XQ(YY) {
      let {
        wire: QY,
        myTeam: bY,
        secondsLeft: HY,
        close: vY
      } = YY;
      const {
        t: qY
      } = (0, eY.B)(), BY = (0, IQ.c)(), yY = (0, UQ.m)(), [pY] = (0, lY.useState)((() => performance.now())), ZY = (0, iQ.o)(pY), [, fY, , CY, oY, xY, DY, AY, LY, mY] = QY;
      return (0, rY.jsx)(nQ.c, {
        close: vY,
        togglePointerLock: !1,
        closeOnPressBackground: !1,
        className: "BedwarsResultsScreen MatchResultsScreen",
        children: (0, rY.jsxs)("section", {
          className: VY()("BedwarsResults", "win" === fY ? "Won" : "Lost"),
          role: "dialog",
          "aria-modal": "true",
          "aria-labelledby": "bedwarsResultsTitle",
          children: [(0, rY.jsxs)("header", {
            id: "bedwarsResultsTitle",
            className: "BedwarsResultsTop",
            children: [(0, rY.jsx)(GY.g, {
              children: wY(qY, QY)
            }), "spectated" !== fY && "" !== CY && (0, rY.jsx)("div", {
              className: "BedwarsResultsWhy SmallTextBold",
              style: (0, PY.r)(CY),
              children: qY(`${jY}teamWins`, {
                team: (0, PY.n)(qY, CY)
              })
            })]
          }), (0, rY.jsxs)("div", {
            className: "BedwarsResultsMid",
            children: [xY && (0, rY.jsx)(TQ, {
              mvp: xY
            }), "spectated" !== fY && (0, rY.jsxs)("div", {
              className: "BedwarsResultsYou",
              children: [(0, rY.jsx)(GY.h, {
                surface: "hud",
                value: String(AY),
                label: qY(`${jY}finalKills`)
              }), (0, rY.jsx)(GY.h, {
                surface: "hud",
                value: String(LY),
                label: qY(`${jY}bedsBroken`)
              }), (0, rY.jsx)(GY.h, {
                surface: "hud",
                value: String(DY),
                label: qY(`${jY}kills`)
              })]
            }), oY.length > 0 && (0, rY.jsx)("ol", {
              className: "BedwarsResultsPlaces",
              children: oY.map((YY => (0, rY.jsx)(RQ, {
                entry: YY,
                mine: YY[0] === bY && "spectated" !== fY
              }, YY[0])))
            })]
          }), (0, rY.jsxs)("div", {
            className: "BedwarsResultsActions",
            children: [(0, rY.jsxs)(KY.R, {
              onClick: EQ.f,
              disabled: !ZY,
              touchPressOn: "pointerup",
              children: [(0, rY.jsx)(FY.e, {
                name: "door-open"
              }), " ", qY(`${jY}leave`)]
            }), (0, rY.jsx)(KY.e, {
              onClick: vY,
              disabled: !ZY,
              touchPressOn: "pointerup",
              children: qY("sessionBasedGame:stayInLobby")
            }), (0, rY.jsxs)(KY.n, {
              className: "BedwarsResultsPlayAgain",
              onClick: BY,
              disabled: !ZY,
              padDefaultFocus: !0,
              touchPressOn: "pointerup",
              children: [(0, rY.jsx)(MQ.b, {
                secondsLeft: HY,
                totalSeconds: Math.round(mY / 1e3),
                done: !1
              }), qY("respawnPage:playAgain")]
            })]
          }), null !== yY && (0, rY.jsx)(UQ.i, {
            offer: yY
          })]
        })
      })
    }

    function TQ(YY) {
      let {
        mvp: [QY, bY, lY, , , HY, vY]
      } = YY;
      const {
        t: qY
      } = (0, eY.B)(), BY = (0, GY.m)();
      return (0, rY.jsxs)(kY.c, {
        level: 3,
        surface: "panel",
        className: "BedwarsResultsMvp",
        style: (0, PY.r)(lY),
        children: [(0, rY.jsx)("span", {
          className: "BedwarsResultsCrown",
          children: (0, rY.jsx)(FY.e, {
            name: "crown"
          })
        }), (0, rY.jsx)("div", {
          className: "BedwarsResultsMvpHead",
          children: (0, rY.jsx)(GY.d, {
            playerId: QY
          })
        }), (0, rY.jsx)("div", {
          className: "BedwarsResultsMvpLabel SmallTextBold",
          children: qY(`${jY}mvp`)
        }), (0, rY.jsx)("div", {
          className: "BedwarsResultsMvpName SmallTextBold",
          children: BY(bY)
        }), (0, rY.jsx)("div", {
          className: "BedwarsResultsMvpStats SmallTextBold",
          children: qY(`${jY}mvpStats`, {
            finalKills: String(HY),
            beds: String(vY)
          })
        })]
      })
    }

    function RQ(YY) {
      let {
        entry: [QY, bY],
        mine: lY
      } = YY;
      const {
        t: HY
      } = (0, eY.B)();
      return (0, rY.jsxs)("li", {
        className: VY()("BedwarsResultsPlace SmallTextBold", {
          Mine: lY
        }),
        style: (0, PY.r)(QY),
        children: [(0, rY.jsxs)("span", {
          className: "BedwarsResultsPlaceNumber",
          children: ["#", bY]
        }), (0, rY.jsx)(zY, {
          team: QY
        }), (0, rY.jsx)("span", {
          className: "BedwarsResultsPlaceTeam",
          children: (0, PY.n)(HY, QY)
        })]
      })
    }

    function SQ(YY) {
      var QY, bY;
      let {
        store: HY,
        mode: qY
      } = YY;
      const BY = "lobby" !== (null !== (QY = null === (bY = (0, mY.f)(HY, "hud").wire) || void 0 === bY ? void 0 : bY[0]) && void 0 !== QY ? QY : "lobby");
      return (0, zQ.b)(BY), (0, lY.useEffect)((() => {
        const YY = (0, vY.T)((YY => (0, rY.jsx)(OQ, {
            store: HY,
            state: YY,
            noTierLossKey: qY.noTierLossKey
          })), {
            closesOnRespawn: !0
          }),
          QY = (0, vY.L)(((YY, QY) => (0, rY.jsx)(tQ, {
            store: HY,
            actions: YY,
            showing: QY
          })));
        return () => {
          YY(), QY()
        }
      }), [HY, qY.noTierLossKey]), (0, rY.jsx)(aQ, {
        store: HY
      })
    }

    function JQ(YY) {
      return (0, rY.jsxs)(rY.Fragment, {
        children: [(0, rY.jsx)(gQ, {
          ...YY
        }), (0, rY.jsx)(SQ, {
          ...YY
        }), (0, rY.jsx)(aY, {
          ...YY
        })]
      })
    }
    const kQ = "BedwarsUi";
    class Yb {
      constructor(YY) {
        this.mode = YY, this.store = new IY, this.votes = null, this.unregisterUi = null
      }
      open(YY) {
        let QY = arguments.length > 1 && void 0 !== arguments[1] ? arguments[1] : null;
        document.body.classList.add(kQ);
        const bY = (0, qY.f)(YY);
        this.votes = bY, this.unregisterUi = (0, vY.X)((0, lY.createElement)(lY.Fragment, null, (0, lY.createElement)(JQ, {
          store: this.store,
          votes: bY,
          mode: this.mode
        }), QY), {
          content: (0, lY.createElement)(iY, {
            store: this.store,
            titleKey: this.mode.boardTitleKey
          })
        })
      }
      close() {
        var YY, QY;
        document.body.classList.remove(kQ), null === (YY = this.unregisterUi) || void 0 === YY || YY.call(this), this.unregisterUi = null, null === (QY = this.votes) || void 0 === QY || QY.dispose(), this.votes = null
      }
      eZ(YY, QY) {
        if (this.store.eZ(YY, QY) && YY === HY) {
          var bY;
          const YY = this.store.get("lobby").wire;
          null === (bY = this.votes) || void 0 === bY || bY.onCards("lobby" === YY[0] ? YY[7] : [])
        }
      }
    }
  },
  38435: (YY, QY, bY) => {
    bY.d(QY, {
      A: () => CY,
      E: () => fY,
      F: () => VY,
      I: () => pY,
      M: () => eY,
      c: () => vY,
      d: () => HY,
      f: () => BY,
      j: () => ZY,
      n: () => yY,
      r: () => qY,
      t: () => FY,
      x: () => xY,
      y: () => DY
    });
    var lY = bY(446);
    const HY = "bedwarsHud:",
      vY = ["Coal", "Iron Bar", "Diamond", "Moonstone"];

    function qY(YY) {
      if ("" !== YY) return {
        "--team": (0, lY.U)(YY),
        "--teamText": (0, lY.V)(YY)
      }
    }

    function BY(YY) {
      return `${(0,lY.R)(YY)} Bed`
    }

    function VY(YY) {
      const QY = /^_?(\w+) Bed$/.exec(YY);
      return QY ? (0, lY.J)(QY[1]) : null
    }

    function yY(YY, QY) {
      return YY(`${HY}team_${QY}`)
    }

    function pY(YY, QY) {
      return [...YY.filter((YY => {
        let [bY] = YY;
        return bY === QY
      })), ...YY.filter((YY => {
        let [bY] = YY;
        return bY !== QY
      }))]
    }

    function ZY(YY, QY) {
      return YY(`${HY}phase_${QY}`)
    }

    function fY(YY) {
      switch (YY) {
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

    function CY(YY) {
      return "slowerRespawns" === YY ? "hourglass" : "shield-halved"
    }
    const oY = new Set(["armour", "damage", "generator", "fortune", "bedTrap"]);

    function FY(YY, QY, bY) {
      return oY.has(QY) ? YY(`${HY}upgrade_${QY}`, {
        level: (0, lY.M)(bY)
      }) : YY("alarm" === QY && bY >= 2 ? `${HY}upgrade_recallAlarm` : `${HY}upgrade_${QY}`)
    }

    function xY(YY) {
      return YY.chest ? null : vY.map((QY => {
        let bY = 0;
        for (const HY of YY.player) {
          var lY;
          if ((null === HY || void 0 === HY ? void 0 : HY.name) === QY) bY += null !== (lY = HY.amount) && void 0 !== lY ? lY : 1
        }
        return bY
      })).join(",")
    }

    function KY(YY) {
      return YY.split(",").map(Number)
    }

    function eY(YY, QY) {
      const bY = null === QY ? void 0 : KY(QY);
      return Object.fromEntries(vY.map(((QY, lY) => {
        var HY;
        const vY = YY[QY],
          qY = null !== (HY = null === vY || void 0 === vY ? void 0 : vY.amount) && void 0 !== HY ? HY : 0,
          BY = null === vY || void 0 === vY ? void 0 : vY.inventoryAmount;
        return [QY, bY && void 0 !== BY ? Math.max(0, qY + bY[lY] - BY) : qY]
      })))
    }

    function DY(YY, QY) {
      const bY = KY(QY);
      return vY.every(((QY, lY) => {
        var HY;
        return (null === (HY = YY[QY]) || void 0 === HY ? void 0 : HY.inventoryAmount) === bY[lY]
      }))
    }
  },
  65618: (YY, QY, bY) => {
    bY.d(QY, {
      c: () => BY
    });
    var lY = bY(446),
      HY = bY(41980),
      vY = bY(43848);
    const qY = ["Leaf Bed", "_Leaf Bed Head", ...lY.Pc.flatMap((YY => [`${YY} Bed`, `_${YY} Bed Head`, `${YY} Strongbed`, `_${YY} Strongbed Head`]))];

    function BY() {
      let YY;
      return {
        onCreate(QY) {
          YY = QY
        },
        altVetoBlocks: qY,
        onPlayerAttemptAltAction(QY, bY, lY, qY, BY, VY) {
          var yY;
          if ((0, HY.c)(YY.getMetaInfo(BY).rootName) && !YY.isEntityInteractable(VY) && (0, vY.g)(null === (yY = YY.wR(QY)) || void 0 === yY ? void 0 : yY.typeObj.type)) return "preventAction"
        }
      }
    }
  },
  41980: (YY, QY, bY) => {
    function lY(YY) {
      return YY.includes("Leaf Bed")
    }

    function HY(YY) {
      return / Bed(?: Head)?(?:\||$)/.test(YY) && !lY(YY)
    }

    function vY(YY) {
      return YY.includes(" Strongbed")
    }

    function qY(YY) {
      return lY(YY) || HY(YY) || vY(YY)
    }
    bY.d(QY, {
      c: () => qY,
      g: () => lY,
      j: () => vY,
      m: () => HY
    })
  }
};
Object.freeze(modules);
for (const YY in modules) Object.freeze(modules[YY]);