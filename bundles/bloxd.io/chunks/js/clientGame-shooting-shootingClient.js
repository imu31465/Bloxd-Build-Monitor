export const id = 31;
export const ids = [31];
export const modules = {
  39651: (FF, cF, IF) => {
    IF.d(cF, {
      e: () => BF,
      i: () => SF,
      m: () => QF,
      p: () => tF,
      q: () => kF,
      s: () => VF,
      t: () => JF
    });
    var KF = IF(36439),
      sF = IF(3793),
      AF = IF(3798),
      uF = IF(10705),
      iF = IF(1710),
      bF = IF(39656),
      oF = IF(83),
      rF = IF(103),
      GF = IF(1490);

    function kF() {
      var FF;
      return (0, iF.g)(sF.f, (0, sF.J)()), (0, GF.jsx)(GF.Fragment, {
        children: null === (FF = (0, sF.J)()) || void 0 === FF ? void 0 : FF.content
      })
    }

    function QF(FF) {
      var cF;
      let {
        show: IF
      } = FF;
      (0, iF.g)(sF.f, (0, sF.J)());
      const bF = null === (cF = (0, sF.J)()) || void 0 === cF ? void 0 : cF.menu;
      return (0, oF.useEffect)((() => {
        var FF;
        IF || (null === bF || void 0 === bF || null === (FF = bF.onClose) || void 0 === FF || FF.call(bF), (0, AF.p)())
      }), [IF, bF]), (0, oF.useEffect)((() => IF ? (0, uF.g)(AF.x, AF.f) : void 0), [IF]), (0, GF.jsx)(KF.e, {
        showing: IF,
        globallyUniqueKey: "clientGameMenu",
        children: null === bF || void 0 === bF ? void 0 : bF.content
      })
    }
    const YF = new Map;

    function zF(FF) {
      let cF = YF.get(FF);
      return cF || (cF = new bF.b, YF.set(FF, cF)), cF
    }

    function BF(FF) {
      let {
        placement: cF = "bottom"
      } = FF;
      const IF = (0, oF.useRef)(null);
      return (0, oF.useLayoutEffect)((() => zF(cF).claim(IF.current)), [cF]), (0, GF.jsx)("div", {
        ref: IF,
        id: `clientGameHud-${cF}`,
        style: {
          display: "contents"
        }
      })
    }

    function JF(FF) {
      return (0, bF.f)(zF(FF))
    }

    function SF(FF) {
      let {
        children: cF,
        placement: IF = "bottom"
      } = FF;
      const KF = JF(IF);
      return KF ? (0, rF.createPortal)(cF, KF) : null
    }
    const VF = new bF.b;

    function tF() {
      const FF = (0, bF.f)(VF);
      return (0, GF.jsx)("div", {
        className: "ClientGameTopCentre",
        style: null === FF ? void 0 : {
          "--top-hud-floor": `${FF}px`
        },
        children: (0, GF.jsx)(BF, {
          placement: "topCentre"
        })
      })
    }
  },
  6604: (FF, cF, IF) => {
    IF.d(cF, {
      e: () => kF
    });
    var KF = IF(1294),
      sF = IF.n(KF),
      AF = IF(1625),
      uF = IF(1722),
      iF = IF(5310),
      bF = IF(810),
      oF = IF(4338),
      rF = IF(5337),
      GF = IF(1490);

    function kF(FF) {
      let {
        game: cF
      } = FF;
      const IF = (0, bF.is99NightsCrazyGamesBundle)() ? "large" : "small",
        KF = (0, oF.i)(cF, IF),
        kF = (0, iF.f)(KF),
        QF = void 0 !== kF.blurhash;
      return (0, GF.jsxs)("div", {
        className: "SchematicImageContainer",
        children: [kF.isLoading && !QF && (0, GF.jsx)(uF.b, {
          loaderType: "Secondary"
        }), !kF.failed && (null !== kF.src || QF) && (0, GF.jsx)("div", {
          className: sF()("SchematicImage", rF.j, {
            SchematicImageFadeIn: kF.fadeIn && !QF
          }),
          style: (0, rF.f)(kF),
          children: (0, GF.jsx)(rF.b, {
            image: kF
          })
        }), kF.failed && (0, GF.jsx)("div", {
          className: "SchematicImageError",
          children: (0, GF.jsx)(AF.b, {
            name: "face-dizzy"
          })
        })]
      })
    }
  },
  36460: (FF, cF, IF) => {
    IF.d(cF, {
      d: () => oF
    });
    var KF = IF(1745),
      sF = IF(1740),
      AF = IF(2460),
      uF = IF(2249),
      iF = IF(1490);

    function bF(FF) {
      return Array.isArray(FF) ? FF.map((FF => "object" === typeof FF && "style" in FF && FF.style ? {
        ...FF,
        style: {
          ...FF.style,
          colour: void 0,
          color: void 0
        }
      } : FF)) : FF
    }

    function oF(FF) {
      var cF, IF;
      let {
        title: oF,
        buttonText: rF,
        onClick: GF,
        analyticsClick: kF,
        touchPressOn: QF
      } = FF;
      return (0, iF.jsxs)("div", {
        className: "ShopHyperOffer",
        "data-pad-focusable": !0,
        ...(0, KF.getAnalyticsClickAttributes)(kF),
        ...QF ? (0, sF.h)(GF, QF) : {
          onClick: GF
        },
        children: [(0, iF.jsx)(AF.e, {
          className: "ShopHyperOfferLogo"
        }), (0, iF.jsx)("div", {
          className: "ShopHyperOfferTitle",
          children: (0, iF.jsx)(uF.d, {
            text: null !== (cF = bF(oF)) && void 0 !== cF ? cF : ""
          })
        }), (0, iF.jsx)("div", {
          className: "ShopHyperOfferButton",
          children: (0, iF.jsx)(uF.d, {
            text: null !== (IF = bF(rF)) && void 0 !== IF ? IF : ""
          })
        })]
      })
    }
  },
  36439: (FF, cF, IF) => {
    IF.d(cF, {
      e: () => AF
    });
    var KF = IF(5867),
      sF = IF(5869);

    function AF(FF) {
      let {
        children: cF,
        showing: IF,
        globallyUniqueKey: AF,
        alwaysMountChildren: uF = !1,
        doGameplayStartStopOnShow: iF = !0,
        keepsMovement: bF = !1
      } = FF;
      return (0, sF.e)(!0, IF, AF, bF), (0, KF.d)(iF, IF), IF || uF ? cF : null
    }
  },
  6609: (FF, cF, IF) => {
    IF.d(cF, {
      c: () => iF
    });
    var KF = IF(83),
      sF = IF(1294),
      AF = IF.n(sF),
      uF = IF(1490);

    function iF(FF) {
      let {
        columns: cF,
        rows: IF,
        getRowKey: sF,
        renderRow: iF,
        className: bF
      } = FF;
      return (0, uF.jsxs)("table", {
        className: AF()("Table", bF),
        children: [(0, uF.jsx)("thead", {
          children: (0, uF.jsx)("tr", {
            children: cF.map((FF => (0, uF.jsx)("th", {
              children: FF.header
            }, FF.key)))
          })
        }), (0, uF.jsx)("tbody", {
          children: IF.map(((FF, cF) => (0, uF.jsx)(KF.Fragment, {
            children: iF(FF, cF)
          }, sF(FF))))
        })]
      })
    }
  },
  36654: (FF, cF, IF) => {
    IF.d(cF, {
      e: () => iF,
      h: () => bF,
      l: () => oF,
      n: () => rF,
      r: () => zF
    });
    var KF = IF(83),
      sF = IF(4905),
      AF = IF(3874),
      uF = IF(34);
    const iF = 8,
      bF = "InGameHeaderContainer",
      oF = "TopRightElements";

    function rF(FF) {
      const [cF] = (0, sF.e)(), [IF, AF] = (0, KF.useState)(!1);
      return (0, KF.useLayoutEffect)((() => {
        if (!FF) return;
        const cF = document.querySelector(`.${bF}`),
          IF = document.querySelector(`.${oF}`),
          KF = () => {
            const KF = FF.getBoundingClientRect(),
              sF = cF ? cF.getBoundingClientRect().right : 0,
              uF = IF ? IF.getBoundingClientRect().left : window.innerWidth,
              bF = KF.left < sF + iF,
              oF = KF.right > uF - iF;
            AF(bF || oF)
          };
        KF();
        const sF = new ResizeObserver(KF);
        return sF.observe(FF), cF && sF.observe(cF), IF && sF.observe(IF), () => {
          sF.disconnect()
        }
      }), [FF, cF]), IF
    }
    const GF = `.InGameUi .${bF}`,
      kF = [GF, ".InGameUi .TopRightIcons", ".InGameUi .TopRightElementsRight"],
      QF = 1e3,
      YF = {
        top: null,
        bottom: null
      };

    function zF(FF) {
      let cF = arguments.length > 1 && void 0 !== arguments[1] ? arguments[1] : FF,
        IF = arguments.length > 2 && void 0 !== arguments[2] && arguments[2];
      const [sF, bF] = (0, KF.useState)(YF), oF = (0, KF.useRef)(null);
      return (0, KF.useLayoutEffect)((() => {
        if (!FF) return;
        const KF = new ResizeObserver((() => {
          YF()
        }));
        KF.observe(FF), cF && cF !== FF && KF.observe(cF);
        let sF = [];

        function rF(FF, cF) {
          bF((IF => IF.top === FF && IF.bottom === cF ? IF : {
            top: FF,
            bottom: cF
          }))
        }

        function YF() {
          var AF, uF, bF;
          const oF = FF.getBoundingClientRect(),
            QF = Math.ceil(oF.bottom),
            YF = function() {
              const FF = kF.map((FF => document.querySelector(FF))).filter((FF => null !== FF));
              for (const cF of FF) sF.includes(cF) || KF.observe(cF);
              for (const cF of sF) FF.includes(cF) || KF.unobserve(cF);
              return sF = FF, FF
            }(),
            zF = YF.filter((FF => {
              const cF = FF.getBoundingClientRect();
              return cF.width > 0 && cF.height > 0 && oF.left < cF.right + iF && oF.right > cF.left - iF
            }));
          if (0 === zF.length && !IF) return void rF(null, QF);
          const BF = YF.find((FF => FF.matches(GF))),
            JF = Math.max(null !== (AF = null === BF || void 0 === BF ? void 0 : BF.getBoundingClientRect().bottom) && void 0 !== AF ? AF : 0, ...zF.map((FF => FF.getBoundingClientRect().bottom))),
            SF = null !== (uF = null === cF || void 0 === cF || null === (bF = cF.offsetParent) || void 0 === bF ? void 0 : bF.getBoundingClientRect().top) && void 0 !== uF ? uF : 0;
          rF(Math.ceil(JF + iF / 2) - Math.round(SF), QF)
        }
        oF.current = YF;
        const zF = setInterval(YF, QF);
        YF(), window.addEventListener("resize", YF);
        const BF = (0, uF.o)(AF.e, YF);
        return () => {
          oF.current = null, KF.disconnect(), clearInterval(zF), window.removeEventListener("resize", YF), BF()
        }
      }), [FF, cF, IF]), (0, KF.useLayoutEffect)((() => {
        var FF;
        null === (FF = oF.current) || void 0 === FF || FF.call(oF)
      }), [sF.top]), sF
    }
  },
  39684: (FF, cF, IF) => {
    IF.d(cF, {
      d: () => uF,
      e: () => sF,
      f: () => AF
    });
    var KF = IF(83);

    function sF(FF) {
      return iF(FF, bF)
    }

    function AF(FF) {
      return iF(FF, oF)
    }

    function uF(FF) {
      return `${Math.floor(FF/60)}:${String(FF%60).padStart(2,"0")}`
    }

    function iF(FF, cF) {
      const [, IF] = (0, KF.useState)(null);
      return (0, KF.useEffect)((() => {
        if (0 === FF) return;
        const KF = window.setInterval((() => {
          const KF = cF(FF);
          IF((cF => (null === cF || void 0 === cF ? void 0 : cF.endsAt) === FF && cF.value === KF ? cF : {
            endsAt: FF,
            value: KF
          }))
        }), 250);
        return () => {
          window.clearInterval(KF)
        }
      }), [FF, cF]), cF(FF)
    }

    function bF(FF) {
      return (FF - performance.now()) / 1e3
    }

    function oF(FF) {
      return Math.max(0, Math.ceil(bF(FF)))
    }
  },
  10705: (FF, cF, IF) => {
    IF.d(cF, {
      e: () => AF,
      g: () => sF
    });
    let KF = null;
    const sF = function(FF) {
        const cF = {
          cycle: FF,
          canCycle: arguments.length > 1 && void 0 !== arguments[1] ? arguments[1] : () => !0
        };
        return KF = cF, () => {
          KF === cF && (KF = null)
        }
      },
      AF = () => {
        var FF;
        return null !== (FF = KF) && void 0 !== FF && FF.canCycle() ? KF.cycle : null
      }
  },
  42324: (FF, cF, IF) => {
    IF.d(cF, {
      b: () => sF
    });
    const KF = 1e3;

    function sF(FF, cF) {
      const IF = performance.now() + FF;
      return 0 !== cF && Math.abs(IF - cF) < KF ? cF : IF
    }
  },
  39550: (FF, cF, IF) => {
    IF.d(cF, {
      d: () => rF,
      e: () => AF,
      g: () => kF,
      k: () => iF,
      n: () => bF,
      r: () => QF,
      s: () => oF
    });
    var KF = IF(34),
      sF = IF(1582);
    const AF = "clientGameKillfeedChanged";
    let uF = null;

    function iF() {
      return (0, sF.f)() ? null : uF
    }

    function bF() {
      KF.k.YG(AF)
    }

    function oF(FF) {
      return uF = FF, bF(), () => {
        uF === FF && (uF = null, bF())
      }
    }
    const rF = "clientGameHeldItemLabelChanged";
    let GF = null;

    function kF() {
      return (0, sF.f)() ? null : GF
    }

    function QF(FF) {
      return GF = FF, KF.k.YG(rF), () => {
        GF === FF && (GF = null, KF.k.YG(rF))
      }
    }
  },
  42321: (FF, cF, IF) => {
    IF.d(cF, {
      c: () => AF,
      f: () => uF
    });
    var KF = IF(34),
      sF = IF(1657);
    class AF {
      constructor(FF, cF) {
        this.sliceEvent = FF, this.slices = cF, this.seq = 0
      }
      get(FF) {
        return this.slices[FF]
      }
      set(FF, cF) {
        this.slices[FF] = cF, KF.k.YG(this.sliceEvent(FF), cF, !0)
      }
      entry(FF) {
        return {
          seq: ++this.seq,
          at: performance.now(),
          wire: FF
        }
      }
    }

    function uF(FF, cF) {
      return (0, sF.c)(FF.sliceEvent(cF), (() => FF.get(cF)))
    }
  },
  42756: (FF, cF, IF) => {
    IF.r(cF), IF.d(cF, {
      default: () => mc
    });
    var KF = IF(83);
    const sF = "shootingLobby",
      AF = {
        Red: "#fc6464",
        Blue: "#4f94f1"
      };
    var uF = IF(3793),
      iF = IF(42561),
      bF = IF(42553),
      oF = IF(42293),
      rF = IF(1294),
      GF = IF.n(rF),
      kF = IF(1625),
      QF = IF(39684),
      YF = IF(1393),
      zF = IF(42307),
      BF = IF(42313),
      JF = IF(450);
    const SF = "shootingOverlays:";

    function VF(FF, cF) {
      var IF;
      return "tdm" === cF && fF(FF) ? AF[FF] : null !== (IF = (0, JF.Ab)(FF)) && void 0 !== IF ? IF : "#ffffff"
    }

    function tF(FF, cF) {
      return {
        "--team": VF(FF, cF)
      }
    }
    const RF = {
        Red: `${SF}teamRed`,
        Blue: `${SF}teamBlue`
      },
      pF = {
        diamonds: `${SF}mutation_diamonds`,
        explosives: `${SF}mutation_explosives`,
        gungame: `${SF}mutation_gungame`
      };

    function fF(FF) {
      return Object.hasOwn(AF, FF)
    }
    const MF = {
      normal: "streak",
      explosives: "streak",
      diamonds: "diamonds",
      gungame: "kills"
    };

    function eF(FF) {
      return MF[FF]
    }
    var DF = IF(42321),
      LF = IF(1490);
    const CF = ["Red", "Blue"],
      xF = {
        streak: `${SF}scoreIs_streak`,
        diamonds: `${SF}scoreIs_diamonds`,
        kills: `${SF}scoreIs_kills`
      };

    function aF(FF) {
      var cF;
      let {
        store: IF,
        variation: KF
      } = FF;
      const {
        t: sF
      } = (0, YF.F)(), AF = (0, DF.f)(IF, "leaderboard"), uF = (0, DF.f)(IF, "hud"), [, iF = "lobby", , bF = "normal", , , oF = "", , , rF = null] = null !== (cF = uF.wire) && void 0 !== cF ? cF : [], JF = (0, QF.f)("match" === iF ? uF.endsAt : 0), VF = (0, BF.m)(), tF = "tdm" === KF, fF = "normal" === bF ? null : pF[bF], MF = "Blue" === oF ? [...CF].reverse() : CF, aF = FF => "tdm" !== (null === rF || void 0 === rF ? void 0 : rF[0]) ? 0 : "Red" === FF ? rF[1] : rF[2];
      return (0, LF.jsxs)(zF.g, {
        titleId: "shootingBoardTitle",
        title: sF(tF ? `${SF}teamDeathmatch` : `${SF}freeForAll`),
        className: GF()({
          ShootingBoardFfa: !tF
        }),
        meta: (0, LF.jsxs)(LF.Fragment, {
          children: [fF && (0, LF.jsx)("span", {
            children: sF(fF)
          }), "match" === iF && (0, LF.jsxs)("span", {
            children: [(0, LF.jsx)(kF.b, {
              name: "stopwatch"
            }), " ", (0, QF.d)(JF)]
          })]
        }),
        footer: (0, LF.jsxs)(LF.Fragment, {
          children: [(0, LF.jsx)("span", {
            children: sF(xF[eF(bF)])
          }), (0, LF.jsx)("span", {
            children: sF(`${SF}kdLegend`)
          })]
        }),
        children: [tF && MF.map((FF => (0, LF.jsx)(qF, {
          title: sF(RF[FF]),
          team: {
            id: FF,
            score: aF(FF),
            mine: FF === oF
          },
          rows: AF.filter((cF => cF[2] === FF)),
          localId: VF
        }, FF))), !tF && (0, LF.jsx)(qF, {
          title: sF(`${SF}players`),
          team: null,
          rows: AF,
          localId: VF
        })]
      })
    }

    function qF(FF) {
      let {
        title: cF,
        team: IF,
        rows: KF,
        localId: sF
      } = FF;
      const {
        t: AF
      } = (0, YF.F)(), uF = (0, BF.p)(), iF = [{
        key: "name",
        header: (0, LF.jsxs)("span", {
          className: "MatchBoardTeam",
          children: [(0, LF.jsxs)("span", {
            children: [cF, (null === IF || void 0 === IF ? void 0 : IF.mine) && (0, LF.jsxs)("span", {
              className: "MatchBoardYou",
              children: [" \xb7 ", AF(`${SF}you`)]
            })]
          }), IF && (0, LF.jsx)("b", {
            children: IF.score
          })]
        })
      }, {
        key: "kills",
        header: (0, LF.jsx)("abbr", {
          title: AF(`${SF}kills`),
          children: AF(`${SF}killsShort`)
        })
      }, {
        key: "deaths",
        header: (0, LF.jsx)("abbr", {
          title: AF(`${SF}deaths`),
          children: AF(`${SF}deathsShort`)
        })
      }, {
        key: "score",
        header: AF(`${SF}score`)
      }];
      return (0, LF.jsx)(zF.d, {
        columns: iF,
        teamStyle: IF ? tF(IF.id, "tdm") : void 0,
        rows: KF,
        getRowKey: FF => FF[0],
        renderRow: (FF, cF) => {
          const [KF, AF, iF, bF, oF, rF, kF] = FF, QF = cF + 1;
          return (0, LF.jsx)(zF.c, {
            playerId: KF,
            name: uF(AF),
            mine: KF === sF,
            dead: !kF,
            style: IF ? void 0 : tF(iF, "ffa"),
            lead: !IF && (0, LF.jsx)("span", {
              className: GF()("ShootingBoardPlace", `Place${QF}`),
              children: QF
            }),
            values: [bF, oF, rF]
          })
        }
      })
    }
    var PF = IF(42324);

    function TF(FF) {
      return `shooting:${FF}`
    }
    class dF extends DF.c {
      constructor() {
        super(TF, {
          hud: {
            wire: null,
            endsAt: 0,
            spawnProtectionEndsAt: 0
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
          killfeed: [],
          kill: null,
          tier: null,
          death: null
        })
      }
      OG(FF, cF) {
        switch (FF) {
          case "shootingHud":
            return this.receiveHud(cF), !0;
          case sF: {
            const FF = cF;
            return this.set("lobby", {
              wire: FF,
              startsAt: "lobby" === FF[0] ? (0, PF.b)(FF[2], this.get("lobby").startsAt) : 0
            }), !0
          }
          case "shootingRoundEnd": {
            const FF = cF;
            return this.set("roundEnd", {
              wire: FF,
              lobbyAt: "roundEnd" === FF[0] ? performance.now() + FF[17] : 0
            }), !0
          }
          case "shootingLeaderboard":
            return this.set("leaderboard", cF), !0;
          case "shootingKillfeed":
            return this.set("killfeed", [...this.get("killfeed").slice(-11), this.entry(cF)]), !0;
          case "shootingEvent":
            return this.receiveEvent(cF), !0;
          default:
            return !1
        }
      }
      receiveHud(FF) {
        var cF;
        const IF = this.get("hud"),
          KF = (null === (cF = IF.wire) || void 0 === cF ? void 0 : cF[1]) === FF[1];
        IF.wire && !KF && (this.set("kill", null), this.set("tier", null), this.set("death", null)), this.set("hud", {
          wire: FF,
          endsAt: (0, PF.b)(FF[4], KF ? IF.endsAt : 0),
          spawnProtectionEndsAt: 0 === FF[13] ? 0 : (0, PF.b)(FF[13], IF.spawnProtectionEndsAt)
        })
      }
      receiveEvent(FF) {
        switch (FF[0]) {
          case "kill":
            this.set("kill", this.entry(FF));
            break;
          case "tier":
            this.set("tier", this.entry(FF));
            break;
          case "death":
            this.set("death", this.entry(FF))
        }
      }
    }
    var XF = IF(42328),
      yF = IF(42330),
      lF = IF(42334);

    function HF(FF) {
      var cF;
      let {
        store: IF,
        votes: KF,
        variation: sF
      } = FF;
      const {
        t: AF
      } = (0, YF.F)(), uF = (0, DF.f)(IF, "lobby");
      if ("lobby" !== uF.wire[0]) return null;
      const iF = uF.wire;
      return (0, LF.jsx)(XF.c, {
        status: (0, LF.jsx)(OF, {
          wire: iF,
          startsAt: uF.startsAt,
          variation: sF
        }),
        cards: iF[9].length > 0 && (0, LF.jsx)(lF.b, {
          maps: iF[9],
          myVoteWeight: null !== (cF = iF[10]) && void 0 !== cF ? cF : 1,
          votes: KF,
          imageDir: "shooting",
          mutationLabel: FF => "normal" === FF ? null : AF(pF[FF])
        })
      })
    }
    const OF = (0, KF.memo)((function(FF) {
      let {
        wire: cF,
        startsAt: IF,
        variation: KF
      } = FF;
      const {
        t: sF
      } = (0, YF.F)(), [, AF, , uF, iF, bF, oF, rF, GF] = cF;
      return (0, LF.jsxs)(yF.j, {
        waiting: "waiting" === AF,
        startsAt: IF,
        children: ["tdm" === KF && (0, LF.jsxs)(LF.Fragment, {
          children: [(0, LF.jsx)(yF.c, {
            label: sF(RF.Blue),
            count: oF,
            cap: rF,
            mine: "Blue" === GF,
            style: tF("Blue", "tdm")
          }), (0, LF.jsx)(yF.n, {
            onPad: "" !== GF
          }), (0, LF.jsx)(yF.c, {
            label: sF(RF.Red),
            count: bF,
            cap: rF,
            mine: "Red" === GF,
            style: tF("Red", "tdm")
          })]
        }), "ffa" === KF && (0, LF.jsx)(yF.g, {
          count: uF,
          max: iF
        })]
      })
    }));
    var UF = IF(26),
      hF = IF(1710),
      mF = IF(39550),
      nF = IF(36654),
      ZF = IF(2441),
      jF = IF(42339);
    const NF = (0, KF.memo)((function(FF) {
      let {
        wire: cF,
        endsAt: IF,
        leaderboard: sF
      } = FF;
      const {
        t: AF
      } = (0, YF.F)(), {
        isTouchScreen: uF
      } = (0, UF.n)(["isTouchScreen"]), [iF, bF] = (0, KF.useState)(null), [oF, rF] = (0, KF.useState)(null), {
        top: GF
      } = (0, nF.r)(oF, iF, uF);
      (0, jF.c)(iF, GF);
      const [, , kF, QF, , zF, BF, JF, SF, VF, tF] = cF, RF = zF > 0 ? AF("cubeWarfareHud:firstTo", {
        target: zF
      }) : AF("cubeWarfareHud:timeLeft");
      return (0, LF.jsxs)("div", {
        ref: bF,
        className: "CubeWarfareScoreBarContainer",
        style: null === GF ? void 0 : {
          top: GF
        },
        children: [(0, LF.jsxs)("div", {
          ref: rF,
          className: "CubeWarfareScoreBar",
          children: ["tdm" === VF[0] && (0, LF.jsx)(EF, {
            myTeam: BF,
            redScore: VF[1],
            blueScore: VF[2],
            leaderboard: sF,
            target: "diamonds" === QF ? zF : 0,
            clock: (0, LF.jsx)(wF, {
              endsAt: IF,
              label: RF
            })
          }), "ffa" === VF[0] && (0, LF.jsx)(gF, {
            myTeam: BF,
            myScore: SF,
            myRank: VF[1],
            playerCount: VF[2],
            leader: VF[3],
            second: VF[4],
            spectating: JF,
            target: zF,
            clock: (0, LF.jsx)(wF, {
              endsAt: IF,
              label: RF
            })
          })]
        }), null !== tF && (0, LF.jsxs)("div", {
          className: "CubeWarfareScoreLine SmallTextBold",
          children: [(0, LF.jsx)("span", {
            children: AF("cubeWarfareHud:gungameKills", {
              kills: tF[0],
              target: zF
            })
          }), "" !== tF[2] && (0, LF.jsxs)(LF.Fragment, {
            children: [(0, LF.jsx)("span", {
              "aria-hidden": !0,
              children: "\xb7"
            }), (0, LF.jsx)("span", {
              children: AF("cubeWarfareHud:nextWeapon")
            }), (0, LF.jsx)("span", {
              className: "CubeWarfareScoreLineItem",
              children: (0, LF.jsx)(ZF.c, {
                itemName: tF[2],
                amount: 0,
                gunTransform: "none"
              })
            })]
          })]
        }), null === tF && "diamonds" === QF && (0, LF.jsxs)("div", {
          className: "CubeWarfareScoreLine SmallTextBold",
          children: [(0, LF.jsx)("span", {
            className: "CubeWarfareScoreLineItem",
            children: (0, LF.jsx)(ZF.c, {
              itemName: "Diamond",
              amount: 0
            })
          }), (0, LF.jsx)("span", {
            children: AF("cubeWarfareHud:collectDiamonds")
          })]
        }), null === tF && "diamonds" !== QF && "tdm" === kF && !JF && (0, LF.jsxs)("div", {
          className: "CubeWarfareScoreLine SmallTextBold",
          children: [(0, LF.jsx)("span", {
            children: AF("cubeWarfareHud:yourScore")
          }), (0, LF.jsx)("b", {
            children: SF
          })]
        })]
      })
    }));

    function wF(FF) {
      let {
        endsAt: cF,
        label: IF
      } = FF;
      const KF = (0, QF.f)(cF);
      return (0, LF.jsxs)("div", {
        className: "CubeWarfareClock",
        children: [(0, LF.jsx)("div", {
          className: GF()("CubeWarfareClockTime", {
            Urgent: KF < 60
          }),
          children: (0, QF.d)(KF)
        }), (0, LF.jsx)("div", {
          className: "CubeWarfareClockLabel",
          children: IF
        })]
      })
    }

    function EF(FF) {
      const {
        t: cF
      } = (0, YF.F)(), IF = cF => FF.leaderboard.filter((FF => FF[2] === cF)), KF = {
        team: "Red",
        name: cF(RF.Red),
        score: FF.redScore,
        members: IF("Red")
      }, sF = {
        team: "Blue",
        name: cF(RF.Blue),
        score: FF.blueScore,
        members: IF("Blue")
      }, [AF, uF] = "Blue" === FF.myTeam ? [sF, KF] : [KF, sF], iF = (IF, KF) => (0, LF.jsxs)("div", {
        className: GF()("CubeWarfareSide", KF, `Team-${IF.team}`, {
          Mine: IF.team === FF.myTeam
        }),
        style: tF(IF.team, "tdm"),
        children: [IF.team === FF.myTeam && (0, LF.jsx)("span", {
          className: "CubeWarfareYouTag",
          children: cF("shootingOverlays:you")
        }), (0, LF.jsx)("div", {
          className: "CubeWarfareHeads",
          children: IF.members.map((FF => {
            let [cF, , , , , , IF] = FF;
            return (0, LF.jsx)("span", {
              className: GF()("CubeWarfareHead", {
                Dead: !IF
              }),
              children: (0, LF.jsx)(BF.e, {
                playerId: cF
              })
            }, cF)
          }))
        }), (0, LF.jsxs)("div", {
          className: "CubeWarfareSideText",
          children: [(0, LF.jsx)("div", {
            className: "CubeWarfareSideName",
            children: (0, LF.jsx)("span", {
              className: "CubeWarfareSideLabel",
              children: IF.name
            })
          }), (0, LF.jsx)("div", {
            className: "CubeWarfareSideScore SmallTextBold",
            children: IF.score
          })]
        }), (0, LF.jsx)(WF, {
          score: IF.score,
          target: FF.target
        })]
      });
      return (0, LF.jsxs)(LF.Fragment, {
        children: [iF(AF, "Left"), FF.clock, iF(uF, "Right")]
      })
    }

    function gF(FF) {
      var cF;
      const {
        t: IF
      } = (0, YF.F)(), KF = (0, BF.p)(), sF = null !== (cF = FF.second) && void 0 !== cF ? cF : FF.spectating || FF.playerCount > 1 ? FF.leader : null;
      return (0, LF.jsxs)(LF.Fragment, {
        children: [!FF.spectating && (0, LF.jsxs)("div", {
          className: GF()("CubeWarfareSide", "Left", "Mine", "Ffa"),
          style: {
            "--team": (0, JF.Ab)(FF.myTeam)
          },
          children: [(0, LF.jsx)("span", {
            className: "CubeWarfareYouTag",
            children: IF("shootingOverlays:you")
          }), (0, LF.jsxs)("div", {
            className: "CubeWarfareSideText",
            children: [(0, LF.jsx)("div", {
              className: "CubeWarfareSideName",
              children: (0, LF.jsx)("span", {
                className: "CubeWarfareSideLabel",
                children: IF("cubeWarfareHud:rank", {
                  rank: FF.myRank
                })
              })
            }), (0, LF.jsx)("div", {
              className: "CubeWarfareSideScore SmallTextBold",
              children: FF.myScore
            })]
          }), (0, LF.jsx)(WF, {
            score: FF.myScore,
            target: FF.target
          })]
        }), FF.clock, null !== sF && (0, LF.jsxs)("div", {
          className: GF()("CubeWarfareSide", "Right", "Ffa"),
          children: [(0, LF.jsxs)("div", {
            className: "CubeWarfareSideText",
            children: [(0, LF.jsxs)("div", {
              className: "CubeWarfareSideName",
              children: [(0, LF.jsx)("span", {
                className: "CubeWarfareSideLabel",
                children: null !== FF.second ? IF("cubeWarfareHud:second") : IF("cubeWarfareHud:leader")
              }), (0, LF.jsx)("span", {
                className: "CubeWarfareSideWho",
                children: KF(sF[1])
              })]
            }), (0, LF.jsx)("div", {
              className: "CubeWarfareSideScore SmallTextBold",
              children: sF[2]
            })]
          }), (0, LF.jsx)(WF, {
            score: sF[2],
            target: FF.target
          })]
        })]
      })
    }

    function WF(FF) {
      let {
        score: cF,
        target: IF
      } = FF;
      return (0, LF.jsx)("div", {
        className: GF()("CubeWarfareStrip", {
          Progress: IF > 0
        }),
        children: IF > 0 && (0, LF.jsx)("i", {
          style: {
            transform: `scaleX(${Math.min(1,cF/IF)})`
          }
        })
      })
    }
    var vF = IF(39651);
    const Fc = (0, KF.memo)((function(FF) {
      let {
        wire: cF
      } = FF;
      const {
        isTouchScreen: IF
      } = (0, UF.n)(["isTouchScreen"]);
      return IF ? (0, LF.jsx)("div", {
        className: "CubeWarfarePerkColumnTouch",
        children: (0, LF.jsx)(cc, {
          wire: cF,
          touch: !0
        })
      }) : (0, LF.jsx)(vF.i, {
        placement: "bottomLeft",
        children: (0, LF.jsx)(cc, {
          wire: cF
        })
      })
    }));

    function cc(FF) {
      let {
        wire: cF,
        touch: IF = !1
      } = FF;
      const {
        t: KF
      } = (0, YF.F)(), sF = cF[11], AF = cF[12], uF = AF.findIndex((FF => {
        let [, cF] = FF;
        return sF < cF
      }));
      return (0, LF.jsxs)("div", {
        className: "CubeWarfarePerkColumn",
        children: [(0, LF.jsxs)("div", {
          className: "CubeWarfarePerkPoints SmallTextBold",
          children: [(0, LF.jsx)(kF.b, {
            name: "crosshairs"
          }), sF]
        }), AF.map(((FF, cF) => {
          let [iF, bF, oF, rF, QF] = FF;
          const YF = sF >= bF,
            zF = 0 === cF ? 0 : AF[cF - 1][1],
            BF = YF ? 1 : cF === uF ? Math.max(0, (sF - zF) / (bF - zF)) : 0;
          return (0, LF.jsxs)("div", {
            className: GF()("CubeWarfarePerk", {
              Active: QF,
              Reached: YF,
              Next: cF === uF
            }),
            children: [(0, LF.jsxs)("div", {
              className: "CubeWarfarePerkTile",
              children: [!YF && (0, LF.jsx)("div", {
                className: "CubeWarfarePerkFill",
                style: {
                  transform: `scaleY(${BF})`
                }
              }), (0, LF.jsx)(kF.b, {
                name: rF || "lock"
              })]
            }), (0, LF.jsxs)("div", {
              className: "CubeWarfarePerkText SmallTextBold",
              children: [(0, LF.jsx)("span", {
                className: "CubeWarfarePerkName",
                children: oF || KF("cubeWarfareHud:tier", {
                  tier: iF
                })
              }), (0, LF.jsxs)("small", {
                children: [YF && KF(QF ? "cubeWarfareHud:active" : "cubeWarfareHud:noPerk"), !YF && !IF && KF("cubeWarfareHud:toGo", {
                  count: bF - sF
                }), !YF && IF && (0, LF.jsxs)(LF.Fragment, {
                  children: [(0, LF.jsx)(kF.b, {
                    name: "crosshairs"
                  }), " ", bF]
                })]
              })]
            })]
          }, iF)
        }))]
      })
    }
    var Ic = IF(42351);
    const Kc = ["", "", "cubeWarfareHud:doubleKill", "cubeWarfareHud:tripleKill", "cubeWarfareHud:quadKill", "cubeWarfareHud:rampage"];

    function sc(FF) {
      let {
        store: cF
      } = FF;
      const IF = bc((0, DF.f)(cF, "kill"), 2500),
        KF = (0, BF.p)();
      return IF ? (0, LF.jsx)(uc, {
        victimName: KF(IF.wire[2]),
        headshot: IF.wire[4],
        killsThisLife: IF.wire[5],
        gold: IF.wire[6]
      }, IF.seq) : null
    }

    function Ac(FF) {
      let {
        store: cF
      } = FF;
      const IF = bc((0, DF.f)(cF, "tier"), 3500);
      return IF ? (0, LF.jsx)(ic, {
        tier: IF.wire[1],
        perk: IF.wire[2],
        icon: IF.wire[3]
      }, IF.seq) : null
    }

    function uc(FF) {
      let {
        victimName: cF,
        headshot: IF,
        killsThisLife: KF,
        gold: sF
      } = FF;
      const {
        t: AF
      } = (0, YF.F)(), uF = Kc[Math.min(KF, Kc.length - 1)];
      return (0, LF.jsxs)("div", {
        className: "CubeWarfareKillPop",
        children: [uF && (0, LF.jsx)("div", {
          className: "CubeWarfareMultiKill SmallTextBold",
          children: AF(uF)
        }), (0, LF.jsxs)("div", {
          className: "CubeWarfareKillLine SmallTextBold",
          children: [(0, LF.jsx)("span", {
            className: "CubeWarfareKillTag",
            children: AF("cubeWarfareHud:eliminated")
          }), (0, LF.jsx)("span", {
            className: "CubeWarfareKillName",
            children: cF
          })]
        }), (0, LF.jsxs)("div", {
          className: "CubeWarfareKillRewards",
          children: [sF > 0 && (0, LF.jsxs)("span", {
            className: "CubeWarfareReward Gold SmallTextBold",
            children: [`+${sF}`, (0, LF.jsx)(kF.b, {
              name: "coins",
              className: "CubeWarfareCoin"
            })]
          }), IF && (0, LF.jsxs)("span", {
            className: "CubeWarfareReward Headshot SmallTextBold",
            children: [(0, LF.jsx)(kF.b, {
              name: "crosshairs"
            }), AF("shootingOverlays:headshot")]
          })]
        })]
      })
    }

    function ic(FF) {
      let {
        tier: cF,
        perk: IF,
        icon: KF
      } = FF;
      const {
        t: sF
      } = (0, YF.F)();
      return (0, LF.jsxs)("div", {
        className: "CubeWarfareTierBanner",
        children: [(0, LF.jsx)("div", {
          className: "CubeWarfareTierIcon",
          children: (0, LF.jsx)(kF.b, {
            name: KF || "crosshairs"
          })
        }), (0, LF.jsxs)("div", {
          children: [(0, LF.jsx)("div", {
            className: "CubeWarfareTierTitle",
            children: sF("cubeWarfareHud:tierReached", {
              tier: cF
            })
          }), (0, LF.jsx)("div", {
            className: "CubeWarfareTierPerk SmallTextBold",
            children: IF ? sF("cubeWarfareHud:perkActive", {
              perk: IF
            }) : sF("cubeWarfareHud:noPerk")
          })]
        })]
      })
    }

    function bc(FF, cF) {
      return (0, Ic.b)(FF ? FF.at + cF : 0), FF && performance.now() - FF.at < cF ? FF : null
    }
    var oc = IF(3761);

    function rc() {
      var FF, cF;
      const IF = null === (FF = (0, oc.e)("currencyAmounts")) || void 0 === FF || null === (cF = FF.gold) || void 0 === cF ? void 0 : cF.amount,
        [sF, AF] = (0, KF.useState)(0),
        uF = (0, KF.useRef)(IF);
      return (0, KF.useEffect)((() => {
        void 0 !== IF && void 0 !== uF.current && IF > uF.current && AF((FF => FF + 1)), uF.current = IF
      }), [IF]), void 0 === IF ? null : (0, LF.jsx)(vF.i, {
        placement: "statBars",
        children: (0, LF.jsxs)("div", {
          className: GF()("CubeWarfareWallet SmallTextBold", {
            Bump: sF > 0
          }),
          children: [(0, LF.jsx)(kF.b, {
            name: "coins",
            className: "CubeWarfareCoin"
          }), IF]
        }, sF)
      })
    }

    function Gc(FF) {
      let {
        endsAt: cF
      } = FF;
      return 0 === cF ? null : (0, LF.jsx)(Qc, {
        endsAt: cF
      }, cF)
    }

    function kc(FF) {
      let {
        endsAt: cF
      } = FF;
      return (0, Ic.b)(cF), cF <= performance.now() ? null : (0, LF.jsx)("div", {
        className: "CubeWarfareProtectionEdge"
      })
    }

    function Qc(FF) {
      let {
        endsAt: cF
      } = FF;
      const {
        t: IF
      } = (0, YF.F)(), [sF] = (0, KF.useState)((() => Math.max(0, cF - performance.now())));
      return (0, Ic.b)(cF), cF <= performance.now() ? null : (0, LF.jsxs)("div", {
        className: "CubeWarfareProtection",
        children: [(0, LF.jsx)(kF.b, {
          name: "shield-halved",
          className: "CubeWarfareProtectionIcon"
        }), (0, LF.jsxs)("div", {
          className: "CubeWarfareProtectionText SmallTextBold",
          children: [IF("cubeWarfareHud:spawnProtected"), (0, LF.jsx)("small", {
            children: IF("cubeWarfareHud:spawnProtectedHint")
          })]
        }), (0, LF.jsx)("div", {
          className: "CubeWarfareProtectionDrain",
          style: {
            "--cubeWarfareDrainMs": `${sF}ms`
          }
        })]
      })
    }
    var Yc = IF(42344),
      zc = IF(2257);
    const Bc = FF => {
      var cF;
      const IF = null === (cF = FF.attributes.customAttributes) || void 0 === cF ? void 0 : cF.shotsLeft;
      return "number" === typeof IF && FF.clipSize ? (0, LF.jsx)(Jc, {
        item: FF,
        shotsLeft: IF,
        clipSize: FF.clipSize
      }) : null
    };

    function Jc(FF) {
      let {
        item: cF,
        shotsLeft: IF,
        clipSize: sF
      } = FF;
      const {
        t: AF
      } = (0, YF.F)(), uF = function(FF, cF, IF) {
        const [sF, AF] = (0, KF.useState)(null), uF = (0, KF.useRef)(FF), iF = (0, KF.useRef)(0);
        return (0, hF.e)("middleScreenBarInitiate", (FF => {
          let {
            duration: IF
          } = FF;
          IF >= 400 && uF.current < cF && AF({
            key: ++iF.current,
            ms: IF
          })
        })), (0, hF.e)("middleScreenBarRemove", (() => {
          AF(null)
        })), (0, KF.useEffect)((() => {
          const cF = FF > uF.current;
          uF.current = FF, cF && AF(null)
        }), [FF]), (0, KF.useEffect)((() => {
          AF(null)
        }), [IF]), (0, KF.useEffect)((() => {
          if (!sF) return;
          const FF = window.setTimeout((() => {
            AF(null)
          }), sF.ms);
          return () => {
            window.clearTimeout(FF)
          }
        }), [sF]), sF
      }(IF, sF, cF.instance), iF = IF <= Math.ceil(.25 * sF);
      return (0, LF.jsx)(vF.i, {
        placement: "statBars",
        children: (0, LF.jsxs)("div", {
          className: GF()("CubeWarfareAmmo", {
            Low: iF,
            Reloading: null !== uF
          }),
          children: [null === uF && (0, LF.jsxs)(LF.Fragment, {
            children: [(0, LF.jsx)("span", {
              className: "CubeWarfareAmmoMag SmallTextBold",
              children: IF
            }), (0, LF.jsx)("span", {
              className: "CubeWarfareAmmoClip SmallTextBold",
              children: `/ ${sF}`
            })]
          }), null !== uF && (0, LF.jsxs)("span", {
            className: "CubeWarfareAmmoReloading SmallTextBold",
            children: [AF("cubeWarfareHud:reloading"), (0, LF.jsx)("i", {
              className: "CubeWarfareAmmoReloadBar",
              style: {
                "--cubeWarfareReloadMs": `${uF.ms}ms`
              }
            }, uF.key)]
          }), (0, LF.jsx)("span", {
            className: "CubeWarfareAmmoGun",
            children: (0, LF.jsx)(ZF.c, {
              itemName: cF.name,
              amount: 0,
              gunTransform: "none"
            })
          }), iF && null === uF && (0, LF.jsx)(zc.d, {
            noaAction: "ReloadGun",
            className: "CubeWarfareAmmoKey",
            padHidesKey: !0
          })]
        })
      })
    }

    function Sc(FF) {
      let {
        store: cF
      } = FF;
      const IF = (0, DF.f)(cF, "hud"),
        sF = (0, DF.f)(cF, "leaderboard"),
        AF = (0, BF.n)();
      ! function(FF) {
        (0, KF.useEffect)((() => {
          const cF = (0, mF.s)({
              headshot: (cF, IF) => {
                var KF;
                const sF = performance.now(),
                  AF = FF.get("killfeed").findLast((FF => {
                    let {
                      at: KF,
                      wire: AF
                    } = FF;
                    return AF[0] === cF && AF[1] === IF && sF - KF < 3e3
                  }));
                return null !== (KF = null === AF || void 0 === AF ? void 0 : AF.wire[3]) && void 0 !== KF && KF
              },
              streakLabel: FF => `\xd7${FF}`
            }),
            IF = (0, mF.r)(Bc);
          return () => {
            cF(), IF()
          }
        }), [FF])
      }(cF);
      const uF = IF.wire;
      if (!uF || "match" !== uF[1] || AF) return null;
      const iF = !uF[7];
      return (0, LF.jsxs)("div", {
        className: "CubeWarfareHud",
        children: [(0, LF.jsx)(NF, {
          wire: uF,
          endsAt: IF.endsAt,
          leaderboard: sF
        }), iF && (0, LF.jsxs)(LF.Fragment, {
          children: [(0, LF.jsx)(Fc, {
            wire: uF
          }), (0, LF.jsx)(Vc, {
            store: cF,
            protectionEndsAt: IF.spawnProtectionEndsAt
          }), (0, LF.jsx)(rc, {}), (0, LF.jsx)(kc, {
            endsAt: IF.spawnProtectionEndsAt
          })]
        })]
      })
    }

    function Vc(FF) {
      let {
        store: cF,
        protectionEndsAt: IF
      } = FF;
      const {
        isTouchScreen: KF
      } = (0, UF.n)(["isTouchScreen"]), sF = (0, hF.g)("aimingOverlay", "none"), AF = (0, LF.jsx)(Gc, {
        endsAt: IF
      }), uF = (0, LF.jsx)(Ac, {
        store: cF
      }), iF = (0, LF.jsx)(sc, {
        store: cF
      });
      if (!KF) return (0, LF.jsxs)(Yc.b, {
        place: "OverHotbar",
        children: [AF, uF, iF]
      });
      const bF = "sniper" === sF;
      return (0, LF.jsxs)(LF.Fragment, {
        children: [(0, LF.jsxs)(Yc.b, {
          place: "AboveCrosshair",
          hidden: bF,
          children: [AF, iF]
        }), (0, LF.jsx)(Yc.b, {
          place: "BelowCrosshair",
          hidden: bF,
          children: uF
        })]
      })
    }
    var tc = IF(42363),
      Rc = IF(440),
      pc = IF(1714),
      fc = IF(42372),
      Mc = IF(42356);

    function ec(FF) {
      var cF;
      let {
        store: IF,
        variation: KF,
        state: sF
      } = FF;
      const {
        t: AF
      } = (0, YF.F)(), uF = (0, DF.f)(IF, "death"), iF = (0, DF.f)(IF, "leaderboard"), bF = (0, BF.p)(), oF = (0, Mc.h)(uF, sF.alive), [, rF, GF, QF, zF, JF, tF, RF, pF] = null !== oF && void 0 !== oF ? oF : [], fF = "player" === rF && "" !== GF, MF = null === (cF = iF.find((FF => FF[0] === GF))) || void 0 === cF ? void 0 : cF[2];
      return (0, LF.jsxs)("div", {
        className: "ShootingDeathCard MatchDeathCard",
        style: {
          "--team": fF && MF ? VF(MF, KF) : void 0
        },
        children: [(0, LF.jsx)(fc.b, {
          killerId: fF && null !== GF && void 0 !== GF ? GF : null,
          eyebrow: fF && AF(`${SF}killedBy`),
          title: fF ? bF(null !== QF && void 0 !== QF ? QF : "") : AF(Dc(rF)),
          detail: zF && (0, LF.jsxs)(LF.Fragment, {
            children: [(0, LF.jsx)("span", {
              className: "ShootingDeathGun",
              children: (0, LF.jsx)(ZF.c, {
                itemName: zF,
                amount: 0,
                gunTransform: "none"
              })
            }), (0, LF.jsx)("span", {
              children: zF
            }), JF && (0, LF.jsxs)("span", {
              className: "ShootingDeathHeadshot",
              children: [(0, LF.jsx)(kF.b, {
                name: "crosshairs"
              }), " ", AF(`${SF}headshot`)]
            })]
          }),
          state: sF
        }), oF && (0, LF.jsxs)("div", {
          className: "ShootingDeathLife",
          children: [(0, LF.jsx)(BF.l, {
            value: String(tF),
            label: AF(`${SF}killsThisLife`)
          }), (0, LF.jsx)(BF.l, {
            icon: (0, LF.jsx)(kF.b, {
              name: "crosshairs"
            }),
            value: String(RF),
            label: AF(`${SF}streakPoints`)
          }), (0, LF.jsx)(BF.l, {
            icon: (0, LF.jsx)(kF.b, {
              name: "coins"
            }),
            value: `+${pF}`,
            label: AF(`${SF}goldEarned`),
            gold: !0
          })]
        }), (0, LF.jsxs)("div", {
          className: "ShootingDeathActions",
          children: [(0, LF.jsx)(pc.e, {
            className: "ShootingDeathLoadout",
            onClick: () => {
              UF.c.set({
                openEverythingMenuName: Rc.q.SHOP
              })
            },
            touchPressOn: "pointerup",
            children: (0, LF.jsxs)("span", {
              className: "ShootingDeathLoadoutText",
              children: [AF(`${SF}changeLoadout`), (0, LF.jsx)(zc.d, {
                noaAction: "OpenShop",
                padHidesKey: !0
              })]
            })
          }), (0, LF.jsx)("div", {
            className: "ShootingDeathStatus FullyFancyText",
            children: sF.status
          })]
        })]
      })
    }

    function Dc(FF) {
      switch (FF) {
        case "self":
          return `${SF}diedSelf`;
        case "void":
          return `${SF}diedVoid`;
        default:
          return "respawnPage:youDied"
      }
    }
    var Lc = IF(2361);
    const Cc = [1, 0, 2],
      xc = [`${SF}place1`, `${SF}place2`, `${SF}place3`],
      ac = [`${SF}place1Short`, `${SF}place2Short`, `${SF}place3Short`],
      qc = {
        streak: `${SF}reasonTimeUp_streak`,
        diamonds: `${SF}reasonTimeUp_diamonds`,
        kills: `${SF}reasonTimeUp_kills`
      },
      Pc = {
        streak: null,
        diamonds: `${SF}reasonTarget_diamonds`,
        kills: `${SF}reasonTarget_kills`
      };

    function Tc(FF) {
      let {
        store: cF
      } = FF;
      const IF = (0, DF.f)(cF, "roundEnd"),
        KF = (0, DF.f)(cF, "hud").wire,
        sF = (0, Lc.h)("localPlayerAlive"),
        AF = (0, QF.f)(IF.lobbyAt),
        uF = (0, BF.n)();
      return "roundEnd" !== IF.wire[0] || !KF || !sF || AF <= 0 || uF ? null : (0, LF.jsx)(dc, {
        wire: IF.wire,
        hud: KF,
        lobbyAt: IF.lobbyAt,
        secondsLeft: AF
      }, IF.lobbyAt)
    }
    const dc = (0, KF.memo)((function(FF) {
      let {
        wire: cF,
        hud: IF,
        lobbyAt: sF,
        secondsLeft: AF
      } = FF;
      const {
        t: uF
      } = (0, YF.F)(), [iF] = (0, KF.useState)((() => Math.max(0, sF - performance.now()))), bF = (0, BF.p)(), [, oF, rF, QF, , zF, JF, VF, pF, fF, , MF, DF, CF, xF, aF, qF, PF] = cF, [, , TF, dF, , XF, yF, lF] = IF, HF = "tdm" === TF, OF = FF => FF === yF ? uF(`${SF}teamYours`, {
        team: uF(RF[FF])
      }) : uF(RF[FF]);
      return (0, LF.jsxs)("div", {
        className: GF()("ShootingResults", "win" === oF ? "Won" : "Lost"),
        style: {
          "--lobbyMs": `${PF}ms`,
          "--lobbyElapsedMs": `${Math.max(0,PF-iF)}ms`
        },
        children: [(0, LF.jsx)(BF.h, {
          children: Xc(uF, cF, HF, lF, bF)
        }), (0, LF.jsxs)("div", {
          className: "ShootingResultsScore FullyFancyText",
          children: [HF && (0, LF.jsxs)(LF.Fragment, {
            children: [(0, LF.jsx)("span", {
              className: "ShootingResultsTeam",
              children: OF("Red")
            }), (0, LF.jsx)("b", {
              style: tF("Red", "tdm"),
              children: VF
            }), (0, LF.jsx)("span", {
              className: "ShootingResultsDash",
              children: "\u2013"
            }), (0, LF.jsx)("b", {
              style: tF("Blue", "tdm"),
              children: pF
            }), (0, LF.jsx)("span", {
              className: "ShootingResultsTeam",
              children: OF("Blue")
            })]
          }), !HF && ("win" === oF || "" !== zF) && (0, LF.jsxs)(LF.Fragment, {
            children: [(0, LF.jsx)("span", {
              className: "ShootingResultsTeam",
              children: "win" === oF ? uF(`${SF}youWonWith`) : uF(`${SF}playerWonWith`, {
                name: bF(zF)
              })
            }), (0, LF.jsx)("b", {
              style: tF(QF, "ffa"),
              children: fF
            })]
          })]
        }), (0, LF.jsx)("div", {
          className: "ShootingResultsWhy SmallTextBold",
          children: yc(uF, JF, HF, eF(dF), XF)
        }), MF.length > 0 && (0, LF.jsx)("div", {
          className: "ShootingResultsPodium",
          children: Cc.filter((FF => FF < MF.length)).map((FF => (0, LF.jsx)(lc, {
            entry: MF[FF],
            place: FF,
            mvp: MF[FF][0] === DF,
            tdm: HF
          }, FF)))
        }), !lF && (0, LF.jsxs)("div", {
          className: "ShootingResultsYou",
          children: [(0, LF.jsx)(BF.l, {
            value: String(CF),
            label: uF(`${SF}kills`)
          }), (0, LF.jsx)(BF.l, {
            value: String(xF),
            label: uF(`${SF}deaths`)
          }), (0, LF.jsx)(BF.l, {
            icon: (0, LF.jsx)(kF.b, {
              name: "crosshairs"
            }),
            value: String(aF),
            label: uF(`${SF}bestStreak`)
          }), (0, LF.jsx)(BF.l, {
            icon: (0, LF.jsx)(kF.b, {
              name: "coins"
            }),
            value: `+${qF}`,
            label: uF(`${SF}goldEarned`),
            gold: !0
          })]
        }), (0, LF.jsxs)("div", {
          className: "ShootingResultsNext SmallTextBold",
          children: [(0, LF.jsx)("span", {
            children: uF(`${SF}backToLobby`, {
              seconds: String(AF)
            })
          }), (0, LF.jsx)("span", {
            className: "ShootingResultsBar",
            children: (0, LF.jsx)("i", {})
          })]
        })]
      })
    }));

    function Xc(FF, cF, IF, KF, sF) {
      const [, AF, uF, iF, , bF] = cF;
      return KF && IF ? FF(`${SF}teamWins`, {
        team: fF(iF) ? FF(RF[iF]) : iF
      }) : KF ? "" === bF ? FF(`${SF}matchOver`) : FF(`${SF}playerWins`, {
        name: sF(bF)
      }) : "win" === AF ? FF(`${SF}victory`) : IF || 0 === uF ? FF(`${SF}defeat`) : uF <= xc.length ? FF(xc[uF - 1]) : FF(`${SF}placeNth`, {
        place: String(uF)
      })
    }

    function yc(FF, cF, IF, KF, sF) {
      switch (cF) {
        case "timeUp":
          return FF(qc[KF]);
        case "target": {
          const cF = Pc[KF];
          return cF && sF > 0 ? FF(cF, {
            target: String(sF)
          }) : FF(`${SF}reasonTarget`)
        }
        case "lastTeam":
          return FF(IF ? `${SF}reasonLastTeam` : `${SF}reasonLastPlayer`)
      }
    }

    function lc(FF) {
      let {
        entry: cF,
        place: IF,
        mvp: KF,
        tdm: sF
      } = FF;
      const {
        t: AF
      } = (0, YF.F)(), uF = (0, BF.p)(), [iF, bF, oF, rF, QF] = cF, zF = (0, BF.m)();
      return (0, LF.jsxs)("div", {
        className: GF()("ShootingPodiumCard", `Place${IF+1}`, {
          Mvp: KF,
          Mine: iF === zF,
          Team: sF
        }),
        style: sF ? tF(oF, "tdm") : void 0,
        children: [KF && (0, LF.jsx)("span", {
          className: "ShootingPodiumCrown",
          children: (0, LF.jsx)(kF.b, {
            name: "crown"
          })
        }), (0, LF.jsx)("div", {
          className: "ShootingPodiumHead",
          children: (0, LF.jsx)(BF.e, {
            playerId: iF
          })
        }), (0, LF.jsxs)("div", {
          className: "ShootingPodiumPlace SmallTextBold",
          children: [AF(ac[IF]), KF && ` \xb7 ${AF(`${SF}mvp`)}`]
        }), (0, LF.jsx)("div", {
          className: "ShootingPodiumName SmallTextBold",
          children: uF(bF)
        }), (0, LF.jsx)("div", {
          className: "ShootingPodiumStats SmallTextBold",
          children: AF(`${SF}podiumStats`, {
            kills: String(rF),
            score: String(QF)
          })
        })]
      })
    }

    function Hc(FF) {
      var cF, IF;
      let {
        store: sF,
        variation: AF
      } = FF;
      const iF = "lobby" !== (null !== (cF = null === (IF = (0, DF.f)(sF, "hud").wire) || void 0 === IF ? void 0 : IF[1]) && void 0 !== cF ? cF : "lobby");
      return (0, tc.b)(iF), (0, KF.useEffect)((() => (0, uF.X)((FF => (0, LF.jsx)(ec, {
        store: sF,
        variation: AF,
        state: FF
      })))), [sF, AF]), (0, LF.jsx)(Tc, {
        store: sF
      })
    }

    function Oc(FF) {
      return (0, LF.jsxs)(LF.Fragment, {
        children: [(0, LF.jsx)(Sc, {
          ...FF
        }), (0, LF.jsx)(Hc, {
          ...FF
        }), (0, LF.jsx)(HF, {
          ...FF
        })]
      })
    }
    const Uc = "CubeWarfareUi",
      hc = "CubeWarfareFfa",
      mc = function(FF, cF, IF, AF) {
        let {
          localPlayerId: rF
        } = AF;
        const GF = new dF,
          kF = "tdm" === IF ? "tdm" : "ffa";
        let QF = null,
          YF = null,
          zF = null;
        return {
          onCreate: FF => {
            document.body.classList.add(Uc), document.body.classList.toggle(hc, "ffa" === kF), YF = new bF.d(FF, rF), zF = (0, oF.e)(FF), QF = (0, uF.Y)((0, KF.createElement)(KF.Fragment, null, (0, KF.createElement)(iF.e, {
              controller: YF
            }), (0, KF.createElement)(Oc, {
              store: GF,
              votes: zF,
              variation: kF
            })), {
              content: (0, KF.createElement)(aF, {
                store: GF,
                variation: kF
              })
            })
          },
          onClose: () => {
            var FF, cF, IF;
            document.body.classList.remove(Uc, hc), null === (FF = QF) || void 0 === FF || FF(), QF = null, null === (cF = YF) || void 0 === cF || cF.dispose(), YF = null, null === (IF = zF) || void 0 === IF || IF.dispose(), zF = null
          },
          onAfterRender: (FF, cF) => {
            var IF;
            null === (IF = YF) || void 0 === IF || IF.frame(cF.cameraHeading)
          },
          onReceivedMessageFromServer: (FF, cF) => {
            if (GF.OG(FF, cF), FF === sF) {
              var IF;
              const FF = GF.get("lobby").wire;
              null === (IF = zF) || void 0 === IF || IF.onCards("lobby" === FF[0] ? FF[9] : [])
            }
          }
        }
      }
  },
  42344: (FF, cF, IF) => {
    IF.d(cF, {
      b: () => iF
    });
    var KF = IF(1294),
      sF = IF.n(KF),
      AF = IF(39651),
      uF = IF(1490);

    function iF(FF) {
      let {
        place: cF,
        hidden: IF = !1,
        children: KF
      } = FF;
      return "OverHotbar" !== cF ? (0, uF.jsx)("div", {
        className: sF()("ClientGameCentreSlot", cF, {
          Hidden: IF
        }),
        children: KF
      }) : (0, uF.jsx)(AF.i, {
        children: (0, uF.jsx)("div", {
          className: "ClientGameOverHotbar",
          children: (0, uF.jsx)("div", {
            className: "ClientGameCentreSlot OverHotbar",
            children: KF
          })
        })
      })
    }
  },
  42561: (FF, cF, IF) => {
    IF.d(cF, {
      e: () => AF
    });
    var KF = IF(83),
      sF = IF(1490);
    const AF = (0, KF.memo)((function(FF) {
      let {
        controller: cF
      } = FF;
      return (0, sF.jsxs)("div", {
        className: "DamageFeedback",
        ref: cF.bindElement,
        children: [(0, sF.jsx)("div", {
          className: "DamageFeedbackLow",
          children: (0, sF.jsx)("div", {
            className: "DamageFeedbackShade"
          })
        }), (0, sF.jsx)("div", {
          className: "DamageFeedbackArcs"
        })]
      })
    }))
  },
  42553: (FF, cF, IF) => {
    IF.d(cF, {
      d: () => iF
    });
    var KF = IF(34);
    const sF = "DamageFeedbackArcsShown",
      AF = .45,
      uF = .2;
    class iF {
      constructor(FF, cF) {
        let {
          arcs: IF = !0,
          edgeGlow: sF = !0,
          lowHealthShade: AF = !0,
          enabled: uF = !0
        } = arguments.length > 2 && void 0 !== arguments[2] ? arguments[2] : {};
        this.api = FF, this.localPlayerId = cF, this.root = null, this.lowLayer = null, this.arcLayer = null, this.arcs = [], this.flashes = [], this.lastHealthPool = null, this.lastDrop = {
          frac: 0,
          at: -1 / 0
        }, this.maxHealth = null, this.uA = 1, this.dead = !1, this.enabled = void 0, this.parts = void 0, this.cameraHeading = 0, this.token = void 0, this.readHealth = NaN, this.readShield = NaN, this.readMaxHealth = NaN, this.bindElement = FF => {
          var cF, IF;
          this.clearHits(), this.root = FF, this.lowLayer = null !== (cF = null === FF || void 0 === FF ? void 0 : FF.querySelector(".DamageFeedbackLow")) && void 0 !== cF ? cF : null, this.arcLayer = null !== (IF = null === FF || void 0 === FF ? void 0 : FF.querySelector(".DamageFeedbackArcs")) && void 0 !== IF ? IF : null, this.showRoot(), this.drawLow()
        }, this.parts = {
          arcs: IF,
          edgeGlow: sF,
          lowHealthShade: AF
        }, this.enabled = uF, this.token = KF.k.subscribe("damagedByOtherPlayer", (FF => {
          let {
            direction: cF,
            sA: IF
          } = FF;
          this.onHurt(cF, IF)
        })), this.syncHealth(), this.showCustomDamage()
      }
      pR(FF) {
        FF !== this.enabled && (this.enabled = FF, this.showCustomDamage(), FF || this.clearHits(), this.showRoot())
      }
      frame(FF) {
        this.syncHealth(), this.cameraHeading = FF;
        for (const cF of this.arcs) this.drawArcAngle(cF)
      }
      dispose() {
        KF.k.unsubscribe(this.token), this.clearHits(), document.body.classList.remove(sF)
      }
      showCustomDamage() {
        document.body.classList.toggle(sF, this.enabled && this.parts.arcs)
      }
      showRoot() {
        this.root && (this.root.style.display = this.enabled ? "" : "none")
      }
      syncHealth() {
        const FF = this.api.getClientOption(this.localPlayerId, "_health"),
          cF = this.api.getClientOption(this.localPlayerId, "_shield"),
          IF = this.api.getClientOption(this.localPlayerId, "_totalMaxHealth");
        if (Object.is(FF, this.readHealth) && Object.is(cF, this.readShield) && Object.is(IF, this.readMaxHealth)) return;
        if (this.readHealth = FF, this.readShield = cF, this.readMaxHealth = IF, null === FF || void 0 === FF || !IF) return this.lastHealthPool = null, this.maxHealth = null, this.uA = 1, this.dead = !1, void this.drawLow();
        const KF = FF + (null !== cF && void 0 !== cF ? cF : 0);
        if (null !== this.lastHealthPool && KF < this.lastHealthPool) {
          const FF = performance.now(),
            cF = (this.lastHealthPool - KF) / IF;
          this.lastDrop = FF - this.lastDrop.at < 300 ? {
            frac: this.lastDrop.frac + cF,
            at: this.lastDrop.at
          } : {
            frac: cF,
            at: FF
          }
        }
        this.dead = FF <= 0, this.dead && this.clearHits(), this.lastHealthPool = KF, this.maxHealth = IF, this.uA = FF > 0 ? FF / IF : 1, this.drawLow()
      }
      onHurt(FF, cF) {
        if (this.syncHealth(), this.dead || !this.enabled) return;
        const IF = Math.min(1, this.takeDamageFrac(cF) / .3);
        null !== FF && this.parts.arcs && this.showArc(FF, IF), this.parts.edgeGlow && this.flashEdge(null === FF ? null : FF - this.cameraHeading, .4 + .6 * IF)
      }
      takeDamageFrac(FF) {
        if (void 0 !== FF && this.maxHealth) return FF / this.maxHealth;
        if (performance.now() - this.lastDrop.at >= 300) return .12;
        const {
          frac: cF
        } = this.lastDrop;
        return this.lastDrop = {
          frac: 0,
          at: -1 / 0
        }, cF
      }
      drawLow() {
        if (!this.lowLayer || !this.parts.lowHealthShade) return;
        const FF = oF((AF - this.uA) / .25),
          cF = oF((uF - this.uA) / .15000000000000002),
          IF = this.uA < AF;
        this.lowLayer.classList.toggle("Active", IF), this.lowLayer.classList.toggle("Critical", this.uA < uF), this.lowLayer.style.opacity = String(IF ? .55 + .3 * FF + .15 * cF : 0)
      }
      showArc(FF, cF) {
        var IF, KF;
        if (!this.arcLayer) return;
        let sF = this.arcs.find((cF => bF(cF.direction, FF) < .6));
        if (!sF) {
          const cF = document.createElement("div");
          cF.className = "DamageFeedbackArc", cF.appendChild(document.createElement("div")).className = "DamageFeedbackArcBand", this.arcLayer.appendChild(cF), sF = {
            element: cF,
            direction: FF,
            drawnAngle: null,
            fade: null,
            pop: null
          }, this.arcs.push(sF)
        }
        sF.direction = FF, this.drawArcAngle(sF);
        const AF = sF.fade ? Number(getComputedStyle(sF.element).opacity) : 0;
        null === (IF = sF.fade) || void 0 === IF || IF.cancel(), null === (KF = sF.pop) || void 0 === KF || KF.cancel(), sF.element.style.opacity = "1";
        const uF = sF.element.animate([{
          opacity: AF
        }, {
          opacity: 1
        }], 144);
        sF.fade = uF, sF.pop = sF.element.animate([{
          scale: 1.1 + (1.16 - 1.1) * cF
        }, {
          scale: 1
        }], {
          duration: 160,
          easing: "cubic-bezier(0.2, 0.7, 0.3, 1)"
        });
        const iF = sF;
        uF.onfinish = () => {
          if (iF.fade !== uF) return;
          const FF = iF.element.animate([{
            opacity: 1
          }, {
            opacity: 0
          }], {
            delay: 936,
            duration: 864,
            easing: "cubic-bezier(0.4, 0, 0.7, 1)",
            fill: "forwards"
          });
          FF.startTime = uF.startTime, iF.fade = FF, FF.onfinish = () => {
            iF.fade === FF && (iF.element.remove(), rF(this.arcs, iF))
          }
        }
      }
      drawArcAngle(FF) {
        const cF = FF.direction - this.cameraHeading;
        (null === FF.drawnAngle || Math.abs(cF - FF.drawnAngle) > .005) && (FF.drawnAngle = cF, FF.element.style.rotate = `${cF}rad`)
      }
      flashEdge(FF, cF) {
        var IF, KF, sF;
        if (!this.root) return;
        let AF = this.flashes.find((cF => null === cF.angle || null === FF ? cF.angle === FF : bF(cF.angle, FF) < .5));
        if (!AF) {
          const cF = document.createElement("div");
          cF.className = "DamageFeedbackFlash";
          const IF = cF.appendChild(document.createElement("div"));
          IF.className = "DamageFeedbackFlashGlow", this.root.insertBefore(cF, this.arcLayer), AF = {
            element: cF,
            glow: IF,
            angle: FF,
            level: 0,
            animation: null
          }, this.flashes.push(AF)
        }
        const uF = null === (IF = AF.animation) || void 0 === IF || null === (KF = IF.effect) || void 0 === KF ? void 0 : KF.getComputedTiming().progress,
          iF = null === uF || void 0 === uF ? 0 : AF.level * (1 - uF);
        AF.level = Math.min(1, Math.max(cF, iF + .6 * cF)), AF.angle = FF;
        const {
          x: oF,
          y: GF,
          rx: kF,
          ry: QF
        } = function(FF, cF) {
          const IF = window.innerWidth,
            KF = window.innerHeight;
          if (null === FF) return {
            x: IF / 2,
            y: KF / 2,
            rx: 0,
            ry: 0
          };
          const sF = Math.sin(FF),
            AF = -Math.cos(FF),
            uF = IF / 2 / Math.max(1e-6, Math.abs(sF)),
            iF = KF / 2 / Math.max(1e-6, Math.abs(AF)),
            bF = Math.min(uF, iF),
            oF = Math.round(IF / 2 + sF * bF),
            rF = Math.round(KF / 2 + AF * bF),
            GF = KF / 100 * (.85 + .25 * cF),
            kF = uF <= iF,
            QF = Math.round((kF ? 30 : 74) * GF),
            YF = Math.round((kF ? 58 : 26) * GF);
          return {
            x: oF,
            y: rF,
            rx: QF,
            ry: YF
          }
        }(FF, AF.level), {
          style: YF
        } = AF.glow;
        AF.glow.classList.toggle("Everywhere", null === FF), YF.setProperty("--glowX", `${oF}px`), YF.setProperty("--glowY", `${GF}px`), YF.setProperty("--glowRx", `${kF}px`), YF.setProperty("--glowRy", `${QF}px`), AF.element.style.transformOrigin = `${oF}px ${GF}px`, null === (sF = AF.animation) || void 0 === sF || sF.cancel();
        const zF = AF.element.animate([{
          opacity: 0,
          scale: .82,
          easing: "cubic-bezier(0.2, 0.8, 0.3, 1)"
        }, {
          opacity: AF.level,
          scale: 1,
          offset: .12,
          easing: "linear"
        }, {
          opacity: .8 * AF.level,
          offset: .38,
          easing: "cubic-bezier(0.4, 0, 0.7, 1)"
        }, {
          opacity: 0,
          scale: .92
        }], {
          duration: 520 + 180 * AF.level
        });
        AF.animation = zF;
        const BF = AF;
        zF.onfinish = () => {
          BF.animation === zF && (BF.element.remove(), rF(this.flashes, BF))
        }
      }
      clearHits() {
        for (const KF of this.arcs) {
          var FF, cF;
          null === (FF = KF.fade) || void 0 === FF || FF.cancel(), KF.fade = null, null === (cF = KF.pop) || void 0 === cF || cF.cancel(), KF.element.remove()
        }
        this.arcs.length = 0;
        for (const KF of this.flashes) {
          var IF;
          null === (IF = KF.animation) || void 0 === IF || IF.cancel(), KF.element.remove()
        }
        this.flashes.length = 0
      }
    }

    function bF(FF, cF) {
      return Math.abs(Math.atan2(Math.sin(FF - cF), Math.cos(FF - cF)))
    }

    function oF(FF) {
      return Math.max(0, Math.min(1, FF))
    }

    function rF(FF, cF) {
      const IF = FF.indexOf(cF); - 1 !== IF && FF.splice(IF, 1)
    }
  },
  42328: (FF, cF, IF) => {
    IF.d(cF, {
      c: () => uF
    });
    var KF = IF(2361),
      sF = IF(42313),
      AF = IF(1490);

    function uF(FF) {
      let {
        status: cF,
        cards: IF
      } = FF;
      const uF = (0, KF.h)("localPlayerAlive");
      return (0, sF.n)() ? null : (0, AF.jsxs)(AF.Fragment, {
        children: [cF, uF && IF]
      })
    }
  },
  42330: (FF, cF, IF) => {
    IF.d(cF, {
      c: () => zF,
      g: () => JF,
      j: () => QF,
      n: () => BF
    });
    var KF = IF(83),
      sF = IF(1294),
      AF = IF.n(sF),
      uF = IF(1625),
      iF = IF(36654),
      bF = IF(39684),
      oF = IF(26),
      rF = IF(1393),
      GF = IF(1490);
    const kF = 10;

    function QF(FF) {
      let {
        waiting: cF,
        startsAt: IF,
        children: sF
      } = FF;
      const [AF, uF] = (0, KF.useState)(null), [bF, oF] = (0, KF.useState)(null), {
        top: rF
      } = (0, iF.r)(AF, bF);
      return (0, GF.jsx)("div", {
        ref: oF,
        className: "LobbyStatusContainer",
        style: null === rF ? void 0 : {
          top: rF
        },
        children: (0, GF.jsxs)("div", {
          ref: uF,
          className: "LobbyStatus",
          children: [(0, GF.jsx)(YF, {
            waiting: cF,
            startsAt: IF
          }), void 0 !== sF && (0, GF.jsx)("div", {
            className: "LobbyStatusRow",
            children: sF
          })]
        })
      })
    }

    function YF(FF) {
      let {
        waiting: cF,
        startsAt: IF
      } = FF;
      const {
        t: KF
      } = (0, rF.F)(), sF = (0, bF.f)(cF ? 0 : IF);
      return (0, GF.jsxs)("div", {
        className: "LobbyCountdown",
        children: [cF && (0, GF.jsx)("span", {
          className: "LobbyCountdownLabel",
          children: KF("clientGameLobby:waiting")
        }), !cF && (0, GF.jsxs)(GF.Fragment, {
          children: [(0, GF.jsx)("span", {
            className: "LobbyCountdownLabel",
            children: KF("clientGameLobby:startingIn")
          }), (0, GF.jsx)("span", {
            className: AF()("LobbyCountdownTime", {
              Soon: sF < kF
            }),
            children: (0, bF.d)(sF)
          })]
        })]
      })
    }

    function zF(FF) {
      let {
        count: cF,
        cap: IF,
        mine: KF,
        style: sF,
        label: uF,
        className: iF,
        title: bF
      } = FF;
      const {
        t: oF
      } = (0, rF.F)();
      return (0, GF.jsxs)("span", {
        className: AF()("LobbyPad", iF, {
          Mine: KF,
          Full: cF >= IF
        }),
        style: sF,
        title: bF,
        children: [uF, (0, GF.jsx)("span", {
          className: "LobbyPadCount",
          children: oF("clientGameLobby:teamCount", {
            count: cF,
            cap: IF
          })
        })]
      })
    }

    function BF(FF) {
      let {
        onPad: cF
      } = FF;
      const {
        t: IF
      } = (0, rF.F)(), {
        isTouchScreen: KF
      } = (0, oF.n)(["isTouchScreen"]);
      return (0, GF.jsx)("span", {
        className: "LobbyTeamHint",
        children: IF(KF ? "clientGameLobby:teamHintTouch" : cF ? "clientGameLobby:teamHintSwitch" : "clientGameLobby:teamHintPick")
      })
    }

    function JF(FF) {
      let {
        count: cF,
        max: IF
      } = FF;
      const {
        t: KF
      } = (0, rF.F)();
      return (0, GF.jsxs)("span", {
        className: "LobbyPlayers",
        children: [(0, GF.jsx)(uF.b, {
          name: "user-group"
        }), KF("clientGameLobby:players", {
          count: cF,
          max: IF
        })]
      })
    }
  },
  42293: (FF, cF, IF) => {
    IF.d(cF, {
      c: () => uF,
      e: () => bF
    });
    var KF = IF(42300),
      sF = IF(41499),
      AF = IF(34);
    const uF = "clientGame:mapVote";
    class iF {
      constructor(FF, cF) {
        this.YG = FF, this.api = cF, this.view = {
          hidden: !1,
          pending: null
        }, this.unsent = !1, this.spacingTimer = null, this.cardsKey = "", this.pendingTimer = null, this.vote = FF => {
          this.unsent = !0, this.set({
            hidden: !0,
            pending: FF
          }), this.flush()
        }, this.setHidden = FF => {
          this.set({
            ...this.view,
            hidden: FF
          })
        }
      }
      getView() {
        return this.view
      }
      onCards(FF) {
        const cF = FF.map((FF => FF[0])).join("\n");
        if (cF !== this.cardsKey) return this.cardsKey = cF, this.unsent = !1, void this.set({
          hidden: !1,
          pending: null
        });
        const IF = this.view.pending;
        if (null === IF) return;
        const KF = FF.find((FF => FF[0] === IF));
        (!KF || KF[6] && !this.unsent) && (this.unsent = !1, this.set({
          ...this.view,
          pending: null
        }))
      }
      dispose() {
        this.clearPendingTimer(), null !== this.spacingTimer && (clearTimeout(this.spacingTimer), this.spacingTimer = null)
      }
      flush() {
        const FF = this.view.pending;
        this.unsent && null !== FF && null === this.spacingTimer && (this.unsent = !1, this.api.sendMessageToServer(KF.d, {
          lobbyMapKey: FF
        }), this.spacingTimer = setTimeout((() => {
          this.spacingTimer = null, this.flush()
        }), 1e3), this.clearPendingTimer(), this.pendingTimer = setTimeout((() => {
          this.pendingTimer = null, this.unsent || this.view.pending !== FF || this.set({
            ...this.view,
            pending: null
          })
        }), sF.c))
      }
      clearPendingTimer() {
        null !== this.pendingTimer && (clearTimeout(this.pendingTimer), this.pendingTimer = null)
      }
      set(FF) {
        this.view = FF, this.YG(FF)
      }
    }

    function bF(FF) {
      return new iF((FF => {
        AF.k.YG(uF, FF, !0)
      }), FF)
    }
  },
  42334: (FF, cF, IF) => {
    IF.d(cF, {
      b: () => hF
    });
    var KF = IF(83),
      sF = IF(1294),
      AF = IF.n(sF),
      uF = IF(42300),
      iF = IF(39651),
      bF = IF(1625),
      oF = IF(36460),
      rF = IF(2381),
      GF = IF(2373),
      kF = IF(6604),
      QF = IF(3675),
      YF = IF(2257),
      zF = IF(5869),
      BF = IF(4061),
      JF = IF(1710),
      SF = IF(1496),
      VF = IF(1509),
      tF = IF(26),
      RF = IF(2361),
      pF = IF(1393),
      fF = IF(1740),
      MF = IF(42293),
      eF = IF(3874),
      DF = IF(2454),
      LF = IF(5187),
      CF = IF(1307),
      xF = IF(34);
    const aF = 4,
      qF = 1e3,
      PF = [".LobbyStatus"],
      TF = [...PF, ".ChatIconWrapper", ".ChatInputWrapper"],
      dF = [...TF, ".InGameUi .TopRightIcons", ".InGameUi .TopRightElementsRight"],
      XF = [".BottomMiddleElements > *", "#clientGameHud-bottom > *", ".MiddleTextBottom .MiddleText", ".ControlsTutorialDiv"],
      yF = [...XF, ".HotBarContainer.Touch .TouchInventoryKey"];
    var lF = IF(1490);
    const HF = "mapVoteStrip",
      OF = 8;

    function UF() {
      const FF = (0, SF.p)();
      return 1 === FF.length && FF[0] === HF && ((0, SF.r)(HF), !0)
    }

    function hF(FF) {
      var cF, IF, sF, kF, QF;
      let {
        maps: SF,
        myVoteWeight: RF,
        votes: OF,
        imageDir: hF,
        mutationLabel: nF,
        className: ZF
      } = FF;
      const {
        t: jF
      } = (0, pF.F)(), NF = RF > 1, wF = (0, rF.e)(), EF = !NF && wF, [gF, WF] = (0, KF.useState)(null), vF = (0, JF.g)(MF.c, OF.getView()), {
        isTouchScreen: Fc,
        openInGameMenuName: cc,
        openEverythingMenuName: Ic,
        loadingOverlayVisible: Kc
      } = (0, tF.n)(["isTouchScreen", "openInGameMenuName", "openEverythingMenuName", "loadingOverlayVisible"]), sc = function(FF, cF) {
        const [IF, sF] = (0, KF.useState)(null);
        return (0, KF.useLayoutEffect)((() => {
          if (!FF) return;
          const IF = () => {
            const IF = FF.getBoundingClientRect(),
              KF = FF => [...document.querySelectorAll(FF.join(","))].flatMap((FF => {
                const cF = FF.getBoundingClientRect(),
                  KF = (cF.left + cF.right) / 2,
                  sF = (0, DF.c)(FF) && !FF.closest(".HudPreviewStage");
                return cF.width > 0 && cF.height > 0 && KF > IF.left && KF < IF.right && sF ? [cF] : []
              })),
              AF = cF && matchMedia("(orientation: portrait)").matches,
              uF = cF && ((0, CF.h)(window.innerWidth, window.innerHeight) || matchMedia(CF.c).matches);
            let iF = AF ? TF : PF;
            uF && (iF = dF);
            let bF = 0;
            for (const FF of KF(iF)) bF = Math.max(bF, FF.bottom);
            let oF = AF && !uF ? window.innerHeight / 2 : window.innerHeight;
            for (const FF of KF(uF ? XF : yF)) oF = Math.min(oF, FF.top);
            const rF = {
              top: bF + aF,
              bottom: Math.max(bF + aF, oF - aF)
            };
            sF((FF => (null === FF || void 0 === FF ? void 0 : FF.top) === rF.top && FF.bottom === rF.bottom ? FF : rF))
          };
          let KF = 0;
          const AF = () => {
            cancelAnimationFrame(KF), KF = requestAnimationFrame(IF)
          };
          IF();
          const uF = setInterval(IF, qF);
          window.addEventListener("resize", AF);
          const iF = [(0, xF.o)(eF.e, AF), (0, xF.o)(LF.b, AF)];
          return () => {
            clearInterval(uF), cancelAnimationFrame(KF), window.removeEventListener("resize", AF);
            for (const FF of iF) FF()
          }
        }), [FF, cF]), IF
      }(gF, Fc), Ac = null !== cc || null !== Ic, uc = (0, BF.d)(), ic = !Fc && !vF.hidden && !Ac && !uc;
      (0, zF.e)(!0, ic, HF, !0);
      const bc = ic && !Kc;
      (0, KF.useEffect)((() => {
        if (!bc) return;
        const FF = FF => {
          var cF;
          FF.isTrusted && "mouse" === FF.pointerType && FF.target === (null === (cF = (0, VF.U)().gameRender()) || void 0 === cF ? void 0 : cF.canvas) && UF() && OF.setHidden(!0)
        };
        return window.addEventListener("pointerdown", FF, {
          capture: !0
        }), () => {
          window.removeEventListener("pointerdown", FF, {
            capture: !0
          })
        }
      }), [bc, OF]);
      const oc = EF && !Kc;
      (0, KF.useEffect)((() => {
        oc && (0, GF.e)()
      }), [oc]);
      const rc = null !== (cF = null !== (IF = vF.pending) && void 0 !== IF ? IF : null === (sF = SF.find((FF => FF[6]))) || void 0 === sF ? void 0 : sF[0]) && void 0 !== cF ? cF : null,
        Gc = null !== (kF = null === (QF = SF.find((FF => FF[0] === rc))) || void 0 === QF ? void 0 : QF[1]) && void 0 !== kF ? kF : null;
      return Kc ? null : vF.hidden ? (0, lF.jsx)(iF.i, {
        children: (0, lF.jsxs)("button", {
          type: "button",
          className: "MapVoteChip",
          "data-over-keys": "",
          ...(0, fF.h)((() => {
            OF.setHidden(!1)
          }), "pointerup"),
          children: [(0, lF.jsx)("span", {
            className: "MapVoteChipLabel",
            children: jF("clientGameLobby:mapVote")
          }), (0, lF.jsx)("span", {
            className: "MapVoteChipVote",
            children: null !== Gc && void 0 !== Gc ? Gc : jF("clientGameLobby:notVoted")
          }), !Fc && (0, lF.jsxs)("span", {
            className: "MapVoteChipShop",
            children: [jF("clientGameLobby:voteInShop"), (0, lF.jsx)(YF.d, {
              noaAction: "OpenShop",
              padHidesKey: !0
            })]
          }), (0, lF.jsx)(bF.b, {
            name: "angle-up"
          })]
        })
      }) : (0, lF.jsx)("div", {
        className: AF()("MapVoteOverlay", {
          Touch: Fc
        }),
        style: null === sc ? void 0 : {
          top: sc.top,
          height: sc.bottom - sc.top
        },
        children: (0, lF.jsxs)("div", {
          ref: WF,
          className: AF()("MapVoteStrip", ZF, {
            Touch: Fc
          }),
          children: [(0, lF.jsxs)("div", {
            className: "MapVoteHeader",
            children: [(0, lF.jsx)("span", {
              className: "MapVoteTitle",
              children: jF("clientGameLobby:voteTitle")
            }), (0, lF.jsx)("span", {
              className: "MapVoteHint",
              children: jF("clientGameLobby:voteHint")
            }), (0, lF.jsxs)("button", {
              type: "button",
              className: "MapVoteHide",
              ...(0, fF.h)((() => {
                OF.setHidden(!0)
              }), "pointerup"),
              children: [jF("clientGameLobby:hide"), (0, lF.jsx)(bF.b, {
                name: "angle-down"
              })]
            })]
          }), NF && (0, lF.jsx)("div", {
            className: "MapVoteHyperLine",
            children: jF("hyperMapVote:yourVoteCounts")
          }), (0, lF.jsxs)("div", {
            className: "MapVoteCards",
            style: {
              "--map-cards": SF.length
            },
            children: [SF.map(((FF, cF) => (0, lF.jsx)(mF, {
              map: FF,
              chance: (0, uF.e)(SF, cF),
              mine: rc === FF[0],
              onVote: FF => {
                OF.vote(FF), UF()
              },
              showHeads: !Fc,
              imageDir: hF,
              mutationLabel: nF(FF[3])
            }, FF[0]))), EF && (0, lF.jsx)(oF.d, {
              title: jF("hyperMapVote:popupTitle"),
              buttonText: jF("homePage:getHyperRank"),
              analyticsClick: {
                id: "map_vote.get_hyper",
                value: "strip"
              },
              touchPressOn: "pointerup",
              onClick: () => {
                (0, GF.d)()
              }
            })]
          })]
        })
      })
    }

    function mF(FF) {
      let {
        map: cF,
        chance: IF,
        mine: sF,
        onVote: uF,
        showHeads: iF,
        imageDir: oF,
        mutationLabel: rF
      } = FF;
      const {
        t: GF
      } = (0, pF.F)(), [QF, YF, zF, , BF, , , JF, SF] = cF, [VF, tF] = (0, KF.useState)(!1);
      return (0, lF.jsxs)("button", {
        type: "button",
        className: AF()("MapVoteCard", {
          Mine: sF
        }),
        "aria-pressed": sF,
        ...(0, fF.h)((() => {
          sF || uF(QF)
        }), "pointerup"),
        children: [(0, lF.jsxs)("div", {
          className: "MapVoteCardImage",
          children: [null !== SF && (0, lF.jsx)(kF.e, {
            game: {
              schematicId: SF
            }
          }), null === SF && !VF && (0, lF.jsx)("img", {
            alt: "",
            src: `/textures/games/${oF}/${zF}`,
            onError: () => {
              tF(!0)
            }
          }), BF && (0, lF.jsx)("span", {
            className: "MapVoteCardNew",
            children: GF("clientGameLobby:new")
          }), null !== rF && (0, lF.jsx)("span", {
            className: "MapVoteCardMutation",
            children: rF
          }), !sF && (0, lF.jsx)("span", {
            className: "MapVoteCardVoteLabel",
            children: GF("clientGameLobby:vote")
          }), sF && (0, lF.jsx)("span", {
            className: "MapVoteCardCheck",
            children: (0, lF.jsx)(bF.b, {
              name: "check"
            })
          })]
        }), (0, lF.jsxs)("div", {
          className: "MapVoteCardInfo",
          children: [(0, lF.jsx)("span", {
            className: "MapVoteCardName",
            children: YF
          }), (0, lF.jsxs)("span", {
            className: "MapVoteCardVotes",
            children: [JF.length, (0, lF.jsx)(bF.b, {
              name: "user"
            })]
          })]
        }), (0, lF.jsx)("div", {
          className: "MapVoteCardBar",
          children: (0, lF.jsx)("i", {
            style: {
              width: `${IF}%`
            }
          })
        }), (0, lF.jsxs)("div", {
          className: "MapVoteCardFooter",
          children: [iF && (0, lF.jsx)(nF, {
            voters: JF
          }), (0, lF.jsx)("span", {
            className: "MapVoteCardChance",
            children: GF("clientGameLobby:chance", {
              percent: IF
            })
          })]
        })]
      })
    }

    function nF(FF) {
      let {
        voters: cF
      } = FF;
      const IF = (0, RF.h)("players");
      return (0, lF.jsx)("span", {
        className: "MapVoteCardHeads",
        children: cF.slice(0, OF).map((FF => {
          var cF;
          const KF = null === (cF = IF.byId[FF]) || void 0 === cF ? void 0 : cF.cosmetics;
          return KF && (0, lF.jsx)(QF.b, {
            cosmetics: KF
          }, FF)
        }))
      })
    }
  },
  42307: (FF, cF, IF) => {
    IF.d(cF, {
      g: () => kF,
      c: () => YF,
      d: () => QF
    });
    var KF = IF(1294),
      sF = IF.n(KF),
      AF = IF(1625),
      uF = IF(1714),
      iF = IF(5858),
      bF = IF(6609),
      oF = IF(3793),
      rF = IF(42313),
      GF = IF(1490);

    function kF(FF) {
      let {
        titleId: cF,
        title: IF,
        meta: KF,
        leading: bF,
        className: rF,
        children: kF,
        footer: QF
      } = FF;
      return (0, GF.jsx)(iF.c, {
        close: oF.p,
        togglePointerLock: !1,
        className: "MatchBoardOverlay",
        children: (0, GF.jsxs)("section", {
          className: sF()("MatchBoard", rF),
          role: "dialog",
          "aria-modal": "true",
          "aria-labelledby": cF,
          children: [(0, GF.jsxs)("header", {
            className: "MatchBoardHeader",
            children: [bF, (0, GF.jsxs)("h2", {
              id: cF,
              className: "SmallTextBold",
              children: [(0, GF.jsx)(AF.b, {
                name: "list"
              }), IF]
            }), (0, GF.jsx)("div", {
              className: "MatchBoardMeta SmallTextBold",
              children: KF
            }), (0, GF.jsx)(uF.j, {
              className: "MatchBoardClose",
              onClick: oF.p
            })]
          }), (0, GF.jsx)("div", {
            className: "MatchBoardColumns",
            children: kF
          }), QF && (0, GF.jsx)("footer", {
            className: "MatchBoardFooter SmallTextBold",
            children: QF
          })]
        })
      })
    }

    function QF(FF) {
      let {
        columns: cF,
        teamStyle: IF,
        rows: KF,
        getRowKey: AF,
        renderRow: uF,
        className: iF
      } = FF;
      return (0, GF.jsx)("div", {
        className: sF()("MatchBoardColumn", iF),
        style: IF,
        children: (0, GF.jsx)(bF.c, {
          className: sF()("MatchBoardTable", {
            Team: void 0 !== IF
          }),
          columns: cF,
          rows: KF,
          getRowKey: AF,
          renderRow: uF
        })
      })
    }

    function YF(FF) {
      let {
        playerId: cF,
        name: IF,
        mine: KF,
        dead: AF,
        values: uF,
        lead: iF,
        note: bF,
        style: oF
      } = FF;
      return (0, GF.jsxs)("tr", {
        className: sF()({
          Mine: KF,
          Dead: AF
        }),
        style: oF,
        children: [(0, GF.jsx)("td", {
          children: (0, GF.jsxs)("span", {
            className: "MatchBoardName",
            children: [iF, (0, GF.jsx)(rF.e, {
              playerId: cF
            }), (0, GF.jsx)("span", {
              className: "MatchBoardNameText",
              children: IF
            }), bF && (0, GF.jsx)("small", {
              className: "MatchBoardNote",
              children: bF
            })]
          })
        }), uF.map(((FF, cF) => (0, GF.jsx)("td", {
          children: FF
        }, cF)))]
      })
    }
  },
  42377: (FF, cF, IF) => {
    IF.d(cF, {
      b: () => oF
    });
    var KF = IF(1294),
      sF = IF.n(KF),
      AF = IF(1625),
      uF = IF(1490);
    const iF = 19,
      bF = 2 * Math.PI * iF;

    function oF(FF) {
      let {
        secondsLeft: cF,
        totalSeconds: IF,
        done: KF,
        className: oF
      } = FF;
      const rF = IF > 0 ? Math.min(1, cF / IF) : 0;
      return (0, uF.jsxs)("div", {
        className: sF()("MatchCountdownRing", oF),
        children: [(0, uF.jsxs)("svg", {
          viewBox: "0 0 44 44",
          children: [(0, uF.jsx)("circle", {
            className: "MatchCountdownRingTrack",
            cx: "22",
            cy: "22",
            r: iF
          }), (0, uF.jsx)("circle", {
            className: "MatchCountdownRingFill",
            cx: "22",
            cy: "22",
            r: iF,
            strokeDasharray: bF,
            strokeDashoffset: bF * (1 - (KF ? 0 : rF))
          })]
        }), (0, uF.jsxs)("b", {
          className: "FullyFancyText",
          children: [KF && (0, uF.jsx)(AF.b, {
            name: "check"
          }), !KF && cF]
        })]
      })
    }
  },
  42372: (FF, cF, IF) => {
    IF.d(cF, {
      b: () => iF
    });
    var KF = IF(1625),
      sF = IF(42377),
      AF = IF(42313),
      uF = IF(1490);

    function iF(FF) {
      let {
        killerId: cF,
        eyebrow: IF,
        title: iF,
        detail: bF,
        state: oF
      } = FF;
      return (0, uF.jsxs)("div", {
        className: "MatchDeathKiller",
        children: [null !== cF && (0, uF.jsx)("div", {
          className: "MatchDeathHead",
          children: (0, uF.jsx)(AF.e, {
            playerId: cF
          })
        }), null === cF && (0, uF.jsx)("div", {
          className: "MatchDeathHead MatchDeathSkull",
          children: (0, uF.jsx)(KF.b, {
            name: "skull"
          })
        }), (0, uF.jsxs)("div", {
          className: "MatchDeathWho",
          children: [IF && (0, uF.jsx)("div", {
            className: "MatchDeathEyebrow SmallTextBold",
            children: IF
          }), (0, uF.jsx)("div", {
            className: "MatchDeathName FullyFancyText",
            children: iF
          }), bF && (0, uF.jsx)("div", {
            className: "MatchDeathDetail SmallTextBold",
            children: bF
          })]
        }), (0, uF.jsx)(sF.b, {
          secondsLeft: oF.secondsLeft,
          totalSeconds: oF.totalSeconds,
          done: oF.alive || oF.secondsLeft <= 0
        })]
      })
    }
  },
  42313: (FF, cF, IF) => {
    IF.d(cF, {
      e: () => GF,
      h: () => zF,
      l: () => YF,
      m: () => kF,
      n: () => QF,
      p: () => rF
    });
    var KF = IF(83),
      sF = IF(1294),
      AF = IF.n(sF),
      uF = IF(2361),
      iF = IF(3675),
      bF = IF(1460),
      oF = IF(1490);

    function rF() {
      const FF = (0, uF.h)("hiddenPlayerNames");
      return (0, KF.useCallback)((cF => "" === cF ? "" : (0, bF.g)(cF, FF)), [FF])
    }

    function GF(FF) {
      var cF;
      let {
        playerId: IF
      } = FF;
      const KF = null === (cF = (0, uF.h)("players").byId[IF]) || void 0 === cF ? void 0 : cF.cosmetics;
      return (0, oF.jsx)(iF.b, {
        cosmetics: null !== KF && void 0 !== KF ? KF : {}
      })
    }

    function kF() {
      return (0, uF.d)("players", (FF => FF.localId))
    }

    function QF() {
      return (0, uF.d)("connectedGame", (FF => FF.replay))
    }

    function YF(FF) {
      let {
        icon: cF,
        value: IF,
        label: KF,
        gold: sF = !1
      } = FF;
      return (0, oF.jsxs)("div", {
        className: "MatchStat",
        children: [(0, oF.jsxs)("b", {
          className: AF()("FullyFancyText", {
            Gold: sF
          }),
          children: [cF, IF]
        }), (0, oF.jsx)("span", {
          className: "SmallTextBold",
          children: KF
        })]
      })
    }

    function zF(FF) {
      let {
        children: cF
      } = FF;
      return (0, oF.jsx)("div", {
        className: "MatchResultsTitle FullyFancyText",
        children: cF
      })
    }
  },
  42363: (FF, cF, IF) => {
    IF.d(cF, {
      b: () => AF
    });
    var KF = IF(83),
      sF = IF(3793);

    function AF(FF) {
      (0, KF.useEffect)((() => {
        if (!FF) return;
        const cF = (0, sF.S)(sF.N);
        return () => {
          cF(), (0, sF.m)()
        }
      }), [FF])
    }
  },
  42356: (FF, cF, IF) => {
    IF.d(cF, {
      d: () => AF,
      h: () => uF
    });
    var KF = IF(83);
    const sF = 3e3;

    function AF(FF, cF) {
      return FF >= cF - sF
    }

    function uF(FF, cF) {
      var IF;
      const sF = (0, KF.useRef)(performance.now()),
        uF = (0, KF.useRef)(cF);
      !cF && uF.current && (sF.current = performance.now()), uF.current = cF;
      const iF = (0, KF.useRef)(null);
      return FF && AF(FF.at, sF.current) && (iF.current = {
        diedAt: sF.current,
        wire: FF.wire
      }), (null === (IF = iF.current) || void 0 === IF ? void 0 : IF.diedAt) === sF.current ? iF.current.wire : null
    }
  },
  42339: (FF, cF, IF) => {
    IF.d(cF, {
      c: () => bF
    });
    var KF = IF(83),
      sF = IF(36654),
      AF = IF(2029);
    const uF = "--clientGameKillfeedOffset",
      iF = .3;

    function bF(FF, cF) {
      (0, KF.useLayoutEffect)((() => {
        if (!FF || null === cF) return;
        let IF = null;
        const KF = FF => {
            IF = FF, null === FF ? document.body.style.removeProperty(uF) : document.body.style.setProperty(uF, `${FF}px`)
          },
          bF = () => {
            var cF;
            const uF = document.querySelector(".InGameUi .Killfeed");
            if (!uF) return void KF(null);
            const bF = iF * (0, AF.getRemInPx)(),
              oF = uF.getBoundingClientRect().top - (null !== (cF = IF) && void 0 !== cF ? cF : bF);
            KF(Math.max(Math.ceil(bF), Math.ceil(FF.getBoundingClientRect().bottom + sF.e - oF)))
          },
          oF = new ResizeObserver(bF);
        oF.observe(FF);
        const rF = document.querySelector(`.InGameUi .${sF.l}`);
        return rF && oF.observe(rF), bF(), window.addEventListener("resize", bF), () => {
          oF.disconnect(), window.removeEventListener("resize", bF), KF(null)
        }
      }), [FF, cF])
    }
  },
  42351: (FF, cF, IF) => {
    IF.d(cF, {
      b: () => sF
    });
    var KF = IF(83);

    function sF(FF) {
      const [cF, IF] = (0, KF.useReducer)((FF => FF + 1), 0);
      (0, KF.useEffect)((() => {
        const cF = FF - performance.now();
        if (0 === FF || cF <= 0) return;
        const KF = window.setTimeout(IF, Math.ceil(cF));
        return () => {
          window.clearTimeout(KF)
        }
      }), [FF, cF])
    }
  },
  39656: (FF, cF, IF) => {
    IF.d(cF, {
      b: () => sF,
      f: () => AF
    });
    var KF = IF(83);
    class sF {
      constructor() {
        this.value = null, this.listeners = new Set
      }
      set(FF) {
        if (FF !== this.value) {
          this.value = FF;
          for (const FF of this.listeners) FF()
        }
      }
      claim(FF) {
        return this.set(FF), () => {
          this.value === FF && this.set(null)
        }
      }
      get() {
        return this.value
      }
      subscribe(FF) {
        return this.listeners.add(FF), () => {
          this.listeners.delete(FF)
        }
      }
    }

    function AF(FF) {
      const [cF, IF] = (0, KF.useState)((() => FF.get()));
      return (0, KF.useEffect)((() => (IF(FF.get()), FF.subscribe((() => {
        IF(FF.get())
      })))), [FF]), cF
    }
  },
  42300: (FF, cF, IF) => {
    IF.d(cF, {
      d: () => KF,
      e: () => sF
    });
    const KF = "lobbyMapVote";

    function sF(FF, cF) {
      const IF = FF.reduce(((FF, cF) => FF + cF[5]), 0);
      return 0 === IF ? 0 === FF.length ? 0 : Math.round(100 / FF.length) : Math.round(FF[cF][5] / IF * 100)
    }
  }
};
Object.freeze(modules);
for (const FF in modules) Object.freeze(modules[FF]);