export const id = 207;
export const ids = [207];
export const modules = {
  41431: (OO, yO, EO) => {
    EO.d(yO, {
      d: () => nO
    });
    var kO = EO(11602),
      LO = EO(2498),
      zO = EO(1759);

    function nO(OO) {
      (0, LO.c)("shotDamageToShow", OO);
      const yO = (0, kO.g)(OO);
      (0, zO.g)("yourAttackHit", yO), (0, zO.g)("localGunHitmarker", OO), (0, zO.g)("damagedByOtherPlayer", yO)
    }
  },
  41371: (OO, yO, EO) => {
    EO.d(yO, {
      c: () => BO
    });
    var kO = EO(109),
      LO = EO(21),
      zO = EO(2498),
      nO = EO(1603),
      dO = EO(1829);

    function BO() {
      const OO = (0, dO.useNavigatePreserveSearch)(),
        {
          gameNameWithVariation: yO,
          review: EO
        } = (0, zO.k)("connectedGame");
      return () => {
        EO ? (0, dO.navigateToHomePage)() : (0, nO.hb)((() => {
          (0, LO.n)("inGameReplay"), OO((0, kO.b)(yO))
        }), "video_start")
      }
    }
  },
  43530: (OO, yO, EO) => {
    function kO(OO) {
      return "CubeBlock" === OO || "SlabBlock" === OO || "StairsBlock" === OO
    }

    function LO(OO) {
      return kO(OO) || "TwoDBlock" === OO
    }
    EO.d(yO, {
      c: () => kO,
      e: () => LO
    })
  },
  11756: (OO, yO, EO) => {
    EO.d(yO, {
      e: () => BO
    });
    var kO = EO(21),
      LO = EO(2772),
      zO = EO(1631),
      nO = EO(1693),
      dO = EO(6191);
    const BO = async () => {
      if ((0, nO.k)()) {
        if (!0 !== await zO.NotificationProvider.showPromptPopup({
            title: "controller:menusLeaveGameTitle",
            confirmText: "controller:menusLeaveGameLeave",
            cancelText: "controller:menusLeaveGameStay",
            destructive: !0
          }).getResult() || "inGame" !== kO.e.get("gameState")) return
      }
      const OO = await (0, dO.e)();
      "stay" !== OO && "inGame" === kO.e.get("gameState") && ("save" === OO && (0, dO.m)(), (0, LO.c)())
    }
  },
  65188: (OO, yO, EO) => {
    EO.d(yO, {
      e: () => OE
    });
    var kO = EO(58);
    const LO = "bedwarsLobby";
    var zO = EO(4114),
      nO = EO(65196),
      dO = EO(1230),
      BO = EO.n(dO),
      HO = EO(399),
      QO = EO(393),
      hO = EO(681),
      VO = EO(1235),
      tO = EO(11756),
      gO = EO(2498),
      wO = EO(1674),
      bO = EO(2391),
      DO = EO(1768),
      UO = EO(1358),
      RO = EO(65209),
      KO = EO(65211),
      cO = EO(2574),
      FO = EO(41397),
      fO = EO(65219),
      GO = EO(38137),
      ZO = EO(1265);
    const vO = "bedwarsOverlays:",
      JO = {
        void: `${vO}diedVoid`,
        fall: `${vO}diedFall`,
        mob: `${vO}diedMob`,
        other: "respawnPage:youDied"
      };

    function pO(OO, yO) {
      return OO(JO["player" === yO ? "other" : yO])
    }

    function mO(OO, yO) {
      const [, EO, kO, LO, zO] = yO;
      return "spectated" === EO ? "" === LO ? OO(`${vO}matchOver`) : OO(`${vO}teamWins`, {
        team: (0, GO.n)(OO, LO)
      }) : "win" === EO ? OO(`${vO}victory`) : 0 === kO || zO.length <= 2 ? OO(`${vO}defeat`) : OO(`${vO}placeTitle`, {
        place: String(kO)
      })
    }

    function jO(OO) {
      var yO;
      const EO = null === (yO = (0, fO.h)(OO, "hud").wire) || void 0 === yO ? void 0 : yO[0],
        {
          wire: kO,
          lobbyAt: LO
        } = (0, fO.h)(OO, "roundEnd"),
        zO = (0, FO.j)(LO) > 0;
      return "ended" === EO && "roundEnd" === kO[0] && "spectated" !== kO[1] && zO ? kO : null
    }

    function sO(OO) {
      let {
        result: yO
      } = OO;
      const {
        t: EO
      } = (0, UO.B)(), kO = yO[3];
      return (0, ZO.jsxs)("div", {
        className: BO()("BedwarsResultHeading", {
          Won: "win" === yO[1]
        }),
        children: [(0, ZO.jsx)("div", {
          className: "BedwarsResultHeadingTitle FullyFancyText",
          children: mO(EO, yO)
        }), "" !== kO && (0, ZO.jsx)("div", {
          className: "BedwarsResultHeadingWinner SmallTextBold",
          style: (0, GO.p)(kO),
          children: EO(`${vO}teamWins`, {
            team: (0, GO.n)(EO, kO)
          })
        })]
      })
    }

    function oO(OO) {
      let {
        team: yO,
        gone: EO = !1
      } = OO;
      return (0, ZO.jsx)("span", {
        className: BO()("BedwarsBedIcon", {
          Gone: EO
        }),
        children: (0, ZO.jsx)(cO.c, {
          itemName: (0, GO.h)(yO),
          amount: 0
        })
      })
    }

    function iO(OO) {
      var yO;
      let {
        store: EO,
        titleKey: kO
      } = OO;
      const {
        t: LO
      } = (0, UO.B)(), nO = (0, fO.h)(EO, "leaderboard"), dO = (0, fO.h)(EO, "spectators"), QO = (0, KO.m)(), [, hO = "", gO = "", bO = "", , cO = []] = null !== (yO = (0, fO.h)(EO, "hud").wire) && void 0 !== yO ? yO : [], FO = cO.filter((OO => OO[3] > 0)), JO = (0, GO.I)(FO, bO);
      return (0, ZO.jsx)(RO.j, {
        titleId: "bedwarsBoardTitle",
        title: LO(`${vO}${kO}`),
        className: BO()("BedwarsBoard", {
          BedwarsBoardCols3: TO(cO.length)
        }),
        leading: (0, ZO.jsxs)(DO.N, {
          className: "BedwarsBoardLeave",
          onClick: () => {
            (0, tO.e)()
          },
          children: [(0, ZO.jsx)(wO.c, {
            name: "arrow-left"
          }), " ", LO(`${vO}leave`)]
        }),
        meta: (0, ZO.jsxs)(ZO.Fragment, {
          children: [hO && (0, ZO.jsx)("span", {
            children: hO
          }), gO && (0, ZO.jsx)("span", {
            className: "BedwarsBoardMutation",
            children: gO
          })]
        }),
        footer: (0, ZO.jsxs)(ZO.Fragment, {
          children: [(0, ZO.jsx)("span", {
            className: "BedwarsBoardWatching",
            children: dO.length > 0 && (0, ZO.jsxs)(ZO.Fragment, {
              children: [(0, ZO.jsx)(wO.c, {
                name: "eye"
              }), " ", LO(`${vO}watching`, {
                count: dO.length
              }), " ", (0, ZO.jsx)("span", {
                className: "BedwarsBoardWatchingNames",
                children: dO.map(QO).join(", ")
              })]
            })
          }), (0, ZO.jsx)(DO.d, {
            onClick: () => {
              (0, zO.k)(), VO.c.openPage(HO.m.LOBBY_LEADERBOARD)
            },
            children: LO(`${vO}lobbyAndPlayers`)
          })]
        }),
        children: JO.map((OO => (0, ZO.jsx)(lO, {
          team: OO,
          mine: OO[0] === bO,
          rows: nO.filter((yO => yO[2] === OO[0]))
        }, OO[0])))
      })
    }

    function lO(OO) {
      let {
        team: [yO, EO, kO, , LO],
        mine: zO,
        rows: nO
      } = OO;
      const {
        t: dO
      } = (0, UO.B)(), HO = (0, KO.m)(), QO = (0, KO.j)(), hO = (0, gO.k)("lobbyLeaderboardRows"), VO = (0, gO.k)("players"), tO = [{
        key: "name",
        header: (0, ZO.jsxs)("span", {
          className: "MatchBoardTeam",
          children: [(0, ZO.jsxs)("span", {
            className: "BedwarsBoardTeamName",
            children: [(0, ZO.jsx)(oO, {
              team: yO,
              gone: "gone" === EO
            }), (0, GO.n)(dO, yO), zO && (0, ZO.jsxs)("span", {
              className: "MatchBoardYou",
              children: [" \xb7 ", dO(`${vO}you`)]
            })]
          }), (0, ZO.jsxs)("span", {
            className: "BedwarsBoardBed",
            children: ["gone" !== EO && (0, ZO.jsxs)(ZO.Fragment, {
              children: [(0, ZO.jsx)(wO.c, {
                name: "check"
              }), " ", dO(`${vO}bed`)]
            }), "gone" === EO && !LO && dO(`${vO}alive`, {
              players: String(kO)
            }), "gone" === EO && LO && dO(`${vO}out`)]
          })]
        })
      }, {
        key: "kills",
        header: (0, ZO.jsx)("abbr", {
          title: dO(`${vO}kills`),
          children: dO(`${vO}killsShort`)
        })
      }, {
        key: "finalKills",
        header: (0, ZO.jsx)("abbr", {
          title: dO(`${vO}finalKills`),
          children: dO(`${vO}finalKillsShort`)
        })
      }, {
        key: "beds",
        header: (0, ZO.jsx)("abbr", {
          title: dO(`${vO}bedsBroken`),
          children: dO(`${vO}bedsShort`)
        })
      }];
      return (0, ZO.jsx)(RO.f, {
        card: !0,
        className: BO()("BedwarsBoardCard", {
          Mine: zO
        }),
        columns: tO,
        teamStyle: (0, GO.p)(yO),
        rows: nO,
        getRowKey: OO => OO[0],
        renderRow: OO => {
          let [yO, EO, , kO, LO, zO, nO] = OO;
          return (0, ZO.jsx)(RO.c, {
            playerId: yO,
            name: uO(VO.byId[yO], HO(EO)),
            mine: yO === QO,
            dead: "alive" !== nO,
            note: qO(hO[yO]),
            values: [kO, LO, zO]
          })
        }
      })
    }

    function TO(OO) {
      return 3 === OO || 5 === OO || 6 === OO
    }

    function uO(OO, yO) {
      var EO;
      if ((null === OO || void 0 === OO ? void 0 : OO.name) !== yO) return yO;
      const kO = null === (EO = OO.cosmetics) || void 0 === EO ? void 0 : EO.nameColour;
      return (0, ZO.jsx)(bO.b, {
        text: (0, QO.r)(OO.ranks, yO, kO === hO.e ? void 0 : kO)
      })
    }

    function qO(OO) {
      var yO, EO;
      const kO = null === OO || void 0 === OO || null === (yO = OO.values) || void 0 === yO ? void 0 : yO.rank,
        LO = null === OO || void 0 === OO || null === (EO = OO.values) || void 0 === EO ? void 0 : EO.mmrDisplay;
      return void 0 === kO || void 0 === LO ? null : (0, ZO.jsxs)(ZO.Fragment, {
        children: [(0, ZO.jsx)(bO.b, {
          text: kO
        }), " \xb7 ", (0, ZO.jsx)(bO.b, {
          text: LO
        })]
      })
    }
    var xO = EO(65224);
    const NO = ["bedDestroyed", "teamEliminated", "upgrade", "alarm", "death"];

    function IO(OO) {
      return `bedwars:${OO}`
    }
    class YO extends fO.d {
      constructor() {
        super(IO, {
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
      Th(OO, yO) {
        switch (OO) {
          case "bedwarsHud":
            return this.receiveHud(yO), !0;
          case LO: {
            const OO = yO;
            return this.set("lobby", {
              wire: OO,
              startsAt: "lobby" === OO[0] ? (0, xO.d)(OO[2], this.get("lobby").startsAt) : 0
            }), !0
          }
          case "bedwarsRoundEnd": {
            const OO = yO;
            return this.set("roundEnd", {
              wire: OO,
              lobbyAt: "roundEnd" === OO[0] ? performance.now() + OO[9] : 0
            }), !0
          }
          case "bedwarsLeaderboard": {
            const [OO, EO] = yO;
            return this.set("leaderboard", OO), this.set("spectators", EO), !0
          }
          case "bedwarsEvent":
            return this.receiveEvent(yO), !0;
          default:
            return !1
        }
      }
      receiveHud(OO) {
        var yO, EO;
        const kO = this.get("hud"),
          LO = (null === (yO = kO.wire) || void 0 === yO ? void 0 : yO[0]) === OO[0];
        if (kO.wire && !LO && "lobby" === OO[0]) {
          for (const OO of NO) this.set(OO, null);
          this.set("eliminations", [])
        }
        const zO = new Map(LO && kO.wire ? kO.wire[6].map(((OO, yO) => {
            let [EO] = OO;
            return [EO, kO.scheduleAt[yO]]
          })) : []),
          [nO, dO] = OO[7],
          BO = OO[8],
          HO = LO ? null === (EO = kO.wire) || void 0 === EO ? void 0 : EO[8] : null,
          QO = null !== BO && (null === HO || void 0 === HO ? void 0 : HO[0]) === BO[0] && HO[1] === BO[1];
        this.set("hud", {
          wire: OO,
          scheduleAt: OO[6].map((OO => {
            var yO;
            let [EO, kO] = OO;
            return (0, xO.d)(kO, null !== (yO = zO.get(EO)) && void 0 !== yO ? yO : 0)
          })),
          shrinkAt: "scheduled" === nO ? (0, xO.d)(dO, kO.shrinkAt) : 0,
          matchEventAt: null === BO ? 0 : (0, xO.d)(BO[2], QO ? kO.matchEventAt : 0)
        })
      }
      receiveEvent(OO) {
        switch (OO[0]) {
          case "finalKill":
            this.set("finalKills", [...this.get("finalKills").slice(-11), this.entry(OO)]);
            break;
          case "bedDestroyed":
            this.set("bedDestroyed", this.entry(OO));
            break;
          case "teamEliminated": {
            const yO = this.entry(OO);
            this.set("teamEliminated", yO), this.set("eliminations", [...this.get("eliminations"), yO]);
            break
          }
          case "upgrade":
            this.set("upgrade", this.entry(OO));
            break;
          case "alarm":
            this.set("alarm", this.entry(OO));
            break;
          case "death":
            this.set("death", this.entry(OO))
        }
      }
    }
    var XO = EO(65227),
      aO = EO(65234),
      CO = EO(65242);

    function PO(OO) {
      let {
        store: yO,
        votes: EO,
        mode: kO
      } = OO;
      const LO = (0, fO.h)(yO, "lobby");
      if ("lobby" !== LO.wire[0]) return null;
      const zO = LO.wire;
      return (0, ZO.jsx)(XO.b, {
        status: (0, ZO.jsx)(rO, {
          wire: zO,
          startsAt: LO.startsAt
        }),
        cards: zO[7].length > 0 && (0, ZO.jsx)(CO.e, {
          maps: zO[7],
          myVoteWeight: zO[8],
          mapAdd: zO[9],
          votes: EO,
          imageDir: kO.mapImageDir,
          className: "BedwarsVoteStrip",
          mutationLabel: OO => "" === OO ? null : OO
        })
      })
    }
    const rO = (0, kO.memo)((function(OO) {
      let {
        wire: yO,
        startsAt: EO
      } = OO;
      const [, kO, , LO, zO, nO, dO] = yO, {
        t: BO
      } = (0, UO.B)();
      return (0, ZO.jsxs)(aO.j, {
        waiting: "waiting" === kO,
        startsAt: EO,
        children: [nO.length > 0 && (0, ZO.jsxs)("span", {
          className: "BedwarsLobbyTeams",
          children: [(0, ZO.jsx)("span", {
            className: "BedwarsLobbyPads",
            children: nO.map((OO => {
              let [yO, EO, kO] = OO;
              return (0, ZO.jsx)(aO.d, {
                className: "BedwarsLobbyPad",
                label: dO === yO ? (0, GO.n)(BO, yO) : void 0,
                title: (0, GO.n)(BO, yO),
                count: EO,
                cap: kO,
                mine: dO === yO,
                style: (0, GO.p)(yO)
              }, yO)
            }))
          }), (0, ZO.jsx)(aO.l, {
            onPad: "" !== dO
          })]
        }), 0 === nO.length && (0, ZO.jsx)(aO.h, {
          count: LO,
          max: zO
        })]
      })
    }));
    var WO = EO(1759),
      AO = EO(41170),
      eO = EO(21),
      SO = EO(2563),
      MO = EO(1431),
      Oy = EO(38415),
      yy = EO(1280),
      Ey = EO(1077),
      ky = EO(65247),
      Ly = EO(65249);
    const zy = {
      offsetVar: "--clientGameToastsOffset",
      gapRem: .6,
      find: OO => {
        const yO = document.querySelector(Oy.k);
        return yO && (0, Oy.z)(yO, OO) ? yO : null
      },
      watch: Oy.k
    };
    var ny = EO(65251);

    function dy(OO) {
      let {
        moments: yO
      } = OO;
      const {
        t: EO
      } = (0, UO.B)(), {
        isTouchScreen: kO
      } = (0, eO.r)(["isTouchScreen"]), {
        bedLost: LO,
        stamp: zO
      } = yO;
      return (0, ZO.jsxs)(ZO.Fragment, {
        children: [null !== LO && (0, ZO.jsx)("div", {
          className: "BedwarsBedLostEdge"
        }, LO), null !== zO && (0, ZO.jsx)(ny.e, {
          place: kO ? "BelowCrosshair" : "OverHotbar",
          children: (0, ZO.jsxs)("div", {
            className: "BedwarsFinalKillStamp",
            children: [(0, ZO.jsxs)("b", {
              className: "SmallTextBold",
              children: [(0, ZO.jsx)(wO.c, {
                name: "skull"
              }), EO(`${GO.g}finalKill`)]
            }), (0, ZO.jsx)("span", {
              className: "SmallTextBold",
              children: zO.victimName
            })]
          }, zO.id)
        })]
      })
    }

    function By(OO) {
      let {
        myTeam: yO
      } = OO;
      const {
        t: EO
      } = (0, UO.B)();
      return (0, ZO.jsxs)("div", {
        className: "BedwarsBedLostBanner",
        children: [(0, ZO.jsxs)("div", {
          className: "BedwarsBedLostTitle FullyFancyText",
          children: [(0, ZO.jsx)("span", {
            className: "BedwarsBedLostItem",
            children: (0, ZO.jsx)(cO.c, {
              itemName: (0, GO.h)(yO),
              amount: 0
            })
          }), EO(`${GO.g}yourBedDestroyed`)]
        }), (0, ZO.jsx)("div", {
          className: "BedwarsBedLostSub SmallTextBold",
          children: EO(`${GO.g}noMoreRespawns`)
        })]
      })
    }

    function Hy(OO) {
      let {
        hud: yO,
        wire: EO,
        moments: LO,
        matchEvents: zO,
        onToastsUnder: nO
      } = OO;
      const [dO, HO] = (0, kO.useState)(null), [QO, hO] = (0, kO.useState)(null), {
        top: VO
      } = (0, Oy.F)(QO, dO), {
        isTouchScreen: tO
      } = (0, eO.r)(["isTouchScreen"]), gO = (0, Ey.p)(yy.j) && tO;
      (0, ky.c)(QO, VO),
      function(OO, yO, EO) {
        (0, Ly.e)(OO, yO, zy, EO && (OO => {
          EO(null !== OO && (0, Oy.A)(OO.part, OO.rect))
        }))
      }(QO, VO, nO);
      const [, , , wO, , bO, DO, UO, RO] = EO, KO = null !== LO.toast && (0, ZO.jsx)(wy, {
        toast: LO.toast
      }, `toast-${LO.toast.id}`), cO = "scheduled" === UO[0] && (0 === DO.length || yO.shrinkAt < yO.scheduleAt[0]);
      return (0, ZO.jsxs)("div", {
        ref: HO,
        className: "BedwarsTopHud",
        style: null === VO ? void 0 : {
          top: VO
        },
        children: [(0, ZO.jsxs)("div", {
          ref: hO,
          className: "BedwarsTopStatus",
          children: [(0, ZO.jsx)("div", {
            className: "BedwarsTeamStrip",
            children: (0, GO.I)(bO, wO).map((OO => (0, ZO.jsx)(Qy, {
              team: OO,
              mine: OO[0] === wO,
              flashing: LO.flashes.has(OO[0])
            }, OO[0])))
          }), (0, ZO.jsxs)("div", {
            className: BO()("BedwarsPhaseRow", {
              Events: zO
            }),
            children: [DO.length > 0 && !cO && (0, ZO.jsx)(hy, {
              phase: DO[0][0],
              endsAt: yO.scheduleAt[0]
            }), "collapsing" === UO[0] && (0, ZO.jsx)(ty, {
              endsAt: 0
            }), cO && (0, ZO.jsx)(ty, {
              endsAt: yO.shrinkAt
            }), null !== RO && (0, ZO.jsx)(Vy, {
              matchEvent: RO,
              endsAt: yO.matchEventAt
            })]
          }), gO && (0, ZO.jsxs)("div", {
            className: "BedwarsToastSlot",
            children: [(0, ZO.jsx)(wy, {
              toast: gy,
              sizer: !0
            }), KO]
          })]
        }), null !== LO.bedLost && (0, ZO.jsx)(By, {
          myTeam: wO
        }, `bed-${LO.bedLost}`), !gO && KO]
      })
    }

    function Qy(OO) {
      let {
        team: yO,
        mine: EO,
        flashing: kO
      } = OO;
      const {
        t: LO
      } = (0, UO.B)(), {
        isTouchScreen: zO
      } = (0, eO.r)(["isTouchScreen"]), [nO, dO, HO, QO, hO] = yO, VO = "gone" !== dO;
      return (0, ZO.jsxs)("div", {
        className: BO()("BedwarsTeamChip", {
          Mine: EO,
          Out: hO,
          NoBed: !VO && !hO,
          Flash: kO
        }),
        style: (0, GO.p)(nO),
        children: [hO && (0, ZO.jsx)(wO.c, {
          name: "xmark",
          className: "BedwarsTeamChipX"
        }), !hO && VO && (0, ZO.jsx)("span", {
          className: "BedwarsTeamChipBed",
          children: (0, ZO.jsx)(cO.c, {
            itemName: (0, GO.h)(nO),
            amount: 0
          })
        }), !hO && !VO && (0, ZO.jsx)("span", {
          className: "BedwarsTeamChipCount",
          children: HO
        }), !hO && QO > 1 && (0, ZO.jsx)("span", {
          className: "BedwarsTeamChipPips",
          children: Array.from({
            length: QO
          }, ((OO, yO) => (0, ZO.jsx)("i", {
            className: BO()({
              On: yO < HO
            })
          }, yO)))
        }), EO && !zO && (0, ZO.jsx)("span", {
          className: "BedwarsYouTag",
          children: LO(`${GO.g}you`)
        })]
      })
    }

    function hy(OO) {
      let {
        phase: yO,
        endsAt: EO
      } = OO;
      const {
        t: kO
      } = (0, UO.B)(), LO = (0, FO.j)(EO), zO = (0, GO.D)(yO);
      return (0, ZO.jsxs)(MO.b, {
        level: 3,
        surface: "hud",
        className: BO()("BedwarsPhaseChip SmallTextBold", {
          Red: "bedsGone" === yO,
          Pulse: LO <= 10
        }),
        children: [null !== zO && (0, ZO.jsx)("span", {
          className: "BedwarsPhaseItem",
          children: (0, ZO.jsx)(cO.c, {
            itemName: zO,
            amount: 0
          })
        }), null === zO && (0, ZO.jsx)(wO.c, {
          name: (0, GO.A)(yO),
          className: "BedwarsPhaseIcon"
        }), (0, ZO.jsx)("span", {
          children: (0, GO.j)(kO, yO)
        }), (0, ZO.jsx)("b", {
          children: (0, FO.e)(LO)
        })]
      })
    }

    function Vy(OO) {
      let {
        matchEvent: yO,
        endsAt: EO
      } = OO;
      const {
        t: kO
      } = (0, UO.B)(), LO = (0, FO.j)(EO), [zO, nO, , dO, HO] = yO, QO = kO(`${GO.g}matchEvent_${zO}`), hO = "running" === nO;
      return (0, ZO.jsxs)(MO.b, {
        level: 3,
        surface: "hud",
        className: BO()("BedwarsPhaseChip BedwarsEventChip SmallTextBold", {
          Pulse: !hO && LO <= 10
        }),
        style: {
          "--event": HO
        },
        children: [(0, ZO.jsx)("span", {
          className: "BedwarsEventIcon",
          children: (0, ZO.jsx)(SO.b, {
            icon: dO,
            style: {
              color: HO,
              fontSize: "1em"
            }
          })
        }), !hO && (0, ZO.jsx)("span", {
          children: kO(`${GO.g}matchEventIn`, {
            name: QO
          })
        }), hO && (0, ZO.jsxs)(ZO.Fragment, {
          children: [(0, ZO.jsx)("span", {
            className: "BedwarsEventName",
            children: QO
          }), (0, ZO.jsx)(wO.c, {
            name: "shield-halved",
            className: "BedwarsEventSafeIcon"
          }), (0, ZO.jsx)("span", {
            className: "BedwarsEventSafe",
            children: kO(`${GO.g}bedsSafe`)
          })]
        }), (0, ZO.jsx)("b", {
          children: (0, FO.e)(LO)
        })]
      })
    }

    function ty(OO) {
      let {
        endsAt: yO
      } = OO;
      const {
        t: EO
      } = (0, UO.B)(), kO = (0, FO.j)(yO);
      return (0, ZO.jsxs)(MO.b, {
        level: 3,
        surface: "hud",
        className: BO()("BedwarsPhaseChip Red SmallTextBold", {
          Pulse: 0 !== yO && kO <= 10
        }),
        children: [(0, ZO.jsx)(wO.c, {
          name: "triangle-exclamation",
          className: "BedwarsPhaseIcon"
        }), (0, ZO.jsx)("span", {
          children: EO(0 === yO ? `${GO.g}arenaCollapsing` : `${GO.g}arenaCollapse`)
        }), 0 !== yO && (0, ZO.jsx)("b", {
          children: (0, FO.e)(kO)
        })]
      })
    }
    const gy = {
      id: 0,
      at: 0,
      accent: {
        tone: "Red"
      },
      iconItem: (0, GO.h)("Red"),
      title: "\xa0",
      sub: ""
    };

    function wy(OO) {
      let {
        toast: yO,
        sizer: EO = !1
      } = OO;
      const {
        accent: kO,
        iconItem: LO,
        icon: zO = "arrow-up",
        title: nO,
        sub: dO
      } = yO, HO = "team" in kO ? kO.team : null;
      return (0, ZO.jsxs)("div", {
        className: BO()("BedwarsToast SmallTextBold", "tone" in kO ? kO.tone : "Team", {
          BedwarsToastSizer: EO
        }),
        style: null === HO ? void 0 : (0, GO.p)(HO),
        "aria-hidden": EO || void 0,
        children: [null !== LO && (0, ZO.jsx)("span", {
          className: "BedwarsToastItem",
          children: (0, ZO.jsx)(cO.c, {
            itemName: LO,
            amount: 0
          })
        }), null === LO && (0, ZO.jsx)(wO.c, {
          name: zO,
          className: "BedwarsToastIcon"
        }), (0, ZO.jsx)("span", {
          className: "BedwarsToastTitle",
          children: nO
        }), "" !== dO && (0, ZO.jsx)("span", {
          className: "BedwarsToastSub",
          children: dO
        })]
      })
    }
    var by = EO(1245),
      Dy = EO(4082),
      Uy = EO(41363),
      Ry = EO(65259);
    const Ky = "BedwarsWalletAboveBars";
    let cy = 1;

    function Fy() {
      const OO = (0, Dy.k)("currencyAmounts");
      return OO ? (0, ZO.jsx)(Uy.d, {
        placement: "statBars",
        children: (0, ZO.jsx)(fy, {
          currencies: OO
        })
      }) : null
    }

    function fy(OO) {
      let {
        currencies: yO
      } = OO;
      const [EO, LO] = (0, kO.useState)(null), [zO, nO] = (0, kO.useState)(null), dO = function(OO, yO) {
        const [EO, LO] = (0, kO.useState)(!1);
        return (0, kO.useLayoutEffect)((() => {
          const EO = null === OO || void 0 === OO ? void 0 : OO.closest(".BottomScreenStatBarList");
          if (!OO || !yO || !EO) return;
          const kO = () => {
            const kO = EO.getBoundingClientRect(),
              zO = EO.querySelector(".BottomScreenStatBarWrapper"),
              nO = kO.left + yO.getBoundingClientRect().width,
              dO = zO ? zO.getBoundingClientRect().left - 8 : kO.right;
            LO(dO - nO < OO.scrollWidth)
          };
          kO();
          const zO = new ResizeObserver(kO);
          zO.observe(EO), zO.observe(OO), zO.observe(yO);
          const nO = new MutationObserver(kO);
          return nO.observe(EO, {
            childList: !0
          }), () => {
            zO.disconnect(), nO.disconnect()
          }
        }), [OO, yO]), (0, kO.useEffect)((() => (document.body.classList.toggle(Ky, EO), () => {
          document.body.classList.remove(Ky)
        })), [EO]), EO
      }(EO, zO), QO = function(OO) {
        const yO = (0, gO.h)("inventory", GO.v),
          EO = (0, kO.useRef)(!1);
        null === yO ? EO.current = !1 : !EO.current && (0, GO.w)(OO, yO) && (EO.current = !0);
        const LO = EO.current ? yO : null;
        return (0, kO.useMemo)((() => (0, GO.M)(OO, LO)), [OO, LO])
      }(yO), hO = function(OO) {
        var yO, EO;
        const LO = (0, by.l)((0, VO.h)(), HO.m.SHOP),
          [zO, nO] = (0, kO.useState)([]),
          dO = (0, kO.useRef)({}),
          BO = (0, kO.useRef)({}),
          QO = (0, kO.useRef)(0);
        (0, kO.useEffect)((() => {
          let yO = !1;
          for (const kO of GO.c) {
            const zO = OO[kO],
              nO = dO.current[kO];
            var EO;
            if (dO.current[kO] = zO, void 0 !== nO && zO > nO && !LO) BO.current[kO] = (null !== (EO = BO.current[kO]) && void 0 !== EO ? EO : 0) + zO - nO, yO = !0
          }
          yO && (window.clearTimeout(QO.current), QO.current = window.setTimeout((() => {
            const OO = performance.now(),
              yO = GO.c.flatMap((yO => {
                var EO;
                const kO = null !== (EO = BO.current[yO]) && void 0 !== EO ? EO : 0;
                return kO > 0 ? [{
                  id: cy++,
                  currency: yO,
                  amount: kO,
                  until: OO + 1200
                }] : []
              }));
            BO.current = {}, nO((EO => [...EO.filter((yO => {
              let {
                until: EO
              } = yO;
              return EO > OO
            })), ...yO]))
          }), 600))
        }), [OO, LO]), (0, kO.useEffect)((() => () => {
          window.clearTimeout(QO.current)
        }), []);
        const hO = performance.now(),
          tO = zO.filter((OO => {
            let {
              until: yO
            } = OO;
            return yO > hO
          }));
        return (0, Ry.c)(null !== (yO = null === (EO = tO[0]) || void 0 === EO ? void 0 : EO.until) && void 0 !== yO ? yO : 0), tO
      }((0, kO.useMemo)((() => (0, GO.M)(yO, null)), [yO]));
      return (0, ZO.jsxs)(ZO.Fragment, {
        children: [(0, ZO.jsx)("span", {
          ref: nO,
          className: "BedwarsWalletReach"
        }), (0, ZO.jsx)("div", {
          ref: LO,
          className: BO()("BedwarsWallet", {
            AboveBars: dO
          }),
          children: GO.c.map((OO => {
            const yO = QO[OO];
            return (0, ZO.jsxs)(MO.b, {
              level: 3,
              surface: "hud",
              className: BO()("BedwarsWalletChip", {
                Zero: 0 === yO
              }),
              children: [(0, ZO.jsx)("span", {
                className: "BedwarsWalletIcon",
                children: (0, ZO.jsx)(cO.c, {
                  itemName: OO,
                  amount: 0
                })
              }), (0, ZO.jsx)("span", {
                className: "BedwarsWalletAmount SmallTextBold",
                children: yO
              }), hO.filter((yO => yO.currency === OO)).map((OO => (0, ZO.jsx)("span", {
                className: "BedwarsWalletFloater SmallTextBold",
                children: `+${OO.amount}`
              }, OO.id)))]
            }, OO)
          }))
        })]
      })
    }
    var Gy = EO(41431),
      Zy = EO(65264);
    const vy = {
      shown: null,
      waiting: []
    };

    function Jy(OO) {
      if (OO.length <= 4) return OO;
      const yO = OO.reduce(((OO, yO) => yO.at < OO.at ? yO : OO));
      return OO.filter((OO => OO !== yO))
    }
    let py = 1;

    function my(OO, yO) {
      var EO, LO;
      const {
        t: zO
      } = (0, UO.B)(), nO = (0, KO.m)(), dO = (0, KO.j)(), [BO, HO] = (0, kO.useState)(vy), QO = (0, kO.useRef)(0), hO = (0, kO.useRef)(0);
      (0, kO.useEffect)((() => {
        if (yO) return () => {
          hO.current = performance.now()
        }
      }), [yO]);
      const [, VO] = (0, kO.useReducer)((OO => OO + 1), 0), [tO, wO] = (0, kO.useState)(new Map), [bO, DO] = (0, kO.useState)(null), [RO, cO] = (0, kO.useState)(null), FO = (0, kO.useRef)(null);
      FO.current ??= jy(OO.get("hud"));
      const fO = OO => {
        const yO = performance.now();
        HO((EO => function(OO, yO) {
          return {
            ...OO,
            waiting: Jy([...OO.waiting, yO])
          }
        }(EO, {
          ...OO,
          id: py++,
          at: yO
        })))
      };
      (0, Gy.d)((() => {
        const OO = performance.now(),
          yO = QO.current <= OO;
        QO.current = OO + 4e3, yO && VO()
      }));
      const ZO = OO => {
          wO((yO => new Map(yO).set(OO, performance.now() + 1600)))
        },
        JO = (0, kO.useRef)(null);
      (0, gO.c)("localPlayerAliveSet", (yO => {
        var EO;
        if (!yO) return void(JO.current ??= performance.now());
        const kO = OO.get("death"),
          LO = JO.current;
        if (JO.current = null, null === LO || !kO || !(0, Zy.b)(kO.at, LO)) return;
        const [, dO, BO, hO, VO, tO, , , gO] = kO.wire;
        if (gO || "match" !== (null === (EO = OO.get("hud").wire) || void 0 === EO ? void 0 : EO[0])) return;
        const wO = "player" === dO && "" !== BO,
          bO = {
            id: py++,
            at: performance.now(),
            accent: wO ? {
              team: VO
            } : {
              tone: "Red"
            },
            iconItem: wO && "" !== tO ? tO : null,
            icon: "skull",
            title: wO ? zO("respawnPage:killedBy", {
              name: nO(hO)
            }) : pO(zO, dO),
            sub: wO ? tO : "" === hO ? "" : zO(`${vO}lastHitBy`, {
              name: nO(hO)
            })
          };
        QO.current = 0, HO((OO => function(OO, yO) {
          return {
            shown: {
              toast: yO,
              until: yO.at + 3e3
            },
            waiting: OO.waiting
          }
        }(OO, bO)))
      })), (0, WO.g)(IO("bedDestroyed"), (OO => {
        if (!OO) return;
        const [, yO, EO, , kO, , LO] = OO.wire;
        LO ? DO({
          until: performance.now() + 2500,
          value: OO.seq
        }) : (ZO(yO), "phase" !== EO && fO({
          accent: {
            team: yO
          },
          iconItem: (0, GO.h)(yO),
          title: zO(`${GO.g}bedDestroyed`, {
            team: (0, GO.n)(zO, yO)
          }),
          sub: "" === kO ? "" : zO(`${GO.g}byPlayer`, {
            name: nO(kO)
          })
        }))
      })), (0, WO.g)(IO("teamEliminated"), (yO => {
        var EO;
        const kO = null === (EO = OO.get("hud").wire) || void 0 === EO ? void 0 : EO[3];
        if (!yO || yO.wire[1] === kO) return;
        const LO = yO.wire[1];
        ZO(LO), fO({
          accent: {
            team: LO
          },
          iconItem: (0, GO.h)(LO),
          title: zO(`${GO.g}teamEliminated`, {
            team: (0, GO.n)(zO, LO)
          }),
          sub: ""
        })
      })), (0, WO.g)(IO("finalKills"), (OO => {
        const yO = OO.at(-1);
        yO && yO.wire[1] === dO && cO({
          until: performance.now() + 1800,
          value: {
            id: yO.seq,
            victimName: nO(yO.wire[5])
          }
        })
      })), (0, WO.g)(IO("upgrade"), (OO => {
        if (!OO) return;
        const [, yO, EO, kO, LO] = OO.wire;
        if (yO === dO) return;
        const BO = (0, GO.t)(zO, kO, LO);
        fO({
          accent: {
            tone: "Cyan"
          },
          iconItem: null,
          title: "" === yO ? zO(`${GO.g}upgradeFree`, {
            upgrade: BO
          }) : zO(`${GO.g}upgradeBought`, {
            name: nO(EO),
            upgrade: BO
          }),
          sub: ""
        })
      })), (0, WO.g)(IO("hud"), (OO => {
        var yO;
        const EO = jy(OO),
          kO = performance.now();
        if ("match" === (null === (yO = OO.wire) || void 0 === yO ? void 0 : yO[0]))
          for (const [nO, dO] of null !== (LO = FO.current) && void 0 !== LO ? LO : []) {
            var LO;
            !EO.has(nO) && dO <= kO + 2e3 && fO({
              accent: {
                tone: "bedsGone" === nO ? "Red" : "Cyan"
              },
              iconItem: (0, GO.D)(nO),
              title: (0, GO.j)(zO, nO),
              sub: zO(`${GO.g}phaseReached_${nO}`)
            })
          }
        FO.current = EO
      }));
      const mO = performance.now(),
        jO = QO.current > mO,
        sO = jO || yO,
        {
          shown: oO
        } = BO,
        iO = null !== oO && oO.until > mO;
      (0, kO.useEffect)((() => {
        const OO = performance.now();
        HO((EO => function(OO, yO, EO) {
          const {
            shown: kO,
            waiting: LO
          } = OO, zO = null !== kO && kO.until > yO;
          if (EO > yO) return zO ? {
            shown: null,
            waiting: Jy([kO.toast, ...LO])
          } : OO;
          if (zO) return OO;
          const nO = LO.filter((OO => {
            let {
              at: kO
            } = OO;
            return yO - Math.max(kO, EO) < 15e3
          }));
          if (0 === nO.length) return null === kO && 0 === LO.length ? OO : vy;
          const [dO, ...BO] = nO;
          return {
            shown: {
              toast: dO,
              until: yO + (BO.length > 0 ? 2e3 : 3e3)
            },
            waiting: BO
          }
        }(EO, OO, yO ? 1 / 0 : Math.max(QO.current, hO.current))))
      }), [BO, iO, jO, yO]);
      const lO = new Map([...tO].filter((OO => {
          let [, yO] = OO;
          return yO > mO
        }))),
        TO = [iO ? oO.until : 0, ...lO.values(), null !== (EO = null === bO || void 0 === bO ? void 0 : bO.until) && void 0 !== EO ? EO : 0, null !== (LO = null === RO || void 0 === RO ? void 0 : RO.until) && void 0 !== LO ? LO : 0, jO && BO.waiting.length > 0 ? QO.current : 0].filter((OO => OO > mO));
      return (0, Ry.c)(TO.length > 0 ? Math.min(...TO) : 0), {
        toast: iO && !sO ? oO.toast : null,
        flashes: lO,
        bedLost: bO && bO.until > mO ? bO.value : null,
        stamp: RO && RO.until > mO ? RO.value : null
      }
    }

    function jy(OO) {
      var yO, EO;
      return new Map((null !== (yO = null === (EO = OO.wire) || void 0 === EO ? void 0 : EO[6]) && void 0 !== yO ? yO : []).map(((yO, EO) => {
        let [kO] = yO;
        return [kO, OO.scheduleAt[EO]]
      })))
    }

    function sy(OO) {
      let {
        store: yO,
        mode: EO
      } = OO;
      const LO = (0, fO.h)(yO, "hud"),
        zO = (0, KO.l)(),
        [nO, dO] = (0, kO.useState)(!1),
        BO = my(yO, nO),
        {
          t: HO
        } = (0, UO.B)();
      ! function(OO, yO) {
        (0, kO.useEffect)((() => (0, AO.s)({
          mark: (EO, kO) => function(OO, yO, EO, kO) {
            const LO = null === yO.victim.id ? (0, GO.H)(yO.withItem) : null;
            if (null !== LO) return {
              tag: null,
              className: "BedwarsBedRow",
              victimName: kO(`${GO.g}bedRow`, {
                team: (0, GO.n)(kO, LO)
              })
            };
            const zO = yO.killer.id !== yO.victim.id && OO.get("leaderboard").some((OO => {
              let [EO] = OO;
              return EO === yO.killer.id
            }));
            return OO.get("finalKills").some((OO => {
              let {
                at: kO,
                wire: LO
              } = OO;
              return LO[4] === yO.victim.id && (!zO || LO[1] === yO.killer.id) && Math.abs(kO - EO) < 1e3
            })) ? {
              tag: kO(`${GO.g}finalTag`),
              className: null,
              victimName: null
            } : null
          }(OO, EO, kO, yO)
        })), [OO, yO]), (0, WO.g)(IO("finalKills"), AO.p)
      }(yO, HO);
      const QO = LO.wire;
      if (!QO || "match" !== QO[0] || zO) return null;
      const hO = QO[4];
      return (0, ZO.jsxs)("div", {
        className: "BedwarsHud",
        children: [(0, ZO.jsx)(Hy, {
          hud: LO,
          wire: QO,
          moments: BO,
          matchEvents: EO.matchEvents,
          onToastsUnder: dO
        }), !hO && (0, ZO.jsxs)(ZO.Fragment, {
          children: [EO.wallet && (0, ZO.jsx)(Fy, {}), (0, ZO.jsx)(dy, {
            moments: BO
          })]
        })]
      })
    }
    var oy = EO(65273),
      iy = EO(38411),
      ly = EO(65280);

    function Ty(OO) {
      var yO;
      let {
        store: EO,
        state: kO,
        noTierLossKey: LO
      } = OO;
      const {
        t: zO
      } = (0, UO.B)(), nO = (0, KO.m)(), dO = (0, Zy.d)((0, fO.h)(EO, "death"), kO.alive), HO = (0, fO.h)(EO, "hud").wire, QO = jO(EO);
      (0, iy.f)(kO.showing);
      const [, hO = "other", VO = "", tO = "", gO = "", wO = "", bO = []] = null !== dO && void 0 !== dO ? dO : [], DO = "player" === hO && "" !== VO, RO = null === HO || void 0 === HO || null === (yO = HO[5].find((OO => {
        let [yO] = OO;
        return yO === HO[3]
      }))) || void 0 === yO ? void 0 : yO[1], FO = DO && (0, ZO.jsxs)(ZO.Fragment, {
        children: [wO && (0, ZO.jsxs)(ZO.Fragment, {
          children: [(0, ZO.jsx)("span", {
            className: "BedwarsDeathItem",
            children: (0, ZO.jsx)(cO.c, {
              itemName: wO,
              amount: 0
            })
          }), (0, ZO.jsx)("span", {
            children: wO
          }), (0, ZO.jsx)("span", {
            children: "\xb7"
          })]
        }), (0, ZO.jsx)(oO, {
          team: gO
        }), (0, ZO.jsx)("span", {
          children: (0, GO.n)(zO, gO)
        })]
      }), JO = !DO && "" !== tO && zO(`${vO}lastHitBy`, {
        name: nO(tO)
      });
      return (0, ZO.jsxs)("div", {
        className: "BedwarsDeathCard MatchDeathCard",
        style: DO ? (0, GO.p)(gO) : void 0,
        children: [QO && (0, ZO.jsx)(MO.b, {
          level: 2,
          surface: "panel",
          className: "BedwarsDeathResult",
          children: (0, ZO.jsx)(sO, {
            result: QO
          })
        }), (0, ZO.jsx)(ly.c, {
          killerId: DO ? VO : null,
          eyebrow: DO && zO(`${vO}killedBy`),
          title: DO ? nO(tO) : pO(zO, hO),
          detail: FO || JO,
          state: kO
        }), (0, ZO.jsxs)("div", {
          className: "BedwarsDeathLife",
          children: [HO && RO && (0, ZO.jsxs)(MO.b, {
            as: "span",
            level: 2,
            surface: "card",
            className: BO()("BedwarsDeathChip SmallTextBold", "gone" === RO ? "Bad" : "Good"),
            children: [(0, ZO.jsx)(oO, {
              team: HO[3],
              gone: "gone" === RO
            }), zO("gone" === RO ? `${vO}bedGoneLastLife` : `${vO}bedSafe`)]
          }), dO && bO.map((OO => (0, ZO.jsx)(uy, {
            loss: OO
          }, OO[0]))), dO && 0 === bO.length && (0, ZO.jsx)(MO.b, {
            as: "span",
            level: 2,
            surface: "card",
            className: "BedwarsDeathChip SmallTextBold Dim",
            children: zO(`${vO}${LO}`)
          })]
        }), (0, ZO.jsx)("div", {
          className: "BedwarsDeathStatus FullyFancyText",
          children: kO.status
        })]
      })
    }

    function uy(OO) {
      let {
        loss: [yO, EO, kO]
      } = OO;
      const {
        t: LO
      } = (0, UO.B)();
      return (0, ZO.jsxs)(MO.b, {
        as: "span",
        level: 2,
        surface: "card",
        className: "BedwarsDeathChip SmallTextBold",
        children: ["" !== kO && (0, ZO.jsx)("span", {
          className: "BedwarsDeathItem",
          children: (0, ZO.jsx)(cO.c, {
            itemName: `${kO} ${yO}`,
            amount: 0
          })
        }), LO(`${vO}tool_${yO}`), ": ", (0, ZO.jsx)("s", {
          children: EO
        }), "" !== kO && ` \u2192 ${kO}`]
      })
    }

    function qy(OO) {
      var yO;
      let {
        store: EO,
        actions: LO,
        showing: zO
      } = OO;
      const {
        t: nO
      } = (0, UO.B)(), dO = (0, fO.h)(EO, "hud").wire, BO = (0, fO.h)(EO, "eliminations"), HO = (0, fO.h)(EO, "leaderboard"), QO = jO(EO), hO = (0, KO.j)(), [VO, tO] = (0, kO.useState)(null);
      (0, kO.useLayoutEffect)((() => {
        const OO = null === VO || void 0 === VO ? void 0 : VO.parentElement;
        if (!VO || !OO) return;
        const yO = () => {
          OO.style.setProperty("--bwCardWidth", `${VO.offsetWidth+1}px`);
          const yO = [...OO.querySelectorAll(".RespawnActionLabel")].some((OO => OO.offsetHeight > 1.6 * parseFloat(getComputedStyle(OO).fontSize)));
          OO.classList.toggle("BedwarsEliminatedWrapped", yO)
        };
        yO();
        const EO = new ResizeObserver(yO);
        EO.observe(VO), EO.observe(OO);
        const kO = OO.querySelector(".BedwarsEliminatedActions");
        return kO && EO.observe(kO), () => {
          EO.disconnect()
        }
      }), [VO]);
      const gO = null !== dO && (null !== QO || "match" === dO[0] && dO[4]) && "" !== dO[3];
      if ((0, iy.f)(zO && gO), !dO || !gO) return (0, ZO.jsx)(ZO.Fragment, {
        children: LO
      });
      const bO = dO[3],
        DO = null === (yO = BO.find((OO => OO.wire[1] === bO))) || void 0 === yO ? void 0 : yO.wire,
        RO = HO.find((OO => OO[0] === hO));
      return (0, ZO.jsxs)("div", {
        className: "BedwarsEliminated",
        children: [(0, ZO.jsxs)(MO.b, {
          level: 2,
          surface: "panel",
          ref: tO,
          className: "BedwarsEliminatedCard",
          children: [QO && (0, ZO.jsx)(sO, {
            result: QO
          }), !QO && (0, ZO.jsxs)(ZO.Fragment, {
            children: [(0, ZO.jsxs)("div", {
              className: "BedwarsEliminatedTitle FullyFancyText",
              children: [(0, ZO.jsx)(wO.c, {
                name: "skull"
              }), nO(`${vO}eliminated`)]
            }), (0, ZO.jsxs)("div", {
              className: "BedwarsEliminatedPlace FullyFancyText",
              children: [DO && (0, ZO.jsxs)(ZO.Fragment, {
                children: ["#", DO[2], " ", (0, ZO.jsx)("span", {
                  children: nO(`${vO}ofTeams`, {
                    teams: String(DO[3])
                  })
                })]
              }), !DO && (0, ZO.jsx)("span", {
                children: nO(`${vO}teamPlaysOn`)
              })]
            })]
          }), RO && (0, ZO.jsxs)("div", {
            className: "BedwarsEliminatedStats",
            children: [(0, ZO.jsx)(KO.h, {
              surface: "card",
              value: String(RO[4]),
              label: nO(`${vO}finalKills`)
            }), (0, ZO.jsx)(KO.h, {
              surface: "card",
              value: String(RO[5]),
              label: nO(`${vO}bedsBroken`)
            }), (0, ZO.jsx)(KO.h, {
              surface: "card",
              value: String(RO[3]),
              label: nO(`${vO}kills`)
            })]
          })]
        }), (0, ZO.jsx)("div", {
          className: "BedwarsEliminatedActions",
          children: LO
        })]
      })
    }
    var xy = EO(2772),
      Ny = EO(38374),
      Iy = EO(6175),
      Yy = EO(41371),
      Xy = EO(38069),
      ay = EO(6501),
      Cy = EO(65284);

    function Py(OO) {
      var yO;
      let {
        store: EO
      } = OO;
      const LO = (0, fO.h)(EO, "roundEnd"),
        [zO, , , nO = ""] = null !== (yO = (0, fO.h)(EO, "hud").wire) && void 0 !== yO ? yO : [],
        dO = (0, gO.k)("localPlayerAlive"),
        BO = (0, FO.j)(LO.lobbyAt),
        HO = (0, KO.l)(),
        [QO, hO] = (0, kO.useState)(0),
        {
          isUiHidden: VO
        } = (0, eO.r)(["isUiHidden"]),
        tO = !1 === (0, Iy.j)(),
        wO = "roundEnd" === LO.wire[0] && "ended" === zO && dO && BO > 0 && !HO && QO !== LO.lobbyAt && !VO && tO;
      return (0, iy.m)(wO), (0, ZO.jsx)(Xy.c, {
        showing: wO,
        globallyUniqueKey: "BedwarsResults",
        children: "roundEnd" === LO.wire[0] && (0, ZO.jsx)(ry, {
          wire: LO.wire,
          myTeam: nO,
          secondsLeft: BO,
          close: () => {
            hO(LO.lobbyAt)
          }
        })
      })
    }

    function ry(OO) {
      let {
        wire: yO,
        myTeam: EO,
        secondsLeft: LO,
        close: zO
      } = OO;
      const {
        t: nO
      } = (0, UO.B)(), dO = (0, Yy.c)(), HO = (0, Ny.l)(), [QO] = (0, kO.useState)((() => performance.now())), hO = (0, iy.k)(QO), [, VO, , tO, gO, bO, RO, cO, FO, fO] = yO;
      return (0, ZO.jsx)(ay.e, {
        close: zO,
        togglePointerLock: !1,
        closeOnPressBackground: !1,
        className: "BedwarsResultsScreen MatchResultsScreen",
        children: (0, ZO.jsxs)("section", {
          className: BO()("BedwarsResults", "win" === VO ? "Won" : "Lost"),
          role: "dialog",
          "aria-modal": "true",
          "aria-labelledby": "bedwarsResultsTitle",
          children: [(0, ZO.jsxs)("header", {
            id: "bedwarsResultsTitle",
            className: "BedwarsResultsTop",
            children: [(0, ZO.jsx)(KO.g, {
              children: mO(nO, yO)
            }), "spectated" !== VO && "" !== tO && (0, ZO.jsx)("div", {
              className: "BedwarsResultsWhy SmallTextBold",
              style: (0, GO.p)(tO),
              children: nO(`${vO}teamWins`, {
                team: (0, GO.n)(nO, tO)
              })
            })]
          }), (0, ZO.jsxs)("div", {
            className: "BedwarsResultsMid",
            children: [bO && (0, ZO.jsx)(Wy, {
              mvp: bO
            }), "spectated" !== VO && (0, ZO.jsxs)("div", {
              className: "BedwarsResultsYou",
              children: [(0, ZO.jsx)(KO.h, {
                surface: "hud",
                value: String(cO),
                label: nO(`${vO}finalKills`)
              }), (0, ZO.jsx)(KO.h, {
                surface: "hud",
                value: String(FO),
                label: nO(`${vO}bedsBroken`)
              }), (0, ZO.jsx)(KO.h, {
                surface: "hud",
                value: String(RO),
                label: nO(`${vO}kills`)
              })]
            }), gO.length > 0 && (0, ZO.jsx)("ol", {
              className: "BedwarsResultsPlaces",
              children: gO.map((OO => (0, ZO.jsx)(Ay, {
                entry: OO,
                mine: OO[0] === EO && "spectated" !== VO
              }, OO[0])))
            })]
          }), (0, ZO.jsxs)("div", {
            className: "BedwarsResultsActions",
            children: [(0, ZO.jsxs)(DO.N, {
              onClick: xy.c,
              disabled: !hO,
              touchPressOn: "pointerup",
              children: [(0, ZO.jsx)(wO.c, {
                name: "door-open"
              }), " ", nO(`${vO}leave`)]
            }), (0, ZO.jsx)(DO.d, {
              onClick: zO,
              disabled: !hO,
              touchPressOn: "pointerup",
              children: nO("sessionBasedGame:stayInLobby")
            }), (0, ZO.jsxs)(DO.j, {
              className: "BedwarsResultsPlayAgain",
              onClick: dO,
              disabled: !hO,
              padDefaultFocus: !0,
              touchPressOn: "pointerup",
              children: [(0, ZO.jsx)(Cy.e, {
                secondsLeft: LO,
                totalSeconds: Math.round(fO / 1e3),
                done: !1
              }), nO("respawnPage:playAgain")]
            })]
          }), null !== HO && (0, ZO.jsx)(Ny.i, {
            offer: HO
          })]
        })
      })
    }

    function Wy(OO) {
      let {
        mvp: [yO, EO, kO, , , LO, zO]
      } = OO;
      const {
        t: nO
      } = (0, UO.B)(), dO = (0, KO.m)();
      return (0, ZO.jsxs)(MO.b, {
        level: 3,
        surface: "panel",
        className: "BedwarsResultsMvp",
        style: (0, GO.p)(kO),
        children: [(0, ZO.jsx)("span", {
          className: "BedwarsResultsCrown",
          children: (0, ZO.jsx)(wO.c, {
            name: "crown"
          })
        }), (0, ZO.jsx)("div", {
          className: "BedwarsResultsMvpHead",
          children: (0, ZO.jsx)(KO.c, {
            playerId: yO
          })
        }), (0, ZO.jsx)("div", {
          className: "BedwarsResultsMvpLabel SmallTextBold",
          children: nO(`${vO}mvp`)
        }), (0, ZO.jsx)("div", {
          className: "BedwarsResultsMvpName SmallTextBold",
          children: dO(EO)
        }), (0, ZO.jsx)("div", {
          className: "BedwarsResultsMvpStats SmallTextBold",
          children: nO(`${vO}mvpStats`, {
            finalKills: String(LO),
            beds: String(zO)
          })
        })]
      })
    }

    function Ay(OO) {
      let {
        entry: [yO, EO],
        mine: kO
      } = OO;
      const {
        t: LO
      } = (0, UO.B)();
      return (0, ZO.jsxs)("li", {
        className: BO()("BedwarsResultsPlace SmallTextBold", {
          Mine: kO
        }),
        style: (0, GO.p)(yO),
        children: [(0, ZO.jsxs)("span", {
          className: "BedwarsResultsPlaceNumber",
          children: ["#", EO]
        }), (0, ZO.jsx)(oO, {
          team: yO
        }), (0, ZO.jsx)("span", {
          className: "BedwarsResultsPlaceTeam",
          children: (0, GO.n)(LO, yO)
        })]
      })
    }

    function ey(OO) {
      var yO, EO;
      let {
        store: LO,
        mode: nO
      } = OO;
      const dO = "lobby" !== (null !== (yO = null === (EO = (0, fO.h)(LO, "hud").wire) || void 0 === EO ? void 0 : EO[0]) && void 0 !== yO ? yO : "lobby");
      return (0, oy.d)(dO), (0, kO.useEffect)((() => {
        const OO = (0, zO.O)((OO => (0, ZO.jsx)(Ty, {
            store: LO,
            state: OO,
            noTierLossKey: nO.noTierLossKey
          })), {
            closesOnRespawn: !0
          }),
          yO = (0, zO.G)(((OO, yO) => (0, ZO.jsx)(qy, {
            store: LO,
            actions: OO,
            showing: yO
          })));
        return () => {
          OO(), yO()
        }
      }), [LO, nO.noTierLossKey]), (0, ZO.jsx)(Py, {
        store: LO
      })
    }

    function Sy(OO) {
      return (0, ZO.jsxs)(ZO.Fragment, {
        children: [(0, ZO.jsx)(sy, {
          ...OO
        }), (0, ZO.jsx)(ey, {
          ...OO
        }), (0, ZO.jsx)(PO, {
          ...OO
        })]
      })
    }
    const My = "BedwarsUi";
    class OE {
      constructor(OO) {
        this.mode = OO, this.store = new YO, this.votes = null, this.unregisterUi = null
      }
      open(OO) {
        let yO = arguments.length > 1 && void 0 !== arguments[1] ? arguments[1] : null;
        document.body.classList.add(My);
        const EO = (0, nO.g)(OO);
        this.votes = EO, this.unregisterUi = (0, zO.S)((0, kO.createElement)(kO.Fragment, null, (0, kO.createElement)(Sy, {
          store: this.store,
          votes: EO,
          mode: this.mode
        }), yO), {
          content: (0, kO.createElement)(iO, {
            store: this.store,
            titleKey: this.mode.boardTitleKey
          })
        })
      }
      close() {
        var OO, yO;
        document.body.classList.remove(My), null === (OO = this.unregisterUi) || void 0 === OO || OO.call(this), this.unregisterUi = null, null === (yO = this.votes) || void 0 === yO || yO.dispose(), this.votes = null
      }
      Th(OO, yO) {
        if (this.store.Th(OO, yO) && OO === LO) {
          var EO;
          const OO = this.store.get("lobby").wire;
          null === (EO = this.votes) || void 0 === EO || EO.onCards("lobby" === OO[0] ? OO[7] : [])
        }
      }
    }
  },
  38137: (OO, yO, EO) => {
    EO.d(yO, {
      A: () => tO,
      D: () => VO,
      H: () => BO,
      I: () => QO,
      M: () => UO,
      c: () => zO,
      g: () => LO,
      h: () => dO,
      j: () => hO,
      n: () => HO,
      p: () => nO,
      t: () => wO,
      v: () => bO,
      w: () => RO
    });
    var kO = EO(404);
    const LO = "bedwarsHud:",
      zO = ["Coal", "Iron Bar", "Diamond", "Moonstone"];

    function nO(OO) {
      if ("" !== OO) return {
        "--team": (0, kO.L)(OO),
        "--teamText": (0, kO.P)(OO)
      }
    }

    function dO(OO) {
      return `${(0,kO.J)(OO)} Bed`
    }

    function BO(OO) {
      const yO = /^_?(\w+) Bed$/.exec(OO);
      return yO ? (0, kO.D)(yO[1]) : null
    }

    function HO(OO, yO) {
      return OO(`${LO}team_${yO}`)
    }

    function QO(OO, yO) {
      return [...OO.filter((OO => {
        let [EO] = OO;
        return EO === yO
      })), ...OO.filter((OO => {
        let [EO] = OO;
        return EO !== yO
      }))]
    }

    function hO(OO, yO) {
      return OO(`${LO}phase_${yO}`)
    }

    function VO(OO) {
      switch (OO) {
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

    function tO(OO) {
      return "slowerRespawns" === OO ? "hourglass" : "shield-halved"
    }
    const gO = new Set(["armour", "damage", "generator", "fortune", "bedTrap"]);

    function wO(OO, yO, EO) {
      return gO.has(yO) ? OO(`${LO}upgrade_${yO}`, {
        level: (0, kO.F)(EO)
      }) : OO("alarm" === yO && EO >= 2 ? `${LO}upgrade_recallAlarm` : `${LO}upgrade_${yO}`)
    }

    function bO(OO) {
      return OO.chest ? null : zO.map((yO => {
        let EO = 0;
        for (const LO of OO.player) {
          var kO;
          if ((null === LO || void 0 === LO ? void 0 : LO.name) === yO) EO += null !== (kO = LO.amount) && void 0 !== kO ? kO : 1
        }
        return EO
      })).join(",")
    }

    function DO(OO) {
      return OO.split(",").map(Number)
    }

    function UO(OO, yO) {
      const EO = null === yO ? void 0 : DO(yO);
      return Object.fromEntries(zO.map(((yO, kO) => {
        var LO;
        const zO = OO[yO],
          nO = null !== (LO = null === zO || void 0 === zO ? void 0 : zO.amount) && void 0 !== LO ? LO : 0,
          dO = null === zO || void 0 === zO ? void 0 : zO.inventoryAmount;
        return [yO, EO && void 0 !== dO ? Math.max(0, nO + EO[kO] - dO) : nO]
      })))
    }

    function RO(OO, yO) {
      const EO = DO(yO);
      return zO.every(((yO, kO) => {
        var LO;
        return (null === (LO = OO[yO]) || void 0 === LO ? void 0 : LO.inventoryAmount) === EO[kO]
      }))
    }
  },
  65185: (OO, yO, EO) => {
    EO.d(yO, {
      c: () => dO
    });
    var kO = EO(404),
      LO = EO(41634),
      zO = EO(43530);
    const nO = ["Leaf Bed", "_Leaf Bed Head", ...kO.vc.flatMap((OO => [`${OO} Bed`, `_${OO} Bed Head`, `${OO} Strongbed`, `_${OO} Strongbed Head`]))];

    function dO() {
      let OO;
      return {
        onCreate(yO) {
          OO = yO
        },
        altVetoBlocks: nO,
        onPlayerAttemptAltAction(yO, EO, kO, nO, dO, BO) {
          var HO;
          if ((0, LO.d)(OO.getMetaInfo(dO).rootName) && !OO.isEntityInteractable(BO) && (0, zO.e)(null === (HO = OO.fY(yO)) || void 0 === HO ? void 0 : HO.typeObj.type)) return "preventAction"
        }
      }
    }
  },
  41634: (OO, yO, EO) => {
    function kO(OO) {
      return OO.includes("Leaf Bed")
    }

    function LO(OO) {
      return / Bed(?: Head)?(?:\||$)/.test(OO) && !kO(OO)
    }

    function zO(OO) {
      return OO.includes(" Strongbed")
    }

    function nO(OO) {
      return kO(OO) || LO(OO) || zO(OO)
    }
    EO.d(yO, {
      d: () => nO,
      e: () => kO,
      f: () => zO,
      g: () => LO
    })
  }
};
Object.freeze(modules);
for (const OO in modules) Object.freeze(modules[OO]);