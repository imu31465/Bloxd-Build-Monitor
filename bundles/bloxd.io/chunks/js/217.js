export const id = 217;
export const ids = [217];
export const modules = {
  41992: (ww, Pw, Uw) => {
    Uw.d(Pw, {
      d: () => Zw,
      f: () => Ww,
      g: () => Qw,
      k: () => sw,
      m: () => ew,
      q: () => nw,
      u: () => gw
    });
    var Fw = Uw(38667),
      Dw = Uw(4349),
      uw = Uw(4355),
      jw = Uw(12061),
      pw = Uw(1938),
      ow = Uw(6620),
      Lw = Uw(76),
      Kw = Uw(97),
      tw = Uw(1428);

    function ew() {
      var ww;
      return (0, pw.m)(Dw.h, (0, Dw.I)()), (0, tw.jsx)(tw.Fragment, {
        children: null === (ww = (0, Dw.I)()) || void 0 === ww ? void 0 : ww.content
      })
    }

    function Qw(ww) {
      var Pw;
      let {
        show: Uw
      } = ww;
      (0, pw.m)(Dw.h, (0, Dw.I)());
      const ow = null === (Pw = (0, Dw.I)()) || void 0 === Pw ? void 0 : Pw.menu;
      return (0, Lw.useEffect)((() => {
        var ww;
        Uw || (null === ow || void 0 === ow || null === (ww = ow.onClose) || void 0 === ww || ww.call(ow), (0, uw.n)())
      }), [Uw, ow]), (0, Lw.useEffect)((() => Uw ? (0, jw.h)(uw.v, uw.f) : void 0), [Uw]), (0, tw.jsx)(Fw.d, {
        showing: Uw,
        globallyUniqueKey: "clientGameMenu",
        children: null === ow || void 0 === ow ? void 0 : ow.content
      })
    }
    const hw = new Map;

    function Ew(ww) {
      let Pw = hw.get(ww);
      return Pw || (Pw = new ow.c, hw.set(ww, Pw)), Pw
    }

    function Zw(ww) {
      let {
        placement: Pw = "bottom"
      } = ww;
      const Uw = (0, Lw.useRef)(null);
      return (0, Lw.useLayoutEffect)((() => Ew(Pw).claim(Uw.current)), [Pw]), (0, tw.jsx)("div", {
        ref: Uw,
        id: `clientGameHud-${Pw}`,
        style: {
          display: "contents"
        }
      })
    }

    function gw(ww) {
      return (0, ow.e)(Ew(ww))
    }

    function Ww(ww) {
      let {
        children: Pw,
        placement: Uw = "bottom"
      } = ww;
      const Fw = gw(Uw);
      return Fw ? (0, Kw.createPortal)(Pw, Fw) : null
    }
    const nw = new ow.c;

    function sw() {
      const ww = (0, ow.e)(nw);
      return (0, tw.jsx)("div", {
        className: "ClientGameTopCentre",
        style: null === ww ? void 0 : {
          "--top-hud-floor": `${ww}px`
        },
        children: (0, tw.jsx)(Zw, {
          placement: "topCentre"
        })
      })
    }
  },
  42038: (ww, Pw, Uw) => {
    Uw.d(Pw, {
      A: () => Hw,
      b: () => Ww,
      d: () => gw,
      h: () => Ew,
      i: () => Zw,
      j: () => ow,
      l: () => Lw,
      o: () => Kw,
      p: () => tw,
      s: () => nw,
      t: () => sw,
      x: () => aw,
      y: () => ew
    });
    var Fw = Uw(76),
      Dw = Uw(5033),
      uw = Uw(4447),
      jw = Uw(25),
      pw = Uw(6600);
    const ow = 8,
      Lw = "InGameHeaderContainer",
      Kw = "TopRightElements",
      tw = "TopRightAlerts";

    function ew(ww) {
      const [Pw] = (0, Dw.d)(), [Uw, uw] = (0, Fw.useState)(!1);
      return (0, Fw.useLayoutEffect)((() => {
        if (!ww) return;
        const Pw = document.querySelector(`.${Lw}`),
          Uw = document.querySelector(`.${Kw}`),
          Fw = () => {
            const Fw = ww.getBoundingClientRect(),
              Dw = Pw ? Pw.getBoundingClientRect().right : 0,
              jw = Uw ? Uw.getBoundingClientRect().left : window.innerWidth,
              pw = Fw.left < Dw + ow,
              Lw = Fw.right > jw - ow;
            uw(pw || Lw)
          };
        Fw();
        const Dw = new ResizeObserver(Fw);
        return Dw.observe(ww), Pw && Dw.observe(Pw), Uw && Dw.observe(Uw), () => {
          Dw.disconnect()
        }
      }), [ww, Pw]), Uw
    }
    const Qw = `.InGameUi .${Lw}`,
      hw = [Qw, ".InGameUi .TopRightIcons", ".InGameUi .TopRightElementsRight"],
      Ew = `.InGameUi .${Kw}`,
      Zw = `${Ew} .${pw.e}`,
      gw = "cornerPushed",
      Ww = 1e3;

    function nw(ww, Pw, Uw) {
      for (const Fw of Uw) Pw.includes(Fw) || ww.observe(Fw);
      for (const Fw of Pw) Uw.includes(Fw) || ww.unobserve(Fw);
      return Uw
    }

    function sw(ww, Pw) {
      return Aw(ww).some((ww => lw(ww, Pw)))
    }

    function aw(ww, Pw) {
      return Aw(ww).some((ww => {
        var Uw;
        return ww.getBoundingClientRect().bottom > Pw.top && 0 !== (null === (Uw = ww.closest(`.${pw.k}-exit`)) || void 0 === Uw ? void 0 : Uw.getBoundingClientRect().height) && lw(ww, Pw)
      }))
    }

    function Aw(ww) {
      return Array.from(ww.querySelectorAll(`:scope > .${pw.k} .NotificationToast`))
    }

    function lw(ww, Pw) {
      const Uw = ww.getBoundingClientRect(),
        Fw = new DOMMatrixReadOnly(getComputedStyle(ww).transform).m41;
      return Uw.width > 0 && Pw.left < Uw.right - Fw + ow && Pw.right > Uw.left - Fw - ow
    }
    const dw = {
      top: null,
      bottom: null,
      belowToasts: null
    };

    function Hw(ww) {
      let Pw = arguments.length > 1 && void 0 !== arguments[1] ? arguments[1] : ww,
        Uw = arguments.length > 2 && void 0 !== arguments[2] && arguments[2],
        Dw = arguments.length > 3 && void 0 !== arguments[3] && arguments[3];
      const [pw, Lw] = (0, Fw.useState)(dw), Kw = (0, Fw.useRef)(null);
      return (0, Fw.useLayoutEffect)((() => {
        if (!ww) return;
        const Fw = new ResizeObserver((() => {
          Aw()
        }));
        Fw.observe(ww), Pw && Pw !== ww && Fw.observe(Pw);
        let pw = [],
          ew = null;

        function gw(ww, Pw, Uw) {
          Lw((Fw => Fw.top === ww && Fw.bottom === Pw && Fw.belowToasts === Uw ? Fw : {
            top: ww,
            bottom: Pw,
            belowToasts: Uw
          }))
        }

        function aw(ww) {
          var Uw, Fw;
          const Dw = null !== (Uw = null === Pw || void 0 === Pw || null === (Fw = Pw.offsetParent) || void 0 === Fw ? void 0 : Fw.getBoundingClientRect().top) && void 0 !== Uw ? Uw : 0;
          return Math.ceil(ww + ow / 2) - Math.round(Dw)
        }

        function Aw() {
          var Pw;
          const uw = ww.getBoundingClientRect(),
            jw = Math.ceil(uw.bottom),
            Lw = function() {
              var ww, Pw;
              const Uw = hw.map((ww => document.querySelector(ww))).filter((ww => null !== ww));
              ew = Dw ? document.querySelector(Zw) : null;
              const uw = null === (ww = ew) || void 0 === ww ? void 0 : ww.closest(Ew),
                jw = null === (Pw = ew) || void 0 === Pw ? void 0 : Pw.closest(`.${tw}`);
              return pw = nw(Fw, pw, ew && uw && jw ? [...Uw, ew, uw, jw] : Uw), Uw
            }(),
            Kw = function(ww) {
              if (!ew) return null;
              const Pw = ew.getBoundingClientRect();
              return Pw.height <= 0 ? null : sw(ew, ww) ? aw(Pw.bottom) : null
            }(uw),
            Ww = Lw.filter((ww => {
              const Pw = ww.getBoundingClientRect();
              return Pw.width > 0 && Pw.height > 0 && uw.left < Pw.right + ow && uw.right > Pw.left - ow
            }));
          if (0 === Ww.length && !Uw) return void gw(null, jw, Kw);
          const Aw = Lw.find((ww => ww.matches(Qw)));
          gw(aw(Math.max(null !== (Pw = null === Aw || void 0 === Aw ? void 0 : Aw.getBoundingClientRect().bottom) && void 0 !== Pw ? Pw : 0, ...Ww.map((ww => ww.getBoundingClientRect().bottom)))), jw, Kw)
        }
        Kw.current = Aw;
        const lw = setInterval(Aw, Ww);
        Aw(), window.addEventListener("resize", Aw);
        const dw = (0, jw.o)(uw.f, Aw);
        return () => {
          Kw.current = null, Fw.disconnect(), clearInterval(lw), window.removeEventListener("resize", Aw), dw()
        }
      }), [ww, Pw, Uw, Dw]), (0, Fw.useLayoutEffect)((() => {
        var ww;
        null === (ww = Kw.current) || void 0 === ww || ww.call(Kw)
      }), [pw.top, pw.belowToasts]), pw
    }
  },
  42019: (ww, Pw, Uw) => {
    Uw.d(Pw, {
      d: () => jw,
      e: () => Dw,
      f: () => uw
    });
    var Fw = Uw(76);

    function Dw(ww) {
      return pw(ww, ow)
    }

    function uw(ww) {
      return pw(ww, Lw)
    }

    function jw(ww) {
      return `${Math.floor(ww/60)}:${String(ww%60).padStart(2,"0")}`
    }

    function pw(ww, Pw) {
      const [, Uw] = (0, Fw.useState)(null);
      return (0, Fw.useEffect)((() => {
        if (0 === ww) return;
        const Fw = window.setInterval((() => {
          const Fw = Pw(ww);
          Uw((Pw => (null === Pw || void 0 === Pw ? void 0 : Pw.endsAt) === ww && Pw.value === Fw ? Pw : {
            endsAt: ww,
            value: Fw
          }))
        }), 250);
        return () => {
          window.clearInterval(Fw)
        }
      }), [ww, Pw]), Pw(ww)
    }

    function ow(ww) {
      return (ww - performance.now()) / 1e3
    }

    function Lw(ww) {
      return Math.max(0, Math.ceil(ow(ww)))
    }
  },
  12061: (ww, Pw, Uw) => {
    Uw.d(Pw, {
      d: () => uw,
      h: () => Dw
    });
    let Fw = null;
    const Dw = function(ww) {
        const Pw = {
          cycle: ww,
          canCycle: arguments.length > 1 && void 0 !== arguments[1] ? arguments[1] : () => !0
        };
        return Fw = Pw, () => {
          Fw === Pw && (Fw = null)
        }
      },
      uw = () => {
        var ww;
        return null !== (ww = Fw) && void 0 !== ww && ww.canCycle() ? Fw.cycle : null
      }
  },
  66318: (ww, Pw, Uw) => {
    Uw.d(Pw, {
      c: () => Dw
    });
    const Fw = 1e3;

    function Dw(ww, Pw) {
      const Uw = performance.now() + ww;
      return 0 !== Pw && Math.abs(Uw - Pw) < Fw ? Pw : Uw
    }
  },
  66326: (ww, Pw, Uw) => {
    Uw.d(Pw, {
      d: () => jw
    });
    var Fw = Uw(2683),
      Dw = Uw(66309),
      uw = Uw(1428);

    function jw(ww) {
      let {
        status: Pw,
        cards: Uw
      } = ww;
      const jw = (0, Fw.i)("localPlayerAlive");
      return (0, Dw.p)() ? null : (0, uw.jsxs)(uw.Fragment, {
        children: [Pw, jw && Uw]
      })
    }
  },
  66330: (ww, Pw, Uw) => {
    Uw.d(Pw, {
      c: () => nw,
      e: () => aw,
      g: () => gw,
      h: () => sw
    });
    var Fw = Uw(76),
      Dw = Uw(1390),
      uw = Uw.n(Dw),
      jw = Uw(1853),
      pw = Uw(1597),
      ow = Uw(42038),
      Lw = Uw(1448),
      Kw = Uw(42019),
      tw = Uw(1182),
      ew = Uw(18),
      Qw = Uw(1527),
      hw = Uw(66332),
      Ew = Uw(1428);
    const Zw = 10;

    function gw(ww) {
      let {
        waiting: Pw,
        waitingFor: Uw,
        startsAt: Dw,
        lead: uw,
        children: jw
      } = ww;
      const [Kw, Qw] = (0, Fw.useState)(null), [Zw, gw] = (0, Fw.useState)(null), {
        isTouchScreen: nw
      } = (0, ew.p)(["isTouchScreen"]), sw = (0, tw.k)(Lw.s) && nw, {
        top: aw,
        belowToasts: Aw
      } = (0, ow.A)(Kw, Zw, !1, sw);
      (0, hw.d)(sw ? null : Kw, aw);
      const lw = null === Aw ? aw : Math.max(null !== aw && void 0 !== aw ? aw : 0, Aw);
      return (0, Ew.jsx)("div", {
        ref: gw,
        className: "LobbyStatusContainer",
        style: null === lw ? void 0 : {
          top: lw
        },
        children: (0, Ew.jsxs)("div", {
          ref: Qw,
          className: "LobbyStatus",
          children: [(0, Ew.jsx)(Ww, {
            waiting: Pw,
            waitingFor: Uw,
            startsAt: Dw,
            lead: uw
          }), void 0 !== jw && (0, Ew.jsx)(pw.d, {
            level: 3,
            surface: "hud",
            className: "LobbyStatusRow",
            children: jw
          })]
        })
      })
    }

    function Ww(ww) {
      let {
        waiting: Pw,
        waitingFor: Uw,
        startsAt: Fw,
        lead: Dw
      } = ww;
      const {
        t: jw
      } = (0, Qw.F)(), ow = (0, Kw.f)(Pw ? 0 : Fw);
      return (0, Ew.jsxs)(pw.d, {
        level: 3,
        surface: "hud",
        className: "LobbyCountdown",
        children: [void 0 !== Dw && (0, Ew.jsx)("span", {
          className: "LobbyCountdownLead",
          children: Dw
        }), Pw && (0, Ew.jsx)("span", {
          className: "LobbyCountdownLabel",
          children: void 0 === Uw ? jw("clientGameLobby:waiting") : jw(1 === Uw ? "clientGameLobby:waitingFor_one" : "clientGameLobby:waitingFor_many", {
            count: Uw
          })
        }), !Pw && (0, Ew.jsxs)(Ew.Fragment, {
          children: [(0, Ew.jsx)("span", {
            className: "LobbyCountdownLabel",
            children: jw("clientGameLobby:startingIn")
          }), (0, Ew.jsx)("span", {
            className: uw()("LobbyCountdownTime", {
              Soon: ow < Zw
            }),
            children: (0, Kw.d)(ow)
          })]
        })]
      })
    }

    function nw(ww) {
      let {
        count: Pw,
        cap: Uw,
        mine: Fw,
        style: Dw,
        label: jw,
        className: pw,
        title: ow
      } = ww;
      const {
        t: Lw
      } = (0, Qw.F)();
      return (0, Ew.jsxs)("span", {
        className: uw()("LobbyPad", pw, {
          Mine: Fw,
          Full: Pw >= Uw
        }),
        style: Dw,
        title: ow,
        children: [jw, (0, Ew.jsx)("span", {
          className: "LobbyPadCount",
          children: Lw("clientGameLobby:teamCount", {
            count: Pw,
            cap: Uw
          })
        })]
      })
    }

    function sw(ww) {
      let {
        onPad: Pw
      } = ww;
      const {
        t: Uw
      } = (0, Qw.F)(), {
        isTouchScreen: Fw
      } = (0, ew.p)(["isTouchScreen"]);
      return (0, Ew.jsx)("span", {
        className: "LobbyTeamHint",
        children: Uw(Fw ? "clientGameLobby:teamHintTouch" : Pw ? "clientGameLobby:teamHintSwitch" : "clientGameLobby:teamHintPick")
      })
    }

    function aw(ww) {
      let {
        count: Pw,
        max: Uw
      } = ww;
      const {
        t: Fw
      } = (0, Qw.F)();
      return (0, Ew.jsxs)("span", {
        className: "LobbyPlayers",
        children: [(0, Ew.jsx)(jw.b, {
          name: "user-group"
        }), Fw("clientGameLobby:players", {
          count: Pw,
          max: Uw
        })]
      })
    }
  },
  66309: (ww, Pw, Uw) => {
    Uw.d(Pw, {
      c: () => ew,
      g: () => Zw,
      i: () => Ew,
      l: () => Qw,
      p: () => hw,
      t: () => tw
    });
    var Fw = Uw(76),
      Dw = Uw(1390),
      uw = Uw.n(Dw),
      jw = Uw(2683),
      pw = Uw(4290),
      ow = Uw(1597),
      Lw = Uw(1587),
      Kw = Uw(1428);

    function tw() {
      const ww = (0, jw.i)("hiddenPlayerNames");
      return (0, Fw.useCallback)((Pw => "" === Pw ? "" : (0, Lw.g)(Pw, ww)), [ww])
    }

    function ew(ww) {
      var Pw;
      let {
        playerId: Uw
      } = ww;
      const Fw = null === (Pw = (0, jw.i)("players").byId[Uw]) || void 0 === Pw ? void 0 : Pw.cosmetics;
      return (0, Kw.jsx)(pw.d, {
        cosmetics: null !== Fw && void 0 !== Fw ? Fw : {}
      })
    }

    function Qw() {
      return (0, jw.h)("players", (ww => ww.localId))
    }

    function hw() {
      return (0, jw.h)("connectedGame", (ww => ww.replay))
    }

    function Ew(ww) {
      let {
        icon: Pw,
        value: Uw,
        label: Fw,
        gold: Dw = !1,
        surface: jw
      } = ww;
      return (0, Kw.jsxs)(ow.d, {
        level: 2,
        surface: jw,
        className: "MatchStat",
        children: [(0, Kw.jsxs)("b", {
          className: uw()("FullyFancyText", {
            Gold: Dw
          }),
          children: [Pw, Uw]
        }), (0, Kw.jsx)("span", {
          className: "SmallTextBold",
          children: Fw
        })]
      })
    }

    function Zw(ww) {
      let {
        children: Pw
      } = ww;
      return (0, Kw.jsx)("div", {
        className: "MatchResultsTitle FullyFancyText",
        children: Pw
      })
    }
  },
  66341: (ww, Pw, Uw) => {
    Uw.d(Pw, {
      e: () => pw
    });
    var Fw = Uw(76),
      Dw = Uw(42038),
      uw = Uw(25),
      jw = Uw(2360);

    function pw(ww, Pw, Uw, pw) {
      const ow = (0, Fw.useRef)(pw);
      ow.current = pw, (0, Fw.useLayoutEffect)((() => {
        if (!ww) return;
        const {
          offsetVar: Pw,
          gapRem: Fw,
          find: pw,
          watch: Lw
        } = Uw, Kw = ww => {
          const Uw = null === ww ? "" : `${ww}px`;
          document.body.style.getPropertyValue(Pw) !== Uw && (document.body.style.setProperty(Pw, Uw), uw.l.Kt(Dw.d))
        }, tw = new ResizeObserver((() => {
          Qw()
        }));
        tw.observe(ww);
        let ew = [];
        const Qw = () => {
          var Pw;
          (() => {
            const ww = [Dw.h, ...void 0 === Lw ? [] : [Lw]].map((ww => document.querySelector(ww))).filter((ww => null !== ww));
            ew = (0, Dw.s)(tw, ew, ww)
          })();
          const Uw = ww.getBoundingClientRect(),
            uw = pw(Uw);
          if (null === (Pw = ow.current) || void 0 === Pw || Pw.call(ow, uw ? {
              part: uw,
              rect: Uw
            } : null), !uw) return void Kw(null);
          const Qw = Fw * (0, jw.getRemInPx)(),
            hw = uw.getBoundingClientRect().top - parseFloat(getComputedStyle(uw).marginTop);
          Kw(Math.max(Math.ceil(Qw), Math.ceil(Uw.bottom + Dw.j - hw)))
        };
        Qw(), window.addEventListener("resize", Qw);
        const hw = setInterval(Qw, Dw.b);
        return () => {
          var ww;
          clearInterval(hw), tw.disconnect(), window.removeEventListener("resize", Qw), Kw(null), null === (ww = ow.current) || void 0 === ww || ww.call(ow, null)
        }
      }), [ww, Pw, Uw])
    }
  },
  66332: (ww, Pw, Uw) => {
    Uw.d(Pw, {
      d: () => jw
    });
    var Fw = Uw(42038),
      Dw = Uw(66341);
    const uw = {
      offsetVar: "--clientGameToastsOffset",
      gapRem: .6,
      find: ww => {
        const Pw = document.querySelector(Fw.i);
        return Pw && (0, Fw.t)(Pw, ww) ? Pw : null
      },
      watch: Fw.i
    };

    function jw(ww, Pw, Uw) {
      (0, Dw.e)(ww, Pw, uw, Uw && (ww => {
        Uw(null !== ww && (0, Fw.x)(ww.part, ww.rect))
      }))
    }
  }
};
Object.freeze(modules);
for (const ww in modules) Object.freeze(modules[ww]);