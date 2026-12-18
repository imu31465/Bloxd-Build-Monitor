export const id = 224;
export const ids = [224];
export const modules = {
  41984: (ee, Pe, Ne) => {
    Ne.d(Pe, {
      c: () => ue,
      f: () => Xe,
      h: () => Le,
      l: () => Ve,
      p: () => Re,
      q: () => de,
      r: () => He
    });
    var Me = Ne(38885),
      qe = Ne(4286),
      ye = Ne(4295),
      Ye = Ne(12690),
      te = Ne(1966),
      le = Ne(6700),
      se = Ne(64),
      Qe = Ne(80),
      xe = Ne(1411);

    function Re() {
      var ee;
      return (0, te.k)(qe.d, (0, qe.A)()), (0, xe.jsx)(xe.Fragment, {
        children: null === (ee = (0, qe.A)()) || void 0 === ee ? void 0 : ee.content
      })
    }

    function Le(ee) {
      var Pe;
      let {
        show: Ne
      } = ee;
      (0, te.k)(qe.d, (0, qe.A)());
      const le = null === (Pe = (0, qe.A)()) || void 0 === Pe ? void 0 : Pe.menu;
      return (0, se.useEffect)((() => {
        var ee;
        Ne || (null === le || void 0 === le || null === (ee = le.onClose) || void 0 === ee || ee.call(le), (0, ye.n)())
      }), [Ne, le]), (0, se.useEffect)((() => Ne ? (0, Ye.f)(ye.v, ye.e) : void 0), [Ne]), (0, xe.jsx)(Me.d, {
        showing: Ne,
        globallyUniqueKey: "clientGameMenu",
        children: null === le || void 0 === le ? void 0 : le.content
      })
    }
    const me = new Map;

    function he(ee) {
      let Pe = me.get(ee);
      return Pe || (Pe = new le.e, me.set(ee, Pe)), Pe
    }

    function ue(ee) {
      let {
        placement: Pe = "bottom"
      } = ee;
      const Ne = (0, se.useRef)(null);
      return (0, se.useLayoutEffect)((() => he(Pe).claim(Ne.current)), [Pe]), (0, xe.jsx)("div", {
        ref: Ne,
        id: `clientGameHud-${Pe}`,
        style: {
          display: "contents"
        }
      })
    }

    function He(ee) {
      return (0, le.h)(he(ee))
    }

    function Xe(ee) {
      let {
        children: Pe,
        placement: Ne = "bottom"
      } = ee;
      const Me = He(Ne);
      return Me ? (0, Qe.createPortal)(Pe, Me) : null
    }
    const de = new le.e;

    function Ve() {
      const ee = (0, le.h)(de);
      return (0, xe.jsx)("div", {
        className: "ClientGameTopCentre",
        style: null === ee ? void 0 : {
          "--top-hud-floor": `${ee}px`
        },
        children: (0, xe.jsx)(ue, {
          placement: "topCentre"
        })
      })
    }
  },
  42034: (ee, Pe, Ne) => {
    Ne.d(Pe, {
      D: () => Re,
      E: () => Ke,
      c: () => Xe,
      d: () => He,
      h: () => he,
      i: () => ue,
      j: () => le,
      k: () => se,
      m: () => Qe,
      q: () => xe,
      s: () => de,
      v: () => Ve,
      z: () => Fe
    });
    var Me = Ne(64),
      qe = Ne(5008),
      ye = Ne(4402),
      Ye = Ne(29),
      te = Ne(6684);
    const le = 8,
      se = "InGameHeaderContainer",
      Qe = "TopRightElements",
      xe = "TopRightAlerts";

    function Re(ee) {
      const [Pe] = (0, qe.d)(), [Ne, ye] = (0, Me.useState)(!1);
      return (0, Me.useLayoutEffect)((() => {
        if (!ee) return;
        const Pe = document.querySelector(`.${se}`),
          Ne = document.querySelector(`.${Qe}`),
          Me = () => {
            const Me = ee.getBoundingClientRect(),
              qe = Pe ? Pe.getBoundingClientRect().right : 0,
              Ye = Ne ? Ne.getBoundingClientRect().left : window.innerWidth,
              te = Me.left < qe + le,
              se = Me.right > Ye - le;
            ye(te || se)
          };
        Me();
        const qe = new ResizeObserver(Me);
        return qe.observe(ee), Pe && qe.observe(Pe), Ne && qe.observe(Ne), () => {
          qe.disconnect()
        }
      }), [ee, Pe]), Ne
    }
    const Le = `.InGameUi .${se}`,
      me = [Le, ".InGameUi .TopRightIcons", ".InGameUi .TopRightElementsRight"],
      he = `.InGameUi .${Qe}`,
      ue = `${he} .${te.b}`,
      He = "cornerPushed",
      Xe = 1e3;

    function de(ee, Pe, Ne) {
      for (const Me of Ne) Pe.includes(Me) || ee.observe(Me);
      for (const Me of Pe) Ne.includes(Me) || ee.unobserve(Me);
      return Ne
    }

    function Ve(ee, Pe) {
      return Se(ee).some((ee => Ze(ee, Pe)))
    }

    function Fe(ee, Pe) {
      return Se(ee).some((ee => {
        var Ne;
        return ee.getBoundingClientRect().bottom > Pe.top && 0 !== (null === (Ne = ee.closest(`.${te.j}-exit`)) || void 0 === Ne ? void 0 : Ne.getBoundingClientRect().height) && Ze(ee, Pe)
      }))
    }

    function Se(ee) {
      return Array.from(ee.querySelectorAll(`:scope > .${te.j} .NotificationToast`))
    }

    function Ze(ee, Pe) {
      const Ne = ee.getBoundingClientRect(),
        Me = new DOMMatrixReadOnly(getComputedStyle(ee).transform).m41;
      return Ne.width > 0 && Pe.left < Ne.right - Me + le && Pe.right > Ne.left - Me - le
    }
    const je = {
      top: null,
      bottom: null,
      belowToasts: null
    };

    function Ke(ee) {
      let Pe = arguments.length > 1 && void 0 !== arguments[1] ? arguments[1] : ee,
        Ne = arguments.length > 2 && void 0 !== arguments[2] && arguments[2],
        qe = arguments.length > 3 && void 0 !== arguments[3] && arguments[3];
      const [te, se] = (0, Me.useState)(je), Qe = (0, Me.useRef)(null);
      return (0, Me.useLayoutEffect)((() => {
        if (!ee) return;
        const Me = new ResizeObserver((() => {
          Se()
        }));
        Me.observe(ee), Pe && Pe !== ee && Me.observe(Pe);
        let te = [],
          Re = null;

        function He(ee, Pe, Ne) {
          se((Me => Me.top === ee && Me.bottom === Pe && Me.belowToasts === Ne ? Me : {
            top: ee,
            bottom: Pe,
            belowToasts: Ne
          }))
        }

        function Fe(ee) {
          var Ne, Me;
          const qe = null !== (Ne = null === Pe || void 0 === Pe || null === (Me = Pe.offsetParent) || void 0 === Me ? void 0 : Me.getBoundingClientRect().top) && void 0 !== Ne ? Ne : 0;
          return Math.ceil(ee + le / 2) - Math.round(qe)
        }

        function Se() {
          var Pe;
          const ye = ee.getBoundingClientRect(),
            Ye = Math.ceil(ye.bottom),
            se = function() {
              var ee, Pe;
              const Ne = me.map((ee => document.querySelector(ee))).filter((ee => null !== ee));
              Re = qe ? document.querySelector(ue) : null;
              const ye = null === (ee = Re) || void 0 === ee ? void 0 : ee.closest(he),
                Ye = null === (Pe = Re) || void 0 === Pe ? void 0 : Pe.closest(`.${xe}`);
              return te = de(Me, te, Re && ye && Ye ? [...Ne, Re, ye, Ye] : Ne), Ne
            }(),
            Qe = function(ee) {
              if (!Re) return null;
              const Pe = Re.getBoundingClientRect();
              return Pe.height <= 0 ? null : Ve(Re, ee) ? Fe(Pe.bottom) : null
            }(ye),
            Xe = se.filter((ee => {
              const Pe = ee.getBoundingClientRect();
              return Pe.width > 0 && Pe.height > 0 && ye.left < Pe.right + le && ye.right > Pe.left - le
            }));
          if (0 === Xe.length && !Ne) return void He(null, Ye, Qe);
          const Se = se.find((ee => ee.matches(Le)));
          He(Fe(Math.max(null !== (Pe = null === Se || void 0 === Se ? void 0 : Se.getBoundingClientRect().bottom) && void 0 !== Pe ? Pe : 0, ...Xe.map((ee => ee.getBoundingClientRect().bottom)))), Ye, Qe)
        }
        Qe.current = Se;
        const Ze = setInterval(Se, Xe);
        Se(), window.addEventListener("resize", Se);
        const je = (0, Ye.m)(ye.f, Se);
        return () => {
          Qe.current = null, Me.disconnect(), clearInterval(Ze), window.removeEventListener("resize", Se), je()
        }
      }), [ee, Pe, Ne, qe]), (0, Me.useLayoutEffect)((() => {
        var ee;
        null === (ee = Qe.current) || void 0 === ee || ee.call(Qe)
      }), [te.top, te.belowToasts]), te
    }
  },
  42015: (ee, Pe, Ne) => {
    Ne.d(Pe, {
      d: () => Ye,
      g: () => qe,
      j: () => ye
    });
    var Me = Ne(64);

    function qe(ee) {
      return te(ee, le)
    }

    function ye(ee) {
      return te(ee, se)
    }

    function Ye(ee) {
      return `${Math.floor(ee/60)}:${String(ee%60).padStart(2,"0")}`
    }

    function te(ee, Pe) {
      const [, Ne] = (0, Me.useState)(null);
      return (0, Me.useEffect)((() => {
        if (0 === ee) return;
        const Me = window.setInterval((() => {
          const Me = Pe(ee);
          Ne((Pe => (null === Pe || void 0 === Pe ? void 0 : Pe.endsAt) === ee && Pe.value === Me ? Pe : {
            endsAt: ee,
            value: Me
          }))
        }), 250);
        return () => {
          window.clearInterval(Me)
        }
      }), [ee, Pe]), Pe(ee)
    }

    function le(ee) {
      return (ee - performance.now()) / 1e3
    }

    function se(ee) {
      return Math.max(0, Math.ceil(le(ee)))
    }
  },
  12690: (ee, Pe, Ne) => {
    Ne.d(Pe, {
      b: () => ye,
      f: () => qe
    });
    let Me = null;
    const qe = function(ee) {
        const Pe = {
          cycle: ee,
          canCycle: arguments.length > 1 && void 0 !== arguments[1] ? arguments[1] : () => !0
        };
        return Me = Pe, () => {
          Me === Pe && (Me = null)
        }
      },
      ye = () => {
        var ee;
        return null !== (ee = Me) && void 0 !== ee && ee.canCycle() ? Me.cycle : null
      }
  },
  65923: (ee, Pe, Ne) => {
    Ne.d(Pe, {
      b: () => qe
    });
    const Me = 1e3;

    function qe(ee, Pe) {
      const Ne = performance.now() + ee;
      return 0 !== Pe && Math.abs(Ne - Pe) < Me ? Pe : Ne
    }
  },
  65928: (ee, Pe, Ne) => {
    Ne.d(Pe, {
      b: () => Ye
    });
    var Me = Ne(2705),
      qe = Ne(65913),
      ye = Ne(1411);

    function Ye(ee) {
      let {
        status: Pe,
        cards: Ne
      } = ee;
      const Ye = (0, Me.m)("localPlayerAlive");
      return (0, qe.j)() ? null : (0, ye.jsxs)(ye.Fragment, {
        children: [Pe, Ye && Ne]
      })
    }
  },
  65935: (ee, Pe, Ne) => {
    Ne.d(Pe, {
      d: () => Fe,
      g: () => Ze,
      k: () => de,
      m: () => Se
    });
    var Me = Ne(64),
      qe = Ne(1373),
      ye = Ne.n(qe),
      Ye = Ne(1874),
      te = Ne(1623),
      le = Ne(42034),
      se = Ne(1449),
      Qe = Ne(42015),
      xe = Ne(1159),
      Re = Ne(23),
      Le = Ne(1535),
      me = Ne(29),
      he = Ne(65942),
      ue = Ne(65950),
      He = Ne(1411);
    const Xe = 10;

    function de(ee) {
      let {
        waiting: Pe,
        waitingFor: Ne,
        startsAt: qe,
        lead: ye,
        children: Ye
      } = ee;
      const [Qe, Le] = (0, Me.useState)(null), [Xe, de] = (0, Me.useState)(null), {
        isTouchScreen: Fe
      } = (0, Re.m)(["isTouchScreen"]), Se = (0, xe.l)(se.m) && Fe, {
        top: Ze,
        belowToasts: je
      } = (0, le.E)(Qe, Xe, !1, Se);
      (0, he.e)(Se ? null : Qe, Ze);
      const Ke = null === je ? Ze : Math.max(null !== Ze && void 0 !== Ze ? Ze : 0, je);
      return (0, Me.useLayoutEffect)((() => {
        me.l.Dx(ue.c)
      }), [Ke]), (0, He.jsx)("div", {
        ref: de,
        className: "LobbyStatusContainer",
        style: null === Ke ? void 0 : {
          top: Ke
        },
        children: (0, He.jsxs)("div", {
          ref: Le,
          className: "LobbyStatus",
          children: [(0, He.jsx)(Ve, {
            waiting: Pe,
            waitingFor: Ne,
            startsAt: qe,
            lead: ye
          }), void 0 !== Ye && (0, He.jsx)(te.e, {
            level: 3,
            surface: "hud",
            className: "LobbyStatusRow",
            children: Ye
          })]
        })
      })
    }

    function Ve(ee) {
      let {
        waiting: Pe,
        waitingFor: Ne,
        startsAt: Me,
        lead: qe
      } = ee;
      const {
        t: Ye
      } = (0, Le.D)(), le = (0, Qe.j)(Pe ? 0 : Me);
      return (0, He.jsxs)(te.e, {
        level: 3,
        surface: "hud",
        className: "LobbyCountdown",
        children: [void 0 !== qe && (0, He.jsx)("span", {
          className: "LobbyCountdownLead",
          children: qe
        }), Pe && (0, He.jsx)("span", {
          className: "LobbyCountdownLabel",
          children: void 0 === Ne ? Ye("clientGameLobby:waiting") : Ye(1 === Ne ? "clientGameLobby:waitingFor_one" : "clientGameLobby:waitingFor_many", {
            count: Ne
          })
        }), !Pe && (0, He.jsxs)(He.Fragment, {
          children: [(0, He.jsx)("span", {
            className: "LobbyCountdownLabel",
            children: Ye("clientGameLobby:startingIn")
          }), (0, He.jsx)("span", {
            className: ye()("LobbyCountdownTime", {
              Soon: le < Xe
            }),
            children: (0, Qe.d)(le)
          })]
        })]
      })
    }

    function Fe(ee) {
      let {
        count: Pe,
        cap: Ne,
        mine: Me,
        style: qe,
        label: Ye,
        className: te,
        title: le
      } = ee;
      const {
        t: se
      } = (0, Le.D)();
      return (0, He.jsxs)("span", {
        className: ye()("LobbyPad", te, {
          Mine: Me,
          Full: Pe >= Ne
        }),
        style: qe,
        title: le,
        children: [Ye, (0, He.jsx)("span", {
          className: "LobbyPadCount",
          children: se("clientGameLobby:teamCount", {
            count: Pe,
            cap: Ne
          })
        })]
      })
    }

    function Se(ee) {
      let {
        onPad: Pe
      } = ee;
      const {
        t: Ne
      } = (0, Le.D)(), {
        isTouchScreen: Me
      } = (0, Re.m)(["isTouchScreen"]);
      return (0, He.jsx)("span", {
        className: "LobbyTeamHint",
        children: Ne(Me ? "clientGameLobby:teamHintTouch" : Pe ? "clientGameLobby:teamHintSwitch" : "clientGameLobby:teamHintPick")
      })
    }

    function Ze(ee) {
      let {
        count: Pe,
        max: Ne
      } = ee;
      const {
        t: Me
      } = (0, Le.D)();
      return (0, He.jsxs)("span", {
        className: "LobbyPlayers",
        children: [(0, He.jsx)(Ye.b, {
          name: "user-group"
        }), Me("clientGameLobby:players", {
          count: Pe,
          max: Ne
        })]
      })
    }
  },
  65950: (ee, Pe, Ne) => {
    Ne.d(Pe, {
      c: () => se,
      g: () => He
    });
    var Me = Ne(64),
      qe = Ne(4402),
      ye = Ne(2830),
      Ye = Ne(6426),
      te = Ne(1449),
      le = Ne(29);
    const se = "lobbyStatusMoved",
      Qe = 4,
      xe = 1e3,
      Re = [".LobbyStatus"],
      Le = [...Re, ".ChatIconWrapper", ".ChatInputWrapper"],
      me = [...Le, ".InGameUi .TopRightIcons", ".InGameUi .TopRightElementsRight"],
      he = [".BottomMiddleElements > *", "#clientGameHud-bottom > *", ".MiddleTextBottom .MiddleText", ".ControlsTutorialDiv"],
      ue = [...he, ".HotBarContainer.Touch .TouchInventoryKey"];

    function He(ee, Pe) {
      const [Ne, He] = (0, Me.useState)(null);
      return (0, Me.useLayoutEffect)((() => {
        if (!ee) return;
        const Ne = () => {
          const Ne = ee.getBoundingClientRect(),
            Me = ee => [...document.querySelectorAll(ee.join(","))].flatMap((ee => {
              const Pe = ee.getBoundingClientRect(),
                Me = (Pe.left + Pe.right) / 2,
                qe = (0, ye.b)(ee) && !ee.closest(".HudPreviewStage");
              return Pe.width > 0 && Pe.height > 0 && Me > Ne.left && Me < Ne.right && qe ? [Pe] : []
            })),
            qe = Pe && matchMedia("(orientation: portrait)").matches,
            Ye = Pe && ((0, te.m)(window.innerWidth, window.innerHeight) || matchMedia(te.c).matches);
          let le = qe ? Le : Re;
          Ye && (le = me);
          let se = 0;
          for (const ee of Me(le)) se = Math.max(se, ee.bottom);
          let xe = qe && !Ye ? window.innerHeight / 2 : window.innerHeight;
          for (const ee of Me(Ye ? he : ue)) xe = Math.min(xe, ee.top);
          const Xe = {
            top: se + Qe,
            bottom: Math.max(se + Qe, xe - Qe)
          };
          He((ee => (null === ee || void 0 === ee ? void 0 : ee.top) === Xe.top && ee.bottom === Xe.bottom ? ee : Xe))
        };
        let Me = 0;
        const Xe = () => {
          cancelAnimationFrame(Me), Me = requestAnimationFrame(Ne)
        };
        Ne();
        const de = setInterval(Ne, xe);
        window.addEventListener("resize", Xe);
        const Ve = [(0, le.m)(qe.f, Xe), (0, le.m)(Ye.e, Xe), (0, le.m)(se, Xe)];
        return () => {
          clearInterval(de), cancelAnimationFrame(Me), window.removeEventListener("resize", Xe);
          for (const ee of Ve) ee()
        }
      }), [ee, Pe]), Ne
    }
  },
  65913: (ee, Pe, Ne) => {
    Ne.d(Pe, {
      b: () => Re,
      d: () => ue,
      e: () => he,
      g: () => Le,
      j: () => me,
      l: () => xe
    });
    var Me = Ne(64),
      qe = Ne(1373),
      ye = Ne.n(qe),
      Ye = Ne(2705),
      te = Ne(4205),
      le = Ne(1623),
      se = Ne(1600),
      Qe = Ne(1411);

    function xe() {
      const ee = (0, Ye.m)("hiddenPlayerNames");
      return (0, Me.useCallback)((Pe => "" === Pe ? "" : (0, se.g)(Pe, ee)), [ee])
    }

    function Re(ee) {
      var Pe;
      let {
        playerId: Ne
      } = ee;
      const Me = null === (Pe = (0, Ye.m)("players").byId[Ne]) || void 0 === Pe ? void 0 : Pe.cosmetics;
      return (0, Qe.jsx)(te.e, {
        cosmetics: null !== Me && void 0 !== Me ? Me : {}
      })
    }

    function Le() {
      return (0, Ye.i)("players", (ee => ee.localId))
    }

    function me() {
      return (0, Ye.i)("connectedGame", (ee => ee.replay))
    }

    function he(ee) {
      let {
        icon: Pe,
        value: Ne,
        label: Me,
        gold: qe = !1,
        surface: Ye
      } = ee;
      return (0, Qe.jsxs)(le.e, {
        level: 2,
        surface: Ye,
        className: "MatchStat",
        children: [(0, Qe.jsxs)("b", {
          className: ye()("FullyFancyText", {
            Gold: qe
          }),
          children: [Pe, Ne]
        }), (0, Qe.jsx)("span", {
          className: "SmallTextBold",
          children: Me
        })]
      })
    }

    function ue(ee) {
      let {
        children: Pe
      } = ee;
      return (0, Qe.jsx)("div", {
        className: "MatchResultsTitle FullyFancyText",
        children: Pe
      })
    }
  },
  65944: (ee, Pe, Ne) => {
    Ne.d(Pe, {
      b: () => te
    });
    var Me = Ne(64),
      qe = Ne(42034),
      ye = Ne(29),
      Ye = Ne(2398);

    function te(ee, Pe, Ne, te) {
      const le = (0, Me.useRef)(te);
      le.current = te, (0, Me.useLayoutEffect)((() => {
        if (!ee) return;
        const {
          offsetVar: Pe,
          gapRem: Me,
          find: te,
          watch: se
        } = Ne, Qe = ee => {
          const Ne = null === ee ? "" : `${ee}px`;
          document.body.style.getPropertyValue(Pe) !== Ne && (document.body.style.setProperty(Pe, Ne), ye.l.Dx(qe.d))
        }, xe = new ResizeObserver((() => {
          Le()
        }));
        xe.observe(ee);
        let Re = [];
        const Le = () => {
          var Pe;
          (() => {
            const ee = [qe.h, ...void 0 === se ? [] : [se]].map((ee => document.querySelector(ee))).filter((ee => null !== ee));
            Re = (0, qe.s)(xe, Re, ee)
          })();
          const Ne = ee.getBoundingClientRect(),
            ye = te(Ne);
          if (null === (Pe = le.current) || void 0 === Pe || Pe.call(le, ye ? {
              part: ye,
              rect: Ne
            } : null), !ye) return void Qe(null);
          const Le = Me * (0, Ye.getRemInPx)(),
            me = ye.getBoundingClientRect().top - parseFloat(getComputedStyle(ye).marginTop);
          Qe(Math.max(Math.ceil(Le), Math.ceil(Ne.bottom + qe.j - me)))
        };
        Le(), window.addEventListener("resize", Le);
        const me = setInterval(Le, qe.c);
        return () => {
          var ee;
          clearInterval(me), xe.disconnect(), window.removeEventListener("resize", Le), Qe(null), null === (ee = le.current) || void 0 === ee || ee.call(le, null)
        }
      }), [ee, Pe, Ne])
    }
  },
  65942: (ee, Pe, Ne) => {
    Ne.d(Pe, {
      e: () => Ye
    });
    var Me = Ne(42034),
      qe = Ne(65944);
    const ye = {
      offsetVar: "--clientGameToastsOffset",
      gapRem: .6,
      find: ee => {
        const Pe = document.querySelector(Me.i);
        return Pe && (0, Me.v)(Pe, ee) ? Pe : null
      },
      watch: Me.i
    };

    function Ye(ee, Pe, Ne) {
      (0, qe.b)(ee, Pe, ye, Ne && (ee => {
        Ne(null !== ee && (0, Me.z)(ee.part, ee.rect))
      }))
    }
  }
};
Object.freeze(modules);
for (const ee in modules) Object.freeze(modules[ee]);