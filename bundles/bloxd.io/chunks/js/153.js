export const id = 153;
export const ids = [153];
export const modules = {
  42549: (kk, Rk, jk) => {
    jk.d(Rk, {
      b: () => Bk,
      c: () => qk,
      g: () => Sk,
      k: () => bk,
      n: () => lk
    });
    var rk = jk(76),
      Yk = jk(94),
      Qk = jk(4076),
      wk = jk(42097),
      Tk = jk(12708),
      ck = jk(2604),
      yk = jk(4970),
      Uk = jk(1720),
      Ak = jk(21),
      Ck = jk(460),
      Ek = jk(1397),
      Gk = jk(1963),
      Lk = jk(12717),
      Dk = (jk(42083), jk(1413));
    const bk = Object.entries(Qk.g),
      Bk = 3e4;

    function Ik() {
      return null === ck.gameBridge.untilState("players") ? ck.gameBridge.latest("players") : null
    }

    function dk(kk) {
      let Rk = arguments.length > 1 && void 0 !== arguments[1] ? arguments[1] : Ik();
      if ("all" === kk || ck.gameBridge.latest("connectedGame").replay) return bk.map((kk => {
        let [Rk] = kk;
        return Rk
      }));
      if (null === Rk) return [];
      const jk = new Set;
      for (const Qk of Rk.ids) {
        var rk, Yk;
        jk.add(null === (rk = Rk.byId[Qk]) || void 0 === rk || null === (Yk = rk.cosmetics) || void 0 === Yk ? void 0 : Yk.profileEffect)
      }
      return bk.flatMap((kk => {
        let [Rk] = kk;
        return jk.has(Rk) ? [Rk] : []
      }))
    }

    function lk(kk) {
      var Rk;
      const jk = Ik(),
        rk = dk(kk, jk).filter((kk => !(0, yk.k)((0, yk.c)(kk)))),
        Yk = null === jk ? void 0 : function(kk) {
          var Rk, jk, rk;
          return null === kk.localId ? void 0 : null !== (Rk = null === (jk = kk.byId[kk.localId]) || void 0 === jk || null === (rk = jk.cosmetics) || void 0 === rk ? void 0 : rk.profileEffect) && void 0 !== Rk ? Rk : void 0
        }(jk),
        Qk = null !== (Rk = rk.find((kk => kk === Yk))) && void 0 !== Rk ? Rk : rk[0];
      return void 0 === Qk ? void 0 : bk.findIndex((kk => {
        let [Rk] = kk;
        return Rk === Qk
      }))
    }

    function Sk() {
      const [kk, Rk] = (0, rk.useState)(null), jk = (0, rk.useRef)((() => {})), Yk = (0, Tk.k)("chat effect", (kk => {
        const rk = "all" === (0, Uk.o)("chatWarm") ? "all" : "present",
          Yk = (0, Tk.h)(Object.values(wk.b), Bk, {
            lowPriority: !0
          });
        let Qk = "drew",
          ck = null,
          Gk = !1,
          Dk = !1,
          Ik = !1,
          Sk = !1,
          qk = !1;
        const nk = () => {
            var kk;
            if (Sk) return;
            Sk = !0;
            const Rk = qk ? Qk : 0 === dk(rk).length ? "found no effect worn" : "drew in the join's waits";
            (0, Lk.D)("chat effect", Rk, performance.now() - (null !== (kk = ck) && void 0 !== kk ? kk : performance.now()))
          },
          Kk = () => {
            Ik = !1, nk()
          },
          ak = () => {
            const kk = lk(rk);
            if (void 0 !== kk) return {
              index: kk,
              why: "worn"
            };
            const Rk = function() {
              const kk = (0, Ek.p)(Ak.c.get("menuStack"));
              return kk === Ck.r.CUSTOMISATION || kk === Ck.r.COSMETIC_SHOP || kk === Ck.r.SEASON_PASS
            }() ? function() {
              const kk = bk.findIndex((kk => {
                let [Rk] = kk;
                return !(0, yk.k)((0, yk.c)(Rk)) && !(0, yk.k)((0, yk.f)(Rk))
              }));
              return -1 === kk ? void 0 : kk
            }() : void 0;
            return void 0 === Rk ? void 0 : {
              index: Rk,
              why: "menu"
            }
          },
          pk = () => {
            void 0 !== ak() ? (Ik = !0, kk.whenIdle((jk => {
              const rk = ak();
              if (void 0 === rk) return jk(), void Kk();
              const {
                index: Yk,
                why: Qk
              } = rk;
              "menu" === Qk && nk();
              const wk = bk[Yk][0],
                Tk = performance.now();
              Rk(Yk);
              const ck = (0, yk.n)((0, yk.c)(wk));
              kk.afterFrames((() => {
                Rk(null), ck(), jk(), qk = !0, Sk && (0, Lk.e)(wk, performance.now() - Tk, Qk), pk()
              }))
            }))) : Kk()
          };
        jk.current = () => {
          !Dk || Ik || kk.over() || kk.paused() || pk()
        }, kk.whenShown((() => {
          Ik = !1, Dk = !1, Rk(null), ck ??= performance.now(), Yk.then((Rk => {
            kk.over() || kk.paused() || Dk || (Gk || (Gk = !0, Qk = "decoded" === Rk ? "drew" : "drew, its pictures timed out", (0, Lk.h)(rk, dk("present"))), Dk = !0, jk.current())
          }))
        }))
      }), {
        drawsOnShow: !0,
        keepsWatching: !0
      });
      return (0, rk.useEffect)((() => ck.gameBridge.subscribe("players", (() => {
        jk.current()
      }))), []), (0, Gk.e)("appManagerUpdated|menuStack", (() => {
        jk.current()
      })), Yk && null !== kk ? (0, Dk.jsx)(qk, {
        index: kk
      }) : null
    }

    function qk(kk) {
      let {
        index: Rk
      } = kk;
      const jk = bk[Rk];
      if (void 0 === jk) return null;
      const [, rk] = jk;
      return (0, Yk.createPortal)((0, Dk.jsx)("div", {
        className: "ChatMessages ChatEffectPrewarm",
        "aria-hidden": !0,
        children: (0, Dk.jsxs)("div", {
          className: "MessageWrapper ChatMsgSelectWrapper Still",
          children: [(0, Dk.jsx)(rk, {
            className: "ChatMessageBackground",
            simple: !0
          }), (0, Dk.jsx)("div", {
            className: "TextFromServer",
            children: (0, Dk.jsx)("div", {
              className: "IndividualText",
              children: "Bloxd: gg"
            })
          })]
        })
      }), document.body)
    }
  },
  42097: (kk, Rk, jk) => {
    jk.d(Rk, {
      b: () => Kk,
      e: () => ak
    });
    var rk = jk(76);
    const Yk = jk.p + "static/media/aurora-cyan.ec10744a9576b86dd038.webp",
      Qk = jk.p + "static/media/aurora-green.0b41aab0b7e9678f0336.webp",
      wk = jk.p + "static/media/aurora-ridge.12dfd899e33ef0a49cb4.webp",
      Tk = jk.p + "static/media/aurora-violet.f36766b37636be583b9b.webp",
      ck = jk.p + "static/media/bee-comb.7ca584cc243d65315fda.webp",
      yk = jk.p + "static/media/candy-cane.6a2cb77dba454db36370.webp",
      Uk = jk.p + "static/media/halloween-bat-body.c7f8ffdc73eac142abf1.webp",
      Ak = jk.p + "static/media/halloween-bat-wing.5fad5ac68a247a29cde5.webp",
      Ck = jk.p + "static/media/halloween-bat-wing-right.e368a95cf9a625d68f64.webp",
      Ek = jk.p + "static/media/halloween-hills-far.2a9db4b21c8e60356203.webp",
      Gk = jk.p + "static/media/halloween-hills-near.443ece8fd230d5e58b49.webp",
      Lk = jk.p + "static/media/halloween-manor.1e8ae22e6cf85dde79ba.webp",
      Dk = jk.p + "static/media/halloween-manor-windows.8bf88979cc65bdb11fd8.webp",
      bk = jk.p + "static/media/halloween-tree.b09fcecbb3f005e2c89b.webp",
      Bk = jk.p + "static/media/jingle-bell.d1f586c0008cb19f7204.webp",
      Ik = jk.p + "static/media/jingle-bow.cd2ff75c6d839193e012.webp",
      dk = jk.p + "static/media/jingle-garland.1e97cfec72bb6e69b661.webp",
      lk = jk.p + "static/media/jingle-mistletoe.e2757cc6799a79cd9b66.webp",
      Sk = jk.p + "static/media/snowflakes-crystal.aab354c65c8b77c0fab3.webp";
    var qk = jk(3242),
      nk = jk(2186);
    const Kk = {
      "aurora-cyan": Yk,
      "aurora-green": Qk,
      "aurora-ridge": wk,
      "aurora-violet": Tk,
      "bee-comb": ck,
      "candy-cane": yk,
      "halloween-bat-body": Uk,
      "halloween-bat-wing": Ak,
      "halloween-bat-wing-right": Ck,
      "halloween-hills-far": Ek,
      "halloween-hills-near": Gk,
      "halloween-manor": Lk,
      "halloween-manor-windows": Dk,
      "halloween-tree": bk,
      "jingle-bell": Bk,
      "jingle-bow": Ik,
      "jingle-garland": dk,
      "jingle-mistletoe": lk,
      "snowflakes-crystal": Sk
    };

    function ak() {
      (0, rk.useEffect)((() => {
        (0, nk.f)((() => {
          for (const kk of Object.values(Kk))(0, qk.j)(kk)
        }))
      }), [])
    }
  },
  42024: (kk, Rk, jk) => {
    jk.d(Rk, {
      d: () => Ab
    });
    jk(42018);
    var rk = jk(2493),
      Yk = jk(76),
      Qk = jk(1383),
      wk = jk.n(Qk),
      Tk = jk(3414),
      ck = jk(1963),
      yk = jk(2571),
      Uk = jk(1413);

    function Ak() {
      const kk = 2e3,
        [Rk, jk] = (0, Yk.useState)(null),
        [rk, Qk] = (0, Yk.useState)(null),
        Ak = (0, Yk.useRef)(null);
      (0, ck.e)("showBottomMessage", (Rk => {
        let {
          message: jk,
          timeoutLength: rk = kk,
          type: Yk
        } = Rk;
        Qk({
          message: jk,
          type: Yk
        }), clearTimeout(Ak.current), Ak.current = setTimeout((() => {
          Qk(null)
        }), rk)
      })), (0, ck.e)("hideBottomMessage", (kk => {
        Qk((Rk => (null === Rk || void 0 === Rk ? void 0 : Rk.message) === kk ? null : Rk))
      })), (0, ck.e)("showPermanentBottomMessage", (kk => {
        jk(kk)
      })), (0, Yk.useEffect)((() => ((0, Tk.b)((() => {
        jk(null)
      })), () => {
        clearTimeout(Ak.current)
      })), []);
      const Ck = rk || Rk;
      return Ck ? (0, Uk.jsx)("div", {
        className: wk()("BottomScreenMessage", Ck.type),
        children: (0, Uk.jsx)(yk.e, {
          text: Ck.message
        })
      }) : null
    }
    var Ck = jk(39162),
      Ek = jk(29),
      Gk = jk(2604),
      Lk = jk(2034),
      Dk = jk(4316);

    function bk() {
      let kk;
      const Rk = () => {
          clearTimeout(kk), kk = setTimeout((() => {
            Gk.gameBridge.latest("connectedGame").replay || (Ek.l.EA("kickedForAfk"), Gk.gameBridge.send("leaveGame", {
              reloadPath: "/"
            }), (0, Lk.navigatePreserveSearch)("/"))
          }), 3e5)
        },
        jk = () => {
          clearTimeout(kk)
        };
      return window.addEventListener("focus", jk), window.addEventListener("blur", Rk), () => {
        window.removeEventListener("blur", Rk), window.removeEventListener("focus", jk), clearTimeout(kk)
      }
    }
    var Bk = jk(1454),
      Ik = jk(42032),
      dk = jk(21),
      lk = jk(4311),
      Sk = jk(39),
      qk = jk(1528);
    const nk = "SeenSurvivalTouchArm";

    function Kk() {
      return (0, Uk.jsx)("svg", {
        className: "TouchHand",
        viewBox: "0 0 64 64",
        "aria-hidden": !0,
        children: (0, Uk.jsx)("path", {
          d: "M24 6c3 0 5 2 5 5v17l2-1c0-3 2-5 5-5s5 2 5 5l2-1c1-2 3-3 5-3 3 0 5 2 5 5l1 0c3 0 5 2 5 5v9c0 11-8 20-19 20h-4c-7 0-12-3-16-9L8 39c-2-3-1-6 2-7 2-1 5 0 6 2l3 4V11c0-3 2-5 5-5z",
          strokeWidth: "3",
          strokeLinejoin: "round"
        })
      })
    }
    const ak = (0, Yk.memo)((function() {
      const {
        t: kk
      } = (0, qk.D)(), Rk = (0, Ik.l)(), [jk, rk] = (0, Yk.useState)((() => !Sk.k.getItem(nk))), Qk = (0, Yk.useRef)(0);
      if ((0, Yk.useEffect)((() => {
          if (!jk || Rk) return;
          Sk.k.setItem(nk, !0);
          const kk = performance.now(),
            Yk = setTimeout((() => {
              rk(!1)
            }), 9e3 - Qk.current);
          return () => {
            clearTimeout(Yk), Qk.current += performance.now() - kk
          }
        }), [jk, Rk]), !jk) return null;
      const Tk = [
        ["Stick", kk("controls:touchCardMove")],
        ["Swipe", kk("controls:touchCardLook")],
        ["Hold", kk("controls:touchCardBreak")],
        ["Jump", kk("controls:touchCardJump")]
      ];
      return (0, Uk.jsx)("div", {
        className: wk()("TouchControlsCard", {
          Covered: Rk
        }),
        children: Tk.map((kk => {
          let [Rk, jk] = kk;
          return (0, Uk.jsxs)("div", {
            className: "TouchCardTile",
            children: [(0, Uk.jsxs)("div", {
              className: wk()("TouchCardPicture", Rk),
              children: [(0, Uk.jsx)("div", {
                className: "TouchCardMark"
              }), (0, Uk.jsx)(Kk, {})]
            }), (0, Uk.jsx)("div", {
              children: jk
            })]
          }, Rk)
        }))
      })
    }));
    var pk = jk(5015),
      zk = jk(2375),
      Fk = jk(4055);

    function Hk() {
      var kk;
      const Rk = null === (kk = document.querySelector(".JoystickZone")) || void 0 === kk ? void 0 : kk.getBoundingClientRect();
      return Rk && Rk.width > 0 ? Rk : new DOMRect(0, .4 * window.innerHeight, .45 * window.innerWidth, .6 * window.innerHeight)
    }
    const Zk = (0, Yk.memo)((function() {
        const {
          t: kk
        } = (0, qk.D)(), Rk = (0, Ik.l)();
        (0, pk.c)();
        const [jk, rk] = (0, Yk.useState)((() => Sk.k.getItem(nk) ? null : "move")), Qk = (0, Yk.useRef)({
          step: jk,
          covered: Rk
        });
        Qk.current = {
          step: jk,
          covered: Rk
        };
        const Tk = null !== jk;
        (0, Yk.useEffect)((() => {
          if (Tk) return (0, Fk.i)()
        }), [Tk]), (0, Yk.useEffect)((() => {
          if (!Tk) return;
          const kk = new Map,
            Rk = new Map,
            jk = jk => {
              if (Qk.current.covered) return;
              const Yk = Hk();
              for (const yk of Array.from(jk.changedTouches)) {
                const jk = (wk = Yk, Tk = yk.clientX, ck = yk.clientY, Tk >= wk.left && Tk <= wk.right && ck >= wk.top && ck <= wk.bottom);
                Rk.set(yk.identifier, {
                  x: yk.clientX,
                  onStick: jk
                }), "break" !== Qk.current.step || jk || kk.set(yk.identifier, setTimeout((() => {
                  rk("done")
                }), 700))
              }
              var wk, Tk, ck
            },
            Yk = kk => {
              for (const jk of Array.from(kk.changedTouches)) {
                const kk = Rk.get(jk.identifier);
                void 0 === kk || Qk.current.covered || ("move" === Qk.current.step && kk.onStick ? rk("look") : "look" === Qk.current.step && !kk.onStick && Math.abs(jk.clientX - kk.x) > 30 && rk("break"))
              }
            },
            wk = jk => {
              for (const rk of Array.from(jk.changedTouches)) clearTimeout(kk.get(rk.identifier)), kk.delete(rk.identifier), Rk.delete(rk.identifier)
            };
          return document.addEventListener("touchstart", jk, {
            passive: !0
          }), document.addEventListener("touchmove", Yk, {
            passive: !0
          }), document.addEventListener("touchend", wk, {
            passive: !0
          }), document.addEventListener("touchcancel", wk, {
            passive: !0
          }), () => {
            document.removeEventListener("touchstart", jk), document.removeEventListener("touchmove", Yk), document.removeEventListener("touchend", wk), document.removeEventListener("touchcancel", wk);
            for (const Rk of kk.values()) clearTimeout(Rk)
          }
        }), [Tk]), (0, Yk.useEffect)((() => {
          Tk && !Rk && Sk.k.setItem(nk, !0)
        }), [Tk, Rk]);
        const [, ck] = (0, Yk.useState)(0);
        if ((0, Yk.useEffect)((() => {
            if ("move" !== jk) return;
            const kk = setInterval((() => {
              ck((kk => kk + 1))
            }), 500);
            return () => {
              clearInterval(kk)
            }
          }), [jk]), (0, Yk.useEffect)((() => {
            if ("done" !== jk) return;
            const kk = setTimeout((() => {
              rk(null)
            }), 2500);
            return () => {
              clearTimeout(kk)
            }
          }), [jk]), null === jk) return null;
        const yk = {
            move: kk("controls:touchCoachMove"),
            look: kk("controls:touchCoachLook"),
            break: kk("controls:touchCoachBreak"),
            done: kk("controls:touchCoachDone")
          } [jk],
          Ak = "move" === jk ? function() {
            var kk;
            const Rk = null === (kk = document.querySelector(".JoystickBase")) || void 0 === kk ? void 0 : kk.getBoundingClientRect(),
              jk = Rk && Rk.width > 0 ? Rk : Hk();
            return {
              left: jk.right + 4 * (0, zk.getRemInPx)(),
              top: jk.top + jk.height / 2
            }
          }() : null;
        return (0, Uk.jsxs)("div", {
          className: wk()("TouchControlsCoach", `Step-${jk}`, {
            Covered: Rk
          }),
          children: ["done" !== jk && (0, Uk.jsxs)("div", {
            className: "TouchCoachTarget",
            style: Ak ? {
              left: Ak.left,
              top: Ak.top
            } : void 0,
            children: ["move" !== jk && (0, Uk.jsx)("div", {
              className: "TouchCoachRipple"
            }), (0, Uk.jsx)(Kk, {})]
          }), (0, Uk.jsxs)("div", {
            className: "TouchCoachLabel",
            children: ["done" !== jk && (0, Uk.jsxs)("span", {
              className: "TouchCoachCount",
              children: [
                ["move", "look", "break"].indexOf(jk) + 1, "/3"
              ]
            }), yk]
          })]
        })
      })),
      tk = (0, Yk.memo)((function() {
        const kk = (0, lk.i)("survivalOnboarding"),
          {
            isTouchScreen: Rk
          } = (0, dk.p)(["isTouchScreen"]);
        return kk ? (0, Uk.jsxs)(Uk.Fragment, {
          children: [Rk && "coach" === kk.touch && (0, Uk.jsx)(Zk, {}), Rk && "card" === kk.touch && (0, Uk.jsx)(ak, {})]
        }) : null
      }));
    var Xk = jk(2757);

    function xk(kk) {
      let {
        goals: Rk
      } = kk;
      const {
        t: jk
      } = (0, qk.D)(), {
        steps: rk,
        current: Yk
      } = Rk, Qk = rk.filter((kk => kk.done)).length, Tk = rk[Yk];
      return (0, Uk.jsxs)("div", {
        className: wk()("StarterGoalsCard", {
          AllDone: void 0 === Tk
        }),
        children: [(0, Uk.jsxs)("div", {
          className: "StarterGoalsHeader",
          children: [(0, Uk.jsx)("span", {
            children: jk("classicGame:starterGoalsTitle")
          }), (0, Uk.jsxs)("span", {
            children: [Qk, "/", rk.length]
          })]
        }), Tk && (0, Uk.jsxs)("div", {
          className: "StarterGoalsStep",
          children: [(0, Uk.jsx)("div", {
            className: "StarterGoalsIcon",
            children: (0, Uk.jsx)(Xk.c, {
              itemName: Tk.icon,
              amount: 0
            })
          }), (0, Uk.jsxs)("div", {
            className: "StarterGoalsText",
            children: [(0, Uk.jsx)("div", {
              children: jk(Tk.textKey)
            }), (0, Uk.jsx)("div", {
              className: "StarterGoalsHint",
              children: jk(Tk.hintKey)
            })]
          })]
        }, Tk.textKey)]
      })
    }
    var Jk = jk(1842),
      Nk = jk(1867);
    const vk = (0, Yk.memo)((function() {
      return (0, pk.c)(), (0, Uk.jsx)(fk, {})
    }));
    class fk extends Yk.Component {
      constructor(kk) {
        super(kk), this.showQueue = [], this.slideDuration = 1, this.state = {
          showQueue: [],
          currState: null
        }, this.currMessage = null, this.justShowed = !1
      }
      componentDidMount() {
        this.sub = Ek.l.subscribe("TopRightHelper", (kk => {
          this.showQueue.push(kk), this.setState({
            showQueue: this.showQueue
          })
        }))
      }
      componentWillUnmount() {
        Ek.l.unsubscribe(this.sub), clearTimeout(this.slideOutTimeout), clearTimeout(this.hidingMessageTimeout)
      }
      componentDidUpdate(kk, Rk) {
        this.justShowed && (this.justShowed = !1, this.setState({
          currState: "slideIn"
        }), this.slideOutTimeout = setTimeout((() => {
          this.setState({
            currState: "slideOut"
          })
        }), 1e3 * ((this.currMessage.duration || 8) - 1)), this.hidingMessageTimeout = setTimeout((() => {
          this.showQueue.shift(), this.currMessage = null, this.setState({
            showQueue: this.showQueue,
            currState: null
          })
        }), 1e3 * (this.currMessage.duration || 8)))
      }
      render() {
        let kk, Rk, jk, rk, Yk, Qk = !0;
        if (this.state.showQueue.length > 0 && null === this.state.currState ? (this.currMessage = this.state.showQueue[0], this.justShowed = !0, kk = "slideIn") : "slideOut" === this.state.currState ? kk = "slideOut" : null === this.currMessage && (Qk = !1), this.currMessage) {
          const Qk = this.currMessage.color || "rgb(102, 102, 102)";
          Rk = {
            width: this.currMessage.width || "250px",
            height: this.currMessage.height || "70px",
            animation: "1s " + ("slideOut" === kk ? "HelperSlideKeyFrameReverse" : "HelperSlideKeyFrame")
          }, jk = {
            backgroundColor: Qk
          }, rk = {
            animation: "2s " + ("slideOut" === kk ? "CloseNotification" : "ExpandNotification")
          }, Yk = {
            fontSize: this.currMessage.fontSize || "16px",
            animation: "2s " + ("slideOut" === kk ? "textDisappear" : "textAppear")
          }
        }
        return Qk ? (0, Uk.jsxs)("div", {
          className: "TopRightHelperBox",
          style: {
            ...Rk
          },
          children: [(0, Uk.jsx)("div", {
            className: "LeftSide",
            style: jk,
            children: (0, Uk.jsx)(Nk.e, {
              name: this.currMessage.icon,
              className: `fa-${this.currMessage.iconSizeMult||3}x HelperIcon`
            })
          }), (0, Uk.jsx)("div", {
            className: "RightSide",
            style: rk,
            children: (0, Uk.jsx)("div", {
              className: "HelperText",
              style: Yk,
              children: this.currMessage.text
            })
          })]
        }) : null
      }
    }
    var ik = jk(4009),
      Vk = jk(10076),
      sk = jk(2848),
      uk = jk(12758),
      Pk = jk(6465),
      mk = jk(472),
      hk = jk(460),
      gk = jk(2765),
      ek = jk(2663);
    const Wk = -2;
    var Ok = jk(39092),
      Mk = jk(1888);
    const kR = (kk, Rk) => (null === kk || void 0 === kk ? void 0 : kk.idx) === Rk ? kk.amount : null,
      RR = (kk, Rk) => {
        let jk = kk,
          rk = !1;
        for (const Yk of Rk) null !== Yk && (rk = !0, jk > 0 && (jk -= Yk));
        return {
          displayedAmt: jk,
          shown: !rk || jk > 0
        }
      };
    const jR = kk => {
      let {
        idx: Rk
      } = kk;
      return (0, Mk.z)() ? null : (0, Uk.jsx)("div", {
        className: "HotbarItemNumber SmallTextBold",
        children: Rk < 9 ? Rk + 1 : 0
      })
    };

    function rR(kk) {
      let {
        idx: Rk,
        draggedInfo: jk,
        specialItemInfo: rk,
        craftFlyHoldbackInfo: Yk,
        ...Qk
      } = kk;
      const wk = Rk === Wk ? rk : null;
      return (0, Uk.jsx)(YR, {
        idx: Rk,
        draggedHeld: kR(jk, Rk),
        specialHeld: kR(rk, Rk),
        craftHeld: kR(Yk, Rk),
        specialName: null === wk || void 0 === wk ? void 0 : wk.name,
        specialAmount: null === wk || void 0 === wk ? void 0 : wk.amount,
        specialAttributes: null === wk || void 0 === wk ? void 0 : wk.attributes,
        ...Qk
      })
    }
    const YR = (0, Yk.memo)((function(kk) {
      var Rk, jk, rk;
      let {
        idx: Yk,
        setHovered: Qk,
        pointerDown: Tk,
        pointerUp: ck,
        draggedHeld: yk,
        specialHeld: Ak,
        craftHeld: Ck,
        specialName: Ek,
        specialAmount: Lk,
        specialAttributes: Dk,
        defaultIconB64: bk = null,
        variation: Bk,
        isSelected: Ik = !1,
        hotbarHighlighted: dk = !1,
        hoverDisabled: lk = !1,
        showNumber: Sk = !1,
        showNewDot: qk = !1
      } = kk;
      const nk = (0, ek.h)("inventory", (kk => Yk === Wk ? null : (0, Ok.j)(kk, Yk)));
      let Kk, ak, pk, zk;
      if (Yk === Wk) void 0 !== Ek && (Kk = Ek, pk = Lk, zk = Dk);
      else if (nk) {
        var Fk;
        Kk = nk.name, ak = nk.icon, pk = null !== (Fk = nk.amount) && void 0 !== Fk ? Fk : 0, zk = nk.attributes
      }
      const Hk = null === (Rk = zk) || void 0 === Rk || null === (jk = Rk.customAttributes) || void 0 === jk ? void 0 : jk.enchantmentTier,
        Zk = (0, gk.g)(zk),
        {
          displayedAmt: tk,
          shown: xk
        } = RR(pk, [yk, Ak, Ck]),
        Jk = Kk && xk,
        Nk = void 0 !== Bk && function(kk, Rk) {
          const {
            enchantable: jk,
            salvageable: rk
          } = Gk.gameBridge.latest("stationItems");
          return "Enchanting Table" === kk ? !0 === jk[Rk] : "Salvaging Table" === kk && !0 === rk[Rk]
        }(Bk, Kk);
      return (0, Uk.jsxs)("div", {
        className: wk()("InvenItem", {
          Highlighted: Jk && Nk,
          Selected: Ik,
          HotbarHighlighted: dk,
          HoverDisabled: lk
        }),
        onPointerEnter: () => {
          null === Qk || void 0 === Qk || Qk(!0)
        },
        onPointerLeave: () => {
          null === Qk || void 0 === Qk || Qk(!1)
        },
        onPointerDown: Tk,
        onPointerUp: ck,
        "data-inven-idx": Yk,
        children: [Jk && (0, Uk.jsx)(Xk.c, {
          itemName: null !== (rk = ak) && void 0 !== rk ? rk : Kk,
          amount: tk,
          enchantmentTier: Hk,
          bar: Zk
        }), Jk && qk && (0, Uk.jsx)("div", {
          className: "InvenItemNewDot"
        }), Sk && (0, Uk.jsx)(jR, {
          idx: Yk
        }), bk && !Jk && (0, Uk.jsx)("div", {
          className: "InvenItemUnfilled",
          style: {
            backgroundImage: `url(${bk})`
          }
        })]
      })
    }));
    var QR = jk(12536),
      wR = jk(42042);

    function TR(kk) {
      var Rk, jk, rk, Qk;
      let {
        slotIdx: Tk
      } = kk;
      const Ak = (0, ek.h)("hotbar", (kk => {
          var Rk;
          return null !== (Rk = kk.items[Tk]) && void 0 !== Rk ? Rk : null
        })),
        Ck = (0, ek.h)("hotbar", (kk => kk.ammo)),
        [Ek, Gk] = (0, Yk.useState)(!1),
        Lk = (0, Yk.useRef)(null),
        [Dk, bk] = (0, Yk.useState)(null),
        [Bk, Ik] = (0, Yk.useState)(null),
        dk = (0, lk.g)("maxAuraLevel"),
        Sk = (0, Pk.f)(),
        qk = (0, ik.b)(),
        nk = (0, Yk.useCallback)((() => {
          if (clearTimeout(Lk.current), Ak) {
            var kk, Rk, jk, rk;
            const Tk = Ak.displayName,
              ck = [],
              yk = Array.isArray(Tk) ? Tk : [Tk],
              Uk = {
                fontStyle: null !== (kk = Ak.attributes.customAttributes) && void 0 !== kk && kk.author ? "italic" : "normal"
              };
            for (const kk of yk) kk.str ? ck.push(kk) : ck.push({
              str: kk,
              style: Uk
            });
            if (null !== (Rk = Ak.attributes.customAttributes) && void 0 !== Rk && Rk.enchantments) {
              ck.push(" ");
              const kk = Object.entries(Ak.attributes.customAttributes.enchantments).sort(((kk, Rk) => Rk[1] - kk[1])),
                Rk = Ak.attributes.customAttributes.enchantmentData;
              for (const [jk, rk] of kk) {
                var Yk, Qk;
                const kk = null !== (Yk = null === Rk || void 0 === Rk || null === (Qk = Rk[jk]) || void 0 === Qk ? void 0 : Qk.icon) && void 0 !== Yk ? Yk : `${jk} Enchantment`;
                var wk;
                if (rk < 4)
                  for (let Rk = 0; Rk < rk; Rk++) ck.push({
                    icon: kk,
                    style: {
                      fontSize: "1.5em"
                    }
                  });
                else ck.push({
                  icon: kk,
                  style: {
                    fontSize: "1.5em"
                  }
                }), ck.push(null !== (wk = (0, mk.K)(rk)) && void 0 !== wk ? wk : rk.toString())
              }
            }
            bk(ck), Ik(null !== (jk = null === (rk = Ak.attributes.customAttributes) || void 0 === rk ? void 0 : rk.enchantmentTier) && void 0 !== jk ? jk : null)
          } else bk(null), Ik(null);
          Gk(!0), qk();
          const Tk = null === Ak || void 0 === Ak ? void 0 : Ak.attributes.customAttributes;
          void 0 === (null === Tk || void 0 === Tk ? void 0 : Tk.shotsLeft) && (Lk.current = setTimeout((() => {
            Gk(!1)
          }), 2e3))
        }), [null === Ak || void 0 === Ak ? void 0 : Ak.name, Tk, null === Ak || void 0 === Ak ? void 0 : Ak.instance, null === Ak || void 0 === Ak ? void 0 : Ak.displayName]);
      (0, Yk.useEffect)((() => (nk(), () => {
        clearTimeout(Lk.current), Gk(!1)
      })), [null === Ak || void 0 === Ak ? void 0 : Ak.name, Tk, null === Ak || void 0 === Ak ? void 0 : Ak.instance, nk]);
      const Kk = null === Ak || void 0 === Ak || null === (Rk = Ak.attributes.customAttributes) || void 0 === Rk ? void 0 : Rk.shotsLeft,
        ak = void 0 === Kk ? null : (0, Uk.jsx)("div", {
          className: "SelectedItemShotsLeft",
          children: `${Kk}|${Ak.requiresAmmo?`${Ck}x${Ak.clipSize}`:Ak.clipSize}`
        }),
        pk = (0, QR.m)();
      (0, ck.e)(wR.c, qk);
      const zk = Ak && null !== (jk = null === (rk = (0, wR.h)()) || void 0 === rk ? void 0 : rk(Ak)) && void 0 !== jk ? jk : null;
      return (0, Uk.jsx)(Uk.Fragment, {
        children: Ek && Ak && !pk.showing && !Sk ? (0, Uk.jsxs)("div", {
          className: wk()("SelectedItemName SmallTextBold", {
            NoAuraBar: 0 === dk,
            Enchanted: null !== Bk
          }),
          style: {
            "--enchantmentColour": null !== (Qk = mk.qb[Bk]) && void 0 !== Qk ? Qk : mk.qb.None,
            "--duration": Bk ? (0, mk.jb)(Bk) + "s" : void 0
          },
          children: [zk, null === zk && Bk && (0, Uk.jsxs)("div", {
            className: "SelectedItemNameGradient",
            children: [(0, Uk.jsx)(yk.e, {
              text: Dk
            }), ak]
          }), null === zk && (0, Uk.jsxs)("div", {
            className: "SelectedItemNameNormal",
            children: [(0, Uk.jsx)(yk.e, {
              text: Dk
            }), ak]
          })]
        }) : null
      })
    }
    let cR = 0;

    function yR() {
      return cR += 1, cR
    }

    function UR(kk, Rk) {
      let jk = 0;
      for (const rk of kk) "ingredient" !== rk.kind && rk.uT === Rk && (jk += rk.amount);
      return jk > 0 ? {
        idx: Rk,
        amount: jk
      } : null
    }

    function AR(kk) {
      var Rk, jk;
      let {
        anim: rk,
        onComplete: Qk
      } = kk;
      const Tk = null !== (Rk = rk.delayMs) && void 0 !== Rk ? Rk : 0,
        ck = null !== (jk = rk.durationMs) && void 0 !== jk ? jk : 350,
        [yk, Ak] = (0, Yk.useState)(rk.from),
        [Ck, Ek] = (0, Yk.useState)(0 === Tk),
        [Gk, Lk] = (0, Yk.useState)(!1),
        Dk = (0, Yk.useRef)(!1);
      return (0, Yk.useEffect)((() => {
        let kk, Rk;
        const jk = () => {
            Dk.current = !0, Ek(!0), kk = requestAnimationFrame((() => {
              Rk = requestAnimationFrame((() => {
                Ak({
                  x: rk.to.x,
                  y: rk.to.y
                }), Lk(!0)
              }))
            }))
          },
          Yk = Dk.current ? 0 : Tk;
        let wk;
        Yk > 0 ? wk = setTimeout(jk, Yk) : jk();
        const yk = setTimeout((() => {
          Qk(rk.id)
        }), Yk + ck + 50);
        return () => {
          clearTimeout(wk), cancelAnimationFrame(kk), cancelAnimationFrame(Rk), clearTimeout(yk)
        }
      }), [rk.id, rk.to.x, rk.to.y, Qk, Tk, ck]), (0, Uk.jsx)("div", {
        className: wk()("CraftItemFlyAnimation", {
          Ingredient: "ingredient" === rk.kind,
          Waiting: !Ck,
          Arrived: Gk
        }),
        style: {
          left: yk.x,
          top: yk.y,
          "--fly-duration": `${ck}ms`
        },
        children: (0, Uk.jsx)(Xk.c, {
          itemName: rk.itemName,
          amount: rk.amount
        })
      })
    }
    var CR = jk(1386),
      ER = jk(1397),
      GR = jk(776),
      LR = jk(6419),
      DR = jk(6423);
    var bR = jk(12866),
      BR = jk(4435),
      IR = jk(12842),
      dR = jk(12858),
      lR = jk(12861);
    var SR = jk(12848),
      qR = jk(1445);
    const nR = "--touch-hotbar-moved-keys-reach";

    function KR(kk) {
      var Rk, jk, rk;
      const Yk = kk.documentElement,
        Qk = Yk.classList,
        wk = null === (Rk = kk.querySelector(".HotBarContainer.Touch .TouchInventoryKeys")) || void 0 === Rk ? void 0 : Rk.closest(".BottomMiddleElements"),
        Tk = kk.querySelector(".EntireInventoryWrapper"),
        ck = null === Tk || void 0 === Tk ? void 0 : Tk.querySelector(".Inventory");
      if (!Qk.contains("TouchHotbar") || !Qk.contains("TouchHotbarKeysAbove") || !IR.l.some((kk => Qk.contains(kk))) || null === wk || void 0 === wk || !wk.classList.contains("TouchInventoryOpen") || !Tk || !ck || !1 !== (null === (jk = kk.defaultView) || void 0 === jk || null === (rk = jk.matchMedia) || void 0 === rk ? void 0 : rk.call(jk, qR.f).matches)) return void Yk.style.removeProperty(nR);
      const yk = Yk.style.getPropertyValue(nR);
      Yk.style.setProperty(nR, "0px");
      const Uk = ck.getBoundingClientRect();
      if (0 === Uk.width) return void("" === yk ? Yk.style.removeProperty(nR) : Yk.style.setProperty(nR, yk));
      const Ak = Array.from(wk.querySelectorAll(".HotBarContainer.Touch .TouchInventoryKey")),
        Ck = Ak.filter((kk => kk.hasAttribute("data-pressing"))).map((kk => {
          const Rk = kk.style.transform;
          return kk.style.transform = "none", {
            key: kk,
            own: Rk
          }
        })),
        Ek = Ak.map(SR.e).filter((kk => null !== kk));
      for (const {
          key: Gk,
          own: Lk
        }
        of Ck) Gk.style.transform = Lk;
      Yk.style.setProperty(nR, `${function(kk,Rk,jk){const rk=kk.filter((kk=>kk.left<Rk.right+IR.c&&kk.right>Rk.left-IR.c));if(0===rk.length)return 0;const Yk=Math.min(...rk.map((kk=>kk.top)));return Math.max(0,Math.ceil(jk-Yk))}(Ek,Uk,Tk.getBoundingClientRect().bottom)}px`)
    }
    var aR = jk(1612),
      pR = jk(39127),
      zR = jk(39109),
      FR = jk(4343);
    const HR = new Set(["inventory", "ironChestPasskeyInput"]);
    var ZR = jk(6630),
      oR = jk(2866);
    const tR = Object.keys({
        idx: !0,
        name: !0,
        attributes: !0,
        amount: !0
      }),
      XR = Object.keys({
        draggedInfo: !0,
        specialItemInfo: !0,
        setHovered: !0,
        pointerDown: !0,
        pointerUp: !0,
        variation: !0,
        craftFlyAnims: !0
      });
    let xR = null;

    function JR() {
      var kk, Rk;
      return null !== (kk = null === (Rk = xR) || void 0 === Rk ? void 0 : Rk.state) && void 0 !== kk ? kk : null
    }

    function NR(kk) {
      const Rk = function(kk) {
          return XR.flatMap((Rk => {
            if ("draggedInfo" !== Rk && "specialItemInfo" !== Rk) return [kk[Rk]];
            const jk = kk[Rk];
            return [jk, ...tR.map((kk => null === jk || void 0 === jk ? void 0 : jk[kk]))]
          }))
        }(kk),
        jk = null === xR || (rk = xR.key, Yk = Rk, !rk.every(((kk, Rk) => Object.is(kk, Yk[Rk]))));
      var rk, Yk;
      xR = {
        state: kk,
        key: Rk
      }, jk && Ek.l.EA("inventoryDraggedItemUpdated", kk)
    }

    function vR() {
      xR = null
    }
    const fR = (0, Yk.memo)((function() {
        const [kk, Rk] = (0, Yk.useState)(0), jk = (0, lk.i)("useFullInventory"), rk = (0, lk.g)("highlightedHotbarSlots"), {
          isTouchScreen: Qk,
          deathScreenShown: Tk
        } = (0, dk.p)(["isTouchScreen", "deathScreenShown"]), yk = (0, CR.n)(), Ak = null !== yk && "inventory" !== yk, Ck = (0, oR.b)(), Lk = function(kk, Rk, jk) {
          return kk && !Rk && !jk
        }(Tk, Ck, (0, ZR.k)()), Dk = (0, bR.f)(), bk = Qk && "above" === Dk;
        ! function(kk, Rk, jk) {
          (0, Yk.useLayoutEffect)((() => {
            const rk = document.documentElement.classList;
            return kk && (rk.add("TouchHotbar"), rk.toggle("TouchHotbarKeysAbove", "above" === Rk), rk.toggle("TouchHotbarBagOnly", "bagOnly" === Rk), rk.toggle("TouchHotbarHasBag", jk)), (0, LR.d)(), Ek.l.EA(DR.c), () => {
              rk.remove("TouchHotbar", "TouchHotbarKeysAbove", "TouchHotbarBagOnly", "TouchHotbarHasBag"), (0, LR.d)(), Ek.l.EA(DR.c)
            }
          }), [kk, Rk, jk])
        }(Qk, Dk, jk);
        const [Bk, Ik] = (0, Vk.c)("changedHotbarUsingNumkeys", !0), Sk = (0, ek.h)("hotbar", (kk => kk.selectedSlot)), qk = null !== Sk && void 0 !== Sk ? Sk : kk, nk = (0, Pk.k)(), Kk = (0, ik.b)(), ak = (0, Yk.useRef)(JR()), pk = (0, ck.h)("pointerLockUpdate", Boolean(document.pointerLockElement));
        (0, ck.e)("inventoryDraggedItemUpdated", (kk => {
          ak.current = kk, Kk()
        })), (0, Yk.useEffect)((() => {
          const kk = JR();
          kk !== ak.current && (ak.current = kk, Kk())
        }), [Kk]), (0, ek.d)("hotbarScrolled", (kk => {
          null === Sk && Fk(kk)
        })), (0, ek.d)("hotbarSlotRequested", (kk => {
          zk(kk), Ik(!1)
        })), (0, ek.d)("numberKeyPressed", (() => {
          Ik(!1)
        })), (0, ek.d)("hotbarDropRequested", (kk => {
          if (nk) return;
          const Rk = Gk.gameBridge.latest("hotbar").items[qk];
          if (Rk) {
            var jk;
            const rk = kk && null !== (jk = Rk.amount) && void 0 !== jk ? jk : 1;
            Gk.gameBridge.send("removeInventoryItem", {
              slot: qk,
              amount: rk,
              drop: !0
            })
          }
        }));
        const zk = kk => {
            Gk.gameBridge.send("selectHotbarSlot", kk), Rk(kk)
          },
          Fk = kk => {
            nk || zk((qk + kk + GR.l) % GR.l)
          };
        let Hk, Zk = null,
          tk = null,
          Xk = kk => kk => {},
          xk = kk => Rk => {
            nk || zk(kk)
          },
          Jk = kk => kk => {},
          Nk = [];
        if (Ck) {
          var vk;
          const kk = ak.current;
          if (null === kk || void 0 === kk || !kk.setHovered) return (0, Uk.jsx)("div", {
            className: wk()("HotBarContainer", {
              Touch: Qk,
              KeysAbove: bk
            }),
            children: (0, Uk.jsx)("div", {
              className: "HotBar"
            })
          });
          Zk = kk.draggedInfo, tk = kk.specialItemInfo, Xk = kk.setHovered, xk = kk.pointerDown, Jk = kk.pointerUp, Hk = kk.variation, Nk = null !== (vk = kk.craftFlyAnims) && void 0 !== vk ? vk : []
        }
        return (0, Uk.jsxs)("div", {
          className: wk()("HotBarContainer", {
            Touch: Qk,
            PopupOpen: Qk && Ak,
            KeysAbove: bk
          }),
          children: [(0, Uk.jsxs)("div", {
            className: wk()("HotBar", {
              HoverDisabled: pk
            }),
            children: [Qk && (0, Uk.jsx)(iR, {
              useFullInventory: jk,
              inventoryOpen: Ck,
              bagHidden: Lk
            }), !Qk && (0, Uk.jsxs)(Uk.Fragment, {
              children: [(0, Uk.jsx)("div", {
                className: "HotBarEndRoom"
              }), (0, Uk.jsx)("div", {
                className: "HotBarFiller"
              })]
            }), (0, Uk.jsx)("div", {
              className: "HotBarGameItemsContainer",
              children: new Array(10).fill(0).map(((kk, Rk) => (0, Uk.jsx)(rR, {
                idx: Rk,
                draggedInfo: Zk,
                specialItemInfo: tk,
                craftFlyHoldbackInfo: UR(Nk, Rk),
                setHovered: Xk(Rk),
                pointerDown: xk(Rk),
                pointerUp: Jk(Rk),
                variation: Hk,
                isSelected: Rk === qk,
                hotbarHighlighted: !0 === (null === rk || void 0 === rk ? void 0 : rk.includes(Rk)),
                hoverDisabled: pk,
                showNumber: Bk && !Qk
              }, Rk)))
            }), !Qk && (0, Uk.jsxs)(Uk.Fragment, {
              children: [(0, Uk.jsx)("div", {
                className: "HotBarFiller"
              }), (0, Uk.jsxs)("div", {
                className: wk()("HotBarBagStack", {
                  NoBag: !jk
                }),
                children: [(0, Uk.jsx)(VR, {
                  holdingItem: null !== Zk
                }), (0, Uk.jsx)("div", {
                  className: wk()("HotBarItem ButtonHotBarItem BagButtonHotBarItem", {
                    HiddenButtonHotBarItem: !jk || Lk
                  }),
                  onPointerDown: () => {
                    CR.g.toggleDialog("inventory")
                  },
                  children: (0, Uk.jsx)(PR, {})
                })]
              })]
            })]
          }), (0, Uk.jsx)(TR, {
            slotIdx: qk
          })]
        })
      })),
      iR = (0, Yk.memo)((function(kk) {
        let {
          useFullInventory: Rk,
          inventoryOpen: jk,
          bagHidden: rk
        } = kk;
        const Qk = (0, lk.g)("maxAuraLevel"),
          Tk = (0, Yk.useRef)(null),
          ck = (0, Pk.j)(),
          yk = (0, uk.c)() && !ck;
        return function(kk, Rk, jk) {
            (0, Yk.useLayoutEffect)((() => (document.documentElement.classList.toggle("TouchHotbarHasShop", Rk), Ek.l.EA(DR.c), () => {
              document.documentElement.classList.remove("TouchHotbarHasShop")
            })), [Rk]), (0, Yk.useLayoutEffect)((() => {
              const Rk = kk.current.closest(".BottomMiddleElements");
              return Rk.classList.toggle("TouchInventoryOpen", jk), () => {
                Rk.classList.remove("TouchInventoryOpen")
              }
            }), [kk, jk])
          }(Tk, yk, jk),
          function(kk, Rk, jk) {
            (0, Yk.useLayoutEffect)((() => {
              var Rk;
              const rk = null === (Rk = kk.current) || void 0 === Rk ? void 0 : Rk.closest(".BottomMiddleElements");
              if (!rk || jk) return;
              const Yk = document.querySelector(lR.h),
                Qk = document.querySelector(lR.d),
                wk = new ResizeObserver((() => {
                  Gk(!1)
                }));
              let Tk = "";
              const ck = new MutationObserver((kk => {
                  const Rk = (0, lR.l)(kk[0].target);
                  Rk !== Tk && (Tk = Rk, Gk(!1))
                })),
                yk = new MutationObserver((() => {
                  Gk(!1)
                })),
                Uk = () => {
                  wk.disconnect(), ck.disconnect(), yk.disconnect();
                  const kk = document.querySelector(lR.e);
                  kk && yk.observe(kk, {
                    childList: !0
                  });
                  const Rk = document.querySelector(".JoystickZone"),
                    jk = null === Rk || void 0 === Rk ? void 0 : Rk.querySelector(".Joystick");
                  jk && (Tk = (0, lR.l)(jk), ck.observe(jk, {
                    attributes: !0,
                    attributeFilter: ["class", "style"]
                  }));
                  for (const Yk of [Rk, document.querySelector(".BottomRightElements"), rk, rk.querySelector(".HotBarGameItemsContainer"), ...(0, IR.G)(rk), ...rk.querySelectorAll(IR.h), ...document.querySelectorAll(lR.i), kk]) Yk && wk.observe(Yk)
                };
              let Ak = null,
                Ck = !1;
              const Gk = kk => {
                  Ck ||= kk, Ak ??= requestAnimationFrame((() => {
                    Ak = null, Ck && (Ck = !1, Uk()), (0, dR.c)(document)
                  }))
                },
                Lk = new MutationObserver((() => {
                  Gk(!0)
                }));
              Lk.observe(rk, {
                childList: !0
              });
              for (const kk of (0, IR.J)(rk)) Lk.observe(kk, {
                childList: !0,
                subtree: !0
              });
              Lk.observe(Yk, {
                childList: !0,
                subtree: !0
              }), Lk.observe(Qk, {
                childList: !0
              }), (0, dR.c)(document), Uk();
              const Dk = () => {
                  Gk(!0)
                },
                bk = [(0, Ek.p)(BR.i, Dk), (0, Ek.p)(DR.c, Dk)],
                Bk = new MutationObserver((() => {
                  Gk(!1)
                }));
              return kk.current && Bk.observe(kk.current, {
                attributes: !0,
                attributeFilter: ["data-pressing"],
                subtree: !0
              }), () => {
                Bk.disconnect(), null !== Ak && cancelAnimationFrame(Ak), wk.disconnect(), ck.disconnect(), yk.disconnect(), Lk.disconnect();
                for (const kk of bk) kk()
              }
            }), [kk, Rk, jk])
          }(Tk, yk, jk),
          function(kk, Rk) {
            (0, Yk.useLayoutEffect)((() => {
              if (!Rk || !kk.current) return;
              const jk = new ResizeObserver((() => {
                Tk()
              }));
              let rk = null;
              const Yk = () => {
                const kk = document.querySelector(".EntireInventoryWrapper .Inventory");
                return kk && kk !== rk && (rk = kk, jk.observe(kk)), null !== kk
              };
              let Qk = null,
                wk = 0;
              const Tk = () => {
                Qk ??= requestAnimationFrame((() => {
                  Qk = null;
                  const kk = Yk();
                  KR(document), !kk && ++wk < 60 && Tk()
                }))
              };
              Yk(), KR(document), Tk(), jk.observe(kk.current), window.addEventListener("resize", Tk);
              const ck = [(0, Ek.p)(BR.i, Tk), (0, Ek.p)(DR.c, Tk)];
              return () => {
                jk.disconnect(), window.removeEventListener("resize", Tk);
                for (const kk of ck) kk();
                null !== Qk && cancelAnimationFrame(Qk), document.documentElement.style.removeProperty(nR)
              }
            }), [kk, Rk])
          }(Tk, jk), (0, Uk.jsxs)("div", {
            ref: Tk,
            className: wk()("TouchInventoryKeys", {
              NoAuraBar: 0 === Qk,
              InventoryOpen: jk
            }),
            children: [(0, Uk.jsx)(VR, {
              touchKey: !0
            }), (0, Uk.jsx)("div", {
              className: wk()("TouchInventoryKey BagKey", {
                Hidden: !Rk,
                HiddenByDeathScreen: rk
              }),
              ...aR.e,
              children: (0, Uk.jsx)(PR, {
                touchKey: !0
              })
            })]
          })
      })),
      VR = (0, Yk.memo)((function(kk) {
        var Rk, jk;
        let {
          touchKey: rk = !1,
          holdingItem: Yk = !1
        } = kk;
        const Qk = (0, uk.c)(),
          Tk = (0, Pk.j)(),
          ck = (0, pR.g)(),
          yk = rk && null !== (Rk = null === ck || void 0 === ck ? void 0 : ck.opens) && void 0 !== Rk ? Rk : null;
        return (0, Uk.jsx)("div", {
          className: rk ? wk()("TouchInventoryKey ShopKey", {
            Hidden: !Qk || Tk,
            ShopKeyGlow: null !== yk
          }) : wk()("HotBarItem ButtonHotBarItem", {
            HiddenButtonHotBarItem: !Qk
          }),
          ...rk ? aR.e : {},
          children: (0, Uk.jsx)(sk.c, {
            icon: (0, mk.lc)(),
            noaAction: "OpenShop",
            touchPressOn: "pointerdown",
            onClick: () => {
              Yk || (null !== yk ? Ek.l.EA(zR.m, yk) : Qk && CR.g.openPage(hk.r.SHOP))
            },
            showTouchTutorialPubSubId: "showShopTouchTutorial",
            showRedDotPubSubId: "showShopIconRedDot",
            goldDot: null !== (jk = null === ck || void 0 === ck ? void 0 : ck.goldDot) && void 0 !== jk ? jk : null,
            touchIconPosition: "topleft"
          })
        })
      }));

    function sR(kk) {
      let {
        player: Rk
      } = kk;
      return Rk.some((kk => null !== kk && mk.bd.includes(kk.name)))
    }

    function uR(kk) {
      kk.creative || Sk.k.getItem("LogInInventoryRedDotTutorialComplete") || (sR(kk) ? (Ek.l.EA("RedDotOpenInventoryIcon", !0), Ek.l.EA("TouchTutorialOpenInventoryIcon", !0)) : (Ek.l.EA("RedDotOpenInventoryIcon", !1), Ek.l.EA("TouchTutorialOpenInventoryIcon", !1)))
    }
    const PR = (0, Yk.memo)((function(kk) {
      let {
        touchKey: Rk = !1
      } = kk;
      return (0, Yk.useEffect)((() => {
        (0, Pk.c)() || uR(Gk.gameBridge.latest("inventory"))
      }), []), (0, ek.d)("inventory", (kk => {
        (0, Pk.c)() || uR(kk)
      })), (0, ck.e)("appManagerUpdated|menuStack", (kk => {
        "inventory" === (0, ER.o)(kk) && !(0, Pk.c)() && sR(Gk.gameBridge.latest("inventory")) && (Sk.k.setItem("LogInInventoryRedDotTutorialComplete", !0), Ek.l.EA("RedDotOpenInventoryIcon", !1), Ek.l.EA("TouchTutorialOpenInventoryIcon", !1))
      })), Rk ? (0, Uk.jsx)(sk.c, {
        icon: "backpack",
        noaAction: "OpenInventory",
        touchPressOn: "pointerdown",
        onClick: () => {
          CR.g.toggleDialog("inventory")
        },
        showRedDotPubSubId: "RedDotOpenInventoryIcon",
        showTouchTutorialPubSubId: "TouchTutorialOpenInventoryIcon",
        touchIconPosition: "topleft"
      }) : (0, Uk.jsx)("div", {
        className: "HotBarButton",
        onPointerDown: () => {
          CR.g.toggleDialog("inventory")
        },
        children: (0, Uk.jsx)(sk.c, {
          icon: "backpack",
          noaAction: "OpenInventory",
          onPointerDown: kk => {
            CR.g.toggleDialog("inventory"), kk.stopPropagation()
          },
          showRedDotPubSubId: "RedDotOpenInventoryIcon",
          showTouchTutorialPubSubId: "TouchTutorialOpenInventoryIcon",
          touchIconPosition: "topleft"
        })
      })
    }));
    var mR = jk(5934),
      hR = jk(1907);
    const gR = (0, hR.g)((kk => kk.PadSneakChip));

    function eR(kk) {
      const [Rk, jk, rk] = function(kk) {
        const Rk = parseInt(kk.substring(1), 16),
          jk = (Rk >> 16) / 255,
          rk = (Rk >> 8 & 255) / 255,
          Yk = (255 & Rk) / 255,
          Qk = Math.max(jk, rk, Yk),
          wk = Math.min(jk, rk, Yk),
          Tk = (Qk + wk) / 2,
          ck = Qk - wk;
        if (0 === ck) return [0, 0, Tk];
        const yk = ck / (1 - Math.abs(2 * Tk - 1));
        let Uk;
        Uk = Qk === jk ? (rk - Yk) / ck % 6 : Qk === rk ? (Yk - jk) / ck + 2 : (jk - rk) / ck + 4;
        return [(60 * Uk + 360) % 360, yk, Tk]
      }(kk), Yk = 0 === jk ? 0 : Math.min(.6, jk + .03), Qk = rk > .5 ? -1 : 1, wk = WR(rk + .09 * Qk);
      return {
        panel: kk,
        slot: OR(Rk, Yk, wk),
        slotSelected: OR(Rk, Yk, WR(wk + .2 * Qk)),
        slotUnavailable: OR(Rk, Yk, WR(rk + -.1 * Qk))
      }
    }

    function WR(kk) {
      return Math.min(1, Math.max(0, kk))
    }

    function OR(kk, Rk, jk) {
      const rk = (1 - Math.abs(2 * jk - 1)) * Rk,
        Yk = rk * (1 - Math.abs(kk / 60 % 2 - 1)),
        Qk = jk - rk / 2;
      let wk;
      return wk = kk < 60 ? [rk, Yk, 0] : kk < 120 ? [Yk, rk, 0] : kk < 180 ? [0, rk, Yk] : kk < 240 ? [0, Yk, rk] : kk < 300 ? [Yk, 0, rk] : [rk, 0, Yk], "#" + wk.map((kk => function(kk) {
        return Math.round(255 * kk).toString(16).padStart(2, "0")
      }(kk + Qk))).join("")
    }
    var MR = jk(4323),
      kj = jk(39059),
      Rj = jk(39064);

    function jj() {
      (0, Yk.useEffect)((() => function(kk) {
        let Rk = arguments.length > 1 && void 0 !== arguments[1] ? arguments[1] : Date.now,
          jk = null,
          rk = -1 / 0,
          Yk = null;
        const Qk = () => {
          Yk = null;
          const Qk = (0, kj.i)((0, Rj.b)());
          Qk !== jk && (jk = Qk, rk = Rk(), kk(Qk))
        };
        Qk();
        const wk = (0, Rj.h)((() => {
          null === Yk && (Yk = setTimeout(Qk, Math.max(0, rk + 500 - Rk())))
        }));
        return () => {
          wk(), null !== Yk && (clearTimeout(Yk), Yk = null)
        }
      }((kk => {
        Gk.gameBridge.send("setServerCookie", {
          key: MR.c,
          value: kk
        })
      }))), [])
    }
    var rj = jk(42048),
      Yj = jk.n(rj),
      Qj = jk(6978),
      wj = jk(117),
      Tj = jk(796),
      cj = jk(2194),
      yj = jk(2310),
      Uj = jk(2590),
      Aj = jk(2861),
      Cj = jk(5554),
      Ej = jk(42053),
      Gj = jk(42088),
      Lj = jk(1992);

    function Dj(kk, Rk) {
      for (let jk = 0; jk < kk.length; jk++)
        if (kk[jk].identifier === Rk) return kk[jk];
      return null
    }

    function bj(kk, Rk) {
      return null !== Dj(kk, Rk)
    }
    var Bj = jk(6913),
      Ij = jk(1627);
    const dj = ["touchstart", "touchend", "touchcancel"];
    const lj = new class {
      constructor() {
        this.saved = null, this.touchesDown = 0, this.due = !1, this.settled = !1, this.countTouches = kk => {
          this.touchesDown = kk.touches.length, this.due && 0 === this.touchesDown && this.putBack()
        }
      }
      keyboardUp() {
        if (!this.saved) {
          this.saved = {
            x: window.scrollX,
            y: window.scrollY,
            viewportTop: window.visualViewport.offsetTop,
            viewportLeft: window.visualViewport.offsetLeft
          };
          for (const kk of dj) window.addEventListener(kk, this.countTouches, {
            capture: !0,
            passive: !0
          })
        }
        this.due = !1, this.settled = !1
      }
      keyboardDown() {
        this.putBack()
      }
      keyboardSettled() {
        this.saved && (this.settled = !0, this.putBack())
      }
      putBack() {
        if (!this.saved) return;
        if (this.touchesDown > 0) return void(this.due = !0);
        this.due = !1;
        const {
          x: kk,
          y: Rk,
          viewportTop: jk,
          viewportLeft: rk
        } = this.saved, Yk = window.visualViewport;
        if (window.scrollX === kk && window.scrollY === Rk && Yk.offsetTop === jk && Yk.offsetLeft === rk || window.scrollTo(kk, Rk), this.settled) {
          this.saved = null, this.settled = !1;
          for (const kk of dj) window.removeEventListener(kk, this.countTouches, {
            capture: !0
          })
        }
      }
    };
    Bj.d.onRelease((() => {
      lj.keyboardSettled()
    }));
    var Sj = jk(12663),
      qj = jk(12654),
      nj = jk(1178);

    function Kj() {
      const {
        t: kk
      } = (0, qk.D)(), [Rk, jk] = (0, Yk.useState)(!1), [rk, Qk] = (0, Yk.useState)(0), [Tk, ck] = (0, Yk.useState)(null), yk = (0, Yk.useRef)(null), Ak = (0, Yk.useRef)(null), Ck = (0, Sj.s)(), Ek = (0, Sj.r)();
      (0, Yk.useEffect)((() => {
        if (!Rk) return;
        const kk = kk => {
          var Rk;
          kk.target instanceof Node && null !== (Rk = yk.current) && void 0 !== Rk && Rk.contains(kk.target) || jk(!1)
        };
        return document.addEventListener("pointerdown", kk, {
          capture: !0,
          passive: !0
        }), () => {
          document.removeEventListener("pointerdown", kk, {
            capture: !0
          })
        }
      }), [Rk]), (0, Yk.useEffect)((() => {
        const kk = rk - performance.now();
        if (!Rk || kk <= 0) return;
        const jk = setTimeout((() => {
          Qk(0)
        }), kk);
        return () => {
          clearTimeout(jk)
        }
      }), [Rk, rk]), (0, Yk.useLayoutEffect)((() => {
        var kk;
        const jk = Ak.current,
          rk = yk.current;
        if (!Rk || !jk || !rk) return void ck(null);
        const Yk = () => {
          const kk = rk.getBoundingClientRect(),
            Rk = window.innerWidth - 8 - kk.left;
          jk.style.maxWidth = `${Rk>=256?Rk:window.innerWidth-16}px`;
          const Yk = Math.max(8, Math.min(kk.left, window.innerWidth - 8 - jk.offsetWidth));
          ck({
            above: kk.bottom + jk.offsetHeight + 8 > window.innerHeight && kk.top > window.innerHeight - kk.bottom,
            shiftPx: Yk - kk.left
          })
        };
        Yk();
        const Qk = "undefined" === typeof ResizeObserver ? null : new ResizeObserver(Yk);
        null === Qk || void 0 === Qk || Qk.observe(null !== (kk = rk.closest(".Chat")) && void 0 !== kk ? kk : rk);
        const wk = (0, nj.p)(Yk);
        return () => {
          null === Qk || void 0 === Qk || Qk.disconnect(), wk()
        }
      }), [Rk]);
      const Gk = rk > performance.now();
      return (0, Uk.jsxs)("div", {
        ref: yk,
        className: "QuickChat",
        children: [(0, Uk.jsx)("button", {
          type: "button",
          className: wk()("QuickChatIconWrapper SmallTextLight", {
            Open: Rk
          }),
          "aria-label": kk("touchKeys:quickChat"),
          "aria-expanded": Rk,
          ...(0, Lj.h)((() => {
            jk(!Rk), Qk(qj.l.nextClaimMs())
          }), "pointerup"),
          children: (0, Uk.jsx)(Nk.e, {
            name: "comment-smile",
            className: "QuickChatIcon"
          })
        }), Rk && (0, Uk.jsx)("div", {
          ref: Ak,
          className: wk()("QuickChatMenu", {
            Above: null === Tk || void 0 === Tk ? void 0 : Tk.above
          }),
          style: {
            left: (null === Tk || void 0 === Tk ? void 0 : Tk.shiftPx) || void 0
          },
          role: "menu",
          children: Ck.map(((kk, Rk) => (0, Uk.jsx)("button", {
            type: "button",
            role: "menuitem",
            className: wk()("QuickChatPhrase SmallTextLight", {
              Waiting: Gk
            }),
            "data-replay-mask-text": void 0 !== Ek[qj.i[Rk]] || void 0,
            "aria-disabled": Gk,
            ...(0, Lj.h)((() => {
              var Rk;
              qj.l.claim(performance.now()) ? (jk(!1), null === (Rk = (0, yj.d)()) || void 0 === Rk || Rk.sendLine(kk)) : Qk(qj.l.nextClaimMs())
            }), "pointerup"),
            children: (0, Uk.jsx)("span", {
              className: "QuickChatPhraseText",
              children: kk
            })
          }, qj.i[Rk])))
        })]
      })
    }
    var aj = jk(38847),
      pj = jk(42097),
      zj = jk(4302);
    const Fj = jk(42207),
      Hj = ["enter", "t", "/"];

    function Zj() {
      var kk, Rk;
      (0, Aj.e)();
      const jk = null !== (kk = null === (Rk = (0, hR.c)()) || void 0 === Rk ? void 0 : Rk.getBoundButton("keyboardChannel")) && void 0 !== kk ? kk : null;
      return jk ? (0, Uk.jsx)(Uj.e, {
        className: "ChatInputChannelGlyph",
        glyph: jk
      }) : null
    }

    function oj() {
      const {
        t: kk
      } = (0, qk.D)(), {
        isTouchScreen: Rk,
        isChatFoldedByPostMatch: jk
      } = (0, dk.p)(["isTouchScreen", "isChatFoldedByPostMatch"]), rk = (0, oR.b)(), Qk = Rk && rk, Tk = (0, Mk.z)(), [Ak, Ck] = (0, Yk.useState)(!1), Ek = (0, Yk.useRef)(Ak), Lk = (0, Yk.useRef)(null), {
        messages: bk,
        reportedPlayers: Bk,
        channel: Ik
      } = (0, Cj.n)(), lk = (0, Yk.useRef)(0), Sk = (0, Yk.useRef)(""), nk = (0, Yk.useRef)(null);
      var Kk;
      Kk = nk, (0, Yk.useEffect)((() => {
        if (!(0, wj.isIOS)()) return;
        const kk = Kk.current;
        let Rk = null;
        const jk = jk => {
            const rk = jk.changedTouches[0];
            Rk = "none" === getComputedStyle(kk).pointerEvents ? {
              id: rk.identifier,
              y: rk.clientY
            } : null
          },
          rk = jk => {
            const rk = Rk,
              Yk = rk && Dj(jk.changedTouches, rk.id);
            Yk && (jk.preventDefault(), kk.scrollBy({
              top: rk.y - Yk.clientY,
              behavior: "instant"
            }), rk.y = Yk.clientY)
          };
        return kk.addEventListener("touchstart", jk, {
          passive: !0
        }), kk.addEventListener("touchmove", rk, {
          passive: !1
        }), () => {
          kk.removeEventListener("touchstart", jk), kk.removeEventListener("touchmove", rk)
        }
      }), [Kk]);
      const [ak, pk] = (0, Yk.useState)(!1), [Fk, Hk] = (0, Yk.useState)(!1), Zk = (0, Yk.useRef)(ak), tk = (0, Yk.useRef)(null), Xk = (0, Yk.useRef)(!1), xk = (0, Yk.useRef)(null), Jk = (0, Yk.useRef)(null), vk = (0, Yk.useRef)(null), fk = (0, Yk.useRef)(uk);
      fk.current = uk;
      const ik = (0, Dk.i)();

      function Vk() {
        Ek.current = !1, Ck(!1), Jk.current.blur()
      }

      function sk(kk) {
        Zk.current = kk, pk(kk)
      }

      function uk() {
        const kk = Jk.current.value;
        Jk.current.value = "", Pk(kk)
      }

      function Pk(kk) {
        (0, Cj.k)(kk), (0, aj.h)(), lk.current = 0, sk(!1)
      }

      function hk(kk, Rk) {
        0 === lk.current && (Sk.current = Jk.current.value);
        const jk = (0, Cj.i)(lk.current + kk, Rk);
        lk.current = jk.stepsBack, Jk.current.value = 0 === jk.stepsBack ? Sk.current : jk.text, setTimeout((() => {
          Jk.current && Jk.current.setSelectionRange(-1, -1)
        }), 0)
      }

      function gk() {
        let kk = arguments.length > 0 && void 0 !== arguments[0] && arguments[0];
        nk.current && (!kk && Zk.current || (nk.current.scrollTop = 1e5))
      }
      return (0, Qj.d)(!0, Ak, "ChatComponent", !0), (0, Yk.useEffect)((() => ((0, aj.o)(Ak), () => {
          (0, aj.o)(!1)
        })), [Ak]), (0, pj.e)(), (0, ck.e)("appManagerUpdated|menuStack", (() => {
          (0, cj.z)() && Ck(!1)
        })), (0, Yk.useEffect)((() => {
          Jk.current.addEventListener("blur", (kk => {
            if (null === Jk.current) return;
            Array.from(document.querySelectorAll(":hover")).some((kk => kk.classList.contains("ChatInputChannel") || kk.classList.contains("ChatMsgSelectWrapper"))) || ((0, wj.isMobile)() && Ek.current && "" !== Jk.current.value && fk.current(), Ck(!1))
          }));
          const kk = kk => {
            Lk.current.contains(kk.target) || (0, yj.k)(kk.target) || Ck(!1)
          };
          document.addEventListener("touchstart", kk, {
            capture: !0
          });
          const Rk = kk => {
            (0, Gj.i)(kk.target) && (Ek.current = !1, Ck(!1))
          };
          document.addEventListener("mousedown", Rk, {
            capture: !0
          });
          const jk = () => {
              clearTimeout(tk.current), sk(!0)
            },
            rk = () => {
              clearTimeout(tk.current), tk.current = setTimeout((() => {
                sk(!1), gk()
              }), 4e3)
            },
            Yk = () => {
              document.pointerLockElement ? (Ck(!1), Hk(!0), Xk.current = !1, sk(!1), gk()) : Hk(!1)
            };
          nk.current.addEventListener("pointermove", (kk => {
            "touch" === kk.pointerType || Xk.current || document.pointerLockElement || (Xk.current = !0, clearTimeout(tk.current))
          })), nk.current.addEventListener("pointerleave", (kk => {
            "touch" !== kk.pointerType && (Xk.current = !1, Zk.current && rk())
          })), nk.current.addEventListener("pointerdown", (kk => {
            "touch" === kk.pointerType || document.pointerLockElement || (Xk.current = !0, jk())
          })), nk.current.addEventListener("wheel", (kk => {
            document.pointerLockElement || kk.deltaY >= 0 && Math.abs(nk.current.scrollTop) < 1 || (jk(), Xk.current || (tk.current = setTimeout((() => {
              sk(!1)
            }), 4e3)))
          }), {
            passive: !0
          }), nk.current.addEventListener("touchstart", jk), nk.current.addEventListener("touchend", rk), nk.current.addEventListener("touchcancel", rk), document.addEventListener("pointerlockchange", Yk);
          const Qk = kk => {
            if (ik.shown && (Ek.current || ! function(kk) {
                if ((0, zk.isTypingInInput)()) return !0;
                const Rk = document.activeElement;
                return (Rk instanceof HTMLButtonElement || "button" === (null === Rk || void 0 === Rk ? void 0 : Rk.getAttribute("role"))) && ["Enter", " "].includes(kk.key)
              }(kk)) && !(0, zj.k)(CR.g.stack()) && !Gk.gameBridge.latest("connectedGame").replay)
              if (Ek.current || !(0, cj.z)()) {
                if (Ek.current) {
                  if ("ArrowUp" === kk.code || "ArrowDown" === kk.code) return hk("ArrowUp" === kk.code ? 1 : -1, !1), void kk.stopPropagation();
                  if ("Tab" === kk.code) return Cj.e.selectNextChannel(), kk.stopPropagation(), void kk.preventDefault();
                  if (kk.ctrlKey && tj.includes(Fj[kk.keyCode])) return kk.preventDefault(), void kk.stopPropagation()
                }
                if ([...Hj, "esc"].includes(Yj()(kk)))
                  if ("esc" !== Yj()(kk)) {
                    if (!Ek.current || "/" !== Yj()(kk)) {
                      if ("t" === Yj()(kk)) {
                        if (Ek.current) return void kk.stopPropagation();
                        kk.preventDefault()
                      }
                      Ek.current && "" !== Jk.current.value && fk.current(), kk.repeat || (Ek.current || "/" === Yj()(kk) && (Jk.current.value = "/", kk.preventDefault()), Ck(!Ek.current))
                    }
                  } else Ek.current && (Ck(!1), kk.stopPropagation());
                else Ek.current && kk.stopPropagation()
              } else Hj.includes(Yj()(kk)) && !(0, cj.O)() && (kk.preventDefault(), kk.stopPropagation(), (0, cj.i)(kk))
          };
          document.addEventListener("keydown", Qk, {
            capture: !0
          });
          const wk = nk.current;
          let Tk = !1;
          const ck = new ResizeObserver((() => {
              Tk && (Tk = !1, gk())
            })),
            yk = () => {
              Tk = !0, ck.unobserve(wk), ck.observe(wk)
            };
          xk.current = yk;
          const Uk = new MutationObserver(yk);
          return Uk.observe(wk, {
            childList: !0,
            subtree: !0
          }), () => {
            document.removeEventListener("keydown", Qk, {
              capture: !0
            }), document.removeEventListener("touchstart", kk, {
              capture: !0
            }), document.removeEventListener("mousedown", Rk, {
              capture: !0
            }), document.removeEventListener("pointerlockchange", Yk), xk.current = null, Uk.disconnect(), ck.disconnect(), clearTimeout(tk.current)
          }
        }), []), (0, yj.n)(Jk, {
          open: () => {
            Ck(!0)
          },
          close: () => {
            Vk()
          },
          submit: () => {
            "" !== Jk.current.value && uk(), Vk()
          },
          stepHistory: () => {
            hk(1, !0)
          },
          sendLine: kk => {
            Pk(kk), Vk()
          },
          selectNextChannel: () => {
            Cj.e.selectNextChannel()
          }
        }), (0, Yk.useEffect)((() => {
          var kk;
          (Ek.current = Ak, Jk.current) && (Ak ? (lk.current = 0, Jk.current.focus()) : (Jk.current.blur(), null === (kk = xk.current) || void 0 === kk || kk.call(xk)))
        }), [Ak]),
        function(kk, Rk) {
          (0, Yk.useLayoutEffect)((() => {
            if (!Rk) return;
            Bj.d.hold(), lj.keyboardUp();
            const jk = kk.current.closest(".InGameHeaderAndChat"),
              rk = (0, Ij.c)((kk => {
                let {
                  top: Rk,
                  height: rk
                } = kk;
                jk.style.setProperty("--keyboard-top", `${Rk+rk}px`)
              }));
            return () => {
              rk(), jk.style.removeProperty("--keyboard-top"), Bj.d.release(), lj.keyboardDown()
            }
          }), [kk, Rk])
        }(Lk, Ak && Rk), (0, Uk.jsx)(Uk.Fragment, {
          children: (0, Uk.jsxs)("div", {
            ref: Lk,
            className: wk()("Chat", {
              Chatting: Ak,
              UnderTouchInventory: Qk
            }),
            "data-camera-keeper": Ak ? "" : void 0,
            children: [(0, Uk.jsx)("div", {
              ref: nk,
              className: wk()("ChatMessages", {
                HideScrollbar: !ak && !Ak,
                NoScrolling: !(0, wj.isMobile)() && Fk
              }),
              children: (0, Uk.jsx)(Ej.d, {
                messages: bk,
                reportedPlayers: Bk
              })
            }), (Rk || jk) && !Ak && !Qk && (0, Uk.jsxs)("div", {
              className: "ChatIcons",
              children: [(0, Uk.jsx)("button", {
                type: "button",
                className: "ChatIconWrapper SmallTextLight",
                "aria-label": kk("general:chat"),
                ...(0, Lj.h)((() => {
                  Ck(!0), vk.current.style.display = "flex", (0, wj.isIOS)() && Jk.current.focus()
                }), "pointerup"),
                children: (0, Uk.jsx)(Nk.e, {
                  name: "comment-dots",
                  className: "ChatIcon"
                })
              }), Rk && (0, Uk.jsx)(Kj, {})]
            }), (0, Uk.jsxs)("div", {
              ref: vk,
              className: "ChatInputWrapper",
              style: {
                display: "" + (Ak ? "flex" : "none")
              },
              children: [Ik && (0, Uk.jsx)("button", {
                type: "button",
                className: "ChatInputChannel",
                style: {
                  backgroundColor: Ik.elementBgColor
                },
                onClick: kk => {
                  Cj.e.selectNextChannel(), Jk.current.focus()
                },
                children: (0, Uk.jsx)("span", {
                  className: "SmallTextBold",
                  children: (0, Uk.jsx)(yk.e, {
                    text: Ik.elementContent
                  })
                })
              }), Ik && Tk && (0, Uk.jsx)(Zj, {}), (0, Uk.jsx)("input", {
                className: "ChatInput",
                maxLength: mk.ed,
                ref: Jk,
                spellCheck: "false",
                autoComplete: "off",
                autoCorrect: "off",
                "aria-label": kk("general:chat"),
                placeholder: Ik ? `${Ik.channelName} Chat${"touchOnly"===(0,Tj.b)()||Tk?"":" [Tab]"}` : ""
              })]
            })]
          })
        })
    }
    const tj = ["W", "S", "D", "N", "T", "<tab>", "0", "1", "2", "3", "4", "5", "6", "7", "8", "9", "<page-up>", "<page-down>", "B", "O", "H", "J", "F", "G", "J", "M", "<enter>", "L", "K", "E", "P", "R", "O", "U"];
    var Xj = jk(4281),
      xj = jk(4290),
      Jj = jk(42216),
      Nj = jk(7683);
    const vj = "AtFloatingSpot",
      fj = "--floating-stick-size";

    function ij(kk, Rk, jk, rk) {
      kk.style.display = "";
      const Yk = kk.offsetWidth,
        Qk = kk.offsetHeight,
        wk = Math.min(Math.max((Rk.left + Rk.right) / 2 - Yk / 2, 8), window.innerWidth - 8 - Yk);
      let Tk = Rk.top - jk - Qk;
      const ck = [...rk].sort(((kk, Rk) => Rk.top - kk.top));
      for (const yk of ck) wk < yk.right && wk + Yk > yk.left && Tk < yk.bottom && Tk + Qk > yk.top && (Tk = yk.top - 8 - Qk);
      return Tk < 8 ? (kk.style.display = "none", null) : (kk.style.transform = `translate(${wk-Rk.left}px, ${Tk-Rk.top}px)`, {
        left: wk,
        top: Tk,
        right: wk + Yk,
        bottom: Tk + Qk
      })
    }

    function Vj(kk) {
      const Rk = [];
      for (const jk of document.querySelectorAll(kk)) {
        const kk = jk.getBoundingClientRect();
        kk.width > 0 && "visible" === getComputedStyle(jk).visibility && Rk.push(kk)
      }
      return Rk
    }

    function sj(kk, Rk) {
      return kk.clientX >= Rk.left - 8 && kk.clientX <= Rk.right + 8 && kk.clientY >= Rk.top - 8 && kk.clientY <= Rk.bottom + 8
    }
    var uj = jk(12790);
    const Pj = 1e3;
    class mj {
      constructor(kk) {
        this.deps = kk, this.phase = "idle", this.armTimer = null, this.suspended = !1
      }
      get locked() {
        return "locked" === this.phase
      }
      get offered() {
        return "armed" === this.phase || "ready" === this.phase
      }
      target(kk) {
        kk && "armed" === this.phase ? this.setPhase("ready") : kk || "ready" !== this.phase || this.setPhase("armed")
      }
      lift() {
        return "ready" !== this.phase ? (this.cancel(), !1) : (this.setPhase("locked"), !0)
      }
      cancel() {
        "idle" !== this.phase && this.setPhase("idle")
      }
      suspend() {
        this.suspendArming(), this.cancel()
      }
      suspendArming() {
        this.suspended = !0, "locked" !== this.phase && this.cancel()
      }
      startTouch() {
        this.suspended = !1, this.cancel()
      }
      hold(kk, Rk) {
        this.suspended || (this.offered ? Rk || this.setPhase("idle") : kk && "idle" === this.phase ? (this.setPhase("charging"), this.armTimer = setTimeout((() => {
          this.armTimer = null, this.onArm(), this.setPhase("armed")
        }), Pj)) : kk || "charging" !== this.phase || this.setPhase("idle"))
      }
      onArm() {}
      setPhase(kk) {
        null !== this.armTimer && (clearTimeout(this.armTimer), this.armTimer = null);
        const Rk = this.phase;
        this.phase = kk, this.deps.onPhase(kk, Rk)
      }
    }
    const hj = 25 * Math.PI / 180,
      gj = 45 * Math.PI / 180;
    class ej extends mj {
      constructor() {
        super(...arguments), this.speed = 0, this.armedSpeed = 0
      }
      get lockedSpeed() {
        return this.armedSpeed
      }
      move(kk, Rk, jk) {
        this.speed = jk;
        const rk = Math.hypot(kk, Rk),
          Yk = rk > 0 ? Math.acos(Math.min(1, -Rk / rk)) : Math.PI;
        this.hold(rk >= .8 && Yk <= hj, rk >= .5 && Yk <= gj)
      }
      onArm() {
        this.armedSpeed = this.speed
      }
    }
    var Wj = jk(4362);

    function Oj(kk) {
      return kk.animate([{
        strokeDashoffset: 1
      }, {
        strokeDashoffset: 0
      }], {
        delay: 400,
        duration: 600,
        fill: "forwards"
      })
    }
    const Mj = (0, Yk.forwardRef)((function(kk, Rk) {
      let {
        className: jk
      } = kk;
      const rk = "round" === (0, Wj.ib)().hudShape;
      return (0, Uk.jsx)("svg", {
        className: jk,
        viewBox: "0 0 100 100",
        preserveAspectRatio: "none",
        children: (0, Uk.jsx)("rect", {
          ref: Rk,
          x: "2",
          y: "2",
          width: "96",
          height: "96",
          rx: rk ? 48 : 0,
          pathLength: 1
        })
      })
    }));
    var kr = jk(1650);

    function Rr(kk, Rk) {
      const jk = (0, Yk.useRef)(Rk);
      jk.current = Rk;
      const rk = (0, Yk.useRef)(kk);
      rk.current = kk, (0, Yk.useEffect)((() => {
        if (!kk) return;
        const Rk = kk => {
            jk.current(kk)
          },
          rk = () => {
            "hidden" === document.visibilityState && Rk({
              cause: "hidden"
            })
          },
          Yk = () => {
            Rk({
              cause: "blur"
            })
          };
        let Qk = window.innerWidth;
        const wk = () => {
            const kk = window.innerWidth !== Qk;
            Qk = window.innerWidth, Rk({
              cause: "resize",
              widthChanged: kk
            })
          },
          Tk = (0, kr.p)((kk => {
            let {
              keepsMovement: jk
            } = kk;
            Rk({
              cause: "unlock",
              keepsMovement: jk
            })
          }));
        return document.addEventListener("visibilitychange", rk), window.addEventListener("blur", Yk), window.addEventListener("resize", wk), () => {
          Tk(), document.removeEventListener("visibilitychange", rk), window.removeEventListener("blur", Yk), window.removeEventListener("resize", wk)
        }
      }), [kk]), (0, ek.d)("localPlayerAliveSet", (() => {
        rk.current && jk.current({
          cause: "aliveSet"
        })
      }))
    }

    function jr(kk, Rk) {
      const jk = (0, Yk.useRef)(null),
        rk = (0, Yk.useRef)(Rk);
      return rk.current = Rk, (0, Yk.useEffect)((() => {
        if (!kk) return;
        const {
          create: Rk,
          elementRef: Yk,
          ringRef: Qk,
          classPrefix: wk
        } = rk.current, Tk = {
          charging: `${wk}Charging`,
          armed: `${wk}Armed`,
          ready: `${wk}Ready`,
          locked: `${wk}Locked`
        };
        let ck = null;
        const yk = Rk({
          onPhase: (kk, Rk) => {
            const jk = Yk.current;
            if (null !== jk) {
              for (const [Rk, rk] of Object.entries(Tk)) jk.classList.toggle(rk, Rk === kk);
              if ("charging" === kk) ck = Oj(Qk.current);
              else if ("idle" === kk) {
                var wk;
                null === (wk = ck) || void 0 === wk || wk.cancel(), ck = null
              }
              var yk, Uk;
              if ("armed" === kk && "charging" === Rk && rk.current.onArmed(), "ready" === kk && uj.d.play("lockReady"), "locked" === kk) uj.d.play("lockLocked"), null === (yk = (Uk = rk.current).onLocked) || void 0 === yk || yk.call(Uk);
              "locked" === Rk && rk.current.onUnlocked()
            }
          }
        });
        return jk.current = yk, () => {
          yk.cancel(), jk.current = null
        }
      }), [kk]), Rr(kk, (kk => {
        const Rk = jk.current;
        if (null === Rk) return;
        const {
          keptBehindMovementPanels: Yk,
          resizeEnds: Qk
        } = rk.current;
        "unlock" === kk.cause && kk.keepsMovement && Yk || "resize" === kk.cause && !(Qk && kk.widthChanged) ? Rk.suspendArming() : Rk.suspend()
      })), jk
    }
    const rr = "data-joystick-tap";

    function Yr(kk) {
      var Rk, jk;
      const rk = null === (Rk = (jk = kk).closest) || void 0 === Rk ? void 0 : Rk.call(jk, `[${rr}]`);
      return rk instanceof HTMLElement ? rk : null
    }
    class Qr {
      constructor() {
        this.tap = null
      }
      get touchId() {
        var kk, Rk;
        return null !== (kk = null === (Rk = this.tap) || void 0 === Rk ? void 0 : Rk.id) && void 0 !== kk ? kk : null
      }
      land(kk, Rk) {
        null === this.tap && (this.tap = {
          key: kk,
          id: Rk.identifier,
          x: Rk.clientX,
          y: Rk.clientY
        }, (0, aR.h)(kk, !0))
      }
      slidFrom(kk) {
        const Rk = this.tap,
          jk = Rk ? kk.find((kk => kk.identifier === Rk.id)) : void 0;
        return !jk || Math.hypot(jk.clientX - Rk.x, jk.clientY - Rk.y) <= 12 ? null : (this.end(!1), {
          identifier: Rk.id,
          clientX: Rk.x,
          clientY: Rk.y
        })
      }
      end(kk) {
        const Rk = this.tap;
        Rk && (this.tap = null, (0, aR.h)(Rk.key, !1), kk && Rk.key.click())
      }
    }
    var wr = jk(4431);

    function Tr(kk, Rk, jk) {
      const rk = function(kk, Rk, jk) {
        const rk = jk.map((jk => ({
            left: Math.max(0, jk.left),
            top: Math.max(0, jk.top),
            right: Math.min(kk, jk.right),
            bottom: Math.min(Rk, jk.bottom)
          }))).filter((kk => kk.right > kk.left && kk.bottom > kk.top)),
          Yk = [...new Set([0, Rk, ...rk.flatMap((kk => [kk.top, kk.bottom]))])].sort(((kk, Rk) => kk - Rk)),
          Qk = [];
        for (let wk = 0; wk < Yk.length - 1; wk++) {
          const Rk = Yk[wk],
            jk = Yk[wk + 1],
            Tk = rk.filter((kk => kk.top <= Rk && kk.bottom >= jk)).map((kk => [kk.left, kk.right])).sort(((kk, Rk) => kk[0] - Rk[0]));
          let ck = 0;
          for (const [kk, rk] of Tk) kk > ck && Qk.push({
            left: ck,
            top: Rk,
            right: kk,
            bottom: jk
          }), ck = Math.max(ck, rk);
          ck < kk && Qk.push({
            left: ck,
            top: Rk,
            right: kk,
            bottom: jk
          })
        }
        return Qk
      }(kk, Rk, jk);
      if (0 === rk.length) return 'path("M0 0Z")';
      if (1 === rk.length && 0 === rk[0].left && 0 === rk[0].top && rk[0].right === kk && rk[0].bottom === Rk) return "";
      const Yk = kk => Math.round(10 * kk) / 10;
      return `path("${rk.map((kk=>`M${Yk(kk.left)} ${Yk(kk.top)}H${Yk(kk.right)}V${Yk(kk.bottom)}H${Yk(kk.left)}Z`)).join("")}")`
    }

    function cr(kk, Rk, jk) {
      let rk = arguments.length > 3 && void 0 !== arguments[3] ? arguments[3] : 16;
      const Yk = [],
        Qk = 2 * jk / rk;
      for (let wk = 0; wk < rk; wk++) {
        const rk = Rk - jk + wk * Qk,
          Tk = rk + Qk,
          ck = Math.min(Math.max(Rk, rk), Tk) - Rk,
          yk = Math.sqrt(Math.max(0, jk * jk - ck * ck));
        Yk.push({
          left: kk - yk,
          top: rk,
          right: kk + yk,
          bottom: Tk
        })
      }
      return Yk
    }
    var yr = jk(12815);

    function Ur(kk) {
      const Rk = kk.getBoundingClientRect(),
        jk = {
          left: Rk.left,
          top: Rk.top,
          right: Rk.right,
          bottom: Rk.bottom
        },
        rk = (0, Jj.e)(kk);
      if (rk.whole) return [jk];
      const Yk = function(kk) {
          const Rk = kk.right - kk.left,
            jk = kk.bottom - kk.top,
            rk = Math.min(Rk, jk) / 2,
            Yk = (kk.left + kk.right) / 2,
            Qk = (kk.top + kk.bottom) / 2;
          return Rk >= jk ? [{
            left: kk.left + rk,
            top: kk.top,
            right: kk.right - rk,
            bottom: kk.bottom
          }, ...cr(kk.left + rk, Qk, rk), ...cr(kk.right - rk, Qk, rk)] : [{
            left: kk.left,
            top: kk.top + rk,
            right: kk.right,
            bottom: kk.bottom - rk
          }, ...cr(Yk, kk.top + rk, rk), ...cr(Yk, kk.bottom - rk, rk)]
        }(jk),
        Qk = rk.keyBox;
      if (Qk) {
        const kk = (jk.left + jk.right) / 2,
          Rk = (jk.top + jk.bottom) / 2;
        Yk.push({
          left: kk - Qk.width / 2,
          top: Rk - Qk.height / 2,
          right: kk + Qk.width / 2,
          bottom: Rk + Qk.height / 2
        })
      }
      return Yk
    }

    function Ar(kk) {
      const Rk = kk.getBoundingClientRect();
      return 0 === Rk.width && 0 === Rk.height || "visible" !== getComputedStyle(kk).visibility ? [] : [(0, yr.w)(Rk, 44)]
    }

    function Cr(kk, Rk) {
      (0, Yk.useEffect)((() => {
        const jk = kk.current;
        if (!Rk || !jk) return;
        const rk = () => {
          const kk = Array.from(document.querySelectorAll(".TouchComponentsButtons .TouchKeyHit, .TouchInteractHit")),
            Rk = kk.find((kk => kk.classList.contains("TouchInteractHit")));
          Rk !== Yk && (Yk && Qk.unobserve(Yk), Yk = Rk, Rk && Qk.observe(Rk));
          const rk = Array.from(document.querySelectorAll(BR.e)),
            wk = [...kk.flatMap((kk => Ur(kk))), ...rk.flatMap(Ar)],
            Tk = function(kk, Rk) {
              const jk = Rk.map((Rk => ({
                left: Rk.left - kk.left,
                top: Rk.top - kk.top,
                right: Rk.right - kk.left,
                bottom: Rk.bottom - kk.top
              })));
              return Tr(Math.ceil(kk.width), Math.ceil(kk.height), jk)
            }(jk.getBoundingClientRect(), wk);
          jk.style.clipPath !== Tk && (jk.style.clipPath = Tk)
        };
        let Yk;
        const Qk = new ResizeObserver((() => {
          rk()
        }));
        rk(), Qk.observe(jk);
        const wk = jk.closest(".InGameUi"),
          Tk = new MutationObserver(rk);
        wk && Tk.observe(wk, {
          attributes: !0,
          attributeFilter: ["class", Gj.h]
        });
        const ck = [(0, Ek.p)(DR.c, rk), (0, Ek.p)(BR.y, rk), (0, Ek.p)(BR.i, rk)];
        return () => {
          Qk.disconnect(), Tk.disconnect();
          for (const kk of ck) kk();
          jk.style.clipPath = ""
        }
      }), [kk, Rk])
    }
    var Er = jk(6905);

    function Gr(kk) {
      let {
        onMove: Rk,
        mode: jk,
        speedCurve: rk,
        autorun: Qk = !1,
        keys: wk
      } = kk;
      const Tk = (0, Yk.useRef)(null),
        ck = (0, Yk.useRef)(null),
        yk = (0, Yk.useRef)(null),
        Ak = (0, Yk.useRef)(null),
        Ck = (0, Yk.useRef)(null),
        Lk = (0, Yk.useRef)(null),
        Dk = (0, Yk.useRef)(new Qr).current,
        bk = (0, Yk.useRef)(null),
        Bk = (0, Yk.useRef)(null),
        Ik = (0, Yk.useRef)(null),
        lk = (0, Yk.useRef)(!1),
        Sk = (0, Yk.useRef)({
          clientX: 0,
          clientY: 0
        }),
        {
          t: nk
        } = (0, qk.D)(),
        Kk = (0, Er.q)(jk),
        ak = (0, dk.p)(["notchSize"]).notchSize,
        pk = ak.left,
        zk = (0, Yk.useRef)(16),
        Fk = (0, wr.c)(),
        [Hk, Zk, tk] = "pinned" === jk ? (0, Wj.n)("joystick") : (0, Wj.E)(Fk.hudElements, "joystick"),
        Xk = "pinned" === jk ? null : Fk.hudSafe,
        xk = Math.max(Er.m, Er.o * tk);
      Cr(ck, "pinned" !== jk);
      const Jk = function(kk, Rk, jk, rk, Qk) {
        const wk = (0, Yk.useRef)(null),
          Tk = () => {
            clearInterval(wk.current), wk.current = null
          },
          ck = jr(kk, {
            create: kk => new ej(kk),
            elementRef: Rk,
            ringRef: jk,
            classPrefix: "Autorun",
            keptBehindMovementPanels: !0,
            resizeEnds: !0,
            onArmed: Qk,
            onLocked: () => {
              wk.current = setInterval((() => {
                Gk.gameBridge.lookup("dropAhead", null) && (uj.d.play("autorunLedgeStop"), ck.current.cancel())
              }), 100)
            },
            onUnlocked: () => {
              Tk(), rk()
            }
          });
        return (0, Yk.useEffect)((() => Tk), []), ck
      }(Qk, yk, bk, (() => {
        hk(), mk()
      }), (() => {
        vk(), null === Ik.current && Jk.current.suspend()
      }));

      function vk() {
        const kk = yk.current.getBoundingClientRect();
        Ik.current = ij(Bk.current, kk, 80, Vj(`.TouchInventoryKey, .TouchSprintKey, ${BR.e}`)), lk.current = null !== Ik.current && sj(Sk.current, Ik.current)
      }

      function fk() {
        const {
          innerWidth: kk,
          innerHeight: Rk
        } = window, jk = (0, BR.N)(Xk, kk, Rk, (0, BR.T)(ak, kk, Rk), zk.current);
        return {
          left: jk[3],
          bottom: jk[2]
        }
      }

      function ik() {
        const {
          innerWidth: kk,
          innerHeight: Rk
        } = window, jk = fk(), rk = pk * kk / 100 + jk.left, Yk = Tk.current.offsetHeight || Rk, Qk = ((0, qR.g)(kk, Rk) ? Er.h : Er.f) + jk.bottom;
        return {
          x: Math.min(kk - xk, Math.max(xk, rk + Er.i + Hk * kk)),
          y: Math.min(Yk - xk, Math.max(xk, Yk - Qk + Zk * Yk))
        }
      }

      function Vk(kk) {
        yk.current.style.transform = `translate(${kk.x-xk}px, ${kk.y-xk}px)`
      }

      function sk(kk) {
        const Rk = yk.current;
        Rk.classList.add("Resting"), Rk.classList.remove("AutorunHome"), Rk.classList.toggle("Returning", kk), Rk.style.display = "fixed_hidden" === jk ? "none" : "block", Vk(ik())
      }

      function uk() {
        var kk;
        if (null !== (kk = Jk.current) && void 0 !== kk && kk.locked) {
          const kk = yk.current;
          kk.classList.remove("Resting", "Returning"), kk.classList.add("AutorunHome"), kk.style.display = "block", Vk(ik())
        } else sk(!1)
      }
      const Pk = (0, Yk.useRef)({
        rehomeFixed: uk,
        release: gk
      });

      function mk() {
        Kk ? sk("fixed_shown" === jk) : "floating" === jk && (yk.current.style.display = "none"), Rk({
          x: 0,
          y: 0
        })
      }

      function hk() {
        Lk.current = null, Ck.current = null, yk.current.classList.remove("Held"), Ak.current.style.transform = "translate(-50%, -50%)"
      }

      function gk(kk) {
        hk();
        const jk = Jk.current;
        kk && null !== jk && void 0 !== jk && jk.lift() ? Rk({
          x: 0,
          y: -jk.lockedSpeed
        }) : (null === jk || void 0 === jk || jk.cancel(), mk())
      }

      function ek(kk) {
        var Rk;
        if (null === (Rk = Jk.current) || void 0 === Rk || Rk.startTouch(), yk.current.classList.add("Held"), yk.current.classList.remove(vj), "pinned" === jk) {
          const kk = yk.current.getBoundingClientRect();
          Ck.current = {
            x: kk.left + kk.width / 2,
            y: kk.top + kk.height / 2
          }
        } else {
          Ck.current = {
            x: kk.clientX,
            y: kk.clientY
          }, yk.current.classList.remove("Resting", "Returning", "AutorunHome"), yk.current.style.display = "block";
          const Rk = Tk.current.getBoundingClientRect();
          Vk({
            x: kk.clientX - Rk.left,
            y: kk.clientY - Rk.top
          }), Qk && (Sk.current = {
            clientX: kk.clientX,
            clientY: kk.clientY
          }, vk())
        }
      }

      function Wk(kk) {
        const jk = Dk.slidFrom(Array.from(kk.touches));
        jk && null === Lk.current && (Lk.current = jk.identifier, ek(jk));
        const Yk = Array.from(kk.touches).find((kk => kk.identifier === Lk.current));
        if (null === Ck.current || null === Lk.current || (0, GR.B)(Yk)) return;
        const Qk = Jk.current,
          wk = Yk.clientX - Ck.current.x,
          Tk = Yk.clientY - Ck.current.y,
          ck = Math.hypot(wk, Tk),
          yk = ck > 0 ? Math.min(1, xk / ck) : 0,
          Uk = wk * yk,
          Ek = Tk * yk,
          Gk = Math.hypot(Uk, Ek) / xk,
          bk = rk && Gk > 0 ? rk(Gk) / Gk : 1;
        Ak.current.style.transform = `translate(calc(-50% + ${Uk}px), calc(-50% + ${Ek}px))`;
        const Bk = Uk / xk,
          dk = Ek / xk;
        if (Rk({
            x: Bk * bk,
            y: dk * bk
          }), null !== Qk && null !== Ik.current) {
          Qk.move(Bk, dk, Gk * bk), Sk.current = {
            clientX: Yk.clientX,
            clientY: Yk.clientY
          };
          const kk = lk.current;
          lk.current = sj(Yk, Ik.current), lk.current !== kk && Qk.target(lk.current)
        }
      }
      return Pk.current = {
          rehomeFixed: uk,
          release: gk
        }, (0, Yk.useLayoutEffect)((() => {
          if (!Kk) return;
          const kk = () => {
            zk.current = (0, BR.V)(document)
          };
          kk(), null === Lk.current && Pk.current.rehomeFixed();
          const Rk = () => {
              kk(), null === Lk.current && Pk.current.rehomeFixed()
            },
            jk = new ResizeObserver(Rk);
          jk.observe(Tk.current);
          const rk = (0, Ek.p)(BR.i, Rk),
            Yk = yk.current;
          return () => {
            jk.disconnect(), rk(), Yk.classList.remove("Resting", "Returning", "AutorunHome"), null === Lk.current && (Yk.style.display = "", Yk.style.transform = "")
          }
        }), [Kk, jk, ak, Hk, Zk, xk, Xk]),
        function(kk, Rk, jk) {
          (0, Yk.useLayoutEffect)((() => {
            const rk = kk.current;
            if (rk.classList.toggle(vj, "floating" === Rk && "" === rk.style.display), "floating" !== Rk) return;
            const Yk = document.documentElement.style;
            return Yk.setProperty(fj, 2 * jk + "px"), () => {
              Yk.removeProperty(fj)
            }
          }), [kk, Rk, jk])
        }(yk, jk, xk), (0, Yk.useEffect)((() => {
          const kk = (kk, Rk) => void 0 === Rk || null === Rk || Array.from(kk.touches).some((kk => kk.identifier === Rk)) ? null : {
              lifted: "touchend" === kk.type && Array.from(kk.changedTouches).some((kk => kk.identifier === Rk))
            },
            Rk = Rk => {
              const jk = kk(Rk, Lk.current);
              jk && Pk.current.release(jk.lifted);
              const rk = kk(Rk, Dk.touchId);
              rk && Dk.end(rk.lifted)
            },
            jk = () => {
              null !== Lk.current && Pk.current.release(!1), Dk.end(!1)
            },
            rk = () => {
              "hidden" === document.visibilityState && jk()
            };
          document.addEventListener("touchstart", Rk, {
            capture: !0,
            passive: !0
          }), document.addEventListener("touchmove", Rk, {
            capture: !0,
            passive: !0
          }), document.addEventListener("touchend", Rk, {
            capture: !0,
            passive: !0
          }), document.addEventListener("touchcancel", Rk, {
            capture: !0,
            passive: !0
          }), window.addEventListener("blur", jk), document.addEventListener("visibilitychange", rk);
          const Yk = (0, kr.p)((kk => {
            let {
              keepsMovement: Rk
            } = kk;
            Rk || jk()
          }));
          return () => {
            Yk(), document.removeEventListener("touchstart", Rk, {
              capture: !0
            }), document.removeEventListener("touchmove", Rk, {
              capture: !0
            }), document.removeEventListener("touchend", Rk, {
              capture: !0
            }), document.removeEventListener("touchcancel", Rk, {
              capture: !0
            }), window.removeEventListener("blur", jk), document.removeEventListener("visibilitychange", rk)
          }
        }), []), (0, Yk.useEffect)((() => {
          const kk = Tk.current,
            Rk = kk => {
              kk.preventDefault()
            };
          return kk.addEventListener("touchstart", Rk, {
            passive: !1
          }), () => {
            kk.removeEventListener("touchstart", Rk)
          }
        }), []), (0, Uk.jsxs)("div", {
          ref: Tk,
          className: "JoystickZone",
          style: Kk && (Hk > 0 || tk > 1 || fk().left > 0) ? {
            width: `max(35vw, calc(${pk+100*Hk}vw + ${fk().left+Er.i+xk+24}px))`
          } : void 0,
          onTouchStart: function(kk) {
            const Rk = Array.from(kk.changedTouches).filter((kk => {
              var Rk;
              return null === (Rk = Tk.current) || void 0 === Rk ? void 0 : Rk.contains(kk.target)
            }));
            for (const rk of Rk) {
              const kk = Yr(rk.target);
              kk && Dk.land(kk, rk)
            }
            const jk = Rk.find((kk => null === Yr(kk.target)));
            jk && null === Lk.current && (Lk.current = jk.identifier, ek(jk), Wk(kk))
          },
          onTouchMove: Wk,
          children: [(0, Uk.jsx)("div", {
            ref: ck,
            className: "JoystickTouchLayer"
          }), (0, Uk.jsxs)("div", {
            ref: yk,
            className: "Joystick",
            style: {
              width: 2 * xk + "px",
              height: 2 * xk + "px",
              transform: "pinned" === jk ? "translate(4vw, calc(50vh - 50%))" : void 0
            },
            children: [(0, Uk.jsx)("div", {
              className: "JoystickBase",
              style: {
                width: 2 * xk + "px",
                height: 2 * xk + "px"
              }
            }), Qk && (0, Uk.jsxs)(Uk.Fragment, {
              children: [(0, Uk.jsx)("svg", {
                className: "AutorunRing",
                viewBox: "0 0 100 100",
                children: (0, Uk.jsx)("circle", {
                  ref: bk,
                  cx: "50",
                  cy: "50",
                  r: "48",
                  pathLength: 1
                })
              }), (0, Uk.jsxs)("div", {
                ref: Bk,
                className: "AutorunTarget",
                children: [(0, Uk.jsx)(Nk.e, {
                  name: "lock"
                }), nk("settingsMenu:autoRun")]
              })]
            }), (0, Uk.jsx)("div", {
              ref: Ak,
              className: "JoystickKnob",
              style: {
                width: `${xk}px`,
                height: `${xk}px`
              }
            })]
          }), wk]
        })
    }
    const Lr = .35,
      Dr = .22;

    function br(kk) {
      if (kk < .1) return 0;
      if (kk < Lr) {
        const Rk = (kk - .1) / (Lr - .1);
        return .06 + .16 * Rk * Rk
      }
      return kk < .85 ? Dr + .78 * (kk - Lr) / .5 : 1
    }
    var Br = jk(42221);
    class Ir extends mj {
      constructor() {
        super(...arguments), this.start = {
          x: 0,
          y: 0
        }, this.moved = !1
      }
      press(kk, Rk) {
        this.start = {
          x: kk,
          y: Rk
        }, this.moved = !1, this.startTouch(), this.hold(!0, !1)
      }
      move(kk, Rk, jk) {
        const rk = Math.hypot(kk - this.start.x, Rk - this.start.y) <= 12;
        this.moved ||= !rk;
        const Yk = null !== jk && Rk < this.start.y - 12 && sj({
          clientX: kk,
          clientY: Rk
        }, jk);
        this.hold(!this.moved, rk || Yk)
      }
    }
    var dr = jk(42229);

    function lr(kk, Rk) {
      return null === Rk ? null : Dj(kk.nativeEvent.changedTouches, Rk.id)
    }

    function Sr(kk) {
      let {
        lockable: Rk
      } = kk;
      const {
        t: jk
      } = (0, qk.D)(), rk = (0, Yk.useRef)(!1);
      (0, Br.p)(Xj.s.Jump, rk);
      const Qk = (0, Yk.useRef)(null),
        wk = (0, Yk.useRef)(null),
        Tk = (0, Yk.useRef)(null),
        ck = (0, Yk.useRef)(null),
        yk = (0, Yk.useRef)(null),
        Ak = (0, Yk.useRef)(null),
        Ck = (0, Yk.useRef)(!1),
        Ek = (kk, Rk) => {
          rk.current = kk, (0, xj.x)(Xj.s.Jump, kk, Rk)
        },
        Gk = function() {
          let kk = arguments.length > 0 && void 0 !== arguments[0] ? arguments[0] : {
            isTrusted: !0,
            timeStamp: performance.now()
          };
          rk.current && (Qk.current && (0, aR.h)(Qk.current, !1), Ek(!1, kk))
        },
        Lk = jr(Rk, {
          create: kk => new Ir(kk),
          elementRef: Qk,
          ringRef: wk,
          classPrefix: "JumpLock",
          keptBehindMovementPanels: !1,
          resizeEnds: !1,
          onArmed: () => {
            const kk = Qk.current.getBoundingClientRect(),
              Rk = Tk.current.parentElement,
              jk = Rk.getBoundingClientRect(),
              rk = {
                left: jk.left + Rk.clientLeft,
                top: jk.top + Rk.clientTop,
                right: jk.right - Rk.clientLeft,
                bottom: jk.bottom - Rk.clientTop
              };
            if (yk.current = ij(Tk.current, rk, 16, Vj(`.TouchKeyHit:not(.JumpKey) > .TouchKey, .TouchInventoryKey, .TouchSprintKey, ${BR.e}`)), null === yk.current) return void Lk.current.suspend();
            const Yk = yk.current;
            Ak.current = {
              left: Math.min(kk.left, Yk.left),
              top: Yk.top,
              right: Math.max(kk.right, Yk.right),
              bottom: kk.bottom
            }, Ck.current = null !== ck.current && sj({
              clientX: ck.current.x,
              clientY: ck.current.y
            }, Yk)
          },
          onUnlocked: () => {
            null === ck.current && Gk()
          }
        }),
        Dk = kk => {
          var Rk;
          ck.current = null, null === (Rk = Lk.current) || void 0 === Rk || Rk.cancel(), Gk(kk)
        },
        bk = (0, dr.b)((() => {
          Dk()
        })),
        Bk = kk => {
          const Rk = ck.current;
          var jk;
          return null === Rk ? null !== (jk = Lk.current) && void 0 !== jk && jk.locked ? null : "lifted" : lr(kk, Rk) ? "lifted" : bj(kk.nativeEvent.touches, Rk.id) ? null : "dropped"
        };
      return (0, Uk.jsxs)(Br.d, {
        ref: Qk,
        slot: Br.g.Jump,
        className: "JumpKey",
        onTouchStart: kk => {
          bk.onTouchStart(kk), (0, aR.h)(kk.currentTarget, !0), null === ck.current || bj(kk.nativeEvent.touches, ck.current.id) || Dk();
          const Rk = kk.changedTouches[0];
          var jk;
          null === ck.current && Rk && (ck.current = {
            id: Rk.identifier,
            x: Rk.clientX,
            y: Rk.clientY
          }, null === (jk = Lk.current) || void 0 === jk || jk.press(Rk.clientX, Rk.clientY));
          rk.current || Ek(!0, kk.nativeEvent)
        },
        onTouchMove: kk => {
          const Rk = ck.current,
            jk = lr(kk, Rk);
          if (!jk) return;
          const rk = Lk.current;
          if (null === rk || void 0 === rk || rk.move(jk.clientX, jk.clientY, Ak.current), null !== rk && void 0 !== rk && rk.offered) {
            const kk = sj(jk, yk.current);
            kk !== Ck.current && (Ck.current = kk, rk.target(kk))
          }
          Rk.x = jk.clientX, Rk.y = jk.clientY
        },
        onTouchEnd: kk => {
          var Rk;
          bk.onTouchEnd(kk);
          const jk = Bk(kk);
          null !== jk && ("dropped" !== jk ? (ck.current = null, null !== (Rk = Lk.current) && void 0 !== Rk && Rk.lift() ? (0, aR.h)(kk.currentTarget, !1) : Gk(kk.nativeEvent)) : Dk(kk.nativeEvent))
        },
        onTouchCancel: kk => {
          bk.onTouchCancel(kk), null !== Bk(kk) && Dk(kk.nativeEvent)
        },
        children: [(0, Uk.jsx)(Nk.e, {
          name: "arrow-up-from-line"
        }), Rk && (0, Uk.jsxs)(Uk.Fragment, {
          children: [(0, Uk.jsx)("span", {
            className: "JumpLockBadge",
            children: (0, Uk.jsx)(Nk.e, {
              name: "lock"
            })
          }), (0, Uk.jsx)(Mj, {
            ref: wk,
            className: "JumpLockRing"
          }), (0, Uk.jsxs)("div", {
            ref: Tk,
            className: "JumpLockTarget",
            children: [(0, Uk.jsx)(Nk.e, {
              name: "lock"
            }), jk("settingsMenu:jumpLock")]
          })]
        })]
      })
    }
    var qr = jk(2300);

    function nr(kk) {
      let {
        hidden: Rk
      } = kk;
      const {
        t: jk
      } = (0, qk.D)(), rk = (0, lk.i)("useInventory"), Qk = (0, Yk.useRef)(null), wk = (0, Yk.useRef)(null), Tk = (0, Yk.useRef)(null), ck = () => {
        var kk;
        const Rk = Tk.current;
        null !== Rk && (Tk.current = null, clearTimeout(Rk.timer), Rk.ring.cancel(), Rk.stopWatching(), null === (kk = Qk.current) || void 0 === kk || kk.classList.remove("DropKeyCharging"))
      }, yk = () => {
        ck(), Qk.current && (0, aR.h)(Qk.current, !1)
      }, Ak = kk => {
        null !== Tk.current && Tk.current.pointerId !== kk.pointerId || yk()
      };
      (0, ek.d)("hotbarSlotRequested", ck), (0, ek.d)("hotbarScrolled", ck);
      const Ck = !1 !== rk;
      Rr(Ck, yk), (0, Yk.useEffect)((() => {
        !Rk && Ck || yk()
      }), [Rk, Ck]), (0, Yk.useEffect)((() => ck), []);
      const Ek = (0, dr.b)(yk, {
        pressesOnPointerDown: !0
      });
      return Ck ? (0, Uk.jsxs)(Br.d, {
        ref: Qk,
        slot: Br.g.Drop,
        className: "DropKey",
        role: "img",
        "aria-label": jk("touchKeys:drop"),
        ...Ek,
        onPointerDown: kk => {
          (0, aR.h)(kk.currentTarget, !0), "touch" !== kk.pointerType && (0, qr.b)(kk.currentTarget, kk.pointerId), ck();
          const Rk = kk.nativeEvent;
          if (!(0, xj.c)(Xj.s.Drop, Rk)) return;
          kk.currentTarget.classList.add("DropKeyCharging");
          const {
            pointerId: jk
          } = Rk, rk = kk => {
            kk.pointerId !== jk && yk()
          };
          window.addEventListener("pointerdown", rk, {
            capture: !0
          });
          let Yk = () => {};
          if (null === Gk.gameBridge.untilState("hotbar")) {
            const kk = Gk.gameBridge.latest("hotbar").selectedSlot;
            Yk = Gk.gameBridge.subscribe("hotbar", (Rk => {
              Rk.selectedSlot !== kk && yk()
            }))
          }
          const {
            isTrusted: Qk
          } = Rk;
          Tk.current = {
            pointerId: jk,
            ring: Oj(wk.current),
            stopWatching: () => {
              window.removeEventListener("pointerdown", rk, {
                capture: !0
              }), Yk()
            },
            timer: setTimeout((() => {
              ck(), (0, xj.c)(Xj.s.DropStack, {
                isTrusted: Qk,
                timeStamp: performance.now()
              }) && uj.d.play("lockLocked")
            }), Pj)
          }
        },
        onPointerUp: Ak,
        onPointerCancel: Ak,
        onPointerMove: kk => {
          null !== Tk.current && (Tk.current.pointerId !== kk.pointerId || sj(kk, kk.currentTarget.getBoundingClientRect()) || yk())
        },
        children: [(0, Uk.jsx)(Nk.e, {
          name: "hand-holding-box"
        }), (0, Uk.jsx)(Mj, {
          ref: wk,
          className: "DropKeyRing"
        })]
      }) : null
    }
    var Kr = jk(12784);

    function ar(kk) {
      let {
        atHome: Rk
      } = kk;
      const {
        t: jk
      } = (0, qk.D)(), rk = (0, Kr.h)((0, lk.i)("runningSpeed"), (0, lk.i)("walkingSpeed")), Qk = (0, Wj.v)((0, wr.c)().hudElements, "sprint"), Tk = (0, ck.h)(Kr.d, (0, Kr.e)()), yk = (0, oR.b)();
      return (0, Yk.useEffect)((() => {
        rk && !Qk || (0, Kr.g)(!0)
      }), [rk, Qk]), (0, Yk.useEffect)((() => () => {
        (0, Kr.g)(!0)
      }), []), !rk || yk ? null : (0, Uk.jsx)("div", {
        className: wk()("TouchSprintHit", {
          AtHome: Rk
        }),
        role: "switch",
        "aria-checked": Tk,
        "aria-label": jk("touchKeys:sprint"),
        [rr]: "",
        onClick: () => {
          (0, Kr.g)(!(0, Kr.e)())
        },
        children: (0, Uk.jsx)("div", {
          className: wk()("TouchKey TouchSprintKey", {
            Lit: Tk
          }),
          children: (0, Uk.jsx)(Nk.e, {
            name: Tk ? "person-running" : "person-walking"
          })
        })
      })
    }
    const pr = new WeakMap;
    class zr {
      constructor(kk) {
        this.zones = kk, this.followed = new Map, this.onStart = kk => {
          if (this.releaseMissing(kk.touches), kk.target instanceof HTMLCanvasElement)
            for (let jk = 0; jk < kk.changedTouches.length; jk++) {
              var Rk;
              const {
                identifier: rk,
                clientX: Yk,
                clientY: Qk
              } = kk.changedTouches[jk];
              this.release(rk);
              const wk = this.zones.hitZone(Yk, Qk);
              if (!wk) continue;
              const {
                key: Tk
              } = wk;
              null === (Rk = pr.get(Tk)) || void 0 === Rk || Rk.cancel();
              const ck = {
                hit: wk.element,
                key: Tk,
                x: wk.x,
                y: wk.y,
                reach: .6 * wk.radius
              };
              this.followed.set(rk, ck), (0, aR.h)(wk.element, !0), Fr(ck, Yk, Qk)
            }
        }, this.onMove = kk => {
          this.releaseMissing(kk.touches);
          for (let Rk = 0; Rk < kk.changedTouches.length; Rk++) {
            const {
              identifier: jk,
              clientX: rk,
              clientY: Yk
            } = kk.changedTouches[Rk], Qk = this.followed.get(jk);
            Qk && Fr(Qk, rk, Yk)
          }
        }, this.onEnd = kk => {
          for (let Rk = 0; Rk < kk.changedTouches.length; Rk++) this.release(kk.changedTouches[Rk].identifier)
        }, this.onVisibilityChange = () => {
          document.hidden && this.releaseAll()
        }
      }
      start() {
        const kk = {
          passive: !0
        };
        return document.addEventListener("touchstart", this.onStart, kk), document.addEventListener("touchmove", this.onMove, kk), document.addEventListener("touchend", this.onEnd, kk), document.addEventListener("touchcancel", this.onEnd, kk), document.addEventListener("visibilitychange", this.onVisibilityChange), () => {
          document.removeEventListener("touchstart", this.onStart), document.removeEventListener("touchmove", this.onMove), document.removeEventListener("touchend", this.onEnd), document.removeEventListener("touchcancel", this.onEnd), document.removeEventListener("visibilitychange", this.onVisibilityChange), this.releaseAll()
        }
      }
      releaseMissing(kk) {
        for (const Rk of [...this.followed.keys()]) bj(kk, Rk) || this.release(Rk)
      }
      releaseAll() {
        for (const kk of [...this.followed.keys()]) this.release(kk)
      }
      release(kk) {
        const Rk = this.followed.get(kk);
        if (!Rk) return;
        this.followed.delete(kk);
        for (const Yk of this.followed.values())
          if (Yk.key === Rk.key) return;
        (0, aR.h)(Rk.hit, !1);
        const {
          key: jk
        } = Rk, rk = jk.style.translate;
        jk.style.translate = "", rk && pr.set(jk, jk.animate({
          translate: [rk, "0 0"]
        }, {
          duration: 150,
          easing: "ease-out"
        }))
      }
    }

    function Fr(kk, Rk, jk) {
      let {
        key: rk,
        x: Yk,
        y: Qk,
        reach: wk
      } = kk;
      const Tk = Rk - Yk,
        ck = jk - Qk,
        yk = Math.min(1, wk / (Math.hypot(Tk, ck) || 1));
      rk.style.translate = `${Tk*yk}px ${ck*yk}px`
    }
    var Hr = jk(1995),
      Zr = jk(1828);
    const or = "threeFingerHintShown",
      tr = {
        android: "touchHint:threeFingerAndroid",
        ios: "touchHint:threeFingerIos"
      };
    let Xr = 0,
      xr = !1;

    function Jr() {
      const kk = new Set;
      let Rk = -1 / 0,
        jk = -1 / 0,
        rk = null,
        Yk = 0;
      const Qk = () => {
          kk.clear()
        },
        wk = Qk => {
          if (Qk.touches.length > 0) return;
          for (let Rk = 0; Rk < Qk.changedTouches.length; Rk++) kk.add(Qk.changedTouches[Rk].identifier);
          const wk = kk.size;
          if (wk < 3 || !(0, kr.A)()) return;
          if (Yk = wk, null !== rk) return;
          const Tk = performance.now(),
            ck = Rk >= Tk - 200;
          rk = setTimeout((() => {
            if (rk = null, !(0, kr.A)()) return;
            const kk = jk >= Tk - 200 || document.hidden;
            ! function(kk, Rk) {
              var jk;
              const rk = (0, wj.getOperatingSystem)();
              Xr < 5 && (Xr++, (0, Hr.reportAnalyticsClick)({
                id: "touch.os_cancel",
                value: null === Rk ? `${rk}:${kk}` : `${rk}:${kk}:${Rk}`
              })), null === Rk && (xr || !0 === Sk.k.getItem(or) || (xr = !0, Sk.k.setItem(or, !0), Zr.NotificationProvider.showAlertPopup({
                title: "touchHint:threeFingerTitle",
                subtitle: null !== (jk = tr[rk]) && void 0 !== jk ? jk : "touchHint:threeFingerOther",
                confirmText: "general:ok",
                disablePressBackgroundToClose: !0,
                unlockPointerKey: "threeFingerHint"
              })))
            }(Yk, kk ? "hide" : ck ? "blur" : null)
          }), 500)
        },
        Tk = () => {
          jk = performance.now()
        },
        ck = () => {
          Rk = performance.now()
        },
        yk = {
          capture: !0,
          passive: !0
        };
      return document.addEventListener("touchstart", Qk, yk), document.addEventListener("touchcancel", wk, yk), document.addEventListener("visibilitychange", Tk), window.addEventListener("blur", ck), window.addEventListener("resize", Tk), window.addEventListener("orientationchange", Tk), () => {
        document.removeEventListener("touchstart", Qk, yk), document.removeEventListener("touchcancel", wk, yk), document.removeEventListener("visibilitychange", Tk), window.removeEventListener("blur", ck), window.removeEventListener("resize", Tk), window.removeEventListener("orientationchange", Tk), null !== rk && clearTimeout(rk)
      }
    }
    const Nr = () => {
      const kk = (0, ZR.k)(),
        Rk = (0, Mk.D)(),
        jk = (0, Pk.j)();
      return kk || Rk || jk
    };

    function vr(kk) {
      (0, Jj.g)(kk.x, kk.y), 0 === kk.x && 0 === kk.y || Ek.l.EA("stickMoved")
    }
    const fr = (0, Yk.memo)((function() {
        const kk = Nr(),
          Rk = (0, oR.b)(),
          {
            joystickMode: jk,
            touchSpeedCurve: rk,
            autorun: Qk
          } = (0, dk.p)(["clientEscMenuOptions"]).clientEscMenuOptions;
        return (0, Yk.useEffect)((() => ((0, Nj.e)(Xj.w.TouchControls, Xj.w.TouchControls), () => {
          (0, Nj.e)(Xj.w.TouchControls, 0), (0, Jj.g)(0, 0)
        })), []), (0, Yk.useEffect)(Jr, []), (0, Uk.jsx)("div", {
          className: wk()("TouchMovementWrapper", {
            Hidden: kk,
            UnderInventory: Rk
          }),
          "data-camera-keeper": "",
          children: (0, Uk.jsx)(Gr, {
            onMove: vr,
            mode: jk,
            speedCurve: rk ? br : void 0,
            autorun: Qk,
            keys: (0, Uk.jsx)(ar, {
              atHome: !(0, Er.q)(jk)
            })
          })
        })
      })),
      ir = (0, Yk.memo)((function() {
        const kk = Nr(),
          Rk = (0, oR.b)(),
          jk = kk || Rk,
          {
            clientEscMenuOptions: rk
          } = (0, dk.p)(["clientEscMenuOptions"]),
          Qk = rk.touchActionButtons;
        (0, Yk.useEffect)((() => new zr(Jj.f).start()), []), (0, Yk.useEffect)((() => {
          Ek.l.EA(DR.c)
        }), [jk]);
        const Tk = (0, Yk.useRef)(null),
          ck = (0, SR.f)(Qk, Tk);
        return (0, Uk.jsxs)("div", {
          ref: Tk,
          className: wk()("TouchComponentsButtons", {
            Hidden: jk
          }),
          "data-camera-keeper": "",
          children: [(0, Uk.jsx)(Sr, {
            lockable: rk.jumpLock && !jk
          }), (0, Uk.jsx)(kY, {
            hidden: jk,
            actionButtons: Qk,
            contextSlots: ck
          }), (0, Uk.jsx)(Vr, {}), (0, Uk.jsx)(sr, {}), (0, Uk.jsx)(nr, {
            hidden: jk
          })]
        })
      }));

    function Vr() {
      const kk = (0, lk.i)("canCrouch"),
        Rk = (0, ek.i)("crouching"),
        {
          keyRef: jk,
          handlers: rk
        } = (0, Br.l)(Xj.s.Crouch, !1 !== kk);
      return !1 === kk ? null : (0, Uk.jsx)(Br.d, {
        ref: jk,
        slot: Br.g.Crouch,
        className: "CrouchKey",
        lit: Rk,
        ...rk,
        children: (0, Uk.jsx)(Nk.e, {
          name: "arrow-down-to-line"
        })
      })
    }

    function sr() {
      const {
        t: kk
      } = (0, qk.D)(), Rk = (0, lk.i)("canUseZoomKey"), {
        keyRef: jk,
        handlers: rk
      } = (0, Br.l)(Xj.s.Zoom, !1 !== Rk);
      return !1 === Rk ? null : (0, Uk.jsx)(Br.d, {
        ref: jk,
        slot: Br.g.Zoom,
        className: "ZoomKey",
        role: "img",
        "aria-label": kk("touchKeys:zoom"),
        ...rk,
        children: (0, Uk.jsx)(Nk.e, {
          name: "magnifying-glass-plus"
        })
      })
    }
    const ur = [{
        icon: "arrows-rotate"
      }],
      Pr = [{
        icon: "Arrow"
      }],
      mr = [{
        icon: "crosshairs"
      }],
      hr = [{
        icon: "swords"
      }],
      gr = [{
        icon: "hand-back-point-up"
      }],
      er = [{
        icon: "Firecracker"
      }];

    function Wr(kk, Rk, jk, rk) {
      return {
        id: JSON.stringify(Rk),
        render: Yk => (0, Uk.jsx)(RY, {
          code: kk,
          slot: Yk,
          icon: Rk,
          label: rk,
          hidden: jk
        })
      }
    }

    function Or(kk, Rk) {
      return {
        id: "fly",
        render: jk => (0, Uk.jsx)(Mr, {
          slot: jk,
          flying: kk,
          label: Rk
        })
      }
    }

    function Mr(kk) {
      let {
        slot: Rk,
        flying: jk,
        label: rk
      } = kk;
      return (0, Uk.jsx)(Br.d, {
        slot: Rk,
        className: "FlyKey",
        lit: jk,
        label: rk,
        ...(0, Br.k)(((kk, Rk) => {
          (0, xj.x)(Xj.s.Fly, kk, Rk)
        })),
        children: (0, Uk.jsx)(Nk.e, {
          name: "feather-pointed"
        })
      })
    }

    function kY(kk) {
      var Rk, jk, rk, Yk, Qk, wk;
      let {
        hidden: Tk,
        actionButtons: ck,
        contextSlots: yk
      } = kk;
      const {
        t: Ak
      } = (0, qk.D)(), {
        gun: Ck,
        aimable: Ek,
        chargeName: Gk,
        dashName: Lk
      } = (0, ek.i)("heldItemAim"), Dk = (0, ek.i)("gliderBoostFuel"), {
        canFly: bk,
        flying: Bk
      } = (0, ek.i)("flight"), Ik = (0, lk.i)("touchscreenActionButton"), dk = (0, Wj.v)((0, wr.c)().hudElements, "extra"), Sk = Ck ? ur : Ik, nk = Ek ? {
        icon: Pr,
        label: Ak("touchKeys:aim")
      } : null, Kk = null !== Gk ? {
        icon: [{
          icon: Gk
        }]
      } : null, ak = null !== Lk ? {
        icon: [{
          icon: Lk
        }],
        label: Ak("touchKeys:dash"),
        zone: Jj.b.Use
      } : null, pk = Ck && nk ? {
        icon: hr,
        label: Ak("touchKeys:fire")
      } : null, zk = null !== (Rk = null !== (jk = null !== pk && void 0 !== pk ? pk : nk) && void 0 !== jk ? jk : Kk) && void 0 !== Rk ? Rk : ak, Fk = null !== (rk = null === (Yk = null !== (Qk = null !== Kk && void 0 !== Kk ? Kk : nk) && void 0 !== Qk ? Qk : ak) || void 0 === Yk ? void 0 : Yk.icon) && void 0 !== rk ? rk : gr, Hk = [!ck && zk ? Wr(null !== (wk = zk.zone) && void 0 !== wk ? wk : Jj.b.Action2, zk.icon, Tk, zk.label) : null, Ck ? Wr(Jj.b.Action3, mr, Tk, Ak("touchKeys:scope")) : null, bk ? Or(Bk, Ak("touchKeys:fly")) : null];
      return (0, Uk.jsxs)(Uk.Fragment, {
        children: [Sk && (0, Uk.jsx)(RY, {
          code: Jj.b.Action1,
          slot: Br.g.Game,
          icon: Sk,
          label: Ck ? Ak("touchKeys:reload") : void 0,
          hidden: Tk
        }, JSON.stringify(Sk)), ck && (0, Uk.jsxs)(Uk.Fragment, {
          children: [(0, Uk.jsx)(RY, {
            code: Jj.b.Attack,
            slot: Br.g.Attack,
            icon: hr,
            name: Ak("touchKeys:attack"),
            hidden: Tk
          }), (!Ck || dk) && (0, Uk.jsx)(RY, {
            code: Jj.b.Use,
            slot: Br.g.Use,
            icon: Fk,
            name: Ak("touchKeys:use"),
            hidden: Tk
          })]
        }), (0, Br.h)(Hk, yk), Dk > 0 && (0, Uk.jsx)(RY, {
          code: Jj.b.Boost,
          slot: Br.g.Context,
          className: "BoostKey",
          icon: er,
          label: Ak("touchKeys:boost", {
            fuel: Dk > 99 ? "99+" : Dk
          }),
          hidden: Tk
        })]
      })
    }

    function RY(kk) {
      let {
        code: Rk,
        slot: jk,
        icon: rk,
        label: Yk,
        name: Qk,
        hidden: Tk,
        className: ck
      } = kk;
      const Ak = (0, Br.q)(Rk, Tk);
      return (0, Uk.jsx)(Br.d, {
        ref: Ak,
        slot: jk,
        className: wk()("TouchActionKey", ck),
        canvasZone: !0,
        label: Yk,
        role: void 0 !== Qk ? "img" : void 0,
        "aria-label": Qk,
        children: (0, Uk.jsx)(yk.e, {
          text: rk
        })
      })
    }
    var jY = jk(4031),
      rY = jk(1158),
      YY = jk(42040),
      QY = jk(1465),
      wY = jk.n(QY);

    function TY(kk) {
      return "string" === typeof kk ? kk : "str" in kk && "string" === typeof kk.str ? kk.str : null
    }

    function cY(kk) {
      let Rk = null,
        jk = !1;
      for (let Qk = 0; Qk < kk.length; Qk++) {
        const wk = TY(kk[Qk]);
        if (null === wk) continue;
        const Tk = /^(\D*)(\d+)(?:\.(\d+))? XP$/.exec(wk);
        if (null !== Rk || null === Tk && /\d/.test(wk)) return null;
        if (null !== Tk && (jk || Tk[1].includes("+"))) {
          var rk, Yk;
          const kk = null !== (rk = null === (Yk = Tk[3]) || void 0 === Yk ? void 0 : Yk.length) && void 0 !== rk ? rk : 0;
          Rk = {
            part: Qk,
            before: Tk[1],
            amount: Number(0 === kk ? Tk[2] : `${Tk[2]}.${Tk[3]}`),
            decimals: kk
          }
        }
        jk ||= wk.includes("+")
      }
      return Rk
    }

    function yY(kk) {
      return "string" === typeof kk ? "" : {
        ...kk,
        str: ""
      }
    }

    function UY(kk, Rk) {
      const jk = cY(kk),
        rk = cY(Rk);
      if (null === jk || null === rk || kk.length !== Rk.length || jk.part !== rk.part || jk.before !== rk.before) return null;
      if (!kk.every(((kk, rk) => rk === jk.part ? wY()(yY(kk), yY(Rk[rk])) : wY()(kk, Rk[rk])))) return null;
      const Yk = Math.max(jk.decimals, rk.decimals);
      if (Yk > 20) return null;
      const Qk = (jk.amount + rk.amount).toFixed(Yk);
      if (Number(Qk) > Number.MAX_SAFE_INTEGER) return null;
      const wk = `${jk.before}${0===Yk?Qk:Qk.replace(/\.?0+$/,"")} XP`;
      return kk.map(((kk, Rk) => Rk !== jk.part ? kk : "string" === typeof kk ? wk : {
        ...kk,
        str: wk
      }))
    }

    function AY(kk) {
      return null !== cY(kk)
    }
    const CY = (0, Yk.memo)((function() {
      (0, pk.c)();
      const kk = (0, Yk.useRef)([]),
        Rk = (0, ik.b)(),
        jk = (0, Yk.useRef)(0),
        rk = (0, Yk.useRef)(0),
        Qk = (0, Yk.useRef)([]),
        wk = (0, Yk.useRef)(null);

      function Tk(Rk) {
        kk.current = kk.current.filter((kk => kk.id !== Rk))
      }

      function Ak(jk, rk, Yk, Qk, wk) {
        if (wk && AY(jk)) {
          const Rk = kk.current.filter((kk => kk.isMessage && AY(kk.content)));
          Rk.length >= 6 && (clearTimeout(Rk[0].removeTimeout), Tk(Rk[0].id))
        }
        const ck = (0, rY.f)(),
          yk = setTimeout((() => {
            Tk(ck), Rk()
          }), Qk);
        Gk.gameBridge.send("recordFlyingMiddleText", {
          content: jk,
          UR: rk,
          angle: Yk,
          AR: Qk
        }), kk.current.push({
          id: ck,
          content: jk,
          UR: rk,
          AR: Qk,
          removeTimeout: yk,
          angle: Yk,
          isMessage: wk
        }), Rk()
      }
      return (0, ek.d)("shotDamageToShow", (kk => {
        let {
          damage: Rk,
          wasCrit: jk,
          distance: rk
        } = kk;
        const Yk = -Math.PI / 4 + Math.random() * Math.PI / 2;
        Ak(jk ? [{
          str: Rk.toString(),
          style: {
            color: "#f39898",
            fontSize: "1.6em"
          }
        }] : [Rk.toString()], rk, Yk, 1e3, !1)
      })), (0, ck.e)("flyingMiddleMessage", (kk => {
        let {
          content: Rk,
          UR: Yk,
          AR: Tk
        } = kk, ck = !1;
        for (let jk = Qk.current.length - 1; jk >= 0 && !ck; jk--) {
          const kk = Qk.current[jk],
            rk = kk.UR === Yk && kk.AR === Tk ? UY(kk.content, Rk) : null;
          null !== rk && (kk.content = rk, ck = !0)
        }
        ck || Qk.current.push({
          content: Rk,
          UR: Yk,
          AR: Tk
        });
        const yk = () => {
          const {
            content: kk,
            UR: Rk,
            AR: Yk
          } = Qk.current.shift(), wk = function(kk) {
            const Rk = -Math.PI / 4,
              jk = Math.PI / 4,
              rk = jk - Rk,
              Yk = (1 + Math.sqrt(5)) / 2,
              Qk = 2 * Math.PI / (Yk * Yk);
            let wk = kk + Qk;
            for (; wk > jk;) wk -= rk;
            for (; wk < Rk;) wk += rk;
            const Tk = Math.PI / 6;
            if (Math.abs(wk - kk) < Tk) {
              wk = kk + (Math.sign(wk - kk) || 1) * Tk, wk > jk && (wk = kk - Tk), wk < Rk && (wk = kk + Tk)
            }
            return wk
          }(rk.current);
          rk.current = wk, jk.current = Date.now(), Ak(kk, Rk, wk, Yk, !0)
        };
        if (!wk.current) {
          const kk = () => {
            Qk.current.length > 0 && yk(), 0 === Qk.current.length && (clearInterval(wk.current), wk.current = null)
          };
          wk.current = setInterval(kk, 200), jk.current + 200 < Date.now() && kk()
        }
        for (; Qk.current.length > 4;) yk()
      })), (0, ck.e)("forceFlyingMiddleMessage", (kk => {
        let {
          content: Rk,
          UR: jk,
          angle: rk,
          AR: Yk
        } = kk;
        Ak(Rk, jk, rk, Yk, !0)
      })), (0, Yk.useEffect)((() => () => {
        clearInterval(wk.current), wk.current = null;
        for (const Rk of kk.current) clearTimeout(Rk.removeTimeout)
      }), []), (0, YY.e)(kk.current.some((kk => kk.isMessage))), (0, Uk.jsx)("div", {
        className: "FlyingMiddleTextWrapper",
        children: kk.current.map((kk => {
          const {
            id: Rk,
            content: jk,
            UR: rk,
            AR: Yk,
            angle: Qk
          } = kk;
          return kk.pos || (kk.pos = function(kk, Rk) {
            const jk = 50 / (kk ** .7 * .35);
            return {
              x: jk * Math.sin(Rk),
              y: -jk * Math.cos(Rk)
            }
          }(rk, Qk)), (0, Uk.jsx)(EY, {
            className: "FlyingMiddleText",
            classNames: "FlyingMiddleText",
            timeout: Yk,
            enterActiveStyle: {
              transform: `translate(${kk.pos.x}vw, ${kk.pos.y}vh)`,
              transition: `transform ${Yk}ms ease-out`
            },
            children: (0, Uk.jsx)("div", {
              children: (0, Uk.jsx)(yk.e, {
                text: jk
              })
            })
          }, Rk)
        }))
      })
    }));

    function EY(kk) {
      let {
        children: Rk,
        className: jk,
        classNames: rk,
        timeout: Qk,
        enterActiveStyle: wk
      } = kk;
      const [Tk, ck] = (0, Yk.useState)(!1), [yk, Ak] = (0, Yk.useState)(!1), Ck = (0, Yk.useRef)(null);
      return (0, Yk.useEffect)((() => {
        ck(!0)
      }), []), (0, Uk.jsx)(jY.b, {
        className: jk,
        classNames: rk || jk,
        in: Tk,
        timeout: Qk,
        nodeRef: Ck,
        onEntering: () => {
          Ak(!0)
        },
        children: (0, Yk.cloneElement)(Rk, {
          ref: Ck,
          style: yk && wk || void 0
        })
      })
    }
    var GY = jk(42236);

    function LY() {
      var kk, Rk;
      const jk = (0, ek.i)("health"),
        rk = null !== (kk = null === (Rk = (0, lk.i)("_spectatorHud")) || void 0 === Rk ? void 0 : Rk.watchingId) && void 0 !== kk ? kk : null;
      return (0, Uk.jsxs)("div", {
        className: "BottomScreenStatBarList",
        children: [(0, Uk.jsx)(GY.e, {
          placement: "statBars"
        }), (0, Uk.jsx)(DY, {
          actualValue: jk.shield,
          maxValue: jk.maxShield,
          hideAtValue: 0,
          icon: "shield",
          className: "ShieldBar"
        }), (0, Uk.jsx)(DY, {
          actualValue: jk.health,
          maxValue: jk.maxHealth,
          icon: "heart",
          className: "HealthBar",
          outline: (Yk = jk.health, Qk = jk.maxHealth, null !== Yk && null !== Qk && Qk > 0 && Yk > 0 && Math.ceil(Yk) < .2 * Qk && (0, Uk.jsx)(bY, {
            health: jk.health
          }, null !== rk && void 0 !== rk ? rk : ""))
        })]
      });
      var Yk, Qk
    }

    function DY(kk) {
      let {
        actualValue: Rk,
        maxValue: jk,
        hideAtValue: rk,
        icon: Yk,
        className: Qk,
        outline: wk
      } = kk;
      return (0, pk.f)(), null === Rk || null === jk || Rk === rk || jk === rk ? null : (0, Uk.jsxs)("div", {
        className: "BottomScreenStatBarWrapper",
        children: [(0, Uk.jsxs)("div", {
          className: "BottomScreenStatBarBackground",
          children: [(0, Uk.jsx)("div", {
            className: `BottomScreenStatBar ${Qk}`,
            style: {
              transform: `scaleX(${Math.max(Rk/jk,0)})`,
              transformOrigin: "left center"
            }
          }), (0, Uk.jsxs)("div", {
            className: "BottomScreenStatBarText SmallTextBold",
            children: [(0, Uk.jsx)(Nk.e, {
              name: Yk
            }), ` ${Math.ceil(Rk)}/${jk}`]
          })]
        }), wk]
      })
    }

    function bY(kk) {
      let {
        health: Rk
      } = kk;
      const [jk, rk] = (0, Yk.useState)({
        health: Rk,
        hits: 0
      });
      return Rk !== jk.health && rk({
        health: Rk,
        hits: Rk < jk.health ? jk.hits + 1 : jk.hits
      }), (0, Uk.jsx)("div", {
        className: "LowHealthOutline"
      }, jk.hits)
    }
    var BY = jk(39079),
      IY = jk(6988),
      dY = jk(138),
      lY = jk(1606),
      SY = jk(5668),
      qY = jk(1970),
      nY = jk(1787),
      KY = jk(6430),
      aY = jk(3436),
      pY = jk(2633),
      zY = jk(3027),
      FY = jk(147),
      HY = jk(6534),
      ZY = jk(835);

    function oY(kk, Rk) {
      let {
        shownName: jk,
        lifeformType: rk
      } = kk;
      return null !== jk ? jk : null !== rk ? Rk(`lifeform:${(0,mk.Qd)(rk)}`) : null
    }
    var tY = jk(5307),
      XY = jk(5323),
      xY = jk(6618),
      JY = jk(5128),
      NY = jk(5147),
      vY = jk(39257),
      fY = jk(5105);

    function iY(kk) {
      let {
        config: Rk,
        track: jk,
        xp: rk,
        tileState: Yk
      } = kk;
      const {
        t: Qk
      } = (0, qk.D)(), Tk = (0, Bk.d)().userContext.getOwnedCosmeticPacks(), ck = (0, JY.h)(Rk, rk), yk = (0, JY.l)(Rk, rk), Ak = ck < Rk.tierCount ? ck + 1 : null, Ck = Math.min(4, Rk.tierCount), Ek = Math.max(1, Math.min(ck - 1, Rk.tierCount - Ck + 1)), Gk = null !== Ak ? Ak - Ek : ck - Ek, Lk = null !== Ak && Ak > Ek ? Ak - Ek : Gk + 1, Dk = yk.xpForNextTier - yk.xpIntoTier, bk = yk.xpForNextTier > 0 ? yk.xpIntoTier / yk.xpForNextTier : 1, Ik = {
        "--road-cols": Ck,
        "--road-fill": Gk,
        "--road-chip": Lk
      }, dk = [];
      for (let wk = 0; wk < Ck; wk++) dk.push(Ek + wk);
      return (0, Uk.jsxs)("div", {
        className: "SeasonPassRoad",
        style: Ik,
        children: [(0, Uk.jsxs)("div", {
          className: "SeasonPassRoadColumns",
          children: [(0, Uk.jsx)("div", {
            className: "SeasonPassRoadLine"
          }), (0, Uk.jsx)("div", {
            className: "SeasonPassRoadLine SeasonPassRoadLineFill"
          }), dk.map((kk => (0, Uk.jsxs)("div", {
            className: wk()("SeasonPassRoadColumn", {
              SeasonPassRoadColumnEarning: kk === Ak,
              SeasonPassRoadColumnAhead: null !== Ak && kk > Ak
            }),
            children: [(0, Uk.jsx)(NY.d, {
              reward: (0, JY.d)(Rk, {
                tier: kk,
                track: jk
              }),
              tileState: Yk(kk),
              track: jk,
              size: "small",
              ownedSuperGems: (0, fY.k)(Rk, {
                tier: kk,
                track: jk
              }, Tk)
            }), (0, Uk.jsx)(vY.b, {
              tier: kk,
              state: kk === Ak ? "earning" : kk <= ck ? "reached" : "locked",
              progress: bk,
              size: "small"
            })]
          }, kk))), null !== Ak && (0, Uk.jsx)("span", {
            className: "SeasonPassRoadChip SmallTextBold",
            children: Qk("seasonPass:xpToGo", {
              xp: Dk
            })
          })]
        }), Ek + Ck - 1 < Rk.tierCount && (0, Uk.jsxs)("span", {
          className: "SeasonPassRoadEnd SmallTextBold",
          children: ["\u2026 ", Rk.tierCount]
        })]
      })
    }
    var VY = jk(5119);
    const sY = (0, Yk.memo)((function() {
      const {
        t: kk
      } = (0, qk.D)(), Rk = (0, xY.d)(), jk = (0, XY.i)("listen");
      if (null === Rk || Rk.seasonPassRoomXp <= 0) return null;
      const rk = "loaded" === jk.status ? jk.view : null,
        Yk = rk ? rk.config : (0, VY.c)(),
        Qk = XY.e.getProvisionalXp(Rk),
        wk = Rk.seasonPassLifeXp > 0 ? kk("seasonPass:xpThisLife", {
          xp: Rk.seasonPassLifeXp
        }) : kk("seasonPass:xpSinceJoined", {
          xp: Rk.seasonPassRoomXp
        }),
        Tk = rk ? (0, tY.i)(rk) : null;
      return (0, Uk.jsxs)(lY.b, {
        level: 3,
        surface: "panel",
        className: "SeasonPassRespawnBanner",
        children: [(0, Uk.jsxs)("div", {
          className: "SeasonPassRespawnBannerGained FullyFancyText",
          children: [wk, Tk && (0, Uk.jsxs)("span", {
            className: "SeasonPassRespawnBannerBoost",
            children: [(0, Uk.jsx)(Nk.e, {
              name: "angles-up"
            }), " ", kk("seasonPass:xpBoostMultiplier", {
              multiplier: Tk.multiplier
            })]
          })]
        }), Yk && null !== Qk && (0, Uk.jsx)(uY, {
          config: Yk,
          view: rk,
          xp: Qk
        })]
      })
    }));

    function uY(kk) {
      var Rk;
      let {
        config: jk,
        view: rk,
        xp: Yk
      } = kk;
      const Qk = null !== rk && void 0 !== rk && rk.state.hasHyperRank ? "hyper" : "free",
        wk = rk ? {
          ...rk.state,
          xp: Math.max(Yk, rk.state.xp)
        } : null;
      return (0, Uk.jsx)(iY, {
        config: jk,
        track: Qk,
        xp: null !== (Rk = null === wk || void 0 === wk ? void 0 : wk.xp) && void 0 !== Rk ? Rk : Yk,
        tileState: kk => wk ? (0, tY.l)(jk, wk, {
          tier: kk,
          track: Qk
        }) : "locked"
      })
    }
    var PY = jk(6442),
      mY = jk(6444),
      hY = jk(5958),
      gY = jk(6665);

    function eY() {
      const {
        isUiHiddenByPostMatch: kk
      } = (0, dk.p)(["isUiHiddenByPostMatch"]), Rk = !0 === (0, gY.o)();
      return kk && Rk && (0, hY.k)()
    }
    const WY = "postMatchPlayInLobby";

    function OY() {
      Ek.l.EA(WY, null)
    }
    var MY = jk(42239);
    const kQ = {
        FallDamage: "respawnPage:diedFallDamage",
        VoidJump: "respawnPage:diedVoid",
        Lava: "respawnPage:diedLava",
        "Toxic Waste": "respawnPage:diedToxicWaste",
        "Poison Potion": "respawnPage:diedPoisoned",
        "Rotten Brain": "respawnPage:diedPoisoned"
      },
      RQ = (0, Yk.memo)((function() {
        var kk, Rk;
        const jk = (0, pk.c)(),
          rk = (0, Lk.useNavigatePreserveSearch)(),
          {
            t: Qk
          } = (0, qk.D)(),
          {
            loadingOverlayVisible: Tk
          } = (0, dk.p)(["loadingOverlayVisible"]),
          yk = (0, Mk.z)(),
          [Ak, Ck] = (0, Yk.useState)(!1),
          [Ek, Dk] = (0, Yk.useState)(!0),
          [bk, Bk] = (0, Yk.useState)(null),
          Ik = (0, ik.b)();
        (0, ck.e)(FR.b, Ik);
        const Sk = (0, FR.A)(),
          nk = (0, FR.r)(),
          Kk = (0, MY.c)(),
          ak = (0, lk.i)("respawnButtonText"),
          zk = (0, lk.i)("usePlayAgainButton"),
          Fk = (0, lk.i)("useRespawnButton"),
          {
            gameNameWithVariation: Hk
          } = (0, ek.i)("connectedGame"),
          Zk = (0, Yk.useRef)(pY.c.get("secsToRespawn")),
          tk = (0, Yk.useRef)(Gk.gameBridge.latest("localPlayerAlive")),
          Xk = (0, Yk.useRef)(pY.c.get("secsToRespawn")),
          xk = (0, Yk.useRef)(pY.c.get("autoRespawn")),
          Jk = (0, Yk.useRef)(null);
        (0, Yk.useEffect)((() => () => {
          clearInterval(Jk.current)
        }), []);
        const vk = (0, Yk.useRef)(0),
          fk = (0, Yk.useRef)(0),
          [Vk, sk] = (0, Yk.useState)(!1),
          [uk, Pk] = (0, Yk.useState)(!1),
          mk = (0, Yk.useRef)(!1),
          hk = (0, Yk.useRef)(null),
          gk = kk => {
            mk.current = kk, Pk(kk), kk || (clearTimeout(hk.current), hk.current = null)
          };
        (0, Yk.useEffect)((() => () => {
          clearTimeout(hk.current)
        }), []);
        const Wk = (0, Yk.useRef)(null),
          Ok = (0, Yk.useRef)(null),
          kR = (0, Yk.useRef)(null);
        (0, lk.h)("secsToRespawn", (kk => {
          console.log("Received new secsToRespawn with", kk, "and current canRespawn value of ", xk.current), Xk.current = kk, YR()
        })), (0, lk.h)("autoRespawn", (kk => {
          console.log("Received autorespawn", kk, "current canRespawn value of ", Zk.current), xk.current = kk, YR()
        }));
        const RR = kk => {
          console.log("Updating respawn component from localPlayerAliveSet. isAlive:", kk), kk || vk.current++, tk.current = kk, YR()
        };
        (0, ek.d)("localPlayerAliveSet", RR), (0, ck.e)(aY.E, (kk => {
          "connected" === kk && !tk.current && xk.current && Zk.current <= 0 && (fk.current = 0, wR())
        })), (0, ck.e)(WY, (() => {
          tk.current || xk.current || !pY.c.get("useRespawnButton") || (gk(!0), QR(1e3 * Math.max(Zk.current, 0)), Zk.current <= 0 && wR())
        })), (0, Yk.useEffect)((() => {
          const kk = Gk.gameBridge.latest("localPlayerAlive");
          kk === tk.current ? (console.log("Updating respawn component from initial mount"), YR()) : RR(kk)
        }), []), (0, Yk.useEffect)((() => {
          if (Ak) return dk.c.set({
            deathScreenShown: !0
          }), () => {
            dk.c.set({
              deathScreenShown: !1
            })
          }
        }), [Ak]), (0, Yk.useEffect)((() => {
          if (Ak) {
            sk(!1);
            const kk = setTimeout((() => {
              sk(!0)
            }), 600);
            return () => {
              clearTimeout(kk)
            }
          }
          return () => {}
        }), [Ak]);
        (0, ek.d)("kill", (kk => {
          let {
            killer: Rk,
            victim: jk,
            withItem: rk
          } = kk;
          if (!jk.local) return;
          const Yk = ((kk, Rk) => {
            if (kk.local) {
              const kk = kQ[Rk];
              return kk ? Qk(kk) : null
            }
            const jk = oY(kk, Qk);
            return jk ? Qk("respawnPage:killedBy", {
              name: jk
            }) : null
          })(Rk, rk);
          Yk && Bk({
            text: Yk,
            deathCount: tk.current ? vk.current + 1 : vk.current
          })
        }));
        const jR = () => {
            Ak && xk.current && tk.current && Vk && Ck(!1)
          },
          rR = Ak && xk.current && tk.current && Vk && !Tk;
        (0, ck.e)("usedKeyboard", (() => {
          jR()
        })), (0, mY.c)("respawn", rR, jR);
        const YR = () => {
            Dk(Xk.current >= 3 || !xk.current), tk.current ? (clearInterval(Jk.current), Jk.current = null, mk.current && gk(!1), xk.current && !(0, FR.h)() ? Ik() : Ck(!1)) : (Ck(!0), Zk.current = Xk.current, Ik(), console.log("Running respawn stats updated", xk.current, Zk.current), xk.current && Zk.current <= 0 && wR(), clearInterval(Jk.current), Zk.current > 0 && (Jk.current = setInterval((() => {
              Zk.current = Math.max(Zk.current - 1, 0), Ik(), Zk.current <= 0 && (clearInterval(Jk.current), Jk.current = null, (pY.c.get("autoRespawn") || mk.current) && wR())
            }), 1e3)))
          },
          QR = function() {
            let kk = arguments.length > 0 && void 0 !== arguments[0] ? arguments[0] : 0;
            mk.current && (clearTimeout(hk.current), hk.current = setTimeout((() => {
              mk.current && !tk.current && gk(!1)
            }), 5e3 + kk))
          },
          wR = () => {
            if (Date.now() - fk.current > 1e3) {
              const kk = () => {
                Gk.gameBridge.send("respawn", null), fk.current = Date.now(), QR()
              };
              pY.c.get("autoRespawn") ? kk() : (clearTimeout(hk.current), hk.current = null, (0, nY.sb)((() => {
                kk()
              }), "video_respawn"))
            } else QR()
          },
          TR = (0, Yk.useMemo)((() => {
            var kk;
            return null === (kk = (0, FY.m)(Hk)) || void 0 === kk ? void 0 : kk.otherGameLinksOnRespawnPage
          }), [Hk]),
          cR = 0 === Zk.current,
          yR = (null === bk || void 0 === bk ? void 0 : bk.deathCount) === vk.current ? bk.text : null,
          UR = eY(),
          AR = !1 === (0, gY.o)(),
          CR = null === (0, lk.i)("postMatchReport"),
          [ER, GR] = (0, Yk.useState)(!1),
          [LR, DR] = (0, Yk.useState)(UR);
        LR !== UR ? (DR(UR), GR(!UR && CR)) : ER && Ak && GR(!1), (0, Yk.useEffect)((() => {
          if (!ER) return;
          const kk = setTimeout((() => {
            GR(!1)
          }), 3e3);
          return () => {
            clearTimeout(kk)
          }
        }), [ER]);
        const bR = UR || ER && !Ak && !tk.current || uk,
          BR = (Ak && Ek || bR) && !Tk,
          IR = function(kk, Rk) {
            const {
              isUiHiddenByPostMatch: jk
            } = (0, dk.p)(["isUiHiddenByPostMatch"]), rk = eY(), [Qk, wk] = (0, Yk.useState)(!1), [Tk, ck] = (0, Yk.useState)(!1);
            !Qk && kk && rk && wk(!0), !Tk || Qk && !jk ? Qk && Tk && !kk && wk(!1) : ck(!1);
            const yk = Qk && !jk && !Tk && !Rk;
            return (0, Yk.useEffect)((() => {
              if (!yk) return;
              const kk = setTimeout((() => {
                ck(!0)
              }), 1e4);
              return () => {
                clearTimeout(kk)
              }
            }), [yk]), Qk
          }(BR, Tk),
          dR = yk && rR && null !== (kk = null === (Rk = (0, hR.c)()) || void 0 === Rk ? void 0 : Rk.getBoundButton("menuConfirm")) && void 0 !== kk ? kk : null,
          lR = (kk, Rk) => Qk("respawnPage:actionInSeconds", {
            action: kk,
            seconds: Rk
          }),
          SR = kk => cR ? kk : lR(kk, Zk.current),
          qR = kk => {
            const Rk = Xk.current;
            return (0, Uk.jsx)("span", {
              className: "RespawnActionLabel",
              "data-fit": Rk > 0 ? lR(kk, Rk) : kk,
              children: (0, Uk.jsx)("span", {
                children: SR(kk)
              })
            })
          },
          nR = (0, Uk.jsxs)(Uk.Fragment, {
            children: [null === dR && (tk.current ? Qk("respawnPage:pressAnywhereToContinue") : cR ? Qk("respawnPage:respawning") : SR(Qk("general:respawn"))), null !== dR && (0, Uk.jsx)(PY.e, {
              text: Qk("controller:screensPressToContinue", {
                button: PY.f
              }),
              glyph: dR,
              className: "AutoRespawnContinueGlyph"
            })]
          });
        return (0, Uk.jsx)(BY.b, {
          showing: Ak && !uk,
          globallyUniqueKey: "RespawnComponent",
          alwaysMountChildren: !0,
          children: (0, Uk.jsx)(KY.e, {
            show: Ak || bR,
            className: wk()({
              RespawnFramingPostMatch: bR,
              RespawnBannerTail: bR && !UR,
              RespawnOverGameResults: AR
            }),
            "data-holds-camera-keeper": "",
            children: (0, Uk.jsxs)(IY.e, {
              close: () => {
                Ck(!1)
              },
              togglePointerLock: !1,
              closeOnPressBackground: !1,
              className: "RespawnBackgroundScreen",
              padLayerKind: xk.current || Tk || uk ? null : "death",
              padBackCloses: !1,
              cameraKeeper: !0,
              children: [(0, ZY.is99NightsCrazyGamesBundle)() && (0, Uk.jsx)(qY.c, {
                onClick: zY.f,
                children: Qk("homePage:backToGames")
              }), (0, Uk.jsxs)("div", {
                className: "RespawnContainer",
                onClick: jR,
                children: [(0, Uk.jsxs)("div", {
                  className: "RespawnTop",
                  children: [(0, Uk.jsx)("div", {
                    ref: Ok,
                    className: "RespawnSideSquareBannerDiv",
                    children: jk[0] > 925 && (0, hY.k)() && (0, Uk.jsx)(SY.d, {
                      info: {
                        adType: "square",
                        adId: 1,
                        adAlias: "banner_respawn_1"
                      },
                      sizeInfo: {
                        parentRef: Ok
                      },
                      showing: BR,
                      keepsAd: IR,
                      horizontalAlign: "start",
                      extraContrastBackgroundBox: "left",
                      noFillShowBloxdAdProbability: 0
                    })
                  }), (0, Uk.jsx)("div", {
                    className: "RespawnMainContent",
                    children: (0, Uk.jsxs)(lY.b, {
                      level: 3,
                      surface: "page",
                      className: wk()("RespawnMainContentInner", {
                        RespawnMainContentInnerPad: yk
                      }),
                      children: [xk.current && (null === Sk || void 0 === Sk ? void 0 : Sk({
                        secondsLeft: Zk.current,
                        totalSeconds: Xk.current,
                        alive: tk.current,
                        showing: Ak,
                        status: nR
                      })), xk.current && !Sk && (0, Uk.jsxs)("div", {
                        className: "AutoRespawnDeathInfo",
                        children: [(0, Uk.jsxs)("div", {
                          className: "AutoRespawnDeathTitle FullyFancyText",
                          children: [(0, Uk.jsx)(Nk.e, {
                            name: "skull",
                            className: "AutoRespawnDeathIcon"
                          }), Qk("respawnPage:youDied")]
                        }), (0, Uk.jsx)("div", {
                          className: "AutoRespawnDeathCause FullyFancyText",
                          children: nR
                        }), yR && (0, Uk.jsx)("div", {
                          className: "AutoRespawnStatus",
                          children: yR
                        })]
                      }), !xk.current && (KR = (0, Uk.jsxs)(Uk.Fragment, {
                        children: [(0, Uk.jsxs)("div", {
                          className: wk()("RespawnPageButtons", {
                            RespawnPageButtonsVertical: !TR
                          }),
                          children: [zk && (0, Uk.jsx)(qY.j, {
                            className: "RespawnPageButton",
                            padDefaultFocus: !0,
                            onClick: Kk,
                            disabled: !cR || !Vk,
                            touchPressOn: "pointerup",
                            children: qR(Qk("respawnPage:playAgain"))
                          }), Fk && (0, Uk.jsx)(qY.d, {
                            className: "RespawnPageButton",
                            onClick: wR,
                            padDefaultFocus: !zk,
                            padBack: "sessionBasedGame:stayInLobby" === ak,
                            disabled: !cR || !Vk,
                            touchPressOn: "pointerup",
                            children: qR(Qk(ak))
                          }), !(0, ZY.is99NightsCrazyGamesBundle)() && (0, Uk.jsx)(qY.T, {
                            className: "RespawnPageButton",
                            onClick: zY.f,
                            disabled: !cR || !Vk,
                            touchPressOn: "pointerup",
                            children: qR(Qk("respawnPage:exitGame"))
                          })]
                        }), TR && (0, Uk.jsxs)("div", {
                          className: "RespawnPageOtherGames",
                          children: [(0, Uk.jsx)("div", {
                            className: "RespawnPanelSectionTitle",
                            children: Qk("respawnPage:orTry")
                          }), (0, Uk.jsx)("div", {
                            className: "RespawnPageOtherGameThumbnails",
                            children: TR.map((kk => (0, Uk.jsx)(HY.e, {
                              source: {
                                type: "game",
                                gameNameWithVariation: kk
                              },
                              disabled: !cR || !Vk,
                              gameWidth: "13rem",
                              hideDescription: !0,
                              hideFavourites: !0,
                              hideCcu: !0,
                              onClick: () => {
                                (0, dk.m)("inGameReplay"), rk((0, dY.e)(kk))
                              }
                            }, kk)))
                          })]
                        })]
                      }), nk ? nk(KR, Ak) : KR), Ak && (0, Uk.jsx)(sY, {})]
                    })
                  }), (0, Uk.jsx)("div", {
                    ref: kR,
                    className: "RespawnSideSquareBannerDiv"
                  })]
                }), (0, Uk.jsx)("div", {
                  ref: Wk,
                  className: "RespawnBottom",
                  children: (0, hY.k)() && (0, Uk.jsx)(SY.d, {
                    info: {
                      adType: "leaderboard",
                      adId: 1,
                      adAlias: "banner_respawn_2"
                    },
                    sizeInfo: {
                      parentRef: Wk
                    },
                    showing: BR,
                    keepsAd: IR,
                    verticalAlign: "end",
                    extraContrastBackgroundBox: "bottom",
                    noFillShowBloxdAdProbability: 1
                  })
                })]
              })]
            })
          })
        });
        var KR
      }));

    function jQ(kk) {
      let {
        children: Rk
      } = kk;
      return (0, ek.h)("connectedGame", (kk => kk.replay)) ? null : (0, Yk.createElement)(Yk.Fragment, null, Rk)
    }
    var rQ = jk(39285),
      YQ = jk(4929),
      QQ = jk(42241),
      wQ = jk(42249),
      TQ = jk(4260),
      cQ = jk(42255),
      yQ = jk(7047);

    function UQ(kk) {
      let {
        view: Rk
      } = kk;
      const jk = (0, ek.i)("players"),
        rk = Rk.advanced,
        [Qk, Tk] = (0, Yk.useState)((() => new Set)),
        ck = Rk.groups.flatMap((kk => kk.rows)),
        Ak = (0, Yk.useRef)(null),
        {
          after: Ck
        } = (0, yQ.g)(Ak, "x");
      return (0, Uk.jsx)("div", {
        ref: Ak,
        className: wk()("PostMatchAdvanced", {
          MoreRight: Ck
        }),
        children: (0, Uk.jsxs)("table", {
          className: "PostMatchAdvancedTable",
          children: [(0, Uk.jsx)("thead", {
            children: (0, Uk.jsxs)("tr", {
              children: [(0, Uk.jsx)("th", {
                className: "PostMatchAdvancedCorner"
              }), ck.map((kk => {
                var Rk;
                const rk = (0, QQ.o)(kk, jk.byId);
                return (0, Uk.jsxs)("th", {
                  className: wk()("PostMatchAdvancedPlayer", {
                    IsLocal: kk.isLocal,
                    Left: !0 === kk.left
                  }),
                  style: {
                    "--teamColour": null !== (Rk = kk.colour) && void 0 !== Rk ? Rk : void 0
                  },
                  children: [(0, Uk.jsx)("span", {
                    className: "PostMatchAdvancedAvatar",
                    children: rk && (0, Uk.jsx)(TQ.d, {
                      cosmetics: rk
                    })
                  }), (0, Uk.jsx)("span", {
                    className: "PostMatchAdvancedName",
                    children: kk.name
                  }), (0, Uk.jsx)(wQ.b, {
                    row: kk
                  }), (0, Uk.jsx)(wQ.e, {
                    row: kk
                  })]
                }, kk.index)
              }))]
            })
          }), (0, Uk.jsx)("tbody", {
            children: rk.map((kk => {
              const Rk = Qk.has(kk.key);
              return (0, Uk.jsxs)(Yk.Fragment, {
                children: [(0, Uk.jsx)("tr", {
                  className: "PostMatchAdvancedSection",
                  children: (0, Uk.jsx)("th", {
                    colSpan: ck.length + 1,
                    children: (0, Uk.jsxs)("button", {
                      type: "button",
                      className: "PostMatchAdvancedSectionToggle SmallTextBold",
                      "aria-expanded": !Rk,
                      onClick: () => {
                        const jk = new Set(Qk);
                        Rk ? jk.delete(kk.key) : jk.add(kk.key), Tk(jk)
                      },
                      children: [(0, Uk.jsx)(Nk.e, {
                        name: "angle-down",
                        className: wk()("PostMatchAdvancedChevron", {
                          Folded: Rk
                        })
                      }), (0, Uk.jsx)(yk.e, {
                        text: kk.label
                      })]
                    })
                  })
                }), !Rk && kk.columns.map((kk => (0, Uk.jsxs)("tr", {
                  children: [(0, Uk.jsx)("th", {
                    className: "PostMatchAdvancedStat",
                    children: (0, Uk.jsx)(cQ.d, {
                      column: kk
                    })
                  }), ck.map((Rk => {
                    var jk;
                    return (0, Uk.jsx)("td", {
                      className: wk()({
                        IsLocal: Rk.isLocal,
                        Left: !0 === Rk.left
                      }),
                      children: (null !== (jk = Rk.stats[kk.key]) && void 0 !== jk ? jk : 0).toLocaleString()
                    }, Rk.index)
                  }))]
                }, kk.key)))]
              }, kk.key)
            }))
          })]
        })
      })
    }
    var AQ = jk(42260),
      CQ = jk(39332),
      EQ = jk(6670);
    const GQ = (0, Yk.lazy)((() => (0, YQ.e)(Promise.all([jk.e(328), jk.e(327)]).then((() => jk(55277))), (kk => kk.PostMatchWinners)))),
      LQ = {
        victory: "postMatch:victory",
        defeat: "postMatch:defeat",
        draw: "postMatch:draw",
        coop: "postMatch:gameOver",
        over: "postMatch:matchOver"
      },
      DQ = (0, Yk.memo)((function() {
        var kk;
        const Rk = (0, lk.i)("postMatchReport"),
          jk = (0, gY.o)(),
          rk = (0, rQ.c)(),
          Qk = !0 === jk && !rk,
          [wk, Tk] = (0, Yk.useState)(null),
          {
            isUiHidden: ck
          } = (0, dk.p)(["isUiHidden"]),
          yk = null !== Rk && Qk && wk !== Rk.matchKey && !ck,
          Ak = null !== (kk = null === Rk || void 0 === Rk ? void 0 : Rk.matchKey) && void 0 !== kk ? kk : null,
          Ck = (0, Yk.useRef)({
            key: null,
            at: 0
          });
        null !== Ak && Ck.current.key !== Ak && (Ck.current = {
          key: Ak,
          at: performance.now()
        });
        const Ek = (0, lk.i)("postMatchLobby"),
          Gk = (0, Yk.useRef)({
            lobby: null,
            at: 0
          });
        return Gk.current.lobby !== Ek && (Gk.current = {
          lobby: Ek,
          at: performance.now()
        }), (0, Yk.useEffect)((() => {
          null === Ak ? (0, gY.g)() : (0, gY.d)(Ak)
        }), [Ak]), (0, Yk.useEffect)((() => {
          null !== Ak && void 0 !== jk && (0, gY.k)(Ak, jk)
        }), [Ak, jk]), (0, CQ.o)(yk), (0, CQ.e)(yk), (0, Uk.jsx)(BY.b, {
          showing: yk,
          globallyUniqueKey: "PostMatchScreen",
          children: yk && null !== Rk && (0, Uk.jsx)(BQ, {
            lA: Rk,
            arrivedAt: Ck.current.at,
            lobbyStartsAt: bQ(Ek, Gk.current.at),
            close: () => {
              Tk(Rk.matchKey)
            }
          }, Rk.matchKey)
        })
      }));

    function bQ(kk, Rk) {
      if (null !== kk) return kk.neverStarts ? "never" : null === kk.startsInMs ? null : Rk + kk.startsInMs
    }

    function BQ(kk) {
      let {
        lA: Rk,
        arrivedAt: jk,
        lobbyStartsAt: rk,
        close: Qk
      } = kk;
      const Tk = (0, ek.i)("players"),
        ck = (0, Yk.useMemo)((() => {
          var kk;
          return (0, QQ.d)(Rk, null !== (kk = Tk.localId) && void 0 !== kk ? kk : null)
        }), [Rk, Tk.localId]),
        yk = (0, AQ.h)("number" === typeof rk ? rk : jk + 1e3 * Rk.secsUntilLobby),
        Ak = "number" === typeof rk,
        [Ck] = (0, Yk.useState)((() => performance.now())),
        Ek = (0, Yk.useRef)({
          soon: Ak,
          at: 0
        });
      Ek.current.soon !== Ak && (Ek.current = {
        soon: Ak,
        at: performance.now()
      });
      const Gk = (0, CQ.j)(Ck),
        Lk = (0, CQ.k)(Ek.current.at),
        [Dk, bk] = (0, Yk.useState)(!1),
        Bk = ck.advanced.length > 0,
        Ik = eY(),
        lk = function() {
          const [kk] = (0, pk.c)();
          return kk > 925
        }(),
        {
          isTouchScreen: Sk
        } = (0, dk.p)(["isTouchScreen"]),
        qk = ck.winners.length > 0 && !Dk;
      return (0, Uk.jsx)(IY.e, {
        close: Qk,
        togglePointerLock: !1,
        closeOnPressBackground: !1,
        className: wk()("PostMatchScreen", `Result-${ck.result}`, {
          WithBanners: Ik,
          WithSideBanner: Ik && lk,
          TouchScreen: Sk
        }),
        padBackCloses: !0,
        cameraKeeper: !0,
        centerChildren: !1,
        children: (0, Uk.jsxs)("div", {
          className: "PostMatchLayout",
          children: [(0, Uk.jsxs)("div", {
            className: "PostMatchHeader",
            children: [(0, Uk.jsx)(lQ, {
              view: ck
            }), qk && (0, Uk.jsx)(Yk.Suspense, {
              fallback: null,
              children: (0, Uk.jsx)(GQ, {
                view: ck
              })
            }), (0, Uk.jsxs)("div", {
              className: "PostMatchHeaderSide",
              children: ["never" !== rk && (0, Uk.jsx)("div", {
                className: "PostMatchCountdown SmallTextBold",
                children: null === rk ? (0, Uk.jsx)(dQ, {}) : (0, Uk.jsx)(IQ, {
                  seconds: yk
                })
              }), (0, Uk.jsx)(qQ, {
                enabled: Gk,
                settled: Lk,
                close: Qk,
                inLobby: void 0 !== rk,
                startingSoon: Ak,
                advancedToggle: Bk ? {
                  open: Dk,
                  toggle: () => {
                    bk(!Dk)
                  }
                } : null
              }), (0, Uk.jsx)("div", {
                className: "PostMatchToastSlot",
                ref: EQ.c
              })]
            })]
          }), (0, Uk.jsxs)("div", {
            className: "PostMatchBody",
            children: [Dk && (0, Uk.jsx)(UQ, {
              view: ck
            }), !Dk && Rk.columns.length > 0 && (0, Uk.jsx)(wQ.g, {
              view: ck
            })]
          })]
        })
      })
    }

    function IQ(kk) {
      let {
        seconds: Rk
      } = kk;
      const {
        t: jk
      } = (0, qk.D)();
      return (0, Uk.jsx)(Uk.Fragment, {
        children: jk("postMatch:nextGameIn", {
          seconds: String(Rk)
        })
      })
    }

    function dQ() {
      const {
        t: kk
      } = (0, qk.D)();
      return (0, Uk.jsx)(Uk.Fragment, {
        children: kk("clientGameLobby:waiting")
      })
    }

    function lQ(kk) {
      var Rk;
      let {
        view: jk
      } = kk;
      const {
        t: rk
      } = (0, qk.D)(), {
        lA: Yk,
        result: Qk
      } = jk, wk = jk.winningGroup;
      return (0, Uk.jsxs)("div", {
        className: "PostMatchBanner",
        children: [(0, Uk.jsx)("div", {
          className: "PostMatchResult FullyFancyText",
          children: rk(LQ[Qk])
        }), (0, Uk.jsxs)("div", {
          className: "PostMatchSubline SmallTextBold",
          children: [null !== Yk.headline && (0, Uk.jsx)(yk.e, {
            text: Yk.headline
          }), null === Yk.headline && void 0 !== wk && (0, Uk.jsxs)("span", {
            children: [(0, Uk.jsx)(wQ.k, {
              lA: Yk,
              group: wk
            }), " ", rk(void 0 === (null === (Rk = Yk.teamLabels) || void 0 === Rk ? void 0 : Rk[wk.team]) ? "postMatch:teamWins" : "postMatch:sideWins")]
          }), null === Yk.headline && void 0 === wk && !Yk.teams && (0, Uk.jsx)(SQ, {
            view: jk
          })]
        })]
      })
    }

    function SQ(kk) {
      let {
        view: Rk
      } = kk;
      const {
        t: jk
      } = (0, qk.D)(), {
        local: rk
      } = Rk, Yk = Rk.rows.filter((kk => !0 !== kk.left)), Qk = Yk.find((kk => kk.won)), wk = Yk.filter((kk => !kk.isLocal));
      if (null !== rk && rk.won) {
        var Tk, ck;
        if (2 === Yk.length) return (0, Uk.jsx)("span", {
          children: jk("postMatch:youBeat", {
            name: null !== (Tk = null === (ck = wk[0]) || void 0 === ck ? void 0 : ck.name) && void 0 !== Tk ? Tk : ""
          })
        });
        if (Yk.length < 2) return null
      }
      return null !== rk && Yk.length > 2 && (0, QQ.h)(Rk.lA) ? (0, Uk.jsxs)("span", {
        children: [jk("postMatch:yourPlace", {
          place: String((0, QQ.l)(rk)),
          count: String(Rk.rows.length)
        }), !rk.won && void 0 !== Qk && ` \xb7 ${jk("postMatch:playerWins",{name:Qk.name})}`]
      }) : void 0 !== Qk ? (0, Uk.jsx)("span", {
        children: jk("postMatch:playerWins", {
          name: Qk.name
        })
      }) : null
    }

    function qQ(kk) {
      let {
        enabled: Rk,
        settled: jk,
        close: rk,
        inLobby: Yk,
        startingSoon: Qk,
        advancedToggle: wk
      } = kk;
      const {
        t: Tk
      } = (0, qk.D)(), ck = (0, MY.c)(), yk = (0, lk.i)("usePlayAgainButton");
      return (0, Uk.jsxs)("div", {
        className: "PostMatchActions",
        children: [null !== wk && (0, Uk.jsxs)(qY.e, {
          className: "PostMatchAction PostMatchAdvancedToggle",
          onClick: wk.toggle,
          analyticsClick: {
            id: "post_match.advanced",
            value: wk.open ? "close" : "open"
          },
          touchPressOn: "pointerup",
          children: [(0, Uk.jsx)(Nk.e, {
            name: wk.open ? "arrow-left" : "list"
          }), " ", Tk(wk.open ? "postMatch:backToResults" : "postMatch:advancedStats")]
        }), Qk && (0, Uk.jsx)(qY.j, {
          className: "PostMatchAction PostMatchPlayInLobby",
          onClick: () => {
            jk && (OY(), rk())
          },
          analyticsClick: jk ? {
            id: "post_match.play_in_lobby"
          } : void 0,
          padDefaultFocus: !0,
          disabled: !Rk,
          touchPressOn: "pointerup",
          children: Tk("postMatch:playInLobby")
        }), !Qk && (0, Uk.jsx)(qY.d, {
          className: "PostMatchAction",
          onClick: () => {
            jk && (Yk && OY(), rk())
          },
          analyticsClick: jk ? {
            id: "post_match.stay",
            value: Yk ? "respawn" : "close"
          } : void 0,
          padDefaultFocus: !yk,
          padBack: !Yk,
          disabled: !Rk,
          touchPressOn: "pointerup",
          children: Tk("sessionBasedGame:stayInLobby")
        }), !Qk && yk && (0, Uk.jsx)(qY.j, {
          className: "PostMatchAction",
          padDefaultFocus: !0,
          analyticsClick: jk ? {
            id: "post_match.play_again"
          } : void 0,
          onClick: () => {
            jk && ck()
          },
          disabled: !Rk,
          touchPressOn: "pointerup",
          children: Tk("respawnPage:playAgain")
        })]
      })
    }
    var nQ = jk(42264);
    const KQ = [{
        opacity: 1,
        transform: "scale(1.5)",
        offset: 0
      }, {
        opacity: 1,
        transform: "scale(1)",
        offset: .25
      }, {
        opacity: 0,
        transform: "scale(0.85)",
        offset: 1
      }],
      aQ = [{
        opacity: 1,
        transform: "scale(1.7)",
        offset: 0
      }, {
        opacity: 1,
        transform: "scale(1.1)",
        offset: .2
      }, {
        opacity: .9,
        transform: "scale(1)",
        offset: .5
      }, {
        opacity: 0,
        transform: "scale(0.85)",
        offset: 1
      }],
      pQ = {
        duration: 300,
        easing: "ease-out",
        fill: "forwards"
      },
      zQ = {
        duration: 400,
        easing: "ease-out",
        fill: "forwards"
      },
      FQ = (0, Yk.memo)((function() {
        const kk = (0, Yk.useRef)(null),
          Rk = (0, Yk.useRef)(null);

        function jk(jk) {
          var rk;
          let {
            YR: Yk,
            screenPos: Qk
          } = jk;
          const wk = kk.current;
          null === (rk = Rk.current) || void 0 === rk || rk.cancel(), wk.classList.remove("HitmarkerCrit"), Qk ? (wk.style.left = `${Qk.x}%`, wk.style.top = `${Qk.y}%`) : (wk.style.left = "50%", wk.style.top = "50%"), wk.style.rotate = 16 * (Math.random() - .5) + "deg", Yk && wk.classList.add("HitmarkerCrit");
          const Tk = wk.animate(Yk ? aQ : KQ, Yk ? zQ : pQ);
          Rk.current = Tk, Tk.onfinish = () => {
            wk.classList.remove("HitmarkerCrit")
          }
        }
        return (0, ck.e)("localGunHitmarker", (kk => {
          let {
            YR: Rk
          } = kk;
          jk({
            YR: Rk
          })
        })), (0, ck.e)("yourAttackHit", (kk => {
          let {
            YR: Rk,
            screenPos: rk
          } = kk;
          jk({
            YR: Rk,
            screenPos: dk.c.get("isTouchScreen") ? rk : void 0
          })
        })), (0, ck.e)("sendHitmarker", (kk => {
          let {
            YR: Rk,
            screenPos: rk
          } = kk;
          jk({
            YR: Rk,
            screenPos: rk
          })
        })), (0, Uk.jsxs)("div", {
          ref: kk,
          className: "Hitmarker",
          children: [(0, Uk.jsx)("div", {
            className: "HitmarkerBar"
          }), (0, Uk.jsx)("div", {
            className: "HitmarkerBar"
          }), (0, Uk.jsx)("div", {
            className: "HitmarkerBar"
          }), (0, Uk.jsx)("div", {
            className: "HitmarkerBar"
          })]
        })
      }));
    var HQ = jk(12591);

    function ZQ() {
      const kk = (0, Yk.useRef)(!0);
      return (0, ck.e)("localBlockMined", (() => {
        uj.d.play("blockMined")
      })), (0, ck.e)("yourAttackHit", (0, HQ.l)((() => {
        uj.d.play("hitLanded")
      }))), (0, ck.e)("localGunHitmarker", (() => {
        uj.d.play("hitLanded")
      })), (0, ck.e)("damagedByOtherPlayer", (0, HQ.l)((() => {
        uj.d.play("damageTaken")
      }))), (0, ek.d)("localPlayerAliveSet", (Rk => {
        !Rk && kk.current && uj.d.play("death"), kk.current = Rk
      })), null
    }
    var oQ = jk(4368),
      tQ = jk.n(oQ),
      XQ = jk(2668),
      xQ = jk(2650),
      JQ = jk(6308),
      NQ = jk(39112),
      vQ = jk(42278);
    const fQ = mk.Jd ? 7e7 : 7e3,
      iQ = tQ()("#ffffff").alpha(.5).string();

    function VQ(kk) {
      const Rk = (0, JQ.d)(kk);
      return void 0 !== Rk && "Gun" === (0, NQ.itemTypeOf)(Rk)
    }

    function sQ(kk) {
      if (!kk) return console.error(`Killfeed colour was ${kk}`), null;
      try {
        return tQ()(kk)
      } catch {
        return console.warn(`Killfeed colour ${kk} is not a colour`), null
      }
    }

    function uQ(kk) {
      return (0, HQ.e)(kk.id, (() => kk.local))
    }
    const PQ = "MeasuringRows",
      mQ = "OverTouchKeys";
    const hQ = (0, Yk.memo)((function() {
      const {
        t: kk
      } = (0, qk.D)(), Rk = (0, Yk.useRef)([]), jk = (0, ik.b)(), [rk, Qk] = (0, Yk.useState)(null), Tk = function(kk) {
        const [Rk, jk] = (0, Yk.useState)(0), rk = (0, Yk.useCallback)((kk => {
          const Rk = () => {
              var Rk, rk, Yk, Qk;
              kk.classList.add(PQ);
              const wk = [...kk.querySelectorAll(":scope > .IndividualKillWrapper")].map((kk => kk.getBoundingClientRect()));
              kk.classList.remove(PQ);
              const Tk = null !== (Rk = null === (rk = wk[0]) || void 0 === rk ? void 0 : rk.top) && void 0 !== Rk ? Rk : 0,
                ck = null !== (Yk = null === (Qk = wk.at(-1)) || void 0 === Qk ? void 0 : Qk.bottom) && void 0 !== Yk ? Yk : 0,
                yk = [];
              let Uk = 1 / 0,
                Ak = -1 / 0;
              for (let kk = wk.length - 1; kk >= 0; kk--) Uk = Math.min(Uk, wk[kk].left), Ak = Math.max(Ak, wk[kk].right), yk[kk] = {
                left: Uk,
                right: Ak
              };
              let Ck = 0;
              for (; Ck < wk.length;) {
                const kk = (0, DR.k)(yk[Ck].left, yk[Ck].right, Tk);
                if (null === kk || ck - (wk[Ck].top - Tk) <= kk - DR.f) break;
                Ck++
              }
              jk(Ck)
            },
            rk = document.querySelector(vQ.g),
            Yk = new ResizeObserver(Rk);
          return rk && Yk.observe(rk), Rk(), {
            layout: Rk,
            clear: () => {
              Yk.disconnect(), jk(0)
            }
          }
        }), []), Qk = (0, DR.s)(kk, rk);
        return (0, Yk.useLayoutEffect)((() => {
          Qk()
        })), (0, ck.e)(vQ.c, Qk), Rk
      }(rk);
      (0, ck.e)(wR.g, jk), (0, ek.d)("kill", (function(rk) {
        var Yk, Qk, wk, Tk, ck, yk, Uk, Ak, Ck, Ek;
        const {
          killer: Lk,
          victim: Dk,
          withItem: bk,
          killstreak: Bk
        } = rk, Ik = Rk.current;
        if (Ik.length >= 3) {
          const kk = Ik.shift();
          clearTimeout(kk.timeout)
        }
        const dk = Gk.gameBridge.latest("hiddenPlayerNames"),
          lk = (0, wR.l)(),
          Sk = sQ(Lk.colour),
          qk = sQ(Dk.colour),
          nk = {
            deadName: oY(Dk, kk),
            killerName: oY(Lk, kk),
            isFriend: {
              killer: (0, XQ.c)(Lk.realName, dk),
              dead: (0, XQ.c)(Dk.realName, dk)
            },
            withItem: bk,
            wasHeadshot: null !== Lk.id && null !== Dk.id && null !== (Yk = null === lk || void 0 === lk || null === (Qk = lk.headshot) || void 0 === Qk ? void 0 : Qk.call(lk, Lk.id, Dk.id)) && void 0 !== Yk && Yk,
            killstreakLabel: Bk >= 2 && null !== (wk = null === lk || void 0 === lk || null === (Tk = lk.streakLabel) || void 0 === Tk ? void 0 : Tk.call(lk, Bk)) && void 0 !== wk ? wk : null,
            killstreak: Bk,
            isLocal: uQ(Lk) || uQ(Dk),
            timeout: setTimeout((() => {
              Ik.shift(), jk()
            }), fQ),
            reactId: `${null!==(ck=Lk.id)&&void 0!==ck?ck:Lk.shownName}|${null!==(yk=Dk.id)&&void 0!==yk?yk:Dk.shownName}|${Date.now()}`,
            kill: rk,
            arrivedAt: performance.now(),
            killerBackground: null !== (Uk = null === Sk || void 0 === Sk ? void 0 : Sk.alpha(.5).string()) && void 0 !== Uk ? Uk : iQ,
            deadBackground: null !== (Ak = null === qk || void 0 === qk ? void 0 : qk.alpha(.5).string()) && void 0 !== Ak ? Ak : iQ,
            killerColour: null !== (Ck = null === Sk || void 0 === Sk ? void 0 : Sk.string()) && void 0 !== Ck ? Ck : null,
            deadColour: null !== (Ek = null === qk || void 0 === qk ? void 0 : qk.string()) && void 0 !== Ek ? Ek : null
          };
        Ik.push(nk), jk()
      })), (0, Yk.useEffect)((() => {
        const kk = Rk.current;
        return () => {
          for (; kk.length > 0;) {
            const {
              timeout: Rk
            } = kk.pop();
            clearTimeout(Rk)
          }
        }
      }), []);
      const yk = (0, wR.l)(),
        Ak = new Set(Rk.current.slice(0, Tk).map((kk => {
          let {
            reactId: Rk
          } = kk;
          return Rk
        })));
      return (0, Uk.jsx)("div", {
        ref: Qk,
        className: "Killfeed",
        children: Rk.current.map((kk => {
          var Rk, jk, rk;
          let {
            kill: Yk,
            arrivedAt: Qk,
            deadName: Tk,
            killerName: ck,
            withItem: Ck,
            wasHeadshot: Ek,
            killstreak: Gk,
            killstreakLabel: Lk,
            isLocal: Dk,
            killerBackground: bk,
            deadBackground: Bk,
            killerColour: Ik,
            deadColour: dk,
            reactId: lk,
            isFriend: Sk
          } = kk;
          const qk = null !== (Rk = null === yk || void 0 === yk || null === (jk = yk.mark) || void 0 === jk ? void 0 : jk.call(yk, Yk, Qk)) && void 0 !== Rk ? Rk : null;
          return (0, Uk.jsxs)(lY.b, {
            level: 3,
            className: wk()("IndividualKillWrapper SmallTextLight", null === qk || void 0 === qk ? void 0 : qk.className, {
              Local: Dk,
              [mQ]: Ak.has(lk)
            }),
            style: {
              "--killfeedBackground": `linear-gradient(90deg, ${bk} calc(100% - 10rem), ${Bk} 100%)`,
              "--killfeedKillerColour": null !== Ik && void 0 !== Ik ? Ik : void 0,
              "--killfeedDeadColour": null !== dk && void 0 !== dk ? dk : void 0
            },
            children: [Gk >= 2 && null === Lk && (0, Uk.jsx)("div", {
              className: "KillfeedKillstreak",
              children: (0, mk.K)(Gk)
            }), (0, Uk.jsx)("div", {
              className: "KillfeedKillerName",
              children: ck
            }), Sk.killer && (0, Uk.jsx)(xQ.d, {}), null !== Lk && (0, Uk.jsx)("div", {
              className: "KillfeedKillstreak",
              children: Lk
            }), (0, Uk.jsx)("div", {
              className: wk()("KillfeedItem", {
                Gun: VQ(Ck)
              }),
              children: (0, Uk.jsx)(Xk.c, {
                itemName: Ck,
                amount: 0,
                gunTransform: "scaleX(-1)",
                itemMarginTop: 0
              })
            }), Ek ? (0, Uk.jsx)(Nk.e, {
              name: "crosshairs",
              className: "3x KillfeedHeadshotIcon"
            }) : null, (null === qk || void 0 === qk ? void 0 : qk.tag) && (0, Uk.jsx)("div", {
              className: "KillfeedTag",
              children: qk.tag
            }), (0, Uk.jsx)("div", {
              className: "KillfeedDeadName",
              children: null !== (rk = null === qk || void 0 === qk ? void 0 : qk.victimName) && void 0 !== rk ? rk : Tk
            }), Sk.dead && (0, Uk.jsx)(xQ.d, {})]
          }, lk)
        }))
      })
    }));
    var gQ = jk(42272);
    const eQ = [WQ()];

    function WQ() {
      return {
        source: null,
        direction: null,
        MAk: null,
        timeout: void 0,
        writtenAngle: null
      }
    }

    function OQ(kk) {
      return eQ.find((Rk => null !== Rk.source && Rk.source === kk))
    }

    function MQ(kk) {
      clearTimeout(kk.timeout), kk.source = null, kk.direction = null, kk.writtenAngle = null, kk.MAk && (kk.MAk.style.rotate = "")
    }
    const kw = (0, Yk.memo)((function() {
      const [, kk] = (0, Yk.useReducer)((kk => kk + 1), 0);
      return (0, ck.e)("damagedByOtherPlayer", (Rk => {
        let {
          Mk: jk,
          direction: rk
        } = Rk;
        const Yk = jk || "nonDirectional",
          Qk = function(kk) {
            var Rk;
            const jk = null !== (Rk = OQ(kk)) && void 0 !== Rk ? Rk : eQ.find((kk => null === kk.source));
            if (jk) return jk;
            const rk = {
              source: null,
              direction: null,
              MAk: null,
              timeout: void 0,
              writtenAngle: null
            };
            return eQ.push(rk), rk
          }(Yk);
        clearTimeout(Qk.timeout), Qk.source = Yk, Qk.direction = rk, Qk.timeout = setTimeout((() => {
          MQ(Qk), kk()
        }), 800), kk()
      })), (0, ek.d)("kill", (Rk => {
        let {
          killer: jk,
          victim: rk
        } = Rk;
        const Yk = (0, HQ.e)(jk.id, (() => jk.local)) && OQ(rk.id);
        Yk && (MQ(Yk), kk())
      })), (0, Yk.useEffect)((() => {
        const kk = (0, gQ.d)("turnDamageIndicators", Rw);
        return () => {
          kk(), eQ.forEach(MQ)
        }
      }), []), (0, Uk.jsx)("div", {
        className: "DirectionalDamage",
        children: eQ.map(((kk, Rk) => (0, Uk.jsx)("div", {
          ref: Rk => {
            kk.MAk = Rk
          },
          className: wk()("DamageIndicator", {
            DamageIndicatorFullCircle: (0, GR.B)(kk.direction),
            DamageIndicatorIdle: null === kk.source
          })
        }, Rk)))
      })
    }));

    function Rw(kk) {
      for (const Rk of eQ) {
        if (null === Rk.source || (0, GR.B)(Rk.direction)) continue;
        const jk = Rk.direction - kk;
        jk !== Rk.writtenAngle && (Rk.writtenAngle = jk, Rk.MAk.style.rotate = `${jk}rad`)
      }
    }
    var jw = jk(42283),
      rw = jk(38745);
    const Yw = 20 * Math.PI / 180,
      Qw = new Map,
      ww = 25 * Math.PI / 180,
      Tw = Array.from({
        length: 6
      }, (() => ({
        kind: null,
        direction: 0,
        shownAt: 0,
        MAk: null,
        fade: null,
        timeout: void 0,
        writtenAngle: null,
        away: !1
      })));
    let yw = null,
      Uw = null,
      Aw = [];

    function Cw(kk) {
      const Rk = "combat" === kk.kind || "explosion" === kk.kind,
        jk = null !== Uw && null !== kk.writtenAngle && function(kk, Rk, jk, rk) {
          const Yk = Rk.width / 3.8,
            Qk = (rk ? .7 : .35) * Yk + 1,
            wk = (rk ? .175 : .1) * Yk + 1,
            Tk = Rk.width / 2 - wk,
            ck = Math.sin(kk),
            yk = Math.cos(kk),
            Uk = Rk.left + Rk.width / 2 + ck * Tk,
            Ak = Rk.top + Rk.height / 2 - yk * Tk,
            Ck = Math.abs(yk) * Qk + Math.abs(ck) * wk,
            Ek = Math.abs(ck) * Qk + Math.abs(yk) * wk;
          return jk.some((kk => Uk + Ck > kk.left - 2 && Uk - Ck < kk.right + 2 && Ak + Ek > kk.top - 2 && Ak - Ek < kk.bottom + 2))
        }(kk.writtenAngle, Uw, Aw, Rk);
      jk !== kk.away && kk.MAk && (kk.away = jk, kk.MAk.classList.toggle("SoundCueAway", jk))
    }
    let Ew = 0;

    function Gw(kk) {
      var Rk;
      clearTimeout(kk.timeout), null === (Rk = kk.fade) || void 0 === Rk || Rk.cancel(), kk.fade = null, kk.kind = null, kk.writtenAngle = null, kk.away = !1, kk.MAk && (kk.MAk.className = "SoundCue SoundCueIdle", kk.MAk.style.rotate = "")
    }

    function Lw(kk, Rk) {
      var jk, rk, Yk;
      const Qk = performance.now();
      if (Math.abs((0, jw.D)(Ew, Rk)) < Yw || Qk - (null !== (jk = Qw.get(kk)) && void 0 !== jk ? jk : -1 / 0) < 250) return;
      Qw.set(kk, Qk), null === (rk = yw) || void 0 === rk || rk();
      const wk = function(kk, Rk) {
          const jk = Tw.find((jk => jk.kind === kk && Math.abs((0, jw.D)(jk.direction, Rk)) < ww));
          if (jk) return jk;
          return Tw.find((kk => null === kk.kind)) || Tw.reduce(((kk, Rk) => Rk.shownAt < kk.shownAt ? Rk : kk))
        }(kk, Rk),
        Tk = wk.MAk;
      Tk && (clearTimeout(wk.timeout), null === (Yk = wk.fade) || void 0 === Yk || Yk.cancel(), wk.kind = kk, wk.direction = Rk, wk.shownAt = Qk, Tk.className = `SoundCue SoundCue-${kk}`, wk.away = !1, Dw(wk, Ew), Cw(wk), wk.fade = Tk.animate([{
        opacity: 1
      }, {
        opacity: 1,
        offset: .5
      }, {
        opacity: 0
      }], {
        duration: 1200,
        fill: "forwards"
      }), wk.timeout = setTimeout((() => {
        Gw(wk)
      }), 1200))
    }

    function Dw(kk, Rk) {
      const jk = kk.direction - Rk;
      jk !== kk.writtenAngle && kk.MAk && (kk.writtenAngle = jk, kk.MAk.style.rotate = `${jk}rad`, Cw(kk))
    }

    function bw(kk) {
      Ew = kk;
      for (const Rk of Tw) null !== Rk.kind && Dw(Rk, kk)
    }
    const Bw = (0, Yk.memo)((function() {
        const kk = (0, Yk.useRef)(null);
        return (0, Yk.useEffect)((() => {
          const Rk = kk.current,
            jk = () => {
              const {
                anywhere: kk,
                boxes: jk
              } = (0, YY.b)();
              Rk.classList.toggle("SoundDirectionsHidden", kk), Uw = Rk.getBoundingClientRect(), Aw = jk;
              for (const Rk of Tw) Cw(Rk)
            };
          let rk = 0;
          const Yk = () => {
            cancelAnimationFrame(rk), rk = requestAnimationFrame((() => {
              rk = requestAnimationFrame(jk)
            }))
          };
          jk(), yw = jk, window.addEventListener("resize", Yk);
          const Qk = (0, YY.g)(jk),
            wk = new ResizeObserver(jk);
          return wk.observe(Rk), () => {
            wk.disconnect(), Qk(), window.removeEventListener("resize", Yk), cancelAnimationFrame(rk), yw = null, Uw = null, Aw = []
          }
        }), []), (0, Yk.useEffect)((() => {
          const kk = (0, gQ.d)("turnSoundCues", bw),
            Rk = (0, rw.b)(Lw);
          return () => {
            Rk(), kk(), Tw.forEach(Gw), Qw.clear()
          }
        }), []), (0, Uk.jsx)("div", {
          ref: kk,
          className: "SoundDirections",
          children: Tw.map(((kk, Rk) => (0, Uk.jsx)("div", {
            ref: Rk => {
              kk.MAk = Rk
            },
            className: "SoundCue SoundCueIdle"
          }, Rk)))
        })
      })),
      Iw = (0, Yk.memo)((function() {
        const {
          clientEscMenuOptions: kk
        } = (0, dk.p)(["clientEscMenuOptions"]);
        return kk.showSoundDirections ? (0, Uk.jsxs)(Uk.Fragment, {
          children: [(0, Uk.jsx)(Bw, {}), (0, Uk.jsx)(dw, {})]
        }) : null
      })),
      dw = (0, Yk.memo)((function() {
        const [kk, Rk] = (0, Yk.useState)((() => {
          var kk;
          return null === (kk = Gk.gameBridge.latest("localPlayerAlive")) || void 0 === kk || kk
        }));
        return (0, ek.d)("localPlayerAliveSet", Rk), (0, YY.e)(!kk), null
      }));
    var lw = jk(41449);
    const Sw = (0, Yk.memo)((function() {
      const {
        clientEscMenuOptions: kk
      } = (0, dk.p)(["clientEscMenuOptions"]), Rk = kk.showTeamSymbols;
      return (0, Yk.useEffect)((() => {
        (0, lw.d)(Rk)
      }), [Rk]), null
    }));
    var qw = jk(42290),
      nw = jk(1663);
    const Kw = {},
      aw = (0, Yk.memo)((function() {
        const kk = (0, Yk.useRef)({}),
          [, Rk] = (0, Yk.useReducer)((kk => kk + 1), 0);
        (0, ck.e)("setDirectionArrow", (jk => {
          let {
            id: rk,
            position: Yk,
            style: Qk,
            text: wk,
            YY: Tk
          } = jk;
          const ck = kk.current,
            yk = Qk || Kw,
            Uk = wk,
            Ak = ck[rk];
          if (!Ak) return ck[rk] = {
            position: Yk,
            style: yk,
            text: Uk,
            shouldShowDistance: Tk,
            MAk: null,
            chevronElement: null,
            distanceElement: null,
            lastRenderedDist: -1,
            lastDistUpdateTime: 0,
            lastScreenX: NaN,
            lastScreenY: NaN,
            onScreen: void 0
          }, void Rk();
          const Ck = !wY()(Ak.style, yk) || !wY()(Ak.text, Uk) || Ak.shouldShowDistance !== Tk;
          Ak.position = Yk, Ak.style = yk, Ak.text = Uk, Ak.shouldShowDistance = Tk, Ck && Rk()
        })), (0, ck.e)("clearDirectionArrow", (jk => {
          let {
            id: rk
          } = jk;
          const Yk = kk.current;
          if (null === rk)
            for (const kk in Yk) delete Yk[kk];
          else delete Yk[rk];
          Rk()
        })), (0, Yk.useEffect)((() => {
          const Rk = kk.current,
            jk = (0, nw.$)((() => {
              ! function(kk) {
                const Rk = Gk.gameBridge.lookup("localPos", null),
                  jk = LR.b - pw,
                  rk = (0, LR.f)() - pw;
                for (const Yk in kk) {
                  const Qk = kk[Yk];
                  if (!Qk.MAk) continue;
                  const wk = Gk.gameBridge.lookup("screenPos", Qk.position),
                    Tk = wk.x - 50,
                    ck = wk.y - 50;
                  wk.x === Qk.lastScreenX && wk.y === Qk.lastScreenY || (Qk.lastScreenX = wk.x, Qk.lastScreenY = wk.y, Qk.MAk.style.translate = `${wk.x}vw ${wk.y}vh`, Qk.chevronElement && (Qk.chevronElement.style.rotate = `${mk.e.fastATan2(ck,Tk)}rad`));
                  const yk = Math.abs(Tk) < jk && Math.abs(ck) < rk;
                  if (yk !== Qk.onScreen && (Qk.onScreen = yk, Qk.MAk.classList.toggle("DirectionArrowOnScreen", yk)), Qk.shouldShowDistance && Qk.distanceElement) {
                    const kk = Qk.position[0] - Rk[0],
                      jk = Qk.position[1] - Rk[1],
                      rk = Qk.position[2] - Rk[2],
                      Yk = Math.round(Math.sqrt(kk * kk + jk * jk + rk * rk));
                    (-1 === Qk.lastRenderedDist || (0, qw.b)(Yk, Qk.lastRenderedDist, Qk.lastDistUpdateTime)) && (Qk.distanceElement.textContent = `${Yk}m`, Qk.lastRenderedDist = Yk, Qk.lastDistUpdateTime = Date.now() + Math.floor(100 * Math.random()))
                  }
                }
              }(Rk)
            }));
          return () => {
            jk();
            for (const kk in Rk) delete Rk[kk]
          }
        }), []);
        const jk = kk.current;
        return (0, Uk.jsx)("div", {
          className: "DirectionArrows",
          children: Object.entries(jk).map((kk => {
            var Rk;
            let [rk, Yk] = kk;
            const Qk = null !== (Rk = (0, hk.mc)(Yk.style)) && void 0 !== Rk ? Rk : "#ffffff";
            return (0, Uk.jsxs)("div", {
              ref: kk => {
                jk[rk] && (jk[rk].MAk = kk)
              },
              className: "DirectionArrow",
              style: {
                fontSize: Yk.style.fontSize,
                opacity: Yk.style.opacity
              },
              children: [(0, Uk.jsxs)("div", {
                className: "DirectionArrowChevron",
                ref: kk => {
                  jk[rk] && (jk[rk].chevronElement = kk)
                },
                children: [(0, Uk.jsxs)("div", {
                  className: "DirectionArrowShadowLayer",
                  children: [(0, Uk.jsx)("div", {
                    className: "DirectionArrowBar"
                  }), (0, Uk.jsx)("div", {
                    className: "DirectionArrowBar"
                  })]
                }), (0, Uk.jsxs)("div", {
                  className: "DirectionArrowBarLayer",
                  children: [(0, Uk.jsx)("div", {
                    className: "DirectionArrowBar",
                    style: {
                      background: Qk
                    }
                  }), (0, Uk.jsx)("div", {
                    className: "DirectionArrowBar",
                    style: {
                      background: Qk
                    }
                  })]
                })]
              }), (0, Uk.jsx)("div", {
                className: "DirectionArrowMarker",
                style: {
                  background: Qk,
                  boxShadow: `0 0 3px rgba(0, 0, 0, 0.8), 0 0 8px ${Qk}`
                }
              }), Yk.text && (0, Uk.jsx)("div", {
                className: "DirectionArrowLabel SmallTextLight",
                style: {
                  color: Qk,
                  fontWeight: Yk.style.fontWeight,
                  fontStyle: Yk.style.fontStyle
                },
                children: (0, Uk.jsx)(yk.e, {
                  text: Yk.text
                })
              }), Yk.shouldShowDistance && (0, Uk.jsx)("div", {
                className: "DirectionArrowDistance SmallTextLight",
                ref: kk => {
                  jk[rk] && (jk[rk].distanceElement = kk)
                },
                style: {
                  color: Qk,
                  fontWeight: Yk.style.fontWeight,
                  fontStyle: Yk.style.fontStyle
                }
              })]
            }, rk)
          }))
        })
      })),
      pw = .5;
    const zw = (0, Yk.memo)((function(kk) {
        let {
          isTouchScreen: Rk
        } = kk;
        return (0, Uk.jsxs)("div", {
          className: "BottomRightElements",
          "data-camera-keeper-host": "",
          children: [(0, Uk.jsx)(ow, {}), Rk && (0, Uk.jsx)(ir, {})]
        })
      })),
      Fw = {
        readyForNext: 0,
        running: 1
      },
      Hw = 50;

    function Zw(kk) {
      console.assert(kk.state.current === Fw.readyForNext);
      const Rk = kk.queue.current,
        jk = kk.foreground.current;
      if (Rk.length > 0 && jk) {
        const {
          toFraction: rk,
          toDuration: Yk
        } = Rk.shift();
        kk.state.current = Fw.running, jk.style.transition = `transform ${Math.max(Yk-Hw,0)}ms linear`, jk.classList.remove("Complete"), kk.timeout.current = setTimeout((() => {
          jk.style.transform = `scaleX(${rk})`, kk.timeout.current = setTimeout((() => {
            1 === rk && jk.classList.add("Complete"), kk.state.current = Fw.readyForNext, Zw(kk)
          }), Math.max(Yk - Hw, 0))
        }), Hw)
      }
    }

    function ow() {
      const kk = (0, Yk.useRef)([]),
        Rk = (0, Yk.useRef)(Fw.readyForNext),
        jk = (0, Yk.useRef)(void 0),
        rk = (0, Yk.useRef)(null),
        Qk = (0, Yk.useRef)({
          queue: kk,
          state: Rk,
          timeout: jk,
          foreground: rk
        }),
        wk = (0, lk.g)("showProgressBar");
      if ((0, Yk.useLayoutEffect)((() => (wk && Rk.current === Fw.readyForNext && Zw(Qk.current), () => {
          Rk.current = Fw.readyForNext, clearTimeout(jk.current), wk && (kk.current.length = 0)
        })), [wk]), (0, Yk.useEffect)((() => (0, HQ.m)((() => {
          clearTimeout(jk.current), Rk.current = Fw.readyForNext, kk.current.length = 0;
          const Yk = rk.current;
          Yk && (Yk.style.transition = "none", Yk.style.transform = "scaleX(0)", Yk.classList.remove("Complete"))
        }))), []), (0, ck.e)("progressBarUpdate", (jk => {
          let {
            toFraction: rk,
            toDuration: Yk
          } = jk;
          kk.current.push({
            toFraction: rk,
            toDuration: Yk
          }), Rk.current === Fw.readyForNext && Zw(Qk.current)
        })), !wk) return null;
      return (0, Uk.jsx)("div", {
        className: "ProgressBarBackground",
        children: (0, Uk.jsx)("div", {
          className: "ProgressBarForeground",
          ref: rk,
          style: {
            width: "15vw",
            transformOrigin: "left center",
            transform: "scaleX(0)"
          }
        })
      })
    }
    var tw = jk(4428);
    const Xw = ["--notchTop", "--notchRight", "--notchBottom", "--notchLeft"];

    function xw() {
      const kk = document.documentElement;
      return Wj.F.map(BR.G).filter((Rk => kk.classList.contains(Rk)))
    }

    function Jw(kk) {
      const Rk = document.documentElement;
      return Rk.classList.remove(...kk), () => {
        Rk.classList.add(...kk)
      }
    }

    function Nw(kk) {
      const {
        isTouchScreen: Rk
      } = (0, dk.p)(["isTouchScreen"]);
      (0, Yk.useLayoutEffect)((() => {
        if (!Rk) return;
        const jk = kk.current,
          rk = document.querySelector(`.${vQ.n}`),
          Yk = kk => {
            const Rk = () => {
              const Rk = kk.querySelector(tw.j),
                rk = xw();
              Rk && (0, tw.y)(Rk, rk.length > 0, (() => Jw(rk)));
              const Yk = `${Math.floor(function(kk,Rk,jk){const rk=document.documentElement,Yk=rk.classList.contains((0,BR.K)("menu")),Qk=rk.style.getPropertyValue((0,BR.Q)("menu"));if(!Yk&&""===Qk)return kk.getBoundingClientRect().left;const wk=Rk?(0,tw.n)(Rk):()=>{},Tk=Jw(jk);rk.classList.remove((0,BR.K)("menu")),rk.style.removeProperty((0,BR.Q)("menu"));const ck=kk.getBoundingClientRect().left;return Tk(),wk(),Yk&&rk.classList.add((0,BR.K)("menu")),""!==Qk&&rk.style.setProperty((0,BR.Q)("menu"),Qk),ck}(kk,Rk,rk)-jk.getBoundingClientRect().left-4)}px`;
              jk.style.getPropertyValue("--InGameHeaderMaxWidth") !== Yk && jk.style.setProperty("--InGameHeaderMaxWidth", Yk)
            };
            Rk();
            const Yk = new ResizeObserver(Rk);
            Yk.observe(kk), Yk.observe(rk), window.addEventListener("resize", Rk);
            const Qk = () => Xw.map((kk => document.documentElement.style.getPropertyValue(kk))).join();
            let wk = Qk();
            const Tk = new MutationObserver((() => {
              const kk = Qk();
              kk !== wk && (wk = kk, Rk())
            }));
            Tk.observe(document.documentElement, {
              attributes: !0,
              attributeFilter: ["style"]
            });
            const ck = (0, Ek.p)(BR.i, Rk),
              yk = new MutationObserver((() => {
                (function(kk) {
                  if (xw().length > 0) return !0;
                  const Rk = kk.querySelector(tw.j);
                  return null !== Rk && (0, tw.q)(Rk)
                })(kk) && Rk()
              }));
            return yk.observe(kk, {
              childList: !0,
              subtree: !0
            }), () => {
              Yk.disconnect(), Tk.disconnect(), yk.disconnect(), ck(), window.removeEventListener("resize", Rk);
              const jk = kk.querySelector(tw.j);
              jk && (0, tw.n)(jk)
            }
          },
          Qk = () => rk.querySelector(".TopRightIconsContainer"),
          wk = Qk();
        let Tk;
        if (wk) Tk = Yk(wk);
        else {
          const kk = new MutationObserver((() => {
            const Rk = Qk();
            Rk && (kk.disconnect(), Tk = Yk(Rk))
          }));
          kk.observe(rk, {
            childList: !0,
            subtree: !0
          }), Tk = () => {
            kk.disconnect()
          }
        }
        return () => {
          Tk(), jk.style.removeProperty("--InGameHeaderMaxWidth")
        }
      }), [Rk, kk])
    }
    var vw = jk(3329),
      fw = jk(6627),
      iw = jk(2015),
      Vw = jk(2205),
      sw = jk(2220),
      uw = jk(1463),
      Pw = jk(3203),
      mw = jk(1833);
    const hw = 2e4,
      gw = 6e5,
      ew = new Set;

    function Ww() {
      const {
        gameEntrySource: kk,
        loadingOverlayVisible: Rk
      } = (0, dk.p)(["gameEntrySource", "loadingOverlayVisible"]), jk = (0, ek.h)("connectedGame", (kk => (0, Pw.f)(kk) ? kk.lobbyName : null)), rk = (0, ek.i)("localPlayerAlive"), Qk = (0, ek.h)("players", (kk => null !== kk.localId && void 0 !== kk.byId[kk.localId])), [wk, Tk] = (0, Yk.useState)(null);
      return !Rk && rk && Qk && null !== jk && wk !== jk && Tk(jk), (0, Yk.useEffect)((() => {
        if (!(0, Pw.i)(kk) || null === wk || wk !== jk || ew.has(wk)) return;
        const Rk = setTimeout((() => {
          ew.add(wk), async function(kk) {
            const Rk = await uw.userContextManager.getCurrentUserContext();
            let jk;
            try {
              jk = (await iw.d.getWorldOwnerFriendOffer(Rk)).owner
            } catch (Yk) {
              return void console.warn("Couldn't ask who owns this world", Yk)
            }
            if (!jk || (0, Pw.o)(jk.name, Date.now())) return;
            const rk = jk;
            ! function(kk, Rk) {
              const jk = Date.now() + gw;
              let rk = Date.now(),
                Yk = 0;
              const Qk = () => {
                const wk = Date.now(),
                  Tk = Gk.gameBridge.latest("connectedGame");
                Tk.lobbyName !== kk || wk > jk || (null === Tk.websocketUrl ? rk = 1 / 0 : rk === 1 / 0 && !dk.c.get("loadingOverlayVisible") && Gk.gameBridge.latest("localPlayerAlive") && (rk = wk + hw), Yk = wk < rk || !Gk.gameBridge.latest("localPlayerAlive") || dk.c.get("isUiHidden") || dk.c.get("isUiHiddenByCamera") || (0, zk.isTypingInInput)() || dk.c.get("loadingOverlayVisible") || (0, cj.w)() || (0, vw.f)() || (0, mw.m)() ? 0 : Yk + 1, Yk >= 2 ? Rk() : setTimeout(Qk, 500))
              };
              Qk()
            }(kk, (() => {
              (0, Pw.e)(Vw.d.getSocialState().friends, rk.name) || ((0, Pw.l)(rk.name, Date.now()), sw.e.showWorldOwnerOffer(rk), (0, Hr.reportAnalyticsClick)({
                id: "social.world_owner_offer",
                value: "shown"
              }))
            }))
          }(wk).catch((kk => {
            console.error("Failed to offer the world's owner as a friend", kk)
          }))
        }), hw);
        return () => {
          clearTimeout(Rk)
        }
      }), [kk, wk, jk]), null
    }
    jk(4062);
    var Ow = jk(94),
      Mw = jk(817),
      kT = jk(2926),
      RT = jk(42294),
      jT = jk(4575),
      rT = jk(3312),
      YT = jk(4059),
      QT = jk(6679);
    const wT = "dailyDropInGameAnnounced";

    function TT(kk) {
      const Rk = Mw.c.save_prompt_where_v1;
      return kk.signIn && ("hud_chip" === Rk || "exit_sheet" === Rk) && (0, kT.e)("signIn")
    }

    function cT() {
      const {
        userContext: kk
      } = (0, Bk.d)(), Rk = (0, Yk.useRef)(kk);
      Rk.current = kk;
      const {
        health: jk,
        shield: rk
      } = (0, ek.i)("health");
      yT(jk), yT(rk), (0, RT.b)((() => {
        (0, rT.H)(Date.now())
      })), (0, Yk.useEffect)((() => {
        let kk = 0;
        const jk = setInterval((() => {
          const jk = Date.now();
          "inGame" === dk.c.get("gameState") && Gk.gameBridge.latest("localPlayerAlive") && !dk.c.get("loadingOverlayVisible") && !document.hidden && (0, rT.e)(1e3);
          const rk = (0, rT.y)();
          rk >= 18e4 && (0, rT.l)() && async function(kk) {
              var Rk;
              return {
                signIn: !kk.isLoggedIn() && (0, YT.g)().length > 0 && await (0, kT.h)(),
                appDownload: null !== (0, kT.n)(),
                dailyDrop: "ready" === (null === (Rk = (0, jT.m)(kk.dailyDrop, Date.now())) || void 0 === Rk ? void 0 : Rk.kind)
              }
            }(Rk.current).then((kk => {
              (0, rT.M)(kk),
              function(kk) {
                TT(kk) || kk.dailyDrop && (0, rT.s)("daily_drop_ingame_v1")
              }(kk)
            }), (kk => {
              console.error("Couldn't read who the in-game prompts may ask", kk)
            })), kk = (0, rT.F)(jk) ? 0 : kk + 1,
            function(kk, Rk, jk, rk) {
              var Yk;
              const Qk = (0, rT.v)();
              if (null === Qk || (0, rT.B)()) return;
              const wk = !kk.isLoggedIn(),
                Tk = Mw.c.save_prompt_where_v1;
              if (Qk.signIn && wk && "hud_chip" === Tk && Rk >= 3e5 && !(0, rT.h)() && (0, rT.j)("signIn", "hud")) return void(0, rT.O)(!0);
              if (wk && TT(Qk)) return;
              if (!jk) return;
              const ck = kk.dailyDrop;
              if (null !== ck && Qk.dailyDrop && "toast" === Mw.c.daily_drop_ingame_v1 && Rk >= 18e4 && "ready" === (null === (Yk = (0, jT.m)(ck, rk)) || void 0 === Yk ? void 0 : Yk.kind) && Sk.k.getItem(wT) !== ck.collected.length && (0, rT.o)()) return Sk.k.setItem(wT, ck.collected.length), (0, jT.u)("daily_drop.shown", "toast"), void sw.e.showInGamePrompt("dailyDrop");
              if (Rk < 6e5) return;
              const yk = Qk.signIn && wk && (0, kT.e)("signIn");
              yk && (0, rT.s)("save_prompt_where_v1"), yk && "in_game" === Tk && (0, rT.j)("signIn", "in_game") ? sw.e.showInGamePrompt("signIn") : Qk.appDownload && !yk && ((0, rT.s)("app_prompt_ingame_v1"), "in_game" === Mw.c.app_prompt_ingame_v1 && (0, rT.j)("appDownload", "in_game") && sw.e.showInGamePrompt("appDownload"))
            }(Rk.current, rk, kk >= 2, jk)
        }), 1e3);
        return () => {
          clearInterval(jk)
        }
      }), []), (0, Yk.useEffect)((() => (0, QT.d)()), []);
      const [Qk, wk] = (0, Yk.useState)(rT.G);
      return (0, Yk.useEffect)((() => (wk((0, rT.G)()), (0, rT.I)((() => {
        wk((0, rT.G)())
      })))), []), !Qk || kk.isLoggedIn() ? null : (0, Uk.jsx)(UT, {})
    }

    function yT(kk) {
      const Rk = (0, Yk.useRef)(null),
        jk = !(0, HQ.i)();
      (0, Yk.useEffect)((() => (0, HQ.m)((() => {
        Rk.current = null
      }))), []), (0, Yk.useEffect)((() => {
        var rk;
        jk && null !== kk && !0 === (null === (rk = Rk.current) || void 0 === rk ? void 0 : rk.own) && kk < Rk.current.value && (0, rT.H)(Date.now()), Rk.current = null === kk ? null : {
          value: kk,
          own: jk
        }
      }), [kk, jk])
    }

    function UT() {
      const {
        t: kk
      } = (0, qk.D)(), {
        menuStack: Rk,
        isTouchScreen: jk
      } = (0, dk.p)(["menuStack", "isTouchScreen"]), rk = Rk.length > 0;
      if (rk && jk) return null;
      const Yk = (0, Uk.jsxs)("div", {
        className: rk ? "SaveProgressChip SaveProgressChipOverMenu" : "SaveProgressChip",
        children: [(0, Uk.jsxs)(qY.j, {
          className: "SaveProgressChipSave",
          onClick: () => {
            (0, rT.q)() && (0, rT.K)("prompt.accept", "hud", "signIn"), (0, YT.k)("hud")
          },
          children: [(0, Uk.jsx)(Nk.e, {
            name: "shield"
          }), kk("savePrompt:chip")]
        }), (0, Uk.jsx)(qY._, {
          className: "SaveProgressChipClose",
          ariaLabel: kk("savePrompt:close"),
          onClick: () => {
            (0, rT.K)("prompt.dismiss", "hud", "signIn"), (0, rT.O)(!1)
          },
          children: (0, Uk.jsx)(Nk.e, {
            name: "xmark"
          })
        })]
      });
      return rk ? (0, Ow.createPortal)(Yk, document.body) : Yk
    }
    var AT = jk(2744);
    const CT = (0, Yk.memo)((function(kk) {
        let {
          durationMs: Rk,
          endsAtMs: jk
        } = kk;
        const [, rk] = (0, Yk.useReducer)((kk => kk + 1), 0), Qk = null === jk ? Rk : Math.max(jk - Date.now(), 0);
        return (0, Yk.useEffect)((() => {
          if (null === jk || Qk <= 0) return;
          const kk = setTimeout(rk, Qk - 1e3 * (Math.ceil(Qk / 1e3) - 1));
          return () => {
            clearTimeout(kk)
          }
        })), (0, Uk.jsx)("div", {
          className: "EffectInfoDuration SmallTextLight",
          children: (0, mk.db)(Qk)
        })
      })),
      ET = (0, Yk.memo)((function() {
        const kk = (0, ek.i)("localEffects");
        return (0, Uk.jsxs)("div", {
          className: "EffectInfosWrapper",
          children: [Object.entries(kk).map((kk => {
            let [Rk, {
              icon: jk,
              displayName: rk,
              durationMs: Yk,
              endsAtMs: Qk,
              level: Tk
            }] = kk;
            return (0, Uk.jsxs)("div", {
              className: "EffectInfo",
              children: [(0, Uk.jsx)(AT.c, {
                icon: jk,
                className: "EffectInfoIcon"
              }), (0, Uk.jsxs)("div", {
                className: wk()("EffectInfoRightSide", {
                  Untimed: null === Yk
                }),
                children: [(0, Uk.jsxs)("div", {
                  className: "EffectInfoNameWrapper",
                  children: [(0, Uk.jsx)(yk.e, {
                    text: null !== rk && void 0 !== rk ? rk : Rk,
                    className: "EffectInfoName SmallTextBold"
                  }), Tk > 1 && (0, Uk.jsx)("div", {
                    className: "EffectInfoName SmallTextBold",
                    children: (0, mk.K)(Tk)
                  })]
                }), null !== Yk && (0, Uk.jsx)(CT, {
                  durationMs: Yk,
                  endsAtMs: Qk
                })]
              })]
            }, Rk)
          })), (0, Uk.jsx)(GY.e, {
            placement: "bottomLeft"
          })]
        })
      }));
    var GT = jk(2852),
      LT = jk(6990);

    function DT(kk) {
      let {
        className: Rk,
        style: jk,
        vw: rk,
        maxPx: Yk,
        children: Qk
      } = kk;
      console.assert("number" === typeof rk && "number" === typeof Yk, "vw and maxPx passed to Text must be numbers");
      const wk = window.innerWidth * (rk / 100) > Yk ? `${Yk}px` : `${rk}vw`;
      return (0, Uk.jsx)("div", {
        className: Rk,
        style: {
          ...jk,
          fontSize: wk
        },
        children: Qk
      })
    }
    var bT = jk(42300);

    function BT(kk) {
      let {
        tasks: Rk,
        lastDisplayedTasks: jk
      } = kk;
      return (0, Uk.jsx)(Uk.Fragment, {
        children: Object.keys(Rk).map((kk => (0, Uk.jsx)(IT, {
          task: Rk[kk],
          lastDisplayedAs: jk[kk]
        }, Rk[kk].text)))
      })
    }

    function IT(kk) {
      let {
        task: Rk,
        lastDisplayedAs: jk
      } = kk;
      const [rk, Qk] = (0, Yk.useState)(null !== jk && void 0 !== jk && jk.progress ? jk.progress / Rk.goal : 0), [wk, Tk] = (0, Yk.useState)(!1), [ck, yk] = (0, Yk.useState)(Rk.claimed || !1);
      return (0, Yk.useEffect)((() => {
        Qk(Rk.progress / Rk.goal)
      }), [Rk.progress, Rk.goal]), ck ? null : (0, Uk.jsxs)("div", {
        className: "Task",
        children: [(0, Uk.jsx)("div", {
          className: "TaskDescDiv",
          children: (0, Uk.jsx)(DT, {
            className: "",
            style: {},
            vw: 1.5,
            maxPx: 30,
            children: Rk.text
          })
        }), Rk.progress < Rk.goal ? (0, Uk.jsxs)("div", {
          className: "TaskProgress",
          children: [0 !== rk ? (0, Uk.jsx)("div", {
            className: "TaskProgressForeground",
            style: {
              width: 100 * rk + "%"
            }
          }) : null, (0, Uk.jsx)("div", {
            className: "TaskProgressText",
            children: `${Rk.progress}/${Rk.goal}`
          })]
        }) : (0, Uk.jsx)(qY.j, {
          className: "ClaimRewardButton",
          onClick: () => {
            Tk(!0)
          },
          children: (0, Uk.jsx)(DT, {
            className: "",
            style: {},
            vw: 1.5,
            maxPx: 30,
            children: "Claim Reward"
          })
        }), wk ? (0, Uk.jsx)(dT, {
          task: Rk,
          close: () => {
            Rk.claimed = !0, yk(!0), Tk(!1)
          }
        }) : null]
      })
    }

    function dT(kk) {
      let {
        task: Rk,
        close: jk
      } = kk;
      const [rk, Qk] = (0, Yk.useState)({}), [wk, Tk] = (0, Yk.useState)("closed");
      (0, Yk.useEffect)((() => {
        let kk;
        return "animStart" === wk && (kk = setTimeout((() => {
          Tk("animEnd")
        }), 700)), () => {
          clearTimeout(kk)
        }
      }), [wk]), (0, bT.c)((() => {
        Gk.gameBridge.send("completeTask", Rk.text)
      }));
      const ck = (0, lk.i)("currencyAmounts");
      return (0, Uk.jsxs)("div", {
        className: "RewardBackground",
        onClick: () => {
          if ("animEnd" === wk)
            if (0 === Rk.rewards.length) jk(), Gk.gameBridge.send("completeTask", Rk.text);
            else {
              const kk = {
                ...pY.c.get("currencyAmounts")
              };
              for (const Rk in rk) kk[Rk] = {
                ...kk[Rk],
                amount: kk[Rk].amount + rk[Rk]
              };
              pY.c.apply({
                currencyAmounts: kk
              }), Tk("closed")
            }
          else "closed" === wk && (Qk(Rk.rewards.pop()), Tk("animStart"))
        },
        children: [(0, Uk.jsx)("img", {
          className: "Chest",
          alt: "closed" !== wk ? "open chest" : "closed chest",
          src: `/textures/miscImages/Treasure Chest ${"closed"!==wk?"open":"closed"}.png`
        }), (0, Uk.jsx)("div", {
          className: "Rewards",
          children: "closed" !== wk ? Object.keys(rk).map((kk => {
            const Rk = null === ck || void 0 === ck ? void 0 : ck[kk];
            return !Rk || Rk.hidden ? null : (0, Uk.jsxs)("div", {
              className: "Reward",
              children: [(0, Uk.jsx)(Nk.e, {
                name: Rk.icon,
                className: "3x UiCurrencyIcon RewardIcon",
                style: {
                  color: Rk.iconColour
                }
              }), (0, Uk.jsx)("div", {
                className: "RewardAmountText",
                children: "animStart" === wk ? 0 : rk[kk]
              })]
            }, kk)
          })) : null
        }), "animStart" === wk ? (0, Uk.jsx)(lT, {}) : null, (0, Uk.jsx)("div", {
          className: "ChestsLeft",
          children: Rk.rewards.length
        })]
      })
    }

    function lT() {
      const [kk, Rk] = (0, Yk.useState)(0);
      (0, Yk.useEffect)((() => {
        Rk(1)
      }), []);
      return (0, Uk.jsx)(Uk.Fragment, {
        children: Array.from({
          length: 40
        }).map(((Rk, jk) => (0, Uk.jsx)(Nk.e, {
          name: "star",
          className: "3x UiCurrencyIcon OpenStar",
          style: {
            bottom: 50 * kk * Math.cos(jk / 40 * (2 * Math.PI)) + 50 + "vh",
            left: 50 * kk * Math.sin(jk / 40 * (2 * Math.PI)) + "vh",
            opacity: 0 === kk ? 1 : 0
          }
        }, jk)))
      })
    }

    function ST() {
      setTimeout((() => {
        const kk = new Image,
          Rk = new Image;
        kk.src = "/textures/miscImages/Treasure Chest open.png", Rk.src = "/textures/miscImages/Treasure Chest closed.png"
      }), 1e4)
    }
    dk.c.get("requiredLibrariesLoaded") ? ST() : Ek.l.subscribe("requiredLibrariesLoaded", ST);
    var qT = jk(5237),
      nT = jk(1982);

    function KT(kk) {
      var Rk, jk;
      let {
        byId: rk,
        localId: Yk
      } = kk;
      return null === Yk ? null : null !== (Rk = null === (jk = rk[Yk]) || void 0 === jk ? void 0 : jk.name) && void 0 !== Rk ? Rk : null
    }

    function aT(kk) {
      let {
        lbStats: Rk,
        storedState: jk = {}
      } = kk;
      const {
        userContext: rk
      } = (0, Bk.d)(), Qk = (0, ek.h)("players", KT), [wk, Tk] = (0, Yk.useState)(jk.selectedCat || (null === Rk || void 0 === Rk ? void 0 : Rk[0]) || null), [Ak, Ck] = (0, Yk.useState)(jk.selectedTimeframe || "Today"), [Ek, Lk] = (0, Yk.useState)(null);
      (0, Yk.useEffect)((() => {
        null === wk && null !== Rk && Rk.length > 0 && Tk(Rk[0])
      }), [Rk, wk]);
      const [Dk, bk] = (0, Yk.useState)(jk.seeingTop || !1), [Ik, dk] = (0, Yk.useState)(!1), lk = (0, Yk.useRef)(null), Sk = (0, Yk.useCallback)((() => {
        null !== wk && null !== Ak && (lk.current = {
          category: wk.value,
          timeframe: Ak,
          seeTop: Dk
        }, Gk.gameBridge.send("requestLeaderboard", {
          category: wk.value,
          timeframe: Ak,
          seeTop: Dk
        }), nk(!0), zk && Fk(null))
      }), [wk, Ak, jk, Dk]);
      (0, Yk.useEffect)((() => {
        Sk(), jk.selectedCat = wk, jk.selectedTimeframe = Ak, jk.seeingTop = Dk
      }), [wk, Ak, jk, Dk, Sk]), (0, Yk.useEffect)((() => {
        if ((null === Ek || void 0 === Ek ? void 0 : Ek.length) > 0)
          if (Dk) Dk && dk(null === Kk(Ek));
          else {
            for (const kk of Ek)
              if (1 === kk.place) return void dk(!1);
            dk(!0)
          }
      }), [Ek, Dk]), (0, ck.e)("leaderboardResponse", (kk => {
        let {
          category: Rk,
          timeframe: jk,
          seeTop: rk,
          data: Yk
        } = kk;
        const Qk = lk.current;
        Rk === (null === Qk || void 0 === Qk ? void 0 : Qk.category) && jk === Qk.timeframe && rk === Qk.seeTop && (Lk(Yk), nk(!1))
      }));
      const [qk, nk] = (0, Yk.useState)(!0);

      function Kk(kk) {
        const Rk = KT(Gk.gameBridge.latest("players"));
        for (let jk = 0; jk < kk.length; jk++)
          if (kk[jk].name === Rk) return kk[jk].place;
        return null
      }
      const [ak, pk] = (0, Yk.useState)(!1), [zk, Fk] = (0, Yk.useState)(null);
      (0, Yk.useEffect)((() => {
        if (Ek && !ak) {
          const kk = Kk(Ek);
          null !== kk && kk < (jk.lastSeenPlayerPlace || 0) && Fk(jk.lastSeenPlayerPlace - kk), pk(!0)
        }
      }), [Ek, jk, ak]), (0, Yk.useEffect)((() => () => {
        (null === Ek || void 0 === Ek ? void 0 : Ek.length) > 0 && (jk.lastSeenPlayerPlace = Kk(Ek))
      }), [Ek, jk]);
      const Hk = (0, Yk.useRef)(null),
        [Zk, tk] = (0, Yk.useState)(void 0);
      return (0, Yk.useEffect)((() => {
        var kk, Rk;
        Zk !== (null === (kk = Hk.current) || void 0 === kk ? void 0 : kk.offsetHeight) && tk(null === (Rk = Hk.current) || void 0 === Rk ? void 0 : Rk.offsetHeight)
      })), rk.isLoggedIn() ? (0, Uk.jsxs)(Uk.Fragment, {
        children: [(0, Uk.jsxs)("div", {
          className: "LeaderboardSelectors",
          children: [(0, Uk.jsx)("div", {
            className: "LeaderboardSelect",
            children: (0, Uk.jsx)(qT.c, {
              options: Rk.map((kk => ({
                label: kk.label,
                value: kk.value
              }))),
              value: wk,
              onChange: kk => {
                Tk(kk)
              },
              controlClassName: "LBSelectClass",
              arrowClassName: "LBSelectArrow",
              menuClassName: "LBDropdownMenu"
            })
          }), (0, Uk.jsx)("div", {
            className: "LeaderboardSelect",
            children: (0, Uk.jsx)(qT.c, {
              options: mk.Wc.map((kk => ({
                value: kk,
                label: kk,
                className: "LBDropdownMenuItem"
              }))),
              value: Ak,
              onChange: kk => {
                Ck(kk.label)
              },
              controlClassName: "LBSelectClass",
              arrowClassName: "LBSelectArrow",
              menuClassName: "LBDropdownMenu"
            })
          }), Ik ? (0, Uk.jsx)("div", {
            className: "SeeTopText",
            onClick: () => {
              bk(!Dk)
            },
            children: Dk ? "See Yourself" : "See Top"
          }) : null]
        }), (0, Uk.jsx)("div", {
          className: "LBTableWrapper",
          children: qk ? (0, Uk.jsx)("div", {
            className: "LoaderContainer",
            children: (0, Uk.jsx)(nT.c, {})
          }) : null === zk ? (0, Uk.jsx)(Uk.Fragment, {
            children: (0, Uk.jsxs)("table", {
              className: "LBTable",
              children: [(0, Uk.jsx)("thead", {
                className: "LBTableTHead",
                ref: Hk,
                children: (0, Uk.jsxs)("tr", {
                  children: [(0, Uk.jsx)("th", {
                    className: "LBTablePlaceTH LBTableTH",
                    children: "PLACE"
                  }), (0, Uk.jsx)("th", {
                    className: "LBTablePlayerTH LBTableTH",
                    children: "PLAYER"
                  }), (0, Uk.jsx)("th", {
                    className: "LBTableValueTH LBTableTH",
                    children: wk.label.toUpperCase()
                  })]
                })
              }), (0, Uk.jsx)("tbody", {
                children: Ek.map((kk => (0, Uk.jsxs)("tr", {
                  className: "LBTableTR " + (kk.name === Qk ? "LBTableTRYou" : ""),
                  children: [(0, Uk.jsx)("td", {
                    className: "LBTableTD",
                    children: `#${kk.place}`
                  }), (0, Uk.jsx)("td", {
                    className: "LBTableTD",
                    children: (0, Uk.jsx)(yk.e, {
                      text: [{
                        entityName: kk.name
                      }]
                    })
                  }), (0, Uk.jsx)("td", {
                    className: "LBTableTD",
                    children: kk.stat
                  })]
                }, kk.place)))
              })]
            })
          }) : (0, Uk.jsx)("div", {
            className: "LBIncreaseWrapper",
            onClick: () => {
              Fk(null)
            },
            children: (0, Uk.jsxs)("div", {
              className: "LBIncreaseDiv",
              children: [(0, Uk.jsx)("div", {
                className: "TriangleUp"
              }), (0, Uk.jsx)("div", {
                className: "LBIncreaseText",
                children: `${zk} Place${zk>1?"s":""}`
              })]
            })
          })
        })]
      }) : (0, Uk.jsxs)("div", {
        className: "LBLoginDiv",
        children: [(0, Uk.jsx)("div", {
          className: "LBLoginInfo",
          children: "Login to see the leaderboard"
        }), (0, Uk.jsx)("div", {
          className: "LBLoginInfo",
          children: "You can login from the top left homescreen"
        })]
      })
    }
    var pT = jk(4466);
    const zT = (0, Yk.memo)((function(kk) {
      let {
        show: Rk,
        onClose: jk
      } = kk;
      (0, pk.c)();
      const rk = (0, lk.i)("_tasks"),
        Qk = (0, lk.i)("_availableLeaderboards"),
        [wk, Tk] = (0, Yk.useState)({});
      rk && Object.keys(rk).length > 0 && 0 === Object.keys(wk).length && Tk(rk);
      const [ck] = (0, Yk.useState)({
        tasks: {},
        leaderboard: {}
      }), yk = {
        tasks: {
          Title: "Tasks",
          getIsDefined: () => !!rk && Object.keys(rk).length > 0,
          content: (0, Uk.jsx)(BT, {
            tasks: rk,
            lastDisplayedTasks: wk
          })
        },
        leaderboard: {
          Title: "Leaderboard",
          getIsDefined: () => (null === Qk || void 0 === Qk ? void 0 : Qk.length) > 0,
          content: (0, Uk.jsx)(aT, {
            lbStats: Qk,
            storedState: ck.leaderboard
          })
        }
      };

      function Ak() {
        for (const kk in yk)
          if (yk[kk].getIsDefined()) return kk;
        return null
      }
      const [Ck, Ek] = (0, Yk.useState)(Ak());

      function Gk() {
        Tk({
          ...rk
        }), jk()
      }(0, Yk.useEffect)((() => {
        Ck || Ek(Ak())
      }), [Ak()]), (0, LT.e)(!0, Ck && Rk), (0, Yk.useEffect)((() => {
        Rk && !Ck && (console.log("CLOSE"), Gk())
      }), [Rk, Ck]);
      const [Lk, Dk] = (0, Yk.useState)(!1);
      return (0, Yk.useEffect)((() => {
        Rk && Ck && !Lk && Dk(!0)
      }), [Rk, Lk, Ck]), (0, Yk.useEffect)((() => {
        !Lk && rk && "tasks" !== Ck && Ek("tasks")
      }), [Lk, rk, Ck]), (0, Uk.jsx)(Uk.Fragment, {
        children: Ck ? (0, Uk.jsx)(KY.e, {
          className: "RetentionFeaturesWrapper",
          show: Rk,
          children: (0, Uk.jsxs)(IY.e, {
            close: Gk,
            escDoesExit: !1,
            closeClassnameList: ["VerticalMenuScreenDiv"],
            togglePointerLock: !1,
            globallyUniqueKey: "RetentionFeaturesComponent",
            children: [(0, Uk.jsxs)("div", {
              className: "VerticalMenuScreenDiv",
              children: [(0, Uk.jsx)(HT, {}), (0, Uk.jsxs)("div", {
                className: "MenuDiv",
                children: [(0, Uk.jsx)(FT, {
                  setCategory: Ek,
                  menuCategories: yk,
                  selectedCat: Ck
                }), (0, Uk.jsx)("div", {
                  className: "MenuCategoryContainer",
                  children: yk[Ck].content
                })]
              })]
            }), (0, Uk.jsx)("div", {
              className: "BottomScreenMenuWrapper",
              children: wj.featureFlags.useDiscord && (0, Uk.jsx)("div", {
                className: "DiscordMenuDivDiv",
                children: (0, Uk.jsx)("div", {
                  className: "DiscordMenuDiv",
                  children: (0, Uk.jsx)(ZT, {
                    tasks: rk
                  })
                })
              })
            })]
          })
        }) : null
      })
    }));

    function FT(kk) {
      let {
        selectedCat: Rk,
        setCategory: jk,
        menuCategories: rk
      } = kk;
      return (0, Uk.jsx)("div", {
        className: "MenuHeader",
        children: Object.keys(rk).map((kk => rk[kk].getIsDefined() ? (0, Uk.jsx)(lY.b, {
          level: 2,
          className: "MenuHeaderCategory " + (kk === Rk ? "SelectedHeaderCat" : "UnselectedHeaderCat"),
          onClick: () => {
            jk(kk)
          },
          children: rk[kk].Title
        }, kk) : null))
      })
    }

    function HT() {
      const kk = (0, lk.i)("currencyAmounts");
      return (0, Uk.jsx)("div", {
        className: "TopScreenCurrencies",
        children: Object.keys(null !== kk && void 0 !== kk ? kk : {}).map((Rk => {
          const jk = kk[Rk];
          return jk.hidden ? null : (0, Uk.jsxs)("div", {
            className: "TopScreenCurrencyDiv",
            children: [(0, Uk.jsx)(Nk.e, {
              name: jk.icon,
              className: "3x UiCurrencyIcon",
              style: {
                color: jk.iconColour
              }
            }), (0, Uk.jsx)("div", {
              className: "UiCurrencyAmount",
              children: jk.amount
            })]
          }, Rk)
        }))
      })
    }

    function ZT(kk) {
      let {
        tasks: Rk
      } = kk;
      return (0, Uk.jsxs)("a", {
        className: "MenuDiscordButtonWrapper",
        href: "https://discord.gg/playbloxd",
        target: "_blank",
        rel: "noreferrer",
        onClick: () => {
          Sk.k.setItem("DiscordPressed", !0), Gk.gameBridge.send("setServerCookie", {
            key: "joinDiscord",
            value: "true"
          }), (0, pT.b)("discord_visit"), "joinDiscord" in Rk && Ek.l.EA("clientTaskProgress", {
            taskId: "joinDiscord",
            progress: 1
          })
        },
        children: [(0, Uk.jsx)(Nk.e, {
          name: "discord",
          kit: "brands",
          className: "DiscordButton"
        }), (0, Uk.jsx)(GT.d, {})]
      })
    }
    var oT = jk(38977),
      tT = jk(7094),
      XT = jk(761),
      xT = jk(1559),
      JT = jk(5503),
      NT = jk(3068),
      vT = jk(3149),
      fT = jk(2672),
      iT = jk(1591),
      VT = jk(42306),
      sT = jk(42308),
      uT = jk(42316),
      PT = jk(42320),
      mT = jk(42327),
      hT = jk(5394);

    function gT(kk) {
      let {
        playersHere: Rk,
        exclude: jk,
        SF: rk
      } = kk;
      const {
        t: Qk
      } = (0, qk.D)(), wk = (0, hT.l)(hT.i), [Tk, ck] = (0, Yk.useState)([]), yk = [], Ak = (kk, Rk) => {
        const rk = [...jk, ...yk.map((kk => kk.player.name))];
        yk.length < 3 && !(0, sT.k)(rk, kk.name) && yk.push({
          player: kk,
          status: Rk
        })
      };
      for (const Yk of Rk) Ak((0, mT.i)(Yk.name, Yk.cosmetics, Yk.ranks), Qk("worldSocial:inThisWorld"));
      if ("loaded" === wk.state.status)
        for (const Yk of wk.state.recentPlayers) Yk.preview.name && !Yk.preview.isError && Ak({
          ...Yk.preview,
          location: {
            status: "offline"
          }
        }, Qk("worldSocial:playedWithYou"));
      const Ck = kk => {
        ck((Rk => [...Rk, kk])), rk(kk).finally((() => {
          ck((Rk => Rk.filter((Rk => Rk !== kk))))
        }))
      };
      return (0, Uk.jsx)(Uk.Fragment, {
        children: yk.map(((kk, Rk) => {
          let {
            player: jk,
            status: rk
          } = kk;
          return (0, Uk.jsx)(mT.f, {
            zIndex: yk.length - Rk,
            player: jk,
            status: rk,
            onSendFriendRequest: () => {
              Ck(jk.name)
            },
            actions: (0, Uk.jsx)(Jk.c, {
              tooltipInner: (0, Uk.jsx)(Uk.Fragment, {
                children: Qk("recentPlayers:addFriend")
              }),
              delayShow: 0,
              hoverOnly: !0,
              children: (0, Uk.jsx)(qY.d, {
                className: "FriendRequestButton",
                disabled: Tk.includes(jk.name),
                ariaLabel: `${Qk("recentPlayers:addFriend")} ${jk.name}`,
                onClick: () => {
                  Ck(jk.name)
                },
                children: (0, Uk.jsx)(Nk.e, {
                  name: "user-plus"
                })
              })
            })
          }, `suggestion:${jk.name}`)
        }))
      })
    }
    var eT = jk(42339),
      WT = jk(3078),
      OT = jk(446),
      MT = jk(7071);
    const kc = ["auto", "auto_existing"];

    function Rc(kk) {
      return kc.includes(kk)
    }

    function jc(kk, Rk) {
      const jk = (0, OT.tb)(kk);
      return null !== Rk && (0, OT.tb)(Rk) === jk || (0, MT.d)().some((kk => (0, OT.tb)(kk.name) === jk))
    }
    const rc = new Set;

    function Yc(kk) {
      return `worldSocialSeen:${kk}`
    }

    function Qc(kk) {
      return !kk || rc.has(kk) || !0 === Sk.k.getItem(Yc(kk))
    }

    function wc(kk) {
      kk && !rc.has(kk) && (rc.add(kk), Sk.k.setItem(Yc(kk), !0))
    }
    var Tc = jk(4330),
      cc = jk(4334);

    function yc(kk) {
      let {
        show: Rk,
        onClose: jk,
        opener: rk
      } = kk;
      const {
        lobbyName: Qk,
        shownLobbyName: wk
      } = (0, ek.i)("connectedGame");
      return (0, Yk.useEffect)((() => {
        Rk && (0, Hr.reportAnalyticsClick)({
          id: "world_social.open",
          value: rk
        })
      }), [Rk]), (0, Uk.jsx)(IY.e, {
        show: Rk && null !== Qk,
        close: jk,
        togglePointerLock: !1,
        className: "WorldSocialBackgroundScreen",
        globallyUniqueKey: "WorldSocialPopup",
        doGameplayStartStopOnShow: !0,
        ignorePressesAsShown: "icon" !== rk,
        children: Rk && null !== Qk && (0, Uk.jsx)(Uc, {
          lobbyName: Qk,
          worldCode: null !== wk && void 0 !== wk ? wk : Qk,
          onClose: jk
        }, Qk)
      })
    }

    function Uc(kk) {
      var Rk;
      let {
        lobbyName: jk,
        worldCode: rk,
        onClose: Qk
      } = kk;
      const {
        t: wk
      } = (0, qk.D)(), Tk = (0, Yk.useRef)(null), {
        settings: ck,
        loading: yk,
        answered: Ak,
        change: Ck,
        retry: Ek
      } = (0, VT.i)(jk), Gk = (0, Vw.k)(), Lk = (0, ek.i)("players"), Dk = (0, ek.i)("hiddenPlayerNames"), [bk, Ik] = (0, Yk.useState)([]), [dk, lk] = (0, Yk.useState)([]), [Sk, nk] = (0, Yk.useState)(!1), Kk = (0, Tc.d)(), ak = (0, Yk.useMemo)((() => {
        var kk, Rk;
        const jk = null === Lk.localId ? null : null !== (kk = null === (Rk = Lk.byId[Lk.localId]) || void 0 === Rk ? void 0 : Rk.name) && void 0 !== kk ? kk : null;
        return Lk.ids.flatMap((kk => {
          const Rk = Lk.byId[kk];
          return null !== Rk && void 0 !== Rk && Rk.name && Rk.name !== jk ? [{
            name: Rk.name,
            cosmetics: Rk.cosmetics,
            ranks: Rk.ranks
          }] : []
        }))
      }), [Lk]), pk = (0, Yk.useMemo)((() => (0, sT.h)(Gk.friends, jk, ak.map((kk => kk.name)))), [Gk.friends, jk, ak]), zk = wj.featureFlags.canSeeRealPlayerNames ? ak.filter((kk => null === (0, iT.c)(kk.name, Dk))) : [], Fk = null !== ck && void 0 !== ck && ck.canManage ? ck : null, Hk = null !== Fk, Zk = null !== (Rk = null === ck || void 0 === ck ? void 0 : ck.visibility) && void 0 !== Rk ? Rk : null, tk = "whitelist" === (null === Fk || void 0 === Fk ? void 0 : Fk.visibility), Xk = "private" === Zk || "whitelist" === Zk && !Hk, {
        userContext: xk
      } = (0, Bk.d)();
      (0, Yk.useEffect)((() => {
        Hk && jc(jk, xk.getPersonalWorldLobbyName()) && wc(xk.whamm)
      }), [Hk, jk, xk]);
      const vk = Xk ? wk("whitelist" === Zk ? "socialBar:inviteWorldManagersOnly" : Hk ? "worldSocial:privateLinkRow" : "socialBar:inviteWorldPrivate") : null,
        fk = null === vk;
      (0, Yk.useEffect)((() => Xk ? void 0 : sw.e.quietFriendAdded()), [Xk]), (0, Yk.useEffect)((() => sw.e.quietFriendRequests()), []);
      const ik = (0, Yk.useRef)(!1);
      (0, Yk.useEffect)((() => {
        const kk = Tk.current,
          Rk = !ik.current;
        ik.current = !0;
        const jk = null === document.activeElement || document.activeElement === document.body;
        null !== kk && void 0 !== kk && kk.contains(document.activeElement) || !Rk && !jk || (0, aj.d)() || null === kk || void 0 === kk || kk.focus({
          preventScroll: !0
        })
      }), [fk]), (0, Yk.useEffect)((() => {
        const kk = kk => {
          "Escape" !== kk.key || null !== document.activeElement && document.activeElement !== document.body || Qk()
        };
        return document.addEventListener("keydown", kk), () => {
          document.removeEventListener("keydown", kk)
        }
      }), [Qk]);
      const Vk = null === ck && !Ak,
        sk = (yk || Gk.loading) && 0 === Gk.friends.length,
        uk = Gk.friends.flatMap((kk => kk.name ? [kk.name] : [])),
        Pk = bk.filter((kk => !(0, sT.k)(uk, kk))),
        mk = pk.length + 3,
        hk = Pk.length + mk,
        gk = Sk ? Gk.requests : Gk.requests.slice(0, 1),
        Wk = async function(kk) {
          let Rk = arguments.length > 1 && void 0 !== arguments[1] && arguments[1];
          for (const jk of (0, sT.o)(kk, tT.G)) {
            if (!await Ck({
                whitelistAdd: jk
              }, (kk => (0, sT.t)(kk, jk, !0)), {
                quiet: Rk
              })) return !1
          }
          return !0
        }, Ok = kk => {
          if (tk && Fk) return {
            on: (0, sT.k)(Fk.whitelist, kk),
            onChange: Rk => {
              (0, Hr.reportAnalyticsClick)({
                id: "world_social.whitelist_toggle",
                value: Rk ? "on" : "off"
              }), Ck(Rk ? {
                whitelistAdd: [kk]
              } : {
                whitelistRemove: kk
              }, (jk => (0, sT.t)(jk, [kk], Rk)))
            }
          }
        }, Mk = async (kk, Rk) => {
          (0, Hr.reportAnalyticsClick)({
            id: "world_social.add_friend",
            value: Rk
          });
          const jk = await (0, vT.k)(kk, "world_social");
          return (0, vT.e)(jk, kk, {
            announceSent: !1
          }), "failed" !== jk.kind && ("sent" === jk.kind && Ik((Rk => (0, sT.k)(Rk, kk) ? Rk : [...Rk, kk])), tk && await Wk([kk]), !0)
        };
      return (0, Uk.jsxs)(lY.b, {
        level: 3,
        surface: "panel",
        ref: Tk,
        className: "WorldSocialPopup AnimFadeInScaleUp",
        tabIndex: -1,
        onKeyDown: kk => {
          kk.target === kk.currentTarget && " " === kk.key && kk.preventDefault()
        },
        role: "dialog",
        "aria-modal": "true",
        "aria-labelledby": "WorldSocialTitle",
        children: [(0, Uk.jsxs)("div", {
          className: "WorldSocialHeader",
          children: [(0, Uk.jsx)("h2", {
            id: "WorldSocialTitle",
            className: "WorldSocialTitle SmallTextBold",
            children: wk("worldSocial:title")
          }), (0, Uk.jsx)(qY.f, {
            className: "WorldSocialClose",
            onClick: Qk
          })]
        }), Vk && (0, Uk.jsx)("div", {
          className: "WorldSocialLoading",
          children: (0, Uk.jsx)(nT.c, {})
        }), !Vk && (0, Uk.jsxs)(Uk.Fragment, {
          children: [(0, Uk.jsx)(uT.e, {
            worldCode: rk,
            message: vk,
            discordInvite: (0, ZY.isDiscordClient)()
          }), null === ck && !yk && (0, Uk.jsx)("button", {
            type: "button",
            className: "WorldSocialLoadFailed",
            onClick: Ek,
            children: wk("worldSocial:loadFailed")
          }), Hk && null !== Zk && (0, Uk.jsx)(PT.c, {
            visibility: Zk,
            onPick: kk => {
              (async kk => {
                if (kk === Zk) return;
                (0, Hr.reportAnalyticsClick)({
                  id: "world_social.set_mode",
                  value: kk
                });
                const Rk = [...WT.i.getRecentlyInvited(jk), ...dk],
                  rk = "whitelist" === kk && ck ? (0, sT.g)(pk, Rk, ck.whitelist) : [];
                await Ck({
                  setVisibility: kk
                }, (Rk => ({
                  ...Rk,
                  visibility: kk
                }))) && await Wk(rk)
              })(kk)
            }
          }), Gk.requests.length > 0 && (0, Uk.jsxs)("div", {
            className: "WorldSocialSection",
            children: [(0, Uk.jsx)(JT.f, {
              label: (0, Uk.jsxs)(Uk.Fragment, {
                children: [(0, Uk.jsx)(Nk.e, {
                  name: fT.f
                }), " ", wk("socialBar:requests")]
              }),
              meta: (0, Uk.jsxs)(Uk.Fragment, {
                children: [Gk.requests.length, Gk.requests.length === xT.t && (0, Uk.jsx)("span", {
                  className: "SocialSectionTitleLimit",
                  children: wk("socialBar:limitReached")
                }), !Sk && Gk.requests.length > 1 && (0, Uk.jsx)("button", {
                  type: "button",
                  className: "WorldSocialMoreRequests",
                  onClick: () => {
                    nk(!0)
                  },
                  children: wk("worldSocial:moreRequests", {
                    count: Gk.requests.length - 1
                  })
                })]
              })
            }), (0, Uk.jsx)("div", {
              className: "PlayerRows",
              children: gk.map(((kk, Rk) => (0, Uk.jsx)(mT.f, {
                zIndex: gk.length - Rk,
                player: kk,
                actions: (0, Uk.jsxs)(Uk.Fragment, {
                  children: [(0, Uk.jsx)(Jk.c, {
                    tooltipInner: (0, Uk.jsx)(Uk.Fragment, {
                      children: wk("general:accept")
                    }),
                    delayShow: 0,
                    hoverOnly: !0,
                    children: (0, Uk.jsx)(qY.d, {
                      className: "FriendRequestButton",
                      ariaLabel: `${wk("general:accept")} ${kk.name}`,
                      analyticsClick: {
                        id: "social.accept_friend_request",
                        value: "world_social"
                      },
                      onClick: () => {
                        (0, vT.h)(kk.name, !0, {
                          source: "world_social"
                        })
                      },
                      children: (0, Uk.jsx)(Nk.e, {
                        name: "check"
                      })
                    })
                  }), (0, Uk.jsx)(Jk.c, {
                    tooltipInner: (0, Uk.jsx)(Uk.Fragment, {
                      children: wk("general:decline")
                    }),
                    delayShow: 0,
                    hoverOnly: !0,
                    children: (0, Uk.jsx)(qY.e, {
                      className: "FriendRequestButton",
                      ariaLabel: `${wk("general:decline")} ${kk.name}`,
                      analyticsClick: {
                        id: "social.decline_friend_request",
                        value: "world_social"
                      },
                      onClick: () => {
                        (0, vT.h)(kk.name, !1, {
                          source: "world_social"
                        })
                      },
                      children: (0, Uk.jsx)(Nk.e, {
                        name: "xmark"
                      })
                    })
                  })]
                })
              }, `incoming:${kk.name}`)))
            })]
          }), (0, Uk.jsxs)("div", {
            className: "WorldSocialSection",
            children: [(0, Uk.jsx)(JT.f, {
              label: (0, Uk.jsxs)(Uk.Fragment, {
                children: [(0, Uk.jsx)(Nk.e, {
                  name: fT.c
                }), " ", wk("socialBar:friends")]
              }),
              meta: Gk.loaded && !Xk ? Gk.friends.length : void 0
            }), (0, Uk.jsx)(eT.e, {
              label: wk("socialBar:sendRequest"),
              icon: "user-plus",
              placeholder: wk("worldSocial:addFriendPlaceholder"),
              onSubmit: async kk => await Mk(kk, "field") ? {
                ok: !0
              } : {
                ok: !1,
                error: null
              }
            }), sk && (0, Uk.jsx)("div", {
              className: "WorldSocialLoading",
              children: (0, Uk.jsx)(nT.c, {})
            }), !sk && (0, Uk.jsxs)(Uk.Fragment, {
              children: [(0, Uk.jsxs)("div", {
                className: "PlayerRows",
                children: [Pk.map(((kk, Rk) => (0, Uk.jsx)(mT.f, {
                  zIndex: hk - Rk,
                  player: (0, mT.i)(kk, null),
                  status: wk("worldSocial:requestSent"),
                  vA: Ok(kk)
                }, `request:${kk}`))), !Xk && pk.map(((kk, Rk) => (0, Uk.jsx)(mT.c, {
                  zIndex: mk - Rk,
                  row: kk,
                  vA: Ok(kk.friend.name),
                  canInvite: (0, sT.c)(ck) && "here" !== kk.place,
                  invited: dk.includes(kk.friend.name),
                  onInvite: () => {
                    (async kk => {
                      (0, Hr.reportAnalyticsClick)({
                        id: "world_social.invite",
                        value: "friend"
                      });
                      const Rk = () => {
                        lk((Rk => Rk.filter((Rk => Rk !== kk))))
                      };
                      lk((Rk => [...Rk, kk]));
                      const rk = (0, sT.q)(ck, kk);
                      if ("none" !== rk) {
                        const jk = Wk([kk], "quiet" === rk);
                        if ("required" === rk && !await jk) return void Rk()
                      }
                      await (0, NT.l)(kk, "game", {
                        announceSent: !1,
                        source: "world_social"
                      }) ? (WT.i.record(jk, kk), setTimeout(Rk, XT.v)) : Rk()
                    })(kk.friend.name)
                  }
                }, kk.friend.name))), Gk.loaded && 0 === Gk.friends.length && (0, Uk.jsx)(gT, {
                  playersHere: zk,
                  exclude: bk,
                  SF: kk => Mk(kk, "suggestion")
                })]
              }), tk && Gk.loaded && 0 === Gk.friends.length && 0 === Pk.length && (0, Uk.jsx)("div", {
                className: "WorldSocialEmpty",
                children: wk("worldSocial:whitelistNoFriends")
              })]
            })]
          })]
        }), Kk && (0, Uk.jsxs)(qY._, {
          className: "WorldSocialManageLobby SmallTextLight",
          onClick: () => {
            (0, cc.g)({
              page: "players",
              source: "invite_popup"
            }), Qk()
          },
          children: [(0, Uk.jsx)(Nk.e, {
            name: "users-gear"
          }), " ", wk("lobbyManageEntry:manageLobby")]
        })]
      })
    }
    var Ac = jk(4360);

    function Cc(kk) {
      let {
        show: Rk,
        onClose: jk,
        option: rk
      } = kk;
      const Qk = (0, ek.h)("connectedGame", (kk => (0, Ac.e)(kk) ? kk.lobbyName : null));
      return function(kk) {
        const {
          gameEntrySource: Rk,
          loadingOverlayVisible: jk
        } = (0, dk.p)(["gameEntrySource", "loadingOverlayVisible"]), {
          userContext: rk
        } = (0, Bk.d)(), Qk = (0, ek.i)("localPlayerAlive"), wk = (0, ek.h)("players", (kk => null !== kk.localId && void 0 !== kk.byId[kk.localId])), Tk = (0, Dk.i)(), ck = (0, Yk.useRef)(null), yk = (0, Yk.useRef)(null), Uk = "worldCreation" === Rk, Ak = rk.whamm, Ck = rk.getPersonalWorldLobbyName();
        (0, Yk.useEffect)((() => {
          var Rk;
          null !== kk && (null === (Rk = yk.current) || void 0 === Rk ? void 0 : Rk.lobbyName) !== kk && null !== Dc(kk, Uk, Ak, Ck) && (yk.current = (0, VT.g)(kk))
        }), [Uk, kk, Ak, Ck]), (0, Yk.useEffect)((() => {
          if (null !== kk && (!jk && Qk && wk)) return Tk.whenShown((() => {
            var Rk;
            const jk = ck.current === kk ? null : Dc(kk, Uk, Ak, Ck);
            if (null === jk) return;
            const rk = (null === (Rk = yk.current) || void 0 === Rk ? void 0 : Rk.lobbyName) === kk ? yk.current : (0, VT.g)(kk);
            yk.current = null, ck.current = kk,
              function(kk, Rk, jk, rk) {
                const {
                  lobbyName: Yk
                } = kk, Qk = () => {
                  ! function(kk, Rk) {
                    if (!lc()) return void Rk(!0);
                    const jk = performance.now() + Ic;
                    let rk = 0;
                    const Yk = () => {
                      rk = lc() ? 0 : rk + 1, rk >= 2 ? Rk(!0) : !dc(kk) || performance.now() > jk ? Rk(!1) : setTimeout(Yk, Bc)
                    };
                    setTimeout(Yk, Bc)
                  }(Yk, (Qk => {
                    var wk;
                    rk();
                    const Tk = "auto_existing" === Rk && Qc(jk);
                    Qk && dc(Yk) && !Gc(Yk) && !Tk && (bc(kk) ? Lc(Yk) : (Lc(Yk), wc(jk), (0, VT.d)(kk), CR.g.toggleDialog("inviteLink", Rk), "inviteLink" !== (null === (wk = CR.g.topDialog()) || void 0 === wk ? void 0 : wk.menu) && console.warn("World social popup: the auto-open asked for it, but it didn't open")))
                  }))
                };
                if ("auto" === Rk && !bc(kk)) return void Qk();
                kk.response.then((kk => {
                  if (!("error" in kk)) return kk.settings.canManage ? void Qk() : (Lc(Yk), void rk());
                  rk()
                }))
              }(rk, jk, Ak, (() => {
                ck.current === kk && (ck.current = null)
              }))
          }))
        }), [Tk, Uk, jk, kk, Qk, wk, Ak, Ck])
      }(Qk), (0, Yk.useEffect)((() => {
        Rk && null !== Qk && Lc(Qk)
      }), [Rk, Qk]), null !== Qk ? (0, Uk.jsx)(yc, {
        show: Rk,
        onClose: jk,
        opener: Rc(rk) ? rk : "icon"
      }) : (0, Uk.jsx)(oT.c, {
        show: Rk,
        onClose: jk
      })
    }
    const Ec = new Set;

    function Gc(kk) {
      return Ec.has(kk) || !!Sk.m.getItem(`worldSocialShown:${kk}`)
    }

    function Lc(kk) {
      Ec.add(kk), Sk.m.setItem(`worldSocialShown:${kk}`, !0)
    }

    function Dc(kk, Rk, jk, rk) {
      return Gc(kk) ? null : function(kk) {
        let {
          justMade: Rk,
          playerId: jk,
          lobbyName: rk,
          personalWorld: Yk
        } = kk;
        return Rk ? "auto" : !Qc(jk) && jc(rk, Yk) ? "auto_existing" : null
      }({
        justMade: Rk,
        playerId: jk,
        lobbyName: kk,
        personalWorld: rk
      })
    }

    function bc(kk) {
      let {
        answer: Rk
      } = kk;
      return null !== Rk && "settings" in Rk && !Rk.settings.canManage
    }
    const Bc = 500,
      Ic = 3e4;

    function dc(kk) {
      return "inGame" === dk.c.get("gameState") && Gk.gameBridge.latest("connectedGame").lobbyName === kk
    }

    function lc() {
      return (0, aj.d)() || dk.c.get("loadingOverlayVisible") || (0, cj.w)()
    }
    var Sc = jk(41517),
      qc = jk(6173),
      nc = jk(2584),
      Kc = jk(6164);

    function ac(kk, Rk, jk) {
      return Kc.c.overridesTexture(kk) ? Kc.c.getTexture(kk, Rk).url : jk
    }
    var pc = jk(13934);
    const zc = (kk, Rk) => {
        (0, Yk.useEffect)((() => {
          setTimeout((() => {
            kk && kk.current && kk.current.focus()
          }), 1)
        }), [Rk])
      },
      Fc = (0, Yk.memo)((function(kk) {
        let {
          isInputActive: Rk,
          onClose: jk,
          onChange: rk,
          textAreaRef: Yk,
          fontSize: Qk,
          lineHeight: wk,
          currText: Tk
        } = kk;
        return (0, Uk.jsxs)("div", {
          className: "WriteOnBoardWrapper",
          children: [(0, Uk.jsx)("img", {
            src: ac("board_full", qc.j.BLOCK, pc),
            alt: "Board",
            className: "WriteOnBoardImg"
          }), (0, Uk.jsx)("textarea", {
            className: "WriteOnBoardTextArea",
            value: Tk,
            ref: Yk,
            style: {
              fontSize: `${Qk}rem`,
              lineHeight: `${wk}rem`
            },
            onKeyDown: kk => {
              "Escape" !== kk.key && (kk.stopPropagation(), "Tab" === kk.key && function(kk) {
                kk.preventDefault();
                const Rk = kk.target,
                  {
                    value: jk
                  } = Rk;
                let rk = Rk.selectionStart,
                  Yk = Rk.selectionEnd,
                  Qk = jk.slice(rk, Yk);
                if (!Qk.includes("\n") && !kk.shiftKey) return void document.execCommand("insertText", !1, "\t");
                for (; rk > 0 && "\n" !== jk[rk - 1];) rk--;
                const wk = "\n" === jk[Yk - 1];
                wk && Yk--;
                Qk = jk.slice(rk, Yk);
                const Tk = Qk.split("\n").map((Rk => kk.shiftKey ? Rk.replace(/^\t/, "") : "\t" + Rk)).join("\n");
                if (kk.shiftKey && jk.slice(rk, Yk) === Tk) return;
                let {
                  selectionStart: ck
                } = Rk;
                Rk.setSelectionRange(rk, Yk), ck > rk && (!kk.shiftKey || "\t" === Qk[0]) && (ck += kk.shiftKey ? -1 : 1);
                Yk = rk + Tk.length + (wk ? 1 : 0), document.execCommand("insertText", !1, Tk), Rk.setSelectionRange(ck, Yk)
              }(kk), (0, nc.u)(kk.code) && jk())
            },
            spellCheck: "false",
            autoComplete: "off",
            onChange: rk
          })]
        })
      }));

    function Hc(kk) {
      return 1.3 * kk
    }
    const Zc = (0, Yk.memo)((function(kk) {
        let {
          show: Rk,
          onOpen: jk,
          onClose: rk
        } = kk;
        const [Qk, wk] = (0, Yk.useState)(null), [Tk, ck] = (0, Yk.useState)(""), [yk, Ak] = (0, Yk.useState)(0), [Ck, Ek] = (0, Yk.useState)(null), [Lk, Dk] = (0, Yk.useState)({
          text: "",
          textSize: 0
        }), bk = (kk, Rk) => Ck ? (0, Sc.s)(kk, Rk, Ck.width, Ck.height) : (0, Sc.j)(kk, Rk), Bk = kk => {
          ck(bk(Tk, kk)), Ak(kk), Sk.k.setItem("lastBoardTextSize", kk)
        }, Ik = () => {
          rk(), Ck && Tk === Lk.text && yk === Lk.textSize || Gk.gameBridge.send("writeOnBoard", {
            pos: Qk,
            text: Tk,
            iT: (0, Sc.z)(Lk.text),
            textSize: yk
          })
        };
        (0, ek.d)("boardEditRequested", (kk => {
          var Yk, Qk;
          if (!wj.featureFlags.canSeePlayerWrittenText) return;
          if (null === kk) return wk(null), void(Rk && rk());
          const {
            pos: Tk,
            noticeboardSpan: yk,
            text: Uk
          } = kk;
          wk(Tk), Ek(yk), ck(Uk);
          const Ck = null !== (Yk = null !== (Qk = kk.textSize) && void 0 !== Qk ? Qk : Sk.k.getItem("lastBoardTextSize")) && void 0 !== Yk ? Yk : 0;
          Ak(Ck), Dk({
            text: Uk,
            textSize: Ck
          }), Sk.k.setItem("lastBoardTextSize", Ck), jk()
        }));
        const dk = (0, Yk.useRef)(null);
        zc(dk, Rk), (0, yj.o)(dk, {
          kind: "sign",
          submit: Ik
        });
        const lk = function(kk, Rk) {
            const jk = Sc.c[kk];
            if (!Rk) return jk.uiFontSize;
            const {
              numLines: rk,
              charsPerLine: Yk
            } = (0, Sc.D)(Rk.width, Rk.height, kk);
            return jk.uiFontSize * Math.min(jk.charsPerLine / Yk, jk.numLines / rk)
          }(yk, Ck),
          qk = Hc(lk);
        return (0, Uk.jsxs)(IY.e, {
          className: "WriteOnBoardBg",
          close: Ik,
          escDoesExit: !0,
          show: Rk,
          togglePointerLock: !1,
          globallyUniqueKey: "WriteOnSignComp",
          children: [(0, Uk.jsx)(Fc, {
            isInputActive: () => Rk,
            onClose: Ik,
            onChange: kk => {
              ck(bk(kk.target.value, yk))
            },
            textAreaRef: dk,
            fontSize: lk,
            lineHeight: qk,
            currText: Tk
          }), (0, Uk.jsx)("div", {
            className: "WriteOnBoardTextSizeHeader SmallTextBold",
            children: "Text Size"
          }), (0, Uk.jsxs)("div", {
            className: "WriteOnBoardTextSizeButtons",
            children: [(0, Uk.jsx)(qY.d, {
              className: "WriteOnBoardTextSizeButton",
              onClick: () => {
                Bk(0)
              },
              disabled: 0 === yk,
              children: "Small"
            }), (0, Uk.jsx)(qY.d, {
              className: "WriteOnBoardTextSizeButton",
              onClick: () => {
                Bk(1)
              },
              disabled: 1 === yk,
              children: "Medium"
            }), (0, Uk.jsx)(qY.d, {
              className: "WriteOnBoardTextSizeButton",
              onClick: () => {
                Bk(2)
              },
              disabled: 2 === yk,
              children: "Large"
            })]
          })]
        })
      })),
      oc = (0, Yk.memo)((function(kk) {
        let {
          show: Rk,
          onOpen: jk,
          onClose: rk
        } = kk;
        const [Qk, wk] = (0, Yk.useState)(""), Tk = () => {
          rk(), Gk.gameBridge.send("writeNameTag", Qk)
        };
        (0, ck.e)("EditNameTag", (kk => {
          wj.featureFlags.canSeePlayerWrittenText && null !== kk && (wk(kk), jk())
        }));
        const yk = (0, Yk.useRef)(null);
        zc(yk, Rk), (0, yj.o)(yk, {
          kind: "nameTag",
          submit: Tk
        });
        const Ak = Sc.K.nameTag.uiFontSize,
          Ck = Hc(Ak);
        return (0, Uk.jsxs)(IY.e, {
          className: "WriteOnBoardBg",
          close: Tk,
          escDoesExit: !0,
          show: Rk,
          togglePointerLock: !1,
          globallyUniqueKey: "WriteOnSignComp",
          children: [(0, Uk.jsx)("div", {
            className: "NameTagTrim",
            children: (0, Uk.jsx)(Fc, {
              isInputActive: () => Rk,
              onClose: Tk,
              onChange: kk => {
                const Rk = kk.target.value.replaceAll("\n", "");
                wk((0, Sc.w)(Rk, "nameTag"))
              },
              textAreaRef: yk,
              fontSize: Ak,
              lineHeight: Ck,
              currText: Qk
            })
          }), (0, Uk.jsx)(qY.d, {
            onClick: Tk,
            className: "WriteOnNameTagCloseButton",
            children: "Finish"
          })]
        })
      }));
    var tc = jk(791),
      Xc = jk(22033);

    function xc(kk, Rk, jk, rk, Yk) {
      const Qk = (0, tc.U)(kk);
      return Qk[Rk] = jk, {
        pages: Qk,
        title: rk,
        published: Yk
      }
    }
    class Jc {
      constructor(kk) {
        this.read = kk, this.sentKey = null, this.sentSinceOpen = !1, this.sentAt = -1 / 0, this.timer = null, this.opening = !1
      }
      opened(kk) {
        this.clearTimer(), this.sentKey = JSON.stringify(kk), this.sentSinceOpen = !1, this.opening = !0
      }
      resumed() {
        this.sentSinceOpen && (this.sentKey = null)
      }
      rendered() {
        this.opening = !1
      }
      save(kk) {
        const Rk = this.sentAt + 600 - Date.now();
        Rk <= 0 ? this.sendIfChanged(kk) : (this.clearTimer(), this.timer = setTimeout((() => {
          this.timer = null, this.sendIfChanged(this.read())
        }), Rk))
      }
      saveNow() {
        this.sendIfChanged(this.read())
      }
      sendIfChanged(kk) {
        this.clearTimer();
        const Rk = JSON.stringify(kk);
        this.opening || Rk === this.sentKey || (this.sentKey = Rk, this.sentSinceOpen = !0, this.sentAt = Date.now(), Gk.gameBridge.send("writeBook", kk))
      }
      clearTimer() {
        null !== this.timer && (clearTimeout(this.timer), this.timer = null)
      }
    }
    const Nc = (0, Yk.memo)((function(kk) {
      let {
        show: Rk,
        onOpen: jk,
        onClose: rk
      } = kk;
      const [Qk, wk] = (0, Yk.useState)(""), [Tk, yk] = (0, Yk.useState)(0), [Ak, Ck] = (0, Yk.useState)(!1), [Ek, Gk] = (0, Yk.useState)((0, tc.U)([])), [Lk, Dk] = (0, Yk.useState)("Title"), [bk, Bk] = (0, Yk.useState)(!0), Ik = () => xc(Ek, Tk, Qk, Lk, !bk), dk = (0, Yk.useRef)(Ik), [lk] = (0, Yk.useState)((() => new Jc((() => dk.current()))));
      (0, Yk.useLayoutEffect)((() => {
        dk.current = Ik, lk.rendered()
      })), (0, Yk.useEffect)((() => {
        if (!Rk) return;
        const kk = () => {
            "hidden" === document.visibilityState && lk.saveNow()
          },
          jk = () => {
            lk.saveNow()
          };
        return document.addEventListener("visibilitychange", kk), window.addEventListener("pagehide", jk), () => {
          document.removeEventListener("visibilitychange", kk), window.removeEventListener("pagehide", jk), lk.saveNow()
        }
      }), [Rk, lk]);
      (0, ck.e)("gameConnectionResumed", (() => {
        lk.resumed()
      })), (0, ck.e)("EditBook", (kk => {
        let {
          pages: Rk,
          title: rk,
          isPublished: Yk
        } = kk;
        var Qk, Tk;
        wj.featureFlags.canSeePlayerWrittenText && (null !== Rk ? (lk.opened(xc(Rk, 0, null !== (Qk = Rk[0]) && void 0 !== Qk ? Qk : "", rk, Yk)), Gk(Rk), wk(null !== (Tk = Rk[0]) && void 0 !== Tk ? Tk : ""), Dk(rk), yk(0), Ck(!1), Bk(!Yk), jk()) : Gk((0, tc.U)([])))
      }));
      const Sk = (0, Yk.useRef)(null),
        qk = (0, Yk.useRef)(null);
      zc(Sk, Rk), (0, yj.o)(Sk, {
        kind: "book"
      }), (0, yj.o)(qk, {
        kind: "YA"
      });
      const nk = Sc.K.book.uiFontSize,
        Kk = Hc(nk),
        ak = kk => {
          Ak && (Ek[Tk] = Qk, Ck(!1)), wk(Ek[kk]), yk(kk)
        };
      return (0, Uk.jsxs)(IY.e, {
        className: "WriteOnBoardBg",
        close: () => {
          lk.saveNow(), rk()
        },
        escDoesExit: !0,
        show: Rk,
        togglePointerLock: !1,
        globallyUniqueKey: "WriteOnBookComp",
        children: [(0, Uk.jsxs)("div", {
          className: "WriteOnBookWrapper",
          children: [(0, Uk.jsx)("textarea", {
            className: "BookTitleTextArea SmallTextLight",
            value: Lk,
            ref: qk,
            style: {
              fontSize: "2.5rem",
              lineHeight: `${Kk}rem`
            },
            onKeyDown: kk => {
              bk && kk.stopPropagation()
            },
            spellCheck: "false",
            autoComplete: "off",
            onChange: kk => {
              let Rk = kk.target.value;
              Rk = (0, Sc.w)(Rk, "YA"), Dk(Rk)
            },
            readOnly: !bk
          }), (0, Uk.jsx)("img", {
            src: ac("book_page", qc.j.ITEM, Xc),
            alt: "book_page",
            className: "WriteOnBookPageImg"
          }), (0, Uk.jsx)("div", {
            className: "BookTextAreaPadding",
            children: (0, Uk.jsx)("textarea", {
              className: "WriteOnBookPageTextArea",
              value: Qk,
              ref: Sk,
              style: {
                fontSize: `${nk}rem`,
                lineHeight: `${Kk}rem`
              },
              onKeyDown: kk => {
                bk && kk.stopPropagation()
              },
              spellCheck: "false",
              autoComplete: "off",
              onChange: kk => {
                const Rk = kk.target.value;
                wk((0, Sc.w)(Rk, "book")), Ck(!0)
              },
              readOnly: !bk
            })
          })]
        }), (0, Uk.jsxs)("div", {
          className: "BookNavigationWrapper",
          children: [(0, Uk.jsx)(qY.d, {
            disabled: 0 === Tk,
            onClick: () => {
              ak(Tk - 1)
            },
            className: "BookNavButton",
            children: "<"
          }), (0, Uk.jsx)("div", {
            style: {
              width: "2rem"
            }
          }), (0, Uk.jsx)(qY.d, {
            disabled: 9 === Tk,
            onClick: () => {
              ak(Tk + 1)
            },
            className: "BookNavButton",
            children: ">"
          }), (0, Uk.jsx)("div", {
            style: {
              width: "2rem"
            }
          }), (0, Uk.jsx)(qY.d, {
            onClick: () => {
              Bk(!bk), lk.save({
                ...Ik(),
                published: bk
              })
            },
            className: "BookNavButton",
            children: bk ? "Publish" : "Edit"
          })]
        })]
      })
    }));
    var vc = jk(4349),
      fc = jk(12533);

    function ic(kk) {
      let {
        show: Rk,
        buttons: jk
      } = kk;
      const {
        t: rk
      } = (0, qk.D)(), Qk = (0, Yk.useRef)(null);
      return (0, Yk.useEffect)((() => {
        var kk, jk;
        const rk = Rk ? (0, vc.D)() : null;
        if (!rk || !(0, Mk.l)()) return;
        const Yk = (0, vc.m)().findIndex((kk => kk.id === rk));
        (0, fc.q)(null !== (kk = null === (jk = Qk.current) || void 0 === jk ? void 0 : jk.children[Yk]) && void 0 !== kk ? kk : null)
      }), [Rk]), 0 === jk.length ? null : (0, Uk.jsx)("div", {
        ref: Qk,
        className: "ClientGameInventoryButtons",
        onPointerDown: kk => {
          kk.stopPropagation()
        },
        onPointerUp: kk => {
          kk.stopPropagation()
        },
        children: jk.map((kk => {
          const Rk = rk(kk.labelKey);
          return (0, Uk.jsxs)(qY.j, {
            className: kk.className,
            disabled: kk.disabled,
            onClick: () => {
              (0, vc.w)(kk)
            },
            ariaLabel: kk.iconOnly ? Rk : void 0,
            title: kk.iconOnly ? Rk : void 0,
            children: [kk.icon && (0, Uk.jsxs)("div", {
              className: "ClientGameInventoryButtonIcon",
              children: ["item" === kk.icon.kind && (0, Uk.jsx)(Xk.c, {
                itemName: kk.icon.name,
                amount: 0
              }), "image" === kk.icon.kind && (0, Uk.jsx)("img", {
                src: kk.icon.src,
                alt: "",
                draggable: !1
              }), "icon" === kk.icon.kind && (0, Uk.jsx)(Nk.e, {
                name: kk.icon.name
              })]
            }), !kk.iconOnly && Rk]
          }, kk.id)
        }))
      })
    }
    var Vc = jk(39271),
      sc = jk(38685),
      uc = jk(1811);
    let Pc = null;
    window.setShowInventoryAdsOverride = kk => {
      Pc = kk
    };
    const mc = 24e4;

    function hc(kk) {
      var Rk;
      let {
        draggedInfo: {
          name: jk,
          attributes: rk,
          amount: Yk
        },
        toAddRef: Qk
      } = kk;
      return (0, Uk.jsx)("div", {
        className: "DraggedInvenItem",
        ref: Qk,
        children: (0, Uk.jsx)(Xk.c, {
          itemName: jk,
          amount: Yk,
          enchantmentTier: null === rk || void 0 === rk || null === (Rk = rk.customAttributes) || void 0 === Rk ? void 0 : Rk.enchantmentTier,
          bar: (0, gk.g)(rk)
        })
      })
    }

    function gc(kk) {
      let {
        className: Rk = "",
        displayInfo: jk,
        domRef: rk
      } = kk;
      return (0, Uk.jsxs)(lY.b, {
        level: 2,
        surface: "page",
        className: `InvenHoveredItemInfo SmallTextBold ${Rk}`,
        ref: rk,
        children: [(0, Uk.jsx)(yk.e, {
          text: (0, mk.Ab)(jk.name, {
            fontStyle: jk.fontStyle
          })
        }), (0, Uk.jsx)("div", {
          className: "InvenHoveredItemInfoDescription",
          children: (0, Uk.jsx)(yk.e, {
            text: jk.desc
          })
        })]
      })
    }

    function ec(kk) {
      let {
        info: Rk,
        draggedInfo: jk
      } = kk;
      const rk = (0, Yk.useRef)(null);
      return (0, Yk.useLayoutEffect)((() => {
        const kk = rk.current,
          {
            left: jk,
            top: Yk
          } = function(kk, Rk, jk, rk) {
            const Yk = rk.left * jk.width / 100 + 4,
              Qk = jk.width - rk.right * jk.width / 100 - 4 - Rk.width,
              wk = rk.top * jk.height / 100 + 4,
              Tk = jk.height - 4 - Rk.height;
            return {
              left: Math.max(Yk, Math.min(kk.x - Rk.width / 2, Qk)),
              top: Math.max(wk, Math.min(kk.y - 48 - Rk.height, Tk))
            }
          }({
            x: Rk.initTouchX,
            y: Rk.initTouchY
          }, {
            width: kk.offsetWidth,
            height: kk.offsetHeight
          }, {
            width: window.innerWidth,
            height: window.innerHeight
          }, dk.c.get("notchSize"));
        kk.style.left = `${jk}px`, kk.style.top = `${Yk}px`
      }), [Rk]), (0, Uk.jsxs)(lY.b, {
        level: 2,
        surface: "page",
        className: "LongHoldSplitInfoUI SmallTextBold",
        ref: rk,
        children: [(0, Uk.jsx)("div", {
          className: "LongHoldSplitInfoUIInner",
          style: {
            width: jk.amount / Rk.maxAmount * 100 + "%"
          }
        }), (0, Uk.jsxs)("div", {
          className: "LongHoldSplitInfoUIText",
          children: [jk.amount, "/", Rk.maxAmount]
        })]
      })
    }
    var Wc = jk(933);
    const Oc = (0, Yk.memo)((function(kk) {
      let {
        show: Rk,
        onOpen: jk,
        onClose: rk
      } = kk;
      const Qk = (0, Yk.useRef)({
          pos: null
        }),
        [wk, Tk] = (0, Yk.useState)([0, 0, 0, 0]),
        {
          userContext: ck
        } = (0, Bk.d)();
      (0, ek.d)("ironChestOpenRequested", (kk => {
        let {
          pos: Rk,
          ownerDbId: rk,
          cachedPasskey: Yk
        } = kk;
        if (Qk.current.pos = Rk, rk !== ck.whamm) return null !== Yk ? (Tk(Yk), void yk(Yk)) : void jk();
        yk(wk)
      })), (0, ek.d)("localEffectUpdated", (kk => {
        "Thief" === kk && rk()
      }));
      const yk = kk => {
        const {
          pos: Rk
        } = Qk.current;
        Gk.gameBridge.send("openIronChest", {
          pos: Rk,
          Cw: kk
        })
      };
      return (0, Uk.jsx)(IY.e, {
        className: "IronChestPasskeyInputScreenOuter",
        close: rk,
        escDoesExit: !0,
        show: Rk,
        togglePointerLock: !1,
        globallyUniqueKey: "IronChestPasskeyInputScreen",
        children: (0, Uk.jsx)("div", {
          className: "IronChestPasskeyInputScreen",
          children: (0, Uk.jsx)(Mc, {
            Cw: wk,
            onPasskeyUpdated: Tk,
            confirmText: "ironChest:tryUnlock",
            onConfirm: () => {
              yk(wk)
            }
          })
        })
      })
    }));

    function Mc(kk) {
      let {
        className: Rk = "",
        Cw: jk,
        onPasskeyUpdated: rk,
        confirmText: Yk,
        onConfirm: Qk
      } = kk;
      const {
        t: wk
      } = (0, qk.D)();
      return (0, Uk.jsxs)("div", {
        className: `${Rk} IronChestPasskeyInput`,
        children: [(0, Uk.jsx)("div", {
          className: "SmallTextBold IronChestPasskeyInputTitle",
          children: wk("ironChest:passkeyInputTitle")
        }), (0, Uk.jsx)("div", {
          className: "IronChestPasskeyInputRow",
          children: new Array(Wc.e.ironChestPasskeyLength).fill(0).map(((kk, Rk) => (0, Uk.jsx)(ky, {
            digit: jk[Rk],
            onPasskeyDigitUpdated: kk => {
              const Yk = [...jk];
              Yk[Rk] = kk, rk(Yk)
            }
          }, Rk)))
        }), (0, Uk.jsx)(qY.j, {
          className: "IronChestPasskeyInputConfirmButton",
          onClick: Qk,
          children: wk(Yk)
        })]
      })
    }

    function ky(kk) {
      let {
        digit: Rk,
        onPasskeyDigitUpdated: jk
      } = kk;
      return (0, Uk.jsx)("div", {
        className: "IronChestPasskeyDigitInputWrapper",
        children: (0, Uk.jsxs)("div", {
          className: "IronChestPasskeyDigitInput",
          children: [(0, Uk.jsx)(qY.j, {
            className: "IronChestPasskeyChangeDigitButton",
            onClick: () => {
              jk(mk.e.mod(Rk + 1, 10))
            },
            children: (0, Uk.jsx)(Nk.e, {
              name: "angle-up"
            })
          }), (0, Uk.jsx)("div", {
            className: "SmallTextBold IronChestPasskeyDigit",
            children: Rk
          }), (0, Uk.jsx)(qY.j, {
            className: "IronChestPasskeyChangeDigitButton",
            onClick: () => {
              jk(mk.e.mod(Rk - 1, 10))
            },
            children: (0, Uk.jsx)(Nk.e, {
              name: "angle-down"
            })
          })]
        })
      })
    }

    function Ry(kk, Rk) {
      return function(kk) {
        return "number" === typeof kk && Number.isFinite(kk) && kk > 0
      }(Rk) ? Math.floor((null !== kk && void 0 !== kk ? kk : 0) / Rk) : null
    }

    function jy(kk, Rk, jk) {
      const rk = Ry(kk, Rk);
      return null === rk ? 0 : rk === jk ? 100 : (null !== kk && void 0 !== kk ? kk : 0) % Rk / Rk * 100
    }
    var ry = jk(39090),
      Yy = jk(42346);

    function Qy(kk) {
      let {
        specialItemInfo: Rk,
        setHovered: jk,
        pointerDown: rk,
        pointerUp: Qk,
        enchantingTablePosition: wk,
        enchantingTableBlockName: Tk
      } = kk;
      const {
        t: ck
      } = (0, qk.D)(), [yk, Ak] = (0, Yk.useState)(null), [Ck, Ek] = (0, Yk.useState)(null), Lk = (0, lk.i)("auraPerLevel"), Dk = Ry((0, ek.i)("aura"), Lk);
      (0, Yk.useEffect)((() => {
        if (!Rk) return void Ak(null);
        let kk = !0;
        return Gk.gameBridge.query("enchantingOffer", {
          slot: Rk.idx,
          name: Rk.name,
          blockName: Tk
        }).then((jk => {
          var rk, Yk;
          let {
            perks: Qk,
            options: wk
          } = jk;
          if (!kk) return;
          const Tk = {
            isEnchantable: Qk.length > 0,
            possibleEnchantments: Qk,
            options: wk.map((kk => {
              let {
                level: Rk,
                odds: jk
              } = kk;
              return {
                level: Rk,
                possibilities: Object.fromEntries(jk.map(((kk, Rk) => [`Tier ${Rk+1}`, kk])))
              }
            })),
            isAlreadyEnchanted: Qk.length > 0 && void 0 !== (null === (rk = Rk.attributes) || void 0 === rk || null === (Yk = rk.customAttributes) || void 0 === Yk ? void 0 : Yk.enchantmentTier)
          };
          Ak(Tk), (kk => {
            const Rk = kk.options.map((kk => Object.entries(kk.possibilities).map((kk => {
              let [Rk, jk] = kk;
              return {
                str: `${Rk}: ${jk>0?jk<.01?jk.toPrecision(1):jk.toFixed(2):0}%\n`,
                style: {
                  color: mk.qb[Rk]
                }
              }
            }))));
            Ek(Rk)
          })(Tk)
        })), () => {
          kk = !1
        }
      }), [Rk, wk, Tk]);
      const bk = [];
      for (let Yk = 0; Yk < Yy.f; Yk++) {
        const kk = null === yk || void 0 === yk ? void 0 : yk.options[Yk],
          rk = !kk || null === Dk || kk.level > Dk;
        bk.push((0, Uk.jsx)(qY.d, {
          className: "EnchantmentButton",
          onPointerEnter: kk ? kk => null === jk || void 0 === jk ? void 0 : jk()(!0, {
            name: "",
            desc: Ck[Yk]
          }, kk) : void 0,
          onPointerLeave: kk ? () => null === jk || void 0 === jk ? void 0 : jk()(!1) : void 0,
          onClick: rk ? void 0 : () => {
            Gk.gameBridge.send("enchantItem", {
              slot: Rk.idx,
              level: kk.level,
              tablePos: wk
            }), Ak(null)
          },
          disabled: rk,
          children: kk ? (0, Uk.jsxs)(Uk.Fragment, {
            children: [(0, Uk.jsxs)("h1", {
              className: "EnchantmentLevels",
              children: [ck("enchantments:cost"), ": ", ck("enchantments:levels", {
                level: kk.level
              })]
            }), (0, Uk.jsxs)("div", {
              className: "EnchantmentPossibilities",
              children: [(0, Uk.jsxs)("div", {
                className: "EnchantmentPossibilitiesRow",
                children: [(0, Uk.jsx)("span", {
                  className: "EnchantmentPossibilitiesTitle",
                  children: ck("enchantments:tier")
                }), Object.entries(kk.possibilities).map((kk => {
                  let [Rk, jk] = kk;
                  return 0 === jk ? null : (0, Uk.jsx)("span", {
                    className: "EnchantmentPossibilitiesValue",
                    style: {
                      color: mk.qb[Rk]
                    },
                    children: Rk
                  }, Rk)
                }))]
              }), (0, Uk.jsxs)("div", {
                className: "EnchantmentPossibilitiesRow",
                children: [(0, Uk.jsx)("span", {
                  className: "EnchantmentPossibilitiesTitle",
                  children: ck("enchantments:odds")
                }), Object.entries(kk.possibilities).map((kk => {
                  let [Rk, jk] = kk;
                  return 0 === jk ? null : (0, Uk.jsxs)("span", {
                    className: "EnchantmentPossibilitiesValue",
                    style: {
                      color: mk.qb[Rk]
                    },
                    children: [jk > 0 && jk < .1 ? "<0.1" : jk.toFixed(0 < jk && jk < .95 ? 1 : 0), "%"]
                  }, Rk)
                }))]
              })]
            })]
          }) : !1 === (null === yk || void 0 === yk ? void 0 : yk.isEnchantable) ? (0, Uk.jsx)("h1", {
            className: "EnchantmentLevels",
            children: ck("enchantments:notEnchantable")
          }) : (0, Uk.jsx)("h1", {
            className: "EnchantmentLevels",
            children: ck("enchantments:enterItem")
          })
        }, Yk))
      }
      return (0, Uk.jsxs)("div", {
        className: "EnchantingTable",
        children: [(0, Uk.jsx)("div", {
          className: "InvenLeftSideHeader SmallTextBold",
          children: Tk
        }), (0, Uk.jsxs)("div", {
          className: "EnchantingTableBody",
          children: [(0, Uk.jsxs)("div", {
            className: "EnchantingTableLeft",
            children: [(0, Uk.jsx)(rR, {
              idx: Wk,
              setHovered: kk => {
                null === jk || void 0 === jk || jk(Wk)(kk)
              },
              pointerDown: rk,
              pointerUp: Qk,
              draggedInfo: null,
              specialItemInfo: Rk,
              variation: "Enchanting Table"
            }), yk && yk.possibleEnchantments.length > 0 && (0, Uk.jsxs)("div", {
              className: "PossibleEnchantments",
              children: [(0, Uk.jsx)("h2", {
                children: "Possible Perks:"
              }), yk.possibleEnchantments.map((kk => (0, Uk.jsxs)(Yk.Fragment, {
                children: [(0, Uk.jsxs)("div", {
                  className: "PossibleEnchantmentName",
                  children: [(0, Uk.jsx)("div", {
                    className: "PossibleEnchantmentIcon",
                    children: (0, Uk.jsx)(Xk.c, {
                      itemName: `${kk} Enchantment`,
                      amount: 1
                    })
                  }), (0, Uk.jsx)("div", {
                    className: "PossibleEnchantmentNameText",
                    children: kk
                  })]
                }), (0, Uk.jsx)("div", {
                  className: "PossibleEnchantmentDescription",
                  children: ck((0, ry.h)(kk).translationKey)
                })]
              }, kk)))]
            })]
          }), (0, Uk.jsxs)("div", {
            className: "EnchantmentOptions",
            children: [yk && yk.isAlreadyEnchanted && (0, Uk.jsx)(lY.b, {
              level: 2,
              className: "AlreadyEnchantedWarning",
              children: ck("enchantments:alreadyEnchanted")
            }), bk]
          })]
        })]
      })
    }
    var wy = jk(42354);

    function Ty(kk) {
      var Rk;
      let {
        specialItemInfo: jk,
        setSpecialItemInfo: rk,
        setHovered: Qk,
        pointerDown: wk,
        pointerUp: Tk
      } = kk;
      const {
        t: ck
      } = (0, qk.D)(), yk = (0, ek.h)("inventory", (kk => kk.freeSlots)), [Ak, Ck] = (0, Yk.useState)(null);
      (0, Yk.useEffect)((() => {
        if (jk) {
          const kk = (0, wy.d)(jk.name, jk.amount);
          Ck({
            salvageable: !!kk,
            produces: kk
          })
        } else Ck(null)
      }), [jk, null === jk || void 0 === jk ? void 0 : jk.name, null === jk || void 0 === jk ? void 0 : jk.amount]);
      const Ek = !!jk && !(null === Ak || void 0 === Ak || !Ak.salvageable) && !(null !== (Rk = Ak.produces) && void 0 !== Rk && Rk.some((kk => {
        let {
          amt: Rk
        } = kk;
        return Rk < 1
      })));
      return (0, Uk.jsxs)("div", {
        className: "SalvagingTable",
        children: [(0, Uk.jsx)("div", {
          className: "InvenLeftSideHeader SmallTextBold",
          children: ck("item:salvagingTable")
        }), (0, Uk.jsxs)("div", {
          className: "SalvagingTableBody",
          children: [(0, Uk.jsx)("div", {
            className: "SalvagingTableLeft",
            children: (0, Uk.jsx)(rR, {
              idx: Wk,
              setHovered: kk => {
                null === Qk || void 0 === Qk || Qk(Wk)(kk)
              },
              pointerDown: wk,
              pointerUp: Tk,
              draggedInfo: null,
              specialItemInfo: jk,
              variation: "Salvaging Table"
            })
          }), (0, Uk.jsx)("div", {
            className: "SalvagingTableRight",
            children: (0, Uk.jsx)(qY.d, {
              className: "SalvageButton",
              onClick: Ek ? () => {
                const {
                  idx: kk,
                  name: Rk,
                  amount: Yk
                } = jk;
                Gk.gameBridge.send("salvageItem", {
                  slot: kk,
                  name: Rk,
                  amount: Yk
                }) && (Ck(null), rk(null))
              } : void 0,
              disabled: !Ek,
              children: Ak ? Ak.salvageable ? Ak.produces.some((kk => {
                let {
                  amt: Rk
                } = kk;
                return Rk < 1
              })) ? (0, Uk.jsx)("div", {
                className: "SalvageButtonText",
                children: (0, Uk.jsx)("div", {
                  className: "SalvageText Error",
                  children: ck("salvagingTable:notEnoughResources")
                })
              }) : yk < Ak.produces.length ? (0, Uk.jsx)("div", {
                className: "SalvageButtonText",
                children: (0, Uk.jsx)("div", {
                  className: "SalvageText Error",
                  children: ck("salvagingTable:notEnoughInventorySpace")
                })
              }) : (0, Uk.jsxs)("div", {
                className: "SalvageButtonText",
                children: [(0, Uk.jsx)("div", {
                  className: "SalvageText",
                  children: ck("salvagingTable:salvage")
                }), (0, Uk.jsx)("div", {
                  className: "SalvageIcons",
                  children: Ak.produces.map(((kk, Rk) => {
                    let {
                      item: jk,
                      amt: rk
                    } = kk;
                    return (0, Uk.jsx)("div", {
                      className: "SalvageIcon",
                      children: (0, Uk.jsx)(Xk.c, {
                        itemName: jk,
                        amount: Math.floor(rk)
                      })
                    }, Rk)
                  }))
                })]
              }) : (0, Uk.jsx)("div", {
                className: "SalvageButtonText",
                children: (0, Uk.jsx)("div", {
                  className: "SalvageText Error",
                  children: ck("salvagingTable:unsalvageable")
                })
              }) : (0, Uk.jsx)(Uk.Fragment, {})
            })
          })]
        })]
      })
    }
    var cy = jk(163),
      yy = jk(9674),
      Uy = jk(5497),
      Ay = jk(2307),
      Cy = jk(12538),
      Ey = jk(2293);

    function Gy(kk, Rk) {
      const jk = kk.map((kk => {
          let {
            items: Rk
          } = kk;
          return function(kk) {
            return JSON.stringify([...new Set(kk)].sort())
          }(Rk)
        })),
        rk = new Map;
      for (const wk of jk) {
        var Yk;
        rk.set(wk, (null !== (Yk = rk.get(wk)) && void 0 !== Yk ? Yk : 0) + 1)
      }
      const Qk = new Map;
      return kk.map(((kk, Yk) => {
        let {
          items: wk,
          amt: Tk
        } = kk, ck = 0;
        const yk = [];
        for (const jk of new Set(wk)) {
          const kk = Rk(jk);
          ck += kk, kk > 0 && yk.push(jk)
        }
        0 === yk.length && yk.push(wk[0]);
        const Uk = jk[Yk];
        let Ak = ck;
        if (rk.get(Uk) > 1) {
          var Ck;
          const kk = null !== (Ck = Qk.get(Uk)) && void 0 !== Ck ? Ck : ck;
          Ak = Math.max(Math.min(Tk, kk), 0), Qk.set(Uk, kk - Ak)
        }
        return {
          shownItems: yk,
          need: Tk,
          have: Ak,
          missing: Math.max(Tk - Ak, 0)
        }
      }))
    }

    function Ly(kk, Rk, jk) {
      const rk = kk.trim().toLowerCase();
      if ("" === rk) return 0;
      let Yk = null;
      for (const Qk of Rk) {
        const kk = Qk.toLowerCase().indexOf(rk);
        if (0 === kk) return 0;
        kk > 0 && (Yk = 1)
      }
      if (null !== Yk) return Yk;
      for (const Qk of jk)
        if (Qk.toLowerCase().includes(rk)) return 2;
      return null
    }

    function Dy(kk) {
      return kk.map((kk => {
        var Rk;
        return kk ? {
          name: kk.name,
          amount: null !== (Rk = kk.amount) && void 0 !== Rk ? Rk : 1
        } : null
      }))
    }

    function by(kk) {
      return kk < 1e3 ? `${kk}` : kk < 1e4 ? Math.floor(kk / 100) / 10 + "k" : `${Math.floor(kk/1e3)}k`
    }
    var By = jk(42357),
      Iy = jk(4824);
    const dy = qY.d,
      ly = {
        initialDelayMs: 400,
        intervalMs: 100
      },
      Sy = () => {
        const kk = (0, hR.c)();
        return kk ? kk.getPadRepeatTiming(ly) : ly
      };

    function qy(kk, Rk, jk) {
      var rk, Yk;
      const Qk = (0, Ok.q)(Rk, kk);
      let wk = null === (rk = Rk[kk]) || void 0 === rk ? void 0 : rk.description;
      if (jk && (null === (Yk = (0, By.f)().get(kk)) || void 0 === Yk || !Yk.hideIngredients)) {
        wk ? (wk = (0, mk.Ab)(wk), wk.push({
          str: "\n"
        })) : wk = [], wk.push({
          str: "\n"
        }), wk.push({
          str: "Can be crafted from:\n"
        });
        for (const kk of jk) "string" === typeof kk && (wk.push({
          icon: kk,
          style: {
            fontSize: "1.5em"
          }
        }), wk.push({
          str: " "
        }), wk.push(...(0, mk.Ab)((0, Ok.q)(Rk, kk))), wk.push({
          str: "\n"
        }))
      }
      return {
        name: Qk,
        desc: wk
      }
    }

    function ny(kk) {
      let {
        name: Rk,
        kA: jk
      } = kk;
      return `${Rk}_${jk}`
    }

    function Ky(kk) {
      var Rk;
      let {
        onClick: jk,
        itemName: rk,
        recipeId: Qk,
        isSelected: Tk,
        haveIngredients: ck,
        craftable: Ak,
        setHovered: Ck,
        padActions: Ek,
        marked: Gk,
        lock: Lk,
        itemInfo: Dk
      } = kk;
      const bk = (0, Yk.useRef)(null);
      return (0, Cy.h)(bk, {
        press: kk => !ck || "secondary" === kk && !Ak ? (Ek.refuse(), !1) : "primary" === kk ? (Ek.choose(), !0) : Ek.craft(),
        release: Ek.stopCraft,
        hints: {
          primary: "inventoryChooseRecipe",
          secondary: "inventoryCraft"
        }
      }), (0, Uk.jsxs)("div", {
        ref: bk,
        className: wk()("InvenItem", {
          CraftableItemNotEnoughIngredients: !ck && !Lk,
          CraftableItemMarked: Gk,
          CraftableItemLocked: void 0 !== Lk,
          CraftableItemLockedFar: (null !== (Rk = null === Lk || void 0 === Lk ? void 0 : Lk.stepsAway) && void 0 !== Rk ? Rk : 1) > 1
        }),
        "data-recipe-key": Qk,
        "data-pad-inventory-default": Tk ? "" : void 0,
        onClick: jk,
        style: {
          cursor: Tk ? null : "pointer"
        },
        onPointerEnter: kk => {
          null === Ck || void 0 === Ck || Ck(!0, qy(rk, Dk)), !Tk && (0, Ey.n)(kk.nativeEvent) && (0, QR.k)() && jk()
        },
        onPointerLeave: () => {
          null === Ck || void 0 === Ck || Ck(!1)
        },
        children: [(0, Uk.jsx)(Xk.c, {
          itemName: rk,
          amount: 1
        }), Gk && (0, Uk.jsx)("span", {
          className: "CraftableItemMarkBadge",
          "aria-hidden": "true",
          children: "!"
        }), Lk && (0, Uk.jsxs)("span", {
          className: "CraftableItemLockTag",
          children: [(0, Uk.jsx)(Nk.e, {
            name: "lock"
          }), (0, Uk.jsx)(yk.e, {
            text: Lk.tag
          })]
        })]
      })
    }

    function ay(kk) {
      let {
        idx: Rk,
        status: jk,
        shownItem: rk,
        dim: Qk,
        onHoverStart: Tk,
        onHoverEnd: ck,
        onPadBack: yk
      } = kk;
      const Ak = (0, Yk.useRef)(null);
      (0, Cy.h)(Ak, {
        press: () => !1,
        back: yk,
        hints: {
          back: "inventoryBackToRecipes"
        }
      });
      const Ck = jk.need > 0 ? Math.min(jk.have / jk.need, 1) : 1;
      return (0, Uk.jsxs)("div", {
        ref: Ak,
        className: wk()("CupTile", {
          Short: jk.missing > 0
        }),
        style: {
          width: Qk,
          height: Qk
        },
        "data-craft-ingredient": Rk,
        onPointerEnter: Tk,
        onPointerLeave: ck,
        children: [(0, Uk.jsx)("div", {
          className: "CupFill",
          style: {
            transform: `scaleY(${Ck})`
          }
        }), (0, Uk.jsx)(Xk.c, {
          itemName: rk,
          amount: 0
        }), (0, Uk.jsxs)("div", {
          className: "CupCount SmallTextBold",
          children: [by(jk.have), "/", by(jk.need)]
        })]
      })
    }

    function py(kk) {
      var Rk, jk, rk, Qk, Tk;
      let {
        show: ck,
        recipeItem: {
          name: Ak,
          kA: Ck,
          requires: Ek,
          produces: Lk,
          haveIngredients: Dk
        },
        detail: bk,
        onCraft: Bk,
        setHovered: Ik,
        craftButtonRef: dk,
        onPadBack: lk,
        showPadShortcut: Sk,
        refusedCount: nk,
        lock: Kk,
        itemInfo: ak
      } = kk;
      const {
        t: pk
      } = (0, qk.D)(), zk = null !== bk && !bk.roomForOne, Fk = null !== (Rk = null === bk || void 0 === bk ? void 0 : bk.craftAllTimes) && void 0 !== Rk ? Rk : 0, Hk = Gy(Ek, (kk => {
        var Rk;
        return null !== (Rk = null === bk || void 0 === bk ? void 0 : bk.amounts[kk]) && void 0 !== Rk ? Rk : 0
      }));
      let Zk = "4rem",
        tk = 4;
      3 === Ek.length || 4 === Ek.length ? Zk = "3.75rem" : Ek.length >= 5 && (Zk = "3rem"), 4 === Ek.length ? tk = 2 : Ek.length <= 6 && (tk = 3);
      const xk = `calc(${tk} * ${Zk} + ${tk-1} * 0.4rem + 1px)`,
        Jk = (0, Yk.useRef)(null),
        Nk = (0, Yk.useRef)(null);
      (0, Yk.useLayoutEffect)((() => {
        Jk.current.scrollTop = 0
      }), [Ak, Ck]);
      const vk = (0, Yk.useRef)(nk);
      (0, Yk.useEffect)((() => {
        if (nk === vk.current) return;
        vk.current = nk;
        const kk = (0, Iy.b)() ? [{
          opacity: 1
        }, {
          opacity: .4
        }, {
          opacity: 1
        }] : [{
          transform: "translateX(0)"
        }, {
          transform: "translateX(-0.25rem)"
        }, {
          transform: "translateX(0.25rem)"
        }, {
          transform: "translateX(-0.15rem)"
        }, {
          transform: "translateX(0)"
        }];
        for (const rk of null !== (Rk = null === (jk = Jk.current) || void 0 === jk ? void 0 : jk.querySelectorAll(".CupTile.Short, .CantCraftInfo")) && void 0 !== Rk ? Rk : []) {
          var Rk, jk;
          rk.animate(kk, {
            duration: 280,
            easing: "ease-out"
          })
        }
      }), [nk]);
      const fk = (kk, Rk, jk) => {
          var rk;
          if ((0, By.f)().has(Ak)) return void(jk && clearInterval(ik.current));
          const Yk = null !== (rk = null === bk || void 0 === bk ? void 0 : bk.resultStackable) && void 0 !== rk && rk,
            Qk = Dy(Gk.gameBridge.latest("inventory").player),
            {
              RA: wk,
              uT: Tk,
              amountAddedToSlot: ck
            } = Gk.gameBridge.send("craftRecipe", {
              name: Ak,
              kA: Ck,
              times: Rk || kk && Yk ? null : 1
            });
          if (wk > 0) {
            const Rk = [],
              rk = new Set(Ek.flatMap((kk => {
                let {
                  items: Rk
                } = kk;
                return Rk
              }))),
              wk = function(kk, Rk, jk) {
                const rk = [];
                for (let Yk = 0; Yk < kk.length; Yk++) {
                  const Qk = kk[Yk];
                  if (!Qk || !jk.has(Qk.name)) continue;
                  const wk = Rk[Yk],
                    Tk = (null === wk || void 0 === wk ? void 0 : wk.name) === Qk.name ? wk.amount : 0;
                  Tk < Qk.amount && rk.push({
                    idx: Yk,
                    itemName: Qk.name,
                    amount: Qk.amount - Tk
                  })
                }
                return rk
              }(Qk, Dy(Gk.gameBridge.latest("inventory").player), rk).slice(0, 12),
              Uk = jk ? 0 : Math.min(50, 400 / wk.length),
              Ck = jk ? 220 : 320;
            for (const kk of wk) {
              var yk;
              const jk = Ek.findIndex((Rk => {
                  let {
                    items: jk
                  } = Rk;
                  return jk.includes(kk.itemName)
                })),
                rk = null === (yk = Jk.current) || void 0 === yk ? void 0 : yk.querySelector(`[data-craft-ingredient="${jk}"]`),
                Yk = (0, Ok.f)(kk.idx);
              rk && Yk && Rk.push({
                kind: "ingredient",
                itemName: kk.itemName,
                amount: kk.amount,
                uT: kk.idx,
                from: Yk,
                to: (0, Ok.f)(rk),
                delayMs: Math.round(Rk.length * Uk),
                durationMs: Ck
              })
            }
            let Lk;
            if (null !== Tk && ck > 0 && Nk.current) {
              const kk = Rk.length > 0 ? Rk[Rk.length - 1].delayMs + .6 * Ck : 0;
              Lk = {
                itemName: Ak,
                amount: ck,
                uT: Tk,
                from: (0, Ok.f)(Nk.current),
                delayMs: Math.round(kk)
              }
            }
            Bk(Lk, kk && !Yk ? Tk : null, Rk), sc.soundManager.play("wood1", .5).rate(1.75)
          }
        },
        ik = (0, Yk.useRef)(null);
      (0, Yk.useEffect)((() => () => {
        clearInterval(ik.current)
      }), []);
      const Vk = (kk, Rk) => {
          fk(kk, !1, !1), clearInterval(ik.current), Rk && (ik.current = setTimeout((() => {
            ik.current = setInterval((() => {
              fk(kk, !1, !0)
            }), Rk.intervalMs)
          }), Rk.initialDelayMs))
        },
        sk = () => {
          clearInterval(ik.current)
        },
        uk = !Dk || zk || Boolean(Kk),
        Pk = (0, Yk.useRef)(null),
        mk = null !== (jk = null === (rk = (0, Aj.e)()) || void 0 === rk ? void 0 : rk.hideButtonHints) && void 0 !== jk && jk,
        hk = null !== (Qk = null === (Tk = (0, hR.c)()) || void 0 === Tk ? void 0 : Tk.getBoundButton("inventorySecondary")) && void 0 !== Qk ? Qk : null,
        gk = () => !uk && (fk(!1, !0, !1), !0);
      (0, Cy.h)(dk, {
        press: kk => "secondary" === kk ? gk() : !uk && (Vk(!1, Sy()), !0),
        release: sk,
        back: lk,
        hints: {
          primary: "inventoryCraft",
          secondary: "inventoryCraftAll",
          back: "inventoryBackToRecipes"
        }
      }), (0, Cy.h)(Pk, {
        press: gk,
        back: lk,
        hints: {
          primary: "inventoryCraftAll",
          back: "inventoryBackToRecipes"
        }
      });
      const [ek, Wk] = (0, Yk.useState)(0), [Mk, kR] = (0, Yk.useState)(null);
      (0, Yk.useEffect)((() => {
        if (!0 === ck) {
          Wk(0);
          const kk = setInterval((() => {
            Wk((kk => kk + 1))
          }), 1e3);
          return () => {
            clearInterval(kk)
          }
        }
        return () => {}
      }), [ck]);
      const RR = null === bk || void 0 === bk ? void 0 : bk.ingredientsCraftedFrom,
        jR = (0, Yk.useRef)(Ik);
      (0, Yk.useEffect)((() => {
        jR.current = Ik
      }), [Ik]);
      const rR = !(null === Kk || void 0 === Kk || !Kk.hideIngredients);
      (0, Yk.useEffect)((() => {
        var kk, Rk;
        if (!Mk) return;
        if (rR) return kR(null), void(null === (Rk = jR.current) || void 0 === Rk || Rk.call(jR, !1));
        const jk = Mk[ek % Mk.length];
        null === (kk = jR.current) || void 0 === kk || kk.call(jR, !0, qy(jk, ak, null === RR || void 0 === RR ? void 0 : RR[jk]))
      }), [Mk, ek, ak, RR, rR]);
      const YR = !!Kk,
        QR = (0, Yk.useRef)(!1);
      (0, Yk.useEffect)((() => {
        var kk;
        YR && (clearInterval(ik.current), rR && QR.current && (QR.current = !1, null === (kk = jR.current) || void 0 === kk || kk.call(jR, !1)))
      }), [YR, rR]);
      const wR = (0, Ok.q)(ak, Ak);
      return (0, Uk.jsxs)("div", {
        ref: Jk,
        className: "CraftableInfo SmallTextBold",
        children: [(0, Uk.jsx)("div", {
          className: "CraftableHeader",
          children: (0, Uk.jsx)(yk.e, {
            text: wR
          })
        }), !rR && (0, Uk.jsx)("div", {
          className: wk()("CraftableIngredients", {
            Compact: Ek.length >= 5
          }),
          style: {
            maxWidth: xk
          },
          children: Hk.map(((kk, Rk) => {
            const jk = kk.shownItems[ek % kk.shownItems.length];
            return (0, Uk.jsx)(ay, {
              idx: Rk,
              status: kk,
              shownItem: jk,
              dim: Zk,
              onHoverStart: () => {
                kR(kk.shownItems)
              },
              onHoverEnd: () => {
                kR(null), null === Ik || void 0 === Ik || Ik(!1)
              },
              onPadBack: lk
            }, Rk)
          }))
        }), Kk && (0, Uk.jsx)("div", {
          className: "CantCraftInfo CraftableLockReason",
          children: (0, Uk.jsx)(yk.e, {
            text: Kk.reason
          })
        }), !Kk && (!Dk || zk) && (0, Uk.jsxs)("div", {
          className: "CantCraftInfo",
          children: [!Dk && "Missing ingredients", (0, Uk.jsx)("br", {}), zk && "Inventory is full"]
        }), !rR && (0, Uk.jsxs)(Uk.Fragment, {
          children: [(0, Uk.jsxs)(dy, {
            ref: dk,
            className: "DoCraftButton",
            onPointerDown: kk => {
              Vk((0, Ok.t)(kk), (0, Ey.n)(kk.nativeEvent) ? Sy() : ly)
            },
            onPointerUp: sk,
            onPointerLeave: sk,
            disabled: uk,
            children: [Sk && hk && !uk && !mk && (0, Uk.jsx)(Uj.e, {
              className: "CraftShortcutGlyph",
              glyph: hk
            }), (0, Uk.jsx)("div", {
              ref: Nk,
              className: "DoCraftItem",
              onPointerEnter: () => {
                QR.current = !0, null === Ik || void 0 === Ik || Ik(!0, qy(Ak, ak))
              },
              onPointerLeave: () => {
                QR.current = !1, null === Ik || void 0 === Ik || Ik(!1)
              },
              children: (0, Uk.jsx)(Xk.c, {
                itemName: Ak,
                amount: Lk
              })
            })]
          }), (0, Uk.jsxs)(dy, {
            ref: Pk,
            className: "DoCraftAllButton",
            onPointerDown: kk => {
              fk((0, Ok.t)(kk), !0, !1)
            },
            disabled: uk,
            children: [(0, Uk.jsx)("span", {
              className: "CraftAllLabel",
              children: pk("general:craftAll")
            }), Fk > 0 && (0, Uk.jsxs)("span", {
              className: "CraftAllCount",
              children: ["x", by(Fk)]
            })]
          })]
        })]
      })
    }

    function zy(kk) {
      let {
        selectedIdx: Rk,
        hidden: jk
      } = kk;
      const rk = (0, Mk.z)(),
        Qk = (0, Yk.useRef)(null);
      return (0, Yk.useLayoutEffect)((() => {
        const kk = Qk.current,
          rk = null === kk || void 0 === kk ? void 0 : kk.parentElement;
        if (!rk || !kk) return;
        const Yk = rk.querySelector(".CraftableItems");
        jk && (kk.style.opacity = "0");
        const wk = new ResizeObserver((() => {
            var Qk, wk;
            if (jk) return void(kk.style.opacity = "0");
            const Tk = null === Yk || void 0 === Yk ? void 0 : Yk.children[Rk],
              ck = null === (Qk = null !== (wk = null === Tk || void 0 === Tk ? void 0 : Tk.querySelector(".InvenItem")) && void 0 !== wk ? wk : Tk) || void 0 === Qk ? void 0 : Qk.getBoundingClientRect();
            if (!ck || 0 === ck.width) return void(kk.style.opacity = "0");
            const yk = rk.getBoundingClientRect();
            kk.style.opacity = "1", kk.style.width = `${ck.width}px`, kk.style.height = `${ck.height}px`, kk.style.transform = `translate(${ck.left-yk.left+rk.scrollLeft}px, ${ck.top-yk.top+rk.scrollTop}px)`
          })),
          Tk = new MutationObserver((() => {
            wk.unobserve(rk), wk.observe(rk)
          }));
        return wk.observe(rk), Yk && (Tk.observe(Yk, {
          childList: !0,
          subtree: !0
        }), wk.observe(Yk)), () => {
          Tk.disconnect(), wk.disconnect()
        }
      }), [Rk, jk]), (0, Uk.jsx)("div", {
        ref: Qk,
        className: wk()("SelectionReticle", {
          Secondary: rk
        })
      })
    }

    function Fy(kk, Rk, jk) {
      return kk ? (0, cy.b)(yy.h, kk) ? Hy(kk, Rk, jk) : kk : jk("classicGame:handCrafting")
    }

    function Hy(kk, Rk, jk) {
      var rk;
      const Yk = null === (rk = Rk[kk]) || void 0 === rk ? void 0 : rk.displayName;
      if ("string" === typeof Yk) return jk(Yk);
      const Qk = Gk.gameBridge.latest("hiddenPlayerNames");
      return Array.isArray(Yk) ? Yk.map((kk => {
        if ("string" === typeof kk) return kk;
        if ("translationKey" in kk) return jk(kk.translationKey, (0, qk.o)(kk.params, Qk));
        if ("str" in kk) {
          if ("string" === typeof kk.str) return kk.str;
          if ("translationKey" in kk.str) return jk(kk.str.translationKey, (0, qk.o)(kk.str.params, Qk))
        }
        return ""
      })).join("") : Yk && "translationKey" in Yk ? jk(Yk.translationKey, (0, qk.o)(Yk.params, Qk)) : kk
    }

    function Zy(kk, Rk) {
      return kk === Rk || null !== kk && null !== Rk && kk.name === Rk.name && kk.kA === Rk.kA
    }

    function oy(kk) {
      var Rk, jk, rk;
      let {
        show: Qk,
        onCraft: wk,
        dispatchSelectedCraftable: Tk,
        selectedCraftable: ck,
        craftingStation: yk,
        setHovered: Ak
      } = kk;
      const {
        t: Ck
      } = (0, qk.D)(), [Ek, Lk] = (0, Yk.useState)(""), [Dk, bk] = (0, Yk.useState)(0);
      (0, Yk.useEffect)((() => {
        Qk || (Lk(""), bk((kk => kk + 1)))
      }), [Qk]);
      const [Bk, Ik] = (0, Yk.useState)(yk);
      Bk !== yk && (Ik(yk), "" !== Ek && (Lk(""), bk((kk => kk + 1))));
      const dk = (0, Yk.useRef)(null),
        lk = (0, Yk.useRef)(null),
        Sk = (0, QR.m)(),
        nk = Sk.showing && "recipe" === Sk.kind,
        [Kk, ak] = (0, Yk.useState)(0),
        pk = null !== yk && void 0 !== yk ? yk : null,
        zk = (0, Yk.useRef)(null),
        Fk = kk => {
          return !((Rk = zk.current) === (jk = kk) || null !== Rk && null !== jk && Rk.station === jk.station && Zy(Rk.recipe, jk.recipe)) && (zk.current = kk, Gk.gameBridge.send("focusCrafting", kk), !0);
          var Rk, jk
        };
      Fk(Qk ? {
        station: pk,
        recipe: (null === (Rk = zk.current) || void 0 === Rk ? void 0 : Rk.station) === pk ? zk.current.recipe : null
      } : null);
      let Hk = Gk.gameBridge.latest("crafting");
      const Zk = (0, ek.i)("itemInfo"),
        tk = "" !== Ek.trim(),
        Xk = (0, By.y)(),
        xk = (0, By.w)(),
        Jk = (0, By.A)(),
        Nk = function(kk, Rk) {
          const [jk, rk] = (0, Yk.useState)(!1);
          (0, Yk.useEffect)((() => {
            if (!kk) return void rk(!1);
            const Rk = setTimeout((() => {
              rk(!0)
            }), 0);
            return () => {
              clearTimeout(Rk)
            }
          }), [kk]);
          const Qk = kk && jk,
            wk = (0, Yk.useRef)({
              station: Rk,
              at: new Map
            });
          return (wk.current.station !== Rk || !Qk && wk.current.at.size > 0) && (wk.current = {
            station: Rk,
            at: new Map
          }), Qk ? wk.current.at : null
        }(Qk, yk);
      let vk = Hk.recipes.filter((kk => {
        let {
          listed: Rk
        } = kk;
        return Rk
      }));
      if (tk) {
        const kk = [];
        for (const Rk of Hk.recipes) {
          var fk;
          const jk = null !== (fk = xk.get(Rk.name)) && void 0 !== fk && fk.hideIngredients ? [] : Rk.requires.flatMap((kk => {
              let {
                items: Rk
              } = kk;
              return Rk.flatMap((kk => [kk, Hy(kk, Zk, Ck)]))
            })),
            rk = Ly(Ek, [Rk.name, Hy(Rk.name, Zk, Ck)], jk);
          null !== rk && kk.push({
            item: Rk,
            rank: rk
          })
        }
        kk.sort(((kk, Rk) => kk.rank - Rk.rank)), vk = kk.map((kk => {
          let {
            item: Rk
          } = kk;
          return Rk
        }))
      } else {
        if (Nk && Nk.size > 0) {
          const kk = Hk.recipes.filter((kk => !kk.listed && Nk.has(ny(kk))));
          vk = vk.concat(kk)
        }
        vk = (0, By.k)(vk, Xk, xk, Jk), Nk && (vk = (0, By.i)(vk, Nk, ny))
      }
      const ik = kk => vk.find((Rk => ny(Rk) === kk)),
        Vk = `${yk}|${Ek}`,
        [sk, uk] = (0, Yk.useState)(null),
        Pk = (null === sk || void 0 === sk ? void 0 : sk.context) === Vk ? sk.key : null,
        mk = ck ? ny(ck) : null,
        hk = null !== (jk = null !== (rk = ik(mk)) && void 0 !== rk ? rk : ik(Pk)) && void 0 !== jk ? jk : vk[0],
        gk = hk ? ny(hk) : null,
        Wk = hk ? {
          name: hk.name,
          kA: hk.kA
        } : null;
      Qk && Fk({
        station: pk,
        recipe: Wk
      }) && (Hk = Gk.gameBridge.latest("crafting")), gk !== mk && gk !== Pk && uk(gk ? {
        context: Vk,
        key: gk
      } : null), (0, Yk.useEffect)((() => () => {
        zk.current = null, Gk.gameBridge.send("focusCrafting", null)
      }), []);
      const Ok = Zy(Hk.detail, Wk) ? Hk.detail : null,
        Mk = null !== Ok && !Ok.roomForOne,
        kR = vk.findIndex((kk => ny(kk) === ny(hk))),
        RR = () => lk.current ? (0, Cy.e)(lk.current) : null,
        jR = (0, Yk.useRef)(null),
        rR = (0, Yk.useRef)(0);
      rR.current++;
      const YR = rR.current;
      (0, Yk.useEffect)((() => {
        const kk = jR.current;
        if (!kk || YR <= kk.afterRender) return;
        if (jR.current = null, kk.key !== gk) return;
        const Rk = RR();
        var jk;
        null !== Rk && void 0 !== Rk && Rk.press("primary") && !kk.held && (null === (jk = Rk.release) || void 0 === jk || jk.call(Rk))
      }));
      const wR = kk => {
          const Rk = {
            name: kk.name,
            kA: kk.kA
          };
          return {
            choose: () => {
              Tk(Rk), (0, fc.q)(lk.current)
            },
            craft: () => {
              var kk, jk;
              return Tk(Rk), ny(Rk) !== ny(hk) ? (jR.current = {
                key: ny(Rk),
                held: !0,
                afterRender: rR.current
              }, !0) : null !== (kk = null === (jk = RR()) || void 0 === jk ? void 0 : jk.press("primary")) && void 0 !== kk && kk
            },
            stopCraft: () => {
              var kk, Rk;
              jR.current ? jR.current.held = !1 : null === (kk = RR()) || void 0 === kk || null === (Rk = kk.release) || void 0 === Rk || Rk.call(kk)
            },
            refuse: () => {
              ny(Rk) !== ny(hk) && Tk(Rk), ak((kk => kk + 1))
            }
          }
        },
        TR = () => {
          var kk, Rk, jk;
          (0, fc.q)(null !== (kk = null === (Rk = dk.current) || void 0 === Rk || null === (jk = Rk.querySelector(".CraftableItems")) || void 0 === jk ? void 0 : jk.children[kR]) && void 0 !== kk ? kk : null)
        },
        cR = vk.map(ny).join("|"),
        yR = (0, Yk.useRef)(cR);
      return (0, Yk.useEffect)((() => {
        yR.current !== cR && (yR.current = cR, nk && kR >= 0 && (0, QR.k)() && TR())
      })), (0, Uk.jsxs)("div", {
        className: "Craftables",
        children: [(0, Uk.jsx)("div", {
          className: "InvenLeftSideHeader SmallTextBold",
          children: Fy(yk, Zk, Ck)
        }), (0, Uk.jsxs)("div", {
          className: "CraftablesBody",
          children: [(0, Uk.jsx)(Ay.d, {
            className: "CraftingSearch",
            placeholderText: Ck("general:searchRecipes"),
            defaultValue: Ek,
            maxLength: 100,
            onValueChange: kk => {
              Lk(kk)
            },
            blurOnEnter: !0
          }, Dk), 0 === vk.length && tk && (0, Uk.jsx)("div", {
            className: "CraftingNoMatches SmallTextBold",
            children: Ck("general:noRecipesMatchSearch")
          }), vk.length > 0 && (0, Uk.jsxs)(Uk.Fragment, {
            children: [(0, Uk.jsxs)("div", {
              ref: dk,
              className: "CraftablesLeftSide",
              children: [(0, Uk.jsx)(Uy.e, {
                lazyLoadedClassName: "CraftableItems",
                observerUpdateDeps: [JSON.stringify(vk.map((kk => {
                  let {
                    name: Rk,
                    kA: jk,
                    haveIngredients: rk
                  } = kk;
                  return {
                    name: Rk,
                    kA: jk,
                    haveIngredients: rk
                  }
                })))],
                observing: Qk,
                children: vk.map((kk => {
                  const {
                    name: Rk,
                    kA: jk,
                    haveIngredients: rk
                  } = kk, Yk = ny(kk);
                  return (0, Uk.jsx)(Ky, {
                    recipeId: Yk,
                    itemName: Rk,
                    onClick: () => {
                      Tk({
                        name: Rk,
                        kA: jk
                      })
                    },
                    isSelected: ny(hk) === Yk,
                    haveIngredients: rk,
                    craftable: rk && !xk.has(Rk) && !(ny(hk) === Yk && Mk),
                    setHovered: Ak,
                    padActions: wR(kk),
                    marked: Xk.has(Rk),
                    lock: xk.get(Rk),
                    itemInfo: Zk
                  }, Yk)
                }))
              }), (0, Uk.jsx)(zy, {
                selectedIdx: kR,
                hidden: nk && Sk.steppingSlots
              })]
            }), (0, Uk.jsx)(py, {
              show: Qk,
              recipeItem: hk,
              detail: Ok,
              onCraft: wk,
              setHovered: Ak,
              craftButtonRef: lk,
              onPadBack: TR,
              showPadShortcut: nk,
              refusedCount: Kk,
              lock: xk.get(hk.name),
              itemInfo: Zk
            })]
          })]
        })]
      })
    }
    var ty = jk(2901),
      Xy = jk(12524);
    class xy {
      constructor(kk, Rk, jk) {
        this.commit = kk, this.delayMs = Rk, this.defers = jk, this.pending = null, this.timer = void 0, this.held = !1, this.flush = () => {
          clearTimeout(this.timer);
          const kk = this.pending;
          null !== kk && (this.pending = null, this.commit(kk))
        }
      }
      type(kk) {
        this.pending = kk, clearTimeout(this.timer), this.held || this.defers() ? this.held || (this.timer = setTimeout(this.flush, this.delayMs)) : this.flush()
      }
      getTyped(kk) {
        var Rk;
        return null !== (Rk = this.pending) && void 0 !== Rk ? Rk : kk
      }
      isHeld() {
        return this.held
      }
      setHeld(kk) {
        this.held = kk, kk || this.flush()
      }
    }

    function Jy(kk, Rk) {
      for (let jk = kk.indexOf(Rk); - 1 !== jk; jk = kk.indexOf(Rk, jk + 1))
        if (0 === jk || !/[\p{L}\p{N}]/u.test(kk[jk - 1])) return !0;
      return !1
    }

    function Ny(kk) {
      return null === kk ? "creativeInventory:all" : `creativeInventory:${kk}`
    }

    function vy(kk) {
      let {
        category: Rk
      } = kk;
      return null === Rk ? (0, Uk.jsx)(Nk.e, {
        name: "layer-group"
      }) : (0, Uk.jsx)(Xk.c, {
        itemName: NQ.creativeItemCategoryIcons[Rk],
        amount: 0
      })
    }

    function fy(kk) {
      let {
        labelKey: Rk,
        isSelected: jk,
        onSelect: rk,
        setHovered: Yk,
        children: Qk
      } = kk;
      return (0, Uk.jsx)("div", {
        className: wk()("CreativeCategoryTab", {
          Selected: jk
        }),
        onClick: rk,
        onPointerEnter: kk => {
          (0, Ok.p)(kk) || Yk(!0, {
            name: {
              translationKey: Rk
            },
            desc: ""
          })
        },
        onPointerLeave: () => {
          Yk(!1)
        },
        children: Qk
      })
    }

    function iy(kk) {
      let {
        categories: Rk,
        selectedCategory: jk,
        onSelect: rk
      } = kk;
      const {
        t: Qk
      } = (0, qk.D)(), [Tk, ck] = (0, Yk.useState)(!1), yk = (0, Yk.useRef)(null), Ak = (0, Yk.useCallback)((() => {
        ck(!1)
      }), []);
      return (0, ty.e)(yk, Ak), (0, Uk.jsxs)("div", {
        className: "CreativeCategoryDropdown",
        ref: yk,
        children: [(0, Uk.jsxs)("div", {
          className: "CreativeCategoryDropdownButton",
          onClick: () => {
            ck(!Tk)
          },
          children: [(0, Uk.jsx)("div", {
            className: "CreativeCategoryIcon",
            children: (0, Uk.jsx)(vy, {
              category: jk
            })
          }), (0, Uk.jsx)("span", {
            children: Qk(Ny(jk))
          }), (0, Uk.jsx)(Nk.e, {
            name: Tk ? "caret-up" : "caret-down"
          })]
        }), Tk && (0, Uk.jsx)("div", {
          className: "CreativeCategoryDropdownMenu",
          children: Rk.map((kk => (0, Uk.jsxs)("div", {
            className: wk()("CreativeCategoryDropdownOption", {
              Selected: jk === kk
            }),
            onClick: () => {
              rk(kk), ck(!1)
            },
            children: [(0, Uk.jsx)("div", {
              className: "CreativeCategoryIcon",
              children: (0, Uk.jsx)(vy, {
                category: kk
              })
            }), (0, Uk.jsx)("span", {
              children: Qk(Ny(kk))
            })]
          }, null !== kk && void 0 !== kk ? kk : "all")))
        })]
      })
    }
    const Vy = (0, Yk.memo)((function(kk) {
      let {
        creativeScrollDiv: Rk,
        playerInvenNumSlots: jk,
        getSetHoveringForIdx: rk,
        getPointerDownForIdx: Qk,
        getPointerUpForIdx: Tk,
        creativeSearchVal: yk,
        setCreativeSearchVal: Ak,
        creativeCategory: Ck,
        setCreativeCategory: Ek,
        show: Lk
      } = kk;
      const {
        t: Dk
      } = (0, qk.D)(), bk = (0, ek.i)("creativeVisibility"), {
        userContext: Ik
      } = (0, Bk.d)(), Sk = (0, lk.i)("canUseDevCreativeItems"), nk = Ik.playerHasRank("developer") || !!Sk, Kk = (0, Yk.useMemo)((() => uy("", bk, nk)), [bk, nk]);
      (0, Yk.useEffect)((() => {
        const kk = (0, NQ.creativeItemIds)();
        Gk.gameBridge.send("prewarmCreativeIcons", Kk.filter((Rk => !(0, NQ.showOnlyInCreativeCategory)(kk[Rk]))).slice(0, 63).map((Rk => String(kk[Rk]))))
      }), [Kk]);
      const ak = (0, Yk.useMemo)((() => {
          const kk = (0, NQ.creativeItemIds)(),
            Rk = new Set(Kk.map((Rk => (0, NQ.creativeCategoryOf)(kk[Rk]))));
          return NQ.creativeItemCategories.filter((kk => Rk.has(kk)))
        }), [Kk]),
        pk = null !== Ck && ak.includes(Ck) ? Ck : null,
        zk = (0, Yk.useMemo)((() => "" === yk ? Kk : uy(yk, bk, nk)), [Kk, yk, bk, nk]),
        Fk = (0, Yk.useMemo)((() => {
          const kk = (0, NQ.creativeItemIds)();
          return null !== pk ? zk.filter((Rk => (0, NQ.creativeCategoryOf)(kk[Rk]) === pk)) : "" === yk ? zk.filter((Rk => !(0, NQ.showOnlyInCreativeCategory)(kk[Rk]))) : zk
        }), [zk, pk, yk]),
        Hk = rk();

      function Zk(kk) {
        Ek(kk), Rk.current.scrollTop = 0
      }
      const tk = [null, ...ak],
        {
          isTouchScreen: Xk
        } = (0, dk.p)(["isTouchScreen"]),
        xk = !Xk,
        Jk = (0, Yk.useRef)(null),
        [vk, fk] = (0, Yk.useState)(0);
      (0, Yk.useEffect)((() => {
        const kk = Jk.current;
        if (!kk) return;
        const Rk = new ResizeObserver((kk => {
          fk(kk[0].contentRect.height)
        }));
        return Rk.observe(kk), () => {
          Rk.disconnect()
        }
      }), [xk]);
      const ik = (0, Yk.useRef)(null),
        Vk = (0, Yk.useCallback)((function kk() {
          "up" === ik.current ? Rk.current.scrollTop -= 10 : "down" === ik.current && (Rk.current.scrollTop += 10), ik.current && requestAnimationFrame(kk)
        }), [Rk]),
        sk = (0, Yk.useCallback)((function(kk) {
          ik.current || (ik.current = kk, Vk())
        }), [Vk]);

      function uk() {
        ik.current = null
      }
      const Pk = (0, Yk.useRef)({
        creativeSearchVal: yk,
        setCreativeSearchVal: Ak
      });
      Pk.current = {
        creativeSearchVal: yk,
        setCreativeSearchVal: Ak
      };
      const [mk] = (0, Yk.useState)((() => new xy((kk => {
        Pk.current.setCreativeSearchVal(kk)
      }), 250, Mk.l))), hk = kk => {
        var jk;
        null === (jk = Rk.current) || void 0 === jk || jk.classList.toggle("CreativeItemSlotsStale", kk)
      };
      (0, ck.e)(Xy.e, (kk => {
        mk.setHeld(kk), kk || hk(!1)
      })), (0, Yk.useEffect)((() => mk.flush), [mk]);
      const gk = (0, Uk.jsx)(Ay.d, {
          className: "CreativeItemSlotsSearch",
          placeholderText: "Search",
          defaultValue: yk,
          maxLength: 1e4,
          onValueChange: (kk, Rk) => {
            "" === mk.getTyped(Pk.current.creativeSearchVal) && "" !== kk && Ek(null), mk.type(kk), hk(mk.isHeld())
          },
          onEnter: mk.flush,
          blurOnEnter: !0
        }),
        Wk = (0, Uk.jsxs)("div", {
          className: "CreateItemSlotsScrollable",
          children: [Xk && (0, Uk.jsxs)("div", {
            className: "CreativeScrollButtons",
            children: [(0, Uk.jsx)("div", {
              className: "CreativeScrollButton Up",
              onPointerDown: () => {
                sk("up")
              },
              onPointerLeave: uk,
              onPointerUp: uk,
              children: (0, Uk.jsx)(Nk.e, {
                name: "arrow-up"
              })
            }), (0, Uk.jsx)("div", {
              className: "CreativeScrollButton Down",
              onPointerDown: () => {
                sk("down")
              },
              onPointerLeave: uk,
              onPointerUp: uk,
              children: (0, Uk.jsx)(Nk.e, {
                name: "arrow-up"
              })
            })]
          }), (0, Uk.jsxs)("div", {
            className: "CreativeItemSlots",
            ref: Rk,
            children: [0 === Fk.length && "" !== yk && (0, Uk.jsx)("div", {
              className: "CreativeItemSlotsEmpty",
              children: Dk("general:noResults")
            }), (0, Uk.jsx)(Uy.e, {
              lazyLoadedClassName: "CreativeItemSlotsInner",
              observerUpdateDeps: [yk, pk],
              observerRoot: "CreativeItemSlots",
              observing: Lk,
              children: Fk.map((kk => {
                const Rk = jk + kk;
                return (0, Uk.jsx)(rR, {
                  idx: Rk,
                  draggedInfo: null,
                  specialItemInfo: null,
                  setHovered: rk(Rk),
                  pointerDown: Qk(Rk),
                  pointerUp: Tk(Rk)
                }, Rk)
              }))
            })]
          })]
        });
      return (0, Uk.jsxs)("div", {
        className: wk()("CreativeItemSlotsWrapper", xk ? "WithRail" : "WithDropdown"),
        children: [xk && (0, Uk.jsx)("div", {
          className: "CreativeCategoryRail",
          ref: Jk,
          style: {
            "--rail-height": vk > 0 ? `${vk}px` : void 0,
            "--tab-rows": Math.ceil(tk.length / 2)
          },
          children: tk.map((kk => (0, Uk.jsx)(fy, {
            labelKey: Ny(kk),
            isSelected: pk === kk,
            onSelect: () => {
              Zk(kk)
            },
            setHovered: Hk,
            children: (0, Uk.jsx)(vy, {
              category: kk
            })
          }, null !== kk && void 0 !== kk ? kk : "all")))
        }), (0, Uk.jsxs)("div", {
          className: "CreativeItemSlotsMain",
          children: [(0, Uk.jsxs)("div", {
            className: "CreativeItemSlotsSearchRow",
            children: [gk, !xk && (0, Uk.jsx)(iy, {
              categories: tk,
              selectedCategory: pk,
              onSelect: Zk
            })]
          }), Wk]
        })]
      })
    }));

    function sy(kk) {
      var Rk;
      return null !== (Rk = (0, JQ.f)(kk)) && void 0 !== Rk ? Rk : ""
    }

    function uy(kk, Rk, jk) {
      let {
        publicLobby: rk,
        shownInGame: Yk
      } = Rk;
      const Qk = kk.toLowerCase(),
        wk = (0, NQ.creativeItemIds)(),
        Tk = kk => {
          var Rk;
          const Qk = wk[kk];
          return !(0, NQ.itemIsDisabled)(Qk, rk, null === (Rk = Yk[sy(Qk)]) || void 0 === Rk || Rk, jk)
        };
      if ("" === Qk) return wk.map(((kk, Rk) => Rk)).filter((kk => !(0, NQ.showOnlyInCreativeSearch)(wk[kk]))).filter(Tk);
      const ck = function(kk, Rk) {
        const jk = [],
          rk = [],
          Yk = [];
        for (const [Qk, wk] of kk.entries()) wk === Rk ? jk.push(Qk) : Jy(wk, Rk) ? rk.push(Qk) : wk.includes(Rk) && Yk.push(Qk);
        return [...jk, ...rk, ...Yk]
      }(wk.map((kk => sy(kk).toLowerCase())), Qk);
      for (const [yk, Uk] of(0, NQ.creativeAltNames)())
        for (const kk of Uk)
          if (kk.toLowerCase().includes(Qk)) {
            const kk = wk.indexOf(yk);
            ck.includes(kk) || ck.push(kk)
          } return ck.filter(Tk)
    }
    var Py = jk(39096);

    function my(kk) {
      return kk > GR.i
    }

    function hy(kk) {
      const Rk = kk / 2,
        jk = [];
      for (let rk = 0; rk < Rk / 6; rk++)
        for (let kk = 0; kk < 12; kk++) {
          const Yk = kk < 6 ? 0 : Rk;
          jk.push(Yk + 6 * rk + kk % 6)
        }
      return jk
    }

    function gy(kk) {
      let {
        numSlots: Rk,
        renderSlot: jk
      } = kk;
      const {
        t: rk
      } = (0, qk.D)(), Qk = (0, Yk.useRef)(null);
      var wk;
      return wk = Qk, (0, Yk.useLayoutEffect)((() => {
        var kk;
        const Rk = null === (kk = wk.current) || void 0 === kk ? void 0 : kk.closest(".InvenBody");
        if (!Rk) return;
        const jk = () => {
          Rk.style.zoom = "";
          const kk = parseFloat(getComputedStyle(document.documentElement).fontSize),
            jk = window.innerWidth - 2 * kk,
            rk = Rk.getBoundingClientRect().width;
          rk > jk && (Rk.style.zoom = "" + jk / rk)
        };
        return jk(), window.addEventListener("resize", jk), () => {
          window.removeEventListener("resize", jk), Rk.style.zoom = ""
        }
      }), [wk]), (0, Uk.jsxs)("div", {
        ref: Qk,
        className: "ChestItemSlots DoubleChestSlots",
        children: [(0, Uk.jsx)("div", {
          className: "InvenLeftSideHeader SmallTextBold",
          children: rk("doubleChest:title")
        }), (0, Uk.jsx)("div", {
          className: "GridItemSlots",
          children: hy(Rk).map((kk => jk(kk)))
        })]
      })
    }

    function ey(kk) {
      let {
        BR: Rk,
        initialPasskey: jk
      } = kk;
      const {
        t: rk
      } = (0, qk.D)(), [Qk, wk] = (0, Yk.useState)(jk), [Tk, ck] = (0, Yk.useState)(jk);
      (0, Yk.useEffect)((() => {
        wk(jk), ck(jk)
      }), [...Rk]);
      return (0, Uk.jsxs)("div", {
        className: "IronChestPasskeyEditorWrapper",
        children: [(0, Uk.jsx)("div", {
          className: "SmallTextBold",
          children: rk("ironChest:currentPasskey", {
            currentPasskey: Qk.join("")
          })
        }), (0, Uk.jsx)(Mc, {
          className: "IronChestPasskeyEditor",
          Cw: Tk,
          onPasskeyUpdated: ck,
          confirmText: "ironChest:changePasskey",
          onConfirm: () => {
            Gk.gameBridge.send("changeIronChestPasskey", {
              pos: [...Rk],
              Cw: [...Tk]
            }), wk([...Tk])
          }
        })]
      })
    }

    function Wy(kk, Rk) {
      return "Iron" === kk.type && kk.ironChest.ownerDbId === Rk
    }

    function Oy(kk) {
      let {
        variation: Rk,
        canCraft: jk,
        show: rk,
        creativeMounted: Yk,
        specialItemRef: Qk,
        draggedInfo: Tk,
        getSetHovering: ck,
        getPointerDownForIdx: yk,
        getPointerUpForIdx: Ak,
        enchantingTablePosition: Ck,
        enchantingTableBlockName: Ek,
        selectedCraftable: Gk,
        dispatchSelectedCraftable: Lk,
        creativeScrollDiv: Dk,
        creativeSearchVal: bk,
        setCreativeSearchVal: Ik,
        creativeCategory: dk,
        setCreativeCategory: lk,
        onCraft: Sk
      } = kk;
      const {
        userContext: nk
      } = (0, Bk.d)(), {
        t: Kk
      } = (0, qk.D)(), ak = (0, ek.h)("inventory", (kk => kk.chest)), pk = (0, ek.h)("inventory", (kk => kk.player.length)), zk = (0, ek.h)("inventory", (kk => kk.creative));
      if (0 === pk) return null;
      let Fk, Hk;
      const Zk = kk => {
          const Rk = pk + kk;
          return (0, Uk.jsx)(rR, {
            idx: Rk,
            draggedInfo: Tk,
            specialItemInfo: Qk.current,
            setHovered: ck(Rk),
            pointerDown: yk(Rk),
            pointerUp: Ak(Rk)
          }, Rk)
        },
        tk = ak ? (0, Py.e)(ak.type) : null;
      if (tk) Fk = wk()("InvenLeftSideChestCustom", tk.className), Hk = (0, Uk.jsx)("div", {
        className: "ChestItemSlotsWrapper",
        children: tk.render({
          BR: ak.pos,
          renderSlot: Zk
        })
      });
      else if (ak) {
        const kk = ak.pos,
          Rk = "Iron" === ak.type || "Moonstone" === ak.type ? ak.type : "Standard";
        Fk = `InvenLeftSideChest${Rk}`;
        const jk = my(ak.numSlots);
        Hk = (0, Uk.jsxs)("div", {
          className: "ChestItemSlotsWrapper",
          children: [Wy(ak, nk.whamm) && (0, Uk.jsx)(ey, {
            BR: kk,
            initialPasskey: ak.ironChest.Cw
          }), jk && (0, Uk.jsx)(gy, {
            numSlots: ak.numSlots,
            renderSlot: Zk
          }), !jk && (0, Uk.jsxs)("div", {
            className: "ChestItemSlots",
            children: [(0, Uk.jsx)("div", {
              className: "InvenLeftSideHeader SmallTextBold",
              children: Kk("Moonstone" === Rk ? "item:moonstoneChest" : "Iron" === Rk ? "item:ironChest" : "item:chest")
            }), (0, Uk.jsx)("div", {
              className: "GridItemSlots",
              children: new Array(ak.numSlots).fill(0).map(((kk, Rk) => Zk(Rk)))
            })]
          })]
        })
      } else if (!zk || Rk && jk)
        if (jk && "Enchanting Table" === Rk) Fk = `InvenLeftSide${(null!==Ek&&void 0!==Ek?Ek:"").replace(/ /gi,"")}`, Hk = (0, Uk.jsx)(Qy, {
          specialItemInfo: Qk.current,
          setHovered: ck,
          pointerDown: yk(Wk),
          pointerUp: Ak(Wk),
          enchantingTablePosition: Ck,
          enchantingTableBlockName: Ek
        });
        else if (jk && "Salvaging Table" === Rk) Fk = "InvenLeftSideSalvagingTable", Hk = (0, Uk.jsx)(Ty, {
        specialItemInfo: Qk.current,
        setSpecialItemInfo: kk => {
          Qk.current = kk
        },
        setHovered: ck,
        pointerDown: yk(Wk),
        pointerUp: Ak(Wk)
      });
      else {
        if (!jk) return null;
        Fk = `InvenLeftSide${(null!==Rk&&void 0!==Rk?Rk:"HandCrafting").replace(/ /gi,"")}`, Hk = (0, Uk.jsx)(oy, {
          show: rk,
          onCraft: Sk,
          craftingStation: Rk,
          selectedCraftable: Gk,
          dispatchSelectedCraftable: Lk,
          setHovered: ck()
        })
      } else Fk = "InvenLeftSideCreative", Hk = Yk ? (0, Uk.jsx)(Vy, {
        creativeScrollDiv: Dk,
        playerInvenNumSlots: pk,
        getSetHoveringForIdx: ck,
        getPointerDownForIdx: yk,
        getPointerUpForIdx: Ak,
        creativeSearchVal: bk,
        setCreativeSearchVal: Ik,
        creativeCategory: dk,
        setCreativeCategory: lk,
        show: rk
      }) : null;
      const Xk = !!ak || jk && !!Rk;
      return (0, Uk.jsx)(lY.b, {
        level: 3,
        size: "large",
        className: `InvenLeftSide ${Fk}`,
        "data-pad-inventory-start": Xk ? "" : void 0,
        children: Hk
      })
    }
    var My = jk(768),
      kU = jk(23991),
      RU = jk(24e3),
      jU = jk(24007);
    const rU = {
      Helmet: {
        sprite: "empty_armor_slot_helmet",
        image: jk(24013)
      },
      Chestplate: {
        sprite: "empty_armor_slot_chestplate",
        image: RU
      },
      Gauntlets: {
        sprite: "empty_armor_slot_gauntlets",
        image: jU
      },
      Leggings: {
        sprite: "empty_armor_slot_leggings",
        image: jk(24020)
      },
      Boots: {
        sprite: "empty_armor_slot_boots",
        image: kU
      }
    };

    function YU(kk) {
      const {
        sprite: Rk,
        image: jk
      } = rU[kk];
      return ac(Rk, qc.j.ITEM, jk)
    }

    function QU(kk) {
      let {
        draggedInfo: Rk,
        specialItemInfo: jk,
        craftFlyAnims: rk,
        getSetHovering: Yk,
        getPointerDownForIdx: Qk,
        getPointerUpForIdx: wk,
        variation: Tk,
        canCraft: ck,
        isNewSlot: yk
      } = kk;
      const Ak = (0, ek.h)("inventory", (kk => kk.player.length));
      return 0 === Ak ? null : (0, Uk.jsxs)(lY.b, {
        level: 3,
        size: "large",
        className: "InvenBodyRight",
        children: [(0, Uk.jsx)("div", {
          className: "ArmourItemSlots",
          children: new Array(My.b.length).fill(0).map(((kk, Ck) => {
            const Ek = Ak - My.b.length + Ck;
            return (0, Uk.jsx)(rR, {
              idx: Ek,
              draggedInfo: Rk,
              specialItemInfo: jk,
              craftFlyHoldbackInfo: UR(rk, Ek),
              setHovered: Yk(Ek),
              pointerDown: Qk(Ek),
              pointerUp: wk(Ek),
              defaultIconB64: YU(My.b[Ck]),
              variation: ck ? Tk : void 0,
              showNewDot: yk(Ek)
            }, Ek)
          }))
        }), (0, Uk.jsx)("div", {
          className: "GridItemSlots",
          children: new Array(Ak - 10 - My.b.length).fill(0).map(((kk, Ck) => {
            const Ek = Ak - My.b.length - Ck - 1;
            return (0, Uk.jsx)(rR, {
              idx: Ek,
              draggedInfo: Rk,
              specialItemInfo: jk,
              craftFlyHoldbackInfo: UR(rk, Ek),
              setHovered: Yk(Ek),
              pointerDown: Qk(Ek),
              pointerUp: wk(Ek),
              variation: ck ? Tk : void 0,
              showNewDot: yk(Ek)
            }, Ek)
          }))
        })]
      })
    }
    var wU = jk(3354),
      TU = jk(3334),
      cU = jk(5890);
    const yU = ["Unable to create vertex buffer"];
    let UU = {};
    (0, TU.onGameReset)((() => {
      UU = {}
    }));
    var AU = jk(42365);

    function CU(kk) {
      const {
        e: Rk,
        idx: jk
      } = kk, rk = (0, Ok.j)(kk.readInventory(), jk), Yk = (0, Ok.o)(Rk); - 1 === jk ? function(kk, Rk) {
        const {
          draggedInfoRef: jk,
          removeItem: rk,
          removeDraggedInfoRef: Yk,
          close: Qk
        } = kk;
        if (jk.current) {
          const kk = Rk && jk.current.amount || 1;
          rk(jk.current.idx, kk, !0) && (jk.current.amount -= kk, jk.current.amount <= 0 && Yk())
        } else Rk && Qk()
      }(kk, Yk) : jk === Wk ? function(kk, Rk) {
        const {
          e: jk,
          draggedInfoRef: rk,
          specialItemRef: Yk,
          moveAmtIntoSlot: Qk,
          removeDraggedInfoRef: wk
        } = kk;
        if ((0, Ok.t)(jk) && Yk.current) Yk.current = null;
        else if (rk.current && Yk.current && (rk.current.idx === Yk.current.idx || (0, AU.c)(rk.current, Yk.current)) && rk.current.amount > 0 && Yk.current.amount > 0 && Yk.current.amount < Wc.e.maxItemStackSize)
          if (rk.current.idx === Yk.current.idx) {
            if (Rk) {
              const kk = Math.min(rk.current.amount, Wc.e.maxItemStackSize - Yk.current.amount);
              Yk.current.amount += kk, rk.current.amount -= kk
            } else rk.current.amount--, Yk.current.amount++;
            rk.current.amount <= 0 && wk()
          } else if (Rk) {
          const kk = Math.min(rk.current.amount, Wc.e.maxItemStackSize - Yk.current.amount);
          Qk(Yk.current.idx, kk) && (Yk.current.amount += kk)
        } else {
          Qk(Yk.current.idx, 1) && Yk.current.amount++
        } else if (rk.current && !Yk.current && !Rk && rk.current.amount > 0) rk.current.amount--, Yk.current = {
          idx: rk.current.idx,
          name: rk.current.name,
          attributes: rk.current.attributes,
          amount: 1
        }, rk.current.amount <= 0 && wk();
        else {
          const kk = rk.current;
          rk.current = Yk.current, Yk.current = kk
        }
      }(kk, Yk) : (0, Ok.t)(Rk) ? function(kk, Rk) {
        var jk, rk;
        const {
          idx: Yk,
          draggedInfoRef: Qk,
          specialItemRef: wk,
          canCraft: Tk,
          variation: ck,
          swapSlots: yk,
          moveIntoSlots: Uk
        } = kk;
        if (!Rk) return;
        let Ak = Rk.amount;
        Yk === (null === (jk = Qk.current) || void 0 === jk ? void 0 : jk.idx) && (Ak = Qk.current.amount <= 0 ? 0 : Rk.amount - Qk.current.amount);
        Yk === (null === (rk = wk.current) || void 0 === rk ? void 0 : rk.idx) && (Ak = wk.current.amount <= 0 ? 0 : Rk.amount - wk.current.amount);
        if (0 === Ak) return;
        const Ck = kk.readInventory(),
          Ek = Ck.player.length,
          Gk = Ck.chest,
          Lk = Ek - My.b.length,
          Dk = () => {
            if (!(0, Mk.l)()) return void Uk(10, Lk, Yk, Ak);
            const kk = kk => {
              const jk = (0, Ok.j)(Ck, kk);
              return jk ? {
                amount: jk.amount,
                stacksWithMoved: (0, AU.c)(jk, Rk)
              } : null
            };
            for (const Rk of ((kk, Rk, jk, rk, Yk) => {
                const Qk = [];
                let wk = rk;
                if (null !== rk) {
                  let Tk = 0;
                  for (let rk = Rk; rk < jk; rk++) {
                    const Rk = kk(rk);
                    null !== Rk && void 0 !== Rk && Rk.stacksWithMoved && null !== Rk.amount && Rk.amount > 0 && (Tk += Math.max(0, Yk - Rk.amount))
                  }
                  const ck = Math.min(rk, Tk);
                  if (ck > 0 && (Qk.push({
                      start: Rk,
                      end: jk,
                      amount: ck
                    }), wk = rk - ck), wk <= 0) return Qk
                }
                for (let Tk = jk - 1; Tk >= Rk; Tk--)
                  if (null === kk(Tk)) {
                    Qk.push({
                      start: Tk,
                      end: Tk + 1,
                      amount: wk
                    });
                    break
                  } return Qk
              })(kk, 10, Lk, Ak, Wc.e.maxItemStackSize)) Uk(Rk.start, Rk.end, Yk, Rk.amount)
          };
        if (!Tk || "Enchanting Table" !== ck && "Salvaging Table" !== ck) {
          const jk = (0, mk.Eb)(Rk.name),
            rk = jk ? (0, mk.Cb)(jk) : null;
          if (!My.b.includes(jk) || Yk !== rk && (0, Ok.m)(Ck, kk.itemInfo, rk, Yk))
            if (Gk) {
              const [kk, Rk] = (0, Ok.r)(Ck, Yk);
              Uk(kk, Rk, Yk, Ak)
            } else Ck.creative ? Yk < 10 ? Dk() : Yk < Ek ? Uk(0, 10, Yk, Ak) : Uk(0, Ek - My.b.length, Yk, null !== Rk.amount ? Wc.e.maxItemStackSize : null) : Yk < 10 ? Dk() : Uk(0, 10, Yk, Ak);
          else Yk < Ek - My.b.length || Yk >= Ek ? yk(rk, Yk) : (Uk(0, Ek - My.b.length, rk, Ak), sc.soundManager.play("equip_leather1", 1).rate(.9 + .3 * Math.random()))
        } else wk.current = {
          idx: Yk,
          name: Rk.name,
          attributes: Rk.attributes,
          amount: null !== Rk.amount ? Ak : 0
        }
      }(kk, rk) : kk.draggedInfoRef.current ? function(kk, Rk, jk, rk) {
        const {
          draggedInfoRef: Yk,
          specialItemRef: Qk,
          moveAmtIntoSlot: wk,
          swapSlots: Tk,
          removeItem: ck,
          removeDraggedInfoRef: yk
        } = kk, Uk = kk.readInventory(), Ak = Yk.current.idx;
        if (jk && (Rk === Ak || (0, AU.c)(Yk.current, jk)) && Yk.current.amount > 0 && (0, Ok.b)(jk) > 0 && (jk.amount < Wc.e.maxItemStackSize || Rk === Ak)) rk ? jk.amount + Yk.current.amount <= Wc.e.maxItemStackSize || Rk === Ak ? wk(Rk, Yk.current.amount) : wk(Rk, Wc.e.maxItemStackSize - jk.amount) : wk(Rk, 1);
        else if (Yk.current.amount > 0 && !jk) wk(Rk, rk ? Yk.current.amount : 1);
        else if (rk || jk || 0 === Yk.current.amount)
          if (Uk.creative && !Uk.chest && Rk >= Uk.player.length) {
            const kk = 0 === Yk.current.amount ? 1 : Yk.current.amount;
            ck(Yk.current.idx, kk, !1) && yk()
          } else {
            var Ck;
            const jk = (null === (Ck = Qk.current) || void 0 === Ck ? void 0 : Ck.idx) === Rk;
            if (Tk(Rk, Yk.current.idx)) {
              const rk = kk.readInventory(),
                wk = (0, Ok.j)(rk, Ak),
                Tk = !rk.chest && rk.creative && Yk.current.idx >= rk.player.length;
              if (wk && Yk.current.idx !== Rk && !Tk) {
                let kk = (0, Ok.b)(wk);
                jk && (kk -= Qk.current.amount), Yk.current = jk && 0 === kk ? null : {
                  idx: Yk.current.idx,
                  name: wk.name,
                  attributes: wk.attributes,
                  amount: kk
                }
              } else yk()
            }
          }
        else wk(Rk, 1)
      }(kk, jk, rk, Yk) : function(kk, Rk, jk, rk) {
        var Yk;
        const {
          draggedInfoRef: Qk,
          specialItemRef: wk
        } = kk;
        if (!jk) return;
        let Tk = (0, Ok.b)(jk);
        const ck = (null === (Yk = wk.current) || void 0 === Yk ? void 0 : Yk.idx) === Rk;
        ck && (Tk -= wk.current.amount);
        rk || (Tk = Math.ceil(Tk / 2));
        Qk.current = ck && 0 === Tk ? null : {
          idx: Rk,
          name: jk.name,
          attributes: jk.attributes,
          amount: Tk
        }
      }(kk, jk, rk, Yk)
    }

    function EU(kk, Rk, jk) {
      return Math.round((Rk + kk) * jk) / jk - Rk
    }
    const GU = new WeakMap;

    function LU(kk) {
      const Rk = window.devicePixelRatio || 1,
        jk = GU.get(kk);
      if (jk && jk.pixelRatio === Rk && jk.width === window.innerWidth && jk.height === window.innerHeight) return jk;
      let rk = 0,
        Yk = 0;
      const Qk = kk.offsetParent;
      if (Qk) {
        const kk = Qk.getBoundingClientRect();
        rk = kk.left + Qk.clientLeft, Yk = kk.top + Qk.clientTop
      }
      const wk = {
        left: rk,
        top: Yk,
        pixelRatio: Rk,
        width: window.innerWidth,
        height: window.innerHeight,
        halfRem: .5 * (0, BR.V)(document)
      };
      return GU.set(kk, wk), wk
    }

    function DU(kk, Rk, jk) {
      const {
        left: rk,
        top: Yk,
        pixelRatio: Qk
      } = LU(kk);
      return `translate(${EU(Rk,rk,Qk)}px, ${EU(jk,Yk,Qk)}px)`
    }

    function bU(kk) {
      const {
        halfRem: Rk
      } = LU(kk);
      return DU(kk, Rk, Rk)
    }

    function BU(kk, Rk) {
      return !!Rk && Rk.name === kk.name
    }

    function IU(kk) {
      return (0, Yk.useMemo)((() => {
        const Rk = new Map;
        return function() {
          let jk = Rk.get(arguments.length <= 0 ? void 0 : arguments[0]);
          return void 0 === jk && (jk = kk(...arguments), Rk.set(arguments.length <= 0 ? void 0 : arguments[0], jk)), jk
        }
      }), [kk])
    }
    var dU = jk(7786);

    function lU(kk, Rk, jk) {
      let rk = 0,
        Yk = null;
      const Qk = () => {
        const jk = kk.slice(rk, rk + 12);
        return rk += jk.length, Rk(jk) && rk < kk.length
      };
      if (!Qk()) return null;
      const wk = () => {
        Yk = function(kk) {
          let Rk = !1;
          const jk = (0, dU.x)((() => {
            jk(), queueMicrotask((() => {
              Rk || kk()
            }))
          }));
          return () => {
            Rk = !0, jk()
          }
        }((() => {
          Yk = null;
          let kk = !1;
          try {
            kk = Qk()
          } finally {
            kk ? wk() : jk()
          }
        }))
      };
      return wk(), {
        cancel: () => {
          var kk;
          null === (kk = Yk) || void 0 === kk || kk(), Yk = null
        }
      }
    }

    function SU(kk, Rk) {
      return Math.hypot(kk.x - Rk.x, kk.y - Rk.y) <= 24
    }

    function qU(kk, Rk) {
      const jk = kk.player.length;
      return !(Rk < 0) && (Rk < jk ? Rk < jk - My.b.length : !!kk.chest && Rk < jk + kk.chest.numSlots)
    }

    function nU(kk, Rk, jk) {
      var rk, Yk;
      const Qk = (0, Ok.j)(kk, Rk.idx);
      if (!Qk || null === Qk.amount || Rk.amount <= 0 || !qU(kk, Rk.idx)) return null;
      const wk = kk.player.length,
        Tk = !!(0, Py.e)(null !== (rk = null === (Yk = kk.chest) || void 0 === Yk ? void 0 : Yk.type) && void 0 !== rk ? rk : null);
      if (Rk.idx >= wk && Tk) return null;
      let ck = Wc.e.maxItemStackSize - Qk.amount;
      const yk = function(kk) {
          var Rk, jk;
          const rk = [],
            Yk = kk.player.length + (null !== (Rk = null === (jk = kk.chest) || void 0 === jk ? void 0 : jk.numSlots) && void 0 !== Rk ? Rk : 0);
          for (let Qk = 0; Qk < Yk; Qk++) qU(kk, Qk) && rk.push(Qk);
          return rk
        }(kk).flatMap((rk => {
          const Yk = (0, Ok.j)(kk, rk),
            ck = rk >= wk;
          return rk !== Rk.idx && rk !== (null === jk || void 0 === jk ? void 0 : jk.idx) && !(Tk && ck) && !!Yk && null !== Yk.amount && Yk.amount > 0 && (0, AU.c)(Yk, Qk) ? [{
            idx: rk,
            amount: Yk.amount
          }] : []
        })),
        Uk = kk => kk >= Wc.e.maxItemStackSize ? 1 : 0;
      yk.sort(((kk, Rk) => Uk(kk.amount) - Uk(Rk.amount)));
      const Ak = [];
      for (const Ek of yk) {
        if (ck <= 0) break;
        const kk = Math.min(Ek.amount, ck);
        Ak.push({
          from: Ek.idx,
          amount: kk
        }), ck -= kk
      }
      if (0 === Ak.length) return null;
      const Ck = (null === jk || void 0 === jk ? void 0 : jk.idx) === Rk.idx ? jk.amount : 0;
      return {
        moves: Ak,
        heldBase: Qk.amount - Ck
      }
    }

    function KU(kk, Rk, jk, rk) {
      if (Rk.amount <= 0 || jk === (null === rk || void 0 === rk ? void 0 : rk.idx) || !qU(kk, jk) || function(kk, Rk) {
          return kk.creative && !kk.chest && Rk >= kk.player.length
        }(kk, Rk.idx)) return null;
      const Yk = (0, Ok.j)(kk, jk);
      var Qk;
      if (jk === Rk.idx) return Wc.e.maxItemStackSize - (Yk ? (null !== (Qk = Yk.amount) && void 0 !== Qk ? Qk : 0) - Rk.amount : 0);
      if (!Yk) return Wc.e.maxItemStackSize;
      if (null === Yk.amount || !(0, AU.c)(Yk, Rk)) return null;
      const wk = Wc.e.maxItemStackSize - Yk.amount;
      return wk > 0 ? wk : null
    }
    const aU = "data-spread-amount";

    function pU() {
      return Gk.gameBridge.latest("inventory")
    }
    const zU = new WeakSet;

    function FU(kk, Rk, jk) {
      if (!BU(kk, Rk)) return null;
      const rk = Rk.amount - ((null === jk || void 0 === jk ? void 0 : jk.idx) === kk.idx ? jk.amount : 0);
      return function(kk) {
        return zU.has(kk)
      }(kk) && rk < kk.amount ? rk > 0 ? rk : null : Rk.amount < kk.amount ? null : kk.amount
    }

    function HU(kk) {
      return "mouse" === kk.pointerType && void 0 !== kk.pointerId && !(0, Ok.t)(kk)
    }

    function ZU(kk) {
      return document.querySelectorAll(`[data-inven-idx="${kk}"]`)
    }

    function oU(kk) {
      for (const Rk of kk) ZU(Rk).forEach((kk => {
        kk.removeAttribute(aU)
      }))
    }

    function tU(kk) {
      const {
        show: Rk
      } = kk, jk = (0, Yk.useRef)(kk);
      jk.current = kk;
      const rk = (0, Yk.useRef)(null),
        Qk = (0, Yk.useRef)(null),
        wk = (0, Yk.useRef)(null),
        Tk = (0, Yk.useRef)(function() {
          let kk = null;
          return {
            HA: Rk => {
              kk = {
                ...Rk,
                lifted: !1
              }
            },
            lift: (Rk, jk, rk, Yk) => {
              var Qk;
              (null === (Qk = kk) || void 0 === Qk ? void 0 : Qk.pointerId) === Rk && (Yk === kk.idx && SU(kk, {
                x: jk,
                y: rk
              }) ? kk.lifted = !0 : kk = null)
            },
            take: Rk => {
              const jk = kk;
              if (kk = null, null === jk || void 0 === jk || !jk.lifted || jk.idx !== Rk.idx) return !1;
              const rk = Rk.timeStamp - jk.timeStamp;
              return rk >= 0 && rk <= 400 && SU(jk, Rk)
            },
            forget: () => {
              kk = null
            }
          }
        }()),
        ck = (0, Yk.useRef)([]),
        yk = (0, Yk.useRef)(null),
        Uk = (0, Yk.useRef)(null),
        Ak = (kk, Rk) => function(kk, Rk, jk, rk, Yk) {
          if (0 === jk.length) return [];
          const Qk = "even" === rk ? Math.floor(Rk.amount / jk.length) : 1;
          return jk.map((jk => {
            var rk;
            return {
              idx: jk,
              amount: Math.min(Qk, null !== (rk = KU(kk, Rk, jk, Yk)) && void 0 !== rk ? rk : 0)
            }
          })).filter((kk => kk.amount > 0))
        }(pU(), Rk, kk.slots, kk.mode, jk.current.specialItemRef.current),
        Ck = (0, Yk.useCallback)((() => {
          var kk;
          const Rk = Qk.current;
          return Qk.current = null, null === (kk = wk.current) || void 0 === kk || kk.remove(), wk.current = null, oU(ck.current), ck.current = [], Rk
        }), []),
        Ek = () => {
          Uk.current = null
        },
        Lk = (0, Yk.useCallback)((() => {
          var kk;
          null === (kk = Uk.current) || void 0 === kk || kk.cancel(), Uk.current = null
        }), []),
        Dk = () => {
          const kk = Ck();
          null !== kk && void 0 !== kk && kk.touch && (yk.current = kk.pointerId);
          const {
            draggedInfoRef: Rk,
            click: rk,
            itemsMoveable: Yk,
            moveAmtIntoSlot: Qk,
            rerender: wk
          } = jk.current, Tk = Rk.current;
          if (!kk || !Tk || !Yk) return;
          if (1 === kk.slots.length) return void rk(kk.press, kk.slots[0]);
          const ck = Ak(kk, Tk).sort(((kk, Rk) => Number(kk.idx === Tk.idx) - Number(Rk.idx === Tk.idx)));
          Uk.current = lU(ck, (kk => {
            if (Rk.current !== Tk || !jk.current.itemsMoveable) return !1;
            for (const jk of kk) Rk.current && Qk(jk.idx, jk.amount);
            return wk(), Rk.current === Tk
          }), Ek)
        },
        bk = kk => {
          Qk.current = kk;
          const Rk = kk => {
              var Rk;
              const rk = Qk.current;
              if (!rk || kk.pointerId !== rk.pointerId || (0, Ey.n)(kk)) return;
              if (0 === (kk.buttons & (0 === rk.button ? 1 : 2))) return void Dk();
              const {
                draggedInfoRef: Yk,
                specialItemRef: wk
              } = jk.current, Tk = Yk.current, yk = null === (Rk = document.elementFromPoint(kk.clientX, kk.clientY)) || void 0 === Rk ? void 0 : Rk.closest("[data-inven-idx]"), Uk = yk ? parseInt(yk.getAttribute("data-inven-idx")) : NaN;
              Tk && !Number.isNaN(Uk) && function(kk, Rk, jk, rk, Yk) {
                return !jk.includes(rk) && jk.length < Rk.amount && null !== KU(kk, Rk, rk, Yk)
              }(pU(), Tk, rk.slots, Uk, wk.current) && (rk.slots.push(Uk), (kk => {
                oU(ck.current);
                const Rk = jk.current.draggedInfoRef.current,
                  rk = Rk && kk.slots.length >= 2 ? Ak(kk, Rk) : [];
                for (const jk of rk) ZU(jk.idx).forEach((kk => {
                  kk.setAttribute(aU, String(jk.amount))
                }));
                ck.current = rk.map((kk => kk.idx))
              })(rk))
            },
            rk = kk => {
              const Rk = Qk.current;
              kk.pointerId === (null === Rk || void 0 === Rk ? void 0 : Rk.pointerId) && (Rk.touch && "pointercancel" === kk.type ? Ck() : Dk())
            },
            Yk = () => {
              var kk;
              if (null !== (kk = Qk.current) && void 0 !== kk && kk.touch) return yk.current = Qk.current.pointerId, void Ck();
              Dk()
            },
            Tk = kk => {
              kk.preventDefault()
            };
          document.addEventListener("pointermove", Rk, !0), document.addEventListener("pointerup", rk, !0), document.addEventListener("pointercancel", rk, !0), document.addEventListener("dragstart", Tk, !0), window.addEventListener("blur", Yk), wk.current = {
            remove: () => {
              document.removeEventListener("pointermove", Rk, !0), document.removeEventListener("pointerup", rk, !0), document.removeEventListener("pointercancel", rk, !0), document.removeEventListener("dragstart", Tk, !0), window.removeEventListener("blur", Yk)
            }
          }
        },
        Bk = kk => {
          var Rk, rk;
          const {
            draggedInfoRef: Yk,
            specialItemRef: Qk,
            rerender: wk
          } = jk.current, Tk = Yk.current;
          if (!Tk || Tk.idx !== kk) return !1;
          const ck = nU(pU(), Tk, Qk.current);
          if (!ck) return !1;
          let yk = 0;
          const Ak = (null !== (Rk = null === (rk = (0, Ok.j)(pU(), kk)) || void 0 === rk ? void 0 : rk.amount) && void 0 !== Rk ? Rk : 0) - ck.heldBase;
          return Uk.current = lU(ck.moves, (Rk => {
            if (Yk.current !== Tk || !jk.current.itemsMoveable) return !1;
            const rk = yk;
            for (const jk of Rk) Qk = kk, Uk = jk.from, Ck = jk.amount, Gk.gameBridge.send("moveInventoryItem", {
              from: Uk,
              to: Qk,
              amount: Ck
            }) && (yk += jk.amount);
            var Qk, Uk, Ck, Ek, Lk;
            yk > rk && (Tk.amount = (null !== (Ek = null === (Lk = (0, Ok.j)(pU(), kk)) || void 0 === Lk ? void 0 : Lk.amount) && void 0 !== Ek ? Ek : ck.heldBase + yk) - Ak, zU.add(Tk), wk());
            return yk > rk
          }), Ek), yk > 0
        },
        Ik = (kk, Rk) => !!Bk(Rk) && (yk.current = kk.pointerId, !0),
        dk = (kk, Rk) => {
          var Yk;
          const {
            draggedInfoRef: wk,
            specialItemRef: ck,
            click: Ak
          } = jk.current, Ck = function(kk) {
            return (0, Ok.p)(kk) && void 0 !== kk.pointerId && !(0, Ok.t)(kk)
          }(kk);
          if (yk.current = null, Uk.current && (HU(kk) || Ck)) return void(Ck && (yk.current = kk.pointerId));
          if (!HU(kk) && !Ck || Rk < 0 || Qk.current) return rk.current = null, Tk.current.forget(), void Ak(kk, Rk);
          const Ek = rk.current;
          rk.current = null;
          const Gk = Ck && 0 === kk.button ? {
              pointerId: kk.pointerId,
              idx: Rk,
              x: kk.clientX,
              y: kk.clientY,
              timeStamp: kk.timeStamp
            } : null,
            Lk = null !== Gk && Tk.current.take(Gk);
          if (Gk || Tk.current.forget(), !Ck && 0 === kk.button && (null === Ek || void 0 === Ek ? void 0 : Ek.idx) === Rk && kk.timeStamp - Ek.timeStamp <= 500 && Bk(Rk)) return;
          const Dk = wk.current;
          if (Lk && (null === Dk || void 0 === Dk ? void 0 : Dk.idx) === Rk && Ik(kk, Rk)) return;
          if (Dk && (Ck ? 0 === kk.button : 0 === kk.button || 2 === kk.button) && null !== KU(pU(), Dk, Rk, ck.current)) return void bk({
            pointerId: kk.pointerId,
            button: kk.button,
            mode: 0 === kk.button ? "even" : "one",
            slots: [Rk],
            press: kk,
            touch: Ck
          });
          Ak(kk, Rk);
          const dk = !Dk && (null === (Yk = wk.current) || void 0 === Yk ? void 0 : Yk.idx) === Rk;
          if (!Ck && dk && 0 === kk.button && (rk.current = {
              idx: Rk,
              timeStamp: kk.timeStamp
            }), Gk && dk) {
            if (Lk && Ik(kk, Rk)) return;
            Tk.current.HA(Gk)
          }
        },
        lk = (0, Yk.useRef)(dk);
      lk.current = dk;
      const Sk = (0, Yk.useCallback)(((kk, Rk) => {
        lk.current(kk, Rk)
      }), []);
      (0, Yk.useEffect)((() => {
        if (!Rk) return;
        const kk = Tk.current,
          jk = Rk => {
            var jk;
            const rk = null === (jk = document.elementFromPoint(Rk.clientX, Rk.clientY)) || void 0 === jk ? void 0 : jk.closest("[data-inven-idx]");
            kk.lift(Rk.pointerId, Rk.clientX, Rk.clientY, rk ? parseInt(rk.getAttribute("data-inven-idx")) : NaN)
          },
          rk = () => {
            kk.forget()
          };
        return document.addEventListener("pointerup", jk, !0), document.addEventListener("pointercancel", rk, !0), () => {
          document.removeEventListener("pointerup", jk, !0), document.removeEventListener("pointercancel", rk, !0)
        }
      }), [Rk]), (0, Yk.useEffect)((() => (Rk || (Ck(), Lk(), rk.current = null, Tk.current.forget()), () => {
        Ck(), Lk()
      })), [Rk, Ck, Lk]);
      const qk = (0, Yk.useCallback)((() => null !== Qk.current || null !== Uk.current), []),
        nk = (0, Yk.useCallback)((kk => yk.current === kk), []);
      return {
        slotPress: Sk,
        spreadPending: qk,
        consumeSpreadRelease: (0, Yk.useCallback)((kk => {
          const Rk = yk.current === kk;
          return Rk && (yk.current = null), Rk
        }), []),
        touchPressConsumed: nk
      }
    }

    function XU() {
      return Gk.gameBridge.latest("inventory")
    }

    function xU(kk, Rk, jk) {
      return Gk.gameBridge.send("removeInventoryItem", {
        slot: kk,
        amount: Rk,
        drop: jk
      })
    }

    function JU(kk) {
      return (0, Ok.h)(kk, Gk.gameBridge.latest("itemInfo"), Gk.gameBridge.latest("stationItems").enchantable)
    }

    function NU(kk) {
      let {
        show: Rk,
        close: jk,
        canCraft: rk,
        variation: Qk,
        inventoryItemsMoveable: wk,
        setCraftFlyAnims: Tk
      } = kk;
      (0, ek.i)("itemInfo");
      const [ck, yk] = (0, Yk.useState)(null), [Uk, Ak] = (0, Yk.useState)(null), [Ck, Ek] = (0, Yk.useState)(!1), Lk = (0, Yk.useRef)(null), Dk = (0, Yk.useRef)(null), bk = (0, Yk.useRef)(null), Bk = (0, Yk.useRef)(null), [Ik, dk] = (0, Yk.useReducer)((kk => kk + 1), 0), lk = (0, Yk.useCallback)((() => {
        Rk && dk()
      }), [Rk, dk]), Sk = (0, Yk.useCallback)((() => {
        Dk.current = null, fk.current = null, lk()
      }), [lk]), qk = (0, Yk.useCallback)(((kk, Rk) => {
        Tk((jk => jk.map((jk => "ingredient" === jk.kind ? jk : jk.uT === kk ? {
          ...jk,
          uT: Rk,
          to: (0, Ok.f)(Rk)
        } : jk.uT === Rk ? {
          ...jk,
          uT: kk,
          to: (0, Ok.f)(kk)
        } : jk))))
      }), [Tk]), nk = (0, Yk.useCallback)(((kk, Rk) => {
        const jk = sk.current;
        if (jk.x = kk, jk.y = Rk, Lk.current) !uk.current.isTouch || uk.current.itemBeingDragged && !fk.current ? (Lk.current.style.transform = DU(Lk.current, jk.x, jk.y), Ek(uk.current.isTouch && !fk.current)) : (Lk.current.style.transform = bU(Lk.current), Ek(!0));
        else if (Bk.current) {
          const jk = Bk.current;
          let rk = kk + 10,
            Yk = Rk + 10;
          const Qk = jk.offsetWidth,
            wk = jk.offsetHeight;
          rk + Qk > window.innerWidth && (rk = kk - Qk - 10), Yk + wk > window.innerHeight && (Yk = Rk - wk - 10), rk < 0 && (rk = 0), Yk < 0 && (Yk = 0), Bk.current.style.transform = `translate(${rk}px, ${Yk}px)`
        }
      }), []), Kk = (0, Yk.useCallback)((kk => (Rk, jk, rk) => {
        if (yk(Rk && void 0 !== kk ? kk : null), Rk) {
          if (void 0 === kk && !jk) return void
          function(kk, Rk) {
            const jk = new Date;
            console.error(`${jk.getUTCHours()}:${jk.getUTCMinutes()}:${jk.getUTCSeconds()}`, kk, Rk, null === Rk || void 0 === Rk ? void 0 : Rk.stack), yU.includes(null === Rk || void 0 === Rk ? void 0 : Rk.message) && (console.error("Unrecoverable error occurred. Leaving game."), (0, wU.c)().client.leaveGameUnwanted({
              reason: `Unrecoverable error occurred.\nThis is a bug.\n\nError:\n${Rk.message}\n\nPlease refresh the page.`,
              requiresRefresh: !0,
              canReconnect: !1,
              automaticallyReconnect: !1
            })), (0, cU.logError)("warning", `${kk}\n ${Rk} "\n" ${null===Rk||void 0===Rk?void 0:Rk.stack}`);
            const rk = kk + Rk + (null === Rk || void 0 === Rk ? void 0 : Rk.stack);
            rk in UU || ((0, cU.logError)("error", `${kk}\n ${Rk} "\n" ${null===Rk||void 0===Rk?void 0:Rk.stack}`), UU[rk] = !0)
          }("Error in invenComp", new Error("isHovering true but no idx or text"));
          if (void 0 !== kk) {
            var Yk;
            const Rk = XU();
            let jk;
            if (jk = kk === Wk ? bk.current ? (0, Ok.j)(Rk, bk.current.idx) : null : (0, Ok.j)(Rk, kk), !jk) return void Ak(null);
            if ((null === (Yk = bk.current) || void 0 === Yk ? void 0 : Yk.idx) === kk) {
              if (0 === (0, Ok.b)(jk) - bk.current.amount) return void Ak(null)
            }
            Ak(JU(jk))
          } else Ak({
            name: jk.name,
            desc: jk.desc,
            fontStyle: "normal"
          })
        } else Ak(null);
        rk && setTimeout((() => {
          nk(rk.pageX, rk.pageY)
        }), 0)
      }), [nk]), ak = IU(Kk), pk = (0, Yk.useCallback)(((kk, Rk) => {
        const jk = Gk.gameBridge.send("moveInventoryItem", {
          from: Dk.current.idx,
          to: kk,
          amount: Rk
        });
        return jk ? (Dk.current.amount -= Rk, Dk.current.amount <= 0 && Sk()) : console.error("moveInventoryItem failed"), jk
      }), [Sk]), zk = (0, Yk.useCallback)(((kk, Rk) => {
        const jk = bk.current,
          rk = null === jk || void 0 === jk ? void 0 : jk.idx;
        jk && (jk.idx = function(kk, Rk, jk) {
          return kk === Rk ? jk : kk === jk ? Rk : kk
        }(rk, kk, Rk));
        const Yk = Gk.gameBridge.send("swapInventorySlots", {
          a: kk,
          b: Rk
        });
        return Yk ? qk(kk, Rk) : jk && (jk.idx = rk), Yk
      }), [qk]), Fk = (0, Yk.useCallback)(((kk, Rk, jk, rk) => {
        const Yk = Gk.gameBridge.send("quickMoveInventoryItem", {
          slot: jk,
          start: kk,
          end: Rk,
          amount: rk
        });
        null !== Yk && qk(jk, Yk)
      }), [qk]), Hk = (0, Yk.useCallback)(((kk, Rk) => {
        var Yk;
        ((kk, Rk, jk) => {
          const rk = kk - (jk - My.b.length);
          return !(!Rk || rk < 0 || rk >= My.b.length) && (0, mk.Eb)(Rk) !== My.b[rk]
        })(Rk, null === (Yk = Dk.current) || void 0 === Yk ? void 0 : Yk.name, XU().player.length) || (CU({
          e: kk,
          idx: Rk,
          readInventory: XU,
          itemInfo: Gk.gameBridge.latest("itemInfo"),
          draggedInfoRef: Dk,
          specialItemRef: bk,
          moveAmtIntoSlot: pk,
          swapSlots: zk,
          moveIntoSlots: Fk,
          removeItem: xU,
          removeDraggedInfoRef: Sk,
          close: jk,
          canCraft: rk,
          variation: Qk
        }), lk())
      }), [rk, jk, pk, Fk, Sk, zk, Qk, lk]), Zk = {
        show: Rk,
        draggedInfoRef: Dk,
        specialItemRef: bk,
        click: Hk,
        itemsMoveable: wk,
        moveAmtIntoSlot: pk
      }, {
        slotPress: tk,
        spreadPending: Xk,
        consumeSpreadRelease: xk,
        touchPressConsumed: Jk
      } = tU({
        ...Zk,
        rerender: lk
      }), Nk = (0, Yk.useRef)(0), vk = (0, Yk.useRef)(null), fk = (0, Yk.useRef)(null), ik = (0, Yk.useRef)(null), Vk = (0, Yk.useRef)(new Set), sk = (0, Yk.useRef)({
        x: 0,
        y: 0
      }), uk = (0, Yk.useRef)({
        isTouch: !1,
        itemBeingDragged: !1
      }), Pk = (0, Yk.useCallback)((() => (ik.current = null, uk.current.itemBeingDragged = !1, clearTimeout(vk.current), !!fk.current && (fk.current = null, lk(), !0))), [lk]);
      (0, Yk.useEffect)((() => {
        Pk(), Vk.current.clear()
      }), [Rk]);
      const hk = kk => void 0 !== kk && (Vk.current.has(kk) || null !== ik.current && kk !== ik.current),
        gk = kk => {
          uk.current.isTouch = (0, Ok.p)(kk)
        },
        Mk = IU((0, Yk.useCallback)((kk => Rk => {
          const rk = (0, Ok.p)(Rk);
          if (rk || nk(Rk.pageX, Rk.pageY), wk)
            if (hk(Rk.pointerId)) void 0 !== Rk.pointerId && Vk.current.add(Rk.pointerId);
            else {
              if (gk(Rk), rk) {
                Nk.current = Rk.timeStamp, uk.current.itemBeingDragged = !0, ik.current = Rk.pointerId;
                const jk = (0, Ok.j)(XU(), kk);
                if (jk && jk.amount && jk.amount > 0) {
                  const jk = Rk.pageX,
                    rk = Rk.pageY,
                    Yk = sk.current.x,
                    Qk = sk.current.y;
                  clearTimeout(vk.current), vk.current = setTimeout((() => {
                    if (Dk.current && Dk.current.idx === kk && (Math.abs(jk - sk.current.x) < 20 && Math.abs(rk - sk.current.y) < 20 || Yk === sk.current.x && Qk === sk.current.y) && uk.current.itemBeingDragged && !Xk() && !Jk(Rk.pointerId)) {
                      const kk = XU(),
                        jk = kk.creative && !kk.chest && Dk.current.idx >= Wc.e.numInvenSlots && null !== (0, Ok.j)(kk, Dk.current.idx).amount ? Wc.e.maxItemStackSize : Dk.current.amount;
                      fk.current = {
                        initTouchX: Rk.pageX,
                        initTouchY: Rk.pageY,
                        maxAmount: jk
                      }, Dk.current.amount = Math.ceil(Dk.current.amount / 2), Lk.current.style.transform = bU(Lk.current), Ek(!0), lk()
                    }
                  }), 500)
                }
              }
              tk(Rk, kk)
            }
          else - 1 === kk && (0, Ok.o)(Rk) && jk()
        }), [nk, Hk, tk, Xk, Jk, wk, jk, lk])),
        kR = IU((0, Yk.useCallback)((kk => kk => {
          if (hk(kk.pointerId)) return;
          const Rk = (0, Ok.p)(kk);
          if (gk(kk), Pk()) return;
          const jk = Rk && xk(kk.pointerId);
          if (Rk && !jk && wk && Dk.current && kk.timeStamp - Nk.current > 150) {
            const Rk = document.elementFromPoint(kk.clientX, kk.clientY);
            if (null !== Rk) {
              const jk = Rk.getAttribute("data-inven-idx");
              null !== jk ? Hk(kk, parseInt(jk)) : Rk.classList.contains("InventoryBackgroundScreen") && Hk(kk, -1)
            }
          }
          nk(kk.pageX, kk.pageY)
        }), [nk, Hk, Pk, xk, wk]));
      (0, Yk.useEffect)((() => {
        let kk;
        const jk = ["pointerup", "pointercancel"],
          rk = kk => {
            Vk.current.has(kk.pointerId) ? setTimeout((() => {
              Vk.current.delete(kk.pointerId)
            }), 0) : kk.pointerId === ik.current && setTimeout((() => {
              ik.current === kk.pointerId && Pk()
            }), 0)
          };
        if (Rk) {
          for (const kk of jk) document.addEventListener(kk, rk, !0);
          if (!uk.current.isTouch) {
            const kk = sk.current;
            nk(kk.x, kk.y)
          }
          kk = kk => {
            kk.preventDefault(), hk(kk.pointerId) || (gk(kk), nk(kk.pageX, kk.pageY), fk.current && kk.pointerId === ik.current && (kk => {
              if (!Dk.current) return fk.current = null, void lk();
              const {
                initTouchX: Rk,
                maxAmount: jk
              } = fk.current, rk = (kk.pageX - Rk) * fk.current.maxAmount / 160, Yk = Math.ceil(jk / 2) + Math.ceil(rk);
              Dk.current.amount = Math.min(jk, Math.max(1, Yk)), lk()
            })(kk))
          }, document.addEventListener("pointermove", kk, !0)
        }
        return () => {
          document.removeEventListener("pointermove", kk, !0);
          for (const kk of jk) document.removeEventListener(kk, rk, !0)
        }
      }));
      const RR = (0, Yk.useCallback)((() => {
          const kk = Dk.current;
          if (kk) {
            const Rk = FU(kk, (0, Ok.j)(XU(), kk.idx), bk.current);
            null === Rk ? Sk() : kk.amount = Rk
          }
        }), [Sk]),
        jR = (0, Yk.useCallback)((() => {
          const kk = Dk.current;
          if (kk) {
            const Rk = (0, Ok.j)(XU(), kk.idx);
            BU(kk, Rk) && (kk.attributes = Rk.attributes)
          }
        }), []);
      return {
        draggedDomRef: Lk,
        draggedInfoRef: Dk,
        specialItemRef: bk,
        hoverInfoDomRef: Bk,
        longHoldSplitInfoRef: fk,
        currHoveredIdx: ck,
        currHoveredDisplayInfo: Uk,
        displayDraggedItemName: Ck,
        forceRerenderIfVisible: lk,
        removeDraggedInfoRef: Sk,
        checkDraggedItemConsistencyWithInven: RR,
        refreshDraggedAttributes: jR,
        swapSlots: zk,
        getPointerDownForIdx: Mk,
        getPointerUpForIdx: kR,
        getSetHovering: ak,
        setCurrHoveredDisplayInfo: Ak,
        moveFollowerTo: nk
      }
    }
    class vU {
      constructor(kk) {
        this.snapshot = [], this.newSlots = new Set, this.update(kk, !1)
      }
      update(kk, Rk) {
        const jk = kk.map((kk => {
          var Rk;
          return kk ? {
            name: kk.name,
            amount: null !== (Rk = kk.amount) && void 0 !== Rk ? Rk : 1
          } : null
        }));
        jk.forEach(((kk, jk) => {
          const rk = this.snapshot[jk],
            Yk = (null === kk || void 0 === kk ? void 0 : kk.name) !== (null === rk || void 0 === rk ? void 0 : rk.name);
          (!kk || Yk || kk.amount < rk.amount) && this.newSlots.delete(jk), Rk && kk && (Yk || kk.amount > rk.amount) && this.newSlots.add(jk)
        })), this.snapshot = jk
      }
      clearMarks() {
        this.newSlots.clear()
      }
      isNew(kk) {
        return this.newSlots.has(kk)
      }
    }
    const fU = (kk, Rk, jk) => ({
        button: Rk,
        shiftKey: jk,
        pageX: kk.clientX,
        pageY: kk.clientY,
        clientX: kk.clientX,
        clientY: kk.clientY,
        pointerType: "mouse"
      }),
      iU = kk => {
        const Rk = (0, Yk.useRef)(kk);
        Rk.current = kk, (0, Yk.useEffect)((() => {
          if (!kk.show) return;
          const jk = (kk, jk, rk, Yk) => {
              const {
                getPointerDownForIdx: Qk,
                getPointerUpForIdx: wk
              } = Rk.current;
              Qk(kk)(fU(jk, rk, Yk)), wk(kk)(fU(jk, rk, Yk))
            },
            rk = {
              primary: (kk, Rk) => {
                jk(kk, Rk, 0, !1)
              },
              secondary: (kk, Rk) => {
                jk(kk, Rk, 2, !1)
              },
              quickMove: (kk, Rk) => {
                jk(kk, Rk, 0, !0)
              },
              dropHeld: (kk, jk) => {
                Rk.current.getPointerDownForIdx(-1)(fU(jk, kk ? 0 : 2, !1))
              },
              dropSlot: (kk, jk) => {
                Rk.current.dropFromIdx(kk, jk)
              },
              swapWithHotbar: (kk, jk) => {
                Rk.current.swapWithHotbar(kk, jk)
              },
              cancel: () => {
                Rk.current.removeDraggedInfoRef()
              },
              isHolding: () => !!Rk.current.draggedInfoRef.current,
              hasItemAt: kk => {
                const {
                  draggedInfoRef: jk,
                  specialItemRef: rk
                } = Rk.current;
                if (kk === Wk) return !!rk.current;
                const Yk = (0, Ok.j)(Gk.gameBridge.latest("inventory"), kk);
                return !!Yk && ((kk, Rk, jk) => RR(Rk, jk.map((Rk => kR(Rk, kk)))))(kk, (0, Ok.b)(Yk), [jk.current, rk.current]).shown
              },
              hover: (kk, jk) => {
                const {
                  moveFollowerTo: rk,
                  getSetHovering: Yk
                } = Rk.current;
                rk(jk.clientX, jk.clientY), Yk(null !== kk && void 0 !== kk ? kk : void 0)(null !== kk, void 0, {
                  pageX: jk.clientX,
                  pageY: jk.clientY
                })
              },
              moveTo: kk => {
                Rk.current.moveFollowerTo(kk.clientX, kk.clientY)
              },
              close: () => {
                Rk.current.close()
              }
            };
          return (0, fc.o)(rk)
        }), [kk.show])
      };

    function VU(kk, Rk) {
      return !!kk.chest && !!(0, Ok.j)(kk, Rk) && qU(kk, Rk)
    }

    function sU(kk, Rk, jk) {
      const rk = kk.chest,
        Yk = (0, Ok.j)(kk, Rk);
      if (!rk || !Yk || !VU(kk, Rk)) return null;
      if (jk) {
        const [jk, rk] = (0, Ok.r)(kk, Rk);
        return {
          kind: "push",
          slot: Rk,
          start: jk,
          end: rk,
          amount: null === Yk.amount ? null : 1
        }
      }
      if (null === Yk.amount || Yk.amount >= Wc.e.maxItemStackSize || (0, Py.e)(rk.type)) return null;
      const Qk = kk.player.length,
        wk = Rk < Qk ? (Tk = Qk, (my(ck = rk.numSlots) ? hy(ck) : Array.from({
          length: ck
        }, ((kk, Rk) => Rk))).reverse().map((kk => Tk + kk))) : function(kk) {
          const Rk = kk - My.b.length,
            jk = [];
          for (let rk = 9; rk >= 0; rk--) jk.push(rk);
          for (let rk = 10; rk < Rk; rk++) jk.push(rk);
          return jk
        }(Qk);
      var Tk, ck;
      const yk = wk.find((Rk => {
        const jk = (0, Ok.j)(kk, Rk);
        return null !== jk && null !== jk.amount && jk.amount > 0 && (0, AU.c)(jk, Yk)
      }));
      return void 0 === yk ? null : {
        kind: "pull",
        from: yk,
        to: Rk
      }
    }
    class uU {
      constructor() {
        this.lastSmoothStepTimeStamp = -1 / 0, this.notchLines = 1 / 0
      }
      take(kk, Rk, jk, rk) {
        if (0 === kk) return 0;
        const Yk = kk > 0 ? 1 : -1;
        let Qk = null;
        const wk = Math.abs(kk) >= 1;
        return 1 === Rk && wk ? (this.notchLines = Math.min(this.notchLines, Math.abs(kk)), Qk = Math.abs(kk) / this.notchLines) : 0 !== Rk && 1 !== Rk && wk ? Qk = Math.abs(kk) : 0 === Rk && jk && jk % 120 === 0 && jk !== -3 * kk && (Qk = Math.abs(jk) / 120), null !== Qk ? Yk * Math.min(10, Math.max(1, Math.round(Qk))) : rk - this.lastSmoothStepTimeStamp < 100 ? 0 : (this.lastSmoothStepTimeStamp = rk, Yk)
      }
      reset() {
        this.lastSmoothStepTimeStamp = -1 / 0
      }
    }

    function PU(kk) {
      return "push" === kk.kind ? null !== Gk.gameBridge.send("quickMoveInventoryItem", {
        slot: kk.slot,
        start: kk.start,
        end: kk.end,
        amount: kk.amount
      }) : Gk.gameBridge.send("moveInventoryItem", {
        from: kk.from,
        to: kk.to,
        amount: 1
      })
    }

    function mU(kk) {
      let {
        show: Rk,
        itemsMoveable: jk,
        draggedInfoRef: rk,
        specialItemRef: Qk
      } = kk;
      const wk = (0, Yk.useRef)(null);
      (0, Yk.useEffect)((() => {
        if (!Rk || !jk) return;
        wk.current ??= new uU;
        const kk = wk.current,
          Yk = Rk => {
            if (Rk.shiftKey || Rk.ctrlKey || Rk.altKey || Rk.metaKey || (0, Ey.n)(Rk)) return;
            const jk = function(kk) {
              const Rk = kk instanceof Element ? kk.closest("[data-inven-idx]") : null;
              return Rk ? Number(Rk.getAttribute("data-inven-idx")) : null
            }(Rk.target);
            if (null === jk || !VU(Gk.gameBridge.latest("inventory"), jk) || rk.current || Qk.current) return void kk.reset();
            const Yk = Rk.deltaMode;
            if (0 === Rk.deltaY) return;
            Rk.preventDefault();
            const wk = Rk.wheelDeltaY,
              Tk = kk.take(Rk.deltaY, Yk, wk, Rk.timeStamp);
            for (let kk = 0; kk < Math.abs(Tk); kk++) {
              const kk = sU(Gk.gameBridge.latest("inventory"), jk, Tk > 0);
              if (!kk || !PU(kk)) break
            }
          };
        return window.addEventListener("wheel", Yk, {
          capture: !0,
          passive: !1
        }), () => {
          window.removeEventListener("wheel", Yk, {
            capture: !0
          })
        }
      }), [Rk, jk, rk, Qk])
    }

    function hU(kk) {
      const [Rk, jk] = (0, Yk.useState)(kk);
      return kk && !Rk && jk(!0), (0, Yk.useEffect)((() => {
        if (Rk) return;
        let kk = !0;
        const rk = () => {
            kk && (kk = !1, jk(!0))
          },
          Yk = "function" === typeof window.requestIdleCallback,
          Qk = Yk ? window.requestIdleCallback(rk, {
            timeout: 2e3
          }) : void 0,
          wk = setTimeout(rk, Yk ? 2e3 : 1e3);
        return () => {
          kk = !1, clearTimeout(wk), void 0 !== Qk && window.cancelIdleCallback(Qk)
        }
      }), [Rk]), Rk
    }
    var gU = jk(4602),
      eU = jk(39173),
      WU = jk(41380),
      OU = jk(6469),
      MU = jk(39149);
    new URLSearchParams(window.location.search);
    const kA = {
      wear: {},
      armour: null,
      fps: null,
      costAware: !0
    };
    var RA = jk(42371);
    var jA = jk(1671),
      rA = jk(41548);
    let YA = 0;

    function QA(kk, Rk) {
      (0, Yk.useEffect)((() => kk ? function(kk) {
        const Rk = performance.now(),
          jk = (0, WU.h)();
        let rk = !1;
        const Yk = () => {
            var Yk;
            if (rk) return;
            rk = !0, document.removeEventListener("visibilitychange", Qk);
            const wk = jk(),
              Tk = performance.now() - Rk;
            if (Tk < 1e3 || YA >= 10) return;
            YA++;
            const ck = Tk / 1e3;
            (0, jA.logClientMeasurement)("inventory_character_draws", {
              seconds: Math.round(10 * ck) / 10,
              draws: wk.draws,
              draws_per_s: Math.round(wk.draws / ck * 10) / 10,
              draw_ms: 0 === wk.draws ? 0 : Math.round(wk.costMs / wk.draws * 100) / 100,
              draw_max_ms: Math.round(100 * wk.maxMs) / 100,
              main_ms_per_s: Math.round(wk.costMs / ck * 10) / 10
            }, {
              mode: kk,
              backend: null !== (Yk = (0, rA.K)()) && void 0 !== Yk ? Yk : "none",
              cost: "pass"
            })
          },
          Qk = () => {
            "hidden" === document.visibilityState && Yk()
          };
        return document.addEventListener("visibilitychange", Qk), Yk
      }(Rk) : void 0), [kk, Rk])
    }
    var wA = jk(4899);
    const TA = `.LeftCentre *, .Joystick, .TouchKey, .EffectInfo, .EffectInfosWrapper > :not(.EffectInfo), .ChatIconWrapper, .QuickChat, ${BR.e}`,
      cA = ".EffectInfosWrapper, .ChatIcons",
      yA = {
        height: 0,
        top: 0
      };

    function UA(kk) {
      let {
        show: Rk
      } = kk;
      const jk = (0, Yk.useRef)(null),
        {
          isTouchScreen: rk
        } = (0, dk.p)(["isTouchScreen"]),
        {
          height: Qk,
          top: Tk
        } = function(kk, Rk, jk) {
          const [rk, Qk] = (0, Yk.useState)(yA), wk = (0, Yk.useCallback)((kk => {
            (0, Ow.flushSync)((() => {
              Qk((Rk => Rk.height === kk.height && Rk.top === kk.top ? Rk : kk))
            }))
          }), []);
          return (0, Yk.useLayoutEffect)((() => {
            var rk;
            const Yk = null === (rk = kk.current) || void 0 === rk ? void 0 : rk.parentElement,
              Qk = null === Yk || void 0 === Yk ? void 0 : Yk.querySelector(".InvenBody"),
              Tk = null === Yk || void 0 === Yk ? void 0 : Yk.closest(".EntireInventoryWrapper");
            if (!Yk || !(Qk instanceof HTMLElement) || !(Tk instanceof HTMLElement)) return;
            const ck = () => {
                if ("column" === getComputedStyle(Qk).flexDirection) return void wk(yA);
                const kk = Yk.getBoundingClientRect().left,
                  Rk = Qk.getBoundingClientRect(),
                  rk = Tk.getBoundingClientRect().left + (parseFloat(getComputedStyle(Tk).paddingLeft) || 0),
                  ck = jk ? function() {
                    const kk = document.querySelector(".InGameHeaderAndChat");
                    if (!(kk instanceof HTMLElement) || null === kk.querySelector(".Chat")) return null;
                    const Rk = kk.getBoundingClientRect();
                    if (0 === Rk.width) return null;
                    const jk = parseFloat(getComputedStyle(kk).maxHeight),
                      rk = parseFloat(getComputedStyle(document.documentElement).fontSize) || 16,
                      Yk = Number.isFinite(jk) ? jk : Math.min(22 * rk, .4 * window.innerHeight);
                    return {
                      floor: Rk.top + Yk,
                      right: Rk.right
                    }
                  }() : null,
                  yk = Yk.getBoundingClientRect().top,
                  Uk = jk => {
                    const rk = kk - MU.e - jk * OU.c,
                      Yk = null !== ck && ck.right > rk ? ck.floor : -1 / 0,
                      Qk = Math.ceil(Math.max(Rk.top + (Rk.height - jk * (1 - MU.d)) / 2, Yk) - yk);
                    return {
                      top: Qk,
                      height: Math.min(jk, Math.floor((Rk.bottom - yk - Qk) / (1 - MU.d)))
                    }
                  },
                  Ak = (0, MU.r)(kk - rk, Rk.height);
                if (0 === Ak) return void wk(yA);
                const Ck = Rk.top + (Rk.height - Ak * (1 - MU.d)) / 2,
                  Ek = null !== ck && ck.floor > Ck ? Rk.bottom : Ck + Ak * (1 - MU.d);
                let Gk = rk;
                for (const jk of document.querySelectorAll(TA)) {
                  const Rk = jk.getBoundingClientRect();
                  Rk.width > 0 && Rk.height > 0 && Rk.left < kk && Rk.top < Ek && Rk.bottom > Ck && "visible" === getComputedStyle(jk).visibility && (Gk = Math.max(Gk, Rk.right))
                }
                const Lk = (0, MU.r)(kk - Gk, Rk.height);
                let Dk = Uk(Lk);
                if (null !== ck) {
                  const Rk = Uk(Math.min(Lk, Math.floor((kk - MU.e - ck.right) / OU.c)));
                  Dk = Rk.height >= Dk.height ? Rk : Dk
                }
                wk(Dk.height < MU.i ? yA : Dk)
              },
              yk = new ResizeObserver(ck);
            yk.observe(Yk), yk.observe(Qk), yk.observe(Tk);
            for (const kk of document.querySelectorAll(cA)) yk.observe(kk);
            const Uk = document.querySelector(".TopLeftElements");
            Rk && jk && null !== Uk && yk.observe(Uk);
            const Ak = new MutationObserver(ck),
              Ck = document.querySelector(".InGameUi");
            return null !== Ck && Ak.observe(Ck, {
              attributes: !0,
              attributeFilter: ["class"]
            }), () => {
              yk.disconnect(), Ak.disconnect()
            }
          }), [kk, Rk, jk, wk]), rk
        }(jk, Rk, !rk),
        ck = Qk > 0,
        yk = Rk && ck,
        [Ak, Ck] = (0, Yk.useState)((() => (0, MU.m)(AA(Gk.gameBridge.latest("inventory").player)))),
        {
          rig: Ek,
          warmed: Lk,
          wornNow: bk
        } = function(kk, Rk, jk, rk) {
          var Qk;
          const wk = (0, Yk.useRef)(null),
            [Tk, ck] = (0, Yk.useState)(!1),
            [yk, Uk] = (0, Yk.useState)(!1),
            Ak = (0, Dk.i)(),
            {
              userContext: Ck
            } = (0, Bk.d)(),
            Ek = (0, ek.h)("players", (kk => {
              var Rk, jk;
              const rk = null === kk.localId ? null : null !== (Rk = null === (jk = kk.byId[kk.localId]) || void 0 === jk ? void 0 : jk.cosmetics) && void 0 !== Rk ? Rk : null;
              return null === rk ? null : JSON.stringify(rk)
            })),
            Lk = (0, Yk.useMemo)((() => ({
              ...null === Ek ? Ck.getPlayerCosmetics() : JSON.parse(Ek),
              ...kA.wear
            })), [Ek, Ck]),
            bk = (0, Yk.useRef)(Lk),
            Ik = (0, Yk.useRef)(new Map),
            dk = (0, Yk.useCallback)((() => {
              const kk = wk.current;
              if (null !== kk)
                for (const jk of tc.u) {
                  var Rk;
                  const rk = null !== (Rk = bk.current[jk]) && void 0 !== Rk ? Rk : (0, gU.c)(jk);
                  Ik.current.get(jk) !== rk && (Ik.current.set(jk, rk), kk.setCosmetic(jk, rk))
                }
            }), []);
          (0, Yk.useEffect)((() => {
            if (!yk && jk) {
              if (!Rk) return Ak.whenShown((() => function(kk) {
                let Rk, jk = arguments.length > 1 && void 0 !== arguments[1] ? arguments[1] : RA.c,
                  rk = 0,
                  Yk = 0;
                const Qk = () => {
                  const wk = jk();
                  null !== wk ? (Yk ||= performance.now() + 9e4, rk = wk ? rk + 1 : 0, rk >= 4 || performance.now() >= Yk ? kk() : Rk = setTimeout(Qk, 500)) : 0 === Yk && kk()
                };
                return Rk = setTimeout(Qk, 6e3), () => {
                  clearTimeout(Rk)
                }
              }((() => {
                Uk(!0)
              }))));
              Uk(!0)
            }
          }), [yk, jk, Rk, Ak]), (0, Yk.useEffect)((() => {
            const Rk = kk.current;
            if (!yk || null === Rk) return;
            const jk = eU.f.openCharacter(Rk, "player");
            wk.current = jk, jk.setStill(!0), Ik.current.clear(), dk(), jk.setArmour(AA(Gk.gameBridge.latest("inventory").player));
            const rk = (0, WU.r)();
            let Yk = !1;
            const Qk = jk.ready.then((() => {
              if (!Yk) return Promise.all(tc.u.map((kk => jk.untilDrawn(kk))))
            }));
            let Tk;
            const Uk = new Promise((kk => {
              Tk = setTimeout(kk, 1e4)
            }));
            return Promise.race([Qk, Uk]).catch((kk => {
              console.warn("[inventory-character] the character couldn't draw", kk)
            })).finally((() => {
              rk(), Yk || ck(!0)
            })), () => {
              Yk = !0, clearTimeout(Tk), rk(), wk.current = null, jk.close()
            }
          }), [yk, kk, dk]), (0, Yk.useEffect)((() => {
            bk.current = Lk;
            const kk = wk.current;
            if (null === kk) return;
            if (dk(), !Rk) return void kk.setParked(Tk);
            let jk = requestAnimationFrame((() => {
              jk = requestAnimationFrame((() => {
                kk.setParked(!1)
              }))
            }));
            return () => {
              cancelAnimationFrame(jk)
            }
          }), [Rk, Tk, Lk, dk]);
          const lk = null !== (Qk = kA.fps) && void 0 !== Qk ? Qk : MU.b,
            Sk = "still" === lk ? null : lk,
            qk = (0, MU.v)(rk, (0, MU.w)(Lk), null === Sk),
            nk = "still" !== qk;
          return (0, Yk.useEffect)((() => {
            const kk = wk.current;
            if (!yk || null === kk || !nk || null === Sk) return;
            kk.setStill(!1);
            const jk = Rk && Sk > 0 ? (0, WU.r)(Sk, {
              costAware: kA.costAware
            }) : void 0;
            return () => {
              null === jk || void 0 === jk || jk(), kk.setStill(!0)
            }
          }), [yk, Rk, nk, Sk]), QA(yk && Rk, qk), (0, Yk.useEffect)((() => {
            const Rk = kk.current;
            if (!yk || null === Rk) return;
            const jk = new ResizeObserver((kk => {
              let [Rk] = kk;
              const {
                width: jk,
                height: rk
              } = Rk.contentRect;
              var Yk;
              jk > 0 && rk > 0 && (null === (Yk = wk.current) || void 0 === Yk || Yk.resize(jk, rk))
            }));
            return jk.observe(Rk), () => {
              jk.disconnect()
            }
          }), [yk, kk]), {
            rig: wk,
            warmed: Tk,
            wornNow: Lk
          }
        }(jk, yk, ck, Ak),
        Ik = yk && !Lk;
      (0, ek.d)("inventory", (kk => {
        var Rk;
        let {
          player: jk
        } = kk;
        const rk = AA(jk);
        null === (Rk = Ek.current) || void 0 === Rk || Rk.setArmour(rk), Ck((0, MU.m)(rk))
      }));
      const lk = Math.round(Qk * OU.c);
      return (0, Uk.jsx)("div", {
        ref: jk,
        className: wk()("InventoryCharacter", {
          InventoryCharacterHidden: !yk,
          InventoryCharacterLoading: Ik
        }),
        style: {
          height: Qk,
          width: lk,
          right: `calc(100% + ${MU.e}px)`,
          top: Tk
        },
        "aria-hidden": !0,
        children: Ik && (0, Uk.jsx)(wA.g, {
          outfit: bk
        })
      })
    }

    function AA(kk) {
      var Rk;
      return null !== (Rk = function(kk) {
        const Rk = kA.armour;
        return null === Rk ? null : Uint32Array.from(My.b, (jk => {
          const rk = kk(`${Rk.material} ${jk}`);
          return void 0 === rk ? 0 : rk | Rk.tier << 16
        }))
      }(JQ.d)) && void 0 !== Rk ? Rk : (0, MU.q)(kk, JQ.d)
    }
    const CA = new URLSearchParams(window.location.search).has("inventoryCharacter"),
      EA = CA || "beside" === Mw.c.inventory_character_v1;
    const GA = (0, Yk.memo)((function(kk) {
      var Rk;
      let {
        show: jk,
        onOpen: rk,
        onClose: Qk,
        variation: Tk
      } = kk;
      const yk = (0, Yk.useRef)(null),
        Ak = (0, Yk.useRef)(null),
        Ck = function(kk) {
          const [Rk, jk] = (0, Yk.useState)(!0), [rk, Qk] = (0, Yk.useState)(!1), wk = (0, Yk.useRef)(null), Tk = (0, Yk.useRef)(null), ck = (0, lk.i)("_shield"), yk = (0, Yk.useRef)(null), Uk = (0, lk.i)("_health"), Ak = (0, Yk.useRef)(null);

          function Ck(kk) {
            const Rk = Date.now() + kk;
            Rk < Tk.current || (jk(!1), clearTimeout(wk.current), Tk.current = Rk, wk.current = setTimeout((() => {
              jk(!0)
            }), kk))
          }
          return (0, Yk.useEffect)((() => {
            Ck(mc);
            const kk = uc.e.subscribe("requestingPlayVideoAd", (() => {
              Ck(mc)
            }));
            return () => {
              clearTimeout(wk.current), uc.e.unsubscribe(kk)
            }
          }), []), (0, Yk.useEffect)((() => {
            (yk.current > ck || Ak.current > Uk) && Ck(6e4), yk.current = ck, Ak.current = Uk
          }), [ck, Uk]), (0, Yk.useEffect)((() => {
            let Rk = null;
            return kk ? Rk = setTimeout((() => {
              Qk(!0)
            }), 250) : Qk(!1), () => {
              clearTimeout(Rk)
            }
          }), [kk]), Rk && rk
        }(jk);
      (0, ck.h)(vc.d, null);
      const Ek = (0, vc.m)(),
        Lk = Ek.some((kk => kk.panel)),
        {
          userContext: bk
        } = (0, Bk.d)(),
        Ik = (0, ek.h)("inventory", (kk => {
          const Rk = kk.chest;
          return null !== Rk && (my(Rk.numSlots) || Wy(Rk, bk.whamm))
        })),
        Sk = hU(jk),
        qk = (0, Vc.d)(jk && Sk),
        nk = hU(jk);
      (0, Yk.useEffect)((() => {
        jk && (CA || (0, Mw.k)("inventory_character_v1"))
      }), [jk]);
      const [Kk, ak] = (0, Yk.useState)([]), pk = (0, Yk.useCallback)((kk => {
        ak((Rk => Rk.filter((Rk => Rk.id !== kk))))
      }), []), zk = (0, Yk.useRef)(null), Fk = (0, Yk.useRef)(0), Hk = (0, Yk.useCallback)((() => {
        zk.current && (Fk.current = zk.current.scrollTop), Qk()
      }), [Qk]), Zk = (0, Pk.k)(), tk = (0, lk.i)("inventoryItemsMoveable") && !Zk, Xk = (0, lk.i)("canCraft"), {
        clientEscMenuOptions: xk
      } = (0, dk.p)(["clientEscMenuOptions"]), Jk = (0, Yk.useRef)(null);
      Jk.current || (Jk.current = new vU(Gk.gameBridge.latest("inventory").player));
      const Nk = Jk.current,
        {
          draggedDomRef: vk,
          draggedInfoRef: fk,
          specialItemRef: ik,
          hoverInfoDomRef: Vk,
          longHoldSplitInfoRef: sk,
          currHoveredIdx: uk,
          currHoveredDisplayInfo: hk,
          displayDraggedItemName: gk,
          forceRerenderIfVisible: Mk,
          removeDraggedInfoRef: kR,
          checkDraggedItemConsistencyWithInven: RR,
          refreshDraggedAttributes: jR,
          swapSlots: rR,
          getPointerDownForIdx: YR,
          getPointerUpForIdx: QR,
          getSetHovering: wR,
          setCurrHoveredDisplayInfo: TR,
          moveFollowerTo: cR
        } = NU({
          show: jk,
          close: Hk,
          canCraft: Xk,
          variation: Tk,
          inventoryItemsMoveable: tk,
          setCraftFlyAnims: ak
        });
      (0, Yk.useEffect)((() => {
        const kk = !jk && null !== Gk.gameBridge.latest("inventory").chest;
        if (kk && Gk.gameBridge.send("closeChest", null), jk || (Nk.clearMarks(), wR(null)(!1)), kk) {
          sc.soundManager.play("chestClose", 1).rate(.8 + .4 * Math.random())
        }
      }), [jk]), (0, ek.d)("chestToggled", (kk => {
        if (kk ? rk() : jk && Hk(), kk) {
          sc.soundManager.play("chestOpen", 1).rate(.8 + .4 * Math.random())
        }
      }));
      const UR = (0, Dk.i)(),
        CR = (0, Yk.useRef)(!1);
      (0, ek.d)("inventory", (kk => {
        let {
          player: Rk
        } = kk;
        const rk = (0, Pk.c)();
        var Yk, Qk, wk;
        (rk && !CR.current && Nk.clearMarks(), Nk.update(Rk, !jk && UR.shown && !rk && !CR.current), CR.current = rk, ik.current) && (ik.current = (Qk = ik.current, wk = null !== (Yk = Rk[ik.current.idx]) && void 0 !== Yk ? Yk : null, BU(Qk, wk) ? (Qk.attributes = wk.attributes, null !== wk.amount && Qk.amount > wk.amount && (Qk.amount = wk.amount), Qk) : null));
        jR(), null !== uk && wR(uk)(!0), Mk()
      })), (0, Yk.useEffect)((() => (Gk.gameBridge.send("setInventoryOpen", jk), () => {
        Gk.gameBridge.send("setInventoryOpen", !1)
      })), [jk]);
      const ER = (kk, Rk) => {
        if (Zk) return;
        if (kk === Wk) return void(kk => {
          const Rk = ik.current;
          if (!Rk || null === (0, Ok.j)(Gk.gameBridge.latest("inventory"), Rk.idx)) return;
          const jk = kk ? Math.max(Rk.amount, 1) : 1,
            rk = Rk.amount - jk;
          if (!Gk.gameBridge.send("removeInventoryItem", {
              slot: Rk.idx,
              amount: jk,
              drop: !0
            })) return;
          const Yk = ik.current;
          Yk && (Yk.amount = Math.min(Yk.amount, rk), Yk.amount <= 0 && (ik.current = null)), Mk()
        })(Rk);
        const jk = null === kk ? null : (0, Ok.j)(Gk.gameBridge.latest("inventory"), kk);
        if (null !== jk) {
          var rk, Yk, Qk;
          const wk = Rk && null !== (rk = jk.amount) && void 0 !== rk ? rk : 1;
          Gk.gameBridge.send("removeInventoryItem", {
            slot: kk,
            amount: wk,
            drop: !0
          }), kk === (null === (Yk = fk.current) || void 0 === Yk ? void 0 : Yk.idx) && (fk.current.amount -= wk, fk.current.amount <= 0 && kR(), Mk()), kk === (null === (Qk = ik.current) || void 0 === Qk ? void 0 : Qk.idx) && (ik.current = null, Mk())
        }
      };
      (0, ek.d)("inventoryDropRequested", (kk => {
        jk && uk !== Wk && ER(uk, kk)
      }));
      const GR = (kk, Rk) => {
        if (!tk) return;
        let jk = Rk;
        if (Rk === Wk) {
          if (!ik.current) return;
          jk = ik.current.idx
        }
        const rk = rR(kk, jk);
        if (rk && fk.current && (fk.current.idx === jk ? fk.current.idx = kk : fk.current.idx === kk && (fk.current.idx = jk)), rk && Rk === Wk) {
          const kk = (0, Ok.j)(Gk.gameBridge.latest("inventory"), jk);
          ik.current = kk ? {
            idx: jk,
            name: kk.name,
            attributes: kk.attributes,
            amount: (0, Ok.b)(kk)
          } : null
        }
        Mk()
      };
      (0, ek.d)("numberKeyPressed", (kk => {
        null !== uk && jk && GR(kk - 1, uk)
      })), (0, Yk.useEffect)((() => {
        jk || (ik.current = null, kR(), TR(null))
      }), [jk, kR, TR, ik]), (0, Yk.useEffect)((() => {
        Zk && (ik.current = null, kR())
      }), [Zk, kR, ik]);
      const LR = ik.current;
      (0, Yk.useEffect)((() => {
        uk === Wk && wR(Wk)(!0)
      }), [LR, uk, wR]);
      const DR = () => {
        RR(), jR(), Mk()
      };
      (0, ek.d)("chestRefreshed", DR), (0, ek.d)("inventorySynced", DR);
      const [bR, BR] = (0, Yk.useState)(new Map), IR = null !== (Rk = bR.get(Tk)) && void 0 !== Rk ? Rk : null, dR = (kk, Rk) => {
        BR((jk => {
          const rk = jk.get(kk);
          return rk && rk.name === Rk.name && rk.kA === Rk.kA ? jk : new Map(jk).set(kk, Rk)
        }))
      };
      (0, ck.e)("craftingRecipesEdited", (() => {
        Mk()
      })), (0, ck.e)(By.d, (kk => {
        let {
          variation: Rk,
          itemName: jk
        } = kk;
        dR(Rk, {
          name: jk,
          kA: 0
        })
      }));
      const [lR, SR] = (0, Yk.useState)(null), [qR, nR] = (0, Yk.useState)(null);
      (0, ek.d)("enchantingTableOpened", (kk => {
        let {
          position: Rk,
          blockName: jk
        } = kk;
        SR(Rk), nR(jk)
      }));
      const [KR, aR] = (0, Yk.useState)(""), [pR, zR] = (0, Yk.useState)(null);
      (0, Yk.useEffect)((() => {
        jk && zk.current && (zk.current.scrollTop = Fk.current)
      }), [jk]);
      return mU({
        show: jk,
        itemsMoveable: tk,
        draggedInfoRef: fk,
        specialItemRef: ik
      }), iU({
        show: jk,
        close: Hk,
        draggedInfoRef: fk,
        specialItemRef: ik,
        getPointerDownForIdx: YR,
        getPointerUpForIdx: QR,
        getSetHovering: wR,
        moveFollowerTo: cR,
        removeDraggedInfoRef: kR,
        dropFromIdx: ER,
        swapWithHotbar: GR
      }), (0, Yk.useEffect)((() => {
        NR({
          draggedInfo: fk.current,
          specialItemInfo: ik.current,
          setHovered: wR,
          pointerDown: YR,
          pointerUp: QR,
          variation: Xk ? Tk : void 0,
          craftFlyAnims: Kk
        })
      })), (0, Yk.useEffect)((() => vR), []), (0, Uk.jsxs)(KY.e, {
        show: jk,
        style: {
          touchAction: jk ? "none" : void 0
        },
        children: [fk.current && (0, Uk.jsx)(hc, {
          draggedInfo: fk.current,
          toAddRef: vk
        }), fk.current && gk && (0, Uk.jsx)(gc, {
          className: "DraggedInvenItemName",
          displayInfo: JU(fk.current),
          domRef: null
        }), !fk.current && hk && (0, Uk.jsx)(gc, {
          displayInfo: hk,
          domRef: Vk
        }), sk.current && fk.current && (0, Uk.jsx)(ec, {
          info: sk.current,
          draggedInfo: fk.current
        }), Kk.map((kk => (0, Uk.jsx)(AR, {
          anim: kk,
          onComplete: pk
        }, kk.id))), (0, Uk.jsx)(IY.e, {
          show: jk,
          className: "InventoryBackgroundScreen",
          globallyUniqueKey: "Inventory",
          close: Hk,
          togglePointerLock: !1,
          closeOnPressBackground: !1,
          preventContextMenu: !0,
          pointerDown: YR(-1),
          pointerUp: QR(-1),
          doGameplayStartStopOnShow: !0
        }), Sk && (0, Uk.jsxs)("div", {
          ref: qk,
          className: "EntireInventoryWrapper",
          children: [(0, Uk.jsx)("div", {
            ref: yk,
            className: "InventoryAdOuter",
            children: (0, hY.k)() && (0, Uk.jsx)(SY.d, {
              info: {
                adType: "leaderboard",
                adId: 6,
                adAlias: "inventory"
              },
              sizeInfo: {
                parentRef: yk
              },
              verticalAlign: "start",
              showing: jk && Ck,
              extraContrastBackgroundBox: "top",
              noFillShowBloxdAdProbability: 0,
              autoRefreshMode: "none"
            })
          }), (0, Uk.jsxs)("div", {
            className: "InventoryWrapper",
            children: [(0, Uk.jsxs)("div", {
              className: wk()("Inventory", {
                WithGameButtons: Ek.length > 0,
                WithPanelButtons: Lk,
                WideChestOpen: Ik
              }),
              children: [(0, Uk.jsx)("div", {
                className: "InventoryFiller"
              }), (0, Uk.jsx)(ic, {
                show: jk,
                buttons: Ek
              }), (0, Uk.jsxs)("div", {
                className: "InvenBody",
                children: [(0, Uk.jsx)(Oy, {
                  variation: Tk,
                  canCraft: Xk,
                  show: jk,
                  creativeMounted: nk,
                  specialItemRef: ik,
                  draggedInfo: fk.current,
                  getSetHovering: wR,
                  getPointerDownForIdx: YR,
                  getPointerUpForIdx: QR,
                  enchantingTablePosition: lR,
                  enchantingTableBlockName: qR,
                  selectedCraftable: IR,
                  dispatchSelectedCraftable: kk => {
                    dR(Tk, kk)
                  },
                  creativeScrollDiv: zk,
                  creativeSearchVal: KR,
                  setCreativeSearchVal: aR,
                  creativeCategory: pR,
                  setCreativeCategory: zR,
                  onCraft: function(kk, Rk) {
                    let jk = arguments.length > 2 && void 0 !== arguments[2] ? arguments[2] : [];
                    if (RR(), (kk || jk.length > 0) && ak((Rk => {
                        const rk = [...Rk],
                          Yk = Rk.filter((kk => "ingredient" === kk.kind)).length;
                        for (const kk of jk.slice(0, Math.max(0, 24 - Yk))) rk.push({
                          id: yR(),
                          ...kk,
                          to: kk.to
                        });
                        return kk && rk.push({
                          id: yR(),
                          ...kk,
                          to: (0, Ok.f)(kk.uT)
                        }), rk
                      })), null !== Rk && tk) {
                      var rk;
                      const kk = Gk.gameBridge.latest("inventory");
                      (0, mk.Eb)(null === (rk = (0, Ok.j)(kk, Rk)) || void 0 === rk ? void 0 : rk.name) ? YR(Rk)({
                        button: 0,
                        shiftKey: !0
                      }): rR(Rk, kk.selectedSlot)
                    }
                  }
                }), (0, Uk.jsx)(QU, {
                  draggedInfo: fk.current,
                  specialItemInfo: ik.current,
                  craftFlyAnims: Kk,
                  getSetHovering: wR,
                  getPointerDownForIdx: YR,
                  getPointerUpForIdx: QR,
                  variation: Tk,
                  canCraft: Xk,
                  isNewSlot: kk => xk.showNewItemIndicator && Nk.isNew(kk)
                })]
              }), EA && (0, Uk.jsx)(UA, {
                show: jk && !Zk
              })]
            }), (0, Uk.jsx)("div", {
              className: "InventoryAdOuter",
              children: (0, Uk.jsx)("div", {
                ref: Ak,
                className: "InventoryAd",
                children: (0, Uk.jsx)("div", {
                  className: "InventoryAdInner"
                })
              })
            })]
          })]
        })]
      })
    }));
    var LA = jk(1949);
    const DA = (0, Yk.memo)((function(kk) {
      let {
        show: Rk,
        onOpen: jk,
        onClose: rk
      } = kk;
      const Qk = (0, Yk.useRef)(0),
        wk = () => (0, LA.o)() && !(0, LA.w)() && Qk.current <= 2;
      Rk = wk() && Rk;
      const Tk = () => {
        Qk.current++, rk()
      };
      (0, ck.e)("ctrlCrouchWithoutFullscreen", (() => {
        wk() && jk()
      })), (0, ck.e)("displaymodeFullscreenChange", (kk => {
        Rk && kk && Tk()
      }));
      const yk = "crazygames" === ZY.siteUsed;
      return (0, Uk.jsx)(IY.e, {
        close: Tk,
        escDoesExit: !0,
        show: Rk,
        togglePointerLock: !1,
        globallyUniqueKey: "CantCtrlCrouchIfNotFullscreenComp",
        children: (0, Uk.jsxs)(lY.b, {
          level: 3,
          surface: "page",
          className: "CantCtrlCrouchIfNotFullscreenComp SmallTextBold",
          children: [(0, Uk.jsx)("div", {
            className: "CantCtrlCrouchHeader",
            children: "Go fullscreen to crouch with ctrl"
          }), yk && (0, Uk.jsx)("div", {
            className: "CantCtrlCrouchInstructions SmallTextLight",
            children: "Press the crazygames full screen button"
          }), (0, Uk.jsx)("div", {
            className: "CantCtrlCrouchSubtext SmallTextLight",
            children: "(Otherwise I can't stop CTRL+W closing the window!)"
          }), (0, Uk.jsxs)("div", {
            className: "CantCtrlCrouchButtonsContainer",
            children: [!yk && (0, Uk.jsx)(qY.j, {
              className: "CantCtrlCrouchButtonWrapper",
              onClick: () => {
                (0, LA.G)(), Tk()
              },
              children: (0, Uk.jsx)("div", {
                className: "CantCtrlCrouchButton",
                children: "Go Fullscreen"
              })
            }), (0, Uk.jsx)(qY.T, {
              className: "CantCtrlCrouchButtonWrapper",
              onClick: () => {
                Tk()
              },
              children: (0, Uk.jsx)("div", {
                className: "CantCtrlCrouchButton",
                children: "Nevermind"
              })
            })]
          })]
        })
      })
    }));
    var bA = jk(5534),
      BA = jk(5548),
      IA = jk(5387),
      dA = jk(5505),
      lA = jk(6608),
      SA = jk(6613);

    function qA(kk, Rk) {
      return (0, dA.l)(!0, kk, Rk) ? () => {
        !async function(kk) {
          await IA.e.refresh();
          const {
            data: Rk,
            failed: jk
          } = IA.e.getState();
          if (null === Rk || jk) return;
          const rk = IA.e.getExclusion(kk);
          if ("blocked" === rk) return;
          const Yk = null === rk;
          Zr.NotificationProvider.showCustomPopup({
            body: Rk => {
              const jk = jk => ({
                text: lA.f[jk].text,
                onClick: () => {
                  Rk(), (0, SA.i)(jk, kk, null)
                }
              });
              return (0, Uk.jsx)(mw.k, {
                title: Yk ? "socialBar:ignoreOrBlockAfterReport" : "socialBar:blockAfterReport",
                textOpts: {
                  title: {
                    playerName: kk
                  }
                },
                secondary: Yk ? jk("ignore") : void 0,
                confirm: jk("block"),
                cancel: {
                  text: "socialBar:notNow",
                  onClick: Rk
                },
                tone: "destructive"
              })
            },
            disableExitButton: !0,
            unlockPointerKey: "exclusionAfterReport"
          })
        }(kk)
      } : null
    }
    jk(5541);
    const nA = (0, Yk.memo)((function(kk) {
      let {
        show: Rk,
        onOpen: jk,
        onClose: rk
      } = kk;
      const [Qk, wk] = (0, Yk.useState)(""), [Tk, yk] = (0, Yk.useState)(""), [Ak, Ck] = (0, Yk.useState)(null), [Ek, Lk] = (0, Yk.useState)(null), Dk = (0, ek.i)("hiddenPlayerNames"), bk = {
        kind: "worldCodeLine",
        onSubmit: (kk, Rk) => {
          rk(), Gk.gameBridge.send("reportWorldCodeChat", {
            chatMsgId: Ek,
            policy: kk,
            details: Rk
          })
        }
      }, Bk = {
        kind: "player",
        shownPlayerName: (0, iT.e)(Qk, Dk),
        onSubmit: (kk, Rk) => {
          rk(), (0, BA.c)({
            playerId: Tk,
            playerName: Qk,
            chatMsgId: Ek,
            policyId: kk,
            details: Rk,
            onAccepted: qA(Qk, Dk)
          })
        }
      };
      return (0, ck.e)("OpenReportMenu", (kk => {
        let {
          playerEId: Rk,
          playerName: rk,
          TT: Yk,
          serverChatMsgId: Qk
        } = kk;
        yk(Rk), wk(rk), Ck(Yk), Lk(Qk), jk()
      })), (0, Uk.jsx)(IY.e, {
        show: Rk,
        close: rk,
        padShowsHud: !0,
        togglePointerLock: !1,
        escDoesExit: !0,
        className: "ReportBackgroundScreen",
        globallyUniqueKey: "MakeReportComponent",
        children: (0, Uk.jsx)(lY.b, {
          level: 3,
          size: "large",
          surface: "panel",
          className: "ReportPanel",
          children: Rk && (0, Uk.jsx)(bA.e, {
            reported: null === Tk ? bk : Bk,
            chatMessage: Ak,
            inGame: !0,
            onCancel: rk
          })
        })
      })
    }));
    var KA = jk(41796),
      aA = jk(5539);
    const pA = {
        playerGone: "report:reportKeyPlayerGone",
        rateLimited: "report:reportKeyRateLimited",
        timedOut: "report:reportKeyTimedOut"
      },
      zA = (0, Yk.memo)((function(kk) {
        var Rk, jk;
        let {
          show: rk,
          onOpen: Qk,
          onClose: wk
        } = kk;
        const {
          t: Tk
        } = (0, qk.D)(), [yk, Ak] = (0, Yk.useState)(null), [Ck, Ek] = (0, Yk.useState)(0);
        (0, ck.e)("OpenDiscordReportBox", (kk => {
          Gk.gameBridge.send("requestDiscordReportKey", kk), Ak(null), Ek(0), Qk()
        })), (0, ck.e)("setDiscordReportKey", Ak);
        const Lk = rk && null === yk;
        (0, Yk.useEffect)((() => {
          if (!Lk) return;
          const kk = setTimeout((() => {
            console.warn("No answer to a Discord report key request within 10000 ms"), Ak({
              CR: null,
              ER: "timedOut"
            })
          }), 1e4);
          return () => {
            clearTimeout(kk)
          }
        }), [Lk]);
        const Dk = null !== (Rk = null === yk || void 0 === yk ? void 0 : yk.CR) && void 0 !== Rk ? Rk : null,
          bk = null !== (jk = null === yk || void 0 === yk ? void 0 : yk.ER) && void 0 !== jk ? jk : null;
        return (0, Uk.jsx)(IY.e, {
          show: rk,
          close: wk,
          padShowsHud: !0,
          togglePointerLock: !1,
          escDoesExit: !0,
          className: "ReportBackgroundScreen",
          globallyUniqueKey: "MakeDiscordReportComponent",
          children: (0, Uk.jsx)(lY.b, {
            level: 3,
            size: "large",
            surface: "panel",
            className: "ReportPanel",
            children: (0, Uk.jsxs)(mw.k, {
              className: "ReportKeyBox",
              title: "report:discordReportTitle",
              subtitle: null === bk ? "report:discordReportDescription" : void 0,
              confirm: null === bk ? {
                text: "report:openDiscord",
                onClick: () => {
                  window.open(KA.d, "_blank", "noreferrer")
                },
                padMouseOnly: !0
              } : void 0,
              cancel: {
                text: null === bk ? "general:cancel" : "general:ok",
                onClick: wk
              },
              padStartsOn: "cancel",
              children: [null !== bk && (0, Uk.jsx)(aA.d, {
                children: Tk(pA[bk])
              }), null === bk && (0, Uk.jsxs)("div", {
                className: "ReportKeyRow",
                children: [(0, Uk.jsx)(lY.b, {
                  level: 2,
                  surface: "input",
                  className: "ReportKeyInner",
                  children: null !== Dk && void 0 !== Dk ? Dk : Tk("report:loadingReportKey")
                }), (0, Uk.jsx)(qY.d, {
                  className: "ReportKeyCopyButton",
                  onClick: () => {
                    navigator.clipboard.writeText(Dk).catch((kk => {
                      console.error("Failed to copy report key:", kk)
                    })), Ek(Date.now())
                  },
                  disabled: Date.now() - Ck < 1e3 || !Dk,
                  children: Date.now() - Ck < 1e3 ? Tk("general:copied") : Tk("general:copy")
                })]
              })]
            })
          })
        })
      })),
      FA = {
        "game:sandbox": {
          "customLobbyBlock:classicLobbySpawn": {
            blocks: ["Spawn Block (White)"],
            tooltip: "customLobbyBlock:classicLobbySpawnDescription"
          }
        },
        "game:bedwars": {
          "customLobbyBlock:bedwarsBeds": {
            blocks: ["Red Bed", "Blue Bed", "Lime Bed", "Yellow Bed", "Cyan Bed", "White Bed", "Pink Bed", "Gray Bed"],
            tooltip: "customLobbyBlock:bedwarsBedsDescription"
          },
          "customLobbyBlock:bedwarsChests": {
            blocks: ["Chest", "Moonstone Chest"],
            tooltip: "customLobbyBlock:bedwarsChestsDescription"
          },
          "customLobbyBlock:bedwarsTeamSpawns": {
            blocks: ["Spawn Block (Red)", "Spawn Block (Blue)", "Spawn Block (Lime)", "Spawn Block (Yellow)", "Spawn Block (Cyan)", "Spawn Block (White)", "Spawn Block (Pink)", "Spawn Block (Gray)"],
            tooltip: "customLobbyBlock:bedwarsTeamSpawnsDescription"
          },
          "customLobbyBlock:bedwarsShopkeeperSpawns": {
            blocks: ["Wizard Shop Spawn Block", "Trader Shop Spawn Block"],
            tooltip: "customLobbyBlock:bedwarsShopkeeperSpawnsDescription"
          },
          "customLobbyBlock:bedwarsGenerators": {
            blocks: ["Generator Spawn Block (Red)", "Generator Spawn Block (Blue)", "Generator Spawn Block (Lime)", "Generator Spawn Block (Yellow)", "Generator Spawn Block (Cyan)", "Generator Spawn Block (White)", "Generator Spawn Block (Pink)", "Generator Spawn Block (Gray)", "Generator Spawn Block (Diamond)", "Generator Spawn Block (Moonstone)", "Generator Spawn Block (Ore)"],
            tooltip: "customLobbyBlock:bedwarsGeneratorsDescription"
          }
        },
        "game:skyWars": {
          "customLobbyBlock:skywarsBlocks": {
            blocks: ["Spawn Block (White)", "Chest", "Moonstone Chest"],
            tooltip: "customLobbyBlock:skywarsBlocksDescription"
          }
        },
        "game:cubeWarfare": {
          "customLobbyBlock:cubeWarfareSpawns": {
            blocks: ["Spawn Block (White)"],
            tooltip: "customLobbyBlock:cubeWarfareSpawnsDescription"
          }
        },
        "game:bridge": {
          "customLobbyBlock:bridgeSpawns": {
            blocks: ["Spawn Block (Red)", "Spawn Block (Blue)"],
            tooltip: "customLobbyBlock:bridgeSpawnsDescription"
          },
          "customLobbyBlock:bridgeGoals": {
            blocks: ["Goal Block (Red)", "Goal Block (Blue)"],
            tooltip: "customLobbyBlock:bridgeGoalsDescription"
          }
        },
        "game:rocketSpleef": {
          "customLobbyBlock:rocketSpleefSpawns": {
            blocks: ["Spawn Block (White)", "Drop Location Block"],
            tooltip: "customLobbyBlock:rocketSpleefSpawnsDescription"
          }
        },
        "game:rocketObby": {
          "customLobbyBlock:rocketObbyBlocks": {
            blocks: ["Spawn Block (White)", "Checkpoint Block", "Finish Block", "Obby Death Block", "Obby Absorb Block", "Obby Absorb Death Block"],
            tooltip: "customLobbyBlock:rocketObbyBlocksDescription"
          }
        }
      },
      HA = (0, Yk.memo)((function(kk) {
        let {
          show: Rk,
          onOpen: jk,
          onClose: rk
        } = kk;
        const [Qk, wk] = (0, Yk.useState)(null), Tk = (0, Yk.useRef)(0), yk = (0, Yk.useRef)(null), {
          t: Ak
        } = (0, qk.D)();
        (0, ck.e)("EditCustomLobbyBlock", (kk => {
          let {
            pos: Rk
          } = kk;
          wk(Rk), null !== Rk && jk(), yk.current.scrollTo(0, Tk.current)
        }));
        const Ck = kk => {
          Gk.gameBridge.send("setCustomLobbyBlock", {
            pos: Qk,
            blockName: kk
          }), rk()
        };
        return (0, Uk.jsx)(IY.e, {
          className: "CustomLobbyBlockEditorOuter",
          close: rk,
          escDoesExit: !0,
          show: Rk,
          togglePointerLock: !1,
          globallyUniqueKey: "CustomLobbyBlockEditor",
          children: (0, Uk.jsx)("div", {
            className: "CustomLobbyBlockEditor",
            ref: yk,
            onScroll: () => {
              Tk.current = yk.current.scrollTop
            },
            children: (0, Uk.jsx)("div", {
              className: "CustomLobbyBlockGameContainer",
              children: Object.entries(FA).map((kk => {
                let [Rk, jk] = kk;
                return (0, Uk.jsxs)("div", {
                  className: "CustomLobbyBlockGame",
                  children: [(0, Uk.jsx)("h2", {
                    className: "CustomLobbyBlockGameTitle",
                    children: Ak(Rk)
                  }), (0, Uk.jsx)(lY.b, {
                    level: 2,
                    className: "CustomLobbyBlockCategoryContainer",
                    children: Object.entries(jk).map((kk => {
                      let [Rk, {
                        tooltip: jk,
                        blocks: rk
                      }] = kk;
                      return (0, Uk.jsxs)("div", {
                        className: "CustomLobbyBlockCategory",
                        children: [(0, Uk.jsxs)("h3", {
                          className: "CustomLobbyBlockCategoryTitle",
                          children: [Ak(Rk), (0, Uk.jsx)(Jk.b, {
                            hoverInfo: Ak(jk),
                            className: "CustomLobbyBlockTooltip"
                          })]
                        }), (0, Uk.jsx)("div", {
                          className: "CustonLobbyBlockContainer",
                          children: rk.map((kk => (0, Uk.jsx)(ZA, {
                            blockName: kk,
                            selectBlock: Ck
                          }, kk)))
                        })]
                      }, Rk)
                    }))
                  })]
                }, Rk)
              }))
            })
          })
        })
      })),
      ZA = (0, Yk.memo)((function(kk) {
        var Rk;
        let {
          blockName: jk,
          selectBlock: rk
        } = kk;
        const Yk = (0, JQ.d)(jk),
          Qk = null !== (Rk = void 0 === Yk ? void 0 : (0, NQ.displayNameOf)(Yk)) && void 0 !== Rk ? Rk : jk,
          wk = void 0 === Yk ? void 0 : (0, NQ.descriptionOf)(Yk);
        return (0, Uk.jsx)(Jk.c, {
          tooltipInner: (0, Uk.jsxs)("div", {
            className: "CustomLobbyBlockNameTooltip",
            children: [(0, Uk.jsx)("div", {
              className: "CustomLobbyBlockName",
              children: (0, Uk.jsx)(yk.e, {
                text: Qk
              })
            }), wk && (0, Uk.jsx)("div", {
              className: "CustomLobbyBlockDescription",
              children: (0, Uk.jsx)(yk.e, {
                text: wk
              })
            })]
          }),
          children: (0, Uk.jsx)(lY.b, {
            level: 3,
            surface: "raised",
            className: "CustomLobbyBlockButton",
            onClick: () => rk(jk),
            children: (0, Uk.jsx)(Xk.c, {
              itemName: jk,
              amount: 1
            })
          })
        }, jk)
      }));
    var oA = jk(3986);

    function tA() {
      const kk = (0, ek.i)("itemInfo");
      return (0, Yk.useMemo)((() => function(kk) {
        return {
          getDefaultItemStat(Rk, jk) {
            var rk;
            const Yk = kk[Rk];
            return "description" === jk ? null === Yk || void 0 === Yk ? void 0 : Yk.description : null !== (rk = null === Yk || void 0 === Yk ? void 0 : Yk.displayName) && void 0 !== rk ? rk : Rk
          }
        }
      }(kk)), [kk])
    }
    const XA = (0, Yk.memo)((function(kk) {
        var Rk, jk, rk, Qk, Tk, yk, Ak, Ck, Ek, Gk, Lk, Dk, bk, Bk, Ik, dk, lk, Sk, nk, Kk, ak, pk, zk;
        let {
          togglePointerLock: Fk,
          show: Hk,
          onOpen: Zk,
          onClose: tk
        } = kk;
        const {
          t: xk
        } = (0, qk.D)(), vk = tA(), fk = (0, Yk.useRef)(null), Vk = (0, Yk.useRef)(oA.c.MobHungerLevel.Hungry), sk = (0, Yk.useRef)(null), uk = (0, ik.b)(), Pk = (0, Yk.useRef)(null), mk = (0, Yk.useRef)(null), hk = fk.current;
        (0, Yk.useEffect)((() => {
          if (!Hk) return;
          const kk = eU.f.openPet(Pk.current);
          return mk.current = kk, () => {
            kk.close(), mk.current = null
          }
        }), [Hk]), (0, Yk.useEffect)((() => {
          Hk && hk && mk.current.show(function(kk) {
            var Rk;
            let {
              mobType: jk,
              mobSettings: rk
            } = kk;
            return {
              mobType: jk,
              variation: null !== (Rk = rk.variation) && void 0 !== Rk ? Rk : "default",
              metaInfo: rk.metaInfo,
              tamed: !(0, GR.B)(rk.ownerDbId)
            }
          }(hk))
        }), [Hk, hk]), (0, Yk.useEffect)((() => {
          const kk = () => {
            var kk;
            const Rk = oA.c.getMobHungerLevel(null === (kk = fk.current) || void 0 === kk ? void 0 : kk.mobSettings.petInfo.lastFedAt);
            if (Rk !== Vk.current && (Vk.current = Rk, uk()), sk.current) {
              var jk;
              const kk = Date.now(),
                Rk = oA.c.getNextStateAt(null === (jk = fk.current) || void 0 === jk ? void 0 : jk.mobSettings.petInfo.lastFedAt);
              let rk = Math.floor((Rk - kk) / 1e3),
                Yk = "";
              if (rk > 3600) {
                Yk += Math.floor(rk / 60 / 60).toString().padStart(2, "0"), Yk += ":", rk %= 3600
              }
              const Qk = rk % 60;
              Yk += Math.floor(rk / 60).toString().padStart(2, "0"), Yk += ":", Yk += Qk.toString().padStart(2, "0"), sk.current.textContent = Yk
            }
          };
          kk();
          const Rk = setInterval(kk, 250);
          return () => {
            clearInterval(Rk)
          }
        }), [hk, uk]), (0, ck.e)("showPetUi", (kk => {
          let {
            mobType: Rk,
            mobSettings: jk
          } = kk;
          fk.current = {
            mobType: Rk,
            mobSettings: jk
          }, Hk || Zk()
        }));
        const gk = null === (Rk = fk.current) || void 0 === Rk ? void 0 : Rk.mobSettings.health,
          ek = null === (jk = fk.current) || void 0 === jk ? void 0 : jk.mobSettings.maxHealth,
          Wk = oA.c.getFriendshipLevelInfo(null !== (rk = null === (Qk = fk.current) || void 0 === Qk ? void 0 : Qk.mobSettings.petInfo.friendshipPoints) && void 0 !== rk ? rk : 0);
        return (0, Uk.jsx)(IY.e, {
          className: "PetUIOuter",
          close: tk,
          escDoesExit: !0,
          show: Hk,
          togglePointerLock: Fk,
          forcePointerUnlock: Hk,
          globallyUniqueKey: "PetUI",
          children: (0, Uk.jsx)("div", {
            className: "PetUI",
            children: (0, Uk.jsxs)("div", {
              className: "PetUIContainer",
              children: [(0, Uk.jsxs)("div", {
                className: "PetUILeftSideContainer",
                children: [(0, Uk.jsx)("div", {
                  className: "PetUITitle",
                  children: null !== (Tk = null === (yk = fk.current) || void 0 === yk ? void 0 : yk.mobSettings.name) && void 0 !== Tk ? Tk : "Your Pet"
                }), (0, Uk.jsx)("div", {
                  className: "PetUICanvasContainer",
                  ref: Pk
                })]
              }), (0, Uk.jsxs)("div", {
                className: "PetUIInformation",
                children: [!(0, GR.B)(null === (Ak = fk.current) || void 0 === Ak ? void 0 : Ak.mobSettings.petInfo.friendshipPoints) && (0, Uk.jsxs)("div", {
                  className: "PetUIFriendshipPoints",
                  children: [(0, Uk.jsx)("div", {
                    className: "PetUIFriendshipPointsTitle",
                    children: xk("mobAiPlugin:friendshipTitle")
                  }), (0, Uk.jsx)("div", {
                    className: "PetUIFriendshipHearts",
                    children: oA.c.getIconsFromFriendshipPoints(null !== (Ck = fk.current.mobSettings.petInfo.friendshipPoints) && void 0 !== Ck ? Ck : 0).map(((kk, Rk) => (0, Uk.jsx)("div", {
                      className: "PetUIFriendshipHeart",
                      children: (0, Uk.jsx)(Xk.c, {
                        itemName: kk,
                        amount: 1
                      })
                    }, Rk)))
                  }), (0, Uk.jsx)("div", {
                    className: "PetUIFriendshipBar",
                    children: (0, Uk.jsxs)("div", {
                      className: "PetUIFriendshipBarBackground",
                      children: [(0, Uk.jsx)("div", {
                        className: "PetUIFriendshipBarForeground",
                        style: {
                          transform: `scaleX(${Wk.totalPointsForNextLevel>0?Math.max(Wk.pointsIntoCurrentLevel/Wk.totalPointsForNextLevel,0):1})`,
                          transformOrigin: "left center"
                        }
                      }), (0, Uk.jsx)("div", {
                        className: "PetUIFriendshipBarText",
                        children: oA.c.getFriendshipBarText(Wk)
                      })]
                    })
                  })]
                }), (0, Uk.jsxs)("div", {
                  className: "PetUIHungry",
                  children: [(0, Uk.jsx)("div", {
                    className: "PetUIHungryTitle",
                    children: xk("mobAiPlugin:hungerTitle")
                  }), (0, Uk.jsx)("div", {
                    className: "PetUIHungryCurrent",
                    children: oA.c.hungerLevelIcons[Vk.current].map(((kk, Rk) => (0, Uk.jsx)("div", {
                      className: "PetUIHungryIcon",
                      children: (0, Uk.jsx)(Xk.c, {
                        itemName: kk,
                        amount: 1
                      })
                    }, Rk)))
                  }), (0, Uk.jsxs)("div", {
                    className: "PetUIHungryLevel",
                    children: [xk(oA.c.hungerLevelTranslations[Vk.current].translationKey), Vk.current !== oA.c.MobHungerLevel.Starving && !(0, GR.B)(null === (Ek = fk.current) || void 0 === Ek ? void 0 : Ek.mobSettings.petInfo.lastFedAt) && (0, Uk.jsxs)("div", {
                      className: "PetUIHungryNext",
                      children: [xk("mobAiPlugin:nextFeedIn", {
                        state: xk(oA.c.hungerLevelTranslations[Vk.current + 1].translationKey)
                      }), ":", " ", (0, Uk.jsx)("span", {
                        ref: sk
                      })]
                    })]
                  })]
                }), (0, Uk.jsx)(Jk.c, {
                  delayShow: 0,
                  delayHide: 0,
                  tooltipInner: (0, Uk.jsx)("div", {
                    className: "PetUIQuickStatsTooltip",
                    children: xk("mobAiPlugin:healthTooltip")
                  }),
                  children: (0, Uk.jsxs)("div", {
                    className: wk()("PetUIQuickStatsItem", {
                      Disabled: (0, GR.B)(gk) || (0, GR.B)(ek)
                    }),
                    children: [(0, Uk.jsx)("div", {
                      className: "PetUIQuickStatsIcon",
                      children: (0, Uk.jsx)(Xk.c, {
                        itemName: "Health",
                        amount: 1
                      })
                    }), (0, Uk.jsx)("div", {
                      className: "PetUIQuickStatsValue",
                      children: (0, GR.B)(gk) || (0, GR.B)(ek) ? "" : (0, Uk.jsxs)(Uk.Fragment, {
                        children: [Math.ceil(gk), (0, Uk.jsxs)("span", {
                          className: "PetUIQuickStatsValueMax",
                          children: ["/", Math.ceil(ek)]
                        })]
                      })
                    })]
                  })
                }), (0, Uk.jsx)(Jk.c, {
                  delayShow: 0,
                  delayHide: 0,
                  tooltipInner: (0, Uk.jsx)("div", {
                    className: "PetUIQuickStatsTooltip",
                    children: xk("mobAiPlugin:attackDamageTooltip")
                  }),
                  children: (0, Uk.jsxs)("div", {
                    className: wk()("PetUIQuickStatsItem", {
                      Disabled: (0, GR.B)(null === (Gk = fk.current) || void 0 === Gk ? void 0 : Gk.mobSettings.attackDamage) || fk.current.mobSettings.attackDamage <= 0
                    }),
                    children: [(0, Uk.jsx)("div", {
                      className: "PetUIQuickStatsIcon",
                      children: (0, Uk.jsx)(Xk.c, {
                        itemName: "Iron Sword",
                        amount: 1
                      })
                    }), (0, Uk.jsx)("div", {
                      className: "PetUIQuickStatsValue",
                      children: (null === (Lk = fk.current) || void 0 === Lk ? void 0 : Lk.mobSettings.attackDamage) || ""
                    })]
                  })
                }), (0, Uk.jsx)(Jk.c, {
                  delayShow: 0,
                  delayHide: 0,
                  tooltipInner: (0, Uk.jsx)("div", {
                    className: "PetUIQuickStatsTooltip",
                    children: xk("mobAiPlugin:secondaryAttackDamageTooltip")
                  }),
                  children: (0, Uk.jsxs)("div", {
                    className: wk()("PetUIQuickStatsItem", {
                      Disabled: (0, GR.B)(null === (Dk = fk.current) || void 0 === Dk ? void 0 : Dk.mobSettings.secondaryAttackDamage) || fk.current.mobSettings.secondaryAttackDamage <= 0
                    }),
                    children: [(0, Uk.jsx)("div", {
                      className: "PetUIQuickStatsIcon",
                      children: (0, Uk.jsx)(Xk.c, {
                        itemName: "Stone Crossbow",
                        amount: 1
                      })
                    }), (0, Uk.jsx)("div", {
                      className: "PetUIQuickStatsValue",
                      children: (null === (bk = fk.current) || void 0 === bk ? void 0 : bk.mobSettings.secondaryAttackDamage) || ""
                    })]
                  })
                }), (0, Uk.jsx)(Jk.c, {
                  delayShow: 0,
                  delayHide: 0,
                  tooltipInner: (0, Uk.jsx)("div", {
                    className: "PetUIQuickStatsTooltip",
                    children: xk("mobAiPlugin:speedTooltip")
                  }),
                  children: (0, Uk.jsxs)("div", {
                    className: wk()("PetUIQuickStatsItem", {
                      Disabled: (0, GR.B)(null === (Bk = fk.current) || void 0 === Bk ? void 0 : Bk.mobSettings.baseRunningSpeed)
                    }),
                    children: [(0, Uk.jsx)("div", {
                      className: "PetUIQuickStatsIcon",
                      children: (0, Uk.jsx)(Xk.c, {
                        itemName: "Speed",
                        amount: 1
                      })
                    }), (0, Uk.jsx)("div", {
                      className: "PetUIQuickStatsValue",
                      children: null !== (Ik = null === (dk = fk.current) || void 0 === dk || null === (lk = dk.mobSettings.baseRunningSpeed) || void 0 === lk ? void 0 : lk.toFixed(2)) && void 0 !== Ik ? Ik : ""
                    })]
                  })
                }), (0, Uk.jsx)(Jk.c, {
                  delayShow: 0,
                  delayHide: 0,
                  tooltipInner: (0, Uk.jsx)("div", {
                    className: "PetUIQuickStatsTooltip",
                    children: xk("mobAiPlugin:saddledTooltip")
                  }),
                  children: (0, Uk.jsxs)("div", {
                    className: wk()("PetUIQuickStatsItem", {
                      Disabled: "Saddled" !== (null === (Sk = fk.current) || void 0 === Sk ? void 0 : Sk.mobSettings.metaInfo)
                    }),
                    children: [(0, Uk.jsx)("div", {
                      className: "PetUIQuickStatsIcon",
                      children: (0, Uk.jsx)(Xk.c, {
                        itemName: "Saddle",
                        amount: 1
                      })
                    }), (0, Uk.jsx)("div", {
                      className: "PetUIQuickStatsValue",
                      children: "Saddled" === (null === (nk = fk.current) || void 0 === nk ? void 0 : nk.mobSettings.metaInfo) ? (0, Uk.jsx)(Nk.e, {
                        name: "check"
                      }) : ""
                    })]
                  })
                }), !(0, GR.B)(null === (Kk = fk.current) || void 0 === Kk ? void 0 : Kk.mobSettings.tameInfo) && (0, Uk.jsxs)(Uk.Fragment, {
                  children: [(0, Uk.jsxs)("div", {
                    className: "PetUIFood",
                    children: [(0, Uk.jsxs)("div", {
                      className: "PetUIFoodSection",
                      children: [(0, Uk.jsx)("div", {
                        className: "PetUIFoodTitle",
                        children: (0, Uk.jsx)(JA, {
                          icon: "Pixelated Heart",
                          displayName: {
                            translationKey: "mobAiPlugin:superlikedFoodTitle"
                          },
                          description: null,
                          tintColor: oA.c.feedTextColours[oA.c.MobFoodType.Superliked],
                          className: "PetUIFoodTitleIcon"
                        })
                      }), (0, Uk.jsx)("div", {
                        className: "PetUIFoodItems",
                        children: (0, Uk.jsx)("div", {
                          className: "PetUIFoodItem",
                          children: fk.current.mobSettings.petInfo.superlikedFoodKnown ? (0, Uk.jsx)(xA, {
                            food: fk.current.mobSettings.petInfo.superlikedFood
                          }) : (0, Uk.jsx)(JA, {
                            icon: "Question Mark",
                            displayName: {
                              translationKey: "mobAiPlugin:superlikedFoodUnknownTitle"
                            },
                            description: {
                              translationKey: "mobAiPlugin:superlikedFoodUnknownDescription"
                            }
                          })
                        })
                      })]
                    }), (0, Uk.jsxs)("div", {
                      className: "PetUIFoodSection",
                      children: [(0, Uk.jsx)("div", {
                        className: "PetUIFoodTitle",
                        children: (0, Uk.jsx)(JA, {
                          icon: "Pixelated Heart",
                          displayName: {
                            translationKey: "mobAiPlugin:likedFoodTitle"
                          },
                          description: null,
                          tintColor: oA.c.feedTextColours[oA.c.MobFoodType.Liked],
                          className: "PetUIFoodTitleIcon"
                        })
                      }), (0, Uk.jsx)("div", {
                        className: "PetUIFoodItems",
                        children: null === (ak = fk.current.mobSettings.tameInfo.likedFoods) || void 0 === ak ? void 0 : ak.filter((kk => !fk.current.mobSettings.petInfo.superlikedFoodKnown || kk !== fk.current.mobSettings.petInfo.superlikedFood)).map((kk => (0, Uk.jsx)(xA, {
                          food: kk
                        }, kk)))
                      })]
                    }), (0, Uk.jsxs)("div", {
                      className: "PetUIFoodSection",
                      children: [(0, Uk.jsx)("div", {
                        className: "PetUIFoodTitle",
                        children: (0, Uk.jsx)(JA, {
                          icon: "Pixelated Heart",
                          displayName: {
                            translationKey: "mobAiPlugin:neutralFoodTitle"
                          },
                          description: null,
                          tintColor: oA.c.feedTextColours[oA.c.MobFoodType.Neutral],
                          className: "PetUIFoodTitleIcon"
                        })
                      }), (0, Uk.jsx)("div", {
                        className: "PetUIFoodItems",
                        children: null === (pk = fk.current.mobSettings.tameInfo.neutralFoods) || void 0 === pk ? void 0 : pk.map((kk => (0, Uk.jsx)(xA, {
                          food: kk
                        }, kk)))
                      })]
                    }), (0, Uk.jsxs)("div", {
                      className: "PetUIFoodSection",
                      children: [(0, Uk.jsx)("div", {
                        className: "PetUIFoodTitle",
                        children: (0, Uk.jsx)(JA, {
                          icon: "Pixelated Heart",
                          displayName: {
                            translationKey: "mobAiPlugin:dislikedFoodTitle"
                          },
                          description: null,
                          tintColor: oA.c.feedTextColours[oA.c.MobFoodType.Disliked],
                          className: "PetUIFoodTitleIcon"
                        })
                      }), (0, Uk.jsx)("div", {
                        className: "PetUIFoodItems",
                        children: null === (zk = fk.current.mobSettings.tameInfo.dislikedFoods) || void 0 === zk ? void 0 : zk.map((kk => (0, Uk.jsx)(xA, {
                          food: kk
                        }, kk)))
                      })]
                    })]
                  }), fk.current.mobSettings.tameInfo.levelUpBonuses && (0, Uk.jsx)("div", {
                    className: "PetUIFeedDrops",
                    children: Array.from({
                      length: oA.c.MAX_LEVEL + 1
                    }).map(((kk, Rk) => {
                      const jk = Rk;
                      if (0 === jk) return null;
                      const rk = fk.current.mobSettings.tameInfo.levelUpBonuses[jk],
                        Yk = oA.c.getBonusDisplayInfo(vk, fk.current.mobSettings, fk.current.mobType, rk);
                      return (0, Uk.jsxs)("div", {
                        className: wk()("PetUIFeedDropContainer", {
                          Selected: jk === oA.c.getFriendshipLevelInfo(fk.current.mobSettings.petInfo.friendshipPoints).level
                        }),
                        children: [(0, Uk.jsx)("div", {
                          className: "PetUIFeedDropHearts",
                          children: Array.from({
                            length: jk
                          }).map(((kk, Rk) => (0, Uk.jsx)("div", {
                            className: "PetUIFeedDropHeart",
                            children: (0, Uk.jsx)(Xk.c, {
                              itemName: "Friendship",
                              amount: 1
                            })
                          }, `${jk}-${Rk}`)))
                        }), (0, Uk.jsx)("div", {
                          className: "PetUIFeedDropItems",
                          children: Yk && (0, Uk.jsx)(JA, {
                            icon: Yk.icon,
                            displayName: Yk.displayName,
                            description: Yk.description
                          })
                        })]
                      }, jk)
                    }))
                  })]
                })]
              })]
            })
          })
        })
      })),
      xA = (0, Yk.memo)((function(kk) {
        let {
          food: Rk,
          includeDescription: jk = !1
        } = kk;
        const rk = tA(),
          Yk = rk.getDefaultItemStat(Rk, "displayName"),
          Qk = rk.getDefaultItemStat(Rk, "description");
        return (0, Uk.jsx)(JA, {
          icon: Rk,
          displayName: Yk,
          description: jk ? Qk : null
        })
      })),
      JA = (0, Yk.memo)((function(kk) {
        let {
          icon: Rk,
          displayName: jk,
          description: rk,
          tintColor: Yk,
          className: Qk = "PetUIFoodItem"
        } = kk;
        return (0, Uk.jsx)(Jk.c, {
          delayHide: 0,
          delayShow: 0,
          tooltipInner: (0, Uk.jsxs)("div", {
            className: "PetUIFoodItemTooltip",
            children: [(0, Uk.jsx)("div", {
              className: "PetUIFoodItemName",
              children: (0, Uk.jsx)(yk.e, {
                text: jk
              })
            }), rk && (0, Uk.jsx)("div", {
              className: "PetUIFoodItemDescription",
              children: (0, Uk.jsx)(yk.e, {
                text: rk
              })
            })]
          }),
          children: (0, Uk.jsx)("div", {
            className: Qk,
            children: (0, Uk.jsx)(Xk.c, {
              itemName: Rk,
              amount: 1,
              tintColor: Yk
            })
          })
        })
      }));
    var NA = jk(42377);

    function vA(kk) {
      return "inventory" === kk
    }

    function fA(kk) {
      return () => {
        CR.g.toggleDialog(kk)
      }
    }

    function iA() {
      CR.g.closeDialog()
    }
    const VA = {
        cantCrouchIfNotFullscreen: fA("cantCrouchIfNotFullscreen"),
        makeReport: fA("makeReport"),
        makeDiscordReport: fA("makeDiscordReport"),
        editBook: fA("editBook"),
        editNameTag: fA("editNameTag"),
        inventory: () => {
          if (!Gk.gameBridge.latest("localPlayerAlive")) return void Gk.gameBridge.send("closeChest", null);
          const kk = CR.g.topDialog();
          "inventory" === (null === kk || void 0 === kk ? void 0 : kk.menu) && null === kk.opt || CR.g.toggleDialog("inventory")
        },
        writeOnBoard: fA("writeOnBoard"),
        codeEditor: fA("codeEditor"),
        customLobbyBlockEditor: fA("customLobbyBlockEditor"),
        ironChestPasskeyInput: fA("ironChestPasskeyInput"),
        petUi: fA("petUi")
      },
      sA = (0, Yk.memo)((function() {
        var kk, Rk;
        const jk = (0, CR.q)(),
          rk = null !== (kk = null === jk || void 0 === jk ? void 0 : jk.menu) && void 0 !== kk ? kk : null,
          Qk = null !== (Rk = null === jk || void 0 === jk ? void 0 : jk.opt) && void 0 !== Rk ? Rk : null,
          wk = (0, ek.i)("fullInventory"),
          Tk = (0, Dk.i)();
        return (0, Yk.useEffect)((() => Tk.whenShown((() => CR.g.registerDialogGate((kk => ! function(kk, Rk) {
          return kk && "ironChestPasskeyInput" === Rk
        }(!Gk.gameBridge.latest("localPlayerAlive"), kk)))))), [Tk]), (0, ck.e)("appManagerUpdated|menuStack", (kk => {
          const Rk = (0, ER.x)(kk);
          null !== Rk && (0, kr.w)(kr.f, {
            keepsMovement: vA(Rk.menu)
          })
        })), (0, Yk.useEffect)((() => {
          null === rk && (0, kr.t)(kr.f)
        }), [rk]), (0, ek.d)("localPlayerAliveSet", (kk => {
          kk || function() {
            (0, FR.l)();
            const kk = CR.g.topDialog();
            null !== kk && HR.has(kk.menu) && CR.g.closeDialog()
          }()
        })), (0, Uk.jsxs)(Uk.Fragment, {
          children: [(0, Uk.jsx)(GY.j, {
            show: "clientGame" === rk
          }), (0, Uk.jsx)(DA, {
            show: "cantCrouchIfNotFullscreen" === rk,
            onOpen: VA.cantCrouchIfNotFullscreen,
            onClose: iA
          }), (0, Uk.jsx)(nA, {
            show: "makeReport" === rk,
            onOpen: VA.makeReport,
            onClose: iA
          }), (0, Uk.jsx)(zA, {
            show: "makeDiscordReport" === rk,
            onOpen: VA.makeDiscordReport,
            onClose: iA
          }), (0, Uk.jsx)(Nc, {
            show: "editBook" === rk,
            onOpen: VA.editBook,
            onClose: iA
          }), (0, Uk.jsx)(oc, {
            show: "editNameTag" === rk,
            onOpen: VA.editNameTag,
            onClose: iA
          }), wk && (0, Uk.jsx)(GA, {
            show: "inventory" === rk,
            onOpen: VA.inventory,
            onClose: iA,
            variation: "inventory" === rk ? Qk : null
          }), (0, Uk.jsx)(Cc, {
            show: "inviteLink" === rk,
            onClose: iA,
            option: "inviteLink" === rk ? Qk : null
          }), (0, Uk.jsx)(zT, {
            show: "retentionFeatures" === rk,
            onClose: iA
          }), (0, Uk.jsx)(Zc, {
            show: "writeOnBoard" === rk,
            onOpen: VA.writeOnBoard,
            onClose: iA
          }), (0, Uk.jsx)(NA.CodeEditor, {
            show: "codeEditor" === rk,
            onOpen: VA.codeEditor,
            onClose: iA,
            isLobbyCode: !1
          }), (0, Uk.jsx)(HA, {
            show: "customLobbyBlockEditor" === rk,
            onOpen: VA.customLobbyBlockEditor,
            onClose: iA
          }), (0, Uk.jsx)(Oc, {
            show: "ironChestPasskeyInput" === rk,
            onOpen: VA.ironChestPasskeyInput,
            onClose: iA
          }), (0, Uk.jsx)(XA, {
            togglePointerLock: !0,
            show: "petUi" === rk,
            onOpen: VA.petUi,
            onClose: iA
          })]
        })
      }));
    var uA = jk(38991),
      PA = jk(5699);
    var mA = jk(5912);

    function hA(kk, Rk) {
      (0, Yk.useLayoutEffect)((() => {
        let Rk, jk;
        const rk = requestAnimationFrame((() => {
          jk = setTimeout((() => {
            jk = void 0;
            const rk = kk();
            Rk = "function" === typeof rk ? rk : void 0
          }), 0)
        }));
        return () => {
          var kk;
          cancelAnimationFrame(rk), clearTimeout(jk), null === (kk = Rk) || void 0 === kk || kk()
        }
      }), Rk)
    }

    function gA(kk, Rk) {
      const jk = Math.max(1, Math.round(kk));
      return {
        width: Math.max(1, Math.round(jk * Rk)),
        height: jk,
        fontSizePx: jk
      }
    }
    const eA = [5, 5, 5],
      WA = [7, 4, 4, 4];

    function OA(kk) {
      return kk.reduce(((kk, Rk) => kk + Rk), 0)
    }

    function MA(kk, Rk, jk, rk) {
      const Yk = kk.getContext("2d");
      if (!Yk) return null;
      const Qk = Rk.color,
        wk = Rk.fontWeight,
        Tk = Rk.fontFamily;
      let ck = gA(parseFloat(Rk.fontSize) * (window.devicePixelRatio || 1), jk);
      const yk = () => {
        kk.width = ck.width, kk.height = ck.height, Yk.fillStyle = Qk, Yk.textAlign = "center", Yk.textBaseline = "middle", Yk.font = `${wk} ${ck.fontSizePx}px ${Tk}`
      };
      yk();
      const Uk = function(kk, Rk) {
        if ("undefined" === typeof ResizeObserver) return () => {};
        const jk = new ResizeObserver((kk => {
            var jk, rk;
            const Yk = kk[kk.length - 1],
              Qk = null === (jk = Yk.devicePixelContentBoxSize) || void 0 === jk || null === (rk = jk[0]) || void 0 === rk ? void 0 : rk.blockSize,
              wk = null !== Qk && void 0 !== Qk ? Qk : Yk.contentRect.height * (window.devicePixelRatio || 1);
            wk > 0 && Rk(wk)
          })),
          rk = () => {
            try {
              jk.observe(kk, {
                box: "device-pixel-content-box"
              })
            } catch {
              jk.observe(kk)
            }
          };
        rk();
        let Yk = null;
        const Qk = () => {
            wk(), jk.unobserve(kk), rk()
          },
          wk = () => {
            var kk, Rk;
            null === (kk = Yk) || void 0 === kk || kk.removeEventListener("change", Qk), Yk = "function" === typeof window.matchMedia ? window.matchMedia(`(resolution: ${window.devicePixelRatio||1}dppx)`) : null, null === (Rk = Yk) || void 0 === Rk || Rk.addEventListener("change", Qk)
          };
        return wk(), () => {
          var kk;
          jk.disconnect(), null === (kk = Yk) || void 0 === kk || kk.removeEventListener("change", Qk)
        }
      }(kk, (kk => {
        const Rk = gA(kk, jk);
        Rk.width === ck.width && Rk.height === ck.height && Rk.fontSizePx === ck.fontSizePx || (ck = Rk, yk(), rk())
      }));
      return {
        ctx: Yk,
        reset: yk,
        fontSizePx: () => ck.fontSizePx,
        stop: Uk
      }
    }

    function kC(kk) {
      var Rk;
      null === (Rk = kk.current) || void 0 === Rk || Rk.call(kk), kk.current = null
    }
    const RC = (0, Yk.memo)((function(kk) {
      let {
        show: Rk,
        asText: jk
      } = kk;
      const rk = (0, Yk.useRef)(null),
        Qk = (0, Yk.useRef)(null),
        wk = (0, Yk.useRef)(null),
        Tk = (0, Yk.useRef)(null),
        ck = (0, Yk.useRef)(null);
      (0, Yk.useEffect)((() => () => {
        kC(ck)
      }), []);
      const yk = (0, Dk.i)();
      return (0, Yk.useEffect)((() => yk.whenShown((() => {
        let kk = 0,
          Rk = 0,
          jk = performance.now(),
          rk = 0;
        const Yk = (0, nw.$)((() => {
          var Yk, Qk, ck;
          kk++, Rk++;
          const yk = performance.now();
          if (yk - jk < 1e3) return;
          const Uk = Math.round(kk / (yk - jk) * 1e3);
          if (wk.current = Uk, null === (Yk = Tk.current) || void 0 === Yk || Yk.call(Tk, Uk), kk = 0, jk = yk, Uk >= 55) return void(rk = 0);
          if (rk += 1, rk < 15) return;
          const Ak = null !== (Qk = Sk.k.getItem("decreaseLoadDistPromptDeniedCount")) && void 0 !== Qk ? Qk : 0,
            [Ck, Lk] = pY.c.get("minChunkAddDist");
          if (function(kk, Rk) {
              const jk = Gk.gameBridge.lookup("oq", null);
              return null !== jk && (jk.horizontal > kk || jk.vertical > Rk)
            }(Ck, Lk) && (null !== (ck = Sk.k.getItem("lastDecreaseLoadDistPromptTime")) && void 0 !== ck ? ck : 0) + 432e5 < Date.now() && Ak < 3) {
            Sk.k.setItem("lastDecreaseLoadDistPromptTime", Date.now());
            Zr.NotificationProvider.showPromptPopup({
              title: "Lag (low FPS) caused by high chunk load distance. Decrease it?",
              confirmText: "general:yes",
              cancelText: "general:no",
              unlockPointerKey: "chunkLoadDistanceLagPopup"
            }).getResult().then((kk => {
              "notificationTornDown" !== kk && (kk ? (Gk.gameBridge.send("setChunkAddDistance", {
                horizontal: Ck,
                vertical: Lk
              }), Sk.k.setItem("chunkHorizAddDist", Ck), Sk.k.setItem("chunkVertAddDist", Lk), Ek.l.EA("updatedChunkLoadDist"), Sk.k.setItem("decreaseLoadDistPromptDeniedCount", 0)) : Sk.k.setItem("decreaseLoadDistPromptDeniedCount", Ak + 1))
            }))
          }
        }));
        let Qk = performance.now();
        Rk = 0;
        let ck = null,
          yk = !document.hidden,
          Uk = !1;

        function Ak() {
          const kk = performance.now() - Qk,
            jk = 1e3 * Rk / kk;
          yk && !Uk && (null === ck && (ck = jk), PA.e.setFps(jk, ck)), Rk = 0, Qk = performance.now()
        }
        let Ck = setInterval(Ak, mA.c);

        function Lk() {
          Rk = 0, Qk = performance.now(), clearInterval(Ck), Ck = setInterval(Ak, mA.c)
        }

        function Dk() {
          const kk = yk;
          yk = !document.hidden, !kk && yk && Lk()
        }
        document.addEventListener("visibilitychange", Dk);
        const bk = (0, Ek.p)(aY.E, (kk => {
          const Rk = Uk;
          Uk = (0, aY.J)(kk), Rk && !Uk && Lk()
        }));
        return () => {
          Yk(), document.removeEventListener("visibilitychange", Dk), bk(), clearInterval(Ck)
        }
      }))), [yk]), hA((() => {
        if (jk) {
          kC(ck);
          const kk = document.createTextNode("");
          Qk.current.appendChild(kk);
          const Rk = function(kk) {
            return Rk => {
              const jk = Rk.toString();
              kk.data !== jk && (kk.data = jk)
            }
          }(kk);
          return Tk.current = Rk, null !== wk.current && Rk(wk.current), () => {
            kk.remove(), Tk.current = null
          }
        }
        if (!Rk || Tk.current) return;
        const kk = rk.current,
          Yk = window.getComputedStyle(kk.parentElement),
          yk = MA(kk, Yk, 3, (() => {
            var kk;
            null !== wk.current && (null === (kk = Tk.current) || void 0 === kk || kk.call(Tk, wk.current))
          }));
        if (!yk) return;
        kC(ck), ck.current = yk.stop;
        const {
          ctx: Uk,
          reset: Ak
        } = yk, Ck = Rk => {
          Ak(), Uk.fillText(Rk.toString(), kk.width / 2, kk.height / 2)
        };
        Tk.current = Ck, null !== wk.current && Ck(wk.current)
      }), [Rk, jk]), (0, Uk.jsxs)("div", {
        className: "FpsWrapperDiv",
        style: {
          display: Rk ? "flex" : "none"
        },
        children: [(0, Uk.jsx)("div", {
          className: "FpsLabel",
          children: "FPS"
        }), jk && (0, Uk.jsx)("span", {
          className: "FpsText",
          ref: Qk
        }), !jk && (0, Uk.jsx)("canvas", {
          className: "FpsCanvas",
          ref: rk,
          width: 48,
          height: 16
        })]
      })
    }));

    function jC(kk) {
      return Math.sign(kk) * Math.round(100 * Math.abs(kk))
    }

    function rC(kk) {
      let {
        getCoordinates: Rk,
        showChunkCoords: jk,
        columns: rk
      } = kk;
      const Qk = (0, Yk.useRef)(null);
      return hA((() => {
        const kk = Qk.current,
          Yk = window.getComputedStyle(kk.parentElement);
        let wk = !0,
          Tk = null;
        const ck = MA(kk, Yk, OA(rk), (() => {
          var kk;
          wk = !0, null === (kk = Tk) || void 0 === kk || kk()
        }));
        if (!ck) return;
        const {
          ctx: yk,
          reset: Uk
        } = ck;
        let Ak = 0,
          Ck = 0,
          Ek = 0,
          Lk = 0,
          Dk = 0,
          bk = 0;
        const Bk = () => {
          wk = !0
        };
        document.fonts.load(yk.font).then(Bk, Bk);
        const Ik = () => {
          Uk(), Bk()
        };
        kk.addEventListener("contextrestored", Ik);
        let dk = performance.now();
        const lk = () => {
          var Yk, Qk, Tk, Ik, lk, Sk;
          const qk = performance.now();
          qk - dk >= 1e3 && (dk = qk, Uk(), Bk());
          const [nk, Kk, ak] = Rk(), pk = jC(nk), zk = jC(Kk), Fk = jC(ak);
          let Hk = null;
          if (jk) {
            const kk = Gk.gameBridge.lookup("localPos", null);
            Hk = (0, GR.S)(kk[0], kk[1], kk[2])
          }
          const Zk = null !== (Yk = null === (Qk = Hk) || void 0 === Qk ? void 0 : Qk[0]) && void 0 !== Yk ? Yk : 0,
            tk = null !== (Tk = null === (Ik = Hk) || void 0 === Ik ? void 0 : Ik[1]) && void 0 !== Tk ? Tk : 0,
            Xk = null !== (lk = null === (Sk = Hk) || void 0 === Sk ? void 0 : Sk[2]) && void 0 !== lk ? lk : 0;
          if (!wk && pk === Ak && zk === Ck && Fk === Ek && Zk === Lk && tk === Dk && Xk === bk) return;
          wk = !1, Ak = pk, Ck = zk, Ek = Fk, Lk = Zk, Dk = tk, bk = Xk;
          const xk = [(pk / 100).toFixed(2), (zk / 100).toFixed(2), (Fk / 100).toFixed(2)];
          Hk && xk.unshift(`${Zk} ${tk} ${Xk}`), yk.clearRect(0, 0, kk.width, kk.height);
          const Jk = kk.height / 2;
          let Nk = 0;
          const vk = ck.fontSizePx();
          for (let kk = 0; kk < xk.length; kk++) {
            const Rk = vk * rk[kk];
            yk.fillText(xk[kk], Nk + Rk / 2, Jk, Rk), Nk += Rk
          }
        };
        Tk = lk;
        const Sk = (0, nw.fb)(lk);
        return () => {
          Sk(), ck.stop(), kk.removeEventListener("contextrestored", Ik)
        }
      }), [Rk, jk, rk]), (0, Uk.jsx)("div", {
        className: "CoordinateUI",
        children: (0, Uk.jsx)("canvas", {
          ref: Qk,
          className: "CoordinateCanvas",
          width: 16 * OA(rk),
          height: 16
        })
      })
    }
    const YC = (0, Yk.memo)((function() {
        const kk = (0, Yk.useCallback)((() => {
          const kk = Gk.gameBridge.lookup("localPos", null);
          return [kk[0], kk[1], kk[2]]
        }), []);
        return (0, Uk.jsx)(rC, {
          getCoordinates: kk,
          showChunkCoords: !1,
          columns: eA
        })
      })),
      QC = (0, Yk.memo)((function() {
        const kk = (0, Yk.useCallback)((() => {
          const kk = Gk.gameBridge.lookup("localPos", null),
            Rk = Wc.e.zA;
          let jk = kk[0] % Rk,
            rk = kk[1] % Rk,
            Yk = kk[2] % Rk;
          return jk < 0 && (jk += Rk), rk < 0 && (rk += Rk), Yk < 0 && (Yk += Rk), [jk, rk, Yk]
        }), []);
        return (0, Uk.jsx)(rC, {
          getCoordinates: kk,
          showChunkCoords: !0,
          columns: WA
        })
      }));
    var wC = jk(2840),
      TC = jk(1973);
    const cC = (0, Yk.memo)((function() {
      const kk = (0, lk.g)("maxAuraLevel");
      return 0 === kk ? null : (0, Uk.jsx)(yC, {
        maxLevel: kk
      })
    }));

    function yC(kk) {
      let {
        maxLevel: Rk
      } = kk;
      const jk = (0, lk.g)("auraPerLevel"),
        rk = (0, Yk.useRef)(jk);
      rk.current = jk;
      const [Qk, wk] = (0, Yk.useState)((() => {
        var kk;
        return null !== (kk = Gk.gameBridge.latest("aura")) && void 0 !== kk ? kk : void 0
      })), [Tk, ck] = (0, Yk.useState)((() => jy(Qk, jk, Rk))), [yk, Ak] = (0, Yk.useReducer)((kk => kk + 1), 0), Ck = (0, Yk.useRef)(null), Ek = (0, Yk.useRef)([]), Lk = (0, Yk.useRef)({
        width: 0,
        level: 0
      }), Dk = (0, Yk.useRef)(null), bk = (0, Yk.useRef)(null), Bk = (0, Yk.useRef)(!1);

      function Ik() {
        clearTimeout(bk.current), clearTimeout(Dk.current), bk.current = null, Dk.current = null, Ek.current = [], Lk.current = {
          width: 0,
          level: 0
        }, Bk.current = !0, wk(void 0), ck(0)
      }

      function dk(kk) {
        bk.current && clearTimeout(bk.current), bk.current = setTimeout((() => {
          const jk = Bk.current ? void 0 : Qk;
          Bk.current = !1;
          const Yk = rk.current,
            Tk = Ry(kk, Yk);
          if (null === Tk) return bk.current = null, void wk(kk);
          const ck = Math.floor(jk / Yk),
            yk = jy(kk, Yk, Rk);
          kk > jk && sc.soundManager.play("exp_collect", .1).rate(1.6 + .5 * Math.random()), Tk > ck ? (Tk % 5 === 0 && sc.soundManager.play("exp_levelup", .45).rate(.95 + .1 * Math.random()), Ak(), Ek.current.push({
            width: 100,
            level: ck
          })) : Tk < ck && Ek.current.push({
            width: 0,
            level: ck
          }), kk === jk && Tk === ck || Ek.current.push({
            width: yk,
            level: Tk
          }), wk(kk), qk()
        }), 50)
      }(0, Yk.useEffect)((() => () => {
        nk(), clearTimeout(bk.current), bk.current = null
      }), []), (0, ek.d)("aura", (kk => {
        null !== kk ? dk(kk) : Ik()
      }));
      const Sk = (0, Yk.useRef)(dk);

      function qk() {
        if (null !== Dk.current) return;
        if (0 === Ek.current.length) return;
        const {
          width: kk,
          level: Rk
        } = Ek.current.shift();
        let jk;
        if (Rk !== Lk.current.level && Rk > Lk.current.level !== kk > Lk.current.width) {
          const rk = Rk > Lk.current.level;
          jk = rk ? kk : 100 - kk, Ck.current.style.transition = "none", Ck.current.style.width = rk ? "0%" : "100%", Ck.current.offsetWidth
        } else jk = Math.abs(kk - Lk.current.width);
        const rk = 100 * jk / 20;
        Ck.current.style.transition = `width ${rk}ms linear`, ck(kk), Lk.current = {
          width: kk,
          level: Rk
        }, Ek.current.length > 0 && (Dk.current = setTimeout((() => {
          Dk.current = null, qk()
        }), rk))
      }

      function nk() {
        clearTimeout(Dk.current), Dk.current = null, Ek.current = []
      }
      Sk.current = dk, (0, Yk.useEffect)((() => (0, HQ.m)((() => {
        Ik();
        const kk = Gk.gameBridge.latest("aura");
        null !== kk && Sk.current(kk)
      }))), []);
      const Kk = Ry(Qk, jk),
        ak = null !== Kk;
      return (0, Yk.useLayoutEffect)((() => {
        if (nk(), !ak) return;
        const kk = jy(Qk, jk, Rk);
        Lk.current = {
          width: kk,
          level: Kk
        }, ck(kk)
      }), [ak]), (0, pk.f)(), ak ? (0, Uk.jsxs)("div", {
        className: "AuraBarWrapper",
        children: [(0, Uk.jsxs)("div", {
          className: "AuraBarLabel SmallTextBold",
          children: [(0, Uk.jsx)(TC.b, {
            showSignal: yk,
            particleElement: (0, Uk.jsx)("img", {
              src: (0, Kc.g)("glint"),
              alt: ""
            })
          }), (0, Uk.jsx)("img", {
            className: "AuraBarLabelImage",
            src: (0, Kc.g)("glint"),
            alt: "aura"
          }), (0, Uk.jsx)("div", {
            className: "AuraBarLabelText",
            children: Kk
          })]
        }), (0, Uk.jsx)(lY.b, {
          level: 2,
          surface: "page",
          className: "AuraBar",
          children: (0, Uk.jsx)("div", {
            ref: Ck,
            className: "AuraBarBackground",
            style: {
              width: `${Tk}%`
            }
          })
        })]
      }) : null
    }
    var UC = jk(5327);

    function AC(kk) {
      kk.timed && (kk.endedAnimation = kk.timed.animation, kk.timed = null)
    }
    const CC = (0, Yk.memo)((function() {
      const kk = (0, Yk.useRef)(null),
        Rk = (0, Yk.useRef)(null),
        jk = (0, Yk.useRef)({
          timed: null,
          endedAnimation: null
        });
      return (0, ck.e)("middleScreenBarInitiate", (kk => {
        var rk;
        let {
          duration: Yk,
          jR: Qk,
          horizBarRemOffset: wk
        } = kk;
        const Tk = jk.current;
        AC(Tk);
        const ck = Rk.current;
        if (!(Yk >= 0) || !ck) return;
        null === (rk = Tk.endedAnimation) || void 0 === rk || rk.cancel(), Tk.endedAnimation = null;
        const yk = ck.animate([{
          transform: "scaleX(0)"
        }, {
          transform: "scaleX(1)"
        }], {
          duration: Yk,
          fill: "forwards"
        });
        Tk.timed = {
          jR: Qk,
          horizBarRemOffset: wk,
          animation: yk
        }
      })), (0, ck.e)("middleScreenBarRemove", (() => {
        AC(jk.current)
      })), (0, Yk.useEffect)((() => {
        const rk = jk.current;
        let Yk = Number.NaN,
          Qk = Number.NaN,
          wk = Number.NaN;
        return (0, nw.X)((() => {
          var jk, Tk, ck, yk;
          const Uk = kk.current,
            Ak = Rk.current;
          if (!Uk || !Ak) return;
          null !== (jk = rk.timed) && void 0 !== jk && jk.jR && "finished" === rk.timed.animation.playState && AC(rk), null === (Tk = rk.endedAnimation) || void 0 === Tk || Tk.cancel(), rk.endedAnimation = null;
          let Ck = rk.timed ? 1 : 0;
          if (!rk.timed) {
            const kk = Gk.gameBridge.lookup("momentumFrac", null);
            Ck = kk > 0 ? 1 : 0, kk !== wk && (wk = kk, Ak.style.transform = `scaleX(${kk})`)
          }
          const Ek = null !== (ck = null === (yk = rk.timed) || void 0 === yk ? void 0 : yk.horizBarRemOffset) && void 0 !== ck ? ck : 0;
          Ek === Yk && Ck === Qk || (Yk = Ek, Qk = Ck, Uk.style.transform = `translateX(calc(-50% + ${Ek}rem)) scaleX(${Ck})`)
        }))
      }), []), (0, Uk.jsx)("div", {
        className: "MiddleScreenBar",
        ref: kk,
        children: (0, Uk.jsx)("div", {
          className: "MiddleScreenBarFill",
          ref: Rk
        })
      })
    }));
    var EC = jk(7351),
      GC = jk(5660);

    function LC() {
      const {
        t: kk
      } = (0, qk.D)(), Rk = (0, ck.h)("serverUpdating", null), jk = (0, GC.c)(250, null !== Rk);
      return null === Rk || jk - Rk > 3e4 ? null : (0, Uk.jsxs)("div", {
        className: "UpdateCountdownBanner",
        children: [(0, Uk.jsx)("div", {
          className: "UpdateCountdownBannerTitle",
          children: kk("updateWaiting:updatingIn", {
            countdown: (0, EC.i)(Rk - jk)
          })
        }), (0, Uk.jsx)("div", {
          children: kk("updateWaiting:bringYouBack")
        })]
      })
    }
    var DC = jk(42535),
      bC = jk(2596),
      BC = jk(2575);
    const IC = [{
        translationKey: "general:interact"
      }],
      dC = (0, Yk.memo)((function() {
        var kk;
        const Rk = (0, lk.g)("crosshairText"),
          {
            interactPrompt: jk,
            blockText: rk,
            neededTool: Qk
          } = (0, ek.i)("crosshairTarget"),
          {
            isTouchScreen: wk
          } = (0, dk.p)(["isTouchScreen"]),
          Tk = (0, Mk.z)(),
          Ak = (0, bC.e)("alt-fire");
        (0, Yk.useEffect)((() => {
          Gk.gameBridge.send("setCrosshairInteractPrompt", !wk || Tk ? "key" : "touch")
        }), [wk, Tk]);
        const [Ck, Ek] = (0, Yk.useReducer)((kk => kk + 1), 0);
        (0, ck.e)("customBindingsChanged", Ek);
        const Lk = null !== jk && (Tk && null !== Ak || !wk && null !== (0, nc.o)("alt-fire"));
        let Dk = null;
        null !== rk ? Dk = rk : null !== Rk && "" !== Rk ? Dk = Rk : null !== Qk && (Dk = [{
          icon: Qk,
          style: {
            opacity: .8
          }
        }, {
          str: " needed",
          style: {
            opacity: .8
          }
        }]);
        const bk = (0, Yk.useRef)(null),
          Bk = JSON.stringify(Lk ? null !== (kk = jk.label) && void 0 !== kk ? kk : IC : Dk);
        var Ik;
        return (0, YY.e)(Lk || !!Dk, bk, Bk), Lk ? (0, Uk.jsxs)("div", {
          ref: bk,
          className: "CrosshairText SmallTextBold InteractPrompt",
          children: [(0, Uk.jsx)(BC.e, {
            noaAction: "alt-fire"
          }), (0, Uk.jsx)(yk.e, {
            text: null !== (Ik = jk.label) && void 0 !== Ik ? Ik : IC
          })]
        }) : Dk ? (0, Uk.jsx)("div", {
          ref: bk,
          className: "CrosshairText SmallTextBold",
          children: (0, Uk.jsx)(yk.e, {
            text: Dk
          })
        }) : null
      }));
    var lC = jk(5331);
    const SC = (0, Yk.memo)((function() {
      var kk;
      const {
        interactPrompt: Rk
      } = (0, ek.i)("crosshairTarget"), {
        menuStack: jk
      } = (0, dk.p)(["menuStack"]), rk = (0, ck.h)("aimingOverlay", "none"), Yk = (0, ZR.k)(), Qk = (0, lC.e)();
      return null === Rk || jk.length > 0 || "sniper" === rk || Yk || Qk ? null : (0, Uk.jsx)(qC, {
        label: null !== (kk = Rk.label) && void 0 !== kk ? kk : IC
      })
    }));

    function qC(kk) {
      let {
        label: Rk
      } = kk;
      const jk = (0, Br.q)(Jj.b.Interact, !1);
      return (0, Yk.useEffect)((() => (Ek.l.EA(BR.y), () => {
        Ek.l.EA(BR.y)
      })), []), (0, Uk.jsx)("div", {
        ref: jk,
        className: "TouchInteractHit",
        children: (0, Uk.jsxs)("div", {
          className: "TouchInteractKey",
          children: [(0, Uk.jsx)("span", {
            className: "TouchInteractIcon",
            children: (0, Uk.jsx)(Nk.e, {
              name: "hand-back-point-up"
            })
          }), (0, Uk.jsx)(yk.e, {
            text: Rk
          })]
        })
      })
    }
    var nC = jk(38993),
      KC = jk(2385),
      aC = jk(39006);
    const pC = "ScreenshotMode";
    let zC = [];
    const FC = new Set;

    function HC(kk) {
      zC = kk;
      for (const Rk of FC) Rk(kk)
    }
    const ZC = (0, Yk.memo)((function() {
      const {
        screenshotMode: kk,
        isTouchScreen: Rk,
        menuStack: jk
      } = (0, dk.p)(["screenshotMode", "isTouchScreen", "menuStack"]), rk = jk.length > 0, Qk = (0, ek.i)("localPlayerAlive");
      return (0, Yk.useEffect)((() => {
        !kk || !rk && Rk && Qk || (0, nC.g)()
      }), [kk, rk, Rk, Qk]), (0, Yk.useEffect)((() => nC.g), []), (0, Yk.useEffect)((() => {
        if (kk) return document.documentElement.classList.add(pC), (0, Nj.e)(Xj.w.ScreenshotMode, Xj.w.ScreenshotMode, "screenshotMode"), () => {
          document.documentElement.classList.remove(pC), (0, Nj.e)(Xj.w.ScreenshotMode, 0, "screenshotMode")
        }
      }), [kk]), kk ? (0, Ow.createPortal)((0, Uk.jsx)(oC, {}), document.body) : null
    }));

    function oC() {
      const {
        t: kk
      } = (0, qk.D)(), [Rk, jk] = (0, Yk.useState)(!1), [rk, Qk] = (0, Yk.useState)(0), [wk, Tk] = (0, Yk.useState)(null), ck = function() {
        const [kk, Rk] = (0, Yk.useState)(zC);
        return (0, Yk.useEffect)((() => (FC.add(Rk), Rk(zC), () => {
          FC.delete(Rk)
        })), []), kk
      }(), yk = (0, Yk.useRef)(), Ak = (0, Yk.useRef)(!1);
      (0, Yk.useEffect)((() => () => {
        clearTimeout(yk.current)
      }), []);
      const Ck = kk => {
          clearTimeout(yk.current), Tk(kk), kk && (yk.current = setTimeout((() => {
            Tk(null)
          }), 2e3))
        },
        Ek = (Rk, jk) => {
          switch (Rk) {
            case "saved":
              Ck(kk("screenshotMode:saved"));
              break;
            case "denied":
              Ck(kk("screenshotMode:denied"));
              break;
            case "needsTap":
              zC.length >= 8 ? (console.error("Screenshot mode: 8 photos already wait on Save photo"), Ck(kk("screenshotMode:saveWaitingFirst"))) : HC([...zC, jk])
          }
        },
        Gk = Rk => {
          console.error("Screenshot mode: the photo wasn't saved", Rk), Ck(kk(Rk instanceof nC.d ? "screenshotMode:blank" : "screenshotMode:failed"))
        };
      return (0, Uk.jsxs)("div", {
        className: "ScreenshotModeOverlay",
        children: [(0, Uk.jsx)("div", {
          className: "ScreenshotModeViewfinder",
          "aria-hidden": !0
        }), (0, Uk.jsx)("div", {
          className: "ScreenshotModeCentre",
          "aria-hidden": !0
        }), rk > 0 && (0, Uk.jsx)("div", {
          className: "ScreenshotModeFlash"
        }, rk), (0, Uk.jsx)(lY.b, {
          level: 2,
          as: "button",
          type: "button",
          className: "ScreenshotModeButton ScreenshotModeBack",
          "aria-label": kk("screenshotMode:back"),
          onClick: nC.g,
          children: (0, Uk.jsx)(Nk.e, {
            name: "arrow-left"
          })
        }), (0, Uk.jsx)("button", {
          type: "button",
          className: "ScreenshotModeButton ScreenshotModeShutter",
          "aria-label": kk("screenshotMode:takePhoto"),
          "aria-busy": Rk,
          onClick: () => {
            (async () => {
              if (!Rk) {
                jk(!0), Ck(null);
                try {
                  const kk = await (0, nC.h)();
                  Qk((kk => kk + 1)), Ek(await (0, aC.h)(kk), kk)
                } catch (kk) {
                  Gk(kk)
                } finally {
                  jk(!1)
                }
              }
            })()
          },
          children: (0, Uk.jsx)(Nk.e, {
            name: "camera-alt"
          })
        }), null !== wk ? (0, Uk.jsx)(lY.b, {
          level: 2,
          surface: "hud",
          className: "ScreenshotModeNote",
          role: "status",
          children: wk
        }) : ck.length > 0 && (0, Uk.jsxs)(lY.b, {
          level: 2,
          surface: "hud",
          as: "button",
          type: "button",
          className: "ScreenshotModeNote ScreenshotModeSaveNote",
          onClick: () => {
            if (Ak.current) return;
            Ak.current = !0;
            const [kk] = zC;
            HC(zC.slice(1));
            const Rk = Rk => {
              console.warn("Screenshot mode: downloading a photo the share sheet didn't take", Rk), (0, KC.c)(kk, kk.name), Ek("saved", kk)
            };
            (0, aC.i)(kk).then((jk => {
              "needsTap" === jk ? Rk(jk) : Ek(jk, kk)
            }), Rk).catch(Gk).finally((() => {
              Ak.current = !1
            }))
          },
          children: [(0, Uk.jsx)(Nk.e, {
            name: "image"
          }), kk("screenshotMode:savePhoto"), ck.length > 1 && ` (${ck.length})`]
        })]
      })
    }
    var tC = jk(7774),
      XC = jk(7847);
    const xC = (0, Yk.forwardRef)((function(kk, Rk) {
        let {
          text: jk,
          className: rk,
          children: Yk
        } = kk;
        return jk.hasText ? (0, Uk.jsx)("div", {
          ref: Rk,
          className: wk()("HudTextPanel", rk, {
            NoBackground: !jk.showBackground
          }),
          children: null !== Yk && void 0 !== Yk ? Yk : (0, Uk.jsx)(yk.e, {
            text: jk.content
          })
        }) : null
      })),
      JC = (0, Yk.memo)((function() {
        const kk = (0, lk.l)("middleTextTop"),
          [Rk, jk] = (0, Yk.useState)(null),
          rk = (0, vQ.x)(Rk);
        return kk.hasText ? (0, Uk.jsx)("div", {
          className: wk()("MiddleTextTopContainer", {
            MiddleTextTopBelow: rk
          }),
          children: (0, Uk.jsx)(xC, {
            ref: jk,
            className: "MiddleTextTop",
            text: kk
          })
        }) : null
      })),
      NC = (0, Yk.memo)((function() {
        const kk = (0, lk.c)();
        return (0, Uk.jsx)(Uk.Fragment, {
          children: kk.map(((kk, Rk) => (0, Uk.jsx)(xC, {
            className: "HeaderChip",
            text: kk
          }, Rk)))
        })
      }));
    var vC = jk(782),
      fC = jk(7067);
    const iC = (0, Yk.memo)((function() {
      const {
        t: kk
      } = (0, qk.D)(), [Rk, jk] = (0, Yk.useState)(!1), rk = (0, Yk.useRef)(!1), Qk = function(kk) {
        let {
          gameNameWithVariation: Rk,
          lobbyName: jk
        } = kk;
        if ((0, vC.j)(Rk)) return "customGame";
        if ((0, OT.y)(jk)) return "lobby";
        return null
      }((0, ek.i)("connectedGame"));
      if (!Qk || Rk) return null;
      const wk = fC.d[Qk];
      return (0, Uk.jsx)(Jk.c, {
        tooltipInner: (0, Uk.jsx)("div", {
          children: kk(wk.reportButtonTooltip)
        }),
        children: (0, Uk.jsx)("div", {
          children: (0, Uk.jsx)(qY.X, {
            onClick: () => {
              rk.current || (rk.current = !0, (0, fC.h)(wk).then((kk => {
                null !== kk && void 0 !== kk && kk.selectedPolicyId && (Gk.gameBridge.send("reportLobbyOrGame", {
                  target: Qk,
                  policy: kk.selectedPolicyId,
                  details: kk.jw
                }), jk(!0))
              })).finally((() => {
                rk.current = !1
              })))
            }
          })
        })
      })
    }));
    var VC = jk(12669),
      sC = jk(42549),
      uC = jk(39299),
      PC = jk(42556),
      mC = jk(39074),
      hC = jk(3992),
      gC = jk(3417),
      eC = jk(3457),
      WC = jk.n(eC);
    const OC = new Set(["nameTagInfo", "multilineTextBox", "animationScript", "content", "skyBox", "opts", "fromBlockData", "toBlockData", "sharedBlockData"]),
      MC = "EV_boolean",
      kE = "EV_double",
      RE = "EV_string",
      jE = "EV_doubleArr",
      rE = "EV_armour",
      YE = "EV_other",
      QE = "EV_cosmetics",
      wE = "OEV_boolean",
      TE = "OEV_int",
      cE = "OEV_double",
      yE = "OEV_string",
      UE = "OEV_stringArr",
      AE = "OEV_meshScaling",
      CE = "IV_int",
      EE = "IV_string",
      GE = "IV_doubleArr",
      LE = "IV_double",
      DE = "HV_int",
      bE = "HV_slots",
      BE = "EnvV_string",
      IE = "EnvV_double",
      dE = "EnvV_doubleArr",
      lE = "EnvV_boolean",
      SE = {
        type: RE,
        name: RE,
        position: jE,
        rotation: jE,
        scale: kE,
        speed: kE,
        jumping: MC,
        crouching: MC,
        cameraPitch: kE,
        armSwinging: MC,
        heldItemName: RE,
        heldItemEnchantmentTier: RE,
        pose: RE,
        followingEId: RE,
        ridingVehicleEId: RE,
        leaderboardTop: RE,
        meshKind: RE,
        meshOpts: RE,
        followingOffset: jE,
        shouldMatchFollowingEntityRotation: MC,
        meshOffset: jE,
        baseRenderHeading: kE,
        armour: rE,
        LC: YE,
        playerCustomisations: QE,
        variation: RE,
        metaInfo: RE,
        soundName: RE,
        volume: kE,
        refDistance: kE,
        maxHearDist: kE,
        rate: kE,
        aiState: RE,
        meshAttachments: RE,
        meshParticleSystems: RE
      },
      qE = {
        opacity: cE,
        zIndex: TE,
        overlayColour: yE,
        canSee: wE,
        meshScaling: AE,
        nameTagInfo: yE,
        multilineTextBox: yE,
        hasPriorityNametag: wE,
        ranks: UE,
        nameColour: yE,
        _isAlive: wE,
        _invisibleEffect: wE,
        _invincible: wE,
        killfeedColour: yE,
        hideNameSeed: TE,
        _glowingEffect: wE,
        lockHeadToBody: wE
      },
      nE = {
        itemName: EE,
        amount: CE,
        position: GE,
        size: LE,
        attributes: EE
      },
      KE = {
        skyBox: BE,
        fogColourOverride: BE,
        fogChunkDistanceOverride: IE,
        cameraTint: dE,
        fogOnSkybox: lE,
        fogBlockDistanceOverride: IE
      },
      aE = {
        type: "array",
        items: "double"
      },
      pE = {
        type: "array",
        items: "int"
      },
      zE = {
        type: "map",
        values: {
          type: "record",
          name: "RecordedArmourPiece",
          fields: [{
            name: "itemName",
            type: "string"
          }, {
            name: "enchantmentTier",
            type: ["null", "string"],
            default: null
          }]
        }
      },
      FE = {
        type: "map",
        values: aE
      };

    function HE(kk, Rk) {
      return {
        type: "record",
        name: kk,
        fields: [{
          name: "x",
          type: Rk
        }]
      }
    }
    const ZE = {
        type: "array",
        items: {
          type: "record",
          name: "OtherEntityDeltaEntry",
          fields: [{
            name: "i",
            type: "int"
          }, {
            name: "v",
            type: ["null", HE(wE, "boolean"), HE(TE, "int"), HE(cE, "double"), HE(yE, "string"), HE(UE, {
              type: "array",
              items: "string"
            }), HE(AE, FE)]
          }]
        }
      },
      oE = {
        type: "array",
        items: {
          type: "record",
          name: "EntityDeltaEntry",
          fields: [{
            name: "i",
            type: "int"
          }, {
            name: "v",
            type: ["null", HE(MC, "boolean"), HE(kE, "double"), HE(RE, "string"), HE(jE, aE), HE(rE, zE), HE(YE, ZE), HE(QE, {
              type: "map",
              values: "string"
            })]
          }]
        }
      },
      tE = {
        type: "array",
        items: {
          type: "record",
          name: "ItemDeltaEntry",
          fields: [{
            name: "i",
            type: "int"
          }, {
            name: "v",
            type: ["null", HE(CE, "int"), HE(EE, "string"), HE(LE, "double"), HE(GE, aE)]
          }]
        }
      },
      XE = {
        type: "map",
        values: ["null", {
          type: "record",
          name: "RecordedHotbarSlot",
          fields: [{
            name: "name",
            type: "string"
          }, {
            name: "amount",
            type: ["null", "int"],
            default: null
          }, {
            name: "attributes",
            type: "string"
          }]
        }]
      },
      xE = {
        type: "record",
        name: "HotbarDeltaEntry",
        fields: [{
          name: "i",
          type: "int"
        }, {
          name: "v",
          type: ["null", HE(DE, "int"), HE(bE, XE)]
        }]
      },
      JE = {
        type: "array",
        items: {
          type: "record",
          name: "PlayerHudDeltaEntry",
          fields: [{
            name: "i",
            type: "int"
          }, {
            name: "v",
            type: ["null", "int", "double"]
          }]
        }
      },
      NE = {
        type: "array",
        items: {
          type: "record",
          name: "UiElementsDeltaEntry",
          fields: [{
            name: "i",
            type: "int"
          }, {
            name: "v",
            type: ["null", "string"]
          }]
        }
      },
      vE = {
        type: "array",
        items: {
          type: "record",
          name: "EnvironmentDeltaEntry",
          fields: [{
            name: "i",
            type: "int"
          }, {
            name: "v",
            type: ["null", HE(BE, "string"), HE(IE, "double"), HE(dE, aE), HE(lE, "boolean")]
          }]
        }
      },
      fE = [{
        name: "DC",
        type: "record",
        fields: [{
          name: "pos",
          type: pE
        }, {
          name: "fromBlockId",
          type: "int"
        }, {
          name: "toBlockId",
          type: "int"
        }, {
          name: "fromBlockData",
          type: ["null", "string"],
          default: null
        }, {
          name: "toBlockData",
          type: ["null", "string"],
          default: null
        }]
      }, {
        name: "setBlockData",
        type: "record",
        fields: [{
          name: "pos",
          type: pE
        }, {
          name: "fromBlockData",
          type: ["null", "string"],
          default: null
        }, {
          name: "toBlockData",
          type: ["null", "string"],
          default: null
        }]
      }, {
        name: "chunkAdded",
        type: "record",
        fields: [{
          name: "chunkX",
          type: "int"
        }, {
          name: "chunkY",
          type: "int"
        }, {
          name: "chunkZ",
          type: "int"
        }, {
          name: "rle",
          type: "bytes"
        }, {
          name: "sharedBlockData",
          type: "string"
        }]
      }, {
        name: "chunkRemoved",
        type: "record",
        fields: [{
          name: "chunkX",
          type: "int"
        }, {
          name: "chunkY",
          type: "int"
        }, {
          name: "chunkZ",
          type: "int"
        }, {
          name: "rle",
          type: "bytes"
        }, {
          name: "sharedBlockData",
          type: "string"
        }]
      }],
      iE = [{
        name: "playSound",
        type: "record",
        fields: [{
          name: "bk",
          type: "string"
        }, {
          name: "volume",
          type: "double"
        }, {
          name: "rate",
          type: "double"
        }, {
          name: "dk",
          type: ["null", {
            type: "record",
            name: "SoundPosSettings",
            fields: [{
              name: "lk",
              type: ["null", "string", aE],
              default: null
            }, {
              name: "Sk",
              type: ["null", "double"],
              default: null
            }, {
              name: "qk",
              type: ["null", "double"],
              default: null
            }]
          }],
          default: null
        }]
      }, {
        name: "animateEntity",
        type: "record",
        fields: [{
          name: "zQ",
          type: "string"
        }, {
          name: "FQ",
          type: "int"
        }, {
          name: "animationScript",
          type: ["null", "string"]
        }, {
          name: "ZQ",
          type: "double"
        }, {
          name: "oQ",
          type: "double"
        }]
      }, {
        name: "bullet",
        type: "record",
        fields: [{
          name: "Mk",
          type: "string"
        }, {
          name: "bulletDirections",
          type: {
            type: "array",
            items: aE
          }
        }]
      }, {
        name: "lifeformHealth",
        type: "record",
        fields: [{
          name: "Lr",
          type: "string"
        }, {
          name: "OQ",
          type: ["null", "double"],
          default: null
        }, {
          name: "MQ",
          type: ["null", "double"],
          default: null
        }]
      }, {
        name: "particleEffectPlayed",
        type: "record",
        fields: [{
          name: "opts",
          type: "string"
        }]
      }, {
        name: "flyingMiddleText",
        type: "record",
        fields: [{
          name: "content",
          type: "string"
        }, {
          name: "UR",
          type: "double"
        }, {
          name: "angle",
          type: "double"
        }, {
          name: "AR",
          type: "int"
        }]
      }, {
        name: "playerKilled",
        type: "record",
        fields: [{
          name: "deadEId",
          type: "string"
        }, {
          name: "killerEId",
          type: "string"
        }, {
          name: "withItem",
          type: "string"
        }, {
          name: "killstreak",
          type: "int"
        }]
      }, {
        name: "customKillfeed",
        type: "record",
        fields: [{
          name: "killer",
          type: {
            type: "record",
            name: "RecordedKillfeedParty",
            fields: [{
              name: "eId",
              type: ["null", "string"],
              default: null
            }, {
              name: "name",
              type: ["null", "string"],
              default: null
            }, {
              name: "colour",
              type: ["null", "string"],
              default: null
            }]
          }
        }, {
          name: "victim",
          type: "RecordedKillfeedParty"
        }, {
          name: "withItem",
          type: "string"
        }]
      }],
      VE = [{
        name: "position",
        type: aE
      }, {
        name: "direction",
        type: aE
      }, {
        name: "firstPerson",
        type: "boolean"
      }, {
        name: "aiming",
        type: "boolean"
      }, {
        name: "reloading",
        type: "boolean"
      }, {
        name: "charging",
        type: "boolean"
      }];

    function sE() {
      const kk = [{
        name: "entities",
        type: {
          type: "map",
          values: oE
        }
      }, {
        name: "items",
        type: {
          type: "map",
          values: tE
        }
      }, {
        name: "camera",
        type: {
          type: "record",
          name: "ReplayCameraState",
          fields: VE
        }
      }, {
        name: "hotbar",
        type: ["null", {
          type: "record",
          name: "HotbarFieldDelta",
          fields: [{
            name: "fullSlotsArray",
            type: "boolean"
          }, {
            name: "entries",
            type: {
              type: "array",
              items: xE
            }
          }]
        }],
        default: null
      }, {
        name: "playerHud",
        type: ["null", JE],
        default: null
      }];
      return kk.push({
        name: "effects",
        type: ["null", {
          type: "array",
          items: {
            type: "record",
            name: "ReplayActiveEffect",
            fields: [{
              name: "Lr",
              type: "string"
            }, {
              name: "name",
              type: "string"
            }, {
              name: "icon",
              type: "string"
            }, {
              name: "level",
              type: "float"
            }, {
              name: "displayName",
              type: ["null", "string"],
              default: null
            }, {
              name: "endTick",
              type: ["null", "int"],
              default: null
            }, {
              name: "showInNametag",
              type: "boolean"
            }]
          }
        }],
        default: null
      }), kk.push({
        name: "uiElements",
        type: NE
      }, {
        name: "environment",
        type: vE
      }, {
        name: "structuralEvents",
        type: {
          type: "array",
          items: fE
        }
      }, {
        name: "ephemeralEvents",
        type: {
          type: "array",
          items: iE
        }
      }), kk
    }
    const uE = {
      name: "editState",
      type: {
        type: "record",
        name: "ReplayEditState",
        fields: [{
          name: "cameraKeyframes",
          type: {
            type: "array",
            items: {
              type: "record",
              name: "ReplayCameraKeyframe",
              fields: [{
                name: "vA",
                type: "int"
              }, {
                name: "position",
                type: aE
              }, {
                name: "direction",
                type: aE
              }, {
                name: "easing",
                type: aE
              }]
            }
          }
        }, {
          name: "playbackMark",
          type: ["null", {
            type: "record",
            name: "ReplayPlaybackMark",
            fields: [{
              name: "inTick",
              type: "int"
            }, {
              name: "outTick",
              type: "int"
            }]
          }],
          default: null
        }]
      }
    };
    let PE;

    function mE(kk) {
      if (9 === kk) return PE ??= (Rk = [{
        name: "meta",
        type: {
          type: "record",
          name: "RecordingMeta",
          fields: [{
            name: "formatVersion",
            type: "int"
          }, {
            name: "recordedAt",
            type: "string"
          }, {
            name: "bC",
            type: "int"
          }, {
            name: "keyframeIntervalTicks",
            type: "int"
          }, {
            name: "gameNameWithVariation",
            type: "string"
          }, {
            name: "lobbyName",
            type: "string"
          }, {
            name: "gameName",
            type: "string"
          }, {
            name: "variation",
            type: ["null", "string"],
            default: null
          }, {
            name: "lobbyType",
            type: "int"
          }, {
            name: "localPlayerEntityId",
            type: "string"
          }, {
            name: "serverPlayerEntityId",
            type: "string"
          }]
        }
      }, {
        name: "initialChunks",
        type: {
          type: "array",
          items: {
            type: "record",
            name: "InitialChunk",
            fields: [{
              name: "chunkPos",
              type: pE
            }, {
              name: "rle",
              type: "bytes"
            }, {
              name: "sharedBlockData",
              type: "string"
            }]
          }
        }
      }, {
        name: "ticks",
        type: {
          type: "array",
          items: {
            type: "record",
            name: "RecordingTick",
            fields: sE()
          }
        }
      }, uE], WC().Type.forSchema({
        type: "record",
        name: "RecordingState",
        fields: Rk
      }, {
        qA: Object.create(null)
      })), PE;
      var Rk
    }
    var hE = jk(5850);
    let gE, eE, WE, OE;
    const ME = 12;
    var kG, RG;
    const jG = [0, 1, 8, 255, "length", "undefined", 63, 6, "fromCodePoint", 7, 12, "push", !1, 91, 8191, 88, 13, 14, 16, 512, 4, 15, 3, 2, 1023, 127, 31, 128, 18, 32, 5, 24, 10, 19, 64, 65535, 60, "/", 106, !0, 107, 108, 103, 1e3, "s=", "=", ";", 9, 11];

    function rG(kk) {
      return typeof wL !== jG[5] && wL ? (new wL).decode(new TL(kk)) : typeof cL !== jG[5] && cL ? cL.from(kk).toString("utf-8") : AL(kk)
    }

    function YG() {}

    function QG() {
      QG = function() {}
    }
    var wG, TG;
    QG(kG = {}, RG = ["rvZ@>?IgokBrT,p3]ODaz)=~#", ',r4/E0wlf2fk"T@Qlgi]', "O2Qq6~E7iXh", 'a^.u*R^RekLqJPl&03Y/OCf5,wxWC"9y4oP@BR]<^dm75{m&,Fx(}$f', '3#r9FzWK>wPUs{"Qi[zT:axm`vG*Qnt~e?#', "((flk;X{7g2kAV|e4&2W1nNXy4<)@G[&|2:BNLGC|+}JS#H", 'Xof0_9ICOkKmH"=r8kq],)p79`P', "!^A|=p3rcj%UQnRh[?T^t%l]/ji=#n|3MXpVaa~2cgrmVUx~_.el", 'nUguo~A}l4V5WmjGy?QcY/,"', "k&&)j!zFcgMFy&@<", "Q%V/Lnf", "H(n?VR_eXw@k7i&^", 'M&IBry"s7|grp:]', 'DvTPTRYD+o*9pR;Q`(Sl"~SrGXu)V(`3ujM@^vgMys@^nRp,V^8@{', "w.zPrmNX*)wgW9k^l=b/e/T|tXVx9<!G6:oMB>hY2.bIx5l&H3F)qm_I", "Q}^o%;uc@;GkI", ")Qt]uC_C1|mq|9U3$V_^ryNC,wnj_$h^Tz9/H)RC<sq:I", 'S`}?W>"5RjH&Hyp3h?zK&i?CI;B5#n,([&M]+%&mko>*`YY(rI', "1^JLS912)`jnW=_CP>=T$M@ra.$7BRO(tk7qz$eY>dOd<isuVQu*2", 'Dv#Pe71"r+[^+(?G%>}Tra!Nb{>', 'PV$/rBND]sVuP_Yh~v>LA!!C#%iU"T', 'tqSv3g[<?2h6n"KCe(c^+P,s(U<XinZClgFDUR`~=+Tz&{"c1`HWEYQ+T', "zlm}7%eRf2?^gU]^Hzw]RyxK>S=la#<KE>?@Hy(L!v`[?y*(=/6=", '^2{Da!F"', '@29lm)4<Y|`&s/^8Cv7v,}3cok"&#nccS.A(4}(~Tvu{}/73Fz<q:Lf', ">lW(tvbK1.4=fhc<,Vj0vsie5sRJaGgQ@%P?rB.FC4VqY5h^SzmLU$Br=", "5#A|eSMIPgwS5:;8yzN^~S:YFw:ke${`Gk:vF5L}Gkfv.:U`si1DT|ZK{U", '&lr@pawF+2&uc/H((jb/0L!{SXH)H"e+T26q_hj|UgeqZ<.X^vAPB%m{kjgHI', 'Y(K}T;P"', "=@!@raVg7;Y^&$;~~K?WX", "sVAK4);c9k_:{A{h`(:MyN|{/wpj7j0&*gm=eq6Nqk!W[T", 'DF^o/z_{OX_7CPr3N?,M6V^C,jh6X&;~<Q!TM%[2C;)q6#C~#rK}<3J"', "!>(GEiFcT4J);!o", "T2El0C$so*^9e,!uphm}4A<<4rg5T,W(alj0rR>{<k`6I", "l(;Ke&o|y+fktmh+yVT)z~|Cxo3q>=l", "d?rGay4lPj5Wf", 'd2qv59e%8kGXP&:K1zxK9RYD"o+mLi=<%ipV<', ",VUD6}zlZkckm~7[", "WXSqs9~76jx|c&_QwqhaP56D{U,zq9d3O?:@v&.lr2NSH(1y]%{az$:Co*", 'C}:l7P0KG.<`<#N3dl9q^B_CA%R]J&T^~;O}ZaH{wgyu6"y<', "R?_)j!t3RgX9zi@<JKEqpN[4Js8.k=0ct[{)D.XI$g^kz#fK6?,o", "3K:M8M1s3sN2S#)u&X,BW~|Y:sj6_//hNf", "Y&Z?V~^%_S65F/3yx&o?QVYgwvmqV5V^;#Xc*;6I", "@F=^]p+{B]nIl&frj3So", "{VRl=.E<R2R5:,x~kf", "n&FL+B140odlC(3r[veGH${g[v<GT,RGBi$l%?lLR2:", "%3g/M.)gys2$I;C:NkEvjViKI2%=SjnG8(o?ba/Y%sE@$j9:M.<0;W!Kb`", "/(!TtaGeW|gC_~7Gikvoo$f", '0l89&zs3wvNj6"1h(`+@6y.<H.E4UT;K|26q9~o+Ts1*4#', "12v)?sG|,2#ozjXGI@foZ0QC$dIY?5f8|zI@&/X+e.Fw;#&y4z^qG", "vk0@K_2<(ii=z#wQ$%gqj)5<x%LaP&^85Xol5$34X%sSI", '``Y/0_4Ffdg:O5{`s.HWy&."', "*2[GFz[~Uw=[r&A3KQpDdm|Y7g//S!9^", '$o5=:LPc"j_WM#ium^Vu!R[p{d_', "y&Xcfhe{1S#G>=/h@o4/F7PF%`VxSjIc1}n]I9&+ZX+[2GGunl^u6%vcl", '!Uoc5)pz7r)D!(nGu["Gam!D62MrS!iX]r:c{', 'i$i|^vf7?%C[jPL[;XTDHR?CGiK.{;=cY&zT6y2sUwl"X;X3^%F=', "Wlt?}.gIcgE@2jo+Ig#*T|Ss@wB/k~Xh1?M|1MUsi`NSOnKQRSiW;sl~I2", "h&8?ZN]5Q{$^$Yx^", ")z1Kj~ycKUq74;SuW[MT!PV%y{TvhUiX6H*MjVSLb4+)2#", "0[.=e/KKJ{", 'nuw@CBP3ak>a":y:', "Cl2*2m3L<`!]H(zXiv6lp>k?wjv", "0oMT6)iIsXbF7G]:", ",2Vabat<3XbIZ7.8[;R]0V_YMUP", "6?n|NNqDy{F)f#Tr@}>^D.WIYwO", "c[+WH)^Kh{37{&a(I2Vqj}}3i`[.9joh1VcD85urvs:)[_J[:Vva2", "%Vt?vsM%I;em6({h!?oBT$lcn;fzz#~^yOu}z~M?(.*zsy)K.kI", "GQ&}7~Bl/r_II,qhgv!|7PR%/j1ULi_CkoJalR9cx%|", "pk%v/?WI6]", '%?_),ySFL%v5G"vu23OKr%X:sk9@{,tJ>3r@rB+e+%=zf9[r^I', "Idm(=Fh{^2BI^nH(|ohqk|d+0;D`>,r[5?S/|n3<Co;7[&3(wuV=QBf", "EHJL&/t[>S!Kc&su", "VQ~*uY`s;]=929h^6H2*/gF454rm(yiQH}eG6~jDI2q5~Gt,c2+W~i/D#", "C;hu6mWI[+p}rnQC+vo?|9*<UjW}Z<D&&KZveY?YE{W/l&]rf;<GuL5r#", "2(xTY5L}6j!xI", "`oMT:LzF8`m|gUR[{/FqO?o{@oM7CUsu", "(}!TAVZI;|3", "=v9?KY<~8.,9q:T<<zco6)}lw;,&z#G~~;eG&&f", '+;Focq("', "|fJmB=tV", "C^gA", 'nU*0#Q?Z"S3hQ,oQks@A;Qv^w/', "`+J(VvI.OA;vmI2k]hIafm3@:/", '5yfaf?|,4z`g"M+=Jk|0nF=qAk', "LM(;Qd9)", "%!z%jV.i", "~Rf4Q", "D=_lF^Yi", "%!z%NmOe", "KZ_{?", "M#A>xt7HxhYuLtkb>l<L3h[E)z", "(xE[+dBmlaZ*EANQ%LH/R9ow6V", "&<mW!jOcaq1j:m(are~+r2n<Z.", "[5>L[+{V", "m&1uoFPV", "p9K_u", "OJn&6*wV", "!!0u$", "T;s*Pwvn", "dZ&nY|=1", "PBd3D!H~", "aD(i/1{Q", ";e1X65K~", 'Y5a3W">~', "_XUGz", "fE:@", "REa34o^~", "IXY)", "}EHnCx]~", "y2D/pdjJ", "LjQ`", "a@nM7(Ur", "c9fTp8S=", "d:Qjp3Vi", "$bq<", "wj0Au8bE", "|;nCxmyJ"]), QG(QL = function() {
        var kk, Rk, jk, rk = [function() {
          return globalThis
        }, function() {
          return global
        }, function() {
          return window
        }, function() {
          return new Function("return this")()
        }];
        QG(kk = void 0, Rk = []);
        try {
          QG(kk = Object, Rk[jG[11]]("".__proto__.constructor.name))
        } catch (TL) {}
        kk: for (jk = jG[0]; jk < rk[jG[4]]; jk++) try {
          var Yk;
          for (kk = rk[jk](), Yk = jG[0]; Yk < Rk[jG[4]]; Yk++)
            if (typeof kk[Rk[Yk]] === jG[5]) continue kk;
          return kk
        } catch (TL) {}
        return kk || this
      }() || {}, wL = QL.TextDecoder, TL = QL.Uint8Array, cL = QL.GA, yL = QL.String || String, UL = QL.Array || Array, AL = function() {
        var kk, Rk, jk = new UL(jG[27]);
        return QG(kk = yL[jG[8]] || yL.fromCharCode, Rk = []),
          function(rk) {
            var Yk, Qk, wk, Tk;
            for (QG(Qk = void 0, wk = rk[jG[4]], Rk[jG[4]] = jG[0]), Tk = jG[0]; Tk < wk;) QG(Qk = rk[Tk++], Qk <= jG[25] ? Yk = Qk : Qk <= 223 ? Yk = (Qk & jG[26]) << jG[7] | rk[Tk++] & jG[6] : Qk <= 239 ? Yk = (Qk & jG[21]) << jG[10] | (rk[Tk++] & jG[6]) << jG[7] | rk[Tk++] & jG[6] : yL[jG[8]] ? Yk = (Qk & jG[9]) << jG[28] | (rk[Tk++] & jG[6]) << jG[10] | (rk[Tk++] & jG[6]) << jG[7] | rk[Tk++] & jG[6] : (Yk = jG[6], Tk += jG[22]), Rk[jG[11]](jk[Yk] || (jk[Yk] = kk(Yk))));
            return Rk.join("")
          }
      }()),
      function(kk) {
        return typeof kG[kk] === jG[5] ? kG[kk] = function(kk) {
          var Rk, jk, rk, Yk, Qk, wk, Tk;
          for (QG(Rk = "" + (kk || ""), jk = Rk.length, rk = [], Yk = jG[0], Qk = jG[0], wk = -jG[1]), Tk = jG[0]; Tk < jk; Tk++) {
            var ck = 'fI"#=TlD]o*H2{Uj,Xr+`dJQ<:(GuKc^@0[C~&yh3e8O1>FY$/P?L|v)S%si;_.g4kwxzm5V9q}MaWB67Rn!ANpbEZt'.indexOf(Rk[Tk]);
            if (ck !== -jG[1])
              if (wk < jG[0]) wk = ck;
              else {
                QG(wk += ck * jG[13], Yk |= wk << Qk, Qk += (wk & jG[14]) > jG[15] ? jG[16] : jG[17]);
                do {
                  QG(rk.push(Yk & jG[3]), Yk >>= jG[2], Qk -= jG[2])
                } while (Qk > jG[9]);
                wk = -jG[1]
              }
          }
          return wk > -jG[1] && rk.push((Yk | wk << Qk) & jG[3]), rG(rk)
        }(RG[kk]) : kG[kk]
      }(79) in YG && function() {
        var kk, Rk, jk, rk = function(Rk) {
          var jk = [];
          return (Rk === jG[1] || Rk >= jG[20]) && kk(jk, [], Rk, jG[0]), jk
        };
        QG(kk = function(rk, Yk, Qk, wk) {
          var Tk;
          for (Tk = wk; Tk < Qk; Tk++) {
            var ck;
            if (Yk.length !== Tk) return;
            for (ck = jG[0]; ck < Qk; ck++) jk(Yk, [Tk, ck]) && (QG(Yk.push([Tk, ck]), kk(rk, Yk, Qk, Tk + jG[1])), Yk.length === Qk && rk.push(Rk(Yk)), Yk.pop())
          }
        }, Rk = function(kk) {
          var Rk, jk, rk = [];
          for (Rk = kk.length, jk = jG[0]; jk < Rk; jk++) {
            var Yk;
            for (rk[jk] = "", Yk = jG[0]; Yk < Rk; Yk++) rk[jk] += kk[jk][jG[1]] === Yk ? "Q" : "."
          }
          return rk
        }, jk = function(kk, Rk) {
          var jk, rk = kk.length;
          for (jk = jG[0]; jk < rk; jk++) {
            if (kk[jk][jG[0]] === Rk[jG[0]] || kk[jk][jG[1]] === Rk[jG[1]]) return jG[12];
            if (Math.abs((kk[jk][jG[0]] - Rk[jG[0]]) / (kk[jk][jG[1]] - Rk[jG[1]])) === jG[1]) return jG[12]
          }
          return jG[39]
        }, console.log(rk))
      }(), (() => {
        function kk(kk) {
          return typeof kG[kk] === jG[5] ? kG[kk] = function(kk) {
            var Rk, jk, rk, Yk, Qk, wk, Tk;
            for (QG(Rk = "" + (kk || ""), jk = Rk.length, rk = [], Yk = jG[0], Qk = jG[0], wk = -jG[1]), Tk = jG[0]; Tk < jk; Tk++) {
              var ck = 'U)V4oyGba^viBqx9S8{<2eCJ:Au@thXpLK7>df$6wR!0sIE*MW#Tn&O=j[YZPrNgQ/}|5F_;"mDH3+z%,kl1(?.~]`c'.indexOf(Rk[Tk]);
              if (ck !== -jG[1])
                if (wk < jG[0]) wk = ck;
                else {
                  QG(wk += ck * jG[13], Yk |= wk << Qk, Qk += (wk & jG[14]) > jG[15] ? jG[16] : jG[17]);
                  do {
                    QG(rk.push(Yk & jG[3]), Yk >>= jG[2], Qk -= jG[2])
                  } while (Qk > jG[9]);
                  wk = -jG[1]
                }
            }
            return wk > -jG[1] && rk.push((Yk | wk << Qk) & jG[3]), rG(rk)
          }(RG[kk]) : kG[kk]
        }
        kk(80) in YG && function() {
          var Rk = function() {
            var Rk, jk, rk = jG[0];

            function Yk(kk) {
              return Uk(ck(Ek(kk)))
            }

            function Qk(kk, Rk) {
              return Uk(yk(Ek(kk), Ek(Rk)))
            }

            function wk(kk, Rk) {
              return Ak(yk(Ek(kk), Ek(Rk)))
            }

            function Tk(kk, Rk, jk) {
              return Ck(yk(Ek(kk), Ek(Rk)), jk)
            }

            function ck(kk) {
              return Lk(nk(Gk(kk), kk.length * jG[2]))
            }

            function yk(kk, Rk) {
              var jk, rk, Yk = Gk(kk);
              Yk.length > jG[18] && (Yk = nk(Yk, kk.length * jG[2]));
              var Qk = Array(jG[18]),
                wk = Array(jG[18]);
              for (jk = jG[0]; jk < jG[18]; jk++) QG(Qk[jk] = 909522486 ^ Yk[jk], wk[jk] = 1549556828 ^ Yk[jk]);
              return rk = nk(Qk.concat(Gk(Rk)), jG[19] + Rk.length * jG[2]), Lk(nk(wk.concat(rk), jG[19] + 256))
            }

            function Uk(Rk) {
              var jk, Yk, Qk, wk;

              function Tk(kk) {
                var Rk, jk, rk, Yk, Qk, wk, Tk, ck = 'wieCoqtMBf]RZ9OYdQ:Ey@2X[?7%&,hKD|Nv^b3Hz.#0TVG6=nA4${+kL(>p;uS"F!W1mIrl5)U}x/Pj`sc*_<J8ag~';
                for (QG(Rk = "" + (kk || ""), jk = Rk.length, rk = [], Yk = jG[0], Qk = jG[0], wk = -jG[1]), Tk = jG[0]; Tk < jk; Tk++) {
                  var yk = ck.indexOf(Rk[Tk]);
                  if (yk !== -jG[1])
                    if (wk < jG[0]) wk = yk;
                    else {
                      QG(wk += yk * jG[13], Yk |= wk << Qk, Qk += (wk & jG[14]) > jG[15] ? jG[16] : jG[17]);
                      do {
                        QG(rk.push(Yk & jG[3]), Yk >>= jG[2], Qk -= jG[2])
                      } while (Qk > jG[9]);
                      wk = -jG[1]
                    }
                }
                return wk > -jG[1] && rk.push((Yk | wk << Qk) & jG[3]), rG(rk)
              }

              function ck(kk) {
                return typeof kG[kk] === jG[5] ? kG[kk] = Tk(RG[kk]) : kG[kk]
              }
              for (QG(jk = rk ? kk(85) + ck(86) + ck(87) : ck(jG[15]) + ck(89) + ck(90), Yk = "", Qk = void 0), wk = jG[0]; wk < Rk.length; wk++) QG(Qk = Rk.charCodeAt(wk), Yk += jk.charAt(Qk >>> jG[20] & jG[21]) + jk.charAt(Qk & jG[21]));
              return Yk
            }

            function Ak(kk) {
              var jk, rk, Yk, Qk;

              function wk(kk) {
                var Rk, jk, rk, Yk, Qk, wk, Tk, ck = ')0`;y>#.8/WsPmuzkaTV|K1pEv%bCL[M?$:BQf2"HcYlDG,Xt+I<*gZ!eh4(]i~dNxqS^6F5@{or9_}n&3jA7JwR=OU';
                for (QG(Rk = "" + (kk || ""), jk = Rk.length, rk = [], Yk = jG[0], Qk = jG[0], wk = -jG[1]), Tk = jG[0]; Tk < jk; Tk++) {
                  var yk = ck.indexOf(Rk[Tk]);
                  if (yk !== -jG[1])
                    if (wk < jG[0]) wk = yk;
                    else {
                      QG(wk += yk * jG[13], Yk |= wk << Qk, Qk += (wk & jG[14]) > jG[15] ? jG[16] : jG[17]);
                      do {
                        QG(rk.push(Yk & jG[3]), Yk >>= jG[2], Qk -= jG[2])
                      } while (Qk > jG[9]);
                      wk = -jG[1]
                    }
                }
                return wk > -jG[1] && rk.push((Yk | wk << Qk) & jG[3]), rG(rk)
              }

              function Tk(kk) {
                return typeof kG[kk] === jG[5] ? kG[kk] = wk(RG[kk]) : kG[kk]
              }
              for (QG(jk = Tk(jG[13]) + Tk(92) + Tk(93) + jG[37], rk = "", Yk = kk.length), Qk = jG[0]; Qk < Yk; Qk += jG[22]) {
                var ck, yk = kk.charCodeAt(Qk) << jG[18] | (Qk + jG[1] < Yk ? kk.charCodeAt(Qk + jG[1]) << jG[2] : jG[0]) | (Qk + jG[23] < Yk ? kk.charCodeAt(Qk + jG[23]) : jG[0]);
                for (ck = jG[0]; ck < jG[20]; ck++) Qk * jG[2] + ck * jG[7] > kk.length * jG[2] ? rk += Rk : rk += jk.charAt(yk >>> jG[7] * (jG[22] - ck) & jG[6])
              }
              return rk
            }

            function Ck(kk, Rk) {
              var jk, rk, Yk, Qk, wk, Tk, ck, yk, Uk = Rk.length;
              for (jk = Array(), rk = Array(Math.ceil(kk.length / jG[23])), wk = jG[0]; wk < rk.length; wk++) rk[wk] = kk.charCodeAt(wk * jG[23]) << jG[2] | kk.charCodeAt(wk * jG[23] + jG[1]);
              for (; rk.length > jG[0];) {
                for (QG(yk = Array(), ck = jG[0]), wk = jG[0]; wk < rk.length; wk++) QG(ck = (ck << jG[18]) + rk[wk], Tk = Math.floor(ck / Uk), ck -= Tk * Uk), (yk.length > jG[0] || Tk > jG[0]) && (yk[yk.length] = Tk);
                QG(jk[jk.length] = ck, rk = yk)
              }
              for (Yk = "", wk = jk.length - jG[1]; wk >= jG[0]; wk--) Yk += Rk.charAt(jk[wk]);
              for (Qk = Math.ceil(kk.length * jG[2] / (Math.log(Rk.length) / Math.log(jG[23]))), wk = Yk.length; wk < Qk; wk++) Yk = Rk[jG[0]] + Yk;
              return Yk
            }

            function Ek(kk) {
              var Rk, jk, rk, Yk = "";
              for (Rk = -jG[1]; ++Rk < kk.length;) QG(jk = kk.charCodeAt(Rk), rk = Rk + jG[1] < kk.length ? kk.charCodeAt(Rk + jG[1]) : jG[0]), 55296 <= jk && jk <= 56319 && 56320 <= rk && rk <= 57343 && QG(jk = 65536 + ((jk & jG[24]) << jG[32]) + (rk & jG[24]), Rk++), jk <= jG[25] ? Yk += String.fromCharCode(jk) : jk <= 2047 ? Yk += String.fromCharCode(192 | jk >>> jG[7] & jG[26], jG[27] | jk & jG[6]) : jk <= jG[35] ? Yk += String.fromCharCode(224 | jk >>> jG[10] & jG[21], jG[27] | jk >>> jG[7] & jG[6], jG[27] | jk & jG[6]) : jk <= 2097151 && (Yk += String.fromCharCode(240 | jk >>> jG[28] & jG[9], jG[27] | jk >>> jG[10] & jG[6], jG[27] | jk >>> jG[7] & jG[6], jG[27] | jk & jG[6]));
              return Yk
            }

            function Gk(kk) {
              var Rk, jk = Array(kk.length >> jG[23]);
              for (Rk = jG[0]; Rk < jk.length; Rk++) jk[Rk] = jG[0];
              for (Rk = jG[0]; Rk < kk.length * jG[2]; Rk += jG[2]) jk[Rk >> jG[30]] |= (kk.charCodeAt(Rk / jG[2]) & jG[3]) << jG[31] - Rk % jG[29];
              return jk
            }

            function Lk(kk) {
              var Rk, jk = "";
              for (Rk = jG[0]; Rk < kk.length * jG[29]; Rk += jG[2]) jk += String.fromCharCode(kk[Rk >> jG[30]] >>> jG[31] - Rk % jG[29] & jG[3]);
              return jk
            }

            function Dk(kk, Rk) {
              return kk >>> Rk | kk << jG[29] - Rk
            }

            function bk(kk, Rk) {
              return kk >>> Rk
            }

            function Bk(kk, Rk, jk) {
              return kk & Rk ^ ~kk & jk
            }

            function Ik(kk, Rk, jk) {
              return kk & Rk ^ kk & jk ^ Rk & jk
            }

            function dk(kk) {
              return Dk(kk, jG[23]) ^ Dk(kk, jG[16]) ^ Dk(kk, 22)
            }

            function lk(kk) {
              return Dk(kk, jG[7]) ^ Dk(kk, jG[48]) ^ Dk(kk, 25)
            }

            function Sk(kk) {
              return Dk(kk, jG[9]) ^ Dk(kk, jG[28]) ^ bk(kk, jG[22])
            }

            function qk(kk) {
              return Dk(kk, 17) ^ Dk(kk, jG[33]) ^ bk(kk, jG[32])
            }

            function nk(kk, Rk) {
              var rk, Yk, Qk, wk, Tk, ck, yk, Uk, Ak, Ck, Ek, Gk, Lk, Dk = new Array(1779033703, -1150833019, 1013904242, -1521486534, 1359893119, -1694144372, 528734635, 1541459225);
              for (rk = new Array(jG[34]), QG(kk[Rk >> jG[30]] |= jG[27] << jG[31] - Rk % jG[29], kk[(Rk + jG[34] >> jG[47] << jG[20]) + jG[21]] = Rk), Ck = jG[0]; Ck < kk.length; Ck += jG[18]) {
                for (QG(Yk = Dk[jG[0]], Qk = Dk[jG[1]], wk = Dk[jG[23]], Tk = Dk[jG[22]], ck = Dk[jG[20]], yk = Dk[jG[30]], Uk = Dk[jG[7]], Ak = Dk[jG[9]]), Ek = jG[0]; Ek < jG[34]; Ek++) QG(Ek < jG[18] ? rk[Ek] = kk[Ek + Ck] : rk[Ek] = Kk(Kk(Kk(qk(rk[Ek - jG[23]]), rk[Ek - jG[9]]), Sk(rk[Ek - jG[21]])), rk[Ek - jG[18]]), Gk = Kk(Kk(Kk(Kk(Ak, lk(ck)), Bk(ck, yk, Uk)), jk[Ek]), rk[Ek]), Lk = Kk(dk(Yk), Ik(Yk, Qk, wk)), Ak = Uk, Uk = yk, yk = ck, ck = Kk(Tk, Gk), Tk = wk, wk = Qk, Qk = Yk, Yk = Kk(Gk, Lk));
                QG(Dk[jG[0]] = Kk(Yk, Dk[jG[0]]), Dk[jG[1]] = Kk(Qk, Dk[jG[1]]), Dk[jG[23]] = Kk(wk, Dk[jG[23]]), Dk[jG[22]] = Kk(Tk, Dk[jG[22]]), Dk[jG[20]] = Kk(ck, Dk[jG[20]]), Dk[jG[30]] = Kk(yk, Dk[jG[30]]), Dk[jG[7]] = Kk(Uk, Dk[jG[7]]), Dk[jG[9]] = Kk(Ak, Dk[jG[9]]))
              }
              return Dk
            }

            function Kk(kk, Rk) {
              var jk = (kk & jG[35]) + (Rk & jG[35]);
              return (kk >> jG[18]) + (Rk >> jG[18]) + (jk >> jG[18]) << jG[18] | jk & jG[35]
            }
            return Rk = "", jk = new Array(1116352408, 1899447441, -1245643825, -373957723, 961987163, 1508970993, -1841331548, -1424204075, -670586216, 310598401, 607225278, 1426881987, 1925078388, -2132889090, -1680079193, -1046744716, -459576895, -272742522, 264347078, 604807628, 770255983, 1249150122, 1555081692, 1996064986, -1740746414, -1473132947, -1341970488, -1084653625, -958395405, -710438585, 113926993, 338241895, 666307205, 773529912, 1294757372, 1396182291, 1695183700, 1986661051, -2117940946, -1838011259, -1564481375, -1474664885, -1035236496, -949202525, -778901479, -694614492, -200395387, 275423344, 430227734, 506948616, 659060556, 883997877, 958139571, 1322822218, 1537002063, 1747873779, 1955562222, 2024104815, -2067236844, -1933114872, -1866530822, -1538233109, -1090935817, -965641998), {
              hex: Yk,
              b64: wk,
              any: Tk,
              hex_hmac: Qk,
              b64_hmac: wk,
              any_hmac: Tk
            }
          }();
          console.log(Rk)
        }();
        const Rk = jG[18],
          jk = kk(94) + kk(95) + kk(96),
          rk = [jG[0], jG[1], jG[23], jG[22]].map((Rk => {
            let rk = jG[0];
            for (let Yk = jG[22]; Yk >= jG[0]; Yk--) {
              function Qk(kk) {
                var Rk, jk, rk, Yk, Qk, wk, Tk;
                for (QG(Rk = "" + (kk || ""), jk = Rk.length, rk = [], Yk = jG[0], Qk = jG[0], wk = -jG[1]), Tk = jG[0]; Tk < jk; Tk++) {
                  var ck = '&d9F"uQGzi6vx1K!XoO<=D?BC(P~{$YyRITh8g4p%7,VAclJ_}Mf23#/qbEnH:w|*`s@0+^;SN.jZW5mL[)e]krat>U'.indexOf(Rk[Tk]);
                  if (ck !== -jG[1])
                    if (wk < jG[0]) wk = ck;
                    else {
                      QG(wk += ck * jG[13], Yk |= wk << Qk, Qk += (wk & jG[14]) > jG[15] ? jG[16] : jG[17]);
                      do {
                        QG(rk.push(Yk & jG[3]), Yk >>= jG[2], Qk -= jG[2])
                      } while (Qk > jG[9]);
                      wk = -jG[1]
                    }
                }
                return wk > -jG[1] && rk.push((Yk | wk << Qk) & jG[3]), rG(rk)
              }

              function wk(kk) {
                return typeof kG[kk] === jG[5] ? kG[kk] = Qk(RG[kk]) : kG[kk]
              }
              rk = rk << jG[2] | jk[kk(97) + wk(98)](Rk * jG[20] + Yk)
            }
            return rk >>> jG[0]
          })),
          Yk = (kk, Rk) => kk << Rk | kk >>> jG[29] - Rk,
          Qk = (kk, Rk, jk, rk, Qk) => {
            (function(kk) {
              return typeof kG[kk] === jG[5] ? kG[kk] = function(kk) {
                var Rk, jk, rk, Yk, Qk, wk, Tk;
                for (QG(Rk = "" + (kk || ""), jk = Rk.length, rk = [], Yk = jG[0], Qk = jG[0], wk = -jG[1]), Tk = jG[0]; Tk < jk; Tk++) {
                  var ck = 'SknrFhtji?xNPQ1ed6z[o]V3R.Eg*<cJIypKT9Z|5&!DG{_4w(v;us`7:=,%q/l@)~Xa"CL}M$bfUW#H2B0AmY>8^O+'.indexOf(Rk[Tk]);
                  if (ck !== -jG[1])
                    if (wk < jG[0]) wk = ck;
                    else {
                      QG(wk += ck * jG[13], Yk |= wk << Qk, Qk += (wk & jG[14]) > jG[15] ? jG[16] : jG[17]);
                      do {
                        QG(rk.push(Yk & jG[3]), Yk >>= jG[2], Qk -= jG[2])
                      } while (Qk > jG[9]);
                      wk = -jG[1]
                    }
                }
                return wk > -jG[1] && rk.push((Yk | wk << Qk) & jG[3]), rG(rk)
              }(RG[kk]) : kG[kk]
            })(99) + "_" in YG && function() {
              var kk = function(kk) {
                var Rk, jk, rk, Yk, Qk = kk.length;
                for (QG(Rk = [], jk = jG[0]), rk = jG[0]; rk < Qk; rk++) Rk.push(rk !== jG[0] && kk[rk] > kk[rk - jG[1]] ? Rk[rk - jG[1]] + jG[1] : jG[1]);
                for (Yk = Qk - jG[1]; Yk >= jG[0]; Yk--) Yk !== Qk - jG[1] && kk[Yk] > kk[Yk + jG[1]] && (Rk[Yk] = Math.max(Rk[Yk], Rk[Yk + jG[1]] + jG[1])), jk += Rk[Yk];
                return jk
              };
              console.log(kk)
            }(), QG(kk[Rk] += kk[jk], kk[Qk] = Yk(kk[Qk] ^ kk[Rk], jG[18]), kk[rk] += kk[Qk], kk[jk] = Yk(kk[jk] ^ kk[rk], jG[10]), kk[Rk] += kk[jk], kk[Qk] = Yk(kk[Qk] ^ kk[Rk], jG[2]), kk[rk] += kk[Qk], kk[jk] = Yk(kk[jk] ^ kk[rk], jG[9]))
          };
        OE = (kk, jk, Yk, wk) => {
          function Tk(kk) {
            return typeof kG[kk] === jG[5] ? kG[kk] = function(kk) {
              var Rk, jk, rk, Yk, Qk, wk, Tk;
              for (QG(Rk = "" + (kk || ""), jk = Rk.length, rk = [], Yk = jG[0], Qk = jG[0], wk = -jG[1]), Tk = jG[0]; Tk < jk; Tk++) {
                var ck = '.1~u)v,4GL@h#V;Er=RkH:>}bS]<6zf{3j+d0Y^%i*DZ&7K|m2TF_gX"[Pp(ecOwlMIaB9t5yAosWnCN!x?U/`8Jq$Q'.indexOf(Rk[Tk]);
                if (ck !== -jG[1])
                  if (wk < jG[0]) wk = ck;
                  else {
                    QG(wk += ck * jG[13], Yk |= wk << Qk, Qk += (wk & jG[14]) > jG[15] ? jG[16] : jG[17]);
                    do {
                      QG(rk.push(Yk & jG[3]), Yk >>= jG[2], Qk -= jG[2])
                    } while (Qk > jG[9]);
                    wk = -jG[1]
                  }
              }
              return wk > -jG[1] && rk.push((Yk | wk << Qk) & jG[3]), rG(rk)
            }(RG[kk]) : kG[kk]
          }
          Tk(100);
          const ck = new DataView(jk[Tk(jG[42])], jk[Tk(104) + Tk(105)], ME),
            yk = new Uint32Array(Rk);
          QG(yk[Tk(jG[38])](rk), yk[Tk(jG[38])](kk, jG[20]), yk[jG[16]] = ck[Tk(jG[40]) + Tk(jG[41])](jG[0], jG[39]), yk[jG[17]] = ck[Tk(jG[40]) + Tk(jG[41])](jG[20], jG[39]), yk[jG[21]] = ck[Tk(jG[40]) + Tk(jG[41])](jG[2], jG[39]));
          const Uk = new Uint32Array(Rk),
            Ak = new Uint8Array(Uk[Tk(jG[42])]);
          for (let Ck = jG[0], Ek = Yk; Ck < wk[Tk(109)]; Ck += Rk * jG[20], Ek++) {
            function Gk(kk) {
              var Rk, jk, rk, Yk, Qk, wk, Tk;
              for (QG(Rk = "" + (kk || ""), jk = Rk.length, rk = [], Yk = jG[0], Qk = jG[0], wk = -jG[1]), Tk = jG[0]; Tk < jk; Tk++) {
                var ck = '.JEFOU{59<`*Z&ij,P^I0Qxw}Rbz/CLg46(!e;Wdm_s%|"o$2@[+7Dfpr>#KnVv1qyNH=Sha3BkTlAuYG8?cM):Xt~]'.indexOf(Rk[Tk]);
                if (ck !== -jG[1])
                  if (wk < jG[0]) wk = ck;
                  else {
                    QG(wk += ck * jG[13], Yk |= wk << Qk, Qk += (wk & jG[14]) > jG[15] ? jG[16] : jG[17]);
                    do {
                      QG(rk.push(Yk & jG[3]), Yk >>= jG[2], Qk -= jG[2])
                    } while (Qk > jG[9]);
                    wk = -jG[1]
                  }
              }
              return wk > -jG[1] && rk.push((Yk | wk << Qk) & jG[3]), rG(rk)
            }

            function Lk(kk) {
              return typeof kG[kk] === jG[5] ? kG[kk] = Gk(RG[kk]) : kG[kk]
            }

            function Dk() {
              console.log((function(kk) {
                var Rk, jk, rk, Yk, Qk, wk, Tk = jG[0];
                for (QG(Rk = {}, jk = jG[0], rk = jG[0], Yk = jG[0], Qk = kk.length), wk = jG[0]; wk < Qk; wk++) {
                  var ck;
                  for (QG(Rk = {}, jk = jG[0], rk = jG[1]), ck = wk + jG[1]; ck < Qk; ck++) kk[wk].x !== kk[ck].x || kk[wk].y !== kk[ck].y ? (Rk[Yk = kk[wk].y === kk[ck].y ? Number.MAX_SAFE_INTEGER : (kk[wk].x - kk[ck].x) / (kk[wk].y - kk[ck].y)] || (Rk[Yk] = jG[0]), QG(Rk[Yk]++, jk = Math.max(jk, Rk[Yk]))) : rk++;
                  QG(jk += rk, Tk = Math.max(Tk, jk))
                }
                return Tk
              }))
            }
            Lk(110) + "Y" in YG && Dk(), QG(yk[jG[10]] = Ek, Uk[Lk(111)](yk));
            for (let Bk = jG[0]; Bk < jG[32]; Bk++) {
              function Ik(kk) {
                var Rk, jk, rk, Yk, Qk, wk, Tk;
                for (QG(Rk = "" + (kk || ""), jk = Rk.length, rk = [], Yk = jG[0], Qk = jG[0], wk = -jG[1]), Tk = jG[0]; Tk < jk; Tk++) {
                  var ck = '|rBxR}Yh$/a?@Uj8!wXF3z4<nHt_&A^v)M6Tm1G=gDys9;{K]INLP*Eb`7ViQJoudc[O0Z>p(."5q~kS,%lW#fC2+:e'.indexOf(Rk[Tk]);
                  if (ck !== -jG[1])
                    if (wk < jG[0]) wk = ck;
                    else {
                      QG(wk += ck * jG[13], Yk |= wk << Qk, Qk += (wk & jG[14]) > jG[15] ? jG[16] : jG[17]);
                      do {
                        QG(rk.push(Yk & jG[3]), Yk >>= jG[2], Qk -= jG[2])
                      } while (Qk > jG[9]);
                      wk = -jG[1]
                    }
                }
                return wk > -jG[1] && rk.push((Yk | wk << Qk) & jG[3]), rG(rk)
              }

              function dk(kk) {
                return typeof kG[kk] === jG[5] ? kG[kk] = Ik(RG[kk]) : kG[kk]
              }
              dk(112), QG(Qk(Uk, jG[0], jG[20], jG[2], jG[10]), Qk(Uk, jG[1], jG[30], jG[47], jG[16]), Qk(Uk, jG[23], jG[7], jG[32], jG[17]), Qk(Uk, jG[22], jG[9], jG[48], jG[21]), Qk(Uk, jG[0], jG[30], jG[32], jG[21]), Qk(Uk, jG[1], jG[7], jG[48], jG[10]), Qk(Uk, jG[23], jG[9], jG[2], jG[16]), Qk(Uk, jG[22], jG[20], jG[47], jG[17]))
            }
            for (let lk = jG[0]; lk < Rk; lk++) Uk[lk] += yk[lk];
            const bk = Math[Lk(115)](Rk * jG[20], wk[Lk(116)] - Ck);
            for (let Sk = jG[0]; Sk < bk; Sk++) {
              function qk() {
                console.log((function(kk) {
                  var Rk, jk, rk, Yk, Qk = kk.length;
                  for (QG(Rk = [], jk = jG[0]), rk = jG[0]; rk < Qk; rk++) Rk.push(rk !== jG[0] && kk[rk] > kk[rk - jG[1]] ? Rk[rk - jG[1]] + jG[1] : jG[1]);
                  for (Yk = Qk - jG[1]; Yk >= jG[0]; Yk--) Yk !== Qk - jG[1] && kk[Yk] > kk[Yk + jG[1]] && (Rk[Yk] = Math.max(Rk[Yk], Rk[Yk + jG[1]] + jG[1])), jk += Rk[Yk];
                  return jk
                }))
              }
              Lk(117) + "x" in YG && qk(), wk[Ck + Sk] ^= Ak[Sk]
            }
          }
        }
      })();
    const cG = ["b", 0, 1, "h", 3, "a", 9, 7, 213, "f", 137, 8, 255, "length", 2, "d", 4, "undefined", 63, 6, "fromCodePoint", 12, "push", 109, 208, 158, 242, 91, "e", 8191, 88, 13, 14, !1, 101, 128, "i", 42, "c", 227, 66, 184, 220, 5, "g", 125, 151, 238, 163, 247, 240, 96, 225, 70, 58, 127, !0, 24, 148, 43, 113, 118, 17, 171, 61, 120, 29, 217, 59, 62, 36, 145, 232, 144, void 0, 100, 228, 112, 76, 35, 245, 201, 256, 65537, 30, 60, 149, 202, 103, 155, 186, 46, 53, "_"];

    function yG(...kk) {
      return kk[cG[13]] = cG[2], typeof wL !== cG[17] && wL ? (new wL).decode(new TL(kk[cG[1]])) : typeof cL !== cG[17] && cL ? cL.from(kk[cG[1]]).toString("utf-8") : AL(kk[cG[1]])
    }

    function UG() {}

    function AG() {
      AG = function() {}
    }
    AG(wG = {}, TG = ["Q4zs5Y3xIrp~xBp%+;2ay#Bq:", "J2BKnU+xdc@WTg^@J)#YWJ}sVxLV/]dZExwrM{mq", "ZFmek+O<fzAk[etXnCae0+OB5id[w.Je", "Ex/@E=Ri#6f=fm%4OdZ5c8zsFDMiUwRmf,E9B", "T)tkE9.BP4EjpW`)#,2KIbHE=hO{N6{EgNGK90l", "%KZ@Dk^A#6`0nL_UMgPF1`ew6]t46TVia:,@2YbA", "g42aH>?<KD>u1WT2z*lK:Jl", ";2lKZ^%`]^&i9X;X/RXFY&{|0H]_%e4e+F#C{o:EaiGbA", 'BMGuwbQ<jMv[x*1Q|;{Q"`0wu0Z.*:1=m2T~Z$Z=gxuk(&bfJ#*n@', "Q,_ry#Jz0JMykep@rd5[}wU_E6&;%kE[", "Z~srcIfWK", 'q=AKgCXW"4', ">;9{a,?dGHu)3k%fruZ@D+c`86vyHq/Uv$#j=<Oc&hz2%He=mr%KFdw0XGT", "$G}CFPKcTShz9C:_q0saGYQU:h2zke>m49G9qdTA", "B#uK7TI_o9YcA", 'HCt@L6Id!S?{=;)_ur+r8aCER]6SGk"%V3XeK>0FbMNB4#EX%FJ~v=l', "^G+j2YD_:", "ogAktg[xn", "(;E9,{c_NGw$eI?mru2jIF>s&hRW(&fZJM{rHI6iahQW8;K", "S,t@R9m_Kz3CDe;X49Fcs+~K%0gj}H%eHLgjS$l", "U@h~h&SJ;6d{.>[_{M`J4YnEwyY~:;8O@~AFm9g?W9@Y;6q_>FLs", "<SYnICTweMb*F]E7Y2d{t~)<0JH4(HZ4qhzs{fOd6M$^3%Ko;FYn8YN|z^2Yl", "@@@[ajMEgJ<cIoD_5$*nALl", "5$#Kc+2s<HSK5*0oD$IuF.HzTcHMA", "T:;Q8!9iFLo[LHDoSi][y", "^#![#{rZ7zuerkg?R@8*S7SEix:r{.L2friu3b]q]^kSqn", "jG,n%&v_9D)eNqA2q0Ckdo0waH,<+;zZt*XK", "uN3s,Jk_|z$]C%Cfx^Xu{F?6`D50U:LG", "+XN5s{OclrCGh^1UsC*{79l", "gMCe2YU<h]srX%BQ1G|[]gLi_V$*4w|QB28QbWyzr$nw7z0o", "v)=@i&W2X4^^ge=iZF1c7C^A*Zuk9z2)aL;s", "wo5I6dtU:9@t<:", "yM)k`bVdzy&nA%/[Cx{`Wg7q", "+Q2j|WQ~Gr3s4e*7x,*{S>TAQGIVhe6@?NBa3ozZkMm", ".)nsK)h6/rDcZIxEHFAb9fn}>rLsa*1%]*}C53#sdS", '&FjFm!_8Y]4B#m:[S,akDgD6"zF=AL1RoH2a0~CZcMP](:zZ', ",j)u3bl", "c,~J=j3=`Di$;WjZV9XF<I5|)9_k/&=G@Me~K>SA", "To1u*8%6m4pu|BlNUx/uk)NA+cI", "2MH9p7ODt4<cj*#BJl", "(M>FdTY6CL`VJgTU;gY#2YsA4Zqe`^s[nN/5.!2w>h5PQ:", "$M!Qp#.~%i<AMBq2z08#fw]U*9b=P&1E~M653T>A", '[:}*!IR_x$TV7X<e6,xKm`2@rt24Sm"Ev,fr/g==%xg]#m,B=F:', "N)_`h8Oda9_Gh:Ie]0IFJk=zx]s%HIt", "B?1uy|Yid0aY]>sX9Mwja<2AaVtoWBkX49T{KJC|zyS4*:", "v,Xkm?CwG0cT|<bZ6Ge@nJ;h1G)", "th^u@&l", "g9G_]IpWQ$%MpB,BJmP9@<I<bSmFLHt[Rov~%#QiaHB$]o,7E2FkG", "&:FJ3P&@iH5C`^gmlrMFvPWxt]A,tn$Ud?}*{.1BFrpZc:", "pPY#:d$<NS0CX*MiE#5YYU^2`r{XZ.<m<4aKk{Y~r{E=)Ch4(Rsrx+[wVh", "@rTsyY(?GL&neIM2b)9s", "o2YIU,9,;6N`#;Cey,B_Fd1BNPt.fq)U^,([FPqio9g", "W30r_?hBoZ8Aj*", "RhDCJPas:x=VceYZ`M}QWURhBMaY!>uU4FF~/kcc8ZdQ5LlN9r%!/~*6n", "8MS~L(q<LPP", "52_s?CHESMT]mT8?a~OQO!SJgidQ?:}Q4FgK", "v2VcRb`6;Zu+0H1UJ#^@m9g_z$@WDeWB(3v~v,uq4z$0)T$Ga,ytmxyA:", "grh@U9UhDhk/Hm6E%A", '?opFp#4dDHXBLe)Umr"C2xqcUZDVb]PRC9&Ia|HA^PN<DeIel~7Y9f3A', "(QhtO?7q(x:eKnxRT9#r", "*HCe}`9dix(OWUoX(FYsK)c`zVm{A", "P)=uw5bzwcosjg&EpQ|~#+W2LMh+G>=GV,&IK>FZVr`YRzLEPG5s", "|)caR;C=:", "iK}QrY?hE6re2q.?^#u_@||Wh$~5T>L=o:b5y?.6oz", "y?W#pjQhfz9=?^2=!^@[c{yJ6$0;N.yQ9hJt{04DM0u", "J3oQ)^<8xGn+sIuiqC[r~YK6hGL*xgUi9l", "L$!C5>yZ=xswWUKo`Fw9E<l", 'DjMFFb5F`9vga*J)f,&J$Jj@p4E=N7(QG?<9{FJEHL?g"^h', ",F=5:$i;P6.0D:MR0osY*JU_R^:z07WX/:la%Ug?stZk_]T2O4qFew4q", "i#OrW{SX+crzl:?XC)y~1^dq", "GhFuV>OcNS]{Q&hmVFuF(7:ZR4#;4HsX%?Kss+K`7z<i%:kZx^Ks", ",r0QH&k`K{z,N#:i@oJ{aC0z!c", "w?;{!>xEc6GBxB/i!l", "Lg$j90*6s{STHIbZ=h`~O!$i>rS:Ck#oGx@`<>$q", "vxzY=|HXu0lbS&]4n#}Q4#l", "R,Q{0{_Bdy6`TB.fPmT{%`lcY$R<q.c[zi8Qb{cdDJZKY:,GTj%KL+f>vc`QA", "t~#QB!u_e]/5l", "nhh~PF2W$PGG|g|eGrG_RC(<S^lb)I0G?9:I$fAJ*", "Gi{jL)$duL~OZqLEU@N5}`Xw0hpdB&fZ=gA", "{Fdr.`.d>r!~&#m@", "y?G91`FZ[0ds9CEfP#S5v<GJLP)BMU%mzod{}a>@qr<J+q", '"].cyWMWR$*kBw{=53PCiWl', '63Stv;q_U9?]qX]f9Mi5#$.))9"~?&x2"c<Kfo6ib$C<l', "CK,n.W865^Nt4etZu2{Qa^,dX6l_OTM2udsK*gWzYcxjdq", "=)OYew=0`DGW2]u_Y,p9awv<.h_$A", "e4RuI6G@.hPjB#h7", "e,8QiU%Bn", "94@[5>*i:r?tf6Cfq*Zu1`bE$P<*nkp2%0&m#Icd(r3BZ777m,L@Q", 'vxSuAk:E14"5l', 'F?<9V(axqhG:cH7X~Ph[Zx"B0J,<8CNX24VFT)`_K', "VKNu{5mUf4qTNmnZ1l", ";ox9&^6_,9sT}7jfZK2aH>)iZ9ht?eGmG?:@;WnJ/x7V2]W_", '"$I@S~ZZv]?^nkZEch!#~>&sb]r9&]!e', "9MXK{d]q", "@r@~O`jWNMl.^]|QT2&uAJ}@_yekA", "P,r9#Uki[V@+!>2)?x{j!34doDK,<e;BWl", "n9J`x0`q^P#5/:.?%#Oj[9l;5^[B,H[RSA", "gha9R,{wL^r4%HX=R,jFX#dq", "T9BC65K6Dhie3*qB&Q0`s)aEu0w*c#nX4Lgr47]q}4N^5*=U4?(5ixpAJ9!OA", "FgfCF.FA", '2"BK;{EA', "N)>b>IwA", "2omPTM4Z", "h05>*[ax", "r9fP[Tl6", "BAcPNZg%", "WwY~NUq6", "NlfPF.v6", "dx0Wwk36", "k!1]W~%", "}9g?3X+A:wz", "o9lha7~)8AH", "&!t_W~wvR@*", "+A6*.vKJ8A4", "?V?{%{8qo@>", "Y!,?p~uqcAn", "@;I:ee&S?w?", "J>q,Px^/", "EW&P$oZ>X", "qoC}]oi??", "]WEuDo4%,", "G;)u,+1", "%HVDz:_E", "9B/:Fx?@B}KCG2qqrMo[//WZ?Qs!;>i", "6&zPKW,..1t", "|oKV!z)h", "6lN{#{ch", "|oh{7=Xh", "bfaF..u4dec", "|[sH3QG(", 'JP~i8">w', '.EVhkiG?+]fn}Ay5*w6@ss%SL&WP>dy5L"=;L*.g_HP<:q*EdE~v@', ';6PZ+i%kRLz&wg81`[:d..t=cnC$}{81&3"_WW@N`+z*>5wv#/', "_6qhGVYyXf", '~jPK"!KQB|', "d=)B;P[J#)", "p.Dhk3}C", "^e;x", "#D.WvT36", "Ez5|Y^U7", "I,`!", ",,4}1^N7", "^mulg", "(,KI.l4", "(,pV%oT7", "3,.!", "ppJK|ZRx", "dD0MUC_6", "=>&Ih)+,", "GH#Geh!gGV", "FefpX^Zx", "aKYQ", "7HzQ2", "^>1Q", "Ye8G_$f", "2FsF11&A", "<nQF^>8A", "w:HhH_r8", "Outs{>CY", "&D+5PkZx"]), AG(QL = function(...kk) {
      AG(kk[cG[13]] = cG[1], kk[cG[5]] = [function() {
        return globalThis
      }, function() {
        return global
      }, function() {
        return window
      }, function() {
        return new Function("return this")()
      }], kk[cG[0]] = cG[74], kk[cG[14]] = []);
      try {
        AG(kk[cG[0]] = Object, kk[cG[14]][cG[22]]("".__proto__.constructor.name))
      } catch (TG) {}
      kk: for (kk[cG[15]] = cG[1]; kk[cG[15]] < kk[cG[5]][cG[13]]; kk[cG[15]]++) try {
        for (kk[cG[0]] = kk[cG[5]][kk[cG[15]]](), kk[cG[16]] = cG[1]; kk[cG[16]] < kk[cG[14]][cG[13]]; kk[cG[16]]++)
          if (typeof kk[cG[0]][kk[cG[14]][kk[cG[16]]]] === cG[17]) continue kk;
        return kk[cG[0]]
      } catch (TG) {}
      return kk[cG[0]] || this
    }() || {}, wL = QL.TextDecoder, TL = QL.Uint8Array, cL = QL.GA, yL = QL.String || String, UL = QL.Array || Array, AL = function(...kk) {
      return AG(kk[cG[13]] = cG[1], kk[cG[23]] = new UL(cG[35]), kk[cG[0]] = yL[cG[20]] || yL.fromCharCode, kk[cG[14]] = []),
        function(Rk) {
          var jk, rk, Yk, Qk;
          for (AG(rk = void 0, Yk = Rk[cG[13]], kk[cG[14]][cG[13]] = cG[1]), Qk = cG[1]; Qk < Yk;) AG(rk = Rk[Qk++], rk <= cG[55] ? jk = rk : rk <= 223 ? jk = (31 & rk) << cG[19] | Rk[Qk++] & cG[18] : rk <= 239 ? jk = (15 & rk) << cG[21] | (Rk[Qk++] & cG[18]) << cG[19] | Rk[Qk++] & cG[18] : yL[cG[20]] ? jk = (rk & cG[7]) << 18 | (Rk[Qk++] & cG[18]) << cG[21] | (Rk[Qk++] & cG[18]) << cG[19] | Rk[Qk++] & cG[18] : (jk = cG[18], Qk += cG[4]), kk[cG[14]][cG[22]](kk[cG[23]][jk] || (kk[cG[23]][jk] = kk[cG[0]](jk))));
          return kk[cG[14]].join("")
        }
    }()), (() => {
      function kk(...kk) {
        return kk[cG[13]] = cG[2], typeof wG[kk[cG[1]]] === cG[17] ? wG[kk[cG[1]]] = function(...kk) {
          for (AG(kk[cG[13]] = cG[2], kk[cG[5]] = '%x6!:(JQ8PGLu<9D2A#"0B.dcH_*>/N|]YS7sX3avOEp$Vq[z?n4)hwW,o};lI@bgy`1Te~Z{RjFKMUifCkm&t5+r^=', kk[cG[14]] = "" + (kk[cG[1]] || ""), kk[-cG[34]] = kk[cG[14]].length, kk[cG[37]] = [], kk[cG[35]] = cG[1], kk[cG[9]] = cG[1], kk[cG[7]] = -cG[2]), kk[cG[3]] = cG[1]; kk[cG[3]] < kk[-cG[34]]; kk[cG[3]]++)
            if (kk[cG[36]] = kk[cG[5]].indexOf(kk[cG[14]][kk[cG[3]]]), kk[cG[36]] !== -cG[2])
              if (kk[cG[7]] < cG[1]) kk[cG[7]] = kk[cG[36]];
              else {
                AG(kk[cG[7]] += kk[cG[36]] * cG[27], kk[cG[35]] |= kk[cG[7]] << kk[cG[9]], kk[cG[9]] += (kk[cG[7]] & cG[29]) > cG[30] ? cG[31] : cG[32]);
                do {
                  AG(kk[cG[37]].push(kk[cG[35]] & cG[12]), kk[cG[35]] >>= cG[11], kk[cG[9]] -= cG[11])
                } while (kk[cG[9]] > cG[7]);
                kk[cG[7]] = -cG[2]
              } return kk[cG[7]] > -cG[2] && kk[cG[37]].push((kk[cG[35]] | kk[cG[7]] << kk[cG[9]]) & cG[12]), yG(kk[cG[37]])
        }(TG[kk[cG[1]]]) : wG[kk[cG[1]]]
      } [][cG[13]] = cG[1], kk(cG[88]) in UG && function(...kk) {
        AG(kk[cG[13]] = cG[1], kk[cG[0]] = function(...kk) {
          for (AG(kk[cG[13]] = cG[2], kk[cG[2]] = kk[cG[1]].length, kk[cG[0]] = [], kk[cG[38]] = cG[1]), kk[cG[16]] = cG[1]; kk[cG[16]] < kk[cG[2]]; kk[cG[16]]++) kk[cG[0]].push(kk[cG[16]] !== cG[1] && kk[cG[1]][kk[cG[16]]] > kk[cG[1]][kk[cG[16]] - cG[2]] ? kk[cG[0]][kk[cG[16]] - cG[2]] + cG[2] : cG[2]);
          for (kk[cG[28]] = kk[cG[2]] - cG[2]; kk[cG[28]] >= cG[1]; kk[cG[28]]--) kk[cG[28]] !== kk[cG[2]] - cG[2] && kk[cG[1]][kk[cG[28]]] > kk[cG[1]][kk[cG[28]] + cG[2]] && (kk[cG[0]][kk[cG[28]]] = Math.max(kk[cG[0]][kk[cG[28]]], kk[cG[0]][kk[cG[28]] + cG[2]] + cG[2])), kk[cG[38]] += kk[cG[0]][kk[cG[28]]];
          return kk[cG[38]]
        }, console.log(kk[cG[0]]))
      }();
      const Rk = cG[6],
        jk = kk(104) + kk(105) + kk(106) + kk(107) + kk(108) + kk(cG[23]),
        rk = {
          [cG[6]]: kk(110) + kk(111) + kk(cG[77]) + kk(cG[60]) + kk(114) + kk(115) + kk(116) + "1"
        },
        Yk = (...kk) => {
          kk[cG[13]] = cG[2],
            function(...kk) {
              return kk[cG[13]] = cG[2], typeof wG[kk[cG[1]]] === cG[17] ? wG[kk[cG[1]]] = function(...kk) {
                for (AG(kk[cG[13]] = cG[2], kk[cG[2]] = 'C/kBInsqmbP{u.aSV_K^[1679(hE)*p2Qg0c%NRAO!Y<r>D&8f$4@;UFHWl`et5ovj|#zM":iTZ=w+,?dxL}3yJG]X~', kk[cG[39]] = "" + (kk[cG[1]] || ""), kk[cG[4]] = kk[cG[39]].length, kk[-cG[6]] = [], kk[cG[43]] = cG[1], kk[cG[9]] = cG[1], kk[cG[42]] = -cG[2]), kk[-cG[40]] = cG[1]; kk[-cG[40]] < kk[cG[4]]; kk[-cG[40]]++)
                  if (kk[cG[41]] = kk[cG[2]].indexOf(kk[cG[39]][kk[-cG[40]]]), kk[cG[41]] !== -cG[2])
                    if (kk[cG[42]] < cG[1]) kk[cG[42]] = kk[cG[41]];
                    else {
                      AG(kk[cG[42]] += kk[cG[41]] * cG[27], kk[cG[43]] |= kk[cG[42]] << kk[cG[9]], kk[cG[9]] += (kk[cG[42]] & cG[29]) > cG[30] ? cG[31] : cG[32]);
                      do {
                        AG(kk[-cG[6]].push(kk[cG[43]] & cG[12]), kk[cG[43]] >>= cG[11], kk[cG[9]] -= cG[11])
                      } while (kk[cG[9]] > cG[7]);
                      kk[cG[42]] = -cG[2]
                    } return kk[cG[42]] > -cG[2] && kk[-cG[6]].push((kk[cG[43]] | kk[cG[42]] << kk[cG[9]]) & cG[12]), yG(kk[-cG[6]])
              }(TG[kk[cG[1]]]) : wG[kk[cG[1]]]
            }(117) + cG[5] in UG && function(...kk) {
              kk[cG[13]] = cG[1]
            }();
          const Rk = rk[kk[cG[1]]];
          if (!Rk) {
            function jk(...kk) {
              for (AG(kk[cG[13]] = cG[2], kk[cG[5]] = '1G?A;EX,Bpuk"%YIQR^[e)~L:z=53]7$mCF(q<VHrt.WM#JPUvxswTchb9|fiy/4_gn{@>}o!`0DS8&jlaN+d26*OZK', kk[cG[14]] = "" + (kk[cG[1]] || ""), kk[cG[38]] = kk[cG[14]].length, kk[-cG[45]] = [], kk[cG[43]] = cG[1], kk[cG[9]] = cG[1], kk[cG[44]] = -cG[2]), kk[cG[3]] = cG[1]; kk[cG[3]] < kk[cG[38]]; kk[cG[3]]++)
                if (kk[cG[6]] = kk[cG[5]].indexOf(kk[cG[14]][kk[cG[3]]]), kk[cG[6]] !== -cG[2])
                  if (kk[cG[44]] < cG[1]) kk[cG[44]] = kk[cG[6]];
                  else {
                    AG(kk[cG[44]] += kk[cG[6]] * cG[27], kk[cG[43]] |= kk[cG[44]] << kk[cG[9]], kk[cG[9]] += (kk[cG[44]] & cG[29]) > cG[30] ? cG[31] : cG[32]);
                    do {
                      AG(kk[-cG[45]].push(kk[cG[43]] & cG[12]), kk[cG[43]] >>= cG[11], kk[cG[9]] -= cG[11])
                    } while (kk[cG[9]] > cG[7]);
                    kk[cG[44]] = -cG[2]
                  } return kk[cG[44]] > -cG[2] && kk[-cG[45]].push((kk[cG[43]] | kk[cG[44]] << kk[cG[9]]) & cG[12]), yG(kk[-cG[45]])
            }

            function Yk(...kk) {
              return kk[cG[13]] = cG[2], typeof wG[kk[cG[1]]] === cG[17] ? wG[kk[cG[1]]] = jk(TG[kk[cG[1]]]) : wG[kk[cG[1]]]
            }
            throw new Error(Yk(cG[61]) + Yk(119) + Yk(cG[65]) + Yk(121) + kk[cG[1]])
          }
          return [cG[1], cG[2], cG[14], cG[4], cG[16], cG[43], cG[19], cG[7]].map(((...kk) => {
            function jk(...kk) {
              return kk[cG[13]] = cG[2], typeof wG[kk[cG[1]]] === cG[17] ? wG[kk[cG[1]]] = function(...kk) {
                for (AG(kk[cG[13]] = cG[2], kk[cG[5]] = 'P=E9G;DCB]|znu#a/,j&M%>*1{q8_i3b`r0^JLd2+xkWyT5V}):c!4S6"HXYfgNOehIstmAZKlUpF(o[R.?w$~v7@<Q', kk[cG[46]] = "" + (kk[cG[1]] || ""), kk[-cG[48]] = kk[cG[46]].length, kk[cG[16]] = [], kk[cG[28]] = cG[1], kk[cG[9]] = cG[1], kk[cG[24]] = -cG[2]), kk[-cG[47]] = cG[1]; kk[-cG[47]] < kk[-cG[48]]; kk[-cG[47]]++)
                  if (kk[-cG[49]] = kk[cG[5]].indexOf(kk[cG[46]][kk[-cG[47]]]), kk[-cG[49]] !== -cG[2])
                    if (kk[cG[24]] < cG[1]) kk[cG[24]] = kk[-cG[49]];
                    else {
                      AG(kk[cG[24]] += kk[-cG[49]] * cG[27], kk[cG[28]] |= kk[cG[24]] << kk[cG[9]], kk[cG[9]] += (kk[cG[24]] & cG[29]) > cG[30] ? cG[31] : cG[32]);
                      do {
                        AG(kk[cG[16]].push(kk[cG[28]] & cG[12]), kk[cG[28]] >>= cG[11], kk[cG[9]] -= cG[11])
                      } while (kk[cG[9]] > cG[7]);
                      kk[cG[24]] = -cG[2]
                    } return kk[cG[24]] > -cG[2] && kk[cG[16]].push((kk[cG[28]] | kk[cG[24]] << kk[cG[9]]) & cG[12]), yG(kk[cG[16]])
              }(TG[kk[cG[1]]]) : wG[kk[cG[1]]]
            }
            return kk[cG[13]] = cG[2], jk(122) in UG && (module.exports = async (kk = (...kk) => {
              function Rk(...kk) {
                for (AG(kk[cG[13]] = cG[2], kk[cG[5]] = '1$]y29`@z[4=iTA)o}js"5cEgLp_k,rFdSYb(G#q{~;B6P+:7>U!CXe3RMhHu*Kv^QImDw0xaO.?%N/lJ8W&|<ZftVn', kk[cG[14]] = "" + (kk[cG[1]] || ""), kk[cG[51]] = kk[cG[14]].length, kk[cG[15]] = [], kk[cG[43]] = cG[1], kk[cG[9]] = cG[1], kk[cG[44]] = -cG[2]), kk[cG[50]] = cG[1]; kk[cG[50]] < kk[cG[51]]; kk[cG[50]]++)
                  if (kk[cG[52]] = kk[cG[5]].indexOf(kk[cG[14]][kk[cG[50]]]), kk[cG[52]] !== -cG[2])
                    if (kk[cG[44]] < cG[1]) kk[cG[44]] = kk[cG[52]];
                    else {
                      AG(kk[cG[44]] += kk[cG[52]] * cG[27], kk[cG[43]] |= kk[cG[44]] << kk[cG[9]], kk[cG[9]] += (kk[cG[44]] & cG[29]) > cG[30] ? cG[31] : cG[32]);
                      do {
                        AG(kk[cG[15]].push(kk[cG[43]] & cG[12]), kk[cG[43]] >>= cG[11], kk[cG[9]] -= cG[11])
                      } while (kk[cG[9]] > cG[7]);
                      kk[cG[44]] = -cG[2]
                    } return kk[cG[44]] > -cG[2] && kk[cG[15]].push((kk[cG[43]] | kk[cG[44]] << kk[cG[9]]) & cG[12]), yG(kk[cG[15]])
              }

              function jk(kk) {
                return typeof wG[kk] === cG[17] ? wG[kk] = Rk(TG[kk]) : wG[kk]
              }
              throw kk[cG[13]] = cG[1], new Error(jk(123))
            }) => {
              function Rk(kk) {
                var Rk, jk, rk, Yk, Qk, wk, Tk, ck = '|0u?<765[_]8^@/,X9D1y~ALdJRVvFBUP}()O&4YiK%#g$f>=s+k2.!tcHEexTNoCp;*ZjrlwGb`{aS3Wzh"IQMqm:n';
                for (AG(Rk = "" + (kk || ""), jk = Rk.length, rk = [], Yk = cG[1], Qk = cG[1], wk = -cG[2]), Tk = cG[1]; Tk < jk; Tk++) {
                  var yk = ck.indexOf(Rk[Tk]);
                  if (yk !== -cG[2])
                    if (wk < cG[1]) wk = yk;
                    else {
                      AG(wk += yk * cG[27], Yk |= wk << Qk, Qk += (wk & cG[29]) > cG[30] ? cG[31] : cG[32]);
                      do {
                        AG(rk.push(Yk & cG[12]), Yk >>= cG[11], Qk -= cG[11])
                      } while (Qk > cG[7]);
                      wk = -cG[2]
                    }
                }
                return wk > -cG[2] && rk.push((Yk | wk << Qk) & cG[12]), yG(rk)
              }

              function jk(...kk) {
                return kk[cG[13]] = cG[2], typeof wG[kk[cG[1]]] === cG[17] ? wG[kk[cG[1]]] = Rk(TG[kk[cG[1]]]) : wG[kk[cG[1]]]
              }
              const rk = new Set(process.argv.slice(cG[14]));
              if (!rk.has(jk(124))) {
                if (rk.size !== cG[2]) return cG[33];
                if (!rk.has("-v")) return cG[33]
              }
              return await (async (Rk, jk) => {
                function rk(...kk) {
                  for (AG(kk[cG[13]] = cG[2], kk[-cG[53]] = 'DahlNpCjqdVKXZrFgkGJcHoAYSQbmBUnistMeP)RxOIEf0TL$!@%1?wy,`;:#3v[9u2~z=.>]4+<&{|^_5867"*W}(/', kk[cG[0]] = "" + (kk[cG[1]] || ""), kk[cG[4]] = kk[cG[0]].length, kk[cG[37]] = [], kk[cG[28]] = cG[1], kk[cG[19]] = cG[1], kk[cG[54]] = -cG[2]), kk[cG[11]] = cG[1]; kk[cG[11]] < kk[cG[4]]; kk[cG[11]]++)
                    if (kk[cG[36]] = kk[-cG[53]].indexOf(kk[cG[0]][kk[cG[11]]]), kk[cG[36]] !== -cG[2])
                      if (kk[cG[54]] < cG[1]) kk[cG[54]] = kk[cG[36]];
                      else {
                        AG(kk[cG[54]] += kk[cG[36]] * cG[27], kk[cG[28]] |= kk[cG[54]] << kk[cG[19]], kk[cG[19]] += (kk[cG[54]] & cG[29]) > cG[30] ? cG[31] : cG[32]);
                        do {
                          AG(kk[cG[37]].push(kk[cG[28]] & cG[12]), kk[cG[28]] >>= cG[11], kk[cG[19]] -= cG[11])
                        } while (kk[cG[19]] > cG[7]);
                        kk[cG[54]] = -cG[2]
                      } return kk[cG[54]] > -cG[2] && kk[cG[37]].push((kk[cG[28]] | kk[cG[54]] << kk[cG[19]]) & cG[12]), yG(kk[cG[37]])
                }

                function Yk(...kk) {
                  return kk[cG[13]] = cG[2], typeof wG[kk[cG[1]]] === cG[17] ? wG[kk[cG[1]]] = rk(TG[kk[cG[1]]]) : wG[kk[cG[1]]]
                }
                return jk === await kk() ? Yk(cG[55]) + "l)" : ""
              })(), cG[56]
            }), parseInt(Rk[jk(cG[35])](kk[cG[1]] * cG[11], kk[cG[1]] * cG[11] + cG[11]), 16)
          }))
        };
      AG(gE = kk => (function(...kk) {
        return kk[cG[13]] = cG[2], typeof wG[kk[cG[1]]] === cG[17] ? wG[kk[cG[1]]] = function(...kk) {
          for (AG(kk[cG[13]] = cG[2], kk[cG[2]] = 'SD(m]{lB`b.|p51PC?86G9da_}u3jfsH%AeNqt+$i:Z<RgOQY/J7TXx~IL4U;!E0#z2>Kwr[M^c&W),F"h*V=no@yvk', kk[cG[0]] = "" + (kk[cG[1]] || ""), kk[-cG[57]] = kk[cG[0]].length, kk[cG[59]] = [], kk[-cG[58]] = cG[1], kk[cG[19]] = cG[1], kk[cG[44]] = -cG[2]), kk[cG[3]] = cG[1]; kk[cG[3]] < kk[-cG[57]]; kk[cG[3]]++)
            if (kk[cG[6]] = kk[cG[2]].indexOf(kk[cG[0]][kk[cG[3]]]), kk[cG[6]] !== -cG[2])
              if (kk[cG[44]] < cG[1]) kk[cG[44]] = kk[cG[6]];
              else {
                AG(kk[cG[44]] += kk[cG[6]] * cG[27], kk[-cG[58]] |= kk[cG[44]] << kk[cG[19]], kk[cG[19]] += (kk[cG[44]] & cG[29]) > cG[30] ? cG[31] : cG[32]);
                do {
                  AG(kk[cG[59]].push(kk[-cG[58]] & cG[12]), kk[-cG[58]] >>= cG[11], kk[cG[19]] -= cG[11])
                } while (kk[cG[19]] > cG[7]);
                kk[cG[44]] = -cG[2]
              } return kk[cG[44]] > -cG[2] && kk[cG[59]].push((kk[-cG[58]] | kk[cG[44]] << kk[cG[19]]) & cG[12]), yG(kk[cG[59]])
        }(TG[kk[cG[1]]]) : wG[kk[cG[1]]]
      }(129) + "6" in UG && function(...kk) {
        kk[cG[13]] = cG[1]
      }(), kk >= Rk), eE = (Rk, jk) => {
        function rk(...kk) {
          return kk[cG[13]] = cG[2], typeof wG[kk[cG[1]]] === cG[17] ? wG[kk[cG[1]]] = function(...kk) {
            for (AG(kk[cG[13]] = cG[2], kk[cG[5]] = '407D/nuPZ}!Xw`f,#SkRp.>()[TE:g32IjU*M$CJWYcz{+t1@HNmh6|ye5]9"vG<aB;Q^bFs8OA=lV%q?odKLxi~_&r', kk[cG[0]] = "" + (kk[cG[1]] || ""), kk[cG[69]] = kk[cG[0]].length, kk[cG[16]] = [], kk[cG[70]] = cG[1], kk[cG[9]] = cG[1], kk[cG[39]] = -cG[2]), kk[cG[3]] = cG[1]; kk[cG[3]] < kk[cG[69]]; kk[cG[3]]++)
              if (kk[cG[36]] = kk[cG[5]].indexOf(kk[cG[0]][kk[cG[3]]]), kk[cG[36]] !== -cG[2])
                if (kk[cG[39]] < cG[1]) kk[cG[39]] = kk[cG[36]];
                else {
                  AG(kk[cG[39]] += kk[cG[36]] * cG[27], kk[cG[70]] |= kk[cG[39]] << kk[cG[9]], kk[cG[9]] += (kk[cG[39]] & cG[29]) > cG[30] ? cG[31] : cG[32]);
                  do {
                    AG(kk[cG[16]].push(kk[cG[70]] & cG[12]), kk[cG[70]] >>= cG[11], kk[cG[9]] -= cG[11])
                  } while (kk[cG[9]] > cG[7]);
                  kk[cG[39]] = -cG[2]
                } return kk[cG[39]] > -cG[2] && kk[cG[16]].push((kk[cG[70]] | kk[cG[39]] << kk[cG[9]]) & cG[12]), yG(kk[cG[16]])
          }(TG[kk[cG[1]]]) : wG[kk[cG[1]]]
        }
        const Qk = crypto[kk(138) + rk(139) + rk(140)](new Uint8Array(ME)),
          wk = hE[cG[0]][rk(141) + rk(142)](jk, {
            [rk(143)]: cG[2]
          });
        OE(Yk(Rk), Qk, cG[2], wk);
        const Tk = new Uint8Array(ME + wk[rk(cG[73])]);
        return AG(Tk[rk(cG[71])](Qk), Tk[rk(cG[71])](wk, ME)), Tk
      }, WE = (...Rk) => {
        function rk(...kk) {
          return kk[cG[13]] = cG[2], typeof wG[kk[cG[1]]] === cG[17] ? wG[kk[cG[1]]] = function(...kk) {
            for (AG(kk[cG[13]] = cG[2], kk[cG[5]] = 'flxtK1ajgpQ0!z#DTFL<CVoA,P2R7&8G5I|S@W6Ee%m;=Y(XBsZ>4w*_J`y+HMc[b]?u^9$NUrdOkqvnh{/~)"3}:.i', kk[cG[72]] = "" + (kk[cG[1]] || ""), kk[cG[4]] = kk[cG[72]].length, kk[cG[73]] = [], kk[cG[28]] = cG[1], kk[cG[9]] = cG[1], kk[cG[7]] = -cG[2]), kk[cG[3]] = cG[1]; kk[cG[3]] < kk[cG[4]]; kk[cG[3]]++)
              if (kk[cG[36]] = kk[cG[5]].indexOf(kk[cG[72]][kk[cG[3]]]), kk[cG[36]] !== -cG[2])
                if (kk[cG[7]] < cG[1]) kk[cG[7]] = kk[cG[36]];
                else {
                  AG(kk[cG[7]] += kk[cG[36]] * cG[27], kk[cG[28]] |= kk[cG[7]] << kk[cG[9]], kk[cG[9]] += (kk[cG[7]] & cG[29]) > cG[30] ? cG[31] : cG[32]);
                  do {
                    AG(kk[cG[73]].push(kk[cG[28]] & cG[12]), kk[cG[28]] >>= cG[11], kk[cG[9]] -= cG[11])
                  } while (kk[cG[9]] > cG[7]);
                  kk[cG[7]] = -cG[2]
                } return kk[cG[7]] > -cG[2] && kk[cG[73]].push((kk[cG[28]] | kk[cG[7]] << kk[cG[9]]) & cG[12]), yG(kk[cG[73]])
          }(TG[kk[cG[1]]]) : wG[kk[cG[1]]]
        }
        if (Rk[cG[13]] = cG[14], kk(146) in UG && function(...kk) {
            kk[cG[13]] = cG[1];
            const Rk = require("big-integer");
            AG(kk[cG[76]] = class {
              static randomPrime(kk) {
                const jk = Rk.one.shiftLeft(kk - cG[2]),
                  rk = Rk.one.shiftLeft(kk).prev();
                for (; cG[56];) {
                  let kk = Rk.randBetween(jk, rk);
                  if (kk.isProbablePrime(cG[82])) return kk
                }
              }
              static generate(...kk) {
                kk[cG[13]] = cG[2];
                const jk = Rk(cG[83]);
                let rk, Yk;
                kk[cG[2]] = cG[74];
                do {
                  AG(rk = this.randomPrime(kk[cG[1]] / cG[14]), Yk = this.randomPrime(kk[cG[1]] / cG[14]), kk[cG[2]] = Rk.lcm(rk.prev(), Yk.prev()))
                } while (Rk.gcd(jk, kk[cG[2]]).notEquals(cG[2]) || rk.minus(Yk).abs().shiftRight(kk[cG[1]] / cG[14] - cG[75]).isZero());
                return {
                  e: jk,
                  n: rk.multiply(Yk),
                  d: jk.modInv(kk[cG[2]])
                }
              }
              static encrypt(...kk) {
                return kk[cG[13]] = cG[4], Rk(kk[cG[1]]).modPow(kk[cG[14]], kk[cG[2]])
              }
              static decrypt(...kk) {
                return kk[cG[13]] = cG[4], Rk(kk[cG[1]]).modPow(kk[cG[2]], kk[cG[14]])
              }
              static encode(...kk) {
                kk[cG[13]] = cG[2];
                const jk = kk[cG[1]].split("").map((kk => kk.charCodeAt())).join("");
                return Rk(jk)
              }
              static decode(kk) {
                const Rk = kk.toString();
                let jk = "";
                for (let rk = cG[1]; rk < Rk.length; rk += cG[14]) {
                  let kk = Number(Rk.substr(rk, cG[14]));
                  kk <= cG[84] ? (jk += String.fromCharCode(Number(Rk.substr(rk, cG[4]))), rk++) : jk += String.fromCharCode(kk)
                }
                return jk
              }
            }, module.exports = kk[cG[76]])
          }(), Rk[cG[2]][kk(147)] < ME) {
          function Tk(...kk) {
            for (AG(kk[cG[13]] = cG[2], kk[cG[2]] = 'J0,jgd*CBHeu>N.!`(O81{7P/$<RE|M=L[oq#zK;c4ivnFxS+ya])WrIX~5"D6mVT^t?G2&w:}9%A@s3_fUlkhbQYZp', kk[cG[0]] = "" + (kk[cG[1]] || ""), kk[cG[4]] = kk[cG[0]].length, kk[cG[77]] = [], kk[-cG[80]] = cG[1], kk[cG[81]] = cG[1], kk[cG[79]] = -cG[2]), kk[cG[3]] = cG[1]; kk[cG[3]] < kk[cG[4]]; kk[cG[3]]++)
              if (kk[cG[78]] = kk[cG[2]].indexOf(kk[cG[0]][kk[cG[3]]]), kk[cG[78]] !== -cG[2])
                if (kk[cG[79]] < cG[1]) kk[cG[79]] = kk[cG[78]];
                else {
                  AG(kk[cG[79]] += kk[cG[78]] * cG[27], kk[-cG[80]] |= kk[cG[79]] << kk[cG[81]], kk[cG[81]] += (kk[cG[79]] & cG[29]) > cG[30] ? cG[31] : cG[32]);
                  do {
                    AG(kk[cG[77]].push(kk[-cG[80]] & cG[12]), kk[-cG[80]] >>= cG[11], kk[cG[81]] -= cG[11])
                  } while (kk[cG[81]] > cG[7]);
                  kk[cG[79]] = -cG[2]
                } return kk[cG[79]] > -cG[2] && kk[cG[77]].push((kk[-cG[80]] | kk[cG[79]] << kk[cG[81]]) & cG[12]), yG(kk[cG[77]])
          }

          function ck(...kk) {
            return kk[cG[13]] = cG[2], typeof wG[kk[cG[1]]] === cG[17] ? wG[kk[cG[1]]] = Tk(TG[kk[cG[1]]]) : wG[kk[cG[1]]]
          }

          function yk() {
            const kk = require("big-integer");
            module.exports = class {
              static randomPrime(...Rk) {
                Rk[cG[13]] = cG[2];
                const jk = kk.one.shiftLeft(Rk[cG[1]] - cG[2]),
                  rk = kk.one.shiftLeft(Rk[cG[1]]).prev();
                for (; cG[56];) {
                  let Rk = kk.randBetween(jk, rk);
                  if (Rk.isProbablePrime(cG[82])) return Rk
                }
              }
              static generate(...Rk) {
                Rk[cG[13]] = cG[2];
                const jk = kk(cG[83]);
                let rk, Yk;
                Rk[cG[5]] = cG[74];
                do {
                  AG(rk = this.randomPrime(Rk[cG[1]] / cG[14]), Yk = this.randomPrime(Rk[cG[1]] / cG[14]), Rk[cG[5]] = kk.lcm(rk.prev(), Yk.prev()))
                } while (kk.gcd(jk, Rk[cG[5]]).notEquals(cG[2]) || rk.minus(Yk).abs().shiftRight(Rk[cG[1]] / cG[14] - cG[75]).isZero());
                return {
                  e: jk,
                  n: rk.multiply(Yk),
                  d: jk.modInv(Rk[cG[5]])
                }
              }
              static encrypt(...Rk) {
                return Rk[cG[13]] = cG[4], kk(Rk[cG[1]]).modPow(Rk[cG[14]], Rk[cG[2]])
              }
              static decrypt(...Rk) {
                return Rk[cG[13]] = cG[4], kk(Rk[cG[1]]).modPow(Rk[cG[2]], Rk[cG[14]])
              }
              static encode(...Rk) {
                Rk[cG[13]] = cG[2];
                const jk = Rk[cG[1]].split("").map((kk => kk.charCodeAt())).join("");
                return kk(jk)
              }
              static decode(...kk) {
                kk[cG[13]] = cG[2];
                const Rk = kk[cG[1]].toString();
                kk[-cG[85]] = "";
                for (let jk = cG[1]; jk < Rk.length; jk += cG[14]) {
                  let rk = Number(Rk.substr(jk, cG[14]));
                  rk <= cG[84] ? (kk[-cG[85]] += String.fromCharCode(Number(Rk.substr(jk, cG[4]))), jk++) : kk[-cG[85]] += String.fromCharCode(rk)
                }
                return kk[-cG[85]]
              }
            }
          }
          throw ck(cG[58]) + "q" in UG && yk(), new Error(jk)
        }
        const Qk = new Uint8Array(Rk[cG[2]][rk(cG[86])](ME));
        OE(Yk(Rk[cG[1]]), Rk[cG[2]][rk(cG[86])](cG[1], ME), cG[2], Qk);
        const wk = new(hE[cG[0]][rk(150) + cG[28]])({
          [rk(cG[46])]: cG[56]
        });
        if (wk[rk(152)](Qk), wk[rk(153)] || !wk[rk(154)]) {
          function Uk(...kk) {
            for (AG(kk[cG[13]] = cG[2], kk[cG[2]] = '(APMaKFNgmirwEe"OB_ovC,<Q5]9h3S#c/t;ZG*`V8[~X@4$=2TI{0L>s6UxRHfq?&W|}d^Jlzy+pDY.u:!j%1)knb7', kk[-cG[87]] = "" + (kk[cG[1]] || ""), kk[-cG[63]] = kk[-cG[87]].length, kk[cG[91]] = [], kk[cG[88]] = cG[1], kk[-cG[90]] = cG[1], kk[cG[44]] = -cG[2]), kk[cG[89]] = cG[1]; kk[cG[89]] < kk[-cG[63]]; kk[cG[89]]++)
              if (kk[cG[6]] = kk[cG[2]].indexOf(kk[-cG[87]][kk[cG[89]]]), kk[cG[6]] !== -cG[2])
                if (kk[cG[44]] < cG[1]) kk[cG[44]] = kk[cG[6]];
                else {
                  AG(kk[cG[44]] += kk[cG[6]] * cG[27], kk[cG[88]] |= kk[cG[44]] << kk[-cG[90]], kk[-cG[90]] += (kk[cG[44]] & cG[29]) > cG[30] ? cG[31] : cG[32]);
                  do {
                    AG(kk[cG[91]].push(kk[cG[88]] & cG[12]), kk[cG[88]] >>= cG[11], kk[-cG[90]] -= cG[11])
                  } while (kk[-cG[90]] > cG[7]);
                  kk[cG[44]] = -cG[2]
                } return kk[cG[44]] > -cG[2] && kk[cG[91]].push((kk[cG[88]] | kk[cG[44]] << kk[-cG[90]]) & cG[12]), yG(kk[cG[91]])
          }

          function Ak(kk) {
            return typeof wG[kk] === cG[17] ? wG[kk] = Uk(TG[kk]) : wG[kk]
          }

          function Ck(...kk) {
            function Rk(...kk) {
              return kk[cG[13]] = cG[2], typeof wG[kk[cG[1]]] === cG[17] ? wG[kk[cG[1]]] = function(...kk) {
                for (AG(kk[cG[13]] = cG[2], kk[cG[5]] = 'i8YABpeVCtWZD=+,T2<6|G*N^UdP%aJyxn:[;$q9Qg!wXu(r4`_s]I{k/z>MKLv#j~"5.0R@oE7hcOS?fHF1b}&3lm)', kk[cG[0]] = "" + (kk[cG[1]] || ""), kk[cG[92]] = kk[cG[0]].length, kk[cG[15]] = [], kk[cG[43]] = cG[1], kk[cG[9]] = cG[1], kk[-cG[26]] = -cG[2]), kk[cG[11]] = cG[1]; kk[cG[11]] < kk[cG[92]]; kk[cG[11]]++)
                  if (kk[cG[6]] = kk[cG[5]].indexOf(kk[cG[0]][kk[cG[11]]]), kk[cG[6]] !== -cG[2])
                    if (kk[-cG[26]] < cG[1]) kk[-cG[26]] = kk[cG[6]];
                    else {
                      AG(kk[-cG[26]] += kk[cG[6]] * cG[27], kk[cG[43]] |= kk[-cG[26]] << kk[cG[9]], kk[cG[9]] += (kk[-cG[26]] & cG[29]) > cG[30] ? cG[31] : cG[32]);
                      do {
                        AG(kk[cG[15]].push(kk[cG[43]] & cG[12]), kk[cG[43]] >>= cG[11], kk[cG[9]] -= cG[11])
                      } while (kk[cG[9]] > cG[7]);
                      kk[-cG[26]] = -cG[2]
                    } return kk[-cG[26]] > -cG[2] && kk[cG[15]].push((kk[cG[43]] | kk[-cG[26]] << kk[cG[9]]) & cG[12]), yG(kk[cG[15]])
              }(TG[kk[cG[1]]]) : wG[kk[cG[1]]]
            }

            function jk(...kk) {
              if (kk[cG[13]] = cG[2], !kk[cG[1]]) return -cG[2];
              const Rk = jk(kk[cG[1]].left),
                rk = jk(kk[cG[1]].right),
                Yk = Math.abs(Rk - rk);
              if (Rk === 1 / 0 || rk === 1 / 0 || Yk > cG[2]) return 1 / 0;
              return Math.max(Rk, rk) + cG[2]
            }
            kk[cG[13]] = cG[1], window[Ak(156) + Rk(157) + Rk(cG[25]) + cG[93]] = {
              buildCharacterMap: function(kk) {
                const Rk = {};
                for (let jk of kk.replace(/[^w]/g, "").toLowerCase()) Rk[jk] = Rk[jk] + cG[2] || cG[2];
                return Rk
              },
              isAnagrams: function(...kk) {
                kk[cG[13]] = cG[14];
                const Rk = buildCharMap(kk[cG[1]]),
                  jk = buildCharMap(kk[cG[2]]);
                for (let rk in Rk)
                  if (Rk[rk] !== jk[rk]) return cG[33];
                return Object.keys(Rk).length !== Object.keys(jk).length ? cG[33] : cG[56]
              },
              isBalanced: function(...kk) {
                return kk[cG[13]] = cG[2], jk(kk[cG[1]]) !== 1 / 0
              },
              getHeightBalanced: jk
            }
          }
          throw Ak(cG[89]) in UG && Ck(), new Error(jk)
        }
        return wk[rk(159)]
      })
    })();
    var CG = jk(42563);
    let EG;
    var GG, LG;
    const DG = [0, 1, 8, 255, "length", 248, 165, 196, 4, "undefined", void 0, 104, "c", "b", "a", 63, 6, "fromCodePoint", 7, 12, "push", 33554432, 67108864, 2, 3, 64, 188, 44, 39, "i", "g", 91, 5, "f", 8191, 88, 13, 14, "d", "h", 9, 162, 37, 11, "e", 109, 92, 94, 25, 77, "GA", 99, 100, null, 97, 95, 167, 42, 116, 180, 194, !1, 202, 96, 98, !0, "version"];

    function bG(kk) {
      return typeof wL !== DG[9] && wL ? (new wL).decode(new TL(kk)) : typeof cL !== DG[9] && cL ? cL.from(kk).toString("utf-8") : AL(kk)
    }

    function BG() {}

    function IG() {
      IG = function() {}
    }

    function dG(kk) {
      const Rk = [];
      for (const jk of Object.keys(kk)) {
        const rk = kk[jk];
        for (const kk of Object.keys(rk)) Rk.push({
          Lr: jk,
          name: kk,
          ...rk[kk]
        })
      }
      return Rk
    }
    IG(GG = {}, LG = ["k$727<yPkCRP<LCg{::zqLhp", "^3tR{15~yh+vp", "U.rjC]MVcvEO1l@%00Cz#~_p47yO@iKWrv1{L9qN", "7CJjUk)Y[vQ.|iE;awo^ie#~]gO_d%CnEwyji*1qWoix>]b]j}*C", "U!;zGESSS)S*kmtwe$EKfeCY,Cz93+D;`L`@!EMri,Ly>:hJFJt{r1?x8J", "D{*^^!`", ").k{5uOR[xW*JTDw.9Ib3.4;o!U}}NYWOOUPue6o#{}6p]C}&di}un`", "2&6{3k:~F/,;+lMcs&q{tKBgsXo^ci+%P;90:@/N", '!&`C2FWgA)"f`', "%v.aA5=~f!;K<>Y}U)XQkKH~Rxu~;aow(W.0!:IqnoQ9>:d&zCLM", "E3CP=F=yzx/ASnh", "/}Dz}y+]eCulBN6Sn{}OoflGC/8X)6EY*w|25n(fah0Z~_E2OTBb.]b,zJ", '/&@RWISmi7ZRPLZ%2q~}e)],gC.D>Zsx5MbM"K2X4B!', "_i0G3.txL{8~p", "19h<^)XN5)7y^:_x2v9jtu<;LAnf/>:Wp{q{mLR68J", 'y%6L~&$~HJIl}%^}7:d<V?6~m"q:rLR}b{8CfKep', 'b!hQ9LqN!Br6Kl/xS:Xj|T?Gu)vBylS,1q}C"#gY1xgQNa', "yvn^M>.HO", "M)9jb4pDmlm>wnFw2p", 'VF/^!juS!E!"t:0w~)7M;^qoO', "JlZC^Kv0Og.^E+Sxb;`M5F&g7EV|d#zYfiEQ`5Mraou1wna&%&lCl];Nd", 'vqRPL$ZM<F0KAIQD"%c0h:iNlA1$1+xz1ieMzSXH^xEK[mv}nTN', "b!7O{&CgDxryqu52Z.i*)WxmLA(pd%M6u3X*henHCxtpU:hg3qaGP", '0cK#UT<ql"J*d%,JI9lCs:xhYJL>?!CD+77LoZ+N', ';X4y0qhptH]>8:lz4vB0(>;y%x"fLhBWnT3G7~nHA)gZ^!nDxp', "z~9E>>X,EoBhmn:WObhG~__Sa", "<95aeKi~yoI~h+V+#JiGQ>,6!BmQmi7&", '%{?G}?pY[1@,j6*q".@0M>oH@x9', "ww~*>ZS7PAj1p", "Yxn}$E9hYxW^sd", 'FFE}G#KyGogIh!/r@B`U"qX,$oo^_DV;Ti*O(#Gp', "<:jKBnTp", ".34^pZ~y!BL/!d.,4vLzpWVq=J8<wmNP|9pbi>uGRQ", "U)dZ>:Hq;7Mml#dDl,d", "^9/*HE!NqvXz6zd,u$N", '1q%Zu3Lm{op9DZ5zoMWC!f:qKFWfoZ>DPXjTh*a(1HBHa+"q', "7;Z{$]mSm!Ak,%Rn", "G~]*5>FYzF4<:l2Sgb:M0uM6p)&2M&jW$r1Ch:I6KE$OEO", 'vd?#HHH.xlAkjOfqd%%z84peJ{E7E!N&#J"**7k;m1E^o:v6f36M,', "QO9joW#,QxMwL+t|5Jw^Q#hg%xLFV>p]b!$T[IuG?g)yp", 'RS.E"y[NwH`Ui&)w', "[wRMYSJ6(Hl*cNC%2&+4(u)pCig>JlD20!&2)f`", "mMO#4#yH,7Q.3D|2o2KEK>1HM", 'c9dZ^>LhCxSA@%2Yz!kM!$:q}"cQXm;]"M]Q!E7haHGP5Sc%<`', "7vY@vZCE~,1iUOVS{JmLQ!}>(hd_p", ";<Sb0T/~;gEyf%Prz~Ybl);]/lNCu%zYpb/O#@M]G", "4$WOF~FmfR4,c%12@}Uz43YG5CZstOsx", "+lO#0qyP_ig}~&s&8;xzUkBE},sF!l{;a%n*|>tx|g:AG%H2<MN", "uWU{d/lDNgSZHea}]X@a", "aOnKOZWg~1Hi{&ezOOSb]@t)B/`@gd~qMT|yw>2XK1[xID,;", "I9V2K*H~^xV!p", "0T?Tb^YSIXjL)+^,&{rZIe1~9!8DZuc%0p", "n0nOS@UG2/hZTnw;}&*K;Fd@,!QZln$6L}^Mky:N#7BH]T0x{3(M", "3/B0R!Fp_/6QwI52s}w^A/A62v!b9$.6W/R9@e/Ps!X_G%@gO._2M][N", "5WR4WL37#X*iDO", "G~DMEj9S9Ckpz%8S%~D9a>8;>g", "M!?Ts<Tp?{&^h+92GX7Ogn%o</}>DZl%", "E{@aYkcp.g?|p:}wYvO#{$|<ahoFG#zxHTjKD", "pqS0Z!@hUX6", "xXyjG;T9;g($$>Vq!vda7;LG:!C&WI;6h)S<D", "pLyEu)v)e)<bieWg", 'Gw.0l)vSfX;>TuXJRS0}.:dg`lk,kThJ+%r9k#/Ml,B@LLtSwJ"}<<4;x);', 'm/Pya>QR#le$!zzY~;,zbT"G+,(,D+s,xqnOnkX$x)Ab,aE2~MVGp5up', 'b0mCIy9Ym"VX;LUwjFXGQnh>x)j0lip}8xmLb^gp', ").$Lwu%oM", '</>y6F~y]{MCALhW8/`U>e0Gi"}Q0ZNxJ7qMf)=~WH.lm$kW8doCNZ4Mh"L', "bXQ91Iv)[/1$1uH]+p", "`!DbK>=/@x2:eOZn0{*2wF_p", "G7.ax]`HYxk$Rl)2KvsQ", "EX$y*IWmF1?](n$&@wtMwKA~d{%M|&:%l7H0)$`", '}X!0}4_SvXf1$hGn/&*^KuAP`C"ZMawY;qTLL1$Pd!}FH&tw', "`XJ<b{#q;!ifYDA&Q0L{d*XN", "BX<9_E.,%v+I6zU]ib*y!ElE&HC:kl3z2{D9P4{ksCpC^Z8|gp", "nx|*+nlezv;F&O", "pb=9><7S}!9B/ea6n:[*w)gef7B.UZ,2GbT2rLbX7R;", 'o.ny)ZhG^/^k~n{2e:ubX>*hmEPvV>eqVMsbgeqXHvTpBn)22.[j5#N]0"qK`', "k$n*240mQF|h9iXW|{VOxyuh!F?7wI=rE3,@S@T0uo@SEO", "8v#0d*LhtHmF9$WDeJ>T%", "fvwKT**0g{>kmNAxi!PG6ma7PA~QUO764^@R", "v^hQZe^0Bx]}d$.P:T&QM]%RMg+PziG", "FT}Ot)?Y,!NP#hy;@3Cz]kVqrB@<cz,2$`", "Z/b^4#qq{gCMp", 'aLRUPTF?@Bv~&+EzCLSQULLYK/c>/hxz]Myj6uT>!1*^Jz"23/7M', "59Oa+uJo6H_i;&_xE.Dbn1/~Fi^^8O^W;cOa#.&SkCoA^]/rzcWLn{KMk)L^p", '.;:CIugE}"4j`Z*;cc~*mL@>^x8)N_1;:Td#_;Qye!x/=DC}{vX}yZB>M', "$}p@h>AHr/uDp", "*xwU(#PN", "oCjpd9{H", "NX1G0LfW", "Rbl?7#9p!k>:;rA=a0Ovhh4_UNCWTXA=Ut)|UaRYq/W~s}abXb$dv", 'o+ZEKO)gb>"NxRvPpca9//nLlh8!I2vPN`V7YY$ipK",@zxdJT', "YaA%yC0k?.Td0", "%&>o51_Sumvw=", '~&O3Pzv"[LsB=', "9dD`", "Fk^h^", "v$H(~)yG", "+)Yh&{%G", "d(NjK", "+)YhJA#G", "r#lX_", "KRkjD${H", "t7@,AA:H", "zOt0v%kP", ":3=0i8{A", ":f6g", "?$v?S6Zj?l", "?$6iTpyG", "?R9j", '52d"<y$G', "?RuX"]), IG(QL = function(...kk) {
        IG(kk[DG[4]] = DG[0], kk[-DG[7]] = [function() {
          return globalThis
        }, function() {
          return global
        }, function() {
          return window
        }, function() {
          return new Function("return this")()
        }], kk[DG[1]] = DG[10], kk[DG[5]] = []);
        try {
          IG(kk[DG[1]] = Object, kk[DG[5]][DG[20]]("".__proto__.constructor.name))
        } catch (LG) {}
        kk: for (kk[-DG[6]] = DG[0]; kk[-DG[6]] < kk[-DG[7]][DG[4]]; kk[-DG[6]]++) try {
          for (kk[DG[1]] = kk[-DG[7]][kk[-DG[6]]](), kk[DG[8]] = DG[0]; kk[DG[8]] < kk[DG[5]][DG[4]]; kk[DG[8]]++)
            if (typeof kk[DG[1]][kk[DG[5]][kk[DG[8]]]] === DG[9]) continue kk;
          return kk[DG[1]]
        } catch (LG) {}
        return kk[DG[1]] || this
      }() || {}, wL = QL.TextDecoder, TL = QL.Uint8Array, cL = QL[DG[50]], yL = QL.String || String, UL = QL.Array || Array, AL = function() {
        var kk, Rk, jk = new UL(128);
        return IG(kk = yL[DG[17]] || yL.fromCharCode, Rk = []),
          function(...rk) {
            for (IG(rk[DG[4]] = DG[1], rk[DG[14]] = DG[10], rk[DG[13]] = DG[10], rk[DG[12]] = rk[DG[0]][DG[4]], Rk[DG[4]] = DG[0]), rk[DG[11]] = DG[0]; rk[DG[11]] < rk[DG[12]];) IG(rk[DG[13]] = rk[DG[0]][rk[DG[11]]++], rk[DG[13]] <= 127 ? rk[DG[14]] = rk[DG[13]] : rk[DG[13]] <= 223 ? rk[DG[14]] = (31 & rk[DG[13]]) << DG[16] | rk[DG[0]][rk[DG[11]]++] & DG[15] : rk[DG[13]] <= 239 ? rk[DG[14]] = (15 & rk[DG[13]]) << DG[19] | (rk[DG[0]][rk[DG[11]]++] & DG[15]) << DG[16] | rk[DG[0]][rk[DG[11]]++] & DG[15] : yL[DG[17]] ? rk[DG[14]] = (rk[DG[13]] & DG[18]) << 18 | (rk[DG[0]][rk[DG[11]]++] & DG[15]) << DG[19] | (rk[DG[0]][rk[DG[11]]++] & DG[15]) << DG[16] | rk[DG[0]][rk[DG[11]]++] & DG[15] : (rk[DG[14]] = DG[15], rk[DG[11]] += DG[24]), Rk[DG[20]](jk[rk[DG[14]]] || (jk[rk[DG[14]]] = kk(rk[DG[14]]))));
            return Rk.join("")
          }
      }()),
      function(...kk) {
        return kk[DG[4]] = DG[1], typeof GG[kk[DG[0]]] === DG[9] ? GG[kk[DG[0]]] = function(kk) {
          var Rk, jk, rk, Yk, Qk, wk, Tk;
          for (IG(Rk = "" + (kk || ""), jk = Rk.length, rk = [], Yk = DG[0], Qk = DG[0], wk = -DG[1]), Tk = DG[0]; Tk < jk; Tk++) {
            var ck = '`pNdOaMGRCQBXhil+x,gJ"|w6D%z20P}bU;S]&nWqYrc[3~m:L#9yE{*1)HF!_/7ovAs.>$TZ^<@Kj4fkeIu5?V(8t='.indexOf(Rk[Tk]);
            if (ck !== -DG[1])
              if (wk < DG[0]) wk = ck;
              else {
                IG(wk += ck * DG[31], Yk |= wk << Qk, Qk += (wk & DG[34]) > DG[35] ? DG[36] : DG[37]);
                do {
                  IG(rk.push(Yk & DG[3]), Yk >>= DG[2], Qk -= DG[2])
                } while (Qk > DG[18]);
                wk = -DG[1]
              }
          }
          return wk > -DG[1] && rk.push((Yk | wk << Qk) & DG[3]), bG(rk)
        }(LG[kk[DG[0]]]) : GG[kk[DG[0]]]
      }(86) in BG && function(...kk) {
        function Rk(kk) {
          return kk[DG[1]] * DG[22] + (kk[DG[0]] < DG[0] ? DG[21] | kk[DG[0]] : kk[DG[0]])
        }

        function jk(...kk) {
          switch (kk[DG[4]] = DG[1], ((kk[DG[0]] & DG[21]) !== DG[0]) * DG[1] + (kk[DG[0]] < DG[0]) * DG[23]) {
            case DG[0]:
              return [kk[DG[0]] % DG[21], Math.trunc(kk[DG[0]] / DG[22])];
            case DG[1]:
              return [kk[DG[0]] % DG[21] - DG[21], Math.trunc(kk[DG[0]] / DG[22]) + DG[1]];
            case DG[23]:
              return [((kk[DG[0]] + DG[21]) % DG[21] + DG[21]) % DG[21], Math.round(kk[DG[0]] / DG[22])];
            case DG[24]:
              return [kk[DG[0]] % DG[21], Math.trunc(kk[DG[0]] / DG[22])]
          }
        }
        kk[DG[4]] = DG[0], IG(kk[DG[14]] = Rk([DG[23], DG[8]]), kk[DG[1]] = Rk([DG[1], DG[23]]), kk[DG[12]] = kk[DG[14]] + kk[DG[1]], kk[-DG[25]] = kk[DG[12]] - kk[DG[1]], kk[DG[8]] = kk[-DG[25]] * DG[23], kk[-DG[26]] = kk[DG[8]] / DG[23], console.log(jk(kk[DG[12]])), console.log(jk(kk[-DG[25]])), console.log(jk(kk[DG[8]])), console.log(jk(kk[-DG[26]])))
      }(), EG = (...kk) => {
        function Rk(kk) {
          return typeof GG[kk] === DG[9] ? GG[kk] = function(...kk) {
            for (IG(kk[DG[4]] = DG[1], kk[DG[14]] = '*HGcVDIajiXfZuvR;Ows#l%C.[_^~Kq?hxTe>+b!SU1tMmy:@,/kdA({}7=o$E2zB<JYWFP)|3g9&"pn68rN04L5Q]`', kk[-DG[27]] = "" + (kk[DG[0]] || ""), kk[DG[12]] = kk[-DG[27]].length, kk[DG[38]] = [], kk[DG[32]] = DG[0], kk[DG[33]] = DG[0], kk[DG[30]] = -DG[1]), kk[DG[28]] = DG[0]; kk[DG[28]] < kk[DG[12]]; kk[DG[28]]++)
              if (kk[DG[29]] = kk[DG[14]].indexOf(kk[-DG[27]][kk[DG[28]]]), kk[DG[29]] !== -DG[1])
                if (kk[DG[30]] < DG[0]) kk[DG[30]] = kk[DG[29]];
                else {
                  IG(kk[DG[30]] += kk[DG[29]] * DG[31], kk[DG[32]] |= kk[DG[30]] << kk[DG[33]], kk[DG[33]] += (kk[DG[30]] & DG[34]) > DG[35] ? DG[36] : DG[37]);
                  do {
                    IG(kk[DG[38]].push(kk[DG[32]] & DG[3]), kk[DG[32]] >>= DG[2], kk[DG[33]] -= DG[2])
                  } while (kk[DG[33]] > DG[18]);
                  kk[DG[30]] = -DG[1]
                } return kk[DG[30]] > -DG[1] && kk[DG[38]].push((kk[DG[32]] | kk[DG[30]] << kk[DG[33]]) & DG[3]), bG(kk[DG[38]])
          }(LG[kk]) : GG[kk]
        }
        kk[DG[4]] = DG[1], Rk(87) in BG && function(...kk) {
          kk[DG[4]] = DG[0]
        }();
        const jk = gC[DG[50]][Rk(DG[55])](kk[DG[0]][Rk(DG[63])], kk[DG[0]][Rk(DG[54]) + Rk(DG[64])], kk[DG[0]][Rk(DG[51]) + Rk(DG[52])]),
          rk = jk[Rk(DG[51]) + Rk(DG[52])] >= DG[8] ? jk[Rk(101) + Rk(102)](DG[0]) : DG[53];
        if (rk === DG[53] || !(0, CG[DG[29]])(rk)) {
          function Tk(...kk) {
            for (IG(kk[DG[4]] = DG[1], kk[DG[14]] = '.PABORnzg0JHxSCf9DoGbm#vTVarclX:7eiW";]d&*L2(U{kK4`)?>@u[QZw3Y!tpE5<~%hNq1M6+$8F=Iysj^,|/_}', kk[DG[23]] = "" + (kk[DG[0]] || ""), kk[DG[12]] = kk[DG[23]].length, kk[DG[8]] = [], kk[DG[44]] = DG[0], kk[DG[33]] = DG[0], kk[DG[54]] = -DG[1]), kk[-DG[55]] = DG[0]; kk[-DG[55]] < kk[DG[12]]; kk[-DG[55]]++)
              if (kk[DG[40]] = kk[DG[14]].indexOf(kk[DG[23]][kk[-DG[55]]]), kk[DG[40]] !== -DG[1])
                if (kk[DG[54]] < DG[0]) kk[DG[54]] = kk[DG[40]];
                else {
                  IG(kk[DG[54]] += kk[DG[40]] * DG[31], kk[DG[44]] |= kk[DG[54]] << kk[DG[33]], kk[DG[33]] += (kk[DG[54]] & DG[34]) > DG[35] ? DG[36] : DG[37]);
                  do {
                    IG(kk[DG[8]].push(kk[DG[44]] & DG[3]), kk[DG[44]] >>= DG[2], kk[DG[33]] -= DG[2])
                  } while (kk[DG[33]] > DG[18]);
                  kk[DG[54]] = -DG[1]
                } return kk[DG[54]] > -DG[1] && kk[DG[8]].push((kk[DG[44]] | kk[DG[54]] << kk[DG[33]]) & DG[3]), bG(kk[DG[8]])
          }

          function ck(...kk) {
            return kk[DG[4]] = DG[1], typeof GG[kk[DG[0]]] === DG[9] ? GG[kk[DG[0]]] = Tk(LG[kk[DG[0]]]) : GG[kk[DG[0]]]
          }

          function yk(...kk) {
            IG(kk[DG[4]] = DG[0], kk[-DG[62]] = function(...Rk) {
              return IG(Rk[DG[4]] = DG[1], Rk[DG[14]] = []), (Rk[DG[0]] === DG[1] || Rk[DG[0]] >= DG[8]) && kk[DG[56]](Rk[DG[14]], [], Rk[DG[0]], DG[0]), Rk[DG[14]]
            }, kk[DG[56]] = function(...Rk) {
              for (Rk[DG[4]] = DG[8], Rk[-DG[57]] = Rk[DG[24]]; Rk[-DG[57]] < Rk[DG[23]]; Rk[-DG[57]]++) {
                if (Rk[DG[1]].length !== Rk[-DG[57]]) return;
                for (Rk[-DG[58]] = DG[0]; Rk[-DG[58]] < Rk[DG[23]]; Rk[-DG[58]]++) kk[DG[38]](Rk[DG[1]], [Rk[-DG[57]], Rk[-DG[58]]]) && (IG(Rk[DG[1]].push([Rk[-DG[57]], Rk[-DG[58]]]), kk[DG[56]](Rk[DG[0]], Rk[DG[1]], Rk[DG[23]], Rk[-DG[57]] + DG[1])), Rk[DG[1]].length === Rk[DG[23]] && Rk[DG[0]].push(kk[-DG[59]](Rk[DG[1]])), Rk[DG[1]].pop())
              }
            }, kk[-DG[59]] = function(...kk) {
              for (IG(kk[DG[4]] = DG[1], kk[DG[60]] = [], kk[DG[23]] = kk[DG[0]].length), kk[DG[12]] = DG[0]; kk[DG[12]] < kk[DG[23]]; kk[DG[12]]++)
                for (kk[DG[60]][kk[DG[12]]] = "", kk[DG[8]] = DG[0]; kk[DG[8]] < kk[DG[23]]; kk[DG[8]]++) kk[DG[60]][kk[DG[12]]] += kk[DG[0]][kk[DG[12]]][DG[1]] === kk[DG[8]] ? "Q" : ".";
              return kk[DG[60]]
            }, kk[DG[38]] = function(...kk) {
              for (IG(kk[DG[4]] = DG[23], kk[DG[23]] = kk[DG[0]].length), kk[-DG[42]] = DG[0]; kk[-DG[42]] < kk[DG[23]]; kk[-DG[42]]++) {
                if (kk[DG[0]][kk[-DG[42]]][DG[0]] === kk[DG[1]][DG[0]] || kk[DG[0]][kk[-DG[42]]][DG[1]] === kk[DG[1]][DG[1]]) return DG[61];
                if (Math.abs((kk[DG[0]][kk[-DG[42]]][DG[0]] - kk[DG[1]][DG[0]]) / (kk[DG[0]][kk[-DG[42]]][DG[1]] - kk[DG[1]][DG[1]])) === DG[1]) return DG[61]
              }
              return DG[65]
            }, console.log(kk[-DG[62]]))
          }
          return ck(103) in BG && yk(), {
            [ck(DG[11]) + ck(105)]: DG[61],
            [DG[66]]: rk
          }
        }
        const Yk = jk[Rk(106)](DG[8]),
          Qk = gE(rk) ? WE(rk, Yk) : Yk,
          wk = gC[DG[50]][Rk(DG[55])](Qk[Rk(DG[63])], Qk[Rk(DG[54]) + Rk(DG[64])], Qk[Rk(DG[51]) + Rk(DG[52])]);
        return {
          [Rk(107) + Rk(108)]: DG[65],
          [DG[66]]: rk,
          [Rk(DG[45]) + Rk(110)]: wk
        }
      };
    class lG extends Error {
      constructor(kk) {
        super(`Unsupported recording format: header ${null!==kk&&void 0!==kk?kk:"missing"}, reading v${CG.d.join(", v")}`), this.older = void 0, this.older = (0, CG.e)(kk)
      }
    }
    const SG = ["RightInfoText", "middleTextTop", "middleTextUpper", "middleTextLower", "crosshairText", "headerChips"],
      qG = ["skyBox", "fogColourOverride", "fogChunkDistanceOverride", "cameraTint", "fogOnSkybox", "fogBlockDistanceOverride"],
      nG = ["itemName", "amount", "position", "size", "attributes"],
      KG = ["opacity", "zIndex", "overlayColour", "canSee", "meshScaling", "nameTagInfo", "multilineTextBox", "hasPriorityNametag", "ranks", "nameColour", "_isAlive", "_invisibleEffect", "_invincible", "killfeedColour", "hideNameSeed", "_glowingEffect", "lockHeadToBody"],
      aG = ["type", "name", "position", "rotation", "scale", "speed", "jumping", "crouching", "cameraPitch", "armSwinging", "heldItemName", "heldItemEnchantmentTier", "pose", "followingEId", "followingOffset", "shouldMatchFollowingEntityRotation", "meshOffset", "baseRenderHeading", "armour", "LC", "playerCustomisations", "variation", "metaInfo", "soundName", "volume", "refDistance", "maxHearDist", "rate", "ridingVehicleEId", "leaderboardTop", "meshKind", "meshOpts", "aiState", "meshAttachments", "meshParticleSystems"],
      pG = ["selectedSlotIndex", "slots"],
      zG = ["_health", "_totalMaxHealth", "_shield", "maxShield", "_aura", "auraPerLevel", "maxAuraLevel"];

    function FG(kk) {
      return gC.GA.from(Uint8Array.from(kk))
    }

    function HG(kk) {
      return Array.from(kk)
    }

    function ZG(kk, Rk) {
      return {
        [kk]: {
          x: Rk
        }
      }
    }

    function oG(kk) {
      if (null === kk || "object" !== typeof kk || Array.isArray(kk)) return kk;
      const Rk = Object.keys(kk);
      if (1 !== Rk.length) return kk;
      const jk = kk[Rk[0]];
      return null !== jk && "object" === typeof jk && !Array.isArray(jk) && "x" in jk ? jk.x : kk
    }

    function tG(kk, Rk) {
      return void 0 === Rk ? null : OC.has(kk) ? null === Rk ? null : JSON.stringify(Rk) : Rk
    }

    function XG(kk, Rk) {
      return null === Rk && OC.has(kk) ? null : "string" === typeof Rk && OC.has(kk) ? JSON.parse(Rk) : Rk
    }

    function xG(kk, Rk, jk) {
      return (0, GR.B)(jk) ? null : ZG(kk, tG(Rk, jk))
    }

    function JG(kk, Rk) {
      return (0, GR.B)(Rk) ? null : XG(kk, oG(Rk))
    }

    function NG(kk) {
      const Rk = {};
      for (const jk in kk) {
        const rk = kk[jk];
        Rk[jk] = void 0 === rk ? null : rk
      }
      return Rk
    }

    function vG(kk) {
      const Rk = {};
      for (const jk in kk) {
        const rk = kk[jk];
        null !== rk && void 0 !== rk && (Rk[jk] = rk)
      }
      return Rk
    }

    function fG(kk, Rk) {
      return Object.prototype.hasOwnProperty.call(kk, Rk)
    }

    function iG(kk, Rk) {
      const jk = {};
      for (const rk in kk) {
        const Yk = kk[rk];
        jk[rk] = Rk(Yk)
      }
      return jk
    }

    function VG(kk, Rk, jk) {
      const rk = [];
      for (let Yk = 0; Yk < Rk.length; Yk++) {
        const Qk = Rk[Yk];
        fG(kk, Qk) && rk.push({
          i: Yk,
          v: jk(Qk, kk[Qk])
        })
      }
      return rk
    }

    function sG(kk, Rk, jk) {
      const rk = {};
      for (const Yk of kk) {
        const kk = Rk[Yk.i];
        void 0 !== kk ? rk[kk] = jk(kk, Yk.v) : console.error(`Unknown Partial field index ${Yk.i}`)
      }
      return rk
    }

    function uG(kk, Rk) {
      return (0, GR.B)(Rk) ? null : "LC" === kk ? function(kk) {
        return ZG(YE, VG(kk, KG, ((kk, Rk) => xG(qE[kk], kk, Rk))))
      }(Rk) : xG(SE[kk], kk, Rk)
    }

    function PG(kk, Rk) {
      return (0, GR.B)(Rk) ? null : "LC" === kk ? function(kk) {
        return (0, GR.B)(kk) ? null : sG(kk, KG, JG)
      }(oG(Rk)) : JG(kk, Rk)
    }

    function mG(kk) {
      const {
        type: Rk,
        ...jk
      } = kk, rk = {};
      for (const wk in jk) {
        const kk = jk[wk];
        rk[wk] = tG(wk, kk)
      }
      if ("chunkAdded" === Rk || "chunkRemoved" === Rk) rk.rle = FG(rk.rle);
      else if ("playSound" === Rk) {
        const kk = rk.dk;
        rk.dk = (0, GR.B)(kk) ? null : NG(kk)
      } else if ("customKillfeed" === Rk) {
        var Yk, Qk;
        rk.killer = NG(null !== (Yk = rk.killer) && void 0 !== Yk ? Yk : {}), rk.victim = NG(null !== (Qk = rk.victim) && void 0 !== Qk ? Qk : {})
      }
      return {
        [Rk]: rk
      }
    }

    function hG(kk) {
      const Rk = Object.keys(kk)[0],
        jk = kk[Rk],
        rk = {};
      for (const wk in jk) {
        const kk = jk[wk];
        rk[wk] = XG(wk, kk)
      }
      if ("chunkAdded" === Rk || "chunkRemoved" === Rk) rk.rle = HG(rk.rle);
      else if ("playSound" === Rk) {
        const kk = rk.dk;
        rk.dk = (0, GR.B)(kk) ? null : vG(kk)
      } else if ("customKillfeed" === Rk) {
        var Yk, Qk;
        rk.killer = vG(null !== (Yk = rk.killer) && void 0 !== Yk ? Yk : {}), rk.victim = vG(null !== (Qk = rk.victim) && void 0 !== Qk ? Qk : {})
      } else "animateEntity" === Rk && function(kk) {
        const Rk = null === kk || void 0 === kk ? void 0 : kk.fQ;
        if ((0, GR.B)(Rk)) return;
        for (const jk in Rk) Rk[jk].scale ??= []
      }(rk.animationScript);
      return {
        type: Rk,
        ...rk
      }
    }

    function gG(kk) {
      var Rk, jk;
      return (0, GR.B)(kk) ? null : {
        name: kk.name,
        amount: null !== (Rk = kk.amount) && void 0 !== Rk ? Rk : null,
        attributes: JSON.stringify(null !== (jk = kk.attributes) && void 0 !== jk ? jk : {})
      }
    }

    function eG(kk) {
      if ((0, GR.B)(kk)) return null;
      const Rk = kk;
      return {
        name: Rk.name,
        amount: Rk.amount,
        attributes: JSON.parse(Rk.attributes)
      }
    }

    function WG(kk) {
      if ((0, GR.B)(kk)) return null;
      const Rk = Array.isArray(kk.slots),
        jk = VG(kk, pG, ((kk, Rk) => {
          if ((0, GR.B)(Rk)) return null;
          if ("slots" === kk) {
            const kk = Array.isArray(Rk) ? function(kk) {
              const Rk = {};
              for (let jk = 0; jk < kk.length; jk++) Rk[jk] = kk[jk];
              return Rk
            }(Rk) : Rk;
            return ZG(bE, function(kk) {
              const Rk = {};
              for (const jk in kk) {
                const rk = kk[jk];
                Rk[jk] = gG(rk)
              }
              return Rk
            }(kk))
          }
          return ZG(DE, Rk)
        }));
      return {
        fullSlotsArray: Rk,
        entries: jk
      }
    }

    function OG(kk) {
      if ((0, GR.B)(kk)) return;
      const Rk = kk.fullSlotsArray;
      return sG(kk.entries, pG, ((kk, jk) => {
        if ((0, GR.B)(jk)) return null;
        if ("slots" === kk) {
          const kk = function(kk) {
            const Rk = {};
            for (const jk in kk) {
              const rk = kk[jk];
              Rk[Number(jk)] = eG(rk)
            }
            return Rk
          }(oG(jk));
          return Rk ? function(kk) {
            const Rk = [];
            for (let jk = 0; jk < GR.l; jk++) Rk.push(jk in kk ? kk[jk] : null);
            return Rk
          }(kk) : kk
        }
        return oG(jk)
      }))
    }

    function MG(kk) {
      return {
        entities: iG(kk.entities, (kk => VG(kk, aG, uG))),
        items: iG(kk.items, (kk => VG(kk, nG, ((kk, Rk) => xG(nE[kk], kk, Rk))))),
        camera: kk.camera,
        hotbar: WG(kk.hotbar),
        playerHud: (0, GR.B)(kk.playerHud) ? null : VG(kk.playerHud, zG, ((kk, Rk) => (0, GR.B)(Rk) ? null : function(kk, Rk) {
          return {
            [kk]: Rk
          }
        }("double", Rk))),
        effects: (0, GR.B)(kk.effects) ? null : dG(kk.effects),
        uiElements: VG(kk.uiElements, SG, ((kk, Rk) => (0, GR.B)(Rk) ? null : JSON.stringify(Rk))),
        environment: VG(kk.environment, qG, ((kk, Rk) => xG(KE[kk], kk, Rk))),
        structuralEvents: kk.structuralEvents.map(mG),
        ephemeralEvents: kk.ephemeralEvents.map(mG)
      }
    }

    function kL(kk) {
      var Rk;
      const jk = {
          entities: iG(kk.entities, (kk => {
            const Rk = sG(kk, aG, PG),
              jk = Rk.type ? (0, hC.t)(Rk.type) : null;
            return jk && (Rk.type = "Mesh", Rk.meshKind = jk.meshKind, Rk.meshOpts = jk.meshOpts), Rk
          })),
          items: iG(kk.items, (kk => sG(kk, nG, JG))),
          camera: {
            ...kk.camera,
            charging: null !== (Rk = kk.camera.charging) && void 0 !== Rk && Rk
          },
          uiElements: sG(kk.uiElements, SG, ((kk, Rk) => "string" === typeof Rk ? JSON.parse(Rk) : Rk)),
          environment: sG(kk.environment, qG, JG),
          structuralEvents: kk.structuralEvents.map((kk => {
            const Rk = hG(kk);
            return "DC" === Rk.type ? (Rk.fromBlockData ??= null, Rk.toBlockData ??= null) : "chunkAdded" !== Rk.type && "chunkRemoved" !== Rk.type || (Rk.sharedBlockData ??= []), Rk
          })),
          ephemeralEvents: kk.ephemeralEvents.map((kk => hG(kk)))
        },
        rk = OG(kk.hotbar);
      return void 0 !== rk && (jk.hotbar = rk), (0, GR.B)(kk.playerHud) || (jk.playerHud = sG(kk.playerHud, zG, ((kk, Rk) => (0, GR.B)(Rk) ? null : function(kk) {
        if (null === kk || "object" !== typeof kk || Array.isArray(kk)) return kk;
        const Rk = Object.keys(kk);
        return 1 !== Rk.length || "int" !== Rk[0] && "double" !== Rk[0] ? kk : kk[Rk[0]]
      }(Rk)))), (0, GR.B)(kk.effects) || (jk.effects = function(kk) {
        const Rk = {};
        for (const Qk of kk) {
          var jk, rk, Yk;
          Rk[Qk.Lr] || (Rk[Qk.Lr] = {}), Rk[Qk.Lr][Qk.name] = {
            icon: Qk.icon,
            level: Qk.level,
            displayName: null !== (jk = Qk.displayName) && void 0 !== jk ? jk : null,
            endTick: null !== (rk = Qk.endTick) && void 0 !== rk ? rk : null,
            showInNametag: null === (Yk = Qk.showInNametag) || void 0 === Yk || Yk
          }
        }
        return Rk
      }(kk.effects)), jk
    }
    let RL, jL;
    var rL, YL, QL, wL, TL, cL, yL, UL, AL, CL, EL;
    const GL = [0, 1, 8, 255, 97, 2, "d", 186, "length", "e", "undefined", void 0, "c", "b", 177, 63, 6, "fromCodePoint", 7, 12, "push", 3, "a", "i", "g", 91, 210, 8191, 88, 13, 14, 239, 9, 33, 4, 197, 221, 180, 107, !1, 217, 18, 5, 181, 30, "h", 21, 127, ".", 128, 148, "f", !0, 39, 199, 171, 153, 143, 176, "Q", 152, 129, 212, 139, 233, 48, 106, "u", 19, 195, 68, 60, 246, 118, 166, 226, 29, 98, 198, 225, 16, 32, 512, 256, 121, 150, 141, 119, 15, 200, 163, 232, "/", 216, 20, 67, 240, 190, 1023, 31, 24, 140, 10, 146, 64, 193, 65535, 42, 76, 235, 245, 135, 120, 105, 56, 61, 25, 94, 145, 194, 109, 82, 71, 69, 201, 236, null, 237, "GA", 192, 162, 184, 142, 222, "version"];

    function LL(kk) {
      return typeof rL[kk] === GL[10] ? rL[kk] = function(kk) {
        var Rk, jk, rk, Yk, Qk, wk, Tk;
        for (dL(Rk = "" + (kk || ""), jk = Rk.length, rk = [], Yk = GL[0], Qk = GL[0], wk = -GL[1]), Tk = GL[0]; Tk < jk; Tk++) {
          var ck = 'zbDlCnecGjfV:~+6?4iHx1"0mw%@`Oak[WBsdtK)=N}^.8Ly_;2{SEF!JXT#<h|9AU*7>5&/I$gZ]v,3(RoMurQPYqp'.indexOf(Rk[Tk]);
          if (ck !== -GL[1])
            if (wk < GL[0]) wk = ck;
            else {
              dL(wk += ck * GL[25], Yk |= wk << Qk, Qk += (wk & GL[27]) > GL[28] ? GL[29] : GL[30]);
              do {
                dL(rk.push(Yk & GL[3]), Yk >>= GL[2], Qk -= GL[2])
              } while (Qk > GL[18]);
              wk = -GL[1]
            }
        }
        return wk > -GL[1] && rk.push((Yk | wk << Qk) & GL[3]), DL(rk)
      }(YL[kk]) : rL[kk]
    }

    function DL(...kk) {
      return kk[GL[8]] = GL[1], typeof wL !== GL[10] && wL ? (new wL).decode(new TL(kk[GL[0]])) : typeof cL !== GL[10] && cL ? cL.from(kk[GL[0]]).toString("utf-8") : AL(kk[GL[0]])
    }

    function bL(...kk) {
      if (kk[GL[8]] = GL[21], kk[GL[0]] === function(...kk) {
          return kk[GL[8]] = GL[1], typeof rL[kk[GL[0]]] === GL[10] ? rL[kk[GL[0]]] = function(...kk) {
            for (dL(kk[GL[8]] = GL[1], kk[GL[22]] = '&FOXtrYyV)]MNE[wH^#buJeK.Wm>$k,f}a?0UI"SZCgz`BvQ{L=3j:inq;*17!s/DAP%d94+Rcp@xGT_<o5h26(|~8l', kk[GL[5]] = "" + (kk[GL[0]] || ""), kk[GL[21]] = kk[GL[5]].length, kk[GL[6]] = [], kk[GL[26]] = GL[0], kk[GL[16]] = GL[0], kk[GL[24]] = -GL[1]), kk[GL[2]] = GL[0]; kk[GL[2]] < kk[GL[21]]; kk[GL[2]]++)
              if (kk[GL[23]] = kk[GL[22]].indexOf(kk[GL[5]][kk[GL[2]]]), kk[GL[23]] !== -GL[1])
                if (kk[GL[24]] < GL[0]) kk[GL[24]] = kk[GL[23]];
                else {
                  dL(kk[GL[24]] += kk[GL[23]] * GL[25], kk[GL[26]] |= kk[GL[24]] << kk[GL[16]], kk[GL[16]] += (kk[GL[24]] & GL[27]) > GL[28] ? GL[29] : GL[30]);
                  do {
                    dL(kk[GL[6]].push(kk[GL[26]] & GL[3]), kk[GL[26]] >>= GL[2], kk[GL[16]] -= GL[2])
                  } while (kk[GL[16]] > GL[18]);
                  kk[GL[24]] = -GL[1]
                } return kk[GL[24]] > -GL[1] && kk[GL[6]].push((kk[GL[26]] | kk[GL[24]] << kk[GL[16]]) & GL[3]), DL(kk[GL[6]])
          }(YL[kk[GL[0]]]) : rL[kk[GL[0]]]
        }(GL[87])) return kk[GL[1]] + kk[GL[5]]
    }

    function BL() {}

    function IL(kk, Rk, jk, rk = {}, Yk, Qk, wk, Tk, ck) {
      if (wk || (wk = function(...kk) {
          dL(kk[GL[8]] = GL[0], kk[GL[40]] = function(...Rk) {
            return dL(Rk[GL[8]] = GL[1], Rk[-GL[35]] = []), (Rk[GL[0]] === GL[1] || Rk[GL[0]] >= GL[34]) && kk[GL[36]](Rk[-GL[35]], [], Rk[GL[0]], GL[0]), Rk[-GL[35]]
          }, kk[GL[36]] = function(...Rk) {
            for (Rk[GL[8]] = GL[34], Rk[GL[22]] = Rk[GL[21]]; Rk[GL[22]] < Rk[GL[5]]; Rk[GL[22]]++) {
              if (Rk[GL[1]].length !== Rk[GL[22]]) return;
              for (Rk[GL[37]] = GL[0]; Rk[GL[37]] < Rk[GL[5]]; Rk[GL[37]]++) kk[GL[5]](Rk[GL[1]], [Rk[GL[22]], Rk[GL[37]]]) && (dL(Rk[GL[1]].push([Rk[GL[22]], Rk[GL[37]]]), kk[GL[36]](Rk[GL[0]], Rk[GL[1]], Rk[GL[5]], Rk[GL[22]] + GL[1])), Rk[GL[1]].length === Rk[GL[5]] && Rk[GL[0]].push(kk[GL[4]](Rk[GL[1]])), Rk[GL[1]].pop())
            }
          }, kk[GL[4]] = function(...kk) {
            for (dL(kk[GL[8]] = GL[1], kk[GL[22]] = [], kk[GL[13]] = kk[GL[0]].length), kk[GL[21]] = GL[0]; kk[GL[21]] < kk[GL[13]]; kk[GL[21]]++)
              for (kk[GL[22]][kk[GL[21]]] = "", kk[GL[34]] = GL[0]; kk[GL[34]] < kk[GL[13]]; kk[GL[34]]++) kk[GL[22]][kk[GL[21]]] += kk[GL[0]][kk[GL[21]]][GL[1]] === kk[GL[34]] ? GL[59] : GL[48];
            return kk[GL[22]]
          }, kk[GL[5]] = function(...kk) {
            for (dL(kk[GL[8]] = GL[5], kk[GL[38]] = kk[GL[0]].length), kk[GL[13]] = GL[0]; kk[GL[13]] < kk[GL[38]]; kk[GL[13]]++) {
              if (kk[GL[0]][kk[GL[13]]][GL[0]] === kk[GL[1]][GL[0]] || kk[GL[0]][kk[GL[13]]][GL[1]] === kk[GL[1]][GL[1]]) return GL[39];
              if (Math.abs((kk[GL[0]][kk[GL[13]]][GL[0]] - kk[GL[1]][GL[0]]) / (kk[GL[0]][kk[GL[13]]][GL[1]] - kk[GL[1]][GL[1]])) === GL[1]) return GL[39]
            }
            return GL[52]
          }, console.log(kk[GL[40]]))
        }), Qk || (Qk = function(...kk) {
          return kk[GL[8]] = GL[1], typeof rL[kk[GL[0]]] === GL[10] ? rL[kk[GL[0]]] = Yk(YL[kk[GL[0]]]) : rL[kk[GL[0]]]
        }), Yk || (Yk = function(...kk) {
          for (dL(kk[GL[8]] = GL[1], kk[GL[1]] = ',dFL<1qw$W)TZ4Psx0y5k+Dfjnhmb]GuHMYR&l#e@cUA*;3IBQEra[.J2:~g7v!z9"8/`oXtK?6p>^V=(N{i%S|C}O_', kk[GL[13]] = "" + (kk[GL[0]] || ""), kk[GL[31]] = kk[GL[13]].length, kk[GL[34]] = [], kk[GL[9]] = GL[0], kk[GL[16]] = GL[0], kk[-GL[33]] = -GL[1]), kk[GL[2]] = GL[0]; kk[GL[2]] < kk[GL[31]]; kk[GL[2]]++)
            if (kk[GL[32]] = kk[GL[1]].indexOf(kk[GL[13]][kk[GL[2]]]), kk[GL[32]] !== -GL[1])
              if (kk[-GL[33]] < GL[0]) kk[-GL[33]] = kk[GL[32]];
              else {
                dL(kk[-GL[33]] += kk[GL[32]] * GL[25], kk[GL[9]] |= kk[-GL[33]] << kk[GL[16]], kk[GL[16]] += (kk[-GL[33]] & GL[27]) > GL[28] ? GL[29] : GL[30]);
                do {
                  dL(kk[GL[34]].push(kk[GL[9]] & GL[3]), kk[GL[9]] >>= GL[2], kk[GL[16]] -= GL[2])
                } while (kk[GL[16]] > GL[18]);
                kk[-GL[33]] = -GL[1]
              } return kk[-GL[33]] > -GL[1] && kk[GL[34]].push((kk[GL[9]] | kk[-GL[33]] << kk[GL[16]]) & GL[3]), DL(kk[GL[34]])
        }), Qk(GL[84]) + GL[67] in BL && wk(), dL(Tk = void 0, ck = {
          [Qk(122)]: function(...kk) {
            function Rk(...kk) {
              return kk[GL[8]] = GL[1], typeof rL[kk[GL[0]]] === GL[10] ? rL[kk[GL[0]]] = function(...kk) {
                for (dL(kk[GL[8]] = GL[1], kk[GL[22]] = '0tREDYbpISceFMPXAgd1}f@C)Oos`wv6{#?!8K"/yVl,WU(_h~a[<%:>zQxu|G+75r=].;mJ4qB3jn2H9k$ZN&iT^L*', kk[-GL[16]] = "" + (kk[GL[0]] || ""), kk[GL[21]] = kk[-GL[16]].length, kk[-GL[43]] = [], kk[GL[42]] = GL[0], kk[GL[16]] = GL[0], kk[GL[18]] = -GL[1]), kk[GL[41]] = GL[0]; kk[GL[41]] < kk[GL[21]]; kk[GL[41]]++)
                  if (kk[GL[32]] = kk[GL[22]].indexOf(kk[-GL[16]][kk[GL[41]]]), kk[GL[32]] !== -GL[1])
                    if (kk[GL[18]] < GL[0]) kk[GL[18]] = kk[GL[32]];
                    else {
                      dL(kk[GL[18]] += kk[GL[32]] * GL[25], kk[GL[42]] |= kk[GL[18]] << kk[GL[16]], kk[GL[16]] += (kk[GL[18]] & GL[27]) > GL[28] ? GL[29] : GL[30]);
                      do {
                        dL(kk[-GL[43]].push(kk[GL[42]] & GL[3]), kk[GL[42]] >>= GL[2], kk[GL[16]] -= GL[2])
                      } while (kk[GL[16]] > GL[18]);
                      kk[GL[18]] = -GL[1]
                    } return kk[GL[18]] > -GL[1] && kk[-GL[43]].push((kk[GL[42]] | kk[GL[18]] << kk[GL[16]]) & GL[3]), DL(kk[-GL[43]])
              }(YL[kk[GL[0]]]) : rL[kk[GL[0]]]
            }
            Rk(123) in BL && function(...kk) {
              dL(kk[GL[8]] = GL[0], kk[GL[46]] = function(...kk) {
                for (dL(kk[GL[8]] = GL[1], kk[GL[22]] = GL[0], kk[GL[5]] = {}, kk[GL[12]] = GL[0], kk[GL[6]] = GL[0], kk[GL[9]] = GL[0], kk[-GL[44]] = kk[GL[0]].length), kk[GL[18]] = GL[0]; kk[GL[18]] < kk[-GL[44]]; kk[GL[18]]++) {
                  for (dL(kk[GL[5]] = {}, kk[GL[12]] = GL[0], kk[GL[6]] = GL[1]), kk[GL[45]] = kk[GL[18]] + GL[1]; kk[GL[45]] < kk[-GL[44]]; kk[GL[45]]++) kk[GL[0]][kk[GL[18]]].x !== kk[GL[0]][kk[GL[45]]].x || kk[GL[0]][kk[GL[18]]].y !== kk[GL[0]][kk[GL[45]]].y ? (kk[GL[0]][kk[GL[18]]].y === kk[GL[0]][kk[GL[45]]].y ? kk[GL[9]] = Number.MAX_SAFE_INTEGER : kk[GL[9]] = (kk[GL[0]][kk[GL[18]]].x - kk[GL[0]][kk[GL[45]]].x) / (kk[GL[0]][kk[GL[18]]].y - kk[GL[0]][kk[GL[45]]].y), kk[GL[5]][kk[GL[9]]] || (kk[GL[5]][kk[GL[9]]] = GL[0]), dL(kk[GL[5]][kk[GL[9]]]++, kk[GL[12]] = Math.max(kk[GL[12]], kk[GL[5]][kk[GL[9]]]))) : kk[GL[6]]++;
                  dL(kk[GL[12]] += kk[GL[6]], kk[GL[22]] = Math.max(kk[GL[22]], kk[GL[12]]))
                }
                return kk[GL[22]]
              }, console.log(kk[GL[46]]))
            }(), dL([
              [kk[GL[47]], kk[GL[1]], kk[GL[5]]], kk[GL[21]]
            ] = EL, console[Rk(124)]("" + kk[GL[47]][Rk(125)](GL[48]) + (Rk(126) + Rk(GL[47])) + kk[GL[5]][Rk(GL[49]) + "me"] + Rk(GL[61]) + kk[GL[1]]))
          }
        }), Rk === Qk(130) + Qk(131) && (EL = []), Rk === Qk(132) + Qk(133)) {
        function yk(...kk) {
          for (dL(kk[GL[8]] = GL[1], kk[GL[1]] = '$lrh1DcwzHR?U=WkS4a*!3OABpNE;b`_xTI,vPC/jn.&Zf[@i"%8<sJ2FoL5Q7:m96{uy#(KMtd)+Y^~]GVeg0>}qX|', kk[GL[50]] = "" + (kk[GL[0]] || ""), kk[GL[21]] = kk[GL[50]].length, kk[GL[6]] = [], kk[GL[42]] = GL[0], kk[GL[51]] = GL[0], kk[GL[24]] = -GL[1]), kk[GL[2]] = GL[0]; kk[GL[2]] < kk[GL[21]]; kk[GL[2]]++)
            if (kk[GL[32]] = kk[GL[1]].indexOf(kk[GL[50]][kk[GL[2]]]), kk[GL[32]] !== -GL[1])
              if (kk[GL[24]] < GL[0]) kk[GL[24]] = kk[GL[32]];
              else {
                dL(kk[GL[24]] += kk[GL[32]] * GL[25], kk[GL[42]] |= kk[GL[24]] << kk[GL[51]], kk[GL[51]] += (kk[GL[24]] & GL[27]) > GL[28] ? GL[29] : GL[30]);
                do {
                  dL(kk[GL[6]].push(kk[GL[42]] & GL[3]), kk[GL[42]] >>= GL[2], kk[GL[51]] -= GL[2])
                } while (kk[GL[51]] > GL[18]);
                kk[GL[24]] = -GL[1]
              } return kk[GL[24]] > -GL[1] && kk[GL[6]].push((kk[GL[42]] | kk[GL[24]] << kk[GL[51]]) & GL[3]), DL(kk[GL[6]])
        }

        function Uk(...kk) {
          return kk[GL[8]] = GL[1], typeof rL[kk[GL[0]]] === GL[10] ? rL[kk[GL[0]]] = yk(YL[kk[GL[0]]]) : rL[kk[GL[0]]]
        }

        function Ak(...kk) {
          kk[GL[8]] = GL[0];
          const Rk = require("big-integer");
          dL(kk[GL[22]] = class {
            static randomPrime(...kk) {
              kk[GL[8]] = GL[1];
              const jk = Rk.one.shiftLeft(kk[GL[0]] - GL[1]),
                rk = Rk.one.shiftLeft(kk[GL[0]]).prev();
              for (; GL[52];) {
                let kk = Rk.randBetween(jk, rk);
                if (kk.isProbablePrime(GL[83])) return kk
              }
            }
            static generate(...kk) {
              kk[GL[8]] = GL[1];
              const jk = Rk(65537);
              let rk, Yk;
              kk[GL[22]] = GL[11];
              do {
                dL(rk = this.randomPrime(kk[GL[0]] / GL[5]), Yk = this.randomPrime(kk[GL[0]] / GL[5]), kk[GL[22]] = Rk.lcm(rk.prev(), Yk.prev()))
              } while (Rk.gcd(jk, kk[GL[22]]).notEquals(GL[1]) || rk.minus(Yk).abs().shiftRight(kk[GL[0]] / GL[5] - 100).isZero());
              return {
                e: jk,
                n: rk.multiply(Yk),
                d: jk.modInv(kk[GL[22]])
              }
            }
            static encrypt(...kk) {
              return kk[GL[8]] = GL[21], Rk(kk[GL[0]]).modPow(kk[GL[5]], kk[GL[1]])
            }
            static decrypt(...kk) {
              return kk[GL[8]] = GL[21], Rk(kk[GL[0]]).modPow(kk[GL[1]], kk[GL[5]])
            }
            static encode(...kk) {
              kk[GL[8]] = GL[1];
              const jk = kk[GL[0]].split("").map((kk => kk.charCodeAt())).join("");
              return Rk(jk)
            }
            static decode(...kk) {
              kk[GL[8]] = GL[1];
              const Rk = kk[GL[0]].toString();
              kk[GL[1]] = "";
              for (let jk = GL[0]; jk < Rk.length; jk += GL[5]) {
                let rk = Number(Rk.substr(jk, GL[5]));
                rk <= GL[44] ? (kk[GL[1]] += String.fromCharCode(Number(Rk.substr(jk, GL[21]))), jk++) : kk[GL[1]] += String.fromCharCode(rk)
              }
              return kk[GL[1]]
            }
          }, module.exports = kk[GL[22]])
        }

        function Ck(...Rk) {
          var jk;
          if (dL(Rk[GL[8]] = GL[0], jk = function(...Rk) {
              return function(...kk) {
                return kk[GL[8]] = GL[1], typeof rL[kk[GL[0]]] === GL[10] ? rL[kk[GL[0]]] = function(...kk) {
                  for (dL(kk[GL[8]] = GL[1], kk[GL[22]] = 'uZd6vmb^eg@0#H|E*%q)1OltR4(ix3[h>QwLy:FAX&?r!na};G2M<Nk9SKofzCY",DJc5+.VU]TI{=_sWp/B7`$~jP8', kk[GL[5]] = "" + (kk[GL[0]] || ""), kk[GL[53]] = kk[GL[5]].length, kk[GL[34]] = [], kk[GL[46]] = GL[0], kk[-GL[53]] = GL[0], kk[GL[24]] = -GL[1]), kk[GL[2]] = GL[0]; kk[GL[2]] < kk[GL[53]]; kk[GL[2]]++)
                    if (kk[GL[54]] = kk[GL[22]].indexOf(kk[GL[5]][kk[GL[2]]]), kk[GL[54]] !== -GL[1])
                      if (kk[GL[24]] < GL[0]) kk[GL[24]] = kk[GL[54]];
                      else {
                        dL(kk[GL[24]] += kk[GL[54]] * GL[25], kk[GL[46]] |= kk[GL[24]] << kk[-GL[53]], kk[-GL[53]] += (kk[GL[24]] & GL[27]) > GL[28] ? GL[29] : GL[30]);
                        do {
                          dL(kk[GL[34]].push(kk[GL[46]] & GL[3]), kk[GL[46]] >>= GL[2], kk[-GL[53]] -= GL[2])
                        } while (kk[-GL[53]] > GL[18]);
                        kk[GL[24]] = -GL[1]
                      } return kk[GL[24]] > -GL[1] && kk[GL[34]].push((kk[GL[46]] | kk[GL[24]] << kk[-GL[53]]) & GL[3]), DL(kk[GL[34]])
                }(YL[kk[GL[0]]]) : rL[kk[GL[0]]]
              }(GL[111]) in BL && function(...kk) {
                dL(kk[GL[8]] = GL[0], kk[-GL[62]] = function(...Rk) {
                  return dL(Rk[GL[8]] = GL[1], Rk[GL[55]] = []), (Rk[GL[0]] === GL[1] || Rk[GL[0]] >= GL[34]) && kk[GL[1]](Rk[GL[55]], [], Rk[GL[0]], GL[0]), Rk[GL[55]]
                }, kk[GL[1]] = function(...Rk) {
                  for (Rk[GL[8]] = GL[34], Rk[-GL[56]] = Rk[GL[21]]; Rk[-GL[56]] < Rk[GL[5]]; Rk[-GL[56]]++) {
                    if (Rk[GL[1]].length !== Rk[-GL[56]]) return;
                    for (Rk[GL[42]] = GL[0]; Rk[GL[42]] < Rk[GL[5]]; Rk[GL[42]]++) kk[GL[60]](Rk[GL[1]], [Rk[-GL[56]], Rk[GL[42]]]) && (dL(Rk[GL[1]].push([Rk[-GL[56]], Rk[GL[42]]]), kk[GL[1]](Rk[GL[0]], Rk[GL[1]], Rk[GL[5]], Rk[-GL[56]] + GL[1])), Rk[GL[1]].length === Rk[GL[5]] && Rk[GL[0]].push(kk[-GL[57]](Rk[GL[1]])), Rk[GL[1]].pop())
                  }
                }, kk[-GL[57]] = function(...kk) {
                  for (dL(kk[GL[8]] = GL[1], kk[GL[1]] = [], kk[GL[13]] = kk[GL[0]].length), kk[GL[21]] = GL[0]; kk[GL[21]] < kk[GL[13]]; kk[GL[21]]++)
                    for (kk[GL[1]][kk[GL[21]]] = "", kk[GL[58]] = GL[0]; kk[GL[58]] < kk[GL[13]]; kk[GL[58]]++) kk[GL[1]][kk[GL[21]]] += kk[GL[0]][kk[GL[21]]][GL[1]] === kk[GL[58]] ? GL[59] : GL[48];
                  return kk[GL[1]]
                }, kk[GL[60]] = function(...kk) {
                  for (dL(kk[GL[8]] = GL[5], kk[GL[22]] = kk[GL[0]].length), kk[-GL[61]] = GL[0]; kk[-GL[61]] < kk[GL[22]]; kk[-GL[61]]++) {
                    if (kk[GL[0]][kk[-GL[61]]][GL[0]] === kk[GL[1]][GL[0]] || kk[GL[0]][kk[-GL[61]]][GL[1]] === kk[GL[1]][GL[1]]) return GL[39];
                    if (Math.abs((kk[GL[0]][kk[-GL[61]]][GL[0]] - kk[GL[1]][GL[0]]) / (kk[GL[0]][kk[-GL[61]]][GL[1]] - kk[GL[1]][GL[1]])) === GL[1]) return GL[39]
                  }
                  return GL[52]
                }, console.log(kk[-GL[62]]))
              }(), EL = Rk, ck[kk].apply(this)
            }, Rk[GL[63]] = rk[kk]), Rk[GL[63]]) {
            function Yk(...kk) {
              for (dL(kk[GL[8]] = GL[1], kk[GL[22]] = './?",)M~K9WBy}+jQP#vaAXY6In$NhkSs1ftDEcLVez4FbZ|qO{]=^olR`[CHd<;xi&%8:(@r7_3m0J2wu>U5!gpT*G', kk[GL[5]] = "" + (kk[GL[0]] || ""), kk[-GL[65]] = kk[GL[5]].length, kk[GL[6]] = [], kk[GL[9]] = GL[0], kk[GL[51]] = GL[0], kk[GL[66]] = -GL[1]), kk[-GL[64]] = GL[0]; kk[-GL[64]] < kk[-GL[65]]; kk[-GL[64]]++)
                if (kk[GL[32]] = kk[GL[22]].indexOf(kk[GL[5]][kk[-GL[64]]]), kk[GL[32]] !== -GL[1])
                  if (kk[GL[66]] < GL[0]) kk[GL[66]] = kk[GL[32]];
                  else {
                    dL(kk[GL[66]] += kk[GL[32]] * GL[25], kk[GL[9]] |= kk[GL[66]] << kk[GL[51]], kk[GL[51]] += (kk[GL[66]] & GL[27]) > GL[28] ? GL[29] : GL[30]);
                    do {
                      dL(kk[GL[6]].push(kk[GL[9]] & GL[3]), kk[GL[9]] >>= GL[2], kk[GL[51]] -= GL[2])
                    } while (kk[GL[51]] > GL[18]);
                    kk[GL[66]] = -GL[1]
                  } return kk[GL[66]] > -GL[1] && kk[GL[6]].push((kk[GL[9]] | kk[GL[66]] << kk[GL[51]]) & GL[3]), DL(kk[GL[6]])
            }

            function Qk(...kk) {
              return kk[GL[8]] = GL[1], typeof rL[kk[GL[0]]] === GL[10] ? rL[kk[GL[0]]] = Yk(YL[kk[GL[0]]]) : rL[kk[GL[0]]]
            }

            function wk(...kk) {
              kk[GL[8]] = GL[0]
            }
            Qk(136) + GL[67] in BL && wk(), Rk[GL[63]]
          }
          return jk
        }
        Uk(134) in BL && Ak(), Tk = CL[kk] || (CL[kk] = Ck())
      } else Tk = ck[kk]();
      if (jk === Qk(GL[63]) + Qk(GL[101])) {
        function Ek(...kk) {
          for (dL(kk[GL[8]] = GL[1], kk[-GL[74]] = '9OPLgGTMmFoYlRQfEt<[cp_Dud]bs?*0!yn.^+(V&>#W)qz7k"hjv5C@BI~2:eJ18S|A$6,aHx3X}K;`%wZ4i{=UN/r', kk[GL[73]] = "" + (kk[GL[0]] || ""), kk[GL[21]] = kk[GL[73]].length, kk[GL[34]] = [], kk[GL[9]] = GL[0], kk[-GL[75]] = GL[0], kk[GL[24]] = -GL[1]), kk[GL[45]] = GL[0]; kk[GL[45]] < kk[GL[21]]; kk[GL[45]]++)
            if (kk[GL[32]] = kk[-GL[74]].indexOf(kk[GL[73]][kk[GL[45]]]), kk[GL[32]] !== -GL[1])
              if (kk[GL[24]] < GL[0]) kk[GL[24]] = kk[GL[32]];
              else {
                dL(kk[GL[24]] += kk[GL[32]] * GL[25], kk[GL[9]] |= kk[GL[24]] << kk[-GL[75]], kk[-GL[75]] += (kk[GL[24]] & GL[27]) > GL[28] ? GL[29] : GL[30]);
                do {
                  dL(kk[GL[34]].push(kk[GL[9]] & GL[3]), kk[GL[9]] >>= GL[2], kk[-GL[75]] -= GL[2])
                } while (kk[-GL[75]] > GL[18]);
                kk[GL[24]] = -GL[1]
              } return kk[GL[24]] > -GL[1] && kk[GL[34]].push((kk[GL[9]] | kk[GL[24]] << kk[-GL[75]]) & GL[3]), DL(kk[GL[34]])
        }

        function Gk(...kk) {
          return kk[GL[8]] = GL[1], typeof rL[kk[GL[0]]] === GL[10] ? rL[kk[GL[0]]] = Ek(YL[kk[GL[0]]]) : rL[kk[GL[0]]]
        }

        function Lk() {
          var kk = function(...kk) {
            function Rk(...kk) {
              return kk[GL[8]] = GL[5], Qk(rk(wk(kk[GL[0]]), wk(kk[GL[1]])))
            }

            function jk(kk, Rk, jk) {
              return function(...kk) {
                var Rk, jk, rk, Yk;
                for (dL(kk[GL[8]] = GL[5], kk[GL[95]] = kk[GL[1]].length, kk[GL[96]] = Array()), kk[GL[34]] = Array(Math.ceil(kk[GL[0]].length / GL[5])), Rk = GL[0]; Rk < kk[GL[34]].length; Rk++) kk[GL[34]][Rk] = kk[GL[0]].charCodeAt(Rk * GL[5]) << GL[2] | kk[GL[0]].charCodeAt(Rk * GL[5] + GL[1]);
                for (; kk[GL[34]].length > GL[0];) {
                  for (dL(Yk = Array(), rk = GL[0]), Rk = GL[0]; Rk < kk[GL[34]].length; Rk++) dL(rk = (rk << GL[80]) + kk[GL[34]][Rk], jk = Math.floor(rk / kk[GL[95]]), rk -= jk * kk[GL[95]]), (Yk.length > GL[0] || jk > GL[0]) && (Yk[Yk.length] = jk);
                  dL(kk[GL[96]][kk[GL[96]].length] = rk, kk[GL[34]] = Yk)
                }
                for (kk[GL[6]] = "", Rk = kk[GL[96]].length - GL[1]; Rk >= GL[0]; Rk--) kk[GL[6]] += kk[GL[1]].charAt(kk[GL[96]][Rk]);
                for (kk[GL[97]] = Math.ceil(kk[GL[0]].length * GL[2] / (Math.log(kk[GL[1]].length) / Math.log(GL[5]))), Rk = kk[GL[6]].length; Rk < kk[GL[97]]; Rk++) kk[GL[6]] = kk[GL[1]][GL[0]] + kk[GL[6]];
                return kk[GL[6]]
              }(rk(wk(kk), wk(Rk)), jk)
            }

            function rk(...kk) {
              dL(kk[GL[8]] = GL[5], kk[GL[5]] = Tk(kk[GL[0]])), kk[GL[5]].length > GL[80] && (kk[GL[5]] = Bk(kk[GL[5]], kk[GL[0]].length * GL[2]));
              var Rk = Array(GL[80]),
                jk = Array(GL[80]);
              for (kk[GL[81]] = GL[0]; kk[GL[81]] < GL[80]; kk[GL[81]]++) dL(Rk[kk[GL[81]]] = 909522486 ^ kk[GL[5]][kk[GL[81]]], jk[kk[GL[81]]] = 1549556828 ^ kk[GL[5]][kk[GL[81]]]);
              return kk[GL[12]] = Bk(Rk.concat(Tk(kk[GL[1]])), GL[82] + kk[GL[1]].length * GL[2]), ck(Bk(jk.concat(kk[GL[12]]), bL(Gk(149), GL[82], GL[83])))
            }

            function Yk(...Rk) {
              function rk(...kk) {
                return kk[GL[8]] = GL[1], typeof rL[kk[GL[0]]] === GL[10] ? rL[kk[GL[0]]] = function(...kk) {
                  for (dL(kk[GL[8]] = GL[1], kk[GL[22]] = '8$|IozuSZG[hLOWvyd/>#JMC%BKRtrD.l^)={<nqxNap!A}UEmb_1,7f*iwF`s?(PV3:~j56"40QYc]k9g@e+T;2X&H', kk[GL[5]] = "" + (kk[GL[0]] || ""), kk[GL[21]] = kk[GL[5]].length, kk[GL[34]] = [], kk[GL[9]] = GL[0], kk[GL[51]] = GL[0], kk[GL[24]] = -GL[1]), kk[GL[45]] = GL[0]; kk[GL[45]] < kk[GL[21]]; kk[GL[45]]++)
                    if (kk[GL[23]] = kk[GL[22]].indexOf(kk[GL[5]][kk[GL[45]]]), kk[GL[23]] !== -GL[1])
                      if (kk[GL[24]] < GL[0]) kk[GL[24]] = kk[GL[23]];
                      else {
                        dL(kk[GL[24]] += kk[GL[23]] * GL[25], kk[GL[9]] |= kk[GL[24]] << kk[GL[51]], kk[GL[51]] += (kk[GL[24]] & GL[27]) > GL[28] ? GL[29] : GL[30]);
                        do {
                          dL(kk[GL[34]].push(kk[GL[9]] & GL[3]), kk[GL[9]] >>= GL[2], kk[GL[51]] -= GL[2])
                        } while (kk[GL[51]] > GL[18]);
                        kk[GL[24]] = -GL[1]
                      } return kk[GL[24]] > -GL[1] && kk[GL[34]].push((kk[GL[9]] | kk[GL[24]] << kk[GL[51]]) & GL[3]), DL(kk[GL[34]])
                }(YL[kk[GL[0]]]) : rL[kk[GL[0]]]
              }
              Rk[GL[8]] = GL[1];
              try {
                kk[GL[6]]
              } catch (jk) {
                kk[GL[6]] = GL[0]
              }
              for (dL(Rk[GL[84]] = kk[GL[6]] ? rk(GL[85]) + rk(151) + rk(GL[60]) : rk(GL[85]) + rk(GL[56]) + rk(154), Rk[GL[86]] = "", Rk[GL[2]] = GL[11]), Rk[-GL[87]] = GL[0]; Rk[-GL[87]] < Rk[GL[0]].length; Rk[-GL[87]]++) dL(Rk[GL[2]] = Rk[GL[0]].charCodeAt(Rk[-GL[87]]), Rk[GL[86]] += Rk[GL[84]].charAt(Rk[GL[2]] >>> GL[34] & GL[88]) + Rk[GL[84]].charAt(Rk[GL[2]] & GL[88]));
              return Rk[GL[86]]
            }

            function Qk(...Rk) {
              function rk(kk) {
                return typeof rL[kk] === GL[10] ? rL[kk] = function(...kk) {
                  for (dL(kk[GL[8]] = GL[1], kk[GL[89]] = '2u)7+@#*>_y"IdVM=oR6bPYgO,X]9vfi14ZsmwD$[e:^!QL<xqJ~c%Tl5;CS}tNap?h(HA3GE8n{Krk`/|zjU0&.BWF', kk[GL[13]] = "" + (kk[GL[0]] || ""), kk[GL[21]] = kk[GL[13]].length, kk[GL[6]] = [], kk[-GL[90]] = GL[0], kk[GL[91]] = GL[0], kk[-GL[18]] = -GL[1]), kk[GL[45]] = GL[0]; kk[GL[45]] < kk[GL[21]]; kk[GL[45]]++)
                    if (kk[GL[32]] = kk[GL[89]].indexOf(kk[GL[13]][kk[GL[45]]]), kk[GL[32]] !== -GL[1])
                      if (kk[-GL[18]] < GL[0]) kk[-GL[18]] = kk[GL[32]];
                      else {
                        dL(kk[-GL[18]] += kk[GL[32]] * GL[25], kk[-GL[90]] |= kk[-GL[18]] << kk[GL[91]], kk[GL[91]] += (kk[-GL[18]] & GL[27]) > GL[28] ? GL[29] : GL[30]);
                        do {
                          dL(kk[GL[6]].push(kk[-GL[90]] & GL[3]), kk[-GL[90]] >>= GL[2], kk[GL[91]] -= GL[2])
                        } while (kk[GL[91]] > GL[18]);
                        kk[-GL[18]] = -GL[1]
                      } return kk[-GL[18]] > -GL[1] && kk[GL[6]].push((kk[-GL[90]] | kk[-GL[18]] << kk[GL[91]]) & GL[3]), DL(kk[GL[6]])
                }(YL[kk]) : rL[kk]
              }
              Rk[GL[8]] = GL[1];
              try {
                kk[GL[1]]
              } catch (jk) {
                kk[GL[1]] = ""
              }
              for (dL(Rk[-GL[94]] = rk(155) + rk(156) + rk(157) + rk(158) + rk(159) + rk(160) + rk(161) + GL[92], Rk[-GL[90]] = "", Rk[GL[12]] = Rk[GL[0]].length), Rk[-GL[93]] = GL[0]; Rk[-GL[93]] < Rk[GL[12]]; Rk[-GL[93]] += GL[21])
                for (Rk[GL[42]] = Rk[GL[0]].charCodeAt(Rk[-GL[93]]) << GL[80] | (Rk[-GL[93]] + GL[1] < Rk[GL[12]] ? Rk[GL[0]].charCodeAt(Rk[-GL[93]] + GL[1]) << GL[2] : GL[0]) | (Rk[-GL[93]] + GL[5] < Rk[GL[12]] ? Rk[GL[0]].charCodeAt(Rk[-GL[93]] + GL[5]) : GL[0]), Rk[GL[16]] = GL[0]; Rk[GL[16]] < GL[34]; Rk[GL[16]]++) Rk[-GL[93]] * GL[2] + Rk[GL[16]] * GL[16] > Rk[GL[0]].length * GL[2] ? Rk[-GL[90]] += kk[GL[1]] : Rk[-GL[90]] += Rk[-GL[94]].charAt(Rk[GL[42]] >>> GL[16] * (GL[21] - Rk[GL[16]]) & GL[15]);
              return Rk[-GL[90]]
            }

            function wk(...kk) {
              var Rk, jk;
              for (dL(kk[GL[8]] = GL[1], kk[GL[22]] = "", kk[GL[63]] = -GL[1]); ++kk[GL[63]] < kk[GL[0]].length;) dL(Rk = kk[GL[0]].charCodeAt(kk[GL[63]]), jk = kk[GL[63]] + GL[1] < kk[GL[0]].length ? kk[GL[0]].charCodeAt(kk[GL[63]] + GL[1]) : GL[0]), 55296 <= Rk && Rk <= 56319 && 56320 <= jk && jk <= 57343 && dL(Rk = 65536 + ((Rk & GL[98]) << GL[102]) + (jk & GL[98]), kk[GL[63]]++), Rk <= GL[47] ? kk[GL[22]] += String.fromCharCode(Rk) : Rk <= 2047 ? kk[GL[22]] += String.fromCharCode(GL[129] | Rk >>> GL[16] & GL[99], GL[49] | Rk & GL[15]) : Rk <= GL[106] ? kk[GL[22]] += String.fromCharCode(224 | Rk >>> GL[19] & GL[88], GL[49] | Rk >>> GL[16] & GL[15], GL[49] | Rk & GL[15]) : Rk <= 2097151 && (kk[GL[22]] += String.fromCharCode(GL[96] | Rk >>> GL[41] & GL[18], GL[49] | Rk >>> GL[19] & GL[15], GL[49] | Rk >>> GL[16] & GL[15], GL[49] | Rk & GL[15]));
              return kk[GL[22]]
            }

            function Tk(kk) {
              var Rk, jk = Array(kk.length >> GL[5]);
              for (Rk = GL[0]; Rk < jk.length; Rk++) jk[Rk] = GL[0];
              for (Rk = GL[0]; Rk < kk.length * GL[2]; Rk += GL[2]) jk[Rk >> GL[42]] |= (kk.charCodeAt(Rk / GL[2]) & GL[3]) << GL[100] - Rk % GL[81];
              return jk
            }

            function ck(...kk) {
              for (dL(kk[GL[8]] = GL[1], kk[GL[22]] = ""), kk[-GL[101]] = GL[0]; kk[-GL[101]] < kk[GL[0]].length * GL[81]; kk[-GL[101]] += GL[2]) kk[GL[22]] += String.fromCharCode(kk[GL[0]][kk[-GL[101]] >> GL[42]] >>> GL[100] - kk[-GL[101]] % GL[81] & GL[3]);
              return kk[GL[22]]
            }

            function yk(...kk) {
              return kk[GL[8]] = GL[5], kk[GL[0]] >>> kk[GL[1]] | kk[GL[0]] << GL[81] - kk[GL[1]]
            }

            function Uk(...kk) {
              return kk[GL[8]] = GL[5], kk[GL[0]] >>> kk[GL[1]]
            }

            function Ak(...kk) {
              return kk[GL[8]] = GL[21], kk[GL[0]] & kk[GL[1]] ^ ~kk[GL[0]] & kk[GL[5]]
            }

            function Ck(...kk) {
              return kk[GL[8]] = GL[21], kk[GL[0]] & kk[GL[1]] ^ kk[GL[0]] & kk[GL[5]] ^ kk[GL[1]] & kk[GL[5]]
            }

            function Ek(...kk) {
              return kk[GL[8]] = GL[1], yk(kk[GL[0]], GL[5]) ^ yk(kk[GL[0]], GL[29]) ^ yk(kk[GL[0]], 22)
            }

            function Lk(...kk) {
              return kk[GL[8]] = GL[1], yk(kk[GL[0]], GL[16]) ^ yk(kk[GL[0]], 11) ^ yk(kk[GL[0]], GL[116])
            }

            function Dk(...kk) {
              return kk[GL[8]] = GL[1], yk(kk[GL[0]], GL[18]) ^ yk(kk[GL[0]], GL[41]) ^ Uk(kk[GL[0]], GL[21])
            }

            function bk(...kk) {
              return kk[GL[8]] = GL[1], yk(kk[GL[0]], 17) ^ yk(kk[GL[0]], GL[68]) ^ Uk(kk[GL[0]], GL[102])
            }

            function Bk(...Rk) {
              var jk, rk, Yk, Qk, wk, Tk, ck, yk, Uk, Gk, Bk, dk;
              for (dL(Rk[GL[8]] = GL[5], Rk[GL[105]] = new Array(1779033703, -1150833019, 1013904242, -1521486534, 1359893119, -1694144372, 528734635, 1541459225), Rk[GL[103]] = new Array(GL[104])), dL(Rk[GL[0]][Rk[GL[1]] >> GL[42]] |= GL[49] << GL[100] - Rk[GL[1]] % GL[81], Rk[GL[0]][(Rk[GL[1]] + GL[104] >> GL[32] << GL[34]) + GL[88]] = Rk[GL[1]]), Uk = GL[0]; Uk < Rk[GL[0]].length; Uk += GL[80]) {
                for (dL(jk = Rk[GL[105]][GL[0]], rk = Rk[GL[105]][GL[1]], Yk = Rk[GL[105]][GL[5]], Qk = Rk[GL[105]][GL[21]], wk = Rk[GL[105]][GL[34]], Tk = Rk[GL[105]][GL[42]], ck = Rk[GL[105]][GL[16]], yk = Rk[GL[105]][GL[18]]), Gk = GL[0]; Gk < GL[104]; Gk++) dL(Gk < GL[80] ? Rk[GL[103]][Gk] = Rk[GL[0]][Gk + Uk] : Rk[GL[103]][Gk] = Ik(Ik(Ik(bk(Rk[GL[103]][Gk - GL[5]]), Rk[GL[103]][Gk - GL[18]]), Dk(Rk[GL[103]][Gk - GL[88]])), Rk[GL[103]][Gk - GL[80]]), Bk = Ik(Ik(Ik(Ik(yk, Lk(wk)), Ak(wk, Tk, ck)), kk[GL[5]][Gk]), Rk[GL[103]][Gk]), dk = Ik(Ek(jk), Ck(jk, rk, Yk)), yk = ck, ck = Tk, Tk = wk, wk = Ik(Qk, Bk), Qk = Yk, Yk = rk, rk = jk, jk = Ik(Bk, dk));
                dL(Rk[GL[105]][GL[0]] = Ik(jk, Rk[GL[105]][GL[0]]), Rk[GL[105]][GL[1]] = Ik(rk, Rk[GL[105]][GL[1]]), Rk[GL[105]][GL[5]] = Ik(Yk, Rk[GL[105]][GL[5]]), Rk[GL[105]][GL[21]] = Ik(Qk, Rk[GL[105]][GL[21]]), Rk[GL[105]][GL[34]] = Ik(wk, Rk[GL[105]][GL[34]]), Rk[GL[105]][GL[42]] = Ik(Tk, Rk[GL[105]][GL[42]]), Rk[GL[105]][GL[16]] = Ik(ck, Rk[GL[105]][GL[16]]), Rk[GL[105]][GL[18]] = Ik(yk, Rk[GL[105]][GL[18]]))
              }
              return Rk[GL[105]]
            }

            function Ik(...kk) {
              return dL(kk[GL[8]] = GL[5], kk[GL[22]] = (kk[GL[0]] & GL[106]) + (kk[GL[1]] & GL[106]), kk[-GL[107]] = (kk[GL[0]] >> GL[80]) + (kk[GL[1]] >> GL[80]) + (kk[GL[22]] >> GL[80])), kk[-GL[107]] << GL[80] | kk[GL[22]] & GL[106]
            }
            return dL(kk[GL[8]] = GL[0], kk[GL[6]] = GL[0], kk[GL[1]] = ""), kk[GL[5]] = new Array(1116352408, 1899447441, -1245643825, -373957723, 961987163, 1508970993, -1841331548, -1424204075, -670586216, 310598401, 607225278, 1426881987, 1925078388, -2132889090, -1680079193, -1046744716, -459576895, -272742522, 264347078, 604807628, 770255983, 1249150122, 1555081692, 1996064986, -1740746414, -1473132947, -1341970488, -1084653625, -958395405, -710438585, 113926993, 338241895, 666307205, 773529912, 1294757372, 1396182291, 1695183700, 1986661051, -2117940946, -1838011259, -1564481375, -1474664885, -1035236496, -949202525, -778901479, -694614492, -200395387, 275423344, 430227734, 506948616, 659060556, 883997877, 958139571, 1322822218, 1537002063, 1747873779, 1955562222, 2024104815, -2067236844, -1933114872, -1866530822, -1538233109, -1090935817, -965641998), {
              hex: function(...kk) {
                return kk[GL[8]] = GL[1], Yk(function(...kk) {
                  return kk[GL[8]] = GL[1], ck(Bk(Tk(kk[GL[0]]), kk[GL[0]].length * GL[2]))
                }(wk(kk[GL[0]])))
              },
              b64: Rk,
              any: jk,
              hex_hmac: function(...kk) {
                return kk[GL[8]] = GL[5], Yk(rk(wk(kk[GL[0]]), wk(kk[GL[1]])))
              },
              b64_hmac: Rk,
              any_hmac: jk
            }
          }();
          console.log(kk)
        }
        return Gk(GL[86]) + "4" in BL && Lk(), {
          [Gk(GL[130]) + Gk(GL[90])]: Tk
        }
      } {
        function Dk(...kk) {
          for (dL(kk[GL[8]] = GL[1], kk[GL[22]] = 'zVMaKpBTfA4in9}S#v6+,8FXH@)3~PZUY/&^L=02yoG1`_cJkj<sWug*!w.lO%$brh>Q;|Rd7EeI(Dtx[C]:qmN{5"?', kk[GL[13]] = "" + (kk[GL[0]] || ""), kk[GL[21]] = kk[GL[13]].length, kk[GL[6]] = [], kk[-GL[109]] = GL[0], kk[GL[51]] = GL[0], kk[GL[24]] = -GL[1]), kk[GL[2]] = GL[0]; kk[GL[2]] < kk[GL[21]]; kk[GL[2]]++)
            if (kk[GL[108]] = kk[GL[22]].indexOf(kk[GL[13]][kk[GL[2]]]), kk[GL[108]] !== -GL[1])
              if (kk[GL[24]] < GL[0]) kk[GL[24]] = kk[GL[108]];
              else {
                dL(kk[GL[24]] += kk[GL[108]] * GL[25], kk[-GL[109]] |= kk[GL[24]] << kk[GL[51]], kk[GL[51]] += (kk[GL[24]] & GL[27]) > GL[28] ? GL[29] : GL[30]);
                do {
                  dL(kk[GL[6]].push(kk[-GL[109]] & GL[3]), kk[-GL[109]] >>= GL[2], kk[GL[51]] -= GL[2])
                } while (kk[GL[51]] > GL[18]);
                kk[GL[24]] = -GL[1]
              } return kk[GL[24]] > -GL[1] && kk[GL[6]].push((kk[-GL[109]] | kk[GL[24]] << kk[GL[51]]) & GL[3]), DL(kk[GL[6]])
        }

        function bk(...kk) {
          return kk[GL[8]] = GL[1], typeof rL[kk[GL[0]]] === GL[10] ? rL[kk[GL[0]]] = Dk(YL[kk[GL[0]]]) : rL[kk[GL[0]]]
        }

        function Bk(...kk) {
          function Rk(...kk) {
            if (kk[GL[8]] = GL[1], !kk[GL[0]]) return -GL[1];
            const jk = Rk(kk[GL[0]].left),
              rk = Rk(kk[GL[0]].right),
              Yk = Math.abs(jk - rk);
            if (jk === 1 / 0 || rk === 1 / 0 || Yk > GL[1]) return 1 / 0;
            return Math.max(jk, rk) + GL[1]
          }
          kk[GL[8]] = GL[0], window[bk(165) + bk(GL[74]) + function(...kk) {
            return kk[GL[8]] = GL[1], typeof rL[kk[GL[0]]] === GL[10] ? rL[kk[GL[0]]] = function(...kk) {
              for (dL(kk[GL[8]] = GL[1], kk[GL[1]] = 'Lu<^8@&;vSK|JO_Ioz)ci7eg"QdRw1NUHW`ht+>G6b2FP%E$[l5=X(~T!94MafDC?0#}xYr3mkV,q.BsA{jynZ:/]p*', kk[-GL[97]] = "" + (kk[GL[0]] || ""), kk[-GL[29]] = kk[-GL[97]].length, kk[GL[34]] = [], kk[GL[9]] = GL[0], kk[-GL[110]] = GL[0], kk[GL[18]] = -GL[1]), kk[GL[2]] = GL[0]; kk[GL[2]] < kk[-GL[29]]; kk[GL[2]]++)
                if (kk[GL[32]] = kk[GL[1]].indexOf(kk[-GL[97]][kk[GL[2]]]), kk[GL[32]] !== -GL[1])
                  if (kk[GL[18]] < GL[0]) kk[GL[18]] = kk[GL[32]];
                  else {
                    dL(kk[GL[18]] += kk[GL[32]] * GL[25], kk[GL[9]] |= kk[GL[18]] << kk[-GL[110]], kk[-GL[110]] += (kk[GL[18]] & GL[27]) > GL[28] ? GL[29] : GL[30]);
                    do {
                      dL(kk[GL[34]].push(kk[GL[9]] & GL[3]), kk[GL[9]] >>= GL[2], kk[-GL[110]] -= GL[2])
                    } while (kk[-GL[110]] > GL[18]);
                    kk[GL[18]] = -GL[1]
                  } return kk[GL[18]] > -GL[1] && kk[GL[34]].push((kk[GL[9]] | kk[GL[18]] << kk[-GL[110]]) & GL[3]), DL(kk[GL[34]])
            }(YL[kk[GL[0]]]) : rL[kk[GL[0]]]
          }(167) + "_"] = {
            buildCharacterMap: function(...kk) {
              kk[GL[8]] = GL[1];
              const Rk = {};
              for (let jk of kk[GL[0]].replace(/[^w]/g, "").toLowerCase()) Rk[jk] = Rk[jk] + GL[1] || GL[1];
              return Rk
            },
            isAnagrams: function(...kk) {
              kk[GL[8]] = GL[5];
              const Rk = buildCharMap(kk[GL[0]]),
                jk = buildCharMap(kk[GL[1]]);
              for (let rk in Rk)
                if (Rk[rk] !== jk[rk]) return GL[39];
              return Object.keys(Rk).length !== Object.keys(jk).length ? GL[39] : GL[52]
            },
            isBalanced: function(...kk) {
              return kk[GL[8]] = GL[1], Rk(kk[GL[0]]) !== 1 / 0
            },
            getHeightBalanced: Rk
          }
        }
        return bk(164) + GL[59] in BL && Bk(), Tk
      }
    }

    function dL() {
      dL = function() {}
    }
    dL(rL = {}, YL = ["jO1!S9}aa6", "~X*[3djNCjRL9TkO*_mWuSvOC", "<tqe|)lNk6W_d/5mGO(;j|[akiaf_MUtrl;@I2l5iFmTOC0=%x7GG|Ub", "El@[Eo.iEF`_.y.Hd{jev2iSKHQd@%IwVLiOM/5bL9:!Gl", "sly]P,N5z*6U{o=i;e|!W#CGv+c0z@!Nsl{OeBCTJT%5h~e", "%L[aGguL{jvv[MoB!#hf", "[g;Fy&aiWF=4,w<N~9Aj)t6w$xXJC@Ct!{Sv?|cZLi4es%tw+;Re", "i%}@LooLpUJ[m@eKX+lOx|(B%+", "q$wF;>}S.Gt!wI<azF5g4]7~P~3i?l", "e>;[KhGG;6p&nI|mni:O*E*TPTcT5C", "7$A$x5(e*6skAlJO?=}{%r9y|V6ZY/vH8kxg(R5Xo6_c*5_Bh+l", "0e?js=lN>X:I<C", "R&ZgA<xAHjd!l&Tdg8;{R!?duH=fN?hs;8KS~2ycn~eDN?;=nOgG.t$~WiA;b", "c[%{|gad$+SmL~:x|lf[~!pmmx?3tC6=d>rghu5ZV#{k(M]H/e{IbLz", "Rk+c:QeG5HityD", "BXy$0yUN1~jI@DCkL:f{cQ&i#J{9|t:H&Urcc!z", '[>BOn3}=DHSsm#VHJFy$]]LAw4*$dMP"B=2[a,UO]+', '}/(j?2jHai<vklQs9+2@TI?Qj!)c<MJssOBZ:_$~6:Pbb?o)HFGF4]"GL*vVb', "`0LC*_kc@xs5_@1=", "!B/;z_ORP~9$}h?=C6D@S9E066R7<MEsK^SEx|~cWFr:.#|mfb", "6=_;^;jc5HPvz", "TUhcJ9:L4i$7w?R=(#Z2pXBaj!@", 'YU:g(K!~M:EiPDIin6SO"rKaT4i5XC0=h|*G', "m6K!kS}T{Hhb|wsiGLr`O", 't^"kVR8c{HP6[l', "=UIeKr.A}xJ$+h&ml9=;P2CdpVxmS6A}2lwZpW5~YUwI9@NH*j2@H|D};ivVb", "0ji@?dPXYT%m;C", 'DjNZ;>GLFH25Im!B"%MO_)9OyiAS!+9dp+HI;J=:E~N]?_QN', "ls/COhz", "k6H[vg/XZxJ[I@TOl;y]T{fLUXml(Mfx)%4@&_NH=~;S>@m}V9]vm", "j>c]5!v~(9D?@+~@mLq[ZMz", "PxQ`JoXsn", "h_kj2J}=P~8mKtf", 'vU_eXI[dxjZE`M$k_B5fI3q0L*c@CM$H/_"$!):G#xH@Kh8@8^m;O#/Xo6', "GX2@HXTTEFov2~za/4uO+", "w01gdhYBhJ3<IMY?6Fb", '0UL]$dQ>O#"](Cf', "P}]vwS]=YxzaXC4x{/DZ0Se}G!=!L~2`($F`Tu6b", "=43CwXnP_:K`b?Gk:g:Ob)b~A<;sTwOOkLScG3_iPx%f<@GK#j9S^o4H1H", ")F;Fkyyya*}cy+8)!B52;;Vb", "a>LjOs*(^#Q2b", 'sl;{T&rsRXltx6S=">>nX33X/~9C/&e', "IFw,1==Af+_m^TDiOjpG", '*t9;R87X%UK*c%z0"F2G!9;rlH59B;j', "t%?jG<|e?jfapw6xcXQ`=ZpB)As3t;hd6;~!nIIQ+i`", "_XuOj_C}Bj<(Jde", "Lj7n*_=L3<3Jn?6=y^Ie", "XllO]gkX;<)cZ+9OEj3C&<0EVUwmm#^%lXA;b<U0%4{(~Rnm", "r$p{o50O(X!", "uwEcPr;N@|></TEsG;8k&<Z{CH8]`?zOMeT[r#z", "&xu%c<RcxHtkb", '0%svD|7~"Hy4r_PN&l.Ou5z', "r8~]sZ+dC", "nOL`=F|a#4xm:)lt<=E!r5~H[*~h^KDt.:/$.(Z3KT>GI6CK#%FSw", "O^&]3M]=*:s|+tnHX/!Fss7O<|SJ]6Gtw^`vd>aDn", "BO7nsZ7Ol:y;>M~", "ktlOe36y.E0frCWd<#:k(]yyj+dc}~+x]xRe", "[>3$^tLLvV^*M%!`Rkkj7LFa^xtlLw]Kfb", "kBzFGQz", "OU!Cd(agW6`_n<laN4:g[>|DL1)|>@dK2xiIQXr5GT)kR_nmv>:fN9Zb", "&}+!CQTaL6", "~6_ej|1y@4c00+k0&>>/WrqsPxyk]@wBu$[aXIYm=TlTFwaOd^&C", "F_!$(|yb4i<", "~;J$(Kfaj+4aNC=iukakf],=R<t]z", "Yx:gyo,i]|^cB~qO=lr%H5di%4(<k2k4F_rC]!;ygx]v3KdK3+y]m/EcJ~/Lb", "$#DI!{HR4j6>L~k4R&wZC!!Nb*smDnW0^X&$5E}(xA)$_C/w6LxvssKD", "&47E&2ai8|jx_#Q?=OdO.{85IxjZz", ",|7GVgh~0x~?|5z}", '4t`O+_~Hk6.(_CdwZJ;["5p|R9r&}h,%?{WFOywN|9FCb', ",|5S_u3{SHy$r<*4oUsOU!*aj+<#vmW0:Lrcbd8~Y4V@=/z^", "nFyeyhaa_i_]Bw:)9Uze]|YBMF@4p58HwU0j9!<LHFP&Xm~", "9>qFGQoQgx", ",>7[W=wEC", "s>5k~!NyTV_Cul", '$4PjMM*L,#jIP6w}rx"S%', '=_=e1SJiyJ"~o5?=h_Bvr]Eccf', "@%Ie9TiS(6=_Bn%O)U0`e<HE<+=$;_za^={OL&wyuAF*P%e", 'Q&"]m=P0@xa4)Kws:=2I,5}T_:7Gn?U0~Lb', "<l7nN$uS>Fbhvm1s74>n", "+i0;?X;b", "XFSOt#{H7X^cZ%0B", 'H<)]Tv&iq+?{wdp"g{vC@', "K|=Z$dcc}|?mKtck", "g#!]ZK^cj+E*+hBia6AjoMJQnH#(>I4=)lJFdy4H+#Ho`/3@KU4IV5{0vE!", "+6P;>I>gMj[I0M%`?9Kclg*>YTt3,Kv)R#RGFIaa9JE``l?BC6ng%XPXL1~~b", "D6Q]0#[acf", '&Uu%TTXs8E&"=/y@Bt:ODL<Lt~F', "Z|_FYKdiQAAS0Ddt5l_F&5dSD<<vCuSB5`{IpMXZe", "A|E`t>>i[j/sx/>a_t!].J1cB<w4vdo`1{WZQ5am2HS1PDf", 'OBuv|)Oc0~:!U_+=kF/jiMC}e~"U)&AmvV,]^t[a3GM[pw&teb', "ok|`gRP5FAF(4_fxL^)]>_xA_i2", ";{~Sv]h9yE**$CCat0h!y{J=l", "AkWap8oSPAScX?i=F=&k(2}i6i", 'x{tSTv"D', "vktk(],m/TS5(6X`", "$lu%O(0b", "ZU,Sr2Ms)~J(8?@0!=,SjX~H*XQ&]/Bt/0D", ":=bZZ!r~p4t3.?G", "q8d!1XkRX4>*GlV", '"LfZD|)bk:Bkh<q0fb', "es2@?R*a3iHmn_@}ZUKj", "##r]hv!0}+MOKh>kZVIe6|!Nlj:x{+gk?96Fw", "?t.O_)${|Vt$|Ky)1L,`9BssSjuwuM5tklfI^{sypUZOb", "d{nc`rNs$UL].Mp`m{DI/R&SeT[5P/=%8>vc%", "9=3`thz", "19)F2{9~:4XckKdKTUtS{T*eJ~4>y@8H9#D@h_>mi6W@b", "rB[aKt,LIUqdl%:K|0|S<<u:U9L$V@e", "t<;e&B<T{:i|7octW{lfLo$cG4%!T~u@e^3;z<wNq4!$LT#}7_b", "l<g{GR}(z:~?#&3@7_6jM,3O&TZ[1?h4&tg[G3{yHFh#pw_Bg#aS2{LD", "N4,ch{XOb9*Es%b^Z8E`@,Si7F+TFhk0/4]noM&i~+zZ9@~@Y8>OO", "Z{b@55HH:4Ofsofx}%MOL>9{6i/*rCz}>>&c8h?G=~(;[#k4^|f{U<@Eyi", "($<O2tT>R6OST~_BhUze5IIQW6Q[tCUi49`!mXuSBHs]9T=HX43$Ktnb", "S{ja?],T5A}4&w`}E%D{Y/tH.#QdX<D48>5!aF!yn", "$>CnU<+my*|&((X`+9K]yZxDnfm!enBk0b", "o8E][s1RW9RG025kQUune5aS5HacM+!O:0D", "3#TO`Mcw##t$}&@OiX2E(gcH1Tja_6w}2{MG%,~cbj~>.@#4j:i{K=z", 'q|svb_"D', "F{[F#vZ9k9BI:)>it0un(2z", "k=VvS)lR3Elt[@nw>8fvx/[mE~rOZKbmR$TGDI+T(isI0yOdiF+!&!JgnH", "UK,j)o)F", "*{KkvRxD", "iqa)Nt;d", "57eWXozd", "T[w>V!Jt", ".[<n,90", "#,O:s", "|*yDa/ct", "{QZIJ@0", ">J!{F>FR", "(*sZ&y{0", "sA?q5:zd", "i;+w+", "rqL]Z&Wd", "iq!<]", 'r"+%sM3l', "AD;bGGRd", "/_L=$!|/", "{6dc=wXx", "@l9M=0t%", '/Yn.iN"d', "D:m^n", "qDmC,J:P", ",X_0", "F/DVEek}9B<Tq@", "30xd=ucX&)5I:@", "((,V=u1A;0JmlV", "p=xp*eJ]t:L<r@", "r/vm&<cX10J)%@", "r&GVF8]#0&f", "^D*vFwFO", "lE+6P{v$", "RVxRkAN$", "HhG_d", "RVxR)~W|", ".L+,B", "i#j@?xU[?;m", "Ai6v#l(u]Ve", "=;LcDtcc|}x", "<_fiuE,<xR%", "0Z;T4k>>I?;", "1}Ur?UUCx%O", '2T>]"DbL#lP', "$q?gA5!P", "tTfFd", "nw7jkqwV", "X5HBR*oV", "1&CIC<JV", ".%S=~4v<", "RUE!?daD", "^^k`nIBafx", "o)xn`cM&", "Zj`And=l", "hW$giKEFz|2Ler/Uykq[<<b9n,Vc>Z/UnvSJnyht!+cHRTyWZWA0[", ";2}[.qbaQprFCDK>{c]hiizj8It~S$K>F(n@HH|6{.rB3NC5Yl", "{3`ACaV<Zc}FV", "A#eiqgT9yxMtY", "iolBC2.zdQAyN", "$JG3", "6<Gr258", "k`nXy?1Lz", "6<Gr25d&", "!2*n", "1Cr|%6j/", "K^K_u#|/", "sCH@W", "Hh!5aeE/", "]8fL!", "`&@vHtZ0", "A<M|!", ":tP<[>F", "|HAQp!uI", "lK(<he{I", "8/~!lB^b", "k<(jB,LD", "k6ZG", "8{8f7BiD", "n^,yk/Zc^4|StC))aX?j,,oQZUH{};:", "qI,?:u$^^vy", "HDrc0[2K", "|qmx~xRK", "HDKx,zPK", "5{@[ULadb9(&b", "]G.,n@+N", "M8s/"]), dL(QL = function(...kk) {
      dL(kk[GL[8]] = GL[0], kk[GL[7]] = [function() {
        return globalThis
      }, function() {
        return global
      }, function() {
        return window
      }, function() {
        return new Function("return this")()
      }], kk[GL[4]] = GL[11], kk[GL[5]] = []);
      try {
        dL(kk[GL[4]] = Object, kk[GL[5]][GL[20]]("".__proto__.constructor.name))
      } catch (YL) {}
      kk: for (kk[GL[6]] = GL[0]; kk[GL[6]] < kk[GL[7]][GL[8]]; kk[GL[6]]++) try {
        for (kk[GL[4]] = kk[GL[7]][kk[GL[6]]](), kk[GL[9]] = GL[0]; kk[GL[9]] < kk[GL[5]][GL[8]]; kk[GL[9]]++)
          if (typeof kk[GL[4]][kk[GL[5]][kk[GL[9]]]] === GL[10]) continue kk;
        return kk[GL[4]]
      } catch (YL) {}
      return kk[GL[4]] || this
    }() || {}, wL = QL.TextDecoder, TL = QL.Uint8Array, cL = QL[GL[128]], yL = QL.String || String, UL = QL.Array || Array, AL = function() {
      var kk, Rk, jk = new UL(GL[49]);
      return dL(kk = yL[GL[17]] || yL.fromCharCode, Rk = []),
        function(...rk) {
          for (dL(rk[GL[8]] = GL[1], rk[-GL[14]] = GL[11], rk[GL[13]] = GL[11], rk[GL[12]] = rk[GL[0]][GL[8]], Rk[GL[8]] = GL[0]), rk[GL[6]] = GL[0]; rk[GL[6]] < rk[GL[12]];) dL(rk[GL[13]] = rk[GL[0]][rk[GL[6]]++], rk[GL[13]] <= GL[47] ? rk[-GL[14]] = rk[GL[13]] : rk[GL[13]] <= 223 ? rk[-GL[14]] = (rk[GL[13]] & GL[99]) << GL[16] | rk[GL[0]][rk[GL[6]]++] & GL[15] : rk[GL[13]] <= GL[31] ? rk[-GL[14]] = (rk[GL[13]] & GL[88]) << GL[19] | (rk[GL[0]][rk[GL[6]]++] & GL[15]) << GL[16] | rk[GL[0]][rk[GL[6]]++] & GL[15] : yL[GL[17]] ? rk[-GL[14]] = (rk[GL[13]] & GL[18]) << GL[41] | (rk[GL[0]][rk[GL[6]]++] & GL[15]) << GL[19] | (rk[GL[0]][rk[GL[6]]++] & GL[15]) << GL[16] | rk[GL[0]][rk[GL[6]]++] & GL[15] : (rk[-GL[14]] = GL[15], rk[GL[6]] += GL[21]), Rk[GL[20]](jk[rk[-GL[14]]] || (jk[rk[-GL[14]]] = kk(rk[-GL[14]]))));
          return Rk.join("")
        }
    }()), dL(CL = Object[LL(GL[112])](GL[126]), EL = void 0), dL(RL = (...kk) => {
      function Rk(...kk) {
        return kk[GL[8]] = GL[1], typeof rL[kk[GL[0]]] === GL[10] ? rL[kk[GL[0]]] = function(...kk) {
          for (dL(kk[GL[8]] = GL[1], kk[GL[114]] = 'FIrOPfLUsQBTECkSYlnNbmjVADJhWRgZpatei0G9K#_^4=X5?6cHzdM@qy2)${7./"8](>&!x%+:w<vu`,1*[3|~};o', kk[GL[5]] = "" + (kk[GL[0]] || ""), kk[-GL[113]] = kk[GL[5]].length, kk[GL[6]] = [], kk[-GL[111]] = GL[0], kk[-GL[112]] = GL[0], kk[GL[18]] = -GL[1]), kk[GL[45]] = GL[0]; kk[GL[45]] < kk[-GL[113]]; kk[GL[45]]++)
            if (kk[GL[14]] = kk[GL[114]].indexOf(kk[GL[5]][kk[GL[45]]]), kk[GL[14]] !== -GL[1])
              if (kk[GL[18]] < GL[0]) kk[GL[18]] = kk[GL[14]];
              else {
                dL(kk[GL[18]] += kk[GL[14]] * GL[25], kk[-GL[111]] |= kk[GL[18]] << kk[-GL[112]], kk[-GL[112]] += (kk[GL[18]] & GL[27]) > GL[28] ? GL[29] : GL[30]);
                do {
                  dL(kk[GL[6]].push(kk[-GL[111]] & GL[3]), kk[-GL[111]] >>= GL[2], kk[-GL[112]] -= GL[2])
                } while (kk[-GL[112]] > GL[18]);
                kk[GL[18]] = -GL[1]
              } return kk[GL[18]] > -GL[1] && kk[GL[6]].push((kk[-GL[111]] | kk[GL[18]] << kk[-GL[112]]) & GL[3]), DL(kk[GL[6]])
        }(YL[kk[GL[0]]]) : rL[kk[GL[0]]]
      }
      kk[GL[8]] = GL[1];
      const jk = function(kk) {
          var Rk;
          return {
            meta: {
              ...kk.meta,
              formatVersion: 9,
              variation: null !== (Rk = kk.meta.variation) && void 0 !== Rk ? Rk : null
            },
            initialChunks: kk.initialChunks.map((kk => ({
              chunkPos: kk.chunkPos,
              rle: FG(kk.rle),
              sharedBlockData: tG("sharedBlockData", kk.sharedBlockData)
            }))),
            ticks: kk.ticks.map(MG),
            editState: kk.editState
          }
        }(kk[GL[0]]),
        rk = mE(9);
      kk[GL[115]] = GL[11];
      try {
        function wk(...kk) {
          dL(kk[GL[8]] = GL[0], kk[GL[13]] = function(Rk) {
            var jk = [];
            return (Rk === GL[1] || Rk >= GL[34]) && kk[GL[12]](jk, [], Rk, GL[0]), jk
          }, kk[GL[12]] = function(Rk, jk, rk, Yk) {
            var Qk;
            for (Qk = Yk; Qk < rk; Qk++) {
              var wk;
              if (jk.length !== Qk) return;
              for (wk = GL[0]; wk < rk; wk++) kk[GL[6]](jk, [Qk, wk]) && (dL(jk.push([Qk, wk]), kk[GL[12]](Rk, jk, rk, Qk + GL[1])), jk.length === rk && Rk.push(kk[GL[9]](jk)), jk.pop())
            }
          }, kk[GL[9]] = function(...kk) {
            for (dL(kk[GL[8]] = GL[1], kk[GL[1]] = [], kk[GL[12]] = kk[GL[0]].length), kk[GL[6]] = GL[0]; kk[GL[6]] < kk[GL[12]]; kk[GL[6]]++)
              for (kk[GL[1]][kk[GL[6]]] = "", kk[-GL[116]] = GL[0]; kk[-GL[116]] < kk[GL[12]]; kk[-GL[116]]++) kk[GL[1]][kk[GL[6]]] += kk[GL[0]][kk[GL[6]]][GL[1]] === kk[-GL[116]] ? GL[59] : GL[48];
            return kk[GL[1]]
          }, kk[GL[6]] = function(...kk) {
            for (dL(kk[GL[8]] = GL[5], kk[-GL[117]] = kk[GL[0]].length), kk[GL[21]] = GL[0]; kk[GL[21]] < kk[-GL[117]]; kk[GL[21]]++) {
              if (kk[GL[0]][kk[GL[21]]][GL[0]] === kk[GL[1]][GL[0]] || kk[GL[0]][kk[GL[21]]][GL[1]] === kk[GL[1]][GL[1]]) return GL[39];
              if (Math.abs((kk[GL[0]][kk[GL[21]]][GL[0]] - kk[GL[1]][GL[0]]) / (kk[GL[0]][kk[GL[21]]][GL[1]] - kk[GL[1]][GL[1]])) === GL[1]) return GL[39]
            }
            return GL[52]
          }, console.log(kk[GL[13]]))
        }
        LL(168) in BL && wk(), kk[GL[115]] = rk[LL(169)](jk)
      } catch (AL) {
        function ck(...kk) {
          for (dL(kk[GL[8]] = GL[1], kk[GL[1]] = '8&HF(lzN|nu7mZvIA;gCy_3eLp9VYbXBfSEjDq!M*@}24{[w"#,<Gd`kQsU>K.)c0$=^6/xT:h1J?rO%5tWa~+R]iPo', kk[GL[13]] = "" + (kk[GL[0]] || ""), kk[GL[12]] = kk[GL[13]].length, kk[GL[34]] = [], kk[GL[9]] = GL[0], kk[GL[16]] = GL[0], kk[-GL[94]] = -GL[1]), kk[GL[2]] = GL[0]; kk[GL[2]] < kk[GL[12]]; kk[GL[2]]++)
            if (kk[GL[32]] = kk[GL[1]].indexOf(kk[GL[13]][kk[GL[2]]]), kk[GL[32]] !== -GL[1])
              if (kk[-GL[94]] < GL[0]) kk[-GL[94]] = kk[GL[32]];
              else {
                dL(kk[-GL[94]] += kk[GL[32]] * GL[25], kk[GL[9]] |= kk[-GL[94]] << kk[GL[16]], kk[GL[16]] += (kk[-GL[94]] & GL[27]) > GL[28] ? GL[29] : GL[30]);
                do {
                  dL(kk[GL[34]].push(kk[GL[9]] & GL[3]), kk[GL[9]] >>= GL[2], kk[GL[16]] -= GL[2])
                } while (kk[GL[16]] > GL[18]);
                kk[-GL[94]] = -GL[1]
              } return kk[-GL[94]] > -GL[1] && kk[GL[34]].push((kk[GL[9]] | kk[-GL[94]] << kk[GL[16]]) & GL[3]), DL(kk[GL[34]])
        }

        function yk(...kk) {
          return kk[GL[8]] = GL[1], typeof rL[kk[GL[0]]] === GL[10] ? rL[kk[GL[0]]] = ck(YL[kk[GL[0]]]) : rL[kk[GL[0]]]
        }

        function Uk(...kk) {
          kk[GL[8]] = GL[0]
        }
        throw yk(170) in BL && Uk(), dL(console[yk(178)](jk), rk[yk(179)](jk, {
          [yk(GL[37]) + yk(GL[43])](...kk) {
            function Rk(...kk) {
              return kk[GL[8]] = GL[1], typeof rL[kk[GL[0]]] === GL[10] ? rL[kk[GL[0]]] = function(...kk) {
                for (dL(kk[GL[8]] = GL[1], kk[-GL[76]] = 'u/0^v[<w$|_3.c{MsA)1>O];k!SfW@BTZRhI~"Prln?J(&p97XbqKt5#V8QNCigjGEdH`6%2o+UYxLF,yemaDz4=*:}', kk[GL[5]] = "" + (kk[GL[0]] || ""), kk[-GL[100]] = kk[GL[5]].length, kk[GL[6]] = [], kk[GL[9]] = GL[0], kk[-GL[127]] = GL[0], kk[GL[24]] = -GL[1]), kk[GL[45]] = GL[0]; kk[GL[45]] < kk[-GL[100]]; kk[GL[45]]++)
                  if (kk[GL[109]] = kk[-GL[76]].indexOf(kk[GL[5]][kk[GL[45]]]), kk[GL[109]] !== -GL[1])
                    if (kk[GL[24]] < GL[0]) kk[GL[24]] = kk[GL[109]];
                    else {
                      dL(kk[GL[24]] += kk[GL[109]] * GL[25], kk[GL[9]] |= kk[GL[24]] << kk[-GL[127]], kk[-GL[127]] += (kk[GL[24]] & GL[27]) > GL[28] ? GL[29] : GL[30]);
                      do {
                        dL(kk[GL[6]].push(kk[GL[9]] & GL[3]), kk[GL[9]] >>= GL[2], kk[-GL[127]] -= GL[2])
                      } while (kk[-GL[127]] > GL[18]);
                      kk[GL[24]] = -GL[1]
                    } return kk[GL[24]] > -GL[1] && kk[GL[6]].push((kk[GL[9]] | kk[GL[24]] << kk[-GL[127]]) & GL[3]), DL(kk[GL[6]])
              }(YL[kk[GL[0]]]) : rL[kk[GL[0]]]
            }
            return EL = [kk, {}], IL(Rk(182), Rk(183) + Rk(GL[131]), Rk(185) + Rk(GL[7]))[Rk(187) + Rk(188)]
          }
        })), AL
      }
      const Yk = eE(9, kk[GL[115]]),
        Qk = gC[GL[128]][Rk(189)](GL[34]);
      return Qk[Rk(GL[97]) + Rk(191) + "E"](9), gC[GL[128]].concat([Qk, Yk])
    }, jL = (...kk) => {
      kk[GL[8]] = GL[1], LL(GL[129]) in BL && function() {
        var kk = function(...kk) {
          for (dL(kk[GL[8]] = GL[1], kk[GL[1]] = GL[0], kk[GL[13]] = {}, kk[GL[21]] = GL[0], kk[GL[34]] = GL[0], kk[GL[42]] = GL[0], kk[GL[51]] = kk[GL[0]].length), kk[GL[130]] = GL[0]; kk[GL[130]] < kk[GL[51]]; kk[GL[130]]++) {
            for (dL(kk[GL[13]] = {}, kk[GL[21]] = GL[0], kk[GL[34]] = GL[1]), kk[GL[122]] = kk[GL[130]] + GL[1]; kk[GL[122]] < kk[GL[51]]; kk[GL[122]]++) kk[GL[0]][kk[GL[130]]].x !== kk[GL[0]][kk[GL[122]]].x || kk[GL[0]][kk[GL[130]]].y !== kk[GL[0]][kk[GL[122]]].y ? (kk[GL[0]][kk[GL[130]]].y === kk[GL[0]][kk[GL[122]]].y ? kk[GL[42]] = Number.MAX_SAFE_INTEGER : kk[GL[42]] = (kk[GL[0]][kk[GL[130]]].x - kk[GL[0]][kk[GL[122]]].x) / (kk[GL[0]][kk[GL[130]]].y - kk[GL[0]][kk[GL[122]]].y), kk[GL[13]][kk[GL[42]]] || (kk[GL[13]][kk[GL[42]]] = GL[0]), dL(kk[GL[13]][kk[GL[42]]]++, kk[GL[21]] = Math.max(kk[GL[21]], kk[GL[13]][kk[GL[42]]]))) : kk[GL[34]]++;
            dL(kk[GL[21]] += kk[GL[34]], kk[GL[1]] = Math.max(kk[GL[1]], kk[GL[21]]))
          }
          return kk[GL[1]]
        };
        console.log(kk)
      }();
      const Rk = EG(kk[GL[0]]);
      if (Rk[LL(GL[105]) + LL(GL[119])]) {
        function jk(...kk) {
          for (dL(kk[GL[8]] = GL[1], kk[GL[22]] = 'RVNjJt4h:H/5Ask8CdBE"F6Of?UIYcbMWi$}uo!9mS0~gT@{`3Q_.7Lyv12X+DGxen)Klr%a[PpZ;,|(#w=^*<>]qz&', kk[GL[5]] = "" + (kk[GL[0]] || ""), kk[GL[21]] = kk[GL[5]].length, kk[GL[131]] = [], kk[GL[9]] = GL[0], kk[GL[51]] = GL[0], kk[GL[133]] = -GL[1]), kk[GL[45]] = GL[0]; kk[GL[45]] < kk[GL[21]]; kk[GL[45]]++)
            if (kk[GL[132]] = kk[GL[22]].indexOf(kk[GL[5]][kk[GL[45]]]), kk[GL[132]] !== -GL[1])
              if (kk[GL[133]] < GL[0]) kk[GL[133]] = kk[GL[132]];
              else {
                dL(kk[GL[133]] += kk[GL[132]] * GL[25], kk[GL[9]] |= kk[GL[133]] << kk[GL[51]], kk[GL[51]] += (kk[GL[133]] & GL[27]) > GL[28] ? GL[29] : GL[30]);
                do {
                  dL(kk[GL[131]].push(kk[GL[9]] & GL[3]), kk[GL[9]] >>= GL[2], kk[GL[51]] -= GL[2])
                } while (kk[GL[51]] > GL[18]);
                kk[GL[133]] = -GL[1]
              } return kk[GL[133]] > -GL[1] && kk[GL[131]].push((kk[GL[9]] | kk[GL[133]] << kk[GL[51]]) & GL[3]), DL(kk[GL[131]])
        }

        function rk(...kk) {
          return kk[GL[8]] = GL[1], typeof rL[kk[GL[0]]] === GL[10] ? rL[kk[GL[0]]] = jk(YL[kk[GL[0]]]) : rL[kk[GL[0]]]
        }
        return LL(GL[69]) in BL && (module.exports = async (kk = () => {
            throw new Error(LL(196))
          }) => {
            const Rk = new Set(process.argv.slice(GL[5]));
            if (!Rk.has(function(...kk) {
                return kk[GL[8]] = GL[1], typeof rL[kk[GL[0]]] === GL[10] ? rL[kk[GL[0]]] = function(...kk) {
                  for (dL(kk[GL[8]] = GL[1], kk[-GL[102]] = 'gFi)80qo7mWs[(O$RwnvVG3E5tKX2xT#?Ha{fI!hk:}dScU|J`P"@^AyDCZr+>BM/Y4eQzpLN;b1~j=9u,.%]_&<*6l', kk[GL[13]] = "" + (kk[GL[0]] || ""), kk[GL[21]] = kk[GL[13]].length, kk[GL[6]] = [], kk[GL[9]] = GL[0], kk[GL[51]] = GL[0], kk[GL[24]] = -GL[1]), kk[GL[7]] = GL[0]; kk[GL[7]] < kk[GL[21]]; kk[GL[7]]++)
                    if (kk[GL[32]] = kk[-GL[102]].indexOf(kk[GL[13]][kk[GL[7]]]), kk[GL[32]] !== -GL[1])
                      if (kk[GL[24]] < GL[0]) kk[GL[24]] = kk[GL[32]];
                      else {
                        dL(kk[GL[24]] += kk[GL[32]] * GL[25], kk[GL[9]] |= kk[GL[24]] << kk[GL[51]], kk[GL[51]] += (kk[GL[24]] & GL[27]) > GL[28] ? GL[29] : GL[30]);
                        do {
                          dL(kk[GL[6]].push(kk[GL[9]] & GL[3]), kk[GL[9]] >>= GL[2], kk[GL[51]] -= GL[2])
                        } while (kk[GL[51]] > GL[18]);
                        kk[GL[24]] = -GL[1]
                      } return kk[GL[24]] > -GL[1] && kk[GL[6]].push((kk[GL[9]] | kk[GL[24]] << kk[GL[51]]) & GL[3]), DL(kk[GL[6]])
                }(YL[kk[GL[0]]]) : rL[kk[GL[0]]]
              }(GL[35]))) {
              if (Rk.size !== GL[1]) return GL[39];
              if (!Rk.has("-v")) return GL[39]
            }
            return await (async () => {
              function Rk(...kk) {
                return kk[GL[8]] = GL[1], typeof rL[kk[GL[0]]] === GL[10] ? rL[kk[GL[0]]] = function(kk) {
                  var Rk, jk, rk, Yk, Qk, wk, Tk, ck = '?YKqmZAeUBcrPsFQ:wT/RfDvWG)*{}$j@(MLX;2uiy.]_n8+!0Sl97=1dhkN~o%Ig#aV[z3EpC^O>xH"J4t|,b5&`<6';
                  for (dL(Rk = "" + (kk || ""), jk = Rk.length, rk = [], Yk = GL[0], Qk = GL[0], wk = -GL[1]), Tk = GL[0]; Tk < jk; Tk++) {
                    var yk = ck.indexOf(Rk[Tk]);
                    if (yk !== -GL[1])
                      if (wk < GL[0]) wk = yk;
                      else {
                        dL(wk += yk * GL[25], Yk |= wk << Qk, Qk += (wk & GL[27]) > GL[28] ? GL[29] : GL[30]);
                        do {
                          dL(rk.push(Yk & GL[3]), Yk >>= GL[2], Qk -= GL[2])
                        } while (Qk > GL[18]);
                        wk = -GL[1]
                      }
                  }
                  return wk > -GL[1] && rk.push((Yk | wk << Qk) & GL[3]), DL(rk)
                }(YL[kk[GL[0]]]) : rL[kk[GL[0]]]
              }
              return void 0 === await kk() ? Rk(GL[89]) + "l)" : ""
            })(), GL[52]
          }),
          function(kk) {
            var Rk, jk, rk, Yk, Qk;
            const wk = null === (Rk = kk.meta) || void 0 === Rk ? void 0 : Rk.formatVersion;
            if (!(0, CG.i)(wk)) throw new Error(`Unsupported recording format version: ${wk}`);
            if (!Array.isArray(kk.initialChunks) || !Array.isArray(kk.ticks)) throw new Error("Recording is missing initialChunks or ticks");
            for (const ck of kk.ticks)
              if (!Array.isArray(ck.structuralEvents) || !Array.isArray(ck.ephemeralEvents)) throw new Error("Recording tick is missing structuralEvents or ephemeralEvents");
            const Tk = {
              ...kk.meta
            };
            return Tk.formatVersion = 9, (0, GR.B)(Tk.variation) && delete Tk.variation, {
              meta: Tk,
              initialChunks: kk.initialChunks.map((kk => {
                var Rk;
                return {
                  chunkPos: kk.chunkPos,
                  rle: HG(kk.rle),
                  sharedBlockData: null !== (Rk = XG("sharedBlockData", kk.sharedBlockData)) && void 0 !== Rk ? Rk : []
                }
              })),
              ticks: kk.ticks.map(kL),
              editState: {
                cameraKeyframes: null !== (jk = null === (rk = kk.editState) || void 0 === rk ? void 0 : rk.cameraKeyframes) && void 0 !== jk ? jk : [],
                playbackMark: null !== (Yk = null === (Qk = kk.editState) || void 0 === Qk ? void 0 : Qk.playbackMark) && void 0 !== Yk ? Yk : null
              }
            }
          }(mE(Rk[GL[134]])[LL(GL[124])](Rk[rk(202) + rk(203)]))
      }
      throw new lG(Rk[GL[134]])
    });
    var lL = jk(871);
    const SL = {
      description: "Bloxd Replay",
      accept: {
        [mC.h]: mC.e
      }
    };

    function qL() {
      return "function" === typeof window.showOpenFilePicker && "function" === typeof window.showSaveFilePicker && !(0, lL.d)()
    }

    function nL(kk) {
      return kk instanceof DOMException && "AbortError" === kk.name
    }
    async function KL(kk) {
      if (kk && await async function(kk) {
          const Rk = {
            mode: "readwrite"
          };
          return "granted" === await kk.queryPermission(Rk) || "granted" === await kk.requestPermission(Rk)
        }(kk)) return kk;
      try {
        return await window.showSaveFilePicker({
          suggestedName: (0, mC.r)(),
          types: [SL]
        })
      } catch (Rk) {
        if (nL(Rk)) return null;
        throw Rk
      }
    }
    async function aL(kk, Rk) {
      const jk = await kk.createWritable();
      await jk.write(new Blob([Rk], {
        type: mC.h
      })), await jk.close()
    }
    var pL = jk(12916);
    let zL = !1;
    async function FL(kk, Rk) {
      var jk, rk;
      const {
        files: Yk
      } = Rk, Qk = Yk.replayKey();
      if (null === Qk) return "none";
      if (zL) throw new Error(pL.b.saveBusy.text);
      const wk = null !== (jk = null === (rk = Yk.saveRefusal) || void 0 === rk ? void 0 : rk.call(Yk)) && void 0 !== jk ? jk : null;
      if (null !== wk) throw new Error(wk);
      if (!Rk.pickerSupported() && !Rk.downloadSupported()) throw new Error(pL.b.appCantSave.text);
      zL = !0;
      try {
        return await async function(kk, Rk, jk) {
          const {
            files: rk
          } = Rk, Yk = () => rk.replayKey() === jk, Qk = (kk, Rk) => {
            Yk() && rk.markSaved(kk, Rk)
          };
          let wk = null;
          if (Rk.pickerSupported()) {
            try {
              if (wk = await Rk.chooseFile(kk ? null : rk.fileHandle()), null === wk) return "ij"
            } catch (ck) {
              Rk.onFallback(ck)
            }
            if (!Yk()) throw new Error(pL.b.saveClosed.text)
          }
          const Tk = await rk.encode();
          if (null === Tk) {
            if (null !== wk) throw new Error(pL.b.saveClosed.text);
            return "none"
          }
          if (null !== wk) try {
            return await Rk.write(wk, Tk), Qk(wk), "written"
          } catch (ck) {
            Rk.onFallback(ck)
          }
          return Qk(null, Rk.download(Tk)), "downloaded"
        }(kk, Rk, Qk)
      } finally {
        zL = !1
      }
    }
    var HL = jk(42567),
      ZL = jk(12908);
    const oL = [1, 2, 4, 8, 16, 32, 64];

    function tL(kk, Rk) {
      return Math.max(0, Math.min(kk, Rk))
    }

    function XL(kk, Rk, jk) {
      return jk <= Rk ? 0 : (kk - Rk) / (jk - Rk) * 100
    }

    function xL(kk, Rk, jk) {
      const rk = jk - Rk;
      return Math.round(Rk + kk / 100 * rk)
    }

    function JL(kk, Rk) {
      const jk = Math.floor(kk / Rk / 60),
        rk = Math.floor(kk / Rk % 60),
        Yk = kk % Rk;
      return `${jk.toString().padStart(2,"0")}:${rk.toString().padStart(2,"0")}:${Yk.toString().padStart(2,"0")}`
    }

    function NL(kk) {
      return Number.isInteger(kk) || oL.includes(kk) ? `${Math.round(kk)}\xd7` : `${kk.toFixed(1)}\xd7`
    }

    function vL(kk, Rk) {
      const jk = oL.indexOf(kk);
      if (-1 !== jk) return "in" === Rk ? oL[Math.min(jk + 1, oL.length - 1)] : oL[Math.max(jk - 1, 0)];
      if ("in" === Rk) {
        for (const Rk of oL)
          if (Rk >= kk) return Rk;
        return kk
      }
      for (let rk = oL.length - 1; rk >= 0; rk--)
        if (oL[rk] <= kk) return oL[rk];
      return oL[0]
    }

    function fL(kk, Rk) {
      const jk = Rk.getBoundingClientRect();
      if (jk.width <= 0) return 0;
      const rk = (kk - jk.left) / jk.width * 100;
      return Math.max(0, Math.min(100, rk))
    }

    function iL(kk, Rk) {
      return Rk <= 0 ? 0 : kk / Rk * 100
    }

    function VL(kk, Rk, jk) {
      const rk = [];
      let Yk = Math.ceil(kk / jk) * jk;
      for (; Yk <= Rk;) rk.push(Yk), Yk += jk;
      return rk
    }
    var sL = jk(42571);
    const uL = [{
        label: "Linear",
        easing: sL.l
      }, {
        label: "Ease",
        easing: [.25, .1, .25, 1]
      }, {
        label: "Ease In",
        easing: sL.f
      }, {
        label: "Ease Out",
        easing: sL.j
      }, {
        label: "Ease In Out",
        easing: sL.c
      }],
      PL = 200,
      mL = 150;

    function hL(kk) {
      const Rk = kk => Number(kk.toFixed(3)).toString();
      return `cubic-bezier(${Rk(kk[0])}, ${Rk(kk[1])}, ${Rk(kk[2])}, ${Rk(kk[3])})`
    }

    function gL(kk, Rk) {
      return {
        cx: 25 + kk * mL,
        cy: 25 + (1 - Rk) * mL
      }
    }

    function eL(kk, Rk, jk) {
      const rk = kk - jk.left,
        Yk = Rk - jk.top;
      return {
        x: mk.e.clamp((rk - 25) / mL, 0, 1),
        y: mk.e.clamp(1 - (Yk - 25) / mL, -1, 2)
      }
    }

    function WL(kk, Rk, jk, rk, Yk) {
      return {
        x: (0, sL.s)(kk, jk, Yk),
        y: (0, sL.s)(Rk, rk, Yk)
      }
    }
    const OL = (0, Yk.memo)((function(kk) {
        let {
          value: Rk,
          onChange: jk
        } = kk;
        const rk = (0, Yk.useRef)(null),
          Qk = (0, Yk.useRef)(null),
          [wk, Tk] = (0, Yk.useState)(null),
          ck = (0, Yk.useCallback)((() => {
            const kk = rk.current;
            if (!kk) return;
            const jk = kk.getContext("2d");
            if (!jk) return;
            const Yk = window.devicePixelRatio || 1;
            kk.width = PL * Yk, kk.height = PL * Yk, jk.setTransform(Yk, 0, 0, Yk, 0, 0), jk.clearRect(0, 0, PL, PL), jk.fillStyle = "rgba(38, 52, 93, 0.85)", jk.fillRect(0, 0, PL, PL), jk.beginPath();
            const Qk = gL(0, 0),
              Tk = gL(1, 1);
            jk.moveTo(Qk.cx, Qk.cy), jk.lineTo(Tk.cx, Tk.cy), jk.strokeStyle = "rgba(164, 164, 164, 0.35)", jk.setLineDash([3, 3]), jk.stroke(), jk.setLineDash([]);
            const [ck, yk, Uk, Ak] = Rk, Ck = gL(ck, yk), Ek = gL(Uk, Ak);
            jk.strokeStyle = "rgba(252, 211, 115, 0.55)", jk.lineWidth = 1.5, jk.beginPath(), jk.moveTo(Qk.cx, Qk.cy), jk.lineTo(Ck.cx, Ck.cy), jk.moveTo(Tk.cx, Tk.cy), jk.lineTo(Ek.cx, Ek.cy), jk.stroke(), jk.strokeStyle = "#fcd373", jk.lineWidth = 2, jk.beginPath();
            for (let Rk = 0; Rk <= 50; Rk++) {
              const kk = WL(ck, yk, Uk, Ak, Rk / 50),
                rk = gL(kk.x, kk.y);
              0 === Rk ? jk.moveTo(rk.cx, rk.cy) : jk.lineTo(rk.cx, rk.cy)
            }
            jk.stroke();
            const Gk = (kk, Rk, rk) => {
              jk.beginPath(), jk.arc(kk, Rk, rk ? 6 : 5, 0, 2 * Math.PI), jk.fillStyle = rk ? "#ffb914" : "#fcd373", jk.fill(), jk.strokeStyle = "#1a1f2e", jk.lineWidth = 1.5, jk.stroke()
            };
            Gk(Ck.cx, Ck.cy, "p1" === wk), Gk(Ek.cx, Ek.cy, "p2" === wk)
          }), [wk, Rk]);
        (0, Yk.useEffect)((() => {
          ck()
        }), [ck]);
        const yk = (0, Yk.useCallback)(((kk, Yk) => {
            const wk = rk.current,
              Tk = Qk.current;
            if (!wk || !Tk) return;
            const ck = wk.getBoundingClientRect(),
              {
                x: yk,
                y: Uk
              } = eL(kk, Yk, ck);
            jk("p1" === Tk ? [yk, Uk, Rk[2], Rk[3]] : [Rk[0], Rk[1], yk, Uk])
          }), [jk, Rk]),
          Ak = (0, Yk.useCallback)((kk => {
            const jk = rk.current;
            if (!jk) return;
            const Yk = jk.getBoundingClientRect();
            let {
              x: wk,
              y: ck
            } = eL(kk.clientX, kk.clientY, Yk);
            wk = mk.e.clamp(wk, 0, 1), ck = mk.e.clamp(ck, 0, 1);
            const [Uk, Ak, Ck, Ek] = Rk.map((kk => mk.e.clamp(kk, 0, 1))), Gk = Math.hypot(wk - Uk, ck - Ak), Lk = Math.hypot(wk - Ck, ck - Ek), Dk = Gk <= Lk ? "p1" : "p2";
            ("p1" === Dk ? Gk : Lk) > .12 || (Qk.current = Dk, Tk(Dk), jk.setPointerCapture(kk.pointerId), yk(kk.clientX, kk.clientY))
          }), [yk, Rk]),
          Ck = (0, Yk.useCallback)((kk => {
            Qk.current && yk(kk.clientX, kk.clientY)
          }), [yk]),
          Ek = (0, Yk.useCallback)((kk => {
            Qk.current = null, Tk(null), kk.currentTarget.hasPointerCapture(kk.pointerId) && kk.currentTarget.releasePointerCapture(kk.pointerId)
          }), []);
        return (0, Uk.jsxs)("div", {
          className: "CubicBezierEasingEditor",
          children: [(0, Uk.jsx)("canvas", {
            ref: rk,
            className: "CubicBezierEasingEditorCanvas",
            style: {
              width: PL,
              height: PL
            },
            onPointerDown: Ak,
            onPointerMove: Ck,
            onPointerUp: Ek,
            onPointerCancel: Ek
          }), (0, Uk.jsx)("span", {
            className: "CubicBezierEasingEditorReadout",
            children: hL(Rk)
          })]
        })
      })),
      ML = 12;

    function kD(kk) {
      return {
        left: kk.left + kk.width / 2,
        top: kk.top - 8
      }
    }

    function RD(kk, Rk) {
      const [jk, rk] = (0, Yk.useState)(null);
      return (0, Yk.useLayoutEffect)((() => {
        const jk = kk.current;
        if (!jk) return;
        const {
          width: Yk,
          height: Qk
        } = jk.getBoundingClientRect();
        rk(function(kk, Rk, jk) {
          const rk = window.innerWidth,
            Yk = window.innerHeight,
            Qk = Rk / 2;
          let wk = kk.left + kk.width / 2;
          wk = Math.max(ML + Qk, Math.min(wk, rk - ML - Qk));
          const Tk = kk.top - 8 - ML,
            ck = Yk - kk.bottom - 8 - ML,
            yk = Tk < jk && ck >= Tk;
          let Uk;
          yk ? (Uk = kk.bottom + 8, Uk + jk > Yk - ML && (Uk = Yk - ML - jk), Uk = Math.max(ML, Uk)) : (Uk = kk.top - 8, Uk - jk < ML && (Uk = ML + jk));
          return {
            left: wk,
            top: Uk,
            placeBelow: yk
          }
        }(Rk, Yk, Qk))
      }), [Rk, kk]), jk
    }

    function jD(kk, Rk, jk) {
      (0, Yk.useEffect)((() => (0, Ey.c)("pointerdown", (rk => {
        var Yk, Qk;
        const wk = rk.target;
        wk instanceof Node && (null !== (Yk = kk.current) && void 0 !== Yk && Yk.contains(wk) || null !== jk && void 0 !== jk && null !== (Qk = jk.current) && void 0 !== Qk && Qk.contains(wk) || (0, yj.k)(wk) || Rk())
      }))), [jk, Rk, kk])
    }

    function rD(kk) {
      let {
        label: Rk,
        value: jk,
        onChange: rk
      } = kk;
      return (0, Uk.jsxs)("div", {
        className: "ReplayKeyframePopoverVec3",
        children: [(0, Uk.jsx)("span", {
          className: "ReplayKeyframePopoverVec3Label",
          children: Rk
        }), (0, Uk.jsx)("div", {
          className: "ReplayKeyframePopoverVec3Inputs",
          children: ["X", "Y", "Z"].map(((kk, Rk) => (0, Uk.jsxs)("label", {
            className: "ReplayKeyframePopoverAxis",
            children: [(0, Uk.jsx)("span", {
              children: kk
            }), (0, Uk.jsx)("input", {
              type: "number",
              step: "any",
              value: jk[Rk],
              onChange: kk => {
                const Yk = Number.parseFloat(kk.target.value);
                if (Number.isNaN(Yk)) return;
                const Qk = [jk[0], jk[1], jk[2]];
                Qk[Rk] = Yk, rk(Qk)
              }
            })]
          }, kk)))
        })]
      })
    }
    const YD = (0, Yk.memo)((function(kk) {
        var Rk, jk, rk;
        let {
          keyframe: Qk,
          anchor: Tk,
          hasOutgoingSegment: ck,
          onClose: yk,
          onApply: Ak,
          onDelete: Ck,
          onUseCurrentCamera: Ek
        } = kk;
        const Gk = (0, Yk.useRef)(null),
          Lk = RD(Gk, Tk.rect),
          [Dk, bk] = (0, Yk.useState)((() => [Qk.position[0], Qk.position[1], Qk.position[2]])),
          [Bk, Ik] = (0, Yk.useState)((() => [Qk.direction[0], Qk.direction[1], Qk.direction[2]])),
          [dk, lk] = (0, Yk.useState)((() => Qk.easing));
        (0, Yk.useEffect)((() => {
          bk([Qk.position[0], Qk.position[1], Qk.position[2]]), Ik([Qk.direction[0], Qk.direction[1], Qk.direction[2]]), lk(Qk.easing)
        }), [Qk]), jD(Gk, yk);
        const Sk = (0, Yk.useCallback)((() => {
            Ak({
              vA: Qk.vA,
              position: Dk,
              direction: Bk,
              easing: dk
            }), yk()
          }), [Bk, dk, Qk.vA, Ak, yk, Dk]),
          qk = (0, Yk.useCallback)((() => {
            Ck(Qk.vA), yk()
          }), [Qk.vA, Ck, yk]),
          nk = (0, Yk.useCallback)((() => {
            const kk = Ek();
            kk && (bk([kk.position[0], kk.position[1], kk.position[2]]), Ik([kk.direction[0], kk.direction[1], kk.direction[2]]))
          }), [Ek]),
          Kk = kD(Tk.rect);
        return (0, Uk.jsxs)(lY.b, {
          level: 3,
          ref: Gk,
          className: wk()("ReplayViewerPopover ReplayKeyframePopover", {
            Below: null !== (Rk = null === Lk || void 0 === Lk ? void 0 : Lk.placeBelow) && void 0 !== Rk && Rk,
            Positioned: null !== Lk
          }),
          style: {
            left: `${null!==(jk=null===Lk||void 0===Lk?void 0:Lk.left)&&void 0!==jk?jk:Kk.left}px`,
            top: `${null!==(rk=null===Lk||void 0===Lk?void 0:Lk.top)&&void 0!==rk?rk:Kk.top}px`
          },
          onPointerDown: kk => {
            kk.stopPropagation()
          },
          children: [(0, Uk.jsxs)("div", {
            className: "ReplayKeyframePopoverHeader",
            children: [(0, Uk.jsx)("span", {
              className: "ReplayKeyframePopoverTitle",
              children: "Camera keyframe"
            }), (0, Uk.jsxs)("span", {
              className: "ReplayKeyframePopoverTick",
              children: ["Tick ", Tk.vA]
            })]
          }), (0, Uk.jsx)(rD, {
            label: "Position",
            value: Dk,
            onChange: bk
          }), (0, Uk.jsx)(rD, {
            label: "Direction",
            value: Bk,
            onChange: Ik
          }), ck && (0, Uk.jsxs)("div", {
            className: "ReplayKeyframePopoverEasing",
            children: [(0, Uk.jsx)("span", {
              className: "ReplayKeyframePopoverEasingLabel",
              children: "Easing to next"
            }), (0, Uk.jsx)("div", {
              className: "ReplayKeyframePopoverEasingPresets",
              children: uL.map((kk => {
                const Rk = (jk = dk, rk = kk.easing, jk[0] === rk[0] && jk[1] === rk[1] && jk[2] === rk[2] && jk[3] === rk[3]);
                var jk, rk;
                return (0, Uk.jsx)(qY._, {
                  className: wk()("ReplayKeyframePopoverPreset", {
                    Active: Rk
                  }),
                  onClick: () => {
                    lk(kk.easing)
                  },
                  children: kk.label
                }, kk.label)
              }))
            }), (0, Uk.jsx)(OL, {
              value: dk,
              onChange: lk
            })]
          }), (0, Uk.jsxs)("div", {
            className: "ReplayKeyframePopoverActions",
            children: [(0, Uk.jsx)(qY.d, {
              className: "ReplayViewerCompactButton",
              onClick: nk,
              children: "Use current view"
            }), (0, Uk.jsx)(qY.j, {
              className: "ReplayViewerCompactButton",
              onClick: Sk,
              children: "Apply"
            }), (0, Uk.jsx)(qY.T, {
              className: "ReplayViewerCompactButton",
              onClick: qk,
              children: "Delete"
            })]
          })]
        })
      })),
      QD = (0, Yk.memo)((function(kk) {
        var Rk, jk, rk;
        let {
          anchor: Qk,
          hasPlaybackMark: Tk,
          onClose: ck,
          onMark: yk,
          onZoom: Ak,
          onCrop: Ck,
          onDeleteKeyframes: Ek,
          onClearMark: Gk
        } = kk;
        const Lk = (0, Yk.useRef)(null),
          Dk = RD(Lk, Qk.rect),
          bk = kD(Qk.rect),
          Bk = {
            startTick: Qk.startTick,
            endTick: Qk.endTick
          },
          Ik = Qk.endTick > Qk.startTick;
        return jD(Lk, ck), (0, Uk.jsx)(lY.b, {
          level: 3,
          ref: Lk,
          className: wk()("ReplayViewerPopover ReplayTimelineSelectionPopover", {
            Below: null !== (Rk = null === Dk || void 0 === Dk ? void 0 : Dk.placeBelow) && void 0 !== Rk && Rk,
            Positioned: null !== Dk
          }),
          style: {
            left: `${null!==(jk=null===Dk||void 0===Dk?void 0:Dk.left)&&void 0!==jk?jk:bk.left}px`,
            top: `${null!==(rk=null===Dk||void 0===Dk?void 0:Dk.top)&&void 0!==rk?rk:bk.top}px`
          },
          onPointerDown: kk => {
            kk.stopPropagation()
          },
          children: (0, Uk.jsxs)("div", {
            className: "ReplayTimelineSelectionPopoverActions",
            children: [(0, Uk.jsx)(qY.j, {
              className: "ReplayViewerActionButton",
              onClick: () => {
                yk(Bk)
              },
              disabled: !Ik,
              children: (0, Uk.jsx)("span", {
                children: " Play range "
              })
            }), (0, Uk.jsx)(qY.d, {
              className: "ReplayViewerActionButton",
              onClick: () => {
                Ak(Bk)
              },
              children: (0, Uk.jsx)("span", {
                children: " Zoom "
              })
            }), (0, Uk.jsx)(qY._, {
              className: "ReplayViewerActionButton Quiet",
              onClick: () => {
                Ck(Bk)
              },
              disabled: !Ik,
              children: (0, Uk.jsx)("span", {
                children: " Crop "
              })
            }), (0, Uk.jsx)(qY._, {
              className: "ReplayViewerActionButton Quiet",
              onClick: () => {
                Ek(Bk)
              },
              children: (0, Uk.jsx)("span", {
                children: " Delete all keyframes "
              })
            }), Tk && (0, Uk.jsx)(qY._, {
              className: "ReplayViewerActionButton Quiet",
              onClick: () => {
                Gk()
              },
              children: (0, Uk.jsx)("span", {
                children: " Clear range "
              })
            })]
          })
        })
      }));
    var wD = jk(5055);

    function TD(kk) {
      kk.stopPropagation()
    }

    function cD(kk) {
      let {
        cluster: Rk,
        bC: jk,
        onSeek: rk
      } = kk;
      const [Yk] = Rk.markers, Qk = Rk.markers.length, wk = Rk.markers.every((kk => kk.tone === Yk.tone));
      return (0, Uk.jsx)(Jk.c, {
        placement: "top",
        delayShow: 150,
        tooltipInner: (0, Uk.jsx)("div", {
          className: "ReplayTooltip ReplayMomentTooltip",
          children: Rk.markers.map(((kk, Rk) => (0, Uk.jsxs)("div", {
            children: [(0, Uk.jsx)("span", {
              className: "ReplayMomentTooltipTime",
              children: JL(kk.vA, jk)
            }), " ", kk.label]
          }, Rk)))
        }),
        children: (0, Uk.jsx)("button", {
          type: "button",
          className: "ReplayTimelineMoment",
          "data-tone": wk ? Yk.tone : "neutral",
          style: {
            left: `${Rk.left}%`
          },
          onPointerDown: TD,
          onClick: () => {
            rk(Yk.vA)
          },
          "aria-label": 1 === Qk ? Yk.label : `${Qk} moments, the first: ${Yk.label}`,
          children: 1 === Qk ? (0, Uk.jsx)(Nk.e, {
            name: Yk.icon
          }) : Qk
        })
      })
    }
    const yD = (0, Yk.memo)((function(kk) {
        let {
          moments: Rk,
          viewStart: jk,
          viewEnd: rk,
          bC: Qk,
          onSeekMoment: wk
        } = kk;
        const Tk = (0, Yk.useRef)(null),
          [ck, yk] = (0, Yk.useState)({
            track: 0,
            marker: 0
          });
        (0, Yk.useEffect)((() => {
          const kk = Tk.current,
            Rk = () => {
              yk({
                track: kk.clientWidth,
                marker: parseFloat(getComputedStyle(kk).getPropertyValue("--replay-moment-spacing")) || 0
              })
            },
            jk = new ResizeObserver(Rk);
          jk.observe(kk), window.addEventListener("resize", Rk);
          const rk = window.matchMedia("(pointer: coarse)");
          return rk.addEventListener("change", Rk), () => {
            jk.disconnect(), window.removeEventListener("resize", Rk), rk.removeEventListener("change", Rk)
          }
        }), []);
        const Ak = (0, Yk.useMemo)((() => ck.track > 0 ? function(kk, Rk, jk, rk, Yk) {
          const Qk = [];
          for (const wk of kk) {
            const kk = XL(wk.vA, Rk, jk),
              Tk = Qk[Qk.length - 1];
            void 0 !== Tk && (kk - Tk.left) / 100 * rk < Yk ? Tk.markers.push(wk) : Qk.push({
              left: kk,
              markers: [wk]
            })
          }
          return Qk.flatMap((kk => {
            const rk = kk.markers.filter((kk => kk.vA >= Rk)),
              Yk = 0 === rk.length ? -1 : XL(rk[0].vA, Rk, jk);
            return Yk >= 0 && Yk <= 100 ? [{
              left: Yk,
              markers: rk
            }] : []
          }))
        }(Rk.markers, jk, rk, ck.track, ck.marker) : []), [Rk.markers, rk, jk, ck]);
        return (0, Uk.jsx)("div", {
          ref: Tk,
          className: "ReplayTimelineMoments",
          children: Ak.map((kk => (0, Uk.jsx)(cD, {
            cluster: kk,
            bC: Qk,
            onSeek: wk
          }, kk.markers[0].vA)))
        })
      })),
      UD = (0, Yk.memo)((function(kk) {
        let {
          moments: Rk
        } = kk;
        return null === Rk.followed ? null : (0, Uk.jsx)(wD.c, {
          className: "ReplayMomentScope",
          options: [{
            value: "me",
            label: (0, Uk.jsx)("span", {
              className: "ReplayMomentScopeName",
              children: Rk.followed
            })
          }, {
            value: "all",
            label: "All"
          }],
          value: Rk.scope,
          onChange: Rk.onScopeChange,
          ariaLabel: "Moments shown",
          keepsFocus: !0
        })
      })),
      AD = (0, Yk.memo)((function(kk) {
        var Rk, jk;
        let {
          maxTick: rk,
          displayTick: Qk,
          bC: Tk,
          cameraKeyframes: ck,
          playbackMark: yk,
          moments: Ak,
          onSeek: Ck,
          onPause: Ek,
          onScrubTickChange: Gk,
          onMoveCameraKeyframe: Lk,
          onUpdateCameraKeyframe: Dk,
          onDeleteCameraKeyframe: bk,
          onUseCurrentCamera: Bk,
          onMarkRange: Ik,
          onCropRange: dk,
          onDeleteKeyframesInRange: lk,
          onClearMark: Sk,
          zoomLevel: qk,
          onZoomLevelChange: nk
        } = kk;
        const Kk = (0, Yk.useRef)(null),
          ak = (0, Yk.useRef)(null),
          pk = (0, Yk.useRef)(!1),
          zk = (0, Yk.useRef)(!1),
          Fk = (0, Yk.useRef)(qk),
          Hk = (0, Yk.useRef)(null),
          Zk = (0, Yk.useRef)(null),
          tk = (0, Yk.useRef)(null),
          Xk = (0, Yk.useRef)(null),
          [xk, Jk] = (0, Yk.useState)(null),
          [Nk, vk] = (0, Yk.useState)(Qk),
          [fk, ik] = (0, Yk.useState)(null),
          [Vk, sk] = (0, Yk.useState)(null),
          [uk, Pk] = (0, Yk.useState)(null),
          [mk, hk] = (0, Yk.useState)(null),
          gk = (0, Yk.useMemo)((() => ck.map((kk => kk.vA))), [ck]),
          ek = null !== xk && void 0 !== xk ? xk : Qk,
          {
            viewStart: Wk,
            viewEnd: Ok
          } = (0, Yk.useMemo)((() => function(kk) {
            const Rk = kk.maxTick + 1,
              jk = Math.max(1, Math.ceil(Rk / kk.zoomLevel)),
              rk = Math.floor(jk / 2);
            let Yk = kk.centerTick - rk;
            return Yk = Math.max(0, Math.min(Yk, kk.maxTick - jk + 1)), {
              viewStart: Yk,
              viewEnd: Math.min(kk.maxTick, Yk + jk - 1)
            }
          }({
            maxTick: rk,
            zoomLevel: qk,
            centerTick: Nk
          })), [rk, qk, Nk]);
        (0, Yk.useEffect)((() => {
          if (null !== xk || null !== Zk.current || null !== tk.current || null !== Xk.current) return;
          if (pk.current) return void(pk.current = !1);
          if (zk.current) return void(zk.current = !1);
          const kk = Fk.current !== qk;
          Fk.current = qk, kk && vk(Qk)
        }), [qk, Qk, xk]);
        const Mk = (0, Yk.useCallback)((kk => {
            let Rk = tL(kk, rk);
            return yk && (Rk = Math.max(yk.inTick, Math.min(Rk, yk.outTick))), Rk
          }), [rk, yk]),
          kR = (0, Yk.useCallback)((kk => {
            var Rk;
            const jk = function(kk, Rk, jk, rk) {
              const Yk = null !== jk && (kk < jk.inTick || kk > jk.outTick),
                Qk = null !== jk && null !== rk && jk.inTick === rk.inTick && jk.outTick === rk.outTick;
              return {
                vA: Math.max(0, kk - 3 * Rk),
                clearMark: Yk && Qk,
                pastMark: Yk && !Qk
              }
            }(kk, Tk, yk, null !== (Rk = null === Ak || void 0 === Ak ? void 0 : Ak.gameMark) && void 0 !== Rk ? Rk : null);
            jk.clearMark && Sk(), jk.pastMark ? (Ek(), Ck(jk.vA, {
              ignorePlaybackMark: !0
            })) : Ck(jk.vA)
          }), [null === Ak || void 0 === Ak ? void 0 : Ak.gameMark, Sk, Ek, Ck, yk, Tk]),
          RR = (0, Yk.useCallback)(((kk, Rk) => {
            const jk = Mk(kk);
            Ck(jk), Rk && vk(jk)
          }), [Mk, Ck]),
          jR = (0, Yk.useCallback)(((kk, Rk) => {
            const jk = Mk(kk);
            Jk(jk), Gk(jk), RR(jk, Rk)
          }), [Mk, RR, Gk]),
          rR = (0, Yk.useCallback)((() => {
            Jk((kk => (null !== kk && vk(kk), null))), Gk(null)
          }), [Gk]),
          YR = (0, Yk.useCallback)((() => {
            Pk(null), hk(null)
          }), []),
          QR = (0, Yk.useCallback)((kk => {
            const Rk = Kk.current;
            if (!Rk) return 0;
            return tL(xL(fL(kk, Rk), Wk, Ok), rk)
          }), [rk, Ok, Wk]),
          wR = (0, Yk.useCallback)((kk => {
            const Rk = ak.current;
            if (!Rk) return 0;
            return tL(xL(fL(kk, Rk), 0, rk), rk)
          }), [rk]),
          TR = (0, Yk.useMemo)((() => {
            if (!fk) return [...gk];
            const kk = gk.filter((kk => kk !== fk.fromTick));
            return kk.push(fk.previewTick), kk.sort(((kk, Rk) => kk - Rk)), kk
          }), [gk, fk]),
          cR = (0, Yk.useMemo)((() => {
            var kk;
            return Vk && null !== (kk = ck.find((kk => kk.vA === Vk.vA))) && void 0 !== kk ? kk : null
          }), [ck, Vk]),
          yR = (0, Yk.useMemo)((() => !!cR && ck.some((kk => kk.vA > cR.vA))), [ck, cR]);
        (0, Yk.useEffect)((() => {
          Vk && !cR && sk(null)
        }), [Vk, cR]), (0, Yk.useEffect)((() => {
          if (!mk) return () => {};
          const kk = kk => {
            "Escape" === kk.key && YR()
          };
          return window.addEventListener("keydown", kk), () => {
            window.removeEventListener("keydown", kk)
          }
        }), [YR, mk]);
        const UR = (0, Yk.useCallback)(((kk, Rk) => {
            YR(), Ek(), Ck(kk, {
              ignorePlaybackMark: !0
            }), sk({
              vA: kk,
              rect: Rk.getBoundingClientRect()
            })
          }), [YR, Ek, Ck]),
          AR = (0, Yk.useCallback)(((kk, Rk) => jk => {
            0 === jk.button && (jk.stopPropagation(), sk(null), YR(), Ek(), Hk.current = {
              fromTick: kk,
              startX: jk.clientX,
              startY: jk.clientY,
              didDrag: !1,
              track: Rk
            }, ik({
              fromTick: kk,
              previewTick: kk,
              track: Rk
            }), jk.currentTarget.setPointerCapture(jk.pointerId))
          }), [YR, Ek]),
          CR = (0, Yk.useCallback)((kk => {
            if (!fk) return;
            kk.stopPropagation();
            const Rk = Hk.current;
            if (Rk && !Rk.didDrag) {
              const jk = kk.clientX - Rk.startX,
                rk = kk.clientY - Rk.startY;
              Math.hypot(jk, rk) > 5 && (Rk.didDrag = !0)
            }
            const jk = "detail" === fk.track ? QR(kk.clientX) : wR(kk.clientX);
            jk !== fk.previewTick && ik({
              ...fk,
              previewTick: jk
            })
          }), [fk, QR, wR]),
          ER = (0, Yk.useCallback)((kk => {
            if (!fk) return;
            kk.stopPropagation();
            const Rk = Hk.current,
              jk = "detail" === fk.track ? QR(kk.clientX) : wR(kk.clientX);
            Rk && !Rk.didDrag ? UR(Rk.fromTick, kk.currentTarget) : jk !== fk.fromTick && Lk(fk.fromTick, jk), ik(null), Hk.current = null, kk.currentTarget.releasePointerCapture(kk.pointerId)
          }), [fk, Lk, UR, QR, wR]),
          GR = (0, Yk.useCallback)((kk => {
            if (0 !== kk.button) return;
            sk(null), Ek();
            const Rk = QR(kk.clientX);
            Zk.current = {
              pointerId: kk.pointerId,
              startX: kk.clientX,
              startY: kk.clientY,
              startTick: Rk,
              currentTick: Rk,
              didSelect: !1
            }, Pk(null), hk(null), kk.currentTarget.setPointerCapture(kk.pointerId)
          }), [Ek, QR]),
          LR = (0, Yk.useCallback)((kk => {
            const Rk = Zk.current;
            if (!Rk || Rk.pointerId !== kk.pointerId) return;
            const jk = QR(kk.clientX);
            if (Rk.currentTick = jk, !Rk.didSelect) {
              const jk = kk.clientX - Rk.startX,
                rk = kk.clientY - Rk.startY;
              if (Math.hypot(jk, rk) <= 5) return;
              Rk.didSelect = !0
            }
            const rk = Math.min(Rk.startTick, jk),
              Yk = Math.max(Rk.startTick, jk);
            Pk({
              startTick: rk,
              endTick: Yk
            })
          }), [QR]),
          DR = (0, Yk.useCallback)((kk => {
            const Rk = Zk.current;
            if (!Rk || Rk.pointerId !== kk.pointerId) return;
            if (Zk.current = null, kk.currentTarget.releasePointerCapture(kk.pointerId), !Rk.didSelect) return YR(), void RR(Rk.startTick, !0);
            const jk = QR(kk.clientX),
              rk = Math.min(Rk.startTick, jk),
              Yk = Math.max(Rk.startTick, jk),
              Qk = {
                startTick: rk,
                endTick: Yk
              };
            Pk(Qk);
            const wk = Kk.current;
            if (!wk) return;
            const Tk = wk.getBoundingClientRect(),
              ck = XL(rk, Wk, Ok) / 100,
              yk = XL(Yk, Wk, Ok) / 100,
              Uk = Tk.left + ck * Tk.width,
              Ak = Tk.left + yk * Tk.width;
            hk({
              ...Qk,
              rect: new DOMRect(Uk, Tk.top, Math.max(Ak - Uk, 1), Tk.height)
            })
          }), [YR, RR, QR, Ok, Wk]),
          bR = (0, Yk.useCallback)((kk => Rk => {
            if (0 !== Rk.button) return;
            Rk.stopPropagation(), sk(null), YR(), Ek(), tk.current = {
              pointerId: Rk.pointerId,
              track: kk
            }, Rk.currentTarget.setPointerCapture(Rk.pointerId);
            const jk = "detail" === kk ? QR(Rk.clientX) : wR(Rk.clientX);
            jR(jk, !1)
          }), [YR, Ek, jR, QR, wR]),
          BR = (0, Yk.useCallback)((kk => {
            const Rk = tk.current;
            if (!Rk || Rk.pointerId !== kk.pointerId) return;
            kk.stopPropagation();
            const jk = "detail" === Rk.track ? QR(kk.clientX) : wR(kk.clientX);
            jR(jk, !1)
          }), [jR, QR, wR]),
          IR = (0, Yk.useCallback)((kk => {
            const Rk = tk.current;
            Rk && Rk.pointerId === kk.pointerId && (kk.stopPropagation(), tk.current = null, kk.currentTarget.releasePointerCapture(kk.pointerId), rR())
          }), [rR]),
          dR = (0, Yk.useCallback)((kk => {
            0 === kk.button && (YR(), Ek(), Xk.current = {
              pointerId: kk.pointerId
            }, kk.currentTarget.setPointerCapture(kk.pointerId), jR(wR(kk.clientX), !0))
          }), [YR, Ek, jR, wR]),
          lR = (0, Yk.useCallback)((kk => {
            const Rk = Xk.current;
            Rk && Rk.pointerId === kk.pointerId && jR(wR(kk.clientX), !0)
          }), [jR, wR]),
          SR = (0, Yk.useCallback)((kk => {
            const Rk = Xk.current;
            Rk && Rk.pointerId === kk.pointerId && (Xk.current = null, kk.currentTarget.releasePointerCapture(kk.pointerId), rR())
          }), [rR]),
          qR = (0, Yk.useCallback)((kk => {
            const Rk = Math.max(1, kk.endTick - kk.startTick + 1),
              jk = rk + 1,
              Yk = jk / Rk,
              Qk = Math.max(1, Math.ceil(jk / Yk)),
              wk = kk.startTick + Math.floor((Qk - 1) / 2);
            zk.current = !0, Fk.current = Yk, vk(tL(wk, rk)), nk(Yk), YR()
          }), [YR, rk, nk]),
          nR = (0, Yk.useCallback)((kk => {
            Ik(kk), YR()
          }), [YR, Ik]),
          KR = (0, Yk.useCallback)((kk => {
            dk(kk), YR()
          }), [YR, dk]),
          aR = (0, Yk.useCallback)((kk => {
            lk(kk), YR()
          }), [YR, lk]),
          pR = (0, Yk.useCallback)((() => {
            Sk(), YR()
          }), [YR, Sk]);
        (0, Yk.useEffect)((() => {
          const kk = Kk.current;
          if (!kk) return () => {};
          const Rk = Rk => {
            Rk.preventDefault();
            const jk = tL(xL(fL(Rk.clientX, kk), Wk, Ok), rk),
              Yk = Rk.deltaY < 0 ? "in" : "out",
              Qk = vL(qk, Yk);
            Qk !== qk && (pk.current = !0, vk(jk), nk(Qk))
          };
          return kk.addEventListener("wheel", Rk, {
            passive: !1
          }), () => {
            kk.removeEventListener("wheel", Rk)
          }
        }), [rk, nk, Ok, Wk, qk]);
        const zR = XL(ek, Wk, Ok),
          FR = iL(ek, rk),
          HR = iL(Wk, rk),
          ZR = rk > 0 ? iL(Ok, rk) : 100,
          oR = null !== yk,
          tR = null !== (Rk = null === yk || void 0 === yk ? void 0 : yk.inTick) && void 0 !== Rk ? Rk : 0,
          XR = null !== (jk = null === yk || void 0 === yk ? void 0 : yk.outTick) && void 0 !== jk ? jk : rk,
          xR = iL(tR, rk),
          JR = Math.max(iL(XR, rk) - xR, 0),
          NR = XL(Math.max(tR, Wk), Wk, Ok),
          vR = XL(Math.min(XR, Ok), Wk, Ok),
          fR = Math.max(vR - NR, 0),
          iR = oR && XR >= Wk && tR <= Ok,
          VR = XL(tR, Wk, Ok),
          sR = XL(XR, Wk, Ok),
          uR = oR && tR >= Wk && tR <= Ok,
          PR = oR && XR >= Wk && XR <= Ok,
          mR = iL(tR, rk),
          hR = iL(XR, rk),
          gR = null !== uk && void 0 !== uk ? uk : mk ? {
            startTick: mk.startTick,
            endTick: mk.endTick
          } : null,
          eR = gR ? XL(Math.max(gR.startTick, Wk), Wk, Ok) : 0,
          WR = gR ? XL(Math.min(gR.endTick, Ok), Wk, Ok) : 0,
          OR = Math.max(WR - eR, 0),
          MR = null !== gR && gR.endTick >= Wk && gR.startTick <= Ok,
          kj = (0, Yk.useMemo)((() => VL(0, rk, Tk)), [rk, Tk]),
          Rj = (0, Yk.useMemo)((() => VL(Wk, Ok, Tk)), [Wk, Ok, Tk]),
          jj = (0, Yk.useMemo)((() => TR.filter((kk => kk >= Wk && kk <= Ok))), [TR, Ok, Wk]),
          rj = (0, Yk.useCallback)(((kk, Rk, jk) => {
            const Yk = "detail" === Rk ? XL(kk, Wk, Ok) : iL(kk, rk),
              Qk = null !== fk && jk === fk.fromTick,
              Tk = null !== Vk && Vk.vA === jk;
            return (0, Uk.jsx)("button", {
              type: "button",
              className: wk()("ReplayTimelineCameraKeyframeMarker", "detail" === Rk ? "Detail" : "Overview", {
                Dragging: Qk,
                Selected: Tk
              }),
              style: {
                left: `${Yk}%`
              },
              onPointerDown: AR(jk, Rk),
              onPointerMove: CR,
              onPointerUp: ER,
              onPointerCancel: ER,
              "aria-label": `Camera keyframe at tick ${jk}`
            }, `cam-${Rk}-${jk}`)
          }), [AR, Vk, ER, fk, rk, CR, Ok, Wk]),
          Yj = (0, Yk.useCallback)((kk => fk && kk === fk.previewTick ? fk.fromTick : kk), [fk]);
        return rk <= 0 ? null : (0, Uk.jsxs)("div", {
          className: "ReplayTimeline",
          children: [Vk && cR && (0, Ow.createPortal)((0, Uk.jsx)(YD, {
            keyframe: cR,
            anchor: Vk,
            hasOutgoingSegment: yR,
            onClose: () => {
              sk(null)
            },
            onApply: Dk,
            onDelete: bk,
            onUseCurrentCamera: Bk
          }), document.body), mk && (0, Ow.createPortal)((0, Uk.jsx)(QD, {
            anchor: mk,
            hasPlaybackMark: oR,
            onClose: YR,
            onMark: nR,
            onZoom: qR,
            onCrop: KR,
            onDeleteKeyframes: aR,
            onClearMark: pR
          }), document.body), (0, Uk.jsxs)("div", {
            className: wk()("ReplayTimelineOverviewSection", {
              Hidden: qk <= 1
            }),
            children: [(0, Uk.jsx)("div", {
              className: "ReplayTimelineSectionLabel",
              children: "Overview"
            }), (0, Uk.jsxs)("div", {
              ref: ak,
              className: "ReplayTimelineOverviewTrack",
              onPointerDown: dR,
              onPointerMove: lR,
              onPointerUp: SR,
              onPointerCancel: SR,
              role: "slider",
              "aria-label": "Recording overview",
              "aria-valuemin": 0,
              "aria-valuemax": rk,
              "aria-valuenow": ek,
              tabIndex: 0,
              children: [kj.map((kk => {
                const Rk = iL(kk, rk);
                return (0, Uk.jsx)("div", {
                  className: "ReplayTimelineSecondMarker Overview",
                  style: {
                    left: `${Rk}%`
                  }
                }, kk)
              })), oR && (0, Uk.jsxs)(Uk.Fragment, {
                children: [(0, Uk.jsx)("div", {
                  className: "ReplayTimelineMarkRegion Overview",
                  style: {
                    left: `${xR}%`,
                    width: `${JR}%`
                  }
                }), (0, Uk.jsx)("div", {
                  className: "ReplayTimelineMarkMarker In Overview",
                  style: {
                    left: `${mR}%`
                  },
                  "aria-hidden": !0
                }), (0, Uk.jsx)("div", {
                  className: "ReplayTimelineMarkMarker Out Overview",
                  style: {
                    left: `${hR}%`
                  },
                  "aria-hidden": !0
                })]
              }), TR.map((kk => rj(kk, "overview", Yj(kk)))), (0, Uk.jsx)("div", {
                className: "ReplayTimelineViewport",
                style: {
                  left: `${HR}%`,
                  width: `${Math.max(ZR-HR,.5)}%`
                }
              }), (0, Uk.jsx)("button", {
                type: "button",
                className: wk()("ReplayTimelinePlayhead Overview", {
                  Scrubbing: null !== xk
                }),
                style: {
                  left: `${FR}%`
                },
                onPointerDown: bR("overview"),
                onPointerMove: BR,
                onPointerUp: IR,
                onPointerCancel: IR,
                "aria-label": "Scrub playhead"
              })]
            })]
          }), (0, Uk.jsxs)("div", {
            className: "ReplayTimelineDetailSection",
            children: [(0, Uk.jsxs)("div", {
              className: "ReplayTimelineDetailHeader",
              children: [(0, Uk.jsx)("span", {
                className: "ReplayTimelineSectionLabel",
                children: "Timeline"
              }), Ak && (0, Uk.jsx)(UD, {
                moments: Ak
              }), (0, Uk.jsxs)("span", {
                className: "ReplayTimelineDetailRange",
                children: [JL(Wk, Tk), " \u2013 ", JL(Ok, Tk), qk > 1 && (0, Uk.jsx)("span", {
                  className: "ReplayTimelineZoomBadge",
                  children: NL(qk)
                })]
              })]
            }), (0, Uk.jsxs)("div", {
              ref: Kk,
              className: "ReplayTimelineDetailTrack",
              onPointerDown: GR,
              onPointerMove: LR,
              onPointerUp: DR,
              onPointerCancel: DR,
              role: "slider",
              "aria-label": "Recording timeline",
              "aria-valuemin": Wk,
              "aria-valuemax": Ok,
              "aria-valuenow": ek,
              tabIndex: 0,
              children: [Rj.map((kk => {
                const Rk = XL(kk, Wk, Ok);
                return (0, Uk.jsx)("div", {
                  className: "ReplayTimelineSecondMarker Detail",
                  style: {
                    left: `${Rk}%`
                  }
                }, kk)
              })), iR && (0, Uk.jsx)("div", {
                className: "ReplayTimelineMarkRegion Detail",
                style: {
                  left: `${NR}%`,
                  width: `${fR}%`
                }
              }), uR && (0, Uk.jsx)("div", {
                className: "ReplayTimelineMarkMarker In Detail",
                style: {
                  left: `${VR}%`
                },
                "aria-label": `Play range start at tick ${tR}`
              }), PR && (0, Uk.jsx)("div", {
                className: "ReplayTimelineMarkMarker Out Detail",
                style: {
                  left: `${sR}%`
                },
                "aria-label": `Play range end at tick ${XR}`
              }), MR && gR && (0, Uk.jsx)("div", {
                className: "ReplayTimelineSelectionRegion Detail",
                style: {
                  left: `${eR}%`,
                  width: `${OR}%`
                }
              }), Ak && (0, Uk.jsx)(yD, {
                moments: Ak,
                viewStart: Wk,
                viewEnd: Ok,
                bC: Tk,
                onSeekMoment: kR
              }), jj.map((kk => rj(kk, "detail", Yj(kk)))), (0, Uk.jsx)("button", {
                type: "button",
                className: wk()("ReplayTimelinePlayhead Detail", {
                  Scrubbing: null !== xk
                }),
                style: {
                  left: `${zR}%`
                },
                onPointerDown: bR("detail"),
                onPointerMove: BR,
                onPointerUp: IR,
                onPointerCancel: IR,
                "aria-label": "Scrub playhead"
              })]
            }), (0, Uk.jsxs)("div", {
              className: "ReplayTimelineWheelHint",
              children: [(0, Uk.jsx)("span", {
                className: "Select",
                children: "Drag timeline to select"
              }), " \xb7 Scroll to zoom \xb7 Drag playhead to scrub"]
            })]
          })]
        })
      }));
    var CD = jk(39293);
    const ED = (0, Yk.memo)((function(kk) {
      let {
        enabled: Rk
      } = kk;
      const jk = (0, Yk.useRef)(!1),
        rk = (0, Yk.useRef)(null),
        [Qk, Tk] = (0, Yk.useState)(!1),
        ck = (0, Yk.useCallback)((kk => {
          Rk && 0 === kk.button && (jk.current = !0, Tk(!0), rk.current = {
            x: kk.clientX,
            y: kk.clientY
          }, kk.currentTarget.setPointerCapture(kk.pointerId))
        }), [Rk]),
        yk = (0, Yk.useCallback)((kk => {
          if (!Rk || !jk.current || !rk.current) return;
          const Yk = kk.clientX - rk.current.x,
            Qk = kk.clientY - rk.current.y;
          rk.current = {
            x: kk.clientX,
            y: kk.clientY
          }, Gk.gameBridge.send("dragReplayCamera", {
            dx: Yk,
            dy: Qk
          })
        }), [Rk]),
        Ak = (0, Yk.useCallback)((kk => {
          jk.current && (jk.current = !1, Tk(!1), rk.current = null, kk.currentTarget.releasePointerCapture(kk.pointerId))
        }), []);
      return Rk ? (0, Uk.jsx)("div", {
        className: wk()("ReplayViewerCameraDragSurface", {
          Dragging: Qk
        }),
        onPointerDown: ck,
        onPointerMove: yk,
        onPointerUp: Ak,
        onPointerCancel: Ak,
        "aria-hidden": !0
      }) : null
    }));
    var GD = jk(7270),
      LD = jk(7264),
      DD = jk(6816);
    const bD = (0, Yk.memo)((function(kk) {
        var Rk, jk, rk;
        let {
          anchorRect: Qk,
          anchorRef: Tk,
          onClose: yk
        } = kk;
        const Ak = (0, Yk.useRef)(null),
          Ck = RD(Ak, Qk),
          [Ek, Gk] = (0, Yk.useState)(LD.b),
          Lk = (0, Yk.useMemo)((() => Object.values(Ek).every((kk => kk))), [Ek]);
        (0, ck.e)("replayViewer|uiVisibilityChanged", (() => {
          Gk((0, LD.b)())
        })), jD(Ak, yk, Tk);
        const Dk = (0, Yk.useCallback)(((kk, Rk) => {
            (0, LD.f)(kk, Rk), Gk((0, LD.b)())
          }), []),
          bk = (0, Yk.useCallback)((kk => {
            for (const {
                group: Rk
              }
              of GD.e)(0, LD.f)(Rk, kk);
            Gk((0, LD.b)())
          }), []),
          Bk = kD(Qk);
        return (0, Ow.createPortal)((0, Uk.jsxs)(lY.b, {
          level: 3,
          ref: Ak,
          className: wk()("ReplayViewerPopover ReplayUiVisibilityPopover", {
            Below: null !== (Rk = null === Ck || void 0 === Ck ? void 0 : Ck.placeBelow) && void 0 !== Rk && Rk,
            Positioned: null !== Ck
          }),
          style: {
            left: `${null!==(jk=null===Ck||void 0===Ck?void 0:Ck.left)&&void 0!==jk?jk:Bk.left}px`,
            top: `${null!==(rk=null===Ck||void 0===Ck?void 0:Ck.top)&&void 0!==rk?rk:Bk.top}px`
          },
          onPointerDown: kk => {
            kk.stopPropagation()
          },
          children: [(0, Uk.jsx)("div", {
            className: "ReplayUiVisibilityPopoverHeader",
            children: (0, Uk.jsx)("span", {
              className: "ReplayUiVisibilityPopoverTitle",
              children: "UI visibility"
            })
          }), (0, Uk.jsxs)("div", {
            className: "ReplayUiVisibilityPopoverChecks",
            children: [(0, Uk.jsxs)("div", {
              className: "ReplayUiVisibilityPopoverCheck",
              children: [(0, Uk.jsx)(DD.c, {
                checked: Lk,
                onChange: kk => {
                  bk(kk.target.checked)
                }
              }), (0, Uk.jsx)("span", {
                children: "SELECT ALL"
              })]
            }), GD.e.map((kk => {
              let {
                group: Rk,
                label: jk
              } = kk;
              return (0, Uk.jsxs)("label", {
                className: "ReplayUiVisibilityPopoverCheck",
                children: [(0, Uk.jsx)(DD.c, {
                  checked: Ek[Rk],
                  onChange: kk => {
                    Dk(Rk, kk.target.checked)
                  }
                }), (0, Uk.jsx)("span", {
                  children: jk
                })]
              }, Rk)
            }))]
          })]
        }), document.body)
      })),
      BD = (0, Yk.memo)((function(kk) {
        let {
          disabled: Rk
        } = kk;
        const jk = (0, Yk.useRef)(null),
          [rk, Qk] = (0, Yk.useState)(!1),
          [wk, Tk] = (0, Yk.useState)(null),
          ck = (0, Yk.useCallback)((() => {
            jk.current && (Tk(jk.current.getBoundingClientRect()), Qk((kk => !kk)))
          }), []),
          yk = (0, Yk.useCallback)((() => {
            Qk(!1)
          }), []);
        return (0, Uk.jsxs)(Uk.Fragment, {
          children: [(0, Uk.jsx)("div", {
            ref: jk,
            children: (0, Uk.jsx)(qY.d, {
              className: "ReplayViewerActionButton",
              onClick: ck,
              disabled: Rk,
              children: (0, Uk.jsx)("span", {
                children: "Hide UI elements"
              })
            })
          }), rk && wk && (0, Uk.jsx)(bD, {
            anchorRect: wk,
            anchorRef: jk,
            onClose: yk
          })]
        })
      })),
      ID = ["freeCamUp", "freeCamDown"];

    function dD(kk, Rk) {
      Gk.gameBridge.send("holdReplayFreecamVertical", {
        action: kk,
        held: Rk
      })
    }
    const lD = (0, Yk.memo)((function() {
      (0, Yk.useEffect)((() => () => {
        ! function() {
          Gk.gameBridge.send("moveReplayFreecam", null);
          for (const kk of ID) dD(kk, !1)
        }()
      }), []);
      const kk = (0, Yk.useCallback)((kk => {
          Gk.gameBridge.send("moveReplayFreecam", kk)
        }), []),
        Rk = (0, Yk.useCallback)((kk => ({
          onTouchStart: Rk => {
            Rk.preventDefault(), Rk.stopPropagation(), dD(kk, !0)
          },
          onTouchEnd: Rk => {
            Rk.preventDefault(), Rk.stopPropagation(), dD(kk, !1)
          },
          onTouchCancel: Rk => {
            Rk.preventDefault(), Rk.stopPropagation(), dD(kk, !1)
          }
        })), []);
      return (0, Uk.jsxs)("div", {
        className: "ReplayFreecamTouchControls",
        children: [(0, Uk.jsx)("div", {
          className: "ReplayFreecamJoystickWrap",
          children: (0, Uk.jsx)(Gr, {
            onMove: kk,
            mode: "pinned"
          })
        }), (0, Uk.jsxs)("div", {
          className: "ReplayFreecamVerticalButtons",
          children: [(0, Uk.jsx)("button", {
            type: "button",
            className: "ReplayFreecamVerticalButton",
            "aria-label": "Freecam up",
            ...Rk("freeCamUp"),
            children: (0, Uk.jsx)(Nk.e, {
              name: "angle-up",
              className: "ReplayFreecamVerticalIcon"
            })
          }), (0, Uk.jsx)("button", {
            type: "button",
            className: "ReplayFreecamVerticalButton",
            "aria-label": "Freecam down",
            ...Rk("freeCamDown"),
            children: (0, Uk.jsx)(Nk.e, {
              name: "angle-down",
              className: "ReplayFreecamVerticalIcon"
            })
          })]
        })]
      })
    }));
    var SD = jk(6111),
      qD = jk(39325),
      nD = jk(39291),
      KD = jk(39308),
      aD = jk(39320);
    const pD = [],
      zD = (0, Yk.memo)((function() {
        const kk = (0, ZR.k)(),
          {
            gameState: Rk
          } = (0, dk.p)(["gameState"]),
          jk = "inGame" === Rk;
        return (0, ek.d)("replayViewerRequested", (kk => {
          (0, ZR.h)("toggle" === kk ? !(0, ZR.d)() : "open" === kk)
        })), (0, Yk.useEffect)((() => {
          if (!jk) return;
          const kk = (0, ZL.k)();
          (0, HL.e)().then((Rk => null !== Rk ? ((0, ZR.h)(!0), (0, CD.e)(Rk.bytes, Rk.source)) : null === kk ? void 0 : (0, nD.g)(kk))).catch((kk => {
            (0, ZR.h)(!0), (0, qD.d)(kk)
          }))
        }), [jk]), kk ? (0, Uk.jsx)(FD, {}) : null
      })),
      FD = (0, Yk.memo)((function() {
        var kk, Rk, jk, rk, Qk, Tk, ck, yk, Ak, Ck, Ek, Lk, Dk;
        const bk = Yk.useRef(null),
          [Bk, Ik] = (0, Yk.useState)(1),
          [lk, Sk] = (0, Yk.useState)(null),
          [qk, nk] = (0, Yk.useState)(!1),
          {
            isTouchScreen: Kk
          } = (0, dk.p)(["isTouchScreen"]),
          ak = (0, ek.i)("replay"),
          pk = (0, ek.i)("replayEdits"),
          zk = null !== ak,
          Fk = null !== (kk = null === ak || void 0 === ak ? void 0 : ak.vA) && void 0 !== kk ? kk : 0,
          Hk = null !== (Rk = null === ak || void 0 === ak ? void 0 : ak.totalTicks) && void 0 !== Rk ? Rk : 0,
          Zk = Math.max(0, Hk - 1),
          tk = null !== (jk = null === ak || void 0 === ak ? void 0 : ak.playing) && void 0 !== jk && jk,
          Xk = null !== (rk = null === ak || void 0 === ak ? void 0 : ak.speed) && void 0 !== rk ? rk : 1,
          xk = null !== (Qk = null === ak || void 0 === ak ? void 0 : ak.bC) && void 0 !== Qk ? Qk : 20,
          vk = null !== lk && void 0 !== lk ? lk : Fk,
          fk = null !== (Tk = null === ak || void 0 === ak ? void 0 : ak.freecam) && void 0 !== Tk && Tk,
          ik = null !== (ck = null === ak || void 0 === ak ? void 0 : ak.cameraMode) && void 0 !== ck ? ck : "recording",
          Vk = null !== (yk = null === pk || void 0 === pk ? void 0 : pk.cameraKeyframes) && void 0 !== yk ? yk : pD,
          sk = null !== (Ak = null === pk || void 0 === pk ? void 0 : pk.playbackMark) && void 0 !== Ak ? Ak : null,
          uk = (0, CD.g)(null !== (Ck = null === ak || void 0 === ak ? void 0 : ak.id) && void 0 !== Ck ? Ck : null),
          Pk = null !== (Ek = null === pk || void 0 === pk ? void 0 : pk.fileName) && void 0 !== Ek ? Ek : null,
          mk = null !== (Lk = null === pk || void 0 === pk ? void 0 : pk.unsavedChanges) && void 0 !== Lk && Lk,
          hk = null !== (Dk = null === pk || void 0 === pk ? void 0 : pk.suggestSaveAs) && void 0 !== Dk && Dk,
          gk = (0, ek.i)("replayVideoExporting"),
          Wk = !gk && zk && ("freecam" === ik || ("recording" === ik || "keyframe" === ik) && !tk),
          Ok = Kk && zk && "freecam" === ik && !gk && !qk;
        (0, Qj.d)(!0, !0, "ReplayViewerOverlay"), (0, Yk.useEffect)((() => {
          Gk.gameBridge.send("syncReplayCameraMode", null)
        }), [fk]);
        const Mk = (0, Yk.useCallback)(((kk, Rk) => {
            Gk.gameBridge.send("seekReplay", {
              vA: kk,
              ignorePlaybackMark: null === Rk || void 0 === Rk ? void 0 : Rk.ignorePlaybackMark
            })
          }), []),
          kR = (0, Yk.useCallback)((() => {
            Gk.gameBridge.send("setReplayPlaying", !1)
          }), []),
          RR = (0, Yk.useCallback)(((kk, Rk) => {
            Gk.gameBridge.send("moveReplayCameraKeyframe", {
              from: kk,
              to: Rk
            })
          }), []),
          jR = (0, Yk.useCallback)((kk => {
            Gk.gameBridge.send("setReplayCameraKeyframe", kk)
          }), []),
          rR = (0, Yk.useCallback)((kk => {
            Gk.gameBridge.send("deleteReplayCameraKeyframes", {
              start: kk,
              end: kk
            })
          }), []),
          YR = (0, Yk.useCallback)((kk => {
            Gk.gameBridge.send("deleteReplayCameraKeyframes", {
              start: kk.startTick,
              end: kk.endTick
            })
          }), []),
          QR = (0, Yk.useCallback)((() => Gk.gameBridge.lookup("replayCamera", null)), []),
          wR = (0, Yk.useCallback)((kk => {
            Sk(kk)
          }), []),
          TR = (0, Yk.useCallback)((kk => {
            Gk.gameBridge.send("setReplayPlaybackMark", {
              inTick: kk.startTick,
              outTick: kk.endTick
            })
          }), []),
          cR = (0, Yk.useCallback)((() => {
            Gk.gameBridge.send("setReplayPlaybackMark", null)
          }), []),
          yR = (0, Yk.useCallback)((kk => {
            const Rk = Gk.gameBridge.latest("replay");
            if (null === Rk || kk.endTick <= kk.startTick) return;
            const jk = kk.startTick,
              rk = kk.endTick;
            Zr.NotificationProvider.showPromptPopup({
              title: "Crop recording to the selected range? This cannot be undone.",
              confirmText: "Crop",
              tone: "destructive",
              cancelText: "Cancel"
            }).getResult().then((kk => {
              var Yk;
              if (!0 !== kk) return;
              if ((null === (Yk = Gk.gameBridge.latest("replay")) || void 0 === Yk ? void 0 : Yk.id) !== Rk.id) return;
              Gk.gameBridge.send("cropReplay", {
                start: jk,
                end: rk
              }) && ((0, CD.c)(Rk.id, jk, rk), Sk(null), Ik(1))
            }))
          }), []),
          UR = (0, Yk.useCallback)(((kk, Rk) => {
            Ik(1), Sk(null), (0, CD.e)(kk, Rk).catch(qD.d)
          }), []),
          AR = (0, Yk.useCallback)(((kk, Rk) => {
            (0, KD.b)().then((jk => {
              jk && UR(kk, Rk)
            }))
          }), [UR]),
          CR = (0, Yk.useCallback)((kk => {
            var Rk;
            const jk = null === (Rk = kk.target.files) || void 0 === Rk ? void 0 : Rk[0];
            if (kk.target.value = "", !jk) return;
            const rk = new FileReader;
            rk.onload = () => {
              AR(new Uint8Array(rk.result), {
                fileName: jk.name
              })
            }, rk.onerror = () => {
              (0, qD.d)(rk.error)
            }, rk.readAsArrayBuffer(jk)
          }), [AR]),
          ER = (0, Yk.useCallback)((() => {
            const kk = () => {
              null !== bk.current && (0, SD.e)(bk.current)
            };
            qL() ? async function() {
              try {
                const [kk] = await window.showOpenFilePicker({
                  multiple: !1,
                  types: [SL]
                }), Rk = await kk.getFile();
                return {
                  handle: kk,
                  bytes: new Uint8Array(await Rk.arrayBuffer())
                }
              } catch (kk) {
                if (nL(kk)) return null;
                throw kk
              }
            }().then((kk => {
              kk && AR(kk.bytes, {
                fileHandle: kk.handle
              })
            })).catch((Rk => {
              console.error(Rk), Zr.NotificationProvider.showPromptPopup({
                title: qD.b,
                confirmText: "Choose file",
                cancelText: "Cancel"
              }).getResult().then((Rk => {
                !0 === Rk && kk()
              }))
            })): kk()
          }), [AR]),
          GR = (0, Yk.useCallback)((async function() {
            let kk = arguments.length > 0 && void 0 !== arguments[0] && arguments[0];
            let Rk;
            try {
              Rk = await FL(kk, {
                files: (0, uC.e)(),
                pickerSupported: qL,
                chooseFile: KL,
                write: aL,
                downloadSupported: mC.l,
                download: mC.n,
                onFallback: console.error
              })
            } catch (jk) {
              return void(0, qD.e)("Failed to save recording", jk)
            }
            "written" !== Rk && "downloaded" !== Rk || (() => {
              const kk = Zr.NotificationProvider.showAlertPopup({
                title: "Recording saved",
                disableBackground: !0
              });
              setTimeout((() => {
                kk.tearDownNotification()
              }), 1e3)
            })()
          }), []),
          LR = (0, Yk.useCallback)((kk => {
            Gk.gameBridge.send("replayAction", kk)
          }), []),
          DR = (0, Yk.useCallback)((kk => {
            Ik((Rk => vL(Rk, kk)))
          }), []),
          bR = (0, Yk.useCallback)((kk => {
            if (!Gk.gameBridge.latest("replayVideoExporting")) switch (kk) {
              case "replayLoad":
                ER();
                break;
              case "replaySave":
                GR(!1);
                break;
              case "replaySaveAs":
                GR(!0);
                break;
              case "replayTimelineZoomIn":
                DR("in");
                break;
              case "replayTimelineZoomOut":
                DR("out")
            }
          }), [ER, GR, DR]);
        (0, ek.d)("replayUiActionRequested", bR);
        const BR = (0, Yk.useCallback)((kk => {
            Gk.gameBridge.send("setReplayCameraMode", kk)
          }), []),
          IR = zk ? qY.d : qY.j,
          dR = mk && !hk ? qY.j : qY.d,
          lR = mk && hk ? qY.j : qY.d;
        return (0, Uk.jsxs)("div", {
          className: "ReplayViewerOverlay",
          children: [(0, Uk.jsx)(ED, {
            enabled: Wk
          }), Ok && (0, Uk.jsx)(lD, {}), (0, Uk.jsx)("input", {
            ref: bk,
            type: "file",
            accept: mC.e,
            className: "ReplayViewerFileInput",
            onChange: CR
          }), (0, Uk.jsxs)("div", {
            className: wk()("ReplayViewerBar", {
              Collapsed: qk
            }),
            children: [(0, Uk.jsx)("button", {
              type: "button",
              className: "ReplayViewerCollapseTab",
              onClick: () => {
                qk ? nk(!1) : zk ? nk(!0) : (0, ZR.b)()
              },
              "aria-expanded": !qk,
              "aria-label": qk ? "Expand replay viewer" : "Collapse replay viewer",
              children: (0, Uk.jsx)(Nk.e, {
                name: qk ? "angle-up" : "angle-down"
              })
            }), !qk && (0, Uk.jsxs)("div", {
              className: "ReplayViewerBarBody",
              children: [zk && Hk > 0 && (0, Uk.jsx)(AD, {
                maxTick: Zk,
                displayTick: vk,
                bC: xk,
                cameraKeyframes: Vk,
                playbackMark: sk,
                moments: uk,
                onSeek: Mk,
                onPause: kR,
                onScrubTickChange: wR,
                onMoveCameraKeyframe: RR,
                onUpdateCameraKeyframe: jR,
                onDeleteCameraKeyframe: rR,
                onUseCurrentCamera: QR,
                onMarkRange: TR,
                onCropRange: yR,
                onDeleteKeyframesInRange: YR,
                onClearMark: cR,
                zoomLevel: Bk,
                onZoomLevelChange: Ik
              }, Zk), (0, Uk.jsxs)("div", {
                className: "ReplayViewerControls",
                children: [(0, Uk.jsxs)("div", {
                  className: "ReplayViewerControlsLeftSide",
                  children: [(0, Uk.jsxs)("div", {
                    className: "ReplayViewerControlsGroup FileGroup",
                    children: [zk && (0, Uk.jsxs)("div", {
                      className: "ReplayViewerFileName",
                      children: [null !== Pk && void 0 !== Pk ? Pk : "Unsaved recording", mk ? " *" : ""]
                    }), (0, Uk.jsxs)(IR, {
                      className: "ReplayViewerActionButton",
                      onClick: () => {
                        bR("replayLoad")
                      },
                      children: [(0, Uk.jsx)(BC.e, {
                        noaAction: "replayLoad",
                        padHidesKey: !0
                      }), (0, Uk.jsx)("span", {
                        children: " Load "
                      })]
                    }), (0, Uk.jsxs)(qY.d, {
                      className: "ReplayViewerActionButton",
                      onClick: ZR.b,
                      children: [(0, Uk.jsx)(BC.e, {
                        noaAction: "replayViewerOpen",
                        padHidesKey: !0
                      }), (0, Uk.jsx)("span", {
                        children: " Hide "
                      })]
                    }), (0, Uk.jsxs)(dR, {
                      className: "ReplayViewerActionButton",
                      onClick: () => {
                        bR("replaySave")
                      },
                      disabled: !zk,
                      children: [(0, Uk.jsx)(BC.e, {
                        noaAction: "replaySave",
                        padHidesKey: !0
                      }), (0, Uk.jsx)("span", {
                        children: " Save "
                      })]
                    }), (0, Uk.jsxs)(qY.d, {
                      className: "ReplayViewerActionButton",
                      onClick: () => {
                        Gk.gameBridge.send("leaveGame", {
                          reloadPath: (0, aD.d)()
                        })
                      },
                      disabled: !zk,
                      children: [(0, Uk.jsx)(BC.e, {
                        noaAction: "replayExit",
                        padHidesKey: !0
                      }), (0, Uk.jsx)("span", {
                        children: " Exit "
                      })]
                    }), (0, Uk.jsxs)(lR, {
                      className: "ReplayViewerActionButton",
                      onClick: () => {
                        bR("replaySaveAs")
                      },
                      disabled: !zk,
                      children: [(0, Uk.jsx)(BC.e, {
                        noaAction: "replaySaveAs",
                        padHidesKey: !0
                      }), (0, Uk.jsx)("span", {
                        children: " Save As "
                      })]
                    }), (0, Uk.jsxs)(qY.d, {
                      className: "ReplayViewerActionButton",
                      onClick: () => {
                        Gk.gameBridge.send("exportReplayVideo", null)
                      },
                      disabled: !zk || 0 === Hk || gk,
                      children: [(0, Uk.jsx)(BC.e, {
                        noaAction: "replayExportVideo",
                        padHidesKey: !0
                      }), (0, Uk.jsx)("span", {
                        children: " Export "
                      })]
                    })]
                  }), (0, Uk.jsxs)("div", {
                    className: "ReplayViewerControlBox",
                    children: [(0, Uk.jsxs)("span", {
                      className: "ReplayViewerControlBoxLabel",
                      children: [(0, Uk.jsx)("span", {
                        children: " Camera Mode "
                      }), (0, Uk.jsx)(BC.e, {
                        noaAction: "replayChangeCameraMode",
                        padHidesKey: !0
                      })]
                    }), (0, Uk.jsxs)("div", {
                      className: "ReplayViewerControlBoxBody CameraModes",
                      children: [(0, Uk.jsx)(Jk.c, {
                        tooltipInner: (0, Uk.jsx)("div", {
                          className: "ReplayTooltip",
                          children: "Replicate how the camera was set when recorded."
                        }),
                        children: (0, Uk.jsxs)(qY._, {
                          className: "ReplayViewerModeButton",
                          active: "recording" === ik,
                          onClick: () => {
                            BR("recording")
                          },
                          disabled: !zk,
                          children: ["Recorded ", (0, Uk.jsx)(Nk.e, {
                            name: "circle-info"
                          })]
                        })
                      }), (0, Uk.jsx)(Jk.c, {
                        tooltipInner: (0, Uk.jsx)("div", {
                          className: "ReplayTooltip",
                          children: "Move the camera freely around."
                        }),
                        children: (0, Uk.jsxs)(qY._, {
                          className: "ReplayViewerModeButton",
                          active: "freecam" === ik,
                          onClick: () => {
                            BR("freecam")
                          },
                          disabled: !zk,
                          children: ["Free ", (0, Uk.jsx)(Nk.e, {
                            name: "circle-info"
                          })]
                        })
                      }), (0, Uk.jsx)(Jk.c, {
                        tooltipInner: (0, Uk.jsx)("div", {
                          className: "ReplayTooltip",
                          children: "Display the replay in real time using keyframes."
                        }),
                        children: (0, Uk.jsxs)(qY._, {
                          className: "ReplayViewerModeButton",
                          active: "keyframe" === ik,
                          onClick: () => {
                            BR("keyframe")
                          },
                          disabled: !zk,
                          children: ["Preview ", (0, Uk.jsx)(Nk.e, {
                            name: "circle-info"
                          })]
                        })
                      })]
                    })]
                  })]
                }), (0, Uk.jsxs)("div", {
                  className: "ReplayViewerControlsGroup TimeGroup",
                  children: [(0, Uk.jsxs)("div", {
                    className: "ReplayViewerTimecodeContainer",
                    children: [(0, Uk.jsxs)("span", {
                      className: "ReplayViewerTimecode",
                      children: [(0, Uk.jsx)("span", {
                        className: "ReplayViewerTimecodeNow",
                        children: JL(vk, xk)
                      }), (0, Uk.jsx)("span", {
                        className: "ReplayViewerTimecodeDivider",
                        children: "/"
                      }), (0, Uk.jsx)("span", {
                        className: "ReplayViewerTimecodeTotal",
                        children: JL(Zk, xk)
                      })]
                    }), (0, Uk.jsxs)("span", {
                      className: "ReplayViewerTickLabel",
                      children: ["Tick ", vk, " / ", Zk]
                    })]
                  }), (0, Uk.jsxs)("div", {
                    className: "ReplayViewerTimecodeControls",
                    children: [(0, Uk.jsxs)(qY.d, {
                      className: "ReplayViewerMediaButton SkipButton",
                      onClick: () => {
                        LR("replaySkipBack")
                      },
                      disabled: !zk,
                      children: [(0, Uk.jsxs)("span", {
                        children: [" ", (0, Uk.jsx)(Nk.e, {
                          name: "clock-rotate-left"
                        }), " 1s"]
                      }), (0, Uk.jsx)(BC.e, {
                        noaAction: "replaySkipBack",
                        padHidesKey: !0
                      })]
                    }), (0, Uk.jsxs)(qY.j, {
                      className: "ReplayViewerMediaButton PlayButton",
                      onClick: () => {
                        Gk.gameBridge.send("setReplayPlaying", !tk)
                      },
                      disabled: !zk,
                      children: [(0, Uk.jsxs)("span", {
                        children: [" ", tk ? (0, Uk.jsx)(Nk.e, {
                          name: "pause"
                        }) : (0, Uk.jsx)(Nk.e, {
                          name: "play"
                        }), " "]
                      }), (0, Uk.jsx)(BC.e, {
                        noaAction: "replayPlayPause",
                        padHidesKey: !0
                      })]
                    }), (0, Uk.jsxs)(qY.d, {
                      className: "ReplayViewerMediaButton SkipButton",
                      onClick: () => {
                        LR("replaySkipForward")
                      },
                      disabled: !zk,
                      children: [(0, Uk.jsxs)("span", {
                        children: [" ", (0, Uk.jsx)(Nk.e, {
                          name: "rotate-forward"
                        }), " 1s"]
                      }), (0, Uk.jsx)(BC.e, {
                        noaAction: "replaySkipForward",
                        padHidesKey: !0
                      })]
                    })]
                  })]
                }), (0, Uk.jsxs)("div", {
                  className: "ReplayViewerControlsRightSide",
                  children: [(0, Uk.jsxs)("div", {
                    className: "ReplayViewerControlsGroup RecordKeyframeGroup",
                    children: [(0, Uk.jsxs)(qY.j, {
                      className: "ReplayViewerActionButton",
                      onClick: () => {
                        LR("replayRecordKeyframe")
                      },
                      disabled: !zk,
                      children: [(0, Uk.jsx)(BC.e, {
                        noaAction: "replayRecordKeyframe",
                        padHidesKey: !0
                      }), (0, Uk.jsx)("span", {
                        children: " Record keyframe "
                      })]
                    }), (0, Uk.jsx)(BD, {
                      disabled: !zk
                    }), sk && (0, Uk.jsx)(qY._, {
                      className: "ReplayViewerActionButton",
                      onClick: cR,
                      disabled: !zk,
                      children: (0, Uk.jsx)("span", {
                        children: " Clear range "
                      })
                    })]
                  }), (0, Uk.jsxs)("div", {
                    className: "ReplayViewerControlBox",
                    children: [(0, Uk.jsx)("span", {
                      className: "ReplayViewerControlBoxLabel",
                      children: "Speed"
                    }), (0, Uk.jsxs)("div", {
                      className: "ReplayViewerControlBoxBody",
                      children: [(0, Uk.jsx)(qY.d, {
                        className: "ReplayViewerMediaButton Compact",
                        onClick: () => {
                          LR("replaySpeedDown")
                        },
                        disabled: !zk || (0, PC.e)(Xk),
                        children: (0, Uk.jsx)("span", {
                          children: " \u2212 "
                        })
                      }), (0, Uk.jsxs)("span", {
                        className: "ReplayViewerControlBoxValue",
                        children: [Xk, "\xd7"]
                      }), (0, Uk.jsx)(qY.d, {
                        className: "ReplayViewerMediaButton Compact",
                        onClick: () => {
                          LR("replaySpeedUp")
                        },
                        disabled: !zk || (0, PC.b)(Xk),
                        children: (0, Uk.jsx)("span", {
                          children: " + "
                        })
                      })]
                    })]
                  }), (0, Uk.jsxs)("div", {
                    className: "ReplayViewerControlBox",
                    children: [(0, Uk.jsx)("span", {
                      className: "ReplayViewerControlBoxLabel",
                      children: "Timeline Zoom"
                    }), (0, Uk.jsxs)("div", {
                      className: "ReplayViewerControlBoxBody",
                      children: [(0, Uk.jsxs)(qY.d, {
                        className: "ReplayViewerMediaButton Compact",
                        onClick: () => {
                          bR("replayTimelineZoomOut")
                        },
                        disabled: !zk || Bk <= oL[0],
                        children: [(0, Uk.jsx)("span", {
                          children: " \u2212 "
                        }), (0, Uk.jsx)(BC.e, {
                          noaAction: "replayTimelineZoomOut",
                          padHidesKey: !0
                        })]
                      }), (0, Uk.jsx)("span", {
                        className: "ReplayViewerControlBoxValue",
                        children: NL(Bk)
                      }), (0, Uk.jsxs)(qY.d, {
                        className: "ReplayViewerMediaButton Compact",
                        onClick: () => {
                          bR("replayTimelineZoomIn")
                        },
                        disabled: !zk || Bk >= oL[oL.length - 1],
                        children: [(0, Uk.jsx)("span", {
                          children: " + "
                        }), (0, Uk.jsx)(BC.e, {
                          noaAction: "replayTimelineZoomIn",
                          padHidesKey: !0
                        })]
                      })]
                    })]
                  })]
                })]
              }), (0, Uk.jsx)("div", {
                className: "ReplayViewerEmptyState",
                children: !zk && "Load a recording to begin playback"
              })]
            })]
          })]
        })
      }));
    var HD = jk(1802);

    function ZD() {
      const [, kk] = (0, Yk.useState)(0);
      return (0, ck.e)("replayViewer|uiVisibilityChanged", (() => {
          kk((kk => kk + 1))
        })), (0, ck.e)("replayViewer|replayLoaded", (() => {
          kk((kk => kk + 1))
        })),
        function() {
          if (!(0, HD.i)()) return {};
          const kk = {
              [GD.c]: "true"
            },
            Rk = (0, LD.b)();
          for (const {
              group: jk,
              dataAttr: rk
            }
            of GD.e) rk && !Rk[jk] && (kk[rk] = "true");
          return kk
        }()
    }
    var oD = jk(39072),
      tD = jk(12613);
    const XD = new Set(Object.values(hk.v));

    function xD(kk) {
      Gk.gameBridge.send("pressCustomButton", {
        id: kk,
        down: !0
      }), Gk.gameBridge.send("pressCustomButton", {
        id: kk,
        down: !1
      })
    }
    var JD = jk(12604);
    const ND = (0, Yk.memo)((function() {
      var kk, Rk, jk;
      const rk = (0, lk.i)("customButtons");
      (0, Yk.useEffect)((() => rk ? (Gk.gameBridge.send("bindCustomButtonKeys", rk.filter(tD.f).map((kk => {
        let {
          id: Rk,
          keycode: jk
        } = kk;
        return {
          id: Rk,
          keycode: jk
        }
      }))), () => {
        Gk.gameBridge.send("bindCustomButtonKeys", [])
      }) : () => {}), [rk]);
      const Qk = (0, Pk.f)(),
        wk = null !== (kk = null === rk || void 0 === rk ? void 0 : rk.filter((kk => {
          return (0, tD.f)(kk) && !(Qk && (Rk = kk.id, XD.has(Rk)));
          var Rk
        }))) && void 0 !== kk ? kk : [],
        Tk = (0, JD.h)(),
        ck = null !== (Rk = null === (jk = (0, Aj.e)()) || void 0 === jk ? void 0 : jk.hideButtonHints) && void 0 !== Rk && Rk,
        yk = "customButton" !== (null === Tk || void 0 === Tk ? void 0 : Tk.kind) || ck ? null : Tk.id,
        Ak = wk.length > 0,
        Ck = (0, Yk.useRef)(null);
      return (0, Yk.useLayoutEffect)((() => {
        if (!Ak) return () => {};
        const kk = Ck.current,
          Rk = kk.closest(".InGameUi"),
          jk = () => {
            Rk.style.setProperty("--custom-buttons-top", `${kk.offsetTop}px`)
          };
        jk();
        const rk = new ResizeObserver(jk);
        return rk.observe(kk), rk.observe(kk.parentElement), () => {
          rk.disconnect(), Rk.style.removeProperty("--custom-buttons-top")
        }
      }), [Ak]), (0, Uk.jsx)("div", {
        ref: Ck,
        className: "" + ((0, wj.isMobile)() ? "CustomIconsMobile" : "CustomIcons"),
        children: wk.map((kk => {
          var Rk, jk;
          return (0, Uk.jsx)(vD, {
            button: kk,
            padGlyph: kk.id === yk && null !== (Rk = null === (jk = (0, hR.c)()) || void 0 === jk ? void 0 : jk.getBoundButton("actionButton")) && void 0 !== Rk ? Rk : null
          }, kk.id)
        }))
      })
    }));

    function vD(kk) {
      let {
        button: Rk,
        padGlyph: jk
      } = kk;
      const rk = (0, Yk.useRef)(null),
        Qk = () => {
          null !== rk.current && (rk.current = null, Gk.gameBridge.send("pressCustomButton", {
            id: Rk.id,
            down: !1
          }))
        };
      (0, Yk.useEffect)((() => Qk), []);
      const wk = (0, dr.b)(Qk, {
          pressesOnPointerDown: !0
        }),
        Tk = kk => {
          rk.current === kk.pointerId && Qk()
        };
      return (0, Uk.jsxs)("div", {
        className: "CustomIcon",
        ...wk,
        onLostPointerCapture: Tk,
        children: [(0, Uk.jsx)(sk.c, {
          icon: Rk.icon,
          keyboardHint: (0, tD.e)(Rk.keycode),
          padGlyph: jk,
          onPointerDown: kk => {
            try {
              kk.currentTarget.setPointerCapture(kk.pointerId)
            } catch {
              return
            }
            null === rk.current && Gk.gameBridge.send("pressCustomButton", {
              id: Rk.id,
              down: !0
            }), rk.current = kk.pointerId
          },
          onPointerUp: Tk,
          onPointerCancel: Tk,
          showTouchTutorialPubSubId: !1,
          showRedDotPubSubId: !1
        }), Rk.description && (0, Uk.jsx)("div", {
          className: "CustomIconDescription SmallTextBold",
          children: Rk.description
        })]
      })
    }
    const fD = {
        [hk.v.previous]: "sessionBasedGame:spectatorPreviousPlayer",
        [hk.v.next]: "sessionBasedGame:spectatorNextPlayer",
        [hk.v.swapView]: "sessionBasedGame:spectatorSwapView",
        [hk.v.flyFree]: "sessionBasedGame:spectatorFreecam",
        [hk.v.watch]: "sessionBasedGame:spectatorWatchPlayers",
        [hk.v.playAgain]: "sessionBasedGame:spectatorPlayAgain"
      },
      iD = new Set([hk.v.previous, hk.v.next, hk.v.swapView]);

    function VD(kk, Rk) {
      return [...document.querySelectorAll(kk)].flatMap((kk => {
        const jk = kk.getBoundingClientRect();
        return jk.width > 0 && Rk(jk) && "hidden" !== getComputedStyle(kk).visibility ? [jk] : []
      }))
    }

    function sD(kk) {
      return null === kk.watching ? "flying" : kk.close ? "close" : "chase"
    }
    const uD = (0, Yk.memo)((function() {
        const kk = (0, lk.i)("_spectatorHud"),
          {
            t: Rk
          } = (0, qk.D)();
        return kk ? (0, Uk.jsx)("div", {
          className: "SpectatorBannerLayer",
          "data-spectator-view": sD(kk),
          children: (0, Uk.jsx)("div", {
            className: "SpectatorRibbon",
            children: (0, Uk.jsxs)("div", {
              className: "SpectatorRibbonTitle FullyFancyText",
              children: [(0, Uk.jsx)(Nk.e, {
                name: "eye"
              }), Rk("sessionBasedGame:spectatingTitle")]
            })
          })
        }) : null
      })),
      PD = (0, Yk.memo)((function() {
        const kk = (0, lk.i)("_spectatorHud"),
          Rk = (0, lk.i)("customButtons"),
          {
            t: jk
          } = (0, qk.D)();
        if (!kk) return null;
        const rk = (null !== Rk && void 0 !== Rk ? Rk : []).filter((kk => void 0 !== fD[kk.id]));
        return 0 === rk.length ? null : (0, Uk.jsx)(mD, {
          children: rk.map((kk => (0, Uk.jsx)(hD, {
            button: kk,
            label: jk(fD[kk.id])
          }, kk.id)))
        })
      }));

    function mD(kk) {
      let {
        children: Rk
      } = kk;
      const jk = (0, Yk.useRef)(null),
        {
          isTouchScreen: rk
        } = (0, dk.p)(["isTouchScreen"]),
        Qk = (0, Yk.useRef)(null);
      return (0, ck.e)(DR.c, (() => {
        var kk;
        null === (kk = Qk.current) || void 0 === kk || kk.call(Qk)
      })), (0, Yk.useLayoutEffect)((() => {
        const kk = jk.current;
        if (!rk || !kk) return;
        const Rk = () => {
          kk.style.removeProperty("translate");
          const Rk = kk.getBoundingClientRect(),
            jk = VD(".JoystickBase, .TouchSprintHit", (kk => kk.left < Rk.right && kk.right > Rk.left && kk.bottom > Rk.top)).map((kk => kk.top)),
            rk = (0, DR.m)(Rk.left, Rk.right, -1 / 0);
          null !== rk && jk.push(rk);
          let Yk = 0 === jk.length ? 0 : Rk.bottom + 6 - Math.min(...jk);
          for (let kk = 0; Yk > 0 && kk < 3; kk++) {
            const kk = Rk.top - Yk,
              jk = Rk.bottom - Yk,
              rk = VD(".Joystick.Resting .JoystickBase, .TouchSprintHit", (rk => rk.left < Rk.right && rk.right > Rk.left && rk.top < jk + 6 && rk.bottom > kk)).map((kk => kk.top));
            if (0 === rk.length) break;
            Yk = Rk.bottom + 6 - Math.min(...rk)
          }
          Yk > 0 && kk.style.setProperty("translate", `0 ${-Math.ceil(Yk)}px`)
        };
        Qk.current = Rk, Rk();
        const Yk = new ResizeObserver(Rk);
        return Yk.observe(kk), Yk.observe(kk.parentElement), window.addEventListener("resize", Rk), () => {
          Qk.current = null, Yk.disconnect(), window.removeEventListener("resize", Rk), kk.style.removeProperty("translate")
        }
      }), [rk]), (0, Uk.jsx)("div", {
        ref: jk,
        className: "SpectatorControlsBar",
        children: Rk
      })
    }

    function hD(kk) {
      let {
        button: Rk,
        label: jk
      } = kk;
      const rk = Rk.id === hk.v.playAgain,
        Yk = iD.has(Rk.id),
        Qk = rk ? qY.j : qY.d,
        Tk = (0, tD.e)(Rk.keycode);
      return (0, Uk.jsx)(Qk, {
        className: wk()("SpectatorButton", {
          SpectatorIconButton: Yk,
          SpectatorPlayAgain: rk
        }),
        onClick: () => {
          xD(Rk.id)
        },
        touchPressOn: "pointerup",
        padIgnore: !0,
        ariaLabel: Yk ? jk : void 0,
        title: Yk ? void 0 === Tk ? jk : `${jk} (${Tk})` : void 0,
        children: (0, Uk.jsxs)("div", {
          className: "SpectatorButtonInner",
          children: [(0, Uk.jsx)(Nk.e, {
            name: Rk.icon
          }), !Yk && (0, Uk.jsxs)(Uk.Fragment, {
            children: [(0, Uk.jsx)("span", {
              className: "SpectatorButtonLabel",
              children: jk
            }), (0, Uk.jsx)(BC.e, {
              className: "SpectatorButtonKey",
              keyCode: Rk.keycode,
              padHidesKey: !0
            })]
          })]
        })
      })
    }
    var gD = jk(42573),
      eD = jk(1175);

    function WD(kk) {
      const Rk = dk.c.get("clientEscMenuOptions");
      return "mouse" === kk ? Rk.mouseSensitivity : (0, eD.t)(Rk)
    }
    const OD = (0, Yk.memo)((function() {
      const kk = (0, lk.i)("_spectatorHud");
      return kk && null !== kk.watching ? (0, Uk.jsx)(MD, {}) : null
    }));

    function MD() {
      const kk = (0, Yk.useRef)(null);
      return (0, Yk.useEffect)((() => {
        const Rk = kk.current,
          jk = (0, Gj.n)(Rk);
        let rk = null;
        const Yk = kk => {
            if (null !== rk && rk.pointerId !== kk.pointerId) return;
            const jk = 0 === kk.button || 2 === kk.button && "mouse" === kk.pointerType;
            if (rk = jk ? {
                pointerId: kk.pointerId,
                button: kk.button,
                x: kk.clientX,
                y: kk.clientY,
                dragging: !1,
                lastX: kk.clientX,
                lastY: kk.clientY,
                sensitivity: WD(kk.pointerType)
              } : null, null !== rk) try {
              Rk.setPointerCapture(kk.pointerId)
            } catch {}
          },
          Qk = (kk, Rk) => {
            if (kk.dragging)(0, gD.c)(Rk.clientX - kk.lastX, Rk.clientY - kk.lastY, kk.sensitivity);
            else {
              if (Math.hypot(Rk.clientX - kk.x, Rk.clientY - kk.y) <= 12) return;
              kk.dragging = !0
            }
            kk.lastX = Rk.clientX, kk.lastY = Rk.clientY
          },
          wk = kk => {
            var Rk;
            (null === (Rk = rk) || void 0 === Rk ? void 0 : Rk.pointerId) === kk.pointerId && Qk(rk, kk)
          },
          Tk = kk => {
            var Rk;
            if ((null === (Rk = rk) || void 0 === Rk ? void 0 : Rk.pointerId) !== kk.pointerId) return;
            const jk = rk;
            rk = null, jk.dragging ? Qk(jk, kk) : jk.button === kk.button && Math.hypot(kk.clientX - jk.x, kk.clientY - jk.y) <= 12 && xD(2 === jk.button ? hk.v.previous : hk.v.view)
          },
          ck = kk => {
            var Rk;
            (null === (Rk = rk) || void 0 === Rk ? void 0 : Rk.pointerId) === kk.pointerId && (rk = null)
          };
        return Rk.addEventListener("pointerdown", Yk), Rk.addEventListener("pointermove", wk), Rk.addEventListener("pointerup", Tk), Rk.addEventListener("pointercancel", ck), Rk.addEventListener("lostpointercapture", ck), () => {
          jk(), Rk.removeEventListener("pointerdown", Yk), Rk.removeEventListener("pointermove", wk), Rk.removeEventListener("pointerup", Tk), Rk.removeEventListener("pointercancel", ck), Rk.removeEventListener("lostpointercapture", ck), (0, gD.g)()
        }
      }), []), (0, Uk.jsx)("div", {
        ref: kk,
        className: "SpectatorViewCatcher"
      })
    }
    var kb = jk(4298);
    const Rb = function(kk) {
        const Rk = new URLSearchParams(kk).get("prepaint");
        return "zero" === Rk || "near" === Rk || "off" === Rk ? Rk : null
      }("undefined" === typeof window ? "" : window.location.search),
      jb = (rb = Rb, Yb = Mw.c.prepaint_near_v1, "off" === rb ? null : null !== rb && void 0 !== rb ? rb : "near" === Yb ? "near" : null);
    var rb, Yb;

    function Qb(kk) {
      null !== Rb && "off" !== Rb && console.log(`[prepaint] ${kk} at ${Math.round(performance.now())} ms`)
    }
    var wb = jk(42577),
      Tb = jk(12708);

    function cb(kk) {
      return function(kk) {
        if ("undefined" !== typeof document && "hidden" === document.visibilityState) return kk("hidden"), () => {};
        let Rk, jk = !1;
        const rk = rk => {
            jk || (jk = !0, cancelAnimationFrame(Yk), clearTimeout(Rk), clearTimeout(Qk), kk(rk))
          },
          Yk = requestAnimationFrame((() => {
            Rk = setTimeout((() => {
              rk("frame")
            }), 0)
          })),
          Qk = setTimeout((() => {
            rk("backstop")
          }), 1e3);
        return () => {
          jk = !0, cancelAnimationFrame(Yk), clearTimeout(Rk), clearTimeout(Qk)
        }
      }((Rk => {
        Qb(`starting what waited for the show (${Rk})`), (0, Ow.unstable_batchedUpdates)(kk)
      }))
    }
    const yb = {
      zero: "PrePaintZero",
      near: "PrePaintNear"
    };
    const Ub = (0, jk(4494).b)() ? (0, Yk.lazy)((() => Promise.all([jk.e(275), jk.e(320), jk.e(273), jk.e(306)]).then((() => jk(55270))))) : null,
      Ab = (0, Yk.memo)((function(kk) {
        let {
          shown: Rk
        } = kk;
        const jk = function(kk) {
            const [Rk] = (0, Yk.useState)((() => new Dk.f(kk, null === jb || kk ? null : cb)));
            return (0, Yk.useEffect)((() => () => {
              Rk.dispose()
            }), [Rk]), Rk
          }(Rk),
          [Qk] = (0, Yk.useState)((() => Rk ? null : new wb.h(void 0, void 0, (kk => {
            rk.e.noteWorkDuringAdmissionWait(kk)
          }))));
        return (0, Yk.useEffect)((() => null === Qk ? void 0 : (0, wb.r)(Qk)), [Qk]), (0, Yk.useLayoutEffect)((() => {
          Rk && (null === Qk || void 0 === Qk || Qk.show(), jk.show())
        }), [Rk, jk, Qk]), (0, Uk.jsx)(Dk.c.Provider, {
          value: jk,
          children: (0, Uk.jsx)(wb.d.Provider, {
            value: Qk,
            children: (0, Uk.jsx)(Cb, {})
          })
        })
      })),
      Cb = (0, Yk.memo)((function() {
        const {
          isUiHidden: kk,
          isUiHiddenByCamera: Rk,
          isUiHiddenByPostMatch: jk,
          isChatFoldedByPostMatch: rk,
          worldPanelHud: Qk,
          isTouchScreen: Tk
        } = (0, dk.p)(["isUiHidden", "isUiHiddenByCamera", "isUiHiddenByPostMatch", "isChatFoldedByPostMatch", "worldPanelHud", "isTouchScreen"]), ck = (0, uA.d)(), yk = ZD(), Ak = (0, Dk.i)(), Ck = (0, Yk.useRef)(null), Ek = (0, lk.i)("showKillfeed");
        return function() {
            const kk = (0, Dk.i)();
            (0, Yk.useEffect)((() => kk.whenShown(bk)), [kk])
          }(),
          function() {
            const kk = (0, lk.i)("inventoryColourOverride");
            (0, Yk.useEffect)((() => {
              if (!kk) return;
              const {
                panel: Rk,
                slot: jk,
                slotSelected: rk,
                slotUnavailable: Yk
              } = eR(kk), Qk = document.documentElement.style;
              return Qk.setProperty("--InventoryPanelColour", Rk), Qk.setProperty("--InventorySlotColour", jk), Qk.setProperty("--InventorySlotSelectedColour", rk), Qk.setProperty("--InventorySlotUnavailableColour", Yk), () => {
                Qk.removeProperty("--InventoryPanelColour"), Qk.removeProperty("--InventorySlotColour"), Qk.removeProperty("--InventorySlotSelectedColour"), Qk.removeProperty("--InventorySlotUnavailableColour")
              }
            }), [kk])
          }(), jj(), (0, Yk.useLayoutEffect)((() => Ak.atShow((() => {
            var kk;
            null === (kk = Ck.current) || void 0 === kk || kk.classList.remove("PreMounted")
          }))), [Ak]),
          function(kk, Rk) {
            const jk = (0, Yk.useContext)(wb.d);
            (0, Yk.useEffect)((() => {
              const rk = jb;
              if (null === rk || null === jk || Rk.shown) return;
              let Yk = !1,
                Qk = null;
              const wk = () => {
                  var Rk, jk, Yk;
                  null === (Rk = Qk) || void 0 === Rk || Rk(), Qk = null, null === (jk = kk.current) || void 0 === jk || jk.classList.remove(yb[rk]), null === (Yk = kk.current) || void 0 === Yk || Yk.removeAttribute("inert")
                },
                Tk = jk.whenAllMounted((() => {
                  const Rk = kk.current;
                  null === Rk || dk.c.get("isAppSkipped") ? Qb(null === Rk ? "not drawn: no root" : "not drawn: a full-screen prompt skips the app's paint") : (Yk = !0, Rk.setAttribute("inert", ""), Rk.classList.add(yb[rk]), Qb(`drawing ${rk}`), Qk = (0, Tb.f)((() => {
                    Qk = null, wk(), Qb("drawn")
                  })))
                })),
                ck = Rk.atShow((() => {
                  null !== Qk ? (wk(), Qb("cut short as the UI showed")) : Yk || Qb("not drawn before the UI showed")
                }));
              return () => {
                Tk(), ck(), wk()
              }
            }), [kk, Rk, jk])
          }(Ck, Ak), (0, Uk.jsxs)(Uk.Fragment, {
            children: [(0, Uk.jsxs)("div", {
              ref: Ck,
              className: wk()("InGameUi", {
                PreMounted: !Ak.shown,
                Hidden: kk,
                HiddenByCamera: Rk,
                HiddenByPostMatch: jk,
                ChatFoldedByPostMatch: rk,
                HiddenByWorldPanel: null !== Qk,
                WorldPanelTouchControl: "touchControls" === Qk
              }),
              ...yk,
              children: [(0, Uk.jsxs)(wb.j, {
                children: [(0, Uk.jsx)(OD, {}), (0, Uk.jsx)(nQ.e, {}), (0, Uk.jsx)(FQ, {})]
              }), (0, Uk.jsx)(Dk.g, {
                children: (0, Uk.jsx)(ZQ, {})
              }), (0, Uk.jsxs)(wb.j, {
                children: [(0, Uk.jsx)(CC, {}), (0, Uk.jsx)(dC, {}), Tk && (0, Uk.jsx)(SC, {})]
              }), (0, Uk.jsxs)(wb.j, {
                children: [(0, Uk.jsx)(CY, {}), (0, Uk.jsx)(kw, {}), (0, Uk.jsx)(Iw, {}), (0, Uk.jsx)(Sw, {}), (0, Uk.jsx)(aw, {})]
              }), (0, Uk.jsx)(Dk.g, {
                children: (0, Uk.jsx)(jQ, {
                  children: (0, Uk.jsx)(RQ, {})
                })
              }), (0, Uk.jsx)(Dk.g, {
                children: (0, Uk.jsx)(DQ, {})
              }), (0, Uk.jsxs)(wb.j, {
                children: [(0, Uk.jsx)(DC.b, {}), (0, Uk.jsx)(zD, {})]
              }), null, (0, Uk.jsxs)(wb.j, {
                children: [(0, Uk.jsx)(tC.e, {}), (0, Uk.jsx)(XC.e, {})]
              }), (0, Uk.jsx)(wb.j, {
                children: (0, Uk.jsx)(GY.m, {})
              }), (0, Uk.jsx)(wb.j, {
                children: (0, Uk.jsx)(Ib, {
                  showChat: ck
                })
              }), (0, Uk.jsxs)(wb.j, {
                children: [(0, Uk.jsx)(JC, {}), (0, Uk.jsx)(LC, {}), (0, Uk.jsx)(uD, {}), (0, Uk.jsx)(GY.l, {})]
              }), (0, Uk.jsxs)("div", {
                className: wk()("RightElements", {
                  RightElementsTouchscreen: Tk
                }),
                "data-camera-keeper-host": "",
                children: [(0, Uk.jsxs)("div", {
                  className: vQ.n,
                  "data-holds-camera-keeper": "",
                  children: [(0, Uk.jsxs)("div", {
                    className: "TopRightElementsLeft",
                    "data-holds-camera-keeper": "",
                    children: [(0, Uk.jsx)(wb.j, {
                      children: (0, Uk.jsx)(wC.b, {})
                    }), (0, Uk.jsx)(wb.j, {
                      children: (0, Uk.jsx)(vk, {})
                    }), (0, Uk.jsxs)("div", {
                      className: vQ.q,
                      "data-holds-camera-keeper": "",
                      children: [(0, Uk.jsx)(wb.j, {
                        children: (0, Uk.jsx)(vw.e, {})
                      }), wj.featureFlags.useSocialFeatures && (0, Uk.jsx)(Dk.g, {
                        children: (0, Uk.jsx)(fw.c, {
                          placement: "inGame"
                        })
                      })]
                    }), wj.featureFlags.useSocialFeatures && (0, Uk.jsx)(Dk.g, {
                      children: (0, Uk.jsx)(Ww, {})
                    }), wj.featureFlags.useSocialFeatures && (0, Uk.jsx)(Dk.g, {
                      children: (0, Uk.jsx)(cT, {})
                    }), Ek && (0, Uk.jsx)(Dk.g, {
                      children: (0, Uk.jsx)(hQ, {})
                    }), (0, Uk.jsx)(wb.j, {
                      children: (0, Uk.jsx)(oD.c, {})
                    })]
                  }), wj.featureFlags.useSocialFeatures && (0, Uk.jsx)("div", {
                    className: "TopRightElementsRight",
                    children: (0, Uk.jsx)(wb.j, {
                      children: (0, Uk.jsx)(UC.d, {})
                    })
                  })]
                }), (0, Uk.jsxs)(wb.j, {
                  children: [(0, Uk.jsx)(GY.e, {
                    placement: "topRight"
                  }), (0, Uk.jsx)(db, {})]
                })]
              }), Ub && (0, Uk.jsx)(Yk.Suspense, {
                fallback: null,
                children: (0, Uk.jsx)(Ub, {})
              }), (0, Uk.jsx)("div", {
                className: "LeftCentre",
                children: (0, Uk.jsx)(wb.j, {
                  children: (0, Uk.jsx)(ND, {})
                })
              }), (0, Uk.jsxs)("div", {
                className: "BottomCentre",
                "data-holds-camera-keeper": Tk ? "" : void 0,
                children: [(0, Uk.jsxs)(Dk.g, {
                  children: [(0, Uk.jsx)(Ik.h, {}), (0, Uk.jsx)(tk, {})]
                }), (0, Uk.jsx)(wb.j, {
                  children: (0, Uk.jsx)(Gb, {})
                }), (0, Uk.jsxs)("div", {
                  className: "BottomElements",
                  "data-holds-camera-keeper": Tk ? "" : void 0,
                  children: [(0, Uk.jsx)("div", {
                    className: wk()("BottomLeftElements", {
                      Touch: Tk
                    }),
                    children: (0, Uk.jsxs)(wb.j, {
                      children: [(0, Uk.jsx)(ET, {}), !Tk && (0, Uk.jsx)(kb.d, {})]
                    })
                  }), (0, Uk.jsx)(wb.j, {
                    children: (0, Uk.jsx)(Bb, {
                      isTouchScreen: Tk
                    })
                  }), (0, Uk.jsx)(wb.j, {
                    children: (0, Uk.jsx)(zw, {
                      isTouchScreen: Tk
                    })
                  })]
                })]
              }), (0, Uk.jsx)("div", {
                className: "MiddleLeft"
              }), Tk && (0, Uk.jsx)(wb.j, {
                children: (0, Uk.jsx)(fr, {})
              }), (0, Uk.jsx)("div", {
                className: "CameraFadeHost",
                ref: Gj.j
              })]
            }), (0, Uk.jsx)(Dk.g, {
              children: (0, Uk.jsx)(VC.e, {})
            }), (0, Uk.jsx)(Dk.g, {
              children: (0, Uk.jsx)(ZC, {})
            }), (0, Uk.jsx)(wb.j, {
              first: !0,
              children: (0, Uk.jsx)(sA, {})
            }), (0, Uk.jsx)(wb.j, {
              first: !0,
              children: (0, Uk.jsx)(sC.g, {})
            }), (0, Uk.jsx)(Dk.g, {
              children: (0, Uk.jsx)(Eb, {})
            })]
          })
      }));

    function Eb() {
      return (0, Yk.useEffect)((() => {
        const kk = setTimeout((() => {
          (0, Ek.i)()
        }), 0);
        return () => {
          clearTimeout(kk), Ek.l.pD(!1)
        }
      }), []), null
    }
    const Gb = (0, Yk.memo)((function() {
        const kk = (0, ck.h)("aimingOverlay", "none");
        (0, pk.c)();
        const Rk = (0, lk.l)("middleTextUpper"),
          jk = (0, lk.l)("middleTextLower"),
          rk = "sniper" === kk;
        return (0, Uk.jsxs)("div", {
          className: "MiddleTextBottom",
          style: rk ? {
            visibility: "hidden"
          } : {},
          children: [(0, Uk.jsx)(bb, {
            text: Rk,
            className: "MiddleText MiddleTextUpper SmallTextBold",
            maxHeightFraction: Lb,
            shown: !rk
          }), (0, Uk.jsx)(bb, {
            text: jk,
            className: "MiddleText",
            maxHeightFraction: Db,
            shown: !rk
          })]
        })
      })),
      Lb = .3,
      Db = .2;

    function bb(kk) {
      let {
        text: Rk,
        className: jk,
        maxHeightFraction: rk,
        shown: Qk
      } = kk;
      const wk = (0, Yk.useRef)(null),
        Tk = (0, Yk.useRef)(null);
      return function(kk, Rk, jk, rk) {
        (0, Yk.useLayoutEffect)((() => {
          const rk = kk.current,
            Yk = Rk.current;
          if (!rk || !Yk) return;
          let Qk = -1,
            wk = -1;
          const Tk = kk => (Yk.style.setProperty("zoom", String(kk)), rk.getBoundingClientRect().height),
            ck = () => {
              const kk = document.documentElement.clientHeight * jk;
              let Rk = 1;
              if (Tk(1) > kk) {
                let jk = .5,
                  rk = 1;
                for (let Rk = 0; Rk < 6; Rk++) {
                  const Rk = (jk + rk) / 2;
                  Tk(Rk) <= kk ? jk = Rk : rk = Rk
                }
                Rk = jk
              }
              wk = Tk(Rk), Qk = rk.getBoundingClientRect().width
            };
          ck();
          let yk = 0;
          const Uk = () => {
              cancelAnimationFrame(yk), yk = requestAnimationFrame(ck)
            },
            Ak = new ResizeObserver((() => {
              const {
                width: kk,
                height: Rk
              } = rk.getBoundingClientRect();
              kk === Qk && Rk === wk || Uk()
            }));
          return Ak.observe(rk), window.addEventListener("resize", Uk), () => {
            Ak.disconnect(), window.removeEventListener("resize", Uk), cancelAnimationFrame(yk), Yk.style.removeProperty("zoom")
          }
        }), [kk, Rk, jk, rk])
      }(wk, Tk, rk, Rk.content), (0, YY.e)(Qk && Rk.hasText, Tk, Rk.content), (0, Uk.jsx)("div", {
        ref: wk,
        className: "MiddleTextFit",
        children: (0, Uk.jsx)(xC, {
          ref: Tk,
          text: Rk,
          className: jk
        })
      })
    }
    const Bb = (0, Yk.memo)((function(kk) {
        let {
          isTouchScreen: Rk
        } = kk;
        const jk = (0, ck.h)("aimingOverlay", "none");
        (0, pk.c)();
        const rk = (0, lk.i)("useInventory"),
          Yk = Rk ? 1 : mR.e.scale();
        return (0, Uk.jsxs)("div", {
          className: "BottomMiddleElements",
          style: {
            visibility: "sniper" === jk ? "hidden" : void 0,
            zoom: 1 === Yk ? void 0 : Yk
          },
          children: [(0, Uk.jsx)(Ak, {}), (0, Uk.jsx)(GY.e, {}), (0, Uk.jsx)(PD, {}), (0, Uk.jsx)(LY, {}), (0, Uk.jsx)(Dk.g, {
            children: (0, Uk.jsx)(cC, {})
          }), (0, Uk.jsxs)("div", {
            className: "HotBarRow",
            children: [rk ? (0, Uk.jsx)(fR, {}) : (0, Uk.jsx)(VR, {}), (0, Uk.jsx)(gR, {})]
          })]
        })
      })),
      Ib = (0, Yk.memo)((function(kk) {
        let {
          showChat: Rk
        } = kk;
        const {
          t: jk
        } = (0, qk.D)(), {
          clientEscMenuOptions: rk,
          sessionReplayRecording: Qk,
          isTouchScreen: Tk
        } = (0, dk.p)(["clientEscMenuOptions", "sessionReplayRecording", "isTouchScreen"]);
        (0, pk.c)();
        const {
          userContext: ck,
          isUserContextUpdating: yk
        } = (0, Bk.d)(), Ak = (0, lk.i)("hideCoordinates"), {
          lobbyName: Ek,
          shownLobbyName: Gk
        } = (0, ek.i)("connectedGame"), Lk = (0, Ck.c)(), [Dk, bk] = (0, Yk.useState)(null);
        (0, Yk.useEffect)((() => {
          yk || iw.d.getFavouriteLobbies(ck).then((kk => {
            console.log("Got favourite lobbies", kk), bk(kk)
          }))
        }), [yk, ck]);
        const Ik = (0, Yk.useRef)(null);
        return (0, Yk.useLayoutEffect)((() => {
          const kk = Ik.current,
            Rk = document.documentElement,
            jk = new ResizeObserver((() => {
              Rk.style.setProperty("--InGameHeaderRowsHeight", `${kk.offsetHeight}px`)
            }));
          return jk.observe(kk), () => {
            jk.disconnect(), Rk.style.removeProperty("--InGameHeaderRowsHeight")
          }
        }), []), Nw(Ik), (0, Uk.jsxs)(Uk.Fragment, {
          children: [(0, Uk.jsxs)("div", {
            className: wk()(vQ.l, {
              Touchscreen: Tk
            }),
            ref: Ik,
            children: [(0, Uk.jsxs)("div", {
              className: "InGameHeader",
              children: [(0, Uk.jsxs)("div", {
                className: "InGameHeaderLogo",
                onMouseDown: kk => {
                  kk.stopPropagation(), kk.preventDefault()
                },
                onClick: () => {
                  CR.g.toggleFromKey(ER.v)
                },
                children: [(0, Uk.jsx)(nT.c, {
                  showFace: !0,
                  loading: !1
                }), "bloxd.io"]
              }), (0, Uk.jsx)("div", {
                className: "InGameHeaderSpacer"
              }), (0, Uk.jsxs)("div", {
                className: "InGameHeaderGameName",
                children: [null === Lk && (0, Uk.jsx)(nT.c, {}), Lk]
              }), (0, Uk.jsx)("div", {
                className: "InGameHeaderSpacer"
              }), (0, Uk.jsx)("div", {
                className: "InGameHeaderLobbyName",
                children: Gk
              }), (0, OT.y)(Ek) && (0, Uk.jsx)(Jk.c, {
                tooltipInner: (0, Uk.jsx)("div", {
                  children: jk(null !== Dk && Dk.includes(Ek) ? "customLobby:removeFromFavourites" : "customLobby:addToFavourites")
                }),
                children: (0, Uk.jsx)("div", {
                  children: (0, Uk.jsx)(qY.x, {
                    isLiked: null !== Dk && Dk.includes(Ek),
                    onClick: () => {
                      try {
                        if (!Dk) return;
                        Dk.includes(Ek) ? (iw.d.unfavouriteLobby(ck, Ek).catch((kk => {
                          console.error("Failed to favourite lobby", kk)
                        })), bk(Dk.filter((kk => kk !== Ek)))) : (iw.d.favouriteLobby(ck, Ek).catch((kk => {
                          console.error("Failed to favourite lobby", kk)
                        })), bk([...Dk, Ek]))
                      } catch (kk) {
                        console.error("Failed to like lobby", kk)
                      }
                    },
                    isLoading: null === Dk
                  })
                })
              }), (0, Uk.jsx)(iC, {})]
            }), (0, Uk.jsx)(RC, {
              show: rk.showFPS,
              asText: Qk
            }), !Ak && rk.showCoordinates && (0, Uk.jsx)(YC, {}), !Ak && rk.showChunkCoordinates && (0, Uk.jsx)(QC, {}), (0, Uk.jsx)(NC, {})]
          }), (0, Uk.jsx)("div", {
            className: "TopLeftElements",
            "data-holds-camera-keeper": "",
            children: (0, Uk.jsx)("div", {
              className: "InGameHeaderAndChat",
              "data-holds-camera-keeper": "",
              children: Rk && (0, Uk.jsx)(oj, {})
            })
          })]
        })
      })),
      db = (0, Yk.memo)((function() {
        var kk, Rk;
        (0, pk.c)();
        const jk = (0, lk.l)("RightInfoText"),
          rk = null !== (kk = null === (Rk = (0, lk.i)("survivalOnboarding")) || void 0 === Rk ? void 0 : Rk.goals) && void 0 !== kk ? kk : null,
          [Qk, Tk] = (0, Yk.useState)(null);
        (0, DR.p)(Qk, ".RightElements");
        const ck = (0, Yk.useRef)(null),
          Ak = (0, yQ.g)(ck, "y", String(jk.hasText)),
          {
            isTouchScreen: Ck
          } = (0, dk.p)(["isTouchScreen"]);
        return jk.hasText || rk ? (0, Uk.jsx)("div", {
          className: "RightInfoDivContainer",
          children: (0, Uk.jsxs)("div", {
            ref: Tk,
            className: "RightInfoStack",
            children: [rk && (0, Uk.jsx)(xk, {
              goals: rk
            }), (0, Uk.jsx)(xC, {
              ref: ck,
              text: jk,
              className: wk()("RightInfoDiv", {
                Scrollable: Ck && (Ak.before || Ak.after)
              }),
              children: (0, Uk.jsx)("div", {
                className: "RightInfoDivInner",
                children: (0, Uk.jsx)(yk.e, {
                  text: jk.content
                })
              })
            })]
          })
        }) : null
      }))
  },
  42590: (kk, Rk, jk) => {
    jk.d(Rk, {
      b: () => nk
    });
    var rk = jk(76),
      Yk = jk(94),
      Qk = jk(1383),
      wk = jk.n(Qk),
      Tk = jk(21),
      ck = jk(6164),
      yk = jk(29),
      Uk = jk(1528),
      Ak = jk(41987),
      Ck = jk(12717),
      Ek = jk(1454),
      Gk = jk(4580),
      Lk = jk(12672),
      Dk = jk(12701),
      bk = jk(42549),
      Bk = jk(42097),
      Ik = jk(12708),
      dk = jk(4970),
      lk = jk(1720),
      Sk = jk(817);
    jk(12734);
    var qk = jk(1413);

    function nk() {
      const {
        t: kk
      } = (0, Uk.D)(), {
        userContext: Rk
      } = (0, Ek.d)(), jk = (0, rk.useMemo)((() => (0, Lk.q)((0, Gk.q)(Rk))), [Rk, Rk.getOwnedCosmeticPacks(), Rk.dailyDrop]), Qk = (0, rk.useRef)(jk);
      Qk.current = jk;
      const [wk, nk] = (0, rk.useState)(null), [ak, pk] = (0, rk.useState)(null);
      return (0, rk.useEffect)((() => {
        (0, dk.j)();
        const kk = function() {
          return kk = (0, lk.o)("joinWarm"), Rk = Sk.c.join_wait_prewarm_v1, "on" === kk ? null : "off" === kk ? "joinWarm=off" : "join_waits" === Rk ? null : "control arm";
          var kk, Rk
        }();
        if (null !== kk) return void(0, Ck.A)(kk);
        const Rk = "nearZero" === (0, Dk.e)();
        let jk, rk = !1,
          Yk = !1,
          wk = () => {},
          Uk = null,
          Ek = !1,
          Gk = "pending",
          qk = null;
        const Kk = () => !rk && (0, Ak.g)() && !Tk.c.get("isAppSkipped"),
          ak = () => {
            const kk = (0, Lk.i)(Qk.current),
              Rk = kk.join(" ");
            if (null === qk || qk.urls !== Rk) {
              const jk = {
                urls: Rk,
                decoded: "pending"
              };
              qk = jk, (0, Ik.h)(kk, Ik.d, {
                lowPriority: !0
              }).then((kk => {
                jk.decoded = kk, Hk()
              }))
            }
            return "decoded" === qk.decoded
          },
          zk = () => {
            let kk = !1;
            if (Rk) {
              const Rk = (0, Lk.p)(Qk.current),
                rk = Rk >= 0 && !(0, dk.k)("emote wheel highlight");
              if (!(0, dk.k)("emote wheel closed") || rk && !Ek) return {
                kind: "wheel",
                look: "emote wheel closed",
                highlightSlotIdx: null
              };
              if (rk) {
                var jk;
                if (ak()) return {
                  kind: "wheel",
                  look: "emote wheel highlight",
                  highlightSlotIdx: Rk
                };
                kk = "pending" === (null === (jk = qk) || void 0 === jk ? void 0 : jk.decoded)
              }
            }
            const rk = (0, bk.n)("all");
            if (void 0 !== rk) {
              if ("decoded" === Gk) return {
                kind: "line",
                look: (0, dk.c)(bk.k[rk][0]),
                line: rk
              };
              kk = kk || "pending" === Gk
            }
            return kk ? "wait" : null
          },
          Fk = (kk, Rk) => {
            const jk = performance.now(),
              Qk = (0, dk.n)(kk.look),
              Tk = wk => {
                Uk = null, rk || ("line" === kk.kind ? pk(null) : nk({
                  oA: !1,
                  highlightSlotIdx: null
                })), wk && Qk(), (0, Ck.w)(kk.look, wk ? "drawn" : "cut short as the join's waits closed", performance.now() - jk), Rk(), Yk = !1
              };
            Uk = () => {
              wk(), Tk(!1)
            }, "line" === kk.kind ? pk(kk.line) : (Ek = !0, nk({
              oA: !0,
              highlightSlotIdx: kk.highlightSlotIdx
            })), wk = (0, Ik.f)((() => {
              if ("emote wheel highlight" !== kk.look) return Tk(!0), void Hk();
              const Rk = setTimeout((() => {
                Tk(!0), Hk()
              }), Dk.b);
              wk = () => {
                clearTimeout(Rk)
              }
            }))
          };

        function Hk() {
          if (Yk || !Kk()) return;
          const kk = zk();
          if ("wait" !== kk) {
            if (null === kk) return Ek = !1, void nk(null);
            Yk = !0, wk = (0, Ik.t)(Ik.n, (kk => {
              const Rk = Kk() ? zk() : null;
              if ("wait" === Rk || null === Rk) return kk(), Yk = !1, void Hk();
              Fk(Rk, kk)
            }))
          }
        }
        const Zk = () => {
            null !== Uk ? Uk() : (wk(), Yk = !1)
          },
          tk = () => {
            Zk(), Ek = !1, nk(null)
          };
        (0, Ik.h)(Object.values(Bk.b), bk.b, {
          lowPriority: !0
        }).then((kk => {
          Gk = kk, Hk()
        })), ak();
        const Xk = (0, Ak.h)((() => {
            clearTimeout(jk), (0, Ak.g)() ? Hk() : jk = setTimeout((() => {
              (0, Ak.g)() || tk()
            }), 0)
          })),
          xk = ck.c.onShownPackChange(dk.j),
          Jk = yk.l.subscribe("appManagerUpdated|isAppSkipped", (kk => {
            kk ? tk() : Hk()
          }));
        return Hk(), () => {
          rk = !0, clearTimeout(jk), Xk(), xk(), yk.l.unsubscribe(Jk), Zk()
        }
      }), []), (0, qk.jsxs)(qk.Fragment, {
        children: [null !== wk && (0, Yk.createPortal)((0, qk.jsx)(Kk, {
          slots: jk,
          look: wk,
          centreLabel: (0, Lk.l)(jk, wk.highlightSlotIdx, kk)
        }), document.body), null !== ak && (0, qk.jsx)(bk.c, {
          index: ak
        })]
      })
    }

    function Kk(kk) {
      let {
        slots: Rk,
        look: jk,
        centreLabel: Yk
      } = kk;
      const Qk = (0, rk.useRef)(null);
      return (0, rk.useLayoutEffect)((() => {
        var kk;
        null === (kk = Qk.current) || void 0 === kk || kk.toggleAttribute("inert", !0)
      }), []), (0, qk.jsx)("div", {
        ref: Qk,
        className: wk()((0, Lk.m)({
          closed: !0,
          closedDrawing: jk.oA,
          closedHighlight: null !== jk.highlightSlotIdx
        }), "EmoteWheelOverlayJoinWait"),
        "aria-hidden": !0,
        children: (0, qk.jsx)(Lk.e, {
          slots: Rk,
          highlightedSlotIdx: jk.highlightSlotIdx,
          centreLabel: Yk
        })
      })
    }
  },
  42586: (kk, Rk, jk) => {
    jk.d(Rk, {
      c: () => ak
    });
    var rk = jk(76),
      Yk = jk(42588),
      Qk = jk(2571),
      wk = jk(2807),
      Tk = jk(757),
      ck = jk(29),
      yk = jk(1383),
      Uk = jk.n(yk),
      Ak = jk(42060),
      Ck = jk(4942),
      Ek = jk(5505),
      Gk = jk(4959),
      Lk = jk(4949),
      Dk = jk(6613),
      bk = jk(42064),
      Bk = jk(21),
      Ik = jk(2668),
      dk = jk(4260),
      lk = jk(446),
      Sk = jk(7922),
      qk = jk(2663),
      nk = jk(117),
      Kk = jk(1413);
    const ak = (0, rk.memo)((function() {
      const kk = (0, Yk.e)(),
        Rk = (0, qk.i)("players"),
        jk = (0, qk.i)("lobbyLeaderboardRows"),
        wk = (0, qk.i)("hiddenPlayerNames"),
        ck = (0, rk.useRef)(null),
        [yk, Ak] = (0, rk.useReducer)((kk => kk + 1), 0);
      if ((0, rk.useEffect)((() => (0, Ik.b)((() => {
          Ak()
        }))), []), !kk) return null;
      const Ck = [...Rk.ids],
        Gk = {},
        Lk = {};
      for (const rk of Ck) {
        var Dk, bk;
        Gk[rk] = null === (Dk = jk[rk]) || void 0 === Dk ? void 0 : Dk.colour;
        const kk = null === (bk = jk[rk]) || void 0 === bk ? void 0 : bk.values;
        kk && (Lk[rk] = {
          ...kk
        })
      }
      const Bk = Object.keys(kk);
      Bk.sort(((Rk, jk) => kk[Rk].sortPriority - kk[jk].sortPriority)), Ck.sort(((Rk, jk) => {
        if (!Lk[Rk] || !Lk[jk]) return 0;
        for (const rk of Bk) {
          const Yk = Lk[Rk][rk],
            Qk = Lk[jk][rk];
          let wk = 0;
          if ("string" == typeof Yk && "string" == typeof Qk ? wk = Yk.localeCompare(Qk) : "number" == typeof Yk && "number" == typeof Qk ? wk = Yk - Qk : "number" == typeof Yk && "string" == typeof Qk ? wk = 1 : "string" == typeof Yk && "number" == typeof Qk && (wk = -1), wk) return wk * ("ascending" === kk[rk].sortOrder ? 1 : -1)
        }
        return 0
      }));
      for (const rk of Ck) {
        var nk, ak, zk;
        const {
          name: kk,
          ranks: Yk,
          cosmetics: Qk
        } = Rk.byId[rk], wk = [], ck = null !== (nk = null === (ak = jk[rk]) || void 0 === ak || null === (zk = ak.tags) || void 0 === zk ? void 0 : zk.flatMap((kk => 0 === kk.length ? kk : [...kk, String.fromCharCode(8198)]))) && void 0 !== nk ? nk : [];
        wk.push(...ck), wk.push(...(0, lk.q)(Yk, kk, (null === Qk || void 0 === Qk ? void 0 : Qk.nameColour) === Tk.e || null === Qk || void 0 === Qk ? void 0 : Qk.nameColour)), Lk[rk] ??= {}, Lk[rk].name = wk
      }

      function Fk(kk, jk) {
        if (Lk[kk] && void 0 !== Lk[kk][jk]) {
          if ("name" === jk) {
            const {
              name: rk,
              cosmetics: Yk
            } = Rk.byId[kk];
            return (0, Kk.jsxs)("div", {
              className: "PlayerPfpAndName",
              children: [Yk && (0, Kk.jsx)(dk.d, {
                cosmetics: Yk
              }), " ", (0, Kk.jsx)(Qk.e, {
                text: Lk[kk][jk],
                friendBadgeFor: (0, Ik.c)(rk, wk) ? rk : void 0
              })]
            })
          }
          return (0, Kk.jsx)(Qk.e, {
            text: Lk[kk][jk]
          })
        }
        return ""
      }
      const Hk = Object.keys(kk).filter((Rk => !0 !== kk[Rk].hidden)).map((Rk => {
        var jk;
        return {
          key: Rk,
          header: (0, Kk.jsx)("div", {
            className: Uk()("LobbyLeaderboardHeaderText", {
              LobbyLeaderboardNameColumn: "name" === Rk
            }),
            children: (0, Kk.jsx)(Qk.e, {
              text: null !== (jk = kk[Rk].displayName) && void 0 !== jk ? jk : ""
            })
          })
        }
      }));
      return (0, Kk.jsx)("div", {
        ref: ck,
        className: "LobbyLeaderboard",
        children: (0, Kk.jsx)(Sk.e, {
          columns: Hk,
          rows: Ck,
          getRowKey: kk => kk,
          renderRow: jk => {
            const rk = jk !== Rk.localId;
            return (0, Kk.jsx)(pk, {
              playerId: jk,
              playerName: Rk.byId[jk].name,
              isOtherPlayer: rk,
              opensProfileCard: (0, Ek.l)(rk, Rk.byId[jk].name, wk),
              lobbyLeaderboardInfo: kk,
              getPlayerValue: Fk,
              playerColors: Gk
            })
          }
        })
      })
    }));

    function pk(kk) {
      let {
        playerId: Rk,
        playerName: jk,
        isOtherPlayer: Yk,
        opensProfileCard: Qk,
        lobbyLeaderboardInfo: Tk,
        getPlayerValue: yk,
        playerColors: Ik
      } = kk;
      const dk = (0, rk.useRef)(null),
        lk = Ik[Rk],
        Sk = (0, rk.useMemo)((() => (0, wk.e)(lk, (kk => CSS.supports("color", kk)))), [lk]),
        qk = Object.keys(Tk).filter((kk => !0 !== Tk[kk].hidden));
      var ak, pk, zk;
      ak = dk, pk = Sk.backgroundImage, zk = qk.join("\n"), (0, rk.useLayoutEffect)((() => {
        const kk = ak.current;
        if (!pk || !kk) return;
        const Rk = [...kk.querySelectorAll(".LobbyLeaderboardValueBg")],
          jk = Rk.map((kk => kk.parentElement)),
          rk = () => {
            const rk = kk.offsetWidth,
              Yk = jk.map((kk => kk.offsetLeft + kk.clientLeft));
            Rk.forEach(((kk, Rk) => {
              kk.style.backgroundSize = `${rk}px 100%`, kk.style.backgroundPosition = Yk[0] - Yk[Rk] + "px 0"
            }))
          };
        rk();
        const Yk = new ResizeObserver(rk);
        for (const Qk of jk) Yk.observe(Qk);
        return () => {
          Yk.disconnect();
          for (const kk of Rk) kk.style.backgroundSize = "", kk.style.backgroundPosition = ""
        }
      }), [ak, pk, zk]), (0, rk.useEffect)((() => () => {
        Ck.d.closeIfOwner(dk)
      }), []);
      const Fk = {
          icon: "flag",
          text: "general:report",
          onClick: () => {
            ck.l.EA("OpenReportMenu", {
              playerEId: Rk,
              playerName: jk,
              TT: null,
              serverChatMsgId: null
            })
          }
        },
        Hk = () => ({
          ...(0, Ek.j)(Rk, jk),
          showLocation: !1,
          status: null,
          extraActions: [Fk],
          moderationActions: null === jk ? [] : (0, bk.c)(jk),
          friendRequestSource: "leaderboard"
        });
      return (0, Kk.jsxs)("tr", {
        ref: dk,
        className: Uk()({
          LobbyLeaderboardOwnRow: !Yk
        }),
        "data-pad-focusable": Qk || void 0,
        [Ck.f]: Qk || void 0,
        onClick: Qk ? () => {
          var kk;
          Ck.d.toggle(dk, {
            ...Hk(),
            anchor: null !== (kk = dk.current.querySelector(".PlayerPfpAndName")) && void 0 !== kk ? kk : dk.current
          })
        } : void 0,
        onContextMenu: Qk ? kk => {
          (0, Gk.h)(dk, kk, Hk(), Bk.c.get("isTouchScreen"))
        } : void 0,
        onPointerDown: Qk ? kk => {
          (0, Lk.b)(kk, (() => (0, Ek.j)(Rk, jk).playerSocialPreview))
        } : void 0,
        children: [qk.map((kk => (0, Kk.jsxs)("td", {
          className: Uk()("LobbyLeaderboardValue SmallTextBold", {
            LobbyLeaderboardNameColumn: "name" === kk,
            LobbyLeaderboardValueHighlighted: !Yk
          }),
          children: [(0, Kk.jsx)("div", {
            className: "LobbyLeaderboardValueText",
            children: yk(Rk, kk)
          }), (0, Kk.jsx)("div", {
            className: "LobbyLeaderboardValueBg",
            style: Sk
          })]
        }, kk))), Yk && !Qk && (0, Kk.jsx)(Ak.b, {
          className: "LobbyLeaderboardRowFloatingActions",
          triggerElementRef: dk,
          options: [{
            icon: Fk.icon,
            text: Fk.text,
            onPointerDown: Fk.onClick
          }, ...null === jk || nk.featureFlags.useSocialFeatures ? [] : (0, Dk.e)(null, jk)]
        })]
      })
    }
  },
  42249: (kk, Rk, jk) => {
    jk.d(Rk, {
      b: () => dk,
      e: () => lk,
      g: () => qk,
      k: () => Ik
    });
    var rk = jk(1383),
      Yk = jk.n(rk),
      Qk = jk(1528),
      wk = jk(2663),
      Tk = jk(1867),
      ck = jk(4260),
      yk = jk(2571),
      Uk = jk(42241),
      Ak = jk(42255),
      Ck = jk(7836);
    const Ek = 3,
      Gk = bk((0, Ck.b)("#35436e"));

    function Lk(kk) {
      const Rk = (0, Ck.b)(kk);
      if (Dk(Rk)) return kk;
      for (let jk = 5; jk < 100; jk += 5) {
        const kk = (0, Ck.b)((0, Ck.e)(Rk.map((kk => kk + (255 - kk) * jk / 100))));
        if (Dk(kk)) return (0, Ck.e)(kk)
      }
      return "#ffffff"
    }

    function Dk(kk) {
      return Rk = bk(kk), jk = Gk, (Math.max(Rk, jk) + .05) / (Math.min(Rk, jk) + .05) >= Ek;
      var Rk, jk
    }

    function bk(kk) {
      const [Rk, jk, rk] = kk.map((kk => {
        const Rk = kk / 255;
        return Rk <= .03928 ? Rk / 12.92 : ((Rk + .055) / 1.055) ** 2.4
      }));
      return .2126 * Rk + .7152 * jk + .0722 * rk
    }
    var Bk = jk(1413);

    function Ik(kk) {
      var Rk;
      let {
        lA: jk,
        group: rk
      } = kk;
      const Yk = null === (Rk = jk.teamLabels) || void 0 === Rk ? void 0 : Rk[rk.team];
      return (0, Bk.jsxs)("span", {
        className: "PostMatchTeamName SmallTextBold",
        style: {
          "--teamColour": null === rk.colour ? void 0 : Lk(rk.colour)
        },
        children: [void 0 !== Yk && (0, Bk.jsx)(yk.e, {
          text: Yk
        }), void 0 === Yk && rk.team]
      })
    }

    function dk(kk) {
      let {
        row: Rk
      } = kk;
      const {
        t: jk
      } = (0, Qk.D)();
      return Rk.isMvp || Rk.isSvp ? (0, Bk.jsx)("span", {
        className: Yk()("PostMatchTag", Rk.isMvp ? "Tag-mvp" : "Tag-svp"),
        children: jk(Rk.isMvp ? "postMatch:mvp" : "postMatch:svp")
      }) : null
    }

    function lk(kk) {
      let {
        row: Rk
      } = kk;
      const {
        t: jk
      } = (0, Qk.D)();
      return !0 !== Rk.left ? null : (0, Bk.jsx)("span", {
        className: "PostMatchTag Tag-left",
        children: jk("postMatch:left")
      })
    }
    const Sk = 6;

    function qk(kk) {
      let {
        view: Rk
      } = kk;
      const jk = Rk.groups.flatMap((kk => {
        if (Rk.lA.teams || kk.rows.length <= Sk) return [{
          key: kk.team,
          group: kk
        }];
        const jk = Math.ceil(kk.rows.length / 2);
        return [{
          key: `${kk.team}-1`,
          group: {
            ...kk,
            rows: kk.rows.slice(0, jk)
          }
        }, {
          key: `${kk.team}-2`,
          group: {
            ...kk,
            rows: kk.rows.slice(jk)
          }
        }]
      }));
      return (0, Bk.jsx)("div", {
        className: Yk()("PostMatchScoreboard", {
          SingleTable: 1 === jk.length
        }),
        children: jk.map((kk => (0, Bk.jsx)(nk, {
          view: Rk,
          group: kk.group
        }, kk.key)))
      })
    }

    function nk(kk) {
      var Rk;
      let {
        view: jk,
        group: rk
      } = kk;
      const {
        t: yk
      } = (0, Qk.D)(), Ck = (0, wk.i)("players"), {
        columns: Ek
      } = jk.lA, Gk = !jk.lA.teams;
      return (0, Bk.jsxs)("table", {
        className: Yk()("PostMatchTable", {
          Won: rk.won
        }),
        style: {
          "--teamColour": null !== (Rk = rk.colour) && void 0 !== Rk ? Rk : void 0
        },
        children: [(0, Bk.jsx)("thead", {
          children: (0, Bk.jsxs)("tr", {
            children: [(0, Bk.jsxs)("th", {
              className: "PostMatchTableName",
              children: [Gk && yk("postMatch:player"), !Gk && (0, Bk.jsxs)("span", {
                className: "PostMatchTableTeam",
                children: [(0, Bk.jsx)(Ik, {
                  lA: jk.lA,
                  group: rk
                }), rk.won && (0, Bk.jsx)(Tk.e, {
                  name: "trophy"
                })]
              })]
            }), Ek.map((kk => (0, Bk.jsx)("th", {
              children: (0, Bk.jsx)(Ak.d, {
                column: kk
              })
            }, kk.key)))]
          })
        }), (0, Bk.jsx)("tbody", {
          children: rk.rows.map((kk => {
            const Rk = (0, Uk.o)(kk, Ck.byId);
            return (0, Bk.jsxs)("tr", {
              className: Yk()({
                IsLocal: kk.isLocal,
                Won: kk.won,
                Left: !0 === kk.left
              }),
              children: [(0, Bk.jsx)("td", {
                className: "PostMatchTableName",
                children: (0, Bk.jsxs)("div", {
                  className: "PostMatchTablePlayer",
                  children: [Gk && (0, Bk.jsx)("span", {
                    className: "PostMatchTablePlace",
                    children: !0 === kk.left ? null : (0, Uk.l)(kk)
                  }), (0, Bk.jsx)("span", {
                    className: "PostMatchTableAvatar",
                    children: Rk && (0, Bk.jsx)(ck.d, {
                      cosmetics: Rk
                    })
                  }), (0, Bk.jsx)("span", {
                    className: "PostMatchTablePlayerName",
                    children: kk.name
                  }), (0, Bk.jsx)(dk, {
                    row: kk
                  }), (0, Bk.jsx)(lk, {
                    row: kk
                  })]
                })
              }), Ek.map((Rk => {
                var jk;
                return (0, Bk.jsx)("td", {
                  children: null !== (jk = kk.stats[Rk.key]) && void 0 !== jk ? jk : 0
                }, Rk.key)
              }))]
            }, kk.index)
          }))
        })]
      })
    }
  },
  42255: (kk, Rk, jk) => {
    jk.d(Rk, {
      d: () => ck
    });
    var rk = jk(1867),
      Yk = jk(2757),
      Qk = jk(2571),
      wk = jk(1413);

    function Tk(kk) {
      let {
        column: Rk
      } = kk;
      const jk = Rk.icon;
      return void 0 === jk ? null : "item" in jk ? (0, wk.jsx)("span", {
        className: "PostMatchStatIcon PostMatchItemIcon",
        children: (0, wk.jsx)(Yk.c, {
          itemName: jk.item,
          amount: 0
        })
      }) : (0, wk.jsx)(rk.e, {
        className: "PostMatchStatIcon",
        name: jk.icon
      })
    }

    function ck(kk) {
      let {
        column: Rk
      } = kk;
      return (0, wk.jsxs)("span", {
        className: "PostMatchStatLabel",
        children: [(0, wk.jsx)(Tk, {
          column: Rk
        }), (0, wk.jsx)("span", {
          className: "PostMatchStatName",
          children: (0, wk.jsx)(Qk.e, {
            text: Rk.label
          })
        })]
      })
    }
  },
  42241: (kk, Rk, jk) => {
    jk.d(Rk, {
      b: () => Ak,
      d: () => Tk,
      h: () => yk,
      l: () => Uk,
      o: () => Ck,
      q: () => wk
    });
    var rk = jk(472),
      Yk = jk(7228);
    const Qk = 4;

    function wk(kk) {
      return Math.min(kk.winners.length, Qk)
    }

    function Tk(kk, Rk) {
      var jk;
      const Yk = new Set(kk.winnerIndices),
        Qk = new Set(kk.svpIndices),
        wk = kk.players.map(((jk, wk) => {
          var Tk;
          return {
            ...jk,
            index: wk,
            isLocal: null !== Rk && jk.id === Rk,
            won: Yk.has(wk),
            isMvp: kk.mvpIndex === wk,
            isSvp: Qk.has(wk),
            colour: kk.teams && null !== jk.team && null !== (Tk = (0, rk.tb)(jk.team)) && void 0 !== Tk ? Tk : null
          }
        })),
        Tk = null !== (jk = wk.find((kk => kk.isLocal))) && void 0 !== jk ? jk : null,
        yk = kk.teams ? function(kk) {
          const Rk = new Map;
          for (const rk of kk) {
            var jk;
            const kk = null !== (jk = rk.team) && void 0 !== jk ? jk : "";
            let Yk = Rk.get(kk);
            void 0 === Yk && (Yk = {
              team: kk,
              colour: rk.colour,
              won: !1,
              rows: []
            }, Rk.set(kk, Yk)), Yk.won ||= rk.won, Yk.rows.push(rk)
          }
          return [...Rk.values()]
        }(wk) : [{
          team: "",
          colour: null,
          won: !1,
          rows: wk
        }];
      return {
        lA: kk,
        result: ck(kk, Tk),
        rows: wk,
        local: Tk,
        groups: yk,
        winners: wk.filter((kk => kk.won && !0 !== kk.left)),
        winningGroup: kk.teams ? yk.find((kk => kk.won)) : void 0,
        advanced: Ek(kk, wk)
      }
    }

    function ck(kk, Rk) {
      switch (kk.outcome) {
        case "coop":
          return "coop";
        case "draw":
          return "draw";
        case "noWinner":
          return "over";
        case "teamWin":
          return null === Rk ? "over" : Rk.won ? "victory" : "defeat"
      }
    }

    function yk(kk) {
      return kk.players.some((kk => null !== kk.place))
    }

    function Uk(kk) {
      var Rk;
      return null !== (Rk = kk.place) && void 0 !== Rk ? Rk : kk.index + 1
    }

    function Ak(kk, Rk) {
      var jk, rk;
      const Qk = null === (jk = Rk[kk.id]) || void 0 === jk ? void 0 : jk.cosmetics;
      return Qk ? Object.entries((0, Yk.k)(Qk)) : null !== (rk = kk.cosmetics) && void 0 !== rk ? rk : []
    }

    function Ck(kk, Rk) {
      var jk;
      const rk = null === (jk = Rk[kk.id]) || void 0 === jk ? void 0 : jk.cosmetics;
      return rk || (void 0 !== kk.cosmetics ? Object.fromEntries(kk.cosmetics) : void 0)
    }

    function Ek(kk, Rk) {
      return kk.advanced.map((kk => ({
        ...kk,
        columns: kk.columns.filter((kk => Rk.some((Rk => {
          var jk;
          return 0 !== (null !== (jk = Rk.stats[kk.key]) && void 0 !== jk ? jk : 0)
        }))))
      }))).filter((kk => kk.columns.length > 0))
    }
  },
  42535: (kk, Rk, jk) => {
    jk.d(Rk, {
      b: () => lk,
      e: () => dk
    });
    var rk = jk(4031),
      Yk = jk(1963),
      Qk = jk(76),
      wk = jk(9500),
      Tk = jk(4e3),
      ck = jk(1650),
      yk = jk(2604),
      Uk = jk(2571),
      Ak = jk(1970),
      Ck = jk(1528),
      Ek = jk(42539),
      Gk = jk(1383),
      Lk = jk.n(Gk),
      Dk = jk(1787),
      bk = jk(1867),
      Bk = jk(1618),
      Ik = jk(1413);
    const dk = "SleepingOverlay";

    function lk() {
      const {
        t: kk
      } = (0, Ck.D)(), [Rk, jk] = (0, Qk.useState)(!1), [Gk, lk] = (0, Qk.useState)(null), [qk, nk] = (0, Qk.useState)(1), [Kk, ak] = (0, Qk.useState)(!1), [pk, zk] = (0, Qk.useState)(!1), Fk = (0, Qk.useRef)(0), Hk = (0, Qk.useRef)(!1), Zk = (0, Qk.useRef)(!1), tk = (0, Qk.useRef)(), Xk = (0, Qk.useRef)(null);

      function xk() {
        const kk = null !== Gk && void 0 !== Gk ? Gk : "Rested Speed";
        yk.gameBridge.send("wakeUp", pk ? kk : null), Xk.current = null, jk(!1), lk(null), nk(1), ak(!1), zk(!1)
      }

      function Jk() {
        return !Kk && (xk(), !0)
      }
      return (0, Yk.e)("PlayerPhysicsTypeUpdate", (kk => {
        kk !== Xk.current && (Xk.current = kk, kk === wk.p.SLEEPING ? (Zk.current || (Fk.current = yk.gameBridge.lookup("cameraZoom", null), Zk.current = !0), Hk.current = !0, yk.gameBridge.send("setCameraZoom", 3), jk(!0), nk(function() {
          for (const kk of yk.gameBridge.lookup("blocksStandingOn", null)) {
            if (Ek.b.leafBeds.includes(kk)) return console.log(`Found leaf bed: ${kk}`), 1;
            if (Ek.b.woolBeds.includes(kk)) return console.log(`Found woold bed: ${kk}`), 2;
            if (Ek.b.strongBeds.includes(kk)) return console.log(`Found strong bed ${kk}`), 3
          }
          return 1
        }())) : (Zk.current = !1, jk(!1), lk(null), nk(1)))
      })), (0, Qk.useEffect)((() => () => {
        (0, ck.t)(dk)
      }), []), (0, Qk.useEffect)((() => {
        Rk ? (0, ck.w)(dk) : ((0, ck.t)(dk), Hk.current && (yk.gameBridge.send("setCameraZoom", Fk.current), Hk.current = !1))
      }), [Rk]), (0, Bk.y)("overlay", tk, Jk, Rk), (0, Ik.jsx)(rk.b, {
        className: "SleepingOverlay",
        "data-camera-keeper": "",
        in: Rk,
        timeout: 300,
        nodeRef: tk,
        unmountOnExit: !0,
        children: (0, Ik.jsx)("div", {
          ref: tk,
          onClick: kk => {
            Jk() && kk.stopPropagation()
          },
          children: (0, Ik.jsxs)("div", {
            className: "SleepingOverlayBody",
            children: [(0, Ik.jsx)("div", {
              className: "SleepingOverlayPerkList",
              children: Tk.i.map((Rk => (0, Ik.jsxs)(Sk, {
                restedEffect: Rk,
                pU: Gk,
                setChosenRestedEffect: lk,
                children: [(0, Ik.jsxs)("div", {
                  className: "SleepingOverlayPerkTitle",
                  children: [(0, Ik.jsx)(Uk.e, {
                    text: [{
                      icon: Rk
                    }]
                  }), Tk.f[Rk].shortName]
                }), (0, Ik.jsx)("div", {
                  className: "SleepingOverlayPerkDescription",
                  children: kk(Tk.f[Rk].description, {
                    time: Tk.f[Rk].effectLevelDurations[qk] / 6e4
                  })
                })]
              }, Rk)))
            }), (0, Ik.jsxs)("div", {
              className: "SleepingOverlayPerkBottom",
              children: [(0, Ik.jsx)("div", {
                className: "SleepingOverlayPerkBottomSide"
              }), (0, Ik.jsxs)(Ak.d, {
                className: "SleepingOverlayWakeUpButton",
                onClick: kk => {
                  pk ? xk() : (ak(!0), (0, Dk.ob)((() => {
                    ak(!1), zk(!0)
                  }), !0)), kk.stopPropagation()
                },
                loading: Kk,
                children: [!pk && (0, Ik.jsxs)(Ik.Fragment, {
                  children: [(0, Ik.jsx)(bk.e, {
                    name: "film"
                  }), " ", kk("classicGame:watchAdToGetRestedPerk")]
                }), pk && kk("classicGame:wakeUp")]
              }), (0, Ik.jsxs)("div", {
                className: "SleepingOverlayPerkBottomSide",
                children: [(0, Ik.jsx)("div", {
                  className: Lk()("SleepingOverlayBedIcon", {
                    SleepingOverlayBedIconActive: 1 === qk
                  }),
                  children: (0, Ik.jsx)(Uk.e, {
                    text: [{
                      icon: "Leaf Bed"
                    }]
                  })
                }), (0, Ik.jsx)("div", {
                  className: Lk()("SleepingOverlayBedIcon", {
                    SleepingOverlayBedIconActive: 2 === qk
                  }),
                  children: (0, Ik.jsx)(Uk.e, {
                    text: [{
                      icon: "Red Bed"
                    }]
                  })
                }), (0, Ik.jsx)("div", {
                  className: Lk()("SleepingOverlayBedIcon", {
                    SleepingOverlayBedIconActive: 3 === qk
                  }),
                  children: (0, Ik.jsx)(Uk.e, {
                    text: [{
                      icon: "Red Strongbed"
                    }]
                  })
                })]
              })]
            })]
          })
        })
      })
    }
    const Sk = (0, Qk.memo)((function(kk) {
      let {
        children: Rk,
        restedEffect: jk,
        pU: rk,
        setChosenRestedEffect: Yk
      } = kk;
      return jk === rk ? (0, Ik.jsx)(Ak.j, {
        onClick: kk => {
          kk.stopPropagation()
        },
        children: Rk
      }) : (0, Ik.jsx)(Ak.e, {
        onClick: kk => {
          Yk(jk), kk.stopPropagation()
        },
        children: Rk
      })
    }))
  },
  7922: (kk, Rk, jk) => {
    jk.d(Rk, {
      e: () => Tk
    });
    var rk = jk(76),
      Yk = jk(1383),
      Qk = jk.n(Yk),
      wk = jk(1413);

    function Tk(kk) {
      let {
        columns: Rk,
        rows: jk,
        getRowKey: Yk,
        renderRow: Tk,
        className: ck
      } = kk;
      return (0, wk.jsxs)("table", {
        className: Qk()("Table", ck),
        children: [(0, wk.jsx)("thead", {
          children: (0, wk.jsx)("tr", {
            children: Rk.map((kk => (0, wk.jsx)("th", {
              children: kk.header
            }, kk.key)))
          })
        }), (0, wk.jsx)("tbody", {
          children: jk.map(((kk, Rk) => (0, wk.jsx)(rk.Fragment, {
            children: Tk(kk, Rk)
          }, Yk(kk))))
        })]
      })
    }
  },
  42294: (kk, Rk, jk) => {
    jk.d(Rk, {
      b: () => wk
    });
    var rk = jk(12591),
      Yk = jk(2663),
      Qk = jk(1963);

    function wk(kk) {
      (0, Yk.d)("shotDamageToShow", kk);
      const Rk = (0, rk.l)(kk);
      (0, Qk.e)("yourAttackHit", Rk), (0, Qk.e)("localGunHitmarker", kk), (0, Qk.e)("damagedByOtherPlayer", Rk)
    }
  },
  42339: (kk, Rk, jk) => {
    jk.d(Rk, {
      e: () => Ak
    });
    var rk = jk(76),
      Yk = jk(1383),
      Qk = jk.n(Yk),
      wk = jk(2307),
      Tk = jk(1970),
      ck = jk(1982),
      yk = jk(1867),
      Uk = jk(1413);

    function Ak(kk) {
      let {
        label: Rk,
        icon: jk,
        placeholder: Yk,
        onSubmit: Ak
      } = kk;
      const Ck = (0, rk.useRef)(null),
        [Ek, Gk] = (0, rk.useState)(""),
        [Lk, Dk] = (0, rk.useState)("Enter"),
        [bk, Bk] = (0, rk.useState)(null);
      (0, rk.useEffect)((() => {
        if ("Success" !== Lk && "Error" !== Lk) return;
        const kk = setTimeout((() => {
          "Success" === Lk && Ck.current && (Ck.current.value = "", Gk("")), Dk("Enter")
        }), "Success" === Lk ? 1e3 : 4e3);
        return () => {
          clearTimeout(kk)
        }
      }), [Lk]);
      const Ik = () => {
        const kk = Ek.trim();
        "" !== kk && "Enter" === Lk && (Dk("Loading"), Ak(kk).then((kk => {
          Ck.current && ("error" in kk ? null === kk.error ? Dk("Enter") : (Bk(kk.error), Dk("Error")) : Dk("Success"))
        })))
      };
      return (0, Uk.jsxs)("div", {
        className: "PlayerNameField",
        onKeyDown: kk => {
          kk.target === Ck.current && "Escape" !== kk.key && kk.stopPropagation()
        },
        children: [(0, Uk.jsxs)("div", {
          className: Qk()("AddFriendBodyOverlay", `AddFriendBodyOverlay${Lk}`),
          children: ["Loading" === Lk && (0, Uk.jsx)(ck.c, {}), "Success" === Lk && (0, Uk.jsx)(yk.e, {
            name: "check"
          }), "Error" === Lk && bk]
        }), (0, Uk.jsxs)("div", {
          className: "PlayerSearch",
          children: [(0, Uk.jsx)(wk.d, {
            className: "PlayerSearchInput",
            domRef: Ck,
            maxLength: 32,
            placeholderText: Yk,
            ariaLabel: Yk,
            stopPropagation: !1,
            onValueChange: kk => {
              Gk(kk)
            },
            onEnter: Ik
          }), (0, Uk.jsxs)(Tk.d, {
            className: "PlayerSearchInputButton SmallTextLight",
            disabled: "Enter" !== Lk || "" === Ek.trim(),
            onClick: Ik,
            children: [(0, Uk.jsx)(yk.e, {
              name: jk
            }), " ", Rk]
          })]
        })]
      })
    }
  },
  42320: (kk, Rk, jk) => {
    jk.d(Rk, {
      c: () => Ak
    });
    var rk = jk(76),
      Yk = jk(1383),
      Qk = jk.n(Yk),
      wk = jk(1528),
      Tk = jk(1867),
      ck = jk(1413);
    const yk = {
        unlisted: "link",
        public: "globe",
        whitelist: "user-check",
        private: "lock"
      },
      Uk = ["unlisted", "public", "whitelist", "private"];

    function Ak(kk) {
      let {
        visibility: Rk,
        onPick: jk
      } = kk;
      const {
        t: Yk
      } = (0, wk.D)(), Ak = (0, rk.useRef)([]);
      return (0, ck.jsx)("div", {
        className: "WorldSocialTiles",
        role: "group",
        "aria-label": Yk("worldSocial:whoCanJoin"),
        children: Uk.map(((kk, rk) => {
          const wk = kk === Rk;
          return (0, ck.jsxs)("button", {
            ref: kk => {
              Ak.current[rk] = kk
            },
            type: "button",
            className: Qk()("WorldSocialTile", {
              WorldSocialTileSelected: wk
            }),
            "aria-pressed": wk,
            tabIndex: wk ? 0 : -1,
            onKeyDown: kk => {
              ((kk, Rk) => {
                const jk = "ArrowRight" === kk.key || "ArrowDown" === kk.key ? 1 : "ArrowLeft" === kk.key || "ArrowUp" === kk.key ? -1 : 0;
                var rk;
                0 !== jk && (kk.preventDefault(), null === (rk = Ak.current[(Rk + jk + Uk.length) % Uk.length]) || void 0 === rk || rk.focus())
              })(kk, rk)
            },
            onClick: () => {
              jk(kk)
            },
            children: [(0, ck.jsx)("span", {
              className: "WorldSocialTileIcon",
              children: (0, ck.jsx)(Tk.e, {
                name: yk[kk]
              })
            }), (0, ck.jsxs)("span", {
              className: "WorldSocialTileText",
              children: [(0, ck.jsx)("span", {
                className: "WorldSocialTileTitle",
                children: Yk(`worldSocial:${kk}`)
              }), (0, ck.jsx)("span", {
                className: "WorldSocialTileDescription",
                children: Yk(`worldSocial:${kk}Description`)
              })]
            })]
          }, kk)
        }))
      })
    }
  },
  42332: (kk, Rk, jk) => {
    jk.d(Rk, {
      d: () => Tk
    });
    var rk = jk(1528),
      Yk = jk(5367),
      Qk = jk(6816),
      wk = jk(1413);

    function Tk(kk) {
      let {
        vA: Rk,
        children: jk,
        ...Tk
      } = kk;
      const {
        t: ck
      } = (0, rk.D)();
      return (0, wk.jsx)("div", {
        className: "WhitelistTickRow",
        onClick: () => {
          Rk.onChange(!Rk.on)
        },
        children: (0, wk.jsx)(Yk.d, {
          ...Tk,
          opensProfileCard: !1,
          children: (0, wk.jsxs)("div", {
            className: "WhitelistTickRowActions",
            onClick: kk => {
              kk.stopPropagation()
            },
            children: [jk, (0, wk.jsx)("label", {
              className: "WhitelistTickRowTick",
              children: (0, wk.jsx)(Qk.c, {
                checked: Rk.on,
                disabled: !1,
                ariaLabel: ck("worldSocial:letJoin", {
                  playerName: Tk.playerSocialPreview.name
                }),
                onChange: kk => {
                  Rk.onChange(kk.target.checked)
                }
              })
            })]
          })
        })
      })
    }
  },
  42316: (kk, Rk, jk) => {
    jk.d(Rk, {
      e: () => Dk
    });
    var rk = jk(76),
      Yk = jk(1528),
      Qk = jk(2220),
      wk = jk(117),
      Tk = jk(21),
      ck = jk(1995),
      yk = jk(5415),
      Uk = jk(6719),
      Ak = jk(38977),
      Ck = jk(1970),
      Ek = jk(1867),
      Gk = jk(1606),
      Lk = jk(1413);

    function Dk(kk) {
      let {
        worldCode: Rk,
        message: jk,
        discordInvite: Dk
      } = kk;
      const {
        t: bk
      } = (0, Yk.D)(), {
        isTouchScreen: Bk
      } = (0, Tk.p)(["isTouchScreen"]), Ik = wk.featureFlags.canUseInviteLinks || (0, yk.d)(), dk = (0, Ak.g)(Ik && null === jk), [lk, Sk] = (0, yk.j)(), qk = (0, rk.useRef)(null);
      if (null !== jk) return (0, Lk.jsxs)("div", {
        className: "WorldSocialLinkRow WorldSocialLinkRowMessage",
        children: [(0, Lk.jsx)(Ek.e, {
          name: "lock"
        }), (0, Lk.jsx)("span", {
          children: jk
        })]
      });
      const nk = Ik ? dk : Rk,
        Kk = Bk && Ik && (0, yk.e)();
      return (0, Lk.jsxs)("div", {
        className: "WorldSocialLinkRow",
        children: [!Ik && (0, Lk.jsx)("span", {
          className: "WorldSocialCodeLabel",
          children: bk("worldSocial:worldCode")
        }), (0, Lk.jsx)(Gk.b, {
          as: "input",
          level: 2,
          surface: "input",
          ref: qk,
          className: "WorldSocialLink",
          readOnly: !0,
          value: null !== nk && void 0 !== nk ? nk : "",
          "aria-label": bk(Ik ? "worldSocial:worldLink" : "worldSocial:worldCode"),
          onFocus: kk => {
            kk.currentTarget.select()
          }
        }), (0, Lk.jsxs)(Ck.d, {
          className: "WorldSocialCopy",
          disabled: null === nk,
          onClick: () => {
            null !== nk && (0, yk.g)(nk, {
              useShareSheet: Kk,
              onOutcome: kk => {
                if ((0, ck.reportAnalyticsClick)({
                    id: "world_social.copy_link",
                    value: "copied" !== kk || Ik ? kk : "code"
                  }), "copied" === kk) Sk();
                else if ("failed" === kk) {
                  var Rk;
                  null === (Rk = qk.current) || void 0 === Rk || Rk.focus(), Qk.e.showMessage({
                    translationKey: "partyBar:copyFailed"
                  })
                }
              }
            })
          },
          children: [(0, Lk.jsx)(Ek.e, {
            name: lk ? "check" : Kk ? "up-from-bracket" : "copy"
          }), " ", bk(lk ? "general:copied" : Kk ? "worldSocial:share" : "general:copy")]
        }), Dk && (0, Lk.jsxs)(Ck.d, {
          className: "WorldSocialCopy",
          onClick: Uk.openDiscordInvite,
          children: [(0, Lk.jsx)(Ek.e, {
            name: "user-plus"
          }), " ", bk("general:invite")]
        })]
      })
    }
  },
  42327: (kk, Rk, jk) => {
    jk.d(Rk, {
      c: () => Ek,
      f: () => Ck,
      i: () => Ak
    });
    var rk = jk(757),
      Yk = jk(1528),
      Qk = jk(2205),
      wk = jk(5367),
      Tk = jk(4940),
      ck = jk(1970),
      yk = jk(42332),
      Uk = jk(1413);

    function Ak(kk, Rk) {
      var jk;
      return {
        isError: !1,
        name: kk,
        ranks: [...arguments.length > 2 && void 0 !== arguments[2] ? arguments[2] : []],
        cosmetics: null !== Rk && void 0 !== Rk ? Rk : {},
        nameColour: null !== (jk = null === Rk || void 0 === Rk ? void 0 : Rk.nameColour) && void 0 !== jk ? jk : rk.e,
        location: {
          status: "offline"
        }
      }
    }

    function Ck(kk) {
      let {
        player: Rk,
        isFriend: jk = !1,
        status: rk,
        showLocation: ck = void 0 === rk,
        vA: Ak,
        onSendFriendRequest: Ck,
        actions: Ek,
        zIndex: Gk
      } = kk;
      const {
        t: Lk
      } = (0, Yk.D)();
      let Dk = rk;
      null !== Ak && void 0 !== Ak && Ak.on && (Dk = (0, Uk.jsxs)(Uk.Fragment, {
        children: [null !== rk && void 0 !== rk ? rk : (0, Uk.jsx)(Tk.b, {
          socialPreview: Rk
        }), (0, Uk.jsxs)("span", {
          className: "WorldSocialCanJoin",
          children: [" \xb7 ", Lk("worldSocial:canJoin")]
        })]
      }));
      const bk = {
        playerSocialPreview: Rk,
        isFriend: jk,
        hideFriendBadge: !0,
        onFriendRemoved: jk ? kk => {
          Qk.d.removeFriendFromState(kk)
        } : void 0,
        status: Dk,
        showLocation: ck,
        onSendFriendRequest: Ck,
        zIndex: Gk
      };
      return Ak ? (0, Uk.jsx)(yk.d, {
        ...bk,
        vA: Ak,
        children: Ek
      }) : (0, Uk.jsx)(wk.d, {
        ...bk,
        opensProfileCard: !1,
        children: Ek || void 0
      })
    }

    function Ek(kk) {
      let {
        row: Rk,
        vA: jk,
        canInvite: rk,
        invited: Qk,
        onInvite: wk,
        zIndex: Tk
      } = kk;
      const {
        t: yk
      } = (0, Yk.D)(), Ak = "online" === Rk.place ? ck.d : ck.e;
      return (0, Uk.jsx)(Ck, {
        player: Rk.friend,
        isFriend: !0,
        status: "here" === Rk.place ? yk("worldSocial:inThisWorld") : void 0,
        showLocation: !0,
        vA: jk,
        zIndex: Tk,
        actions: rk && (0, Uk.jsx)(Ak, {
          className: "WorldSocialInvite SmallTextLight",
          disabled: Qk,
          onClick: wk,
          ariaLabel: `${yk("worldSocial:invite")} ${Rk.friend.name}`,
          children: yk(Qk ? "worldSocial:invited" : "worldSocial:invite")
        })
      })
    }
  },
  42306: (kk, Rk, jk) => {
    jk.d(Rk, {
      d: () => ck,
      g: () => wk,
      i: () => yk
    });
    var rk = jk(76),
      Yk = jk(3089),
      Qk = jk(2220);

    function wk(kk) {
      const Rk = {
        lobbyName: kk,
        answer: null,
        response: Yk.c.getSocialSettings(kk)
      };
      return Rk.response.then((kk => {
        Rk.answer = kk
      })), Rk
    }
    const Tk = new Map;

    function ck(kk) {
      Tk.set(kk.lobbyName, kk)
    }

    function yk(kk) {
      const [Rk] = (0, rk.useState)((() => function(kk) {
        var Rk;
        const jk = null !== (Rk = Tk.get(kk)) && void 0 !== Rk ? Rk : null;
        return null !== jk && void 0 !== jk && jk.answer && "error" in jk.answer ? null : jk
      }(kk))), [jk, wk] = (0, rk.useState)((() => null !== Rk && void 0 !== Rk && Rk.answer && "settings" in Rk.answer ? Rk.answer.settings : null)), [ck, yk] = (0, rk.useState)(!0), [Uk, Ak] = (0, rk.useState)(null !== jk), Ck = (0, rk.useRef)(jk);
      Ck.current = jk;
      const Ek = (0, rk.useRef)(0),
        Gk = (0, rk.useRef)(0),
        Lk = (0, rk.useRef)(!1),
        Dk = (0, rk.useRef)(!0),
        bk = (0, rk.useCallback)((async Rk => {
          const jk = ++Ek.current,
            rk = await (null !== Rk && void 0 !== Rk ? Rk : Yk.c.getSocialSettings(kk));
          Dk.current && jk === Ek.current && (Ak(!0), yk(!1), "error" in rk || wk(rk.settings))
        }), [kk]),
        Bk = (0, rk.useCallback)((() => {
          yk(!0), bk()
        }), [bk]),
        Ik = (0, rk.useCallback)((() => {
          Gk.current > 0 ? Lk.current = !0 : bk()
        }), [bk]);
      (0, rk.useEffect)((() => (Dk.current = !0, Tk.delete(kk), yk(!0), bk(null === Rk || void 0 === Rk ? void 0 : Rk.response), () => {
        Dk.current = !1
      })), [bk, kk, Rk]);
      const dk = kk => {
        Ek.current++, yk(!1), Ck.current = kk, wk(kk)
      };
      return {
        settings: jk,
        loading: ck,
        answered: Uk,
        retry: Bk,
        refresh: Ik,
        change: async function(Rk, jk) {
          let {
            quiet: rk = !1,
            onAnswer: wk
          } = arguments.length > 2 && void 0 !== arguments[2] ? arguments[2] : {};
          const Tk = Ck.current;
          if (null === Tk) return !1;
          dk(jk(Tk)), Gk.current > 0 && (Lk.current = !0), Gk.current++;
          const ck = await Yk.c.setSocialSettings(kk, Rk);
          Gk.current--;
          const yk = !("error" in ck);
          if (!Dk.current) return yk;
          if (null === wk || void 0 === wk || wk(ck), rk);
          else if ("error" in ck) Qk.e.showMessage({
            translationKey: ck.error
          });
          else
            for (const kk of ck.notFound) Qk.e.showMessage({
              translationKey: "worldSocial:notFound",
              params: {
                playerName: kk
              }
            });
          if (Gk.current > 0) return yk;
          const Uk = Lk.current;
          return Lk.current = !1, !Uk && "settings" in ck ? dk(ck.settings) : (Uk || dk(Tk), bk()), yk
        }
      }
    }
  },
  42308: (kk, Rk, jk) => {
    function rk(kk, Rk) {
      const jk = Rk.toLowerCase();
      for (const rk of kk)
        if (rk.toLowerCase() === jk) return !0;
      return !1
    }

    function Yk(kk, Rk, jk) {
      const Yk = [],
        Qk = [],
        wk = [];
      for (const Tk of kk) !Tk.isError && Tk.name && ("inGame" === Tk.location.status && Tk.location.inLobbyName === Rk || rk(jk, Tk.name) ? Qk.push({
        friend: Tk,
        place: "here"
      }) : "offline" === Tk.location.status ? wk.push({
        friend: Tk,
        place: "offline"
      }) : Yk.push({
        friend: Tk,
        place: "online"
      }));
      return [...Yk, ...Qk, ...wk]
    }

    function Qk(kk, Rk, jk) {
      const Yk = [],
        Qk = kk.flatMap((kk => "here" === kk.place ? [kk.friend.name] : []));
      for (const wk of [...Qk, ...Rk]) rk(Yk, wk) || rk(jk, wk) || Yk.push(wk);
      return Yk
    }

    function wk(kk, Rk) {
      return null === kk || void 0 === kk || !kk.canManage || rk(kk.whitelist, Rk) ? "none" : "whitelist" === kk.visibility ? "required" : "quiet"
    }

    function Tk(kk) {
      if (null === kk) return !0;
      const {
        visibility: Rk
      } = kk;
      return "public" === Rk || "unlisted" === Rk || "whitelist" === Rk && kk.canManage
    }

    function ck(kk, Rk, jk) {
      if (jk) {
        const jk = Rk.filter((Rk => !rk(kk.whitelist, Rk)));
        return {
          ...kk,
          whitelist: [...kk.whitelist, ...jk]
        }
      }
      return {
        ...kk,
        whitelist: kk.whitelist.filter((kk => !rk(Rk, kk)))
      }
    }

    function yk(kk, Rk) {
      const jk = [];
      for (let rk = 0; rk < kk.length; rk += Rk) jk.push(kk.slice(rk, rk + Rk));
      return jk
    }
    jk.d(Rk, {
      c: () => Tk,
      g: () => Qk,
      h: () => Yk,
      k: () => rk,
      o: () => yk,
      q: () => wk,
      t: () => ck
    })
  },
  38847: (kk, Rk, jk) => {
    jk.d(Rk, {
      c: () => ck,
      d: () => Ck,
      h: () => Uk,
      j: () => Tk,
      n: () => Ak,
      o: () => wk
    });
    var rk = jk(2375);
    let Yk = !1;
    const Qk = [];

    function wk(kk) {
      if (kk !== Yk) {
        Yk = kk;
        for (const kk of Qk) kk()
      }
    }

    function Tk(kk) {
      Qk.push(kk)
    }

    function ck() {
      return Yk
    }
    const yk = [];

    function Uk() {
      for (const kk of yk) kk()
    }

    function Ak(kk) {
      yk.push(kk)
    }

    function Ck() {
      let kk = arguments.length > 0 && void 0 !== arguments[0] ? arguments[0] : document.activeElement;
      return Yk || (0, rk.isTextEntry)(kk)
    }
  },
  42588: (kk, Rk, jk) => {
    jk.d(Rk, {
      e: () => Qk
    });
    var rk = jk(76),
      Yk = jk(4311);

    function Qk() {
      const kk = (0, Yk.i)("lobbyLeaderboardInfo");
      return (0, rk.useMemo)((() => function(kk) {
        if (null === kk) return null;
        const Rk = Object.entries(kk),
          jk = Rk.filter((kk => {
            let [, Rk] = kk;
            return void 0 !== Rk
          }));
        if (jk.length === Rk.length) return kk;
        const rk = Object.fromEntries(jk),
          Yk = Object.keys(kk).filter((kk => !Object.hasOwn(rk, kk)));
        return console.warn(`lobbyLeaderboardInfo left out its undefined columns: ${Yk.join(", ")}`), rk
      }(kk)), [kk])
    }
  },
  42239: (kk, Rk, jk) => {
    jk.d(Rk, {
      c: () => ck
    });
    var rk = jk(138),
      Yk = jk(21),
      Qk = jk(2663),
      wk = jk(1787),
      Tk = jk(2034);

    function ck() {
      const kk = (0, Tk.useNavigatePreserveSearch)(),
        {
          gameNameWithVariation: Rk,
          review: jk
        } = (0, Qk.i)("connectedGame");
      return () => {
        jk ? (0, Tk.navigateToHomePage)() : (0, wk.sb)((() => {
          (0, Yk.m)("inGameReplay"), kk((0, rk.e)(Rk))
        }), "video_start")
      }
    }
  },
  42290: (kk, Rk, jk) => {
    jk.d(Rk, {
      b: () => Yk
    });
    const rk = [{
      maxDist: 30,
      timeBetweenSoftChecks: 1e3,
      softUpdateDist: 2,
      hardUpdateDist: 10
    }, {
      maxDist: 200,
      timeBetweenSoftChecks: 2e3,
      softUpdateDist: 5,
      hardUpdateDist: 20
    }, {
      maxDist: 1 / 0,
      timeBetweenSoftChecks: 5e3,
      softUpdateDist: 30,
      hardUpdateDist: 100
    }];

    function Yk(kk, Rk, jk) {
      const Yk = Math.abs(kk - Rk),
        Qk = Date.now() - jk;
      for (const wk of rk)
        if (kk < wk.maxDist) return Yk >= wk.hardUpdateDist || Qk > wk.timeBetweenSoftChecks && Yk >= wk.softUpdateDist;
      return !1
    }
  },
  42567: (kk, Rk, jk) => {
    jk.d(Rk, {
      c: () => Ak,
      e: () => Ck
    });
    var rk = jk(776),
      Yk = jk(39),
      Qk = jk(12916);
    const wk = "replayFileKeptForReload",
      Tk = "replayFileKeptForReloadAt",
      ck = "replayFileKeptForReloadTab",
      yk = 3e5,
      Uk = 5e3;
    async function Ak(kk, Rk) {
      const jk = Date.now(),
        Qk = {
          at: jk,
          bytes: kk,
          source: Rk
        },
        yk = await Promise.race([(async () => await Yk.g.setItem(Tk, jk) && Yk.g.setItem(wk, Qk))(), (0, rk.F)(Uk).then((() => !1))]);
      yk || console.warn("The replay file couldn't be kept across the reload into a newer build: the reloaded page asks for it again");
      const Ak = {
        at: jk,
        DA: yk
      };
      Yk.m.setItem(ck, Ak)
    }
    async function Ck() {
      var kk;
      const Rk = Yk.m.getItem(ck);
      null !== Rk && Yk.m.removeItem(ck);
      const jk = Date.now(),
        rk = await Yk.g.getItem(Tk),
        Uk = null !== Rk && jk - Rk.at <= yk,
        Ak = null !== Rk && rk === Rk.at;
      let Ck = null;
      if (null !== rk && (Ak || ("number" !== typeof rk || jk - rk > yk)) && (Ck = Uk && Ak && Rk.DA ? await Yk.g.getItem(wk) : null, await Promise.all([Yk.g.removeItem(Tk), Yk.g.removeItem(wk)])), !Uk) return null;
      if ((null === (kk = Ck) || void 0 === kk ? void 0 : kk.at) !== Rk.at) throw new Error(Qk.b.replayNotKept.text);
      return {
        bytes: Ck.bytes,
        source: Ck.source
      }
    }
  },
  42563: (kk, Rk, jk) => {
    jk.d(Rk, {
      d: () => rk,
      e: () => Qk,
      i: () => Yk
    });
    const rk = [9];

    function Yk(kk) {
      return rk.includes(kk)
    }

    function Qk(kk) {
      return null !== kk && kk >= 3 && kk < rk[0]
    }
  },
  42556: (kk, Rk, jk) => {
    jk.d(Rk, {
      b: () => wk,
      e: () => Qk,
      i: () => Yk
    });
    const rk = [.25, .5, 1, 2, 4, 8, 16];

    function Yk(kk, Rk) {
      const jk = rk;
      let Yk = jk.indexOf(kk);
      return -1 === Yk && (Yk = jk.findIndex((Rk => Rk >= kk)), -1 === Yk && (Yk = jk.length - 1)), "up" === Rk ? jk[Math.min(Yk + 1, jk.length - 1)] : jk[Math.max(Yk - 1, 0)]
    }

    function Qk(kk) {
      return kk <= rk[0]
    }

    function wk(kk) {
      return kk >= rk[rk.length - 1]
    }
  },
  42042: (kk, Rk, jk) => {
    jk.d(Rk, {
      c: () => Uk,
      g: () => Qk,
      h: () => Ck,
      l: () => Tk,
      p: () => ck,
      r: () => Ek,
      u: () => yk
    });
    var rk = jk(29),
      Yk = jk(1802);
    const Qk = "clientGameKillfeedChanged";
    let wk = null;

    function Tk() {
      return (0, Yk.i)() ? null : wk
    }

    function ck() {
      rk.l.EA(Qk)
    }

    function yk(kk) {
      return wk = kk, ck(), () => {
        wk === kk && (wk = null, ck())
      }
    }
    const Uk = "clientGameHeldItemLabelChanged";
    let Ak = null;

    function Ck() {
      return (0, Yk.i)() ? null : Ak
    }

    function Ek(kk) {
      return Ak = kk, rk.l.EA(Uk), () => {
        Ak === kk && (Ak = null, rk.l.EA(Uk))
      }
    }
  },
  41449: (kk, Rk, jk) => {
    jk.d(Rk, {
      b: () => Sk,
      d: () => pk,
      g: () => zk,
      i: () => Fk
    });
    var rk = jk(41457),
      Yk = jk(10500),
      Qk = jk(10591),
      wk = jk(41465),
      Tk = jk(41470),
      ck = jk(41478),
      yk = jk(10928),
      Uk = jk(11073),
      Ak = jk(41487),
      Ck = jk(11295),
      Ek = jk(10343),
      Gk = jk(11519),
      Lk = jk(41495),
      Dk = jk(41504),
      bk = jk(11543),
      Bk = jk(41506),
      Ik = jk(41513),
      dk = jk(472);
    const lk = {
        redTeam: Qk.e,
        blueTeam: Dk.i,
        greenTeam: Ik.e,
        yellowTeam: bk.f,
        cyanTeam: ck.i,
        whiteTeam: Ek.faPlus,
        pinkTeam: Uk.d,
        grayTeam: Ak.f,
        blackTeam: Lk.f,
        orangeTeam: Bk.i,
        lilacTeam: wk.f,
        purpleTeam: Ck.f,
        magentaTeam: Tk.e,
        brownTeam: rk.f,
        limeTeam: Yk.faBolt,
        lightGrayTeam: yk.f,
        lightBlueTeam: Gk.g
      },
      Sk = Object.fromEntries(Object.values(lk).map((kk => [qk(kk), kk])));

    function qk(kk) {
      return `team-${kk.iconName}`
    }
    const nk = new Map;
    for (const [Hk, Zk] of Object.entries(lk)) {
      const kk = qk(Zk),
        Rk = dk.B[Hk];
      Rk && nk.set(Rk.toLowerCase(), {
        icon: kk,
        mainRGB: "transparent",
        chatTag: [],
        nameTag: {
          iconRGB: "white",
          iconShadowRGB: "black"
        },
        visible: !0
      })
    }
    let Kk = !1;
    const ak = new Set;

    function pk(kk) {
      if (kk !== Kk) {
        Kk = kk;
        for (const kk of ak) kk()
      }
    }

    function zk(kk) {
      var Rk;
      return "string" === typeof kk && Kk && null !== (Rk = nk.get(kk.toLowerCase())) && void 0 !== Rk ? Rk : null
    }

    function Fk(kk) {
      return ak.add(kk), () => {
        ak.delete(kk)
      }
    }
  },
  13934: kk => {
    kk.exports = "data:image/png;base64,iVBORw0KGgoAAAANSUhEUgAAAAoAAAAICAYAAADA+m62AAAACXBIWXMAAAPoAAAD6AG1e1JrAAAAHklEQVR4nGNY3x/6nxjMQH2Fcyq8/hODaWA11d0IAPvLyX36T0UzAAAAAElFTkSuQmCC"
  },
  22033: kk => {
    kk.exports = "data:image/png;base64,iVBORw0KGgoAAAANSUhEUgAAAJUAAAC4CAYAAADqkK6nAAAAAXNSR0IArs4c6QAAAuxJREFUeJzt1jFOFHEchuEfxpqeaGusuYDhCpbewMbEwmNYmNBwA0quYLgAtaGF2HuBtVpEWHBNXnBXnqeanUzxT+bNtzMDsOl21nhm8eCnYBvd2c6zxzwFT8N9S7WYmfn0am9mZl6+2H2M87DhLi5/zMzM5/Pvy1u3GrJU5FYt1WJm5svB60c+Ctvo49dvy8urliwVuetL5RuKv7bqG8tSkXt+88afFurN+3czM7P/9sPDnIiNcHZy+Nvv06Pjlc9d9fJrqXxT0bu1VHexUE/Tzfd912JdZ6nIrb1UFop1WSpyoiInKnKiIicqcqIiJypyoiInKnKiIicqcqIiJypyoiInKnKiIicqcqIiJypyoiInKnKiIicqcqIiJypyoiInKnKiIicqcqIiJypyoiInKnKiIicqcqIiJypyoiInKnKiIicqcqIiJypyoiInKnKiIicqcqIiJypyoiInKnKiIicqcqIiJypyoiInKnKiIicqcqIiJypyoiInKnKiIicqcqIiJypyoiInKnKiIicqcqIiJypyoiInKnKiIicqcqIiJypyoiInKnKiIicqcqIiJypyoiInKnKiIicqcqIiJypyoiInKnKiIicqcqIiJypyoiInKnKiIicqcqIiJypyoiInKnKiIicqcqIiJypyoiInKnKiIicqcqIiJypyoiInKnKiIicqcqIiJypyoiInKnKiIicqcqIiJypyoiInKnKiIicqcqIiJypyoiInKnKiIicqcqIiJypyoiInKnKiIicqcqIiJypyoiInKnKiIicqcqIiJypyoiInKnKiIicqcqIit3ZUZyeHc3Zy+JBn4T9hqcg9X/fB06Pj337vv/2QH4bNs/x3uvn+72OpyO1cu17MzHx6tTczMy9f7P6L87BlLi5/zMzM5/Pvy1s7lorczop7i5mZLwevH/kobKOPX78tL69aslTkVi3Vkm8sbln1DXXzGUtF7r6lWlo8+CnYRne2Y6mAzfcTBsFAqM32XQcAAAAASUVORK5CYII="
  },
  23991: kk => {
    kk.exports = "data:image/png;base64,iVBORw0KGgoAAAANSUhEUgAAAAoAAAAKCAYAAACNMs+9AAAACXBIWXMAAAPoAAAD6AG1e1JrAAAAJUlEQVR4nGMwsIpkIAYz0FThfyjGymcgVSFMEJtCsBjJCgcgeABOGmAZtndiFgAAAABJRU5ErkJggg=="
  },
  24e3: kk => {
    kk.exports = "data:image/png;base64,iVBORw0KGgoAAAANSUhEUgAAAAoAAAAKCAYAAACNMs+9AAAACXBIWXMAAAPoAAAD6AG1e1JrAAAAJ0lEQVR4nGMwsIpkIAYzQBn/kTBWMQYsgtgwA+0UMuBTNIgU4g1wAE6xgffL0CuLAAAAAElFTkSuQmCC"
  },
  24007: kk => {
    kk.exports = "data:image/png;base64,iVBORw0KGgoAAAANSUhEUgAAAAoAAAAKCAYAAACNMs+9AAAACXBIWXMAAAPoAAAD6AG1e1JrAAAAJElEQVR4nGMwsIpkIAYzkKrwPxLGKsZAc4UMaJh8hdQPHoIKAboeZhN3YNlSAAAAAElFTkSuQmCC"
  },
  24013: kk => {
    kk.exports = "data:image/png;base64,iVBORw0KGgoAAAANSUhEUgAAAAoAAAAKCAYAAACNMs+9AAAACXBIWXMAAAPoAAAD6AG1e1JrAAAAMUlEQVR4nGMwsIpkIAYzoAn8R8MM2BSiK/qPrJiQov8wxWQrxMkm2USiPUNS8OANcADc3H37DfNNQQAAAABJRU5ErkJggg=="
  },
  24020: kk => {
    kk.exports = "data:image/png;base64,iVBORw0KGgoAAAANSUhEUgAAAAoAAAAKCAYAAACNMs+9AAAACXBIWXMAAAPoAAAD6AG1e1JrAAAAKElEQVR4nGMwsIpkIAYzIHH+48AMyApxKfoPU0yRQgZsYkNJIcEABwCQU3/5LLo7QwAAAABJRU5ErkJggg=="
  }
};
Object.freeze(modules);
for (const kk in modules) Object.freeze(modules[kk]);