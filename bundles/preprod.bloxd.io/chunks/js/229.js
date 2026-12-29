export const id = 229;
export const ids = [229];
export const modules = {
  43062: (kk, ek, Ck) => {
    Ck.d(ek, {
      e: () => Pk,
      f: () => ck,
      g: () => Kk,
      h: () => yk,
      k: () => uk,
      m: () => Ak,
      p: () => xk
    });
    var Xk = Ck(40088),
      Sk = Ck(4791),
      Tk = Ck(4796),
      wk = Ck(13606),
      ik = Ck(1994),
      Gk = Ck(7345),
      Vk = Ck(62),
      Yk = Ck(83),
      dk = Ck(1402);

    function uk() {
      var kk;
      return (0, ik.i)(Sk.e, (0, Sk.x)()), (0, dk.jsx)(dk.Fragment, {
        children: null === (kk = (0, Sk.x)()) || void 0 === kk ? void 0 : kk.content
      })
    }

    function Kk(kk) {
      var ek;
      let {
        show: Ck
      } = kk;
      (0, ik.i)(Sk.e, (0, Sk.x)());
      const Gk = null === (ek = (0, Sk.x)()) || void 0 === ek ? void 0 : ek.menu;
      return (0, Vk.useEffect)((() => {
        var kk;
        Ck || (null === Gk || void 0 === Gk || null === (kk = Gk.onClose) || void 0 === kk || kk.call(Gk), (0, Tk.n)())
      }), [Ck, Gk]), (0, Vk.useEffect)((() => Ck ? (0, wk.f)(Tk.s, Tk.e) : void 0), [Ck]), (0, dk.jsx)(Xk.d, {
        showing: Ck,
        globallyUniqueKey: "clientGameMenu",
        children: null === Gk || void 0 === Gk ? void 0 : Gk.content
      })
    }
    const Qk = new Map;

    function Jk(kk) {
      let ek = Qk.get(kk);
      return ek || (ek = new Gk.d, Qk.set(kk, ek)), ek
    }

    function Pk(kk) {
      let {
        placement: ek = "bottom"
      } = kk;
      const Ck = (0, Vk.useRef)(null);
      return (0, Vk.useLayoutEffect)((() => Jk(ek).claim(Ck.current)), [ek]), (0, dk.jsx)("div", {
        ref: Ck,
        id: `clientGameHud-${ek}`,
        style: {
          display: "contents"
        }
      })
    }

    function xk(kk) {
      return (0, Gk.f)(Jk(kk))
    }

    function ck(kk) {
      let {
        children: ek,
        placement: Ck = "bottom"
      } = kk;
      const Xk = xk(Ck);
      return Xk ? (0, Yk.createPortal)(ek, Xk) : null
    }
    const Ak = new Gk.d;

    function yk() {
      const kk = (0, Gk.f)(Ak);
      return (0, dk.jsx)("div", {
        className: "ClientGameTopCentre",
        style: null === kk ? void 0 : {
          "--top-hud-floor": `${kk}px`
        },
        children: (0, dk.jsx)(Pk, {
          placement: "topCentre"
        })
      })
    }
  },
  40088: (kk, ek, Ck) => {
    Ck.d(ek, {
      d: () => Tk
    });
    var Xk = Ck(7716),
      Sk = Ck(7706);

    function Tk(kk) {
      let {
        children: ek,
        showing: Ck,
        globallyUniqueKey: Tk,
        alwaysMountChildren: wk = !1,
        doGameplayStartStopOnShow: ik = !0,
        keepsMovement: Gk = !1
      } = kk;
      return (0, Sk.e)(!0, Ck, Tk, Gk), (0, Xk.e)(ik, Ck), Ck || wk ? ek : null
    }
  },
  43072: (kk, ek, Ck) => {
    Ck.d(ek, {
      c: () => wk,
      e: () => Sk,
      g: () => Tk
    });
    var Xk = Ck(62);

    function Sk(kk) {
      return ik(kk, Gk)
    }

    function Tk(kk) {
      return ik(kk, Vk)
    }

    function wk(kk) {
      return `${Math.floor(kk/60)}:${String(kk%60).padStart(2,"0")}`
    }

    function ik(kk, ek) {
      const [, Ck] = (0, Xk.useState)(null);
      return (0, Xk.useEffect)((() => {
        if (0 === kk) return;
        const Xk = window.setInterval((() => {
          const Xk = ek(kk);
          Ck((ek => (null === ek || void 0 === ek ? void 0 : ek.endsAt) === kk && ek.value === Xk ? ek : {
            endsAt: kk,
            value: Xk
          }))
        }), 250);
        return () => {
          window.clearInterval(Xk)
        }
      }), [kk, ek]), ek(kk)
    }

    function Gk(kk) {
      return (kk - performance.now()) / 1e3
    }

    function Vk(kk) {
      return Math.max(0, Math.ceil(Gk(kk)))
    }
  },
  13606: (kk, ek, Ck) => {
    Ck.d(ek, {
      d: () => Tk,
      f: () => Sk
    });
    let Xk = null;
    const Sk = function(kk) {
        const ek = {
          cycle: kk,
          canCycle: arguments.length > 1 && void 0 !== arguments[1] ? arguments[1] : () => !0
        };
        return Xk = ek, () => {
          Xk === ek && (Xk = null)
        }
      },
      Tk = () => {
        var kk;
        return null !== (kk = Xk) && void 0 !== kk && kk.canCycle() ? Xk.cycle : null
      }
  },
  66247: (kk, ek, Ck) => {
    Ck.d(ek, {
      e: () => Sk
    });
    const Xk = 1e3;

    function Sk(kk, ek) {
      const Ck = performance.now() + kk;
      return 0 !== ek && Math.abs(Ck - ek) < Xk ? ek : Ck
    }
  },
  66256: (kk, ek, Ck) => {
    Ck.d(ek, {
      c: () => wk
    });
    var Xk = Ck(2816),
      Sk = Ck(66235),
      Tk = Ck(1402);

    function wk(kk) {
      let {
        status: ek,
        cards: Ck
      } = kk;
      const wk = (0, Xk.i)("localPlayerAlive");
      return (0, Sk.m)() ? null : (0, Tk.jsxs)(Tk.Fragment, {
        children: [ek, wk && Ck]
      })
    }
  },
  66259: (kk, ek, Ck) => {
    Ck.d(ek, {
      e: () => Uk,
      f: () => lk,
      g: () => Ak,
      k: () => Rk
    });
    var Xk = Ck(62),
      Sk = Ck(1363),
      Tk = Ck.n(Sk),
      wk = Ck(1917),
      ik = Ck(1579),
      Gk = Ck(7323),
      Vk = Ck(1411),
      Yk = Ck(43072),
      dk = Ck(1168),
      uk = Ck(21),
      Kk = Ck(1510),
      Qk = Ck(26),
      Jk = Ck(66266),
      Pk = Ck(66282),
      xk = Ck(1402);
    const ck = 10;

    function Ak(kk) {
      let {
        waiting: ek,
        waitingFor: Ck,
        startsAt: Sk,
        lead: Tk,
        children: wk
      } = kk;
      const [Yk, Kk] = (0, Xk.useState)(null), [ck, Ak] = (0, Xk.useState)(null), {
        isTouchScreen: Uk
      } = (0, uk.r)(["isTouchScreen"]), Rk = (0, dk.m)(Vk.o) && Uk, {
        top: lk,
        belowToasts: pk
      } = (0, Gk.O)(Yk, ck, !1, Rk);
      (0, Jk.d)(Rk ? null : Yk, lk);
      const nk = null === pk ? lk : Math.max(null !== lk && void 0 !== lk ? lk : 0, pk);
      return (0, Xk.useLayoutEffect)((() => {
        Qk.k.Xd(Pk.c)
      }), [nk]), (0, xk.jsx)("div", {
        ref: Ak,
        className: "LobbyStatusContainer",
        style: null === nk ? void 0 : {
          top: nk
        },
        children: (0, xk.jsxs)("div", {
          ref: Kk,
          className: "LobbyStatus",
          children: [(0, xk.jsx)(yk, {
            waiting: ek,
            waitingFor: Ck,
            startsAt: Sk,
            lead: Tk
          }), void 0 !== wk && (0, xk.jsx)(ik.e, {
            level: 3,
            surface: "hud",
            className: "LobbyStatusRow",
            children: wk
          })]
        })
      })
    }

    function yk(kk) {
      let {
        waiting: ek,
        waitingFor: Ck,
        startsAt: Xk,
        lead: Sk
      } = kk;
      const {
        t: wk
      } = (0, Kk.D)(), Gk = (0, Yk.g)(ek ? 0 : Xk);
      return (0, xk.jsxs)(ik.e, {
        level: 3,
        surface: "hud",
        className: "LobbyCountdown",
        children: [void 0 !== Sk && (0, xk.jsx)("span", {
          className: "LobbyCountdownLead",
          children: Sk
        }), ek && (0, xk.jsx)("span", {
          className: "LobbyCountdownLabel",
          children: void 0 === Ck ? wk("clientGameLobby:waiting") : wk(1 === Ck ? "clientGameLobby:waitingFor_one" : "clientGameLobby:waitingFor_many", {
            count: Ck
          })
        }), !ek && (0, xk.jsxs)(xk.Fragment, {
          children: [(0, xk.jsx)("span", {
            className: "LobbyCountdownLabel",
            children: wk("clientGameLobby:startingIn")
          }), (0, xk.jsx)("span", {
            className: Tk()("LobbyCountdownTime", {
              Soon: Gk < ck
            }),
            children: (0, Yk.c)(Gk)
          })]
        })]
      })
    }

    function Uk(kk) {
      let {
        count: ek,
        cap: Ck,
        mine: Xk,
        style: Sk,
        label: wk,
        className: ik,
        title: Gk
      } = kk;
      const {
        t: Vk
      } = (0, Kk.D)();
      return (0, xk.jsxs)("span", {
        className: Tk()("LobbyPad", ik, {
          Mine: Xk,
          Full: ek >= Ck
        }),
        style: Sk,
        title: Gk,
        children: [wk, (0, xk.jsx)("span", {
          className: "LobbyPadCount",
          children: Vk("clientGameLobby:teamCount", {
            count: ek,
            cap: Ck
          })
        })]
      })
    }

    function Rk(kk) {
      let {
        onPad: ek
      } = kk;
      const {
        t: Ck
      } = (0, Kk.D)(), {
        isTouchScreen: Xk
      } = (0, uk.r)(["isTouchScreen"]);
      return (0, xk.jsx)("span", {
        className: "LobbyTeamHint",
        children: Ck(Xk ? "clientGameLobby:teamHintTouch" : ek ? "clientGameLobby:teamHintSwitch" : "clientGameLobby:teamHintPick")
      })
    }

    function lk(kk) {
      let {
        count: ek,
        max: Ck
      } = kk;
      const {
        t: Xk
      } = (0, Kk.D)();
      return (0, xk.jsxs)("span", {
        className: "LobbyPlayers",
        children: [(0, xk.jsx)(wk.c, {
          name: "user-group"
        }), Xk("clientGameLobby:players", {
          count: ek,
          max: Ck
        })]
      })
    }
  },
  66282: (kk, ek, Ck) => {
    Ck.d(ek, {
      c: () => Yk,
      d: () => ck
    });
    var Xk = Ck(62),
      Sk = Ck(4924),
      Tk = Ck(2945),
      wk = Ck(7059),
      ik = Ck(7323),
      Gk = Ck(1411),
      Vk = Ck(26);
    const Yk = "lobbyStatusMoved",
      dk = 4,
      uk = 1e3,
      Kk = [".LobbyStatus"],
      Qk = [...Kk, ".ChatIconWrapper", ".ChatInputWrapper"],
      Jk = [...Qk, ".InGameUi .TopRightIcons", ".InGameUi .TopRightElementsRight"],
      Pk = [".BottomMiddleElements > *", "#clientGameHud-bottom > *", ".MiddleTextBottom .MiddleText", ".ControlsTutorialDiv"],
      xk = [...Pk, ".HotBarContainer.Touch .TouchInventoryKey"];

    function ck(kk, ek) {
      const [Ck, ck] = (0, Xk.useState)(null), Ak = (0, Xk.useRef)(!1);
      Ak.current = null !== Ck;
      const yk = (0, Xk.useRef)(null);
      return (0, Xk.useLayoutEffect)((() => {
        if (!kk) return;
        let Ck = !1;
        const Xk = () => {
          const ek = document.querySelector(ik.o);
          return Ak.current && null !== ek && (0, ik.H)(ek, kk.getBoundingClientRect(), dk)
        };
        let Uk = [];
        const Rk = () => {
          var Sk;
          Uk = (0, ik.z)(nk, Uk, [...document.querySelectorAll(`${ik.l}, ${ik.o}`)]);
          const wk = kk.getBoundingClientRect(),
            Vk = kk => [...document.querySelectorAll(kk.join(","))].flatMap((kk => {
              const ek = kk.getBoundingClientRect(),
                Ck = (ek.left + ek.right) / 2,
                Xk = (0, Tk.c)(kk) && !kk.closest(".HudPreviewStage");
              return ek.width > 0 && ek.height > 0 && Ck > wk.left && Ck < wk.right && Xk ? [ek] : []
            })),
            Yk = ek && matchMedia("(orientation: portrait)").matches,
            uk = ek && ((0, Gk.o)(window.innerWidth, window.innerHeight) || matchMedia(Gk.b).matches);
          let Ak = Yk ? Qk : Kk;
          uk && (Ak = Jk);
          let yk = null !== (Sk = (() => {
            const kk = document.querySelector(ik.o),
              ek = kk && (0, ik.D)(kk);
            return Ck = null !== ek && (Ck || Xk()), Ck ? ek : null
          })()) && void 0 !== Sk ? Sk : 0;
          for (const kk of Vk(Ak)) yk = Math.max(yk, kk.bottom);
          let Rk = Yk && !uk ? window.innerHeight / 2 : window.innerHeight;
          for (const kk of Vk(uk ? Pk : xk)) Rk = Math.min(Rk, kk.top);
          const lk = {
            top: yk + dk,
            bottom: Math.max(yk + dk, Rk - dk)
          };
          ck((kk => (null === kk || void 0 === kk ? void 0 : kk.top) === lk.top && kk.bottom === lk.bottom ? kk : lk))
        };
        let lk = 0;
        const pk = () => {
            cancelAnimationFrame(lk), lk = requestAnimationFrame(Rk)
          },
          nk = new ResizeObserver(pk);
        Rk(), yk.current = () => {
          !Ck && Xk() && Rk()
        };
        const fk = setInterval(Rk, uk);
        window.addEventListener("resize", pk);
        const Zk = [(0, Vk.l)(Sk.e, pk), (0, Vk.l)(wk.b, pk), (0, Vk.l)(Yk, pk), (0, Vk.l)(ik.g, pk)];
        return () => {
          yk.current = null, nk.disconnect(), clearInterval(fk), cancelAnimationFrame(lk), window.removeEventListener("resize", pk);
          for (const kk of Zk) kk()
        }
      }), [kk, ek]), (0, Xk.useLayoutEffect)((() => {
        var kk;
        null === (kk = yk.current) || void 0 === kk || kk.call(yk)
      }), [Ck]), Ck
    }
  },
  66235: (kk, ek, Ck) => {
    Ck.d(ek, {
      b: () => uk,
      e: () => Pk,
      f: () => Jk,
      j: () => Kk,
      m: () => Qk,
      q: () => dk
    });
    var Xk = Ck(62),
      Sk = Ck(1363),
      Tk = Ck.n(Sk),
      wk = Ck(2816),
      ik = Ck(4689),
      Gk = Ck(1579),
      Vk = Ck(1566),
      Yk = Ck(1402);

    function dk() {
      const kk = (0, wk.i)("hiddenPlayerNames");
      return (0, Xk.useCallback)((ek => "" === ek ? "" : (0, Vk.e)(ek, kk)), [kk])
    }

    function uk(kk) {
      var ek;
      let {
        playerId: Ck
      } = kk;
      const Xk = null === (ek = (0, wk.i)("players").byId[Ck]) || void 0 === ek ? void 0 : ek.cosmetics;
      return (0, Yk.jsx)(ik.e, {
        cosmetics: null !== Xk && void 0 !== Xk ? Xk : {}
      })
    }

    function Kk() {
      return (0, wk.h)("players", (kk => kk.localId))
    }

    function Qk() {
      return (0, wk.h)("connectedGame", (kk => kk.replay))
    }

    function Jk(kk) {
      let {
        icon: ek,
        value: Ck,
        label: Xk,
        gold: Sk = !1,
        surface: wk
      } = kk;
      return (0, Yk.jsxs)(Gk.e, {
        level: 2,
        surface: wk,
        className: "MatchStat",
        children: [(0, Yk.jsxs)("b", {
          className: Tk()("FullyFancyText", {
            Gold: Sk
          }),
          children: [ek, Ck]
        }), (0, Yk.jsx)("span", {
          className: "SmallTextBold",
          children: Xk
        })]
      })
    }

    function Pk(kk) {
      let {
        children: ek
      } = kk;
      return (0, Yk.jsx)("div", {
        className: "MatchResultsTitle FullyFancyText",
        children: ek
      })
    }
  },
  66274: (kk, ek, Ck) => {
    Ck.d(ek, {
      c: () => ik
    });
    var Xk = Ck(62),
      Sk = Ck(7323),
      Tk = Ck(26),
      wk = Ck(2501);

    function ik(kk, ek, Ck, ik) {
      const Gk = (0, Xk.useRef)(ik);
      Gk.current = ik, (0, Xk.useLayoutEffect)((() => {
        if (!kk) return;
        const {
          offsetVar: ek,
          gapRem: Xk,
          find: ik,
          watch: Vk
        } = Ck, Yk = kk => {
          const Ck = null === kk ? "" : `${kk}px`;
          document.body.style.getPropertyValue(ek) !== Ck && (document.body.style.setProperty(ek, Ck), Tk.k.Xd(Sk.g))
        }, dk = new ResizeObserver((() => {
          Kk()
        }));
        dk.observe(kk);
        let uk = [];
        const Kk = () => {
          var ek;
          (() => {
            const kk = [Sk.l, ...void 0 === Vk ? [] : [Vk]].map((kk => document.querySelector(kk))).filter((kk => null !== kk));
            uk = (0, Sk.z)(dk, uk, kk)
          })();
          const Ck = kk.getBoundingClientRect(),
            Tk = ik(Ck);
          if (null === (ek = Gk.current) || void 0 === ek || ek.call(Gk, Tk ? {
              part: Tk,
              rect: Ck
            } : null), !Tk) return void Yk(null);
          const Kk = Xk * (0, wk.getRemInPx)(),
            Qk = Tk.getBoundingClientRect().top - parseFloat(getComputedStyle(Tk).marginTop);
          Yk(Math.max(Math.ceil(Kk), Math.ceil(Ck.bottom + Sk.r - Qk)))
        };
        Kk(), window.addEventListener("resize", Kk);
        const Qk = setInterval(Kk, Sk.e);
        return () => {
          var kk;
          clearInterval(Qk), dk.disconnect(), window.removeEventListener("resize", Kk), Yk(null), null === (kk = Gk.current) || void 0 === kk || kk.call(Gk, null)
        }
      }), [kk, ek, Ck])
    }
  },
  66266: (kk, ek, Ck) => {
    Ck.d(ek, {
      d: () => wk
    });
    var Xk = Ck(7323),
      Sk = Ck(66274);
    const Tk = {
      offsetVar: "--clientGameToastsOffset",
      gapRem: .6,
      find: kk => {
        const ek = document.querySelector(Xk.o);
        return ek && (0, Xk.C)(ek, kk) ? ek : null
      },
      watch: Xk.o
    };

    function wk(kk, ek, Ck) {
      (0, Sk.c)(kk, ek, Tk, Ck && (kk => {
        Ck(null !== kk && (0, Xk.L)(kk.part, kk.rect))
      }))
    }
  }
};
Object.freeze(modules);
for (const kk in modules) Object.freeze(modules[kk]);