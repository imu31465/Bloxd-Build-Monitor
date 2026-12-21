export const id = 224;
export const ids = [224];
export const modules = {
  42236: (kk, Rk, jk) => {
    jk.d(Rk, {
      e: () => Dk,
      f: () => Bk,
      j: () => Ek,
      l: () => dk,
      m: () => Ck,
      o: () => Ik,
      p: () => bk
    });
    var rk = jk(39079),
      Yk = jk(4343),
      Qk = jk(4349),
      wk = jk(12575),
      Tk = jk(1963),
      ck = jk(6672),
      yk = jk(76),
      Uk = jk(94),
      Ak = jk(1413);

    function Ck() {
      var kk;
      return (0, Tk.h)(Yk.d, (0, Yk.D)()), (0, Ak.jsx)(Ak.Fragment, {
        children: null === (kk = (0, Yk.D)()) || void 0 === kk ? void 0 : kk.content
      })
    }

    function Ek(kk) {
      var Rk;
      let {
        show: jk
      } = kk;
      (0, Tk.h)(Yk.d, (0, Yk.D)());
      const ck = null === (Rk = (0, Yk.D)()) || void 0 === Rk ? void 0 : Rk.menu;
      return (0, yk.useEffect)((() => {
        var kk;
        jk || (null === ck || void 0 === ck || null === (kk = ck.onClose) || void 0 === kk || kk.call(ck), (0, Qk.s)())
      }), [jk, ck]), (0, yk.useEffect)((() => jk ? (0, wk.g)(Qk.z, Qk.f) : void 0), [jk]), (0, Ak.jsx)(rk.b, {
        showing: jk,
        globallyUniqueKey: "clientGameMenu",
        children: null === ck || void 0 === ck ? void 0 : ck.content
      })
    }
    const Gk = new Map;

    function Lk(kk) {
      let Rk = Gk.get(kk);
      return Rk || (Rk = new ck.e, Gk.set(kk, Rk)), Rk
    }

    function Dk(kk) {
      let {
        placement: Rk = "bottom"
      } = kk;
      const jk = (0, yk.useRef)(null);
      return (0, yk.useLayoutEffect)((() => Lk(Rk).claim(jk.current)), [Rk]), (0, Ak.jsx)("div", {
        ref: jk,
        id: `clientGameHud-${Rk}`,
        style: {
          display: "contents"
        }
      })
    }

    function bk(kk) {
      return (0, ck.g)(Lk(kk))
    }

    function Bk(kk) {
      let {
        children: Rk,
        placement: jk = "bottom"
      } = kk;
      const rk = bk(jk);
      return rk ? (0, Uk.createPortal)(Rk, rk) : null
    }
    const Ik = new ck.e;

    function dk() {
      const kk = (0, ck.g)(Ik);
      return (0, Ak.jsx)("div", {
        className: "ClientGameTopCentre",
        style: null === kk ? void 0 : {
          "--top-hud-floor": `${kk}px`
        },
        children: (0, Ak.jsx)(Dk, {
          placement: "topCentre"
        })
      })
    }
  },
  42278: (kk, Rk, jk) => {
    jk.d(Rk, {
      b: () => Bk,
      c: () => bk,
      g: () => Lk,
      i: () => Dk,
      k: () => ck,
      l: () => yk,
      n: () => Uk,
      q: () => Ak,
      r: () => Ik,
      s: () => dk,
      v: () => lk,
      x: () => Ck,
      y: () => Kk
    });
    var rk = jk(76),
      Yk = jk(5015),
      Qk = jk(4435),
      wk = jk(29),
      Tk = jk(6657);
    const ck = 8,
      yk = "InGameHeaderContainer",
      Uk = "TopRightElements",
      Ak = "TopRightAlerts";

    function Ck(kk) {
      const [Rk] = (0, Yk.c)(), [jk, Qk] = (0, rk.useState)(!1);
      return (0, rk.useLayoutEffect)((() => {
        if (!kk) return;
        const Rk = document.querySelector(`.${yk}`),
          jk = document.querySelector(`.${Uk}`),
          rk = () => {
            const rk = kk.getBoundingClientRect(),
              Yk = Rk ? Rk.getBoundingClientRect().right : 0,
              wk = jk ? jk.getBoundingClientRect().left : window.innerWidth,
              Tk = rk.left < Yk + ck,
              yk = rk.right > wk - ck;
            Qk(Tk || yk)
          };
        rk();
        const Yk = new ResizeObserver(rk);
        return Yk.observe(kk), Rk && Yk.observe(Rk), jk && Yk.observe(jk), () => {
          Yk.disconnect()
        }
      }), [kk, Rk]), jk
    }
    const Ek = `.InGameUi .${yk}`,
      Gk = [Ek, ".InGameUi .TopRightIcons", ".InGameUi .TopRightElementsRight"],
      Lk = `.InGameUi .${Uk}`,
      Dk = `${Lk} .${Tk.b}`,
      bk = "cornerPushed",
      Bk = 1e3;

    function Ik(kk, Rk, jk) {
      for (const rk of jk) Rk.includes(rk) || kk.observe(rk);
      for (const rk of Rk) jk.includes(rk) || kk.unobserve(rk);
      return jk
    }

    function dk(kk, Rk) {
      return Sk(kk).some((kk => qk(kk, Rk)))
    }

    function lk(kk, Rk) {
      return Sk(kk).some((kk => {
        var jk;
        return kk.getBoundingClientRect().bottom > Rk.top && 0 !== (null === (jk = kk.closest(`.${Tk.g}-exit`)) || void 0 === jk ? void 0 : jk.getBoundingClientRect().height) && qk(kk, Rk)
      }))
    }

    function Sk(kk) {
      return Array.from(kk.querySelectorAll(`:scope > .${Tk.g} .NotificationToast`))
    }

    function qk(kk, Rk) {
      const jk = kk.getBoundingClientRect(),
        rk = new DOMMatrixReadOnly(getComputedStyle(kk).transform).m41;
      return jk.width > 0 && Rk.left < jk.right - rk + ck && Rk.right > jk.left - rk - ck
    }
    const nk = {
      top: null,
      bottom: null,
      belowToasts: null
    };

    function Kk(kk) {
      let Rk = arguments.length > 1 && void 0 !== arguments[1] ? arguments[1] : kk,
        jk = arguments.length > 2 && void 0 !== arguments[2] && arguments[2],
        Yk = arguments.length > 3 && void 0 !== arguments[3] && arguments[3];
      const [Tk, yk] = (0, rk.useState)(nk), Uk = (0, rk.useRef)(null);
      return (0, rk.useLayoutEffect)((() => {
        if (!kk) return;
        const rk = new ResizeObserver((() => {
          Sk()
        }));
        rk.observe(kk), Rk && Rk !== kk && rk.observe(Rk);
        let Tk = [],
          Ck = null;

        function bk(kk, Rk, jk) {
          yk((rk => rk.top === kk && rk.bottom === Rk && rk.belowToasts === jk ? rk : {
            top: kk,
            bottom: Rk,
            belowToasts: jk
          }))
        }

        function lk(kk) {
          var jk, rk;
          const Yk = null !== (jk = null === Rk || void 0 === Rk || null === (rk = Rk.offsetParent) || void 0 === rk ? void 0 : rk.getBoundingClientRect().top) && void 0 !== jk ? jk : 0;
          return Math.ceil(kk + ck / 2) - Math.round(Yk)
        }

        function Sk() {
          var Rk;
          const Qk = kk.getBoundingClientRect(),
            wk = Math.ceil(Qk.bottom),
            yk = function() {
              var kk, Rk;
              const jk = Gk.map((kk => document.querySelector(kk))).filter((kk => null !== kk));
              Ck = Yk ? document.querySelector(Dk) : null;
              const Qk = null === (kk = Ck) || void 0 === kk ? void 0 : kk.closest(Lk),
                wk = null === (Rk = Ck) || void 0 === Rk ? void 0 : Rk.closest(`.${Ak}`);
              return Tk = Ik(rk, Tk, Ck && Qk && wk ? [...jk, Ck, Qk, wk] : jk), jk
            }(),
            Uk = function(kk) {
              if (!Ck) return null;
              const Rk = Ck.getBoundingClientRect();
              return Rk.height <= 0 ? null : dk(Ck, kk) ? lk(Rk.bottom) : null
            }(Qk),
            Bk = yk.filter((kk => {
              const Rk = kk.getBoundingClientRect();
              return Rk.width > 0 && Rk.height > 0 && Qk.left < Rk.right + ck && Qk.right > Rk.left - ck
            }));
          if (0 === Bk.length && !jk) return void bk(null, wk, Uk);
          const Sk = yk.find((kk => kk.matches(Ek)));
          bk(lk(Math.max(null !== (Rk = null === Sk || void 0 === Sk ? void 0 : Sk.getBoundingClientRect().bottom) && void 0 !== Rk ? Rk : 0, ...Bk.map((kk => kk.getBoundingClientRect().bottom)))), wk, Uk)
        }
        Uk.current = Sk;
        const qk = setInterval(Sk, Bk);
        Sk(), window.addEventListener("resize", Sk);
        const nk = (0, wk.p)(Qk.i, Sk);
        return () => {
          Uk.current = null, rk.disconnect(), clearInterval(qk), window.removeEventListener("resize", Sk), nk()
        }
      }), [kk, Rk, jk, Yk]), (0, rk.useLayoutEffect)((() => {
        var kk;
        null === (kk = Uk.current) || void 0 === kk || kk.call(Uk)
      }), [Tk.top, Tk.belowToasts]), Tk
    }
  },
  42260: (kk, Rk, jk) => {
    jk.d(Rk, {
      c: () => wk,
      f: () => Yk,
      h: () => Qk
    });
    var rk = jk(76);

    function Yk(kk) {
      return Tk(kk, ck)
    }

    function Qk(kk) {
      return Tk(kk, yk)
    }

    function wk(kk) {
      return `${Math.floor(kk/60)}:${String(kk%60).padStart(2,"0")}`
    }

    function Tk(kk, Rk) {
      const [, jk] = (0, rk.useState)(null);
      return (0, rk.useEffect)((() => {
        if (0 === kk) return;
        const rk = window.setInterval((() => {
          const rk = Rk(kk);
          jk((Rk => (null === Rk || void 0 === Rk ? void 0 : Rk.endsAt) === kk && Rk.value === rk ? Rk : {
            endsAt: kk,
            value: rk
          }))
        }), 250);
        return () => {
          window.clearInterval(rk)
        }
      }), [kk, Rk]), Rk(kk)
    }

    function ck(kk) {
      return (kk - performance.now()) / 1e3
    }

    function yk(kk) {
      return Math.max(0, Math.ceil(ck(kk)))
    }
  },
  12575: (kk, Rk, jk) => {
    jk.d(Rk, {
      d: () => Qk,
      g: () => Yk
    });
    let rk = null;
    const Yk = function(kk) {
        const Rk = {
          cycle: kk,
          canCycle: arguments.length > 1 && void 0 !== arguments[1] ? arguments[1] : () => !0
        };
        return rk = Rk, () => {
          rk === Rk && (rk = null)
        }
      },
      Qk = () => {
        var kk;
        return null !== (kk = rk) && void 0 !== kk && kk.canCycle() ? rk.cycle : null
      }
  },
  66244: (kk, Rk, jk) => {
    jk.d(Rk, {
      c: () => Yk
    });
    const rk = 1e3;

    function Yk(kk, Rk) {
      const jk = performance.now() + kk;
      return 0 !== Rk && Math.abs(jk - Rk) < rk ? Rk : jk
    }
  },
  66248: (kk, Rk, jk) => {
    jk.d(Rk, {
      e: () => wk
    });
    var rk = jk(2663),
      Yk = jk(66234),
      Qk = jk(1413);

    function wk(kk) {
      let {
        status: Rk,
        cards: jk
      } = kk;
      const wk = (0, rk.i)("localPlayerAlive");
      return (0, Yk.n)() ? null : (0, Qk.jsxs)(Qk.Fragment, {
        children: [Rk, wk && jk]
      })
    }
  },
  66257: (kk, Rk, jk) => {
    jk.d(Rk, {
      b: () => lk,
      e: () => qk,
      i: () => Ik,
      j: () => Sk
    });
    var rk = jk(76),
      Yk = jk(1383),
      Qk = jk.n(Yk),
      wk = jk(1867),
      Tk = jk(1606),
      ck = jk(42278),
      yk = jk(1445),
      Uk = jk(42260),
      Ak = jk(1178),
      Ck = jk(21),
      Ek = jk(1528),
      Gk = jk(29),
      Lk = jk(66262),
      Dk = jk(66278),
      bk = jk(1413);
    const Bk = 10;

    function Ik(kk) {
      let {
        waiting: Rk,
        waitingFor: jk,
        startsAt: Yk,
        lead: Qk,
        children: wk
      } = kk;
      const [Uk, Ek] = (0, rk.useState)(null), [Bk, Ik] = (0, rk.useState)(null), {
        isTouchScreen: lk
      } = (0, Ck.p)(["isTouchScreen"]), Sk = (0, Ak.o)(yk.q) && lk, {
        top: qk,
        belowToasts: nk
      } = (0, ck.y)(Uk, Bk, !1, Sk);
      (0, Lk.e)(Sk ? null : Uk, qk);
      const Kk = null === nk ? qk : Math.max(null !== qk && void 0 !== qk ? qk : 0, nk);
      return (0, rk.useLayoutEffect)((() => {
        Gk.l.EA(Dk.b)
      }), [Kk]), (0, bk.jsx)("div", {
        ref: Ik,
        className: "LobbyStatusContainer",
        style: null === Kk ? void 0 : {
          top: Kk
        },
        children: (0, bk.jsxs)("div", {
          ref: Ek,
          className: "LobbyStatus",
          children: [(0, bk.jsx)(dk, {
            waiting: Rk,
            waitingFor: jk,
            startsAt: Yk,
            lead: Qk
          }), void 0 !== wk && (0, bk.jsx)(Tk.b, {
            level: 3,
            surface: "hud",
            className: "LobbyStatusRow",
            children: wk
          })]
        })
      })
    }

    function dk(kk) {
      let {
        waiting: Rk,
        waitingFor: jk,
        startsAt: rk,
        lead: Yk
      } = kk;
      const {
        t: wk
      } = (0, Ek.D)(), ck = (0, Uk.h)(Rk ? 0 : rk);
      return (0, bk.jsxs)(Tk.b, {
        level: 3,
        surface: "hud",
        className: "LobbyCountdown",
        children: [void 0 !== Yk && (0, bk.jsx)("span", {
          className: "LobbyCountdownLead",
          children: Yk
        }), Rk && (0, bk.jsx)("span", {
          className: "LobbyCountdownLabel",
          children: void 0 === jk ? wk("clientGameLobby:waiting") : wk(1 === jk ? "clientGameLobby:waitingFor_one" : "clientGameLobby:waitingFor_many", {
            count: jk
          })
        }), !Rk && (0, bk.jsxs)(bk.Fragment, {
          children: [(0, bk.jsx)("span", {
            className: "LobbyCountdownLabel",
            children: wk("clientGameLobby:startingIn")
          }), (0, bk.jsx)("span", {
            className: Qk()("LobbyCountdownTime", {
              Soon: ck < Bk
            }),
            children: (0, Uk.c)(ck)
          })]
        })]
      })
    }

    function lk(kk) {
      let {
        count: Rk,
        cap: jk,
        mine: rk,
        style: Yk,
        label: wk,
        className: Tk,
        title: ck
      } = kk;
      const {
        t: yk
      } = (0, Ek.D)();
      return (0, bk.jsxs)("span", {
        className: Qk()("LobbyPad", Tk, {
          Mine: rk,
          Full: Rk >= jk
        }),
        style: Yk,
        title: ck,
        children: [wk, (0, bk.jsx)("span", {
          className: "LobbyPadCount",
          children: yk("clientGameLobby:teamCount", {
            count: Rk,
            cap: jk
          })
        })]
      })
    }

    function Sk(kk) {
      let {
        onPad: Rk
      } = kk;
      const {
        t: jk
      } = (0, Ek.D)(), {
        isTouchScreen: rk
      } = (0, Ck.p)(["isTouchScreen"]);
      return (0, bk.jsx)("span", {
        className: "LobbyTeamHint",
        children: jk(rk ? "clientGameLobby:teamHintTouch" : Rk ? "clientGameLobby:teamHintSwitch" : "clientGameLobby:teamHintPick")
      })
    }

    function qk(kk) {
      let {
        count: Rk,
        max: jk
      } = kk;
      const {
        t: rk
      } = (0, Ek.D)();
      return (0, bk.jsxs)("span", {
        className: "LobbyPlayers",
        children: [(0, bk.jsx)(wk.e, {
          name: "user-group"
        }), rk("clientGameLobby:players", {
          count: Rk,
          max: jk
        })]
      })
    }
  },
  66278: (kk, Rk, jk) => {
    jk.d(Rk, {
      b: () => yk,
      d: () => bk
    });
    var rk = jk(76),
      Yk = jk(4435),
      Qk = jk(2771),
      wk = jk(6423),
      Tk = jk(1445),
      ck = jk(29);
    const yk = "lobbyStatusMoved",
      Uk = 4,
      Ak = 1e3,
      Ck = [".LobbyStatus"],
      Ek = [...Ck, ".ChatIconWrapper", ".ChatInputWrapper"],
      Gk = [...Ek, ".InGameUi .TopRightIcons", ".InGameUi .TopRightElementsRight"],
      Lk = [".BottomMiddleElements > *", "#clientGameHud-bottom > *", ".MiddleTextBottom .MiddleText", ".ControlsTutorialDiv"],
      Dk = [...Lk, ".HotBarContainer.Touch .TouchInventoryKey"];

    function bk(kk, Rk) {
      const [jk, bk] = (0, rk.useState)(null);
      return (0, rk.useLayoutEffect)((() => {
        if (!kk) return;
        const jk = () => {
          const jk = kk.getBoundingClientRect(),
            rk = kk => [...document.querySelectorAll(kk.join(","))].flatMap((kk => {
              const Rk = kk.getBoundingClientRect(),
                rk = (Rk.left + Rk.right) / 2,
                Yk = (0, Qk.b)(kk) && !kk.closest(".HudPreviewStage");
              return Rk.width > 0 && Rk.height > 0 && rk > jk.left && rk < jk.right && Yk ? [Rk] : []
            })),
            Yk = Rk && matchMedia("(orientation: portrait)").matches,
            wk = Rk && ((0, Tk.q)(window.innerWidth, window.innerHeight) || matchMedia(Tk.c).matches);
          let ck = Yk ? Ek : Ck;
          wk && (ck = Gk);
          let yk = 0;
          for (const kk of rk(ck)) yk = Math.max(yk, kk.bottom);
          let Ak = Yk && !wk ? window.innerHeight / 2 : window.innerHeight;
          for (const kk of rk(wk ? Lk : Dk)) Ak = Math.min(Ak, kk.top);
          const Bk = {
            top: yk + Uk,
            bottom: Math.max(yk + Uk, Ak - Uk)
          };
          bk((kk => (null === kk || void 0 === kk ? void 0 : kk.top) === Bk.top && kk.bottom === Bk.bottom ? kk : Bk))
        };
        let rk = 0;
        const Bk = () => {
          cancelAnimationFrame(rk), rk = requestAnimationFrame(jk)
        };
        jk();
        const Ik = setInterval(jk, Ak);
        window.addEventListener("resize", Bk);
        const dk = [(0, ck.p)(Yk.i, Bk), (0, ck.p)(wk.c, Bk), (0, ck.p)(yk, Bk)];
        return () => {
          clearInterval(Ik), cancelAnimationFrame(rk), window.removeEventListener("resize", Bk);
          for (const kk of dk) kk()
        }
      }), [kk, Rk]), jk
    }
  },
  66234: (kk, Rk, jk) => {
    jk.d(Rk, {
      d: () => Ck,
      h: () => Dk,
      k: () => Lk,
      l: () => Ek,
      n: () => Gk,
      r: () => Ak
    });
    var rk = jk(76),
      Yk = jk(1383),
      Qk = jk.n(Yk),
      wk = jk(2663),
      Tk = jk(4260),
      ck = jk(1606),
      yk = jk(1591),
      Uk = jk(1413);

    function Ak() {
      const kk = (0, wk.i)("hiddenPlayerNames");
      return (0, rk.useCallback)((Rk => "" === Rk ? "" : (0, yk.e)(Rk, kk)), [kk])
    }

    function Ck(kk) {
      var Rk;
      let {
        playerId: jk
      } = kk;
      const rk = null === (Rk = (0, wk.i)("players").byId[jk]) || void 0 === Rk ? void 0 : Rk.cosmetics;
      return (0, Uk.jsx)(Tk.d, {
        cosmetics: null !== rk && void 0 !== rk ? rk : {}
      })
    }

    function Ek() {
      return (0, wk.h)("players", (kk => kk.localId))
    }

    function Gk() {
      return (0, wk.h)("connectedGame", (kk => kk.replay))
    }

    function Lk(kk) {
      let {
        icon: Rk,
        value: jk,
        label: rk,
        gold: Yk = !1,
        surface: wk
      } = kk;
      return (0, Uk.jsxs)(ck.b, {
        level: 2,
        surface: wk,
        className: "MatchStat",
        children: [(0, Uk.jsxs)("b", {
          className: Qk()("FullyFancyText", {
            Gold: Yk
          }),
          children: [Rk, jk]
        }), (0, Uk.jsx)("span", {
          className: "SmallTextBold",
          children: rk
        })]
      })
    }

    function Dk(kk) {
      let {
        children: Rk
      } = kk;
      return (0, Uk.jsx)("div", {
        className: "MatchResultsTitle FullyFancyText",
        children: Rk
      })
    }
  },
  66271: (kk, Rk, jk) => {
    jk.d(Rk, {
      c: () => Tk
    });
    var rk = jk(76),
      Yk = jk(42278),
      Qk = jk(29),
      wk = jk(2375);

    function Tk(kk, Rk, jk, Tk) {
      const ck = (0, rk.useRef)(Tk);
      ck.current = Tk, (0, rk.useLayoutEffect)((() => {
        if (!kk) return;
        const {
          offsetVar: Rk,
          gapRem: rk,
          find: Tk,
          watch: yk
        } = jk, Uk = kk => {
          const jk = null === kk ? "" : `${kk}px`;
          document.body.style.getPropertyValue(Rk) !== jk && (document.body.style.setProperty(Rk, jk), Qk.l.EA(Yk.c))
        }, Ak = new ResizeObserver((() => {
          Ek()
        }));
        Ak.observe(kk);
        let Ck = [];
        const Ek = () => {
          var Rk;
          (() => {
            const kk = [Yk.g, ...void 0 === yk ? [] : [yk]].map((kk => document.querySelector(kk))).filter((kk => null !== kk));
            Ck = (0, Yk.r)(Ak, Ck, kk)
          })();
          const jk = kk.getBoundingClientRect(),
            Qk = Tk(jk);
          if (null === (Rk = ck.current) || void 0 === Rk || Rk.call(ck, Qk ? {
              part: Qk,
              rect: jk
            } : null), !Qk) return void Uk(null);
          const Ek = rk * (0, wk.getRemInPx)(),
            Gk = Qk.getBoundingClientRect().top - parseFloat(getComputedStyle(Qk).marginTop);
          Uk(Math.max(Math.ceil(Ek), Math.ceil(jk.bottom + Yk.k - Gk)))
        };
        Ek(), window.addEventListener("resize", Ek);
        const Gk = setInterval(Ek, Yk.b);
        return () => {
          var kk;
          clearInterval(Gk), Ak.disconnect(), window.removeEventListener("resize", Ek), Uk(null), null === (kk = ck.current) || void 0 === kk || kk.call(ck, null)
        }
      }), [kk, Rk, jk])
    }
  },
  66262: (kk, Rk, jk) => {
    jk.d(Rk, {
      e: () => wk
    });
    var rk = jk(42278),
      Yk = jk(66271);
    const Qk = {
      offsetVar: "--clientGameToastsOffset",
      gapRem: .6,
      find: kk => {
        const Rk = document.querySelector(rk.i);
        return Rk && (0, rk.s)(Rk, kk) ? Rk : null
      },
      watch: rk.i
    };

    function wk(kk, Rk, jk) {
      (0, Yk.c)(kk, Rk, Qk, jk && (kk => {
        jk(null !== kk && (0, rk.v)(kk.part, kk.rect))
      }))
    }
  }
};
Object.freeze(modules);
for (const kk in modules) Object.freeze(modules[kk]);