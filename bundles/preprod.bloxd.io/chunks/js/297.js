export const id = 297;
export const ids = [297];
export const modules = {
  39163: (OO, DO, MO) => {
    MO.d(DO, {
      b: () => KO,
      c: () => sO,
      e: () => UO
    });
    var TO = MO(63),
      SO = MO(383),
      HO = MO(4238),
      IO = MO(1564),
      uO = MO(1940),
      kO = MO(1844),
      aO = MO(1489),
      QO = MO(13),
      LO = MO(1372),
      gO = MO(39166),
      zO = MO(39171),
      EO = MO(39197);
    const PO = ["", "postMatch:potgKill", "postMatch:potgDoubleKill", "postMatch:potgTripleKill", "postMatch:potgQuadKill"];

    function xO(OO, DO) {
      const MO = 0 === OO.kills ? null : DO(1 === OO.kills && OO.finalKill ? "postMatch:potgFinalKill" : PO[Math.min(OO.kills, PO.length - 1)]);
      if (0 === OO.beds) return null !== MO && void 0 !== MO ? MO : "";
      if (null === MO) return 1 === OO.beds ? DO("postMatch:potgBedBreak") : DO("postMatch:potgBedBreaks", {
        count: String(OO.beds)
      });
      const TO = 1 === OO.beds ? DO("postMatch:potgBedBreakJoined") : DO("postMatch:potgBedBreaks", {
        count: String(OO.beds)
      });
      return DO("postMatch:potgKillsAndBeds", {
        kills: MO,
        beds: TO
      })
    }
    var XO = MO(39203),
      pO = MO(1386);
    let wO = null;
    const CO = new Set;

    function ZO() {
      const OO = UO(),
        DO = function() {
          const [OO, DO] = (0, TO.useState)(wO);
          return (0, TO.useEffect)((() => {
            const OO = () => {
              DO(wO)
            };
            return CO.add(OO), OO(), () => {
              CO.delete(OO)
            }
          }), []), OO
        }(),
        MO = (0, XO.l)(),
        SO = (0, gO.d)(),
        {
          isUiHidden: HO
        } = (0, QO.n)(["isUiHidden"]);
      return null === OO || DO === OO.key || MO || SO || HO ? null : OO
    }

    function KO() {
      const OO = ZO(),
        DO = function() {
          const {
            isTouchScreen: OO,
            menuStack: DO
          } = (0, QO.n)(["isTouchScreen", "menuStack"]);
          return !OO && (0, LO.f)(DO) && !(0, LO.i)(DO, SO.s.SHOP) && !(0, LO.i)(DO, SO.s.WORLD_CODE)
        }(),
        {
          crosshairGameView: MO
        } = (0, QO.n)(["crosshairGameView"]);
      return null === OO || !DO || MO ? null : (0, pO.jsx)("div", {
        className: "MatchReplayMenuRow",
        children: (0, pO.jsx)(sO, {
          offer: OO,
          close: () => {
            ! function(OO) {
              wO = OO;
              for (const DO of CO) DO()
            }(OO.key)
          }
        })
      })
    }

    function UO() {
      const OO = (0, HO.i)("matchReplay");
      return null !== OO && (0, zO.d)(OO.key) ? null : OO
    }

    function sO(OO) {
      let {
        offer: DO,
        close: MO
      } = OO;
      const {
        t: TO
      } = (0, aO.E)();
      return (0, pO.jsxs)(IO.b, {
        level: 2,
        surface: "hud",
        className: "MatchReplayCard",
        children: [null !== DO.play && (0, pO.jsxs)("div", {
          className: "MatchReplayCardText",
          children: [(0, pO.jsx)("div", {
            className: "MatchReplayCardTitle SmallTextBold",
            children: TO("postMatch:playOfTheGame", {
              name: DO.play.name
            })
          }), (0, pO.jsx)("div", {
            className: "MatchReplayCardPlay SmallTextLight",
            children: xO(DO.play, TO)
          })]
        }), (0, pO.jsxs)(uO.i, {
          className: "MatchReplayCardWatch",
          onClick: () => {
            var OO, MO;
            (0, zO.k)(DO.key, null !== (OO = null === (MO = DO.play) || void 0 === MO ? void 0 : MO.playerEntityId) && void 0 !== OO ? OO : null).catch(EO.g)
          },
          analyticsClick: {
            id: "post_match.watch_replay"
          },
          touchPressOn: "pointerup",
          children: [(0, pO.jsx)(kO.b, {
            name: "play"
          }), " ", null !== DO.play ? TO("postMatch:watch") : TO("postMatch:watchMatch")]
        }), void 0 !== MO && (0, pO.jsx)(uO.k, {
          className: "MatchReplayCardClose",
          onClick: MO,
          touchPressOn: "pointerup"
        })]
      })
    }
  },
  42124: (OO, DO, MO) => {
    MO.d(DO, {
      d: () => IO
    });
    var TO = MO(12559),
      SO = MO(2654),
      HO = MO(1926);

    function IO(OO) {
      (0, SO.b)("shotDamageToShow", OO);
      const DO = (0, TO.h)(OO);
      (0, HO.f)("yourAttackHit", DO), (0, HO.f)("localGunHitmarker", OO), (0, HO.f)("damagedByOtherPlayer", DO)
    }
  },
  42066: (OO, DO, MO) => {
    MO.d(DO, {
      e: () => kO
    });
    var TO = MO(107),
      SO = MO(13),
      HO = MO(2654),
      IO = MO(1770),
      uO = MO(2005);

    function kO() {
      const OO = (0, uO.useNavigatePreserveSearch)(),
        {
          gameNameWithVariation: DO,
          review: MO
        } = (0, HO.i)("connectedGame");
      return () => {
        MO ? (0, uO.navigateToHomePage)() : (0, IO.mb)((() => {
          (0, SO.l)("inGameReplay"), OO((0, TO.b)(DO))
        }), "video_start")
      }
    }
  },
  44762: (OO, DO, MO) => {
    function TO(OO) {
      return "CubeBlock" === OO || "SlabBlock" === OO || "StairsBlock" === OO
    }

    function SO(OO) {
      return TO(OO) || "TwoDBlock" === OO
    }
    MO.d(DO, {
      e: () => TO,
      f: () => SO
    })
  },
  66482: (OO, DO, MO) => {
    MO.d(DO, {
      b: () => nD
    });
    var TO = MO(63);
    const SO = "bedwarsLobby";
    var HO = MO(4260),
      IO = MO(66484),
      uO = MO(1348),
      kO = MO.n(uO),
      aO = MO(383),
      QO = MO(372),
      LO = MO(654),
      gO = MO(1357),
      zO = MO(12731),
      EO = MO(2654),
      PO = MO(1844),
      xO = MO(2558),
      XO = MO(1940),
      pO = MO(1489),
      wO = MO(66500),
      CO = MO(66509),
      ZO = MO(2743),
      KO = MO(42081),
      UO = MO(66511),
      sO = MO(39008),
      AO = MO(1386);
    const RO = "bedwarsOverlays:",
      jO = {
        void: `${RO}diedVoid`,
        fall: `${RO}diedFall`,
        mob: `${RO}diedMob`,
        other: "respawnPage:youDied"
      };

    function eO(OO, DO) {
      return OO(jO["player" === DO ? "other" : DO])
    }

    function yO(OO, DO) {
      const [, MO, TO, SO, HO] = DO;
      return "spectated" === MO ? "" === SO ? OO(`${RO}matchOver`) : OO(`${RO}teamWins`, {
        team: (0, sO.l)(OO, SO)
      }) : "win" === MO ? OO(`${RO}victory`) : 0 === TO || HO.length <= 2 ? OO(`${RO}defeat`) : OO(`${RO}placeTitle`, {
        place: String(TO)
      })
    }

    function iO(OO) {
      var DO;
      const MO = null === (DO = (0, UO.e)(OO, "hud").wire) || void 0 === DO ? void 0 : DO[0],
        {
          wire: TO,
          lobbyAt: SO
        } = (0, UO.e)(OO, "roundEnd"),
        HO = (0, KO.i)(SO) > 0;
      return "ended" === MO && "roundEnd" === TO[0] && "spectated" !== TO[1] && HO ? TO : null
    }

    function YO(OO) {
      let {
        result: DO
      } = OO;
      const {
        t: MO
      } = (0, pO.E)(), TO = DO[3];
      return (0, AO.jsxs)("div", {
        className: kO()("BedwarsResultHeading", {
          Won: "win" === DO[1]
        }),
        children: [(0, AO.jsx)("div", {
          className: "BedwarsResultHeadingTitle FullyFancyText",
          children: yO(MO, DO)
        }), "" !== TO && (0, AO.jsx)("div", {
          className: "BedwarsResultHeadingWinner SmallTextBold",
          style: (0, sO.m)(TO),
          children: MO(`${RO}teamWins`, {
            team: (0, sO.l)(MO, TO)
          })
        })]
      })
    }

    function WO(OO) {
      let {
        team: DO,
        gone: MO = !1
      } = OO;
      return (0, AO.jsx)("span", {
        className: kO()("BedwarsBedIcon", {
          Gone: MO
        }),
        children: (0, AO.jsx)(ZO.e, {
          itemName: (0, sO.e)(DO),
          amount: 0
        })
      })
    }

    function fO(OO) {
      var DO;
      let {
        store: MO,
        titleKey: TO
      } = OO;
      const {
        t: SO
      } = (0, pO.E)(), IO = (0, UO.e)(MO, "leaderboard"), uO = (0, UO.e)(MO, "spectators"), QO = (0, CO.n)(), [, LO = "", EO = "", xO = "", , ZO = []] = null !== (DO = (0, UO.e)(MO, "hud").wire) && void 0 !== DO ? DO : [], KO = ZO.filter((OO => OO[3] > 0)), jO = (0, sO.C)(KO, xO);
      return (0, AO.jsx)(wO.j, {
        titleId: "bedwarsBoardTitle",
        title: SO(`${RO}${TO}`),
        className: kO()("BedwarsBoard", {
          BedwarsBoardCols3: lO(ZO.length)
        }),
        leading: (0, AO.jsxs)(XO.R, {
          className: "BedwarsBoardLeave",
          onClick: () => {
            (0, zO.b)()
          },
          children: [(0, AO.jsx)(PO.b, {
            name: "arrow-left"
          }), " ", SO(`${RO}leave`)]
        }),
        meta: (0, AO.jsxs)(AO.Fragment, {
          children: [LO && (0, AO.jsx)("span", {
            children: LO
          }), EO && (0, AO.jsx)("span", {
            className: "BedwarsBoardMutation",
            children: EO
          })]
        }),
        footer: (0, AO.jsxs)(AO.Fragment, {
          children: [(0, AO.jsx)("span", {
            className: "BedwarsBoardWatching",
            children: uO.length > 0 && (0, AO.jsxs)(AO.Fragment, {
              children: [(0, AO.jsx)(PO.b, {
                name: "eye"
              }), " ", SO(`${RO}watching`, {
                count: uO.length
              }), " ", (0, AO.jsx)("span", {
                className: "BedwarsBoardWatchingNames",
                children: uO.map(QO).join(", ")
              })]
            })
          }), (0, AO.jsx)(XO.f, {
            onClick: () => {
              (0, HO.l)(), gO.i.openPage(aO.s.LOBBY_LEADERBOARD)
            },
            children: SO(`${RO}lobbyAndPlayers`)
          })]
        }),
        children: jO.map((OO => (0, AO.jsx)(NO, {
          team: OO,
          mine: OO[0] === xO,
          rows: IO.filter((DO => DO[2] === OO[0]))
        }, OO[0])))
      })
    }

    function NO(OO) {
      let {
        team: [DO, MO, TO, , SO],
        mine: HO,
        rows: IO
      } = OO;
      const {
        t: uO
      } = (0, pO.E)(), aO = (0, CO.n)(), QO = (0, CO.i)(), LO = (0, EO.i)("lobbyLeaderboardRows"), gO = (0, EO.i)("players"), zO = [{
        key: "name",
        header: (0, AO.jsxs)("span", {
          className: "MatchBoardTeam",
          children: [(0, AO.jsxs)("span", {
            className: "BedwarsBoardTeamName",
            children: [(0, AO.jsx)(WO, {
              team: DO,
              gone: "gone" === MO
            }), (0, sO.l)(uO, DO), HO && (0, AO.jsxs)("span", {
              className: "MatchBoardYou",
              children: [" \xb7 ", uO(`${RO}you`)]
            })]
          }), (0, AO.jsxs)("span", {
            className: "BedwarsBoardBed",
            children: ["gone" !== MO && (0, AO.jsxs)(AO.Fragment, {
              children: [(0, AO.jsx)(PO.b, {
                name: "check"
              }), " ", uO(`${RO}bed`)]
            }), "gone" === MO && !SO && uO(`${RO}alive`, {
              players: String(TO)
            }), "gone" === MO && SO && uO(`${RO}out`)]
          })]
        })
      }, {
        key: "kills",
        header: (0, AO.jsx)("abbr", {
          title: uO(`${RO}kills`),
          children: uO(`${RO}killsShort`)
        })
      }, {
        key: "finalKills",
        header: (0, AO.jsx)("abbr", {
          title: uO(`${RO}finalKills`),
          children: uO(`${RO}finalKillsShort`)
        })
      }, {
        key: "beds",
        header: (0, AO.jsx)("abbr", {
          title: uO(`${RO}bedsBroken`),
          children: uO(`${RO}bedsShort`)
        })
      }];
      return (0, AO.jsx)(wO.g, {
        card: !0,
        className: kO()("BedwarsBoardCard", {
          Mine: HO
        }),
        columns: zO,
        teamStyle: (0, sO.m)(DO),
        rows: IO,
        getRowKey: OO => OO[0],
        renderRow: OO => {
          let [DO, MO, , TO, SO, HO, IO] = OO;
          return (0, AO.jsx)(wO.e, {
            playerId: DO,
            name: dO(gO.byId[DO], aO(MO)),
            mine: DO === QO,
            dead: "alive" !== IO,
            note: qO(LO[DO]),
            values: [TO, SO, HO]
          })
        }
      })
    }

    function lO(OO) {
      return 3 === OO || 5 === OO || 6 === OO
    }

    function dO(OO, DO) {
      var MO;
      if ((null === OO || void 0 === OO ? void 0 : OO.name) !== DO) return DO;
      const TO = null === (MO = OO.cosmetics) || void 0 === MO ? void 0 : MO.nameColour;
      return (0, AO.jsx)(xO.d, {
        text: (0, QO.s)(OO.ranks, DO, TO === LO.c ? void 0 : TO)
      })
    }

    function qO(OO) {
      var DO, MO;
      const TO = null === OO || void 0 === OO || null === (DO = OO.values) || void 0 === DO ? void 0 : DO.rank,
        SO = null === OO || void 0 === OO || null === (MO = OO.values) || void 0 === MO ? void 0 : MO.mmrDisplay;
      return void 0 === TO || void 0 === SO ? null : (0, AO.jsxs)(AO.Fragment, {
        children: [(0, AO.jsx)(xO.d, {
          text: TO
        }), " \xb7 ", (0, AO.jsx)(xO.d, {
          text: SO
        })]
      })
    }
    var hO = MO(66515);
    const rO = ["bedDestroyed", "teamEliminated", "upgrade", "alarm", "death"];

    function cO(OO) {
      return `bedwars:${OO}`
    }
    class JO extends UO.b {
      constructor() {
        super(cO, {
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
      iL(OO, DO) {
        switch (OO) {
          case "bedwarsHud":
            return this.receiveHud(DO), !0;
          case SO: {
            const OO = DO;
            return this.set("lobby", {
              wire: OO,
              startsAt: "lobby" === OO[0] ? (0, hO.e)(OO[2], this.get("lobby").startsAt) : 0
            }), !0
          }
          case "bedwarsRoundEnd": {
            const OO = DO;
            return this.set("roundEnd", {
              wire: OO,
              lobbyAt: "roundEnd" === OO[0] ? performance.now() + OO[9] : 0
            }), !0
          }
          case "bedwarsLeaderboard": {
            const [OO, MO] = DO;
            return this.set("leaderboard", OO), this.set("spectators", MO), !0
          }
          case "bedwarsEvent":
            return this.receiveEvent(DO), !0;
          default:
            return !1
        }
      }
      receiveHud(OO) {
        var DO, MO;
        const TO = this.get("hud"),
          SO = (null === (DO = TO.wire) || void 0 === DO ? void 0 : DO[0]) === OO[0];
        if (TO.wire && !SO && "lobby" === OO[0]) {
          for (const OO of rO) this.set(OO, null);
          this.set("eliminations", [])
        }
        const HO = new Map(SO && TO.wire ? TO.wire[6].map(((OO, DO) => {
            let [MO] = OO;
            return [MO, TO.scheduleAt[DO]]
          })) : []),
          [IO, uO] = OO[7],
          kO = OO[8],
          aO = SO ? null === (MO = TO.wire) || void 0 === MO ? void 0 : MO[8] : null,
          QO = null !== kO && (null === aO || void 0 === aO ? void 0 : aO[0]) === kO[0] && aO[1] === kO[1];
        this.set("hud", {
          wire: OO,
          scheduleAt: OO[6].map((OO => {
            var DO;
            let [MO, TO] = OO;
            return (0, hO.e)(TO, null !== (DO = HO.get(MO)) && void 0 !== DO ? DO : 0)
          })),
          shrinkAt: "scheduled" === IO ? (0, hO.e)(uO, TO.shrinkAt) : 0,
          matchEventAt: null === kO ? 0 : (0, hO.e)(kO[2], QO ? TO.matchEventAt : 0)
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
            const DO = this.entry(OO);
            this.set("teamEliminated", DO), this.set("eliminations", [...this.get("eliminations"), DO]);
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
    var BO = MO(66522),
      mO = MO(66525),
      FO = MO(66554);

    function tO(OO) {
      let {
        store: DO,
        votes: MO,
        mode: TO
      } = OO;
      const SO = (0, UO.e)(DO, "lobby");
      if ("lobby" !== SO.wire[0]) return null;
      const HO = SO.wire;
      return (0, AO.jsx)(BO.e, {
        status: (0, AO.jsx)(oO, {
          wire: HO,
          startsAt: SO.startsAt
        }),
        cards: HO[7].length > 0 && (0, AO.jsx)(FO.c, {
          maps: HO[7],
          myVoteWeight: HO[8],
          mapAdd: HO[9],
          votes: MO,
          imageDir: TO.mapImageDir,
          className: "BedwarsVoteStrip",
          mutationLabel: OO => "" === OO ? null : OO
        })
      })
    }
    const oO = (0, TO.memo)((function(OO) {
      let {
        wire: DO,
        startsAt: MO
      } = OO;
      const [, TO, , SO, HO, IO, uO] = DO, {
        t: kO
      } = (0, pO.E)();
      return (0, AO.jsxs)(mO.g, {
        waiting: "waiting" === TO,
        startsAt: MO,
        children: [IO.length > 0 && (0, AO.jsxs)("span", {
          className: "BedwarsLobbyTeams",
          children: [(0, AO.jsx)("span", {
            className: "BedwarsLobbyPads",
            children: IO.map((OO => {
              let [DO, MO, TO] = OO;
              return (0, AO.jsx)(mO.c, {
                className: "BedwarsLobbyPad",
                label: uO === DO ? (0, sO.l)(kO, DO) : void 0,
                title: (0, sO.l)(kO, DO),
                count: MO,
                cap: TO,
                mine: uO === DO,
                style: (0, sO.m)(DO)
              }, DO)
            }))
          }), (0, AO.jsx)(mO.i, {
            onPad: "" !== uO
          })]
        }), 0 === IO.length && (0, AO.jsx)(mO.e, {
          count: SO,
          max: HO
        })]
      })
    }));
    var vO = MO(1926),
      VO = MO(41864),
      bO = MO(13),
      GO = MO(2729),
      nO = MO(1564),
      OD = MO(42099),
      DD = MO(1407),
      MD = MO(1109),
      TD = MO(66558),
      SD = MO(66534),
      HD = MO(66562);

    function ID(OO) {
      let {
        moments: DO
      } = OO;
      const {
        t: MO
      } = (0, pO.E)(), {
        isTouchScreen: TO
      } = (0, bO.n)(["isTouchScreen"]), {
        bedLost: SO,
        stamp: HO
      } = DO;
      return (0, AO.jsxs)(AO.Fragment, {
        children: [null !== SO && (0, AO.jsx)("div", {
          className: "BedwarsBedLostEdge"
        }, SO), null !== HO && (0, AO.jsx)(HD.e, {
          place: TO ? "BelowCrosshair" : "OverHotbar",
          children: (0, AO.jsxs)("div", {
            className: "BedwarsFinalKillStamp",
            children: [(0, AO.jsxs)(nO.b, {
              as: "b",
              level: 3,
              className: "BedwarsFinalKillLabel SmallTextBold",
              children: [(0, AO.jsx)(PO.b, {
                name: "skull"
              }), MO(`${sO.d}finalKill`)]
            }), (0, AO.jsx)("span", {
              className: "SmallTextBold",
              children: HO.victimName
            })]
          }, HO.id)
        })]
      })
    }

    function uD(OO) {
      let {
        myTeam: DO
      } = OO;
      const {
        t: MO
      } = (0, pO.E)();
      return (0, AO.jsxs)("div", {
        className: "BedwarsBedLostBanner",
        children: [(0, AO.jsxs)("div", {
          className: "BedwarsBedLostTitle FullyFancyText",
          children: [(0, AO.jsx)("span", {
            className: "BedwarsBedLostItem",
            children: (0, AO.jsx)(ZO.e, {
              itemName: (0, sO.e)(DO),
              amount: 0
            })
          }), MO(`${sO.d}yourBedDestroyed`)]
        }), (0, AO.jsx)("div", {
          className: "BedwarsBedLostSub SmallTextBold",
          children: MO(`${sO.d}noMoreRespawns`)
        })]
      })
    }

    function kD(OO) {
      let {
        hud: DO,
        wire: MO,
        moments: SO,
        matchEvents: HO,
        onToastsUnder: IO
      } = OO;
      const [uO, aO] = (0, TO.useState)(null), [QO, LO] = (0, TO.useState)(null), {
        top: gO
      } = (0, OD.C)(QO, uO), {
        isTouchScreen: zO
      } = (0, bO.n)(["isTouchScreen"]), EO = (0, MD.r)(DD.v) && zO;
      (0, TD.b)(QO, gO), (0, SD.d)(QO, gO, IO);
      const [, , , PO, , xO, XO, pO, wO] = MO, CO = null !== SO.toast && (0, AO.jsx)(ED, {
        toast: SO.toast
      }, `toast-${SO.toast.id}`), ZO = "scheduled" === pO[0] && (0 === XO.length || DO.shrinkAt < DO.scheduleAt[0]);
      return (0, AO.jsxs)("div", {
        ref: aO,
        className: "BedwarsTopHud",
        style: null === gO ? void 0 : {
          top: gO
        },
        children: [(0, AO.jsxs)("div", {
          ref: LO,
          className: "BedwarsTopStatus",
          children: [(0, AO.jsx)("div", {
            className: "BedwarsTeamStrip",
            children: (0, sO.C)(xO, PO).map((OO => (0, AO.jsx)(aD, {
              team: OO,
              mine: OO[0] === PO,
              flashing: SO.flashes.has(OO[0])
            }, OO[0])))
          }), (0, AO.jsxs)("div", {
            className: kO()("BedwarsPhaseRow", {
              Events: HO
            }),
            children: [XO.length > 0 && !ZO && (0, AO.jsx)(QD, {
              phase: XO[0][0],
              endsAt: DO.scheduleAt[0]
            }), "collapsing" === pO[0] && (0, AO.jsx)(gD, {
              endsAt: 0
            }), ZO && (0, AO.jsx)(gD, {
              endsAt: DO.shrinkAt
            }), null !== wO && (0, AO.jsx)(LD, {
              matchEvent: wO,
              endsAt: DO.matchEventAt
            })]
          }), EO && (0, AO.jsxs)("div", {
            className: "BedwarsToastSlot",
            children: [(0, AO.jsx)(ED, {
              toast: zD,
              sizer: !0
            }), CO]
          })]
        }), null !== SO.bedLost && (0, AO.jsx)(uD, {
          myTeam: PO
        }, `bed-${SO.bedLost}`), !EO && CO]
      })
    }

    function aD(OO) {
      let {
        team: DO,
        mine: MO,
        flashing: TO
      } = OO;
      const {
        t: SO
      } = (0, pO.E)(), {
        isTouchScreen: HO
      } = (0, bO.n)(["isTouchScreen"]), [IO, uO, aO, QO, LO] = DO, gO = "gone" !== uO;
      return (0, AO.jsxs)(nO.b, {
        level: 3,
        className: kO()("BedwarsTeamChip", {
          Mine: MO,
          Out: LO,
          NoBed: !gO && !LO,
          Flash: TO
        }),
        style: (0, sO.m)(IO),
        children: [LO && (0, AO.jsx)(PO.b, {
          name: "xmark",
          className: "BedwarsTeamChipX"
        }), !LO && gO && (0, AO.jsx)("span", {
          className: "BedwarsTeamChipBed",
          children: (0, AO.jsx)(ZO.e, {
            itemName: (0, sO.e)(IO),
            amount: 0
          })
        }), !LO && !gO && (0, AO.jsx)("span", {
          className: "BedwarsTeamChipCount",
          children: aO
        }), !LO && QO > 1 && (0, AO.jsx)("span", {
          className: "BedwarsTeamChipPips",
          children: Array.from({
            length: QO
          }, ((OO, DO) => (0, AO.jsx)("i", {
            className: kO()({
              On: DO < aO
            })
          }, DO)))
        }), MO && !HO && (0, AO.jsx)("span", {
          className: "BedwarsYouTag",
          children: SO(`${sO.d}you`)
        })]
      })
    }

    function QD(OO) {
      let {
        phase: DO,
        endsAt: MO
      } = OO;
      const {
        t: TO
      } = (0, pO.E)(), SO = (0, KO.i)(MO), HO = (0, sO.w)(DO);
      return (0, AO.jsxs)(nO.b, {
        level: 3,
        surface: "hud",
        className: kO()("BedwarsPhaseChip SmallTextBold", {
          Red: "bedsGone" === DO,
          Pulse: SO <= 10
        }),
        children: [null !== HO && (0, AO.jsx)("span", {
          className: "BedwarsPhaseItem",
          children: (0, AO.jsx)(ZO.e, {
            itemName: HO,
            amount: 0
          })
        }), null === HO && (0, AO.jsx)(PO.b, {
          name: (0, sO.u)(DO),
          className: "BedwarsPhaseIcon"
        }), (0, AO.jsx)("span", {
          children: (0, sO.i)(TO, DO)
        }), (0, AO.jsx)("b", {
          children: (0, KO.d)(SO)
        })]
      })
    }

    function LD(OO) {
      let {
        matchEvent: DO,
        endsAt: MO
      } = OO;
      const {
        t: TO
      } = (0, pO.E)(), SO = (0, KO.i)(MO), [HO, IO, , uO, aO] = DO, QO = TO(`${sO.d}matchEvent_${HO}`), LO = "running" === IO;
      return (0, AO.jsxs)(nO.b, {
        level: 3,
        surface: "hud",
        className: kO()("BedwarsPhaseChip BedwarsEventChip SmallTextBold", {
          Pulse: !LO && SO <= 10
        }),
        style: {
          "--event": aO
        },
        children: [(0, AO.jsx)("span", {
          className: "BedwarsEventIcon",
          children: (0, AO.jsx)(GO.d, {
            icon: uO,
            style: {
              color: aO,
              fontSize: "1em"
            }
          })
        }), !LO && (0, AO.jsx)("span", {
          children: TO(`${sO.d}matchEventIn`, {
            name: QO
          })
        }), LO && (0, AO.jsxs)(AO.Fragment, {
          children: [(0, AO.jsx)("span", {
            className: "BedwarsEventName",
            children: QO
          }), (0, AO.jsx)(PO.b, {
            name: "shield-halved",
            className: "BedwarsEventSafeIcon"
          }), (0, AO.jsx)("span", {
            className: "BedwarsEventSafe",
            children: TO(`${sO.d}bedsSafe`)
          })]
        }), (0, AO.jsx)("b", {
          children: (0, KO.d)(SO)
        })]
      })
    }

    function gD(OO) {
      let {
        endsAt: DO
      } = OO;
      const {
        t: MO
      } = (0, pO.E)(), TO = (0, KO.i)(DO);
      return (0, AO.jsxs)(nO.b, {
        level: 3,
        surface: "hud",
        className: kO()("BedwarsPhaseChip Red SmallTextBold", {
          Pulse: 0 !== DO && TO <= 10
        }),
        children: [(0, AO.jsx)(PO.b, {
          name: "triangle-exclamation",
          className: "BedwarsPhaseIcon"
        }), (0, AO.jsx)("span", {
          children: MO(0 === DO ? `${sO.d}arenaCollapsing` : `${sO.d}arenaCollapse`)
        }), 0 !== DO && (0, AO.jsx)("b", {
          children: (0, KO.d)(TO)
        })]
      })
    }
    const zD = {
      id: 0,
      at: 0,
      accent: {
        tone: "Red"
      },
      iconItem: (0, sO.e)("Red"),
      title: "\xa0",
      sub: ""
    };

    function ED(OO) {
      let {
        toast: DO,
        sizer: MO = !1
      } = OO;
      const {
        accent: TO,
        iconItem: SO,
        icon: HO = "arrow-up",
        title: IO,
        sub: uO
      } = DO, aO = "team" in TO ? TO.team : null;
      return (0, AO.jsxs)(nO.b, {
        level: 3,
        surface: "hud",
        className: kO()("BedwarsToast SmallTextBold", "tone" in TO ? TO.tone : "Team", {
          BedwarsToastSizer: MO
        }),
        style: null === aO ? void 0 : (0, sO.m)(aO),
        "aria-hidden": MO || void 0,
        children: [null !== SO && (0, AO.jsx)("span", {
          className: "BedwarsToastItem",
          children: (0, AO.jsx)(ZO.e, {
            itemName: SO,
            amount: 0
          })
        }), null === SO && (0, AO.jsx)(PO.b, {
          name: HO,
          className: "BedwarsToastIcon"
        }), (0, AO.jsx)("span", {
          className: "BedwarsToastTitle",
          children: IO
        }), "" !== uO && (0, AO.jsx)("span", {
          className: "BedwarsToastSub",
          children: uO
        })]
      })
    }
    var PD = MO(1372),
      xD = MO(4238),
      XD = MO(42057),
      pD = MO(66568);
    const wD = "BedwarsWalletAboveBars";
    let CD = 1;

    function ZD() {
      const OO = (0, xD.i)("currencyAmounts");
      return OO ? (0, AO.jsx)(XD.h, {
        placement: "statBars",
        children: (0, AO.jsx)(KD, {
          currencies: OO
        })
      }) : null
    }

    function KD(OO) {
      let {
        currencies: DO
      } = OO;
      const [MO, SO] = (0, TO.useState)(null), [HO, IO] = (0, TO.useState)(null), uO = function(OO, DO) {
        const [MO, SO] = (0, TO.useState)(!1);
        return (0, TO.useLayoutEffect)((() => {
          const MO = null === OO || void 0 === OO ? void 0 : OO.closest(".BottomScreenStatBarList");
          if (!OO || !DO || !MO) return;
          const TO = () => {
            const TO = MO.getBoundingClientRect(),
              HO = MO.querySelector(".BottomScreenStatBarWrapper"),
              IO = TO.left + DO.getBoundingClientRect().width,
              uO = HO ? HO.getBoundingClientRect().left - 8 : TO.right;
            SO(uO - IO < OO.scrollWidth)
          };
          TO();
          const HO = new ResizeObserver(TO);
          HO.observe(MO), HO.observe(OO), HO.observe(DO);
          const IO = new MutationObserver(TO);
          return IO.observe(MO, {
            childList: !0
          }), () => {
            HO.disconnect(), IO.disconnect()
          }
        }), [OO, DO]), (0, TO.useEffect)((() => (document.body.classList.toggle(wD, MO), () => {
          document.body.classList.remove(wD)
        })), [MO]), MO
      }(MO, HO), QO = function(OO) {
        const DO = (0, EO.e)("inventory", sO.p),
          MO = (0, TO.useRef)(!1);
        null === DO ? MO.current = !1 : !MO.current && (0, sO.t)(OO, DO) && (MO.current = !0);
        const SO = MO.current ? DO : null;
        return (0, TO.useMemo)((() => (0, sO.F)(OO, SO)), [OO, SO])
      }(DO), LO = function(OO) {
        var DO, MO;
        const SO = (0, PD.i)((0, gO.n)(), aO.s.SHOP),
          [HO, IO] = (0, TO.useState)([]),
          uO = (0, TO.useRef)({}),
          kO = (0, TO.useRef)({}),
          QO = (0, TO.useRef)(0);
        (0, TO.useEffect)((() => {
          let DO = !1;
          for (const TO of sO.c) {
            const HO = OO[TO],
              IO = uO.current[TO];
            var MO;
            if (uO.current[TO] = HO, void 0 !== IO && HO > IO && !SO) kO.current[TO] = (null !== (MO = kO.current[TO]) && void 0 !== MO ? MO : 0) + HO - IO, DO = !0
          }
          DO && (window.clearTimeout(QO.current), QO.current = window.setTimeout((() => {
            const OO = performance.now(),
              DO = sO.c.flatMap((DO => {
                var MO;
                const TO = null !== (MO = kO.current[DO]) && void 0 !== MO ? MO : 0;
                return TO > 0 ? [{
                  id: CD++,
                  currency: DO,
                  amount: TO,
                  until: OO + 1200
                }] : []
              }));
            kO.current = {}, IO((MO => [...MO.filter((DO => {
              let {
                until: MO
              } = DO;
              return MO > OO
            })), ...DO]))
          }), 600))
        }), [OO, SO]), (0, TO.useEffect)((() => () => {
          window.clearTimeout(QO.current)
        }), []);
        const LO = performance.now(),
          zO = HO.filter((OO => {
            let {
              until: DO
            } = OO;
            return DO > LO
          }));
        return (0, pD.b)(null !== (DO = null === (MO = zO[0]) || void 0 === MO ? void 0 : MO.until) && void 0 !== DO ? DO : 0), zO
      }((0, TO.useMemo)((() => (0, sO.F)(DO, null)), [DO]));
      return (0, AO.jsxs)(AO.Fragment, {
        children: [(0, AO.jsx)("span", {
          ref: IO,
          className: "BedwarsWalletReach"
        }), (0, AO.jsx)("div", {
          ref: SO,
          className: kO()("BedwarsWallet", {
            AboveBars: uO
          }),
          children: sO.c.map((OO => {
            const DO = QO[OO];
            return (0, AO.jsxs)(nO.b, {
              level: 3,
              surface: "hud",
              className: kO()("BedwarsWalletChip", {
                Zero: 0 === DO
              }),
              children: [(0, AO.jsx)("span", {
                className: "BedwarsWalletIcon",
                children: (0, AO.jsx)(ZO.e, {
                  itemName: OO,
                  amount: 0
                })
              }), (0, AO.jsx)("span", {
                className: "BedwarsWalletAmount SmallTextBold",
                children: DO
              }), LO.filter((DO => DO.currency === OO)).map((OO => (0, AO.jsx)("span", {
                className: "BedwarsWalletFloater SmallTextBold",
                children: `+${OO.amount}`
              }, OO.id)))]
            }, OO)
          }))
        })]
      })
    }
    var UD = MO(42124),
      sD = MO(66570);
    const AD = {
      shown: null,
      waiting: []
    };

    function RD(OO) {
      if (OO.length <= 4) return OO;
      const DO = OO.reduce(((OO, DO) => DO.at < OO.at ? DO : OO));
      return OO.filter((OO => OO !== DO))
    }
    let jD = 1;

    function eD(OO, DO) {
      var MO, SO;
      const {
        t: HO
      } = (0, pO.E)(), IO = (0, CO.n)(), uO = (0, CO.i)(), [kO, aO] = (0, TO.useState)(AD), QO = (0, TO.useRef)(0), LO = (0, TO.useRef)(0);
      (0, TO.useEffect)((() => {
        if (DO) return () => {
          LO.current = performance.now()
        }
      }), [DO]);
      const [, gO] = (0, TO.useReducer)((OO => OO + 1), 0), [zO, PO] = (0, TO.useState)(new Map), [xO, XO] = (0, TO.useState)(null), [wO, ZO] = (0, TO.useState)(null), KO = (0, TO.useRef)(null);
      KO.current ??= yD(OO.get("hud"));
      const UO = OO => {
        const DO = performance.now();
        aO((MO => function(OO, DO) {
          return {
            ...OO,
            waiting: RD([...OO.waiting, DO])
          }
        }(MO, {
          ...OO,
          id: jD++,
          at: DO
        })))
      };
      (0, UD.d)((() => {
        const OO = performance.now(),
          DO = QO.current <= OO;
        QO.current = OO + 4e3, DO && gO()
      }));
      const AO = OO => {
          PO((DO => new Map(DO).set(OO, performance.now() + 1600)))
        },
        jO = (0, TO.useRef)(null);
      (0, EO.b)("localPlayerAliveSet", (DO => {
        var MO;
        if (!DO) return void(jO.current ??= performance.now());
        const TO = OO.get("death"),
          SO = jO.current;
        if (jO.current = null, null === SO || !TO || !(0, sD.b)(TO.at, SO)) return;
        const [, uO, kO, LO, gO, zO, , , EO] = TO.wire;
        if (EO || "match" !== (null === (MO = OO.get("hud").wire) || void 0 === MO ? void 0 : MO[0])) return;
        const PO = "player" === uO && "" !== kO,
          xO = {
            id: jD++,
            at: performance.now(),
            accent: PO ? {
              team: gO
            } : {
              tone: "Red"
            },
            iconItem: PO && "" !== zO ? zO : null,
            icon: "skull",
            title: PO ? HO("respawnPage:killedBy", {
              name: IO(LO)
            }) : eO(HO, uO),
            sub: PO ? zO : "" === LO ? "" : HO(`${RO}lastHitBy`, {
              name: IO(LO)
            })
          };
        QO.current = 0, aO((OO => function(OO, DO) {
          return {
            shown: {
              toast: DO,
              until: DO.at + 3e3
            },
            waiting: OO.waiting
          }
        }(OO, xO)))
      })), (0, vO.f)(cO("bedDestroyed"), (OO => {
        if (!OO) return;
        const [, DO, MO, , TO, , SO] = OO.wire;
        SO ? XO({
          until: performance.now() + 2500,
          value: OO.seq
        }) : (AO(DO), "phase" !== MO && UO({
          accent: {
            team: DO
          },
          iconItem: (0, sO.e)(DO),
          title: HO(`${sO.d}bedDestroyed`, {
            team: (0, sO.l)(HO, DO)
          }),
          sub: "" === TO ? "" : HO(`${sO.d}byPlayer`, {
            name: IO(TO)
          })
        }))
      })), (0, vO.f)(cO("teamEliminated"), (DO => {
        var MO;
        const TO = null === (MO = OO.get("hud").wire) || void 0 === MO ? void 0 : MO[3];
        if (!DO || DO.wire[1] === TO) return;
        const SO = DO.wire[1];
        AO(SO), UO({
          accent: {
            team: SO
          },
          iconItem: (0, sO.e)(SO),
          title: HO(`${sO.d}teamEliminated`, {
            team: (0, sO.l)(HO, SO)
          }),
          sub: ""
        })
      })), (0, vO.f)(cO("finalKills"), (OO => {
        const DO = OO.at(-1);
        DO && DO.wire[1] === uO && ZO({
          until: performance.now() + 1800,
          value: {
            id: DO.seq,
            victimName: IO(DO.wire[5])
          }
        })
      })), (0, vO.f)(cO("upgrade"), (OO => {
        if (!OO) return;
        const [, DO, MO, TO, SO] = OO.wire;
        if (DO === uO) return;
        const kO = (0, sO.n)(HO, TO, SO);
        UO({
          accent: {
            tone: "Cyan"
          },
          iconItem: null,
          title: "" === DO ? HO(`${sO.d}upgradeFree`, {
            upgrade: kO
          }) : HO(`${sO.d}upgradeBought`, {
            name: IO(MO),
            upgrade: kO
          }),
          sub: ""
        })
      })), (0, vO.f)(cO("hud"), (OO => {
        var DO;
        const MO = yD(OO),
          TO = performance.now();
        if ("match" === (null === (DO = OO.wire) || void 0 === DO ? void 0 : DO[0]))
          for (const [IO, uO] of null !== (SO = KO.current) && void 0 !== SO ? SO : []) {
            var SO;
            !MO.has(IO) && uO <= TO + 2e3 && UO({
              accent: {
                tone: "bedsGone" === IO ? "Red" : "Cyan"
              },
              iconItem: (0, sO.w)(IO),
              title: (0, sO.i)(HO, IO),
              sub: HO(`${sO.d}phaseReached_${IO}`)
            })
          }
        KO.current = MO
      }));
      const yO = performance.now(),
        iO = QO.current > yO,
        YO = iO || DO,
        {
          shown: WO
        } = kO,
        fO = null !== WO && WO.until > yO;
      (0, TO.useEffect)((() => {
        const OO = performance.now();
        aO((MO => function(OO, DO, MO) {
          const {
            shown: TO,
            waiting: SO
          } = OO, HO = null !== TO && TO.until > DO;
          if (MO > DO) return HO ? {
            shown: null,
            waiting: RD([TO.toast, ...SO])
          } : OO;
          if (HO) return OO;
          const IO = SO.filter((OO => {
            let {
              at: TO
            } = OO;
            return DO - Math.max(TO, MO) < 15e3
          }));
          if (0 === IO.length) return null === TO && 0 === SO.length ? OO : AD;
          const [uO, ...kO] = IO;
          return {
            shown: {
              toast: uO,
              until: DO + (kO.length > 0 ? 2e3 : 3e3)
            },
            waiting: kO
          }
        }(MO, OO, DO ? 1 / 0 : Math.max(QO.current, LO.current))))
      }), [kO, fO, iO, DO]);
      const NO = new Map([...zO].filter((OO => {
          let [, DO] = OO;
          return DO > yO
        }))),
        lO = [fO ? WO.until : 0, ...NO.values(), null !== (MO = null === xO || void 0 === xO ? void 0 : xO.until) && void 0 !== MO ? MO : 0, null !== (SO = null === wO || void 0 === wO ? void 0 : wO.until) && void 0 !== SO ? SO : 0, iO && kO.waiting.length > 0 ? QO.current : 0].filter((OO => OO > yO));
      return (0, pD.b)(lO.length > 0 ? Math.min(...lO) : 0), {
        toast: fO && !YO ? WO.toast : null,
        flashes: NO,
        bedLost: xO && xO.until > yO ? xO.value : null,
        stamp: wO && wO.until > yO ? wO.value : null
      }
    }

    function yD(OO) {
      var DO, MO;
      return new Map((null !== (DO = null === (MO = OO.wire) || void 0 === MO ? void 0 : MO[6]) && void 0 !== DO ? DO : []).map(((DO, MO) => {
        let [TO] = DO;
        return [TO, OO.scheduleAt[MO]]
      })))
    }

    function iD(OO) {
      let {
        store: DO,
        mode: MO
      } = OO;
      const SO = (0, UO.e)(DO, "hud"),
        HO = (0, CO.l)(),
        [IO, uO] = (0, TO.useState)(!1),
        kO = eD(DO, IO),
        {
          t: aO
        } = (0, pO.E)();
      ! function(OO, DO) {
        (0, TO.useEffect)((() => (0, VO.t)({
          mark: (MO, TO) => function(OO, DO, MO, TO) {
            const SO = null === DO.victim.id ? (0, sO.y)(DO.withItem) : null;
            if (null !== SO) return {
              tag: null,
              className: "BedwarsBedRow",
              victimName: TO(`${sO.d}bedRow`, {
                team: (0, sO.l)(TO, SO)
              })
            };
            const HO = DO.killer.id !== DO.victim.id && OO.get("leaderboard").some((OO => {
              let [MO] = OO;
              return MO === DO.killer.id
            }));
            return OO.get("finalKills").some((OO => {
              let {
                at: TO,
                wire: SO
              } = OO;
              return SO[4] === DO.victim.id && (!HO || SO[1] === DO.killer.id) && Math.abs(TO - MO) < 1e3
            })) ? {
              tag: TO(`${sO.d}finalTag`),
              className: null,
              victimName: null
            } : null
          }(OO, MO, TO, DO)
        })), [OO, DO]), (0, vO.f)(cO("finalKills"), VO.p)
      }(DO, aO);
      const QO = SO.wire;
      if (!QO || "match" !== QO[0] || HO) return null;
      const LO = QO[4];
      return (0, AO.jsxs)("div", {
        className: "BedwarsHud",
        children: [(0, AO.jsx)(kD, {
          hud: SO,
          wire: QO,
          moments: kO,
          matchEvents: MO.matchEvents,
          onToastsUnder: uO
        }), !LO && (0, AO.jsxs)(AO.Fragment, {
          children: [MO.wallet && (0, AO.jsx)(ZD, {}), (0, AO.jsx)(ID, {
            moments: kO
          })]
        })]
      })
    }
    var YD = MO(66572),
      WD = MO(39203),
      fD = MO(66580);

    function ND(OO) {
      var DO;
      let {
        store: MO,
        state: TO,
        noTierLossKey: SO
      } = OO;
      const {
        t: HO
      } = (0, pO.E)(), IO = (0, CO.n)(), uO = (0, sD.f)((0, UO.e)(MO, "death"), TO.alive), aO = (0, UO.e)(MO, "hud").wire, QO = iO(MO);
      (0, WD.h)(TO.showing);
      const [, LO = "other", gO = "", zO = "", EO = "", PO = "", xO = []] = null !== uO && void 0 !== uO ? uO : [], XO = "player" === LO && "" !== gO, wO = null === aO || void 0 === aO || null === (DO = aO[5].find((OO => {
        let [DO] = OO;
        return DO === aO[3]
      }))) || void 0 === DO ? void 0 : DO[1], KO = XO && (0, AO.jsxs)(AO.Fragment, {
        children: [PO && (0, AO.jsxs)(AO.Fragment, {
          children: [(0, AO.jsx)("span", {
            className: "BedwarsDeathItem",
            children: (0, AO.jsx)(ZO.e, {
              itemName: PO,
              amount: 0
            })
          }), (0, AO.jsx)("span", {
            className: "BedwarsDeathWeapon",
            children: PO
          }), (0, AO.jsx)("span", {
            children: "\xb7"
          })]
        }), (0, AO.jsx)(WO, {
          team: EO
        }), (0, AO.jsx)("span", {
          children: (0, sO.l)(HO, EO)
        })]
      }), jO = !XO && "" !== zO && HO(`${RO}lastHitBy`, {
        name: IO(zO)
      });
      return (0, AO.jsxs)("div", {
        className: "BedwarsDeathCard MatchDeathCard",
        style: XO ? (0, sO.m)(EO) : void 0,
        children: [QO && (0, AO.jsx)(nO.b, {
          level: 3,
          surface: "panel",
          className: "BedwarsDeathResult",
          children: (0, AO.jsx)(YO, {
            result: QO
          })
        }), (0, AO.jsx)(fD.c, {
          killerId: XO ? gO : null,
          eyebrow: XO && HO(`${RO}killedBy`),
          title: XO ? IO(zO) : eO(HO, LO),
          detail: KO || jO,
          state: TO
        }), (0, AO.jsxs)("div", {
          className: "BedwarsDeathLife",
          children: [aO && wO && (0, AO.jsxs)(nO.b, {
            as: "span",
            level: 3,
            surface: "card",
            className: kO()("BedwarsDeathChip SmallTextBold", "gone" === wO ? "Bad" : "Good"),
            children: [(0, AO.jsx)(WO, {
              team: aO[3],
              gone: "gone" === wO
            }), HO("gone" === wO ? `${RO}bedGoneLastLife` : `${RO}bedSafe`)]
          }), uO && xO.map((OO => (0, AO.jsx)(lD, {
            loss: OO
          }, OO[0]))), uO && 0 === xO.length && (0, AO.jsx)(nO.b, {
            as: "span",
            level: 3,
            surface: "card",
            className: "BedwarsDeathChip SmallTextBold Dim",
            children: HO(`${RO}${SO}`)
          })]
        }), (0, AO.jsx)("div", {
          className: "BedwarsDeathStatus FullyFancyText",
          children: TO.status
        })]
      })
    }

    function lD(OO) {
      let {
        loss: [DO, MO, TO]
      } = OO;
      const {
        t: SO
      } = (0, pO.E)();
      return (0, AO.jsxs)(nO.b, {
        as: "span",
        level: 3,
        surface: "card",
        className: "BedwarsDeathChip SmallTextBold",
        children: ["" !== TO && (0, AO.jsx)("span", {
          className: "BedwarsDeathItem",
          children: (0, AO.jsx)(ZO.e, {
            itemName: `${TO} ${DO}`,
            amount: 0
          })
        }), SO(`${RO}tool_${DO}`), ": ", (0, AO.jsx)("s", {
          children: MO
        }), "" !== TO && ` \u2192 ${TO}`]
      })
    }

    function dD(OO) {
      var DO;
      let {
        store: MO,
        actions: SO,
        showing: HO
      } = OO;
      const {
        t: IO
      } = (0, pO.E)(), uO = (0, UO.e)(MO, "hud").wire, kO = (0, UO.e)(MO, "eliminations"), aO = (0, UO.e)(MO, "leaderboard"), QO = iO(MO), LO = (0, CO.i)(), [gO, zO] = (0, TO.useState)(null);
      (0, TO.useLayoutEffect)((() => {
        const OO = null === gO || void 0 === gO ? void 0 : gO.parentElement;
        if (!gO || !OO) return;
        const DO = () => {
          OO.style.setProperty("--bwCardWidth", `${gO.offsetWidth+1}px`);
          const DO = [...OO.querySelectorAll(".RespawnActionLabel")].some((OO => OO.offsetHeight > 1.6 * parseFloat(getComputedStyle(OO).fontSize)));
          OO.classList.toggle("BedwarsEliminatedWrapped", DO)
        };
        DO();
        const MO = new ResizeObserver(DO);
        MO.observe(gO), MO.observe(OO);
        const TO = OO.querySelector(".BedwarsEliminatedActions");
        return TO && MO.observe(TO), () => {
          MO.disconnect()
        }
      }), [gO]);
      const EO = null !== uO && (null !== QO || "match" === uO[0] && uO[4]) && "" !== uO[3];
      if ((0, WD.h)(HO && EO), !uO || !EO) return (0, AO.jsx)(AO.Fragment, {
        children: SO
      });
      const xO = uO[3],
        XO = null === (DO = kO.find((OO => OO.wire[1] === xO))) || void 0 === DO ? void 0 : DO.wire,
        wO = aO.find((OO => OO[0] === LO));
      return (0, AO.jsxs)("div", {
        className: "BedwarsEliminated",
        children: [(0, AO.jsxs)(nO.b, {
          level: 3,
          surface: "panel",
          ref: zO,
          className: "BedwarsEliminatedCard",
          children: [QO && (0, AO.jsx)(YO, {
            result: QO
          }), !QO && (0, AO.jsxs)(AO.Fragment, {
            children: [(0, AO.jsxs)("div", {
              className: "BedwarsEliminatedTitle FullyFancyText",
              children: [(0, AO.jsx)(PO.b, {
                name: "skull"
              }), IO(`${RO}eliminated`)]
            }), (0, AO.jsxs)("div", {
              className: "BedwarsEliminatedPlace FullyFancyText",
              children: [XO && (0, AO.jsxs)(AO.Fragment, {
                children: ["#", XO[2], " ", (0, AO.jsx)("span", {
                  children: IO(`${RO}ofTeams`, {
                    teams: String(XO[3])
                  })
                })]
              }), !XO && (0, AO.jsx)("span", {
                children: IO(`${RO}teamPlaysOn`)
              })]
            })]
          }), wO && (0, AO.jsxs)("div", {
            className: "BedwarsEliminatedStats",
            children: [(0, AO.jsx)(CO.h, {
              surface: "card",
              value: String(wO[4]),
              label: IO(`${RO}finalKills`)
            }), (0, AO.jsx)(CO.h, {
              surface: "card",
              value: String(wO[5]),
              label: IO(`${RO}bedsBroken`)
            }), (0, AO.jsx)(CO.h, {
              surface: "card",
              value: String(wO[3]),
              label: IO(`${RO}kills`)
            })]
          })]
        }), (0, AO.jsx)("div", {
          className: "BedwarsEliminatedActions",
          children: SO
        })]
      })
    }
    var qD = MO(2969),
      hD = MO(39163),
      rD = MO(6629),
      cD = MO(42066),
      JD = MO(38945),
      BD = MO(6974),
      mD = MO(66583);

    function FD(OO) {
      var DO;
      let {
        store: MO
      } = OO;
      const SO = (0, UO.e)(MO, "roundEnd"),
        [HO, , , IO = ""] = null !== (DO = (0, UO.e)(MO, "hud").wire) && void 0 !== DO ? DO : [],
        uO = (0, EO.i)("localPlayerAlive"),
        kO = (0, KO.i)(SO.lobbyAt),
        aO = (0, CO.l)(),
        [QO, LO] = (0, TO.useState)(0),
        {
          isUiHidden: gO
        } = (0, bO.n)(["isUiHidden"]),
        zO = !1 === (0, rD.n)(),
        PO = "roundEnd" === SO.wire[0] && "ended" === HO && uO && kO > 0 && !aO && QO !== SO.lobbyAt && !gO && zO;
      return (0, WD.t)(PO), (0, AO.jsx)(JD.b, {
        showing: PO,
        globallyUniqueKey: "BedwarsResults",
        children: "roundEnd" === SO.wire[0] && (0, AO.jsx)(tD, {
          wire: SO.wire,
          myTeam: IO,
          secondsLeft: kO,
          close: () => {
            LO(SO.lobbyAt)
          }
        })
      })
    }

    function tD(OO) {
      let {
        wire: DO,
        myTeam: MO,
        secondsLeft: SO,
        close: HO
      } = OO;
      const {
        t: IO
      } = (0, pO.E)(), uO = (0, cD.e)(), aO = (0, hD.e)(), [QO] = (0, TO.useState)((() => performance.now())), LO = (0, WD.n)(QO), [, gO, , zO, EO, xO, wO, ZO, KO, UO] = DO;
      return (0, AO.jsx)(BD.b, {
        close: HO,
        togglePointerLock: !1,
        closeOnPressBackground: !1,
        className: "BedwarsResultsScreen MatchResultsScreen",
        children: (0, AO.jsxs)("section", {
          className: kO()("BedwarsResults", "win" === gO ? "Won" : "Lost"),
          role: "dialog",
          "aria-modal": "true",
          "aria-labelledby": "bedwarsResultsTitle",
          children: [(0, AO.jsxs)("header", {
            id: "bedwarsResultsTitle",
            className: "BedwarsResultsTop",
            children: [(0, AO.jsx)(CO.g, {
              children: yO(IO, DO)
            }), "spectated" !== gO && "" !== zO && (0, AO.jsx)("div", {
              className: "BedwarsResultsWhy SmallTextBold",
              style: (0, sO.m)(zO),
              children: IO(`${RO}teamWins`, {
                team: (0, sO.l)(IO, zO)
              })
            })]
          }), (0, AO.jsxs)("div", {
            className: "BedwarsResultsMid",
            children: [xO && (0, AO.jsx)(oD, {
              mvp: xO
            }), "spectated" !== gO && (0, AO.jsxs)("div", {
              className: "BedwarsResultsYou",
              children: [(0, AO.jsx)(CO.h, {
                surface: "hud",
                value: String(ZO),
                label: IO(`${RO}finalKills`)
              }), (0, AO.jsx)(CO.h, {
                surface: "hud",
                value: String(KO),
                label: IO(`${RO}bedsBroken`)
              }), (0, AO.jsx)(CO.h, {
                surface: "hud",
                value: String(wO),
                label: IO(`${RO}kills`)
              })]
            }), EO.length > 0 && (0, AO.jsx)("ol", {
              className: "BedwarsResultsPlaces",
              children: EO.map((OO => (0, AO.jsx)(vD, {
                entry: OO,
                mine: OO[0] === MO && "spectated" !== gO
              }, OO[0])))
            })]
          }), (0, AO.jsxs)("div", {
            className: "BedwarsResultsActions",
            children: [(0, AO.jsxs)(XO.R, {
              onClick: qD.f,
              disabled: !LO,
              touchPressOn: "pointerup",
              children: [(0, AO.jsx)(PO.b, {
                name: "door-open"
              }), " ", IO(`${RO}leave`)]
            }), (0, AO.jsx)(XO.f, {
              onClick: HO,
              disabled: !LO,
              touchPressOn: "pointerup",
              children: IO("sessionBasedGame:stayInLobby")
            }), (0, AO.jsxs)(XO.m, {
              className: "BedwarsResultsPlayAgain",
              onClick: uO,
              disabled: !LO,
              padDefaultFocus: !0,
              touchPressOn: "pointerup",
              children: [(0, AO.jsx)(mD.b, {
                secondsLeft: SO,
                totalSeconds: Math.round(UO / 1e3),
                done: !1
              }), IO("respawnPage:playAgain")]
            })]
          }), null !== aO && (0, AO.jsx)(hD.c, {
            offer: aO
          })]
        })
      })
    }

    function oD(OO) {
      let {
        mvp: [DO, MO, TO, , , SO, HO]
      } = OO;
      const {
        t: IO
      } = (0, pO.E)(), uO = (0, CO.n)();
      return (0, AO.jsxs)(nO.b, {
        level: 3,
        surface: "panel",
        className: "BedwarsResultsMvp",
        style: (0, sO.m)(TO),
        children: [(0, AO.jsx)("span", {
          className: "BedwarsResultsCrown",
          children: (0, AO.jsx)(PO.b, {
            name: "crown"
          })
        }), (0, AO.jsx)("div", {
          className: "BedwarsResultsMvpHead",
          children: (0, AO.jsx)(CO.e, {
            playerId: DO
          })
        }), (0, AO.jsx)("div", {
          className: "BedwarsResultsMvpLabel SmallTextBold",
          children: IO(`${RO}mvp`)
        }), (0, AO.jsx)("div", {
          className: "BedwarsResultsMvpName SmallTextBold",
          children: uO(MO)
        }), (0, AO.jsx)("div", {
          className: "BedwarsResultsMvpStats SmallTextBold",
          children: IO(`${RO}mvpStats`, {
            finalKills: String(SO),
            beds: String(HO)
          })
        })]
      })
    }

    function vD(OO) {
      let {
        entry: [DO, MO],
        mine: TO
      } = OO;
      const {
        t: SO
      } = (0, pO.E)();
      return (0, AO.jsxs)("li", {
        className: kO()("BedwarsResultsPlace SmallTextBold", {
          Mine: TO
        }),
        style: (0, sO.m)(DO),
        children: [(0, AO.jsxs)("span", {
          className: "BedwarsResultsPlaceNumber",
          children: ["#", MO]
        }), (0, AO.jsx)(WO, {
          team: DO
        }), (0, AO.jsx)("span", {
          className: "BedwarsResultsPlaceTeam",
          children: (0, sO.l)(SO, DO)
        })]
      })
    }

    function VD(OO) {
      var DO, MO;
      let {
        store: SO,
        mode: IO
      } = OO;
      const uO = "lobby" !== (null !== (DO = null === (MO = (0, UO.e)(SO, "hud").wire) || void 0 === MO ? void 0 : MO[0]) && void 0 !== DO ? DO : "lobby");
      return (0, YD.e)(uO), (0, TO.useEffect)((() => {
        const OO = (0, HO.N)((OO => (0, AO.jsx)(ND, {
            store: SO,
            state: OO,
            noTierLossKey: IO.noTierLossKey
          })), {
            closesOnRespawn: !0
          }),
          DO = (0, HO.E)(((OO, DO) => (0, AO.jsx)(dD, {
            store: SO,
            actions: OO,
            showing: DO
          })));
        return () => {
          OO(), DO()
        }
      }), [SO, IO.noTierLossKey]), (0, AO.jsx)(FD, {
        store: SO
      })
    }

    function bD(OO) {
      return (0, AO.jsxs)(AO.Fragment, {
        children: [(0, AO.jsx)(iD, {
          ...OO
        }), (0, AO.jsx)(VD, {
          ...OO
        }), (0, AO.jsx)(tO, {
          ...OO
        })]
      })
    }
    const GD = "BedwarsUi";
    class nD {
      constructor(OO) {
        this.mode = OO, this.store = new JO, this.votes = null, this.unregisterUi = null
      }
      open(OO) {
        let DO = arguments.length > 1 && void 0 !== arguments[1] ? arguments[1] : null;
        document.body.classList.add(GD);
        const MO = (0, IO.c)(OO);
        this.votes = MO, this.unregisterUi = (0, HO.P)((0, TO.createElement)(TO.Fragment, null, (0, TO.createElement)(bD, {
          store: this.store,
          votes: MO,
          mode: this.mode
        }), DO), {
          content: (0, TO.createElement)(fO, {
            store: this.store,
            titleKey: this.mode.boardTitleKey
          })
        })
      }
      close() {
        var OO, DO;
        document.body.classList.remove(GD), null === (OO = this.unregisterUi) || void 0 === OO || OO.call(this), this.unregisterUi = null, null === (DO = this.votes) || void 0 === DO || DO.dispose(), this.votes = null
      }
      iL(OO, DO) {
        if (this.store.iL(OO, DO) && OO === SO) {
          var MO;
          const OO = this.store.get("lobby").wire;
          null === (MO = this.votes) || void 0 === MO || MO.onCards("lobby" === OO[0] ? OO[7] : [])
        }
      }
    }
  },
  39008: (OO, DO, MO) => {
    MO.d(DO, {
      C: () => QO,
      F: () => pO,
      c: () => HO,
      d: () => SO,
      e: () => uO,
      i: () => LO,
      l: () => aO,
      m: () => IO,
      n: () => PO,
      p: () => xO,
      t: () => wO,
      u: () => zO,
      w: () => gO,
      y: () => kO
    });
    var TO = MO(390);
    const SO = "bedwarsHud:",
      HO = ["Coal", "Iron Bar", "Diamond", "Moonstone"];

    function IO(OO) {
      if ("" !== OO) return {
        "--team": (0, TO.$)(OO),
        "--teamText": (0, TO.ab)(OO)
      }
    }

    function uO(OO) {
      return `${(0,TO._)(OO)} Bed`
    }

    function kO(OO) {
      const DO = /^_?(\w+) Bed$/.exec(OO);
      return DO ? (0, TO.N)(DO[1]) : null
    }

    function aO(OO, DO) {
      return OO(`${SO}team_${DO}`)
    }

    function QO(OO, DO) {
      return [...OO.filter((OO => {
        let [MO] = OO;
        return MO === DO
      })), ...OO.filter((OO => {
        let [MO] = OO;
        return MO !== DO
      }))]
    }

    function LO(OO, DO) {
      return OO(`${SO}phase_${DO}`)
    }

    function gO(OO) {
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

    function zO(OO) {
      return "slowerRespawns" === OO ? "hourglass" : "shield-halved"
    }
    const EO = new Set(["armour", "damage", "generator", "fortune", "bedTrap"]);

    function PO(OO, DO, MO) {
      return EO.has(DO) ? OO(`${SO}upgrade_${DO}`, {
        level: (0, TO.R)(MO)
      }) : OO("alarm" === DO && MO >= 2 ? `${SO}upgrade_recallAlarm` : `${SO}upgrade_${DO}`)
    }

    function xO(OO) {
      return OO.chest ? null : HO.map((DO => {
        let MO = 0;
        for (const SO of OO.player) {
          var TO;
          if ((null === SO || void 0 === SO ? void 0 : SO.name) === DO) MO += null !== (TO = SO.amount) && void 0 !== TO ? TO : 1
        }
        return MO
      })).join(",")
    }

    function XO(OO) {
      return OO.split(",").map(Number)
    }

    function pO(OO, DO) {
      const MO = null === DO ? void 0 : XO(DO);
      return Object.fromEntries(HO.map(((DO, TO) => {
        var SO;
        const HO = OO[DO],
          IO = null !== (SO = null === HO || void 0 === HO ? void 0 : HO.amount) && void 0 !== SO ? SO : 0,
          uO = null === HO || void 0 === HO ? void 0 : HO.inventoryAmount;
        return [DO, MO && void 0 !== uO ? Math.max(0, IO + MO[TO] - uO) : IO]
      })))
    }

    function wO(OO, DO) {
      const MO = XO(DO);
      return HO.every(((DO, TO) => {
        var SO;
        return (null === (SO = OO[DO]) || void 0 === SO ? void 0 : SO.inventoryAmount) === MO[TO]
      }))
    }
  },
  66479: (OO, DO, MO) => {
    MO.d(DO, {
      c: () => uO
    });
    var TO = MO(390),
      SO = MO(42369),
      HO = MO(44762);
    const IO = ["Leaf Bed", "_Leaf Bed Head", ...TO.Tc.flatMap((OO => [`${OO} Bed`, `_${OO} Bed Head`, `${OO} Strongbed`, `_${OO} Strongbed Head`]))];

    function uO() {
      let OO;
      return {
        onCreate(DO) {
          OO = DO
        },
        altVetoBlocks: IO,
        onPlayerAttemptAltAction(DO, MO, TO, IO, uO, kO) {
          var aO;
          if ((0, SO.b)(OO.getMetaInfo(uO).rootName) && !OO.isEntityInteractable(kO) && (0, HO.f)(null === (aO = OO.lN(DO)) || void 0 === aO ? void 0 : aO.typeObj.type)) return "preventAction"
        }
      }
    }
  },
  42369: (OO, DO, MO) => {
    function TO(OO) {
      return OO.includes("Leaf Bed")
    }

    function SO(OO) {
      return / Bed(?: Head)?(?:\||$)/.test(OO) && !TO(OO)
    }

    function HO(OO) {
      return OO.includes(" Strongbed")
    }

    function IO(OO) {
      return TO(OO) || SO(OO) || HO(OO)
    }
    MO.d(DO, {
      b: () => IO,
      d: () => TO,
      e: () => HO,
      i: () => SO
    })
  }
};
Object.freeze(modules);
for (const OO in modules) Object.freeze(modules[OO]);