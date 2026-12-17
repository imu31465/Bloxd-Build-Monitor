export const id = 224;
export const ids = [224];
export const modules = {
  42057: (OO, DO, MO) => {
    MO.d(DO, {
      e: () => xO,
      h: () => pO,
      j: () => zO,
      l: () => CO,
      m: () => gO,
      o: () => wO,
      p: () => XO
    });
    var TO = MO(38945),
      SO = MO(4260),
      HO = MO(4269),
      IO = MO(12540),
      uO = MO(1926),
      kO = MO(6643),
      aO = MO(63),
      QO = MO(80),
      LO = MO(1386);

    function gO() {
      var OO;
      return (0, uO.g)(SO.d, (0, SO.B)()), (0, LO.jsx)(LO.Fragment, {
        children: null === (OO = (0, SO.B)()) || void 0 === OO ? void 0 : OO.content
      })
    }

    function zO(OO) {
      var DO;
      let {
        show: MO
      } = OO;
      (0, uO.g)(SO.d, (0, SO.B)());
      const kO = null === (DO = (0, SO.B)()) || void 0 === DO ? void 0 : DO.menu;
      return (0, aO.useEffect)((() => {
        var OO;
        MO || (null === kO || void 0 === kO || null === (OO = kO.onClose) || void 0 === OO || OO.call(kO), (0, HO.p)())
      }), [MO, kO]), (0, aO.useEffect)((() => MO ? (0, IO.f)(HO.v, HO.h) : void 0), [MO]), (0, LO.jsx)(TO.b, {
        showing: MO,
        globallyUniqueKey: "clientGameMenu",
        children: null === kO || void 0 === kO ? void 0 : kO.content
      })
    }
    const EO = new Map;

    function PO(OO) {
      let DO = EO.get(OO);
      return DO || (DO = new kO.e, EO.set(OO, DO)), DO
    }

    function xO(OO) {
      let {
        placement: DO = "bottom"
      } = OO;
      const MO = (0, aO.useRef)(null);
      return (0, aO.useLayoutEffect)((() => PO(DO).claim(MO.current)), [DO]), (0, LO.jsx)("div", {
        ref: MO,
        id: `clientGameHud-${DO}`,
        style: {
          display: "contents"
        }
      })
    }

    function XO(OO) {
      return (0, kO.i)(PO(OO))
    }

    function pO(OO) {
      let {
        children: DO,
        placement: MO = "bottom"
      } = OO;
      const TO = XO(MO);
      return TO ? (0, QO.createPortal)(DO, TO) : null
    }
    const wO = new kO.e;

    function CO() {
      const OO = (0, kO.i)(wO);
      return (0, LO.jsx)("div", {
        className: "ClientGameTopCentre",
        style: null === OO ? void 0 : {
          "--top-hud-floor": `${OO}px`
        },
        children: (0, LO.jsx)(xO, {
          placement: "topCentre"
        })
      })
    }
  },
  42099: (OO, DO, MO) => {
    MO.d(DO, {
      B: () => gO,
      C: () => AO,
      e: () => pO,
      i: () => XO,
      j: () => PO,
      k: () => xO,
      l: () => kO,
      n: () => aO,
      o: () => QO,
      q: () => LO,
      u: () => wO,
      y: () => CO,
      z: () => ZO
    });
    var TO = MO(63),
      SO = MO(4935),
      HO = MO(4370),
      IO = MO(18),
      uO = MO(6626);
    const kO = 8,
      aO = "InGameHeaderContainer",
      QO = "TopRightElements",
      LO = "TopRightAlerts";

    function gO(OO) {
      const [DO] = (0, SO.b)(), [MO, HO] = (0, TO.useState)(!1);
      return (0, TO.useLayoutEffect)((() => {
        if (!OO) return;
        const DO = document.querySelector(`.${aO}`),
          MO = document.querySelector(`.${QO}`),
          TO = () => {
            const TO = OO.getBoundingClientRect(),
              SO = DO ? DO.getBoundingClientRect().right : 0,
              IO = MO ? MO.getBoundingClientRect().left : window.innerWidth,
              uO = TO.left < SO + kO,
              aO = TO.right > IO - kO;
            HO(uO || aO)
          };
        TO();
        const SO = new ResizeObserver(TO);
        return SO.observe(OO), DO && SO.observe(DO), MO && SO.observe(MO), () => {
          SO.disconnect()
        }
      }), [OO, DO]), MO
    }
    const zO = `.InGameUi .${aO}`,
      EO = [zO, ".InGameUi .TopRightIcons", ".InGameUi .TopRightElementsRight"],
      PO = `.InGameUi .${QO}`,
      xO = `${PO} .${uO.e}`,
      XO = "cornerPushed",
      pO = 1e3;

    function wO(OO, DO, MO) {
      for (const TO of MO) DO.includes(TO) || OO.observe(TO);
      for (const TO of DO) MO.includes(TO) || OO.unobserve(TO);
      return MO
    }

    function CO(OO, DO) {
      return KO(OO).some((OO => UO(OO, DO)))
    }

    function ZO(OO, DO) {
      return KO(OO).some((OO => {
        var MO;
        return OO.getBoundingClientRect().bottom > DO.top && 0 !== (null === (MO = OO.closest(`.${uO.j}-exit`)) || void 0 === MO ? void 0 : MO.getBoundingClientRect().height) && UO(OO, DO)
      }))
    }

    function KO(OO) {
      return Array.from(OO.querySelectorAll(`:scope > .${uO.j} .NotificationToast`))
    }

    function UO(OO, DO) {
      const MO = OO.getBoundingClientRect(),
        TO = new DOMMatrixReadOnly(getComputedStyle(OO).transform).m41;
      return MO.width > 0 && DO.left < MO.right - TO + kO && DO.right > MO.left - TO - kO
    }
    const sO = {
      top: null,
      bottom: null,
      belowToasts: null
    };

    function AO(OO) {
      let DO = arguments.length > 1 && void 0 !== arguments[1] ? arguments[1] : OO,
        MO = arguments.length > 2 && void 0 !== arguments[2] && arguments[2],
        SO = arguments.length > 3 && void 0 !== arguments[3] && arguments[3];
      const [uO, aO] = (0, TO.useState)(sO), QO = (0, TO.useRef)(null);
      return (0, TO.useLayoutEffect)((() => {
        if (!OO) return;
        const TO = new ResizeObserver((() => {
          KO()
        }));
        TO.observe(OO), DO && DO !== OO && TO.observe(DO);
        let uO = [],
          gO = null;

        function XO(OO, DO, MO) {
          aO((TO => TO.top === OO && TO.bottom === DO && TO.belowToasts === MO ? TO : {
            top: OO,
            bottom: DO,
            belowToasts: MO
          }))
        }

        function ZO(OO) {
          var MO, TO;
          const SO = null !== (MO = null === DO || void 0 === DO || null === (TO = DO.offsetParent) || void 0 === TO ? void 0 : TO.getBoundingClientRect().top) && void 0 !== MO ? MO : 0;
          return Math.ceil(OO + kO / 2) - Math.round(SO)
        }

        function KO() {
          var DO;
          const HO = OO.getBoundingClientRect(),
            IO = Math.ceil(HO.bottom),
            aO = function() {
              var OO, DO;
              const MO = EO.map((OO => document.querySelector(OO))).filter((OO => null !== OO));
              gO = SO ? document.querySelector(xO) : null;
              const HO = null === (OO = gO) || void 0 === OO ? void 0 : OO.closest(PO),
                IO = null === (DO = gO) || void 0 === DO ? void 0 : DO.closest(`.${LO}`);
              return uO = wO(TO, uO, gO && HO && IO ? [...MO, gO, HO, IO] : MO), MO
            }(),
            QO = function(OO) {
              if (!gO) return null;
              const DO = gO.getBoundingClientRect();
              return DO.height <= 0 ? null : CO(gO, OO) ? ZO(DO.bottom) : null
            }(HO),
            pO = aO.filter((OO => {
              const DO = OO.getBoundingClientRect();
              return DO.width > 0 && DO.height > 0 && HO.left < DO.right + kO && HO.right > DO.left - kO
            }));
          if (0 === pO.length && !MO) return void XO(null, IO, QO);
          const KO = aO.find((OO => OO.matches(zO)));
          XO(ZO(Math.max(null !== (DO = null === KO || void 0 === KO ? void 0 : KO.getBoundingClientRect().bottom) && void 0 !== DO ? DO : 0, ...pO.map((OO => OO.getBoundingClientRect().bottom)))), IO, QO)
        }
        QO.current = KO;
        const UO = setInterval(KO, pO);
        KO(), window.addEventListener("resize", KO);
        const sO = (0, IO.o)(HO.f, KO);
        return () => {
          QO.current = null, TO.disconnect(), clearInterval(UO), window.removeEventListener("resize", KO), sO()
        }
      }), [OO, DO, MO, SO]), (0, TO.useLayoutEffect)((() => {
        var OO;
        null === (OO = QO.current) || void 0 === OO || OO.call(QO)
      }), [uO.top, uO.belowToasts]), uO
    }
  },
  42081: (OO, DO, MO) => {
    MO.d(DO, {
      d: () => IO,
      f: () => SO,
      i: () => HO
    });
    var TO = MO(63);

    function SO(OO) {
      return uO(OO, kO)
    }

    function HO(OO) {
      return uO(OO, aO)
    }

    function IO(OO) {
      return `${Math.floor(OO/60)}:${String(OO%60).padStart(2,"0")}`
    }

    function uO(OO, DO) {
      const [, MO] = (0, TO.useState)(null);
      return (0, TO.useEffect)((() => {
        if (0 === OO) return;
        const TO = window.setInterval((() => {
          const TO = DO(OO);
          MO((DO => (null === DO || void 0 === DO ? void 0 : DO.endsAt) === OO && DO.value === TO ? DO : {
            endsAt: OO,
            value: TO
          }))
        }), 250);
        return () => {
          window.clearInterval(TO)
        }
      }), [OO, DO]), DO(OO)
    }

    function kO(OO) {
      return (OO - performance.now()) / 1e3
    }

    function aO(OO) {
      return Math.max(0, Math.ceil(kO(OO)))
    }
  },
  12540: (OO, DO, MO) => {
    MO.d(DO, {
      c: () => HO,
      f: () => SO
    });
    let TO = null;
    const SO = function(OO) {
        const DO = {
          cycle: OO,
          canCycle: arguments.length > 1 && void 0 !== arguments[1] ? arguments[1] : () => !0
        };
        return TO = DO, () => {
          TO === DO && (TO = null)
        }
      },
      HO = () => {
        var OO;
        return null !== (OO = TO) && void 0 !== OO && OO.canCycle() ? TO.cycle : null
      }
  },
  66515: (OO, DO, MO) => {
    MO.d(DO, {
      e: () => SO
    });
    const TO = 1e3;

    function SO(OO, DO) {
      const MO = performance.now() + OO;
      return 0 !== DO && Math.abs(MO - DO) < TO ? DO : MO
    }
  },
  66522: (OO, DO, MO) => {
    MO.d(DO, {
      e: () => IO
    });
    var TO = MO(2654),
      SO = MO(66509),
      HO = MO(1386);

    function IO(OO) {
      let {
        status: DO,
        cards: MO
      } = OO;
      const IO = (0, TO.i)("localPlayerAlive");
      return (0, SO.l)() ? null : (0, HO.jsxs)(HO.Fragment, {
        children: [DO, IO && MO]
      })
    }
  },
  66525: (OO, DO, MO) => {
    MO.d(DO, {
      c: () => ZO,
      e: () => UO,
      g: () => wO,
      i: () => KO
    });
    var TO = MO(63),
      SO = MO(1348),
      HO = MO.n(SO),
      IO = MO(1844),
      uO = MO(1564),
      kO = MO(42099),
      aO = MO(1407),
      QO = MO(42081),
      LO = MO(1109),
      gO = MO(13),
      zO = MO(1489),
      EO = MO(18),
      PO = MO(66534),
      xO = MO(66546),
      XO = MO(1386);
    const pO = 10;

    function wO(OO) {
      let {
        waiting: DO,
        waitingFor: MO,
        startsAt: SO,
        lead: HO,
        children: IO
      } = OO;
      const [QO, zO] = (0, TO.useState)(null), [pO, wO] = (0, TO.useState)(null), {
        isTouchScreen: ZO
      } = (0, gO.n)(["isTouchScreen"]), KO = (0, LO.r)(aO.y) && ZO, {
        top: UO,
        belowToasts: sO
      } = (0, kO.C)(QO, pO, !1, KO);
      (0, PO.d)(KO ? null : QO, UO);
      const AO = null === sO ? UO : Math.max(null !== UO && void 0 !== UO ? UO : 0, sO);
      return (0, TO.useLayoutEffect)((() => {
        EO.k.kL(xO.d)
      }), [AO]), (0, XO.jsx)("div", {
        ref: wO,
        className: "LobbyStatusContainer",
        style: null === AO ? void 0 : {
          top: AO
        },
        children: (0, XO.jsxs)("div", {
          ref: zO,
          className: "LobbyStatus",
          children: [(0, XO.jsx)(CO, {
            waiting: DO,
            waitingFor: MO,
            startsAt: SO,
            lead: HO
          }), void 0 !== IO && (0, XO.jsx)(uO.b, {
            level: 3,
            surface: "hud",
            className: "LobbyStatusRow",
            children: IO
          })]
        })
      })
    }

    function CO(OO) {
      let {
        waiting: DO,
        waitingFor: MO,
        startsAt: TO,
        lead: SO
      } = OO;
      const {
        t: IO
      } = (0, zO.E)(), kO = (0, QO.i)(DO ? 0 : TO);
      return (0, XO.jsxs)(uO.b, {
        level: 3,
        surface: "hud",
        className: "LobbyCountdown",
        children: [void 0 !== SO && (0, XO.jsx)("span", {
          className: "LobbyCountdownLead",
          children: SO
        }), DO && (0, XO.jsx)("span", {
          className: "LobbyCountdownLabel",
          children: void 0 === MO ? IO("clientGameLobby:waiting") : IO(1 === MO ? "clientGameLobby:waitingFor_one" : "clientGameLobby:waitingFor_many", {
            count: MO
          })
        }), !DO && (0, XO.jsxs)(XO.Fragment, {
          children: [(0, XO.jsx)("span", {
            className: "LobbyCountdownLabel",
            children: IO("clientGameLobby:startingIn")
          }), (0, XO.jsx)("span", {
            className: HO()("LobbyCountdownTime", {
              Soon: kO < pO
            }),
            children: (0, QO.d)(kO)
          })]
        })]
      })
    }

    function ZO(OO) {
      let {
        count: DO,
        cap: MO,
        mine: TO,
        style: SO,
        label: IO,
        className: uO,
        title: kO
      } = OO;
      const {
        t: aO
      } = (0, zO.E)();
      return (0, XO.jsxs)("span", {
        className: HO()("LobbyPad", uO, {
          Mine: TO,
          Full: DO >= MO
        }),
        style: SO,
        title: kO,
        children: [IO, (0, XO.jsx)("span", {
          className: "LobbyPadCount",
          children: aO("clientGameLobby:teamCount", {
            count: DO,
            cap: MO
          })
        })]
      })
    }

    function KO(OO) {
      let {
        onPad: DO
      } = OO;
      const {
        t: MO
      } = (0, zO.E)(), {
        isTouchScreen: TO
      } = (0, gO.n)(["isTouchScreen"]);
      return (0, XO.jsx)("span", {
        className: "LobbyTeamHint",
        children: MO(TO ? "clientGameLobby:teamHintTouch" : DO ? "clientGameLobby:teamHintSwitch" : "clientGameLobby:teamHintPick")
      })
    }

    function UO(OO) {
      let {
        count: DO,
        max: MO
      } = OO;
      const {
        t: TO
      } = (0, zO.E)();
      return (0, XO.jsxs)("span", {
        className: "LobbyPlayers",
        children: [(0, XO.jsx)(IO.b, {
          name: "user-group"
        }), TO("clientGameLobby:players", {
          count: DO,
          max: MO
        })]
      })
    }
  },
  66546: (OO, DO, MO) => {
    MO.d(DO, {
      d: () => aO,
      f: () => XO
    });
    var TO = MO(63),
      SO = MO(4370),
      HO = MO(2762),
      IO = MO(6329),
      uO = MO(1407),
      kO = MO(18);
    const aO = "lobbyStatusMoved",
      QO = 4,
      LO = 1e3,
      gO = [".LobbyStatus"],
      zO = [...gO, ".ChatIconWrapper", ".ChatInputWrapper"],
      EO = [...zO, ".InGameUi .TopRightIcons", ".InGameUi .TopRightElementsRight"],
      PO = [".BottomMiddleElements > *", "#clientGameHud-bottom > *", ".MiddleTextBottom .MiddleText", ".ControlsTutorialDiv"],
      xO = [...PO, ".HotBarContainer.Touch .TouchInventoryKey"];

    function XO(OO, DO) {
      const [MO, XO] = (0, TO.useState)(null);
      return (0, TO.useLayoutEffect)((() => {
        if (!OO) return;
        const MO = () => {
          const MO = OO.getBoundingClientRect(),
            TO = OO => [...document.querySelectorAll(OO.join(","))].flatMap((OO => {
              const DO = OO.getBoundingClientRect(),
                TO = (DO.left + DO.right) / 2,
                SO = (0, HO.e)(OO) && !OO.closest(".HudPreviewStage");
              return DO.width > 0 && DO.height > 0 && TO > MO.left && TO < MO.right && SO ? [DO] : []
            })),
            SO = DO && matchMedia("(orientation: portrait)").matches,
            IO = DO && ((0, uO.y)(window.innerWidth, window.innerHeight) || matchMedia(uO.d).matches);
          let kO = SO ? zO : gO;
          IO && (kO = EO);
          let aO = 0;
          for (const OO of TO(kO)) aO = Math.max(aO, OO.bottom);
          let LO = SO && !IO ? window.innerHeight / 2 : window.innerHeight;
          for (const OO of TO(IO ? PO : xO)) LO = Math.min(LO, OO.top);
          const pO = {
            top: aO + QO,
            bottom: Math.max(aO + QO, LO - QO)
          };
          XO((OO => (null === OO || void 0 === OO ? void 0 : OO.top) === pO.top && OO.bottom === pO.bottom ? OO : pO))
        };
        let TO = 0;
        const pO = () => {
          cancelAnimationFrame(TO), TO = requestAnimationFrame(MO)
        };
        MO();
        const wO = setInterval(MO, LO);
        window.addEventListener("resize", pO);
        const CO = [(0, kO.o)(SO.f, pO), (0, kO.o)(IO.e, pO), (0, kO.o)(aO, pO)];
        return () => {
          clearInterval(wO), cancelAnimationFrame(TO), window.removeEventListener("resize", pO);
          for (const OO of CO) OO()
        }
      }), [OO, DO]), MO
    }
  },
  66509: (OO, DO, MO) => {
    MO.d(DO, {
      e: () => gO,
      g: () => xO,
      h: () => PO,
      i: () => zO,
      l: () => EO,
      n: () => LO
    });
    var TO = MO(63),
      SO = MO(1348),
      HO = MO.n(SO),
      IO = MO(2654),
      uO = MO(4189),
      kO = MO(1564),
      aO = MO(1548),
      QO = MO(1386);

    function LO() {
      const OO = (0, IO.i)("hiddenPlayerNames");
      return (0, TO.useCallback)((DO => "" === DO ? "" : (0, aO.h)(DO, OO)), [OO])
    }

    function gO(OO) {
      var DO;
      let {
        playerId: MO
      } = OO;
      const TO = null === (DO = (0, IO.i)("players").byId[MO]) || void 0 === DO ? void 0 : DO.cosmetics;
      return (0, QO.jsx)(uO.e, {
        cosmetics: null !== TO && void 0 !== TO ? TO : {}
      })
    }

    function zO() {
      return (0, IO.e)("players", (OO => OO.localId))
    }

    function EO() {
      return (0, IO.e)("connectedGame", (OO => OO.replay))
    }

    function PO(OO) {
      let {
        icon: DO,
        value: MO,
        label: TO,
        gold: SO = !1,
        surface: IO
      } = OO;
      return (0, QO.jsxs)(kO.b, {
        level: 2,
        surface: IO,
        className: "MatchStat",
        children: [(0, QO.jsxs)("b", {
          className: HO()("FullyFancyText", {
            Gold: SO
          }),
          children: [DO, MO]
        }), (0, QO.jsx)("span", {
          className: "SmallTextBold",
          children: TO
        })]
      })
    }

    function xO(OO) {
      let {
        children: DO
      } = OO;
      return (0, QO.jsx)("div", {
        className: "MatchResultsTitle FullyFancyText",
        children: DO
      })
    }
  },
  66537: (OO, DO, MO) => {
    MO.d(DO, {
      b: () => uO
    });
    var TO = MO(63),
      SO = MO(42099),
      HO = MO(18),
      IO = MO(2341);

    function uO(OO, DO, MO, uO) {
      const kO = (0, TO.useRef)(uO);
      kO.current = uO, (0, TO.useLayoutEffect)((() => {
        if (!OO) return;
        const {
          offsetVar: DO,
          gapRem: TO,
          find: uO,
          watch: aO
        } = MO, QO = OO => {
          const MO = null === OO ? "" : `${OO}px`;
          document.body.style.getPropertyValue(DO) !== MO && (document.body.style.setProperty(DO, MO), HO.k.kL(SO.i))
        }, LO = new ResizeObserver((() => {
          zO()
        }));
        LO.observe(OO);
        let gO = [];
        const zO = () => {
          var DO;
          (() => {
            const OO = [SO.j, ...void 0 === aO ? [] : [aO]].map((OO => document.querySelector(OO))).filter((OO => null !== OO));
            gO = (0, SO.u)(LO, gO, OO)
          })();
          const MO = OO.getBoundingClientRect(),
            HO = uO(MO);
          if (null === (DO = kO.current) || void 0 === DO || DO.call(kO, HO ? {
              part: HO,
              rect: MO
            } : null), !HO) return void QO(null);
          const zO = TO * (0, IO.getRemInPx)(),
            EO = HO.getBoundingClientRect().top - parseFloat(getComputedStyle(HO).marginTop);
          QO(Math.max(Math.ceil(zO), Math.ceil(MO.bottom + SO.l - EO)))
        };
        zO(), window.addEventListener("resize", zO);
        const EO = setInterval(zO, SO.e);
        return () => {
          var OO;
          clearInterval(EO), LO.disconnect(), window.removeEventListener("resize", zO), QO(null), null === (OO = kO.current) || void 0 === OO || OO.call(kO, null)
        }
      }), [OO, DO, MO])
    }
  },
  66534: (OO, DO, MO) => {
    MO.d(DO, {
      d: () => IO
    });
    var TO = MO(42099),
      SO = MO(66537);
    const HO = {
      offsetVar: "--clientGameToastsOffset",
      gapRem: .6,
      find: OO => {
        const DO = document.querySelector(TO.k);
        return DO && (0, TO.y)(DO, OO) ? DO : null
      },
      watch: TO.k
    };

    function IO(OO, DO, MO) {
      (0, SO.b)(OO, DO, HO, MO && (OO => {
        MO(null !== OO && (0, TO.z)(OO.part, OO.rect))
      }))
    }
  }
};
Object.freeze(modules);
for (const OO in modules) Object.freeze(modules[OO]);