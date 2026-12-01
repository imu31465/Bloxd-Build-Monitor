export const id = 10;
export const ids = [10];
export const modules = {
  38984: (FF, jF, pF) => {
    pF.d(jF, {
      e: () => ZF,
      h: () => yF,
      j: () => gF,
      k: () => qF
    });
    var HF = pF(36028),
      oF = pF(3581),
      vF = pF(3590),
      WF = pF(10248),
      tF = pF(1659),
      KF = pF(51),
      zF = pF(68),
      CF = pF(1429);

    function qF() {
      var FF;
      return (0, tF.j)(oF.g, (0, oF.B)()), (0, CF.jsx)(CF.Fragment, {
        children: null === (FF = (0, oF.B)()) || void 0 === FF ? void 0 : FF.content
      })
    }

    function gF(FF) {
      var jF;
      let {
        show: pF
      } = FF;
      (0, tF.j)(oF.g, (0, oF.B)());
      const zF = null === (jF = (0, oF.B)()) || void 0 === jF ? void 0 : jF.menu;
      return (0, KF.useEffect)((() => {
        var FF;
        pF || (null === zF || void 0 === zF || null === (FF = zF.onClose) || void 0 === FF || FF.call(zF), (0, vF.o)())
      }), [pF, zF]), (0, KF.useEffect)((() => pF ? (0, WF.g)(vF.u, vF.f) : void 0), [pF]), (0, CF.jsx)(HF.b, {
        showing: pF,
        globallyUniqueKey: "clientGameMenu",
        children: null === zF || void 0 === zF ? void 0 : zF.content
      })
    }
    const iF = new Map,
      lF = new Set;

    function sF(FF, jF) {
      jF ? iF.set(FF, jF) : iF.delete(FF);
      for (const pF of lF) pF()
    }

    function ZF(FF) {
      let {
        placement: jF = "bottom"
      } = FF;
      const pF = (0, KF.useRef)(null);
      return (0, KF.useLayoutEffect)((() => {
        const FF = pF.current;
        return sF(jF, FF), () => {
          iF.get(jF) === FF && sF(jF, null)
        }
      }), [jF]), (0, CF.jsx)("div", {
        ref: pF,
        id: `clientGameHud-${jF}`,
        style: {
          display: "contents"
        }
      })
    }

    function yF(FF) {
      let {
        children: jF,
        placement: pF = "bottom"
      } = FF;
      const [HF, oF] = (0, KF.useState)((() => {
        var FF;
        return null !== (FF = iF.get(pF)) && void 0 !== FF ? FF : null
      }));
      return (0, KF.useEffect)((() => {
        const FF = () => {
          var FF;
          oF(null !== (FF = iF.get(pF)) && void 0 !== FF ? FF : null)
        };
        return lF.add(FF), FF(), () => {
          lF.delete(FF)
        }
      }), [pF]), HF ? (0, zF.createPortal)(jF, HF) : null
    }
  },
  38989: (FF, jF, pF) => {
    pF.d(jF, {
      d: () => OF,
      g: () => yF,
      j: () => hF
    });
    const HF = !0;
    var oF = pF(271),
      vF = pF(1535),
      WF = (pF(2247), pF(2223), pF(4562)),
      tF = pF(1659),
      KF = pF(3139),
      zF = pF(3549);
    const CF = "postMatchShownChanged";
    let qF, gF = !1,
      iF = 0,
      lF = 0;
    const sF = 3e4;

    function ZF(FF) {
      const jF = ++iF;
      return (0, WF.c)("post_match_screen_v1", {
        maxAgeMs: FF
      }).catch((FF => (console.warn("Couldn't read the post-match screen's live flag", FF), null))).then((FF => {
        if (null !== FF && jF > lF) {
          lF = jF;
          const pF = qF !== FF;
          qF = FF, pF && vF.d.Hq(CF, !FF, !0)
        }
      }))
    }

    function yF() {
      HF && ZF(null === JF ? sF : 0)
    }
    let JF = null;

    function RF(FF) {
      var jF;
      return (null === (jF = JF) || void 0 === jF ? void 0 : jF.matchKey) !== FF && (JF = {
        matchKey: FF,
        off: qF,
        noted: !1
      }), JF
    }

    function DF(FF) {
      if (gF) return !0;
      if (!HF || "results" !== oF.d.post_match_screen_v1) return !1;
      const jF = null === FF ? qF : RF(FF).off;
      return void 0 === jF ? void 0 : !jF
    }

    function hF() {
      var FF, jF;
      const pF = null !== (FF = null === (jF = (0, zF.h)("postMatchReport")) || void 0 === jF ? void 0 : jF.matchKey) && void 0 !== FF ? FF : null,
        HF = (0, KF.e)();
      return (0, tF.h)(CF, HF), DF(pF)
    }

    function bF(FF) {
      FF.off || (0, oF.s)("post_match_screen_v1")
    }

    function OF(FF) {
      if (!HF) return;
      const jF = RF(FF);
      jF.noted || (jF.noted = !0, void 0 === jF.off ? ZF(sF).then((() => {
        var pF;
        JF === jF && (jF.off = null !== (pF = qF) && void 0 !== pF && pF, bF(jF), vF.d.Hq(CF, !0 === DF(FF), !0))
      })).catch((FF => {
        console.warn("Couldn't apply the post-match screen's live flag", FF)
      })) : bF(jF))
    }
  },
  6171: (FF, jF, pF) => {
    pF.d(jF, {
      c: () => gF
    });
    var HF = pF(1233),
      oF = pF.n(HF),
      vF = pF(1550),
      WF = pF(1545),
      tF = pF(5129),
      KF = pF(121),
      zF = pF(5176),
      CF = pF(5159),
      qF = pF(1429);

    function gF(FF) {
      let {
        game: jF
      } = FF;
      const pF = (0, KF.is99NightsCrazyGamesBundle)() ? "large" : "small",
        HF = (0, zF.f)(jF, pF),
        gF = (0, tF.e)(HF),
        iF = void 0 !== gF.blurhash;
      return (0, qF.jsxs)("div", {
        className: "SchematicImageContainer",
        children: [gF.isLoading && !iF && (0, qF.jsx)(WF.b, {
          loaderType: "Secondary"
        }), !gF.failed && (null !== gF.src || iF) && (0, qF.jsx)("div", {
          className: oF()("SchematicImage", CF.g, {
            SchematicImageFadeIn: gF.fadeIn && !iF
          }),
          style: (0, CF.e)(gF),
          children: (0, qF.jsx)(CF.d, {
            image: gF
          })
        }), gF.failed && (0, qF.jsx)("div", {
          className: "SchematicImageError",
          children: (0, qF.jsx)(vF.e, {
            name: "face-dizzy"
          })
        })]
      })
    }
  },
  6179: (FF, jF, pF) => {
    pF.d(jF, {
      c: () => tF
    });
    var HF = pF(51),
      oF = pF(1233),
      vF = pF.n(oF),
      WF = pF(1429);

    function tF(FF) {
      let {
        columns: jF,
        rows: pF,
        getRowKey: oF,
        renderRow: tF,
        className: KF
      } = FF;
      return (0, WF.jsxs)("table", {
        className: vF()("Table", KF),
        children: [(0, WF.jsx)("thead", {
          children: (0, WF.jsx)("tr", {
            children: jF.map((FF => (0, WF.jsx)("th", {
              children: FF.header
            }, FF.key)))
          })
        }), (0, WF.jsx)("tbody", {
          children: pF.map(((FF, jF) => (0, WF.jsx)(HF.Fragment, {
            children: tF(FF, jF)
          }, oF(FF))))
        })]
      })
    }
  },
  39019: (FF, jF, pF) => {
    pF.d(jF, {
      c: () => WF,
      e: () => oF,
      h: () => vF
    });
    var HF = pF(51);

    function oF(FF) {
      return tF(FF, KF)
    }

    function vF(FF) {
      return tF(FF, zF)
    }

    function WF(FF) {
      return `${Math.floor(FF/60)}:${String(FF%60).padStart(2,"0")}`
    }

    function tF(FF, jF) {
      const [, pF] = (0, HF.useState)(null);
      return (0, HF.useEffect)((() => {
        if (0 === FF) return;
        const HF = window.setInterval((() => {
          const HF = jF(FF);
          pF((jF => (null === jF || void 0 === jF ? void 0 : jF.endsAt) === FF && jF.value === HF ? jF : {
            endsAt: FF,
            value: HF
          }))
        }), 250);
        return () => {
          window.clearInterval(HF)
        }
      }), [FF, jF]), jF(FF)
    }

    function KF(FF) {
      return (FF - performance.now()) / 1e3
    }

    function zF(FF) {
      return Math.max(0, Math.ceil(KF(FF)))
    }
  },
  38996: (FF, jF, pF) => {
    pF.d(jF, {
      c: () => KF
    });
    var HF = pF(1537),
      oF = pF(20),
      vF = pF(2259),
      WF = pF(1508),
      tF = pF(1730);

    function KF() {
      const FF = (0, tF.useNavigatePreserveSearch)(),
        {
          gameNameWithVariation: jF
        } = (0, vF.h)("connectedGame");
      return () => {
        (0, WF.$)((() => {
          (0, oF.n)("inGameReplay"), FF((0, HF.c)(jF))
        }), "video_start")
      }
    }
  },
  10248: (FF, jF, pF) => {
    pF.d(jF, {
      d: () => vF,
      g: () => oF
    });
    let HF = null;
    const oF = function(FF) {
        const jF = {
          cycle: FF,
          canCycle: arguments.length > 1 && void 0 !== arguments[1] ? arguments[1] : () => !0
        };
        return HF = jF, () => {
          HF === jF && (HF = null)
        }
      },
      vF = () => {
        var FF;
        return null !== (FF = HF) && void 0 !== FF && FF.canCycle() ? HF.cycle : null
      }
  },
  40921: (FF, jF, pF) => {
    pF.d(jF, {
      e: () => WF
    });
    const HF = 4,
      oF = 12e3,
      vF = 1e3;
    class WF {
      constructor() {
        let {
          limit: FF = HF,
          windowMs: jF = oF,
          spacingMs: pF = vF,
          now: WF = Date.now
        } = arguments.length > 0 && void 0 !== arguments[0] ? arguments[0] : {};
        this.sent = [], this.lastSentAt = -1 / 0, this.timer = null, this.listeners = new Set, this.priority = new Set, this.limit = void 0, this.windowMs = void 0, this.spacingMs = void 0, this.now = void 0, this.limit = FF, this.windowMs = jF, this.spacingMs = pF, this.now = WF
      }
      isPacing() {
        return !this.canSendPriority() || this.isPriorityWaiting()
      }
      canSendPriority() {
        return this.prune(), this.sent.length < this.limit && this.now() - this.lastSentAt >= this.spacingMs
      }
      tryStart() {
        for (const FF of this.priority) FF.flush();
        return !this.isPacing() && (this.start(), !0)
      }
      start() {
        this.prune();
        const FF = this.now();
        this.sent.push(FF), this.lastSentAt = FF, this.schedule(), this.notify()
      }
      addPriority(FF) {
        return this.priority.add(FF), () => {
          this.priority.delete(FF)
        }
      }
      subscribe(FF) {
        return this.listeners.add(FF), () => {
          this.listeners.delete(FF)
        }
      }
      dispose() {
        this.clearTimer(), this.sent = [], this.listeners.clear(), this.priority.clear()
      }
      isPriorityWaiting() {
        for (const FF of this.priority)
          if (FF.waiting()) return !0;
        return !1
      }
      prune() {
        const FF = this.now() - this.windowMs;
        for (; this.sent.length > 0 && this.sent[0] <= FF;) this.sent.shift()
      }
      schedule() {
        this.clearTimer();
        const FF = this.now(),
          jF = this.lastSentAt + this.spacingMs,
          pF = Math.min(jF > FF ? jF : 1 / 0, this.sent.length > 0 ? this.sent[0] + this.windowMs : 1 / 0);
        pF !== 1 / 0 && (this.timer = setTimeout((() => {
          this.timer = null, this.prune(), this.schedule(), this.notify()
        }), Math.max(0, pF - FF)))
      }
      notify() {
        for (const FF of this.listeners) FF()
      }
      clearTimer() {
        null !== this.timer && (clearTimeout(this.timer), this.timer = null)
      }
    }
  },
  41695: (FF, jF, pF) => {
    pF.d(jF, {
      c: () => oF
    });
    const HF = 1e3;

    function oF(FF, jF) {
      const pF = performance.now() + FF;
      return 0 !== jF && Math.abs(pF - jF) < HF ? jF : pF
    }
  },
  38909: (FF, jF, pF) => {
    pF.d(jF, {
      d: () => CF,
      g: () => vF,
      j: () => gF,
      n: () => tF,
      p: () => KF,
      q: () => iF,
      s: () => zF
    });
    var HF = pF(23),
      oF = pF(1518);
    const vF = "clientGameKillfeedChanged";
    let WF = null;

    function tF() {
      return (0, oF.d)() ? null : WF
    }

    function KF() {
      HF.l.Hq(vF)
    }

    function zF(FF) {
      return WF = FF, KF(), () => {
        WF === FF && (WF = null, KF())
      }
    }
    const CF = "clientGameHeldItemLabelChanged";
    let qF = null;

    function gF() {
      return (0, oF.d)() ? null : qF
    }

    function iF(FF) {
      return qF = FF, HF.l.Hq(CF), () => {
        qF === FF && (qF = null, HF.l.Hq(CF))
      }
    }
  },
  41691: (FF, jF, pF) => {
    pF.d(jF, {
      e: () => vF,
      i: () => WF
    });
    var HF = pF(23),
      oF = pF(1607);
    class vF {
      constructor(FF, jF) {
        this.sliceEvent = FF, this.slices = jF, this.seq = 0
      }
      get(FF) {
        return this.slices[FF]
      }
      set(FF, jF) {
        this.slices[FF] = jF, HF.l.Hq(this.sliceEvent(FF), jF, !0)
      }
      entry(FF) {
        return {
          seq: ++this.seq,
          at: performance.now(),
          wire: FF
        }
      }
    }

    function WF(FF, jF) {
      return (0, oF.b)(FF.sliceEvent(jF), (() => FF.get(jF)))
    }
  },
  41673: (FF, jF, pF) => {
    pF.r(jF), pF.d(jF, {
      default: () => wj
    });
    var HF = pF(51);
    const oF = "bedwarsLobby";
    var vF = pF(3581),
      WF = pF(40351),
      tF = pF(41681),
      KF = pF(1233),
      zF = pF.n(KF),
      CF = pF(2259),
      qF = pF(1550),
      gF = pF(2200),
      iF = pF(1314),
      lF = pF(41686),
      sF = pF(41688),
      ZF = pF(2211),
      yF = pF(39019),
      JF = pF(41691),
      RF = pF(362);
    const DF = "bedwarsHud:",
      hF = ["Coal", "Iron Bar", "Moonstone", "Diamond"];

    function bF(FF) {
      if ("" !== FF) return {
        "--team": (0, RF.$)(FF),
        "--teamText": (0, RF.db)(FF)
      }
    }

    function OF(FF) {
      return `${(0,RF.X)(FF)} Bed`
    }

    function YF(FF, jF) {
      return FF(`${DF}team_${jF}`)
    }

    function XF(FF, jF) {
      return [...FF.filter((FF => {
        let [pF] = FF;
        return pF === jF
      })), ...FF.filter((FF => {
        let [pF] = FF;
        return pF !== jF
      }))]
    }

    function QF(FF, jF) {
      return FF(`${DF}phase_${jF}`)
    }

    function mF(FF) {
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
    const IF = new Set(["armour", "damage", "generator"]);
    var MF = pF(1429);
    const TF = "bedwarsOverlays:";

    function LF(FF, jF) {
      const [, pF, HF, oF, vF] = jF;
      return "spectated" === pF ? "" === oF ? FF(`${TF}matchOver`) : FF(`${TF}teamWins`, {
        team: YF(FF, oF)
      }) : "win" === pF ? FF(`${TF}victory`) : 0 === HF || vF.length <= 2 ? FF(`${TF}defeat`) : FF(`${TF}placeTitle`, {
        place: String(HF)
      })
    }

    function xF(FF) {
      var jF;
      const pF = null === (jF = (0, JF.i)(FF, "hud").wire) || void 0 === jF ? void 0 : jF[0],
        {
          wire: HF,
          lobbyAt: oF
        } = (0, JF.i)(FF, "roundEnd"),
        vF = (0, yF.h)(oF) > 0;
      return "ended" === pF && "roundEnd" === HF[0] && "spectated" !== HF[1] && vF ? HF : null
    }

    function fF(FF) {
      let {
        result: jF
      } = FF;
      const {
        t: pF
      } = (0, iF.C)(), HF = jF[3];
      return (0, MF.jsxs)("div", {
        className: zF()("BedwarsResultHeading", {
          Won: "win" === jF[1]
        }),
        children: [(0, MF.jsx)("div", {
          className: "BedwarsResultHeadingTitle FullyFancyText",
          children: LF(pF, jF)
        }), "" !== HF && (0, MF.jsx)("div", {
          className: "BedwarsResultHeadingWinner SmallTextBold",
          style: bF(HF),
          children: pF(`${TF}teamWins`, {
            team: YF(pF, HF)
          })
        })]
      })
    }

    function aF(FF) {
      let {
        team: jF,
        gone: pF = !1
      } = FF;
      return (0, MF.jsx)("span", {
        className: zF()("BedwarsBedIcon", {
          Gone: pF
        }),
        children: (0, MF.jsx)(ZF.c, {
          itemName: OF(jF),
          amount: 0
        })
      })
    }

    function VF(FF) {
      var jF;
      let {
        store: pF,
        variation: HF
      } = FF;
      const {
        t: oF
      } = (0, iF.C)(), vF = (0, JF.i)(pF, "leaderboard"), [, WF = "", tF = "", KF = "", , zF = []] = null !== (jF = (0, JF.i)(pF, "hud").wire) && void 0 !== jF ? jF : [], CF = XF(zF.filter((FF => FF[3] > 0)), KF);
      return (0, MF.jsx)(lF.j, {
        titleId: "bedwarsBoardTitle",
        title: oF(`${TF}mode_${null!==HF&&void 0!==HF?HF:"4v4v4v4"}`),
        className: `BedwarsBoard BedwarsBoardCols${dF(CF.length)}`,
        meta: (0, MF.jsxs)(MF.Fragment, {
          children: [WF && (0, MF.jsx)("span", {
            children: WF
          }), tF && (0, MF.jsx)("span", {
            className: "BedwarsBoardMutation",
            children: tF
          })]
        }),
        children: CF.map((FF => (0, MF.jsx)(EF, {
          team: FF,
          mine: FF[0] === KF,
          rows: vF.filter((jF => jF[2] === FF[0]))
        }, FF[0])))
      })
    }

    function EF(FF) {
      let {
        team: [jF, pF, HF, , oF],
        mine: vF,
        rows: WF
      } = FF;
      const {
        t: tF
      } = (0, iF.C)(), KF = (0, sF.l)(), gF = (0, sF.i)(), ZF = (0, CF.h)("lobbyLeaderboardRows"), yF = [{
        key: "name",
        header: (0, MF.jsxs)("span", {
          className: "MatchBoardTeam",
          children: [(0, MF.jsxs)("span", {
            className: "BedwarsBoardTeamName",
            children: [(0, MF.jsx)(aF, {
              team: jF,
              gone: "gone" === pF
            }), YF(tF, jF), vF && (0, MF.jsxs)("span", {
              className: "MatchBoardYou",
              children: [" \xb7 ", tF(`${TF}you`)]
            })]
          }), (0, MF.jsxs)("span", {
            className: "BedwarsBoardBed",
            children: ["gone" !== pF && (0, MF.jsxs)(MF.Fragment, {
              children: [(0, MF.jsx)(qF.e, {
                name: "check"
              }), " ", tF(`${TF}bed`)]
            }), "gone" === pF && !oF && tF(`${TF}alive`, {
              players: String(HF)
            }), "gone" === pF && oF && tF(`${TF}out`)]
          })]
        })
      }, {
        key: "kills",
        header: (0, MF.jsx)("abbr", {
          title: tF(`${TF}kills`),
          children: tF(`${TF}killsShort`)
        })
      }, {
        key: "finalKills",
        header: (0, MF.jsx)("abbr", {
          title: tF(`${TF}finalKills`),
          children: tF(`${TF}finalKillsShort`)
        })
      }, {
        key: "beds",
        header: (0, MF.jsx)("abbr", {
          title: tF(`${TF}bedsBroken`),
          children: tF(`${TF}bedsShort`)
        })
      }];
      return (0, MF.jsx)(lF.g, {
        className: zF()("BedwarsBoardCard", {
          Mine: vF
        }),
        columns: yF,
        teamStyle: bF(jF),
        rows: WF,
        getRowKey: FF => FF[0],
        renderRow: FF => {
          let [jF, pF, , HF, oF, vF, WF] = FF;
          return (0, MF.jsx)(lF.c, {
            playerId: jF,
            name: KF(pF),
            mine: jF === gF,
            dead: "alive" !== WF,
            note: nF(ZF[jF]),
            values: [HF, oF, vF]
          })
        }
      })
    }

    function dF(FF) {
      return FF <= 2 || 4 === FF ? 2 : FF <= 6 ? 3 : 4
    }

    function nF(FF) {
      var jF, pF;
      const HF = null === FF || void 0 === FF || null === (jF = FF.values) || void 0 === jF ? void 0 : jF.rank,
        oF = null === FF || void 0 === FF || null === (pF = FF.values) || void 0 === pF ? void 0 : pF.mmrDisplay;
      return void 0 === HF || void 0 === oF ? null : (0, MF.jsxs)(MF.Fragment, {
        children: [(0, MF.jsx)(gF.d, {
          text: HF
        }), " \xb7 ", (0, MF.jsx)(gF.d, {
          text: oF
        })]
      })
    }
    var BF = pF(41695);
    const AF = ["bedDestroyed", "teamEliminated", "upgrade", "alarm", "death"];

    function UF(FF) {
      return `bedwars:${FF}`
    }
    class eF extends JF.e {
      constructor() {
        super(UF, {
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
      Qq(FF, jF) {
        switch (FF) {
          case "bedwarsHud":
            return this.receiveHud(jF), !0;
          case oF: {
            const FF = jF;
            return this.set("lobby", {
              wire: FF,
              startsAt: "lobby" === FF[0] ? (0, BF.c)(FF[2], this.get("lobby").startsAt) : 0
            }), !0
          }
          case "bedwarsRoundEnd": {
            const FF = jF;
            return this.set("roundEnd", {
              wire: FF,
              lobbyAt: "roundEnd" === FF[0] ? performance.now() + FF[9] : 0
            }), !0
          }
          case "bedwarsLeaderboard":
            return this.set("leaderboard", jF), !0;
          case "bedwarsEvent":
            return this.receiveEvent(jF), !0;
          default:
            return !1
        }
      }
      receiveHud(FF) {
        var jF;
        const pF = this.get("hud"),
          HF = (null === (jF = pF.wire) || void 0 === jF ? void 0 : jF[0]) === FF[0];
        if (pF.wire && !HF && "lobby" === FF[0]) {
          for (const FF of AF) this.set(FF, null);
          this.set("eliminations", [])
        }
        const oF = new Map(HF && pF.wire ? pF.wire[6].map(((FF, jF) => {
            let [HF] = FF;
            return [HF, pF.scheduleAt[jF]]
          })) : []),
          [vF, WF] = FF[7];
        this.set("hud", {
          wire: FF,
          scheduleAt: FF[6].map((FF => {
            var jF;
            let [pF, HF] = FF;
            return (0, BF.c)(HF, null !== (jF = oF.get(pF)) && void 0 !== jF ? jF : 0)
          })),
          shrinkAt: "scheduled" === vF ? (0, BF.c)(WF, pF.shrinkAt) : 0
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
            const jF = this.entry(FF);
            this.set("teamEliminated", jF), this.set("eliminations", [...this.get("eliminations"), jF]);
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
    var GF = pF(41703),
      SF = pF(41706),
      wF = pF(41709);

    function cF(FF) {
      let {
        store: jF,
        votes: pF
      } = FF;
      const HF = (0, JF.i)(jF, "lobby");
      if ("lobby" !== HF.wire[0]) return null;
      const oF = HF.wire;
      return (0, MF.jsx)(GF.d, {
        status: (0, MF.jsx)(uF, {
          wire: oF,
          startsAt: HF.startsAt
        }),
        cards: oF[7].length > 0 && (0, MF.jsx)(wF.b, {
          maps: oF[7],
          myVoteWeight: oF[8],
          votes: pF,
          imageDir: "bedwars",
          className: "BedwarsVoteStrip",
          mutationLabel: FF => "" === FF ? null : FF
        })
      })
    }
    const uF = (0, HF.memo)((function(FF) {
      let {
        wire: jF,
        startsAt: pF
      } = FF;
      const [, HF, , oF, vF, WF, tF] = jF, {
        t: KF
      } = (0, iF.C)();
      return (0, MF.jsxs)(SF.i, {
        waiting: "waiting" === HF,
        startsAt: pF,
        children: [WF.length > 0 && (0, MF.jsxs)("span", {
          className: "BedwarsLobbyTeams",
          children: [(0, MF.jsx)("span", {
            className: "BedwarsLobbyPads",
            children: WF.map((FF => {
              let [jF, pF, HF] = FF;
              return (0, MF.jsx)(SF.d, {
                className: "BedwarsLobbyPad",
                label: tF === jF ? YF(KF, jF) : void 0,
                title: YF(KF, jF),
                count: pF,
                cap: HF,
                mine: tF === jF,
                style: bF(jF)
              }, jF)
            }))
          }), (0, MF.jsx)(SF.k, {
            onPad: "" !== tF
          })]
        }), 0 === WF.length && (0, MF.jsx)(SF.e, {
          count: oF,
          max: vF
        })]
      })
    }));
    var rF = pF(1659),
      kF = pF(38909),
      PF = pF(20),
      NF = pF(36217),
      Fj = pF(41712),
      jj = pF(41714);

    function pj(FF) {
      let {
        moments: jF
      } = FF;
      const {
        t: pF
      } = (0, iF.C)(), {
        isTouchScreen: HF
      } = (0, PF.p)(["isTouchScreen"]), {
        bedLost: oF,
        stamp: vF
      } = jF;
      return (0, MF.jsxs)(MF.Fragment, {
        children: [null !== oF && (0, MF.jsx)("div", {
          className: "BedwarsBedLostEdge"
        }, oF), null !== vF && (0, MF.jsx)(jj.c, {
          place: HF ? "BelowCrosshair" : "OverHotbar",
          children: (0, MF.jsxs)("div", {
            className: "BedwarsFinalKillStamp",
            children: [(0, MF.jsxs)("b", {
              className: "SmallTextBold",
              children: [(0, MF.jsx)(qF.e, {
                name: "skull"
              }), pF(`${DF}finalKill`)]
            }), (0, MF.jsx)("span", {
              className: "SmallTextBold",
              children: vF.victimName
            })]
          }, vF.id)
        })]
      })
    }

    function Hj(FF) {
      let {
        myTeam: jF
      } = FF;
      const {
        t: pF
      } = (0, iF.C)();
      return (0, MF.jsxs)("div", {
        className: "BedwarsBedLostBanner",
        children: [(0, MF.jsxs)("div", {
          className: "BedwarsBedLostTitle FullyFancyText",
          children: [(0, MF.jsx)("span", {
            className: "BedwarsBedLostItem",
            children: (0, MF.jsx)(ZF.c, {
              itemName: OF(jF),
              amount: 0
            })
          }), pF(`${DF}yourBedDestroyed`)]
        }), (0, MF.jsx)("div", {
          className: "BedwarsBedLostSub SmallTextBold",
          children: pF(`${DF}noMoreRespawns`)
        })]
      })
    }

    function oj(FF) {
      let {
        hud: jF,
        wire: pF,
        moments: oF
      } = FF;
      const [vF, WF] = (0, HF.useState)(null), [tF, KF] = (0, HF.useState)(null), zF = (0, NF.m)(tF, vF);
      (0, Fj.d)(tF, zF);
      const [, , , CF, , qF, gF, iF] = pF, lF = "scheduled" === iF[0] && (0 === gF.length || jF.shrinkAt < jF.scheduleAt[0]);
      return (0, MF.jsxs)("div", {
        ref: WF,
        className: "BedwarsTopHud",
        style: null === zF ? void 0 : {
          top: zF
        },
        children: [(0, MF.jsxs)("div", {
          ref: KF,
          className: "BedwarsTopStatus",
          children: [(0, MF.jsx)("div", {
            className: "BedwarsTeamStrip",
            children: XF(qF, CF).map((FF => (0, MF.jsx)(vj, {
              team: FF,
              mine: FF[0] === CF,
              flashing: oF.flashes.has(FF[0])
            }, FF[0])))
          }), (0, MF.jsxs)("div", {
            className: "BedwarsPhaseRow",
            children: [gF.length > 0 && !lF && (0, MF.jsx)(Wj, {
              phase: gF[0][0],
              endsAt: jF.scheduleAt[0]
            }), "collapsing" === iF[0] && (0, MF.jsx)(tj, {
              endsAt: 0
            }), lF && (0, MF.jsx)(tj, {
              endsAt: jF.shrinkAt
            })]
          })]
        }), null !== oF.bedLost && (0, MF.jsx)(Hj, {
          myTeam: CF
        }, oF.bedLost), oF.toasts.length > 0 && (0, MF.jsx)("div", {
          className: "BedwarsToasts",
          children: oF.toasts.map((FF => (0, MF.jsx)(Kj, {
            toast: FF
          }, FF.id)))
        })]
      })
    }

    function vj(FF) {
      let {
        team: jF,
        mine: pF,
        flashing: HF
      } = FF;
      const {
        t: oF
      } = (0, iF.C)(), {
        isTouchScreen: vF
      } = (0, PF.p)(["isTouchScreen"]), [WF, tF, KF, CF, gF] = jF, lF = "gone" !== tF;
      return (0, MF.jsxs)("div", {
        className: zF()("BedwarsTeamChip", {
          Mine: pF,
          Out: gF,
          NoBed: !lF && !gF,
          Flash: HF
        }),
        style: bF(WF),
        children: [gF && (0, MF.jsx)(qF.e, {
          name: "xmark",
          className: "BedwarsTeamChipX"
        }), !gF && lF && (0, MF.jsx)("span", {
          className: "BedwarsTeamChipBed",
          children: (0, MF.jsx)(ZF.c, {
            itemName: OF(WF),
            amount: 0
          })
        }), !gF && !lF && (0, MF.jsx)("span", {
          className: "BedwarsTeamChipCount",
          children: KF
        }), !gF && CF > 1 && (0, MF.jsx)("span", {
          className: "BedwarsTeamChipPips",
          children: Array.from({
            length: CF
          }, ((FF, jF) => (0, MF.jsx)("i", {
            className: zF()({
              On: jF < KF
            })
          }, jF)))
        }), pF && !vF && (0, MF.jsx)("span", {
          className: "BedwarsYouTag",
          children: oF(`${DF}you`)
        })]
      })
    }

    function Wj(FF) {
      let {
        phase: jF,
        endsAt: pF
      } = FF;
      const {
        t: HF
      } = (0, iF.C)(), oF = (0, yF.h)(pF), vF = mF(jF);
      return (0, MF.jsxs)("div", {
        className: zF()("BedwarsPhaseChip SmallTextBold", {
          Red: "bedsGone" === jF,
          Pulse: oF <= 10
        }),
        children: [null !== vF && (0, MF.jsx)("span", {
          className: "BedwarsPhaseItem",
          children: (0, MF.jsx)(ZF.c, {
            itemName: vF,
            amount: 0
          })
        }), null === vF && (0, MF.jsx)(qF.e, {
          name: "shield-halved",
          className: "BedwarsPhaseIcon"
        }), (0, MF.jsx)("span", {
          children: QF(HF, jF)
        }), (0, MF.jsx)("b", {
          children: (0, yF.c)(oF)
        })]
      })
    }

    function tj(FF) {
      let {
        endsAt: jF
      } = FF;
      const {
        t: pF
      } = (0, iF.C)(), HF = (0, yF.h)(jF);
      return (0, MF.jsxs)("div", {
        className: zF()("BedwarsPhaseChip Red SmallTextBold", {
          Pulse: 0 !== jF && HF <= 10
        }),
        children: [(0, MF.jsx)(qF.e, {
          name: "triangle-exclamation",
          className: "BedwarsPhaseIcon"
        }), (0, MF.jsx)("span", {
          children: pF(0 === jF ? `${DF}arenaCollapsing` : `${DF}arenaCollapse`)
        }), 0 !== jF && (0, MF.jsx)("b", {
          children: (0, yF.c)(HF)
        })]
      })
    }

    function Kj(FF) {
      let {
        toast: jF
      } = FF;
      const {
        accent: pF,
        iconItem: HF,
        title: oF,
        sub: vF
      } = jF, WF = "team" in pF ? pF.team : null;
      return (0, MF.jsxs)("div", {
        className: zF()("BedwarsToast SmallTextBold", "tone" in pF ? pF.tone : "Team"),
        style: null === WF ? void 0 : bF(WF),
        children: [null !== HF && (0, MF.jsx)("span", {
          className: "BedwarsToastItem",
          children: (0, MF.jsx)(ZF.c, {
            itemName: HF,
            amount: 0
          })
        }), null === HF && (0, MF.jsx)(qF.e, {
          name: "arrow-up",
          className: "BedwarsToastIcon"
        }), (0, MF.jsx)("span", {
          className: "BedwarsToastTitle",
          children: oF
        }), "" !== vF && (0, MF.jsx)("span", {
          className: "BedwarsToastSub",
          children: vF
        })]
      })
    }
    var zj = pF(344),
      Cj = pF(3549),
      qj = pF(38984),
      gj = pF(41718);
    const ij = "BedwarsWalletAboveBars";
    let lj = 1;

    function sj() {
      const FF = (0, Cj.h)("currencyAmounts");
      return FF ? (0, MF.jsx)(qj.h, {
        placement: "statBars",
        children: (0, MF.jsx)(Zj, {
          currencies: FF
        })
      }) : null
    }

    function Zj(FF) {
      let {
        currencies: jF
      } = FF;
      const [pF, oF] = (0, HF.useState)(null), [vF, WF] = (0, HF.useState)(null), tF = function(FF, jF) {
        const [pF, oF] = (0, HF.useState)(!1);
        return (0, HF.useLayoutEffect)((() => {
          const pF = null === FF || void 0 === FF ? void 0 : FF.closest(".BottomScreenStatBarList");
          if (!FF || !jF || !pF) return;
          const HF = () => {
            const HF = pF.getBoundingClientRect(),
              vF = pF.querySelector(".BottomScreenStatBarWrapper"),
              WF = HF.left + jF.getBoundingClientRect().width,
              tF = vF ? vF.getBoundingClientRect().left - 8 : HF.right;
            oF(tF - WF < FF.scrollWidth)
          };
          HF();
          const vF = new ResizeObserver(HF);
          vF.observe(pF), vF.observe(FF), vF.observe(jF);
          const WF = new MutationObserver(HF);
          return WF.observe(pF, {
            childList: !0
          }), () => {
            vF.disconnect(), WF.disconnect()
          }
        }), [FF, jF]), (0, HF.useEffect)((() => (document.body.classList.toggle(ij, pF), () => {
          document.body.classList.remove(ij)
        })), [pF]), pF
      }(pF, vF), KF = function(FF) {
        var jF, pF;
        const {
          openEverythingMenuName: oF
        } = (0, PF.p)(["openEverythingMenuName"]), vF = oF === zj.q.SHOP, [WF, tF] = (0, HF.useState)([]), KF = (0, HF.useRef)({}), zF = (0, HF.useRef)({}), CF = (0, HF.useRef)(0);
        (0, HF.useEffect)((() => {
          let jF = !1;
          for (const WF of hF) {
            var pF, HF;
            const tF = null !== (pF = null === (HF = FF[WF]) || void 0 === HF ? void 0 : HF.amount) && void 0 !== pF ? pF : 0,
              CF = KF.current[WF];
            var oF;
            if (KF.current[WF] = tF, void 0 !== CF && tF > CF && !vF) zF.current[WF] = (null !== (oF = zF.current[WF]) && void 0 !== oF ? oF : 0) + tF - CF, jF = !0
          }
          jF && (window.clearTimeout(CF.current), CF.current = window.setTimeout((() => {
            const FF = performance.now(),
              jF = hF.flatMap((jF => {
                var pF;
                const HF = null !== (pF = zF.current[jF]) && void 0 !== pF ? pF : 0;
                return HF > 0 ? [{
                  id: lj++,
                  currency: jF,
                  amount: HF,
                  until: FF + 1200
                }] : []
              }));
            zF.current = {}, tF((pF => [...pF.filter((jF => {
              let {
                until: pF
              } = jF;
              return pF > FF
            })), ...jF]))
          }), 600))
        }), [FF, vF]), (0, HF.useEffect)((() => () => {
          window.clearTimeout(CF.current)
        }), []);
        const qF = performance.now(),
          gF = WF.filter((FF => {
            let {
              until: jF
            } = FF;
            return jF > qF
          }));
        return (0, gj.e)(null !== (jF = null === (pF = gF[0]) || void 0 === pF ? void 0 : pF.until) && void 0 !== jF ? jF : 0), gF
      }(jF);
      return (0, MF.jsxs)(MF.Fragment, {
        children: [(0, MF.jsx)("span", {
          ref: WF,
          className: "BedwarsWalletReach"
        }), (0, MF.jsx)("div", {
          ref: oF,
          className: zF()("BedwarsWallet", {
            AboveBars: tF
          }),
          children: hF.map((FF => {
            var pF, HF;
            const oF = null !== (pF = null === (HF = jF[FF]) || void 0 === HF ? void 0 : HF.amount) && void 0 !== pF ? pF : 0;
            return (0, MF.jsxs)("div", {
              className: zF()("BedwarsWalletChip", {
                Zero: 0 === oF
              }),
              children: [(0, MF.jsx)("span", {
                className: "BedwarsWalletIcon",
                children: (0, MF.jsx)(ZF.c, {
                  itemName: FF,
                  amount: 0
                })
              }), (0, MF.jsx)("span", {
                className: "BedwarsWalletAmount SmallTextBold",
                children: oF
              }), KF.filter((jF => jF.currency === FF)).map((FF => (0, MF.jsx)("span", {
                className: "BedwarsWalletFloater SmallTextBold",
                children: `+${FF.amount}`
              }, FF.id)))]
            }, FF)
          }))
        })]
      })
    }
    let yj = 1;

    function Jj(FF) {
      var jF, pF;
      const {
        t: oF
      } = (0, iF.C)(), vF = (0, sF.l)(), WF = (0, sF.i)(), {
        isTouchScreen: tF
      } = (0, PF.p)(["isTouchScreen"]), [KF, zF] = (0, HF.useState)([]), [CF, qF] = (0, HF.useState)(new Map), [gF, lF] = (0, HF.useState)(null), [ZF, yF] = (0, HF.useState)(null), JF = (0, HF.useRef)(null);
      JF.current ??= Rj(FF.get("hud"));
      const hF = FF => {
          const jF = performance.now();
          zF((pF => {
            const HF = pF.filter((FF => {
              let {
                until: pF
              } = FF;
              return pF > jF
            }));
            return [{
              ...FF,
              id: yj++,
              until: jF + 3e3
            }, ...HF]
          }))
        },
        bF = FF => {
          qF((jF => new Map(jF).set(FF, performance.now() + 1600)))
        };
      (0, rF.h)(UF("bedDestroyed"), (FF => {
        if (!FF) return;
        const [, jF, pF, , HF, , WF] = FF.wire;
        WF ? lF({
          until: performance.now() + 2500,
          value: FF.seq
        }) : (bF(jF), "phase" !== pF && hF({
          accent: {
            team: jF
          },
          iconItem: OF(jF),
          title: oF(`${DF}bedDestroyed`, {
            team: YF(oF, jF)
          }),
          sub: "" === HF ? "" : oF(`${DF}byPlayer`, {
            name: vF(HF)
          })
        }))
      })), (0, rF.h)(UF("teamEliminated"), (jF => {
        var pF;
        const HF = null === (pF = FF.get("hud").wire) || void 0 === pF ? void 0 : pF[3];
        if (!jF || jF.wire[1] === HF) return;
        const vF = jF.wire[1];
        bF(vF), hF({
          accent: {
            team: vF
          },
          iconItem: OF(vF),
          title: oF(`${DF}teamEliminated`, {
            team: YF(oF, vF)
          }),
          sub: ""
        })
      })), (0, rF.h)(UF("finalKills"), (FF => {
        const jF = FF.at(-1);
        jF && jF.wire[1] === WF && yF({
          until: performance.now() + 1800,
          value: {
            id: jF.seq,
            victimName: vF(jF.wire[5])
          }
        })
      })), (0, rF.h)(UF("upgrade"), (FF => {
        if (!FF) return;
        const [, jF, pF, HF, tF] = FF.wire;
        if (jF === WF) return;
        const KF = function(FF, jF, pF) {
          return IF.has(jF) ? FF(`${DF}upgrade_${jF}`, {
            level: (0, RF.O)(pF)
          }) : FF("alarm" === jF && pF >= 2 ? `${DF}upgrade_recallAlarm` : `${DF}upgrade_${jF}`)
        }(oF, HF, tF);
        hF({
          accent: {
            tone: "Cyan"
          },
          iconItem: null,
          title: "" === jF ? oF(`${DF}upgradeFree`, {
            upgrade: KF
          }) : oF(`${DF}upgradeBought`, {
            name: vF(pF),
            upgrade: KF
          }),
          sub: ""
        })
      })), (0, rF.h)(UF("hud"), (FF => {
        var jF;
        const pF = Rj(FF),
          HF = performance.now();
        if ("match" === (null === (jF = FF.wire) || void 0 === jF ? void 0 : jF[0]))
          for (const [WF, tF] of null !== (vF = JF.current) && void 0 !== vF ? vF : []) {
            var vF;
            !pF.has(WF) && tF <= HF + 2e3 && hF({
              accent: {
                tone: "bedsGone" === WF ? "Red" : "Cyan"
              },
              iconItem: mF(WF),
              title: QF(oF, WF),
              sub: oF(`${DF}phaseReached_${WF}`)
            })
          }
        JF.current = pF
      }));
      const XF = performance.now(),
        MF = KF.filter((FF => {
          let {
            until: jF
          } = FF;
          return jF > XF
        })).slice(0, tF ? 2 : 3),
        TF = new Map([...CF].filter((FF => {
          let [, jF] = FF;
          return jF > XF
        }))),
        LF = [...MF.map((FF => {
          let {
            until: jF
          } = FF;
          return jF
        })), ...TF.values(), null !== (jF = null === gF || void 0 === gF ? void 0 : gF.until) && void 0 !== jF ? jF : 0, null !== (pF = null === ZF || void 0 === ZF ? void 0 : ZF.until) && void 0 !== pF ? pF : 0].filter((FF => FF > XF));
      return (0, gj.e)(LF.length > 0 ? Math.min(...LF) : 0), {
        toasts: MF,
        flashes: TF,
        bedLost: gF && gF.until > XF ? gF.value : null,
        stamp: ZF && ZF.until > XF ? ZF.value : null
      }
    }

    function Rj(FF) {
      var jF, pF;
      return new Map((null !== (jF = null === (pF = FF.wire) || void 0 === pF ? void 0 : pF[6]) && void 0 !== jF ? jF : []).map(((jF, pF) => {
        let [HF] = jF;
        return [HF, FF.scheduleAt[pF]]
      })))
    }

    function Dj(FF, jF, pF, HF) {
      const oF = null === jF.victim.id ? function(FF) {
        const jF = /^_?(\w+) Bed$/.exec(FF);
        return jF ? (0, RF.N)(jF[1]) : null
      }(jF.withItem) : null;
      if (null !== oF) {
        var vF;
        return {
          tag: null,
          className: oF === (null === (vF = FF.get("hud").wire) || void 0 === vF ? void 0 : vF[3]) ? "BedwarsBedRow BedwarsMine" : "BedwarsBedRow",
          victimName: HF(`${DF}bedRow`, {
            team: YF(HF, oF)
          })
        }
      }
      const WF = jF.killer.id !== jF.victim.id && FF.get("leaderboard").some((FF => {
        let [pF] = FF;
        return pF === jF.killer.id
      }));
      return FF.get("finalKills").some((FF => {
        let {
          at: HF,
          wire: oF
        } = FF;
        return oF[4] === jF.victim.id && (!WF || oF[1] === jF.killer.id) && Math.abs(HF - pF) < 1e3
      })) ? {
        tag: HF(`${DF}finalTag`),
        className: null,
        victimName: null
      } : null
    }

    function hj(FF) {
      let {
        store: jF
      } = FF;
      const pF = (0, JF.i)(jF, "hud"),
        oF = (0, sF.j)(),
        vF = Jj(jF),
        {
          t: WF
        } = (0, iF.C)();
      ! function(FF, jF) {
        (0, HF.useEffect)((() => (0, kF.s)({
          mark: (pF, HF) => Dj(FF, pF, HF, jF)
        })), [FF, jF]), (0, rF.h)(UF("finalKills"), kF.p)
      }(jF, WF);
      const tF = pF.wire;
      if (!tF || "match" !== tF[0] || oF) return null;
      const KF = tF[4];
      return (0, MF.jsxs)("div", {
        className: "BedwarsHud",
        children: [(0, MF.jsx)(oj, {
          hud: pF,
          wire: tF,
          moments: vF
        }), !KF && (0, MF.jsxs)(MF.Fragment, {
          children: [(0, MF.jsx)(sj, {}), (0, MF.jsx)(pj, {
            moments: vF
          })]
        })]
      })
    }
    var bj = pF(41726),
      Oj = pF(36211),
      Yj = pF(41728),
      Xj = pF(41746);
    const Qj = {
      void: `${TF}diedVoid`,
      fall: `${TF}diedFall`,
      mob: `${TF}diedMob`,
      other: "respawnPage:youDied"
    };

    function mj(FF) {
      var jF;
      let {
        store: pF,
        state: HF
      } = FF;
      const {
        t: oF
      } = (0, iF.C)(), vF = (0, sF.l)(), WF = (0, Xj.d)((0, JF.i)(pF, "death"), HF.alive), tF = (0, JF.i)(pF, "hud").wire, KF = xF(pF);
      (0, Oj.d)(HF.showing);
      const [, CF = "other", qF = "", gF = "", lF = "", yF = "", RF = []] = null !== WF && void 0 !== WF ? WF : [], DF = "player" === CF && "" !== qF, hF = null === tF || void 0 === tF || null === (jF = tF[5].find((FF => {
        let [jF] = FF;
        return jF === tF[3]
      }))) || void 0 === jF ? void 0 : jF[1], OF = DF && (0, MF.jsxs)(MF.Fragment, {
        children: [yF && (0, MF.jsxs)(MF.Fragment, {
          children: [(0, MF.jsx)("span", {
            className: "BedwarsDeathItem",
            children: (0, MF.jsx)(ZF.c, {
              itemName: yF,
              amount: 0
            })
          }), (0, MF.jsx)("span", {
            children: yF
          }), (0, MF.jsx)("span", {
            children: "\xb7"
          })]
        }), (0, MF.jsx)(aF, {
          team: lF
        }), (0, MF.jsx)("span", {
          children: YF(oF, lF)
        })]
      }), XF = !DF && "" !== gF && oF(`${TF}lastHitBy`, {
        name: vF(gF)
      });
      return (0, MF.jsxs)("div", {
        className: "BedwarsDeathCard MatchDeathCard",
        style: DF ? bF(lF) : void 0,
        children: [KF && (0, MF.jsx)("div", {
          className: "BedwarsDeathResult",
          children: (0, MF.jsx)(fF, {
            result: KF
          })
        }), (0, MF.jsx)(Yj.d, {
          killerId: DF ? qF : null,
          eyebrow: DF && oF(`${TF}killedBy`),
          title: DF ? vF(gF) : oF(Qj["player" === CF ? "other" : CF]),
          detail: OF || XF,
          state: HF
        }), (0, MF.jsxs)("div", {
          className: "BedwarsDeathLife",
          children: [tF && hF && (0, MF.jsxs)("span", {
            className: zF()("BedwarsDeathChip SmallTextBold", "gone" === hF ? "Bad" : "Good"),
            children: [(0, MF.jsx)(aF, {
              team: tF[3],
              gone: "gone" === hF
            }), oF("gone" === hF ? `${TF}bedGoneLastLife` : `${TF}bedSafe`)]
          }), WF && RF.map((FF => (0, MF.jsx)(Ij, {
            loss: FF
          }, FF[0]))), WF && 0 === RF.length && (0, MF.jsx)("span", {
            className: "BedwarsDeathChip SmallTextBold Dim",
            children: oF(`${TF}nothingLost`)
          })]
        }), (0, MF.jsx)("div", {
          className: "BedwarsDeathStatus FullyFancyText",
          children: HF.status
        })]
      })
    }

    function Ij(FF) {
      let {
        loss: [jF, pF, HF]
      } = FF;
      const {
        t: oF
      } = (0, iF.C)();
      return (0, MF.jsxs)("span", {
        className: "BedwarsDeathChip SmallTextBold",
        children: ["" !== HF && (0, MF.jsx)("span", {
          className: "BedwarsDeathItem",
          children: (0, MF.jsx)(ZF.c, {
            itemName: `${HF} ${jF}`,
            amount: 0
          })
        }), oF(`${TF}tool_${jF}`), ": ", (0, MF.jsx)("s", {
          children: pF
        }), "" !== HF && ` \u2192 ${HF}`]
      })
    }

    function Mj(FF) {
      var jF;
      let {
        store: pF,
        actions: HF,
        showing: oF
      } = FF;
      const {
        t: vF
      } = (0, iF.C)(), WF = (0, JF.i)(pF, "hud").wire, tF = (0, JF.i)(pF, "eliminations"), KF = (0, JF.i)(pF, "leaderboard"), zF = xF(pF), CF = (0, sF.i)(), gF = null !== WF && (null !== zF || "match" === WF[0] && WF[4]) && "" !== WF[3];
      if ((0, Oj.d)(oF && gF), !WF || !gF) return (0, MF.jsx)(MF.Fragment, {
        children: HF
      });
      const lF = WF[3],
        ZF = null === (jF = tF.find((FF => FF.wire[1] === lF))) || void 0 === jF ? void 0 : jF.wire,
        yF = KF.find((FF => FF[0] === CF));
      return (0, MF.jsxs)("div", {
        className: "BedwarsEliminated",
        children: [(0, MF.jsxs)("div", {
          className: "BedwarsEliminatedCard",
          children: [zF && (0, MF.jsx)(fF, {
            result: zF
          }), !zF && (0, MF.jsxs)(MF.Fragment, {
            children: [(0, MF.jsxs)("div", {
              className: "BedwarsEliminatedTitle FullyFancyText",
              children: [(0, MF.jsx)(qF.e, {
                name: "skull"
              }), vF(`${TF}eliminated`)]
            }), (0, MF.jsxs)("div", {
              className: "BedwarsEliminatedPlace FullyFancyText",
              children: [ZF && (0, MF.jsxs)(MF.Fragment, {
                children: ["#", ZF[2], " ", (0, MF.jsx)("span", {
                  children: vF(`${TF}ofTeams`, {
                    teams: String(ZF[3])
                  })
                })]
              }), !ZF && (0, MF.jsx)("span", {
                children: vF(`${TF}teamPlaysOn`)
              })]
            })]
          }), yF && (0, MF.jsxs)("div", {
            className: "BedwarsEliminatedStats",
            children: [(0, MF.jsx)(sF.g, {
              value: String(yF[4]),
              label: vF(`${TF}finalKills`)
            }), (0, MF.jsx)(sF.g, {
              value: String(yF[5]),
              label: vF(`${TF}bedsBroken`)
            }), (0, MF.jsx)(sF.g, {
              value: String(yF[3]),
              label: vF(`${TF}kills`)
            })]
          })]
        }), (0, MF.jsx)("div", {
          className: "BedwarsEliminatedActions",
          children: HF
        })]
      })
    }
    var Tj = pF(2420),
      Lj = pF(36173),
      xj = pF(38989),
      fj = pF(38996),
      aj = pF(1665),
      Vj = pF(36028),
      Ej = pF(5687),
      dj = pF(41737);

    function nj(FF) {
      var jF;
      let {
        store: pF
      } = FF;
      const oF = (0, JF.i)(pF, "roundEnd"),
        [vF, , , WF = ""] = null !== (jF = (0, JF.i)(pF, "hud").wire) && void 0 !== jF ? jF : [],
        tF = (0, CF.h)("localPlayerAlive"),
        KF = (0, yF.h)(oF.lobbyAt),
        zF = (0, sF.j)(),
        [qF, gF] = (0, HF.useState)(0),
        {
          isUiHidden: iF
        } = (0, PF.p)(["isUiHidden"]),
        lF = !1 === (0, xj.j)(),
        ZF = "roundEnd" === oF.wire[0] && "ended" === vF && tF && KF > 0 && !zF && qF !== oF.lobbyAt && !iF && lF;
      return (0, Oj.h)(ZF), (0, MF.jsx)(Vj.b, {
        showing: ZF,
        globallyUniqueKey: "BedwarsResults",
        children: "roundEnd" === oF.wire[0] && (0, MF.jsx)(Bj, {
          wire: oF.wire,
          myTeam: WF,
          secondsLeft: KF,
          close: () => {
            gF(oF.lobbyAt)
          }
        })
      })
    }

    function Bj(FF) {
      let {
        wire: jF,
        myTeam: pF,
        secondsLeft: oF,
        close: vF
      } = FF;
      const {
        t: WF
      } = (0, iF.C)(), tF = (0, fj.c)(), KF = (0, Lj.l)(), [CF] = (0, HF.useState)((() => performance.now())), gF = (0, Oj.f)(CF), [, lF, , ZF, yF, JF, RF, DF, hF, OF] = jF;
      return (0, MF.jsx)(Ej.b, {
        close: vF,
        togglePointerLock: !1,
        closeOnPressBackground: !1,
        className: "BedwarsResultsScreen MatchResultsScreen",
        children: (0, MF.jsxs)("section", {
          className: zF()("BedwarsResults", "win" === lF ? "Won" : "Lost"),
          role: "dialog",
          "aria-modal": "true",
          "aria-labelledby": "bedwarsResultsTitle",
          children: [(0, MF.jsxs)("header", {
            id: "bedwarsResultsTitle",
            className: "BedwarsResultsTop",
            children: [(0, MF.jsx)(sF.f, {
              children: LF(WF, jF)
            }), "spectated" !== lF && "" !== ZF && (0, MF.jsx)("div", {
              className: "BedwarsResultsWhy SmallTextBold",
              style: bF(ZF),
              children: WF(`${TF}teamWins`, {
                team: YF(WF, ZF)
              })
            })]
          }), (0, MF.jsxs)("div", {
            className: "BedwarsResultsMid",
            children: [JF && (0, MF.jsx)(Aj, {
              mvp: JF
            }), "spectated" !== lF && (0, MF.jsxs)("div", {
              className: "BedwarsResultsYou",
              children: [(0, MF.jsx)(sF.g, {
                value: String(DF),
                label: WF(`${TF}finalKills`)
              }), (0, MF.jsx)(sF.g, {
                value: String(hF),
                label: WF(`${TF}bedsBroken`)
              }), (0, MF.jsx)(sF.g, {
                value: String(RF),
                label: WF(`${TF}kills`)
              })]
            }), yF.length > 0 && (0, MF.jsx)("ol", {
              className: "BedwarsResultsPlaces",
              children: yF.map((FF => (0, MF.jsx)(Uj, {
                entry: FF,
                mine: FF[0] === pF && "spectated" !== lF
              }, FF[0])))
            })]
          }), (0, MF.jsxs)("div", {
            className: "BedwarsResultsActions",
            children: [(0, MF.jsxs)(aj.H, {
              onClick: Tj.f,
              disabled: !gF,
              touchPressOn: "pointerup",
              children: [(0, MF.jsx)(qF.e, {
                name: "door-open"
              }), " ", WF(`${TF}leave`)]
            }), (0, MF.jsx)(aj.f, {
              onClick: vF,
              disabled: !gF,
              touchPressOn: "pointerup",
              children: WF("sessionBasedGame:stayInLobby")
            }), (0, MF.jsxs)(aj.l, {
              className: "BedwarsResultsPlayAgain",
              onClick: tF,
              disabled: !gF,
              padDefaultFocus: !0,
              touchPressOn: "pointerup",
              children: [(0, MF.jsx)(dj.c, {
                secondsLeft: oF,
                totalSeconds: Math.round(OF / 1e3),
                done: !1
              }), WF("respawnPage:playAgain")]
            })]
          }), null !== KF && (0, MF.jsx)(Lj.k, {
            offer: KF
          })]
        })
      })
    }

    function Aj(FF) {
      let {
        mvp: [jF, pF, HF, , , oF, vF]
      } = FF;
      const {
        t: WF
      } = (0, iF.C)(), tF = (0, sF.l)();
      return (0, MF.jsxs)("div", {
        className: "BedwarsResultsMvp",
        style: bF(HF),
        children: [(0, MF.jsx)("span", {
          className: "BedwarsResultsCrown",
          children: (0, MF.jsx)(qF.e, {
            name: "crown"
          })
        }), (0, MF.jsx)("div", {
          className: "BedwarsResultsMvpHead",
          children: (0, MF.jsx)(sF.b, {
            playerId: jF
          })
        }), (0, MF.jsx)("div", {
          className: "BedwarsResultsMvpLabel SmallTextBold",
          children: WF(`${TF}mvp`)
        }), (0, MF.jsx)("div", {
          className: "BedwarsResultsMvpName SmallTextBold",
          children: tF(pF)
        }), (0, MF.jsx)("div", {
          className: "BedwarsResultsMvpStats SmallTextBold",
          children: WF(`${TF}mvpStats`, {
            finalKills: String(oF),
            beds: String(vF)
          })
        })]
      })
    }

    function Uj(FF) {
      let {
        entry: [jF, pF],
        mine: HF
      } = FF;
      const {
        t: oF
      } = (0, iF.C)();
      return (0, MF.jsxs)("li", {
        className: zF()("BedwarsResultsPlace SmallTextBold", {
          Mine: HF
        }),
        style: bF(jF),
        children: [(0, MF.jsxs)("span", {
          className: "BedwarsResultsPlaceNumber",
          children: ["#", pF]
        }), (0, MF.jsx)(aF, {
          team: jF
        }), (0, MF.jsx)("span", {
          className: "BedwarsResultsPlaceTeam",
          children: YF(oF, jF)
        })]
      })
    }

    function ej(FF) {
      var jF, pF;
      let {
        store: oF
      } = FF;
      const WF = "lobby" !== (null !== (jF = null === (pF = (0, JF.i)(oF, "hud").wire) || void 0 === pF ? void 0 : pF[0]) && void 0 !== jF ? jF : "lobby");
      return (0, bj.b)(WF), (0, HF.useEffect)((() => {
        const FF = (0, vF.N)((FF => (0, MF.jsx)(mj, {
            store: oF,
            state: FF
          }))),
          jF = (0, vF.F)(((FF, jF) => (0, MF.jsx)(Mj, {
            store: oF,
            actions: FF,
            showing: jF
          })));
        return () => {
          FF(), jF()
        }
      }), [oF]), (0, MF.jsx)(nj, {
        store: oF
      })
    }

    function Gj(FF) {
      return (0, MF.jsxs)(MF.Fragment, {
        children: [(0, MF.jsx)(hj, {
          ...FF
        }), (0, MF.jsx)(ej, {
          ...FF
        }), (0, MF.jsx)(cF, {
          ...FF
        })]
      })
    }
    const Sj = "BedwarsUi",
      wj = function(FF, jF, pF) {
        let KF;
        const zF = new eF;
        let CF = null,
          qF = null;
        return {
          plugins: {
            placeAgainstBeds: (0, WF.d)()
          },
          onCreate: FF => {
            KF = FF, document.body.classList.add(Sj), qF = (0, tF.d)(KF), CF = (0, vF.P)((0, HF.createElement)(Gj, {
              store: zF,
              votes: qF
            }), {
              content: (0, HF.createElement)(VF, {
                store: zF,
                variation: pF
              })
            })
          },
          onClose: () => {
            var FF, jF;
            document.body.classList.remove(Sj), null === (FF = CF) || void 0 === FF || FF(), CF = null, null === (jF = qF) || void 0 === jF || jF.dispose(), qF = null
          },
          onReceivedMessageFromServer: (FF, jF) => {
            if (zF.Qq(FF, jF), FF === oF) {
              var pF;
              const FF = zF.get("lobby").wire;
              null === (pF = qF) || void 0 === pF || pF.onCards("lobby" === FF[0] ? FF[7] : [])
            }
          },
          onPlayerAltAction: (FF, jF, pF, HF, oF, vF) => {
            ((FF, jF) => {
              if (!jF || "Mesh" !== KF.getEntityType(jF)) return;
              const pF = KF.getEntityName(jF);
              "Upgrades" === pF ? KF.openShop(FF, !1, "Upgrades") : "Items" === pF && KF.openShop(FF, !1, "Recommended")
            })(FF, vF)
          }
        }
      }
  },
  40351: (FF, jF, pF) => {
    pF.d(jF, {
      d: () => tF
    });
    var HF = pF(362),
      oF = pF(39274),
      vF = pF(5639);
    const WF = ["Leaf Bed", "_Leaf Bed Head", ...HF.Uc.flatMap((FF => [`${FF} Bed`, `_${FF} Bed Head`, `${FF} Strongbed`, `_${FF} Strongbed Head`]))];

    function tF() {
      let FF;
      return {
        onCreate(jF) {
          FF = jF
        },
        altVetoBlocks: WF,
        onPlayerAttemptAltAction(jF, pF, HF, WF, tF, KF) {
          var zF;
          if ((0, oF.c)(FF.getMetaInfo(tF).rootName) && !FF.isEntityInteractable(KF) && (0, vF.h)(null === (zF = FF.cHF(jF)) || void 0 === zF ? void 0 : zF.typeObj.type)) return "preventAction"
        }
      }
    }
  },
  41714: (FF, jF, pF) => {
    pF.d(jF, {
      c: () => tF
    });
    var HF = pF(1233),
      oF = pF.n(HF),
      vF = pF(38984),
      WF = pF(1429);

    function tF(FF) {
      let {
        place: jF,
        hidden: pF = !1,
        children: HF
      } = FF;
      return "OverHotbar" !== jF ? (0, WF.jsx)("div", {
        className: oF()("ClientGameCentreSlot", jF, {
          Hidden: pF
        }),
        children: HF
      }) : (0, WF.jsx)(vF.h, {
        children: (0, WF.jsx)("div", {
          className: "ClientGameOverHotbar",
          children: (0, WF.jsx)("div", {
            className: "ClientGameCentreSlot OverHotbar",
            children: HF
          })
        })
      })
    }
  },
  41703: (FF, jF, pF) => {
    pF.d(jF, {
      d: () => tF
    });
    var HF = pF(38984),
      oF = pF(2259),
      vF = pF(41688),
      WF = pF(1429);

    function tF(FF) {
      let {
        status: jF,
        cards: pF
      } = FF;
      const tF = (0, oF.h)("localPlayerAlive");
      return (0, vF.j)() ? null : (0, WF.jsxs)(WF.Fragment, {
        children: [jF, tF && pF && (0, WF.jsx)(HF.h, {
          children: pF
        })]
      })
    }
  },
  41706: (FF, jF, pF) => {
    pF.d(jF, {
      d: () => sF,
      e: () => yF,
      i: () => iF,
      k: () => ZF
    });
    var HF = pF(51),
      oF = pF(1233),
      vF = pF.n(oF),
      WF = pF(1550),
      tF = pF(36217),
      KF = pF(39019),
      zF = pF(20),
      CF = pF(1314),
      qF = pF(1429);
    const gF = 10;

    function iF(FF) {
      let {
        waiting: jF,
        startsAt: pF,
        children: oF
      } = FF;
      const [vF, WF] = (0, HF.useState)(null), [KF, zF] = (0, HF.useState)(null), CF = (0, tF.m)(vF, KF);
      return (0, qF.jsx)("div", {
        ref: zF,
        className: "LobbyStatusContainer",
        style: null === CF ? void 0 : {
          top: CF
        },
        children: (0, qF.jsxs)("div", {
          ref: WF,
          className: "LobbyStatus",
          children: [(0, qF.jsx)(lF, {
            waiting: jF,
            startsAt: pF
          }), void 0 !== oF && (0, qF.jsx)("div", {
            className: "LobbyStatusRow",
            children: oF
          })]
        })
      })
    }

    function lF(FF) {
      let {
        waiting: jF,
        startsAt: pF
      } = FF;
      const {
        t: HF
      } = (0, CF.C)(), oF = (0, KF.h)(jF ? 0 : pF);
      return (0, qF.jsxs)("div", {
        className: "LobbyCountdown",
        children: [jF && (0, qF.jsx)("span", {
          className: "LobbyCountdownLabel",
          children: HF("clientGameLobby:waiting")
        }), !jF && (0, qF.jsxs)(qF.Fragment, {
          children: [(0, qF.jsx)("span", {
            className: "LobbyCountdownLabel",
            children: HF("clientGameLobby:startingIn")
          }), (0, qF.jsx)("span", {
            className: vF()("LobbyCountdownTime", {
              Soon: oF < gF
            }),
            children: (0, KF.c)(oF)
          })]
        })]
      })
    }

    function sF(FF) {
      let {
        count: jF,
        cap: pF,
        mine: HF,
        style: oF,
        label: WF,
        className: tF,
        title: KF
      } = FF;
      const {
        t: zF
      } = (0, CF.C)();
      return (0, qF.jsxs)("span", {
        className: vF()("LobbyPad", tF, {
          Mine: HF,
          Full: jF >= pF
        }),
        style: oF,
        title: KF,
        children: [WF, (0, qF.jsx)("span", {
          className: "LobbyPadCount",
          children: zF("clientGameLobby:teamCount", {
            count: jF,
            cap: pF
          })
        })]
      })
    }

    function ZF(FF) {
      let {
        onPad: jF
      } = FF;
      const {
        t: pF
      } = (0, CF.C)(), {
        isTouchScreen: HF
      } = (0, zF.p)(["isTouchScreen"]);
      return (0, qF.jsx)("span", {
        className: "LobbyTeamHint",
        children: pF(HF ? "clientGameLobby:teamHintTouch" : jF ? "clientGameLobby:teamHintSwitch" : "clientGameLobby:teamHintPick")
      })
    }

    function yF(FF) {
      let {
        count: jF,
        max: pF
      } = FF;
      const {
        t: HF
      } = (0, CF.C)();
      return (0, qF.jsxs)("span", {
        className: "LobbyPlayers",
        children: [(0, qF.jsx)(WF.e, {
          name: "user-group"
        }), HF("clientGameLobby:players", {
          count: jF,
          max: pF
        })]
      })
    }
  },
  41681: (FF, jF, pF) => {
    pF.d(jF, {
      b: () => WF,
      d: () => KF
    });
    var HF = pF(41684),
      oF = pF(23),
      vF = pF(40921);
    const WF = "clientGame:mapVote";
    class tF {
      constructor(FF, jF) {
        let pF = arguments.length > 2 && void 0 !== arguments[2] ? arguments[2] : new vF.e;
        this.Hq = FF, this.sendCommand = jF, this.pacer = pF, this.view = {
          hidden: !1,
          pending: null
        }, this.unsent = !1, this.cardsKey = "", this.pendingTimer = null, this.unsubscribePacer = void 0, this.vote = FF => {
          this.unsent = !0, this.set({
            ...this.view,
            pending: FF
          }), this.flush()
        }, this.setHidden = FF => {
          this.set({
            ...this.view,
            hidden: FF
          })
        }, this.flush = () => {
          const FF = this.view.pending;
          this.unsent && null !== FF && this.pacer.tryStart() && (this.unsent = !1, this.sendCommand(`${HF.d} ${FF}`), this.clearPendingTimer(), this.pendingTimer = setTimeout((() => {
            this.pendingTimer = null, this.unsent || this.view.pending !== FF || this.set({
              ...this.view,
              pending: null
            })
          }), 5e3))
        }, this.unsubscribePacer = pF.subscribe(this.flush)
      }
      getView() {
        return this.view
      }
      onCards(FF) {
        const jF = FF.map((FF => FF[0])).join("\n");
        if (jF !== this.cardsKey) return this.cardsKey = jF, this.unsent = !1, void this.set({
          hidden: !1,
          pending: null
        });
        const pF = this.view.pending;
        if (null === pF) return;
        const HF = FF.find((FF => FF[0] === pF));
        (!HF || HF[6] && !this.unsent) && (this.unsent = !1, this.set({
          ...this.view,
          pending: null
        }))
      }
      dispose() {
        this.unsubscribePacer(), this.pacer.dispose(), this.clearPendingTimer()
      }
      clearPendingTimer() {
        null !== this.pendingTimer && (clearTimeout(this.pendingTimer), this.pendingTimer = null)
      }
      set(FF) {
        this.view = FF, this.Hq(FF)
      }
    }

    function KF(FF) {
      return new tF((FF => {
        oF.l.Hq(WF, FF, !0)
      }), (jF => {
        FF.sendCommand(jF)
      }))
    }
  },
  41709: (FF, jF, pF) => {
    pF.d(jF, {
      b: () => IF
    });
    var HF = pF(51),
      oF = pF(1233),
      vF = pF.n(oF),
      WF = pF(3262),
      tF = pF(41684),
      KF = pF(3143),
      zF = pF(1550),
      CF = pF(3162),
      qF = pF(2301),
      gF = pF(3160),
      iF = pF(1665),
      lF = pF(6171),
      sF = pF(3447),
      ZF = pF(2269),
      yF = pF(5701),
      JF = pF(3848),
      RF = pF(1659),
      DF = pF(20),
      hF = pF(2259),
      bF = pF(1314),
      OF = pF(1688),
      YF = pF(41681),
      XF = pF(1429);
    const QF = "MapVoteStripOpen",
      mF = 8;

    function IF(FF) {
      var jF, pF, oF, lF, sF;
      let {
        maps: hF,
        myVoteWeight: mF,
        votes: IF,
        imageDir: TF,
        mutationLabel: LF,
        className: xF
      } = FF;
      const {
        t: fF
      } = (0, bF.C)(), aF = (0, KF.usePurchasesAllowed)(), VF = mF > 1, EF = !VF && aF && (0, CF.b)(Date.now()), dF = (0, RF.j)(YF.b, IF.getView()), {
        isTouchScreen: nF,
        openInGameMenuName: BF,
        openEverythingMenuName: AF
      } = (0, DF.p)(["isTouchScreen", "openInGameMenuName", "openEverythingMenuName"]), UF = null !== BF || null !== AF, eF = (0, JF.e)();
      (0, yF.b)(!0, !nF && !dF.hidden && !UF && !eF, "mapVoteStrip", !0), (0, HF.useEffect)((() => {
        if (!dF.hidden && !nF) return document.body.classList.add(QF), () => {
          document.body.classList.remove(QF)
        }
      }), [dF.hidden, nF]);
      const GF = null !== (jF = null !== (pF = dF.pending) && void 0 !== pF ? pF : null === (oF = hF.find((FF => FF[6]))) || void 0 === oF ? void 0 : oF[0]) && void 0 !== jF ? jF : null,
        SF = null !== (lF = null === (sF = hF.find((FF => FF[0] === GF))) || void 0 === sF ? void 0 : sF[1]) && void 0 !== lF ? lF : null;
      return dF.hidden ? (0, XF.jsxs)("button", {
        type: "button",
        className: "MapVoteChip",
        "data-over-keys": "",
        ...(0, OF.f)((() => {
          IF.setHidden(!1)
        }), "pointerup"),
        children: [(0, XF.jsx)("span", {
          className: "MapVoteChipLabel",
          children: fF("clientGameLobby:mapVote")
        }), (0, XF.jsx)("span", {
          className: "MapVoteChipVote",
          children: null !== SF && void 0 !== SF ? SF : fF("clientGameLobby:notVoted")
        }), !nF && (0, XF.jsxs)("span", {
          className: "MapVoteChipShop",
          children: [fF("clientGameLobby:voteInShop"), (0, XF.jsx)(ZF.e, {
            noaAction: "OpenShop",
            padHidesKey: !0
          })]
        }), (0, XF.jsx)(zF.e, {
          name: "angle-up"
        })]
      }) : (0, XF.jsxs)("div", {
        className: vF()("MapVoteStrip", xF, {
          Touch: nF
        }),
        "data-over-keys": "",
        children: [(0, XF.jsxs)("div", {
          className: "MapVoteHeader",
          children: [(0, XF.jsx)("span", {
            className: "MapVoteTitle",
            children: fF(nF && EF ? "clientGameLobby:mapVote" : "clientGameLobby:voteTitle")
          }), (0, XF.jsx)("span", {
            className: "MapVoteHint",
            children: fF("clientGameLobby:voteHint")
          }), EF && (0, XF.jsxs)(iF.q, {
            className: "MapVoteHyper",
            touchPressOn: "pointerup",
            onClick: () => {
              (0, gF.o)("mapVotes", "hyperLimit")
            },
            children: [(0, XF.jsx)(qF.e, {}), fF(nF ? "clientGameLobby:hyperUpsellShort" : "clientGameLobby:hyperUpsell", {
              weight: WF.d
            })]
          }), (0, XF.jsxs)("button", {
            type: "button",
            className: "MapVoteHide",
            ...(0, OF.f)((() => {
              IF.setHidden(!0)
            }), "pointerup"),
            children: [fF("clientGameLobby:hide"), (0, XF.jsx)(zF.e, {
              name: "angle-down"
            })]
          })]
        }), (0, XF.jsx)("div", {
          className: "MapVoteCards",
          style: {
            "--map-cards": hF.length
          },
          children: hF.map(((FF, jF) => (0, XF.jsx)(MF, {
            map: FF,
            chance: (0, tF.h)(hF, jF),
            mine: GF === FF[0],
            doubleVote: VF,
            onVote: IF.vote,
            showHeads: !nF,
            imageDir: TF,
            mutationLabel: LF(FF[3])
          }, FF[0])))
        })]
      })
    }

    function MF(FF) {
      let {
        map: jF,
        chance: pF,
        mine: oF,
        doubleVote: tF,
        onVote: KF,
        showHeads: CF,
        imageDir: gF,
        mutationLabel: iF
      } = FF;
      const {
        t: sF
      } = (0, bF.C)(), [ZF, yF, JF, , RF, , , DF, hF] = jF, [YF, QF] = (0, HF.useState)(!1);
      return (0, XF.jsxs)("button", {
        type: "button",
        className: vF()("MapVoteCard", {
          Mine: oF
        }),
        "aria-pressed": oF,
        ...(0, OF.f)((() => {
          oF || KF(ZF)
        }), "pointerup"),
        children: [(0, XF.jsxs)("div", {
          className: "MapVoteCardImage",
          children: [null !== hF && (0, XF.jsx)(lF.c, {
            game: {
              schematicId: hF
            }
          }), null === hF && !YF && (0, XF.jsx)("img", {
            alt: "",
            src: `/textures/games/${gF}/${JF}`,
            onError: () => {
              QF(!0)
            }
          }), RF && (0, XF.jsx)("span", {
            className: "MapVoteCardNew",
            children: sF("clientGameLobby:new")
          }), null !== iF && (0, XF.jsx)("span", {
            className: "MapVoteCardMutation",
            children: iF
          }), oF && (0, XF.jsx)("span", {
            className: "MapVoteCardCheck",
            children: (0, XF.jsx)(zF.e, {
              name: "check"
            })
          })]
        }), (0, XF.jsxs)("div", {
          className: "MapVoteCardInfo",
          children: [(0, XF.jsx)("span", {
            className: "MapVoteCardName",
            children: yF
          }), oF && tF && (0, XF.jsxs)("span", {
            className: "MapVoteCardHyper",
            title: sF("clientGameLobby:hyperVote", {
              weight: WF.d
            }),
            children: [(0, XF.jsx)(qF.e, {}), sF("clientGameLobby:hyperVoteMark", {
              weight: WF.d
            })]
          }), (0, XF.jsxs)("span", {
            className: "MapVoteCardVotes",
            children: [DF.length, (0, XF.jsx)(zF.e, {
              name: "user"
            })]
          })]
        }), (0, XF.jsx)("div", {
          className: "MapVoteCardBar",
          children: (0, XF.jsx)("i", {
            style: {
              width: `${pF}%`
            }
          })
        }), (0, XF.jsxs)("div", {
          className: "MapVoteCardFooter",
          children: [CF && (0, XF.jsx)(TF, {
            voters: DF
          }), (0, XF.jsx)("span", {
            className: "MapVoteCardChance",
            children: sF("clientGameLobby:chance", {
              percent: pF
            })
          })]
        })]
      })
    }

    function TF(FF) {
      let {
        voters: jF
      } = FF;
      const pF = (0, hF.h)("players");
      return (0, XF.jsx)("span", {
        className: "MapVoteCardHeads",
        children: jF.slice(0, mF).map((FF => {
          var jF;
          const HF = null === (jF = pF.byId[FF]) || void 0 === jF ? void 0 : jF.cosmetics;
          return HF && (0, XF.jsx)(sF.d, {
            cosmetics: HF
          }, FF)
        }))
      })
    }
  },
  41686: (FF, jF, pF) => {
    pF.d(jF, {
      j: () => gF,
      c: () => lF,
      g: () => iF
    });
    var HF = pF(1233),
      oF = pF.n(HF),
      vF = pF(1550),
      WF = pF(1665),
      tF = pF(5687),
      KF = pF(6179),
      zF = pF(3581),
      CF = pF(41688),
      qF = pF(1429);

    function gF(FF) {
      let {
        titleId: jF,
        title: pF,
        meta: HF,
        className: KF,
        children: CF,
        footer: gF
      } = FF;
      return (0, qF.jsx)(tF.b, {
        close: zF.n,
        togglePointerLock: !1,
        className: "MatchBoardOverlay",
        children: (0, qF.jsxs)("section", {
          className: oF()("MatchBoard", KF),
          role: "dialog",
          "aria-modal": "true",
          "aria-labelledby": jF,
          children: [(0, qF.jsxs)("header", {
            className: "MatchBoardHeader",
            children: [(0, qF.jsxs)("h2", {
              id: jF,
              className: "SmallTextBold",
              children: [(0, qF.jsx)(vF.e, {
                name: "list"
              }), pF]
            }), (0, qF.jsx)("div", {
              className: "MatchBoardMeta SmallTextBold",
              children: HF
            }), (0, qF.jsx)(WF.h, {
              className: "MatchBoardClose",
              onClick: zF.n
            })]
          }), (0, qF.jsx)("div", {
            className: "MatchBoardColumns",
            children: CF
          }), gF && (0, qF.jsx)("footer", {
            className: "MatchBoardFooter SmallTextBold",
            children: gF
          })]
        })
      })
    }

    function iF(FF) {
      let {
        columns: jF,
        teamStyle: pF,
        rows: HF,
        getRowKey: vF,
        renderRow: WF,
        className: tF
      } = FF;
      return (0, qF.jsx)("div", {
        className: oF()("MatchBoardColumn", tF),
        style: pF,
        children: (0, qF.jsx)(KF.c, {
          className: oF()("MatchBoardTable", {
            Team: void 0 !== pF
          }),
          columns: jF,
          rows: HF,
          getRowKey: vF,
          renderRow: WF
        })
      })
    }

    function lF(FF) {
      let {
        playerId: jF,
        name: pF,
        mine: HF,
        dead: vF,
        values: WF,
        lead: tF,
        note: KF,
        style: zF
      } = FF;
      return (0, qF.jsxs)("tr", {
        className: oF()({
          Mine: HF,
          Dead: vF
        }),
        style: zF,
        children: [(0, qF.jsx)("td", {
          children: (0, qF.jsxs)("span", {
            className: "MatchBoardName",
            children: [tF, (0, qF.jsx)(CF.b, {
              playerId: jF
            }), (0, qF.jsx)("span", {
              className: "MatchBoardNameText",
              children: pF
            }), KF && (0, qF.jsx)("small", {
              className: "MatchBoardNote",
              children: KF
            })]
          })
        }), WF.map(((FF, jF) => (0, qF.jsx)("td", {
          children: FF
        }, jF)))]
      })
    }
  },
  41737: (FF, jF, pF) => {
    pF.d(jF, {
      c: () => zF
    });
    var HF = pF(1233),
      oF = pF.n(HF),
      vF = pF(1550),
      WF = pF(1429);
    const tF = 19,
      KF = 2 * Math.PI * tF;

    function zF(FF) {
      let {
        secondsLeft: jF,
        totalSeconds: pF,
        done: HF,
        className: zF
      } = FF;
      const CF = pF > 0 ? Math.min(1, jF / pF) : 0;
      return (0, WF.jsxs)("div", {
        className: oF()("MatchCountdownRing", zF),
        children: [(0, WF.jsxs)("svg", {
          viewBox: "0 0 44 44",
          children: [(0, WF.jsx)("circle", {
            className: "MatchCountdownRingTrack",
            cx: "22",
            cy: "22",
            r: tF
          }), (0, WF.jsx)("circle", {
            className: "MatchCountdownRingFill",
            cx: "22",
            cy: "22",
            r: tF,
            strokeDasharray: KF,
            strokeDashoffset: KF * (1 - (HF ? 0 : CF))
          })]
        }), (0, WF.jsxs)("b", {
          className: "FullyFancyText",
          children: [HF && (0, WF.jsx)(vF.e, {
            name: "check"
          }), !HF && jF]
        })]
      })
    }
  },
  41728: (FF, jF, pF) => {
    pF.d(jF, {
      d: () => tF
    });
    var HF = pF(1550),
      oF = pF(41737),
      vF = pF(41688),
      WF = pF(1429);

    function tF(FF) {
      let {
        killerId: jF,
        eyebrow: pF,
        title: tF,
        detail: KF,
        state: zF
      } = FF;
      return (0, WF.jsxs)("div", {
        className: "MatchDeathKiller",
        children: [null !== jF && (0, WF.jsx)("div", {
          className: "MatchDeathHead",
          children: (0, WF.jsx)(vF.b, {
            playerId: jF
          })
        }), null === jF && (0, WF.jsx)("div", {
          className: "MatchDeathHead MatchDeathSkull",
          children: (0, WF.jsx)(HF.e, {
            name: "skull"
          })
        }), (0, WF.jsxs)("div", {
          className: "MatchDeathWho",
          children: [pF && (0, WF.jsx)("div", {
            className: "MatchDeathEyebrow SmallTextBold",
            children: pF
          }), (0, WF.jsx)("div", {
            className: "MatchDeathName FullyFancyText",
            children: tF
          }), KF && (0, WF.jsx)("div", {
            className: "MatchDeathDetail SmallTextBold",
            children: KF
          })]
        }), (0, WF.jsx)(oF.c, {
          secondsLeft: zF.secondsLeft,
          totalSeconds: zF.totalSeconds,
          done: zF.alive || zF.secondsLeft <= 0
        })]
      })
    }
  },
  41688: (FF, jF, pF) => {
    pF.d(jF, {
      b: () => qF,
      f: () => sF,
      g: () => lF,
      i: () => gF,
      j: () => iF,
      l: () => CF
    });
    var HF = pF(51),
      oF = pF(1233),
      vF = pF.n(oF),
      WF = pF(2259),
      tF = pF(3447),
      KF = pF(1396),
      zF = pF(1429);

    function CF() {
      const FF = (0, WF.h)("hiddenPlayerNames");
      return (0, HF.useCallback)((jF => "" === jF ? "" : (0, KF.e)(jF, FF)), [FF])
    }

    function qF(FF) {
      var jF;
      let {
        playerId: pF
      } = FF;
      const HF = null === (jF = (0, WF.h)("players").byId[pF]) || void 0 === jF ? void 0 : jF.cosmetics;
      return (0, zF.jsx)(tF.d, {
        cosmetics: null !== HF && void 0 !== HF ? HF : {}
      })
    }

    function gF() {
      return (0, WF.g)("players", (FF => FF.localId))
    }

    function iF() {
      return (0, WF.g)("connectedGame", (FF => FF.replay))
    }

    function lF(FF) {
      let {
        icon: jF,
        value: pF,
        label: HF,
        gold: oF = !1
      } = FF;
      return (0, zF.jsxs)("div", {
        className: "MatchStat",
        children: [(0, zF.jsxs)("b", {
          className: vF()("FullyFancyText", {
            Gold: oF
          }),
          children: [jF, pF]
        }), (0, zF.jsx)("span", {
          className: "SmallTextBold",
          children: HF
        })]
      })
    }

    function sF(FF) {
      let {
        children: jF
      } = FF;
      return (0, zF.jsx)("div", {
        className: "MatchResultsTitle FullyFancyText",
        children: jF
      })
    }
  },
  41726: (FF, jF, pF) => {
    pF.d(jF, {
      b: () => vF
    });
    var HF = pF(51),
      oF = pF(3581);

    function vF(FF) {
      (0, HF.useEffect)((() => {
        if (!FF) return;
        const jF = (0, oF.G)(oF.E);
        return () => {
          jF(), (0, oF.k)()
        }
      }), [FF])
    }
  },
  41746: (FF, jF, pF) => {
    pF.d(jF, {
      d: () => vF
    });
    var HF = pF(51);
    const oF = 3e3;

    function vF(FF, jF) {
      var pF;
      const vF = (0, HF.useRef)(performance.now()),
        WF = (0, HF.useRef)(jF);
      !jF && WF.current && (vF.current = performance.now()), WF.current = jF;
      const tF = (0, HF.useRef)(null);
      return FF && FF.at >= vF.current - oF && (tF.current = {
        diedAt: vF.current,
        wire: FF.wire
      }), (null === (pF = tF.current) || void 0 === pF ? void 0 : pF.diedAt) === vF.current ? tF.current.wire : null
    }
  },
  41712: (FF, jF, pF) => {
    pF.d(jF, {
      d: () => KF
    });
    var HF = pF(51),
      oF = pF(36217),
      vF = pF(2007);
    const WF = "--clientGameKillfeedOffset",
      tF = .3;

    function KF(FF, jF) {
      (0, HF.useLayoutEffect)((() => {
        if (!FF || null === jF) return;
        let pF = null;
        const HF = FF => {
            pF = FF, null === FF ? document.body.style.removeProperty(WF) : document.body.style.setProperty(WF, `${FF}px`)
          },
          KF = () => {
            var jF;
            const WF = document.querySelector(".InGameUi .Killfeed");
            if (!WF) return void HF(null);
            const KF = tF * (0, vF.getRemInPx)(),
              zF = WF.getBoundingClientRect().top - (null !== (jF = pF) && void 0 !== jF ? jF : KF);
            HF(Math.max(Math.ceil(KF), Math.ceil(FF.getBoundingClientRect().bottom + oF.d - zF)))
          },
          zF = new ResizeObserver(KF);
        zF.observe(FF);
        const CF = document.querySelector(`.InGameUi .${oF.i}`);
        return CF && zF.observe(CF), KF(), window.addEventListener("resize", KF), () => {
          zF.disconnect(), window.removeEventListener("resize", KF), HF(null)
        }
      }), [FF, jF])
    }
  },
  41718: (FF, jF, pF) => {
    pF.d(jF, {
      e: () => oF
    });
    var HF = pF(51);

    function oF(FF) {
      const [, jF] = (0, HF.useReducer)((FF => FF + 1), 0);
      (0, HF.useEffect)((() => {
        const pF = FF - performance.now();
        if (0 === FF || pF <= 0) return;
        const HF = window.setTimeout(jF, pF);
        return () => {
          window.clearTimeout(HF)
        }
      }), [FF])
    }
  },
  41684: (FF, jF, pF) => {
    pF.d(jF, {
      d: () => HF,
      h: () => oF
    });
    const HF = "mapvote";

    function oF(FF, jF) {
      const pF = FF.reduce(((FF, jF) => FF + jF[5]), 0);
      return 0 === pF ? 0 === FF.length ? 0 : Math.round(100 / FF.length) : Math.round(FF[jF][5] / pF * 100)
    }
  },
  39274: (FF, jF, pF) => {
    function HF(FF) {
      return FF.includes("Leaf Bed")
    }

    function oF(FF) {
      return / Bed(?: Head)?(?:\||$)/.test(FF) && !HF(FF)
    }

    function vF(FF) {
      return FF.includes(" Strongbed")
    }

    function WF(FF) {
      return HF(FF) || oF(FF) || vF(FF)
    }
    pF.d(jF, {
      c: () => WF,
      f: () => HF,
      i: () => vF,
      l: () => oF
    })
  }
};
Object.freeze(modules);
for (const FF in modules) Object.freeze(modules[FF]);