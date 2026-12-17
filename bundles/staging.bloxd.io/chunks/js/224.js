export const id = 224;
export const ids = [224];
export const modules = {
  42433: (UU, jU, eU) => {
    eU.d(jU, {
      e: () => aU,
      g: () => fU,
      i: () => lU,
      l: () => HU,
      p: () => AU,
      r: () => tU,
      s: () => zU
    });
    var nU = eU(39368),
      FU = eU(4375),
      OU = eU(4383),
      pU = eU(12883),
      KU = eU(1970),
      TU = eU(6818),
      wU = eU(70),
      qU = eU(91),
      uU = eU(1435);

    function AU() {
      var UU;
      return (0, KU.i)(FU.f, (0, FU.z)()), (0, uU.jsx)(uU.Fragment, {
        children: null === (UU = (0, FU.z)()) || void 0 === UU ? void 0 : UU.content
      })
    }

    function lU(UU) {
      var jU;
      let {
        show: eU
      } = UU;
      (0, KU.i)(FU.f, (0, FU.z)());
      const TU = null === (jU = (0, FU.z)()) || void 0 === jU ? void 0 : jU.menu;
      return (0, wU.useEffect)((() => {
        var UU;
        eU || (null === TU || void 0 === TU || null === (UU = TU.onClose) || void 0 === UU || UU.call(TU), (0, OU.l)())
      }), [eU, TU]), (0, wU.useEffect)((() => eU ? (0, pU.f)(OU.t, OU.e) : void 0), [eU]), (0, uU.jsx)(nU.c, {
        showing: eU,
        globallyUniqueKey: "clientGameMenu",
        children: null === TU || void 0 === TU ? void 0 : TU.content
      })
    }
    const JU = new Map;

    function WU(UU) {
      let jU = JU.get(UU);
      return jU || (jU = new TU.d, JU.set(UU, jU)), jU
    }

    function aU(UU) {
      let {
        placement: jU = "bottom"
      } = UU;
      const eU = (0, wU.useRef)(null);
      return (0, wU.useLayoutEffect)((() => WU(jU).claim(eU.current)), [jU]), (0, uU.jsx)("div", {
        ref: eU,
        id: `clientGameHud-${jU}`,
        style: {
          display: "contents"
        }
      })
    }

    function zU(UU) {
      return (0, TU.f)(WU(UU))
    }

    function fU(UU) {
      let {
        children: jU,
        placement: eU = "bottom"
      } = UU;
      const nU = zU(eU);
      return nU ? (0, qU.createPortal)(jU, nU) : null
    }
    const tU = new TU.d;

    function HU() {
      const UU = (0, TU.f)(tU);
      return (0, uU.jsx)("div", {
        className: "ClientGameTopCentre",
        style: null === UU ? void 0 : {
          "--top-hud-floor": `${UU}px`
        },
        children: (0, uU.jsx)(aU, {
          placement: "topCentre"
        })
      })
    }
  },
  42487: (UU, jU, eU) => {
    eU.d(jU, {
      C: () => HU,
      E: () => DU,
      G: () => AU,
      K: () => cU,
      e: () => fU,
      g: () => zU,
      i: () => WU,
      k: () => aU,
      o: () => TU,
      s: () => wU,
      t: () => qU,
      x: () => uU,
      y: () => tU
    });
    var nU = eU(70),
      FU = eU(5099),
      OU = eU(4478),
      pU = eU(22),
      KU = eU(6800);
    const TU = 8,
      wU = "InGameHeaderContainer",
      qU = "TopRightElements",
      uU = "TopRightAlerts";

    function AU(UU) {
      const [jU] = (0, FU.e)(), [eU, OU] = (0, nU.useState)(!1);
      return (0, nU.useLayoutEffect)((() => {
        if (!UU) return;
        const jU = document.querySelector(`.${wU}`),
          eU = document.querySelector(`.${qU}`),
          nU = () => {
            const nU = UU.getBoundingClientRect(),
              FU = jU ? jU.getBoundingClientRect().right : 0,
              pU = eU ? eU.getBoundingClientRect().left : window.innerWidth,
              KU = nU.left < FU + TU,
              wU = nU.right > pU - TU;
            OU(KU || wU)
          };
        nU();
        const FU = new ResizeObserver(nU);
        return FU.observe(UU), jU && FU.observe(jU), eU && FU.observe(eU), () => {
          FU.disconnect()
        }
      }), [UU, jU]), eU
    }
    const lU = `.InGameUi .${wU}`,
      JU = [lU, ".InGameUi .TopRightIcons", ".InGameUi .TopRightElementsRight"],
      WU = `.InGameUi .${qU}`,
      aU = `${WU} .${KU.c}`,
      zU = "cornerPushed",
      fU = 1e3;

    function tU(UU, jU, eU) {
      for (const nU of eU) jU.includes(nU) || UU.observe(nU);
      for (const nU of jU) eU.includes(nU) || UU.unobserve(nU);
      return eU
    }

    function HU(UU, jU) {
      return RU(UU).some((UU => LU(UU, jU)))
    }

    function DU(UU, jU) {
      return RU(UU).some((UU => {
        var eU;
        return UU.getBoundingClientRect().bottom > jU.top && 0 !== (null === (eU = UU.closest(`.${KU.g}-exit`)) || void 0 === eU ? void 0 : eU.getBoundingClientRect().height) && LU(UU, jU)
      }))
    }

    function RU(UU) {
      return Array.from(UU.querySelectorAll(`:scope > .${KU.g} .NotificationToast`))
    }

    function LU(UU, jU) {
      const eU = UU.getBoundingClientRect(),
        nU = new DOMMatrixReadOnly(getComputedStyle(UU).transform).m41;
      return eU.width > 0 && jU.left < eU.right - nU + TU && jU.right > eU.left - nU - TU
    }
    const SU = {
      top: null,
      bottom: null,
      belowToasts: null
    };

    function cU(UU) {
      let jU = arguments.length > 1 && void 0 !== arguments[1] ? arguments[1] : UU,
        eU = arguments.length > 2 && void 0 !== arguments[2] && arguments[2],
        FU = arguments.length > 3 && void 0 !== arguments[3] && arguments[3];
      const [KU, wU] = (0, nU.useState)(SU), qU = (0, nU.useRef)(null);
      return (0, nU.useLayoutEffect)((() => {
        if (!UU) return;
        const nU = new ResizeObserver((() => {
          RU()
        }));
        nU.observe(UU), jU && jU !== UU && nU.observe(jU);
        let KU = [],
          AU = null;

        function zU(UU, jU, eU) {
          wU((nU => nU.top === UU && nU.bottom === jU && nU.belowToasts === eU ? nU : {
            top: UU,
            bottom: jU,
            belowToasts: eU
          }))
        }

        function DU(UU) {
          var eU, nU;
          const FU = null !== (eU = null === jU || void 0 === jU || null === (nU = jU.offsetParent) || void 0 === nU ? void 0 : nU.getBoundingClientRect().top) && void 0 !== eU ? eU : 0;
          return Math.ceil(UU + TU / 2) - Math.round(FU)
        }

        function RU() {
          var jU;
          const OU = UU.getBoundingClientRect(),
            pU = Math.ceil(OU.bottom),
            wU = function() {
              var UU, jU;
              const eU = JU.map((UU => document.querySelector(UU))).filter((UU => null !== UU));
              AU = FU ? document.querySelector(aU) : null;
              const OU = null === (UU = AU) || void 0 === UU ? void 0 : UU.closest(WU),
                pU = null === (jU = AU) || void 0 === jU ? void 0 : jU.closest(`.${uU}`);
              return KU = tU(nU, KU, AU && OU && pU ? [...eU, AU, OU, pU] : eU), eU
            }(),
            qU = function(UU) {
              if (!AU) return null;
              const jU = AU.getBoundingClientRect();
              return jU.height <= 0 ? null : HU(AU, UU) ? DU(jU.bottom) : null
            }(OU),
            fU = wU.filter((UU => {
              const jU = UU.getBoundingClientRect();
              return jU.width > 0 && jU.height > 0 && OU.left < jU.right + TU && OU.right > jU.left - TU
            }));
          if (0 === fU.length && !eU) return void zU(null, pU, qU);
          const RU = wU.find((UU => UU.matches(lU)));
          zU(DU(Math.max(null !== (jU = null === RU || void 0 === RU ? void 0 : RU.getBoundingClientRect().bottom) && void 0 !== jU ? jU : 0, ...fU.map((UU => UU.getBoundingClientRect().bottom)))), pU, qU)
        }
        qU.current = RU;
        const LU = setInterval(RU, fU);
        RU(), window.addEventListener("resize", RU);
        const SU = (0, pU.q)(OU.g, RU);
        return () => {
          qU.current = null, nU.disconnect(), clearInterval(LU), window.removeEventListener("resize", RU), SU()
        }
      }), [UU, jU, eU, FU]), (0, nU.useLayoutEffect)((() => {
        var UU;
        null === (UU = qU.current) || void 0 === UU || UU.call(qU)
      }), [KU.top, KU.belowToasts]), KU
    }
  },
  42466: (UU, jU, eU) => {
    eU.d(jU, {
      b: () => pU,
      e: () => FU,
      g: () => OU
    });
    var nU = eU(70);

    function FU(UU) {
      return KU(UU, TU)
    }

    function OU(UU) {
      return KU(UU, wU)
    }

    function pU(UU) {
      return `${Math.floor(UU/60)}:${String(UU%60).padStart(2,"0")}`
    }

    function KU(UU, jU) {
      const [, eU] = (0, nU.useState)(null);
      return (0, nU.useEffect)((() => {
        if (0 === UU) return;
        const nU = window.setInterval((() => {
          const nU = jU(UU);
          eU((jU => (null === jU || void 0 === jU ? void 0 : jU.endsAt) === UU && jU.value === nU ? jU : {
            endsAt: UU,
            value: nU
          }))
        }), 250);
        return () => {
          window.clearInterval(nU)
        }
      }), [UU, jU]), jU(UU)
    }

    function TU(UU) {
      return (UU - performance.now()) / 1e3
    }

    function wU(UU) {
      return Math.max(0, Math.ceil(TU(UU)))
    }
  },
  12883: (UU, jU, eU) => {
    eU.d(jU, {
      b: () => OU,
      f: () => FU
    });
    let nU = null;
    const FU = function(UU) {
        const jU = {
          cycle: UU,
          canCycle: arguments.length > 1 && void 0 !== arguments[1] ? arguments[1] : () => !0
        };
        return nU = jU, () => {
          nU === jU && (nU = null)
        }
      },
      OU = () => {
        var UU;
        return null !== (UU = nU) && void 0 !== UU && UU.canCycle() ? nU.cycle : null
      }
  },
  66466: (UU, jU, eU) => {
    eU.d(jU, {
      d: () => FU
    });
    const nU = 1e3;

    function FU(UU, jU) {
      const eU = performance.now() + UU;
      return 0 !== jU && Math.abs(eU - jU) < nU ? jU : eU
    }
  },
  66474: (UU, jU, eU) => {
    eU.d(jU, {
      d: () => pU
    });
    var nU = eU(2742),
      FU = eU(66451),
      OU = eU(1435);

    function pU(UU) {
      let {
        status: jU,
        cards: eU
      } = UU;
      const pU = (0, nU.j)("localPlayerAlive");
      return (0, FU.o)() ? null : (0, OU.jsxs)(OU.Fragment, {
        children: [jU, pU && eU]
      })
    }
  },
  66479: (UU, jU, eU) => {
    eU.d(jU, {
      b: () => DU,
      f: () => LU,
      h: () => tU,
      i: () => RU
    });
    var nU = eU(70),
      FU = eU(1406),
      OU = eU.n(FU),
      pU = eU(1899),
      KU = eU(1621),
      TU = eU(42487),
      wU = eU(1466),
      qU = eU(42466),
      uU = eU(1173),
      AU = eU(15),
      lU = eU(1527),
      JU = eU(22),
      WU = eU(66484),
      aU = eU(66495),
      zU = eU(1435);
    const fU = 10;

    function tU(UU) {
      let {
        waiting: jU,
        waitingFor: eU,
        startsAt: FU,
        lead: OU,
        children: pU
      } = UU;
      const [qU, lU] = (0, nU.useState)(null), [fU, tU] = (0, nU.useState)(null), {
        isTouchScreen: DU
      } = (0, AU.p)(["isTouchScreen"]), RU = (0, uU.o)(wU.s) && DU, {
        top: LU,
        belowToasts: SU
      } = (0, TU.K)(qU, fU, !1, RU);
      (0, WU.d)(RU ? null : qU, LU);
      const cU = null === SU ? LU : Math.max(null !== LU && void 0 !== LU ? LU : 0, SU);
      return (0, nU.useLayoutEffect)((() => {
        JU.m.Au(aU.d)
      }), [cU]), (0, zU.jsx)("div", {
        ref: tU,
        className: "LobbyStatusContainer",
        style: null === cU ? void 0 : {
          top: cU
        },
        children: (0, zU.jsxs)("div", {
          ref: lU,
          className: "LobbyStatus",
          children: [(0, zU.jsx)(HU, {
            waiting: jU,
            waitingFor: eU,
            startsAt: FU,
            lead: OU
          }), void 0 !== pU && (0, zU.jsx)(KU.c, {
            level: 3,
            surface: "hud",
            className: "LobbyStatusRow",
            children: pU
          })]
        })
      })
    }

    function HU(UU) {
      let {
        waiting: jU,
        waitingFor: eU,
        startsAt: nU,
        lead: FU
      } = UU;
      const {
        t: pU
      } = (0, lU.P)(), TU = (0, qU.g)(jU ? 0 : nU);
      return (0, zU.jsxs)(KU.c, {
        level: 3,
        surface: "hud",
        className: "LobbyCountdown",
        children: [void 0 !== FU && (0, zU.jsx)("span", {
          className: "LobbyCountdownLead",
          children: FU
        }), jU && (0, zU.jsx)("span", {
          className: "LobbyCountdownLabel",
          children: void 0 === eU ? pU("clientGameLobby:waiting") : pU(1 === eU ? "clientGameLobby:waitingFor_one" : "clientGameLobby:waitingFor_many", {
            count: eU
          })
        }), !jU && (0, zU.jsxs)(zU.Fragment, {
          children: [(0, zU.jsx)("span", {
            className: "LobbyCountdownLabel",
            children: pU("clientGameLobby:startingIn")
          }), (0, zU.jsx)("span", {
            className: OU()("LobbyCountdownTime", {
              Soon: TU < fU
            }),
            children: (0, qU.b)(TU)
          })]
        })]
      })
    }

    function DU(UU) {
      let {
        count: jU,
        cap: eU,
        mine: nU,
        style: FU,
        label: pU,
        className: KU,
        title: TU
      } = UU;
      const {
        t: wU
      } = (0, lU.P)();
      return (0, zU.jsxs)("span", {
        className: OU()("LobbyPad", KU, {
          Mine: nU,
          Full: jU >= eU
        }),
        style: FU,
        title: TU,
        children: [pU, (0, zU.jsx)("span", {
          className: "LobbyPadCount",
          children: wU("clientGameLobby:teamCount", {
            count: jU,
            cap: eU
          })
        })]
      })
    }

    function RU(UU) {
      let {
        onPad: jU
      } = UU;
      const {
        t: eU
      } = (0, lU.P)(), {
        isTouchScreen: nU
      } = (0, AU.p)(["isTouchScreen"]);
      return (0, zU.jsx)("span", {
        className: "LobbyTeamHint",
        children: eU(nU ? "clientGameLobby:teamHintTouch" : jU ? "clientGameLobby:teamHintSwitch" : "clientGameLobby:teamHintPick")
      })
    }

    function LU(UU) {
      let {
        count: jU,
        max: eU
      } = UU;
      const {
        t: nU
      } = (0, lU.P)();
      return (0, zU.jsxs)("span", {
        className: "LobbyPlayers",
        children: [(0, zU.jsx)(pU.c, {
          name: "user-group"
        }), nU("clientGameLobby:players", {
          count: jU,
          max: eU
        })]
      })
    }
  },
  66495: (UU, jU, eU) => {
    eU.d(jU, {
      d: () => wU,
      f: () => zU
    });
    var nU = eU(70),
      FU = eU(4478),
      OU = eU(2865),
      pU = eU(6554),
      KU = eU(1466),
      TU = eU(22);
    const wU = "lobbyStatusMoved",
      qU = 4,
      uU = 1e3,
      AU = [".LobbyStatus"],
      lU = [...AU, ".ChatIconWrapper", ".ChatInputWrapper"],
      JU = [...lU, ".InGameUi .TopRightIcons", ".InGameUi .TopRightElementsRight"],
      WU = [".BottomMiddleElements > *", "#clientGameHud-bottom > *", ".MiddleTextBottom .MiddleText", ".ControlsTutorialDiv"],
      aU = [...WU, ".HotBarContainer.Touch .TouchInventoryKey"];

    function zU(UU, jU) {
      const [eU, zU] = (0, nU.useState)(null);
      return (0, nU.useLayoutEffect)((() => {
        if (!UU) return;
        const eU = () => {
          const eU = UU.getBoundingClientRect(),
            nU = UU => [...document.querySelectorAll(UU.join(","))].flatMap((UU => {
              const jU = UU.getBoundingClientRect(),
                nU = (jU.left + jU.right) / 2,
                FU = (0, OU.e)(UU) && !UU.closest(".HudPreviewStage");
              return jU.width > 0 && jU.height > 0 && nU > eU.left && nU < eU.right && FU ? [jU] : []
            })),
            FU = jU && matchMedia("(orientation: portrait)").matches,
            pU = jU && ((0, KU.s)(window.innerWidth, window.innerHeight) || matchMedia(KU.d).matches);
          let TU = FU ? lU : AU;
          pU && (TU = JU);
          let wU = 0;
          for (const UU of nU(TU)) wU = Math.max(wU, UU.bottom);
          let uU = FU && !pU ? window.innerHeight / 2 : window.innerHeight;
          for (const UU of nU(pU ? WU : aU)) uU = Math.min(uU, UU.top);
          const fU = {
            top: wU + qU,
            bottom: Math.max(wU + qU, uU - qU)
          };
          zU((UU => (null === UU || void 0 === UU ? void 0 : UU.top) === fU.top && UU.bottom === fU.bottom ? UU : fU))
        };
        let nU = 0;
        const fU = () => {
          cancelAnimationFrame(nU), nU = requestAnimationFrame(eU)
        };
        eU();
        const tU = setInterval(eU, uU);
        window.addEventListener("resize", fU);
        const HU = [(0, TU.q)(FU.g, fU), (0, TU.q)(pU.b, fU), (0, TU.q)(wU, fU)];
        return () => {
          clearInterval(tU), cancelAnimationFrame(nU), window.removeEventListener("resize", fU);
          for (const UU of HU) UU()
        }
      }), [UU, jU]), eU
    }
  },
  66451: (UU, jU, eU) => {
    eU.d(jU, {
      e: () => AU,
      i: () => aU,
      l: () => WU,
      m: () => lU,
      o: () => JU,
      q: () => uU
    });
    var nU = eU(70),
      FU = eU(1406),
      OU = eU.n(FU),
      pU = eU(2742),
      KU = eU(4290),
      TU = eU(1621),
      wU = eU(1600),
      qU = eU(1435);

    function uU() {
      const UU = (0, pU.j)("hiddenPlayerNames");
      return (0, nU.useCallback)((jU => "" === jU ? "" : (0, wU.d)(jU, UU)), [UU])
    }

    function AU(UU) {
      var jU;
      let {
        playerId: eU
      } = UU;
      const nU = null === (jU = (0, pU.j)("players").byId[eU]) || void 0 === jU ? void 0 : jU.cosmetics;
      return (0, qU.jsx)(KU.b, {
        cosmetics: null !== nU && void 0 !== nU ? nU : {}
      })
    }

    function lU() {
      return (0, pU.h)("players", (UU => UU.localId))
    }

    function JU() {
      return (0, pU.h)("connectedGame", (UU => UU.replay))
    }

    function WU(UU) {
      let {
        icon: jU,
        value: eU,
        label: nU,
        gold: FU = !1,
        surface: pU
      } = UU;
      return (0, qU.jsxs)(TU.c, {
        level: 2,
        surface: pU,
        className: "MatchStat",
        children: [(0, qU.jsxs)("b", {
          className: OU()("FullyFancyText", {
            Gold: FU
          }),
          children: [jU, eU]
        }), (0, qU.jsx)("span", {
          className: "SmallTextBold",
          children: nU
        })]
      })
    }

    function aU(UU) {
      let {
        children: jU
      } = UU;
      return (0, qU.jsx)("div", {
        className: "MatchResultsTitle FullyFancyText",
        children: jU
      })
    }
  },
  66486: (UU, jU, eU) => {
    eU.d(jU, {
      c: () => KU
    });
    var nU = eU(70),
      FU = eU(42487),
      OU = eU(22),
      pU = eU(2427);

    function KU(UU, jU, eU, KU) {
      const TU = (0, nU.useRef)(KU);
      TU.current = KU, (0, nU.useLayoutEffect)((() => {
        if (!UU) return;
        const {
          offsetVar: jU,
          gapRem: nU,
          find: KU,
          watch: wU
        } = eU, qU = UU => {
          const eU = null === UU ? "" : `${UU}px`;
          document.body.style.getPropertyValue(jU) !== eU && (document.body.style.setProperty(jU, eU), OU.m.Au(FU.g))
        }, uU = new ResizeObserver((() => {
          lU()
        }));
        uU.observe(UU);
        let AU = [];
        const lU = () => {
          var jU;
          (() => {
            const UU = [FU.i, ...void 0 === wU ? [] : [wU]].map((UU => document.querySelector(UU))).filter((UU => null !== UU));
            AU = (0, FU.y)(uU, AU, UU)
          })();
          const eU = UU.getBoundingClientRect(),
            OU = KU(eU);
          if (null === (jU = TU.current) || void 0 === jU || jU.call(TU, OU ? {
              part: OU,
              rect: eU
            } : null), !OU) return void qU(null);
          const lU = nU * (0, pU.getRemInPx)(),
            JU = OU.getBoundingClientRect().top - parseFloat(getComputedStyle(OU).marginTop);
          qU(Math.max(Math.ceil(lU), Math.ceil(eU.bottom + FU.o - JU)))
        };
        lU(), window.addEventListener("resize", lU);
        const JU = setInterval(lU, FU.e);
        return () => {
          var UU;
          clearInterval(JU), uU.disconnect(), window.removeEventListener("resize", lU), qU(null), null === (UU = TU.current) || void 0 === UU || UU.call(TU, null)
        }
      }), [UU, jU, eU])
    }
  },
  66484: (UU, jU, eU) => {
    eU.d(jU, {
      d: () => pU
    });
    var nU = eU(42487),
      FU = eU(66486);
    const OU = {
      offsetVar: "--clientGameToastsOffset",
      gapRem: .6,
      find: UU => {
        const jU = document.querySelector(nU.k);
        return jU && (0, nU.C)(jU, UU) ? jU : null
      },
      watch: nU.k
    };

    function pU(UU, jU, eU) {
      (0, FU.c)(UU, jU, OU, eU && (UU => {
        eU(null !== UU && (0, nU.E)(UU.part, UU.rect))
      }))
    }
  }
};
Object.freeze(modules);
for (const UU in modules) Object.freeze(modules[UU]);