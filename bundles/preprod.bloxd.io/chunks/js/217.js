export const id = 217;
export const ids = [217];
export const modules = {
  42458: (II, JI, iI) => {
    iI.d(JI, {
      d: () => LI,
      f: () => HI,
      i: () => eI,
      l: () => hI,
      p: () => kI,
      s: () => qI,
      v: () => XI
    });
    var pI = iI(39038),
      rI = iI(4411),
      mI = iI(4420),
      EI = iI(12267),
      gI = iI(2002),
      wI = iI(6727),
      MI = iI(66),
      uI = iI(88),
      xI = iI(1453);

    function kI() {
      var II;
      return (0, gI.h)(rI.d, (0, rI.C)()), (0, xI.jsx)(xI.Fragment, {
        children: null === (II = (0, rI.C)()) || void 0 === II ? void 0 : II.content
      })
    }

    function eI(II) {
      var JI;
      let {
        show: iI
      } = II;
      (0, gI.h)(rI.d, (0, rI.C)());
      const wI = null === (JI = (0, rI.C)()) || void 0 === JI ? void 0 : JI.menu;
      return (0, MI.useEffect)((() => {
        var II;
        iI || (null === wI || void 0 === wI || null === (II = wI.onClose) || void 0 === II || II.call(wI), (0, mI.q)())
      }), [iI, wI]), (0, MI.useEffect)((() => iI ? (0, EI.g)(mI.y, mI.g) : void 0), [iI]), (0, xI.jsx)(pI.e, {
        showing: iI,
        globallyUniqueKey: "clientGameMenu",
        children: null === wI || void 0 === wI ? void 0 : wI.content
      })
    }
    const PI = new Map;

    function DI(II) {
      let JI = PI.get(II);
      return JI || (JI = new wI.d, PI.set(II, JI)), JI
    }

    function LI(II) {
      let {
        placement: JI = "bottom"
      } = II;
      const iI = (0, MI.useRef)(null);
      return (0, MI.useLayoutEffect)((() => DI(JI).claim(iI.current)), [JI]), (0, xI.jsx)("div", {
        ref: iI,
        id: `clientGameHud-${JI}`,
        style: {
          display: "contents"
        }
      })
    }

    function XI(II) {
      return (0, wI.g)(DI(II))
    }

    function HI(II) {
      let {
        children: JI,
        placement: iI = "bottom"
      } = II;
      const pI = XI(iI);
      return pI ? (0, uI.createPortal)(JI, pI) : null
    }
    const qI = new wI.d;

    function hI() {
      const II = (0, wI.g)(qI);
      return (0, xI.jsx)("div", {
        className: "ClientGameTopCentre",
        style: null === II ? void 0 : {
          "--top-hud-floor": `${II}px`
        },
        children: (0, xI.jsx)(LI, {
          placement: "topCentre"
        })
      })
    }
  },
  42503: (II, JI, iI) => {
    iI.d(JI, {
      B: () => kI,
      E: () => nI,
      c: () => HI,
      e: () => XI,
      i: () => DI,
      l: () => LI,
      n: () => wI,
      p: () => MI,
      q: () => uI,
      s: () => xI,
      u: () => qI,
      v: () => hI,
      x: () => ZI
    });
    var pI = iI(66),
      rI = iI(5109),
      mI = iI(4523),
      EI = iI(19),
      gI = iI(6708);
    const wI = 8,
      MI = "InGameHeaderContainer",
      uI = "TopRightElements",
      xI = "TopRightAlerts";

    function kI(II) {
      const [JI] = (0, rI.e)(), [iI, mI] = (0, pI.useState)(!1);
      return (0, pI.useLayoutEffect)((() => {
        if (!II) return;
        const JI = document.querySelector(`.${MI}`),
          iI = document.querySelector(`.${uI}`),
          pI = () => {
            const pI = II.getBoundingClientRect(),
              rI = JI ? JI.getBoundingClientRect().right : 0,
              EI = iI ? iI.getBoundingClientRect().left : window.innerWidth,
              gI = pI.left < rI + wI,
              MI = pI.right > EI - wI;
            mI(gI || MI)
          };
        pI();
        const rI = new ResizeObserver(pI);
        return rI.observe(II), JI && rI.observe(JI), iI && rI.observe(iI), () => {
          rI.disconnect()
        }
      }), [II, JI]), iI
    }
    const eI = `.InGameUi .${MI}`,
      PI = [eI, ".InGameUi .TopRightIcons", ".InGameUi .TopRightElementsRight"],
      DI = `.InGameUi .${uI}`,
      LI = `${DI} .${gI.d}`,
      XI = "cornerPushed",
      HI = 1e3;

    function qI(II, JI, iI) {
      for (const pI of iI) JI.includes(pI) || II.observe(pI);
      for (const pI of JI) iI.includes(pI) || II.unobserve(pI);
      return iI
    }

    function hI(II, JI) {
      return KI(II).some((II => yI(II, JI)))
    }

    function ZI(II, JI) {
      return KI(II).some((II => {
        var iI;
        return II.getBoundingClientRect().bottom > JI.top && 0 !== (null === (iI = II.closest(`.${gI.l}-exit`)) || void 0 === iI ? void 0 : iI.getBoundingClientRect().height) && yI(II, JI)
      }))
    }

    function KI(II) {
      return Array.from(II.querySelectorAll(`:scope > .${gI.l} .NotificationToast`))
    }

    function yI(II, JI) {
      const iI = II.getBoundingClientRect(),
        pI = new DOMMatrixReadOnly(getComputedStyle(II).transform).m41;
      return iI.width > 0 && JI.left < iI.right - pI + wI && JI.right > iI.left - pI - wI
    }
    const cI = {
      top: null,
      bottom: null,
      belowToasts: null
    };

    function nI(II) {
      let JI = arguments.length > 1 && void 0 !== arguments[1] ? arguments[1] : II,
        iI = arguments.length > 2 && void 0 !== arguments[2] && arguments[2],
        rI = arguments.length > 3 && void 0 !== arguments[3] && arguments[3];
      const [gI, MI] = (0, pI.useState)(cI), uI = (0, pI.useRef)(null);
      return (0, pI.useLayoutEffect)((() => {
        if (!II) return;
        const pI = new ResizeObserver((() => {
          KI()
        }));
        pI.observe(II), JI && JI !== II && pI.observe(JI);
        let gI = [],
          kI = null;

        function XI(II, JI, iI) {
          MI((pI => pI.top === II && pI.bottom === JI && pI.belowToasts === iI ? pI : {
            top: II,
            bottom: JI,
            belowToasts: iI
          }))
        }

        function ZI(II) {
          var iI, pI;
          const rI = null !== (iI = null === JI || void 0 === JI || null === (pI = JI.offsetParent) || void 0 === pI ? void 0 : pI.getBoundingClientRect().top) && void 0 !== iI ? iI : 0;
          return Math.ceil(II + wI / 2) - Math.round(rI)
        }

        function KI() {
          var JI;
          const mI = II.getBoundingClientRect(),
            EI = Math.ceil(mI.bottom),
            MI = function() {
              var II, JI;
              const iI = PI.map((II => document.querySelector(II))).filter((II => null !== II));
              kI = rI ? document.querySelector(LI) : null;
              const mI = null === (II = kI) || void 0 === II ? void 0 : II.closest(DI),
                EI = null === (JI = kI) || void 0 === JI ? void 0 : JI.closest(`.${xI}`);
              return gI = qI(pI, gI, kI && mI && EI ? [...iI, kI, mI, EI] : iI), iI
            }(),
            uI = function(II) {
              if (!kI) return null;
              const JI = kI.getBoundingClientRect();
              return JI.height <= 0 ? null : hI(kI, II) ? ZI(JI.bottom) : null
            }(mI),
            HI = MI.filter((II => {
              const JI = II.getBoundingClientRect();
              return JI.width > 0 && JI.height > 0 && mI.left < JI.right + wI && mI.right > JI.left - wI
            }));
          if (0 === HI.length && !iI) return void XI(null, EI, uI);
          const KI = MI.find((II => II.matches(eI)));
          XI(ZI(Math.max(null !== (JI = null === KI || void 0 === KI ? void 0 : KI.getBoundingClientRect().bottom) && void 0 !== JI ? JI : 0, ...HI.map((II => II.getBoundingClientRect().bottom)))), EI, uI)
        }
        uI.current = KI;
        const yI = setInterval(KI, HI);
        KI(), window.addEventListener("resize", KI);
        const cI = (0, EI.r)(mI.g, KI);
        return () => {
          uI.current = null, pI.disconnect(), clearInterval(yI), window.removeEventListener("resize", KI), cI()
        }
      }), [II, JI, iI, rI]), (0, pI.useLayoutEffect)((() => {
        var II;
        null === (II = uI.current) || void 0 === II || II.call(uI)
      }), [gI.top, gI.belowToasts]), gI
    }
  },
  42480: (II, JI, iI) => {
    iI.d(JI, {
      d: () => EI,
      g: () => rI,
      i: () => mI
    });
    var pI = iI(66);

    function rI(II) {
      return gI(II, wI)
    }

    function mI(II) {
      return gI(II, MI)
    }

    function EI(II) {
      return `${Math.floor(II/60)}:${String(II%60).padStart(2,"0")}`
    }

    function gI(II, JI) {
      const [, iI] = (0, pI.useState)(null);
      return (0, pI.useEffect)((() => {
        if (0 === II) return;
        const pI = window.setInterval((() => {
          const pI = JI(II);
          iI((JI => (null === JI || void 0 === JI ? void 0 : JI.endsAt) === II && JI.value === pI ? JI : {
            endsAt: II,
            value: pI
          }))
        }), 250);
        return () => {
          window.clearInterval(pI)
        }
      }), [II, JI]), JI(II)
    }

    function wI(II) {
      return (II - performance.now()) / 1e3
    }

    function MI(II) {
      return Math.max(0, Math.ceil(wI(II)))
    }
  },
  12267: (II, JI, iI) => {
    iI.d(JI, {
      e: () => mI,
      g: () => rI
    });
    let pI = null;
    const rI = function(II) {
        const JI = {
          cycle: II,
          canCycle: arguments.length > 1 && void 0 !== arguments[1] ? arguments[1] : () => !0
        };
        return pI = JI, () => {
          pI === JI && (pI = null)
        }
      },
      mI = () => {
        var II;
        return null !== (II = pI) && void 0 !== II && II.canCycle() ? pI.cycle : null
      }
  },
  66827: (II, JI, iI) => {
    iI.d(JI, {
      b: () => rI
    });
    const pI = 1e3;

    function rI(II, JI) {
      const iI = performance.now() + II;
      return 0 !== JI && Math.abs(iI - JI) < pI ? JI : iI
    }
  },
  66832: (II, JI, iI) => {
    iI.d(JI, {
      e: () => EI
    });
    var pI = iI(2734),
      rI = iI(66818),
      mI = iI(1453);

    function EI(II) {
      let {
        status: JI,
        cards: iI
      } = II;
      const EI = (0, pI.n)("localPlayerAlive");
      return (0, rI.i)() ? null : (0, mI.jsxs)(mI.Fragment, {
        children: [JI, EI && iI]
      })
    }
  },
  66838: (II, JI, iI) => {
    iI.d(JI, {
      e: () => qI,
      g: () => ZI,
      j: () => XI,
      k: () => hI
    });
    var pI = iI(66),
      rI = iI(1427),
      mI = iI.n(rI),
      EI = iI(1908),
      gI = iI(1639),
      wI = iI(42503),
      MI = iI(1477),
      uI = iI(42480),
      xI = iI(1182),
      kI = iI(12),
      eI = iI(1566),
      PI = iI(66843),
      DI = iI(1453);
    const LI = 10;

    function XI(II) {
      let {
        waiting: JI,
        waitingFor: iI,
        startsAt: rI,
        lead: mI,
        children: EI
      } = II;
      const [uI, eI] = (0, pI.useState)(null), [LI, XI] = (0, pI.useState)(null), {
        isTouchScreen: qI
      } = (0, kI.o)(["isTouchScreen"]), hI = (0, xI.n)(MI.t) && qI, {
        top: ZI,
        belowToasts: KI
      } = (0, wI.E)(uI, LI, !1, hI);
      (0, PI.b)(hI ? null : uI, ZI);
      const yI = null === KI ? ZI : Math.max(null !== ZI && void 0 !== ZI ? ZI : 0, KI);
      return (0, DI.jsx)("div", {
        ref: XI,
        className: "LobbyStatusContainer",
        style: null === yI ? void 0 : {
          top: yI
        },
        children: (0, DI.jsxs)("div", {
          ref: eI,
          className: "LobbyStatus",
          children: [(0, DI.jsx)(HI, {
            waiting: JI,
            waitingFor: iI,
            startsAt: rI,
            lead: mI
          }), void 0 !== EI && (0, DI.jsx)(gI.d, {
            level: 3,
            surface: "hud",
            className: "LobbyStatusRow",
            children: EI
          })]
        })
      })
    }

    function HI(II) {
      let {
        waiting: JI,
        waitingFor: iI,
        startsAt: pI,
        lead: rI
      } = II;
      const {
        t: EI
      } = (0, eI.D)(), wI = (0, uI.i)(JI ? 0 : pI);
      return (0, DI.jsxs)(gI.d, {
        level: 3,
        surface: "hud",
        className: "LobbyCountdown",
        children: [void 0 !== rI && (0, DI.jsx)("span", {
          className: "LobbyCountdownLead",
          children: rI
        }), JI && (0, DI.jsx)("span", {
          className: "LobbyCountdownLabel",
          children: void 0 === iI ? EI("clientGameLobby:waiting") : EI(1 === iI ? "clientGameLobby:waitingFor_one" : "clientGameLobby:waitingFor_many", {
            count: iI
          })
        }), !JI && (0, DI.jsxs)(DI.Fragment, {
          children: [(0, DI.jsx)("span", {
            className: "LobbyCountdownLabel",
            children: EI("clientGameLobby:startingIn")
          }), (0, DI.jsx)("span", {
            className: mI()("LobbyCountdownTime", {
              Soon: wI < LI
            }),
            children: (0, uI.d)(wI)
          })]
        })]
      })
    }

    function qI(II) {
      let {
        count: JI,
        cap: iI,
        mine: pI,
        style: rI,
        label: EI,
        className: gI,
        title: wI
      } = II;
      const {
        t: MI
      } = (0, eI.D)();
      return (0, DI.jsxs)("span", {
        className: mI()("LobbyPad", gI, {
          Mine: pI,
          Full: JI >= iI
        }),
        style: rI,
        title: wI,
        children: [EI, (0, DI.jsx)("span", {
          className: "LobbyPadCount",
          children: MI("clientGameLobby:teamCount", {
            count: JI,
            cap: iI
          })
        })]
      })
    }

    function hI(II) {
      let {
        onPad: JI
      } = II;
      const {
        t: iI
      } = (0, eI.D)(), {
        isTouchScreen: pI
      } = (0, kI.o)(["isTouchScreen"]);
      return (0, DI.jsx)("span", {
        className: "LobbyTeamHint",
        children: iI(pI ? "clientGameLobby:teamHintTouch" : JI ? "clientGameLobby:teamHintSwitch" : "clientGameLobby:teamHintPick")
      })
    }

    function ZI(II) {
      let {
        count: JI,
        max: iI
      } = II;
      const {
        t: pI
      } = (0, eI.D)();
      return (0, DI.jsxs)("span", {
        className: "LobbyPlayers",
        children: [(0, DI.jsx)(EI.d, {
          name: "user-group"
        }), pI("clientGameLobby:players", {
          count: JI,
          max: iI
        })]
      })
    }
  },
  66818: (II, JI, iI) => {
    iI.d(JI, {
      b: () => kI,
      d: () => LI,
      f: () => DI,
      h: () => eI,
      i: () => PI,
      j: () => xI
    });
    var pI = iI(66),
      rI = iI(1427),
      mI = iI.n(rI),
      EI = iI(2734),
      gI = iI(4325),
      wI = iI(1639),
      MI = iI(1622),
      uI = iI(1453);

    function xI() {
      const II = (0, EI.n)("hiddenPlayerNames");
      return (0, pI.useCallback)((JI => "" === JI ? "" : (0, MI.d)(JI, II)), [II])
    }

    function kI(II) {
      var JI;
      let {
        playerId: iI
      } = II;
      const pI = null === (JI = (0, EI.n)("players").byId[iI]) || void 0 === JI ? void 0 : JI.cosmetics;
      return (0, uI.jsx)(gI.b, {
        cosmetics: null !== pI && void 0 !== pI ? pI : {}
      })
    }

    function eI() {
      return (0, EI.l)("players", (II => II.localId))
    }

    function PI() {
      return (0, EI.l)("connectedGame", (II => II.replay))
    }

    function DI(II) {
      let {
        icon: JI,
        value: iI,
        label: pI,
        gold: rI = !1,
        surface: EI
      } = II;
      return (0, uI.jsxs)(wI.d, {
        level: 2,
        surface: EI,
        className: "MatchStat",
        children: [(0, uI.jsxs)("b", {
          className: mI()("FullyFancyText", {
            Gold: rI
          }),
          children: [JI, iI]
        }), (0, uI.jsx)("span", {
          className: "SmallTextBold",
          children: pI
        })]
      })
    }

    function LI(II) {
      let {
        children: JI
      } = II;
      return (0, uI.jsx)("div", {
        className: "MatchResultsTitle FullyFancyText",
        children: JI
      })
    }
  },
  66845: (II, JI, iI) => {
    iI.d(JI, {
      b: () => gI
    });
    var pI = iI(66),
      rI = iI(42503),
      mI = iI(19),
      EI = iI(2421);

    function gI(II, JI, iI, gI) {
      const wI = (0, pI.useRef)(gI);
      wI.current = gI, (0, pI.useLayoutEffect)((() => {
        if (!II) return;
        const {
          offsetVar: JI,
          gapRem: pI,
          find: gI,
          watch: MI
        } = iI, uI = II => {
          const iI = null === II ? "" : `${II}px`;
          document.body.style.getPropertyValue(JI) !== iI && (document.body.style.setProperty(JI, iI), mI.p.Mx(rI.e))
        }, xI = new ResizeObserver((() => {
          eI()
        }));
        xI.observe(II);
        let kI = [];
        const eI = () => {
          var JI;
          (() => {
            const II = [rI.i, ...void 0 === MI ? [] : [MI]].map((II => document.querySelector(II))).filter((II => null !== II));
            kI = (0, rI.u)(xI, kI, II)
          })();
          const iI = II.getBoundingClientRect(),
            mI = gI(iI);
          if (null === (JI = wI.current) || void 0 === JI || JI.call(wI, mI ? {
              part: mI,
              rect: iI
            } : null), !mI) return void uI(null);
          const eI = pI * (0, EI.getRemInPx)(),
            PI = mI.getBoundingClientRect().top - parseFloat(getComputedStyle(mI).marginTop);
          uI(Math.max(Math.ceil(eI), Math.ceil(iI.bottom + rI.n - PI)))
        };
        eI(), window.addEventListener("resize", eI);
        const PI = setInterval(eI, rI.c);
        return () => {
          var II;
          clearInterval(PI), xI.disconnect(), window.removeEventListener("resize", eI), uI(null), null === (II = wI.current) || void 0 === II || II.call(wI, null)
        }
      }), [II, JI, iI])
    }
  },
  66843: (II, JI, iI) => {
    iI.d(JI, {
      b: () => EI
    });
    var pI = iI(42503),
      rI = iI(66845);
    const mI = {
      offsetVar: "--clientGameToastsOffset",
      gapRem: .6,
      find: II => {
        const JI = document.querySelector(pI.l);
        return JI && (0, pI.v)(JI, II) ? JI : null
      },
      watch: pI.l
    };

    function EI(II, JI, iI) {
      (0, rI.b)(II, JI, mI, iI && (II => {
        iI(null !== II && (0, pI.x)(II.part, II.rect))
      }))
    }
  }
};
Object.freeze(modules);
for (const II in modules) Object.freeze(modules[II]);