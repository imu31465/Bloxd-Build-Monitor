export const id = 31;
export const ids = [31];
export const modules = {
  40798: (NN, nN, eN) => {
    eN.d(nN, {
      c: () => TN,
      g: () => RN,
      h: () => LN,
      k: () => YN,
      m: () => dN,
      q: () => XN,
      u: () => hN
    });
    var tN = eN(37406),
      ON = eN(4036),
      VN = eN(4044),
      uN = eN(11504),
      KN = eN(1791),
      HN = eN(40279),
      FN = eN(77),
      fN = eN(99),
      rN = eN(1521);

    function dN() {
      var NN;
      return (0, KN.f)(ON.d, (0, ON.z)()), (0, rN.jsx)(rN.Fragment, {
        children: null === (NN = (0, ON.z)()) || void 0 === NN ? void 0 : NN.content
      })
    }

    function LN(NN) {
      var nN;
      let {
        show: eN
      } = NN;
      (0, KN.f)(ON.d, (0, ON.z)());
      const HN = null === (nN = (0, ON.z)()) || void 0 === nN ? void 0 : nN.menu;
      return (0, FN.useEffect)((() => {
        var NN;
        eN || (null === HN || void 0 === HN || null === (NN = HN.onClose) || void 0 === NN || NN.call(HN), (0, VN.u)())
      }), [eN, HN]), (0, FN.useEffect)((() => eN ? (0, uN.e)(VN.F, VN.i) : void 0), [eN]), (0, rN.jsx)(tN.e, {
        showing: eN,
        globallyUniqueKey: "clientGameMenu",
        children: null === HN || void 0 === HN ? void 0 : HN.content
      })
    }
    const BN = new Map;

    function jN(NN) {
      let nN = BN.get(NN);
      return nN || (nN = new HN.e, BN.set(NN, nN)), nN
    }

    function TN(NN) {
      let {
        placement: nN = "bottom"
      } = NN;
      const eN = (0, FN.useRef)(null);
      return (0, FN.useLayoutEffect)((() => jN(nN).claim(eN.current)), [nN]), (0, rN.jsx)("div", {
        ref: eN,
        id: `clientGameHud-${nN}`,
        style: {
          display: "contents"
        }
      })
    }

    function hN(NN) {
      return (0, HN.g)(jN(NN))
    }

    function RN(NN) {
      let {
        children: nN,
        placement: eN = "bottom"
      } = NN;
      const tN = hN(eN);
      return tN ? (0, fN.createPortal)(nN, tN) : null
    }
    const XN = new HN.e;

    function YN() {
      const NN = (0, HN.g)(XN);
      return (0, rN.jsx)("div", {
        className: "ClientGameTopCentre",
        style: null === NN ? void 0 : {
          "--top-hud-floor": `${NN}px`
        },
        children: (0, rN.jsx)(TN, {
          placement: "topCentre"
        })
      })
    }
  },
  7313: (NN, nN, eN) => {
    eN.d(nN, {
      e: () => dN
    });
    var tN = eN(1354),
      ON = eN.n(tN),
      VN = eN(1709),
      uN = eN(1811),
      KN = eN(4788),
      HN = eN(817),
      FN = eN(4752),
      fN = eN(6051),
      rN = eN(1521);

    function dN(NN) {
      let {
        game: nN
      } = NN;
      const eN = (0, HN.is99NightsCrazyGamesBundle)() ? "large" : "small",
        tN = (0, FN.i)(nN, eN),
        dN = (0, KN.g)(tN),
        LN = void 0 !== dN.blurhash;
      return (0, rN.jsxs)("div", {
        className: "SchematicImageContainer",
        children: [dN.isLoading && !LN && (0, rN.jsx)(uN.c, {
          loaderType: "Secondary"
        }), !dN.failed && (null !== dN.src || LN) && (0, rN.jsx)("div", {
          className: ON()("SchematicImage", fN.h, {
            SchematicImageFadeIn: dN.fadeIn && !LN
          }),
          style: (0, fN.f)(dN),
          children: (0, rN.jsx)(fN.b, {
            image: dN
          })
        }), dN.failed && (0, rN.jsx)("div", {
          className: "SchematicImageError",
          children: (0, rN.jsx)(VN.d, {
            name: "face-dizzy"
          })
        })]
      })
    }
  },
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
  37406: (NN, nN, eN) => {
    eN.d(nN, {
      e: () => VN
    });
    var tN = eN(6491),
      ON = eN(6499);

    function VN(NN) {
      let {
        children: nN,
        showing: eN,
        globallyUniqueKey: VN,
        alwaysMountChildren: uN = !1,
        doGameplayStartStopOnShow: KN = !0,
        keepsMovement: HN = !1
      } = NN;
      return (0, ON.e)(!0, eN, VN, HN), (0, tN.e)(KN, eN), eN || uN ? nN : null
    }
  },
  7320: (NN, nN, eN) => {
    eN.d(nN, {
      c: () => KN
    });
    var tN = eN(77),
      ON = eN(1354),
      VN = eN.n(ON),
      uN = eN(1521);

    function KN(NN) {
      let {
        columns: nN,
        rows: eN,
        getRowKey: ON,
        renderRow: KN,
        className: HN
      } = NN;
      return (0, uN.jsxs)("table", {
        className: VN()("Table", HN),
        children: [(0, uN.jsx)("thead", {
          children: (0, uN.jsx)("tr", {
            children: nN.map((NN => (0, uN.jsx)("th", {
              children: NN.header
            }, NN.key)))
          })
        }), (0, uN.jsx)("tbody", {
          children: eN.map(((NN, nN) => (0, uN.jsx)(tN.Fragment, {
            children: KN(NN, nN)
          }, ON(NN))))
        })]
      })
    }
  },
  37602: (NN, nN, eN) => {
    eN.d(nN, {
      b: () => HN,
      f: () => FN,
      j: () => fN,
      n: () => rN,
      q: () => dN,
      s: () => XN
    });
    var tN = eN(77),
      ON = eN(4651),
      VN = eN(4130),
      uN = eN(27),
      KN = eN(6145);
    const HN = 8,
      FN = "InGameHeaderContainer",
      fN = "TopRightElements",
      rN = "TopRightAlerts";

    function dN(NN) {
      const [nN] = (0, ON.b)(), [eN, VN] = (0, tN.useState)(!1);
      return (0, tN.useLayoutEffect)((() => {
        if (!NN) return;
        const nN = document.querySelector(`.${FN}`),
          eN = document.querySelector(`.${fN}`),
          tN = () => {
            const tN = NN.getBoundingClientRect(),
              ON = nN ? nN.getBoundingClientRect().right : 0,
              uN = eN ? eN.getBoundingClientRect().left : window.innerWidth,
              KN = tN.left < ON + HN,
              FN = tN.right > uN - HN;
            VN(KN || FN)
          };
        tN();
        const ON = new ResizeObserver(tN);
        return ON.observe(NN), nN && ON.observe(nN), eN && ON.observe(eN), () => {
          ON.disconnect()
        }
      }), [NN, nN]), eN
    }
    const LN = `.InGameUi .${FN}`,
      BN = [LN, ".InGameUi .TopRightIcons", ".InGameUi .TopRightElementsRight"],
      jN = `.InGameUi .${fN}`,
      TN = `${jN} .${KN.b}`,
      hN = 1e3,
      RN = {
        top: null,
        bottom: null,
        belowToasts: null
      };

    function XN(NN) {
      let nN = arguments.length > 1 && void 0 !== arguments[1] ? arguments[1] : NN,
        eN = arguments.length > 2 && void 0 !== arguments[2] && arguments[2],
        ON = arguments.length > 3 && void 0 !== arguments[3] && arguments[3];
      const [KN, FN] = (0, tN.useState)(RN), fN = (0, tN.useRef)(null);
      return (0, tN.useLayoutEffect)((() => {
        if (!NN) return;
        const tN = new ResizeObserver((() => {
          YN()
        }));
        tN.observe(NN), nN && nN !== NN && tN.observe(nN);
        let KN = [],
          dN = null;

        function RN(NN, nN, eN) {
          FN((tN => tN.top === NN && tN.bottom === nN && tN.belowToasts === eN ? tN : {
            top: NN,
            bottom: nN,
            belowToasts: eN
          }))
        }

        function XN(NN) {
          var eN, tN;
          const ON = null !== (eN = null === nN || void 0 === nN || null === (tN = nN.offsetParent) || void 0 === tN ? void 0 : tN.getBoundingClientRect().top) && void 0 !== eN ? eN : 0;
          return Math.ceil(NN + HN / 2) - Math.round(ON)
        }

        function YN() {
          var nN;
          const VN = NN.getBoundingClientRect(),
            uN = Math.ceil(VN.bottom),
            FN = function() {
              var NN, nN;
              const eN = BN.map((NN => document.querySelector(NN))).filter((NN => null !== NN));
              dN = ON ? document.querySelector(TN) : null;
              const VN = null === (NN = dN) || void 0 === NN ? void 0 : NN.closest(jN),
                uN = null === (nN = dN) || void 0 === nN ? void 0 : nN.closest(`.${rN}`),
                HN = dN && VN && uN ? [...eN, dN, VN, uN] : eN;
              for (const ON of HN) KN.includes(ON) || tN.observe(ON);
              for (const ON of KN) HN.includes(ON) || tN.unobserve(ON);
              return KN = HN, eN
            }(),
            fN = function(NN) {
              if (!dN) return null;
              const nN = dN.getBoundingClientRect();
              return nN.height <= 0 ? null : Array.from(dN.querySelectorAll(".NotificationToast")).some((nN => {
                const eN = nN.getBoundingClientRect();
                return eN.width > 0 && NN.left < eN.right + HN && NN.right > eN.left - HN
              })) ? XN(nN.bottom) : null
            }(VN),
            hN = FN.filter((NN => {
              const nN = NN.getBoundingClientRect();
              return nN.width > 0 && nN.height > 0 && VN.left < nN.right + HN && VN.right > nN.left - HN
            }));
          if (0 === hN.length && !eN) return void RN(null, uN, fN);
          const YN = FN.find((NN => NN.matches(LN)));
          RN(XN(Math.max(null !== (nN = null === YN || void 0 === YN ? void 0 : YN.getBoundingClientRect().bottom) && void 0 !== nN ? nN : 0, ...hN.map((NN => NN.getBoundingClientRect().bottom)))), uN, fN)
        }
        fN.current = YN;
        const gN = setInterval(YN, hN);
        YN(), window.addEventListener("resize", YN);
        const JN = (0, uN.l)(VN.f, YN);
        return () => {
          fN.current = null, tN.disconnect(), clearInterval(gN), window.removeEventListener("resize", YN), JN()
        }
      }), [NN, nN, eN, ON]), (0, tN.useLayoutEffect)((() => {
        var NN;
        null === (NN = fN.current) || void 0 === NN || NN.call(fN)
      }), [KN.top, KN.belowToasts]), KN
    }
  },
  40824: (NN, nN, eN) => {
    eN.d(nN, {
      e: () => uN,
      h: () => ON,
      l: () => VN
    });
    var tN = eN(77);

    function ON(NN) {
      return KN(NN, HN)
    }

    function VN(NN) {
      return KN(NN, FN)
    }

    function uN(NN) {
      return `${Math.floor(NN/60)}:${String(NN%60).padStart(2,"0")}`
    }

    function KN(NN, nN) {
      const [, eN] = (0, tN.useState)(null);
      return (0, tN.useEffect)((() => {
        if (0 === NN) return;
        const tN = window.setInterval((() => {
          const tN = nN(NN);
          eN((nN => (null === nN || void 0 === nN ? void 0 : nN.endsAt) === NN && nN.value === tN ? nN : {
            endsAt: NN,
            value: tN
          }))
        }), 250);
        return () => {
          window.clearInterval(tN)
        }
      }), [NN, nN]), nN(NN)
    }

    function HN(NN) {
      return (NN - performance.now()) / 1e3
    }

    function FN(NN) {
      return Math.max(0, Math.ceil(HN(NN)))
    }
  },
  11504: (NN, nN, eN) => {
    eN.d(nN, {
      d: () => VN,
      e: () => ON
    });
    let tN = null;
    const ON = function(NN) {
        const nN = {
          cycle: NN,
          canCycle: arguments.length > 1 && void 0 !== arguments[1] ? arguments[1] : () => !0
        };
        return tN = nN, () => {
          tN === nN && (tN = null)
        }
      },
      VN = () => {
        var NN;
        return null !== (NN = tN) && void 0 !== NN && NN.canCycle() ? tN.cycle : null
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
  40605: (NN, nN, eN) => {
    eN.d(nN, {
      d: () => fN,
      e: () => VN,
      f: () => dN,
      i: () => KN,
      j: () => HN,
      m: () => LN,
      n: () => FN
    });
    var tN = eN(27),
      ON = eN(1650);
    const VN = "clientGameKillfeedChanged";
    let uN = null;

    function KN() {
      return (0, ON.c)() ? null : uN
    }

    function HN() {
      tN.k.dr(VN)
    }

    function FN(NN) {
      return uN = NN, HN(), () => {
        uN === NN && (uN = null, HN())
      }
    }
    const fN = "clientGameHeldItemLabelChanged";
    let rN = null;

    function dN() {
      return (0, ON.c)() ? null : rN
    }

    function LN(NN) {
      return rN = NN, tN.k.dr(fN), () => {
        rN === NN && (rN = null, tN.k.dr(fN))
      }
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
  44084: (NN, nN, eN) => {
    eN.r(nN), eN.d(nN, {
      default: () => Pn
    });
    var tN = eN(77);
    const ON = "shootingLobby",
      VN = {
        Red: "#fc6464",
        Blue: "#4f94f1"
      };
    var uN = eN(4036),
      KN = eN(43882),
      HN = eN(43876),
      FN = eN(43625),
      fN = eN(1354),
      rN = eN.n(fN),
      dN = eN(1709),
      LN = eN(40824),
      BN = eN(1441),
      jN = eN(43638),
      TN = eN(43645),
      hN = eN(448);
    const RN = "shootingOverlays:";

    function XN(NN, nN) {
      var eN;
      return "tdm" === nN && iN(NN) ? VN[NN] : null !== (eN = (0, hN.Eb)(NN)) && void 0 !== eN ? eN : "#ffffff"
    }

    function YN(NN, nN) {
      return {
        "--team": XN(NN, nN)
      }
    }
    const gN = {
        Red: `${RN}teamRed`,
        Blue: `${RN}teamBlue`
      },
      JN = {
        diamonds: `${RN}mutation_diamonds`,
        explosives: `${RN}mutation_explosives`,
        gungame: `${RN}mutation_gungame`
      };

    function iN(NN) {
      return Object.hasOwn(VN, NN)
    }
    const wN = {
      normal: "streak",
      explosives: "streak",
      diamonds: "diamonds",
      gungame: "kills"
    };

    function ZN(NN) {
      return wN[NN]
    }
    var bN = eN(43647),
      GN = eN(1521);
    const sN = ["Red", "Blue"],
      cN = {
        streak: `${RN}scoreIs_streak`,
        diamonds: `${RN}scoreIs_diamonds`,
        kills: `${RN}scoreIs_kills`
      };

    function oN(NN) {
      var nN;
      let {
        store: eN,
        variation: tN
      } = NN;
      const {
        t: ON
      } = (0, BN.D)(), VN = (0, bN.g)(eN, "leaderboard"), uN = (0, bN.g)(eN, "hud"), [, KN = "lobby", , HN = "normal", , , FN = "", , , fN = null] = null !== (nN = uN.wire) && void 0 !== nN ? nN : [], hN = (0, LN.l)("match" === KN ? uN.endsAt : 0), XN = (0, TN.i)(), YN = "tdm" === tN, iN = "normal" === HN ? null : JN[HN], wN = "Blue" === FN ? [...sN].reverse() : sN, oN = NN => "tdm" !== (null === fN || void 0 === fN ? void 0 : fN[0]) ? 0 : "Red" === NN ? fN[1] : fN[2];
      return (0, GN.jsxs)(jN.i, {
        titleId: "shootingBoardTitle",
        title: ON(YN ? `${RN}teamDeathmatch` : `${RN}freeForAll`),
        className: rN()({
          ShootingBoardFfa: !YN
        }),
        meta: (0, GN.jsxs)(GN.Fragment, {
          children: [iN && (0, GN.jsx)("span", {
            children: ON(iN)
          }), "match" === KN && (0, GN.jsxs)("span", {
            children: [(0, GN.jsx)(dN.d, {
              name: "stopwatch"
            }), " ", (0, LN.e)(hN)]
          })]
        }),
        footer: (0, GN.jsxs)(GN.Fragment, {
          children: [(0, GN.jsx)("span", {
            children: ON(cN[ZN(HN)])
          }), (0, GN.jsx)("span", {
            children: ON(`${RN}kdLegend`)
          })]
        }),
        children: [YN && wN.map((NN => (0, GN.jsx)(yN, {
          title: ON(gN[NN]),
          team: {
            id: NN,
            score: oN(NN),
            mine: NN === FN
          },
          rows: VN.filter((nN => nN[2] === NN)),
          localId: XN
        }, NN))), !YN && (0, GN.jsx)(yN, {
          title: ON(`${RN}players`),
          team: null,
          rows: VN,
          localId: XN
        })]
      })
    }

    function yN(NN) {
      let {
        title: nN,
        team: eN,
        rows: tN,
        localId: ON
      } = NN;
      const {
        t: VN
      } = (0, BN.D)(), uN = (0, TN.q)(), KN = [{
        key: "name",
        header: (0, GN.jsxs)("span", {
          className: "MatchBoardTeam",
          children: [(0, GN.jsxs)("span", {
            children: [nN, (null === eN || void 0 === eN ? void 0 : eN.mine) && (0, GN.jsxs)("span", {
              className: "MatchBoardYou",
              children: [" \xb7 ", VN(`${RN}you`)]
            })]
          }), eN && (0, GN.jsx)("b", {
            children: eN.score
          })]
        })
      }, {
        key: "kills",
        header: (0, GN.jsx)("abbr", {
          title: VN(`${RN}kills`),
          children: VN(`${RN}killsShort`)
        })
      }, {
        key: "deaths",
        header: (0, GN.jsx)("abbr", {
          title: VN(`${RN}deaths`),
          children: VN(`${RN}deathsShort`)
        })
      }, {
        key: "score",
        header: VN(`${RN}score`)
      }];
      return (0, GN.jsx)(jN.f, {
        columns: KN,
        teamStyle: eN ? YN(eN.id, "tdm") : void 0,
        rows: tN,
        getRowKey: NN => NN[0],
        renderRow: (NN, nN) => {
          const [tN, VN, KN, HN, FN, fN, dN] = NN, LN = nN + 1;
          return (0, GN.jsx)(jN.c, {
            playerId: tN,
            name: uN(VN),
            mine: tN === ON,
            dead: !dN,
            style: eN ? void 0 : YN(KN, "ffa"),
            lead: !eN && (0, GN.jsx)("span", {
              className: rN()("ShootingBoardPlace", `Place${LN}`),
              children: LN
            }),
            values: [HN, FN, fN]
          })
        }
      })
    }
    var CN = eN(43656);

    function MN(NN) {
      return `shooting:${NN}`
    }
    class DN extends bN.c {
      constructor() {
        super(MN, {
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
      vr(NN, nN) {
        switch (NN) {
          case "shootingHud":
            return this.receiveHud(nN), !0;
          case ON: {
            const NN = nN;
            return this.set("lobby", {
              wire: NN,
              startsAt: "lobby" === NN[0] ? (0, CN.b)(NN[2], this.get("lobby").startsAt) : 0
            }), !0
          }
          case "shootingRoundEnd": {
            const NN = nN;
            return this.set("roundEnd", {
              wire: NN,
              lobbyAt: "roundEnd" === NN[0] ? performance.now() + NN[17] : 0
            }), !0
          }
          case "shootingLeaderboard":
            return this.set("leaderboard", nN), !0;
          case "shootingKillfeed":
            return this.set("killfeed", [...this.get("killfeed").slice(-11), this.entry(nN)]), !0;
          case "shootingEvent":
            return this.receiveEvent(nN), !0;
          default:
            return !1
        }
      }
      receiveHud(NN) {
        var nN;
        const eN = this.get("hud"),
          tN = (null === (nN = eN.wire) || void 0 === nN ? void 0 : nN[1]) === NN[1];
        eN.wire && !tN && (this.set("kill", null), this.set("tier", null), this.set("death", null)), this.set("hud", {
          wire: NN,
          endsAt: (0, CN.b)(NN[4], tN ? eN.endsAt : 0),
          spawnProtectionEndsAt: 0 === NN[13] ? 0 : (0, CN.b)(NN[13], eN.spawnProtectionEndsAt)
        })
      }
      receiveEvent(NN) {
        switch (NN[0]) {
          case "kill":
            this.set("kill", this.entry(NN));
            break;
          case "tier":
            this.set("tier", this.entry(NN));
            break;
          case "death":
            this.set("death", this.entry(NN))
        }
      }
    }
    var pN = eN(43660),
      vN = eN(43668),
      IN = eN(43671);

    function SN(NN) {
      var nN;
      let {
        store: eN,
        votes: tN,
        variation: ON
      } = NN;
      const {
        t: VN
      } = (0, BN.D)(), uN = (0, bN.g)(eN, "lobby");
      if ("lobby" !== uN.wire[0]) return null;
      const KN = uN.wire;
      return (0, GN.jsx)(pN.c, {
        status: (0, GN.jsx)(kN, {
          wire: KN,
          startsAt: uN.startsAt,
          variation: ON
        }),
        cards: KN[9].length > 0 && (0, GN.jsx)(IN.e, {
          maps: KN[9],
          myVoteWeight: null !== (nN = KN[10]) && void 0 !== nN ? nN : 1,
          mapAdd: KN[11],
          votes: tN,
          imageDir: "shooting",
          mutationLabel: NN => "normal" === NN ? null : VN(JN[NN])
        })
      })
    }
    const kN = (0, tN.memo)((function(NN) {
      let {
        wire: nN,
        startsAt: eN,
        variation: tN
      } = NN;
      const {
        t: ON
      } = (0, BN.D)(), [, VN, , uN, KN, HN, FN, fN, rN] = nN;
      return (0, GN.jsxs)(vN.j, {
        waiting: "waiting" === VN,
        startsAt: eN,
        children: ["tdm" === tN && (0, GN.jsxs)(GN.Fragment, {
          children: [(0, GN.jsx)(vN.e, {
            label: ON(gN.Blue),
            count: FN,
            cap: fN,
            mine: "Blue" === rN,
            style: YN("Blue", "tdm")
          }), (0, GN.jsx)(vN.l, {
            onPad: "" !== rN
          }), (0, GN.jsx)(vN.e, {
            label: ON(gN.Red),
            count: HN,
            cap: fN,
            mine: "Red" === rN,
            style: YN("Red", "tdm")
          })]
        }), "ffa" === tN && (0, GN.jsx)(vN.h, {
          count: uN,
          max: KN
        })]
      })
    }));
    var UN = eN(21),
      QN = eN(1791),
      lN = eN(40605),
      xN = eN(37602),
      aN = eN(2573),
      PN = eN(43676);
    const EN = (0, tN.memo)((function(NN) {
      let {
        wire: nN,
        endsAt: eN,
        leaderboard: ON
      } = NN;
      const {
        t: VN
      } = (0, BN.D)(), {
        isTouchScreen: uN
      } = (0, UN.s)(["isTouchScreen"]), [KN, HN] = (0, tN.useState)(null), [FN, fN] = (0, tN.useState)(null), {
        top: rN
      } = (0, xN.s)(FN, KN, uN);
      (0, PN.e)(KN, rN);
      const [, , dN, LN, , jN, TN, hN, RN, XN, YN] = nN, gN = jN > 0 ? VN("cubeWarfareHud:firstTo", {
        target: jN
      }) : VN("cubeWarfareHud:timeLeft");
      return (0, GN.jsxs)("div", {
        ref: HN,
        className: "CubeWarfareScoreBarContainer",
        style: null === rN ? void 0 : {
          top: rN
        },
        children: [(0, GN.jsxs)("div", {
          ref: fN,
          className: "CubeWarfareScoreBar",
          children: ["tdm" === XN[0] && (0, GN.jsx)(WN, {
            myTeam: TN,
            redScore: XN[1],
            blueScore: XN[2],
            leaderboard: ON,
            target: "diamonds" === LN ? jN : 0,
            clock: (0, GN.jsx)(mN, {
              endsAt: eN,
              label: gN
            })
          }), "ffa" === XN[0] && (0, GN.jsx)(zN, {
            myTeam: TN,
            myScore: RN,
            myRank: XN[1],
            playerCount: XN[2],
            leader: XN[3],
            second: XN[4],
            spectating: hN,
            target: jN,
            clock: (0, GN.jsx)(mN, {
              endsAt: eN,
              label: gN
            })
          })]
        }), null !== YN && (0, GN.jsxs)("div", {
          className: "CubeWarfareScoreLine SmallTextBold",
          children: [(0, GN.jsx)("span", {
            children: VN("cubeWarfareHud:gungameKills", {
              kills: YN[0],
              target: jN
            })
          }), "" !== YN[2] && (0, GN.jsxs)(GN.Fragment, {
            children: [(0, GN.jsx)("span", {
              "aria-hidden": !0,
              children: "\xb7"
            }), (0, GN.jsx)("span", {
              children: VN("cubeWarfareHud:nextWeapon")
            }), (0, GN.jsx)("span", {
              className: "CubeWarfareScoreLineItem",
              children: (0, GN.jsx)(aN.e, {
                itemName: YN[2],
                amount: 0,
                gunTransform: "none"
              })
            })]
          })]
        }), null === YN && "diamonds" === LN && (0, GN.jsxs)("div", {
          className: "CubeWarfareScoreLine SmallTextBold",
          children: [(0, GN.jsx)("span", {
            className: "CubeWarfareScoreLineItem",
            children: (0, GN.jsx)(aN.e, {
              itemName: "Diamond",
              amount: 0
            })
          }), (0, GN.jsx)("span", {
            children: VN("cubeWarfareHud:collectDiamonds")
          })]
        }), null === YN && "diamonds" !== LN && "tdm" === dN && !hN && (0, GN.jsxs)("div", {
          className: "CubeWarfareScoreLine SmallTextBold",
          children: [(0, GN.jsx)("span", {
            children: VN("cubeWarfareHud:yourScore")
          }), (0, GN.jsx)("b", {
            children: RN
          })]
        })]
      })
    }));

    function mN(NN) {
      let {
        endsAt: nN,
        label: eN
      } = NN;
      const tN = (0, LN.l)(nN);
      return (0, GN.jsxs)("div", {
        className: "CubeWarfareClock",
        children: [(0, GN.jsx)("div", {
          className: rN()("CubeWarfareClockTime", {
            Urgent: tN < 60
          }),
          children: (0, LN.e)(tN)
        }), (0, GN.jsx)("div", {
          className: "CubeWarfareClockLabel",
          children: eN
        })]
      })
    }

    function WN(NN) {
      const {
        t: nN
      } = (0, BN.D)(), eN = nN => NN.leaderboard.filter((NN => NN[2] === nN)), tN = {
        team: "Red",
        name: nN(gN.Red),
        score: NN.redScore,
        members: eN("Red")
      }, ON = {
        team: "Blue",
        name: nN(gN.Blue),
        score: NN.blueScore,
        members: eN("Blue")
      }, [VN, uN] = "Blue" === NN.myTeam ? [ON, tN] : [tN, ON], KN = (eN, tN) => (0, GN.jsxs)("div", {
        className: rN()("CubeWarfareSide", tN, `Team-${eN.team}`, {
          Mine: eN.team === NN.myTeam
        }),
        style: YN(eN.team, "tdm"),
        children: [eN.team === NN.myTeam && (0, GN.jsx)("span", {
          className: "CubeWarfareYouTag",
          children: nN("shootingOverlays:you")
        }), (0, GN.jsx)("div", {
          className: "CubeWarfareHeads",
          children: eN.members.map((NN => {
            let [nN, , , , , , eN] = NN;
            return (0, GN.jsx)("span", {
              className: rN()("CubeWarfareHead", {
                Dead: !eN
              }),
              children: (0, GN.jsx)(TN.c, {
                playerId: nN
              })
            }, nN)
          }))
        }), (0, GN.jsxs)("div", {
          className: "CubeWarfareSideText",
          children: [(0, GN.jsx)("div", {
            className: "CubeWarfareSideName",
            children: (0, GN.jsx)("span", {
              className: "CubeWarfareSideLabel",
              children: eN.name
            })
          }), (0, GN.jsx)("div", {
            className: "CubeWarfareSideScore SmallTextBold",
            children: eN.score
          })]
        }), (0, GN.jsx)(qN, {
          score: eN.score,
          target: NN.target
        })]
      });
      return (0, GN.jsxs)(GN.Fragment, {
        children: [KN(VN, "Left"), NN.clock, KN(uN, "Right")]
      })
    }

    function zN(NN) {
      var nN;
      const {
        t: eN
      } = (0, BN.D)(), tN = (0, TN.q)(), ON = null !== (nN = NN.second) && void 0 !== nN ? nN : NN.spectating || NN.playerCount > 1 ? NN.leader : null;
      return (0, GN.jsxs)(GN.Fragment, {
        children: [!NN.spectating && (0, GN.jsxs)("div", {
          className: rN()("CubeWarfareSide", "Left", "Mine", "Ffa"),
          style: {
            "--team": (0, hN.Eb)(NN.myTeam)
          },
          children: [(0, GN.jsx)("span", {
            className: "CubeWarfareYouTag",
            children: eN("shootingOverlays:you")
          }), (0, GN.jsxs)("div", {
            className: "CubeWarfareSideText",
            children: [(0, GN.jsx)("div", {
              className: "CubeWarfareSideName",
              children: (0, GN.jsx)("span", {
                className: "CubeWarfareSideLabel",
                children: eN("cubeWarfareHud:rank", {
                  rank: NN.myRank
                })
              })
            }), (0, GN.jsx)("div", {
              className: "CubeWarfareSideScore SmallTextBold",
              children: NN.myScore
            })]
          }), (0, GN.jsx)(qN, {
            score: NN.myScore,
            target: NN.target
          })]
        }), NN.clock, null !== ON && (0, GN.jsxs)("div", {
          className: rN()("CubeWarfareSide", "Right", "Ffa"),
          children: [(0, GN.jsxs)("div", {
            className: "CubeWarfareSideText",
            children: [(0, GN.jsxs)("div", {
              className: "CubeWarfareSideName",
              children: [(0, GN.jsx)("span", {
                className: "CubeWarfareSideLabel",
                children: null !== NN.second ? eN("cubeWarfareHud:second") : eN("cubeWarfareHud:leader")
              }), (0, GN.jsx)("span", {
                className: "CubeWarfareSideWho",
                children: tN(ON[1])
              })]
            }), (0, GN.jsx)("div", {
              className: "CubeWarfareSideScore SmallTextBold",
              children: ON[2]
            })]
          }), (0, GN.jsx)(qN, {
            score: ON[2],
            target: NN.target
          })]
        })]
      })
    }

    function qN(NN) {
      let {
        score: nN,
        target: eN
      } = NN;
      return (0, GN.jsx)("div", {
        className: rN()("CubeWarfareStrip", {
          Progress: eN > 0
        }),
        children: eN > 0 && (0, GN.jsx)("i", {
          style: {
            transform: `scaleX(${Math.min(1,nN/eN)})`
          }
        })
      })
    }
    var AN = eN(40798);
    const Nn = (0, tN.memo)((function(NN) {
      let {
        wire: nN
      } = NN;
      const {
        isTouchScreen: eN
      } = (0, UN.s)(["isTouchScreen"]);
      return eN ? (0, GN.jsx)("div", {
        className: "CubeWarfarePerkColumnTouch",
        children: (0, GN.jsx)(nn, {
          wire: nN,
          touch: !0
        })
      }) : (0, GN.jsx)(AN.g, {
        placement: "bottomLeft",
        children: (0, GN.jsx)(nn, {
          wire: nN
        })
      })
    }));

    function nn(NN) {
      let {
        wire: nN,
        touch: eN = !1
      } = NN;
      const {
        t: tN
      } = (0, BN.D)(), ON = nN[11], VN = nN[12], uN = VN.findIndex((NN => {
        let [, nN] = NN;
        return ON < nN
      }));
      return (0, GN.jsxs)("div", {
        className: "CubeWarfarePerkColumn",
        children: [(0, GN.jsxs)("div", {
          className: "CubeWarfarePerkPoints SmallTextBold",
          children: [(0, GN.jsx)(dN.d, {
            name: "crosshairs"
          }), ON]
        }), VN.map(((NN, nN) => {
          let [KN, HN, FN, fN, LN] = NN;
          const BN = ON >= HN,
            jN = 0 === nN ? 0 : VN[nN - 1][1],
            TN = BN ? 1 : nN === uN ? Math.max(0, (ON - jN) / (HN - jN)) : 0;
          return (0, GN.jsxs)("div", {
            className: rN()("CubeWarfarePerk", {
              Active: LN,
              Reached: BN,
              Next: nN === uN
            }),
            children: [(0, GN.jsxs)("div", {
              className: "CubeWarfarePerkTile",
              children: [!BN && (0, GN.jsx)("div", {
                className: "CubeWarfarePerkFill",
                style: {
                  transform: `scaleY(${TN})`
                }
              }), (0, GN.jsx)(dN.d, {
                name: fN || "lock"
              })]
            }), (0, GN.jsxs)("div", {
              className: "CubeWarfarePerkText SmallTextBold",
              children: [(0, GN.jsx)("span", {
                className: "CubeWarfarePerkName",
                children: FN || tN("cubeWarfareHud:tier", {
                  tier: KN
                })
              }), (0, GN.jsxs)("small", {
                children: [BN && tN(LN ? "cubeWarfareHud:active" : "cubeWarfareHud:noPerk"), !BN && !eN && tN("cubeWarfareHud:toGo", {
                  count: HN - ON
                }), !BN && eN && (0, GN.jsxs)(GN.Fragment, {
                  children: [(0, GN.jsx)(dN.d, {
                    name: "crosshairs"
                  }), " ", HN]
                })]
              })]
            })]
          }, KN)
        }))]
      })
    }
    var en = eN(43684);
    const tn = ["", "", "cubeWarfareHud:doubleKill", "cubeWarfareHud:tripleKill", "cubeWarfareHud:quadKill", "cubeWarfareHud:rampage"];

    function On(NN) {
      let {
        store: nN
      } = NN;
      const eN = Hn((0, bN.g)(nN, "kill"), 2500),
        tN = (0, TN.q)();
      return eN ? (0, GN.jsx)(un, {
        victimName: tN(eN.wire[2]),
        headshot: eN.wire[4],
        killsThisLife: eN.wire[5],
        gold: eN.wire[6]
      }, eN.seq) : null
    }

    function Vn(NN) {
      let {
        store: nN
      } = NN;
      const eN = Hn((0, bN.g)(nN, "tier"), 3500);
      return eN ? (0, GN.jsx)(Kn, {
        tier: eN.wire[1],
        perk: eN.wire[2],
        icon: eN.wire[3]
      }, eN.seq) : null
    }

    function un(NN) {
      let {
        victimName: nN,
        headshot: eN,
        killsThisLife: tN,
        gold: ON
      } = NN;
      const {
        t: VN
      } = (0, BN.D)(), uN = tn[Math.min(tN, tn.length - 1)];
      return (0, GN.jsxs)("div", {
        className: "CubeWarfareKillPop",
        children: [uN && (0, GN.jsx)("div", {
          className: "CubeWarfareMultiKill SmallTextBold",
          children: VN(uN)
        }), (0, GN.jsxs)("div", {
          className: "CubeWarfareKillLine SmallTextBold",
          children: [(0, GN.jsx)("span", {
            className: "CubeWarfareKillTag",
            children: VN("cubeWarfareHud:eliminated")
          }), (0, GN.jsx)("span", {
            className: "CubeWarfareKillName",
            children: nN
          })]
        }), (0, GN.jsxs)("div", {
          className: "CubeWarfareKillRewards",
          children: [ON > 0 && (0, GN.jsxs)("span", {
            className: "CubeWarfareReward Gold SmallTextBold",
            children: [`+${ON}`, (0, GN.jsx)(dN.d, {
              name: "coins",
              className: "CubeWarfareCoin"
            })]
          }), eN && (0, GN.jsxs)("span", {
            className: "CubeWarfareReward Headshot SmallTextBold",
            children: [(0, GN.jsx)(dN.d, {
              name: "crosshairs"
            }), VN("shootingOverlays:headshot")]
          })]
        })]
      })
    }

    function Kn(NN) {
      let {
        tier: nN,
        perk: eN,
        icon: tN
      } = NN;
      const {
        t: ON
      } = (0, BN.D)();
      return (0, GN.jsxs)("div", {
        className: "CubeWarfareTierBanner",
        children: [(0, GN.jsx)("div", {
          className: "CubeWarfareTierIcon",
          children: (0, GN.jsx)(dN.d, {
            name: tN || "crosshairs"
          })
        }), (0, GN.jsxs)("div", {
          children: [(0, GN.jsx)("div", {
            className: "CubeWarfareTierTitle",
            children: ON("cubeWarfareHud:tierReached", {
              tier: nN
            })
          }), (0, GN.jsx)("div", {
            className: "CubeWarfareTierPerk SmallTextBold",
            children: eN ? ON("cubeWarfareHud:perkActive", {
              perk: eN
            }) : ON("cubeWarfareHud:noPerk")
          })]
        })]
      })
    }

    function Hn(NN, nN) {
      return (0, en.e)(NN ? NN.at + nN : 0), NN && performance.now() - NN.at < nN ? NN : null
    }
    var Fn = eN(4004);

    function fn() {
      var NN, nN;
      const eN = null === (NN = (0, Fn.k)("currencyAmounts")) || void 0 === NN || null === (nN = NN.gold) || void 0 === nN ? void 0 : nN.amount,
        [ON, VN] = (0, tN.useState)(0),
        uN = (0, tN.useRef)(eN);
      return (0, tN.useEffect)((() => {
        void 0 !== eN && void 0 !== uN.current && eN > uN.current && VN((NN => NN + 1)), uN.current = eN
      }), [eN]), void 0 === eN ? null : (0, GN.jsx)(AN.g, {
        placement: "statBars",
        children: (0, GN.jsxs)("div", {
          className: rN()("CubeWarfareWallet SmallTextBold", {
            Bump: ON > 0
          }),
          children: [(0, GN.jsx)(dN.d, {
            name: "coins",
            className: "CubeWarfareCoin"
          }), eN]
        }, ON)
      })
    }

    function rn(NN) {
      let {
        endsAt: nN
      } = NN;
      return 0 === nN ? null : (0, GN.jsx)(Ln, {
        endsAt: nN
      }, nN)
    }

    function dn(NN) {
      let {
        endsAt: nN
      } = NN;
      return (0, en.e)(nN), nN <= performance.now() ? null : (0, GN.jsx)("div", {
        className: "CubeWarfareProtectionEdge"
      })
    }

    function Ln(NN) {
      let {
        endsAt: nN
      } = NN;
      const {
        t: eN
      } = (0, BN.D)(), [ON] = (0, tN.useState)((() => Math.max(0, nN - performance.now())));
      return (0, en.e)(nN), nN <= performance.now() ? null : (0, GN.jsxs)("div", {
        className: "CubeWarfareProtection",
        children: [(0, GN.jsx)(dN.d, {
          name: "shield-halved",
          className: "CubeWarfareProtectionIcon"
        }), (0, GN.jsxs)("div", {
          className: "CubeWarfareProtectionText SmallTextBold",
          children: [eN("cubeWarfareHud:spawnProtected"), (0, GN.jsx)("small", {
            children: eN("cubeWarfareHud:spawnProtectedHint")
          })]
        }), (0, GN.jsx)("div", {
          className: "CubeWarfareProtectionDrain",
          style: {
            "--cubeWarfareDrainMs": `${ON}ms`
          }
        })]
      })
    }
    var Bn = eN(43681),
      jn = eN(2392);
    const Tn = NN => {
      var nN;
      const eN = null === (nN = NN.attributes.customAttributes) || void 0 === nN ? void 0 : nN.shotsLeft;
      return "number" === typeof eN && NN.clipSize ? (0, GN.jsx)(hn, {
        item: NN,
        shotsLeft: eN,
        clipSize: NN.clipSize
      }) : null
    };

    function hn(NN) {
      let {
        item: nN,
        shotsLeft: eN,
        clipSize: ON
      } = NN;
      const {
        t: VN
      } = (0, BN.D)(), uN = function(NN, nN, eN) {
        const [ON, VN] = (0, tN.useState)(null), uN = (0, tN.useRef)(NN), KN = (0, tN.useRef)(0);
        return (0, QN.e)("middleScreenBarInitiate", (NN => {
          let {
            duration: eN
          } = NN;
          eN >= 400 && uN.current < nN && VN({
            key: ++KN.current,
            ms: eN
          })
        })), (0, QN.e)("middleScreenBarRemove", (() => {
          VN(null)
        })), (0, tN.useEffect)((() => {
          const nN = NN > uN.current;
          uN.current = NN, nN && VN(null)
        }), [NN]), (0, tN.useEffect)((() => {
          VN(null)
        }), [eN]), (0, tN.useEffect)((() => {
          if (!ON) return;
          const NN = window.setTimeout((() => {
            VN(null)
          }), ON.ms);
          return () => {
            window.clearTimeout(NN)
          }
        }), [ON]), ON
      }(eN, ON, nN.instance), KN = eN <= Math.ceil(.25 * ON);
      return (0, GN.jsx)(AN.g, {
        placement: "statBars",
        children: (0, GN.jsxs)("div", {
          className: rN()("CubeWarfareAmmo", {
            Low: KN,
            Reloading: null !== uN
          }),
          children: [null === uN && (0, GN.jsxs)(GN.Fragment, {
            children: [(0, GN.jsx)("span", {
              className: "CubeWarfareAmmoMag SmallTextBold",
              children: eN
            }), (0, GN.jsx)("span", {
              className: "CubeWarfareAmmoClip SmallTextBold",
              children: `/ ${ON}`
            })]
          }), null !== uN && (0, GN.jsxs)("span", {
            className: "CubeWarfareAmmoReloading SmallTextBold",
            children: [VN("cubeWarfareHud:reloading"), (0, GN.jsx)("i", {
              className: "CubeWarfareAmmoReloadBar",
              style: {
                "--cubeWarfareReloadMs": `${uN.ms}ms`
              }
            }, uN.key)]
          }), (0, GN.jsx)("span", {
            className: "CubeWarfareAmmoGun",
            children: (0, GN.jsx)(aN.e, {
              itemName: nN.name,
              amount: 0,
              gunTransform: "none"
            })
          }), KN && null === uN && (0, GN.jsx)(jn.b, {
            noaAction: "ReloadGun",
            className: "CubeWarfareAmmoKey",
            padHidesKey: !0
          })]
        })
      })
    }

    function Rn(NN) {
      let {
        store: nN
      } = NN;
      const eN = (0, bN.g)(nN, "hud"),
        ON = (0, bN.g)(nN, "leaderboard"),
        VN = (0, TN.m)();
      ! function(NN) {
        (0, tN.useEffect)((() => {
          const nN = (0, lN.n)({
              headshot: (nN, eN) => {
                var tN;
                const ON = performance.now(),
                  VN = NN.get("killfeed").findLast((NN => {
                    let {
                      at: tN,
                      wire: VN
                    } = NN;
                    return VN[0] === nN && VN[1] === eN && ON - tN < 3e3
                  }));
                return null !== (tN = null === VN || void 0 === VN ? void 0 : VN.wire[3]) && void 0 !== tN && tN
              },
              streakLabel: NN => `\xd7${NN}`
            }),
            eN = (0, lN.m)(Tn);
          return () => {
            nN(), eN()
          }
        }), [NN])
      }(nN);
      const uN = eN.wire;
      if (!uN || "match" !== uN[1] || VN) return null;
      const KN = !uN[7];
      return (0, GN.jsxs)("div", {
        className: "CubeWarfareHud",
        children: [(0, GN.jsx)(EN, {
          wire: uN,
          endsAt: eN.endsAt,
          leaderboard: ON
        }), KN && (0, GN.jsxs)(GN.Fragment, {
          children: [(0, GN.jsx)(Nn, {
            wire: uN
          }), (0, GN.jsx)(Xn, {
            store: nN,
            protectionEndsAt: eN.spawnProtectionEndsAt
          }), (0, GN.jsx)(fn, {}), (0, GN.jsx)(dn, {
            endsAt: eN.spawnProtectionEndsAt
          })]
        })]
      })
    }

    function Xn(NN) {
      let {
        store: nN,
        protectionEndsAt: eN
      } = NN;
      const {
        isTouchScreen: tN
      } = (0, UN.s)(["isTouchScreen"]), ON = (0, QN.f)("aimingOverlay", "none"), VN = (0, GN.jsx)(rn, {
        endsAt: eN
      }), uN = (0, GN.jsx)(Vn, {
        store: nN
      }), KN = (0, GN.jsx)(On, {
        store: nN
      });
      if (!tN) return (0, GN.jsxs)(Bn.d, {
        place: "OverHotbar",
        children: [VN, uN, KN]
      });
      const HN = "sniper" === ON;
      return (0, GN.jsxs)(GN.Fragment, {
        children: [(0, GN.jsxs)(Bn.d, {
          place: "AboveCrosshair",
          hidden: HN,
          children: [VN, KN]
        }), (0, GN.jsx)(Bn.d, {
          place: "BelowCrosshair",
          hidden: HN,
          children: uN
        })]
      })
    }
    var Yn = eN(43700),
      gn = eN(435),
      Jn = eN(1797),
      wn = eN(43703),
      Zn = eN(43691);

    function bn(NN) {
      var nN;
      let {
        store: eN,
        variation: tN,
        state: ON
      } = NN;
      const {
        t: VN
      } = (0, BN.D)(), uN = (0, bN.g)(eN, "death"), KN = (0, bN.g)(eN, "leaderboard"), HN = (0, TN.q)(), FN = (0, Zn.f)(uN, ON.alive), [, fN, rN, LN, jN, hN, YN, gN, JN] = null !== FN && void 0 !== FN ? FN : [], iN = "player" === fN && "" !== rN, wN = null === (nN = KN.find((NN => NN[0] === rN))) || void 0 === nN ? void 0 : nN[2];
      return (0, GN.jsxs)("div", {
        className: "ShootingDeathCard MatchDeathCard",
        style: {
          "--team": iN && wN ? XN(wN, tN) : void 0
        },
        children: [(0, GN.jsx)(wn.b, {
          killerId: iN && null !== rN && void 0 !== rN ? rN : null,
          eyebrow: iN && VN(`${RN}killedBy`),
          title: iN ? HN(null !== LN && void 0 !== LN ? LN : "") : VN(Gn(fN)),
          detail: jN && (0, GN.jsxs)(GN.Fragment, {
            children: [(0, GN.jsx)("span", {
              className: "ShootingDeathGun",
              children: (0, GN.jsx)(aN.e, {
                itemName: jN,
                amount: 0,
                gunTransform: "none"
              })
            }), (0, GN.jsx)("span", {
              children: jN
            }), hN && (0, GN.jsxs)("span", {
              className: "ShootingDeathHeadshot",
              children: [(0, GN.jsx)(dN.d, {
                name: "crosshairs"
              }), " ", VN(`${RN}headshot`)]
            })]
          }),
          state: ON
        }), FN && (0, GN.jsxs)("div", {
          className: "ShootingDeathLife",
          children: [(0, GN.jsx)(TN.f, {
            value: String(YN),
            label: VN(`${RN}killsThisLife`)
          }), (0, GN.jsx)(TN.f, {
            icon: (0, GN.jsx)(dN.d, {
              name: "crosshairs"
            }),
            value: String(gN),
            label: VN(`${RN}streakPoints`)
          }), (0, GN.jsx)(TN.f, {
            icon: (0, GN.jsx)(dN.d, {
              name: "coins"
            }),
            value: `+${JN}`,
            label: VN(`${RN}goldEarned`),
            gold: !0
          })]
        }), (0, GN.jsxs)("div", {
          className: "ShootingDeathActions",
          children: [(0, GN.jsx)(Jn.f, {
            className: "ShootingDeathLoadout",
            onClick: () => {
              UN.d.set({
                openEverythingMenuName: gn.o.SHOP
              })
            },
            touchPressOn: "pointerup",
            children: (0, GN.jsxs)("span", {
              className: "ShootingDeathLoadoutText",
              children: [VN(`${RN}changeLoadout`), (0, GN.jsx)(jn.b, {
                noaAction: "OpenShop",
                padHidesKey: !0
              })]
            })
          }), (0, GN.jsx)("div", {
            className: "ShootingDeathStatus FullyFancyText",
            children: ON.status
          })]
        })]
      })
    }

    function Gn(NN) {
      switch (NN) {
        case "self":
          return `${RN}diedSelf`;
        case "void":
          return `${RN}diedVoid`;
        default:
          return "respawnPage:youDied"
      }
    }
    var sn = eN(2502);
    const cn = [1, 0, 2],
      yn = [`${RN}place1`, `${RN}place2`, `${RN}place3`],
      Cn = [`${RN}place1Short`, `${RN}place2Short`, `${RN}place3Short`],
      Mn = {
        streak: `${RN}reasonTimeUp_streak`,
        diamonds: `${RN}reasonTimeUp_diamonds`,
        kills: `${RN}reasonTimeUp_kills`
      },
      Dn = {
        streak: null,
        diamonds: `${RN}reasonTarget_diamonds`,
        kills: `${RN}reasonTarget_kills`
      };

    function pn(NN) {
      let {
        store: nN
      } = NN;
      const eN = (0, bN.g)(nN, "roundEnd"),
        tN = (0, bN.g)(nN, "hud").wire,
        ON = (0, sn.k)("localPlayerAlive"),
        VN = (0, LN.l)(eN.lobbyAt),
        uN = (0, TN.m)();
      return "roundEnd" !== eN.wire[0] || !tN || !ON || VN <= 0 || uN ? null : (0, GN.jsx)(vn, {
        wire: eN.wire,
        hud: tN,
        lobbyAt: eN.lobbyAt,
        secondsLeft: VN
      }, eN.lobbyAt)
    }
    const vn = (0, tN.memo)((function(NN) {
      let {
        wire: nN,
        hud: eN,
        lobbyAt: ON,
        secondsLeft: VN
      } = NN;
      const {
        t: uN
      } = (0, BN.D)(), [KN] = (0, tN.useState)((() => Math.max(0, ON - performance.now()))), HN = (0, TN.q)(), [, FN, fN, LN, , jN, hN, XN, JN, iN, , wN, bN, sN, cN, oN, yN, CN] = nN, [, , MN, DN, , pN, vN, IN] = eN, SN = "tdm" === MN, kN = NN => NN === vN ? uN(`${RN}teamYours`, {
        team: uN(gN[NN])
      }) : uN(gN[NN]);
      return (0, GN.jsxs)("div", {
        className: rN()("ShootingResults", "win" === FN ? "Won" : "Lost"),
        style: {
          "--lobbyMs": `${CN}ms`,
          "--lobbyElapsedMs": `${Math.max(0,CN-KN)}ms`
        },
        children: [(0, GN.jsx)(TN.e, {
          children: In(uN, nN, SN, IN, HN)
        }), (0, GN.jsxs)("div", {
          className: "ShootingResultsScore FullyFancyText",
          children: [SN && (0, GN.jsxs)(GN.Fragment, {
            children: [(0, GN.jsx)("span", {
              className: "ShootingResultsTeam",
              children: kN("Red")
            }), (0, GN.jsx)("b", {
              style: YN("Red", "tdm"),
              children: XN
            }), (0, GN.jsx)("span", {
              className: "ShootingResultsDash",
              children: "\u2013"
            }), (0, GN.jsx)("b", {
              style: YN("Blue", "tdm"),
              children: JN
            }), (0, GN.jsx)("span", {
              className: "ShootingResultsTeam",
              children: kN("Blue")
            })]
          }), !SN && ("win" === FN || "" !== jN) && (0, GN.jsxs)(GN.Fragment, {
            children: [(0, GN.jsx)("span", {
              className: "ShootingResultsTeam",
              children: "win" === FN ? uN(`${RN}youWonWith`) : uN(`${RN}playerWonWith`, {
                name: HN(jN)
              })
            }), (0, GN.jsx)("b", {
              style: YN(LN, "ffa"),
              children: iN
            })]
          })]
        }), (0, GN.jsx)("div", {
          className: "ShootingResultsWhy SmallTextBold",
          children: Sn(uN, hN, SN, ZN(DN), pN)
        }), wN.length > 0 && (0, GN.jsx)("div", {
          className: "ShootingResultsPodium",
          children: cn.filter((NN => NN < wN.length)).map((NN => (0, GN.jsx)(kn, {
            entry: wN[NN],
            place: NN,
            mvp: wN[NN][0] === bN,
            tdm: SN
          }, NN)))
        }), !IN && (0, GN.jsxs)("div", {
          className: "ShootingResultsYou",
          children: [(0, GN.jsx)(TN.f, {
            value: String(sN),
            label: uN(`${RN}kills`)
          }), (0, GN.jsx)(TN.f, {
            value: String(cN),
            label: uN(`${RN}deaths`)
          }), (0, GN.jsx)(TN.f, {
            icon: (0, GN.jsx)(dN.d, {
              name: "crosshairs"
            }),
            value: String(oN),
            label: uN(`${RN}bestStreak`)
          }), (0, GN.jsx)(TN.f, {
            icon: (0, GN.jsx)(dN.d, {
              name: "coins"
            }),
            value: `+${yN}`,
            label: uN(`${RN}goldEarned`),
            gold: !0
          })]
        }), (0, GN.jsxs)("div", {
          className: "ShootingResultsNext SmallTextBold",
          children: [(0, GN.jsx)("span", {
            children: uN(`${RN}backToLobby`, {
              seconds: String(VN)
            })
          }), (0, GN.jsx)("span", {
            className: "ShootingResultsBar",
            children: (0, GN.jsx)("i", {})
          })]
        })]
      })
    }));

    function In(NN, nN, eN, tN, ON) {
      const [, VN, uN, KN, , HN] = nN;
      return tN && eN ? NN(`${RN}teamWins`, {
        team: iN(KN) ? NN(gN[KN]) : KN
      }) : tN ? "" === HN ? NN(`${RN}matchOver`) : NN(`${RN}playerWins`, {
        name: ON(HN)
      }) : "win" === VN ? NN(`${RN}victory`) : eN || 0 === uN ? NN(`${RN}defeat`) : uN <= yn.length ? NN(yn[uN - 1]) : NN(`${RN}placeNth`, {
        place: String(uN)
      })
    }

    function Sn(NN, nN, eN, tN, ON) {
      switch (nN) {
        case "timeUp":
          return NN(Mn[tN]);
        case "target": {
          const nN = Dn[tN];
          return nN && ON > 0 ? NN(nN, {
            target: String(ON)
          }) : NN(`${RN}reasonTarget`)
        }
        case "lastTeam":
          return NN(eN ? `${RN}reasonLastTeam` : `${RN}reasonLastPlayer`)
      }
    }

    function kn(NN) {
      let {
        entry: nN,
        place: eN,
        mvp: tN,
        tdm: ON
      } = NN;
      const {
        t: VN
      } = (0, BN.D)(), uN = (0, TN.q)(), [KN, HN, FN, fN, LN] = nN, jN = (0, TN.i)();
      return (0, GN.jsxs)("div", {
        className: rN()("ShootingPodiumCard", `Place${eN+1}`, {
          Mvp: tN,
          Mine: KN === jN,
          Team: ON
        }),
        style: ON ? YN(FN, "tdm") : void 0,
        children: [tN && (0, GN.jsx)("span", {
          className: "ShootingPodiumCrown",
          children: (0, GN.jsx)(dN.d, {
            name: "crown"
          })
        }), (0, GN.jsx)("div", {
          className: "ShootingPodiumHead",
          children: (0, GN.jsx)(TN.c, {
            playerId: KN
          })
        }), (0, GN.jsxs)("div", {
          className: "ShootingPodiumPlace SmallTextBold",
          children: [VN(Cn[eN]), tN && ` \xb7 ${VN(`${RN}mvp`)}`]
        }), (0, GN.jsx)("div", {
          className: "ShootingPodiumName SmallTextBold",
          children: uN(HN)
        }), (0, GN.jsx)("div", {
          className: "ShootingPodiumStats SmallTextBold",
          children: VN(`${RN}podiumStats`, {
            kills: String(fN),
            score: String(LN)
          })
        })]
      })
    }

    function Un(NN) {
      var nN, eN;
      let {
        store: ON,
        variation: VN
      } = NN;
      const KN = "lobby" !== (null !== (nN = null === (eN = (0, bN.g)(ON, "hud").wire) || void 0 === eN ? void 0 : eN[1]) && void 0 !== nN ? nN : "lobby");
      return (0, Yn.b)(KN), (0, tN.useEffect)((() => (0, uN.N)((NN => (0, GN.jsx)(bn, {
        store: ON,
        variation: VN,
        state: NN
      })))), [ON, VN]), (0, GN.jsx)(pn, {
        store: ON
      })
    }

    function Qn(NN) {
      return (0, GN.jsxs)(GN.Fragment, {
        children: [(0, GN.jsx)(Rn, {
          ...NN
        }), (0, GN.jsx)(Un, {
          ...NN
        }), (0, GN.jsx)(SN, {
          ...NN
        })]
      })
    }
    const xn = "CubeWarfareUi",
      an = "CubeWarfareFfa",
      Pn = function(NN, nN, eN, VN) {
        let {
          localPlayerId: fN
        } = VN;
        const rN = new DN,
          dN = "tdm" === eN ? "tdm" : "ffa";
        let LN = null,
          BN = null,
          jN = null;
        return {
          onCreate: NN => {
            document.body.classList.add(xn), document.body.classList.toggle(an, "ffa" === dN), BN = new HN.d(NN, fN), jN = (0, FN.f)(NN), LN = (0, uN.R)((0, tN.createElement)(tN.Fragment, null, (0, tN.createElement)(KN.c, {
              controller: BN
            }), (0, tN.createElement)(Qn, {
              store: rN,
              votes: jN,
              variation: dN
            })), {
              content: (0, tN.createElement)(oN, {
                store: rN,
                variation: dN
              })
            })
          },
          onClose: () => {
            var NN, nN, eN;
            document.body.classList.remove(xn, an), null === (NN = LN) || void 0 === NN || NN(), LN = null, null === (nN = BN) || void 0 === nN || nN.dispose(), BN = null, null === (eN = jN) || void 0 === eN || eN.dispose(), jN = null
          },
          onAfterRender: (NN, nN) => {
            var eN;
            null === (eN = BN) || void 0 === eN || eN.frame(nN.cameraHeading)
          },
          onReceivedMessageFromServer: (NN, nN) => {
            if (rN.vr(NN, nN), NN === ON) {
              var eN;
              const NN = rN.get("lobby").wire;
              null === (eN = jN) || void 0 === eN || eN.onCards("lobby" === NN[0] ? NN[9] : [])
            }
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
  43882: (NN, nN, eN) => {
    eN.d(nN, {
      c: () => VN
    });
    var tN = eN(77),
      ON = eN(1521);
    const VN = (0, tN.memo)((function(NN) {
      let {
        controller: nN
      } = NN;
      return (0, ON.jsxs)("div", {
        className: "DamageFeedback",
        ref: nN.bindElement,
        children: [(0, ON.jsx)("div", {
          className: "DamageFeedbackLow",
          children: (0, ON.jsx)("div", {
            className: "DamageFeedbackShade"
          })
        }), (0, ON.jsx)("div", {
          className: "DamageFeedbackArcs"
        })]
      })
    }))
  },
  43876: (NN, nN, eN) => {
    eN.d(nN, {
      d: () => HN
    });
    var tN = eN(4016),
      ON = eN(27);
    const VN = "DamageFeedbackArcsShown",
      uN = .45,
      KN = .2;
    class HN {
      constructor(NN, nN) {
        let {
          arcs: eN = !0,
          edgeGlow: tN = !0,
          lowHealthShade: VN = !0,
          enabled: uN = !0
        } = arguments.length > 2 && void 0 !== arguments[2] ? arguments[2] : {};
        this.api = NN, this.localPlayerId = nN, this.root = null, this.lowLayer = null, this.arcLayer = null, this.arcs = [], this.flashes = [], this.lastHealthPool = null, this.lastDrop = {
          frac: 0,
          at: -1 / 0
        }, this.maxHealth = null, this.Xe = 1, this.dead = !1, this.enabled = void 0, this.parts = void 0, this.cameraHeading = 0, this.token = void 0, this.readHealth = NaN, this.readShield = NaN, this.readMaxHealth = NaN, this.readWatching = void 0, this.bindElement = NN => {
          var nN, eN;
          this.clearHits(), this.root = NN, this.lowLayer = null !== (nN = null === NN || void 0 === NN ? void 0 : NN.querySelector(".DamageFeedbackLow")) && void 0 !== nN ? nN : null, this.arcLayer = null !== (eN = null === NN || void 0 === NN ? void 0 : NN.querySelector(".DamageFeedbackArcs")) && void 0 !== eN ? eN : null, this.showRoot(), this.drawLow()
        }, this.parts = {
          arcs: eN,
          edgeGlow: tN,
          lowHealthShade: VN
        }, this.enabled = uN, this.token = ON.k.subscribe("damagedByOtherPlayer", (NN => {
          let {
            direction: nN,
            he: eN
          } = NN;
          this.onHurt(nN, eN)
        })), this.syncHealth(), this.showCustomDamage()
      }
      bJ(NN) {
        NN !== this.enabled && (this.enabled = NN, this.showCustomDamage(), NN || this.clearHits(), this.showRoot())
      }
      frame(NN) {
        this.syncHealth(), this.cameraHeading = NN;
        for (const nN of this.arcs) this.drawArcAngle(nN)
      }
      dispose() {
        ON.k.unsubscribe(this.token), this.clearHits(), document.body.classList.remove(VN)
      }
      showCustomDamage() {
        document.body.classList.toggle(VN, this.enabled && this.parts.arcs)
      }
      showRoot() {
        this.root && (this.root.style.display = this.enabled ? "" : "none")
      }
      syncHealth() {
        var NN;
        const nN = this.api.getClientOption(this.localPlayerId, "_spectatorHud"),
          eN = null !== (NN = null === nN || void 0 === nN ? void 0 : nN.watchingId) && void 0 !== NN ? NN : null;
        eN !== this.readWatching && (void 0 !== this.readWatching && (this.readHealth = NaN, this.lastHealthPool = null, this.lastDrop = {
          frac: 0,
          at: -1 / 0
        }, this.clearHits()), this.readWatching = eN);
        const ON = (0, tN.h)(nN, "_health", this.api.getClientOption(this.localPlayerId, "_health")),
          VN = (0, tN.h)(nN, "_shield", this.api.getClientOption(this.localPlayerId, "_shield")),
          uN = (0, tN.h)(nN, "_totalMaxHealth", this.api.getClientOption(this.localPlayerId, "_totalMaxHealth"));
        if (Object.is(ON, this.readHealth) && Object.is(VN, this.readShield) && Object.is(uN, this.readMaxHealth)) return;
        if (this.readHealth = ON, this.readShield = VN, this.readMaxHealth = uN, null === ON || void 0 === ON || !uN) return this.lastHealthPool = null, this.maxHealth = null, this.Xe = 1, this.dead = !1, void this.drawLow();
        const KN = ON + (null !== VN && void 0 !== VN ? VN : 0);
        if (null !== this.lastHealthPool && KN < this.lastHealthPool) {
          const NN = performance.now(),
            nN = (this.lastHealthPool - KN) / uN;
          this.lastDrop = NN - this.lastDrop.at < 300 ? {
            frac: this.lastDrop.frac + nN,
            at: this.lastDrop.at
          } : {
            frac: nN,
            at: NN
          }
        }
        this.dead = ON <= 0, this.dead && this.clearHits(), this.lastHealthPool = KN, this.maxHealth = uN, this.Xe = ON > 0 ? ON / uN : 1, this.drawLow()
      }
      onHurt(NN, nN) {
        if (this.syncHealth(), this.dead || !this.enabled) return;
        const eN = Math.min(1, this.takeDamageFrac(nN) / .3);
        null !== NN && this.parts.arcs && this.showArc(NN, eN), this.parts.edgeGlow && this.flashEdge(null === NN ? null : NN - this.cameraHeading, .4 + .6 * eN)
      }
      takeDamageFrac(NN) {
        if (void 0 !== NN && this.maxHealth) return NN / this.maxHealth;
        if (performance.now() - this.lastDrop.at >= 300) return .12;
        const {
          frac: nN
        } = this.lastDrop;
        return this.lastDrop = {
          frac: 0,
          at: -1 / 0
        }, nN
      }
      drawLow() {
        if (!this.lowLayer || !this.parts.lowHealthShade) return;
        const NN = fN((uN - this.Xe) / .25),
          nN = fN((KN - this.Xe) / .15000000000000002),
          eN = this.Xe < uN;
        this.lowLayer.classList.toggle("Active", eN), this.lowLayer.classList.toggle("Critical", this.Xe < KN), this.lowLayer.style.opacity = String(eN ? .55 + .3 * NN + .15 * nN : 0)
      }
      showArc(NN, nN) {
        var eN, tN;
        if (!this.arcLayer) return;
        let ON = this.arcs.find((nN => FN(nN.direction, NN) < .6));
        if (!ON) {
          const nN = document.createElement("div");
          nN.className = "DamageFeedbackArc", nN.appendChild(document.createElement("div")).className = "DamageFeedbackArcBand", this.arcLayer.appendChild(nN), ON = {
            element: nN,
            direction: NN,
            drawnAngle: null,
            fade: null,
            pop: null
          }, this.arcs.push(ON)
        }
        ON.direction = NN, this.drawArcAngle(ON);
        const VN = ON.fade ? Number(getComputedStyle(ON.element).opacity) : 0;
        null === (eN = ON.fade) || void 0 === eN || eN.cancel(), null === (tN = ON.pop) || void 0 === tN || tN.cancel(), ON.element.style.opacity = "1";
        const uN = ON.element.animate([{
          opacity: VN
        }, {
          opacity: 1
        }], 144);
        ON.fade = uN, ON.pop = ON.element.animate([{
          scale: 1.1 + (1.16 - 1.1) * nN
        }, {
          scale: 1
        }], {
          duration: 160,
          easing: "cubic-bezier(0.2, 0.7, 0.3, 1)"
        });
        const KN = ON;
        uN.onfinish = () => {
          if (KN.fade !== uN) return;
          const NN = KN.element.animate([{
            opacity: 1
          }, {
            opacity: 0
          }], {
            delay: 936,
            duration: 864,
            easing: "cubic-bezier(0.4, 0, 0.7, 1)",
            fill: "forwards"
          });
          NN.startTime = uN.startTime, KN.fade = NN, NN.onfinish = () => {
            KN.fade === NN && (KN.element.remove(), rN(this.arcs, KN))
          }
        }
      }
      drawArcAngle(NN) {
        const nN = NN.direction - this.cameraHeading;
        (null === NN.drawnAngle || Math.abs(nN - NN.drawnAngle) > .005) && (NN.drawnAngle = nN, NN.element.style.rotate = `${nN}rad`)
      }
      flashEdge(NN, nN) {
        var eN, tN, ON;
        if (!this.root) return;
        let VN = this.flashes.find((nN => null === nN.angle || null === NN ? nN.angle === NN : FN(nN.angle, NN) < .5));
        if (!VN) {
          const nN = document.createElement("div");
          nN.className = "DamageFeedbackFlash";
          const eN = nN.appendChild(document.createElement("div"));
          eN.className = "DamageFeedbackFlashGlow", this.root.insertBefore(nN, this.arcLayer), VN = {
            element: nN,
            glow: eN,
            angle: NN,
            level: 0,
            animation: null
          }, this.flashes.push(VN)
        }
        const uN = null === (eN = VN.animation) || void 0 === eN || null === (tN = eN.effect) || void 0 === tN ? void 0 : tN.getComputedTiming().progress,
          KN = null === uN || void 0 === uN ? 0 : VN.level * (1 - uN);
        VN.level = Math.min(1, Math.max(nN, KN + .6 * nN)), VN.angle = NN;
        const {
          x: HN,
          y: fN,
          rx: dN,
          ry: LN
        } = function(NN, nN) {
          const eN = window.innerWidth,
            tN = window.innerHeight;
          if (null === NN) return {
            x: eN / 2,
            y: tN / 2,
            rx: 0,
            ry: 0
          };
          const ON = Math.sin(NN),
            VN = -Math.cos(NN),
            uN = eN / 2 / Math.max(1e-6, Math.abs(ON)),
            KN = tN / 2 / Math.max(1e-6, Math.abs(VN)),
            HN = Math.min(uN, KN),
            FN = Math.round(eN / 2 + ON * HN),
            fN = Math.round(tN / 2 + VN * HN),
            rN = tN / 100 * (.85 + .25 * nN),
            dN = uN <= KN,
            LN = Math.round((dN ? 30 : 74) * rN),
            BN = Math.round((dN ? 58 : 26) * rN);
          return {
            x: FN,
            y: fN,
            rx: LN,
            ry: BN
          }
        }(NN, VN.level), {
          style: BN
        } = VN.glow;
        VN.glow.classList.toggle("Everywhere", null === NN), BN.setProperty("--glowX", `${HN}px`), BN.setProperty("--glowY", `${fN}px`), BN.setProperty("--glowRx", `${dN}px`), BN.setProperty("--glowRy", `${LN}px`), VN.element.style.transformOrigin = `${HN}px ${fN}px`, null === (ON = VN.animation) || void 0 === ON || ON.cancel();
        const jN = VN.element.animate([{
          opacity: 0,
          scale: .82,
          easing: "cubic-bezier(0.2, 0.8, 0.3, 1)"
        }, {
          opacity: VN.level,
          scale: 1,
          offset: .12,
          easing: "linear"
        }, {
          opacity: .8 * VN.level,
          offset: .38,
          easing: "cubic-bezier(0.4, 0, 0.7, 1)"
        }, {
          opacity: 0,
          scale: .92
        }], {
          duration: 520 + 180 * VN.level
        });
        VN.animation = jN;
        const TN = VN;
        jN.onfinish = () => {
          TN.animation === jN && (TN.element.remove(), rN(this.flashes, TN))
        }
      }
      clearHits() {
        for (const tN of this.arcs) {
          var NN, nN;
          null === (NN = tN.fade) || void 0 === NN || NN.cancel(), tN.fade = null, null === (nN = tN.pop) || void 0 === nN || nN.cancel(), tN.element.remove()
        }
        this.arcs.length = 0;
        for (const tN of this.flashes) {
          var eN;
          null === (eN = tN.animation) || void 0 === eN || eN.cancel(), tN.element.remove()
        }
        this.flashes.length = 0
      }
    }

    function FN(NN, nN) {
      return Math.abs(Math.atan2(Math.sin(NN - nN), Math.cos(NN - nN)))
    }

    function fN(NN) {
      return Math.max(0, Math.min(1, NN))
    }

    function rN(NN, nN) {
      const eN = NN.indexOf(nN); - 1 !== eN && NN.splice(eN, 1)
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
  40279: (NN, nN, eN) => {
    eN.d(nN, {
      e: () => ON,
      g: () => VN
    });
    var tN = eN(77);
    class ON {
      constructor() {
        this.value = null, this.listeners = new Set
      }
      set(NN) {
        if (NN !== this.value) {
          this.value = NN;
          for (const NN of this.listeners) NN()
        }
      }
      claim(NN) {
        return this.set(NN), () => {
          this.value === NN && this.set(null)
        }
      }
      get() {
        return this.value
      }
      subscribe(NN) {
        return this.listeners.add(NN), () => {
          this.listeners.delete(NN)
        }
      }
    }

    function VN(NN) {
      const [nN, eN] = (0, tN.useState)((() => NN.get()));
      return (0, tN.useEffect)((() => (eN(NN.get()), NN.subscribe((() => {
        eN(NN.get())
      })))), [NN]), nN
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