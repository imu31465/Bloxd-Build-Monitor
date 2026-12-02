export const id = 10;
export const ids = [10];
export const modules = {
  39550: (UU, oU, yU) => {
    yU.d(oU, {
      c: () => CU,
      d: () => wU,
      h: () => hU,
      i: () => TU
    });
    var qU = yU(36417),
      RU = yU(3796),
      DU = yU(3799),
      VU = yU(10471),
      kU = yU(1793),
      MU = yU(68),
      ZU = yU(76),
      nU = yU(1548);

    function TU() {
      var UU;
      return (0, kU.l)(RU.f, (0, RU.D)()), (0, nU.jsx)(nU.Fragment, {
        children: null === (UU = (0, RU.D)()) || void 0 === UU ? void 0 : UU.content
      })
    }

    function hU(UU) {
      var oU;
      let {
        show: yU
      } = UU;
      (0, kU.l)(RU.f, (0, RU.D)());
      const ZU = null === (oU = (0, RU.D)()) || void 0 === oU ? void 0 : oU.menu;
      return (0, MU.useEffect)((() => {
        var UU;
        yU || (null === ZU || void 0 === ZU || null === (UU = ZU.onClose) || void 0 === UU || UU.call(ZU), (0, DU.s)())
      }), [yU, ZU]), (0, MU.useEffect)((() => yU ? (0, VU.f)(DU.C, DU.f) : void 0), [yU]), (0, nU.jsx)(qU.b, {
        showing: yU,
        globallyUniqueKey: "clientGameMenu",
        children: null === ZU || void 0 === ZU ? void 0 : ZU.content
      })
    }
    const PU = new Map,
      pU = new Set;

    function mU(UU, oU) {
      oU ? PU.set(UU, oU) : PU.delete(UU);
      for (const yU of pU) yU()
    }

    function CU(UU) {
      let {
        placement: oU = "bottom"
      } = UU;
      const yU = (0, MU.useRef)(null);
      return (0, MU.useLayoutEffect)((() => {
        const UU = yU.current;
        return mU(oU, UU), () => {
          PU.get(oU) === UU && mU(oU, null)
        }
      }), [oU]), (0, nU.jsx)("div", {
        ref: yU,
        id: `clientGameHud-${oU}`,
        style: {
          display: "contents"
        }
      })
    }

    function wU(UU) {
      let {
        children: oU,
        placement: yU = "bottom"
      } = UU;
      const [qU, RU] = (0, MU.useState)((() => {
        var UU;
        return null !== (UU = PU.get(yU)) && void 0 !== UU ? UU : null
      }));
      return (0, MU.useEffect)((() => {
        const UU = () => {
          var UU;
          RU(null !== (UU = PU.get(yU)) && void 0 !== UU ? UU : null)
        };
        return pU.add(UU), UU(), () => {
          pU.delete(UU)
        }
      }), [yU]), qU ? (0, ZU.createPortal)(oU, qU) : null
    }
  },
  39555: (UU, oU, yU) => {
    yU.d(oU, {
      e: () => rU,
      f: () => wU,
      g: () => lU
    });
    const qU = !0;
    var RU = yU(305),
      DU = yU(1678),
      VU = (yU(2367), yU(2335), yU(1615)),
      kU = yU(1793),
      MU = yU(3383),
      ZU = yU(3761);
    const nU = "postMatchShownChanged";
    let TU, hU = !1,
      PU = 0,
      pU = 0;
    const mU = 3e4;

    function CU(UU) {
      const oU = ++PU;
      return (0, VU.g)("post_match_screen_v1", {
        maxAgeMs: UU
      }).catch((UU => (console.warn("Couldn't read the post-match screen's live flag", UU), null))).then((UU => {
        if (null !== UU && oU > pU) {
          pU = oU;
          const yU = TU !== UU;
          TU = UU, yU && DU.b.MT(nU, !UU, !0)
        }
      }))
    }

    function wU() {
      qU && CU(null === KU ? mU : 0)
    }
    let KU = null;

    function FU(UU) {
      var oU;
      return (null === (oU = KU) || void 0 === oU ? void 0 : oU.matchKey) !== UU && (KU = {
        matchKey: UU,
        off: TU,
        noted: !1
      }), KU
    }

    function eU(UU) {
      if (hU) return !0;
      if (!qU || "results" !== RU.b.post_match_screen_v1) return !1;
      const oU = null === UU ? TU : FU(UU).off;
      return void 0 === oU ? void 0 : !oU
    }

    function lU() {
      var UU, oU;
      const yU = null !== (UU = null === (oU = (0, ZU.g)("postMatchReport")) || void 0 === oU ? void 0 : oU.matchKey) && void 0 !== UU ? UU : null,
        qU = (0, MU.c)();
      return (0, kU.i)(nU, qU), eU(yU)
    }

    function sU(UU) {
      UU.off || (0, RU.m)("post_match_screen_v1")
    }

    function rU(UU) {
      if (!qU) return;
      const oU = FU(UU);
      oU.noted || (oU.noted = !0, void 0 === oU.off ? CU(mU).then((() => {
        var yU;
        KU === oU && (oU.off = null !== (yU = TU) && void 0 !== yU && yU, sU(oU), DU.b.MT(nU, !0 === eU(UU), !0))
      })).catch((UU => {
        console.warn("Couldn't apply the post-match screen's live flag", UU)
      })) : sU(oU))
    }
  },
  6381: (UU, oU, yU) => {
    yU.d(oU, {
      d: () => hU
    });
    var qU = yU(1350),
      RU = yU.n(qU),
      DU = yU(1721),
      VU = yU(1812),
      kU = yU(5414),
      MU = yU(142),
      ZU = yU(4347),
      nU = yU(5430),
      TU = yU(1548);

    function hU(UU) {
      let {
        game: oU
      } = UU;
      const yU = (0, MU.is99NightsCrazyGamesBundle)() ? "large" : "small",
        qU = (0, ZU.e)(oU, yU),
        hU = (0, kU.f)(qU),
        PU = void 0 !== hU.blurhash;
      return (0, TU.jsxs)("div", {
        className: "SchematicImageContainer",
        children: [hU.isLoading && !PU && (0, TU.jsx)(VU.b, {
          loaderType: "Secondary"
        }), !hU.failed && (null !== hU.src || PU) && (0, TU.jsx)("div", {
          className: RU()("SchematicImage", nU.i, {
            SchematicImageFadeIn: hU.fadeIn && !PU
          }),
          style: (0, nU.h)(hU),
          children: (0, TU.jsx)(nU.e, {
            image: hU
          })
        }), hU.failed && (0, TU.jsx)("div", {
          className: "SchematicImageError",
          children: (0, TU.jsx)(DU.c, {
            name: "face-dizzy"
          })
        })]
      })
    }
  },
  6385: (UU, oU, yU) => {
    yU.d(oU, {
      e: () => kU
    });
    var qU = yU(68),
      RU = yU(1350),
      DU = yU.n(RU),
      VU = yU(1548);

    function kU(UU) {
      let {
        columns: oU,
        rows: yU,
        getRowKey: RU,
        renderRow: kU,
        className: MU
      } = UU;
      return (0, VU.jsxs)("table", {
        className: DU()("Table", MU),
        children: [(0, VU.jsx)("thead", {
          children: (0, VU.jsx)("tr", {
            children: oU.map((UU => (0, VU.jsx)("th", {
              children: UU.header
            }, UU.key)))
          })
        }), (0, VU.jsx)("tbody", {
          children: yU.map(((UU, oU) => (0, VU.jsx)(qU.Fragment, {
            children: kU(UU, oU)
          }, RU(UU))))
        })]
      })
    }
  },
  39607: (UU, oU, yU) => {
    yU.d(oU, {
      e: () => DU
    });
    var qU = yU(2385),
      RU = yU(1793);

    function DU(UU) {
      (0, qU.c)("shotDamageToShow", UU), (0, RU.i)("yourAttackHit", UU), (0, RU.i)("localGunHitmarker", UU), (0, RU.i)("damagedByOtherPlayer", UU)
    }
  },
  39579: (UU, oU, yU) => {
    yU.d(oU, {
      e: () => VU,
      i: () => RU,
      m: () => DU
    });
    var qU = yU(68);

    function RU(UU) {
      return kU(UU, MU)
    }

    function DU(UU) {
      return kU(UU, ZU)
    }

    function VU(UU) {
      return `${Math.floor(UU/60)}:${String(UU%60).padStart(2,"0")}`
    }

    function kU(UU, oU) {
      const [, yU] = (0, qU.useState)(null);
      return (0, qU.useEffect)((() => {
        if (0 === UU) return;
        const qU = window.setInterval((() => {
          const qU = oU(UU);
          yU((oU => (null === oU || void 0 === oU ? void 0 : oU.endsAt) === UU && oU.value === qU ? oU : {
            endsAt: UU,
            value: qU
          }))
        }), 250);
        return () => {
          window.clearInterval(qU)
        }
      }), [UU, oU]), oU(UU)
    }

    function MU(UU) {
      return (UU - performance.now()) / 1e3
    }

    function ZU(UU) {
      return Math.max(0, Math.ceil(MU(UU)))
    }
  },
  39557: (UU, oU, yU) => {
    yU.d(oU, {
      e: () => MU
    });
    var qU = yU(1683),
      RU = yU(21),
      DU = yU(2385),
      VU = yU(1653),
      kU = yU(1870);

    function MU() {
      const UU = (0, kU.useNavigatePreserveSearch)(),
        {
          gameNameWithVariation: oU
        } = (0, DU.i)("connectedGame");
      return () => {
        (0, VU.cb)((() => {
          (0, RU.m)("inGameReplay"), UU((0, qU.d)(oU))
        }), "video_start")
      }
    }
  },
  10471: (UU, oU, yU) => {
    yU.d(oU, {
      c: () => DU,
      f: () => RU
    });
    let qU = null;
    const RU = function(UU) {
        const oU = {
          cycle: UU,
          canCycle: arguments.length > 1 && void 0 !== arguments[1] ? arguments[1] : () => !0
        };
        return qU = oU, () => {
          qU === oU && (qU = null)
        }
      },
      DU = () => {
        var UU;
        return null !== (UU = qU) && void 0 !== UU && UU.canCycle() ? qU.cycle : null
      }
  },
  42283: (UU, oU, yU) => {
    yU.d(oU, {
      b: () => RU
    });
    const qU = 1e3;

    function RU(UU, oU) {
      const yU = performance.now() + UU;
      return 0 !== oU && Math.abs(yU - oU) < qU ? oU : yU
    }
  },
  39455: (UU, oU, yU) => {
    yU.d(oU, {
      b: () => nU,
      e: () => DU,
      i: () => hU,
      j: () => kU,
      n: () => MU,
      o: () => PU,
      s: () => ZU
    });
    var qU = yU(28),
      RU = yU(1667);
    const DU = "clientGameKillfeedChanged";
    let VU = null;

    function kU() {
      return (0, RU.f)() ? null : VU
    }

    function MU() {
      qU.m.MT(DU)
    }

    function ZU(UU) {
      return VU = UU, MU(), () => {
        VU === UU && (VU = null, MU())
      }
    }
    const nU = "clientGameHeldItemLabelChanged";
    let TU = null;

    function hU() {
      return (0, RU.f)() ? null : TU
    }

    function PU(UU) {
      return TU = UU, qU.m.MT(nU), () => {
        TU === UU && (TU = null, qU.m.MT(nU))
      }
    }
  },
  42275: (UU, oU, yU) => {
    yU.d(oU, {
      b: () => DU,
      e: () => VU
    });
    var qU = yU(28),
      RU = yU(1747);
    class DU {
      constructor(UU, oU) {
        this.sliceEvent = UU, this.slices = oU, this.seq = 0
      }
      get(UU) {
        return this.slices[UU]
      }
      set(UU, oU) {
        this.slices[UU] = oU, qU.m.MT(this.sliceEvent(UU), oU, !0)
      }
      entry(UU) {
        return {
          seq: ++this.seq,
          at: performance.now(),
          wire: UU
        }
      }
    }

    function VU(UU, oU) {
      return (0, RU.d)(UU.sliceEvent(oU), (() => UU.get(oU)))
    }
  },
  42249: (UU, oU, yU) => {
    yU.r(oU), yU.d(oU, {
      default: () => go
    });
    var qU = yU(68);
    const RU = "bedwarsLobby";
    var DU = yU(3796),
      VU = yU(40975),
      kU = yU(42258),
      MU = yU(1350),
      ZU = yU.n(MU),
      nU = yU(2385),
      TU = yU(1721),
      hU = yU(2306),
      PU = yU(1440),
      pU = yU(42269),
      mU = yU(42272),
      CU = yU(2325),
      wU = yU(39579),
      KU = yU(42275),
      FU = yU(36487),
      eU = yU(1548);
    const lU = "bedwarsOverlays:";

    function sU(UU, oU) {
      const [, yU, qU, RU, DU] = oU;
      return "spectated" === yU ? "" === RU ? UU(`${lU}matchOver`) : UU(`${lU}teamWins`, {
        team: (0, FU.s)(UU, RU)
      }) : "win" === yU ? UU(`${lU}victory`) : 0 === qU || DU.length <= 2 ? UU(`${lU}defeat`) : UU(`${lU}placeTitle`, {
        place: String(qU)
      })
    }

    function rU(UU) {
      var oU;
      const yU = null === (oU = (0, KU.e)(UU, "hud").wire) || void 0 === oU ? void 0 : oU[0],
        {
          wire: qU,
          lobbyAt: RU
        } = (0, KU.e)(UU, "roundEnd"),
        DU = (0, wU.m)(RU) > 0;
      return "ended" === yU && "roundEnd" === qU[0] && "spectated" !== qU[1] && DU ? qU : null
    }

    function aU(UU) {
      let {
        result: oU
      } = UU;
      const {
        t: yU
      } = (0, PU.J)(), qU = oU[3];
      return (0, eU.jsxs)("div", {
        className: ZU()("BedwarsResultHeading", {
          Won: "win" === oU[1]
        }),
        children: [(0, eU.jsx)("div", {
          className: "BedwarsResultHeadingTitle FullyFancyText",
          children: sU(yU, oU)
        }), "" !== qU && (0, eU.jsx)("div", {
          className: "BedwarsResultHeadingWinner SmallTextBold",
          style: (0, FU.t)(qU),
          children: yU(`${lU}teamWins`, {
            team: (0, FU.s)(yU, qU)
          })
        })]
      })
    }

    function OU(UU) {
      let {
        team: oU,
        gone: yU = !1
      } = UU;
      return (0, eU.jsx)("span", {
        className: ZU()("BedwarsBedIcon", {
          Gone: yU
        }),
        children: (0, eU.jsx)(CU.d, {
          itemName: (0, FU.l)(oU),
          amount: 0
        })
      })
    }

    function JU(UU) {
      var oU;
      let {
        store: yU,
        variation: qU
      } = UU;
      const {
        t: RU
      } = (0, PU.J)(), DU = (0, KU.e)(yU, "leaderboard"), [, VU = "", kU = "", MU = "", , ZU = []] = null !== (oU = (0, KU.e)(yU, "hud").wire) && void 0 !== oU ? oU : [], nU = ZU.filter((UU => UU[3] > 0)), TU = (0, FU.G)(nU, MU);
      return (0, eU.jsx)(pU.j, {
        titleId: "bedwarsBoardTitle",
        title: RU(`${lU}mode_${null!==qU&&void 0!==qU?qU:"4v4v4v4"}`),
        className: `BedwarsBoard BedwarsBoardCols${YU(TU.length)}`,
        meta: (0, eU.jsxs)(eU.Fragment, {
          children: [VU && (0, eU.jsx)("span", {
            children: VU
          }), kU && (0, eU.jsx)("span", {
            className: "BedwarsBoardMutation",
            children: kU
          })]
        }),
        children: TU.map((UU => (0, eU.jsx)(GU, {
          team: UU,
          mine: UU[0] === MU,
          rows: DU.filter((oU => oU[2] === UU[0]))
        }, UU[0])))
      })
    }

    function GU(UU) {
      let {
        team: [oU, yU, qU, , RU],
        mine: DU,
        rows: VU
      } = UU;
      const {
        t: kU
      } = (0, PU.J)(), MU = (0, mU.p)(), hU = (0, mU.j)(), CU = (0, nU.i)("lobbyLeaderboardRows"), wU = [{
        key: "name",
        header: (0, eU.jsxs)("span", {
          className: "MatchBoardTeam",
          children: [(0, eU.jsxs)("span", {
            className: "BedwarsBoardTeamName",
            children: [(0, eU.jsx)(OU, {
              team: oU,
              gone: "gone" === yU
            }), (0, FU.s)(kU, oU), DU && (0, eU.jsxs)("span", {
              className: "MatchBoardYou",
              children: [" \xb7 ", kU(`${lU}you`)]
            })]
          }), (0, eU.jsxs)("span", {
            className: "BedwarsBoardBed",
            children: ["gone" !== yU && (0, eU.jsxs)(eU.Fragment, {
              children: [(0, eU.jsx)(TU.c, {
                name: "check"
              }), " ", kU(`${lU}bed`)]
            }), "gone" === yU && !RU && kU(`${lU}alive`, {
              players: String(qU)
            }), "gone" === yU && RU && kU(`${lU}out`)]
          })]
        })
      }, {
        key: "kills",
        header: (0, eU.jsx)("abbr", {
          title: kU(`${lU}kills`),
          children: kU(`${lU}killsShort`)
        })
      }, {
        key: "finalKills",
        header: (0, eU.jsx)("abbr", {
          title: kU(`${lU}finalKills`),
          children: kU(`${lU}finalKillsShort`)
        })
      }, {
        key: "beds",
        header: (0, eU.jsx)("abbr", {
          title: kU(`${lU}bedsBroken`),
          children: kU(`${lU}bedsShort`)
        })
      }];
      return (0, eU.jsx)(pU.f, {
        className: ZU()("BedwarsBoardCard", {
          Mine: DU
        }),
        columns: wU,
        teamStyle: (0, FU.t)(oU),
        rows: VU,
        getRowKey: UU => UU[0],
        renderRow: UU => {
          let [oU, yU, , qU, RU, DU, VU] = UU;
          return (0, eU.jsx)(pU.d, {
            playerId: oU,
            name: MU(yU),
            mine: oU === hU,
            dead: "alive" !== VU,
            note: QU(CU[oU]),
            values: [qU, RU, DU]
          })
        }
      })
    }

    function YU(UU) {
      return UU <= 2 || 4 === UU ? 2 : UU <= 6 ? 3 : 4
    }

    function QU(UU) {
      var oU, yU;
      const qU = null === UU || void 0 === UU || null === (oU = UU.values) || void 0 === oU ? void 0 : oU.rank,
        RU = null === UU || void 0 === UU || null === (yU = UU.values) || void 0 === yU ? void 0 : yU.mmrDisplay;
      return void 0 === qU || void 0 === RU ? null : (0, eU.jsxs)(eU.Fragment, {
        children: [(0, eU.jsx)(hU.c, {
          text: qU
        }), " \xb7 ", (0, eU.jsx)(hU.c, {
          text: RU
        })]
      })
    }
    var AU = yU(42283);
    const HU = ["bedDestroyed", "teamEliminated", "upgrade", "alarm", "death"];

    function bU(UU) {
      return `bedwars:${UU}`
    }
    class xU extends KU.b {
      constructor() {
        super(bU, {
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
          finalKills: [],
          bedDestroyed: null,
          teamEliminated: null,
          eliminations: [],
          upgrade: null,
          alarm: null,
          death: null
        })
      }
      HT(UU, oU) {
        switch (UU) {
          case "bedwarsHud":
            return this.receiveHud(oU), !0;
          case RU: {
            const UU = oU;
            return this.set("lobby", {
              wire: UU,
              startsAt: "lobby" === UU[0] ? (0, AU.b)(UU[2], this.get("lobby").startsAt) : 0
            }), !0
          }
          case "bedwarsRoundEnd": {
            const UU = oU;
            return this.set("roundEnd", {
              wire: UU,
              lobbyAt: "roundEnd" === UU[0] ? performance.now() + UU[9] : 0
            }), !0
          }
          case "bedwarsLeaderboard":
            return this.set("leaderboard", oU), !0;
          case "bedwarsEvent":
            return this.receiveEvent(oU), !0;
          default:
            return !1
        }
      }
      receiveHud(UU) {
        var oU;
        const yU = this.get("hud"),
          qU = (null === (oU = yU.wire) || void 0 === oU ? void 0 : oU[0]) === UU[0];
        if (yU.wire && !qU && "lobby" === UU[0]) {
          for (const UU of HU) this.set(UU, null);
          this.set("eliminations", [])
        }
        const RU = new Map(qU && yU.wire ? yU.wire[6].map(((UU, oU) => {
            let [qU] = UU;
            return [qU, yU.scheduleAt[oU]]
          })) : []),
          [DU, VU] = UU[7];
        this.set("hud", {
          wire: UU,
          scheduleAt: UU[6].map((UU => {
            var oU;
            let [yU, qU] = UU;
            return (0, AU.b)(qU, null !== (oU = RU.get(yU)) && void 0 !== oU ? oU : 0)
          })),
          shrinkAt: "scheduled" === DU ? (0, AU.b)(VU, yU.shrinkAt) : 0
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
            const oU = this.entry(UU);
            this.set("teamEliminated", oU), this.set("eliminations", [...this.get("eliminations"), oU]);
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
    var NU = yU(42287),
      zU = yU(42290),
      vU = yU(42298);

    function tU(UU) {
      let {
        store: oU,
        votes: yU
      } = UU;
      const qU = (0, KU.e)(oU, "lobby");
      if ("lobby" !== qU.wire[0]) return null;
      const RU = qU.wire;
      return (0, eU.jsx)(NU.e, {
        status: (0, eU.jsx)(gU, {
          wire: RU,
          startsAt: qU.startsAt
        }),
        cards: RU[7].length > 0 && (0, eU.jsx)(vU.d, {
          maps: RU[7],
          myVoteWeight: RU[8],
          votes: yU,
          imageDir: "bedwars",
          className: "BedwarsVoteStrip",
          mutationLabel: UU => "" === UU ? null : UU
        })
      })
    }
    const gU = (0, qU.memo)((function(UU) {
      let {
        wire: oU,
        startsAt: yU
      } = UU;
      const [, qU, , RU, DU, VU, kU] = oU, {
        t: MU
      } = (0, PU.J)();
      return (0, eU.jsxs)(zU.h, {
        waiting: "waiting" === qU,
        startsAt: yU,
        children: [VU.length > 0 && (0, eU.jsxs)("span", {
          className: "BedwarsLobbyTeams",
          children: [(0, eU.jsx)("span", {
            className: "BedwarsLobbyPads",
            children: VU.map((UU => {
              let [oU, yU, qU] = UU;
              return (0, eU.jsx)(zU.b, {
                className: "BedwarsLobbyPad",
                label: kU === oU ? (0, FU.s)(MU, oU) : void 0,
                title: (0, FU.s)(MU, oU),
                count: yU,
                cap: qU,
                mine: kU === oU,
                style: (0, FU.t)(oU)
              }, oU)
            }))
          }), (0, eU.jsx)(zU.j, {
            onPad: "" !== kU
          })]
        }), 0 === VU.length && (0, eU.jsx)(zU.f, {
          count: RU,
          max: DU
        })]
      })
    }));
    var LU = yU(1793),
      IU = yU(39455),
      BU = yU(21),
      jU = yU(36608),
      SU = yU(42303),
      dU = yU(42305);

    function uU(UU) {
      let {
        moments: oU
      } = UU;
      const {
        t: yU
      } = (0, PU.J)(), {
        isTouchScreen: qU
      } = (0, BU.q)(["isTouchScreen"]), {
        bedLost: RU,
        stamp: DU
      } = oU;
      return (0, eU.jsxs)(eU.Fragment, {
        children: [null !== RU && (0, eU.jsx)("div", {
          className: "BedwarsBedLostEdge"
        }, RU), null !== DU && (0, eU.jsx)(dU.e, {
          place: qU ? "BelowCrosshair" : "OverHotbar",
          children: (0, eU.jsxs)("div", {
            className: "BedwarsFinalKillStamp",
            children: [(0, eU.jsxs)("b", {
              className: "SmallTextBold",
              children: [(0, eU.jsx)(TU.c, {
                name: "skull"
              }), yU(`${FU.i}finalKill`)]
            }), (0, eU.jsx)("span", {
              className: "SmallTextBold",
              children: DU.victimName
            })]
          }, DU.id)
        })]
      })
    }

    function XU(UU) {
      let {
        myTeam: oU
      } = UU;
      const {
        t: yU
      } = (0, PU.J)();
      return (0, eU.jsxs)("div", {
        className: "BedwarsBedLostBanner",
        children: [(0, eU.jsxs)("div", {
          className: "BedwarsBedLostTitle FullyFancyText",
          children: [(0, eU.jsx)("span", {
            className: "BedwarsBedLostItem",
            children: (0, eU.jsx)(CU.d, {
              itemName: (0, FU.l)(oU),
              amount: 0
            })
          }), yU(`${FU.i}yourBedDestroyed`)]
        }), (0, eU.jsx)("div", {
          className: "BedwarsBedLostSub SmallTextBold",
          children: yU(`${FU.i}noMoreRespawns`)
        })]
      })
    }

    function EU(UU) {
      let {
        hud: oU,
        wire: yU,
        moments: RU
      } = UU;
      const [DU, VU] = (0, qU.useState)(null), [kU, MU] = (0, qU.useState)(null), ZU = (0, jU.n)(kU, DU);
      (0, SU.c)(kU, ZU);
      const [, , , nU, , TU, hU, PU] = yU, pU = "scheduled" === PU[0] && (0 === hU.length || oU.shrinkAt < oU.scheduleAt[0]);
      return (0, eU.jsxs)("div", {
        ref: VU,
        className: "BedwarsTopHud",
        style: null === ZU ? void 0 : {
          top: ZU
        },
        children: [(0, eU.jsxs)("div", {
          ref: MU,
          className: "BedwarsTopStatus",
          children: [(0, eU.jsx)("div", {
            className: "BedwarsTeamStrip",
            children: (0, FU.G)(TU, nU).map((UU => (0, eU.jsx)(WU, {
              team: UU,
              mine: UU[0] === nU,
              flashing: RU.flashes.has(UU[0])
            }, UU[0])))
          }), (0, eU.jsxs)("div", {
            className: "BedwarsPhaseRow",
            children: [hU.length > 0 && !pU && (0, eU.jsx)(cU, {
              phase: hU[0][0],
              endsAt: oU.scheduleAt[0]
            }), "collapsing" === PU[0] && (0, eU.jsx)(iU, {
              endsAt: 0
            }), pU && (0, eU.jsx)(iU, {
              endsAt: oU.shrinkAt
            })]
          })]
        }), null !== RU.bedLost && (0, eU.jsx)(XU, {
          myTeam: nU
        }, RU.bedLost), null !== RU.toast && (0, eU.jsx)(fU, {
          toast: RU.toast
        }, RU.toast.id)]
      })
    }

    function WU(UU) {
      let {
        team: oU,
        mine: yU,
        flashing: qU
      } = UU;
      const {
        t: RU
      } = (0, PU.J)(), {
        isTouchScreen: DU
      } = (0, BU.q)(["isTouchScreen"]), [VU, kU, MU, nU, hU] = oU, pU = "gone" !== kU;
      return (0, eU.jsxs)("div", {
        className: ZU()("BedwarsTeamChip", {
          Mine: yU,
          Out: hU,
          NoBed: !pU && !hU,
          Flash: qU
        }),
        style: (0, FU.t)(VU),
        children: [hU && (0, eU.jsx)(TU.c, {
          name: "xmark",
          className: "BedwarsTeamChipX"
        }), !hU && pU && (0, eU.jsx)("span", {
          className: "BedwarsTeamChipBed",
          children: (0, eU.jsx)(CU.d, {
            itemName: (0, FU.l)(VU),
            amount: 0
          })
        }), !hU && !pU && (0, eU.jsx)("span", {
          className: "BedwarsTeamChipCount",
          children: MU
        }), !hU && nU > 1 && (0, eU.jsx)("span", {
          className: "BedwarsTeamChipPips",
          children: Array.from({
            length: nU
          }, ((UU, oU) => (0, eU.jsx)("i", {
            className: ZU()({
              On: oU < MU
            })
          }, oU)))
        }), yU && !DU && (0, eU.jsx)("span", {
          className: "BedwarsYouTag",
          children: RU(`${FU.i}you`)
        })]
      })
    }

    function cU(UU) {
      let {
        phase: oU,
        endsAt: yU
      } = UU;
      const {
        t: qU
      } = (0, PU.J)(), RU = (0, wU.m)(yU), DU = (0, FU.A)(oU);
      return (0, eU.jsxs)("div", {
        className: ZU()("BedwarsPhaseChip SmallTextBold", {
          Red: "bedsGone" === oU,
          Pulse: RU <= 10
        }),
        children: [null !== DU && (0, eU.jsx)("span", {
          className: "BedwarsPhaseItem",
          children: (0, eU.jsx)(CU.d, {
            itemName: DU,
            amount: 0
          })
        }), null === DU && (0, eU.jsx)(TU.c, {
          name: "shield-halved",
          className: "BedwarsPhaseIcon"
        }), (0, eU.jsx)("span", {
          children: (0, FU.p)(qU, oU)
        }), (0, eU.jsx)("b", {
          children: (0, wU.e)(RU)
        })]
      })
    }

    function iU(UU) {
      let {
        endsAt: oU
      } = UU;
      const {
        t: yU
      } = (0, PU.J)(), qU = (0, wU.m)(oU);
      return (0, eU.jsxs)("div", {
        className: ZU()("BedwarsPhaseChip Red SmallTextBold", {
          Pulse: 0 !== oU && qU <= 10
        }),
        children: [(0, eU.jsx)(TU.c, {
          name: "triangle-exclamation",
          className: "BedwarsPhaseIcon"
        }), (0, eU.jsx)("span", {
          children: yU(0 === oU ? `${FU.i}arenaCollapsing` : `${FU.i}arenaCollapse`)
        }), 0 !== oU && (0, eU.jsx)("b", {
          children: (0, wU.e)(qU)
        })]
      })
    }

    function fU(UU) {
      let {
        toast: oU
      } = UU;
      const {
        accent: yU,
        iconItem: qU,
        title: RU,
        sub: DU
      } = oU, VU = "team" in yU ? yU.team : null;
      return (0, eU.jsxs)("div", {
        className: ZU()("BedwarsToast SmallTextBold", "tone" in yU ? yU.tone : "Team"),
        style: null === VU ? void 0 : (0, FU.t)(VU),
        children: [null !== qU && (0, eU.jsx)("span", {
          className: "BedwarsToastItem",
          children: (0, eU.jsx)(CU.d, {
            itemName: qU,
            amount: 0
          })
        }), null === qU && (0, eU.jsx)(TU.c, {
          name: "arrow-up",
          className: "BedwarsToastIcon"
        }), (0, eU.jsx)("span", {
          className: "BedwarsToastTitle",
          children: RU
        }), "" !== DU && (0, eU.jsx)("span", {
          className: "BedwarsToastSub",
          children: DU
        })]
      })
    }
    var Uo = yU(390),
      oo = yU(3761),
      yo = yU(39550),
      qo = yU(42313);
    const Ro = "BedwarsWalletAboveBars";
    let Do = 1;

    function Vo() {
      const UU = (0, oo.g)("currencyAmounts");
      return UU ? (0, eU.jsx)(yo.d, {
        placement: "statBars",
        children: (0, eU.jsx)(ko, {
          currencies: UU
        })
      }) : null
    }

    function ko(UU) {
      let {
        currencies: oU
      } = UU;
      const [yU, RU] = (0, qU.useState)(null), [DU, VU] = (0, qU.useState)(null), kU = function(UU, oU) {
        const [yU, RU] = (0, qU.useState)(!1);
        return (0, qU.useLayoutEffect)((() => {
          const yU = null === UU || void 0 === UU ? void 0 : UU.closest(".BottomScreenStatBarList");
          if (!UU || !oU || !yU) return;
          const qU = () => {
            const qU = yU.getBoundingClientRect(),
              DU = yU.querySelector(".BottomScreenStatBarWrapper"),
              VU = qU.left + oU.getBoundingClientRect().width,
              kU = DU ? DU.getBoundingClientRect().left - 8 : qU.right;
            RU(kU - VU < UU.scrollWidth)
          };
          qU();
          const DU = new ResizeObserver(qU);
          DU.observe(yU), DU.observe(UU), DU.observe(oU);
          const VU = new MutationObserver(qU);
          return VU.observe(yU, {
            childList: !0
          }), () => {
            DU.disconnect(), VU.disconnect()
          }
        }), [UU, oU]), (0, qU.useEffect)((() => (document.body.classList.toggle(Ro, yU), () => {
          document.body.classList.remove(Ro)
        })), [yU]), yU
      }(yU, DU), MU = function(UU) {
        const oU = (0, nU.g)("inventory", FU.v),
          yU = (0, qU.useRef)(!1);
        null === oU ? yU.current = !1 : !yU.current && (0, FU.z)(UU, oU) && (yU.current = !0);
        const RU = yU.current ? oU : null;
        return (0, qU.useMemo)((() => (0, FU.K)(UU, RU)), [UU, RU])
      }(oU), TU = function(UU) {
        var oU, yU;
        const {
          openEverythingMenuName: RU
        } = (0, BU.q)(["openEverythingMenuName"]), DU = RU === Uo.p.SHOP, [VU, kU] = (0, qU.useState)([]), MU = (0, qU.useRef)({}), ZU = (0, qU.useRef)({}), nU = (0, qU.useRef)(0);
        (0, qU.useEffect)((() => {
          let oU = !1;
          for (const qU of FU.e) {
            const RU = UU[qU],
              VU = MU.current[qU];
            var yU;
            if (MU.current[qU] = RU, void 0 !== VU && RU > VU && !DU) ZU.current[qU] = (null !== (yU = ZU.current[qU]) && void 0 !== yU ? yU : 0) + RU - VU, oU = !0
          }
          oU && (window.clearTimeout(nU.current), nU.current = window.setTimeout((() => {
            const UU = performance.now(),
              oU = FU.e.flatMap((oU => {
                var yU;
                const qU = null !== (yU = ZU.current[oU]) && void 0 !== yU ? yU : 0;
                return qU > 0 ? [{
                  id: Do++,
                  currency: oU,
                  amount: qU,
                  until: UU + 1200
                }] : []
              }));
            ZU.current = {}, kU((yU => [...yU.filter((oU => {
              let {
                until: yU
              } = oU;
              return yU > UU
            })), ...oU]))
          }), 600))
        }), [UU, DU]), (0, qU.useEffect)((() => () => {
          window.clearTimeout(nU.current)
        }), []);
        const TU = performance.now(),
          hU = VU.filter((UU => {
            let {
              until: oU
            } = UU;
            return oU > TU
          }));
        return (0, qo.c)(null !== (oU = null === (yU = hU[0]) || void 0 === yU ? void 0 : yU.until) && void 0 !== oU ? oU : 0), hU
      }((0, qU.useMemo)((() => (0, FU.K)(oU, null)), [oU]));
      return (0, eU.jsxs)(eU.Fragment, {
        children: [(0, eU.jsx)("span", {
          ref: VU,
          className: "BedwarsWalletReach"
        }), (0, eU.jsx)("div", {
          ref: RU,
          className: ZU()("BedwarsWallet", {
            AboveBars: kU
          }),
          children: FU.e.map((UU => {
            const oU = MU[UU];
            return (0, eU.jsxs)("div", {
              className: ZU()("BedwarsWalletChip", {
                Zero: 0 === oU
              }),
              children: [(0, eU.jsx)("span", {
                className: "BedwarsWalletIcon",
                children: (0, eU.jsx)(CU.d, {
                  itemName: UU,
                  amount: 0
                })
              }), (0, eU.jsx)("span", {
                className: "BedwarsWalletAmount SmallTextBold",
                children: oU
              }), TU.filter((oU => oU.currency === UU)).map((UU => (0, eU.jsx)("span", {
                className: "BedwarsWalletFloater SmallTextBold",
                children: `+${UU.amount}`
              }, UU.id)))]
            }, UU)
          }))
        })]
      })
    }
    var Mo = yU(39607);
    const Zo = {
      shown: null,
      waiting: []
    };
    let no = 1;

    function To(UU) {
      var oU, yU;
      const {
        t: RU
      } = (0, PU.J)(), DU = (0, mU.p)(), VU = (0, mU.j)(), [kU, MU] = (0, qU.useState)(Zo), ZU = (0, qU.useRef)(0), [, nU] = (0, qU.useReducer)((UU => UU + 1), 0), [TU, hU] = (0, qU.useState)(new Map), [pU, CU] = (0, qU.useState)(null), [wU, KU] = (0, qU.useState)(null), eU = (0, qU.useRef)(null);
      eU.current ??= ho(UU.get("hud"));
      const lU = UU => {
        const oU = performance.now();
        MU((yU => function(UU, oU) {
          return {
            ...UU,
            waiting: [...UU.waiting, oU].slice(-4)
          }
        }(yU, {
          ...UU,
          id: no++,
          at: oU
        })))
      };
      (0, Mo.e)((() => {
        const UU = performance.now(),
          oU = ZU.current <= UU;
        ZU.current = UU + 4e3, oU && nU()
      }));
      const sU = UU => {
        hU((oU => new Map(oU).set(UU, performance.now() + 1600)))
      };
      (0, LU.i)(bU("bedDestroyed"), (UU => {
        if (!UU) return;
        const [, oU, yU, , qU, , VU] = UU.wire;
        VU ? CU({
          until: performance.now() + 2500,
          value: UU.seq
        }) : (sU(oU), "phase" !== yU && lU({
          accent: {
            team: oU
          },
          iconItem: (0, FU.l)(oU),
          title: RU(`${FU.i}bedDestroyed`, {
            team: (0, FU.s)(RU, oU)
          }),
          sub: "" === qU ? "" : RU(`${FU.i}byPlayer`, {
            name: DU(qU)
          })
        }))
      })), (0, LU.i)(bU("teamEliminated"), (oU => {
        var yU;
        const qU = null === (yU = UU.get("hud").wire) || void 0 === yU ? void 0 : yU[3];
        if (!oU || oU.wire[1] === qU) return;
        const DU = oU.wire[1];
        sU(DU), lU({
          accent: {
            team: DU
          },
          iconItem: (0, FU.l)(DU),
          title: RU(`${FU.i}teamEliminated`, {
            team: (0, FU.s)(RU, DU)
          }),
          sub: ""
        })
      })), (0, LU.i)(bU("finalKills"), (UU => {
        const oU = UU.at(-1);
        oU && oU.wire[1] === VU && KU({
          until: performance.now() + 1800,
          value: {
            id: oU.seq,
            victimName: DU(oU.wire[5])
          }
        })
      })), (0, LU.i)(bU("upgrade"), (UU => {
        if (!UU) return;
        const [, oU, yU, qU, kU] = UU.wire;
        if (oU === VU) return;
        const MU = (0, FU.u)(RU, qU, kU);
        lU({
          accent: {
            tone: "Cyan"
          },
          iconItem: null,
          title: "" === oU ? RU(`${FU.i}upgradeFree`, {
            upgrade: MU
          }) : RU(`${FU.i}upgradeBought`, {
            name: DU(yU),
            upgrade: MU
          }),
          sub: ""
        })
      })), (0, LU.i)(bU("hud"), (UU => {
        var oU;
        const yU = ho(UU),
          qU = performance.now();
        if ("match" === (null === (oU = UU.wire) || void 0 === oU ? void 0 : oU[0]))
          for (const [VU, kU] of null !== (DU = eU.current) && void 0 !== DU ? DU : []) {
            var DU;
            !yU.has(VU) && kU <= qU + 2e3 && lU({
              accent: {
                tone: "bedsGone" === VU ? "Red" : "Cyan"
              },
              iconItem: (0, FU.A)(VU),
              title: (0, FU.p)(RU, VU),
              sub: RU(`${FU.i}phaseReached_${VU}`)
            })
          }
        eU.current = yU
      }));
      const rU = performance.now(),
        aU = ZU.current > rU,
        {
          shown: OU
        } = kU,
        JU = null !== OU && OU.until > rU;
      (0, qU.useEffect)((() => {
        const UU = performance.now();
        MU((oU => function(UU, oU, yU) {
          const {
            shown: qU,
            waiting: RU
          } = UU, DU = null !== qU && qU.until > oU;
          if (yU > oU) return DU ? {
            shown: null,
            waiting: RU.length < 4 ? [qU.toast, ...RU] : RU
          } : UU;
          if (DU) return UU;
          const VU = RU.filter((UU => {
            let {
              at: qU
            } = UU;
            return oU - Math.max(qU, yU) < 15e3
          }));
          if (0 === VU.length) return null === qU && 0 === RU.length ? UU : Zo;
          const [kU, ...MU] = VU;
          return {
            shown: {
              toast: kU,
              until: oU + (MU.length > 0 ? 2e3 : 3e3)
            },
            waiting: MU
          }
        }(oU, UU, ZU.current)))
      }), [kU, JU, aU]);
      const GU = new Map([...TU].filter((UU => {
          let [, oU] = UU;
          return oU > rU
        }))),
        YU = [JU ? OU.until : 0, ...GU.values(), null !== (oU = null === pU || void 0 === pU ? void 0 : pU.until) && void 0 !== oU ? oU : 0, null !== (yU = null === wU || void 0 === wU ? void 0 : wU.until) && void 0 !== yU ? yU : 0, aU && kU.waiting.length > 0 ? ZU.current : 0].filter((UU => UU > rU));
      return (0, qo.c)(YU.length > 0 ? Math.min(...YU) : 0), {
        toast: JU ? OU.toast : null,
        flashes: GU,
        bedLost: pU && pU.until > rU ? pU.value : null,
        stamp: wU && wU.until > rU ? wU.value : null
      }
    }

    function ho(UU) {
      var oU, yU;
      return new Map((null !== (oU = null === (yU = UU.wire) || void 0 === yU ? void 0 : yU[6]) && void 0 !== oU ? oU : []).map(((oU, yU) => {
        let [qU] = oU;
        return [qU, UU.scheduleAt[yU]]
      })))
    }

    function Po(UU) {
      let {
        store: oU
      } = UU;
      const yU = (0, KU.e)(oU, "hud"),
        RU = (0, mU.l)(),
        DU = To(oU),
        {
          t: VU
        } = (0, PU.J)();
      ! function(UU, oU) {
        (0, qU.useEffect)((() => (0, IU.s)({
          mark: (yU, qU) => function(UU, oU, yU, qU) {
            const RU = null === oU.victim.id ? (0, FU.E)(oU.withItem) : null;
            if (null !== RU) return {
              tag: null,
              className: "BedwarsBedRow",
              victimName: qU(`${FU.i}bedRow`, {
                team: (0, FU.s)(qU, RU)
              })
            };
            const DU = oU.killer.id !== oU.victim.id && UU.get("leaderboard").some((UU => {
              let [yU] = UU;
              return yU === oU.killer.id
            }));
            return UU.get("finalKills").some((UU => {
              let {
                at: qU,
                wire: RU
              } = UU;
              return RU[4] === oU.victim.id && (!DU || RU[1] === oU.killer.id) && Math.abs(qU - yU) < 1e3
            })) ? {
              tag: qU(`${FU.i}finalTag`),
              className: null,
              victimName: null
            } : null
          }(UU, yU, qU, oU)
        })), [UU, oU]), (0, LU.i)(bU("finalKills"), IU.n)
      }(oU, VU);
      const kU = yU.wire;
      if (!kU || "match" !== kU[0] || RU) return null;
      const MU = kU[4];
      return (0, eU.jsxs)("div", {
        className: "BedwarsHud",
        children: [(0, eU.jsx)(EU, {
          hud: yU,
          wire: kU,
          moments: DU
        }), !MU && (0, eU.jsxs)(eU.Fragment, {
          children: [(0, eU.jsx)(Vo, {}), (0, eU.jsx)(uU, {
            moments: DU
          })]
        })]
      })
    }
    var po = yU(42319),
      mo = yU(36603),
      Co = yU(42324),
      wo = yU(42335);
    const Ko = {
      void: `${lU}diedVoid`,
      fall: `${lU}diedFall`,
      mob: `${lU}diedMob`,
      other: "respawnPage:youDied"
    };

    function Fo(UU) {
      var oU;
      let {
        store: yU,
        state: qU
      } = UU;
      const {
        t: RU
      } = (0, PU.J)(), DU = (0, mU.p)(), VU = (0, wo.e)((0, KU.e)(yU, "death"), qU.alive), kU = (0, KU.e)(yU, "hud").wire, MU = rU(yU);
      (0, mo.e)(qU.showing);
      const [, nU = "other", TU = "", hU = "", pU = "", wU = "", sU = []] = null !== VU && void 0 !== VU ? VU : [], JU = "player" === nU && "" !== TU, GU = null === kU || void 0 === kU || null === (oU = kU[5].find((UU => {
        let [oU] = UU;
        return oU === kU[3]
      }))) || void 0 === oU ? void 0 : oU[1], YU = JU && (0, eU.jsxs)(eU.Fragment, {
        children: [wU && (0, eU.jsxs)(eU.Fragment, {
          children: [(0, eU.jsx)("span", {
            className: "BedwarsDeathItem",
            children: (0, eU.jsx)(CU.d, {
              itemName: wU,
              amount: 0
            })
          }), (0, eU.jsx)("span", {
            children: wU
          }), (0, eU.jsx)("span", {
            children: "\xb7"
          })]
        }), (0, eU.jsx)(OU, {
          team: pU
        }), (0, eU.jsx)("span", {
          children: (0, FU.s)(RU, pU)
        })]
      }), QU = !JU && "" !== hU && RU(`${lU}lastHitBy`, {
        name: DU(hU)
      });
      return (0, eU.jsxs)("div", {
        className: "BedwarsDeathCard MatchDeathCard",
        style: JU ? (0, FU.t)(pU) : void 0,
        children: [MU && (0, eU.jsx)("div", {
          className: "BedwarsDeathResult",
          children: (0, eU.jsx)(aU, {
            result: MU
          })
        }), (0, eU.jsx)(Co.e, {
          killerId: JU ? TU : null,
          eyebrow: JU && RU(`${lU}killedBy`),
          title: JU ? DU(hU) : RU(Ko["player" === nU ? "other" : nU]),
          detail: YU || QU,
          state: qU
        }), (0, eU.jsxs)("div", {
          className: "BedwarsDeathLife",
          children: [kU && GU && (0, eU.jsxs)("span", {
            className: ZU()("BedwarsDeathChip SmallTextBold", "gone" === GU ? "Bad" : "Good"),
            children: [(0, eU.jsx)(OU, {
              team: kU[3],
              gone: "gone" === GU
            }), RU("gone" === GU ? `${lU}bedGoneLastLife` : `${lU}bedSafe`)]
          }), VU && sU.map((UU => (0, eU.jsx)(eo, {
            loss: UU
          }, UU[0]))), VU && 0 === sU.length && (0, eU.jsx)("span", {
            className: "BedwarsDeathChip SmallTextBold Dim",
            children: RU(`${lU}nothingLost`)
          })]
        }), (0, eU.jsx)("div", {
          className: "BedwarsDeathStatus FullyFancyText",
          children: qU.status
        })]
      })
    }

    function eo(UU) {
      let {
        loss: [oU, yU, qU]
      } = UU;
      const {
        t: RU
      } = (0, PU.J)();
      return (0, eU.jsxs)("span", {
        className: "BedwarsDeathChip SmallTextBold",
        children: ["" !== qU && (0, eU.jsx)("span", {
          className: "BedwarsDeathItem",
          children: (0, eU.jsx)(CU.d, {
            itemName: `${qU} ${oU}`,
            amount: 0
          })
        }), RU(`${lU}tool_${oU}`), ": ", (0, eU.jsx)("s", {
          children: yU
        }), "" !== qU && ` \u2192 ${qU}`]
      })
    }

    function so(UU) {
      var oU;
      let {
        store: yU,
        actions: qU,
        showing: RU
      } = UU;
      const {
        t: DU
      } = (0, PU.J)(), VU = (0, KU.e)(yU, "hud").wire, kU = (0, KU.e)(yU, "eliminations"), MU = (0, KU.e)(yU, "leaderboard"), ZU = rU(yU), nU = (0, mU.j)(), hU = null !== VU && (null !== ZU || "match" === VU[0] && VU[4]) && "" !== VU[3];
      if ((0, mo.e)(RU && hU), !VU || !hU) return (0, eU.jsx)(eU.Fragment, {
        children: qU
      });
      const pU = VU[3],
        CU = null === (oU = kU.find((UU => UU.wire[1] === pU))) || void 0 === oU ? void 0 : oU.wire,
        wU = MU.find((UU => UU[0] === nU));
      return (0, eU.jsxs)("div", {
        className: "BedwarsEliminated",
        children: [(0, eU.jsxs)("div", {
          className: "BedwarsEliminatedCard",
          children: [ZU && (0, eU.jsx)(aU, {
            result: ZU
          }), !ZU && (0, eU.jsxs)(eU.Fragment, {
            children: [(0, eU.jsxs)("div", {
              className: "BedwarsEliminatedTitle FullyFancyText",
              children: [(0, eU.jsx)(TU.c, {
                name: "skull"
              }), DU(`${lU}eliminated`)]
            }), (0, eU.jsxs)("div", {
              className: "BedwarsEliminatedPlace FullyFancyText",
              children: [CU && (0, eU.jsxs)(eU.Fragment, {
                children: ["#", CU[2], " ", (0, eU.jsx)("span", {
                  children: DU(`${lU}ofTeams`, {
                    teams: String(CU[3])
                  })
                })]
              }), !CU && (0, eU.jsx)("span", {
                children: DU(`${lU}teamPlaysOn`)
              })]
            })]
          }), wU && (0, eU.jsxs)("div", {
            className: "BedwarsEliminatedStats",
            children: [(0, eU.jsx)(mU.f, {
              value: String(wU[4]),
              label: DU(`${lU}finalKills`)
            }), (0, eU.jsx)(mU.f, {
              value: String(wU[5]),
              label: DU(`${lU}bedsBroken`)
            }), (0, eU.jsx)(mU.f, {
              value: String(wU[3]),
              label: DU(`${lU}kills`)
            })]
          })]
        }), (0, eU.jsx)("div", {
          className: "BedwarsEliminatedActions",
          children: qU
        })]
      })
    }
    var ro = yU(2705),
      ao = yU(36557),
      Oo = yU(39555),
      Jo = yU(39557),
      Go = yU(1799),
      Yo = yU(36417),
      Qo = yU(5897),
      Ao = yU(42333);

    function Ho(UU) {
      var oU;
      let {
        store: yU
      } = UU;
      const RU = (0, KU.e)(yU, "roundEnd"),
        [DU, , , VU = ""] = null !== (oU = (0, KU.e)(yU, "hud").wire) && void 0 !== oU ? oU : [],
        kU = (0, nU.i)("localPlayerAlive"),
        MU = (0, wU.m)(RU.lobbyAt),
        ZU = (0, mU.l)(),
        [TU, hU] = (0, qU.useState)(0),
        {
          isUiHidden: PU
        } = (0, BU.q)(["isUiHidden"]),
        pU = !1 === (0, Oo.g)(),
        CU = "roundEnd" === RU.wire[0] && "ended" === DU && kU && MU > 0 && !ZU && TU !== RU.lobbyAt && !PU && pU;
      return (0, mo.m)(CU), (0, eU.jsx)(Yo.b, {
        showing: CU,
        globallyUniqueKey: "BedwarsResults",
        children: "roundEnd" === RU.wire[0] && (0, eU.jsx)(bo, {
          wire: RU.wire,
          myTeam: VU,
          secondsLeft: MU,
          close: () => {
            hU(RU.lobbyAt)
          }
        })
      })
    }

    function bo(UU) {
      let {
        wire: oU,
        myTeam: yU,
        secondsLeft: RU,
        close: DU
      } = UU;
      const {
        t: VU
      } = (0, PU.J)(), kU = (0, Jo.e)(), MU = (0, ao.i)(), [nU] = (0, qU.useState)((() => performance.now())), hU = (0, mo.k)(nU), [, pU, , CU, wU, KU, rU, aU, OU, JU] = oU;
      return (0, eU.jsx)(Qo.e, {
        close: DU,
        togglePointerLock: !1,
        closeOnPressBackground: !1,
        className: "BedwarsResultsScreen MatchResultsScreen",
        children: (0, eU.jsxs)("section", {
          className: ZU()("BedwarsResults", "win" === pU ? "Won" : "Lost"),
          role: "dialog",
          "aria-modal": "true",
          "aria-labelledby": "bedwarsResultsTitle",
          children: [(0, eU.jsxs)("header", {
            id: "bedwarsResultsTitle",
            className: "BedwarsResultsTop",
            children: [(0, eU.jsx)(mU.e, {
              children: sU(VU, oU)
            }), "spectated" !== pU && "" !== CU && (0, eU.jsx)("div", {
              className: "BedwarsResultsWhy SmallTextBold",
              style: (0, FU.t)(CU),
              children: VU(`${lU}teamWins`, {
                team: (0, FU.s)(VU, CU)
              })
            })]
          }), (0, eU.jsxs)("div", {
            className: "BedwarsResultsMid",
            children: [KU && (0, eU.jsx)(xo, {
              mvp: KU
            }), "spectated" !== pU && (0, eU.jsxs)("div", {
              className: "BedwarsResultsYou",
              children: [(0, eU.jsx)(mU.f, {
                value: String(aU),
                label: VU(`${lU}finalKills`)
              }), (0, eU.jsx)(mU.f, {
                value: String(OU),
                label: VU(`${lU}bedsBroken`)
              }), (0, eU.jsx)(mU.f, {
                value: String(rU),
                label: VU(`${lU}kills`)
              })]
            }), wU.length > 0 && (0, eU.jsx)("ol", {
              className: "BedwarsResultsPlaces",
              children: wU.map((UU => (0, eU.jsx)(No, {
                entry: UU,
                mine: UU[0] === yU && "spectated" !== pU
              }, UU[0])))
            })]
          }), (0, eU.jsxs)("div", {
            className: "BedwarsResultsActions",
            children: [(0, eU.jsxs)(Go.L, {
              onClick: ro.g,
              disabled: !hU,
              touchPressOn: "pointerup",
              children: [(0, eU.jsx)(TU.c, {
                name: "door-open"
              }), " ", VU(`${lU}leave`)]
            }), (0, eU.jsx)(Go.e, {
              onClick: DU,
              disabled: !hU,
              touchPressOn: "pointerup",
              children: VU("sessionBasedGame:stayInLobby")
            }), (0, eU.jsxs)(Go.l, {
              className: "BedwarsResultsPlayAgain",
              onClick: kU,
              disabled: !hU,
              padDefaultFocus: !0,
              touchPressOn: "pointerup",
              children: [(0, eU.jsx)(Ao.c, {
                secondsLeft: RU,
                totalSeconds: Math.round(JU / 1e3),
                done: !1
              }), VU("respawnPage:playAgain")]
            })]
          }), null !== MU && (0, eU.jsx)(ao.h, {
            offer: MU
          })]
        })
      })
    }

    function xo(UU) {
      let {
        mvp: [oU, yU, qU, , , RU, DU]
      } = UU;
      const {
        t: VU
      } = (0, PU.J)(), kU = (0, mU.p)();
      return (0, eU.jsxs)("div", {
        className: "BedwarsResultsMvp",
        style: (0, FU.t)(qU),
        children: [(0, eU.jsx)("span", {
          className: "BedwarsResultsCrown",
          children: (0, eU.jsx)(TU.c, {
            name: "crown"
          })
        }), (0, eU.jsx)("div", {
          className: "BedwarsResultsMvpHead",
          children: (0, eU.jsx)(mU.b, {
            playerId: oU
          })
        }), (0, eU.jsx)("div", {
          className: "BedwarsResultsMvpLabel SmallTextBold",
          children: VU(`${lU}mvp`)
        }), (0, eU.jsx)("div", {
          className: "BedwarsResultsMvpName SmallTextBold",
          children: kU(yU)
        }), (0, eU.jsx)("div", {
          className: "BedwarsResultsMvpStats SmallTextBold",
          children: VU(`${lU}mvpStats`, {
            finalKills: String(RU),
            beds: String(DU)
          })
        })]
      })
    }

    function No(UU) {
      let {
        entry: [oU, yU],
        mine: qU
      } = UU;
      const {
        t: RU
      } = (0, PU.J)();
      return (0, eU.jsxs)("li", {
        className: ZU()("BedwarsResultsPlace SmallTextBold", {
          Mine: qU
        }),
        style: (0, FU.t)(oU),
        children: [(0, eU.jsxs)("span", {
          className: "BedwarsResultsPlaceNumber",
          children: ["#", yU]
        }), (0, eU.jsx)(OU, {
          team: oU
        }), (0, eU.jsx)("span", {
          className: "BedwarsResultsPlaceTeam",
          children: (0, FU.s)(RU, oU)
        })]
      })
    }

    function zo(UU) {
      var oU, yU;
      let {
        store: RU
      } = UU;
      const VU = "lobby" !== (null !== (oU = null === (yU = (0, KU.e)(RU, "hud").wire) || void 0 === yU ? void 0 : yU[0]) && void 0 !== oU ? oU : "lobby");
      return (0, po.d)(VU), (0, qU.useEffect)((() => {
        const UU = (0, DU.R)((UU => (0, eU.jsx)(Fo, {
            store: RU,
            state: UU
          }))),
          oU = (0, DU.H)(((UU, oU) => (0, eU.jsx)(so, {
            store: RU,
            actions: UU,
            showing: oU
          })));
        return () => {
          UU(), oU()
        }
      }), [RU]), (0, eU.jsx)(Ho, {
        store: RU
      })
    }

    function vo(UU) {
      return (0, eU.jsxs)(eU.Fragment, {
        children: [(0, eU.jsx)(Po, {
          ...UU
        }), (0, eU.jsx)(zo, {
          ...UU
        }), (0, eU.jsx)(tU, {
          ...UU
        })]
      })
    }
    const to = "BedwarsUi",
      go = function(UU, oU, yU) {
        let MU;
        const ZU = new xU;
        let nU = null,
          TU = null;
        return {
          plugins: {
            placeAgainstBeds: (0, VU.b)()
          },
          onCreate: UU => {
            MU = UU, document.body.classList.add(to), TU = (0, kU.h)(MU), nU = (0, DU.T)((0, qU.createElement)(vo, {
              store: ZU,
              votes: TU
            }), {
              content: (0, qU.createElement)(JU, {
                store: ZU,
                variation: yU
              })
            })
          },
          onClose: () => {
            var UU, oU;
            document.body.classList.remove(to), null === (UU = nU) || void 0 === UU || UU(), nU = null, null === (oU = TU) || void 0 === oU || oU.dispose(), TU = null
          },
          onReceivedMessageFromServer: (UU, oU) => {
            if (ZU.HT(UU, oU), UU === RU) {
              var yU;
              const UU = ZU.get("lobby").wire;
              null === (yU = TU) || void 0 === yU || yU.onCards("lobby" === UU[0] ? UU[7] : [])
            }
          },
          onPlayerAltAction: (UU, oU, yU, qU, RU, DU) => {
            ((UU, oU) => {
              if (!oU || "Mesh" !== MU.getEntityType(oU)) return;
              const yU = MU.getEntityName(oU);
              "Upgrades" === yU ? MU.openShop(UU, !1, "Upgrades") : "Items" === yU && MU.openShop(UU, !1, "Recommended")
            })(UU, DU)
          }
        }
      }
  },
  36487: (UU, oU, yU) => {
    yU.d(oU, {
      A: () => hU,
      E: () => MU,
      G: () => nU,
      K: () => wU,
      e: () => DU,
      i: () => RU,
      l: () => kU,
      p: () => TU,
      s: () => ZU,
      t: () => VU,
      u: () => pU,
      v: () => mU,
      z: () => KU
    });
    var qU = yU(411);
    const RU = "bedwarsHud:",
      DU = ["Coal", "Iron Bar", "Diamond", "Moonstone"];

    function VU(UU) {
      if ("" !== UU) return {
        "--team": (0, qU.lb)(UU),
        "--teamText": (0, qU.pb)(UU)
      }
    }

    function kU(UU) {
      return `${(0,qU.kb)(UU)} Bed`
    }

    function MU(UU) {
      const oU = /^_?(\w+) Bed$/.exec(UU);
      return oU ? (0, qU.Z)(oU[1]) : null
    }

    function ZU(UU, oU) {
      return UU(`${RU}team_${oU}`)
    }

    function nU(UU, oU) {
      return [...UU.filter((UU => {
        let [yU] = UU;
        return yU === oU
      })), ...UU.filter((UU => {
        let [yU] = UU;
        return yU !== oU
      }))]
    }

    function TU(UU, oU) {
      return UU(`${RU}phase_${oU}`)
    }

    function hU(UU) {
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
    const PU = new Set(["armour", "damage", "generator"]);

    function pU(UU, oU, yU) {
      return PU.has(oU) ? UU(`${RU}upgrade_${oU}`, {
        level: (0, qU.ab)(yU)
      }) : UU("alarm" === oU && yU >= 2 ? `${RU}upgrade_recallAlarm` : `${RU}upgrade_${oU}`)
    }

    function mU(UU) {
      return UU.chest ? null : DU.map((oU => {
        let yU = 0;
        for (const RU of UU.player) {
          var qU;
          if ((null === RU || void 0 === RU ? void 0 : RU.name) === oU) yU += null !== (qU = RU.amount) && void 0 !== qU ? qU : 1
        }
        return yU
      })).join(",")
    }

    function CU(UU) {
      return UU.split(",").map(Number)
    }

    function wU(UU, oU) {
      const yU = null === oU ? void 0 : CU(oU);
      return Object.fromEntries(DU.map(((oU, qU) => {
        var RU;
        const DU = UU[oU],
          VU = null !== (RU = null === DU || void 0 === DU ? void 0 : DU.amount) && void 0 !== RU ? RU : 0,
          kU = null === DU || void 0 === DU ? void 0 : DU.inventoryAmount;
        return [oU, yU && void 0 !== kU ? Math.max(0, VU + yU[qU] - kU) : VU]
      })))
    }

    function KU(UU, oU) {
      const yU = CU(oU);
      return DU.every(((oU, qU) => {
        var RU;
        return (null === (RU = UU[oU]) || void 0 === RU ? void 0 : RU.inventoryAmount) === yU[qU]
      }))
    }
  },
  40975: (UU, oU, yU) => {
    yU.d(oU, {
      b: () => kU
    });
    var qU = yU(411),
      RU = yU(39834),
      DU = yU(5853);
    const VU = ["Leaf Bed", "_Leaf Bed Head", ...qU.qd.flatMap((UU => [`${UU} Bed`, `_${UU} Bed Head`, `${UU} Strongbed`, `_${UU} Strongbed Head`]))];

    function kU() {
      let UU;
      return {
        onCreate(oU) {
          UU = oU
        },
        altVetoBlocks: VU,
        onPlayerAttemptAltAction(oU, yU, qU, VU, kU, MU) {
          var ZU;
          if ((0, RU.d)(UU.getMetaInfo(kU).rootName) && !UU.isEntityInteractable(MU) && (0, DU.f)(null === (ZU = UU.PDU(oU)) || void 0 === ZU ? void 0 : ZU.typeObj.type)) return "preventAction"
        }
      }
    }
  },
  42305: (UU, oU, yU) => {
    yU.d(oU, {
      e: () => kU
    });
    var qU = yU(1350),
      RU = yU.n(qU),
      DU = yU(39550),
      VU = yU(1548);

    function kU(UU) {
      let {
        place: oU,
        hidden: yU = !1,
        children: qU
      } = UU;
      return "OverHotbar" !== oU ? (0, VU.jsx)("div", {
        className: RU()("ClientGameCentreSlot", oU, {
          Hidden: yU
        }),
        children: qU
      }) : (0, VU.jsx)(DU.d, {
        children: (0, VU.jsx)("div", {
          className: "ClientGameOverHotbar",
          children: (0, VU.jsx)("div", {
            className: "ClientGameCentreSlot OverHotbar",
            children: qU
          })
        })
      })
    }
  },
  42287: (UU, oU, yU) => {
    yU.d(oU, {
      e: () => kU
    });
    var qU = yU(39550),
      RU = yU(2385),
      DU = yU(42272),
      VU = yU(1548);

    function kU(UU) {
      let {
        status: oU,
        cards: yU
      } = UU;
      const kU = (0, RU.i)("localPlayerAlive");
      return (0, DU.l)() ? null : (0, VU.jsxs)(VU.Fragment, {
        children: [oU, kU && yU && (0, VU.jsx)(qU.d, {
          children: yU
        })]
      })
    }
  },
  42290: (UU, oU, yU) => {
    yU.d(oU, {
      b: () => mU,
      f: () => wU,
      h: () => PU,
      j: () => CU
    });
    var qU = yU(68),
      RU = yU(1350),
      DU = yU.n(RU),
      VU = yU(1721),
      kU = yU(36608),
      MU = yU(39579),
      ZU = yU(21),
      nU = yU(1440),
      TU = yU(1548);
    const hU = 10;

    function PU(UU) {
      let {
        waiting: oU,
        startsAt: yU,
        children: RU
      } = UU;
      const [DU, VU] = (0, qU.useState)(null), [MU, ZU] = (0, qU.useState)(null), nU = (0, kU.n)(DU, MU);
      return (0, TU.jsx)("div", {
        ref: ZU,
        className: "LobbyStatusContainer",
        style: null === nU ? void 0 : {
          top: nU
        },
        children: (0, TU.jsxs)("div", {
          ref: VU,
          className: "LobbyStatus",
          children: [(0, TU.jsx)(pU, {
            waiting: oU,
            startsAt: yU
          }), void 0 !== RU && (0, TU.jsx)("div", {
            className: "LobbyStatusRow",
            children: RU
          })]
        })
      })
    }

    function pU(UU) {
      let {
        waiting: oU,
        startsAt: yU
      } = UU;
      const {
        t: qU
      } = (0, nU.J)(), RU = (0, MU.m)(oU ? 0 : yU);
      return (0, TU.jsxs)("div", {
        className: "LobbyCountdown",
        children: [oU && (0, TU.jsx)("span", {
          className: "LobbyCountdownLabel",
          children: qU("clientGameLobby:waiting")
        }), !oU && (0, TU.jsxs)(TU.Fragment, {
          children: [(0, TU.jsx)("span", {
            className: "LobbyCountdownLabel",
            children: qU("clientGameLobby:startingIn")
          }), (0, TU.jsx)("span", {
            className: DU()("LobbyCountdownTime", {
              Soon: RU < hU
            }),
            children: (0, MU.e)(RU)
          })]
        })]
      })
    }

    function mU(UU) {
      let {
        count: oU,
        cap: yU,
        mine: qU,
        style: RU,
        label: VU,
        className: kU,
        title: MU
      } = UU;
      const {
        t: ZU
      } = (0, nU.J)();
      return (0, TU.jsxs)("span", {
        className: DU()("LobbyPad", kU, {
          Mine: qU,
          Full: oU >= yU
        }),
        style: RU,
        title: MU,
        children: [VU, (0, TU.jsx)("span", {
          className: "LobbyPadCount",
          children: ZU("clientGameLobby:teamCount", {
            count: oU,
            cap: yU
          })
        })]
      })
    }

    function CU(UU) {
      let {
        onPad: oU
      } = UU;
      const {
        t: yU
      } = (0, nU.J)(), {
        isTouchScreen: qU
      } = (0, ZU.q)(["isTouchScreen"]);
      return (0, TU.jsx)("span", {
        className: "LobbyTeamHint",
        children: yU(qU ? "clientGameLobby:teamHintTouch" : oU ? "clientGameLobby:teamHintSwitch" : "clientGameLobby:teamHintPick")
      })
    }

    function wU(UU) {
      let {
        count: oU,
        max: yU
      } = UU;
      const {
        t: qU
      } = (0, nU.J)();
      return (0, TU.jsxs)("span", {
        className: "LobbyPlayers",
        children: [(0, TU.jsx)(VU.c, {
          name: "user-group"
        }), qU("clientGameLobby:players", {
          count: oU,
          max: yU
        })]
      })
    }
  },
  42258: (UU, oU, yU) => {
    yU.d(oU, {
      d: () => VU,
      h: () => MU
    });
    var qU = yU(42265),
      RU = yU(41408),
      DU = yU(28);
    const VU = "clientGame:mapVote";
    class kU {
      constructor(UU, oU) {
        this.MT = UU, this.api = oU, this.view = {
          hidden: !1,
          pending: null
        }, this.unsent = !1, this.spacingTimer = null, this.cardsKey = "", this.pendingTimer = null, this.vote = UU => {
          this.unsent = !0, this.set({
            ...this.view,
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
        const oU = UU.map((UU => UU[0])).join("\n");
        if (oU !== this.cardsKey) return this.cardsKey = oU, this.unsent = !1, void this.set({
          hidden: !1,
          pending: null
        });
        const yU = this.view.pending;
        if (null === yU) return;
        const qU = UU.find((UU => UU[0] === yU));
        (!qU || qU[6] && !this.unsent) && (this.unsent = !1, this.set({
          ...this.view,
          pending: null
        }))
      }
      dispose() {
        this.clearPendingTimer(), null !== this.spacingTimer && (clearTimeout(this.spacingTimer), this.spacingTimer = null)
      }
      flush() {
        const UU = this.view.pending;
        this.unsent && null !== UU && null === this.spacingTimer && (this.unsent = !1, this.api.sendMessageToServer(qU.b, {
          lobbyMapKey: UU
        }), this.spacingTimer = setTimeout((() => {
          this.spacingTimer = null, this.flush()
        }), 1e3), this.clearPendingTimer(), this.pendingTimer = setTimeout((() => {
          this.pendingTimer = null, this.unsent || this.view.pending !== UU || this.set({
            ...this.view,
            pending: null
          })
        }), RU.b))
      }
      clearPendingTimer() {
        null !== this.pendingTimer && (clearTimeout(this.pendingTimer), this.pendingTimer = null)
      }
      set(UU) {
        this.view = UU, this.MT(UU)
      }
    }

    function MU(UU) {
      return new kU((UU => {
        DU.m.MT(VU, UU, !0)
      }), UU)
    }
  },
  42298: (UU, oU, yU) => {
    yU.d(oU, {
      d: () => HU
    });
    var qU = yU(68),
      RU = yU(1350),
      DU = yU.n(RU),
      VU = yU(42265),
      kU = yU(2456),
      MU = yU(2466),
      ZU = yU(1721),
      nU = yU(2501),
      TU = yU(2510),
      hU = yU(2451),
      PU = yU(1799),
      pU = yU(6381),
      mU = yU(3673),
      CU = yU(2390),
      wU = yU(5910),
      KU = yU(4084),
      FU = yU(1793),
      eU = yU(1560),
      lU = yU(1569),
      sU = yU(21),
      rU = yU(2385),
      aU = yU(1440),
      OU = yU(1831),
      JU = yU(42258),
      GU = yU(1548);
    const YU = "MapVoteStripOpen",
      QU = "mapVoteStrip",
      AU = 8;

    function HU(UU) {
      var oU, yU, RU, kU, pU;
      let {
        maps: mU,
        myVoteWeight: rU,
        votes: AU,
        imageDir: HU,
        mutationLabel: xU,
        className: NU
      } = UU;
      const {
        t: zU
      } = (0, aU.J)(), vU = (0, MU.usePurchasesAllowed)(), tU = rU > 1, gU = !tU && vU && (0, nU.e)(Date.now()), LU = (0, FU.l)(JU.d, AU.getView()), {
        isTouchScreen: IU,
        openInGameMenuName: BU,
        openEverythingMenuName: jU,
        loadingOverlayVisible: SU
      } = (0, sU.q)(["isTouchScreen", "openInGameMenuName", "openEverythingMenuName", "loadingOverlayVisible"]), dU = null !== BU || null !== jU, uU = (0, KU.b)(), XU = !IU && !LU.hidden && !dU && !uU;
      (0, wU.e)(!0, XU, QU, !0);
      const EU = XU && !SU;
      (0, qU.useEffect)((() => {
        if (!EU) return;
        const UU = UU => {
          var oU;
          if (!UU.isTrusted || "mouse" !== UU.pointerType || UU.target !== (null === (oU = (0, lU.X)().gameRender()) || void 0 === oU ? void 0 : oU.canvas)) return;
          const yU = (0, eU.n)();
          1 === yU.length && yU[0] === QU && (AU.setHidden(!0), (0, eU.o)(QU))
        };
        return window.addEventListener("pointerdown", UU, {
          capture: !0
        }), () => {
          window.removeEventListener("pointerdown", UU, {
            capture: !0
          })
        }
      }), [EU, AU]), (0, qU.useEffect)((() => {
        if (!LU.hidden && !IU) return document.body.classList.add(YU), () => {
          document.body.classList.remove(YU)
        }
      }), [LU.hidden, IU]);
      const WU = null !== (oU = null !== (yU = LU.pending) && void 0 !== yU ? yU : null === (RU = mU.find((UU => UU[6]))) || void 0 === RU ? void 0 : RU[0]) && void 0 !== oU ? oU : null,
        cU = null !== (kU = null === (pU = mU.find((UU => UU[0] === WU))) || void 0 === pU ? void 0 : pU[1]) && void 0 !== kU ? kU : null;
      return SU ? null : LU.hidden ? (0, GU.jsxs)("button", {
        type: "button",
        className: "MapVoteChip",
        "data-over-keys": "",
        ...(0, OU.e)((() => {
          AU.setHidden(!1)
        }), "pointerup"),
        children: [(0, GU.jsx)("span", {
          className: "MapVoteChipLabel",
          children: zU("clientGameLobby:mapVote")
        }), (0, GU.jsx)("span", {
          className: "MapVoteChipVote",
          children: null !== cU && void 0 !== cU ? cU : zU("clientGameLobby:notVoted")
        }), !IU && (0, GU.jsxs)("span", {
          className: "MapVoteChipShop",
          children: [zU("clientGameLobby:voteInShop"), (0, GU.jsx)(CU.d, {
            noaAction: "OpenShop",
            padHidesKey: !0
          })]
        }), (0, GU.jsx)(ZU.c, {
          name: "angle-up"
        })]
      }) : (0, GU.jsxs)("div", {
        className: DU()("MapVoteStrip", NU, {
          Touch: IU
        }),
        "data-over-keys": "",
        children: [(0, GU.jsxs)("div", {
          className: "MapVoteHeader",
          children: [(0, GU.jsx)("span", {
            className: "MapVoteTitle",
            children: zU(IU && gU ? "clientGameLobby:mapVote" : "clientGameLobby:voteTitle")
          }), (0, GU.jsx)("span", {
            className: "MapVoteHint",
            children: zU("clientGameLobby:voteHint")
          }), gU && (0, GU.jsxs)(PU.s, {
            className: "MapVoteHyper",
            touchPressOn: "pointerup",
            onClick: () => {
              (0, hU.b)()
            },
            children: [(0, GU.jsx)(TU.c, {}), zU("hyperMapVote:getForVote")]
          }), (0, GU.jsxs)("button", {
            type: "button",
            className: "MapVoteHide",
            ...(0, OU.e)((() => {
              AU.setHidden(!0)
            }), "pointerup"),
            children: [zU("clientGameLobby:hide"), (0, GU.jsx)(ZU.c, {
              name: "angle-down"
            })]
          })]
        }), (0, GU.jsx)("div", {
          className: "MapVoteCards",
          style: {
            "--map-cards": mU.length
          },
          children: mU.map(((UU, oU) => (0, GU.jsx)(bU, {
            map: UU,
            chance: (0, VU.f)(mU, oU),
            mine: WU === UU[0],
            doubleVote: tU,
            onVote: AU.vote,
            showHeads: !IU,
            imageDir: HU,
            mutationLabel: xU(UU[3])
          }, UU[0])))
        })]
      })
    }

    function bU(UU) {
      let {
        map: oU,
        chance: yU,
        mine: RU,
        doubleVote: VU,
        onVote: MU,
        showHeads: nU,
        imageDir: hU,
        mutationLabel: PU
      } = UU;
      const {
        t: mU
      } = (0, aU.J)(), [CU, wU, KU, , FU, , , eU, lU] = oU, [sU, rU] = (0, qU.useState)(!1);
      return (0, GU.jsxs)("button", {
        type: "button",
        className: DU()("MapVoteCard", {
          Mine: RU
        }),
        "aria-pressed": RU,
        ...(0, OU.e)((() => {
          RU || MU(CU)
        }), "pointerup"),
        children: [(0, GU.jsxs)("div", {
          className: "MapVoteCardImage",
          children: [null !== lU && (0, GU.jsx)(pU.d, {
            game: {
              schematicId: lU
            }
          }), null === lU && !sU && (0, GU.jsx)("img", {
            alt: "",
            src: `/textures/games/${hU}/${KU}`,
            onError: () => {
              rU(!0)
            }
          }), FU && (0, GU.jsx)("span", {
            className: "MapVoteCardNew",
            children: mU("clientGameLobby:new")
          }), null !== PU && (0, GU.jsx)("span", {
            className: "MapVoteCardMutation",
            children: PU
          }), !RU && (0, GU.jsx)("span", {
            className: "MapVoteCardVoteLabel",
            children: mU("clientGameLobby:vote")
          }), RU && (0, GU.jsx)("span", {
            className: "MapVoteCardCheck",
            children: (0, GU.jsx)(ZU.c, {
              name: "check"
            })
          })]
        }), (0, GU.jsxs)("div", {
          className: "MapVoteCardInfo",
          children: [(0, GU.jsx)("span", {
            className: "MapVoteCardName",
            children: wU
          }), RU && VU && (0, GU.jsxs)("span", {
            className: "MapVoteCardHyper",
            title: mU("clientGameLobby:hyperVote", {
              weight: kU.b
            }),
            children: [(0, GU.jsx)(TU.c, {}), mU("clientGameLobby:hyperVoteMark", {
              weight: kU.b
            })]
          }), (0, GU.jsxs)("span", {
            className: "MapVoteCardVotes",
            children: [eU.length, (0, GU.jsx)(ZU.c, {
              name: "user"
            })]
          })]
        }), (0, GU.jsx)("div", {
          className: "MapVoteCardBar",
          children: (0, GU.jsx)("i", {
            style: {
              width: `${yU}%`
            }
          })
        }), (0, GU.jsxs)("div", {
          className: "MapVoteCardFooter",
          children: [nU && (0, GU.jsx)(xU, {
            voters: eU
          }), (0, GU.jsx)("span", {
            className: "MapVoteCardChance",
            children: mU("clientGameLobby:chance", {
              percent: yU
            })
          })]
        })]
      })
    }

    function xU(UU) {
      let {
        voters: oU
      } = UU;
      const yU = (0, rU.i)("players");
      return (0, GU.jsx)("span", {
        className: "MapVoteCardHeads",
        children: oU.slice(0, AU).map((UU => {
          var oU;
          const qU = null === (oU = yU.byId[UU]) || void 0 === oU ? void 0 : oU.cosmetics;
          return qU && (0, GU.jsx)(mU.b, {
            cosmetics: qU
          }, UU)
        }))
      })
    }
  },
  42269: (UU, oU, yU) => {
    yU.d(oU, {
      j: () => hU,
      d: () => pU,
      f: () => PU
    });
    var qU = yU(1350),
      RU = yU.n(qU),
      DU = yU(1721),
      VU = yU(1799),
      kU = yU(5897),
      MU = yU(6385),
      ZU = yU(3796),
      nU = yU(42272),
      TU = yU(1548);

    function hU(UU) {
      let {
        titleId: oU,
        title: yU,
        meta: qU,
        className: MU,
        children: nU,
        footer: hU
      } = UU;
      return (0, TU.jsx)(kU.e, {
        close: ZU.r,
        togglePointerLock: !1,
        className: "MatchBoardOverlay",
        children: (0, TU.jsxs)("section", {
          className: RU()("MatchBoard", MU),
          role: "dialog",
          "aria-modal": "true",
          "aria-labelledby": oU,
          children: [(0, TU.jsxs)("header", {
            className: "MatchBoardHeader",
            children: [(0, TU.jsxs)("h2", {
              id: oU,
              className: "SmallTextBold",
              children: [(0, TU.jsx)(DU.c, {
                name: "list"
              }), yU]
            }), (0, TU.jsx)("div", {
              className: "MatchBoardMeta SmallTextBold",
              children: qU
            }), (0, TU.jsx)(VU.i, {
              className: "MatchBoardClose",
              onClick: ZU.r
            })]
          }), (0, TU.jsx)("div", {
            className: "MatchBoardColumns",
            children: nU
          }), hU && (0, TU.jsx)("footer", {
            className: "MatchBoardFooter SmallTextBold",
            children: hU
          })]
        })
      })
    }

    function PU(UU) {
      let {
        columns: oU,
        teamStyle: yU,
        rows: qU,
        getRowKey: DU,
        renderRow: VU,
        className: kU
      } = UU;
      return (0, TU.jsx)("div", {
        className: RU()("MatchBoardColumn", kU),
        style: yU,
        children: (0, TU.jsx)(MU.e, {
          className: RU()("MatchBoardTable", {
            Team: void 0 !== yU
          }),
          columns: oU,
          rows: qU,
          getRowKey: DU,
          renderRow: VU
        })
      })
    }

    function pU(UU) {
      let {
        playerId: oU,
        name: yU,
        mine: qU,
        dead: DU,
        values: VU,
        lead: kU,
        note: MU,
        style: ZU
      } = UU;
      return (0, TU.jsxs)("tr", {
        className: RU()({
          Mine: qU,
          Dead: DU
        }),
        style: ZU,
        children: [(0, TU.jsx)("td", {
          children: (0, TU.jsxs)("span", {
            className: "MatchBoardName",
            children: [kU, (0, TU.jsx)(nU.b, {
              playerId: oU
            }), (0, TU.jsx)("span", {
              className: "MatchBoardNameText",
              children: yU
            }), MU && (0, TU.jsx)("small", {
              className: "MatchBoardNote",
              children: MU
            })]
          })
        }), VU.map(((UU, oU) => (0, TU.jsx)("td", {
          children: UU
        }, oU)))]
      })
    }
  },
  42333: (UU, oU, yU) => {
    yU.d(oU, {
      c: () => ZU
    });
    var qU = yU(1350),
      RU = yU.n(qU),
      DU = yU(1721),
      VU = yU(1548);
    const kU = 19,
      MU = 2 * Math.PI * kU;

    function ZU(UU) {
      let {
        secondsLeft: oU,
        totalSeconds: yU,
        done: qU,
        className: ZU
      } = UU;
      const nU = yU > 0 ? Math.min(1, oU / yU) : 0;
      return (0, VU.jsxs)("div", {
        className: RU()("MatchCountdownRing", ZU),
        children: [(0, VU.jsxs)("svg", {
          viewBox: "0 0 44 44",
          children: [(0, VU.jsx)("circle", {
            className: "MatchCountdownRingTrack",
            cx: "22",
            cy: "22",
            r: kU
          }), (0, VU.jsx)("circle", {
            className: "MatchCountdownRingFill",
            cx: "22",
            cy: "22",
            r: kU,
            strokeDasharray: MU,
            strokeDashoffset: MU * (1 - (qU ? 0 : nU))
          })]
        }), (0, VU.jsxs)("b", {
          className: "FullyFancyText",
          children: [qU && (0, VU.jsx)(DU.c, {
            name: "check"
          }), !qU && oU]
        })]
      })
    }
  },
  42324: (UU, oU, yU) => {
    yU.d(oU, {
      e: () => kU
    });
    var qU = yU(1721),
      RU = yU(42333),
      DU = yU(42272),
      VU = yU(1548);

    function kU(UU) {
      let {
        killerId: oU,
        eyebrow: yU,
        title: kU,
        detail: MU,
        state: ZU
      } = UU;
      return (0, VU.jsxs)("div", {
        className: "MatchDeathKiller",
        children: [null !== oU && (0, VU.jsx)("div", {
          className: "MatchDeathHead",
          children: (0, VU.jsx)(DU.b, {
            playerId: oU
          })
        }), null === oU && (0, VU.jsx)("div", {
          className: "MatchDeathHead MatchDeathSkull",
          children: (0, VU.jsx)(qU.c, {
            name: "skull"
          })
        }), (0, VU.jsxs)("div", {
          className: "MatchDeathWho",
          children: [yU && (0, VU.jsx)("div", {
            className: "MatchDeathEyebrow SmallTextBold",
            children: yU
          }), (0, VU.jsx)("div", {
            className: "MatchDeathName FullyFancyText",
            children: kU
          }), MU && (0, VU.jsx)("div", {
            className: "MatchDeathDetail SmallTextBold",
            children: MU
          })]
        }), (0, VU.jsx)(RU.c, {
          secondsLeft: ZU.secondsLeft,
          totalSeconds: ZU.totalSeconds,
          done: ZU.alive || ZU.secondsLeft <= 0
        })]
      })
    }
  },
  42272: (UU, oU, yU) => {
    yU.d(oU, {
      b: () => TU,
      e: () => mU,
      f: () => pU,
      j: () => hU,
      l: () => PU,
      p: () => nU
    });
    var qU = yU(68),
      RU = yU(1350),
      DU = yU.n(RU),
      VU = yU(2385),
      kU = yU(3673),
      MU = yU(1517),
      ZU = yU(1548);

    function nU() {
      const UU = (0, VU.i)("hiddenPlayerNames");
      return (0, qU.useCallback)((oU => "" === oU ? "" : (0, MU.h)(oU, UU)), [UU])
    }

    function TU(UU) {
      var oU;
      let {
        playerId: yU
      } = UU;
      const qU = null === (oU = (0, VU.i)("players").byId[yU]) || void 0 === oU ? void 0 : oU.cosmetics;
      return (0, ZU.jsx)(kU.b, {
        cosmetics: null !== qU && void 0 !== qU ? qU : {}
      })
    }

    function hU() {
      return (0, VU.g)("players", (UU => UU.localId))
    }

    function PU() {
      return (0, VU.g)("connectedGame", (UU => UU.replay))
    }

    function pU(UU) {
      let {
        icon: oU,
        value: yU,
        label: qU,
        gold: RU = !1
      } = UU;
      return (0, ZU.jsxs)("div", {
        className: "MatchStat",
        children: [(0, ZU.jsxs)("b", {
          className: DU()("FullyFancyText", {
            Gold: RU
          }),
          children: [oU, yU]
        }), (0, ZU.jsx)("span", {
          className: "SmallTextBold",
          children: qU
        })]
      })
    }

    function mU(UU) {
      let {
        children: oU
      } = UU;
      return (0, ZU.jsx)("div", {
        className: "MatchResultsTitle FullyFancyText",
        children: oU
      })
    }
  },
  42319: (UU, oU, yU) => {
    yU.d(oU, {
      d: () => DU
    });
    var qU = yU(68),
      RU = yU(3796);

    function DU(UU) {
      (0, qU.useEffect)((() => {
        if (!UU) return;
        const oU = (0, RU.J)(RU.E);
        return () => {
          oU(), (0, RU.n)()
        }
      }), [UU])
    }
  },
  42335: (UU, oU, yU) => {
    yU.d(oU, {
      e: () => DU
    });
    var qU = yU(68);
    const RU = 3e3;

    function DU(UU, oU) {
      var yU;
      const DU = (0, qU.useRef)(performance.now()),
        VU = (0, qU.useRef)(oU);
      !oU && VU.current && (DU.current = performance.now()), VU.current = oU;
      const kU = (0, qU.useRef)(null);
      return UU && UU.at >= DU.current - RU && (kU.current = {
        diedAt: DU.current,
        wire: UU.wire
      }), (null === (yU = kU.current) || void 0 === yU ? void 0 : yU.diedAt) === DU.current ? kU.current.wire : null
    }
  },
  42303: (UU, oU, yU) => {
    yU.d(oU, {
      c: () => MU
    });
    var qU = yU(68),
      RU = yU(36608),
      DU = yU(2105);
    const VU = "--clientGameKillfeedOffset",
      kU = .3;

    function MU(UU, oU) {
      (0, qU.useLayoutEffect)((() => {
        if (!UU || null === oU) return;
        let yU = null;
        const qU = UU => {
            yU = UU, null === UU ? document.body.style.removeProperty(VU) : document.body.style.setProperty(VU, `${UU}px`)
          },
          MU = () => {
            var oU;
            const VU = document.querySelector(".InGameUi .Killfeed");
            if (!VU) return void qU(null);
            const MU = kU * (0, DU.getRemInPx)(),
              ZU = VU.getBoundingClientRect().top - (null !== (oU = yU) && void 0 !== oU ? oU : MU);
            qU(Math.max(Math.ceil(MU), Math.ceil(UU.getBoundingClientRect().bottom + RU.d - ZU)))
          },
          ZU = new ResizeObserver(MU);
        ZU.observe(UU);
        const nU = document.querySelector(`.InGameUi .${RU.h}`);
        return nU && ZU.observe(nU), MU(), window.addEventListener("resize", MU), () => {
          ZU.disconnect(), window.removeEventListener("resize", MU), qU(null)
        }
      }), [UU, oU])
    }
  },
  42313: (UU, oU, yU) => {
    yU.d(oU, {
      c: () => RU
    });
    var qU = yU(68);

    function RU(UU) {
      const [oU, yU] = (0, qU.useReducer)((UU => UU + 1), 0);
      (0, qU.useEffect)((() => {
        const oU = UU - performance.now();
        if (0 === UU || oU <= 0) return;
        const qU = window.setTimeout(yU, Math.ceil(oU));
        return () => {
          window.clearTimeout(qU)
        }
      }), [UU, oU])
    }
  },
  42265: (UU, oU, yU) => {
    yU.d(oU, {
      b: () => qU,
      f: () => RU
    });
    const qU = "lobbyMapVote";

    function RU(UU, oU) {
      const yU = UU.reduce(((UU, oU) => UU + oU[5]), 0);
      return 0 === yU ? 0 === UU.length ? 0 : Math.round(100 / UU.length) : Math.round(UU[oU][5] / yU * 100)
    }
  },
  39834: (UU, oU, yU) => {
    function qU(UU) {
      return UU.includes("Leaf Bed")
    }

    function RU(UU) {
      return / Bed(?: Head)?(?:\||$)/.test(UU) && !qU(UU)
    }

    function DU(UU) {
      return UU.includes(" Strongbed")
    }

    function VU(UU) {
      return qU(UU) || RU(UU) || DU(UU)
    }
    yU.d(oU, {
      d: () => VU,
      f: () => qU,
      i: () => DU,
      m: () => RU
    })
  }
};
Object.freeze(modules);
for (const UU in modules) Object.freeze(modules[UU]);