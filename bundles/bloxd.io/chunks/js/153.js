export const id = 153;
export const ids = [153];
export const modules = {
  42745: (UU, jU, eU) => {
    eU.d(jU, {
      d: () => fU,
      h: () => LU,
      k: () => RU,
      o: () => zU,
      r: () => DU
    });
    var nU = eU(70),
      FU = eU(91),
      OU = eU(4093),
      pU = eU(42310),
      KU = eU(13010),
      TU = eU(2690),
      wU = eU(5045),
      qU = eU(1731),
      uU = eU(15),
      AU = eU(460),
      lU = eU(1424),
      JU = eU(1970),
      WU = eU(13018),
      aU = (eU(42295), eU(1435));
    const zU = Object.entries(OU.f),
      fU = 3e4;

    function tU() {
      return null === TU.gameBridge.untilState("players") ? TU.gameBridge.latest("players") : null
    }

    function HU(UU) {
      let jU = arguments.length > 1 && void 0 !== arguments[1] ? arguments[1] : tU();
      if ("all" === UU || TU.gameBridge.latest("connectedGame").replay) return zU.map((UU => {
        let [jU] = UU;
        return jU
      }));
      if (null === jU) return [];
      const eU = new Set;
      for (const OU of jU.ids) {
        var nU, FU;
        eU.add(null === (nU = jU.byId[OU]) || void 0 === nU || null === (FU = nU.cosmetics) || void 0 === FU ? void 0 : FU.profileEffect)
      }
      return zU.flatMap((UU => {
        let [jU] = UU;
        return eU.has(jU) ? [jU] : []
      }))
    }

    function DU(UU) {
      var jU;
      const eU = tU(),
        nU = HU(UU, eU).filter((UU => !(0, wU.m)((0, wU.c)(UU)))),
        FU = null === eU ? void 0 : function(UU) {
          var jU, eU, nU;
          return null === UU.localId ? void 0 : null !== (jU = null === (eU = UU.byId[UU.localId]) || void 0 === eU || null === (nU = eU.cosmetics) || void 0 === nU ? void 0 : nU.profileEffect) && void 0 !== jU ? jU : void 0
        }(eU),
        OU = null !== (jU = nU.find((UU => UU === FU))) && void 0 !== jU ? jU : nU[0];
      return void 0 === OU ? void 0 : zU.findIndex((UU => {
        let [jU] = UU;
        return jU === OU
      }))
    }

    function RU() {
      const [UU, jU] = (0, nU.useState)(null), eU = (0, nU.useRef)((() => {})), FU = (0, KU.l)("chat effect", (UU => {
        const nU = "all" === (0, qU.i)("chatWarm") ? "all" : "present",
          FU = (0, KU.i)(Object.values(pU.d), fU, {
            lowPriority: !0
          });
        let OU = "drew",
          TU = null,
          JU = !1,
          aU = !1,
          tU = !1,
          RU = !1,
          LU = !1;
        const SU = () => {
            var UU;
            if (RU) return;
            RU = !0;
            const jU = LU ? OU : 0 === HU(nU).length ? "found no effect worn" : "drew in the join's waits";
            (0, WU.G)("chat effect", jU, performance.now() - (null !== (UU = TU) && void 0 !== UU ? UU : performance.now()))
          },
          cU = () => {
            tU = !1, SU()
          },
          NU = () => {
            const UU = DU(nU);
            if (void 0 !== UU) return {
              index: UU,
              why: "worn"
            };
            const jU = function() {
              const UU = (0, lU.r)(uU.e.get("menuStack"));
              return UU === AU.q.CUSTOMISATION || UU === AU.q.COSMETIC_SHOP || UU === AU.q.SEASON_PASS
            }() ? function() {
              const UU = zU.findIndex((UU => {
                let [jU] = UU;
                return !(0, wU.m)((0, wU.c)(jU)) && !(0, wU.m)((0, wU.g)(jU))
              }));
              return -1 === UU ? void 0 : UU
            }() : void 0;
            return void 0 === jU ? void 0 : {
              index: jU,
              why: "menu"
            }
          },
          XU = () => {
            void 0 !== NU() ? (tU = !0, UU.whenIdle((eU => {
              const nU = NU();
              if (void 0 === nU) return eU(), void cU();
              const {
                index: FU,
                why: OU
              } = nU;
              "menu" === OU && SU();
              const pU = zU[FU][0],
                KU = performance.now();
              jU(FU);
              const TU = (0, wU.o)((0, wU.c)(pU));
              UU.afterFrames((() => {
                jU(null), TU(), eU(), LU = !0, RU && (0, WU.e)(pU, performance.now() - KU, OU), XU()
              }))
            }))) : cU()
          };
        eU.current = () => {
          !aU || tU || UU.over() || UU.paused() || XU()
        }, UU.whenShown((() => {
          tU = !1, aU = !1, jU(null), TU ??= performance.now(), FU.then((jU => {
            UU.over() || UU.paused() || aU || (JU || (JU = !0, OU = "decoded" === jU ? "drew" : "drew, its pictures timed out", (0, WU.i)(nU, HU("present"))), aU = !0, eU.current())
          }))
        }))
      }), {
        drawsOnShow: !0,
        keepsWatching: !0
      });
      return (0, nU.useEffect)((() => TU.gameBridge.subscribe("players", (() => {
        eU.current()
      }))), []), (0, JU.f)("appManagerUpdated|menuStack", (() => {
        eU.current()
      })), FU && null !== UU ? (0, aU.jsx)(LU, {
        index: UU
      }) : null
    }

    function LU(UU) {
      let {
        index: jU
      } = UU;
      const eU = zU[jU];
      if (void 0 === eU) return null;
      const [, nU] = eU;
      return (0, FU.createPortal)((0, aU.jsx)("div", {
        className: "ChatMessages ChatEffectPrewarm",
        "aria-hidden": !0,
        children: (0, aU.jsxs)("div", {
          className: "MessageWrapper ChatMsgSelectWrapper Still",
          children: [(0, aU.jsx)(nU, {
            className: "ChatMessageBackground",
            simple: !0
          }), (0, aU.jsx)("div", {
            className: "TextFromServer",
            children: (0, aU.jsx)("div", {
              className: "IndividualText",
              children: "Bloxd: gg"
            })
          })]
        })
      }), document.body)
    }
  },
  42310: (UU, jU, eU) => {
    eU.d(jU, {
      d: () => cU,
      e: () => NU
    });
    var nU = eU(70);
    const FU = eU.p + "static/media/aurora-cyan.ec10744a9576b86dd038.webp",
      OU = eU.p + "static/media/aurora-green.0b41aab0b7e9678f0336.webp",
      pU = eU.p + "static/media/aurora-ridge.12dfd899e33ef0a49cb4.webp",
      KU = eU.p + "static/media/aurora-violet.f36766b37636be583b9b.webp",
      TU = eU.p + "static/media/bee-comb.7ca584cc243d65315fda.webp",
      wU = eU.p + "static/media/candy-cane.6a2cb77dba454db36370.webp",
      qU = eU.p + "static/media/halloween-bat-body.c7f8ffdc73eac142abf1.webp",
      uU = eU.p + "static/media/halloween-bat-wing.5fad5ac68a247a29cde5.webp",
      AU = eU.p + "static/media/halloween-bat-wing-right.e368a95cf9a625d68f64.webp",
      lU = eU.p + "static/media/halloween-hills-far.2a9db4b21c8e60356203.webp",
      JU = eU.p + "static/media/halloween-hills-near.443ece8fd230d5e58b49.webp",
      WU = eU.p + "static/media/halloween-manor.1e8ae22e6cf85dde79ba.webp",
      aU = eU.p + "static/media/halloween-manor-windows.8bf88979cc65bdb11fd8.webp",
      zU = eU.p + "static/media/halloween-tree.b09fcecbb3f005e2c89b.webp",
      fU = eU.p + "static/media/jingle-bell.d1f586c0008cb19f7204.webp",
      tU = eU.p + "static/media/jingle-bow.cd2ff75c6d839193e012.webp",
      HU = eU.p + "static/media/jingle-garland.1e97cfec72bb6e69b661.webp",
      DU = eU.p + "static/media/jingle-mistletoe.e2757cc6799a79cd9b66.webp",
      RU = eU.p + "static/media/snowflakes-crystal.aab354c65c8b77c0fab3.webp";
    var LU = eU(3332),
      SU = eU(2219);
    const cU = {
      "aurora-cyan": FU,
      "aurora-green": OU,
      "aurora-ridge": pU,
      "aurora-violet": KU,
      "bee-comb": TU,
      "candy-cane": wU,
      "halloween-bat-body": qU,
      "halloween-bat-wing": uU,
      "halloween-bat-wing-right": AU,
      "halloween-hills-far": lU,
      "halloween-hills-near": JU,
      "halloween-manor": WU,
      "halloween-manor-windows": aU,
      "halloween-tree": zU,
      "jingle-bell": fU,
      "jingle-bow": tU,
      "jingle-garland": HU,
      "jingle-mistletoe": DU,
      "snowflakes-crystal": RU
    };

    function NU() {
      (0, nU.useEffect)((() => {
        (0, SU.e)((() => {
          for (const UU of Object.values(cU))(0, LU.k)(UU)
        }))
      }), [])
    }
  },
  42245: (UU, jU, eU) => {
    eU.d(jU, {
      c: () => lz
    });
    eU(42236);
    var nU = eU(2557),
      FU = eU(70),
      OU = eU(1406),
      pU = eU.n(OU),
      KU = eU(3502),
      TU = eU(1970),
      wU = eU(2648),
      qU = eU(1435);

    function uU() {
      const UU = 2e3,
        [jU, eU] = (0, FU.useState)(null),
        [nU, OU] = (0, FU.useState)(null),
        uU = (0, FU.useRef)(null);
      (0, TU.f)("showBottomMessage", (jU => {
        let {
          message: eU,
          timeoutLength: nU = UU,
          type: FU
        } = jU;
        OU({
          message: eU,
          type: FU
        }), clearTimeout(uU.current), uU.current = setTimeout((() => {
          OU(null)
        }), nU)
      })), (0, TU.f)("hideBottomMessage", (UU => {
        OU((jU => (null === jU || void 0 === jU ? void 0 : jU.message) === UU ? null : jU))
      })), (0, TU.f)("showPermanentBottomMessage", (UU => {
        eU(UU)
      })), (0, FU.useEffect)((() => ((0, KU.d)((() => {
        eU(null)
      })), () => {
        clearTimeout(uU.current)
      })), []);
      const AU = nU || jU;
      return AU ? (0, qU.jsx)("div", {
        className: pU()("BottomScreenMessage", AU.type),
        children: (0, qU.jsx)(wU.c, {
          text: AU.message
        })
      }) : null
    }
    var AU = eU(39461),
      lU = eU(22),
      JU = eU(2690),
      WU = eU(2037),
      aU = eU(4348);

    function zU() {
      let UU;
      const jU = () => {
          clearTimeout(UU), UU = setTimeout((() => {
            JU.gameBridge.latest("connectedGame").replay || (lU.m.Au("kickedForAfk"), JU.gameBridge.send("leaveGame", {
              reloadPath: "/"
            }), (0, WU.navigatePreserveSearch)("/"))
          }), 3e5)
        },
        eU = () => {
          clearTimeout(UU)
        };
      return window.addEventListener("focus", eU), window.addEventListener("blur", jU), () => {
        window.removeEventListener("blur", jU), window.removeEventListener("focus", eU), clearTimeout(UU)
      }
    }
    var fU = eU(1468),
      tU = eU(42248),
      HU = eU(15),
      DU = eU(4340),
      RU = eU(32),
      LU = eU(1527);
    const SU = "SeenSurvivalTouchArm";

    function cU() {
      return (0, qU.jsx)("svg", {
        className: "TouchHand",
        viewBox: "0 0 64 64",
        "aria-hidden": !0,
        children: (0, qU.jsx)("path", {
          d: "M24 6c3 0 5 2 5 5v17l2-1c0-3 2-5 5-5s5 2 5 5l2-1c1-2 3-3 5-3 3 0 5 2 5 5l1 0c3 0 5 2 5 5v9c0 11-8 20-19 20h-4c-7 0-12-3-16-9L8 39c-2-3-1-6 2-7 2-1 5 0 6 2l3 4V11c0-3 2-5 5-5z",
          strokeWidth: "3",
          strokeLinejoin: "round"
        })
      })
    }
    const NU = (0, FU.memo)((function() {
      const {
        t: UU
      } = (0, LU.P)(), jU = (0, tU.o)(), [eU, nU] = (0, FU.useState)((() => !RU.g.getItem(SU))), OU = (0, FU.useRef)(0);
      if ((0, FU.useEffect)((() => {
          if (!eU || jU) return;
          RU.g.setItem(SU, !0);
          const UU = performance.now(),
            FU = setTimeout((() => {
              nU(!1)
            }), 9e3 - OU.current);
          return () => {
            clearTimeout(FU), OU.current += performance.now() - UU
          }
        }), [eU, jU]), !eU) return null;
      const KU = [
        ["Stick", UU("controls:touchCardMove")],
        ["Swipe", UU("controls:touchCardLook")],
        ["Hold", UU("controls:touchCardBreak")],
        ["Jump", UU("controls:touchCardJump")]
      ];
      return (0, qU.jsx)("div", {
        className: pU()("TouchControlsCard", {
          Covered: jU
        }),
        children: KU.map((UU => {
          let [jU, eU] = UU;
          return (0, qU.jsxs)("div", {
            className: "TouchCardTile",
            children: [(0, qU.jsxs)("div", {
              className: pU()("TouchCardPicture", jU),
              children: [(0, qU.jsx)("div", {
                className: "TouchCardMark"
              }), (0, qU.jsx)(cU, {})]
            }), (0, qU.jsx)("div", {
              children: eU
            })]
          }, jU)
        }))
      })
    }));
    var XU = eU(5099),
      oU = eU(2427),
      EU = eU(4070);

    function BU() {
      var UU;
      const jU = null === (UU = document.querySelector(".JoystickZone")) || void 0 === UU ? void 0 : UU.getBoundingClientRect();
      return jU && jU.width > 0 ? jU : new DOMRect(0, .4 * window.innerHeight, .45 * window.innerWidth, .6 * window.innerHeight)
    }
    const ZU = (0, FU.memo)((function() {
        const {
          t: UU
        } = (0, LU.P)(), jU = (0, tU.o)();
        (0, XU.e)();
        const [eU, nU] = (0, FU.useState)((() => RU.g.getItem(SU) ? null : "move")), OU = (0, FU.useRef)({
          step: eU,
          covered: jU
        });
        OU.current = {
          step: eU,
          covered: jU
        };
        const KU = null !== eU;
        (0, FU.useEffect)((() => {
          if (KU) return (0, EU.g)()
        }), [KU]), (0, FU.useEffect)((() => {
          if (!KU) return;
          const UU = new Map,
            jU = new Map,
            eU = eU => {
              if (OU.current.covered) return;
              const FU = BU();
              for (const wU of Array.from(eU.changedTouches)) {
                const eU = (pU = FU, KU = wU.clientX, TU = wU.clientY, KU >= pU.left && KU <= pU.right && TU >= pU.top && TU <= pU.bottom);
                jU.set(wU.identifier, {
                  x: wU.clientX,
                  onStick: eU
                }), "break" !== OU.current.step || eU || UU.set(wU.identifier, setTimeout((() => {
                  nU("done")
                }), 700))
              }
              var pU, KU, TU
            },
            FU = UU => {
              for (const eU of Array.from(UU.changedTouches)) {
                const UU = jU.get(eU.identifier);
                void 0 === UU || OU.current.covered || ("move" === OU.current.step && UU.onStick ? nU("look") : "look" === OU.current.step && !UU.onStick && Math.abs(eU.clientX - UU.x) > 30 && nU("break"))
              }
            },
            pU = eU => {
              for (const nU of Array.from(eU.changedTouches)) clearTimeout(UU.get(nU.identifier)), UU.delete(nU.identifier), jU.delete(nU.identifier)
            };
          return document.addEventListener("touchstart", eU, {
            passive: !0
          }), document.addEventListener("touchmove", FU, {
            passive: !0
          }), document.addEventListener("touchend", pU, {
            passive: !0
          }), document.addEventListener("touchcancel", pU, {
            passive: !0
          }), () => {
            document.removeEventListener("touchstart", eU), document.removeEventListener("touchmove", FU), document.removeEventListener("touchend", pU), document.removeEventListener("touchcancel", pU);
            for (const jU of UU.values()) clearTimeout(jU)
          }
        }), [KU]), (0, FU.useEffect)((() => {
          KU && !jU && RU.g.setItem(SU, !0)
        }), [KU, jU]);
        const [, TU] = (0, FU.useState)(0);
        if ((0, FU.useEffect)((() => {
            if ("move" !== eU) return;
            const UU = setInterval((() => {
              TU((UU => UU + 1))
            }), 500);
            return () => {
              clearInterval(UU)
            }
          }), [eU]), (0, FU.useEffect)((() => {
            if ("done" !== eU) return;
            const UU = setTimeout((() => {
              nU(null)
            }), 2500);
            return () => {
              clearTimeout(UU)
            }
          }), [eU]), null === eU) return null;
        const wU = {
            move: UU("controls:touchCoachMove"),
            look: UU("controls:touchCoachLook"),
            break: UU("controls:touchCoachBreak"),
            done: UU("controls:touchCoachDone")
          } [eU],
          uU = "move" === eU ? function() {
            var UU;
            const jU = null === (UU = document.querySelector(".JoystickBase")) || void 0 === UU ? void 0 : UU.getBoundingClientRect(),
              eU = jU && jU.width > 0 ? jU : BU();
            return {
              left: eU.right + 4 * (0, oU.getRemInPx)(),
              top: eU.top + eU.height / 2
            }
          }() : null;
        return (0, qU.jsxs)("div", {
          className: pU()("TouchControlsCoach", `Step-${eU}`, {
            Covered: jU
          }),
          children: ["done" !== eU && (0, qU.jsxs)("div", {
            className: "TouchCoachTarget",
            style: uU ? {
              left: uU.left,
              top: uU.top
            } : void 0,
            children: ["move" !== eU && (0, qU.jsx)("div", {
              className: "TouchCoachRipple"
            }), (0, qU.jsx)(cU, {})]
          }), (0, qU.jsxs)("div", {
            className: "TouchCoachLabel",
            children: ["done" !== eU && (0, qU.jsxs)("span", {
              className: "TouchCoachCount",
              children: [
                ["move", "look", "break"].indexOf(eU) + 1, "/3"
              ]
            }), wU]
          })]
        })
      })),
      rU = (0, FU.memo)((function() {
        const UU = (0, DU.h)("survivalOnboarding"),
          {
            isTouchScreen: jU
          } = (0, HU.p)(["isTouchScreen"]);
        return UU ? (0, qU.jsxs)(qU.Fragment, {
          children: [jU && "coach" === UU.touch && (0, qU.jsx)(ZU, {}), jU && "card" === UU.touch && (0, qU.jsx)(NU, {})]
        }) : null
      }));
    var YU = eU(2841);

    function IU(UU) {
      let {
        goals: jU
      } = UU;
      const {
        t: eU
      } = (0, LU.P)(), {
        steps: nU,
        current: FU
      } = jU, OU = nU.filter((UU => UU.done)).length, KU = nU[FU];
      return (0, qU.jsxs)("div", {
        className: pU()("StarterGoalsCard", {
          AllDone: void 0 === KU
        }),
        children: [(0, qU.jsxs)("div", {
          className: "StarterGoalsHeader",
          children: [(0, qU.jsx)("span", {
            children: eU("classicGame:starterGoalsTitle")
          }), (0, qU.jsxs)("span", {
            children: [OU, "/", nU.length]
          })]
        }), KU && (0, qU.jsxs)("div", {
          className: "StarterGoalsStep",
          children: [(0, qU.jsx)("div", {
            className: "StarterGoalsIcon",
            children: (0, qU.jsx)(YU.c, {
              itemName: KU.icon,
              amount: 0
            })
          }), (0, qU.jsxs)("div", {
            className: "StarterGoalsText",
            children: [(0, qU.jsx)("div", {
              children: eU(KU.textKey)
            }), (0, qU.jsx)("div", {
              className: "StarterGoalsHint",
              children: eU(KU.hintKey)
            })]
          })]
        }, KU.textKey)]
      })
    }
    var GU = eU(1863),
      hU = eU(1899);
    const VU = (0, FU.memo)((function() {
      return (0, XU.e)(), (0, qU.jsx)(yU, {})
    }));
    class yU extends FU.Component {
      constructor(UU) {
        super(UU), this.showQueue = [], this.slideDuration = 1, this.state = {
          showQueue: [],
          currState: null
        }, this.currMessage = null, this.justShowed = !1
      }
      componentDidMount() {
        this.sub = lU.m.subscribe("TopRightHelper", (UU => {
          this.showQueue.push(UU), this.setState({
            showQueue: this.showQueue
          })
        }))
      }
      componentWillUnmount() {
        lU.m.unsubscribe(this.sub), clearTimeout(this.slideOutTimeout), clearTimeout(this.hidingMessageTimeout)
      }
      componentDidUpdate(UU, jU) {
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
        let UU, jU, eU, nU, FU, OU = !0;
        if (this.state.showQueue.length > 0 && null === this.state.currState ? (this.currMessage = this.state.showQueue[0], this.justShowed = !0, UU = "slideIn") : "slideOut" === this.state.currState ? UU = "slideOut" : null === this.currMessage && (OU = !1), this.currMessage) {
          const OU = this.currMessage.color || "rgb(102, 102, 102)";
          jU = {
            width: this.currMessage.width || "250px",
            height: this.currMessage.height || "70px",
            animation: "1s " + ("slideOut" === UU ? "HelperSlideKeyFrameReverse" : "HelperSlideKeyFrame")
          }, eU = {
            backgroundColor: OU
          }, nU = {
            animation: "2s " + ("slideOut" === UU ? "CloseNotification" : "ExpandNotification")
          }, FU = {
            fontSize: this.currMessage.fontSize || "16px",
            animation: "2s " + ("slideOut" === UU ? "textDisappear" : "textAppear")
          }
        }
        return OU ? (0, qU.jsxs)("div", {
          className: "TopRightHelperBox",
          style: {
            ...jU
          },
          children: [(0, qU.jsx)("div", {
            className: "LeftSide",
            style: eU,
            children: (0, qU.jsx)(hU.c, {
              name: this.currMessage.icon,
              className: `fa-${this.currMessage.iconSizeMult||3}x HelperIcon`
            })
          }), (0, qU.jsx)("div", {
            className: "RightSide",
            style: nU,
            children: (0, qU.jsx)("div", {
              className: "HelperText",
              style: FU,
              children: this.currMessage.text
            })
          })]
        }) : null
      }
    }
    var iU = eU(4031),
      gU = eU(10352),
      QU = eU(2934),
      CU = eU(13049),
      mU = eU(6612),
      kU = eU(474),
      sU = eU(460),
      bU = eU(2850),
      MU = eU(2742);
    const xU = -2;
    var vU = eU(39390),
      PU = eU(1908);
    const dU = (UU, jU) => (null === UU || void 0 === UU ? void 0 : UU.idx) === jU ? UU.amount : null,
      Uj = (UU, jU) => {
        let eU = UU,
          nU = !1;
        for (const FU of jU) null !== FU && (nU = !0, eU > 0 && (eU -= FU));
        return {
          displayedAmt: eU,
          shown: !nU || eU > 0
        }
      };
    const jj = UU => {
      let {
        idx: jU
      } = UU;
      return (0, PU.v)() ? null : (0, qU.jsx)("div", {
        className: "HotbarItemNumber SmallTextBold",
        children: jU < 9 ? jU + 1 : 0
      })
    };

    function ej(UU) {
      let {
        idx: jU,
        draggedInfo: eU,
        specialItemInfo: nU,
        craftFlyHoldbackInfo: FU,
        ...OU
      } = UU;
      const pU = jU === xU ? nU : null;
      return (0, qU.jsx)(nj, {
        idx: jU,
        draggedHeld: dU(eU, jU),
        specialHeld: dU(nU, jU),
        craftHeld: dU(FU, jU),
        specialName: null === pU || void 0 === pU ? void 0 : pU.name,
        specialAmount: null === pU || void 0 === pU ? void 0 : pU.amount,
        specialAttributes: null === pU || void 0 === pU ? void 0 : pU.attributes,
        ...OU
      })
    }
    const nj = (0, FU.memo)((function(UU) {
      var jU, eU, nU;
      let {
        idx: FU,
        setHovered: OU,
        pointerDown: KU,
        pointerUp: TU,
        draggedHeld: wU,
        specialHeld: uU,
        craftHeld: AU,
        specialName: lU,
        specialAmount: WU,
        specialAttributes: aU,
        defaultIconB64: zU = null,
        variation: fU,
        isSelected: tU = !1,
        hotbarHighlighted: HU = !1,
        hoverDisabled: DU = !1,
        showNumber: RU = !1,
        showNewDot: LU = !1
      } = UU;
      const SU = (0, MU.h)("inventory", (UU => FU === xU ? null : (0, vU.k)(UU, FU)));
      let cU, NU, XU, oU;
      if (FU === xU) void 0 !== lU && (cU = lU, XU = WU, oU = aU);
      else if (SU) {
        var EU;
        cU = SU.name, NU = SU.icon, XU = null !== (EU = SU.amount) && void 0 !== EU ? EU : 0, oU = SU.attributes
      }
      const BU = null === (jU = oU) || void 0 === jU || null === (eU = jU.customAttributes) || void 0 === eU ? void 0 : eU.enchantmentTier,
        ZU = (0, bU.h)(oU),
        {
          displayedAmt: rU,
          shown: IU
        } = Uj(XU, [wU, uU, AU]),
        GU = cU && IU,
        hU = void 0 !== fU && function(UU, jU) {
          const {
            enchantable: eU,
            salvageable: nU
          } = JU.gameBridge.latest("stationItems");
          return "Enchanting Table" === UU ? !0 === eU[jU] : "Salvaging Table" === UU && !0 === nU[jU]
        }(fU, cU);
      return (0, qU.jsxs)("div", {
        className: pU()("InvenItem", {
          Highlighted: GU && hU,
          Selected: tU,
          HotbarHighlighted: HU,
          HoverDisabled: DU
        }),
        onPointerEnter: () => {
          null === OU || void 0 === OU || OU(!0)
        },
        onPointerLeave: () => {
          null === OU || void 0 === OU || OU(!1)
        },
        onPointerDown: KU,
        onPointerUp: TU,
        "data-inven-idx": FU,
        children: [GU && (0, qU.jsx)(YU.c, {
          itemName: null !== (nU = NU) && void 0 !== nU ? nU : cU,
          amount: rU,
          enchantmentTier: BU,
          bar: ZU
        }), GU && LU && (0, qU.jsx)("div", {
          className: "InvenItemNewDot"
        }), RU && (0, qU.jsx)(jj, {
          idx: FU
        }), zU && !GU && (0, qU.jsx)("div", {
          className: "InvenItemUnfilled",
          style: {
            backgroundImage: `url(${zU})`
          }
        })]
      })
    }));
    var Fj = eU(12838),
      Oj = eU(42257);

    function pj(UU) {
      var jU, eU, nU, OU;
      let {
        slotIdx: KU
      } = UU;
      const uU = (0, MU.h)("hotbar", (UU => {
          var jU;
          return null !== (jU = UU.items[KU]) && void 0 !== jU ? jU : null
        })),
        AU = (0, MU.h)("hotbar", (UU => UU.ammo)),
        [lU, JU] = (0, FU.useState)(!1),
        WU = (0, FU.useRef)(null),
        [aU, zU] = (0, FU.useState)(null),
        [fU, tU] = (0, FU.useState)(null),
        HU = (0, DU.d)("maxAuraLevel"),
        RU = (0, mU.g)(),
        LU = (0, iU.c)(),
        SU = (0, FU.useCallback)((() => {
          if (clearTimeout(WU.current), uU) {
            var UU, jU, eU, nU;
            const KU = uU.displayName,
              TU = [],
              wU = Array.isArray(KU) ? KU : [KU],
              qU = {
                fontStyle: null !== (UU = uU.attributes.customAttributes) && void 0 !== UU && UU.author ? "italic" : "normal"
              };
            for (const UU of wU) UU.str ? TU.push(UU) : TU.push({
              str: UU,
              style: qU
            });
            if (null !== (jU = uU.attributes.customAttributes) && void 0 !== jU && jU.enchantments) {
              TU.push(" ");
              const UU = Object.entries(uU.attributes.customAttributes.enchantments).sort(((UU, jU) => jU[1] - UU[1])),
                jU = uU.attributes.customAttributes.enchantmentData;
              for (const [eU, nU] of UU) {
                var FU, OU;
                const UU = null !== (FU = null === jU || void 0 === jU || null === (OU = jU[eU]) || void 0 === OU ? void 0 : OU.icon) && void 0 !== FU ? FU : `${eU} Enchantment`;
                var pU;
                if (nU < 4)
                  for (let jU = 0; jU < nU; jU++) TU.push({
                    icon: UU,
                    style: {
                      fontSize: "1.5em"
                    }
                  });
                else TU.push({
                  icon: UU,
                  style: {
                    fontSize: "1.5em"
                  }
                }), TU.push(null !== (pU = (0, kU.N)(nU)) && void 0 !== pU ? pU : nU.toString())
              }
            }
            zU(TU), tU(null !== (eU = null === (nU = uU.attributes.customAttributes) || void 0 === nU ? void 0 : nU.enchantmentTier) && void 0 !== eU ? eU : null)
          } else zU(null), tU(null);
          JU(!0), LU();
          const KU = null === uU || void 0 === uU ? void 0 : uU.attributes.customAttributes;
          void 0 === (null === KU || void 0 === KU ? void 0 : KU.shotsLeft) && (WU.current = setTimeout((() => {
            JU(!1)
          }), 2e3))
        }), [null === uU || void 0 === uU ? void 0 : uU.name, KU, null === uU || void 0 === uU ? void 0 : uU.instance, null === uU || void 0 === uU ? void 0 : uU.displayName]);
      (0, FU.useEffect)((() => (SU(), () => {
        clearTimeout(WU.current), JU(!1)
      })), [null === uU || void 0 === uU ? void 0 : uU.name, KU, null === uU || void 0 === uU ? void 0 : uU.instance, SU]);
      const cU = null === uU || void 0 === uU || null === (jU = uU.attributes.customAttributes) || void 0 === jU ? void 0 : jU.shotsLeft,
        NU = void 0 === cU ? null : (0, qU.jsx)("div", {
          className: "SelectedItemShotsLeft",
          children: `${cU}|${uU.requiresAmmo?`${AU}x${uU.clipSize}`:uU.clipSize}`
        }),
        XU = (0, Fj.k)();
      (0, TU.f)(Oj.e, LU);
      const oU = uU && null !== (eU = null === (nU = (0, Oj.i)()) || void 0 === nU ? void 0 : nU(uU)) && void 0 !== eU ? eU : null;
      return (0, qU.jsx)(qU.Fragment, {
        children: lU && uU && !XU.showing && !RU ? (0, qU.jsxs)("div", {
          className: pU()("SelectedItemName SmallTextBold", {
            NoAuraBar: 0 === HU,
            Enchanted: null !== fU
          }),
          style: {
            "--enchantmentColour": null !== (OU = kU.mb[fU]) && void 0 !== OU ? OU : kU.mb.None,
            "--duration": fU ? (0, kU.gb)(fU) + "s" : void 0
          },
          children: [oU, null === oU && fU && (0, qU.jsxs)("div", {
            className: "SelectedItemNameGradient",
            children: [(0, qU.jsx)(wU.c, {
              text: aU
            }), NU]
          }), null === oU && (0, qU.jsxs)("div", {
            className: "SelectedItemNameNormal",
            children: [(0, qU.jsx)(wU.c, {
              text: aU
            }), NU]
          })]
        }) : null
      })
    }
    let Kj = 0;

    function Tj() {
      return Kj += 1, Kj
    }

    function wj(UU, jU) {
      let eU = 0;
      for (const nU of UU) "ingredient" !== nU.kind && nU.bw === jU && (eU += nU.amount);
      return eU > 0 ? {
        idx: jU,
        amount: eU
      } : null
    }

    function qj(UU) {
      var jU, eU;
      let {
        anim: nU,
        onComplete: OU
      } = UU;
      const KU = null !== (jU = nU.delayMs) && void 0 !== jU ? jU : 0,
        TU = null !== (eU = nU.durationMs) && void 0 !== eU ? eU : 350,
        [wU, uU] = (0, FU.useState)(nU.from),
        [AU, lU] = (0, FU.useState)(0 === KU),
        [JU, WU] = (0, FU.useState)(!1),
        aU = (0, FU.useRef)(!1);
      return (0, FU.useEffect)((() => {
        let UU, jU;
        const eU = () => {
            aU.current = !0, lU(!0), UU = requestAnimationFrame((() => {
              jU = requestAnimationFrame((() => {
                uU({
                  x: nU.to.x,
                  y: nU.to.y
                }), WU(!0)
              }))
            }))
          },
          FU = aU.current ? 0 : KU;
        let pU;
        FU > 0 ? pU = setTimeout(eU, FU) : eU();
        const wU = setTimeout((() => {
          OU(nU.id)
        }), FU + TU + 50);
        return () => {
          clearTimeout(pU), cancelAnimationFrame(UU), cancelAnimationFrame(jU), clearTimeout(wU)
        }
      }), [nU.id, nU.to.x, nU.to.y, OU, KU, TU]), (0, qU.jsx)("div", {
        className: pU()("CraftItemFlyAnimation", {
          Ingredient: "ingredient" === nU.kind,
          Waiting: !AU,
          Arrived: JU
        }),
        style: {
          left: wU.x,
          top: wU.y,
          "--fly-duration": `${TU}ms`
        },
        children: (0, qU.jsx)(YU.c, {
          itemName: nU.itemName,
          amount: nU.amount
        })
      })
    }
    var uj = eU(1414),
      Aj = eU(1424),
      lj = eU(783),
      Jj = eU(6545),
      Wj = eU(6554);
    var aj = eU(13167),
      zj = eU(4478),
      fj = eU(13140),
      tj = eU(13155),
      Hj = eU(13161);
    var Dj = eU(13142),
      Rj = eU(1466);
    const Lj = "--touch-hotbar-moved-keys-reach";

    function Sj(UU) {
      var jU, eU, nU;
      const FU = UU.documentElement,
        OU = FU.classList,
        pU = null === (jU = UU.querySelector(".HotBarContainer.Touch .TouchInventoryKeys")) || void 0 === jU ? void 0 : jU.closest(".BottomMiddleElements"),
        KU = UU.querySelector(".EntireInventoryWrapper"),
        TU = null === KU || void 0 === KU ? void 0 : KU.querySelector(".Inventory");
      if (!OU.contains("TouchHotbar") || !OU.contains("TouchHotbarKeysAbove") || !fj.n.some((UU => OU.contains(UU))) || null === pU || void 0 === pU || !pU.classList.contains("TouchInventoryOpen") || !KU || !TU || !1 !== (null === (eU = UU.defaultView) || void 0 === eU || null === (nU = eU.matchMedia) || void 0 === nU ? void 0 : nU.call(eU, Rj.g).matches)) return void FU.style.removeProperty(Lj);
      const wU = FU.style.getPropertyValue(Lj);
      FU.style.setProperty(Lj, "0px");
      const qU = TU.getBoundingClientRect();
      if (0 === qU.width) return void("" === wU ? FU.style.removeProperty(Lj) : FU.style.setProperty(Lj, wU));
      const uU = Array.from(pU.querySelectorAll(".HotBarContainer.Touch .TouchInventoryKey")),
        AU = uU.filter((UU => UU.hasAttribute("data-pressing"))).map((UU => {
          const jU = UU.style.transform;
          return UU.style.transform = "none", {
            key: UU,
            own: jU
          }
        })),
        lU = uU.map(Dj.f).filter((UU => null !== UU));
      for (const {
          key: JU,
          own: WU
        }
        of AU) JU.style.transform = WU;
      FU.style.setProperty(Lj, `${function(UU,jU,eU){const nU=UU.filter((UU=>UU.left<jU.right+fj.c&&UU.right>jU.left-fj.c));if(0===nU.length)return 0;const FU=Math.min(...nU.map((UU=>UU.top)));return Math.max(0,Math.ceil(eU-FU))}(lU,qU,KU.getBoundingClientRect().bottom)}px`)
    }
    var cj = eU(1629),
      Nj = eU(39429),
      Xj = eU(39405),
      oj = eU(4375);
    const Ej = new Set(["inventory", "ironChestPasskeyInput"]);
    var Bj = eU(6778),
      Zj = eU(2959);
    const rj = Object.keys({
        idx: !0,
        name: !0,
        attributes: !0,
        amount: !0
      }),
      Yj = Object.keys({
        draggedInfo: !0,
        specialItemInfo: !0,
        setHovered: !0,
        pointerDown: !0,
        pointerUp: !0,
        variation: !0,
        craftFlyAnims: !0
      });
    let Ij = null;

    function Gj() {
      var UU, jU;
      return null !== (UU = null === (jU = Ij) || void 0 === jU ? void 0 : jU.state) && void 0 !== UU ? UU : null
    }

    function hj(UU) {
      const jU = function(UU) {
          return Yj.flatMap((jU => {
            if ("draggedInfo" !== jU && "specialItemInfo" !== jU) return [UU[jU]];
            const eU = UU[jU];
            return [eU, ...rj.map((UU => null === eU || void 0 === eU ? void 0 : eU[UU]))]
          }))
        }(UU),
        eU = null === Ij || (nU = Ij.key, FU = jU, !nU.every(((UU, jU) => Object.is(UU, FU[jU]))));
      var nU, FU;
      Ij = {
        state: UU,
        key: jU
      }, eU && lU.m.Au("inventoryDraggedItemUpdated", UU)
    }

    function Vj() {
      Ij = null
    }
    const yj = (0, FU.memo)((function() {
        const [UU, jU] = (0, FU.useState)(0), eU = (0, DU.h)("useFullInventory"), nU = (0, DU.d)("highlightedHotbarSlots"), {
          isTouchScreen: OU,
          deathScreenShown: KU
        } = (0, HU.p)(["isTouchScreen", "deathScreenShown"]), wU = (0, uj.l)(), uU = null !== wU && "inventory" !== wU, AU = (0, Zj.b)(), WU = function(UU, jU, eU) {
          return UU && !jU && !eU
        }(KU, AU, (0, Bj.j)()), aU = (0, aj.f)(), zU = OU && "above" === aU;
        ! function(UU, jU, eU) {
          (0, FU.useLayoutEffect)((() => {
            const nU = document.documentElement.classList;
            return UU && (nU.add("TouchHotbar"), nU.toggle("TouchHotbarKeysAbove", "above" === jU), nU.toggle("TouchHotbarBagOnly", "bagOnly" === jU), nU.toggle("TouchHotbarHasBag", eU)), (0, Jj.j)(), lU.m.Au(Wj.b), () => {
              nU.remove("TouchHotbar", "TouchHotbarKeysAbove", "TouchHotbarBagOnly", "TouchHotbarHasBag"), (0, Jj.j)(), lU.m.Au(Wj.b)
            }
          }), [UU, jU, eU])
        }(OU, aU, eU);
        const [fU, tU] = (0, gU.b)("changedHotbarUsingNumkeys", !0), RU = (0, MU.h)("hotbar", (UU => UU.selectedSlot)), LU = null !== RU && void 0 !== RU ? RU : UU, SU = (0, mU.m)(), cU = (0, iU.c)(), NU = (0, FU.useRef)(Gj()), XU = (0, TU.i)("pointerLockUpdate", Boolean(document.pointerLockElement));
        (0, TU.f)("inventoryDraggedItemUpdated", (UU => {
          NU.current = UU, cU()
        })), (0, FU.useEffect)((() => {
          const UU = Gj();
          UU !== NU.current && (NU.current = UU, cU())
        }), [cU]), (0, MU.b)("hotbarScrolled", (UU => {
          null === RU && EU(UU)
        })), (0, MU.b)("hotbarSlotRequested", (UU => {
          oU(UU), tU(!1)
        })), (0, MU.b)("numberKeyPressed", (() => {
          tU(!1)
        })), (0, MU.b)("hotbarDropRequested", (UU => {
          if (SU) return;
          const jU = JU.gameBridge.latest("hotbar").items[LU];
          if (jU) {
            var eU;
            const nU = UU && null !== (eU = jU.amount) && void 0 !== eU ? eU : 1;
            JU.gameBridge.send("removeInventoryItem", {
              slot: LU,
              amount: nU,
              drop: !0
            })
          }
        }));
        const oU = UU => {
            JU.gameBridge.send("selectHotbarSlot", UU), jU(UU)
          },
          EU = UU => {
            SU || oU((LU + UU + lj.k) % lj.k)
          };
        let BU, ZU = null,
          rU = null,
          YU = UU => UU => {},
          IU = UU => jU => {
            SU || oU(UU)
          },
          GU = UU => UU => {},
          hU = [];
        if (AU) {
          var VU;
          const UU = NU.current;
          if (null === UU || void 0 === UU || !UU.setHovered) return (0, qU.jsx)("div", {
            className: pU()("HotBarContainer", {
              Touch: OU,
              KeysAbove: zU
            }),
            children: (0, qU.jsx)("div", {
              className: "HotBar"
            })
          });
          ZU = UU.draggedInfo, rU = UU.specialItemInfo, YU = UU.setHovered, IU = UU.pointerDown, GU = UU.pointerUp, BU = UU.variation, hU = null !== (VU = UU.craftFlyAnims) && void 0 !== VU ? VU : []
        }
        return (0, qU.jsxs)("div", {
          className: pU()("HotBarContainer", {
            Touch: OU,
            PopupOpen: OU && uU,
            KeysAbove: zU
          }),
          children: [(0, qU.jsxs)("div", {
            className: pU()("HotBar", {
              HoverDisabled: XU
            }),
            children: [OU && (0, qU.jsx)(ij, {
              useFullInventory: eU,
              inventoryOpen: AU,
              bagHidden: WU
            }), !OU && (0, qU.jsxs)(qU.Fragment, {
              children: [(0, qU.jsx)("div", {
                className: "HotBarEndRoom"
              }), (0, qU.jsx)("div", {
                className: "HotBarFiller"
              })]
            }), (0, qU.jsx)("div", {
              className: "HotBarGameItemsContainer",
              children: new Array(10).fill(0).map(((UU, jU) => (0, qU.jsx)(ej, {
                idx: jU,
                draggedInfo: ZU,
                specialItemInfo: rU,
                craftFlyHoldbackInfo: wj(hU, jU),
                setHovered: YU(jU),
                pointerDown: IU(jU),
                pointerUp: GU(jU),
                variation: BU,
                isSelected: jU === LU,
                hotbarHighlighted: !0 === (null === nU || void 0 === nU ? void 0 : nU.includes(jU)),
                hoverDisabled: XU,
                showNumber: fU && !OU
              }, jU)))
            }), !OU && (0, qU.jsxs)(qU.Fragment, {
              children: [(0, qU.jsx)("div", {
                className: "HotBarFiller"
              }), (0, qU.jsxs)("div", {
                className: pU()("HotBarBagStack", {
                  NoBag: !eU
                }),
                children: [(0, qU.jsx)(gj, {
                  holdingItem: null !== ZU
                }), (0, qU.jsx)("div", {
                  className: pU()("HotBarItem ButtonHotBarItem BagButtonHotBarItem", {
                    HiddenButtonHotBarItem: !eU || WU
                  }),
                  onPointerDown: () => {
                    uj.d.toggleDialog("inventory")
                  },
                  children: (0, qU.jsx)(mj, {})
                })]
              })]
            })]
          }), (0, qU.jsx)(pj, {
            slotIdx: LU
          })]
        })
      })),
      ij = (0, FU.memo)((function(UU) {
        let {
          useFullInventory: jU,
          inventoryOpen: eU,
          bagHidden: nU
        } = UU;
        const OU = (0, DU.d)("maxAuraLevel"),
          KU = (0, FU.useRef)(null),
          TU = (0, mU.k)(),
          wU = (0, CU.d)() && !TU;
        return function(UU, jU, eU) {
            (0, FU.useLayoutEffect)((() => (document.documentElement.classList.toggle("TouchHotbarHasShop", jU), lU.m.Au(Wj.b), () => {
              document.documentElement.classList.remove("TouchHotbarHasShop")
            })), [jU]), (0, FU.useLayoutEffect)((() => {
              const jU = UU.current.closest(".BottomMiddleElements");
              return jU.classList.toggle("TouchInventoryOpen", eU), () => {
                jU.classList.remove("TouchInventoryOpen")
              }
            }), [UU, eU])
          }(KU, wU, eU),
          function(UU, jU, eU) {
            (0, FU.useLayoutEffect)((() => {
              var jU;
              const nU = null === (jU = UU.current) || void 0 === jU ? void 0 : jU.closest(".BottomMiddleElements");
              if (!nU || eU) return;
              const FU = document.querySelector(Hj.g),
                OU = document.querySelector(Hj.b),
                pU = new ResizeObserver((() => {
                  JU(!1)
                }));
              let KU = "";
              const TU = new MutationObserver((UU => {
                  const jU = (0, Hj.o)(UU[0].target);
                  jU !== KU && (KU = jU, JU(!1))
                })),
                wU = new MutationObserver((() => {
                  JU(!1)
                })),
                qU = () => {
                  pU.disconnect(), TU.disconnect(), wU.disconnect();
                  const UU = document.querySelector(Hj.f);
                  UU && wU.observe(UU, {
                    childList: !0
                  });
                  const jU = document.querySelector(".JoystickZone"),
                    eU = null === jU || void 0 === jU ? void 0 : jU.querySelector(".Joystick");
                  eU && (KU = (0, Hj.o)(eU), TU.observe(eU, {
                    attributes: !0,
                    attributeFilter: ["class", "style"]
                  }));
                  for (const FU of [jU, document.querySelector(".BottomRightElements"), nU, nU.querySelector(".HotBarGameItemsContainer"), ...(0, fj.z)(nU), ...nU.querySelectorAll(fj.k), ...document.querySelectorAll(Hj.k), UU]) FU && pU.observe(FU)
                };
              let uU = null,
                AU = !1;
              const JU = UU => {
                  AU ||= UU, uU ??= requestAnimationFrame((() => {
                    uU = null, AU && (AU = !1, qU()), (0, tj.e)(document)
                  }))
                },
                WU = new MutationObserver((() => {
                  JU(!0)
                }));
              WU.observe(nU, {
                childList: !0
              });
              for (const UU of (0, fj.A)(nU)) WU.observe(UU, {
                childList: !0,
                subtree: !0
              });
              WU.observe(FU, {
                childList: !0,
                subtree: !0
              }), WU.observe(OU, {
                childList: !0
              }), (0, tj.e)(document), qU();
              const aU = () => {
                  JU(!0)
                },
                zU = [(0, lU.q)(zj.g, aU), (0, lU.q)(Wj.b, aU)],
                fU = new MutationObserver((() => {
                  JU(!1)
                }));
              return UU.current && fU.observe(UU.current, {
                attributes: !0,
                attributeFilter: ["data-pressing"],
                subtree: !0
              }), () => {
                fU.disconnect(), null !== uU && cancelAnimationFrame(uU), pU.disconnect(), TU.disconnect(), wU.disconnect(), WU.disconnect();
                for (const UU of zU) UU()
              }
            }), [UU, jU, eU])
          }(KU, wU, eU),
          function(UU, jU) {
            (0, FU.useLayoutEffect)((() => {
              if (!jU || !UU.current) return;
              const eU = new ResizeObserver((() => {
                KU()
              }));
              let nU = null;
              const FU = () => {
                const UU = document.querySelector(".EntireInventoryWrapper .Inventory");
                return UU && UU !== nU && (nU = UU, eU.observe(UU)), null !== UU
              };
              let OU = null,
                pU = 0;
              const KU = () => {
                OU ??= requestAnimationFrame((() => {
                  OU = null;
                  const UU = FU();
                  Sj(document), !UU && ++pU < 60 && KU()
                }))
              };
              FU(), Sj(document), KU(), eU.observe(UU.current), window.addEventListener("resize", KU);
              const TU = [(0, lU.q)(zj.g, KU), (0, lU.q)(Wj.b, KU)];
              return () => {
                eU.disconnect(), window.removeEventListener("resize", KU);
                for (const UU of TU) UU();
                null !== OU && cancelAnimationFrame(OU), document.documentElement.style.removeProperty(Lj)
              }
            }), [UU, jU])
          }(KU, eU), (0, qU.jsxs)("div", {
            ref: KU,
            className: pU()("TouchInventoryKeys", {
              NoAuraBar: 0 === OU,
              InventoryOpen: eU
            }),
            children: [(0, qU.jsx)(gj, {
              touchKey: !0
            }), (0, qU.jsx)("div", {
              className: pU()("TouchInventoryKey BagKey", {
                Hidden: !jU,
                HiddenByDeathScreen: nU
              }),
              ...cj.e,
              children: (0, qU.jsx)(mj, {
                touchKey: !0
              })
            })]
          })
      })),
      gj = (0, FU.memo)((function(UU) {
        var jU, eU;
        let {
          touchKey: nU = !1,
          holdingItem: FU = !1
        } = UU;
        const OU = (0, CU.d)(),
          KU = (0, mU.k)(),
          TU = (0, Nj.f)(),
          wU = nU && null !== (jU = null === TU || void 0 === TU ? void 0 : TU.opens) && void 0 !== jU ? jU : null;
        return (0, qU.jsx)("div", {
          className: nU ? pU()("TouchInventoryKey ShopKey", {
            Hidden: !OU || KU,
            ShopKeyGlow: null !== wU
          }) : pU()("HotBarItem ButtonHotBarItem", {
            HiddenButtonHotBarItem: !OU
          }),
          ...nU ? cj.e : {},
          children: (0, qU.jsx)(QU.d, {
            icon: (0, kU.dc)(),
            noaAction: "OpenShop",
            touchPressOn: "pointerdown",
            onClick: () => {
              FU || (null !== wU ? lU.m.Au(Xj.j, wU) : OU && uj.d.openPage(sU.q.SHOP))
            },
            showTouchTutorialPubSubId: "showShopTouchTutorial",
            showRedDotPubSubId: "showShopIconRedDot",
            goldDot: null !== (eU = null === TU || void 0 === TU ? void 0 : TU.goldDot) && void 0 !== eU ? eU : null,
            touchIconPosition: "topleft"
          })
        })
      }));

    function Qj(UU) {
      let {
        player: jU
      } = UU;
      return jU.some((UU => null !== UU && kU.Qc.includes(UU.name)))
    }

    function Cj(UU) {
      UU.creative || RU.g.getItem("LogInInventoryRedDotTutorialComplete") || (Qj(UU) ? (lU.m.Au("RedDotOpenInventoryIcon", !0), lU.m.Au("TouchTutorialOpenInventoryIcon", !0)) : (lU.m.Au("RedDotOpenInventoryIcon", !1), lU.m.Au("TouchTutorialOpenInventoryIcon", !1)))
    }
    const mj = (0, FU.memo)((function(UU) {
      let {
        touchKey: jU = !1
      } = UU;
      return (0, FU.useEffect)((() => {
        (0, mU.e)() || Cj(JU.gameBridge.latest("inventory"))
      }), []), (0, MU.b)("inventory", (UU => {
        (0, mU.e)() || Cj(UU)
      })), (0, TU.f)("appManagerUpdated|menuStack", (UU => {
        "inventory" === (0, Aj.n)(UU) && !(0, mU.e)() && Qj(JU.gameBridge.latest("inventory")) && (RU.g.setItem("LogInInventoryRedDotTutorialComplete", !0), lU.m.Au("RedDotOpenInventoryIcon", !1), lU.m.Au("TouchTutorialOpenInventoryIcon", !1))
      })), jU ? (0, qU.jsx)(QU.d, {
        icon: "backpack",
        noaAction: "OpenInventory",
        touchPressOn: "pointerdown",
        onClick: () => {
          uj.d.toggleDialog("inventory")
        },
        showRedDotPubSubId: "RedDotOpenInventoryIcon",
        showTouchTutorialPubSubId: "TouchTutorialOpenInventoryIcon",
        touchIconPosition: "topleft"
      }) : (0, qU.jsx)("div", {
        className: "HotBarButton",
        onPointerDown: () => {
          uj.d.toggleDialog("inventory")
        },
        children: (0, qU.jsx)(QU.d, {
          icon: "backpack",
          noaAction: "OpenInventory",
          onPointerDown: UU => {
            uj.d.toggleDialog("inventory"), UU.stopPropagation()
          },
          showRedDotPubSubId: "RedDotOpenInventoryIcon",
          showTouchTutorialPubSubId: "TouchTutorialOpenInventoryIcon",
          touchIconPosition: "topleft"
        })
      })
    }));
    var kj = eU(6032),
      sj = eU(1921);
    const bj = (0, sj.g)((UU => UU.PadSneakChip));

    function Mj(UU) {
      const [jU, eU, nU] = function(UU) {
        const jU = parseInt(UU.substring(1), 16),
          eU = (jU >> 16) / 255,
          nU = (jU >> 8 & 255) / 255,
          FU = (255 & jU) / 255,
          OU = Math.max(eU, nU, FU),
          pU = Math.min(eU, nU, FU),
          KU = (OU + pU) / 2,
          TU = OU - pU;
        if (0 === TU) return [0, 0, KU];
        const wU = TU / (1 - Math.abs(2 * KU - 1));
        let qU;
        qU = OU === eU ? (nU - FU) / TU % 6 : OU === nU ? (FU - eU) / TU + 2 : (eU - nU) / TU + 4;
        return [(60 * qU + 360) % 360, wU, KU]
      }(UU), FU = 0 === eU ? 0 : Math.min(.6, eU + .03), OU = nU > .5 ? -1 : 1, pU = xj(nU + .09 * OU);
      return {
        panel: UU,
        slot: vj(jU, FU, pU),
        slotSelected: vj(jU, FU, xj(pU + .2 * OU)),
        slotUnavailable: vj(jU, FU, xj(nU + -.1 * OU))
      }
    }

    function xj(UU) {
      return Math.min(1, Math.max(0, UU))
    }

    function vj(UU, jU, eU) {
      const nU = (1 - Math.abs(2 * eU - 1)) * jU,
        FU = nU * (1 - Math.abs(UU / 60 % 2 - 1)),
        OU = eU - nU / 2;
      let pU;
      return pU = UU < 60 ? [nU, FU, 0] : UU < 120 ? [FU, nU, 0] : UU < 180 ? [0, nU, FU] : UU < 240 ? [0, FU, nU] : UU < 300 ? [FU, 0, nU] : [nU, 0, FU], "#" + pU.map((UU => function(UU) {
        return Math.round(255 * UU).toString(16).padStart(2, "0")
      }(UU + OU))).join("")
    }
    var Pj = eU(4354),
      dj = eU(39345),
      Ue = eU(39350);

    function je() {
      (0, FU.useEffect)((() => function(UU) {
        let jU = arguments.length > 1 && void 0 !== arguments[1] ? arguments[1] : Date.now,
          eU = null,
          nU = -1 / 0,
          FU = null;
        const OU = () => {
          FU = null;
          const OU = (0, dj.h)((0, Ue.e)());
          OU !== eU && (eU = OU, nU = jU(), UU(OU))
        };
        OU();
        const pU = (0, Ue.j)((() => {
          null === FU && (FU = setTimeout(OU, Math.max(0, nU + 500 - jU())))
        }));
        return () => {
          pU(), null !== FU && (clearTimeout(FU), FU = null)
        }
      }((UU => {
        JU.gameBridge.send("setServerCookie", {
          key: Pj.d,
          value: UU
        })
      }))), [])
    }
    var ee = eU(42260),
      ne = eU.n(ee),
      Fe = eU(7132),
      Oe = eU(113),
      pe = eU(819),
      Ke = eU(2228),
      Te = eU(2354),
      we = eU(2673),
      qe = eU(2948),
      ue = eU(5699),
      Ae = eU(42267),
      le = eU(42298),
      Je = eU(1995);

    function We(UU, jU) {
      for (let eU = 0; eU < UU.length; eU++)
        if (UU[eU].identifier === jU) return UU[eU];
      return null
    }

    function ae(UU, jU) {
      return null !== We(UU, jU)
    }
    var ze = eU(7073),
      fe = eU(1641);
    const te = ["touchstart", "touchend", "touchcancel"];
    const He = new class {
      constructor() {
        this.saved = null, this.touchesDown = 0, this.due = !1, this.settled = !1, this.countTouches = UU => {
          this.touchesDown = UU.touches.length, this.due && 0 === this.touchesDown && this.putBack()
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
          for (const UU of te) window.addEventListener(UU, this.countTouches, {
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
          x: UU,
          y: jU,
          viewportTop: eU,
          viewportLeft: nU
        } = this.saved, FU = window.visualViewport;
        if (window.scrollX === UU && window.scrollY === jU && FU.offsetTop === eU && FU.offsetLeft === nU || window.scrollTo(UU, jU), this.settled) {
          this.saved = null, this.settled = !1;
          for (const UU of te) window.removeEventListener(UU, this.countTouches, {
            capture: !0
          })
        }
      }
    };
    ze.b.onRelease((() => {
      He.keyboardSettled()
    }));
    var De = eU(12957),
      Re = eU(12955),
      Le = eU(1173);

    function Se() {
      const {
        t: UU
      } = (0, LU.P)(), [jU, eU] = (0, FU.useState)(!1), [nU, OU] = (0, FU.useState)(0), [KU, TU] = (0, FU.useState)(null), wU = (0, FU.useRef)(null), uU = (0, FU.useRef)(null), AU = (0, De.m)(), lU = (0, De.k)();
      (0, FU.useEffect)((() => {
        if (!jU) return;
        const UU = UU => {
          var jU;
          UU.target instanceof Node && null !== (jU = wU.current) && void 0 !== jU && jU.contains(UU.target) || eU(!1)
        };
        return document.addEventListener("pointerdown", UU, {
          capture: !0,
          passive: !0
        }), () => {
          document.removeEventListener("pointerdown", UU, {
            capture: !0
          })
        }
      }), [jU]), (0, FU.useEffect)((() => {
        const UU = nU - performance.now();
        if (!jU || UU <= 0) return;
        const eU = setTimeout((() => {
          OU(0)
        }), UU);
        return () => {
          clearTimeout(eU)
        }
      }), [jU, nU]), (0, FU.useLayoutEffect)((() => {
        var UU;
        const eU = uU.current,
          nU = wU.current;
        if (!jU || !eU || !nU) return void TU(null);
        const FU = () => {
          const UU = nU.getBoundingClientRect(),
            jU = window.innerWidth - 8 - UU.left;
          eU.style.maxWidth = `${jU>=256?jU:window.innerWidth-16}px`;
          const FU = Math.max(8, Math.min(UU.left, window.innerWidth - 8 - eU.offsetWidth));
          TU({
            above: UU.bottom + eU.offsetHeight + 8 > window.innerHeight && UU.top > window.innerHeight - UU.bottom,
            shiftPx: FU - UU.left
          })
        };
        FU();
        const OU = "undefined" === typeof ResizeObserver ? null : new ResizeObserver(FU);
        null === OU || void 0 === OU || OU.observe(null !== (UU = nU.closest(".Chat")) && void 0 !== UU ? UU : nU);
        const pU = (0, Le.q)(FU);
        return () => {
          null === OU || void 0 === OU || OU.disconnect(), pU()
        }
      }), [jU]);
      const JU = nU > performance.now();
      return (0, qU.jsxs)("div", {
        ref: wU,
        className: "QuickChat",
        children: [(0, qU.jsx)("button", {
          type: "button",
          className: pU()("QuickChatIconWrapper SmallTextLight", {
            Open: jU
          }),
          "aria-label": UU("touchKeys:quickChat"),
          "aria-expanded": jU,
          ...(0, Je.h)((() => {
            eU(!jU), OU(Re.j.nextClaimMs())
          }), "pointerup"),
          children: (0, qU.jsx)(hU.c, {
            name: "comment-smile",
            className: "QuickChatIcon"
          })
        }), jU && (0, qU.jsx)("div", {
          ref: uU,
          className: pU()("QuickChatMenu", {
            Above: null === KU || void 0 === KU ? void 0 : KU.above
          }),
          style: {
            left: (null === KU || void 0 === KU ? void 0 : KU.shiftPx) || void 0
          },
          role: "menu",
          children: AU.map(((UU, jU) => (0, qU.jsx)("button", {
            type: "button",
            role: "menuitem",
            className: pU()("QuickChatPhrase SmallTextLight", {
              Waiting: JU
            }),
            "data-replay-mask-text": void 0 !== lU[Re.g[jU]] || void 0,
            "aria-disabled": JU,
            ...(0, Je.h)((() => {
              var jU;
              Re.j.claim(performance.now()) ? (eU(!1), null === (jU = (0, Te.c)()) || void 0 === jU || jU.sendLine(UU)) : OU(Re.j.nextClaimMs())
            }), "pointerup"),
            children: (0, qU.jsx)("span", {
              className: "QuickChatPhraseText",
              children: UU
            })
          }, Re.g[jU])))
        })]
      })
    }
    var ce = eU(39101),
      Ne = eU(42310),
      Xe = eU(4327);
    const oe = eU(42419),
      Ee = ["enter", "t", "/"];

    function Be() {
      var UU, jU;
      (0, qe.d)();
      const eU = null !== (UU = null === (jU = (0, sj.f)()) || void 0 === jU ? void 0 : jU.getBoundButton("keyboardChannel")) && void 0 !== UU ? UU : null;
      return eU ? (0, qU.jsx)(we.e, {
        className: "ChatInputChannelGlyph",
        glyph: eU
      }) : null
    }

    function Ze() {
      const {
        t: UU
      } = (0, LU.P)(), {
        isTouchScreen: jU,
        isChatFoldedByPostMatch: eU
      } = (0, HU.p)(["isTouchScreen", "isChatFoldedByPostMatch"]), nU = (0, Zj.b)(), OU = jU && nU, KU = (0, PU.v)(), [uU, AU] = (0, FU.useState)(!1), lU = (0, FU.useRef)(uU), WU = (0, FU.useRef)(null), {
        messages: zU,
        reportedPlayers: fU,
        channel: tU
      } = (0, ue.m)(), DU = (0, FU.useRef)(0), RU = (0, FU.useRef)(""), SU = (0, FU.useRef)(null);
      var cU;
      cU = SU, (0, FU.useEffect)((() => {
        if (!(0, Oe.isIOS)()) return;
        const UU = cU.current;
        let jU = null;
        const eU = eU => {
            const nU = eU.changedTouches[0];
            jU = "none" === getComputedStyle(UU).pointerEvents ? {
              id: nU.identifier,
              y: nU.clientY
            } : null
          },
          nU = eU => {
            const nU = jU,
              FU = nU && We(eU.changedTouches, nU.id);
            FU && (eU.preventDefault(), UU.scrollBy({
              top: nU.y - FU.clientY,
              behavior: "instant"
            }), nU.y = FU.clientY)
          };
        return UU.addEventListener("touchstart", eU, {
          passive: !0
        }), UU.addEventListener("touchmove", nU, {
          passive: !1
        }), () => {
          UU.removeEventListener("touchstart", eU), UU.removeEventListener("touchmove", nU)
        }
      }), [cU]);
      const [NU, XU] = (0, FU.useState)(!1), [EU, BU] = (0, FU.useState)(!1), ZU = (0, FU.useRef)(NU), rU = (0, FU.useRef)(null), YU = (0, FU.useRef)(!1), IU = (0, FU.useRef)(null), GU = (0, FU.useRef)(null), VU = (0, FU.useRef)(null), yU = (0, FU.useRef)(CU);
      yU.current = CU;
      const iU = (0, aU.k)();

      function gU() {
        lU.current = !1, AU(!1), GU.current.blur()
      }

      function QU(UU) {
        ZU.current = UU, XU(UU)
      }

      function CU() {
        const UU = GU.current.value;
        GU.current.value = "", mU(UU)
      }

      function mU(UU) {
        (0, ue.k)(UU), (0, ce.g)(), DU.current = 0, QU(!1)
      }

      function sU(UU, jU) {
        0 === DU.current && (RU.current = GU.current.value);
        const eU = (0, ue.i)(DU.current + UU, jU);
        DU.current = eU.stepsBack, GU.current.value = 0 === eU.stepsBack ? RU.current : eU.text, setTimeout((() => {
          GU.current && GU.current.setSelectionRange(-1, -1)
        }), 0)
      }

      function bU() {
        let UU = arguments.length > 0 && void 0 !== arguments[0] && arguments[0];
        SU.current && (!UU && ZU.current || (SU.current.scrollTop = 1e5))
      }
      return (0, Fe.c)(!0, uU, "ChatComponent", !0), (0, FU.useEffect)((() => ((0, ce.s)(uU), () => {
          (0, ce.s)(!1)
        })), [uU]), (0, Ne.e)(), (0, TU.f)("appManagerUpdated|menuStack", (() => {
          (0, Ke.t)() && AU(!1)
        })), (0, FU.useEffect)((() => {
          GU.current.addEventListener("blur", (UU => {
            if (null === GU.current) return;
            Array.from(document.querySelectorAll(":hover")).some((UU => UU.classList.contains("ChatInputChannel") || UU.classList.contains("ChatMsgSelectWrapper"))) || ((0, Oe.isMobile)() && lU.current && "" !== GU.current.value && yU.current(), AU(!1))
          }));
          const UU = UU => {
            WU.current.contains(UU.target) || (0, Te.n)(UU.target) || AU(!1)
          };
          document.addEventListener("touchstart", UU, {
            capture: !0
          });
          const jU = UU => {
            (0, le.o)(UU.target) && (lU.current = !1, AU(!1))
          };
          document.addEventListener("mousedown", jU, {
            capture: !0
          });
          const eU = () => {
              clearTimeout(rU.current), QU(!0)
            },
            nU = () => {
              clearTimeout(rU.current), rU.current = setTimeout((() => {
                QU(!1), bU()
              }), 4e3)
            },
            FU = () => {
              document.pointerLockElement ? (AU(!1), BU(!0), YU.current = !1, QU(!1), bU()) : BU(!1)
            };
          SU.current.addEventListener("pointermove", (UU => {
            "touch" === UU.pointerType || YU.current || document.pointerLockElement || (YU.current = !0, clearTimeout(rU.current))
          })), SU.current.addEventListener("pointerleave", (UU => {
            "touch" !== UU.pointerType && (YU.current = !1, ZU.current && nU())
          })), SU.current.addEventListener("pointerdown", (UU => {
            "touch" === UU.pointerType || document.pointerLockElement || (YU.current = !0, eU())
          })), SU.current.addEventListener("wheel", (UU => {
            document.pointerLockElement || UU.deltaY >= 0 && Math.abs(SU.current.scrollTop) < 1 || (eU(), YU.current || (rU.current = setTimeout((() => {
              QU(!1)
            }), 4e3)))
          }), {
            passive: !0
          }), SU.current.addEventListener("touchstart", eU), SU.current.addEventListener("touchend", nU), SU.current.addEventListener("touchcancel", nU), document.addEventListener("pointerlockchange", FU);
          const OU = UU => {
            if (iU.shown && (lU.current || ! function(UU) {
                if ((0, oU.isTypingInInput)()) return !0;
                const jU = document.activeElement;
                return (jU instanceof HTMLButtonElement || "button" === (null === jU || void 0 === jU ? void 0 : jU.getAttribute("role"))) && ["Enter", " "].includes(UU.key)
              }(UU)) && !(0, Xe.l)(uj.d.stack()) && !JU.gameBridge.latest("connectedGame").replay)
              if (lU.current || !(0, Ke.t)()) {
                if (lU.current) {
                  if ("ArrowUp" === UU.code || "ArrowDown" === UU.code) return sU("ArrowUp" === UU.code ? 1 : -1, !1), void UU.stopPropagation();
                  if ("Tab" === UU.code) return ue.b.selectNextChannel(), UU.stopPropagation(), void UU.preventDefault();
                  if (UU.ctrlKey && re.includes(oe[UU.keyCode])) return UU.preventDefault(), void UU.stopPropagation()
                }
                if ([...Ee, "esc"].includes(ne()(UU)))
                  if ("esc" !== ne()(UU)) {
                    if (!lU.current || "/" !== ne()(UU)) {
                      if ("t" === ne()(UU)) {
                        if (lU.current) return void UU.stopPropagation();
                        UU.preventDefault()
                      }
                      lU.current && "" !== GU.current.value && yU.current(), UU.repeat || (lU.current || "/" === ne()(UU) && (GU.current.value = "/", UU.preventDefault()), AU(!lU.current))
                    }
                  } else lU.current && (AU(!1), UU.stopPropagation());
                else lU.current && UU.stopPropagation()
              } else Ee.includes(ne()(UU)) && !(0, Ke.F)() && (UU.preventDefault(), UU.stopPropagation(), (0, Ke.f)(UU))
          };
          document.addEventListener("keydown", OU, {
            capture: !0
          });
          const pU = SU.current;
          let KU = !1;
          const TU = new ResizeObserver((() => {
              KU && (KU = !1, bU())
            })),
            wU = () => {
              KU = !0, TU.unobserve(pU), TU.observe(pU)
            };
          IU.current = wU;
          const qU = new MutationObserver(wU);
          return qU.observe(pU, {
            childList: !0,
            subtree: !0
          }), () => {
            document.removeEventListener("keydown", OU, {
              capture: !0
            }), document.removeEventListener("touchstart", UU, {
              capture: !0
            }), document.removeEventListener("mousedown", jU, {
              capture: !0
            }), document.removeEventListener("pointerlockchange", FU), IU.current = null, qU.disconnect(), TU.disconnect(), clearTimeout(rU.current)
          }
        }), []), (0, Te.u)(GU, {
          open: () => {
            AU(!0)
          },
          close: () => {
            gU()
          },
          submit: () => {
            "" !== GU.current.value && CU(), gU()
          },
          stepHistory: () => {
            sU(1, !0)
          },
          sendLine: UU => {
            mU(UU), gU()
          },
          selectNextChannel: () => {
            ue.b.selectNextChannel()
          }
        }), (0, FU.useEffect)((() => {
          var UU;
          (lU.current = uU, GU.current) && (uU ? (DU.current = 0, GU.current.focus()) : (GU.current.blur(), null === (UU = IU.current) || void 0 === UU || UU.call(IU)))
        }), [uU]),
        function(UU, jU) {
          (0, FU.useLayoutEffect)((() => {
            if (!jU) return;
            ze.b.hold(), He.keyboardUp();
            const eU = UU.current.closest(".InGameHeaderAndChat"),
              nU = (0, fe.d)((UU => {
                let {
                  top: jU,
                  height: nU
                } = UU;
                eU.style.setProperty("--keyboard-top", `${jU+nU}px`)
              }));
            return () => {
              nU(), eU.style.removeProperty("--keyboard-top"), ze.b.release(), He.keyboardDown()
            }
          }), [UU, jU])
        }(WU, uU && jU), (0, qU.jsx)(qU.Fragment, {
          children: (0, qU.jsxs)("div", {
            ref: WU,
            className: pU()("Chat", {
              Chatting: uU,
              UnderTouchInventory: OU
            }),
            "data-camera-keeper": uU ? "" : void 0,
            children: [(0, qU.jsx)("div", {
              ref: SU,
              className: pU()("ChatMessages", {
                HideScrollbar: !NU && !uU,
                NoScrolling: !(0, Oe.isMobile)() && EU
              }),
              children: (0, qU.jsx)(Ae.b, {
                messages: zU,
                reportedPlayers: fU
              })
            }), (jU || eU) && !uU && !OU && (0, qU.jsxs)("div", {
              className: "ChatIcons",
              children: [(0, qU.jsx)("button", {
                type: "button",
                className: "ChatIconWrapper SmallTextLight",
                "aria-label": UU("general:chat"),
                ...(0, Je.h)((() => {
                  AU(!0), VU.current.style.display = "flex", (0, Oe.isIOS)() && GU.current.focus()
                }), "pointerup"),
                children: (0, qU.jsx)(hU.c, {
                  name: "comment-dots",
                  className: "ChatIcon"
                })
              }), jU && (0, qU.jsx)(Se, {})]
            }), (0, qU.jsxs)("div", {
              ref: VU,
              className: "ChatInputWrapper",
              style: {
                display: "" + (uU ? "flex" : "none")
              },
              children: [tU && (0, qU.jsx)("button", {
                type: "button",
                className: "ChatInputChannel",
                style: {
                  backgroundColor: tU.elementBgColor
                },
                onClick: UU => {
                  ue.b.selectNextChannel(), GU.current.focus()
                },
                children: (0, qU.jsx)("span", {
                  className: "SmallTextBold",
                  children: (0, qU.jsx)(wU.c, {
                    text: tU.elementContent
                  })
                })
              }), tU && KU && (0, qU.jsx)(Be, {}), (0, qU.jsx)("input", {
                className: "ChatInput",
                maxLength: kU.Sc,
                ref: GU,
                spellCheck: "false",
                autoComplete: "off",
                autoCorrect: "off",
                "aria-label": UU("general:chat"),
                placeholder: tU ? `${tU.channelName} Chat${"touchOnly"===(0,pe.d)()||KU?"":" [Tab]"}` : ""
              })]
            })]
          })
        })
    }
    const re = ["W", "S", "D", "N", "T", "<tab>", "0", "1", "2", "3", "4", "5", "6", "7", "8", "9", "<page-up>", "<page-down>", "B", "O", "H", "J", "F", "G", "J", "M", "<enter>", "L", "K", "E", "P", "R", "O", "U"];
    var Ye = eU(4301),
      Ie = eU(4307),
      Ge = eU(42421),
      he = eU(7849);
    const Ve = "AtFloatingSpot",
      ye = "--floating-stick-size";

    function ie(UU, jU, eU, nU) {
      UU.style.display = "";
      const FU = UU.offsetWidth,
        OU = UU.offsetHeight,
        pU = Math.min(Math.max((jU.left + jU.right) / 2 - FU / 2, 8), window.innerWidth - 8 - FU);
      let KU = jU.top - eU - OU;
      const TU = [...nU].sort(((UU, jU) => jU.top - UU.top));
      for (const wU of TU) pU < wU.right && pU + FU > wU.left && KU < wU.bottom && KU + OU > wU.top && (KU = wU.top - 8 - OU);
      return KU < 8 ? (UU.style.display = "none", null) : (UU.style.transform = `translate(${pU-jU.left}px, ${KU-jU.top}px)`, {
        left: pU,
        top: KU,
        right: pU + FU,
        bottom: KU + OU
      })
    }

    function ge(UU) {
      const jU = [];
      for (const eU of document.querySelectorAll(UU)) {
        const UU = eU.getBoundingClientRect();
        UU.width > 0 && "visible" === getComputedStyle(eU).visibility && jU.push(UU)
      }
      return jU
    }

    function Qe(UU, jU) {
      return UU.clientX >= jU.left - 8 && UU.clientX <= jU.right + 8 && UU.clientY >= jU.top - 8 && UU.clientY <= jU.bottom + 8
    }
    var Ce = eU(13099);
    const me = 1e3;
    class ke {
      constructor(UU) {
        this.deps = UU, this.phase = "idle", this.armTimer = null, this.suspended = !1
      }
      get locked() {
        return "locked" === this.phase
      }
      get offered() {
        return "armed" === this.phase || "ready" === this.phase
      }
      target(UU) {
        UU && "armed" === this.phase ? this.setPhase("ready") : UU || "ready" !== this.phase || this.setPhase("armed")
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
      hold(UU, jU) {
        this.suspended || (this.offered ? jU || this.setPhase("idle") : UU && "idle" === this.phase ? (this.setPhase("charging"), this.armTimer = setTimeout((() => {
          this.armTimer = null, this.onArm(), this.setPhase("armed")
        }), me)) : UU || "charging" !== this.phase || this.setPhase("idle"))
      }
      onArm() {}
      setPhase(UU) {
        null !== this.armTimer && (clearTimeout(this.armTimer), this.armTimer = null);
        const jU = this.phase;
        this.phase = UU, this.deps.onPhase(UU, jU)
      }
    }
    const se = 25 * Math.PI / 180,
      be = 45 * Math.PI / 180;
    class Me extends ke {
      constructor() {
        super(...arguments), this.speed = 0, this.armedSpeed = 0
      }
      get lockedSpeed() {
        return this.armedSpeed
      }
      move(UU, jU, eU) {
        this.speed = eU;
        const nU = Math.hypot(UU, jU),
          FU = nU > 0 ? Math.acos(Math.min(1, -jU / nU)) : Math.PI;
        this.hold(nU >= .8 && FU <= se, nU >= .5 && FU <= be)
      }
      onArm() {
        this.armedSpeed = this.speed
      }
    }
    var xe = eU(4399);

    function ve(UU) {
      return UU.animate([{
        strokeDashoffset: 1
      }, {
        strokeDashoffset: 0
      }], {
        delay: 400,
        duration: 600,
        fill: "forwards"
      })
    }
    const Pe = (0, FU.forwardRef)((function(UU, jU) {
      let {
        className: eU
      } = UU;
      const nU = "round" === (0, xe.rb)().hudShape;
      return (0, qU.jsx)("svg", {
        className: eU,
        viewBox: "0 0 100 100",
        preserveAspectRatio: "none",
        children: (0, qU.jsx)("rect", {
          ref: jU,
          x: "2",
          y: "2",
          width: "96",
          height: "96",
          rx: nU ? 48 : 0,
          pathLength: 1
        })
      })
    }));
    var de = eU(1666);

    function Un(UU, jU) {
      const eU = (0, FU.useRef)(jU);
      eU.current = jU;
      const nU = (0, FU.useRef)(UU);
      nU.current = UU, (0, FU.useEffect)((() => {
        if (!UU) return;
        const jU = UU => {
            eU.current(UU)
          },
          nU = () => {
            "hidden" === document.visibilityState && jU({
              cause: "hidden"
            })
          },
          FU = () => {
            jU({
              cause: "blur"
            })
          };
        let OU = window.innerWidth;
        const pU = () => {
            const UU = window.innerWidth !== OU;
            OU = window.innerWidth, jU({
              cause: "resize",
              widthChanged: UU
            })
          },
          KU = (0, de.s)((UU => {
            let {
              keepsMovement: eU
            } = UU;
            jU({
              cause: "unlock",
              keepsMovement: eU
            })
          }));
        return document.addEventListener("visibilitychange", nU), window.addEventListener("blur", FU), window.addEventListener("resize", pU), () => {
          KU(), document.removeEventListener("visibilitychange", nU), window.removeEventListener("blur", FU), window.removeEventListener("resize", pU)
        }
      }), [UU]), (0, MU.b)("localPlayerAliveSet", (() => {
        nU.current && eU.current({
          cause: "aliveSet"
        })
      }))
    }

    function jn(UU, jU) {
      const eU = (0, FU.useRef)(null),
        nU = (0, FU.useRef)(jU);
      return nU.current = jU, (0, FU.useEffect)((() => {
        if (!UU) return;
        const {
          create: jU,
          elementRef: FU,
          ringRef: OU,
          classPrefix: pU
        } = nU.current, KU = {
          charging: `${pU}Charging`,
          armed: `${pU}Armed`,
          ready: `${pU}Ready`,
          locked: `${pU}Locked`
        };
        let TU = null;
        const wU = jU({
          onPhase: (UU, jU) => {
            const eU = FU.current;
            if (null !== eU) {
              for (const [jU, nU] of Object.entries(KU)) eU.classList.toggle(nU, jU === UU);
              if ("charging" === UU) TU = ve(OU.current);
              else if ("idle" === UU) {
                var pU;
                null === (pU = TU) || void 0 === pU || pU.cancel(), TU = null
              }
              var wU, qU;
              if ("armed" === UU && "charging" === jU && nU.current.onArmed(), "ready" === UU && Ce.h.play("lockReady"), "locked" === UU) Ce.h.play("lockLocked"), null === (wU = (qU = nU.current).onLocked) || void 0 === wU || wU.call(qU);
              "locked" === jU && nU.current.onUnlocked()
            }
          }
        });
        return eU.current = wU, () => {
          wU.cancel(), eU.current = null
        }
      }), [UU]), Un(UU, (UU => {
        const jU = eU.current;
        if (null === jU) return;
        const {
          keptBehindMovementPanels: FU,
          resizeEnds: OU
        } = nU.current;
        "unlock" === UU.cause && UU.keepsMovement && FU || "resize" === UU.cause && !(OU && UU.widthChanged) ? jU.suspendArming() : jU.suspend()
      })), eU
    }
    const en = "data-joystick-tap";

    function nn(UU) {
      var jU, eU;
      const nU = null === (jU = (eU = UU).closest) || void 0 === jU ? void 0 : jU.call(eU, `[${en}]`);
      return nU instanceof HTMLElement ? nU : null
    }
    class Fn {
      constructor() {
        this.tap = null
      }
      get touchId() {
        var UU, jU;
        return null !== (UU = null === (jU = this.tap) || void 0 === jU ? void 0 : jU.id) && void 0 !== UU ? UU : null
      }
      land(UU, jU) {
        null === this.tap && (this.tap = {
          key: UU,
          id: jU.identifier,
          x: jU.clientX,
          y: jU.clientY
        }, (0, cj.i)(UU, !0))
      }
      slidFrom(UU) {
        const jU = this.tap,
          eU = jU ? UU.find((UU => UU.identifier === jU.id)) : void 0;
        return !eU || Math.hypot(eU.clientX - jU.x, eU.clientY - jU.y) <= 12 ? null : (this.end(!1), {
          identifier: jU.id,
          clientX: jU.x,
          clientY: jU.y
        })
      }
      end(UU) {
        const jU = this.tap;
        jU && (this.tap = null, (0, cj.i)(jU.key, !1), UU && jU.key.click())
      }
    }
    var On = eU(4474);

    function pn(UU, jU, eU) {
      const nU = function(UU, jU, eU) {
        const nU = eU.map((eU => ({
            left: Math.max(0, eU.left),
            top: Math.max(0, eU.top),
            right: Math.min(UU, eU.right),
            bottom: Math.min(jU, eU.bottom)
          }))).filter((UU => UU.right > UU.left && UU.bottom > UU.top)),
          FU = [...new Set([0, jU, ...nU.flatMap((UU => [UU.top, UU.bottom]))])].sort(((UU, jU) => UU - jU)),
          OU = [];
        for (let pU = 0; pU < FU.length - 1; pU++) {
          const jU = FU[pU],
            eU = FU[pU + 1],
            KU = nU.filter((UU => UU.top <= jU && UU.bottom >= eU)).map((UU => [UU.left, UU.right])).sort(((UU, jU) => UU[0] - jU[0]));
          let TU = 0;
          for (const [UU, nU] of KU) UU > TU && OU.push({
            left: TU,
            top: jU,
            right: UU,
            bottom: eU
          }), TU = Math.max(TU, nU);
          TU < UU && OU.push({
            left: TU,
            top: jU,
            right: UU,
            bottom: eU
          })
        }
        return OU
      }(UU, jU, eU);
      if (0 === nU.length) return 'path("M0 0Z")';
      if (1 === nU.length && 0 === nU[0].left && 0 === nU[0].top && nU[0].right === UU && nU[0].bottom === jU) return "";
      const FU = UU => Math.round(10 * UU) / 10;
      return `path("${nU.map((UU=>`M${FU(UU.left)} ${FU(UU.top)}H${FU(UU.right)}V${FU(UU.bottom)}H${FU(UU.left)}Z`)).join("")}")`
    }

    function Kn(UU, jU, eU) {
      let nU = arguments.length > 3 && void 0 !== arguments[3] ? arguments[3] : 16;
      const FU = [],
        OU = 2 * eU / nU;
      for (let pU = 0; pU < nU; pU++) {
        const nU = jU - eU + pU * OU,
          KU = nU + OU,
          TU = Math.min(Math.max(jU, nU), KU) - jU,
          wU = Math.sqrt(Math.max(0, eU * eU - TU * TU));
        FU.push({
          left: UU - wU,
          top: nU,
          right: UU + wU,
          bottom: KU
        })
      }
      return FU
    }
    var Tn = eU(13112);

    function wn(UU) {
      const jU = UU.getBoundingClientRect(),
        eU = {
          left: jU.left,
          top: jU.top,
          right: jU.right,
          bottom: jU.bottom
        },
        nU = (0, Ge.g)(UU);
      if (nU.whole) return [eU];
      const FU = function(UU) {
          const jU = UU.right - UU.left,
            eU = UU.bottom - UU.top,
            nU = Math.min(jU, eU) / 2,
            FU = (UU.left + UU.right) / 2,
            OU = (UU.top + UU.bottom) / 2;
          return jU >= eU ? [{
            left: UU.left + nU,
            top: UU.top,
            right: UU.right - nU,
            bottom: UU.bottom
          }, ...Kn(UU.left + nU, OU, nU), ...Kn(UU.right - nU, OU, nU)] : [{
            left: UU.left,
            top: UU.top + nU,
            right: UU.right,
            bottom: UU.bottom - nU
          }, ...Kn(FU, UU.top + nU, nU), ...Kn(FU, UU.bottom - nU, nU)]
        }(eU),
        OU = nU.keyBox;
      if (OU) {
        const UU = (eU.left + eU.right) / 2,
          jU = (eU.top + eU.bottom) / 2;
        FU.push({
          left: UU - OU.width / 2,
          top: jU - OU.height / 2,
          right: UU + OU.width / 2,
          bottom: jU + OU.height / 2
        })
      }
      return FU
    }

    function qn(UU) {
      const jU = UU.getBoundingClientRect();
      return 0 === jU.width && 0 === jU.height || "visible" !== getComputedStyle(UU).visibility ? [] : [(0, Tn.t)(jU, 44)]
    }

    function un(UU, jU) {
      (0, FU.useEffect)((() => {
        const eU = UU.current;
        if (!jU || !eU) return;
        const nU = () => {
          const UU = Array.from(document.querySelectorAll(".TouchComponentsButtons .TouchKeyHit, .TouchInteractHit")),
            jU = UU.find((UU => UU.classList.contains("TouchInteractHit")));
          jU !== FU && (FU && OU.unobserve(FU), FU = jU, jU && OU.observe(jU));
          const nU = Array.from(document.querySelectorAll(zj.c)),
            pU = [...UU.flatMap((UU => wn(UU))), ...nU.flatMap(qn)],
            KU = function(UU, jU) {
              const eU = jU.map((jU => ({
                left: jU.left - UU.left,
                top: jU.top - UU.top,
                right: jU.right - UU.left,
                bottom: jU.bottom - UU.top
              })));
              return pn(Math.ceil(UU.width), Math.ceil(UU.height), eU)
            }(eU.getBoundingClientRect(), pU);
          eU.style.clipPath !== KU && (eU.style.clipPath = KU)
        };
        let FU;
        const OU = new ResizeObserver((() => {
          nU()
        }));
        nU(), OU.observe(eU);
        const pU = eU.closest(".InGameUi"),
          KU = new MutationObserver(nU);
        pU && KU.observe(pU, {
          attributes: !0,
          attributeFilter: ["class", le.k]
        });
        const TU = [(0, lU.q)(Wj.b, nU), (0, lU.q)(zj.w, nU), (0, lU.q)(zj.g, nU)];
        return () => {
          OU.disconnect(), KU.disconnect();
          for (const UU of TU) UU();
          eU.style.clipPath = ""
        }
      }), [UU, jU])
    }
    var An = eU(7051);

    function Jn(UU) {
      let {
        onMove: jU,
        mode: eU,
        speedCurve: nU,
        autorun: OU = !1,
        keys: pU
      } = UU;
      const KU = (0, FU.useRef)(null),
        TU = (0, FU.useRef)(null),
        wU = (0, FU.useRef)(null),
        uU = (0, FU.useRef)(null),
        AU = (0, FU.useRef)(null),
        WU = (0, FU.useRef)(null),
        aU = (0, FU.useRef)(new Fn).current,
        zU = (0, FU.useRef)(null),
        fU = (0, FU.useRef)(null),
        tU = (0, FU.useRef)(null),
        DU = (0, FU.useRef)(!1),
        RU = (0, FU.useRef)({
          clientX: 0,
          clientY: 0
        }),
        {
          t: SU
        } = (0, LU.P)(),
        cU = (0, An.r)(eU),
        NU = (0, HU.p)(["notchSize"]).notchSize,
        XU = NU.left,
        oU = (0, FU.useRef)(16),
        EU = (0, On.f)(),
        [BU, ZU, rU] = "pinned" === eU ? (0, xe.o)("joystick") : (0, xe.G)(EU.hudElements, "joystick"),
        YU = "pinned" === eU ? null : EU.hudSafe,
        IU = Math.max(An.n, An.o * rU);
      un(TU, "pinned" !== eU);
      const GU = function(UU, jU, eU, nU, OU) {
        const pU = (0, FU.useRef)(null),
          KU = () => {
            clearInterval(pU.current), pU.current = null
          },
          TU = jn(UU, {
            create: UU => new Me(UU),
            elementRef: jU,
            ringRef: eU,
            classPrefix: "Autorun",
            keptBehindMovementPanels: !0,
            resizeEnds: !0,
            onArmed: OU,
            onLocked: () => {
              pU.current = setInterval((() => {
                JU.gameBridge.lookup("dropAhead", null) && (Ce.h.play("autorunLedgeStop"), TU.current.cancel())
              }), 100)
            },
            onUnlocked: () => {
              KU(), nU()
            }
          });
        return (0, FU.useEffect)((() => KU), []), TU
      }(OU, wU, zU, (() => {
        sU(), kU()
      }), (() => {
        VU(), null === tU.current && GU.current.suspend()
      }));

      function VU() {
        const UU = wU.current.getBoundingClientRect();
        tU.current = ie(fU.current, UU, 80, ge(`.TouchInventoryKey, .TouchSprintKey, ${zj.c}`)), DU.current = null !== tU.current && Qe(RU.current, tU.current)
      }

      function yU() {
        const {
          innerWidth: UU,
          innerHeight: jU
        } = window, eU = (0, zj.P)(YU, UU, jU, (0, zj.W)(NU, UU, jU), oU.current);
        return {
          left: eU[3],
          bottom: eU[2]
        }
      }

      function iU() {
        const {
          innerWidth: UU,
          innerHeight: jU
        } = window, eU = yU(), nU = XU * UU / 100 + eU.left, FU = KU.current.offsetHeight || jU, OU = ((0, Rj.h)(UU, jU) ? An.k : An.g) + eU.bottom;
        return {
          x: Math.min(UU - IU, Math.max(IU, nU + An.l + BU * UU)),
          y: Math.min(FU - IU, Math.max(IU, FU - OU + ZU * FU))
        }
      }

      function gU(UU) {
        wU.current.style.transform = `translate(${UU.x-IU}px, ${UU.y-IU}px)`
      }

      function QU(UU) {
        const jU = wU.current;
        jU.classList.add("Resting"), jU.classList.remove("AutorunHome"), jU.classList.toggle("Returning", UU), jU.style.display = "fixed_hidden" === eU ? "none" : "block", gU(iU())
      }

      function CU() {
        var UU;
        if (null !== (UU = GU.current) && void 0 !== UU && UU.locked) {
          const UU = wU.current;
          UU.classList.remove("Resting", "Returning"), UU.classList.add("AutorunHome"), UU.style.display = "block", gU(iU())
        } else QU(!1)
      }
      const mU = (0, FU.useRef)({
        rehomeFixed: CU,
        release: bU
      });

      function kU() {
        cU ? QU("fixed_shown" === eU) : "floating" === eU && (wU.current.style.display = "none"), jU({
          x: 0,
          y: 0
        })
      }

      function sU() {
        WU.current = null, AU.current = null, wU.current.classList.remove("Held"), uU.current.style.transform = "translate(-50%, -50%)"
      }

      function bU(UU) {
        sU();
        const eU = GU.current;
        UU && null !== eU && void 0 !== eU && eU.lift() ? jU({
          x: 0,
          y: -eU.lockedSpeed
        }) : (null === eU || void 0 === eU || eU.cancel(), kU())
      }

      function MU(UU) {
        var jU;
        if (null === (jU = GU.current) || void 0 === jU || jU.startTouch(), wU.current.classList.add("Held"), wU.current.classList.remove(Ve), "pinned" === eU) {
          const UU = wU.current.getBoundingClientRect();
          AU.current = {
            x: UU.left + UU.width / 2,
            y: UU.top + UU.height / 2
          }
        } else {
          AU.current = {
            x: UU.clientX,
            y: UU.clientY
          }, wU.current.classList.remove("Resting", "Returning", "AutorunHome"), wU.current.style.display = "block";
          const jU = KU.current.getBoundingClientRect();
          gU({
            x: UU.clientX - jU.left,
            y: UU.clientY - jU.top
          }), OU && (RU.current = {
            clientX: UU.clientX,
            clientY: UU.clientY
          }, VU())
        }
      }

      function xU(UU) {
        const eU = aU.slidFrom(Array.from(UU.touches));
        eU && null === WU.current && (WU.current = eU.identifier, MU(eU));
        const FU = Array.from(UU.touches).find((UU => UU.identifier === WU.current));
        if (null === AU.current || null === WU.current || (0, lj.I)(FU)) return;
        const OU = GU.current,
          pU = FU.clientX - AU.current.x,
          KU = FU.clientY - AU.current.y,
          TU = Math.hypot(pU, KU),
          wU = TU > 0 ? Math.min(1, IU / TU) : 0,
          qU = pU * wU,
          lU = KU * wU,
          JU = Math.hypot(qU, lU) / IU,
          zU = nU && JU > 0 ? nU(JU) / JU : 1;
        uU.current.style.transform = `translate(calc(-50% + ${qU}px), calc(-50% + ${lU}px))`;
        const fU = qU / IU,
          HU = lU / IU;
        if (jU({
            x: fU * zU,
            y: HU * zU
          }), null !== OU && null !== tU.current) {
          OU.move(fU, HU, JU * zU), RU.current = {
            clientX: FU.clientX,
            clientY: FU.clientY
          };
          const UU = DU.current;
          DU.current = Qe(FU, tU.current), DU.current !== UU && OU.target(DU.current)
        }
      }
      return mU.current = {
          rehomeFixed: CU,
          release: bU
        }, (0, FU.useLayoutEffect)((() => {
          if (!cU) return;
          const UU = () => {
            oU.current = (0, zj.$)(document)
          };
          UU(), null === WU.current && mU.current.rehomeFixed();
          const jU = () => {
              UU(), null === WU.current && mU.current.rehomeFixed()
            },
            eU = new ResizeObserver(jU);
          eU.observe(KU.current);
          const nU = (0, lU.q)(zj.g, jU),
            FU = wU.current;
          return () => {
            eU.disconnect(), nU(), FU.classList.remove("Resting", "Returning", "AutorunHome"), null === WU.current && (FU.style.display = "", FU.style.transform = "")
          }
        }), [cU, eU, NU, BU, ZU, IU, YU]),
        function(UU, jU, eU) {
          (0, FU.useLayoutEffect)((() => {
            const nU = UU.current;
            if (nU.classList.toggle(Ve, "floating" === jU && "" === nU.style.display), "floating" !== jU) return;
            const FU = document.documentElement.style;
            return FU.setProperty(ye, 2 * eU + "px"), () => {
              FU.removeProperty(ye)
            }
          }), [UU, jU, eU])
        }(wU, eU, IU), (0, FU.useEffect)((() => {
          const UU = (UU, jU) => void 0 === jU || null === jU || Array.from(UU.touches).some((UU => UU.identifier === jU)) ? null : {
              lifted: "touchend" === UU.type && Array.from(UU.changedTouches).some((UU => UU.identifier === jU))
            },
            jU = jU => {
              const eU = UU(jU, WU.current);
              eU && mU.current.release(eU.lifted);
              const nU = UU(jU, aU.touchId);
              nU && aU.end(nU.lifted)
            },
            eU = () => {
              null !== WU.current && mU.current.release(!1), aU.end(!1)
            },
            nU = () => {
              "hidden" === document.visibilityState && eU()
            };
          document.addEventListener("touchstart", jU, {
            capture: !0,
            passive: !0
          }), document.addEventListener("touchmove", jU, {
            capture: !0,
            passive: !0
          }), document.addEventListener("touchend", jU, {
            capture: !0,
            passive: !0
          }), document.addEventListener("touchcancel", jU, {
            capture: !0,
            passive: !0
          }), window.addEventListener("blur", eU), document.addEventListener("visibilitychange", nU);
          const FU = (0, de.s)((UU => {
            let {
              keepsMovement: jU
            } = UU;
            jU || eU()
          }));
          return () => {
            FU(), document.removeEventListener("touchstart", jU, {
              capture: !0
            }), document.removeEventListener("touchmove", jU, {
              capture: !0
            }), document.removeEventListener("touchend", jU, {
              capture: !0
            }), document.removeEventListener("touchcancel", jU, {
              capture: !0
            }), window.removeEventListener("blur", eU), document.removeEventListener("visibilitychange", nU)
          }
        }), []), (0, FU.useEffect)((() => {
          const UU = KU.current,
            jU = UU => {
              UU.preventDefault()
            };
          return UU.addEventListener("touchstart", jU, {
            passive: !1
          }), () => {
            UU.removeEventListener("touchstart", jU)
          }
        }), []), (0, qU.jsxs)("div", {
          ref: KU,
          className: "JoystickZone",
          style: cU && (BU > 0 || rU > 1 || yU().left > 0) ? {
            width: `max(35vw, calc(${XU+100*BU}vw + ${yU().left+An.l+IU+24}px))`
          } : void 0,
          onTouchStart: function(UU) {
            const jU = Array.from(UU.changedTouches).filter((UU => {
              var jU;
              return null === (jU = KU.current) || void 0 === jU ? void 0 : jU.contains(UU.target)
            }));
            for (const nU of jU) {
              const UU = nn(nU.target);
              UU && aU.land(UU, nU)
            }
            const eU = jU.find((UU => null === nn(UU.target)));
            eU && null === WU.current && (WU.current = eU.identifier, MU(eU), xU(UU))
          },
          onTouchMove: xU,
          children: [(0, qU.jsx)("div", {
            ref: TU,
            className: "JoystickTouchLayer"
          }), (0, qU.jsxs)("div", {
            ref: wU,
            className: "Joystick",
            style: {
              width: 2 * IU + "px",
              height: 2 * IU + "px",
              transform: "pinned" === eU ? "translate(4vw, calc(50vh - 50%))" : void 0
            },
            children: [(0, qU.jsx)("div", {
              className: "JoystickBase",
              style: {
                width: 2 * IU + "px",
                height: 2 * IU + "px"
              }
            }), OU && (0, qU.jsxs)(qU.Fragment, {
              children: [(0, qU.jsx)("svg", {
                className: "AutorunRing",
                viewBox: "0 0 100 100",
                children: (0, qU.jsx)("circle", {
                  ref: zU,
                  cx: "50",
                  cy: "50",
                  r: "48",
                  pathLength: 1
                })
              }), (0, qU.jsxs)("div", {
                ref: fU,
                className: "AutorunTarget",
                children: [(0, qU.jsx)(hU.c, {
                  name: "lock"
                }), SU("settingsMenu:autoRun")]
              })]
            }), (0, qU.jsx)("div", {
              ref: uU,
              className: "JoystickKnob",
              style: {
                width: `${IU}px`,
                height: `${IU}px`
              }
            })]
          }), pU]
        })
    }
    const Wn = .35,
      an = .22;

    function zn(UU) {
      if (UU < .1) return 0;
      if (UU < Wn) {
        const jU = (UU - .1) / (Wn - .1);
        return .06 + .16 * jU * jU
      }
      return UU < .85 ? an + .78 * (UU - Wn) / .5 : 1
    }
    var fn = eU(42424);
    class tn extends ke {
      constructor() {
        super(...arguments), this.start = {
          x: 0,
          y: 0
        }, this.moved = !1
      }
      press(UU, jU) {
        this.start = {
          x: UU,
          y: jU
        }, this.moved = !1, this.startTouch(), this.hold(!0, !1)
      }
      move(UU, jU, eU) {
        const nU = Math.hypot(UU - this.start.x, jU - this.start.y) <= 12;
        this.moved ||= !nU;
        const FU = null !== eU && jU < this.start.y - 12 && Qe({
          clientX: UU,
          clientY: jU
        }, eU);
        this.hold(!this.moved, nU || FU)
      }
    }
    var Hn = eU(42427);

    function Dn(UU, jU) {
      return null === jU ? null : We(UU.nativeEvent.changedTouches, jU.id)
    }

    function Rn(UU) {
      let {
        lockable: jU
      } = UU;
      const {
        t: eU
      } = (0, LU.P)(), nU = (0, FU.useRef)(!1);
      (0, fn.k)(Ye.w.Jump, nU);
      const OU = (0, FU.useRef)(null),
        pU = (0, FU.useRef)(null),
        KU = (0, FU.useRef)(null),
        TU = (0, FU.useRef)(null),
        wU = (0, FU.useRef)(null),
        uU = (0, FU.useRef)(null),
        AU = (0, FU.useRef)(!1),
        lU = (UU, jU) => {
          nU.current = UU, (0, Ie.r)(Ye.w.Jump, UU, jU)
        },
        JU = function() {
          let UU = arguments.length > 0 && void 0 !== arguments[0] ? arguments[0] : {
            isTrusted: !0,
            timeStamp: performance.now()
          };
          nU.current && (OU.current && (0, cj.i)(OU.current, !1), lU(!1, UU))
        },
        WU = jn(jU, {
          create: UU => new tn(UU),
          elementRef: OU,
          ringRef: pU,
          classPrefix: "JumpLock",
          keptBehindMovementPanels: !1,
          resizeEnds: !1,
          onArmed: () => {
            const UU = OU.current.getBoundingClientRect(),
              jU = KU.current.parentElement,
              eU = jU.getBoundingClientRect(),
              nU = {
                left: eU.left + jU.clientLeft,
                top: eU.top + jU.clientTop,
                right: eU.right - jU.clientLeft,
                bottom: eU.bottom - jU.clientTop
              };
            if (wU.current = ie(KU.current, nU, 16, ge(`.TouchKeyHit:not(.JumpKey) > .TouchKey, .TouchInventoryKey, .TouchSprintKey, ${zj.c}`)), null === wU.current) return void WU.current.suspend();
            const FU = wU.current;
            uU.current = {
              left: Math.min(UU.left, FU.left),
              top: FU.top,
              right: Math.max(UU.right, FU.right),
              bottom: UU.bottom
            }, AU.current = null !== TU.current && Qe({
              clientX: TU.current.x,
              clientY: TU.current.y
            }, FU)
          },
          onUnlocked: () => {
            null === TU.current && JU()
          }
        }),
        aU = UU => {
          var jU;
          TU.current = null, null === (jU = WU.current) || void 0 === jU || jU.cancel(), JU(UU)
        },
        zU = (0, Hn.c)((() => {
          aU()
        })),
        fU = UU => {
          const jU = TU.current;
          var eU;
          return null === jU ? null !== (eU = WU.current) && void 0 !== eU && eU.locked ? null : "lifted" : Dn(UU, jU) ? "lifted" : ae(UU.nativeEvent.touches, jU.id) ? null : "dropped"
        };
      return (0, qU.jsxs)(fn.c, {
        ref: OU,
        slot: fn.d.Jump,
        className: "JumpKey",
        onTouchStart: UU => {
          zU.onTouchStart(UU), (0, cj.i)(UU.currentTarget, !0), null === TU.current || ae(UU.nativeEvent.touches, TU.current.id) || aU();
          const jU = UU.changedTouches[0];
          var eU;
          null === TU.current && jU && (TU.current = {
            id: jU.identifier,
            x: jU.clientX,
            y: jU.clientY
          }, null === (eU = WU.current) || void 0 === eU || eU.press(jU.clientX, jU.clientY));
          nU.current || lU(!0, UU.nativeEvent)
        },
        onTouchMove: UU => {
          const jU = TU.current,
            eU = Dn(UU, jU);
          if (!eU) return;
          const nU = WU.current;
          if (null === nU || void 0 === nU || nU.move(eU.clientX, eU.clientY, uU.current), null !== nU && void 0 !== nU && nU.offered) {
            const UU = Qe(eU, wU.current);
            UU !== AU.current && (AU.current = UU, nU.target(UU))
          }
          jU.x = eU.clientX, jU.y = eU.clientY
        },
        onTouchEnd: UU => {
          var jU;
          zU.onTouchEnd(UU);
          const eU = fU(UU);
          null !== eU && ("dropped" !== eU ? (TU.current = null, null !== (jU = WU.current) && void 0 !== jU && jU.lift() ? (0, cj.i)(UU.currentTarget, !1) : JU(UU.nativeEvent)) : aU(UU.nativeEvent))
        },
        onTouchCancel: UU => {
          zU.onTouchCancel(UU), null !== fU(UU) && aU(UU.nativeEvent)
        },
        children: [(0, qU.jsx)(hU.c, {
          name: "arrow-up-from-line"
        }), jU && (0, qU.jsxs)(qU.Fragment, {
          children: [(0, qU.jsx)("span", {
            className: "JumpLockBadge",
            children: (0, qU.jsx)(hU.c, {
              name: "lock"
            })
          }), (0, qU.jsx)(Pe, {
            ref: pU,
            className: "JumpLockRing"
          }), (0, qU.jsxs)("div", {
            ref: KU,
            className: "JumpLockTarget",
            children: [(0, qU.jsx)(hU.c, {
              name: "lock"
            }), eU("settingsMenu:jumpLock")]
          })]
        })]
      })
    }
    var Ln = eU(2338);

    function Sn(UU) {
      let {
        hidden: jU
      } = UU;
      const {
        t: eU
      } = (0, LU.P)(), nU = (0, DU.h)("useInventory"), OU = (0, FU.useRef)(null), pU = (0, FU.useRef)(null), KU = (0, FU.useRef)(null), TU = () => {
        var UU;
        const jU = KU.current;
        null !== jU && (KU.current = null, clearTimeout(jU.timer), jU.ring.cancel(), jU.stopWatching(), null === (UU = OU.current) || void 0 === UU || UU.classList.remove("DropKeyCharging"))
      }, wU = () => {
        TU(), OU.current && (0, cj.i)(OU.current, !1)
      }, uU = UU => {
        null !== KU.current && KU.current.pointerId !== UU.pointerId || wU()
      };
      (0, MU.b)("hotbarSlotRequested", TU), (0, MU.b)("hotbarScrolled", TU);
      const AU = !1 !== nU;
      Un(AU, wU), (0, FU.useEffect)((() => {
        !jU && AU || wU()
      }), [jU, AU]), (0, FU.useEffect)((() => TU), []);
      const lU = (0, Hn.c)(wU, {
        pressesOnPointerDown: !0
      });
      return AU ? (0, qU.jsxs)(fn.c, {
        ref: OU,
        slot: fn.d.Drop,
        className: "DropKey",
        role: "img",
        "aria-label": eU("touchKeys:drop"),
        ...lU,
        onPointerDown: UU => {
          (0, cj.i)(UU.currentTarget, !0), "touch" !== UU.pointerType && (0, Ln.e)(UU.currentTarget, UU.pointerId), TU();
          const jU = UU.nativeEvent;
          if (!(0, Ie.d)(Ye.w.Drop, jU)) return;
          UU.currentTarget.classList.add("DropKeyCharging");
          const {
            pointerId: eU
          } = jU, nU = UU => {
            UU.pointerId !== eU && wU()
          };
          window.addEventListener("pointerdown", nU, {
            capture: !0
          });
          let FU = () => {};
          if (null === JU.gameBridge.untilState("hotbar")) {
            const UU = JU.gameBridge.latest("hotbar").selectedSlot;
            FU = JU.gameBridge.subscribe("hotbar", (jU => {
              jU.selectedSlot !== UU && wU()
            }))
          }
          const {
            isTrusted: OU
          } = jU;
          KU.current = {
            pointerId: eU,
            ring: ve(pU.current),
            stopWatching: () => {
              window.removeEventListener("pointerdown", nU, {
                capture: !0
              }), FU()
            },
            timer: setTimeout((() => {
              TU(), (0, Ie.d)(Ye.w.DropStack, {
                isTrusted: OU,
                timeStamp: performance.now()
              }) && Ce.h.play("lockLocked")
            }), me)
          }
        },
        onPointerUp: uU,
        onPointerCancel: uU,
        onPointerMove: UU => {
          null !== KU.current && (KU.current.pointerId !== UU.pointerId || Qe(UU, UU.currentTarget.getBoundingClientRect()) || wU())
        },
        children: [(0, qU.jsx)(hU.c, {
          name: "hand-holding-box"
        }), (0, qU.jsx)(Pe, {
          ref: pU,
          className: "DropKeyRing"
        })]
      }) : null
    }
    var cn = eU(13095);

    function Nn(UU) {
      let {
        atHome: jU
      } = UU;
      const {
        t: eU
      } = (0, LU.P)(), nU = (0, cn.m)((0, DU.h)("runningSpeed"), (0, DU.h)("walkingSpeed")), OU = (0, xe.v)((0, On.f)().hudElements, "sprint"), KU = (0, TU.i)(cn.e, (0, cn.g)()), wU = (0, Zj.b)();
      return (0, FU.useEffect)((() => {
        nU && !OU || (0, cn.k)(!0)
      }), [nU, OU]), (0, FU.useEffect)((() => () => {
        (0, cn.k)(!0)
      }), []), !nU || wU ? null : (0, qU.jsx)("div", {
        className: pU()("TouchSprintHit", {
          AtHome: jU
        }),
        role: "switch",
        "aria-checked": KU,
        "aria-label": eU("touchKeys:sprint"),
        [en]: "",
        onClick: () => {
          (0, cn.k)(!(0, cn.g)())
        },
        children: (0, qU.jsx)("div", {
          className: pU()("TouchKey TouchSprintKey", {
            Lit: KU
          }),
          children: (0, qU.jsx)(hU.c, {
            name: KU ? "person-running" : "person-walking"
          })
        })
      })
    }
    const Xn = new WeakMap;
    class En {
      constructor(UU) {
        this.zones = UU, this.followed = new Map, this.onStart = UU => {
          if (this.releaseMissing(UU.touches), UU.target instanceof HTMLCanvasElement)
            for (let eU = 0; eU < UU.changedTouches.length; eU++) {
              var jU;
              const {
                identifier: nU,
                clientX: FU,
                clientY: OU
              } = UU.changedTouches[eU];
              this.release(nU);
              const pU = this.zones.hitZone(FU, OU);
              if (!pU) continue;
              const {
                key: KU
              } = pU;
              null === (jU = Xn.get(KU)) || void 0 === jU || jU.cancel();
              const TU = {
                hit: pU.element,
                key: KU,
                x: pU.x,
                y: pU.y,
                reach: .6 * pU.radius
              };
              this.followed.set(nU, TU), (0, cj.i)(pU.element, !0), Bn(TU, FU, OU)
            }
        }, this.onMove = UU => {
          this.releaseMissing(UU.touches);
          for (let jU = 0; jU < UU.changedTouches.length; jU++) {
            const {
              identifier: eU,
              clientX: nU,
              clientY: FU
            } = UU.changedTouches[jU], OU = this.followed.get(eU);
            OU && Bn(OU, nU, FU)
          }
        }, this.onEnd = UU => {
          for (let jU = 0; jU < UU.changedTouches.length; jU++) this.release(UU.changedTouches[jU].identifier)
        }, this.onVisibilityChange = () => {
          document.hidden && this.releaseAll()
        }
      }
      start() {
        const UU = {
          passive: !0
        };
        return document.addEventListener("touchstart", this.onStart, UU), document.addEventListener("touchmove", this.onMove, UU), document.addEventListener("touchend", this.onEnd, UU), document.addEventListener("touchcancel", this.onEnd, UU), document.addEventListener("visibilitychange", this.onVisibilityChange), () => {
          document.removeEventListener("touchstart", this.onStart), document.removeEventListener("touchmove", this.onMove), document.removeEventListener("touchend", this.onEnd), document.removeEventListener("touchcancel", this.onEnd), document.removeEventListener("visibilitychange", this.onVisibilityChange), this.releaseAll()
        }
      }
      releaseMissing(UU) {
        for (const jU of [...this.followed.keys()]) ae(UU, jU) || this.release(jU)
      }
      releaseAll() {
        for (const UU of [...this.followed.keys()]) this.release(UU)
      }
      release(UU) {
        const jU = this.followed.get(UU);
        if (!jU) return;
        this.followed.delete(UU);
        for (const FU of this.followed.values())
          if (FU.key === jU.key) return;
        (0, cj.i)(jU.hit, !1);
        const {
          key: eU
        } = jU, nU = eU.style.translate;
        eU.style.translate = "", nU && Xn.set(eU, eU.animate({
          translate: [nU, "0 0"]
        }, {
          duration: 150,
          easing: "ease-out"
        }))
      }
    }

    function Bn(UU, jU, eU) {
      let {
        key: nU,
        x: FU,
        y: OU,
        reach: pU
      } = UU;
      const KU = jU - FU,
        TU = eU - OU,
        wU = Math.min(1, pU / (Math.hypot(KU, TU) || 1));
      nU.style.translate = `${KU*wU}px ${TU*wU}px`
    }
    var Zn = eU(2004),
      rn = eU(1853);
    const Yn = "threeFingerHintShown",
      In = {
        android: "touchHint:threeFingerAndroid",
        ios: "touchHint:threeFingerIos"
      };
    let Gn = 0,
      hn = !1;

    function Vn() {
      const UU = new Set;
      let jU = -1 / 0,
        eU = -1 / 0,
        nU = null,
        FU = 0;
      const OU = () => {
          UU.clear()
        },
        pU = OU => {
          if (OU.touches.length > 0) return;
          for (let jU = 0; jU < OU.changedTouches.length; jU++) UU.add(OU.changedTouches[jU].identifier);
          const pU = UU.size;
          if (pU < 3 || !(0, de.C)()) return;
          if (FU = pU, null !== nU) return;
          const KU = performance.now(),
            TU = jU >= KU - 200;
          nU = setTimeout((() => {
            if (nU = null, !(0, de.C)()) return;
            const UU = eU >= KU - 200 || document.hidden;
            ! function(UU, jU) {
              var eU;
              const nU = (0, Oe.getOperatingSystem)();
              Gn < 5 && (Gn++, (0, Zn.reportAnalyticsClick)({
                id: "touch.os_cancel",
                value: null === jU ? `${nU}:${UU}` : `${nU}:${UU}:${jU}`
              })), null === jU && (hn || !0 === RU.g.getItem(Yn) || (hn = !0, RU.g.setItem(Yn, !0), rn.NotificationProvider.showAlertPopup({
                title: "touchHint:threeFingerTitle",
                subtitle: null !== (eU = In[nU]) && void 0 !== eU ? eU : "touchHint:threeFingerOther",
                confirmText: "general:ok",
                disablePressBackgroundToClose: !0,
                unlockPointerKey: "threeFingerHint"
              })))
            }(FU, UU ? "hide" : TU ? "blur" : null)
          }), 500)
        },
        KU = () => {
          eU = performance.now()
        },
        TU = () => {
          jU = performance.now()
        },
        wU = {
          capture: !0,
          passive: !0
        };
      return document.addEventListener("touchstart", OU, wU), document.addEventListener("touchcancel", pU, wU), document.addEventListener("visibilitychange", KU), window.addEventListener("blur", TU), window.addEventListener("resize", KU), window.addEventListener("orientationchange", KU), () => {
        document.removeEventListener("touchstart", OU, wU), document.removeEventListener("touchcancel", pU, wU), document.removeEventListener("visibilitychange", KU), window.removeEventListener("blur", TU), window.removeEventListener("resize", KU), window.removeEventListener("orientationchange", KU), null !== nU && clearTimeout(nU)
      }
    }
    const yn = () => {
      const UU = (0, Bj.j)(),
        jU = (0, PU.w)(),
        eU = (0, mU.k)();
      return UU || jU || eU
    };

    function gn(UU) {
      (0, Ge.i)(UU.x, UU.y), 0 === UU.x && 0 === UU.y || lU.m.Au("stickMoved")
    }
    const Qn = (0, FU.memo)((function() {
        const UU = yn(),
          jU = (0, Zj.b)(),
          {
            joystickMode: eU,
            touchSpeedCurve: nU,
            autorun: OU
          } = (0, HU.p)(["clientEscMenuOptions"]).clientEscMenuOptions;
        return (0, FU.useEffect)((() => ((0, he.g)(Ye.x.TouchControls, Ye.x.TouchControls), () => {
          (0, he.g)(Ye.x.TouchControls, 0), (0, Ge.i)(0, 0)
        })), []), (0, FU.useEffect)(Vn, []), (0, qU.jsx)("div", {
          className: pU()("TouchMovementWrapper", {
            Hidden: UU,
            UnderInventory: jU
          }),
          "data-camera-keeper": "",
          children: (0, qU.jsx)(Jn, {
            onMove: gn,
            mode: eU,
            speedCurve: nU ? zn : void 0,
            autorun: OU,
            keys: (0, qU.jsx)(Nn, {
              atHome: !(0, An.r)(eU)
            })
          })
        })
      })),
      Cn = (0, FU.memo)((function() {
        const UU = yn(),
          jU = (0, Zj.b)(),
          eU = UU || jU,
          {
            clientEscMenuOptions: nU
          } = (0, HU.p)(["clientEscMenuOptions"]),
          OU = nU.touchActionButtons;
        (0, FU.useEffect)((() => new En(Ge.h).start()), []), (0, FU.useEffect)((() => {
          lU.m.Au(Wj.b)
        }), [eU]);
        const KU = (0, FU.useRef)(null),
          TU = (0, Dj.i)(OU, KU);
        return (0, qU.jsxs)("div", {
          ref: KU,
          className: pU()("TouchComponentsButtons", {
            Hidden: eU
          }),
          "data-camera-keeper": "",
          children: [(0, qU.jsx)(Rn, {
            lockable: nU.jumpLock && !eU
          }), (0, qU.jsx)(eF, {
            hidden: eU,
            actionButtons: OU,
            contextSlots: TU
          }), (0, qU.jsx)(mn, {}), (0, qU.jsx)(kn, {}), (0, qU.jsx)(Sn, {
            hidden: eU
          })]
        })
      }));

    function mn() {
      const UU = (0, DU.h)("canCrouch"),
        jU = (0, MU.j)("crouching"),
        {
          keyRef: eU,
          handlers: nU
        } = (0, fn.j)(Ye.w.Crouch, !1 !== UU);
      return !1 === UU ? null : (0, qU.jsx)(fn.c, {
        ref: eU,
        slot: fn.d.Crouch,
        className: "CrouchKey",
        lit: jU,
        ...nU,
        children: (0, qU.jsx)(hU.c, {
          name: "arrow-down-to-line"
        })
      })
    }

    function kn() {
      const {
        t: UU
      } = (0, LU.P)(), jU = (0, DU.h)("canUseZoomKey"), {
        keyRef: eU,
        handlers: nU
      } = (0, fn.j)(Ye.w.Zoom, !1 !== jU);
      return !1 === jU ? null : (0, qU.jsx)(fn.c, {
        ref: eU,
        slot: fn.d.Zoom,
        className: "ZoomKey",
        role: "img",
        "aria-label": UU("touchKeys:zoom"),
        ...nU,
        children: (0, qU.jsx)(hU.c, {
          name: "magnifying-glass-plus"
        })
      })
    }
    const sn = [{
        icon: "arrows-rotate"
      }],
      bn = [{
        icon: "Arrow"
      }],
      Mn = [{
        icon: "crosshairs"
      }],
      xn = [{
        icon: "swords"
      }],
      vn = [{
        icon: "hand-back-point-up"
      }],
      Pn = [{
        icon: "Firecracker"
      }];

    function dn(UU, jU, eU, nU) {
      return {
        id: JSON.stringify(jU),
        render: FU => (0, qU.jsx)(nF, {
          code: UU,
          slot: FU,
          icon: jU,
          label: nU,
          hidden: eU
        })
      }
    }

    function UF(UU, jU) {
      return {
        id: "fly",
        render: eU => (0, qU.jsx)(jF, {
          slot: eU,
          flying: UU,
          label: jU
        })
      }
    }

    function jF(UU) {
      let {
        slot: jU,
        flying: eU,
        label: nU
      } = UU;
      return (0, qU.jsx)(fn.c, {
        slot: jU,
        className: "FlyKey",
        lit: eU,
        label: nU,
        ...(0, fn.g)(((UU, jU) => {
          (0, Ie.r)(Ye.w.Fly, UU, jU)
        })),
        children: (0, qU.jsx)(hU.c, {
          name: "feather-pointed"
        })
      })
    }

    function eF(UU) {
      var jU, eU, nU, FU, OU, pU;
      let {
        hidden: KU,
        actionButtons: TU,
        contextSlots: wU
      } = UU;
      const {
        t: uU
      } = (0, LU.P)(), {
        gun: AU,
        aimable: lU,
        chargeName: JU,
        dashName: WU
      } = (0, MU.j)("heldItemAim"), aU = (0, MU.j)("gliderBoostFuel"), {
        canFly: zU,
        flying: fU
      } = (0, MU.j)("flight"), tU = (0, DU.h)("touchscreenActionButton"), HU = (0, xe.v)((0, On.f)().hudElements, "extra"), RU = AU ? sn : tU, SU = lU ? {
        icon: bn,
        label: uU("touchKeys:aim")
      } : null, cU = null !== JU ? {
        icon: [{
          icon: JU
        }]
      } : null, NU = null !== WU ? {
        icon: [{
          icon: WU
        }],
        label: uU("touchKeys:dash"),
        zone: Ge.c.Use
      } : null, XU = AU && SU ? {
        icon: xn,
        label: uU("touchKeys:fire")
      } : null, oU = null !== (jU = null !== (eU = null !== XU && void 0 !== XU ? XU : SU) && void 0 !== eU ? eU : cU) && void 0 !== jU ? jU : NU, EU = null !== (nU = null === (FU = null !== (OU = null !== cU && void 0 !== cU ? cU : SU) && void 0 !== OU ? OU : NU) || void 0 === FU ? void 0 : FU.icon) && void 0 !== nU ? nU : vn, BU = [!TU && oU ? dn(null !== (pU = oU.zone) && void 0 !== pU ? pU : Ge.c.Action2, oU.icon, KU, oU.label) : null, AU ? dn(Ge.c.Action3, Mn, KU, uU("touchKeys:scope")) : null, zU ? UF(fU, uU("touchKeys:fly")) : null];
      return (0, qU.jsxs)(qU.Fragment, {
        children: [RU && (0, qU.jsx)(nF, {
          code: Ge.c.Action1,
          slot: fn.d.Game,
          icon: RU,
          label: AU ? uU("touchKeys:reload") : void 0,
          hidden: KU
        }, JSON.stringify(RU)), TU && (0, qU.jsxs)(qU.Fragment, {
          children: [(0, qU.jsx)(nF, {
            code: Ge.c.Attack,
            slot: fn.d.Attack,
            icon: xn,
            name: uU("touchKeys:attack"),
            hidden: KU
          }), (!AU || HU) && (0, qU.jsx)(nF, {
            code: Ge.c.Use,
            slot: fn.d.Use,
            icon: EU,
            name: uU("touchKeys:use"),
            hidden: KU
          })]
        }), (0, fn.e)(BU, wU), aU > 0 && (0, qU.jsx)(nF, {
          code: Ge.c.Boost,
          slot: fn.d.Context,
          className: "BoostKey",
          icon: Pn,
          label: uU("touchKeys:boost", {
            fuel: aU > 99 ? "99+" : aU
          }),
          hidden: KU
        })]
      })
    }

    function nF(UU) {
      let {
        code: jU,
        slot: eU,
        icon: nU,
        label: FU,
        name: OU,
        hidden: KU,
        className: TU
      } = UU;
      const uU = (0, fn.m)(jU, KU);
      return (0, qU.jsx)(fn.c, {
        ref: uU,
        slot: eU,
        className: pU()("TouchActionKey", TU),
        canvasZone: !0,
        label: FU,
        role: void 0 !== OU ? "img" : void 0,
        "aria-label": OU,
        children: (0, qU.jsx)(wU.c, {
          text: nU
        })
      })
    }
    var FF = eU(4048),
      OF = eU(1162),
      pF = eU(42250),
      KF = eU(1478),
      TF = eU.n(KF);

    function wF(UU) {
      return "string" === typeof UU ? UU : "str" in UU && "string" === typeof UU.str ? UU.str : null
    }

    function qF(UU) {
      let jU = null,
        eU = !1;
      for (let OU = 0; OU < UU.length; OU++) {
        const pU = wF(UU[OU]);
        if (null === pU) continue;
        const KU = /^(\D*)(\d+)(?:\.(\d+))? XP$/.exec(pU);
        if (null !== jU || null === KU && /\d/.test(pU)) return null;
        if (null !== KU && (eU || KU[1].includes("+"))) {
          var nU, FU;
          const UU = null !== (nU = null === (FU = KU[3]) || void 0 === FU ? void 0 : FU.length) && void 0 !== nU ? nU : 0;
          jU = {
            part: OU,
            before: KU[1],
            amount: Number(0 === UU ? KU[2] : `${KU[2]}.${KU[3]}`),
            decimals: UU
          }
        }
        eU ||= pU.includes("+")
      }
      return jU
    }

    function uF(UU) {
      return "string" === typeof UU ? "" : {
        ...UU,
        str: ""
      }
    }

    function AF(UU, jU) {
      const eU = qF(UU),
        nU = qF(jU);
      if (null === eU || null === nU || UU.length !== jU.length || eU.part !== nU.part || eU.before !== nU.before) return null;
      if (!UU.every(((UU, nU) => nU === eU.part ? TF()(uF(UU), uF(jU[nU])) : TF()(UU, jU[nU])))) return null;
      const FU = Math.max(eU.decimals, nU.decimals);
      if (FU > 20) return null;
      const OU = (eU.amount + nU.amount).toFixed(FU);
      if (Number(OU) > Number.MAX_SAFE_INTEGER) return null;
      const pU = `${eU.before}${0===FU?OU:OU.replace(/\.?0+$/,"")} XP`;
      return UU.map(((UU, jU) => jU !== eU.part ? UU : "string" === typeof UU ? pU : {
        ...UU,
        str: pU
      }))
    }

    function lF(UU) {
      return null !== qF(UU)
    }
    const JF = (0, FU.memo)((function() {
      (0, XU.e)();
      const UU = (0, FU.useRef)([]),
        jU = (0, iU.c)(),
        eU = (0, FU.useRef)(0),
        nU = (0, FU.useRef)(0),
        OU = (0, FU.useRef)([]),
        pU = (0, FU.useRef)(null);

      function KU(jU) {
        UU.current = UU.current.filter((UU => UU.id !== jU))
      }

      function uU(eU, nU, FU, OU, pU) {
        if (pU && lF(eU)) {
          const jU = UU.current.filter((UU => UU.isMessage && lF(UU.content)));
          jU.length >= 6 && (clearTimeout(jU[0].removeTimeout), KU(jU[0].id))
        }
        const TU = (0, OF.d)(),
          wU = setTimeout((() => {
            KU(TU), jU()
          }), OU);
        JU.gameBridge.send("recordFlyingMiddleText", {
          content: eU,
          sj: nU,
          angle: FU,
          bj: OU
        }), UU.current.push({
          id: TU,
          content: eU,
          sj: nU,
          bj: OU,
          removeTimeout: wU,
          angle: FU,
          isMessage: pU
        }), jU()
      }
      return (0, MU.b)("shotDamageToShow", (UU => {
        let {
          damage: jU,
          wasCrit: eU,
          distance: nU
        } = UU;
        const FU = -Math.PI / 4 + Math.random() * Math.PI / 2;
        uU(eU ? [{
          str: jU.toString(),
          style: {
            color: "#f39898",
            fontSize: "1.6em"
          }
        }] : [jU.toString()], nU, FU, 1e3, !1)
      })), (0, TU.f)("flyingMiddleMessage", (UU => {
        let {
          content: jU,
          sj: FU,
          bj: KU
        } = UU, TU = !1;
        for (let eU = OU.current.length - 1; eU >= 0 && !TU; eU--) {
          const UU = OU.current[eU],
            nU = UU.sj === FU && UU.bj === KU ? AF(UU.content, jU) : null;
          null !== nU && (UU.content = nU, TU = !0)
        }
        TU || OU.current.push({
          content: jU,
          sj: FU,
          bj: KU
        });
        const wU = () => {
          const {
            content: UU,
            sj: jU,
            bj: FU
          } = OU.current.shift(), pU = function(UU) {
            const jU = -Math.PI / 4,
              eU = Math.PI / 4,
              nU = eU - jU,
              FU = (1 + Math.sqrt(5)) / 2,
              OU = 2 * Math.PI / (FU * FU);
            let pU = UU + OU;
            for (; pU > eU;) pU -= nU;
            for (; pU < jU;) pU += nU;
            const KU = Math.PI / 6;
            if (Math.abs(pU - UU) < KU) {
              pU = UU + (Math.sign(pU - UU) || 1) * KU, pU > eU && (pU = UU - KU), pU < jU && (pU = UU + KU)
            }
            return pU
          }(nU.current);
          nU.current = pU, eU.current = Date.now(), uU(UU, jU, pU, FU, !0)
        };
        if (!pU.current) {
          const UU = () => {
            OU.current.length > 0 && wU(), 0 === OU.current.length && (clearInterval(pU.current), pU.current = null)
          };
          pU.current = setInterval(UU, 200), eU.current + 200 < Date.now() && UU()
        }
        for (; OU.current.length > 4;) wU()
      })), (0, TU.f)("forceFlyingMiddleMessage", (UU => {
        let {
          content: jU,
          sj: eU,
          angle: nU,
          bj: FU
        } = UU;
        uU(jU, eU, nU, FU, !0)
      })), (0, FU.useEffect)((() => () => {
        clearInterval(pU.current), pU.current = null;
        for (const jU of UU.current) clearTimeout(jU.removeTimeout)
      }), []), (0, pF.g)(UU.current.some((UU => UU.isMessage))), (0, qU.jsx)("div", {
        className: "FlyingMiddleTextWrapper",
        children: UU.current.map((UU => {
          const {
            id: jU,
            content: eU,
            sj: nU,
            bj: FU,
            angle: OU
          } = UU;
          return UU.pos || (UU.pos = function(UU, jU) {
            const eU = 50 / (UU ** .7 * .35);
            return {
              x: eU * Math.sin(jU),
              y: -eU * Math.cos(jU)
            }
          }(nU, OU)), (0, qU.jsx)(WF, {
            className: "FlyingMiddleText",
            classNames: "FlyingMiddleText",
            timeout: FU,
            enterActiveStyle: {
              transform: `translate(${UU.pos.x}vw, ${UU.pos.y}vh)`,
              transition: `transform ${FU}ms ease-out`
            },
            children: (0, qU.jsx)("div", {
              children: (0, qU.jsx)(wU.c, {
                text: eU
              })
            })
          }, jU)
        }))
      })
    }));

    function WF(UU) {
      let {
        children: jU,
        className: eU,
        classNames: nU,
        timeout: OU,
        enterActiveStyle: pU
      } = UU;
      const [KU, TU] = (0, FU.useState)(!1), [wU, uU] = (0, FU.useState)(!1), AU = (0, FU.useRef)(null);
      return (0, FU.useEffect)((() => {
        TU(!0)
      }), []), (0, qU.jsx)(FF.b, {
        className: eU,
        classNames: nU || eU,
        in: KU,
        timeout: OU,
        nodeRef: AU,
        onEntering: () => {
          uU(!0)
        },
        children: (0, FU.cloneElement)(jU, {
          ref: AU,
          style: wU && pU || void 0
        })
      })
    }
    var aF = eU(42433);

    function zF() {
      var UU, jU;
      const eU = (0, MU.j)("health"),
        nU = null !== (UU = null === (jU = (0, DU.h)("_spectatorHud")) || void 0 === jU ? void 0 : jU.watchingId) && void 0 !== UU ? UU : null;
      return (0, qU.jsxs)("div", {
        className: "BottomScreenStatBarList",
        children: [(0, qU.jsx)(aF.e, {
          placement: "statBars"
        }), (0, qU.jsx)(fF, {
          actualValue: eU.shield,
          maxValue: eU.maxShield,
          hideAtValue: 0,
          icon: "shield",
          className: "ShieldBar"
        }), (0, qU.jsx)(fF, {
          actualValue: eU.health,
          maxValue: eU.maxHealth,
          icon: "heart",
          className: "HealthBar",
          outline: (FU = eU.health, OU = eU.maxHealth, null !== FU && null !== OU && OU > 0 && FU > 0 && Math.ceil(FU) < .2 * OU && (0, qU.jsx)(tF, {
            health: eU.health
          }, null !== nU && void 0 !== nU ? nU : ""))
        })]
      });
      var FU, OU
    }

    function fF(UU) {
      let {
        actualValue: jU,
        maxValue: eU,
        hideAtValue: nU,
        icon: FU,
        className: OU,
        outline: pU
      } = UU;
      return (0, XU.f)(), null === jU || null === eU || jU === nU || eU === nU ? null : (0, qU.jsxs)("div", {
        className: "BottomScreenStatBarWrapper",
        children: [(0, qU.jsxs)("div", {
          className: "BottomScreenStatBarBackground",
          children: [(0, qU.jsx)("div", {
            className: `BottomScreenStatBar ${OU}`,
            style: {
              transform: `scaleX(${Math.max(jU/eU,0)})`,
              transformOrigin: "left center"
            }
          }), (0, qU.jsxs)("div", {
            className: "BottomScreenStatBarText SmallTextBold",
            children: [(0, qU.jsx)(hU.c, {
              name: FU
            }), ` ${Math.ceil(jU)}/${eU}`]
          })]
        }), pU]
      })
    }

    function tF(UU) {
      let {
        health: jU
      } = UU;
      const [eU, nU] = (0, FU.useState)({
        health: jU,
        hits: 0
      });
      return jU !== eU.health && nU({
        health: jU,
        hits: jU < eU.health ? eU.hits + 1 : eU.hits
      }), (0, qU.jsx)("div", {
        className: "LowHealthOutline"
      }, eU.hits)
    }
    var HF = eU(39368),
      DF = eU(7146),
      RF = eU(127),
      LF = eU(1621),
      SF = eU(5785),
      cF = eU(1979),
      NF = eU(1812),
      XF = eU(6564),
      oF = eU(3514),
      EF = eU(2719),
      BF = eU(3087),
      ZF = eU(136),
      rF = eU(6668),
      YF = eU(858);

    function IF(UU, jU) {
      let {
        shownName: eU,
        lifeformType: nU
      } = UU;
      return null !== eU ? eU : null !== nU ? jU(`lifeform:${(0,kU.Fd)(nU)}`) : null
    }
    var GF = eU(5400),
      hF = eU(5421),
      VF = eU(6770),
      yF = eU(5263),
      iF = eU(5275),
      gF = eU(39563),
      QF = eU(5228);

    function CF(UU) {
      let {
        config: jU,
        track: eU,
        xp: nU,
        tileState: FU
      } = UU;
      const {
        t: OU
      } = (0, LU.P)(), KU = (0, fU.b)().userContext.getOwnedCosmeticPacks(), TU = (0, yF.m)(jU, nU), wU = (0, yF.n)(jU, nU), uU = TU < jU.tierCount ? TU + 1 : null, AU = Math.min(4, jU.tierCount), lU = Math.max(1, Math.min(TU - 1, jU.tierCount - AU + 1)), JU = null !== uU ? uU - lU : TU - lU, WU = null !== uU && uU > lU ? uU - lU : JU + 1, aU = wU.xpForNextTier - wU.xpIntoTier, zU = wU.xpForNextTier > 0 ? wU.xpIntoTier / wU.xpForNextTier : 1, tU = {
        "--road-cols": AU,
        "--road-fill": JU,
        "--road-chip": WU
      }, HU = [];
      for (let pU = 0; pU < AU; pU++) HU.push(lU + pU);
      return (0, qU.jsxs)("div", {
        className: "SeasonPassRoad",
        style: tU,
        children: [(0, qU.jsxs)("div", {
          className: "SeasonPassRoadColumns",
          children: [(0, qU.jsx)("div", {
            className: "SeasonPassRoadLine"
          }), (0, qU.jsx)("div", {
            className: "SeasonPassRoadLine SeasonPassRoadLineFill"
          }), HU.map((UU => (0, qU.jsxs)("div", {
            className: pU()("SeasonPassRoadColumn", {
              SeasonPassRoadColumnEarning: UU === uU,
              SeasonPassRoadColumnAhead: null !== uU && UU > uU
            }),
            children: [(0, qU.jsx)(iF.g, {
              reward: (0, yF.i)(jU, {
                tier: UU,
                track: eU
              }),
              tileState: FU(UU),
              track: eU,
              size: "small",
              ownedSuperGems: (0, QF.h)(jU, {
                tier: UU,
                track: eU
              }, KU)
            }), (0, qU.jsx)(gF.e, {
              tier: UU,
              state: UU === uU ? "earning" : UU <= TU ? "reached" : "locked",
              progress: zU,
              size: "small"
            })]
          }, UU))), null !== uU && (0, qU.jsx)("span", {
            className: "SeasonPassRoadChip SmallTextBold",
            children: OU("seasonPass:xpToGo", {
              xp: aU
            })
          })]
        }), lU + AU - 1 < jU.tierCount && (0, qU.jsxs)("span", {
          className: "SeasonPassRoadEnd SmallTextBold",
          children: ["\u2026 ", jU.tierCount]
        })]
      })
    }
    var mF = eU(5249);
    const kF = (0, FU.memo)((function() {
      const {
        t: UU
      } = (0, LU.P)(), jU = (0, VF.b)(), eU = (0, hF.h)("listen");
      if (null === jU || jU.seasonPassRoomXp <= 0) return null;
      const nU = "loaded" === eU.status ? eU.view : null,
        FU = nU ? nU.config : (0, mF.b)(),
        OU = hF.e.getProvisionalXp(jU),
        pU = jU.seasonPassLifeXp > 0 ? UU("seasonPass:xpThisLife", {
          xp: jU.seasonPassLifeXp
        }) : UU("seasonPass:xpSinceJoined", {
          xp: jU.seasonPassRoomXp
        }),
        KU = nU ? (0, GF.h)(nU) : null;
      return (0, qU.jsxs)(LF.c, {
        level: 3,
        surface: "panel",
        className: "SeasonPassRespawnBanner",
        children: [(0, qU.jsxs)("div", {
          className: "SeasonPassRespawnBannerGained FullyFancyText",
          children: [pU, KU && (0, qU.jsxs)("span", {
            className: "SeasonPassRespawnBannerBoost",
            children: [(0, qU.jsx)(hU.c, {
              name: "angles-up"
            }), " ", UU("seasonPass:xpBoostMultiplier", {
              multiplier: KU.multiplier
            })]
          })]
        }), FU && null !== OU && (0, qU.jsx)(sF, {
          config: FU,
          view: nU,
          xp: OU
        })]
      })
    }));

    function sF(UU) {
      var jU;
      let {
        config: eU,
        view: nU,
        xp: FU
      } = UU;
      const OU = null !== nU && void 0 !== nU && nU.state.hasHyperRank ? "hyper" : "free",
        pU = nU ? {
          ...nU.state,
          xp: Math.max(FU, nU.state.xp)
        } : null;
      return (0, qU.jsx)(CF, {
        config: eU,
        track: OU,
        xp: null !== (jU = null === pU || void 0 === pU ? void 0 : pU.xp) && void 0 !== jU ? jU : FU,
        tileState: UU => pU ? (0, GF.l)(eU, pU, {
          tier: UU,
          track: OU
        }) : "locked"
      })
    }
    var bF = eU(6575),
      MF = eU(6581),
      xF = eU(6054),
      vF = eU(6806);

    function PF() {
      const {
        isUiHiddenByPostMatch: UU
      } = (0, HU.p)(["isUiHiddenByPostMatch"]), jU = !0 === (0, vF.m)();
      return UU && jU && (0, xF.h)()
    }
    const dF = "postMatchPlayInLobby";

    function UO() {
      lU.m.Au(dF, null)
    }
    var jO = eU(42438);
    const eO = {
        FallDamage: "respawnPage:diedFallDamage",
        VoidJump: "respawnPage:diedVoid",
        Lava: "respawnPage:diedLava",
        "Toxic Waste": "respawnPage:diedToxicWaste",
        "Poison Potion": "respawnPage:diedPoisoned",
        "Rotten Brain": "respawnPage:diedPoisoned"
      },
      nO = (0, FU.memo)((function() {
        var UU, jU;
        const eU = (0, XU.e)(),
          nU = (0, WU.useNavigatePreserveSearch)(),
          {
            t: OU
          } = (0, LU.P)(),
          {
            loadingOverlayVisible: KU
          } = (0, HU.p)(["loadingOverlayVisible"]),
          wU = (0, PU.v)(),
          [uU, AU] = (0, FU.useState)(!1),
          [lU, aU] = (0, FU.useState)(!0),
          [zU, fU] = (0, FU.useState)(null),
          tU = (0, iU.c)();
        (0, TU.f)(oj.b, tU);
        const RU = (0, oj.y)(),
          SU = (0, oj.q)(),
          cU = (0, jO.d)(),
          NU = (0, DU.h)("respawnButtonText"),
          oU = (0, DU.h)("usePlayAgainButton"),
          EU = (0, DU.h)("useRespawnButton"),
          {
            gameNameWithVariation: BU
          } = (0, MU.j)("connectedGame"),
          ZU = (0, FU.useRef)(EF.e.get("secsToRespawn")),
          rU = (0, FU.useRef)(JU.gameBridge.latest("localPlayerAlive")),
          YU = (0, FU.useRef)(EF.e.get("secsToRespawn")),
          IU = (0, FU.useRef)(EF.e.get("autoRespawn")),
          GU = (0, FU.useRef)(null);
        (0, FU.useEffect)((() => () => {
          clearInterval(GU.current)
        }), []);
        const VU = (0, FU.useRef)(0),
          yU = (0, FU.useRef)(0),
          [gU, QU] = (0, FU.useState)(!1),
          [CU, mU] = (0, FU.useState)(!1),
          kU = (0, FU.useRef)(!1),
          sU = (0, FU.useRef)(null),
          bU = UU => {
            kU.current = UU, mU(UU), UU || (clearTimeout(sU.current), sU.current = null)
          };
        (0, FU.useEffect)((() => () => {
          clearTimeout(sU.current)
        }), []);
        const xU = (0, FU.useRef)(null),
          vU = (0, FU.useRef)(null),
          dU = (0, FU.useRef)(null);
        (0, DU.f)("secsToRespawn", (UU => {
          console.log("Received new secsToRespawn with", UU, "and current canRespawn value of ", IU.current), YU.current = UU, nj()
        })), (0, DU.f)("autoRespawn", (UU => {
          console.log("Received autorespawn", UU, "current canRespawn value of ", ZU.current), IU.current = UU, nj()
        }));
        const Uj = UU => {
          console.log("Updating respawn component from localPlayerAliveSet. isAlive:", UU), UU || VU.current++, rU.current = UU, nj()
        };
        (0, MU.b)("localPlayerAliveSet", Uj), (0, TU.f)(oF.C, (UU => {
          "connected" === UU && !rU.current && IU.current && ZU.current <= 0 && (yU.current = 0, Oj())
        })), (0, TU.f)(dF, (() => {
          rU.current || IU.current || !EF.e.get("useRespawnButton") || (bU(!0), Fj(1e3 * Math.max(ZU.current, 0)), ZU.current <= 0 && Oj())
        })), (0, FU.useEffect)((() => {
          const UU = JU.gameBridge.latest("localPlayerAlive");
          UU === rU.current ? (console.log("Updating respawn component from initial mount"), nj()) : Uj(UU)
        }), []), (0, FU.useEffect)((() => {
          if (uU) return HU.e.set({
            deathScreenShown: !0
          }), () => {
            HU.e.set({
              deathScreenShown: !1
            })
          }
        }), [uU]), (0, FU.useEffect)((() => {
          if (uU) {
            QU(!1);
            const UU = setTimeout((() => {
              QU(!0)
            }), 600);
            return () => {
              clearTimeout(UU)
            }
          }
          return () => {}
        }), [uU]);
        (0, MU.b)("kill", (UU => {
          let {
            killer: jU,
            victim: eU,
            withItem: nU
          } = UU;
          if (!eU.local) return;
          const FU = ((UU, jU) => {
            if (UU.local) {
              const UU = eO[jU];
              return UU ? OU(UU) : null
            }
            const eU = IF(UU, OU);
            return eU ? OU("respawnPage:killedBy", {
              name: eU
            }) : null
          })(jU, nU);
          FU && fU({
            text: FU,
            deathCount: rU.current ? VU.current + 1 : VU.current
          })
        }));
        const jj = () => {
            uU && IU.current && rU.current && gU && AU(!1)
          },
          ej = uU && IU.current && rU.current && gU && !KU;
        (0, TU.f)("usedKeyboard", (() => {
          jj()
        })), (0, MF.d)("respawn", ej, jj);
        const nj = () => {
            aU(YU.current >= 3 || !IU.current), rU.current ? (clearInterval(GU.current), GU.current = null, kU.current && bU(!1), IU.current && !(0, oj.j)() ? tU() : AU(!1)) : (AU(!0), ZU.current = YU.current, tU(), console.log("Running respawn stats updated", IU.current, ZU.current), IU.current && ZU.current <= 0 && Oj(), clearInterval(GU.current), ZU.current > 0 && (GU.current = setInterval((() => {
              ZU.current = Math.max(ZU.current - 1, 0), tU(), ZU.current <= 0 && (clearInterval(GU.current), GU.current = null, (EF.e.get("autoRespawn") || kU.current) && Oj())
            }), 1e3)))
          },
          Fj = function() {
            let UU = arguments.length > 0 && void 0 !== arguments[0] ? arguments[0] : 0;
            kU.current && (clearTimeout(sU.current), sU.current = setTimeout((() => {
              kU.current && !rU.current && bU(!1)
            }), 5e3 + UU))
          },
          Oj = () => {
            if (Date.now() - yU.current > 1e3) {
              const UU = () => {
                JU.gameBridge.send("respawn", null), yU.current = Date.now(), Fj()
              };
              EF.e.get("autoRespawn") ? UU() : (clearTimeout(sU.current), sU.current = null, (0, NF.lb)((() => {
                UU()
              }), "video_respawn"))
            } else Fj()
          },
          pj = (0, FU.useMemo)((() => {
            var UU;
            return null === (UU = (0, ZF.k)(BU)) || void 0 === UU ? void 0 : UU.otherGameLinksOnRespawnPage
          }), [BU]),
          Kj = 0 === ZU.current,
          Tj = (null === zU || void 0 === zU ? void 0 : zU.deathCount) === VU.current ? zU.text : null,
          wj = PF(),
          qj = !1 === (0, vF.m)(),
          uj = null === (0, DU.h)("postMatchReport"),
          [Aj, lj] = (0, FU.useState)(!1),
          [Jj, Wj] = (0, FU.useState)(wj);
        Jj !== wj ? (Wj(wj), lj(!wj && uj)) : Aj && uU && lj(!1), (0, FU.useEffect)((() => {
          if (!Aj) return;
          const UU = setTimeout((() => {
            lj(!1)
          }), 3e3);
          return () => {
            clearTimeout(UU)
          }
        }), [Aj]);
        const aj = wj || Aj && !uU && !rU.current || CU,
          zj = (uU && lU || aj) && !KU,
          fj = function(UU, jU) {
            const {
              isUiHiddenByPostMatch: eU
            } = (0, HU.p)(["isUiHiddenByPostMatch"]), nU = PF(), [OU, pU] = (0, FU.useState)(!1), [KU, TU] = (0, FU.useState)(!1);
            !OU && UU && nU && pU(!0), !KU || OU && !eU ? OU && KU && !UU && pU(!1) : TU(!1);
            const wU = OU && !eU && !KU && !jU;
            return (0, FU.useEffect)((() => {
              if (!wU) return;
              const UU = setTimeout((() => {
                TU(!0)
              }), 1e4);
              return () => {
                clearTimeout(UU)
              }
            }), [wU]), OU
          }(zj, KU),
          tj = wU && ej && null !== (UU = null === (jU = (0, sj.f)()) || void 0 === jU ? void 0 : jU.getBoundButton("menuConfirm")) && void 0 !== UU ? UU : null,
          Hj = (UU, jU) => OU("respawnPage:actionInSeconds", {
            action: UU,
            seconds: jU
          }),
          Dj = UU => Kj ? UU : Hj(UU, ZU.current),
          Rj = UU => {
            const jU = YU.current;
            return (0, qU.jsx)("span", {
              className: "RespawnActionLabel",
              "data-fit": jU > 0 ? Hj(UU, jU) : UU,
              children: (0, qU.jsx)("span", {
                children: Dj(UU)
              })
            })
          },
          Lj = (0, qU.jsxs)(qU.Fragment, {
            children: [null === tj && (rU.current ? OU("respawnPage:pressAnywhereToContinue") : Kj ? OU("respawnPage:respawning") : Dj(OU("general:respawn"))), null !== tj && (0, qU.jsx)(bF.b, {
              text: OU("controller:screensPressToContinue", {
                button: bF.d
              }),
              glyph: tj,
              className: "AutoRespawnContinueGlyph"
            })]
          });
        return (0, qU.jsx)(HF.c, {
          showing: uU && !CU,
          globallyUniqueKey: "RespawnComponent",
          alwaysMountChildren: !0,
          children: (0, qU.jsx)(XF.e, {
            show: uU || aj,
            className: pU()({
              RespawnFramingPostMatch: aj,
              RespawnBannerTail: aj && !wj,
              RespawnOverGameResults: qj
            }),
            "data-holds-camera-keeper": "",
            children: (0, qU.jsxs)(DF.d, {
              close: () => {
                AU(!1)
              },
              togglePointerLock: !1,
              closeOnPressBackground: !1,
              className: "RespawnBackgroundScreen",
              padLayerKind: IU.current || KU || CU ? null : "death",
              padBackCloses: !1,
              cameraKeeper: !0,
              children: [(0, YF.is99NightsCrazyGamesBundle)() && (0, qU.jsx)(cF.c, {
                onClick: BF.f,
                children: OU("homePage:backToGames")
              }), (0, qU.jsxs)("div", {
                className: "RespawnContainer",
                onClick: jj,
                children: [(0, qU.jsxs)("div", {
                  className: "RespawnTop",
                  children: [(0, qU.jsx)("div", {
                    ref: vU,
                    className: "RespawnSideSquareBannerDiv",
                    children: eU[0] > 925 && (0, xF.h)() && (0, qU.jsx)(SF.b, {
                      info: {
                        adType: "square",
                        adId: 1,
                        adAlias: "banner_respawn_1"
                      },
                      sizeInfo: {
                        parentRef: vU
                      },
                      showing: zj,
                      keepsAd: fj,
                      horizontalAlign: "start",
                      extraContrastBackgroundBox: "left",
                      noFillShowBloxdAdProbability: 0
                    })
                  }), (0, qU.jsx)("div", {
                    className: "RespawnMainContent",
                    children: (0, qU.jsxs)(LF.c, {
                      level: 3,
                      surface: "page",
                      className: pU()("RespawnMainContentInner", {
                        RespawnMainContentInnerPad: wU
                      }),
                      children: [IU.current && (null === RU || void 0 === RU ? void 0 : RU({
                        secondsLeft: ZU.current,
                        totalSeconds: YU.current,
                        alive: rU.current,
                        showing: uU,
                        status: Lj
                      })), IU.current && !RU && (0, qU.jsxs)("div", {
                        className: "AutoRespawnDeathInfo",
                        children: [(0, qU.jsxs)("div", {
                          className: "AutoRespawnDeathTitle FullyFancyText",
                          children: [(0, qU.jsx)(hU.c, {
                            name: "skull",
                            className: "AutoRespawnDeathIcon"
                          }), OU("respawnPage:youDied")]
                        }), (0, qU.jsx)("div", {
                          className: "AutoRespawnDeathCause FullyFancyText",
                          children: Lj
                        }), Tj && (0, qU.jsx)("div", {
                          className: "AutoRespawnStatus",
                          children: Tj
                        })]
                      }), !IU.current && (Sj = (0, qU.jsxs)(qU.Fragment, {
                        children: [(0, qU.jsxs)("div", {
                          className: pU()("RespawnPageButtons", {
                            RespawnPageButtonsVertical: !pj
                          }),
                          children: [oU && (0, qU.jsx)(cF.o, {
                            className: "RespawnPageButton",
                            padDefaultFocus: !0,
                            onClick: cU,
                            disabled: !Kj || !gU,
                            touchPressOn: "pointerup",
                            children: Rj(OU("respawnPage:playAgain"))
                          }), EU && (0, qU.jsx)(cF.f, {
                            className: "RespawnPageButton",
                            onClick: Oj,
                            padDefaultFocus: !oU,
                            padBack: "sessionBasedGame:stayInLobby" === NU,
                            disabled: !Kj || !gU,
                            touchPressOn: "pointerup",
                            children: Rj(OU(NU))
                          }), !(0, YF.is99NightsCrazyGamesBundle)() && (0, qU.jsx)(cF.T, {
                            className: "RespawnPageButton",
                            onClick: BF.f,
                            disabled: !Kj || !gU,
                            touchPressOn: "pointerup",
                            children: Rj(OU("respawnPage:exitGame"))
                          })]
                        }), pj && (0, qU.jsxs)("div", {
                          className: "RespawnPageOtherGames",
                          children: [(0, qU.jsx)("div", {
                            className: "RespawnPanelSectionTitle",
                            children: OU("respawnPage:orTry")
                          }), (0, qU.jsx)("div", {
                            className: "RespawnPageOtherGameThumbnails",
                            children: pj.map((UU => (0, qU.jsx)(rF.e, {
                              source: {
                                type: "game",
                                gameNameWithVariation: UU
                              },
                              disabled: !Kj || !gU,
                              gameWidth: "13rem",
                              hideDescription: !0,
                              hideFavourites: !0,
                              hideCcu: !0,
                              onClick: () => {
                                (0, HU.m)("inGameReplay"), nU((0, RF.e)(UU))
                              }
                            }, UU)))
                          })]
                        })]
                      }), SU ? SU(Sj, uU) : Sj), uU && (0, qU.jsx)(kF, {})]
                    })
                  }), (0, qU.jsx)("div", {
                    ref: dU,
                    className: "RespawnSideSquareBannerDiv"
                  })]
                }), (0, qU.jsx)("div", {
                  ref: xU,
                  className: "RespawnBottom",
                  children: (0, xF.h)() && (0, qU.jsx)(SF.b, {
                    info: {
                      adType: "leaderboard",
                      adId: 1,
                      adAlias: "banner_respawn_2"
                    },
                    sizeInfo: {
                      parentRef: xU
                    },
                    showing: zj,
                    keepsAd: fj,
                    verticalAlign: "end",
                    extraContrastBackgroundBox: "bottom",
                    noFillShowBloxdAdProbability: 1
                  })
                })]
              })]
            })
          })
        });
        var Sj
      }));

    function FO(UU) {
      let {
        children: jU
      } = UU;
      return (0, MU.h)("connectedGame", (UU => UU.replay)) ? null : (0, FU.createElement)(FU.Fragment, null, jU)
    }
    var OO = eU(39597),
      pO = eU(4995),
      KO = eU(42446),
      TO = eU(42452),
      wO = eU(4290),
      qO = eU(42458),
      uO = eU(7195);

    function AO(UU) {
      let {
        view: jU
      } = UU;
      const eU = (0, MU.j)("players"),
        nU = jU.advanced,
        [OU, KU] = (0, FU.useState)((() => new Set)),
        TU = jU.groups.flatMap((UU => UU.rows)),
        uU = (0, FU.useRef)(null),
        {
          after: AU
        } = (0, uO.f)(uU, "x");
      return (0, qU.jsx)("div", {
        ref: uU,
        className: pU()("PostMatchAdvanced", {
          MoreRight: AU
        }),
        children: (0, qU.jsxs)("table", {
          className: "PostMatchAdvancedTable",
          children: [(0, qU.jsx)("thead", {
            children: (0, qU.jsxs)("tr", {
              children: [(0, qU.jsx)("th", {
                className: "PostMatchAdvancedCorner"
              }), TU.map((UU => {
                var jU;
                const nU = (0, KO.o)(UU, eU.byId);
                return (0, qU.jsxs)("th", {
                  className: pU()("PostMatchAdvancedPlayer", {
                    IsLocal: UU.isLocal,
                    Left: !0 === UU.left
                  }),
                  style: {
                    "--teamColour": null !== (jU = UU.colour) && void 0 !== jU ? jU : void 0
                  },
                  children: [(0, qU.jsx)("span", {
                    className: "PostMatchAdvancedAvatar",
                    children: nU && (0, qU.jsx)(wO.b, {
                      cosmetics: nU
                    })
                  }), (0, qU.jsx)("span", {
                    className: "PostMatchAdvancedName",
                    children: UU.name
                  }), (0, qU.jsx)(TO.c, {
                    row: UU
                  }), (0, qU.jsx)(TO.d, {
                    row: UU
                  })]
                }, UU.index)
              }))]
            })
          }), (0, qU.jsx)("tbody", {
            children: nU.map((UU => {
              const jU = OU.has(UU.key);
              return (0, qU.jsxs)(FU.Fragment, {
                children: [(0, qU.jsx)("tr", {
                  className: "PostMatchAdvancedSection",
                  children: (0, qU.jsx)("th", {
                    colSpan: TU.length + 1,
                    children: (0, qU.jsxs)("button", {
                      type: "button",
                      className: "PostMatchAdvancedSectionToggle SmallTextBold",
                      "aria-expanded": !jU,
                      onClick: () => {
                        const eU = new Set(OU);
                        jU ? eU.delete(UU.key) : eU.add(UU.key), KU(eU)
                      },
                      children: [(0, qU.jsx)(hU.c, {
                        name: "angle-down",
                        className: pU()("PostMatchAdvancedChevron", {
                          Folded: jU
                        })
                      }), (0, qU.jsx)(wU.c, {
                        text: UU.label
                      })]
                    })
                  })
                }), !jU && UU.columns.map((UU => (0, qU.jsxs)("tr", {
                  children: [(0, qU.jsx)("th", {
                    className: "PostMatchAdvancedStat",
                    children: (0, qU.jsx)(qO.b, {
                      column: UU
                    })
                  }), TU.map((jU => {
                    var eU;
                    return (0, qU.jsx)("td", {
                      className: pU()({
                        IsLocal: jU.isLocal,
                        Left: !0 === jU.left
                      }),
                      children: (null !== (eU = jU.stats[UU.key]) && void 0 !== eU ? eU : 0).toLocaleString()
                    }, jU.index)
                  }))]
                }, UU.key)))]
              }, UU.key)
            }))
          })]
        })
      })
    }
    var lO = eU(42466),
      JO = eU(39640),
      WO = eU(6815);
    const aO = (0, FU.lazy)((() => (0, pO.d)(Promise.all([eU.e(328), eU.e(327)]).then((() => eU(55736))), (UU => UU.PostMatchWinners)))),
      zO = {
        victory: "postMatch:victory",
        defeat: "postMatch:defeat",
        draw: "postMatch:draw",
        coop: "postMatch:gameOver",
        over: "postMatch:matchOver"
      },
      fO = (0, FU.memo)((function() {
        var UU;
        const jU = (0, DU.h)("postMatchReport"),
          eU = (0, vF.m)(),
          nU = (0, OO.b)(),
          OU = !0 === eU && !nU,
          [pU, KU] = (0, FU.useState)(null),
          {
            isUiHidden: TU
          } = (0, HU.p)(["isUiHidden"]),
          wU = null !== jU && OU && pU !== jU.matchKey && !TU,
          uU = null !== (UU = null === jU || void 0 === jU ? void 0 : jU.matchKey) && void 0 !== UU ? UU : null,
          AU = (0, FU.useRef)({
            key: null,
            at: 0
          });
        null !== uU && AU.current.key !== uU && (AU.current = {
          key: uU,
          at: performance.now()
        });
        const lU = (0, DU.h)("postMatchLobby"),
          JU = (0, FU.useRef)({
            lobby: null,
            at: 0
          });
        return JU.current.lobby !== lU && (JU.current = {
          lobby: lU,
          at: performance.now()
        }), (0, FU.useEffect)((() => {
          null === uU ? (0, vF.h)() : (0, vF.e)(uU)
        }), [uU]), (0, FU.useEffect)((() => {
          null !== uU && void 0 !== eU && (0, vF.k)(uU, eU)
        }), [uU, eU]), (0, JO.o)(wU), (0, JO.e)(wU), (0, qU.jsx)(HF.c, {
          showing: wU,
          globallyUniqueKey: "PostMatchScreen",
          children: wU && null !== jU && (0, qU.jsx)(HO, {
            Hu: jU,
            arrivedAt: AU.current.at,
            lobbyStartsAt: tO(lU, JU.current.at),
            close: () => {
              KU(jU.matchKey)
            }
          }, jU.matchKey)
        })
      }));

    function tO(UU, jU) {
      if (null !== UU) return UU.neverStarts ? "never" : null === UU.startsInMs ? null : jU + UU.startsInMs
    }

    function HO(UU) {
      let {
        Hu: jU,
        arrivedAt: eU,
        lobbyStartsAt: nU,
        close: OU
      } = UU;
      const KU = (0, MU.j)("players"),
        TU = (0, FU.useMemo)((() => {
          var UU;
          return (0, KO.g)(jU, null !== (UU = KU.localId) && void 0 !== UU ? UU : null)
        }), [jU, KU.localId]),
        wU = (0, lO.g)("number" === typeof nU ? nU : eU + 1e3 * jU.secsUntilLobby),
        uU = "number" === typeof nU,
        [AU] = (0, FU.useState)((() => performance.now())),
        lU = (0, FU.useRef)({
          soon: uU,
          at: 0
        });
      lU.current.soon !== uU && (lU.current = {
        soon: uU,
        at: performance.now()
      });
      const JU = (0, JO.i)(AU),
        WU = (0, JO.l)(lU.current.at),
        [aU, zU] = (0, FU.useState)(!1),
        fU = TU.advanced.length > 0,
        tU = PF(),
        DU = function() {
          const [UU] = (0, XU.e)();
          return UU > 925
        }(),
        {
          isTouchScreen: RU
        } = (0, HU.p)(["isTouchScreen"]),
        LU = TU.winners.length > 0 && !aU;
      return (0, qU.jsx)(DF.d, {
        close: OU,
        togglePointerLock: !1,
        closeOnPressBackground: !1,
        className: pU()("PostMatchScreen", `Result-${TU.result}`, {
          WithBanners: tU,
          WithSideBanner: tU && DU,
          TouchScreen: RU
        }),
        padBackCloses: !0,
        cameraKeeper: !0,
        centerChildren: !1,
        children: (0, qU.jsxs)("div", {
          className: "PostMatchLayout",
          children: [(0, qU.jsxs)("div", {
            className: "PostMatchHeader",
            children: [(0, qU.jsx)(LO, {
              view: TU
            }), LU && (0, qU.jsx)(FU.Suspense, {
              fallback: null,
              children: (0, qU.jsx)(aO, {
                view: TU
              })
            }), (0, qU.jsxs)("div", {
              className: "PostMatchHeaderSide",
              children: ["never" !== nU && (0, qU.jsx)("div", {
                className: "PostMatchCountdown SmallTextBold",
                children: null === nU ? (0, qU.jsx)(RO, {}) : (0, qU.jsx)(DO, {
                  seconds: wU
                })
              }), (0, qU.jsx)(cO, {
                enabled: JU,
                settled: WU,
                close: OU,
                inLobby: void 0 !== nU,
                startingSoon: uU,
                advancedToggle: fU ? {
                  open: aU,
                  toggle: () => {
                    zU(!aU)
                  }
                } : null
              }), (0, qU.jsx)("div", {
                className: "PostMatchToastSlot",
                ref: WO.e
              })]
            })]
          }), (0, qU.jsxs)("div", {
            className: "PostMatchBody",
            children: [aU && (0, qU.jsx)(AO, {
              view: TU
            }), !aU && jU.columns.length > 0 && (0, qU.jsx)(TO.g, {
              view: TU
            })]
          })]
        })
      })
    }

    function DO(UU) {
      let {
        seconds: jU
      } = UU;
      const {
        t: eU
      } = (0, LU.P)();
      return (0, qU.jsx)(qU.Fragment, {
        children: eU("postMatch:nextGameIn", {
          seconds: String(jU)
        })
      })
    }

    function RO() {
      const {
        t: UU
      } = (0, LU.P)();
      return (0, qU.jsx)(qU.Fragment, {
        children: UU("clientGameLobby:waiting")
      })
    }

    function LO(UU) {
      var jU;
      let {
        view: eU
      } = UU;
      const {
        t: nU
      } = (0, LU.P)(), {
        Hu: FU,
        result: OU
      } = eU, pU = eU.winningGroup;
      return (0, qU.jsxs)("div", {
        className: "PostMatchBanner",
        children: [(0, qU.jsx)("div", {
          className: "PostMatchResult FullyFancyText",
          children: nU(zO[OU])
        }), (0, qU.jsxs)("div", {
          className: "PostMatchSubline SmallTextBold",
          children: [null !== FU.headline && (0, qU.jsx)(wU.c, {
            text: FU.headline
          }), null === FU.headline && void 0 !== pU && (0, qU.jsxs)("span", {
            children: [(0, qU.jsx)(TO.k, {
              Hu: FU,
              group: pU
            }), " ", nU(void 0 === (null === (jU = FU.teamLabels) || void 0 === jU ? void 0 : jU[pU.team]) ? "postMatch:teamWins" : "postMatch:sideWins")]
          }), null === FU.headline && void 0 === pU && !FU.teams && (0, qU.jsx)(SO, {
            view: eU
          })]
        })]
      })
    }

    function SO(UU) {
      let {
        view: jU
      } = UU;
      const {
        t: eU
      } = (0, LU.P)(), {
        local: nU
      } = jU, FU = jU.rows.filter((UU => !0 !== UU.left)), OU = FU.find((UU => UU.won)), pU = FU.filter((UU => !UU.isLocal));
      if (null !== nU && nU.won) {
        var KU, TU;
        if (2 === FU.length) return (0, qU.jsx)("span", {
          children: eU("postMatch:youBeat", {
            name: null !== (KU = null === (TU = pU[0]) || void 0 === TU ? void 0 : TU.name) && void 0 !== KU ? KU : ""
          })
        });
        if (FU.length < 2) return null
      }
      return null !== nU && FU.length > 2 && (0, KO.j)(jU.Hu) ? (0, qU.jsxs)("span", {
        children: [eU("postMatch:yourPlace", {
          place: String((0, KO.l)(nU)),
          count: String(jU.rows.length)
        }), !nU.won && void 0 !== OU && ` \xb7 ${eU("postMatch:playerWins",{name:OU.name})}`]
      }) : void 0 !== OU ? (0, qU.jsx)("span", {
        children: eU("postMatch:playerWins", {
          name: OU.name
        })
      }) : null
    }

    function cO(UU) {
      let {
        enabled: jU,
        settled: eU,
        close: nU,
        inLobby: FU,
        startingSoon: OU,
        advancedToggle: pU
      } = UU;
      const {
        t: KU
      } = (0, LU.P)(), TU = (0, jO.d)(), wU = (0, DU.h)("usePlayAgainButton");
      return (0, qU.jsxs)("div", {
        className: "PostMatchActions",
        children: [null !== pU && (0, qU.jsxs)(cF.i, {
          className: "PostMatchAction PostMatchAdvancedToggle",
          onClick: pU.toggle,
          analyticsClick: {
            id: "post_match.advanced",
            value: pU.open ? "close" : "open"
          },
          touchPressOn: "pointerup",
          children: [(0, qU.jsx)(hU.c, {
            name: pU.open ? "arrow-left" : "list"
          }), " ", KU(pU.open ? "postMatch:backToResults" : "postMatch:advancedStats")]
        }), OU && (0, qU.jsx)(cF.o, {
          className: "PostMatchAction PostMatchPlayInLobby",
          onClick: () => {
            eU && (UO(), nU())
          },
          analyticsClick: eU ? {
            id: "post_match.play_in_lobby"
          } : void 0,
          padDefaultFocus: !0,
          disabled: !jU,
          touchPressOn: "pointerup",
          children: KU("postMatch:playInLobby")
        }), !OU && (0, qU.jsx)(cF.f, {
          className: "PostMatchAction",
          onClick: () => {
            eU && (FU && UO(), nU())
          },
          analyticsClick: eU ? {
            id: "post_match.stay",
            value: FU ? "respawn" : "close"
          } : void 0,
          padDefaultFocus: !wU,
          padBack: !FU,
          disabled: !jU,
          touchPressOn: "pointerup",
          children: KU("sessionBasedGame:stayInLobby")
        }), !OU && wU && (0, qU.jsx)(cF.o, {
          className: "PostMatchAction",
          padDefaultFocus: !0,
          analyticsClick: eU ? {
            id: "post_match.play_again"
          } : void 0,
          onClick: () => {
            eU && TU()
          },
          disabled: !jU,
          touchPressOn: "pointerup",
          children: KU("respawnPage:playAgain")
        })]
      })
    }
    var NO = eU(42468);
    const XO = [{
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
      oO = [{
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
      EO = {
        duration: 300,
        easing: "ease-out",
        fill: "forwards"
      },
      BO = {
        duration: 400,
        easing: "ease-out",
        fill: "forwards"
      },
      ZO = (0, FU.memo)((function() {
        const UU = (0, FU.useRef)(null),
          jU = (0, FU.useRef)(null);

        function eU(eU) {
          var nU;
          let {
            nU: FU,
            screenPos: OU
          } = eU;
          const pU = UU.current;
          null === (nU = jU.current) || void 0 === nU || nU.cancel(), pU.classList.remove("HitmarkerCrit"), OU ? (pU.style.left = `${OU.x}%`, pU.style.top = `${OU.y}%`) : (pU.style.left = "50%", pU.style.top = "50%"), pU.style.rotate = 16 * (Math.random() - .5) + "deg", FU && pU.classList.add("HitmarkerCrit");
          const KU = pU.animate(FU ? oO : XO, FU ? BO : EO);
          jU.current = KU, KU.onfinish = () => {
            pU.classList.remove("HitmarkerCrit")
          }
        }
        return (0, TU.f)("localGunHitmarker", (UU => {
          let {
            nU: jU
          } = UU;
          eU({
            nU: jU
          })
        })), (0, TU.f)("yourAttackHit", (UU => {
          let {
            nU: jU,
            screenPos: nU
          } = UU;
          eU({
            nU: jU,
            screenPos: HU.e.get("isTouchScreen") ? nU : void 0
          })
        })), (0, TU.f)("sendHitmarker", (UU => {
          let {
            nU: jU,
            screenPos: nU
          } = UU;
          eU({
            nU: jU,
            screenPos: nU
          })
        })), (0, qU.jsxs)("div", {
          ref: UU,
          className: "Hitmarker",
          children: [(0, qU.jsx)("div", {
            className: "HitmarkerBar"
          }), (0, qU.jsx)("div", {
            className: "HitmarkerBar"
          }), (0, qU.jsx)("div", {
            className: "HitmarkerBar"
          }), (0, qU.jsx)("div", {
            className: "HitmarkerBar"
          })]
        })
      }));
    var rO = eU(12896);

    function YO() {
      const UU = (0, FU.useRef)(!0);
      return (0, TU.f)("localBlockMined", (() => {
        Ce.h.play("blockMined")
      })), (0, TU.f)("yourAttackHit", (0, rO.h)((() => {
        Ce.h.play("hitLanded")
      }))), (0, TU.f)("localGunHitmarker", (() => {
        Ce.h.play("hitLanded")
      })), (0, TU.f)("damagedByOtherPlayer", (0, rO.h)((() => {
        Ce.h.play("damageTaken")
      }))), (0, MU.b)("localPlayerAliveSet", (jU => {
        !jU && UU.current && Ce.h.play("death"), UU.current = jU
      })), null
    }
    var IO = eU(4409),
      GO = eU.n(IO),
      hO = eU(2746),
      VO = eU(2733),
      yO = eU(6426),
      iO = eU(39407),
      gO = eU(42487);
    const QO = kU.yd ? 7e7 : 7e3,
      CO = GO()("#ffffff").alpha(.5).string();

    function mO(UU) {
      const jU = (0, yO.d)(UU);
      return void 0 !== jU && "Gun" === (0, iO.itemTypeOf)(jU)
    }

    function kO(UU) {
      if (!UU) return console.error(`Killfeed colour was ${UU}`), null;
      try {
        return GO()(UU)
      } catch {
        return console.warn(`Killfeed colour ${UU} is not a colour`), null
      }
    }

    function sO(UU) {
      return (0, rO.e)(UU.id, (() => UU.local))
    }
    const bO = "MeasuringRows",
      MO = "OverTouchKeys";
    const xO = (0, FU.memo)((function() {
      const {
        t: UU
      } = (0, LU.P)(), jU = (0, FU.useRef)([]), eU = (0, iU.c)(), [nU, OU] = (0, FU.useState)(null), KU = function(UU) {
        const [jU, eU] = (0, FU.useState)(0), nU = (0, FU.useCallback)((UU => {
          const jU = () => {
              var jU, nU, FU, OU;
              UU.classList.add(bO);
              const pU = [...UU.querySelectorAll(":scope > .IndividualKillWrapper")].map((UU => UU.getBoundingClientRect()));
              UU.classList.remove(bO);
              const KU = null !== (jU = null === (nU = pU[0]) || void 0 === nU ? void 0 : nU.top) && void 0 !== jU ? jU : 0,
                TU = null !== (FU = null === (OU = pU.at(-1)) || void 0 === OU ? void 0 : OU.bottom) && void 0 !== FU ? FU : 0,
                wU = [];
              let qU = 1 / 0,
                uU = -1 / 0;
              for (let UU = pU.length - 1; UU >= 0; UU--) qU = Math.min(qU, pU[UU].left), uU = Math.max(uU, pU[UU].right), wU[UU] = {
                left: qU,
                right: uU
              };
              let AU = 0;
              for (; AU < pU.length;) {
                const UU = (0, Wj.i)(wU[AU].left, wU[AU].right, KU);
                if (null === UU || TU - (pU[AU].top - KU) <= UU - Wj.c) break;
                AU++
              }
              eU(AU)
            },
            nU = document.querySelector(gO.i),
            FU = new ResizeObserver(jU);
          return nU && FU.observe(nU), jU(), {
            layout: jU,
            clear: () => {
              FU.disconnect(), eU(0)
            }
          }
        }), []), OU = (0, Wj.p)(UU, nU);
        return (0, FU.useLayoutEffect)((() => {
          OU()
        })), (0, TU.f)(gO.g, OU), jU
      }(nU);
      (0, TU.f)(Oj.f, eU), (0, MU.b)("kill", (function(nU) {
        var FU, OU, pU, KU, TU, wU, qU, uU, AU, lU;
        const {
          killer: WU,
          victim: aU,
          withItem: zU,
          killstreak: fU
        } = nU, tU = jU.current;
        if (tU.length >= 3) {
          const UU = tU.shift();
          clearTimeout(UU.timeout)
        }
        const HU = JU.gameBridge.latest("hiddenPlayerNames"),
          DU = (0, Oj.k)(),
          RU = kO(WU.colour),
          LU = kO(aU.colour),
          SU = {
            deadName: IF(aU, UU),
            killerName: IF(WU, UU),
            isFriend: {
              killer: (0, hO.e)(WU.realName, HU),
              dead: (0, hO.e)(aU.realName, HU)
            },
            withItem: zU,
            wasHeadshot: null !== WU.id && null !== aU.id && null !== (FU = null === DU || void 0 === DU || null === (OU = DU.headshot) || void 0 === OU ? void 0 : OU.call(DU, WU.id, aU.id)) && void 0 !== FU && FU,
            killstreakLabel: fU >= 2 && null !== (pU = null === DU || void 0 === DU || null === (KU = DU.streakLabel) || void 0 === KU ? void 0 : KU.call(DU, fU)) && void 0 !== pU ? pU : null,
            killstreak: fU,
            isLocal: sO(WU) || sO(aU),
            timeout: setTimeout((() => {
              tU.shift(), eU()
            }), QO),
            reactId: `${null!==(TU=WU.id)&&void 0!==TU?TU:WU.shownName}|${null!==(wU=aU.id)&&void 0!==wU?wU:aU.shownName}|${Date.now()}`,
            kill: nU,
            arrivedAt: performance.now(),
            killerBackground: null !== (qU = null === RU || void 0 === RU ? void 0 : RU.alpha(.5).string()) && void 0 !== qU ? qU : CO,
            deadBackground: null !== (uU = null === LU || void 0 === LU ? void 0 : LU.alpha(.5).string()) && void 0 !== uU ? uU : CO,
            killerColour: null !== (AU = null === RU || void 0 === RU ? void 0 : RU.string()) && void 0 !== AU ? AU : null,
            deadColour: null !== (lU = null === LU || void 0 === LU ? void 0 : LU.string()) && void 0 !== lU ? lU : null
          };
        tU.push(SU), eU()
      })), (0, FU.useEffect)((() => {
        const UU = jU.current;
        return () => {
          for (; UU.length > 0;) {
            const {
              timeout: jU
            } = UU.pop();
            clearTimeout(jU)
          }
        }
      }), []);
      const wU = (0, Oj.k)(),
        uU = new Set(jU.current.slice(0, KU).map((UU => {
          let {
            reactId: jU
          } = UU;
          return jU
        })));
      return (0, qU.jsx)("div", {
        ref: OU,
        className: "Killfeed",
        children: jU.current.map((UU => {
          var jU, eU, nU;
          let {
            kill: FU,
            arrivedAt: OU,
            deadName: KU,
            killerName: TU,
            withItem: AU,
            wasHeadshot: lU,
            killstreak: JU,
            killstreakLabel: WU,
            isLocal: aU,
            killerBackground: zU,
            deadBackground: fU,
            killerColour: tU,
            deadColour: HU,
            reactId: DU,
            isFriend: RU
          } = UU;
          const LU = null !== (jU = null === wU || void 0 === wU || null === (eU = wU.mark) || void 0 === eU ? void 0 : eU.call(wU, FU, OU)) && void 0 !== jU ? jU : null;
          return (0, qU.jsxs)(LF.c, {
            level: 3,
            className: pU()("IndividualKillWrapper SmallTextLight", null === LU || void 0 === LU ? void 0 : LU.className, {
              Local: aU,
              [MO]: uU.has(DU)
            }),
            style: {
              "--killfeedBackground": `linear-gradient(90deg, ${zU} calc(100% - 10rem), ${fU} 100%)`,
              "--killfeedKillerColour": null !== tU && void 0 !== tU ? tU : void 0,
              "--killfeedDeadColour": null !== HU && void 0 !== HU ? HU : void 0
            },
            children: [JU >= 2 && null === WU && (0, qU.jsx)("div", {
              className: "KillfeedKillstreak",
              children: (0, kU.N)(JU)
            }), (0, qU.jsx)("div", {
              className: "KillfeedKillerName",
              children: TU
            }), RU.killer && (0, qU.jsx)(VO.d, {}), null !== WU && (0, qU.jsx)("div", {
              className: "KillfeedKillstreak",
              children: WU
            }), (0, qU.jsx)("div", {
              className: pU()("KillfeedItem", {
                Gun: mO(AU)
              }),
              children: (0, qU.jsx)(YU.c, {
                itemName: AU,
                amount: 0,
                gunTransform: "scaleX(-1)",
                itemMarginTop: 0
              })
            }), lU ? (0, qU.jsx)(hU.c, {
              name: "crosshairs",
              className: "3x KillfeedHeadshotIcon"
            }) : null, (null === LU || void 0 === LU ? void 0 : LU.tag) && (0, qU.jsx)("div", {
              className: "KillfeedTag",
              children: LU.tag
            }), (0, qU.jsx)("div", {
              className: "KillfeedDeadName",
              children: null !== (nU = null === LU || void 0 === LU ? void 0 : LU.victimName) && void 0 !== nU ? nU : KU
            }), RU.dead && (0, qU.jsx)(VO.d, {})]
          }, DU)
        }))
      })
    }));
    var vO = eU(42482);
    const PO = [dO()];

    function dO() {
      return {
        source: null,
        direction: null,
        RuU: null,
        timeout: void 0,
        writtenAngle: null
      }
    }

    function Up(UU) {
      return PO.find((jU => null !== jU.source && jU.source === UU))
    }

    function jp(UU) {
      clearTimeout(UU.timeout), UU.source = null, UU.direction = null, UU.writtenAngle = null, UU.RuU && (UU.RuU.style.rotate = "")
    }
    const ep = (0, FU.memo)((function() {
      const [, UU] = (0, FU.useReducer)((UU => UU + 1), 0);
      return (0, TU.f)("damagedByOtherPlayer", (jU => {
        let {
          Jj: eU,
          direction: nU
        } = jU;
        const FU = eU || "nonDirectional",
          OU = function(UU) {
            var jU;
            const eU = null !== (jU = Up(UU)) && void 0 !== jU ? jU : PO.find((UU => null === UU.source));
            if (eU) return eU;
            const nU = {
              source: null,
              direction: null,
              RuU: null,
              timeout: void 0,
              writtenAngle: null
            };
            return PO.push(nU), nU
          }(FU);
        clearTimeout(OU.timeout), OU.source = FU, OU.direction = nU, OU.timeout = setTimeout((() => {
          jp(OU), UU()
        }), 800), UU()
      })), (0, MU.b)("kill", (jU => {
        let {
          killer: eU,
          victim: nU
        } = jU;
        const FU = (0, rO.e)(eU.id, (() => eU.local)) && Up(nU.id);
        FU && (jp(FU), UU())
      })), (0, FU.useEffect)((() => {
        const UU = (0, vO.f)("turnDamageIndicators", np);
        return () => {
          UU(), PO.forEach(jp)
        }
      }), []), (0, qU.jsx)("div", {
        className: "DirectionalDamage",
        children: PO.map(((UU, jU) => (0, qU.jsx)("div", {
          ref: jU => {
            UU.RuU = jU
          },
          className: pU()("DamageIndicator", {
            DamageIndicatorFullCircle: (0, lj.I)(UU.direction),
            DamageIndicatorIdle: null === UU.source
          })
        }, jU)))
      })
    }));

    function np(UU) {
      for (const jU of PO) {
        if (null === jU.source || (0, lj.I)(jU.direction)) continue;
        const eU = jU.direction - UU;
        eU !== jU.writtenAngle && (jU.writtenAngle = eU, jU.RuU.style.rotate = `${eU}rad`)
      }
    }
    var Fp = eU(42491),
      Op = eU(38974);
    const pp = 20 * Math.PI / 180,
      Kp = new Map,
      Tp = 25 * Math.PI / 180,
      wp = Array.from({
        length: 6
      }, (() => ({
        kind: null,
        direction: 0,
        shownAt: 0,
        RuU: null,
        fade: null,
        timeout: void 0,
        writtenAngle: null,
        away: !1
      })));
    let qp = null,
      Ap = null,
      lp = [];

    function Jp(UU) {
      const jU = "combat" === UU.kind || "explosion" === UU.kind,
        eU = null !== Ap && null !== UU.writtenAngle && function(UU, jU, eU, nU) {
          const FU = jU.width / 3.8,
            OU = (nU ? .7 : .35) * FU + 1,
            pU = (nU ? .175 : .1) * FU + 1,
            KU = jU.width / 2 - pU,
            TU = Math.sin(UU),
            wU = Math.cos(UU),
            qU = jU.left + jU.width / 2 + TU * KU,
            uU = jU.top + jU.height / 2 - wU * KU,
            AU = Math.abs(wU) * OU + Math.abs(TU) * pU,
            lU = Math.abs(TU) * OU + Math.abs(wU) * pU;
          return eU.some((UU => qU + AU > UU.left - 2 && qU - AU < UU.right + 2 && uU + lU > UU.top - 2 && uU - lU < UU.bottom + 2))
        }(UU.writtenAngle, Ap, lp, jU);
      eU !== UU.away && UU.RuU && (UU.away = eU, UU.RuU.classList.toggle("SoundCueAway", eU))
    }
    let Wp = 0;

    function ap(UU) {
      var jU;
      clearTimeout(UU.timeout), null === (jU = UU.fade) || void 0 === jU || jU.cancel(), UU.fade = null, UU.kind = null, UU.writtenAngle = null, UU.away = !1, UU.RuU && (UU.RuU.className = "SoundCue SoundCueIdle", UU.RuU.style.rotate = "")
    }

    function zp(UU, jU) {
      var eU, nU, FU;
      const OU = performance.now();
      if (Math.abs((0, Fp.z)(Wp, jU)) < pp || OU - (null !== (eU = Kp.get(UU)) && void 0 !== eU ? eU : -1 / 0) < 250) return;
      Kp.set(UU, OU), null === (nU = qp) || void 0 === nU || nU();
      const pU = function(UU, jU) {
          const eU = wp.find((eU => eU.kind === UU && Math.abs((0, Fp.z)(eU.direction, jU)) < Tp));
          if (eU) return eU;
          return wp.find((UU => null === UU.kind)) || wp.reduce(((UU, jU) => jU.shownAt < UU.shownAt ? jU : UU))
        }(UU, jU),
        KU = pU.RuU;
      KU && (clearTimeout(pU.timeout), null === (FU = pU.fade) || void 0 === FU || FU.cancel(), pU.kind = UU, pU.direction = jU, pU.shownAt = OU, KU.className = `SoundCue SoundCue-${UU}`, pU.away = !1, fp(pU, Wp), Jp(pU), pU.fade = KU.animate([{
        opacity: 1
      }, {
        opacity: 1,
        offset: .5
      }, {
        opacity: 0
      }], {
        duration: 1200,
        fill: "forwards"
      }), pU.timeout = setTimeout((() => {
        ap(pU)
      }), 1200))
    }

    function fp(UU, jU) {
      const eU = UU.direction - jU;
      eU !== UU.writtenAngle && UU.RuU && (UU.writtenAngle = eU, UU.RuU.style.rotate = `${eU}rad`, Jp(UU))
    }

    function tp(UU) {
      Wp = UU;
      for (const jU of wp) null !== jU.kind && fp(jU, UU)
    }
    const Hp = (0, FU.memo)((function() {
        const UU = (0, FU.useRef)(null);
        return (0, FU.useEffect)((() => {
          const jU = UU.current,
            eU = () => {
              const {
                anywhere: UU,
                boxes: eU
              } = (0, pF.c)();
              jU.classList.toggle("SoundDirectionsHidden", UU), Ap = jU.getBoundingClientRect(), lp = eU;
              for (const jU of wp) Jp(jU)
            };
          let nU = 0;
          const FU = () => {
            cancelAnimationFrame(nU), nU = requestAnimationFrame((() => {
              nU = requestAnimationFrame(eU)
            }))
          };
          eU(), qp = eU, window.addEventListener("resize", FU);
          const OU = (0, pF.h)(eU),
            pU = new ResizeObserver(eU);
          return pU.observe(jU), () => {
            pU.disconnect(), OU(), window.removeEventListener("resize", FU), cancelAnimationFrame(nU), qp = null, Ap = null, lp = []
          }
        }), []), (0, FU.useEffect)((() => {
          const UU = (0, vO.f)("turnSoundCues", tp),
            jU = (0, Op.e)(zp);
          return () => {
            jU(), UU(), wp.forEach(ap), Kp.clear()
          }
        }), []), (0, qU.jsx)("div", {
          ref: UU,
          className: "SoundDirections",
          children: wp.map(((UU, jU) => (0, qU.jsx)("div", {
            ref: jU => {
              UU.RuU = jU
            },
            className: "SoundCue SoundCueIdle"
          }, jU)))
        })
      })),
      Dp = (0, FU.memo)((function() {
        const {
          clientEscMenuOptions: UU
        } = (0, HU.p)(["clientEscMenuOptions"]);
        return UU.showSoundDirections ? (0, qU.jsxs)(qU.Fragment, {
          children: [(0, qU.jsx)(Hp, {}), (0, qU.jsx)(Rp, {})]
        }) : null
      })),
      Rp = (0, FU.memo)((function() {
        const [UU, jU] = (0, FU.useState)((() => {
          var UU;
          return null === (UU = JU.gameBridge.latest("localPlayerAlive")) || void 0 === UU || UU
        }));
        return (0, MU.b)("localPlayerAliveSet", jU), (0, pF.g)(!UU), null
      }));
    var Lp = eU(41710);
    const Sp = (0, FU.memo)((function() {
      const {
        clientEscMenuOptions: UU
      } = (0, HU.p)(["clientEscMenuOptions"]), jU = UU.showTeamSymbols;
      return (0, FU.useEffect)((() => {
        (0, Lp.f)(jU)
      }), [jU]), null
    }));
    var cp = eU(42497),
      Np = eU(1679);
    const Xp = {},
      op = (0, FU.memo)((function() {
        const UU = (0, FU.useRef)({}),
          [, jU] = (0, FU.useReducer)((UU => UU + 1), 0);
        (0, TU.f)("setDirectionArrow", (eU => {
          let {
            id: nU,
            position: FU,
            style: OU,
            text: pU,
            Kp: KU
          } = eU;
          const TU = UU.current,
            wU = OU || Xp,
            qU = pU,
            uU = TU[nU];
          if (!uU) return TU[nU] = {
            position: FU,
            style: wU,
            text: qU,
            shouldShowDistance: KU,
            RuU: null,
            chevronElement: null,
            distanceElement: null,
            lastRenderedDist: -1,
            lastDistUpdateTime: 0,
            lastScreenX: NaN,
            lastScreenY: NaN,
            onScreen: void 0
          }, void jU();
          const AU = !TF()(uU.style, wU) || !TF()(uU.text, qU) || uU.shouldShowDistance !== KU;
          uU.position = FU, uU.style = wU, uU.text = qU, uU.shouldShowDistance = KU, AU && jU()
        })), (0, TU.f)("clearDirectionArrow", (eU => {
          let {
            id: nU
          } = eU;
          const FU = UU.current;
          if (null === nU)
            for (const UU in FU) delete FU[UU];
          else delete FU[nU];
          jU()
        })), (0, FU.useEffect)((() => {
          const jU = UU.current,
            eU = (0, Np.O)((() => {
              ! function(UU) {
                const jU = JU.gameBridge.lookup("localPos", null),
                  eU = Jj.c - Ep,
                  nU = (0, Jj.l)() - Ep;
                for (const FU in UU) {
                  const OU = UU[FU];
                  if (!OU.RuU) continue;
                  const pU = JU.gameBridge.lookup("screenPos", OU.position),
                    KU = pU.x - 50,
                    TU = pU.y - 50;
                  pU.x === OU.lastScreenX && pU.y === OU.lastScreenY || (OU.lastScreenX = pU.x, OU.lastScreenY = pU.y, OU.RuU.style.translate = `${pU.x}vw ${pU.y}vh`, OU.chevronElement && (OU.chevronElement.style.rotate = `${kU.e.fastATan2(TU,KU)}rad`));
                  const wU = Math.abs(KU) < eU && Math.abs(TU) < nU;
                  if (wU !== OU.onScreen && (OU.onScreen = wU, OU.RuU.classList.toggle("DirectionArrowOnScreen", wU)), OU.shouldShowDistance && OU.distanceElement) {
                    const UU = OU.position[0] - jU[0],
                      eU = OU.position[1] - jU[1],
                      nU = OU.position[2] - jU[2],
                      FU = Math.round(Math.sqrt(UU * UU + eU * eU + nU * nU));
                    (-1 === OU.lastRenderedDist || (0, cp.b)(FU, OU.lastRenderedDist, OU.lastDistUpdateTime)) && (OU.distanceElement.textContent = `${FU}m`, OU.lastRenderedDist = FU, OU.lastDistUpdateTime = Date.now() + Math.floor(100 * Math.random()))
                  }
                }
              }(jU)
            }));
          return () => {
            eU();
            for (const UU in jU) delete jU[UU]
          }
        }), []);
        const eU = UU.current;
        return (0, qU.jsx)("div", {
          className: "DirectionArrows",
          children: Object.entries(eU).map((UU => {
            var jU;
            let [nU, FU] = UU;
            const OU = null !== (jU = (0, sU.kc)(FU.style)) && void 0 !== jU ? jU : "#ffffff";
            return (0, qU.jsxs)("div", {
              ref: UU => {
                eU[nU] && (eU[nU].RuU = UU)
              },
              className: "DirectionArrow",
              style: {
                fontSize: FU.style.fontSize,
                opacity: FU.style.opacity
              },
              children: [(0, qU.jsxs)("div", {
                className: "DirectionArrowChevron",
                ref: UU => {
                  eU[nU] && (eU[nU].chevronElement = UU)
                },
                children: [(0, qU.jsxs)("div", {
                  className: "DirectionArrowShadowLayer",
                  children: [(0, qU.jsx)("div", {
                    className: "DirectionArrowBar"
                  }), (0, qU.jsx)("div", {
                    className: "DirectionArrowBar"
                  })]
                }), (0, qU.jsxs)("div", {
                  className: "DirectionArrowBarLayer",
                  children: [(0, qU.jsx)("div", {
                    className: "DirectionArrowBar",
                    style: {
                      background: OU
                    }
                  }), (0, qU.jsx)("div", {
                    className: "DirectionArrowBar",
                    style: {
                      background: OU
                    }
                  })]
                })]
              }), (0, qU.jsx)("div", {
                className: "DirectionArrowMarker",
                style: {
                  background: OU,
                  boxShadow: `0 0 3px rgba(0, 0, 0, 0.8), 0 0 8px ${OU}`
                }
              }), FU.text && (0, qU.jsx)("div", {
                className: "DirectionArrowLabel SmallTextLight",
                style: {
                  color: OU,
                  fontWeight: FU.style.fontWeight,
                  fontStyle: FU.style.fontStyle
                },
                children: (0, qU.jsx)(wU.c, {
                  text: FU.text
                })
              }), FU.shouldShowDistance && (0, qU.jsx)("div", {
                className: "DirectionArrowDistance SmallTextLight",
                ref: UU => {
                  eU[nU] && (eU[nU].distanceElement = UU)
                },
                style: {
                  color: OU,
                  fontWeight: FU.style.fontWeight,
                  fontStyle: FU.style.fontStyle
                }
              })]
            }, nU)
          }))
        })
      })),
      Ep = .5;
    const Bp = (0, FU.memo)((function(UU) {
        let {
          isTouchScreen: jU
        } = UU;
        return (0, qU.jsxs)("div", {
          className: "BottomRightElements",
          "data-camera-keeper-host": "",
          children: [(0, qU.jsx)(Ip, {}), jU && (0, qU.jsx)(Cn, {})]
        })
      })),
      Zp = {
        readyForNext: 0,
        running: 1
      },
      rp = 50;

    function Yp(UU) {
      console.assert(UU.state.current === Zp.readyForNext);
      const jU = UU.queue.current,
        eU = UU.foreground.current;
      if (jU.length > 0 && eU) {
        const {
          toFraction: nU,
          toDuration: FU
        } = jU.shift();
        UU.state.current = Zp.running, eU.style.transition = `transform ${Math.max(FU-rp,0)}ms linear`, eU.classList.remove("Complete"), UU.timeout.current = setTimeout((() => {
          eU.style.transform = `scaleX(${nU})`, UU.timeout.current = setTimeout((() => {
            1 === nU && eU.classList.add("Complete"), UU.state.current = Zp.readyForNext, Yp(UU)
          }), Math.max(FU - rp, 0))
        }), rp)
      }
    }

    function Ip() {
      const UU = (0, FU.useRef)([]),
        jU = (0, FU.useRef)(Zp.readyForNext),
        eU = (0, FU.useRef)(void 0),
        nU = (0, FU.useRef)(null),
        OU = (0, FU.useRef)({
          queue: UU,
          state: jU,
          timeout: eU,
          foreground: nU
        }),
        pU = (0, DU.d)("showProgressBar");
      if ((0, FU.useLayoutEffect)((() => (pU && jU.current === Zp.readyForNext && Yp(OU.current), () => {
          jU.current = Zp.readyForNext, clearTimeout(eU.current), pU && (UU.current.length = 0)
        })), [pU]), (0, FU.useEffect)((() => (0, rO.k)((() => {
          clearTimeout(eU.current), jU.current = Zp.readyForNext, UU.current.length = 0;
          const FU = nU.current;
          FU && (FU.style.transition = "none", FU.style.transform = "scaleX(0)", FU.classList.remove("Complete"))
        }))), []), (0, TU.f)("progressBarUpdate", (eU => {
          let {
            toFraction: nU,
            toDuration: FU
          } = eU;
          UU.current.push({
            toFraction: nU,
            toDuration: FU
          }), jU.current === Zp.readyForNext && Yp(OU.current)
        })), !pU) return null;
      return (0, qU.jsx)("div", {
        className: "ProgressBarBackground",
        children: (0, qU.jsx)("div", {
          className: "ProgressBarForeground",
          ref: nU,
          style: {
            width: "15vw",
            transformOrigin: "left center",
            transform: "scaleX(0)"
          }
        })
      })
    }
    var Gp = eU(4466);
    const hp = ["--notchTop", "--notchRight", "--notchBottom", "--notchLeft"];

    function Vp() {
      const UU = document.documentElement;
      return xe.J.map(zj.E).filter((jU => UU.classList.contains(jU)))
    }

    function yp(UU) {
      const jU = document.documentElement;
      return jU.classList.remove(...UU), () => {
        jU.classList.add(...UU)
      }
    }

    function ip(UU) {
      const {
        isTouchScreen: jU
      } = (0, HU.p)(["isTouchScreen"]);
      (0, FU.useLayoutEffect)((() => {
        if (!jU) return;
        const eU = UU.current,
          nU = document.querySelector(`.${gO.t}`),
          FU = UU => {
            const jU = () => {
              const jU = UU.querySelector(Gp.j),
                nU = Vp();
              jU && (0, Gp.z)(jU, nU.length > 0, (() => yp(nU)));
              const FU = `${Math.floor(function(UU,jU,eU){const nU=document.documentElement,FU=nU.classList.contains((0,zj.L)("menu")),OU=nU.style.getPropertyValue((0,zj.S)("menu"));if(!FU&&""===OU)return UU.getBoundingClientRect().left;const pU=jU?(0,Gp.m)(jU):()=>{},KU=yp(eU);nU.classList.remove((0,zj.L)("menu")),nU.style.removeProperty((0,zj.S)("menu"));const TU=UU.getBoundingClientRect().left;return KU(),pU(),FU&&nU.classList.add((0,zj.L)("menu")),""!==OU&&nU.style.setProperty((0,zj.S)("menu"),OU),TU}(UU,jU,nU)-eU.getBoundingClientRect().left-4)}px`;
              eU.style.getPropertyValue("--InGameHeaderMaxWidth") !== FU && eU.style.setProperty("--InGameHeaderMaxWidth", FU)
            };
            jU();
            const FU = new ResizeObserver(jU);
            FU.observe(UU), FU.observe(nU), window.addEventListener("resize", jU);
            const OU = () => hp.map((UU => document.documentElement.style.getPropertyValue(UU))).join();
            let pU = OU();
            const KU = new MutationObserver((() => {
              const UU = OU();
              UU !== pU && (pU = UU, jU())
            }));
            KU.observe(document.documentElement, {
              attributes: !0,
              attributeFilter: ["style"]
            });
            const TU = (0, lU.q)(zj.g, jU),
              wU = new MutationObserver((() => {
                (function(UU) {
                  if (Vp().length > 0) return !0;
                  const jU = UU.querySelector(Gp.j);
                  return null !== jU && (0, Gp.n)(jU)
                })(UU) && jU()
              }));
            return wU.observe(UU, {
              childList: !0,
              subtree: !0
            }), () => {
              FU.disconnect(), KU.disconnect(), wU.disconnect(), TU(), window.removeEventListener("resize", jU);
              const eU = UU.querySelector(Gp.j);
              eU && (0, Gp.m)(eU)
            }
          },
          OU = () => nU.querySelector(".TopRightIconsContainer"),
          pU = OU();
        let KU;
        if (pU) KU = FU(pU);
        else {
          const UU = new MutationObserver((() => {
            const jU = OU();
            jU && (UU.disconnect(), KU = FU(jU))
          }));
          UU.observe(nU, {
            childList: !0,
            subtree: !0
          }), KU = () => {
            UU.disconnect()
          }
        }
        return () => {
          KU(), eU.style.removeProperty("--InGameHeaderMaxWidth")
        }
      }), [jU, UU])
    }
    var gp = eU(3428),
      Qp = eU(6776),
      Cp = eU(2020),
      mp = eU(2240),
      kp = eU(2246),
      sp = eU(1475),
      bp = eU(3297),
      Mp = eU(1858);
    const xp = 2e4,
      vp = 6e5,
      Pp = new Set;

    function dp() {
      const {
        gameEntrySource: UU,
        loadingOverlayVisible: jU
      } = (0, HU.p)(["gameEntrySource", "loadingOverlayVisible"]), eU = (0, MU.h)("connectedGame", (UU => (0, bp.m)(UU) ? UU.lobbyName : null)), nU = (0, MU.j)("localPlayerAlive"), OU = (0, MU.h)("players", (UU => null !== UU.localId && void 0 !== UU.byId[UU.localId])), [pU, KU] = (0, FU.useState)(null);
      return !jU && nU && OU && null !== eU && pU !== eU && KU(eU), (0, FU.useEffect)((() => {
        if (!(0, bp.q)(UU) || null === pU || pU !== eU || Pp.has(pU)) return;
        const jU = setTimeout((() => {
          Pp.add(pU), async function(UU) {
            const jU = await sp.userContextManager.getCurrentUserContext();
            let eU;
            try {
              eU = (await Cp.e.getWorldOwnerFriendOffer(jU)).owner
            } catch (FU) {
              return void console.warn("Couldn't ask who owns this world", FU)
            }
            if (!eU || (0, bp.v)(eU.name, Date.now())) return;
            const nU = eU;
            ! function(UU, jU) {
              const eU = Date.now() + vp;
              let nU = Date.now(),
                FU = 0;
              const OU = () => {
                const pU = Date.now(),
                  KU = JU.gameBridge.latest("connectedGame");
                KU.lobbyName !== UU || pU > eU || (null === KU.websocketUrl ? nU = 1 / 0 : nU === 1 / 0 && !HU.e.get("loadingOverlayVisible") && JU.gameBridge.latest("localPlayerAlive") && (nU = pU + xp), FU = pU < nU || !JU.gameBridge.latest("localPlayerAlive") || HU.e.get("isUiHidden") || HU.e.get("isUiHiddenByCamera") || (0, oU.isTypingInInput)() || HU.e.get("loadingOverlayVisible") || (0, Ke.s)() || (0, gp.e)() || (0, Mp.o)() ? 0 : FU + 1, FU >= 2 ? jU() : setTimeout(OU, 500))
              };
              OU()
            }(UU, (() => {
              (0, bp.i)(mp.d.getSocialState().friends, nU.name) || ((0, bp.u)(nU.name, Date.now()), kp.h.showWorldOwnerOffer(nU), (0, Zn.reportAnalyticsClick)({
                id: "social.world_owner_offer",
                value: "shown"
              }))
            }))
          }(pU).catch((UU => {
            console.error("Failed to offer the world's owner as a friend", UU)
          }))
        }), xp);
        return () => {
          clearTimeout(jU)
        }
      }), [UU, pU, eU]), null
    }
    eU(4082);
    var UK = eU(91),
      jK = eU(843),
      eK = eU(3014),
      nK = eU(42501),
      FK = eU(4624),
      OK = eU(3395),
      pK = eU(4077),
      KK = eU(6836);
    const TK = "dailyDropInGameAnnounced";

    function wK(UU) {
      const jU = jK.c.save_prompt_where_v1;
      return UU.signIn && ("hud_chip" === jU || "exit_sheet" === jU) && (0, eK.c)("signIn")
    }

    function qK() {
      const {
        userContext: UU
      } = (0, fU.b)(), jU = (0, FU.useRef)(UU);
      jU.current = UU;
      const {
        health: eU,
        shield: nU
      } = (0, MU.j)("health");
      uK(eU), uK(nU), (0, nK.e)((() => {
        (0, OK.M)(Date.now())
      })), (0, FU.useEffect)((() => {
        let UU = 0;
        const eU = setInterval((() => {
          const eU = Date.now();
          "inGame" === HU.e.get("gameState") && JU.gameBridge.latest("localPlayerAlive") && !HU.e.get("loadingOverlayVisible") && !document.hidden && (0, OK.c)(1e3);
          const nU = (0, OK.x)();
          nU >= 18e4 && (0, OK.i)() && async function(UU) {
              var jU;
              return {
                signIn: !UU.isLoggedIn() && (0, pK.d)().length > 0 && await (0, eK.d)(),
                appDownload: null !== (0, eK.i)(),
                dailyDrop: "ready" === (null === (jU = (0, FK.k)(UU.dailyDrop, Date.now())) || void 0 === jU ? void 0 : jU.kind)
              }
            }(jU.current).then((UU => {
              (0, OK.R)(UU),
              function(UU) {
                wK(UU) || UU.dailyDrop && (0, OK.s)("daily_drop_ingame_v1")
              }(UU)
            }), (UU => {
              console.error("Couldn't read who the in-game prompts may ask", UU)
            })), UU = (0, OK.G)(eU) ? 0 : UU + 1,
            function(UU, jU, eU, nU) {
              var FU;
              const OU = (0, OK.v)();
              if (null === OU || (0, OK.A)()) return;
              const pU = !UU.isLoggedIn(),
                KU = jK.c.save_prompt_where_v1;
              if (OU.signIn && pU && "hud_chip" === KU && jU >= 3e5 && !(0, OK.d)() && (0, OK.g)("signIn", "hud")) return void(0, OK.U)(!0);
              if (pU && wK(OU)) return;
              if (!eU) return;
              const TU = UU.dailyDrop;
              if (null !== TU && OU.dailyDrop && "toast" === jK.c.daily_drop_ingame_v1 && jU >= 18e4 && "ready" === (null === (FU = (0, FK.k)(TU, nU)) || void 0 === FU ? void 0 : FU.kind) && RU.g.getItem(TK) !== TU.collected.length && (0, OK.l)()) return RU.g.setItem(TK, TU.collected.length), (0, FK.s)("daily_drop.shown", "toast"), void kp.h.showInGamePrompt("dailyDrop");
              if (jU < 6e5) return;
              const wU = OU.signIn && pU && (0, eK.c)("signIn");
              wU && (0, OK.s)("save_prompt_where_v1"), wU && "in_game" === KU && (0, OK.g)("signIn", "in_game") ? kp.h.showInGamePrompt("signIn") : OU.appDownload && !wU && ((0, OK.s)("app_prompt_ingame_v1"), "in_game" === jK.c.app_prompt_ingame_v1 && (0, OK.g)("appDownload", "in_game") && kp.h.showInGamePrompt("appDownload"))
            }(jU.current, nU, UU >= 2, eU)
        }), 1e3);
        return () => {
          clearInterval(eU)
        }
      }), []), (0, FU.useEffect)((() => (0, KK.f)()), []);
      const [OU, pU] = (0, FU.useState)(OK.J);
      return (0, FU.useEffect)((() => (pU((0, OK.J)()), (0, OK.O)((() => {
        pU((0, OK.J)())
      })))), []), !OU || UU.isLoggedIn() ? null : (0, qU.jsx)(AK, {})
    }

    function uK(UU) {
      const jU = (0, FU.useRef)(null),
        eU = !(0, rO.f)();
      (0, FU.useEffect)((() => (0, rO.k)((() => {
        jU.current = null
      }))), []), (0, FU.useEffect)((() => {
        var nU;
        eU && null !== UU && !0 === (null === (nU = jU.current) || void 0 === nU ? void 0 : nU.own) && UU < jU.current.value && (0, OK.M)(Date.now()), jU.current = null === UU ? null : {
          value: UU,
          own: eU
        }
      }), [UU, eU])
    }

    function AK() {
      const {
        t: UU
      } = (0, LU.P)(), {
        menuStack: jU,
        isTouchScreen: eU
      } = (0, HU.p)(["menuStack", "isTouchScreen"]), nU = jU.length > 0;
      if (nU && eU) return null;
      const FU = (0, qU.jsxs)("div", {
        className: nU ? "SaveProgressChip SaveProgressChipOverMenu" : "SaveProgressChip",
        children: [(0, qU.jsxs)(cF.o, {
          className: "SaveProgressChipSave",
          onClick: () => {
            (0, OK.o)() && (0, OK.P)("prompt.accept", "hud", "signIn"), (0, pK.h)("hud")
          },
          children: [(0, qU.jsx)(hU.c, {
            name: "shield"
          }), UU("savePrompt:chip")]
        }), (0, qU.jsx)(cF.Z, {
          className: "SaveProgressChipClose",
          ariaLabel: UU("savePrompt:close"),
          onClick: () => {
            (0, OK.P)("prompt.dismiss", "hud", "signIn"), (0, OK.U)(!1)
          },
          children: (0, qU.jsx)(hU.c, {
            name: "xmark"
          })
        })]
      });
      return nU ? (0, UK.createPortal)(FU, document.body) : FU
    }
    var lK = eU(2830);
    const JK = (0, FU.memo)((function(UU) {
        let {
          durationMs: jU,
          endsAtMs: eU
        } = UU;
        const [, nU] = (0, FU.useReducer)((UU => UU + 1), 0), OU = null === eU ? jU : Math.max(eU - Date.now(), 0);
        return (0, FU.useEffect)((() => {
          if (null === eU || OU <= 0) return;
          const UU = setTimeout(nU, OU - 1e3 * (Math.ceil(OU / 1e3) - 1));
          return () => {
            clearTimeout(UU)
          }
        })), (0, qU.jsx)("div", {
          className: "EffectInfoDuration SmallTextLight",
          children: (0, kU.bb)(OU)
        })
      })),
      WK = (0, FU.memo)((function() {
        const UU = (0, MU.j)("localEffects");
        return (0, qU.jsxs)("div", {
          className: "EffectInfosWrapper",
          children: [Object.entries(UU).map((UU => {
            let [jU, {
              icon: eU,
              displayName: nU,
              durationMs: FU,
              endsAtMs: OU,
              level: KU
            }] = UU;
            return (0, qU.jsxs)("div", {
              className: "EffectInfo",
              children: [(0, qU.jsx)(lK.c, {
                icon: eU,
                className: "EffectInfoIcon"
              }), (0, qU.jsxs)("div", {
                className: pU()("EffectInfoRightSide", {
                  Untimed: null === FU
                }),
                children: [(0, qU.jsxs)("div", {
                  className: "EffectInfoNameWrapper",
                  children: [(0, qU.jsx)(wU.c, {
                    text: null !== nU && void 0 !== nU ? nU : jU,
                    className: "EffectInfoName SmallTextBold"
                  }), KU > 1 && (0, qU.jsx)("div", {
                    className: "EffectInfoName SmallTextBold",
                    children: (0, kU.N)(KU)
                  })]
                }), null !== FU && (0, qU.jsx)(JK, {
                  durationMs: FU,
                  endsAtMs: OU
                })]
              })]
            }, jU)
          })), (0, qU.jsx)(aF.e, {
            placement: "bottomLeft"
          })]
        })
      }));
    var aK = eU(2941),
      zK = eU(7148);

    function fK(UU) {
      let {
        className: jU,
        style: eU,
        vw: nU,
        maxPx: FU,
        children: OU
      } = UU;
      console.assert("number" === typeof nU && "number" === typeof FU, "vw and maxPx passed to Text must be numbers");
      const pU = window.innerWidth * (nU / 100) > FU ? `${FU}px` : `${nU}vw`;
      return (0, qU.jsx)("div", {
        className: jU,
        style: {
          ...eU,
          fontSize: pU
        },
        children: OU
      })
    }
    var tK = eU(42505);

    function HK(UU) {
      let {
        tasks: jU,
        lastDisplayedTasks: eU
      } = UU;
      return (0, qU.jsx)(qU.Fragment, {
        children: Object.keys(jU).map((UU => (0, qU.jsx)(DK, {
          task: jU[UU],
          lastDisplayedAs: eU[UU]
        }, jU[UU].text)))
      })
    }

    function DK(UU) {
      let {
        task: jU,
        lastDisplayedAs: eU
      } = UU;
      const [nU, OU] = (0, FU.useState)(null !== eU && void 0 !== eU && eU.progress ? eU.progress / jU.goal : 0), [pU, KU] = (0, FU.useState)(!1), [TU, wU] = (0, FU.useState)(jU.claimed || !1);
      return (0, FU.useEffect)((() => {
        OU(jU.progress / jU.goal)
      }), [jU.progress, jU.goal]), TU ? null : (0, qU.jsxs)("div", {
        className: "Task",
        children: [(0, qU.jsx)("div", {
          className: "TaskDescDiv",
          children: (0, qU.jsx)(fK, {
            className: "",
            style: {},
            vw: 1.5,
            maxPx: 30,
            children: jU.text
          })
        }), jU.progress < jU.goal ? (0, qU.jsxs)("div", {
          className: "TaskProgress",
          children: [0 !== nU ? (0, qU.jsx)("div", {
            className: "TaskProgressForeground",
            style: {
              width: 100 * nU + "%"
            }
          }) : null, (0, qU.jsx)("div", {
            className: "TaskProgressText",
            children: `${jU.progress}/${jU.goal}`
          })]
        }) : (0, qU.jsx)(cF.o, {
          className: "ClaimRewardButton",
          onClick: () => {
            KU(!0)
          },
          children: (0, qU.jsx)(fK, {
            className: "",
            style: {},
            vw: 1.5,
            maxPx: 30,
            children: "Claim Reward"
          })
        }), pU ? (0, qU.jsx)(RK, {
          task: jU,
          close: () => {
            jU.claimed = !0, wU(!0), KU(!1)
          }
        }) : null]
      })
    }

    function RK(UU) {
      let {
        task: jU,
        close: eU
      } = UU;
      const [nU, OU] = (0, FU.useState)({}), [pU, KU] = (0, FU.useState)("closed");
      (0, FU.useEffect)((() => {
        let UU;
        return "animStart" === pU && (UU = setTimeout((() => {
          KU("animEnd")
        }), 700)), () => {
          clearTimeout(UU)
        }
      }), [pU]), (0, tK.d)((() => {
        JU.gameBridge.send("completeTask", jU.text)
      }));
      const TU = (0, DU.h)("currencyAmounts");
      return (0, qU.jsxs)("div", {
        className: "RewardBackground",
        onClick: () => {
          if ("animEnd" === pU)
            if (0 === jU.rewards.length) eU(), JU.gameBridge.send("completeTask", jU.text);
            else {
              const UU = {
                ...EF.e.get("currencyAmounts")
              };
              for (const jU in nU) UU[jU] = {
                ...UU[jU],
                amount: UU[jU].amount + nU[jU]
              };
              EF.e.apply({
                currencyAmounts: UU
              }), KU("closed")
            }
          else "closed" === pU && (OU(jU.rewards.pop()), KU("animStart"))
        },
        children: [(0, qU.jsx)("img", {
          className: "Chest",
          alt: "closed" !== pU ? "open chest" : "closed chest",
          src: `/textures/miscImages/Treasure Chest ${"closed"!==pU?"open":"closed"}.png`
        }), (0, qU.jsx)("div", {
          className: "Rewards",
          children: "closed" !== pU ? Object.keys(nU).map((UU => {
            const jU = null === TU || void 0 === TU ? void 0 : TU[UU];
            return !jU || jU.hidden ? null : (0, qU.jsxs)("div", {
              className: "Reward",
              children: [(0, qU.jsx)(hU.c, {
                name: jU.icon,
                className: "3x UiCurrencyIcon RewardIcon",
                style: {
                  color: jU.iconColour
                }
              }), (0, qU.jsx)("div", {
                className: "RewardAmountText",
                children: "animStart" === pU ? 0 : nU[UU]
              })]
            }, UU)
          })) : null
        }), "animStart" === pU ? (0, qU.jsx)(LK, {}) : null, (0, qU.jsx)("div", {
          className: "ChestsLeft",
          children: jU.rewards.length
        })]
      })
    }

    function LK() {
      const [UU, jU] = (0, FU.useState)(0);
      (0, FU.useEffect)((() => {
        jU(1)
      }), []);
      return (0, qU.jsx)(qU.Fragment, {
        children: Array.from({
          length: 40
        }).map(((jU, eU) => (0, qU.jsx)(hU.c, {
          name: "star",
          className: "3x UiCurrencyIcon OpenStar",
          style: {
            bottom: 50 * UU * Math.cos(eU / 40 * (2 * Math.PI)) + 50 + "vh",
            left: 50 * UU * Math.sin(eU / 40 * (2 * Math.PI)) + "vh",
            opacity: 0 === UU ? 1 : 0
          }
        }, eU)))
      })
    }

    function SK() {
      setTimeout((() => {
        const UU = new Image,
          jU = new Image;
        UU.src = "/textures/miscImages/Treasure Chest open.png", jU.src = "/textures/miscImages/Treasure Chest closed.png"
      }), 1e4)
    }
    HU.e.get("requiredLibrariesLoaded") ? SK() : lU.m.subscribe("requiredLibrariesLoaded", SK);
    var cK = eU(5339),
      NK = eU(1985);

    function XK(UU) {
      var jU, eU;
      let {
        byId: nU,
        localId: FU
      } = UU;
      return null === FU ? null : null !== (jU = null === (eU = nU[FU]) || void 0 === eU ? void 0 : eU.name) && void 0 !== jU ? jU : null
    }

    function oK(UU) {
      let {
        lbStats: jU,
        storedState: eU = {}
      } = UU;
      const {
        userContext: nU
      } = (0, fU.b)(), OU = (0, MU.h)("players", XK), [pU, KU] = (0, FU.useState)(eU.selectedCat || (null === jU || void 0 === jU ? void 0 : jU[0]) || null), [uU, AU] = (0, FU.useState)(eU.selectedTimeframe || "Today"), [lU, WU] = (0, FU.useState)(null);
      (0, FU.useEffect)((() => {
        null === pU && null !== jU && jU.length > 0 && KU(jU[0])
      }), [jU, pU]);
      const [aU, zU] = (0, FU.useState)(eU.seeingTop || !1), [tU, HU] = (0, FU.useState)(!1), DU = (0, FU.useRef)(null), RU = (0, FU.useCallback)((() => {
        null !== pU && null !== uU && (DU.current = {
          category: pU.value,
          timeframe: uU,
          seeTop: aU
        }, JU.gameBridge.send("requestLeaderboard", {
          category: pU.value,
          timeframe: uU,
          seeTop: aU
        }), SU(!0), oU && EU(null))
      }), [pU, uU, eU, aU]);
      (0, FU.useEffect)((() => {
        RU(), eU.selectedCat = pU, eU.selectedTimeframe = uU, eU.seeingTop = aU
      }), [pU, uU, eU, aU, RU]), (0, FU.useEffect)((() => {
        if ((null === lU || void 0 === lU ? void 0 : lU.length) > 0)
          if (aU) aU && HU(null === cU(lU));
          else {
            for (const UU of lU)
              if (1 === UU.place) return void HU(!1);
            HU(!0)
          }
      }), [lU, aU]), (0, TU.f)("leaderboardResponse", (UU => {
        let {
          category: jU,
          timeframe: eU,
          seeTop: nU,
          data: FU
        } = UU;
        const OU = DU.current;
        jU === (null === OU || void 0 === OU ? void 0 : OU.category) && eU === OU.timeframe && nU === OU.seeTop && (WU(FU), SU(!1))
      }));
      const [LU, SU] = (0, FU.useState)(!0);

      function cU(UU) {
        const jU = XK(JU.gameBridge.latest("players"));
        for (let eU = 0; eU < UU.length; eU++)
          if (UU[eU].name === jU) return UU[eU].place;
        return null
      }
      const [NU, XU] = (0, FU.useState)(!1), [oU, EU] = (0, FU.useState)(null);
      (0, FU.useEffect)((() => {
        if (lU && !NU) {
          const UU = cU(lU);
          null !== UU && UU < (eU.lastSeenPlayerPlace || 0) && EU(eU.lastSeenPlayerPlace - UU), XU(!0)
        }
      }), [lU, eU, NU]), (0, FU.useEffect)((() => () => {
        (null === lU || void 0 === lU ? void 0 : lU.length) > 0 && (eU.lastSeenPlayerPlace = cU(lU))
      }), [lU, eU]);
      const BU = (0, FU.useRef)(null),
        [ZU, rU] = (0, FU.useState)(void 0);
      return (0, FU.useEffect)((() => {
        var UU, jU;
        ZU !== (null === (UU = BU.current) || void 0 === UU ? void 0 : UU.offsetHeight) && rU(null === (jU = BU.current) || void 0 === jU ? void 0 : jU.offsetHeight)
      })), nU.isLoggedIn() ? (0, qU.jsxs)(qU.Fragment, {
        children: [(0, qU.jsxs)("div", {
          className: "LeaderboardSelectors",
          children: [(0, qU.jsx)("div", {
            className: "LeaderboardSelect",
            children: (0, qU.jsx)(cK.e, {
              options: jU.map((UU => ({
                label: UU.label,
                value: UU.value
              }))),
              value: pU,
              onChange: UU => {
                KU(UU)
              },
              controlClassName: "LBSelectClass",
              arrowClassName: "LBSelectArrow",
              menuClassName: "LBDropdownMenu"
            })
          }), (0, qU.jsx)("div", {
            className: "LeaderboardSelect",
            children: (0, qU.jsx)(cK.e, {
              options: kU.Nc.map((UU => ({
                value: UU,
                label: UU,
                className: "LBDropdownMenuItem"
              }))),
              value: uU,
              onChange: UU => {
                AU(UU.label)
              },
              controlClassName: "LBSelectClass",
              arrowClassName: "LBSelectArrow",
              menuClassName: "LBDropdownMenu"
            })
          }), tU ? (0, qU.jsx)("div", {
            className: "SeeTopText",
            onClick: () => {
              zU(!aU)
            },
            children: aU ? "See Yourself" : "See Top"
          }) : null]
        }), (0, qU.jsx)("div", {
          className: "LBTableWrapper",
          children: LU ? (0, qU.jsx)("div", {
            className: "LoaderContainer",
            children: (0, qU.jsx)(NK.e, {})
          }) : null === oU ? (0, qU.jsx)(qU.Fragment, {
            children: (0, qU.jsxs)("table", {
              className: "LBTable",
              children: [(0, qU.jsx)("thead", {
                className: "LBTableTHead",
                ref: BU,
                children: (0, qU.jsxs)("tr", {
                  children: [(0, qU.jsx)("th", {
                    className: "LBTablePlaceTH LBTableTH",
                    children: "PLACE"
                  }), (0, qU.jsx)("th", {
                    className: "LBTablePlayerTH LBTableTH",
                    children: "PLAYER"
                  }), (0, qU.jsx)("th", {
                    className: "LBTableValueTH LBTableTH",
                    children: pU.label.toUpperCase()
                  })]
                })
              }), (0, qU.jsx)("tbody", {
                children: lU.map((UU => (0, qU.jsxs)("tr", {
                  className: "LBTableTR " + (UU.name === OU ? "LBTableTRYou" : ""),
                  children: [(0, qU.jsx)("td", {
                    className: "LBTableTD",
                    children: `#${UU.place}`
                  }), (0, qU.jsx)("td", {
                    className: "LBTableTD",
                    children: (0, qU.jsx)(wU.c, {
                      text: [{
                        entityName: UU.name
                      }]
                    })
                  }), (0, qU.jsx)("td", {
                    className: "LBTableTD",
                    children: UU.stat
                  })]
                }, UU.place)))
              })]
            })
          }) : (0, qU.jsx)("div", {
            className: "LBIncreaseWrapper",
            onClick: () => {
              EU(null)
            },
            children: (0, qU.jsxs)("div", {
              className: "LBIncreaseDiv",
              children: [(0, qU.jsx)("div", {
                className: "TriangleUp"
              }), (0, qU.jsx)("div", {
                className: "LBIncreaseText",
                children: `${oU} Place${oU>1?"s":""}`
              })]
            })
          })
        })]
      }) : (0, qU.jsxs)("div", {
        className: "LBLoginDiv",
        children: [(0, qU.jsx)("div", {
          className: "LBLoginInfo",
          children: "Login to see the leaderboard"
        }), (0, qU.jsx)("div", {
          className: "LBLoginInfo",
          children: "You can login from the top left homescreen"
        })]
      })
    }
    var EK = eU(4514);
    const BK = (0, FU.memo)((function(UU) {
      let {
        show: jU,
        onClose: eU
      } = UU;
      (0, XU.e)();
      const nU = (0, DU.h)("_tasks"),
        OU = (0, DU.h)("_availableLeaderboards"),
        [pU, KU] = (0, FU.useState)({});
      nU && Object.keys(nU).length > 0 && 0 === Object.keys(pU).length && KU(nU);
      const [TU] = (0, FU.useState)({
        tasks: {},
        leaderboard: {}
      }), wU = {
        tasks: {
          Title: "Tasks",
          getIsDefined: () => !!nU && Object.keys(nU).length > 0,
          content: (0, qU.jsx)(HK, {
            tasks: nU,
            lastDisplayedTasks: pU
          })
        },
        leaderboard: {
          Title: "Leaderboard",
          getIsDefined: () => (null === OU || void 0 === OU ? void 0 : OU.length) > 0,
          content: (0, qU.jsx)(oK, {
            lbStats: OU,
            storedState: TU.leaderboard
          })
        }
      };

      function uU() {
        for (const UU in wU)
          if (wU[UU].getIsDefined()) return UU;
        return null
      }
      const [AU, lU] = (0, FU.useState)(uU());

      function JU() {
        KU({
          ...nU
        }), eU()
      }(0, FU.useEffect)((() => {
        AU || lU(uU())
      }), [uU()]), (0, zK.b)(!0, AU && jU), (0, FU.useEffect)((() => {
        jU && !AU && (console.log("CLOSE"), JU())
      }), [jU, AU]);
      const [WU, aU] = (0, FU.useState)(!1);
      return (0, FU.useEffect)((() => {
        jU && AU && !WU && aU(!0)
      }), [jU, WU, AU]), (0, FU.useEffect)((() => {
        !WU && nU && "tasks" !== AU && lU("tasks")
      }), [WU, nU, AU]), (0, qU.jsx)(qU.Fragment, {
        children: AU ? (0, qU.jsx)(XF.e, {
          className: "RetentionFeaturesWrapper",
          show: jU,
          children: (0, qU.jsxs)(DF.d, {
            close: JU,
            escDoesExit: !1,
            closeClassnameList: ["VerticalMenuScreenDiv"],
            togglePointerLock: !1,
            globallyUniqueKey: "RetentionFeaturesComponent",
            children: [(0, qU.jsxs)("div", {
              className: "VerticalMenuScreenDiv",
              children: [(0, qU.jsx)(rK, {}), (0, qU.jsxs)("div", {
                className: "MenuDiv",
                children: [(0, qU.jsx)(ZK, {
                  setCategory: lU,
                  menuCategories: wU,
                  selectedCat: AU
                }), (0, qU.jsx)("div", {
                  className: "MenuCategoryContainer",
                  children: wU[AU].content
                })]
              })]
            }), (0, qU.jsx)("div", {
              className: "BottomScreenMenuWrapper",
              children: Oe.featureFlags.useDiscord && (0, qU.jsx)("div", {
                className: "DiscordMenuDivDiv",
                children: (0, qU.jsx)("div", {
                  className: "DiscordMenuDiv",
                  children: (0, qU.jsx)(YK, {
                    tasks: nU
                  })
                })
              })
            })]
          })
        }) : null
      })
    }));

    function ZK(UU) {
      let {
        selectedCat: jU,
        setCategory: eU,
        menuCategories: nU
      } = UU;
      return (0, qU.jsx)("div", {
        className: "MenuHeader",
        children: Object.keys(nU).map((UU => nU[UU].getIsDefined() ? (0, qU.jsx)(LF.c, {
          level: 2,
          className: "MenuHeaderCategory " + (UU === jU ? "SelectedHeaderCat" : "UnselectedHeaderCat"),
          onClick: () => {
            eU(UU)
          },
          children: nU[UU].Title
        }, UU) : null))
      })
    }

    function rK() {
      const UU = (0, DU.h)("currencyAmounts");
      return (0, qU.jsx)("div", {
        className: "TopScreenCurrencies",
        children: Object.keys(null !== UU && void 0 !== UU ? UU : {}).map((jU => {
          const eU = UU[jU];
          return eU.hidden ? null : (0, qU.jsxs)("div", {
            className: "TopScreenCurrencyDiv",
            children: [(0, qU.jsx)(hU.c, {
              name: eU.icon,
              className: "3x UiCurrencyIcon",
              style: {
                color: eU.iconColour
              }
            }), (0, qU.jsx)("div", {
              className: "UiCurrencyAmount",
              children: eU.amount
            })]
          }, jU)
        }))
      })
    }

    function YK(UU) {
      let {
        tasks: jU
      } = UU;
      return (0, qU.jsxs)("a", {
        className: "MenuDiscordButtonWrapper",
        href: "https://discord.gg/playbloxd",
        target: "_blank",
        rel: "noreferrer",
        onClick: () => {
          RU.g.setItem("DiscordPressed", !0), JU.gameBridge.send("setServerCookie", {
            key: "joinDiscord",
            value: "true"
          }), (0, EK.c)("discord_visit"), "joinDiscord" in jU && lU.m.Au("clientTaskProgress", {
            taskId: "joinDiscord",
            progress: 1
          })
        },
        children: [(0, qU.jsx)(hU.c, {
          name: "discord",
          kit: "brands",
          className: "DiscordButton"
        }), (0, qU.jsx)(aK.b, {})]
      })
    }
    var IK = eU(39255),
      GK = eU(7241),
      hK = eU(769),
      VK = eU(1567),
      yK = eU(5611),
      iK = eU(3139),
      gK = eU(3241),
      QK = eU(2754),
      CK = eU(1600),
      mK = eU(42510),
      kK = eU(42515),
      sK = eU(42519),
      bK = eU(42524),
      MK = eU(42529),
      xK = eU(5492);

    function vK(UU) {
      let {
        playersHere: jU,
        exclude: eU,
        dN: nU
      } = UU;
      const {
        t: OU
      } = (0, LU.P)(), pU = (0, xK.l)(xK.j), [KU, TU] = (0, FU.useState)([]), wU = [], uU = (UU, jU) => {
        const nU = [...eU, ...wU.map((UU => UU.player.name))];
        wU.length < 3 && !(0, kK.i)(nU, UU.name) && wU.push({
          player: UU,
          status: jU
        })
      };
      for (const FU of jU) uU((0, MK.i)(FU.name, FU.cosmetics, FU.ranks), OU("worldSocial:inThisWorld"));
      if ("loaded" === pU.state.status)
        for (const FU of pU.state.recentPlayers) FU.preview.name && !FU.preview.isError && uU({
          ...FU.preview,
          location: {
            status: "offline"
          }
        }, OU("worldSocial:playedWithYou"));
      const AU = UU => {
        TU((jU => [...jU, UU])), nU(UU).finally((() => {
          TU((jU => jU.filter((jU => jU !== UU))))
        }))
      };
      return (0, qU.jsx)(qU.Fragment, {
        children: wU.map(((UU, jU) => {
          let {
            player: eU,
            status: nU
          } = UU;
          return (0, qU.jsx)(MK.g, {
            zIndex: wU.length - jU,
            player: eU,
            status: nU,
            onSendFriendRequest: () => {
              AU(eU.name)
            },
            actions: (0, qU.jsx)(GU.f, {
              tooltipInner: (0, qU.jsx)(qU.Fragment, {
                children: OU("recentPlayers:addFriend")
              }),
              delayShow: 0,
              hoverOnly: !0,
              children: (0, qU.jsx)(cF.f, {
                className: "FriendRequestButton",
                disabled: KU.includes(eU.name),
                ariaLabel: `${OU("recentPlayers:addFriend")} ${eU.name}`,
                onClick: () => {
                  AU(eU.name)
                },
                children: (0, qU.jsx)(hU.c, {
                  name: "user-plus"
                })
              })
            })
          }, `suggestion:${eU.name}`)
        }))
      })
    }
    var PK = eU(42545),
      dK = eU(3153),
      UT = eU(448),
      jT = eU(7228);
    const eT = ["auto", "auto_existing"];

    function nT(UU) {
      return eT.includes(UU)
    }

    function FT(UU, jU) {
      const eU = (0, UT.lb)(UU);
      return null !== jU && (0, UT.lb)(jU) === eU || (0, jT.c)().some((UU => (0, UT.lb)(UU.name) === eU))
    }
    const OT = new Set;

    function pT(UU) {
      return `worldSocialSeen:${UU}`
    }

    function KT(UU) {
      return !UU || OT.has(UU) || !0 === RU.g.getItem(pT(UU))
    }

    function TT(UU) {
      UU && !OT.has(UU) && (OT.add(UU), RU.g.setItem(pT(UU), !0))
    }
    var wT = eU(4359),
      qT = eU(4364);

    function uT(UU) {
      let {
        show: jU,
        onClose: eU,
        opener: nU
      } = UU;
      const {
        lobbyName: OU,
        shownLobbyName: pU
      } = (0, MU.j)("connectedGame");
      return (0, FU.useEffect)((() => {
        jU && (0, Zn.reportAnalyticsClick)({
          id: "world_social.open",
          value: nU
        })
      }), [jU]), (0, qU.jsx)(DF.d, {
        show: jU && null !== OU,
        close: eU,
        togglePointerLock: !1,
        className: "WorldSocialBackgroundScreen",
        globallyUniqueKey: "WorldSocialPopup",
        doGameplayStartStopOnShow: !0,
        ignorePressesAsShown: "icon" !== nU,
        children: jU && null !== OU && (0, qU.jsx)(AT, {
          lobbyName: OU,
          worldCode: null !== pU && void 0 !== pU ? pU : OU,
          onClose: eU
        }, OU)
      })
    }

    function AT(UU) {
      var jU;
      let {
        lobbyName: eU,
        worldCode: nU,
        onClose: OU
      } = UU;
      const {
        t: pU
      } = (0, LU.P)(), KU = (0, FU.useRef)(null), {
        settings: TU,
        loading: wU,
        answered: uU,
        change: AU,
        retry: lU
      } = (0, mK.h)(eU), JU = (0, mp.i)(), WU = (0, MU.j)("players"), aU = (0, MU.j)("hiddenPlayerNames"), [zU, tU] = (0, FU.useState)([]), [HU, DU] = (0, FU.useState)([]), [RU, SU] = (0, FU.useState)(!1), cU = (0, wT.e)(), NU = (0, FU.useMemo)((() => {
        var UU, jU;
        const eU = null === WU.localId ? null : null !== (UU = null === (jU = WU.byId[WU.localId]) || void 0 === jU ? void 0 : jU.name) && void 0 !== UU ? UU : null;
        return WU.ids.flatMap((UU => {
          const jU = WU.byId[UU];
          return null !== jU && void 0 !== jU && jU.name && jU.name !== eU ? [{
            name: jU.name,
            cosmetics: jU.cosmetics,
            ranks: jU.ranks
          }] : []
        }))
      }), [WU]), XU = (0, FU.useMemo)((() => (0, kK.h)(JU.friends, eU, NU.map((UU => UU.name)))), [JU.friends, eU, NU]), oU = Oe.featureFlags.canSeeRealPlayerNames ? NU.filter((UU => null === (0, CK.b)(UU.name, aU))) : [], EU = null !== TU && void 0 !== TU && TU.canManage ? TU : null, BU = null !== EU, ZU = null !== (jU = null === TU || void 0 === TU ? void 0 : TU.visibility) && void 0 !== jU ? jU : null, rU = "whitelist" === (null === EU || void 0 === EU ? void 0 : EU.visibility), YU = "private" === ZU || "whitelist" === ZU && !BU, {
        userContext: IU
      } = (0, fU.b)();
      (0, FU.useEffect)((() => {
        BU && FT(eU, IU.getPersonalWorldLobbyName()) && TT(IU.whamm)
      }), [BU, eU, IU]);
      const VU = YU ? pU("whitelist" === ZU ? "socialBar:inviteWorldManagersOnly" : BU ? "worldSocial:privateLinkRow" : "socialBar:inviteWorldPrivate") : null,
        yU = null === VU;
      (0, FU.useEffect)((() => YU ? void 0 : kp.h.quietFriendAdded()), [YU]), (0, FU.useEffect)((() => kp.h.quietFriendRequests()), []);
      const iU = (0, FU.useRef)(!1);
      (0, FU.useEffect)((() => {
        const UU = KU.current,
          jU = !iU.current;
        iU.current = !0;
        const eU = null === document.activeElement || document.activeElement === document.body;
        null !== UU && void 0 !== UU && UU.contains(document.activeElement) || !jU && !eU || (0, ce.e)() || null === UU || void 0 === UU || UU.focus({
          preventScroll: !0
        })
      }), [yU]), (0, FU.useEffect)((() => {
        const UU = UU => {
          "Escape" !== UU.key || null !== document.activeElement && document.activeElement !== document.body || OU()
        };
        return document.addEventListener("keydown", UU), () => {
          document.removeEventListener("keydown", UU)
        }
      }), [OU]);
      const gU = null === TU && !uU,
        QU = (wU || JU.loading) && 0 === JU.friends.length,
        CU = JU.friends.flatMap((UU => UU.name ? [UU.name] : [])),
        mU = zU.filter((UU => !(0, kK.i)(CU, UU))),
        kU = XU.length + 3,
        sU = mU.length + kU,
        bU = RU ? JU.requests : JU.requests.slice(0, 1),
        xU = async function(UU) {
          let jU = arguments.length > 1 && void 0 !== arguments[1] && arguments[1];
          for (const eU of (0, kK.m)(UU, GK.x)) {
            if (!await AU({
                whitelistAdd: eU
              }, (UU => (0, kK.p)(UU, eU, !0)), {
                quiet: jU
              })) return !1
          }
          return !0
        }, vU = UU => {
          if (rU && EU) return {
            on: (0, kK.i)(EU.whitelist, UU),
            onChange: jU => {
              (0, Zn.reportAnalyticsClick)({
                id: "world_social.whitelist_toggle",
                value: jU ? "on" : "off"
              }), AU(jU ? {
                whitelistAdd: [UU]
              } : {
                whitelistRemove: UU
              }, (eU => (0, kK.p)(eU, [UU], jU)))
            }
          }
        }, PU = async (UU, jU) => {
          (0, Zn.reportAnalyticsClick)({
            id: "world_social.add_friend",
            value: jU
          });
          const eU = await (0, gK.f)(UU, "world_social");
          return (0, gK.b)(eU, UU, {
            announceSent: !1
          }), "failed" !== eU.kind && ("sent" === eU.kind && tU((jU => (0, kK.i)(jU, UU) ? jU : [...jU, UU])), rU && await xU([UU]), !0)
        };
      return (0, qU.jsxs)(LF.c, {
        level: 3,
        surface: "panel",
        ref: KU,
        className: "WorldSocialPopup AnimFadeInScaleUp",
        tabIndex: -1,
        onKeyDown: UU => {
          UU.target === UU.currentTarget && " " === UU.key && UU.preventDefault()
        },
        role: "dialog",
        "aria-modal": "true",
        "aria-labelledby": "WorldSocialTitle",
        children: [(0, qU.jsxs)("div", {
          className: "WorldSocialHeader",
          children: [(0, qU.jsx)("h2", {
            id: "WorldSocialTitle",
            className: "WorldSocialTitle SmallTextBold",
            children: pU("worldSocial:title")
          }), (0, qU.jsx)(cF.l, {
            className: "WorldSocialClose",
            onClick: OU
          })]
        }), gU && (0, qU.jsx)("div", {
          className: "WorldSocialLoading",
          children: (0, qU.jsx)(NK.e, {})
        }), !gU && (0, qU.jsxs)(qU.Fragment, {
          children: [(0, qU.jsx)(sK.e, {
            worldCode: nU,
            message: VU,
            discordInvite: (0, YF.isDiscordClient)()
          }), null === TU && !wU && (0, qU.jsx)("button", {
            type: "button",
            className: "WorldSocialLoadFailed",
            onClick: lU,
            children: pU("worldSocial:loadFailed")
          }), BU && null !== ZU && (0, qU.jsx)(bK.d, {
            visibility: ZU,
            onPick: UU => {
              (async UU => {
                if (UU === ZU) return;
                (0, Zn.reportAnalyticsClick)({
                  id: "world_social.set_mode",
                  value: UU
                });
                const jU = [...dK.g.getRecentlyInvited(eU), ...HU],
                  nU = "whitelist" === UU && TU ? (0, kK.e)(XU, jU, TU.whitelist) : [];
                await AU({
                  setVisibility: UU
                }, (jU => ({
                  ...jU,
                  visibility: UU
                }))) && await xU(nU)
              })(UU)
            }
          }), JU.requests.length > 0 && (0, qU.jsxs)("div", {
            className: "WorldSocialSection",
            children: [(0, qU.jsx)(yK.g, {
              label: (0, qU.jsxs)(qU.Fragment, {
                children: [(0, qU.jsx)(hU.c, {
                  name: QK.f
                }), " ", pU("socialBar:requests")]
              }),
              meta: (0, qU.jsxs)(qU.Fragment, {
                children: [JU.requests.length, JU.requests.length === VK.r && (0, qU.jsx)("span", {
                  className: "SocialSectionTitleLimit",
                  children: pU("socialBar:limitReached")
                }), !RU && JU.requests.length > 1 && (0, qU.jsx)("button", {
                  type: "button",
                  className: "WorldSocialMoreRequests",
                  onClick: () => {
                    SU(!0)
                  },
                  children: pU("worldSocial:moreRequests", {
                    count: JU.requests.length - 1
                  })
                })]
              })
            }), (0, qU.jsx)("div", {
              className: "PlayerRows",
              children: bU.map(((UU, jU) => (0, qU.jsx)(MK.g, {
                zIndex: bU.length - jU,
                player: UU,
                actions: (0, qU.jsxs)(qU.Fragment, {
                  children: [(0, qU.jsx)(GU.f, {
                    tooltipInner: (0, qU.jsx)(qU.Fragment, {
                      children: pU("general:accept")
                    }),
                    delayShow: 0,
                    hoverOnly: !0,
                    children: (0, qU.jsx)(cF.f, {
                      className: "FriendRequestButton",
                      ariaLabel: `${pU("general:accept")} ${UU.name}`,
                      analyticsClick: {
                        id: "social.accept_friend_request",
                        value: "world_social"
                      },
                      onClick: () => {
                        (0, gK.c)(UU.name, !0, {
                          source: "world_social"
                        })
                      },
                      children: (0, qU.jsx)(hU.c, {
                        name: "check"
                      })
                    })
                  }), (0, qU.jsx)(GU.f, {
                    tooltipInner: (0, qU.jsx)(qU.Fragment, {
                      children: pU("general:decline")
                    }),
                    delayShow: 0,
                    hoverOnly: !0,
                    children: (0, qU.jsx)(cF.i, {
                      className: "FriendRequestButton",
                      ariaLabel: `${pU("general:decline")} ${UU.name}`,
                      analyticsClick: {
                        id: "social.decline_friend_request",
                        value: "world_social"
                      },
                      onClick: () => {
                        (0, gK.c)(UU.name, !1, {
                          source: "world_social"
                        })
                      },
                      children: (0, qU.jsx)(hU.c, {
                        name: "xmark"
                      })
                    })
                  })]
                })
              }, `incoming:${UU.name}`)))
            })]
          }), (0, qU.jsxs)("div", {
            className: "WorldSocialSection",
            children: [(0, qU.jsx)(yK.g, {
              label: (0, qU.jsxs)(qU.Fragment, {
                children: [(0, qU.jsx)(hU.c, {
                  name: QK.e
                }), " ", pU("socialBar:friends")]
              }),
              meta: JU.loaded && !YU ? JU.friends.length : void 0
            }), (0, qU.jsx)(PK.c, {
              label: pU("socialBar:sendRequest"),
              icon: "user-plus",
              placeholder: pU("worldSocial:addFriendPlaceholder"),
              onSubmit: async UU => await PU(UU, "field") ? {
                ok: !0
              } : {
                ok: !1,
                error: null
              }
            }), QU && (0, qU.jsx)("div", {
              className: "WorldSocialLoading",
              children: (0, qU.jsx)(NK.e, {})
            }), !QU && (0, qU.jsxs)(qU.Fragment, {
              children: [(0, qU.jsxs)("div", {
                className: "PlayerRows",
                children: [mU.map(((UU, jU) => (0, qU.jsx)(MK.g, {
                  zIndex: sU - jU,
                  player: (0, MK.i)(UU, null),
                  status: pU("worldSocial:requestSent"),
                  yu: vU(UU)
                }, `request:${UU}`))), !YU && XU.map(((UU, jU) => (0, qU.jsx)(MK.d, {
                  zIndex: kU - jU,
                  row: UU,
                  yu: vU(UU.friend.name),
                  canInvite: (0, kK.b)(TU) && "here" !== UU.place,
                  invited: HU.includes(UU.friend.name),
                  onInvite: () => {
                    (async UU => {
                      (0, Zn.reportAnalyticsClick)({
                        id: "world_social.invite",
                        value: "friend"
                      });
                      const jU = () => {
                        DU((jU => jU.filter((jU => jU !== UU))))
                      };
                      DU((jU => [...jU, UU]));
                      const nU = (0, kK.n)(TU, UU);
                      if ("none" !== nU) {
                        const eU = xU([UU], "quiet" === nU);
                        if ("required" === nU && !await eU) return void jU()
                      }
                      await (0, iK.l)(UU, "game", {
                        announceSent: !1,
                        source: "world_social"
                      }) ? (dK.g.record(eU, UU), setTimeout(jU, hK.z)) : jU()
                    })(UU.friend.name)
                  }
                }, UU.friend.name))), JU.loaded && 0 === JU.friends.length && (0, qU.jsx)(vK, {
                  playersHere: oU,
                  exclude: zU,
                  dN: UU => PU(UU, "suggestion")
                })]
              }), rU && JU.loaded && 0 === JU.friends.length && 0 === mU.length && (0, qU.jsx)("div", {
                className: "WorldSocialEmpty",
                children: pU("worldSocial:whitelistNoFriends")
              })]
            })]
          })]
        }), cU && (0, qU.jsxs)(cF.Z, {
          className: "WorldSocialManageLobby SmallTextLight",
          onClick: () => {
            (0, qT.i)({
              page: "players",
              source: "invite_popup"
            }), OU()
          },
          children: [(0, qU.jsx)(hU.c, {
            name: "users-gear"
          }), " ", pU("lobbyManageEntry:manageLobby")]
        })]
      })
    }
    var lT = eU(4397);

    function JT(UU) {
      let {
        show: jU,
        onClose: eU,
        option: nU
      } = UU;
      const OU = (0, MU.h)("connectedGame", (UU => (0, lT.e)(UU) ? UU.lobbyName : null));
      return function(UU) {
        const {
          gameEntrySource: jU,
          loadingOverlayVisible: eU
        } = (0, HU.p)(["gameEntrySource", "loadingOverlayVisible"]), {
          userContext: nU
        } = (0, fU.b)(), OU = (0, MU.j)("localPlayerAlive"), pU = (0, MU.h)("players", (UU => null !== UU.localId && void 0 !== UU.byId[UU.localId])), KU = (0, aU.k)(), TU = (0, FU.useRef)(null), wU = (0, FU.useRef)(null), qU = "worldCreation" === jU, uU = nU.whamm, AU = nU.getPersonalWorldLobbyName();
        (0, FU.useEffect)((() => {
          var jU;
          null !== UU && (null === (jU = wU.current) || void 0 === jU ? void 0 : jU.lobbyName) !== UU && null !== fT(UU, qU, uU, AU) && (wU.current = (0, mK.f)(UU))
        }), [qU, UU, uU, AU]), (0, FU.useEffect)((() => {
          if (null !== UU && (!eU && OU && pU)) return KU.whenShown((() => {
            var jU;
            const eU = TU.current === UU ? null : fT(UU, qU, uU, AU);
            if (null === eU) return;
            const nU = (null === (jU = wU.current) || void 0 === jU ? void 0 : jU.lobbyName) === UU ? wU.current : (0, mK.f)(UU);
            wU.current = null, TU.current = UU,
              function(UU, jU, eU, nU) {
                const {
                  lobbyName: FU
                } = UU, OU = () => {
                  ! function(UU, jU) {
                    if (!LT()) return void jU(!0);
                    const eU = performance.now() + DT;
                    let nU = 0;
                    const FU = () => {
                      nU = LT() ? 0 : nU + 1, nU >= 2 ? jU(!0) : !RT(UU) || performance.now() > eU ? jU(!1) : setTimeout(FU, HT)
                    };
                    setTimeout(FU, HT)
                  }(FU, (OU => {
                    var pU;
                    nU();
                    const KU = "auto_existing" === jU && KT(eU);
                    OU && RT(FU) && !aT(FU) && !KU && (tT(UU) ? zT(FU) : (zT(FU), TT(eU), (0, mK.b)(UU), uj.d.toggleDialog("inviteLink", jU), "inviteLink" !== (null === (pU = uj.d.topDialog()) || void 0 === pU ? void 0 : pU.menu) && console.warn("World social popup: the auto-open asked for it, but it didn't open")))
                  }))
                };
                if ("auto" === jU && !tT(UU)) return void OU();
                UU.response.then((UU => {
                  if (!("error" in UU)) return UU.settings.canManage ? void OU() : (zT(FU), void nU());
                  nU()
                }))
              }(nU, eU, uU, (() => {
                TU.current === UU && (TU.current = null)
              }))
          }))
        }), [KU, qU, eU, UU, OU, pU, uU, AU])
      }(OU), (0, FU.useEffect)((() => {
        jU && null !== OU && zT(OU)
      }), [jU, OU]), null !== OU ? (0, qU.jsx)(uT, {
        show: jU,
        onClose: eU,
        opener: nT(nU) ? nU : "icon"
      }) : (0, qU.jsx)(IK.b, {
        show: jU,
        onClose: eU
      })
    }
    const WT = new Set;

    function aT(UU) {
      return WT.has(UU) || !!RU.h.getItem(`worldSocialShown:${UU}`)
    }

    function zT(UU) {
      WT.add(UU), RU.h.setItem(`worldSocialShown:${UU}`, !0)
    }

    function fT(UU, jU, eU, nU) {
      return aT(UU) ? null : function(UU) {
        let {
          justMade: jU,
          playerId: eU,
          lobbyName: nU,
          personalWorld: FU
        } = UU;
        return jU ? "auto" : !KT(eU) && FT(nU, FU) ? "auto_existing" : null
      }({
        justMade: jU,
        playerId: eU,
        lobbyName: UU,
        personalWorld: nU
      })
    }

    function tT(UU) {
      let {
        answer: jU
      } = UU;
      return null !== jU && "settings" in jU && !jU.settings.canManage
    }
    const HT = 500,
      DT = 3e4;

    function RT(UU) {
      return "inGame" === HU.e.get("gameState") && JU.gameBridge.latest("connectedGame").lobbyName === UU
    }

    function LT() {
      return (0, ce.e)() || HU.e.get("loadingOverlayVisible") || (0, Ke.s)()
    }
    var ST = eU(41751),
      cT = eU(6260),
      NT = eU(2656),
      XT = eU(6252);

    function oT(UU, jU, eU) {
      return XT.e.overridesTexture(UU) ? XT.e.getTexture(UU, jU).url : eU
    }
    var ET = eU(14143);
    const BT = (UU, jU) => {
        (0, FU.useEffect)((() => {
          setTimeout((() => {
            UU && UU.current && UU.current.focus()
          }), 1)
        }), [jU])
      },
      ZT = (0, FU.memo)((function(UU) {
        let {
          isInputActive: jU,
          onClose: eU,
          onChange: nU,
          textAreaRef: FU,
          fontSize: OU,
          lineHeight: pU,
          currText: KU
        } = UU;
        return (0, qU.jsxs)("div", {
          className: "WriteOnBoardWrapper",
          children: [(0, qU.jsx)("img", {
            src: oT("board_full", cT.e.BLOCK, ET),
            alt: "Board",
            className: "WriteOnBoardImg"
          }), (0, qU.jsx)("textarea", {
            className: "WriteOnBoardTextArea",
            value: KU,
            ref: FU,
            style: {
              fontSize: `${OU}rem`,
              lineHeight: `${pU}rem`
            },
            onKeyDown: UU => {
              "Escape" !== UU.key && (UU.stopPropagation(), "Tab" === UU.key && function(UU) {
                UU.preventDefault();
                const jU = UU.target,
                  {
                    value: eU
                  } = jU;
                let nU = jU.selectionStart,
                  FU = jU.selectionEnd,
                  OU = eU.slice(nU, FU);
                if (!OU.includes("\n") && !UU.shiftKey) return void document.execCommand("insertText", !1, "\t");
                for (; nU > 0 && "\n" !== eU[nU - 1];) nU--;
                const pU = "\n" === eU[FU - 1];
                pU && FU--;
                OU = eU.slice(nU, FU);
                const KU = OU.split("\n").map((jU => UU.shiftKey ? jU.replace(/^\t/, "") : "\t" + jU)).join("\n");
                if (UU.shiftKey && eU.slice(nU, FU) === KU) return;
                let {
                  selectionStart: TU
                } = jU;
                jU.setSelectionRange(nU, FU), TU > nU && (!UU.shiftKey || "\t" === OU[0]) && (TU += UU.shiftKey ? -1 : 1);
                FU = nU + KU.length + (pU ? 1 : 0), document.execCommand("insertText", !1, KU), jU.setSelectionRange(TU, FU)
              }(UU), (0, NT.v)(UU.code) && eU())
            },
            spellCheck: "false",
            autoComplete: "off",
            onChange: nU
          })]
        })
      }));

    function rT(UU) {
      return 1.3 * UU
    }
    const YT = (0, FU.memo)((function(UU) {
        let {
          show: jU,
          onOpen: eU,
          onClose: nU
        } = UU;
        const [OU, pU] = (0, FU.useState)(null), [KU, TU] = (0, FU.useState)(""), [wU, uU] = (0, FU.useState)(0), [AU, lU] = (0, FU.useState)(null), [WU, aU] = (0, FU.useState)({
          text: "",
          textSize: 0
        }), zU = (UU, jU) => AU ? (0, ST.s)(UU, jU, AU.width, AU.height) : (0, ST.i)(UU, jU), fU = UU => {
          TU(zU(KU, UU)), uU(UU), RU.g.setItem("lastBoardTextSize", UU)
        }, tU = () => {
          nU(), AU && KU === WU.text && wU === WU.textSize || JU.gameBridge.send("writeOnBoard", {
            pos: OU,
            text: KU,
            uK: (0, ST.x)(WU.text),
            textSize: wU
          })
        };
        (0, MU.b)("boardEditRequested", (UU => {
          var FU, OU;
          if (!Oe.featureFlags.canSeePlayerWrittenText) return;
          if (null === UU) return pU(null), void(jU && nU());
          const {
            pos: KU,
            noticeboardSpan: wU,
            text: qU
          } = UU;
          pU(KU), lU(wU), TU(qU);
          const AU = null !== (FU = null !== (OU = UU.textSize) && void 0 !== OU ? OU : RU.g.getItem("lastBoardTextSize")) && void 0 !== FU ? FU : 0;
          uU(AU), aU({
            text: qU,
            textSize: AU
          }), RU.g.setItem("lastBoardTextSize", AU), eU()
        }));
        const HU = (0, FU.useRef)(null);
        BT(HU, jU), (0, Te.x)(HU, {
          kind: "sign",
          submit: tU
        });
        const DU = function(UU, jU) {
            const eU = ST.d[UU];
            if (!jU) return eU.uiFontSize;
            const {
              numLines: nU,
              charsPerLine: FU
            } = (0, ST.D)(jU.width, jU.height, UU);
            return eU.uiFontSize * Math.min(eU.charsPerLine / FU, eU.numLines / nU)
          }(wU, AU),
          LU = rT(DU);
        return (0, qU.jsxs)(DF.d, {
          className: "WriteOnBoardBg",
          close: tU,
          escDoesExit: !0,
          show: jU,
          togglePointerLock: !1,
          globallyUniqueKey: "WriteOnSignComp",
          children: [(0, qU.jsx)(ZT, {
            isInputActive: () => jU,
            onClose: tU,
            onChange: UU => {
              TU(zU(UU.target.value, wU))
            },
            textAreaRef: HU,
            fontSize: DU,
            lineHeight: LU,
            currText: KU
          }), (0, qU.jsx)("div", {
            className: "WriteOnBoardTextSizeHeader SmallTextBold",
            children: "Text Size"
          }), (0, qU.jsxs)("div", {
            className: "WriteOnBoardTextSizeButtons",
            children: [(0, qU.jsx)(cF.f, {
              className: "WriteOnBoardTextSizeButton",
              onClick: () => {
                fU(0)
              },
              disabled: 0 === wU,
              children: "Small"
            }), (0, qU.jsx)(cF.f, {
              className: "WriteOnBoardTextSizeButton",
              onClick: () => {
                fU(1)
              },
              disabled: 1 === wU,
              children: "Medium"
            }), (0, qU.jsx)(cF.f, {
              className: "WriteOnBoardTextSizeButton",
              onClick: () => {
                fU(2)
              },
              disabled: 2 === wU,
              children: "Large"
            })]
          })]
        })
      })),
      IT = (0, FU.memo)((function(UU) {
        let {
          show: jU,
          onOpen: eU,
          onClose: nU
        } = UU;
        const [OU, pU] = (0, FU.useState)(""), KU = () => {
          nU(), JU.gameBridge.send("writeNameTag", OU)
        };
        (0, TU.f)("EditNameTag", (UU => {
          Oe.featureFlags.canSeePlayerWrittenText && null !== UU && (pU(UU), eU())
        }));
        const wU = (0, FU.useRef)(null);
        BT(wU, jU), (0, Te.x)(wU, {
          kind: "nameTag",
          submit: KU
        });
        const uU = ST.Q.nameTag.uiFontSize,
          AU = rT(uU);
        return (0, qU.jsxs)(DF.d, {
          className: "WriteOnBoardBg",
          close: KU,
          escDoesExit: !0,
          show: jU,
          togglePointerLock: !1,
          globallyUniqueKey: "WriteOnSignComp",
          children: [(0, qU.jsx)("div", {
            className: "NameTagTrim",
            children: (0, qU.jsx)(ZT, {
              isInputActive: () => jU,
              onClose: KU,
              onChange: UU => {
                const jU = UU.target.value.replaceAll("\n", "");
                pU((0, ST.w)(jU, "nameTag"))
              },
              textAreaRef: wU,
              fontSize: uU,
              lineHeight: AU,
              currText: OU
            })
          }), (0, qU.jsx)(cF.f, {
            onClick: KU,
            className: "WriteOnNameTagCloseButton",
            children: "Finish"
          })]
        })
      }));
    var GT = eU(811),
      hT = eU(22079);

    function VT(UU, jU, eU, nU, FU) {
      const OU = (0, GT.N)(UU);
      return OU[jU] = eU, {
        pages: OU,
        title: nU,
        published: FU
      }
    }
    class yT {
      constructor(UU) {
        this.read = UU, this.sentKey = null, this.sentSinceOpen = !1, this.sentAt = -1 / 0, this.timer = null, this.opening = !1
      }
      opened(UU) {
        this.clearTimer(), this.sentKey = JSON.stringify(UU), this.sentSinceOpen = !1, this.opening = !0
      }
      resumed() {
        this.sentSinceOpen && (this.sentKey = null)
      }
      rendered() {
        this.opening = !1
      }
      save(UU) {
        const jU = this.sentAt + 600 - Date.now();
        jU <= 0 ? this.sendIfChanged(UU) : (this.clearTimer(), this.timer = setTimeout((() => {
          this.timer = null, this.sendIfChanged(this.read())
        }), jU))
      }
      saveNow() {
        this.sendIfChanged(this.read())
      }
      sendIfChanged(UU) {
        this.clearTimer();
        const jU = JSON.stringify(UU);
        this.opening || jU === this.sentKey || (this.sentKey = jU, this.sentSinceOpen = !0, this.sentAt = Date.now(), JU.gameBridge.send("writeBook", UU))
      }
      clearTimer() {
        null !== this.timer && (clearTimeout(this.timer), this.timer = null)
      }
    }
    const iT = (0, FU.memo)((function(UU) {
      let {
        show: jU,
        onOpen: eU,
        onClose: nU
      } = UU;
      const [OU, pU] = (0, FU.useState)(""), [KU, wU] = (0, FU.useState)(0), [uU, AU] = (0, FU.useState)(!1), [lU, JU] = (0, FU.useState)((0, GT.N)([])), [WU, aU] = (0, FU.useState)("Title"), [zU, fU] = (0, FU.useState)(!0), tU = () => VT(lU, KU, OU, WU, !zU), HU = (0, FU.useRef)(tU), [DU] = (0, FU.useState)((() => new yT((() => HU.current()))));
      (0, FU.useLayoutEffect)((() => {
        HU.current = tU, DU.rendered()
      })), (0, FU.useEffect)((() => {
        if (!jU) return;
        const UU = () => {
            "hidden" === document.visibilityState && DU.saveNow()
          },
          eU = () => {
            DU.saveNow()
          };
        return document.addEventListener("visibilitychange", UU), window.addEventListener("pagehide", eU), () => {
          document.removeEventListener("visibilitychange", UU), window.removeEventListener("pagehide", eU), DU.saveNow()
        }
      }), [jU, DU]);
      (0, TU.f)("gameConnectionResumed", (() => {
        DU.resumed()
      })), (0, TU.f)("EditBook", (UU => {
        let {
          pages: jU,
          title: nU,
          isPublished: FU
        } = UU;
        var OU, KU;
        Oe.featureFlags.canSeePlayerWrittenText && (null !== jU ? (DU.opened(VT(jU, 0, null !== (OU = jU[0]) && void 0 !== OU ? OU : "", nU, FU)), JU(jU), pU(null !== (KU = jU[0]) && void 0 !== KU ? KU : ""), aU(nU), wU(0), AU(!1), fU(!FU), eU()) : JU((0, GT.N)([])))
      }));
      const RU = (0, FU.useRef)(null),
        LU = (0, FU.useRef)(null);
      BT(RU, jU), (0, Te.x)(RU, {
        kind: "book"
      }), (0, Te.x)(LU, {
        kind: "Hp"
      });
      const SU = ST.Q.book.uiFontSize,
        cU = rT(SU),
        NU = UU => {
          uU && (lU[KU] = OU, AU(!1)), pU(lU[UU]), wU(UU)
        };
      return (0, qU.jsxs)(DF.d, {
        className: "WriteOnBoardBg",
        close: () => {
          DU.saveNow(), nU()
        },
        escDoesExit: !0,
        show: jU,
        togglePointerLock: !1,
        globallyUniqueKey: "WriteOnBookComp",
        children: [(0, qU.jsxs)("div", {
          className: "WriteOnBookWrapper",
          children: [(0, qU.jsx)("textarea", {
            className: "BookTitleTextArea SmallTextLight",
            value: WU,
            ref: LU,
            style: {
              fontSize: "2.5rem",
              lineHeight: `${cU}rem`
            },
            onKeyDown: UU => {
              zU && UU.stopPropagation()
            },
            spellCheck: "false",
            autoComplete: "off",
            onChange: UU => {
              let jU = UU.target.value;
              jU = (0, ST.w)(jU, "Hp"), aU(jU)
            },
            readOnly: !zU
          }), (0, qU.jsx)("img", {
            src: oT("book_page", cT.e.ITEM, hT),
            alt: "book_page",
            className: "WriteOnBookPageImg"
          }), (0, qU.jsx)("div", {
            className: "BookTextAreaPadding",
            children: (0, qU.jsx)("textarea", {
              className: "WriteOnBookPageTextArea",
              value: OU,
              ref: RU,
              style: {
                fontSize: `${SU}rem`,
                lineHeight: `${cU}rem`
              },
              onKeyDown: UU => {
                zU && UU.stopPropagation()
              },
              spellCheck: "false",
              autoComplete: "off",
              onChange: UU => {
                const jU = UU.target.value;
                pU((0, ST.w)(jU, "book")), AU(!0)
              },
              readOnly: !zU
            })
          })]
        }), (0, qU.jsxs)("div", {
          className: "BookNavigationWrapper",
          children: [(0, qU.jsx)(cF.f, {
            disabled: 0 === KU,
            onClick: () => {
              NU(KU - 1)
            },
            className: "BookNavButton",
            children: "<"
          }), (0, qU.jsx)("div", {
            style: {
              width: "2rem"
            }
          }), (0, qU.jsx)(cF.f, {
            disabled: 9 === KU,
            onClick: () => {
              NU(KU + 1)
            },
            className: "BookNavButton",
            children: ">"
          }), (0, qU.jsx)("div", {
            style: {
              width: "2rem"
            }
          }), (0, qU.jsx)(cF.f, {
            onClick: () => {
              fU(!zU), DU.save({
                ...tU(),
                published: zU
              })
            },
            className: "BookNavButton",
            children: zU ? "Publish" : "Edit"
          })]
        })]
      })
    }));
    var gT = eU(4383),
      QT = eU(12831);

    function CT(UU) {
      let {
        show: jU,
        buttons: eU
      } = UU;
      const {
        t: nU
      } = (0, LU.P)(), OU = (0, FU.useRef)(null);
      return (0, FU.useEffect)((() => {
        var UU, eU;
        const nU = jU ? (0, gT.u)() : null;
        if (!nU || !(0, PU.m)()) return;
        const FU = (0, gT.i)().findIndex((UU => UU.id === nU));
        (0, QT.l)(null !== (UU = null === (eU = OU.current) || void 0 === eU ? void 0 : eU.children[FU]) && void 0 !== UU ? UU : null)
      }), [jU]), 0 === eU.length ? null : (0, qU.jsx)("div", {
        ref: OU,
        className: "ClientGameInventoryButtons",
        onPointerDown: UU => {
          UU.stopPropagation()
        },
        onPointerUp: UU => {
          UU.stopPropagation()
        },
        children: eU.map((UU => {
          const jU = nU(UU.labelKey);
          return (0, qU.jsxs)(cF.o, {
            className: UU.className,
            disabled: UU.disabled,
            onClick: () => {
              (0, gT.o)(UU)
            },
            ariaLabel: UU.iconOnly ? jU : void 0,
            title: UU.iconOnly ? jU : void 0,
            children: [UU.icon && (0, qU.jsxs)("div", {
              className: "ClientGameInventoryButtonIcon",
              children: ["item" === UU.icon.kind && (0, qU.jsx)(YU.c, {
                itemName: UU.icon.name,
                amount: 0
              }), "image" === UU.icon.kind && (0, qU.jsx)("img", {
                src: UU.icon.src,
                alt: "",
                draggable: !1
              }), "icon" === UU.icon.kind && (0, qU.jsx)(hU.c, {
                name: UU.icon.name
              })]
            }), !UU.iconOnly && jU]
          }, UU.id)
        }))
      })
    }
    var mT = eU(39576),
      kT = eU(38931),
      sT = eU(1841);
    let bT = null;
    window.setShowInventoryAdsOverride = UU => {
      bT = UU
    };
    const MT = 24e4;

    function xT(UU) {
      var jU;
      let {
        draggedInfo: {
          name: eU,
          attributes: nU,
          amount: FU
        },
        toAddRef: OU
      } = UU;
      return (0, qU.jsx)("div", {
        className: "DraggedInvenItem",
        ref: OU,
        children: (0, qU.jsx)(YU.c, {
          itemName: eU,
          amount: FU,
          enchantmentTier: null === nU || void 0 === nU || null === (jU = nU.customAttributes) || void 0 === jU ? void 0 : jU.enchantmentTier,
          bar: (0, bU.h)(nU)
        })
      })
    }

    function vT(UU) {
      let {
        className: jU = "",
        displayInfo: eU,
        domRef: nU
      } = UU;
      return (0, qU.jsxs)(LF.c, {
        level: 2,
        surface: "page",
        className: `InvenHoveredItemInfo SmallTextBold ${jU}`,
        ref: nU,
        children: [(0, qU.jsx)(wU.c, {
          text: (0, kU.sb)(eU.name, {
            fontStyle: eU.fontStyle
          })
        }), (0, qU.jsx)("div", {
          className: "InvenHoveredItemInfoDescription",
          children: (0, qU.jsx)(wU.c, {
            text: eU.desc
          })
        })]
      })
    }

    function PT(UU) {
      let {
        info: jU,
        draggedInfo: eU
      } = UU;
      const nU = (0, FU.useRef)(null);
      return (0, FU.useLayoutEffect)((() => {
        const UU = nU.current,
          {
            left: eU,
            top: FU
          } = function(UU, jU, eU, nU) {
            const FU = nU.left * eU.width / 100 + 4,
              OU = eU.width - nU.right * eU.width / 100 - 4 - jU.width,
              pU = nU.top * eU.height / 100 + 4,
              KU = eU.height - 4 - jU.height;
            return {
              left: Math.max(FU, Math.min(UU.x - jU.width / 2, OU)),
              top: Math.max(pU, Math.min(UU.y - 48 - jU.height, KU))
            }
          }({
            x: jU.initTouchX,
            y: jU.initTouchY
          }, {
            width: UU.offsetWidth,
            height: UU.offsetHeight
          }, {
            width: window.innerWidth,
            height: window.innerHeight
          }, HU.e.get("notchSize"));
        UU.style.left = `${eU}px`, UU.style.top = `${FU}px`
      }), [jU]), (0, qU.jsxs)(LF.c, {
        level: 2,
        surface: "page",
        className: "LongHoldSplitInfoUI SmallTextBold",
        ref: nU,
        children: [(0, qU.jsx)("div", {
          className: "LongHoldSplitInfoUIInner",
          style: {
            width: eU.amount / jU.maxAmount * 100 + "%"
          }
        }), (0, qU.jsxs)("div", {
          className: "LongHoldSplitInfoUIText",
          children: [eU.amount, "/", jU.maxAmount]
        })]
      })
    }
    var dT = eU(938);
    const Uw = (0, FU.memo)((function(UU) {
      let {
        show: jU,
        onOpen: eU,
        onClose: nU
      } = UU;
      const OU = (0, FU.useRef)({
          pos: null
        }),
        [pU, KU] = (0, FU.useState)([0, 0, 0, 0]),
        {
          userContext: TU
        } = (0, fU.b)();
      (0, MU.b)("ironChestOpenRequested", (UU => {
        let {
          pos: jU,
          ownerDbId: nU,
          cachedPasskey: FU
        } = UU;
        if (OU.current.pos = jU, nU !== TU.whamm) return null !== FU ? (KU(FU), void wU(FU)) : void eU();
        wU(pU)
      })), (0, MU.b)("localEffectUpdated", (UU => {
        "Thief" === UU && nU()
      }));
      const wU = UU => {
        const {
          pos: jU
        } = OU.current;
        JU.gameBridge.send("openIronChest", {
          pos: jU,
          Xp: UU
        })
      };
      return (0, qU.jsx)(DF.d, {
        className: "IronChestPasskeyInputScreenOuter",
        close: nU,
        escDoesExit: !0,
        show: jU,
        togglePointerLock: !1,
        globallyUniqueKey: "IronChestPasskeyInputScreen",
        children: (0, qU.jsx)("div", {
          className: "IronChestPasskeyInputScreen",
          children: (0, qU.jsx)(jw, {
            Xp: pU,
            onPasskeyUpdated: KU,
            confirmText: "ironChest:tryUnlock",
            onConfirm: () => {
              wU(pU)
            }
          })
        })
      })
    }));

    function jw(UU) {
      let {
        className: jU = "",
        Xp: eU,
        onPasskeyUpdated: nU,
        confirmText: FU,
        onConfirm: OU
      } = UU;
      const {
        t: pU
      } = (0, LU.P)();
      return (0, qU.jsxs)("div", {
        className: `${jU} IronChestPasskeyInput`,
        children: [(0, qU.jsx)("div", {
          className: "SmallTextBold IronChestPasskeyInputTitle",
          children: pU("ironChest:passkeyInputTitle")
        }), (0, qU.jsx)("div", {
          className: "IronChestPasskeyInputRow",
          children: new Array(dT.g.ironChestPasskeyLength).fill(0).map(((UU, jU) => (0, qU.jsx)(ew, {
            digit: eU[jU],
            onPasskeyDigitUpdated: UU => {
              const FU = [...eU];
              FU[jU] = UU, nU(FU)
            }
          }, jU)))
        }), (0, qU.jsx)(cF.o, {
          className: "IronChestPasskeyInputConfirmButton",
          onClick: OU,
          children: pU(FU)
        })]
      })
    }

    function ew(UU) {
      let {
        digit: jU,
        onPasskeyDigitUpdated: eU
      } = UU;
      return (0, qU.jsx)("div", {
        className: "IronChestPasskeyDigitInputWrapper",
        children: (0, qU.jsxs)("div", {
          className: "IronChestPasskeyDigitInput",
          children: [(0, qU.jsx)(cF.o, {
            className: "IronChestPasskeyChangeDigitButton",
            onClick: () => {
              eU(kU.e.mod(jU + 1, 10))
            },
            children: (0, qU.jsx)(hU.c, {
              name: "angle-up"
            })
          }), (0, qU.jsx)("div", {
            className: "SmallTextBold IronChestPasskeyDigit",
            children: jU
          }), (0, qU.jsx)(cF.o, {
            className: "IronChestPasskeyChangeDigitButton",
            onClick: () => {
              eU(kU.e.mod(jU - 1, 10))
            },
            children: (0, qU.jsx)(hU.c, {
              name: "angle-down"
            })
          })]
        })
      })
    }

    function nw(UU, jU) {
      return function(UU) {
        return "number" === typeof UU && Number.isFinite(UU) && UU > 0
      }(jU) ? Math.floor((null !== UU && void 0 !== UU ? UU : 0) / jU) : null
    }

    function Fw(UU, jU, eU) {
      const nU = nw(UU, jU);
      return null === nU ? 0 : nU === eU ? 100 : (null !== UU && void 0 !== UU ? UU : 0) % jU / jU * 100
    }
    var Ow = eU(39383),
      pw = eU(42548);

    function Kw(UU) {
      let {
        specialItemInfo: jU,
        setHovered: eU,
        pointerDown: nU,
        pointerUp: OU,
        enchantingTablePosition: pU,
        enchantingTableBlockName: KU
      } = UU;
      const {
        t: TU
      } = (0, LU.P)(), [wU, uU] = (0, FU.useState)(null), [AU, lU] = (0, FU.useState)(null), WU = (0, DU.h)("auraPerLevel"), aU = nw((0, MU.j)("aura"), WU);
      (0, FU.useEffect)((() => {
        if (!jU) return void uU(null);
        let UU = !0;
        return JU.gameBridge.query("enchantingOffer", {
          slot: jU.idx,
          name: jU.name,
          blockName: KU
        }).then((eU => {
          var nU, FU;
          let {
            perks: OU,
            options: pU
          } = eU;
          if (!UU) return;
          const KU = {
            isEnchantable: OU.length > 0,
            possibleEnchantments: OU,
            options: pU.map((UU => {
              let {
                level: jU,
                odds: eU
              } = UU;
              return {
                level: jU,
                possibilities: Object.fromEntries(eU.map(((UU, jU) => [`Tier ${jU+1}`, UU])))
              }
            })),
            isAlreadyEnchanted: OU.length > 0 && void 0 !== (null === (nU = jU.attributes) || void 0 === nU || null === (FU = nU.customAttributes) || void 0 === FU ? void 0 : FU.enchantmentTier)
          };
          uU(KU), (UU => {
            const jU = UU.options.map((UU => Object.entries(UU.possibilities).map((UU => {
              let [jU, eU] = UU;
              return {
                str: `${jU}: ${eU>0?eU<.01?eU.toPrecision(1):eU.toFixed(2):0}%\n`,
                style: {
                  color: kU.mb[jU]
                }
              }
            }))));
            lU(jU)
          })(KU)
        })), () => {
          UU = !1
        }
      }), [jU, pU, KU]);
      const zU = [];
      for (let FU = 0; FU < pw.g; FU++) {
        const UU = null === wU || void 0 === wU ? void 0 : wU.options[FU],
          nU = !UU || null === aU || UU.level > aU;
        zU.push((0, qU.jsx)(cF.f, {
          className: "EnchantmentButton",
          onPointerEnter: UU ? UU => null === eU || void 0 === eU ? void 0 : eU()(!0, {
            name: "",
            desc: AU[FU]
          }, UU) : void 0,
          onPointerLeave: UU ? () => null === eU || void 0 === eU ? void 0 : eU()(!1) : void 0,
          onClick: nU ? void 0 : () => {
            JU.gameBridge.send("enchantItem", {
              slot: jU.idx,
              level: UU.level,
              tablePos: pU
            }), uU(null)
          },
          disabled: nU,
          children: UU ? (0, qU.jsxs)(qU.Fragment, {
            children: [(0, qU.jsxs)("h1", {
              className: "EnchantmentLevels",
              children: [TU("enchantments:cost"), ": ", TU("enchantments:levels", {
                level: UU.level
              })]
            }), (0, qU.jsxs)("div", {
              className: "EnchantmentPossibilities",
              children: [(0, qU.jsxs)("div", {
                className: "EnchantmentPossibilitiesRow",
                children: [(0, qU.jsx)("span", {
                  className: "EnchantmentPossibilitiesTitle",
                  children: TU("enchantments:tier")
                }), Object.entries(UU.possibilities).map((UU => {
                  let [jU, eU] = UU;
                  return 0 === eU ? null : (0, qU.jsx)("span", {
                    className: "EnchantmentPossibilitiesValue",
                    style: {
                      color: kU.mb[jU]
                    },
                    children: jU
                  }, jU)
                }))]
              }), (0, qU.jsxs)("div", {
                className: "EnchantmentPossibilitiesRow",
                children: [(0, qU.jsx)("span", {
                  className: "EnchantmentPossibilitiesTitle",
                  children: TU("enchantments:odds")
                }), Object.entries(UU.possibilities).map((UU => {
                  let [jU, eU] = UU;
                  return 0 === eU ? null : (0, qU.jsxs)("span", {
                    className: "EnchantmentPossibilitiesValue",
                    style: {
                      color: kU.mb[jU]
                    },
                    children: [eU > 0 && eU < .1 ? "<0.1" : eU.toFixed(0 < eU && eU < .95 ? 1 : 0), "%"]
                  }, jU)
                }))]
              })]
            })]
          }) : !1 === (null === wU || void 0 === wU ? void 0 : wU.isEnchantable) ? (0, qU.jsx)("h1", {
            className: "EnchantmentLevels",
            children: TU("enchantments:notEnchantable")
          }) : (0, qU.jsx)("h1", {
            className: "EnchantmentLevels",
            children: TU("enchantments:enterItem")
          })
        }, FU))
      }
      return (0, qU.jsxs)("div", {
        className: "EnchantingTable",
        children: [(0, qU.jsx)("div", {
          className: "InvenLeftSideHeader SmallTextBold",
          children: KU
        }), (0, qU.jsxs)("div", {
          className: "EnchantingTableBody",
          children: [(0, qU.jsxs)("div", {
            className: "EnchantingTableLeft",
            children: [(0, qU.jsx)(ej, {
              idx: xU,
              setHovered: UU => {
                null === eU || void 0 === eU || eU(xU)(UU)
              },
              pointerDown: nU,
              pointerUp: OU,
              draggedInfo: null,
              specialItemInfo: jU,
              variation: "Enchanting Table"
            }), wU && wU.possibleEnchantments.length > 0 && (0, qU.jsxs)("div", {
              className: "PossibleEnchantments",
              children: [(0, qU.jsx)("h2", {
                children: "Possible Perks:"
              }), wU.possibleEnchantments.map((UU => (0, qU.jsxs)(FU.Fragment, {
                children: [(0, qU.jsxs)("div", {
                  className: "PossibleEnchantmentName",
                  children: [(0, qU.jsx)("div", {
                    className: "PossibleEnchantmentIcon",
                    children: (0, qU.jsx)(YU.c, {
                      itemName: `${UU} Enchantment`,
                      amount: 1
                    })
                  }), (0, qU.jsx)("div", {
                    className: "PossibleEnchantmentNameText",
                    children: UU
                  })]
                }), (0, qU.jsx)("div", {
                  className: "PossibleEnchantmentDescription",
                  children: TU((0, Ow.i)(UU).translationKey)
                })]
              }, UU)))]
            })]
          }), (0, qU.jsxs)("div", {
            className: "EnchantmentOptions",
            children: [wU && wU.isAlreadyEnchanted && (0, qU.jsx)(LF.c, {
              level: 2,
              className: "AlreadyEnchantedWarning",
              children: TU("enchantments:alreadyEnchanted")
            }), zU]
          })]
        })]
      })
    }
    var Tw = eU(42551);

    function ww(UU) {
      var jU;
      let {
        specialItemInfo: eU,
        setSpecialItemInfo: nU,
        setHovered: OU,
        pointerDown: pU,
        pointerUp: KU
      } = UU;
      const {
        t: TU
      } = (0, LU.P)(), wU = (0, MU.h)("inventory", (UU => UU.freeSlots)), [uU, AU] = (0, FU.useState)(null);
      (0, FU.useEffect)((() => {
        if (eU) {
          const UU = (0, Tw.c)(eU.name, eU.amount);
          AU({
            salvageable: !!UU,
            produces: UU
          })
        } else AU(null)
      }), [eU, null === eU || void 0 === eU ? void 0 : eU.name, null === eU || void 0 === eU ? void 0 : eU.amount]);
      const lU = !!eU && !(null === uU || void 0 === uU || !uU.salvageable) && !(null !== (jU = uU.produces) && void 0 !== jU && jU.some((UU => {
        let {
          amt: jU
        } = UU;
        return jU < 1
      })));
      return (0, qU.jsxs)("div", {
        className: "SalvagingTable",
        children: [(0, qU.jsx)("div", {
          className: "InvenLeftSideHeader SmallTextBold",
          children: TU("item:salvagingTable")
        }), (0, qU.jsxs)("div", {
          className: "SalvagingTableBody",
          children: [(0, qU.jsx)("div", {
            className: "SalvagingTableLeft",
            children: (0, qU.jsx)(ej, {
              idx: xU,
              setHovered: UU => {
                null === OU || void 0 === OU || OU(xU)(UU)
              },
              pointerDown: pU,
              pointerUp: KU,
              draggedInfo: null,
              specialItemInfo: eU,
              variation: "Salvaging Table"
            })
          }), (0, qU.jsx)("div", {
            className: "SalvagingTableRight",
            children: (0, qU.jsx)(cF.f, {
              className: "SalvageButton",
              onClick: lU ? () => {
                const {
                  idx: UU,
                  name: jU,
                  amount: FU
                } = eU;
                JU.gameBridge.send("salvageItem", {
                  slot: UU,
                  name: jU,
                  amount: FU
                }) && (AU(null), nU(null))
              } : void 0,
              disabled: !lU,
              children: uU ? uU.salvageable ? uU.produces.some((UU => {
                let {
                  amt: jU
                } = UU;
                return jU < 1
              })) ? (0, qU.jsx)("div", {
                className: "SalvageButtonText",
                children: (0, qU.jsx)("div", {
                  className: "SalvageText Error",
                  children: TU("salvagingTable:notEnoughResources")
                })
              }) : wU < uU.produces.length ? (0, qU.jsx)("div", {
                className: "SalvageButtonText",
                children: (0, qU.jsx)("div", {
                  className: "SalvageText Error",
                  children: TU("salvagingTable:notEnoughInventorySpace")
                })
              }) : (0, qU.jsxs)("div", {
                className: "SalvageButtonText",
                children: [(0, qU.jsx)("div", {
                  className: "SalvageText",
                  children: TU("salvagingTable:salvage")
                }), (0, qU.jsx)("div", {
                  className: "SalvageIcons",
                  children: uU.produces.map(((UU, jU) => {
                    let {
                      item: eU,
                      amt: nU
                    } = UU;
                    return (0, qU.jsx)("div", {
                      className: "SalvageIcon",
                      children: (0, qU.jsx)(YU.c, {
                        itemName: eU,
                        amount: Math.floor(nU)
                      })
                    }, jU)
                  }))
                })]
              }) : (0, qU.jsx)("div", {
                className: "SalvageButtonText",
                children: (0, qU.jsx)("div", {
                  className: "SalvageText Error",
                  children: TU("salvagingTable:unsalvageable")
                })
              }) : (0, qU.jsx)(qU.Fragment, {})
            })
          })]
        })]
      })
    }
    var qw = eU(144),
      uw = eU(9945),
      Aw = eU(5609),
      lw = eU(2351),
      Jw = eU(12847),
      Ww = eU(2332);

    function aw(UU, jU) {
      const eU = UU.map((UU => {
          let {
            items: jU
          } = UU;
          return function(UU) {
            return JSON.stringify([...new Set(UU)].sort())
          }(jU)
        })),
        nU = new Map;
      for (const pU of eU) {
        var FU;
        nU.set(pU, (null !== (FU = nU.get(pU)) && void 0 !== FU ? FU : 0) + 1)
      }
      const OU = new Map;
      return UU.map(((UU, FU) => {
        let {
          items: pU,
          amt: KU
        } = UU, TU = 0;
        const wU = [];
        for (const eU of new Set(pU)) {
          const UU = jU(eU);
          TU += UU, UU > 0 && wU.push(eU)
        }
        0 === wU.length && wU.push(pU[0]);
        const qU = eU[FU];
        let uU = TU;
        if (nU.get(qU) > 1) {
          var AU;
          const UU = null !== (AU = OU.get(qU)) && void 0 !== AU ? AU : TU;
          uU = Math.max(Math.min(KU, UU), 0), OU.set(qU, UU - uU)
        }
        return {
          shownItems: wU,
          need: KU,
          have: uU,
          missing: Math.max(KU - uU, 0)
        }
      }))
    }

    function zw(UU, jU, eU) {
      const nU = UU.trim().toLowerCase();
      if ("" === nU) return 0;
      let FU = null;
      for (const OU of jU) {
        const UU = OU.toLowerCase().indexOf(nU);
        if (0 === UU) return 0;
        UU > 0 && (FU = 1)
      }
      if (null !== FU) return FU;
      for (const OU of eU)
        if (OU.toLowerCase().includes(nU)) return 2;
      return null
    }

    function fw(UU) {
      return UU.map((UU => {
        var jU;
        return UU ? {
          name: UU.name,
          amount: null !== (jU = UU.amount) && void 0 !== jU ? jU : 1
        } : null
      }))
    }

    function tw(UU) {
      return UU < 1e3 ? `${UU}` : UU < 1e4 ? Math.floor(UU / 100) / 10 + "k" : `${Math.floor(UU/1e3)}k`
    }
    var Hw = eU(42556),
      Dw = eU(4880);
    const Rw = cF.f,
      Lw = {
        initialDelayMs: 400,
        intervalMs: 100
      },
      Sw = () => {
        const UU = (0, sj.f)();
        return UU ? UU.getPadRepeatTiming(Lw) : Lw
      };

    function Nw(UU, jU, eU) {
      var nU, FU;
      const OU = (0, vU.q)(jU, UU);
      let pU = null === (nU = jU[UU]) || void 0 === nU ? void 0 : nU.description;
      if (eU && (null === (FU = (0, Hw.h)().get(UU)) || void 0 === FU || !FU.hideIngredients)) {
        pU ? (pU = (0, kU.sb)(pU), pU.push({
          str: "\n"
        })) : pU = [], pU.push({
          str: "\n"
        }), pU.push({
          str: "Can be crafted from:\n"
        });
        for (const UU of eU) "string" === typeof UU && (pU.push({
          icon: UU,
          style: {
            fontSize: "1.5em"
          }
        }), pU.push({
          str: " "
        }), pU.push(...(0, kU.sb)((0, vU.q)(jU, UU))), pU.push({
          str: "\n"
        }))
      }
      return {
        name: OU,
        desc: pU
      }
    }

    function Xw(UU) {
      let {
        name: jU,
        bp: eU
      } = UU;
      return `${jU}_${eU}`
    }

    function ow(UU) {
      var jU;
      let {
        onClick: eU,
        itemName: nU,
        recipeId: OU,
        isSelected: KU,
        haveIngredients: TU,
        craftable: uU,
        setHovered: AU,
        padActions: lU,
        marked: JU,
        lock: WU,
        itemInfo: aU
      } = UU;
      const zU = (0, FU.useRef)(null);
      return (0, Jw.h)(zU, {
        press: UU => !TU || "secondary" === UU && !uU ? (lU.refuse(), !1) : "primary" === UU ? (lU.choose(), !0) : lU.craft(),
        release: lU.stopCraft,
        hints: {
          primary: "inventoryChooseRecipe",
          secondary: "inventoryCraft"
        }
      }), (0, qU.jsxs)("div", {
        ref: zU,
        className: pU()("InvenItem", {
          CraftableItemNotEnoughIngredients: !TU && !WU,
          CraftableItemMarked: JU,
          CraftableItemLocked: void 0 !== WU,
          CraftableItemLockedFar: (null !== (jU = null === WU || void 0 === WU ? void 0 : WU.stepsAway) && void 0 !== jU ? jU : 1) > 1
        }),
        "data-recipe-key": OU,
        "data-pad-inventory-default": KU ? "" : void 0,
        onClick: eU,
        style: {
          cursor: KU ? null : "pointer"
        },
        onPointerEnter: UU => {
          null === AU || void 0 === AU || AU(!0, Nw(nU, aU)), !KU && (0, Ww.q)(UU.nativeEvent) && (0, Fj.j)() && eU()
        },
        onPointerLeave: () => {
          null === AU || void 0 === AU || AU(!1)
        },
        children: [(0, qU.jsx)(YU.c, {
          itemName: nU,
          amount: 1
        }), JU && (0, qU.jsx)("span", {
          className: "CraftableItemMarkBadge",
          "aria-hidden": "true",
          children: "!"
        }), WU && (0, qU.jsxs)("span", {
          className: "CraftableItemLockTag",
          children: [(0, qU.jsx)(hU.c, {
            name: "lock"
          }), (0, qU.jsx)(wU.c, {
            text: WU.tag
          })]
        })]
      })
    }

    function Ew(UU) {
      let {
        idx: jU,
        status: eU,
        shownItem: nU,
        dim: OU,
        onHoverStart: KU,
        onHoverEnd: TU,
        onPadBack: wU
      } = UU;
      const uU = (0, FU.useRef)(null);
      (0, Jw.h)(uU, {
        press: () => !1,
        back: wU,
        hints: {
          back: "inventoryBackToRecipes"
        }
      });
      const AU = eU.need > 0 ? Math.min(eU.have / eU.need, 1) : 1;
      return (0, qU.jsxs)("div", {
        ref: uU,
        className: pU()("CupTile", {
          Short: eU.missing > 0
        }),
        style: {
          width: OU,
          height: OU
        },
        "data-craft-ingredient": jU,
        onPointerEnter: KU,
        onPointerLeave: TU,
        children: [(0, qU.jsx)("div", {
          className: "CupFill",
          style: {
            transform: `scaleY(${AU})`
          }
        }), (0, qU.jsx)(YU.c, {
          itemName: nU,
          amount: 0
        }), (0, qU.jsxs)("div", {
          className: "CupCount SmallTextBold",
          children: [tw(eU.have), "/", tw(eU.need)]
        })]
      })
    }

    function Bw(UU) {
      var jU, eU, nU, OU, KU;
      let {
        show: TU,
        recipeItem: {
          name: uU,
          bp: AU,
          requires: lU,
          produces: WU,
          haveIngredients: aU
        },
        detail: zU,
        onCraft: fU,
        setHovered: tU,
        craftButtonRef: HU,
        onPadBack: DU,
        showPadShortcut: RU,
        refusedCount: SU,
        lock: cU,
        itemInfo: NU
      } = UU;
      const {
        t: XU
      } = (0, LU.P)(), oU = null !== zU && !zU.roomForOne, EU = null !== (jU = null === zU || void 0 === zU ? void 0 : zU.craftAllTimes) && void 0 !== jU ? jU : 0, BU = aw(lU, (UU => {
        var jU;
        return null !== (jU = null === zU || void 0 === zU ? void 0 : zU.amounts[UU]) && void 0 !== jU ? jU : 0
      }));
      let ZU = "4rem",
        rU = 4;
      3 === lU.length || 4 === lU.length ? ZU = "3.75rem" : lU.length >= 5 && (ZU = "3rem"), 4 === lU.length ? rU = 2 : lU.length <= 6 && (rU = 3);
      const IU = `calc(${rU} * ${ZU} + ${rU-1} * 0.4rem + 1px)`,
        GU = (0, FU.useRef)(null),
        hU = (0, FU.useRef)(null);
      (0, FU.useLayoutEffect)((() => {
        GU.current.scrollTop = 0
      }), [uU, AU]);
      const VU = (0, FU.useRef)(SU);
      (0, FU.useEffect)((() => {
        if (SU === VU.current) return;
        VU.current = SU;
        const UU = (0, Dw.b)() ? [{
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
        for (const nU of null !== (jU = null === (eU = GU.current) || void 0 === eU ? void 0 : eU.querySelectorAll(".CupTile.Short, .CantCraftInfo")) && void 0 !== jU ? jU : []) {
          var jU, eU;
          nU.animate(UU, {
            duration: 280,
            easing: "ease-out"
          })
        }
      }), [SU]);
      const yU = (UU, jU, eU) => {
          var nU;
          if ((0, Hw.h)().has(uU)) return void(eU && clearInterval(iU.current));
          const FU = null !== (nU = null === zU || void 0 === zU ? void 0 : zU.resultStackable) && void 0 !== nU && nU,
            OU = fw(JU.gameBridge.latest("inventory").player),
            {
              Mp: pU,
              bw: KU,
              amountAddedToSlot: TU
            } = JU.gameBridge.send("craftRecipe", {
              name: uU,
              bp: AU,
              times: jU || UU && FU ? null : 1
            });
          if (pU > 0) {
            const jU = [],
              nU = new Set(lU.flatMap((UU => {
                let {
                  items: jU
                } = UU;
                return jU
              }))),
              pU = function(UU, jU, eU) {
                const nU = [];
                for (let FU = 0; FU < UU.length; FU++) {
                  const OU = UU[FU];
                  if (!OU || !eU.has(OU.name)) continue;
                  const pU = jU[FU],
                    KU = (null === pU || void 0 === pU ? void 0 : pU.name) === OU.name ? pU.amount : 0;
                  KU < OU.amount && nU.push({
                    idx: FU,
                    itemName: OU.name,
                    amount: OU.amount - KU
                  })
                }
                return nU
              }(OU, fw(JU.gameBridge.latest("inventory").player), nU).slice(0, 12),
              qU = eU ? 0 : Math.min(50, 400 / pU.length),
              AU = eU ? 220 : 320;
            for (const UU of pU) {
              var wU;
              const eU = lU.findIndex((jU => {
                  let {
                    items: eU
                  } = jU;
                  return eU.includes(UU.itemName)
                })),
                nU = null === (wU = GU.current) || void 0 === wU ? void 0 : wU.querySelector(`[data-craft-ingredient="${eU}"]`),
                FU = (0, vU.f)(UU.idx);
              nU && FU && jU.push({
                kind: "ingredient",
                itemName: UU.itemName,
                amount: UU.amount,
                bw: UU.idx,
                from: FU,
                to: (0, vU.f)(nU),
                delayMs: Math.round(jU.length * qU),
                durationMs: AU
              })
            }
            let WU;
            if (null !== KU && TU > 0 && hU.current) {
              const UU = jU.length > 0 ? jU[jU.length - 1].delayMs + .6 * AU : 0;
              WU = {
                itemName: uU,
                amount: TU,
                bw: KU,
                from: (0, vU.f)(hU.current),
                delayMs: Math.round(UU)
              }
            }
            fU(WU, UU && !FU ? KU : null, jU), kT.soundManager.play("wood1", .5).rate(1.75)
          }
        },
        iU = (0, FU.useRef)(null);
      (0, FU.useEffect)((() => () => {
        clearInterval(iU.current)
      }), []);
      const gU = (UU, jU) => {
          yU(UU, !1, !1), clearInterval(iU.current), jU && (iU.current = setTimeout((() => {
            iU.current = setInterval((() => {
              yU(UU, !1, !0)
            }), jU.intervalMs)
          }), jU.initialDelayMs))
        },
        QU = () => {
          clearInterval(iU.current)
        },
        CU = !aU || oU || Boolean(cU),
        mU = (0, FU.useRef)(null),
        kU = null !== (eU = null === (nU = (0, qe.d)()) || void 0 === nU ? void 0 : nU.hideButtonHints) && void 0 !== eU && eU,
        sU = null !== (OU = null === (KU = (0, sj.f)()) || void 0 === KU ? void 0 : KU.getBoundButton("inventorySecondary")) && void 0 !== OU ? OU : null,
        bU = () => !CU && (yU(!1, !0, !1), !0);
      (0, Jw.h)(HU, {
        press: UU => "secondary" === UU ? bU() : !CU && (gU(!1, Sw()), !0),
        release: QU,
        back: DU,
        hints: {
          primary: "inventoryCraft",
          secondary: "inventoryCraftAll",
          back: "inventoryBackToRecipes"
        }
      }), (0, Jw.h)(mU, {
        press: bU,
        back: DU,
        hints: {
          primary: "inventoryCraftAll",
          back: "inventoryBackToRecipes"
        }
      });
      const [MU, xU] = (0, FU.useState)(0), [PU, dU] = (0, FU.useState)(null);
      (0, FU.useEffect)((() => {
        if (!0 === TU) {
          xU(0);
          const UU = setInterval((() => {
            xU((UU => UU + 1))
          }), 1e3);
          return () => {
            clearInterval(UU)
          }
        }
        return () => {}
      }), [TU]);
      const Uj = null === zU || void 0 === zU ? void 0 : zU.ingredientsCraftedFrom,
        jj = (0, FU.useRef)(tU);
      (0, FU.useEffect)((() => {
        jj.current = tU
      }), [tU]);
      const ej = !(null === cU || void 0 === cU || !cU.hideIngredients);
      (0, FU.useEffect)((() => {
        var UU, jU;
        if (!PU) return;
        if (ej) return dU(null), void(null === (jU = jj.current) || void 0 === jU || jU.call(jj, !1));
        const eU = PU[MU % PU.length];
        null === (UU = jj.current) || void 0 === UU || UU.call(jj, !0, Nw(eU, NU, null === Uj || void 0 === Uj ? void 0 : Uj[eU]))
      }), [PU, MU, NU, Uj, ej]);
      const nj = !!cU,
        Fj = (0, FU.useRef)(!1);
      (0, FU.useEffect)((() => {
        var UU;
        nj && (clearInterval(iU.current), ej && Fj.current && (Fj.current = !1, null === (UU = jj.current) || void 0 === UU || UU.call(jj, !1)))
      }), [nj, ej]);
      const Oj = (0, vU.q)(NU, uU);
      return (0, qU.jsxs)("div", {
        ref: GU,
        className: "CraftableInfo SmallTextBold",
        children: [(0, qU.jsx)("div", {
          className: "CraftableHeader",
          children: (0, qU.jsx)(wU.c, {
            text: Oj
          })
        }), !ej && (0, qU.jsx)("div", {
          className: pU()("CraftableIngredients", {
            Compact: lU.length >= 5
          }),
          style: {
            maxWidth: IU
          },
          children: BU.map(((UU, jU) => {
            const eU = UU.shownItems[MU % UU.shownItems.length];
            return (0, qU.jsx)(Ew, {
              idx: jU,
              status: UU,
              shownItem: eU,
              dim: ZU,
              onHoverStart: () => {
                dU(UU.shownItems)
              },
              onHoverEnd: () => {
                dU(null), null === tU || void 0 === tU || tU(!1)
              },
              onPadBack: DU
            }, jU)
          }))
        }), cU && (0, qU.jsx)("div", {
          className: "CantCraftInfo CraftableLockReason",
          children: (0, qU.jsx)(wU.c, {
            text: cU.reason
          })
        }), !cU && (!aU || oU) && (0, qU.jsxs)("div", {
          className: "CantCraftInfo",
          children: [!aU && "Missing ingredients", (0, qU.jsx)("br", {}), oU && "Inventory is full"]
        }), !ej && (0, qU.jsxs)(qU.Fragment, {
          children: [(0, qU.jsxs)(Rw, {
            ref: HU,
            className: "DoCraftButton",
            onPointerDown: UU => {
              gU((0, vU.u)(UU), (0, Ww.q)(UU.nativeEvent) ? Sw() : Lw)
            },
            onPointerUp: QU,
            onPointerLeave: QU,
            disabled: CU,
            children: [RU && sU && !CU && !kU && (0, qU.jsx)(we.e, {
              className: "CraftShortcutGlyph",
              glyph: sU
            }), (0, qU.jsx)("div", {
              ref: hU,
              className: "DoCraftItem",
              onPointerEnter: () => {
                Fj.current = !0, null === tU || void 0 === tU || tU(!0, Nw(uU, NU))
              },
              onPointerLeave: () => {
                Fj.current = !1, null === tU || void 0 === tU || tU(!1)
              },
              children: (0, qU.jsx)(YU.c, {
                itemName: uU,
                amount: WU
              })
            })]
          }), (0, qU.jsxs)(Rw, {
            ref: mU,
            className: "DoCraftAllButton",
            onPointerDown: UU => {
              yU((0, vU.u)(UU), !0, !1)
            },
            disabled: CU,
            children: [(0, qU.jsx)("span", {
              className: "CraftAllLabel",
              children: XU("general:craftAll")
            }), EU > 0 && (0, qU.jsxs)("span", {
              className: "CraftAllCount",
              children: ["x", tw(EU)]
            })]
          })]
        })]
      })
    }

    function Zw(UU) {
      let {
        selectedIdx: jU,
        hidden: eU
      } = UU;
      const nU = (0, PU.v)(),
        OU = (0, FU.useRef)(null);
      return (0, FU.useLayoutEffect)((() => {
        const UU = OU.current,
          nU = null === UU || void 0 === UU ? void 0 : UU.parentElement;
        if (!nU || !UU) return;
        const FU = nU.querySelector(".CraftableItems"),
          pU = () => {
            var OU, pU;
            if (eU) return void(UU.style.opacity = "0");
            const KU = null === FU || void 0 === FU ? void 0 : FU.children[jU],
              TU = null === (OU = null !== (pU = null === KU || void 0 === KU ? void 0 : KU.querySelector(".InvenItem")) && void 0 !== pU ? pU : KU) || void 0 === OU ? void 0 : OU.getBoundingClientRect();
            if (!TU || 0 === TU.width) return void(UU.style.opacity = "0");
            const wU = nU.getBoundingClientRect();
            UU.style.opacity = "1", UU.style.width = `${TU.width}px`, UU.style.height = `${TU.height}px`, UU.style.transform = `translate(${TU.left-wU.left+nU.scrollLeft}px, ${TU.top-wU.top+nU.scrollTop}px)`
          };
        pU();
        const KU = new MutationObserver(pU),
          TU = new ResizeObserver(pU);
        return TU.observe(nU), FU && (KU.observe(FU, {
          childList: !0,
          subtree: !0
        }), TU.observe(FU)), () => {
          KU.disconnect(), TU.disconnect()
        }
      }), [jU, eU]), (0, qU.jsx)("div", {
        ref: OU,
        className: pU()("SelectionReticle", {
          Secondary: nU
        })
      })
    }

    function rw(UU, jU, eU) {
      return UU ? (0, qw.c)(uw.j, UU) ? Yw(UU, jU, eU) : UU : eU("classicGame:handCrafting")
    }

    function Yw(UU, jU, eU) {
      var nU;
      const FU = null === (nU = jU[UU]) || void 0 === nU ? void 0 : nU.displayName;
      if ("string" === typeof FU) return eU(FU);
      const OU = JU.gameBridge.latest("hiddenPlayerNames");
      return Array.isArray(FU) ? FU.map((UU => {
        if ("string" === typeof UU) return UU;
        if ("translationKey" in UU) return eU(UU.translationKey, (0, LU.x)(UU.params, OU));
        if ("str" in UU) {
          if ("string" === typeof UU.str) return UU.str;
          if ("translationKey" in UU.str) return eU(UU.str.translationKey, (0, LU.x)(UU.str.params, OU))
        }
        return ""
      })).join("") : FU && "translationKey" in FU ? eU(FU.translationKey, (0, LU.x)(FU.params, OU)) : UU
    }

    function Iw(UU, jU) {
      return UU === jU || null !== UU && null !== jU && UU.name === jU.name && UU.bp === jU.bp
    }

    function Gw(UU) {
      var jU, eU, nU;
      let {
        show: OU,
        onCraft: pU,
        dispatchSelectedCraftable: KU,
        selectedCraftable: TU,
        craftingStation: wU,
        setHovered: uU
      } = UU;
      const {
        t: AU
      } = (0, LU.P)(), [lU, WU] = (0, FU.useState)(""), [aU, zU] = (0, FU.useState)(0);
      (0, FU.useEffect)((() => {
        OU || (WU(""), zU((UU => UU + 1)))
      }), [OU]);
      const [fU, tU] = (0, FU.useState)(wU);
      fU !== wU && (tU(wU), "" !== lU && (WU(""), zU((UU => UU + 1))));
      const HU = (0, FU.useRef)(null),
        DU = (0, FU.useRef)(null),
        RU = (0, Fj.k)(),
        SU = RU.showing && "recipe" === RU.kind,
        [cU, NU] = (0, FU.useState)(0),
        XU = null !== wU && void 0 !== wU ? wU : null,
        oU = (0, FU.useRef)(null),
        EU = UU => {
          return !((jU = oU.current) === (eU = UU) || null !== jU && null !== eU && jU.station === eU.station && Iw(jU.recipe, eU.recipe)) && (oU.current = UU, JU.gameBridge.send("focusCrafting", UU), !0);
          var jU, eU
        };
      EU(OU ? {
        station: XU,
        recipe: (null === (jU = oU.current) || void 0 === jU ? void 0 : jU.station) === XU ? oU.current.recipe : null
      } : null);
      let BU = JU.gameBridge.latest("crafting");
      const ZU = (0, MU.j)("itemInfo"),
        rU = "" !== lU.trim(),
        YU = (0, Hw.y)(),
        IU = (0, Hw.x)(),
        GU = (0, Hw.A)(),
        hU = function(UU, jU) {
          const [eU, nU] = (0, FU.useState)(!1);
          (0, FU.useEffect)((() => {
            if (!UU) return void nU(!1);
            const jU = setTimeout((() => {
              nU(!0)
            }), 0);
            return () => {
              clearTimeout(jU)
            }
          }), [UU]);
          const OU = UU && eU,
            pU = (0, FU.useRef)({
              station: jU,
              at: new Map
            });
          return (pU.current.station !== jU || !OU && pU.current.at.size > 0) && (pU.current = {
            station: jU,
            at: new Map
          }), OU ? pU.current.at : null
        }(OU, wU);
      let VU = BU.recipes.filter((UU => {
        let {
          listed: jU
        } = UU;
        return jU
      }));
      if (rU) {
        const UU = [];
        for (const jU of BU.recipes) {
          var yU;
          const eU = null !== (yU = IU.get(jU.name)) && void 0 !== yU && yU.hideIngredients ? [] : jU.requires.flatMap((UU => {
              let {
                items: jU
              } = UU;
              return jU.flatMap((UU => [UU, Yw(UU, ZU, AU)]))
            })),
            nU = zw(lU, [jU.name, Yw(jU.name, ZU, AU)], eU);
          null !== nU && UU.push({
            item: jU,
            rank: nU
          })
        }
        UU.sort(((UU, jU) => UU.rank - jU.rank)), VU = UU.map((UU => {
          let {
            item: jU
          } = UU;
          return jU
        }))
      } else {
        if (hU && hU.size > 0) {
          const UU = BU.recipes.filter((UU => !UU.listed && hU.has(Xw(UU))));
          VU = VU.concat(UU)
        }
        VU = (0, Hw.m)(VU, YU, IU, GU), hU && (VU = (0, Hw.k)(VU, hU, Xw))
      }
      const iU = UU => VU.find((jU => Xw(jU) === UU)),
        gU = `${wU}|${lU}`,
        [QU, CU] = (0, FU.useState)(null),
        mU = (null === QU || void 0 === QU ? void 0 : QU.context) === gU ? QU.key : null,
        kU = TU ? Xw(TU) : null,
        sU = null !== (eU = null !== (nU = iU(kU)) && void 0 !== nU ? nU : iU(mU)) && void 0 !== eU ? eU : VU[0],
        bU = sU ? Xw(sU) : null,
        xU = sU ? {
          name: sU.name,
          bp: sU.bp
        } : null;
      OU && EU({
        station: XU,
        recipe: xU
      }) && (BU = JU.gameBridge.latest("crafting")), bU !== kU && bU !== mU && CU(bU ? {
        context: gU,
        key: bU
      } : null), (0, FU.useEffect)((() => () => {
        oU.current = null, JU.gameBridge.send("focusCrafting", null)
      }), []);
      const vU = Iw(BU.detail, xU) ? BU.detail : null,
        PU = null !== vU && !vU.roomForOne,
        dU = VU.findIndex((UU => Xw(UU) === Xw(sU))),
        Uj = () => DU.current ? (0, Jw.e)(DU.current) : null,
        jj = (0, FU.useRef)(null),
        ej = (0, FU.useRef)(0);
      ej.current++;
      const nj = ej.current;
      (0, FU.useEffect)((() => {
        const UU = jj.current;
        if (!UU || nj <= UU.afterRender) return;
        if (jj.current = null, UU.key !== bU) return;
        const jU = Uj();
        var eU;
        null !== jU && void 0 !== jU && jU.press("primary") && !UU.held && (null === (eU = jU.release) || void 0 === eU || eU.call(jU))
      }));
      const Oj = UU => {
          const jU = {
            name: UU.name,
            bp: UU.bp
          };
          return {
            choose: () => {
              KU(jU), (0, QT.l)(DU.current)
            },
            craft: () => {
              var UU, eU;
              return KU(jU), Xw(jU) !== Xw(sU) ? (jj.current = {
                key: Xw(jU),
                held: !0,
                afterRender: ej.current
              }, !0) : null !== (UU = null === (eU = Uj()) || void 0 === eU ? void 0 : eU.press("primary")) && void 0 !== UU && UU
            },
            stopCraft: () => {
              var UU, jU;
              jj.current ? jj.current.held = !1 : null === (UU = Uj()) || void 0 === UU || null === (jU = UU.release) || void 0 === jU || jU.call(UU)
            },
            refuse: () => {
              Xw(jU) !== Xw(sU) && KU(jU), NU((UU => UU + 1))
            }
          }
        },
        pj = () => {
          var UU, jU, eU;
          (0, QT.l)(null !== (UU = null === (jU = HU.current) || void 0 === jU || null === (eU = jU.querySelector(".CraftableItems")) || void 0 === eU ? void 0 : eU.children[dU]) && void 0 !== UU ? UU : null)
        },
        Kj = VU.map(Xw).join("|"),
        Tj = (0, FU.useRef)(Kj);
      return (0, FU.useEffect)((() => {
        Tj.current !== Kj && (Tj.current = Kj, SU && dU >= 0 && (0, Fj.j)() && pj())
      })), (0, qU.jsxs)("div", {
        className: "Craftables",
        children: [(0, qU.jsx)("div", {
          className: "InvenLeftSideHeader SmallTextBold",
          children: rw(wU, ZU, AU)
        }), (0, qU.jsxs)("div", {
          className: "CraftablesBody",
          children: [(0, qU.jsx)(lw.c, {
            className: "CraftingSearch",
            placeholderText: AU("general:searchRecipes"),
            defaultValue: lU,
            maxLength: 100,
            onValueChange: UU => {
              WU(UU)
            },
            blurOnEnter: !0
          }, aU), 0 === VU.length && rU && (0, qU.jsx)("div", {
            className: "CraftingNoMatches SmallTextBold",
            children: AU("general:noRecipesMatchSearch")
          }), VU.length > 0 && (0, qU.jsxs)(qU.Fragment, {
            children: [(0, qU.jsxs)("div", {
              ref: HU,
              className: "CraftablesLeftSide",
              children: [(0, qU.jsx)(Aw.c, {
                lazyLoadedClassName: "CraftableItems",
                observerUpdateDeps: [JSON.stringify(VU.map((UU => {
                  let {
                    name: jU,
                    bp: eU,
                    haveIngredients: nU
                  } = UU;
                  return {
                    name: jU,
                    bp: eU,
                    haveIngredients: nU
                  }
                })))],
                observing: OU,
                children: VU.map((UU => {
                  const {
                    name: jU,
                    bp: eU,
                    haveIngredients: nU
                  } = UU, FU = Xw(UU);
                  return (0, qU.jsx)(ow, {
                    recipeId: FU,
                    itemName: jU,
                    onClick: () => {
                      KU({
                        name: jU,
                        bp: eU
                      })
                    },
                    isSelected: Xw(sU) === FU,
                    haveIngredients: nU,
                    craftable: nU && !IU.has(jU) && !(Xw(sU) === FU && PU),
                    setHovered: uU,
                    padActions: Oj(UU),
                    marked: YU.has(jU),
                    lock: IU.get(jU),
                    itemInfo: ZU
                  }, FU)
                }))
              }), (0, qU.jsx)(Zw, {
                selectedIdx: dU,
                hidden: SU && RU.steppingSlots
              })]
            }), (0, qU.jsx)(Bw, {
              show: OU,
              recipeItem: sU,
              detail: vU,
              onCraft: pU,
              setHovered: uU,
              craftButtonRef: DU,
              onPadBack: pj,
              showPadShortcut: SU,
              refusedCount: cU,
              lock: IU.get(sU.name),
              itemInfo: ZU
            })]
          })]
        })]
      })
    }
    var hw = eU(2997),
      Vw = eU(12823);
    class yw {
      constructor(UU, jU, eU) {
        this.commit = UU, this.delayMs = jU, this.defers = eU, this.pending = null, this.timer = void 0, this.held = !1, this.flush = () => {
          clearTimeout(this.timer);
          const UU = this.pending;
          null !== UU && (this.pending = null, this.commit(UU))
        }
      }
      type(UU) {
        this.pending = UU, clearTimeout(this.timer), this.held || this.defers() ? this.held || (this.timer = setTimeout(this.flush, this.delayMs)) : this.flush()
      }
      getTyped(UU) {
        var jU;
        return null !== (jU = this.pending) && void 0 !== jU ? jU : UU
      }
      isHeld() {
        return this.held
      }
      setHeld(UU) {
        this.held = UU, UU || this.flush()
      }
    }

    function iw(UU, jU) {
      for (let eU = UU.indexOf(jU); - 1 !== eU; eU = UU.indexOf(jU, eU + 1))
        if (0 === eU || !/[\p{L}\p{N}]/u.test(UU[eU - 1])) return !0;
      return !1
    }

    function gw(UU) {
      return null === UU ? "creativeInventory:all" : `creativeInventory:${UU}`
    }

    function Qw(UU) {
      let {
        category: jU
      } = UU;
      return null === jU ? (0, qU.jsx)(hU.c, {
        name: "layer-group"
      }) : (0, qU.jsx)(YU.c, {
        itemName: iO.creativeItemCategoryIcons[jU],
        amount: 0
      })
    }

    function Cw(UU) {
      let {
        labelKey: jU,
        isSelected: eU,
        onSelect: nU,
        setHovered: FU,
        children: OU
      } = UU;
      return (0, qU.jsx)("div", {
        className: pU()("CreativeCategoryTab", {
          Selected: eU
        }),
        onClick: nU,
        onPointerEnter: UU => {
          (0, vU.n)(UU) || FU(!0, {
            name: {
              translationKey: jU
            },
            desc: ""
          })
        },
        onPointerLeave: () => {
          FU(!1)
        },
        children: OU
      })
    }

    function mw(UU) {
      let {
        categories: jU,
        selectedCategory: eU,
        onSelect: nU
      } = UU;
      const {
        t: OU
      } = (0, LU.P)(), [KU, TU] = (0, FU.useState)(!1), wU = (0, FU.useRef)(null), uU = (0, FU.useCallback)((() => {
        TU(!1)
      }), []);
      return (0, hw.e)(wU, uU), (0, qU.jsxs)("div", {
        className: "CreativeCategoryDropdown",
        ref: wU,
        children: [(0, qU.jsxs)("div", {
          className: "CreativeCategoryDropdownButton",
          onClick: () => {
            TU(!KU)
          },
          children: [(0, qU.jsx)("div", {
            className: "CreativeCategoryIcon",
            children: (0, qU.jsx)(Qw, {
              category: eU
            })
          }), (0, qU.jsx)("span", {
            children: OU(gw(eU))
          }), (0, qU.jsx)(hU.c, {
            name: KU ? "caret-up" : "caret-down"
          })]
        }), KU && (0, qU.jsx)("div", {
          className: "CreativeCategoryDropdownMenu",
          children: jU.map((UU => (0, qU.jsxs)("div", {
            className: pU()("CreativeCategoryDropdownOption", {
              Selected: eU === UU
            }),
            onClick: () => {
              nU(UU), TU(!1)
            },
            children: [(0, qU.jsx)("div", {
              className: "CreativeCategoryIcon",
              children: (0, qU.jsx)(Qw, {
                category: UU
              })
            }), (0, qU.jsx)("span", {
              children: OU(gw(UU))
            })]
          }, null !== UU && void 0 !== UU ? UU : "all")))
        })]
      })
    }
    const kw = (0, FU.memo)((function(UU) {
      let {
        creativeScrollDiv: jU,
        playerInvenNumSlots: eU,
        getSetHoveringForIdx: nU,
        getPointerDownForIdx: OU,
        getPointerUpForIdx: KU,
        creativeSearchVal: wU,
        setCreativeSearchVal: uU,
        creativeCategory: AU,
        setCreativeCategory: lU,
        show: WU
      } = UU;
      const {
        t: aU
      } = (0, LU.P)(), zU = (0, MU.j)("creativeVisibility"), {
        userContext: tU
      } = (0, fU.b)(), RU = (0, DU.h)("canUseDevCreativeItems"), SU = tU.playerHasRank("developer") || !!RU, cU = (0, FU.useMemo)((() => bw("", zU, SU)), [zU, SU]);
      (0, FU.useEffect)((() => {
        const UU = (0, iO.creativeItemIds)();
        JU.gameBridge.send("prewarmCreativeIcons", cU.filter((jU => !(0, iO.showOnlyInCreativeCategory)(UU[jU]))).slice(0, 63).map((jU => String(UU[jU]))))
      }), [cU]);
      const NU = (0, FU.useMemo)((() => {
          const UU = (0, iO.creativeItemIds)(),
            jU = new Set(cU.map((jU => (0, iO.creativeCategoryOf)(UU[jU]))));
          return iO.creativeItemCategories.filter((UU => jU.has(UU)))
        }), [cU]),
        XU = null !== AU && NU.includes(AU) ? AU : null,
        oU = (0, FU.useMemo)((() => "" === wU ? cU : bw(wU, zU, SU)), [cU, wU, zU, SU]),
        EU = (0, FU.useMemo)((() => {
          const UU = (0, iO.creativeItemIds)();
          return null !== XU ? oU.filter((jU => (0, iO.creativeCategoryOf)(UU[jU]) === XU)) : "" === wU ? oU.filter((jU => !(0, iO.showOnlyInCreativeCategory)(UU[jU]))) : oU
        }), [oU, XU, wU]),
        BU = nU();

      function ZU(UU) {
        lU(UU), jU.current.scrollTop = 0
      }
      const rU = [null, ...NU],
        {
          isTouchScreen: YU
        } = (0, HU.p)(["isTouchScreen"]),
        IU = !YU,
        GU = (0, FU.useRef)(null),
        [VU, yU] = (0, FU.useState)(0);
      (0, FU.useEffect)((() => {
        const UU = GU.current;
        if (!UU) return;
        const jU = new ResizeObserver((UU => {
          yU(UU[0].contentRect.height)
        }));
        return jU.observe(UU), () => {
          jU.disconnect()
        }
      }), [IU]);
      const iU = (0, FU.useRef)(null),
        gU = (0, FU.useCallback)((function UU() {
          "up" === iU.current ? jU.current.scrollTop -= 10 : "down" === iU.current && (jU.current.scrollTop += 10), iU.current && requestAnimationFrame(UU)
        }), [jU]),
        QU = (0, FU.useCallback)((function(UU) {
          iU.current || (iU.current = UU, gU())
        }), [gU]);

      function CU() {
        iU.current = null
      }
      const mU = (0, FU.useRef)({
        creativeSearchVal: wU,
        setCreativeSearchVal: uU
      });
      mU.current = {
        creativeSearchVal: wU,
        setCreativeSearchVal: uU
      };
      const [kU] = (0, FU.useState)((() => new yw((UU => {
        mU.current.setCreativeSearchVal(UU)
      }), 250, PU.m))), sU = UU => {
        var eU;
        null === (eU = jU.current) || void 0 === eU || eU.classList.toggle("CreativeItemSlotsStale", UU)
      };
      (0, TU.f)(Vw.c, (UU => {
        kU.setHeld(UU), UU || sU(!1)
      })), (0, FU.useEffect)((() => kU.flush), [kU]);
      const bU = (0, qU.jsx)(lw.c, {
          className: "CreativeItemSlotsSearch",
          placeholderText: "Search",
          defaultValue: wU,
          maxLength: 1e4,
          onValueChange: (UU, jU) => {
            "" === kU.getTyped(mU.current.creativeSearchVal) && "" !== UU && lU(null), kU.type(UU), sU(kU.isHeld())
          },
          onEnter: kU.flush,
          blurOnEnter: !0
        }),
        xU = (0, qU.jsxs)("div", {
          className: "CreateItemSlotsScrollable",
          children: [YU && (0, qU.jsxs)("div", {
            className: "CreativeScrollButtons",
            children: [(0, qU.jsx)("div", {
              className: "CreativeScrollButton Up",
              onPointerDown: () => {
                QU("up")
              },
              onPointerLeave: CU,
              onPointerUp: CU,
              children: (0, qU.jsx)(hU.c, {
                name: "arrow-up"
              })
            }), (0, qU.jsx)("div", {
              className: "CreativeScrollButton Down",
              onPointerDown: () => {
                QU("down")
              },
              onPointerLeave: CU,
              onPointerUp: CU,
              children: (0, qU.jsx)(hU.c, {
                name: "arrow-up"
              })
            })]
          }), (0, qU.jsxs)("div", {
            className: "CreativeItemSlots",
            ref: jU,
            children: [0 === EU.length && "" !== wU && (0, qU.jsx)("div", {
              className: "CreativeItemSlotsEmpty",
              children: aU("general:noResults")
            }), (0, qU.jsx)(Aw.c, {
              lazyLoadedClassName: "CreativeItemSlotsInner",
              observerUpdateDeps: [wU, XU],
              observerRoot: "CreativeItemSlots",
              observing: WU,
              children: EU.map((UU => {
                const jU = eU + UU;
                return (0, qU.jsx)(ej, {
                  idx: jU,
                  draggedInfo: null,
                  specialItemInfo: null,
                  setHovered: nU(jU),
                  pointerDown: OU(jU),
                  pointerUp: KU(jU)
                }, jU)
              }))
            })]
          })]
        });
      return (0, qU.jsxs)("div", {
        className: pU()("CreativeItemSlotsWrapper", IU ? "WithRail" : "WithDropdown"),
        children: [IU && (0, qU.jsx)("div", {
          className: "CreativeCategoryRail",
          ref: GU,
          style: {
            "--rail-height": VU > 0 ? `${VU}px` : void 0,
            "--tab-rows": Math.ceil(rU.length / 2)
          },
          children: rU.map((UU => (0, qU.jsx)(Cw, {
            labelKey: gw(UU),
            isSelected: XU === UU,
            onSelect: () => {
              ZU(UU)
            },
            setHovered: BU,
            children: (0, qU.jsx)(Qw, {
              category: UU
            })
          }, null !== UU && void 0 !== UU ? UU : "all")))
        }), (0, qU.jsxs)("div", {
          className: "CreativeItemSlotsMain",
          children: [(0, qU.jsxs)("div", {
            className: "CreativeItemSlotsSearchRow",
            children: [bU, !IU && (0, qU.jsx)(mw, {
              categories: rU,
              selectedCategory: XU,
              onSelect: ZU
            })]
          }), xU]
        })]
      })
    }));

    function sw(UU) {
      var jU;
      return null !== (jU = (0, yO.e)(UU)) && void 0 !== jU ? jU : ""
    }

    function bw(UU, jU, eU) {
      let {
        publicLobby: nU,
        shownInGame: FU
      } = jU;
      const OU = UU.toLowerCase(),
        pU = (0, iO.creativeItemIds)(),
        KU = UU => {
          var jU;
          const OU = pU[UU];
          return !(0, iO.itemIsDisabled)(OU, nU, null === (jU = FU[sw(OU)]) || void 0 === jU || jU, eU)
        };
      if ("" === OU) return pU.map(((UU, jU) => jU)).filter((UU => !(0, iO.showOnlyInCreativeSearch)(pU[UU]))).filter(KU);
      const TU = function(UU, jU) {
        const eU = [],
          nU = [],
          FU = [];
        for (const [OU, pU] of UU.entries()) pU === jU ? eU.push(OU) : iw(pU, jU) ? nU.push(OU) : pU.includes(jU) && FU.push(OU);
        return [...eU, ...nU, ...FU]
      }(pU.map((UU => sw(UU).toLowerCase())), OU);
      for (const [wU, qU] of(0, iO.creativeAltNames)())
        for (const UU of qU)
          if (UU.toLowerCase().includes(OU)) {
            const UU = pU.indexOf(wU);
            TU.includes(UU) || TU.push(UU)
          } return TU.filter(KU)
    }
    var Mw = eU(39397);

    function xw(UU) {
      return UU > lj.g
    }

    function vw(UU) {
      const jU = UU / 2,
        eU = [];
      for (let nU = 0; nU < jU / 6; nU++)
        for (let UU = 0; UU < 12; UU++) {
          const FU = UU < 6 ? 0 : jU;
          eU.push(FU + 6 * nU + UU % 6)
        }
      return eU
    }

    function Pw(UU) {
      let {
        numSlots: jU,
        renderSlot: eU
      } = UU;
      const {
        t: nU
      } = (0, LU.P)(), OU = (0, FU.useRef)(null);
      var pU;
      return pU = OU, (0, FU.useLayoutEffect)((() => {
        var UU;
        const jU = null === (UU = pU.current) || void 0 === UU ? void 0 : UU.closest(".InvenBody");
        if (!jU) return;
        const eU = () => {
          jU.style.zoom = "";
          const UU = parseFloat(getComputedStyle(document.documentElement).fontSize),
            eU = window.innerWidth - 2 * UU,
            nU = jU.getBoundingClientRect().width;
          nU > eU && (jU.style.zoom = "" + eU / nU)
        };
        return eU(), window.addEventListener("resize", eU), () => {
          window.removeEventListener("resize", eU), jU.style.zoom = ""
        }
      }), [pU]), (0, qU.jsxs)("div", {
        ref: OU,
        className: "ChestItemSlots DoubleChestSlots",
        children: [(0, qU.jsx)("div", {
          className: "InvenLeftSideHeader SmallTextBold",
          children: nU("doubleChest:title")
        }), (0, qU.jsx)("div", {
          className: "GridItemSlots",
          children: vw(jU).map((UU => eU(UU)))
        })]
      })
    }

    function dw(UU) {
      let {
        Be: jU,
        initialPasskey: eU
      } = UU;
      const {
        t: nU
      } = (0, LU.P)(), [OU, pU] = (0, FU.useState)(eU), [KU, TU] = (0, FU.useState)(eU);
      (0, FU.useEffect)((() => {
        pU(eU), TU(eU)
      }), [...jU]);
      return (0, qU.jsxs)("div", {
        className: "IronChestPasskeyEditorWrapper",
        children: [(0, qU.jsx)("div", {
          className: "SmallTextBold",
          children: nU("ironChest:currentPasskey", {
            currentPasskey: OU.join("")
          })
        }), (0, qU.jsx)(jw, {
          className: "IronChestPasskeyEditor",
          Xp: KU,
          onPasskeyUpdated: TU,
          confirmText: "ironChest:changePasskey",
          onConfirm: () => {
            JU.gameBridge.send("changeIronChestPasskey", {
              pos: [...jU],
              Xp: [...KU]
            }), pU([...KU])
          }
        })]
      })
    }

    function Uq(UU, jU) {
      return "Iron" === UU.type && UU.ironChest.ownerDbId === jU
    }

    function jq(UU) {
      let {
        variation: jU,
        canCraft: eU,
        show: nU,
        creativeMounted: FU,
        specialItemRef: OU,
        draggedInfo: KU,
        getSetHovering: TU,
        getPointerDownForIdx: wU,
        getPointerUpForIdx: uU,
        enchantingTablePosition: AU,
        enchantingTableBlockName: lU,
        selectedCraftable: JU,
        dispatchSelectedCraftable: WU,
        creativeScrollDiv: aU,
        creativeSearchVal: zU,
        setCreativeSearchVal: tU,
        creativeCategory: HU,
        setCreativeCategory: DU,
        onCraft: RU
      } = UU;
      const {
        userContext: SU
      } = (0, fU.b)(), {
        t: cU
      } = (0, LU.P)(), NU = (0, MU.h)("inventory", (UU => UU.chest)), XU = (0, MU.h)("inventory", (UU => UU.player.length)), oU = (0, MU.h)("inventory", (UU => UU.creative));
      if (0 === XU) return null;
      let EU, BU;
      const ZU = UU => {
          const jU = XU + UU;
          return (0, qU.jsx)(ej, {
            idx: jU,
            draggedInfo: KU,
            specialItemInfo: OU.current,
            setHovered: TU(jU),
            pointerDown: wU(jU),
            pointerUp: uU(jU)
          }, jU)
        },
        rU = NU ? (0, Mw.b)(NU.type) : null;
      if (rU) EU = pU()("InvenLeftSideChestCustom", rU.className), BU = (0, qU.jsx)("div", {
        className: "ChestItemSlotsWrapper",
        children: rU.render({
          Be: NU.pos,
          renderSlot: ZU
        })
      });
      else if (NU) {
        const UU = NU.pos,
          jU = "Iron" === NU.type || "Moonstone" === NU.type ? NU.type : "Standard";
        EU = `InvenLeftSideChest${jU}`;
        const eU = xw(NU.numSlots);
        BU = (0, qU.jsxs)("div", {
          className: "ChestItemSlotsWrapper",
          children: [Uq(NU, SU.whamm) && (0, qU.jsx)(dw, {
            Be: UU,
            initialPasskey: NU.ironChest.Xp
          }), eU && (0, qU.jsx)(Pw, {
            numSlots: NU.numSlots,
            renderSlot: ZU
          }), !eU && (0, qU.jsxs)("div", {
            className: "ChestItemSlots",
            children: [(0, qU.jsx)("div", {
              className: "InvenLeftSideHeader SmallTextBold",
              children: cU("Moonstone" === jU ? "item:moonstoneChest" : "Iron" === jU ? "item:ironChest" : "item:chest")
            }), (0, qU.jsx)("div", {
              className: "GridItemSlots",
              children: new Array(NU.numSlots).fill(0).map(((UU, jU) => ZU(jU)))
            })]
          })]
        })
      } else if (!oU || jU && eU)
        if (eU && "Enchanting Table" === jU) EU = `InvenLeftSide${(null!==lU&&void 0!==lU?lU:"").replace(/ /gi,"")}`, BU = (0, qU.jsx)(Kw, {
          specialItemInfo: OU.current,
          setHovered: TU,
          pointerDown: wU(xU),
          pointerUp: uU(xU),
          enchantingTablePosition: AU,
          enchantingTableBlockName: lU
        });
        else if (eU && "Salvaging Table" === jU) EU = "InvenLeftSideSalvagingTable", BU = (0, qU.jsx)(ww, {
        specialItemInfo: OU.current,
        setSpecialItemInfo: UU => {
          OU.current = UU
        },
        setHovered: TU,
        pointerDown: wU(xU),
        pointerUp: uU(xU)
      });
      else {
        if (!eU) return null;
        EU = `InvenLeftSide${(null!==jU&&void 0!==jU?jU:"HandCrafting").replace(/ /gi,"")}`, BU = (0, qU.jsx)(Gw, {
          show: nU,
          onCraft: RU,
          craftingStation: jU,
          selectedCraftable: JU,
          dispatchSelectedCraftable: WU,
          setHovered: TU()
        })
      } else EU = "InvenLeftSideCreative", BU = FU ? (0, qU.jsx)(kw, {
        creativeScrollDiv: aU,
        playerInvenNumSlots: XU,
        getSetHoveringForIdx: TU,
        getPointerDownForIdx: wU,
        getPointerUpForIdx: uU,
        creativeSearchVal: zU,
        setCreativeSearchVal: tU,
        creativeCategory: HU,
        setCreativeCategory: DU,
        show: nU
      }) : null;
      const YU = !!NU || eU && !!jU;
      return (0, qU.jsx)(LF.c, {
        level: 3,
        size: "large",
        className: `InvenLeftSide ${EU}`,
        "data-pad-inventory-start": YU ? "" : void 0,
        children: BU
      })
    }
    var eq = eU(773),
      nq = eU(24023),
      Fq = eU(24029),
      Oq = eU(24031);
    const pq = {
      Helmet: {
        sprite: "empty_armor_slot_helmet",
        image: eU(24036)
      },
      Chestplate: {
        sprite: "empty_armor_slot_chestplate",
        image: Fq
      },
      Gauntlets: {
        sprite: "empty_armor_slot_gauntlets",
        image: Oq
      },
      Leggings: {
        sprite: "empty_armor_slot_leggings",
        image: eU(24038)
      },
      Boots: {
        sprite: "empty_armor_slot_boots",
        image: nq
      }
    };

    function Kq(UU) {
      const {
        sprite: jU,
        image: eU
      } = pq[UU];
      return oT(jU, cT.e.ITEM, eU)
    }

    function Tq(UU) {
      let {
        draggedInfo: jU,
        specialItemInfo: eU,
        craftFlyAnims: nU,
        getSetHovering: FU,
        getPointerDownForIdx: OU,
        getPointerUpForIdx: pU,
        variation: KU,
        canCraft: TU,
        isNewSlot: wU
      } = UU;
      const uU = (0, MU.h)("inventory", (UU => UU.player.length));
      return 0 === uU ? null : (0, qU.jsxs)(LF.c, {
        level: 3,
        size: "large",
        className: "InvenBodyRight",
        children: [(0, qU.jsx)("div", {
          className: "ArmourItemSlots",
          children: new Array(eq.c.length).fill(0).map(((UU, AU) => {
            const lU = uU - eq.c.length + AU;
            return (0, qU.jsx)(ej, {
              idx: lU,
              draggedInfo: jU,
              specialItemInfo: eU,
              craftFlyHoldbackInfo: wj(nU, lU),
              setHovered: FU(lU),
              pointerDown: OU(lU),
              pointerUp: pU(lU),
              defaultIconB64: Kq(eq.c[AU]),
              variation: TU ? KU : void 0,
              showNewDot: wU(lU)
            }, lU)
          }))
        }), (0, qU.jsx)("div", {
          className: "GridItemSlots",
          children: new Array(uU - 10 - eq.c.length).fill(0).map(((UU, AU) => {
            const lU = uU - eq.c.length - AU - 1;
            return (0, qU.jsx)(ej, {
              idx: lU,
              draggedInfo: jU,
              specialItemInfo: eU,
              craftFlyHoldbackInfo: wj(nU, lU),
              setHovered: FU(lU),
              pointerDown: OU(lU),
              pointerUp: pU(lU),
              variation: TU ? KU : void 0,
              showNewDot: wU(lU)
            }, lU)
          }))
        })]
      })
    }
    var wq = eU(3454),
      qq = eU(3433),
      uq = eU(5985);
    const Aq = ["Unable to create vertex buffer"];
    let lq = {};
    (0, qq.onGameReset)((() => {
      lq = {}
    }));
    var Jq = eU(42571);

    function Wq(UU) {
      const {
        e: jU,
        idx: eU
      } = UU, nU = (0, vU.k)(UU.readInventory(), eU), FU = (0, vU.m)(jU); - 1 === eU ? function(UU, jU) {
        const {
          draggedInfoRef: eU,
          removeItem: nU,
          removeDraggedInfoRef: FU,
          close: OU
        } = UU;
        if (eU.current) {
          const UU = jU && eU.current.amount || 1;
          nU(eU.current.idx, UU, !0) && (eU.current.amount -= UU, eU.current.amount <= 0 && FU())
        } else jU && OU()
      }(UU, FU) : eU === xU ? function(UU, jU) {
        const {
          e: eU,
          draggedInfoRef: nU,
          specialItemRef: FU,
          moveAmtIntoSlot: OU,
          removeDraggedInfoRef: pU
        } = UU;
        if ((0, vU.u)(eU) && FU.current) FU.current = null;
        else if (nU.current && FU.current && (nU.current.idx === FU.current.idx || (0, Jq.d)(nU.current, FU.current)) && nU.current.amount > 0 && FU.current.amount > 0 && FU.current.amount < dT.g.maxItemStackSize)
          if (nU.current.idx === FU.current.idx) {
            if (jU) {
              const UU = Math.min(nU.current.amount, dT.g.maxItemStackSize - FU.current.amount);
              FU.current.amount += UU, nU.current.amount -= UU
            } else nU.current.amount--, FU.current.amount++;
            nU.current.amount <= 0 && pU()
          } else if (jU) {
          const UU = Math.min(nU.current.amount, dT.g.maxItemStackSize - FU.current.amount);
          OU(FU.current.idx, UU) && (FU.current.amount += UU)
        } else {
          OU(FU.current.idx, 1) && FU.current.amount++
        } else if (nU.current && !FU.current && !jU && nU.current.amount > 0) nU.current.amount--, FU.current = {
          idx: nU.current.idx,
          name: nU.current.name,
          attributes: nU.current.attributes,
          amount: 1
        }, nU.current.amount <= 0 && pU();
        else {
          const UU = nU.current;
          nU.current = FU.current, FU.current = UU
        }
      }(UU, FU) : (0, vU.u)(jU) ? function(UU, jU) {
        var eU, nU;
        const {
          idx: FU,
          draggedInfoRef: OU,
          specialItemRef: pU,
          canCraft: KU,
          variation: TU,
          swapSlots: wU,
          moveIntoSlots: qU
        } = UU;
        if (!jU) return;
        let uU = jU.amount;
        FU === (null === (eU = OU.current) || void 0 === eU ? void 0 : eU.idx) && (uU = OU.current.amount <= 0 ? 0 : jU.amount - OU.current.amount);
        FU === (null === (nU = pU.current) || void 0 === nU ? void 0 : nU.idx) && (uU = pU.current.amount <= 0 ? 0 : jU.amount - pU.current.amount);
        if (0 === uU) return;
        const AU = UU.readInventory(),
          lU = AU.player.length,
          JU = AU.chest,
          WU = lU - eq.c.length,
          aU = () => {
            if (!(0, PU.m)()) return void qU(10, WU, FU, uU);
            const UU = UU => {
              const eU = (0, vU.k)(AU, UU);
              return eU ? {
                amount: eU.amount,
                stacksWithMoved: (0, Jq.d)(eU, jU)
              } : null
            };
            for (const jU of ((UU, jU, eU, nU, FU) => {
                const OU = [];
                let pU = nU;
                if (null !== nU) {
                  let KU = 0;
                  for (let nU = jU; nU < eU; nU++) {
                    const jU = UU(nU);
                    null !== jU && void 0 !== jU && jU.stacksWithMoved && null !== jU.amount && jU.amount > 0 && (KU += Math.max(0, FU - jU.amount))
                  }
                  const TU = Math.min(nU, KU);
                  if (TU > 0 && (OU.push({
                      start: jU,
                      end: eU,
                      amount: TU
                    }), pU = nU - TU), pU <= 0) return OU
                }
                for (let KU = eU - 1; KU >= jU; KU--)
                  if (null === UU(KU)) {
                    OU.push({
                      start: KU,
                      end: KU + 1,
                      amount: pU
                    });
                    break
                  } return OU
              })(UU, 10, WU, uU, dT.g.maxItemStackSize)) qU(jU.start, jU.end, FU, jU.amount)
          };
        if (!KU || "Enchanting Table" !== TU && "Salvaging Table" !== TU) {
          const eU = (0, kU.xb)(jU.name),
            nU = eU ? (0, kU.vb)(eU) : null;
          if (!eq.c.includes(eU) || FU !== nU && (0, vU.l)(AU, UU.itemInfo, nU, FU))
            if (JU) {
              const [UU, jU] = (0, vU.s)(AU, FU);
              qU(UU, jU, FU, uU)
            } else AU.creative ? FU < 10 ? aU() : FU < lU ? qU(0, 10, FU, uU) : qU(0, lU - eq.c.length, FU, null !== jU.amount ? dT.g.maxItemStackSize : null) : FU < 10 ? aU() : qU(0, 10, FU, uU);
          else FU < lU - eq.c.length || FU >= lU ? wU(nU, FU) : (qU(0, lU - eq.c.length, nU, uU), kT.soundManager.play("equip_leather1", 1).rate(.9 + .3 * Math.random()))
        } else pU.current = {
          idx: FU,
          name: jU.name,
          attributes: jU.attributes,
          amount: null !== jU.amount ? uU : 0
        }
      }(UU, nU) : UU.draggedInfoRef.current ? function(UU, jU, eU, nU) {
        const {
          draggedInfoRef: FU,
          specialItemRef: OU,
          moveAmtIntoSlot: pU,
          swapSlots: KU,
          removeItem: TU,
          removeDraggedInfoRef: wU
        } = UU, qU = UU.readInventory(), uU = FU.current.idx;
        if (eU && (jU === uU || (0, Jq.d)(FU.current, eU)) && FU.current.amount > 0 && (0, vU.d)(eU) > 0 && (eU.amount < dT.g.maxItemStackSize || jU === uU)) nU ? eU.amount + FU.current.amount <= dT.g.maxItemStackSize || jU === uU ? pU(jU, FU.current.amount) : pU(jU, dT.g.maxItemStackSize - eU.amount) : pU(jU, 1);
        else if (FU.current.amount > 0 && !eU) pU(jU, nU ? FU.current.amount : 1);
        else if (nU || eU || 0 === FU.current.amount)
          if (qU.creative && !qU.chest && jU >= qU.player.length) {
            const UU = 0 === FU.current.amount ? 1 : FU.current.amount;
            TU(FU.current.idx, UU, !1) && wU()
          } else {
            var AU;
            const eU = (null === (AU = OU.current) || void 0 === AU ? void 0 : AU.idx) === jU;
            if (KU(jU, FU.current.idx)) {
              const nU = UU.readInventory(),
                pU = (0, vU.k)(nU, uU),
                KU = !nU.chest && nU.creative && FU.current.idx >= nU.player.length;
              if (pU && FU.current.idx !== jU && !KU) {
                let UU = (0, vU.d)(pU);
                eU && (UU -= OU.current.amount), FU.current = eU && 0 === UU ? null : {
                  idx: FU.current.idx,
                  name: pU.name,
                  attributes: pU.attributes,
                  amount: UU
                }
              } else wU()
            }
          }
        else pU(jU, 1)
      }(UU, eU, nU, FU) : function(UU, jU, eU, nU) {
        var FU;
        const {
          draggedInfoRef: OU,
          specialItemRef: pU
        } = UU;
        if (!eU) return;
        let KU = (0, vU.d)(eU);
        const TU = (null === (FU = pU.current) || void 0 === FU ? void 0 : FU.idx) === jU;
        TU && (KU -= pU.current.amount);
        nU || (KU = Math.ceil(KU / 2));
        OU.current = TU && 0 === KU ? null : {
          idx: jU,
          name: eU.name,
          attributes: eU.attributes,
          amount: KU
        }
      }(UU, eU, nU, FU)
    }

    function aq(UU, jU, eU) {
      return Math.round((jU + UU) * eU) / eU - jU
    }
    const zq = new WeakMap;

    function fq(UU) {
      const jU = window.devicePixelRatio || 1,
        eU = zq.get(UU);
      if (eU && eU.pixelRatio === jU && eU.width === window.innerWidth && eU.height === window.innerHeight) return eU;
      let nU = 0,
        FU = 0;
      const OU = UU.offsetParent;
      if (OU) {
        const UU = OU.getBoundingClientRect();
        nU = UU.left + OU.clientLeft, FU = UU.top + OU.clientTop
      }
      const pU = {
        left: nU,
        top: FU,
        pixelRatio: jU,
        width: window.innerWidth,
        height: window.innerHeight,
        halfRem: .5 * (0, zj.$)(document)
      };
      return zq.set(UU, pU), pU
    }

    function tq(UU, jU, eU) {
      const {
        left: nU,
        top: FU,
        pixelRatio: OU
      } = fq(UU);
      return `translate(${aq(jU,nU,OU)}px, ${aq(eU,FU,OU)}px)`
    }

    function Hq(UU) {
      const {
        halfRem: jU
      } = fq(UU);
      return tq(UU, jU, jU)
    }

    function Dq(UU, jU) {
      return !!jU && jU.name === UU.name
    }

    function Rq(UU) {
      return (0, FU.useMemo)((() => {
        const jU = new Map;
        return function() {
          let eU = jU.get(arguments.length <= 0 ? void 0 : arguments[0]);
          return void 0 === eU && (eU = UU(...arguments), jU.set(arguments.length <= 0 ? void 0 : arguments[0], eU)), eU
        }
      }), [UU])
    }
    var Lq = eU(7950);

    function Sq(UU, jU, eU) {
      let nU = 0,
        FU = null;
      const OU = () => {
        const eU = UU.slice(nU, nU + 12);
        return nU += eU.length, jU(eU) && nU < UU.length
      };
      if (!OU()) return null;
      const pU = () => {
        FU = function(UU) {
          let jU = !1;
          const eU = (0, Lq.z)((() => {
            eU(), queueMicrotask((() => {
              jU || UU()
            }))
          }));
          return () => {
            jU = !0, eU()
          }
        }((() => {
          FU = null;
          let UU = !1;
          try {
            UU = OU()
          } finally {
            UU ? pU() : eU()
          }
        }))
      };
      return pU(), {
        cancel: () => {
          var UU;
          null === (UU = FU) || void 0 === UU || UU(), FU = null
        }
      }
    }

    function cq(UU, jU) {
      return Math.hypot(UU.x - jU.x, UU.y - jU.y) <= 24
    }

    function Nq(UU, jU) {
      const eU = UU.player.length;
      return !(jU < 0) && (jU < eU ? jU < eU - eq.c.length : !!UU.chest && jU < eU + UU.chest.numSlots)
    }

    function Xq(UU, jU, eU) {
      var nU, FU;
      const OU = (0, vU.k)(UU, jU.idx);
      if (!OU || null === OU.amount || jU.amount <= 0 || !Nq(UU, jU.idx)) return null;
      const pU = UU.player.length,
        KU = !!(0, Mw.b)(null !== (nU = null === (FU = UU.chest) || void 0 === FU ? void 0 : FU.type) && void 0 !== nU ? nU : null);
      if (jU.idx >= pU && KU) return null;
      let TU = dT.g.maxItemStackSize - OU.amount;
      const wU = function(UU) {
          var jU, eU;
          const nU = [],
            FU = UU.player.length + (null !== (jU = null === (eU = UU.chest) || void 0 === eU ? void 0 : eU.numSlots) && void 0 !== jU ? jU : 0);
          for (let OU = 0; OU < FU; OU++) Nq(UU, OU) && nU.push(OU);
          return nU
        }(UU).flatMap((nU => {
          const FU = (0, vU.k)(UU, nU),
            TU = nU >= pU;
          return nU !== jU.idx && nU !== (null === eU || void 0 === eU ? void 0 : eU.idx) && !(KU && TU) && !!FU && null !== FU.amount && FU.amount > 0 && (0, Jq.d)(FU, OU) ? [{
            idx: nU,
            amount: FU.amount
          }] : []
        })),
        qU = UU => UU >= dT.g.maxItemStackSize ? 1 : 0;
      wU.sort(((UU, jU) => qU(UU.amount) - qU(jU.amount)));
      const uU = [];
      for (const lU of wU) {
        if (TU <= 0) break;
        const UU = Math.min(lU.amount, TU);
        uU.push({
          from: lU.idx,
          amount: UU
        }), TU -= UU
      }
      if (0 === uU.length) return null;
      const AU = (null === eU || void 0 === eU ? void 0 : eU.idx) === jU.idx ? eU.amount : 0;
      return {
        moves: uU,
        heldBase: OU.amount - AU
      }
    }

    function oq(UU, jU, eU, nU) {
      if (jU.amount <= 0 || eU === (null === nU || void 0 === nU ? void 0 : nU.idx) || !Nq(UU, eU) || function(UU, jU) {
          return UU.creative && !UU.chest && jU >= UU.player.length
        }(UU, jU.idx)) return null;
      const FU = (0, vU.k)(UU, eU);
      var OU;
      if (eU === jU.idx) return dT.g.maxItemStackSize - (FU ? (null !== (OU = FU.amount) && void 0 !== OU ? OU : 0) - jU.amount : 0);
      if (!FU) return dT.g.maxItemStackSize;
      if (null === FU.amount || !(0, Jq.d)(FU, jU)) return null;
      const pU = dT.g.maxItemStackSize - FU.amount;
      return pU > 0 ? pU : null
    }
    const Eq = "data-spread-amount";

    function Bq() {
      return JU.gameBridge.latest("inventory")
    }
    const Zq = new WeakSet;

    function rq(UU, jU, eU) {
      if (!Dq(UU, jU)) return null;
      const nU = jU.amount - ((null === eU || void 0 === eU ? void 0 : eU.idx) === UU.idx ? eU.amount : 0);
      return function(UU) {
        return Zq.has(UU)
      }(UU) && nU < UU.amount ? nU > 0 ? nU : null : jU.amount < UU.amount ? null : UU.amount
    }

    function Yq(UU) {
      return "mouse" === UU.pointerType && void 0 !== UU.pointerId && !(0, vU.u)(UU)
    }

    function Iq(UU) {
      return document.querySelectorAll(`[data-inven-idx="${UU}"]`)
    }

    function Gq(UU) {
      for (const jU of UU) Iq(jU).forEach((UU => {
        UU.removeAttribute(Eq)
      }))
    }

    function hq(UU) {
      const {
        show: jU
      } = UU, eU = (0, FU.useRef)(UU);
      eU.current = UU;
      const nU = (0, FU.useRef)(null),
        OU = (0, FU.useRef)(null),
        pU = (0, FU.useRef)(null),
        KU = (0, FU.useRef)(function() {
          let UU = null;
          return {
            Bu: jU => {
              UU = {
                ...jU,
                lifted: !1
              }
            },
            lift: (jU, eU, nU, FU) => {
              var OU;
              (null === (OU = UU) || void 0 === OU ? void 0 : OU.pointerId) === jU && (FU === UU.idx && cq(UU, {
                x: eU,
                y: nU
              }) ? UU.lifted = !0 : UU = null)
            },
            take: jU => {
              const eU = UU;
              if (UU = null, null === eU || void 0 === eU || !eU.lifted || eU.idx !== jU.idx) return !1;
              const nU = jU.timeStamp - eU.timeStamp;
              return nU >= 0 && nU <= 400 && cq(eU, jU)
            },
            forget: () => {
              UU = null
            }
          }
        }()),
        TU = (0, FU.useRef)([]),
        wU = (0, FU.useRef)(null),
        qU = (0, FU.useRef)(null),
        uU = (UU, jU) => function(UU, jU, eU, nU, FU) {
          if (0 === eU.length) return [];
          const OU = "even" === nU ? Math.floor(jU.amount / eU.length) : 1;
          return eU.map((eU => {
            var nU;
            return {
              idx: eU,
              amount: Math.min(OU, null !== (nU = oq(UU, jU, eU, FU)) && void 0 !== nU ? nU : 0)
            }
          })).filter((UU => UU.amount > 0))
        }(Bq(), jU, UU.slots, UU.mode, eU.current.specialItemRef.current),
        AU = (0, FU.useCallback)((() => {
          var UU;
          const jU = OU.current;
          return OU.current = null, null === (UU = pU.current) || void 0 === UU || UU.remove(), pU.current = null, Gq(TU.current), TU.current = [], jU
        }), []),
        lU = () => {
          qU.current = null
        },
        WU = (0, FU.useCallback)((() => {
          var UU;
          null === (UU = qU.current) || void 0 === UU || UU.cancel(), qU.current = null
        }), []),
        aU = () => {
          const UU = AU();
          null !== UU && void 0 !== UU && UU.touch && (wU.current = UU.pointerId);
          const {
            draggedInfoRef: jU,
            click: nU,
            itemsMoveable: FU,
            moveAmtIntoSlot: OU,
            rerender: pU
          } = eU.current, KU = jU.current;
          if (!UU || !KU || !FU) return;
          if (1 === UU.slots.length) return void nU(UU.press, UU.slots[0]);
          const TU = uU(UU, KU).sort(((UU, jU) => Number(UU.idx === KU.idx) - Number(jU.idx === KU.idx)));
          qU.current = Sq(TU, (UU => {
            if (jU.current !== KU || !eU.current.itemsMoveable) return !1;
            for (const eU of UU) jU.current && OU(eU.idx, eU.amount);
            return pU(), jU.current === KU
          }), lU)
        },
        zU = UU => {
          OU.current = UU;
          const jU = UU => {
              var jU;
              const nU = OU.current;
              if (!nU || UU.pointerId !== nU.pointerId || (0, Ww.q)(UU)) return;
              if (0 === (UU.buttons & (0 === nU.button ? 1 : 2))) return void aU();
              const {
                draggedInfoRef: FU,
                specialItemRef: pU
              } = eU.current, KU = FU.current, wU = null === (jU = document.elementFromPoint(UU.clientX, UU.clientY)) || void 0 === jU ? void 0 : jU.closest("[data-inven-idx]"), qU = wU ? parseInt(wU.getAttribute("data-inven-idx")) : NaN;
              KU && !Number.isNaN(qU) && function(UU, jU, eU, nU, FU) {
                return !eU.includes(nU) && eU.length < jU.amount && null !== oq(UU, jU, nU, FU)
              }(Bq(), KU, nU.slots, qU, pU.current) && (nU.slots.push(qU), (UU => {
                Gq(TU.current);
                const jU = eU.current.draggedInfoRef.current,
                  nU = jU && UU.slots.length >= 2 ? uU(UU, jU) : [];
                for (const eU of nU) Iq(eU.idx).forEach((UU => {
                  UU.setAttribute(Eq, String(eU.amount))
                }));
                TU.current = nU.map((UU => UU.idx))
              })(nU))
            },
            nU = UU => {
              const jU = OU.current;
              UU.pointerId === (null === jU || void 0 === jU ? void 0 : jU.pointerId) && (jU.touch && "pointercancel" === UU.type ? AU() : aU())
            },
            FU = () => {
              var UU;
              if (null !== (UU = OU.current) && void 0 !== UU && UU.touch) return wU.current = OU.current.pointerId, void AU();
              aU()
            },
            KU = UU => {
              UU.preventDefault()
            };
          document.addEventListener("pointermove", jU, !0), document.addEventListener("pointerup", nU, !0), document.addEventListener("pointercancel", nU, !0), document.addEventListener("dragstart", KU, !0), window.addEventListener("blur", FU), pU.current = {
            remove: () => {
              document.removeEventListener("pointermove", jU, !0), document.removeEventListener("pointerup", nU, !0), document.removeEventListener("pointercancel", nU, !0), document.removeEventListener("dragstart", KU, !0), window.removeEventListener("blur", FU)
            }
          }
        },
        fU = UU => {
          var jU, nU;
          const {
            draggedInfoRef: FU,
            specialItemRef: OU,
            rerender: pU
          } = eU.current, KU = FU.current;
          if (!KU || KU.idx !== UU) return !1;
          const TU = Xq(Bq(), KU, OU.current);
          if (!TU) return !1;
          let wU = 0;
          const uU = (null !== (jU = null === (nU = (0, vU.k)(Bq(), UU)) || void 0 === nU ? void 0 : nU.amount) && void 0 !== jU ? jU : 0) - TU.heldBase;
          return qU.current = Sq(TU.moves, (jU => {
            if (FU.current !== KU || !eU.current.itemsMoveable) return !1;
            const nU = wU;
            for (const eU of jU) OU = UU, qU = eU.from, AU = eU.amount, JU.gameBridge.send("moveInventoryItem", {
              from: qU,
              to: OU,
              amount: AU
            }) && (wU += eU.amount);
            var OU, qU, AU, lU, WU;
            wU > nU && (KU.amount = (null !== (lU = null === (WU = (0, vU.k)(Bq(), UU)) || void 0 === WU ? void 0 : WU.amount) && void 0 !== lU ? lU : TU.heldBase + wU) - uU, Zq.add(KU), pU());
            return wU > nU
          }), lU), wU > 0
        },
        tU = (UU, jU) => !!fU(jU) && (wU.current = UU.pointerId, !0),
        HU = (UU, jU) => {
          var FU;
          const {
            draggedInfoRef: pU,
            specialItemRef: TU,
            click: uU
          } = eU.current, AU = function(UU) {
            return (0, vU.n)(UU) && void 0 !== UU.pointerId && !(0, vU.u)(UU)
          }(UU);
          if (wU.current = null, qU.current && (Yq(UU) || AU)) return void(AU && (wU.current = UU.pointerId));
          if (!Yq(UU) && !AU || jU < 0 || OU.current) return nU.current = null, KU.current.forget(), void uU(UU, jU);
          const lU = nU.current;
          nU.current = null;
          const JU = AU && 0 === UU.button ? {
              pointerId: UU.pointerId,
              idx: jU,
              x: UU.clientX,
              y: UU.clientY,
              timeStamp: UU.timeStamp
            } : null,
            WU = null !== JU && KU.current.take(JU);
          if (JU || KU.current.forget(), !AU && 0 === UU.button && (null === lU || void 0 === lU ? void 0 : lU.idx) === jU && UU.timeStamp - lU.timeStamp <= 500 && fU(jU)) return;
          const aU = pU.current;
          if (WU && (null === aU || void 0 === aU ? void 0 : aU.idx) === jU && tU(UU, jU)) return;
          if (aU && (AU ? 0 === UU.button : 0 === UU.button || 2 === UU.button) && null !== oq(Bq(), aU, jU, TU.current)) return void zU({
            pointerId: UU.pointerId,
            button: UU.button,
            mode: 0 === UU.button ? "even" : "one",
            slots: [jU],
            press: UU,
            touch: AU
          });
          uU(UU, jU);
          const HU = !aU && (null === (FU = pU.current) || void 0 === FU ? void 0 : FU.idx) === jU;
          if (!AU && HU && 0 === UU.button && (nU.current = {
              idx: jU,
              timeStamp: UU.timeStamp
            }), JU && HU) {
            if (WU && tU(UU, jU)) return;
            KU.current.Bu(JU)
          }
        },
        DU = (0, FU.useRef)(HU);
      DU.current = HU;
      const RU = (0, FU.useCallback)(((UU, jU) => {
        DU.current(UU, jU)
      }), []);
      (0, FU.useEffect)((() => {
        if (!jU) return;
        const UU = KU.current,
          eU = jU => {
            var eU;
            const nU = null === (eU = document.elementFromPoint(jU.clientX, jU.clientY)) || void 0 === eU ? void 0 : eU.closest("[data-inven-idx]");
            UU.lift(jU.pointerId, jU.clientX, jU.clientY, nU ? parseInt(nU.getAttribute("data-inven-idx")) : NaN)
          },
          nU = () => {
            UU.forget()
          };
        return document.addEventListener("pointerup", eU, !0), document.addEventListener("pointercancel", nU, !0), () => {
          document.removeEventListener("pointerup", eU, !0), document.removeEventListener("pointercancel", nU, !0)
        }
      }), [jU]), (0, FU.useEffect)((() => (jU || (AU(), WU(), nU.current = null, KU.current.forget()), () => {
        AU(), WU()
      })), [jU, AU, WU]);
      const LU = (0, FU.useCallback)((() => null !== OU.current || null !== qU.current), []),
        SU = (0, FU.useCallback)((UU => wU.current === UU), []);
      return {
        slotPress: RU,
        spreadPending: LU,
        consumeSpreadRelease: (0, FU.useCallback)((UU => {
          const jU = wU.current === UU;
          return jU && (wU.current = null), jU
        }), []),
        touchPressConsumed: SU
      }
    }

    function Vq() {
      return JU.gameBridge.latest("inventory")
    }

    function yq(UU, jU, eU) {
      return JU.gameBridge.send("removeInventoryItem", {
        slot: UU,
        amount: jU,
        drop: eU
      })
    }

    function iq(UU) {
      return (0, vU.j)(UU, JU.gameBridge.latest("itemInfo"), JU.gameBridge.latest("stationItems").enchantable)
    }

    function gq(UU) {
      let {
        show: jU,
        close: eU,
        canCraft: nU,
        variation: OU,
        inventoryItemsMoveable: pU,
        setCraftFlyAnims: KU
      } = UU;
      (0, MU.j)("itemInfo");
      const [TU, wU] = (0, FU.useState)(null), [qU, uU] = (0, FU.useState)(null), [AU, lU] = (0, FU.useState)(!1), WU = (0, FU.useRef)(null), aU = (0, FU.useRef)(null), zU = (0, FU.useRef)(null), fU = (0, FU.useRef)(null), [tU, HU] = (0, FU.useReducer)((UU => UU + 1), 0), DU = (0, FU.useCallback)((() => {
        jU && HU()
      }), [jU, HU]), RU = (0, FU.useCallback)((() => {
        aU.current = null, yU.current = null, DU()
      }), [DU]), LU = (0, FU.useCallback)(((UU, jU) => {
        KU((eU => eU.map((eU => "ingredient" === eU.kind ? eU : eU.bw === UU ? {
          ...eU,
          bw: jU,
          to: (0, vU.f)(jU)
        } : eU.bw === jU ? {
          ...eU,
          bw: UU,
          to: (0, vU.f)(UU)
        } : eU))))
      }), [KU]), SU = (0, FU.useCallback)(((UU, jU) => {
        const eU = QU.current;
        if (eU.x = UU, eU.y = jU, WU.current) !CU.current.isTouch || CU.current.itemBeingDragged && !yU.current ? (WU.current.style.transform = tq(WU.current, eU.x, eU.y), lU(CU.current.isTouch && !yU.current)) : (WU.current.style.transform = Hq(WU.current), lU(!0));
        else if (fU.current) {
          const eU = fU.current;
          let nU = UU + 10,
            FU = jU + 10;
          const OU = eU.offsetWidth,
            pU = eU.offsetHeight;
          nU + OU > window.innerWidth && (nU = UU - OU - 10), FU + pU > window.innerHeight && (FU = jU - pU - 10), nU < 0 && (nU = 0), FU < 0 && (FU = 0), fU.current.style.transform = `translate(${nU}px, ${FU}px)`
        }
      }), []), cU = (0, FU.useCallback)((UU => (jU, eU, nU) => {
        if (wU(jU && void 0 !== UU ? UU : null), jU) {
          if (void 0 === UU && !eU) return void
          function(UU, jU) {
            const eU = new Date;
            console.error(`${eU.getUTCHours()}:${eU.getUTCMinutes()}:${eU.getUTCSeconds()}`, UU, jU, null === jU || void 0 === jU ? void 0 : jU.stack), Aq.includes(null === jU || void 0 === jU ? void 0 : jU.message) && (console.error("Unrecoverable error occurred. Leaving game."), (0, wq.d)().client.leaveGameUnwanted({
              reason: `Unrecoverable error occurred.\nThis is a bug.\n\nError:\n${jU.message}\n\nPlease refresh the page.`,
              requiresRefresh: !0,
              canReconnect: !1,
              automaticallyReconnect: !1
            })), (0, uq.logError)("warning", `${UU}\n ${jU} "\n" ${null===jU||void 0===jU?void 0:jU.stack}`);
            const nU = UU + jU + (null === jU || void 0 === jU ? void 0 : jU.stack);
            nU in lq || ((0, uq.logError)("error", `${UU}\n ${jU} "\n" ${null===jU||void 0===jU?void 0:jU.stack}`), lq[nU] = !0)
          }("Error in invenComp", new Error("isHovering true but no idx or text"));
          if (void 0 !== UU) {
            var FU;
            const jU = Vq();
            let eU;
            if (eU = UU === xU ? zU.current ? (0, vU.k)(jU, zU.current.idx) : null : (0, vU.k)(jU, UU), !eU) return void uU(null);
            if ((null === (FU = zU.current) || void 0 === FU ? void 0 : FU.idx) === UU) {
              if (0 === (0, vU.d)(eU) - zU.current.amount) return void uU(null)
            }
            uU(iq(eU))
          } else uU({
            name: eU.name,
            desc: eU.desc,
            fontStyle: "normal"
          })
        } else uU(null);
        nU && setTimeout((() => {
          SU(nU.pageX, nU.pageY)
        }), 0)
      }), [SU]), NU = Rq(cU), XU = (0, FU.useCallback)(((UU, jU) => {
        const eU = JU.gameBridge.send("moveInventoryItem", {
          from: aU.current.idx,
          to: UU,
          amount: jU
        });
        return eU ? (aU.current.amount -= jU, aU.current.amount <= 0 && RU()) : console.error("moveInventoryItem failed"), eU
      }), [RU]), oU = (0, FU.useCallback)(((UU, jU) => {
        const eU = zU.current,
          nU = null === eU || void 0 === eU ? void 0 : eU.idx;
        eU && (eU.idx = function(UU, jU, eU) {
          return UU === jU ? eU : UU === eU ? jU : UU
        }(nU, UU, jU));
        const FU = JU.gameBridge.send("swapInventorySlots", {
          a: UU,
          b: jU
        });
        return FU ? LU(UU, jU) : eU && (eU.idx = nU), FU
      }), [LU]), EU = (0, FU.useCallback)(((UU, jU, eU, nU) => {
        const FU = JU.gameBridge.send("quickMoveInventoryItem", {
          slot: eU,
          start: UU,
          end: jU,
          amount: nU
        });
        null !== FU && LU(eU, FU)
      }), [LU]), BU = (0, FU.useCallback)(((UU, jU) => {
        var FU;
        ((UU, jU, eU) => {
          const nU = UU - (eU - eq.c.length);
          return !(!jU || nU < 0 || nU >= eq.c.length) && (0, kU.xb)(jU) !== eq.c[nU]
        })(jU, null === (FU = aU.current) || void 0 === FU ? void 0 : FU.name, Vq().player.length) || (Wq({
          e: UU,
          idx: jU,
          readInventory: Vq,
          itemInfo: JU.gameBridge.latest("itemInfo"),
          draggedInfoRef: aU,
          specialItemRef: zU,
          moveAmtIntoSlot: XU,
          swapSlots: oU,
          moveIntoSlots: EU,
          removeItem: yq,
          removeDraggedInfoRef: RU,
          close: eU,
          canCraft: nU,
          variation: OU
        }), DU())
      }), [nU, eU, XU, EU, RU, oU, OU, DU]), ZU = {
        show: jU,
        draggedInfoRef: aU,
        specialItemRef: zU,
        click: BU,
        itemsMoveable: pU,
        moveAmtIntoSlot: XU
      }, {
        slotPress: rU,
        spreadPending: YU,
        consumeSpreadRelease: IU,
        touchPressConsumed: GU
      } = hq({
        ...ZU,
        rerender: DU
      }), hU = (0, FU.useRef)(0), VU = (0, FU.useRef)(null), yU = (0, FU.useRef)(null), iU = (0, FU.useRef)(null), gU = (0, FU.useRef)(new Set), QU = (0, FU.useRef)({
        x: 0,
        y: 0
      }), CU = (0, FU.useRef)({
        isTouch: !1,
        itemBeingDragged: !1
      }), mU = (0, FU.useCallback)((() => (iU.current = null, CU.current.itemBeingDragged = !1, clearTimeout(VU.current), !!yU.current && (yU.current = null, DU(), !0))), [DU]);
      (0, FU.useEffect)((() => {
        mU(), gU.current.clear()
      }), [jU]);
      const sU = UU => void 0 !== UU && (gU.current.has(UU) || null !== iU.current && UU !== iU.current),
        bU = UU => {
          CU.current.isTouch = (0, vU.n)(UU)
        },
        PU = Rq((0, FU.useCallback)((UU => jU => {
          const nU = (0, vU.n)(jU);
          if (nU || SU(jU.pageX, jU.pageY), pU)
            if (sU(jU.pointerId)) void 0 !== jU.pointerId && gU.current.add(jU.pointerId);
            else {
              if (bU(jU), nU) {
                hU.current = jU.timeStamp, CU.current.itemBeingDragged = !0, iU.current = jU.pointerId;
                const eU = (0, vU.k)(Vq(), UU);
                if (eU && eU.amount && eU.amount > 0) {
                  const eU = jU.pageX,
                    nU = jU.pageY,
                    FU = QU.current.x,
                    OU = QU.current.y;
                  clearTimeout(VU.current), VU.current = setTimeout((() => {
                    if (aU.current && aU.current.idx === UU && (Math.abs(eU - QU.current.x) < 20 && Math.abs(nU - QU.current.y) < 20 || FU === QU.current.x && OU === QU.current.y) && CU.current.itemBeingDragged && !YU() && !GU(jU.pointerId)) {
                      const UU = Vq(),
                        eU = UU.creative && !UU.chest && aU.current.idx >= dT.g.numInvenSlots && null !== (0, vU.k)(UU, aU.current.idx).amount ? dT.g.maxItemStackSize : aU.current.amount;
                      yU.current = {
                        initTouchX: jU.pageX,
                        initTouchY: jU.pageY,
                        maxAmount: eU
                      }, aU.current.amount = Math.ceil(aU.current.amount / 2), WU.current.style.transform = Hq(WU.current), lU(!0), DU()
                    }
                  }), 500)
                }
              }
              rU(jU, UU)
            }
          else - 1 === UU && (0, vU.m)(jU) && eU()
        }), [SU, BU, rU, YU, GU, pU, eU, DU])),
        dU = Rq((0, FU.useCallback)((UU => UU => {
          if (sU(UU.pointerId)) return;
          const jU = (0, vU.n)(UU);
          if (bU(UU), mU()) return;
          const eU = jU && IU(UU.pointerId);
          if (jU && !eU && pU && aU.current && UU.timeStamp - hU.current > 150) {
            const jU = document.elementFromPoint(UU.clientX, UU.clientY);
            if (null !== jU) {
              const eU = jU.getAttribute("data-inven-idx");
              null !== eU ? BU(UU, parseInt(eU)) : jU.classList.contains("InventoryBackgroundScreen") && BU(UU, -1)
            }
          }
          SU(UU.pageX, UU.pageY)
        }), [SU, BU, mU, IU, pU]));
      (0, FU.useEffect)((() => {
        let UU;
        const eU = ["pointerup", "pointercancel"],
          nU = UU => {
            gU.current.has(UU.pointerId) ? setTimeout((() => {
              gU.current.delete(UU.pointerId)
            }), 0) : UU.pointerId === iU.current && setTimeout((() => {
              iU.current === UU.pointerId && mU()
            }), 0)
          };
        if (jU) {
          for (const UU of eU) document.addEventListener(UU, nU, !0);
          if (!CU.current.isTouch) {
            const UU = QU.current;
            SU(UU.x, UU.y)
          }
          UU = UU => {
            UU.preventDefault(), sU(UU.pointerId) || (bU(UU), SU(UU.pageX, UU.pageY), yU.current && UU.pointerId === iU.current && (UU => {
              if (!aU.current) return yU.current = null, void DU();
              const {
                initTouchX: jU,
                maxAmount: eU
              } = yU.current, nU = (UU.pageX - jU) * yU.current.maxAmount / 160, FU = Math.ceil(eU / 2) + Math.ceil(nU);
              aU.current.amount = Math.min(eU, Math.max(1, FU)), DU()
            })(UU))
          }, document.addEventListener("pointermove", UU, !0)
        }
        return () => {
          document.removeEventListener("pointermove", UU, !0);
          for (const UU of eU) document.removeEventListener(UU, nU, !0)
        }
      }));
      const Uj = (0, FU.useCallback)((() => {
          const UU = aU.current;
          if (UU) {
            const jU = rq(UU, (0, vU.k)(Vq(), UU.idx), zU.current);
            null === jU ? RU() : UU.amount = jU
          }
        }), [RU]),
        jj = (0, FU.useCallback)((() => {
          const UU = aU.current;
          if (UU) {
            const jU = (0, vU.k)(Vq(), UU.idx);
            Dq(UU, jU) && (UU.attributes = jU.attributes)
          }
        }), []);
      return {
        draggedDomRef: WU,
        draggedInfoRef: aU,
        specialItemRef: zU,
        hoverInfoDomRef: fU,
        longHoldSplitInfoRef: yU,
        currHoveredIdx: TU,
        currHoveredDisplayInfo: qU,
        displayDraggedItemName: AU,
        forceRerenderIfVisible: DU,
        removeDraggedInfoRef: RU,
        checkDraggedItemConsistencyWithInven: Uj,
        refreshDraggedAttributes: jj,
        swapSlots: oU,
        getPointerDownForIdx: PU,
        getPointerUpForIdx: dU,
        getSetHovering: NU,
        setCurrHoveredDisplayInfo: uU,
        moveFollowerTo: SU
      }
    }
    class Qq {
      constructor(UU) {
        this.snapshot = [], this.newSlots = new Set, this.update(UU, !1)
      }
      update(UU, jU) {
        const eU = UU.map((UU => {
          var jU;
          return UU ? {
            name: UU.name,
            amount: null !== (jU = UU.amount) && void 0 !== jU ? jU : 1
          } : null
        }));
        eU.forEach(((UU, eU) => {
          const nU = this.snapshot[eU],
            FU = (null === UU || void 0 === UU ? void 0 : UU.name) !== (null === nU || void 0 === nU ? void 0 : nU.name);
          (!UU || FU || UU.amount < nU.amount) && this.newSlots.delete(eU), jU && UU && (FU || UU.amount > nU.amount) && this.newSlots.add(eU)
        })), this.snapshot = eU
      }
      clearMarks() {
        this.newSlots.clear()
      }
      isNew(UU) {
        return this.newSlots.has(UU)
      }
    }
    const Cq = (UU, jU, eU) => ({
        button: jU,
        shiftKey: eU,
        pageX: UU.clientX,
        pageY: UU.clientY,
        clientX: UU.clientX,
        clientY: UU.clientY,
        pointerType: "mouse"
      }),
      mq = UU => {
        const jU = (0, FU.useRef)(UU);
        jU.current = UU, (0, FU.useEffect)((() => {
          if (!UU.show) return;
          const eU = (UU, eU, nU, FU) => {
              const {
                getPointerDownForIdx: OU,
                getPointerUpForIdx: pU
              } = jU.current;
              OU(UU)(Cq(eU, nU, FU)), pU(UU)(Cq(eU, nU, FU))
            },
            nU = {
              primary: (UU, jU) => {
                eU(UU, jU, 0, !1)
              },
              secondary: (UU, jU) => {
                eU(UU, jU, 2, !1)
              },
              quickMove: (UU, jU) => {
                eU(UU, jU, 0, !0)
              },
              dropHeld: (UU, eU) => {
                jU.current.getPointerDownForIdx(-1)(Cq(eU, UU ? 0 : 2, !1))
              },
              dropSlot: (UU, eU) => {
                jU.current.dropFromIdx(UU, eU)
              },
              swapWithHotbar: (UU, eU) => {
                jU.current.swapWithHotbar(UU, eU)
              },
              cancel: () => {
                jU.current.removeDraggedInfoRef()
              },
              isHolding: () => !!jU.current.draggedInfoRef.current,
              hasItemAt: UU => {
                const {
                  draggedInfoRef: eU,
                  specialItemRef: nU
                } = jU.current;
                if (UU === xU) return !!nU.current;
                const FU = (0, vU.k)(JU.gameBridge.latest("inventory"), UU);
                return !!FU && ((UU, jU, eU) => Uj(jU, eU.map((jU => dU(jU, UU)))))(UU, (0, vU.d)(FU), [eU.current, nU.current]).shown
              },
              hover: (UU, eU) => {
                const {
                  moveFollowerTo: nU,
                  getSetHovering: FU
                } = jU.current;
                nU(eU.clientX, eU.clientY), FU(null !== UU && void 0 !== UU ? UU : void 0)(null !== UU, void 0, {
                  pageX: eU.clientX,
                  pageY: eU.clientY
                })
              },
              moveTo: UU => {
                jU.current.moveFollowerTo(UU.clientX, UU.clientY)
              },
              close: () => {
                jU.current.close()
              }
            };
          return (0, QT.k)(nU)
        }), [UU.show])
      };

    function kq(UU, jU) {
      return !!UU.chest && !!(0, vU.k)(UU, jU) && Nq(UU, jU)
    }

    function sq(UU, jU, eU) {
      const nU = UU.chest,
        FU = (0, vU.k)(UU, jU);
      if (!nU || !FU || !kq(UU, jU)) return null;
      if (eU) {
        const [eU, nU] = (0, vU.s)(UU, jU);
        return {
          kind: "push",
          slot: jU,
          start: eU,
          end: nU,
          amount: null === FU.amount ? null : 1
        }
      }
      if (null === FU.amount || FU.amount >= dT.g.maxItemStackSize || (0, Mw.b)(nU.type)) return null;
      const OU = UU.player.length,
        pU = jU < OU ? (KU = OU, (xw(TU = nU.numSlots) ? vw(TU) : Array.from({
          length: TU
        }, ((UU, jU) => jU))).reverse().map((UU => KU + UU))) : function(UU) {
          const jU = UU - eq.c.length,
            eU = [];
          for (let nU = 9; nU >= 0; nU--) eU.push(nU);
          for (let nU = 10; nU < jU; nU++) eU.push(nU);
          return eU
        }(OU);
      var KU, TU;
      const wU = pU.find((jU => {
        const eU = (0, vU.k)(UU, jU);
        return null !== eU && null !== eU.amount && eU.amount > 0 && (0, Jq.d)(eU, FU)
      }));
      return void 0 === wU ? null : {
        kind: "pull",
        from: wU,
        to: jU
      }
    }
    class bq {
      constructor() {
        this.lastSmoothStepTimeStamp = -1 / 0, this.notchLines = 1 / 0
      }
      take(UU, jU, eU, nU) {
        if (0 === UU) return 0;
        const FU = UU > 0 ? 1 : -1;
        let OU = null;
        const pU = Math.abs(UU) >= 1;
        return 1 === jU && pU ? (this.notchLines = Math.min(this.notchLines, Math.abs(UU)), OU = Math.abs(UU) / this.notchLines) : 0 !== jU && 1 !== jU && pU ? OU = Math.abs(UU) : 0 === jU && eU && eU % 120 === 0 && eU !== -3 * UU && (OU = Math.abs(eU) / 120), null !== OU ? FU * Math.min(10, Math.max(1, Math.round(OU))) : nU - this.lastSmoothStepTimeStamp < 100 ? 0 : (this.lastSmoothStepTimeStamp = nU, FU)
      }
      reset() {
        this.lastSmoothStepTimeStamp = -1 / 0
      }
    }

    function Mq(UU) {
      return "push" === UU.kind ? null !== JU.gameBridge.send("quickMoveInventoryItem", {
        slot: UU.slot,
        start: UU.start,
        end: UU.end,
        amount: UU.amount
      }) : JU.gameBridge.send("moveInventoryItem", {
        from: UU.from,
        to: UU.to,
        amount: 1
      })
    }

    function xq(UU) {
      let {
        show: jU,
        itemsMoveable: eU,
        draggedInfoRef: nU,
        specialItemRef: OU
      } = UU;
      const pU = (0, FU.useRef)(null);
      (0, FU.useEffect)((() => {
        if (!jU || !eU) return;
        pU.current ??= new bq;
        const UU = pU.current,
          FU = jU => {
            if (jU.shiftKey || jU.ctrlKey || jU.altKey || jU.metaKey || (0, Ww.q)(jU)) return;
            const eU = function(UU) {
              const jU = UU instanceof Element ? UU.closest("[data-inven-idx]") : null;
              return jU ? Number(jU.getAttribute("data-inven-idx")) : null
            }(jU.target);
            if (null === eU || !kq(JU.gameBridge.latest("inventory"), eU) || nU.current || OU.current) return void UU.reset();
            const FU = jU.deltaMode;
            if (0 === jU.deltaY) return;
            jU.preventDefault();
            const pU = jU.wheelDeltaY,
              KU = UU.take(jU.deltaY, FU, pU, jU.timeStamp);
            for (let UU = 0; UU < Math.abs(KU); UU++) {
              const UU = sq(JU.gameBridge.latest("inventory"), eU, KU > 0);
              if (!UU || !Mq(UU)) break
            }
          };
        return window.addEventListener("wheel", FU, {
          capture: !0,
          passive: !1
        }), () => {
          window.removeEventListener("wheel", FU, {
            capture: !0
          })
        }
      }), [jU, eU, nU, OU])
    }

    function vq(UU) {
      const [jU, eU] = (0, FU.useState)(UU);
      return UU && !jU && eU(!0), (0, FU.useEffect)((() => {
        if (jU) return;
        let UU = !0;
        const nU = () => {
            UU && (UU = !1, eU(!0))
          },
          FU = "function" === typeof window.requestIdleCallback,
          OU = FU ? window.requestIdleCallback(nU, {
            timeout: 2e3
          }) : void 0,
          pU = setTimeout(nU, FU ? 2e3 : 1e3);
        return () => {
          UU = !1, clearTimeout(pU), void 0 !== OU && window.cancelIdleCallback(OU)
        }
      }), [jU]), jU
    }
    var Pq = eU(4660),
      dq = eU(39472),
      Uu = eU(41626),
      ju = eU(6614),
      eu = eU(39456);
    new URLSearchParams(window.location.search);
    const nu = {
      wear: {},
      armour: null,
      fps: null,
      costAware: !0
    };
    var Fu = eU(42573);
    var Ou = eU(1686),
      pu = eU(41801);
    let Ku = 0;

    function Tu(UU, jU) {
      (0, FU.useEffect)((() => UU ? function(UU) {
        const jU = performance.now(),
          eU = (0, Uu.g)();
        let nU = !1;
        const FU = () => {
            var FU;
            if (nU) return;
            nU = !0, document.removeEventListener("visibilitychange", OU);
            const pU = eU(),
              KU = performance.now() - jU;
            if (KU < 1e3 || Ku >= 10) return;
            Ku++;
            const TU = KU / 1e3;
            (0, Ou.logClientMeasurement)("inventory_character_draws", {
              seconds: Math.round(10 * TU) / 10,
              draws: pU.draws,
              draws_per_s: Math.round(pU.draws / TU * 10) / 10,
              draw_ms: 0 === pU.draws ? 0 : Math.round(pU.costMs / pU.draws * 100) / 100,
              draw_max_ms: Math.round(100 * pU.maxMs) / 100,
              main_ms_per_s: Math.round(pU.costMs / TU * 10) / 10
            }, {
              mode: UU,
              backend: null !== (FU = (0, pu.N)()) && void 0 !== FU ? FU : "none",
              cost: "pass"
            })
          },
          OU = () => {
            "hidden" === document.visibilityState && FU()
          };
        return document.addEventListener("visibilitychange", OU), FU
      }(jU) : void 0), [UU, jU])
    }
    var wu = eU(4957);
    const qu = `.LeftCentre *, .Joystick, .TouchKey, .EffectInfo, .EffectInfosWrapper > :not(.EffectInfo), .ChatIconWrapper, .QuickChat, ${zj.c}`,
      uu = ".EffectInfosWrapper, .ChatIcons",
      Au = {
        height: 0,
        top: 0
      };

    function lu(UU) {
      let {
        show: jU
      } = UU;
      const eU = (0, FU.useRef)(null),
        {
          isTouchScreen: nU
        } = (0, HU.p)(["isTouchScreen"]),
        {
          height: OU,
          top: KU
        } = function(UU, jU, eU) {
          const [nU, OU] = (0, FU.useState)(Au), pU = (0, FU.useCallback)((UU => {
            (0, UK.flushSync)((() => {
              OU((jU => jU.height === UU.height && jU.top === UU.top ? jU : UU))
            }))
          }), []);
          return (0, FU.useLayoutEffect)((() => {
            var nU;
            const FU = null === (nU = UU.current) || void 0 === nU ? void 0 : nU.parentElement,
              OU = null === FU || void 0 === FU ? void 0 : FU.querySelector(".InvenBody"),
              KU = null === FU || void 0 === FU ? void 0 : FU.closest(".EntireInventoryWrapper");
            if (!FU || !(OU instanceof HTMLElement) || !(KU instanceof HTMLElement)) return;
            const TU = () => {
                if ("column" === getComputedStyle(OU).flexDirection) return void pU(Au);
                const UU = FU.getBoundingClientRect().left,
                  jU = OU.getBoundingClientRect(),
                  nU = KU.getBoundingClientRect().left + (parseFloat(getComputedStyle(KU).paddingLeft) || 0),
                  TU = eU ? function() {
                    const UU = document.querySelector(".InGameHeaderAndChat");
                    if (!(UU instanceof HTMLElement) || null === UU.querySelector(".Chat")) return null;
                    const jU = UU.getBoundingClientRect();
                    if (0 === jU.width) return null;
                    const eU = parseFloat(getComputedStyle(UU).maxHeight),
                      nU = parseFloat(getComputedStyle(document.documentElement).fontSize) || 16,
                      FU = Number.isFinite(eU) ? eU : Math.min(22 * nU, .4 * window.innerHeight);
                    return {
                      floor: jU.top + FU,
                      right: jU.right
                    }
                  }() : null,
                  wU = FU.getBoundingClientRect().top,
                  qU = eU => {
                    const nU = UU - eu.j - eU * ju.e,
                      FU = null !== TU && TU.right > nU ? TU.floor : -1 / 0,
                      OU = Math.ceil(Math.max(jU.top + (jU.height - eU * (1 - eu.f)) / 2, FU) - wU);
                    return {
                      top: OU,
                      height: Math.min(eU, Math.floor((jU.bottom - wU - OU) / (1 - eu.f)))
                    }
                  },
                  uU = (0, eu.t)(UU - nU, jU.height);
                if (0 === uU) return void pU(Au);
                const AU = jU.top + (jU.height - uU * (1 - eu.f)) / 2,
                  lU = null !== TU && TU.floor > AU ? jU.bottom : AU + uU * (1 - eu.f);
                let JU = nU;
                for (const eU of document.querySelectorAll(qu)) {
                  const jU = eU.getBoundingClientRect();
                  jU.width > 0 && jU.height > 0 && jU.left < UU && jU.top < lU && jU.bottom > AU && "visible" === getComputedStyle(eU).visibility && (JU = Math.max(JU, jU.right))
                }
                const WU = (0, eu.t)(UU - JU, jU.height);
                let aU = qU(WU);
                if (null !== TU) {
                  const jU = qU(Math.min(WU, Math.floor((UU - eu.j - TU.right) / ju.e)));
                  aU = jU.height >= aU.height ? jU : aU
                }
                pU(aU.height < eu.l ? Au : aU)
              },
              wU = new ResizeObserver(TU);
            wU.observe(FU), wU.observe(OU), wU.observe(KU);
            for (const UU of document.querySelectorAll(uu)) wU.observe(UU);
            const qU = document.querySelector(".TopLeftElements");
            jU && eU && null !== qU && wU.observe(qU);
            const uU = new MutationObserver(TU),
              AU = document.querySelector(".InGameUi");
            return null !== AU && uU.observe(AU, {
              attributes: !0,
              attributeFilter: ["class"]
            }), () => {
              wU.disconnect(), uU.disconnect()
            }
          }), [UU, jU, eU, pU]), nU
        }(eU, jU, !nU),
        TU = OU > 0,
        wU = jU && TU,
        [uU, AU] = (0, FU.useState)((() => (0, eu.o)(Ju(JU.gameBridge.latest("inventory").player)))),
        {
          rig: lU,
          warmed: WU,
          wornNow: zU
        } = function(UU, jU, eU, nU) {
          var OU;
          const pU = (0, FU.useRef)(null),
            [KU, TU] = (0, FU.useState)(!1),
            [wU, qU] = (0, FU.useState)(!1),
            uU = (0, aU.k)(),
            {
              userContext: AU
            } = (0, fU.b)(),
            lU = (0, MU.h)("players", (UU => {
              var jU, eU;
              const nU = null === UU.localId ? null : null !== (jU = null === (eU = UU.byId[UU.localId]) || void 0 === eU ? void 0 : eU.cosmetics) && void 0 !== jU ? jU : null;
              return null === nU ? null : JSON.stringify(nU)
            })),
            WU = (0, FU.useMemo)((() => ({
              ...null === lU ? AU.getPlayerCosmetics() : JSON.parse(lU),
              ...nu.wear
            })), [lU, AU]),
            zU = (0, FU.useRef)(WU),
            tU = (0, FU.useRef)(new Map),
            HU = (0, FU.useCallback)((() => {
              const UU = pU.current;
              if (null !== UU)
                for (const eU of GT.o) {
                  var jU;
                  const nU = null !== (jU = zU.current[eU]) && void 0 !== jU ? jU : (0, Pq.d)(eU);
                  tU.current.get(eU) !== nU && (tU.current.set(eU, nU), UU.setCosmetic(eU, nU))
                }
            }), []);
          (0, FU.useEffect)((() => {
            if (!wU && eU) {
              if (!jU) return uU.whenShown((() => function(UU) {
                let jU, eU = arguments.length > 1 && void 0 !== arguments[1] ? arguments[1] : Fu.b,
                  nU = 0,
                  FU = 0;
                const OU = () => {
                  const pU = eU();
                  null !== pU ? (FU ||= performance.now() + 9e4, nU = pU ? nU + 1 : 0, nU >= 4 || performance.now() >= FU ? UU() : jU = setTimeout(OU, 500)) : 0 === FU && UU()
                };
                return jU = setTimeout(OU, 6e3), () => {
                  clearTimeout(jU)
                }
              }((() => {
                qU(!0)
              }))));
              qU(!0)
            }
          }), [wU, eU, jU, uU]), (0, FU.useEffect)((() => {
            const jU = UU.current;
            if (!wU || null === jU) return;
            const eU = dq.g.openCharacter(jU, "player");
            pU.current = eU, eU.setStill(!0), tU.current.clear(), HU(), eU.setArmour(Ju(JU.gameBridge.latest("inventory").player));
            const nU = (0, Uu.p)();
            let FU = !1;
            const OU = eU.ready.then((() => {
              if (!FU) return Promise.all(GT.o.map((UU => eU.untilDrawn(UU))))
            }));
            let KU;
            const qU = new Promise((UU => {
              KU = setTimeout(UU, 1e4)
            }));
            return Promise.race([OU, qU]).catch((UU => {
              console.warn("[inventory-character] the character couldn't draw", UU)
            })).finally((() => {
              nU(), FU || TU(!0)
            })), () => {
              FU = !0, clearTimeout(KU), nU(), pU.current = null, eU.close()
            }
          }), [wU, UU, HU]), (0, FU.useEffect)((() => {
            zU.current = WU;
            const UU = pU.current;
            if (null === UU) return;
            if (HU(), !jU) return void UU.setParked(KU);
            let eU = requestAnimationFrame((() => {
              eU = requestAnimationFrame((() => {
                UU.setParked(!1)
              }))
            }));
            return () => {
              cancelAnimationFrame(eU)
            }
          }), [jU, KU, WU, HU]);
          const DU = null !== (OU = nu.fps) && void 0 !== OU ? OU : eu.e,
            RU = "still" === DU ? null : DU,
            LU = (0, eu.w)(nU, (0, eu.A)(WU), null === RU),
            SU = "still" !== LU;
          return (0, FU.useEffect)((() => {
            const UU = pU.current;
            if (!wU || null === UU || !SU || null === RU) return;
            UU.setStill(!1);
            const eU = jU && RU > 0 ? (0, Uu.p)(RU, {
              costAware: nu.costAware
            }) : void 0;
            return () => {
              null === eU || void 0 === eU || eU(), UU.setStill(!0)
            }
          }), [wU, jU, SU, RU]), Tu(wU && jU, LU), (0, FU.useEffect)((() => {
            const jU = UU.current;
            if (!wU || null === jU) return;
            const eU = new ResizeObserver((UU => {
              let [jU] = UU;
              const {
                width: eU,
                height: nU
              } = jU.contentRect;
              var FU;
              eU > 0 && nU > 0 && (null === (FU = pU.current) || void 0 === FU || FU.resize(eU, nU))
            }));
            return eU.observe(jU), () => {
              eU.disconnect()
            }
          }), [wU, UU]), {
            rig: pU,
            warmed: KU,
            wornNow: WU
          }
        }(eU, wU, TU, uU),
        tU = wU && !WU;
      (0, MU.b)("inventory", (UU => {
        var jU;
        let {
          player: eU
        } = UU;
        const nU = Ju(eU);
        null === (jU = lU.current) || void 0 === jU || jU.setArmour(nU), AU((0, eu.o)(nU))
      }));
      const DU = Math.round(OU * ju.e);
      return (0, qU.jsx)("div", {
        ref: eU,
        className: pU()("InventoryCharacter", {
          InventoryCharacterHidden: !wU,
          InventoryCharacterLoading: tU
        }),
        style: {
          height: OU,
          width: DU,
          right: `calc(100% + ${eu.j}px)`,
          top: KU
        },
        "aria-hidden": !0,
        children: tU && (0, qU.jsx)(wu.h, {
          outfit: zU
        })
      })
    }

    function Ju(UU) {
      var jU;
      return null !== (jU = function(UU) {
        const jU = nu.armour;
        return null === jU ? null : Uint32Array.from(eq.c, (eU => {
          const nU = UU(`${jU.material} ${eU}`);
          return void 0 === nU ? 0 : nU | jU.tier << 16
        }))
      }(yO.d)) && void 0 !== jU ? jU : (0, eu.p)(UU, yO.d)
    }
    const Wu = new URLSearchParams(window.location.search).has("inventoryCharacter"),
      au = Wu || "beside" === jK.c.inventory_character_v1;
    const zu = (0, FU.memo)((function(UU) {
      var jU;
      let {
        show: eU,
        onOpen: nU,
        onClose: OU,
        variation: KU
      } = UU;
      const wU = (0, FU.useRef)(null),
        uU = (0, FU.useRef)(null),
        AU = function(UU) {
          const [jU, eU] = (0, FU.useState)(!0), [nU, OU] = (0, FU.useState)(!1), pU = (0, FU.useRef)(null), KU = (0, FU.useRef)(null), TU = (0, DU.h)("_shield"), wU = (0, FU.useRef)(null), qU = (0, DU.h)("_health"), uU = (0, FU.useRef)(null);

          function AU(UU) {
            const jU = Date.now() + UU;
            jU < KU.current || (eU(!1), clearTimeout(pU.current), KU.current = jU, pU.current = setTimeout((() => {
              eU(!0)
            }), UU))
          }
          return (0, FU.useEffect)((() => {
            AU(MT);
            const UU = sT.c.subscribe("requestingPlayVideoAd", (() => {
              AU(MT)
            }));
            return () => {
              clearTimeout(pU.current), sT.c.unsubscribe(UU)
            }
          }), []), (0, FU.useEffect)((() => {
            (wU.current > TU || uU.current > qU) && AU(6e4), wU.current = TU, uU.current = qU
          }), [TU, qU]), (0, FU.useEffect)((() => {
            let jU = null;
            return UU ? jU = setTimeout((() => {
              OU(!0)
            }), 250) : OU(!1), () => {
              clearTimeout(jU)
            }
          }), [UU]), jU && nU
        }(eU);
      (0, TU.i)(gT.c, null);
      const lU = (0, gT.i)(),
        WU = lU.some((UU => UU.panel)),
        {
          userContext: zU
        } = (0, fU.b)(),
        tU = (0, MU.h)("inventory", (UU => {
          const jU = UU.chest;
          return null !== jU && (xw(jU.numSlots) || Uq(jU, zU.whamm))
        })),
        RU = vq(eU),
        LU = (0, mT.b)(eU && RU),
        SU = vq(eU);
      (0, FU.useEffect)((() => {
        eU && (Wu || (0, jK.g)("inventory_character_v1"))
      }), [eU]);
      const [cU, NU] = (0, FU.useState)([]), XU = (0, FU.useCallback)((UU => {
        NU((jU => jU.filter((jU => jU.id !== UU))))
      }), []), oU = (0, FU.useRef)(null), EU = (0, FU.useRef)(0), BU = (0, FU.useCallback)((() => {
        oU.current && (EU.current = oU.current.scrollTop), OU()
      }), [OU]), ZU = (0, mU.m)(), rU = (0, DU.h)("inventoryItemsMoveable") && !ZU, YU = (0, DU.h)("canCraft"), {
        clientEscMenuOptions: IU
      } = (0, HU.p)(["clientEscMenuOptions"]), GU = (0, FU.useRef)(null);
      GU.current || (GU.current = new Qq(JU.gameBridge.latest("inventory").player));
      const hU = GU.current,
        {
          draggedDomRef: VU,
          draggedInfoRef: yU,
          specialItemRef: iU,
          hoverInfoDomRef: gU,
          longHoldSplitInfoRef: QU,
          currHoveredIdx: CU,
          currHoveredDisplayInfo: sU,
          displayDraggedItemName: bU,
          forceRerenderIfVisible: PU,
          removeDraggedInfoRef: dU,
          checkDraggedItemConsistencyWithInven: Uj,
          refreshDraggedAttributes: jj,
          swapSlots: ej,
          getPointerDownForIdx: nj,
          getPointerUpForIdx: Fj,
          getSetHovering: Oj,
          setCurrHoveredDisplayInfo: pj,
          moveFollowerTo: Kj
        } = gq({
          show: eU,
          close: BU,
          canCraft: YU,
          variation: KU,
          inventoryItemsMoveable: rU,
          setCraftFlyAnims: NU
        });
      (0, FU.useEffect)((() => {
        const UU = !eU && null !== JU.gameBridge.latest("inventory").chest;
        if (UU && JU.gameBridge.send("closeChest", null), eU || (hU.clearMarks(), Oj(null)(!1)), UU) {
          kT.soundManager.play("chestClose", 1).rate(.8 + .4 * Math.random())
        }
      }), [eU]), (0, MU.b)("chestToggled", (UU => {
        if (UU ? nU() : eU && BU(), UU) {
          kT.soundManager.play("chestOpen", 1).rate(.8 + .4 * Math.random())
        }
      }));
      const wj = (0, aU.k)(),
        uj = (0, FU.useRef)(!1);
      (0, MU.b)("inventory", (UU => {
        let {
          player: jU
        } = UU;
        const nU = (0, mU.e)();
        var FU, OU, pU;
        (nU && !uj.current && hU.clearMarks(), hU.update(jU, !eU && wj.shown && !nU && !uj.current), uj.current = nU, iU.current) && (iU.current = (OU = iU.current, pU = null !== (FU = jU[iU.current.idx]) && void 0 !== FU ? FU : null, Dq(OU, pU) ? (OU.attributes = pU.attributes, null !== pU.amount && OU.amount > pU.amount && (OU.amount = pU.amount), OU) : null));
        jj(), null !== CU && Oj(CU)(!0), PU()
      })), (0, FU.useEffect)((() => (JU.gameBridge.send("setInventoryOpen", eU), () => {
        JU.gameBridge.send("setInventoryOpen", !1)
      })), [eU]);
      const Aj = (UU, jU) => {
        if (ZU) return;
        if (UU === xU) return void(UU => {
          const jU = iU.current;
          if (!jU || null === (0, vU.k)(JU.gameBridge.latest("inventory"), jU.idx)) return;
          const eU = UU ? Math.max(jU.amount, 1) : 1,
            nU = jU.amount - eU;
          if (!JU.gameBridge.send("removeInventoryItem", {
              slot: jU.idx,
              amount: eU,
              drop: !0
            })) return;
          const FU = iU.current;
          FU && (FU.amount = Math.min(FU.amount, nU), FU.amount <= 0 && (iU.current = null)), PU()
        })(jU);
        const eU = null === UU ? null : (0, vU.k)(JU.gameBridge.latest("inventory"), UU);
        if (null !== eU) {
          var nU, FU, OU;
          const pU = jU && null !== (nU = eU.amount) && void 0 !== nU ? nU : 1;
          JU.gameBridge.send("removeInventoryItem", {
            slot: UU,
            amount: pU,
            drop: !0
          }), UU === (null === (FU = yU.current) || void 0 === FU ? void 0 : FU.idx) && (yU.current.amount -= pU, yU.current.amount <= 0 && dU(), PU()), UU === (null === (OU = iU.current) || void 0 === OU ? void 0 : OU.idx) && (iU.current = null, PU())
        }
      };
      (0, MU.b)("inventoryDropRequested", (UU => {
        eU && CU !== xU && Aj(CU, UU)
      }));
      const lj = (UU, jU) => {
        if (!rU) return;
        let eU = jU;
        if (jU === xU) {
          if (!iU.current) return;
          eU = iU.current.idx
        }
        const nU = ej(UU, eU);
        if (nU && yU.current && (yU.current.idx === eU ? yU.current.idx = UU : yU.current.idx === UU && (yU.current.idx = eU)), nU && jU === xU) {
          const UU = (0, vU.k)(JU.gameBridge.latest("inventory"), eU);
          iU.current = UU ? {
            idx: eU,
            name: UU.name,
            attributes: UU.attributes,
            amount: (0, vU.d)(UU)
          } : null
        }
        PU()
      };
      (0, MU.b)("numberKeyPressed", (UU => {
        null !== CU && eU && lj(UU - 1, CU)
      })), (0, FU.useEffect)((() => {
        eU || (iU.current = null, dU(), pj(null))
      }), [eU, dU, pj, iU]), (0, FU.useEffect)((() => {
        ZU && (iU.current = null, dU())
      }), [ZU, dU, iU]);
      const Jj = iU.current;
      (0, FU.useEffect)((() => {
        CU === xU && Oj(xU)(!0)
      }), [Jj, CU, Oj]);
      const Wj = () => {
        Uj(), jj(), PU()
      };
      (0, MU.b)("chestRefreshed", Wj), (0, MU.b)("inventorySynced", Wj);
      const [aj, zj] = (0, FU.useState)(new Map), fj = null !== (jU = aj.get(KU)) && void 0 !== jU ? jU : null, tj = (UU, jU) => {
        zj((eU => {
          const nU = eU.get(UU);
          return nU && nU.name === jU.name && nU.bp === jU.bp ? eU : new Map(eU).set(UU, jU)
        }))
      };
      (0, TU.f)("craftingRecipesEdited", (() => {
        PU()
      })), (0, TU.f)(Hw.e, (UU => {
        let {
          variation: jU,
          itemName: eU
        } = UU;
        tj(jU, {
          name: eU,
          bp: 0
        })
      }));
      const [Hj, Dj] = (0, FU.useState)(null), [Rj, Lj] = (0, FU.useState)(null);
      (0, MU.b)("enchantingTableOpened", (UU => {
        let {
          position: jU,
          blockName: eU
        } = UU;
        Dj(jU), Lj(eU)
      }));
      const [Sj, cj] = (0, FU.useState)(""), [Nj, Xj] = (0, FU.useState)(null);
      (0, FU.useEffect)((() => {
        eU && oU.current && (oU.current.scrollTop = EU.current)
      }), [eU]);
      return xq({
        show: eU,
        itemsMoveable: rU,
        draggedInfoRef: yU,
        specialItemRef: iU
      }), mq({
        show: eU,
        close: BU,
        draggedInfoRef: yU,
        specialItemRef: iU,
        getPointerDownForIdx: nj,
        getPointerUpForIdx: Fj,
        getSetHovering: Oj,
        moveFollowerTo: Kj,
        removeDraggedInfoRef: dU,
        dropFromIdx: Aj,
        swapWithHotbar: lj
      }), (0, FU.useEffect)((() => {
        hj({
          draggedInfo: yU.current,
          specialItemInfo: iU.current,
          setHovered: Oj,
          pointerDown: nj,
          pointerUp: Fj,
          variation: YU ? KU : void 0,
          craftFlyAnims: cU
        })
      })), (0, FU.useEffect)((() => Vj), []), (0, qU.jsxs)(XF.e, {
        show: eU,
        style: {
          touchAction: eU ? "none" : void 0
        },
        children: [yU.current && (0, qU.jsx)(xT, {
          draggedInfo: yU.current,
          toAddRef: VU
        }), yU.current && bU && (0, qU.jsx)(vT, {
          className: "DraggedInvenItemName",
          displayInfo: iq(yU.current),
          domRef: null
        }), !yU.current && sU && (0, qU.jsx)(vT, {
          displayInfo: sU,
          domRef: gU
        }), QU.current && yU.current && (0, qU.jsx)(PT, {
          info: QU.current,
          draggedInfo: yU.current
        }), cU.map((UU => (0, qU.jsx)(qj, {
          anim: UU,
          onComplete: XU
        }, UU.id))), (0, qU.jsx)(DF.d, {
          show: eU,
          className: "InventoryBackgroundScreen",
          globallyUniqueKey: "Inventory",
          close: BU,
          togglePointerLock: !1,
          closeOnPressBackground: !1,
          preventContextMenu: !0,
          pointerDown: nj(-1),
          pointerUp: Fj(-1),
          doGameplayStartStopOnShow: !0
        }), RU && (0, qU.jsxs)("div", {
          ref: LU,
          className: "EntireInventoryWrapper",
          children: [(0, qU.jsx)("div", {
            ref: wU,
            className: "InventoryAdOuter",
            children: (0, xF.h)() && (0, qU.jsx)(SF.b, {
              info: {
                adType: "leaderboard",
                adId: 6,
                adAlias: "inventory"
              },
              sizeInfo: {
                parentRef: wU
              },
              verticalAlign: "start",
              showing: eU && AU,
              extraContrastBackgroundBox: "top",
              noFillShowBloxdAdProbability: 0,
              autoRefreshMode: "none"
            })
          }), (0, qU.jsxs)("div", {
            className: "InventoryWrapper",
            children: [(0, qU.jsxs)("div", {
              className: pU()("Inventory", {
                WithGameButtons: lU.length > 0,
                WithPanelButtons: WU,
                WideChestOpen: tU
              }),
              children: [(0, qU.jsx)("div", {
                className: "InventoryFiller"
              }), (0, qU.jsx)(CT, {
                show: eU,
                buttons: lU
              }), (0, qU.jsxs)("div", {
                className: "InvenBody",
                children: [(0, qU.jsx)(jq, {
                  variation: KU,
                  canCraft: YU,
                  show: eU,
                  creativeMounted: SU,
                  specialItemRef: iU,
                  draggedInfo: yU.current,
                  getSetHovering: Oj,
                  getPointerDownForIdx: nj,
                  getPointerUpForIdx: Fj,
                  enchantingTablePosition: Hj,
                  enchantingTableBlockName: Rj,
                  selectedCraftable: fj,
                  dispatchSelectedCraftable: UU => {
                    tj(KU, UU)
                  },
                  creativeScrollDiv: oU,
                  creativeSearchVal: Sj,
                  setCreativeSearchVal: cj,
                  creativeCategory: Nj,
                  setCreativeCategory: Xj,
                  onCraft: function(UU, jU) {
                    let eU = arguments.length > 2 && void 0 !== arguments[2] ? arguments[2] : [];
                    if (Uj(), (UU || eU.length > 0) && NU((jU => {
                        const nU = [...jU],
                          FU = jU.filter((UU => "ingredient" === UU.kind)).length;
                        for (const UU of eU.slice(0, Math.max(0, 24 - FU))) nU.push({
                          id: Tj(),
                          ...UU,
                          to: UU.to
                        });
                        return UU && nU.push({
                          id: Tj(),
                          ...UU,
                          to: (0, vU.f)(UU.bw)
                        }), nU
                      })), null !== jU && rU) {
                      var nU;
                      const UU = JU.gameBridge.latest("inventory");
                      (0, kU.xb)(null === (nU = (0, vU.k)(UU, jU)) || void 0 === nU ? void 0 : nU.name) ? nj(jU)({
                        button: 0,
                        shiftKey: !0
                      }): ej(jU, UU.selectedSlot)
                    }
                  }
                }), (0, qU.jsx)(Tq, {
                  draggedInfo: yU.current,
                  specialItemInfo: iU.current,
                  craftFlyAnims: cU,
                  getSetHovering: Oj,
                  getPointerDownForIdx: nj,
                  getPointerUpForIdx: Fj,
                  variation: KU,
                  canCraft: YU,
                  isNewSlot: UU => IU.showNewItemIndicator && hU.isNew(UU)
                })]
              }), au && (0, qU.jsx)(lu, {
                show: eU && !ZU
              })]
            }), (0, qU.jsx)("div", {
              className: "InventoryAdOuter",
              children: (0, qU.jsx)("div", {
                ref: uU,
                className: "InventoryAd",
                children: (0, qU.jsx)("div", {
                  className: "InventoryAdInner"
                })
              })
            })]
          })]
        })]
      })
    }));
    var fu = eU(1957);
    const tu = (0, FU.memo)((function(UU) {
      let {
        show: jU,
        onOpen: eU,
        onClose: nU
      } = UU;
      const OU = (0, FU.useRef)(0),
        pU = () => (0, fu.k)() && !(0, fu.t)() && OU.current <= 2;
      jU = pU() && jU;
      const KU = () => {
        OU.current++, nU()
      };
      (0, TU.f)("ctrlCrouchWithoutFullscreen", (() => {
        pU() && eU()
      })), (0, TU.f)("displaymodeFullscreenChange", (UU => {
        jU && UU && KU()
      }));
      const wU = "crazygames" === YF.siteUsed;
      return (0, qU.jsx)(DF.d, {
        close: KU,
        escDoesExit: !0,
        show: jU,
        togglePointerLock: !1,
        globallyUniqueKey: "CantCtrlCrouchIfNotFullscreenComp",
        children: (0, qU.jsxs)(LF.c, {
          level: 3,
          surface: "page",
          className: "CantCtrlCrouchIfNotFullscreenComp SmallTextBold",
          children: [(0, qU.jsx)("div", {
            className: "CantCtrlCrouchHeader",
            children: "Go fullscreen to crouch with ctrl"
          }), wU && (0, qU.jsx)("div", {
            className: "CantCtrlCrouchInstructions SmallTextLight",
            children: "Press the crazygames full screen button"
          }), (0, qU.jsx)("div", {
            className: "CantCtrlCrouchSubtext SmallTextLight",
            children: "(Otherwise I can't stop CTRL+W closing the window!)"
          }), (0, qU.jsxs)("div", {
            className: "CantCtrlCrouchButtonsContainer",
            children: [!wU && (0, qU.jsx)(cF.o, {
              className: "CantCtrlCrouchButtonWrapper",
              onClick: () => {
                (0, fu.A)(), KU()
              },
              children: (0, qU.jsx)("div", {
                className: "CantCtrlCrouchButton",
                children: "Go Fullscreen"
              })
            }), (0, qU.jsx)(cF.T, {
              className: "CantCtrlCrouchButtonWrapper",
              onClick: () => {
                KU()
              },
              children: (0, qU.jsx)("div", {
                className: "CantCtrlCrouchButton",
                children: "Nevermind"
              })
            })]
          })]
        })
      })
    }));
    var Hu = eU(5673),
      Du = eU(5693),
      Ru = eU(5487),
      Lu = eU(5618),
      Su = eU(6765),
      cu = eU(6768);

    function Nu(UU, jU) {
      return (0, Lu.m)(!0, UU, jU) ? () => {
        !async function(UU) {
          await Ru.c.refresh();
          const {
            data: jU,
            failed: eU
          } = Ru.c.getState();
          if (null === jU || eU) return;
          const nU = Ru.c.getExclusion(UU);
          if ("blocked" === nU) return;
          const FU = null === nU;
          rn.NotificationProvider.showCustomPopup({
            body: jU => {
              const eU = eU => ({
                text: Su.k[eU].text,
                onClick: () => {
                  jU(), (0, cu.e)(eU, UU, null)
                }
              });
              return (0, qU.jsx)(Mp.n, {
                title: FU ? "socialBar:ignoreOrBlockAfterReport" : "socialBar:blockAfterReport",
                textOpts: {
                  title: {
                    playerName: UU
                  }
                },
                secondary: FU ? eU("ignore") : void 0,
                confirm: eU("block"),
                cancel: {
                  text: "socialBar:notNow",
                  onClick: jU
                },
                tone: "destructive"
              })
            },
            disableExitButton: !0,
            unlockPointerKey: "exclusionAfterReport"
          })
        }(UU)
      } : null
    }
    eU(5690);
    const Xu = (0, FU.memo)((function(UU) {
      let {
        show: jU,
        onOpen: eU,
        onClose: nU
      } = UU;
      const [OU, pU] = (0, FU.useState)(""), [KU, wU] = (0, FU.useState)(""), [uU, AU] = (0, FU.useState)(null), [lU, WU] = (0, FU.useState)(null), aU = (0, MU.j)("hiddenPlayerNames"), zU = {
        kind: "worldCodeLine",
        onSubmit: (UU, jU) => {
          nU(), JU.gameBridge.send("reportWorldCodeChat", {
            chatMsgId: lU,
            policy: UU,
            details: jU
          })
        }
      }, fU = {
        kind: "player",
        shownPlayerName: (0, CK.d)(OU, aU),
        onSubmit: (UU, jU) => {
          nU(), (0, Du.c)({
            playerId: KU,
            playerName: OU,
            chatMsgId: lU,
            policyId: UU,
            details: jU,
            onAccepted: Nu(OU, aU)
          })
        }
      };
      return (0, TU.f)("OpenReportMenu", (UU => {
        let {
          playerEId: jU,
          playerName: nU,
          DK: FU,
          serverChatMsgId: OU
        } = UU;
        wU(jU), pU(nU), AU(FU), WU(OU), eU()
      })), (0, qU.jsx)(DF.d, {
        show: jU,
        close: nU,
        padShowsHud: !0,
        togglePointerLock: !1,
        escDoesExit: !0,
        className: "ReportBackgroundScreen",
        globallyUniqueKey: "MakeReportComponent",
        children: (0, qU.jsx)(LF.c, {
          level: 3,
          size: "large",
          surface: "panel",
          className: "ReportPanel",
          children: jU && (0, qU.jsx)(Hu.e, {
            reported: null === KU ? zU : fU,
            chatMessage: uU,
            inGame: !0,
            onCancel: nU
          })
        })
      })
    }));
    var ou = eU(42015),
      Eu = eU(5682);
    const Bu = {
        playerGone: "report:reportKeyPlayerGone",
        rateLimited: "report:reportKeyRateLimited",
        timedOut: "report:reportKeyTimedOut"
      },
      Zu = (0, FU.memo)((function(UU) {
        var jU, eU;
        let {
          show: nU,
          onOpen: OU,
          onClose: pU
        } = UU;
        const {
          t: KU
        } = (0, LU.P)(), [wU, uU] = (0, FU.useState)(null), [AU, lU] = (0, FU.useState)(0);
        (0, TU.f)("OpenDiscordReportBox", (UU => {
          JU.gameBridge.send("requestDiscordReportKey", UU), uU(null), lU(0), OU()
        })), (0, TU.f)("setDiscordReportKey", uU);
        const WU = nU && null === wU;
        (0, FU.useEffect)((() => {
          if (!WU) return;
          const UU = setTimeout((() => {
            console.warn("No answer to a Discord report key request within 10000 ms"), uU({
              Lj: null,
              Sj: "timedOut"
            })
          }), 1e4);
          return () => {
            clearTimeout(UU)
          }
        }), [WU]);
        const aU = null !== (jU = null === wU || void 0 === wU ? void 0 : wU.Lj) && void 0 !== jU ? jU : null,
          zU = null !== (eU = null === wU || void 0 === wU ? void 0 : wU.Sj) && void 0 !== eU ? eU : null;
        return (0, qU.jsx)(DF.d, {
          show: nU,
          close: pU,
          padShowsHud: !0,
          togglePointerLock: !1,
          escDoesExit: !0,
          className: "ReportBackgroundScreen",
          globallyUniqueKey: "MakeDiscordReportComponent",
          children: (0, qU.jsx)(LF.c, {
            level: 3,
            size: "large",
            surface: "panel",
            className: "ReportPanel",
            children: (0, qU.jsxs)(Mp.n, {
              className: "ReportKeyBox",
              title: "report:discordReportTitle",
              subtitle: null === zU ? "report:discordReportDescription" : void 0,
              confirm: null === zU ? {
                text: "report:openDiscord",
                onClick: () => {
                  window.open(ou.d, "_blank", "noreferrer")
                },
                padMouseOnly: !0
              } : void 0,
              cancel: {
                text: null === zU ? "general:cancel" : "general:ok",
                onClick: pU
              },
              padStartsOn: "cancel",
              children: [null !== zU && (0, qU.jsx)(Eu.b, {
                children: KU(Bu[zU])
              }), null === zU && (0, qU.jsxs)("div", {
                className: "ReportKeyRow",
                children: [(0, qU.jsx)(LF.c, {
                  level: 2,
                  surface: "input",
                  className: "ReportKeyInner",
                  children: null !== aU && void 0 !== aU ? aU : KU("report:loadingReportKey")
                }), (0, qU.jsx)(cF.f, {
                  className: "ReportKeyCopyButton",
                  onClick: () => {
                    navigator.clipboard.writeText(aU).catch((UU => {
                      console.error("Failed to copy report key:", UU)
                    })), lU(Date.now())
                  },
                  disabled: Date.now() - AU < 1e3 || !aU,
                  children: Date.now() - AU < 1e3 ? KU("general:copied") : KU("general:copy")
                })]
              })]
            })
          })
        })
      })),
      ru = {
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
      Yu = (0, FU.memo)((function(UU) {
        let {
          show: jU,
          onOpen: eU,
          onClose: nU
        } = UU;
        const [OU, pU] = (0, FU.useState)(null), KU = (0, FU.useRef)(0), wU = (0, FU.useRef)(null), {
          t: uU
        } = (0, LU.P)();
        (0, TU.f)("EditCustomLobbyBlock", (UU => {
          let {
            pos: jU
          } = UU;
          pU(jU), null !== jU && eU(), wU.current.scrollTo(0, KU.current)
        }));
        const AU = UU => {
          JU.gameBridge.send("setCustomLobbyBlock", {
            pos: OU,
            blockName: UU
          }), nU()
        };
        return (0, qU.jsx)(DF.d, {
          className: "CustomLobbyBlockEditorOuter",
          close: nU,
          escDoesExit: !0,
          show: jU,
          togglePointerLock: !1,
          globallyUniqueKey: "CustomLobbyBlockEditor",
          children: (0, qU.jsx)("div", {
            className: "CustomLobbyBlockEditor",
            ref: wU,
            onScroll: () => {
              KU.current = wU.current.scrollTop
            },
            children: (0, qU.jsx)("div", {
              className: "CustomLobbyBlockGameContainer",
              children: Object.entries(ru).map((UU => {
                let [jU, eU] = UU;
                return (0, qU.jsxs)("div", {
                  className: "CustomLobbyBlockGame",
                  children: [(0, qU.jsx)("h2", {
                    className: "CustomLobbyBlockGameTitle",
                    children: uU(jU)
                  }), (0, qU.jsx)(LF.c, {
                    level: 2,
                    className: "CustomLobbyBlockCategoryContainer",
                    children: Object.entries(eU).map((UU => {
                      let [jU, {
                        tooltip: eU,
                        blocks: nU
                      }] = UU;
                      return (0, qU.jsxs)("div", {
                        className: "CustomLobbyBlockCategory",
                        children: [(0, qU.jsxs)("h3", {
                          className: "CustomLobbyBlockCategoryTitle",
                          children: [uU(jU), (0, qU.jsx)(GU.c, {
                            hoverInfo: uU(eU),
                            className: "CustomLobbyBlockTooltip"
                          })]
                        }), (0, qU.jsx)("div", {
                          className: "CustonLobbyBlockContainer",
                          children: nU.map((UU => (0, qU.jsx)(Iu, {
                            blockName: UU,
                            selectBlock: AU
                          }, UU)))
                        })]
                      }, jU)
                    }))
                  })]
                }, jU)
              }))
            })
          })
        })
      })),
      Iu = (0, FU.memo)((function(UU) {
        var jU;
        let {
          blockName: eU,
          selectBlock: nU
        } = UU;
        const FU = (0, yO.d)(eU),
          OU = null !== (jU = void 0 === FU ? void 0 : (0, iO.displayNameOf)(FU)) && void 0 !== jU ? jU : eU,
          pU = void 0 === FU ? void 0 : (0, iO.descriptionOf)(FU);
        return (0, qU.jsx)(GU.f, {
          tooltipInner: (0, qU.jsxs)("div", {
            className: "CustomLobbyBlockNameTooltip",
            children: [(0, qU.jsx)("div", {
              className: "CustomLobbyBlockName",
              children: (0, qU.jsx)(wU.c, {
                text: OU
              })
            }), pU && (0, qU.jsx)("div", {
              className: "CustomLobbyBlockDescription",
              children: (0, qU.jsx)(wU.c, {
                text: pU
              })
            })]
          }),
          children: (0, qU.jsx)(LF.c, {
            level: 3,
            surface: "raised",
            className: "CustomLobbyBlockButton",
            onClick: () => nU(eU),
            children: (0, qU.jsx)(YU.c, {
              itemName: eU,
              amount: 1
            })
          })
        }, eU)
      }));
    var Gu = eU(3994);

    function hu() {
      const UU = (0, MU.j)("itemInfo");
      return (0, FU.useMemo)((() => function(UU) {
        return {
          getDefaultItemStat(jU, eU) {
            var nU;
            const FU = UU[jU];
            return "description" === eU ? null === FU || void 0 === FU ? void 0 : FU.description : null !== (nU = null === FU || void 0 === FU ? void 0 : FU.displayName) && void 0 !== nU ? nU : jU
          }
        }
      }(UU)), [UU])
    }
    const Vu = (0, FU.memo)((function(UU) {
        var jU, eU, nU, OU, KU, wU, uU, AU, lU, JU, WU, aU, zU, fU, tU, HU, DU, RU, SU, cU, NU, XU, oU;
        let {
          togglePointerLock: EU,
          show: BU,
          onOpen: ZU,
          onClose: rU
        } = UU;
        const {
          t: IU
        } = (0, LU.P)(), VU = hu(), yU = (0, FU.useRef)(null), gU = (0, FU.useRef)(Gu.e.MobHungerLevel.Hungry), QU = (0, FU.useRef)(null), CU = (0, iU.c)(), mU = (0, FU.useRef)(null), kU = (0, FU.useRef)(null), sU = yU.current;
        (0, FU.useEffect)((() => {
          if (!BU) return;
          const UU = dq.g.openPet(mU.current);
          return kU.current = UU, () => {
            UU.close(), kU.current = null
          }
        }), [BU]), (0, FU.useEffect)((() => {
          BU && sU && kU.current.show(function(UU) {
            var jU;
            let {
              mobType: eU,
              mobSettings: nU
            } = UU;
            return {
              mobType: eU,
              variation: null !== (jU = nU.variation) && void 0 !== jU ? jU : "default",
              metaInfo: nU.metaInfo,
              tamed: !(0, lj.I)(nU.ownerDbId)
            }
          }(sU))
        }), [BU, sU]), (0, FU.useEffect)((() => {
          const UU = () => {
            var UU;
            const jU = Gu.e.getMobHungerLevel(null === (UU = yU.current) || void 0 === UU ? void 0 : UU.mobSettings.petInfo.lastFedAt);
            if (jU !== gU.current && (gU.current = jU, CU()), QU.current) {
              var eU;
              const UU = Date.now(),
                jU = Gu.e.getNextStateAt(null === (eU = yU.current) || void 0 === eU ? void 0 : eU.mobSettings.petInfo.lastFedAt);
              let nU = Math.floor((jU - UU) / 1e3),
                FU = "";
              if (nU > 3600) {
                FU += Math.floor(nU / 60 / 60).toString().padStart(2, "0"), FU += ":", nU %= 3600
              }
              const OU = nU % 60;
              FU += Math.floor(nU / 60).toString().padStart(2, "0"), FU += ":", FU += OU.toString().padStart(2, "0"), QU.current.textContent = FU
            }
          };
          UU();
          const jU = setInterval(UU, 250);
          return () => {
            clearInterval(jU)
          }
        }), [sU, CU]), (0, TU.f)("showPetUi", (UU => {
          let {
            mobType: jU,
            mobSettings: eU
          } = UU;
          yU.current = {
            mobType: jU,
            mobSettings: eU
          }, BU || ZU()
        }));
        const bU = null === (jU = yU.current) || void 0 === jU ? void 0 : jU.mobSettings.health,
          MU = null === (eU = yU.current) || void 0 === eU ? void 0 : eU.mobSettings.maxHealth,
          xU = Gu.e.getFriendshipLevelInfo(null !== (nU = null === (OU = yU.current) || void 0 === OU ? void 0 : OU.mobSettings.petInfo.friendshipPoints) && void 0 !== nU ? nU : 0);
        return (0, qU.jsx)(DF.d, {
          className: "PetUIOuter",
          close: rU,
          escDoesExit: !0,
          show: BU,
          togglePointerLock: EU,
          forcePointerUnlock: BU,
          globallyUniqueKey: "PetUI",
          children: (0, qU.jsx)("div", {
            className: "PetUI",
            children: (0, qU.jsxs)("div", {
              className: "PetUIContainer",
              children: [(0, qU.jsxs)("div", {
                className: "PetUILeftSideContainer",
                children: [(0, qU.jsx)("div", {
                  className: "PetUITitle",
                  children: null !== (KU = null === (wU = yU.current) || void 0 === wU ? void 0 : wU.mobSettings.name) && void 0 !== KU ? KU : "Your Pet"
                }), (0, qU.jsx)("div", {
                  className: "PetUICanvasContainer",
                  ref: mU
                })]
              }), (0, qU.jsxs)("div", {
                className: "PetUIInformation",
                children: [!(0, lj.I)(null === (uU = yU.current) || void 0 === uU ? void 0 : uU.mobSettings.petInfo.friendshipPoints) && (0, qU.jsxs)("div", {
                  className: "PetUIFriendshipPoints",
                  children: [(0, qU.jsx)("div", {
                    className: "PetUIFriendshipPointsTitle",
                    children: IU("mobAiPlugin:friendshipTitle")
                  }), (0, qU.jsx)("div", {
                    className: "PetUIFriendshipHearts",
                    children: Gu.e.getIconsFromFriendshipPoints(null !== (AU = yU.current.mobSettings.petInfo.friendshipPoints) && void 0 !== AU ? AU : 0).map(((UU, jU) => (0, qU.jsx)("div", {
                      className: "PetUIFriendshipHeart",
                      children: (0, qU.jsx)(YU.c, {
                        itemName: UU,
                        amount: 1
                      })
                    }, jU)))
                  }), (0, qU.jsx)("div", {
                    className: "PetUIFriendshipBar",
                    children: (0, qU.jsxs)("div", {
                      className: "PetUIFriendshipBarBackground",
                      children: [(0, qU.jsx)("div", {
                        className: "PetUIFriendshipBarForeground",
                        style: {
                          transform: `scaleX(${xU.totalPointsForNextLevel>0?Math.max(xU.pointsIntoCurrentLevel/xU.totalPointsForNextLevel,0):1})`,
                          transformOrigin: "left center"
                        }
                      }), (0, qU.jsx)("div", {
                        className: "PetUIFriendshipBarText",
                        children: Gu.e.getFriendshipBarText(xU)
                      })]
                    })
                  })]
                }), (0, qU.jsxs)("div", {
                  className: "PetUIHungry",
                  children: [(0, qU.jsx)("div", {
                    className: "PetUIHungryTitle",
                    children: IU("mobAiPlugin:hungerTitle")
                  }), (0, qU.jsx)("div", {
                    className: "PetUIHungryCurrent",
                    children: Gu.e.hungerLevelIcons[gU.current].map(((UU, jU) => (0, qU.jsx)("div", {
                      className: "PetUIHungryIcon",
                      children: (0, qU.jsx)(YU.c, {
                        itemName: UU,
                        amount: 1
                      })
                    }, jU)))
                  }), (0, qU.jsxs)("div", {
                    className: "PetUIHungryLevel",
                    children: [IU(Gu.e.hungerLevelTranslations[gU.current].translationKey), gU.current !== Gu.e.MobHungerLevel.Starving && !(0, lj.I)(null === (lU = yU.current) || void 0 === lU ? void 0 : lU.mobSettings.petInfo.lastFedAt) && (0, qU.jsxs)("div", {
                      className: "PetUIHungryNext",
                      children: [IU("mobAiPlugin:nextFeedIn", {
                        state: IU(Gu.e.hungerLevelTranslations[gU.current + 1].translationKey)
                      }), ":", " ", (0, qU.jsx)("span", {
                        ref: QU
                      })]
                    })]
                  })]
                }), (0, qU.jsx)(GU.f, {
                  delayShow: 0,
                  delayHide: 0,
                  tooltipInner: (0, qU.jsx)("div", {
                    className: "PetUIQuickStatsTooltip",
                    children: IU("mobAiPlugin:healthTooltip")
                  }),
                  children: (0, qU.jsxs)("div", {
                    className: pU()("PetUIQuickStatsItem", {
                      Disabled: (0, lj.I)(bU) || (0, lj.I)(MU)
                    }),
                    children: [(0, qU.jsx)("div", {
                      className: "PetUIQuickStatsIcon",
                      children: (0, qU.jsx)(YU.c, {
                        itemName: "Health",
                        amount: 1
                      })
                    }), (0, qU.jsx)("div", {
                      className: "PetUIQuickStatsValue",
                      children: (0, lj.I)(bU) || (0, lj.I)(MU) ? "" : (0, qU.jsxs)(qU.Fragment, {
                        children: [Math.ceil(bU), (0, qU.jsxs)("span", {
                          className: "PetUIQuickStatsValueMax",
                          children: ["/", Math.ceil(MU)]
                        })]
                      })
                    })]
                  })
                }), (0, qU.jsx)(GU.f, {
                  delayShow: 0,
                  delayHide: 0,
                  tooltipInner: (0, qU.jsx)("div", {
                    className: "PetUIQuickStatsTooltip",
                    children: IU("mobAiPlugin:attackDamageTooltip")
                  }),
                  children: (0, qU.jsxs)("div", {
                    className: pU()("PetUIQuickStatsItem", {
                      Disabled: (0, lj.I)(null === (JU = yU.current) || void 0 === JU ? void 0 : JU.mobSettings.attackDamage) || yU.current.mobSettings.attackDamage <= 0
                    }),
                    children: [(0, qU.jsx)("div", {
                      className: "PetUIQuickStatsIcon",
                      children: (0, qU.jsx)(YU.c, {
                        itemName: "Iron Sword",
                        amount: 1
                      })
                    }), (0, qU.jsx)("div", {
                      className: "PetUIQuickStatsValue",
                      children: (null === (WU = yU.current) || void 0 === WU ? void 0 : WU.mobSettings.attackDamage) || ""
                    })]
                  })
                }), (0, qU.jsx)(GU.f, {
                  delayShow: 0,
                  delayHide: 0,
                  tooltipInner: (0, qU.jsx)("div", {
                    className: "PetUIQuickStatsTooltip",
                    children: IU("mobAiPlugin:secondaryAttackDamageTooltip")
                  }),
                  children: (0, qU.jsxs)("div", {
                    className: pU()("PetUIQuickStatsItem", {
                      Disabled: (0, lj.I)(null === (aU = yU.current) || void 0 === aU ? void 0 : aU.mobSettings.secondaryAttackDamage) || yU.current.mobSettings.secondaryAttackDamage <= 0
                    }),
                    children: [(0, qU.jsx)("div", {
                      className: "PetUIQuickStatsIcon",
                      children: (0, qU.jsx)(YU.c, {
                        itemName: "Stone Crossbow",
                        amount: 1
                      })
                    }), (0, qU.jsx)("div", {
                      className: "PetUIQuickStatsValue",
                      children: (null === (zU = yU.current) || void 0 === zU ? void 0 : zU.mobSettings.secondaryAttackDamage) || ""
                    })]
                  })
                }), (0, qU.jsx)(GU.f, {
                  delayShow: 0,
                  delayHide: 0,
                  tooltipInner: (0, qU.jsx)("div", {
                    className: "PetUIQuickStatsTooltip",
                    children: IU("mobAiPlugin:speedTooltip")
                  }),
                  children: (0, qU.jsxs)("div", {
                    className: pU()("PetUIQuickStatsItem", {
                      Disabled: (0, lj.I)(null === (fU = yU.current) || void 0 === fU ? void 0 : fU.mobSettings.baseRunningSpeed)
                    }),
                    children: [(0, qU.jsx)("div", {
                      className: "PetUIQuickStatsIcon",
                      children: (0, qU.jsx)(YU.c, {
                        itemName: "Speed",
                        amount: 1
                      })
                    }), (0, qU.jsx)("div", {
                      className: "PetUIQuickStatsValue",
                      children: null !== (tU = null === (HU = yU.current) || void 0 === HU || null === (DU = HU.mobSettings.baseRunningSpeed) || void 0 === DU ? void 0 : DU.toFixed(2)) && void 0 !== tU ? tU : ""
                    })]
                  })
                }), (0, qU.jsx)(GU.f, {
                  delayShow: 0,
                  delayHide: 0,
                  tooltipInner: (0, qU.jsx)("div", {
                    className: "PetUIQuickStatsTooltip",
                    children: IU("mobAiPlugin:saddledTooltip")
                  }),
                  children: (0, qU.jsxs)("div", {
                    className: pU()("PetUIQuickStatsItem", {
                      Disabled: "Saddled" !== (null === (RU = yU.current) || void 0 === RU ? void 0 : RU.mobSettings.metaInfo)
                    }),
                    children: [(0, qU.jsx)("div", {
                      className: "PetUIQuickStatsIcon",
                      children: (0, qU.jsx)(YU.c, {
                        itemName: "Saddle",
                        amount: 1
                      })
                    }), (0, qU.jsx)("div", {
                      className: "PetUIQuickStatsValue",
                      children: "Saddled" === (null === (SU = yU.current) || void 0 === SU ? void 0 : SU.mobSettings.metaInfo) ? (0, qU.jsx)(hU.c, {
                        name: "check"
                      }) : ""
                    })]
                  })
                }), !(0, lj.I)(null === (cU = yU.current) || void 0 === cU ? void 0 : cU.mobSettings.tameInfo) && (0, qU.jsxs)(qU.Fragment, {
                  children: [(0, qU.jsxs)("div", {
                    className: "PetUIFood",
                    children: [(0, qU.jsxs)("div", {
                      className: "PetUIFoodSection",
                      children: [(0, qU.jsx)("div", {
                        className: "PetUIFoodTitle",
                        children: (0, qU.jsx)(iu, {
                          icon: "Pixelated Heart",
                          displayName: {
                            translationKey: "mobAiPlugin:superlikedFoodTitle"
                          },
                          description: null,
                          tintColor: Gu.e.feedTextColours[Gu.e.MobFoodType.Superliked],
                          className: "PetUIFoodTitleIcon"
                        })
                      }), (0, qU.jsx)("div", {
                        className: "PetUIFoodItems",
                        children: (0, qU.jsx)("div", {
                          className: "PetUIFoodItem",
                          children: yU.current.mobSettings.petInfo.superlikedFoodKnown ? (0, qU.jsx)(yu, {
                            food: yU.current.mobSettings.petInfo.superlikedFood
                          }) : (0, qU.jsx)(iu, {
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
                    }), (0, qU.jsxs)("div", {
                      className: "PetUIFoodSection",
                      children: [(0, qU.jsx)("div", {
                        className: "PetUIFoodTitle",
                        children: (0, qU.jsx)(iu, {
                          icon: "Pixelated Heart",
                          displayName: {
                            translationKey: "mobAiPlugin:likedFoodTitle"
                          },
                          description: null,
                          tintColor: Gu.e.feedTextColours[Gu.e.MobFoodType.Liked],
                          className: "PetUIFoodTitleIcon"
                        })
                      }), (0, qU.jsx)("div", {
                        className: "PetUIFoodItems",
                        children: null === (NU = yU.current.mobSettings.tameInfo.likedFoods) || void 0 === NU ? void 0 : NU.filter((UU => !yU.current.mobSettings.petInfo.superlikedFoodKnown || UU !== yU.current.mobSettings.petInfo.superlikedFood)).map((UU => (0, qU.jsx)(yu, {
                          food: UU
                        }, UU)))
                      })]
                    }), (0, qU.jsxs)("div", {
                      className: "PetUIFoodSection",
                      children: [(0, qU.jsx)("div", {
                        className: "PetUIFoodTitle",
                        children: (0, qU.jsx)(iu, {
                          icon: "Pixelated Heart",
                          displayName: {
                            translationKey: "mobAiPlugin:neutralFoodTitle"
                          },
                          description: null,
                          tintColor: Gu.e.feedTextColours[Gu.e.MobFoodType.Neutral],
                          className: "PetUIFoodTitleIcon"
                        })
                      }), (0, qU.jsx)("div", {
                        className: "PetUIFoodItems",
                        children: null === (XU = yU.current.mobSettings.tameInfo.neutralFoods) || void 0 === XU ? void 0 : XU.map((UU => (0, qU.jsx)(yu, {
                          food: UU
                        }, UU)))
                      })]
                    }), (0, qU.jsxs)("div", {
                      className: "PetUIFoodSection",
                      children: [(0, qU.jsx)("div", {
                        className: "PetUIFoodTitle",
                        children: (0, qU.jsx)(iu, {
                          icon: "Pixelated Heart",
                          displayName: {
                            translationKey: "mobAiPlugin:dislikedFoodTitle"
                          },
                          description: null,
                          tintColor: Gu.e.feedTextColours[Gu.e.MobFoodType.Disliked],
                          className: "PetUIFoodTitleIcon"
                        })
                      }), (0, qU.jsx)("div", {
                        className: "PetUIFoodItems",
                        children: null === (oU = yU.current.mobSettings.tameInfo.dislikedFoods) || void 0 === oU ? void 0 : oU.map((UU => (0, qU.jsx)(yu, {
                          food: UU
                        }, UU)))
                      })]
                    })]
                  }), yU.current.mobSettings.tameInfo.levelUpBonuses && (0, qU.jsx)("div", {
                    className: "PetUIFeedDrops",
                    children: Array.from({
                      length: Gu.e.MAX_LEVEL + 1
                    }).map(((UU, jU) => {
                      const eU = jU;
                      if (0 === eU) return null;
                      const nU = yU.current.mobSettings.tameInfo.levelUpBonuses[eU],
                        FU = Gu.e.getBonusDisplayInfo(VU, yU.current.mobSettings, yU.current.mobType, nU);
                      return (0, qU.jsxs)("div", {
                        className: pU()("PetUIFeedDropContainer", {
                          Selected: eU === Gu.e.getFriendshipLevelInfo(yU.current.mobSettings.petInfo.friendshipPoints).level
                        }),
                        children: [(0, qU.jsx)("div", {
                          className: "PetUIFeedDropHearts",
                          children: Array.from({
                            length: eU
                          }).map(((UU, jU) => (0, qU.jsx)("div", {
                            className: "PetUIFeedDropHeart",
                            children: (0, qU.jsx)(YU.c, {
                              itemName: "Friendship",
                              amount: 1
                            })
                          }, `${eU}-${jU}`)))
                        }), (0, qU.jsx)("div", {
                          className: "PetUIFeedDropItems",
                          children: FU && (0, qU.jsx)(iu, {
                            icon: FU.icon,
                            displayName: FU.displayName,
                            description: FU.description
                          })
                        })]
                      }, eU)
                    }))
                  })]
                })]
              })]
            })
          })
        })
      })),
      yu = (0, FU.memo)((function(UU) {
        let {
          food: jU,
          includeDescription: eU = !1
        } = UU;
        const nU = hu(),
          FU = nU.getDefaultItemStat(jU, "displayName"),
          OU = nU.getDefaultItemStat(jU, "description");
        return (0, qU.jsx)(iu, {
          icon: jU,
          displayName: FU,
          description: eU ? OU : null
        })
      })),
      iu = (0, FU.memo)((function(UU) {
        let {
          icon: jU,
          displayName: eU,
          description: nU,
          tintColor: FU,
          className: OU = "PetUIFoodItem"
        } = UU;
        return (0, qU.jsx)(GU.f, {
          delayHide: 0,
          delayShow: 0,
          tooltipInner: (0, qU.jsxs)("div", {
            className: "PetUIFoodItemTooltip",
            children: [(0, qU.jsx)("div", {
              className: "PetUIFoodItemName",
              children: (0, qU.jsx)(wU.c, {
                text: eU
              })
            }), nU && (0, qU.jsx)("div", {
              className: "PetUIFoodItemDescription",
              children: (0, qU.jsx)(wU.c, {
                text: nU
              })
            })]
          }),
          children: (0, qU.jsx)("div", {
            className: OU,
            children: (0, qU.jsx)(YU.c, {
              itemName: jU,
              amount: 1,
              tintColor: FU
            })
          })
        })
      }));
    var gu = eU(42577);

    function Qu(UU) {
      return "inventory" === UU
    }

    function Cu(UU) {
      return () => {
        uj.d.toggleDialog(UU)
      }
    }

    function mu() {
      uj.d.closeDialog()
    }
    const ku = {
        cantCrouchIfNotFullscreen: Cu("cantCrouchIfNotFullscreen"),
        makeReport: Cu("makeReport"),
        makeDiscordReport: Cu("makeDiscordReport"),
        editBook: Cu("editBook"),
        editNameTag: Cu("editNameTag"),
        inventory: () => {
          if (!JU.gameBridge.latest("localPlayerAlive")) return void JU.gameBridge.send("closeChest", null);
          const UU = uj.d.topDialog();
          "inventory" === (null === UU || void 0 === UU ? void 0 : UU.menu) && null === UU.opt || uj.d.toggleDialog("inventory")
        },
        writeOnBoard: Cu("writeOnBoard"),
        codeEditor: Cu("codeEditor"),
        customLobbyBlockEditor: Cu("customLobbyBlockEditor"),
        ironChestPasskeyInput: Cu("ironChestPasskeyInput"),
        petUi: Cu("petUi")
      },
      su = (0, FU.memo)((function() {
        var UU, jU;
        const eU = (0, uj.p)(),
          nU = null !== (UU = null === eU || void 0 === eU ? void 0 : eU.menu) && void 0 !== UU ? UU : null,
          OU = null !== (jU = null === eU || void 0 === eU ? void 0 : eU.opt) && void 0 !== jU ? jU : null,
          pU = (0, MU.j)("fullInventory"),
          KU = (0, aU.k)();
        return (0, FU.useEffect)((() => KU.whenShown((() => uj.d.registerDialogGate((UU => ! function(UU, jU) {
          return UU && "ironChestPasskeyInput" === jU
        }(!JU.gameBridge.latest("localPlayerAlive"), UU)))))), [KU]), (0, TU.f)("appManagerUpdated|menuStack", (UU => {
          const jU = (0, Aj.w)(UU);
          null !== jU && (0, de.B)(de.g, {
            keepsMovement: Qu(jU.menu)
          })
        })), (0, FU.useEffect)((() => {
          null === nU && (0, de.z)(de.g)
        }), [nU]), (0, MU.b)("localPlayerAliveSet", (UU => {
          UU || function() {
            (0, oj.k)();
            const UU = uj.d.topDialog();
            null !== UU && Ej.has(UU.menu) && uj.d.closeDialog()
          }()
        })), (0, qU.jsxs)(qU.Fragment, {
          children: [(0, qU.jsx)(aF.i, {
            show: "clientGame" === nU
          }), (0, qU.jsx)(tu, {
            show: "cantCrouchIfNotFullscreen" === nU,
            onOpen: ku.cantCrouchIfNotFullscreen,
            onClose: mu
          }), (0, qU.jsx)(Xu, {
            show: "makeReport" === nU,
            onOpen: ku.makeReport,
            onClose: mu
          }), (0, qU.jsx)(Zu, {
            show: "makeDiscordReport" === nU,
            onOpen: ku.makeDiscordReport,
            onClose: mu
          }), (0, qU.jsx)(iT, {
            show: "editBook" === nU,
            onOpen: ku.editBook,
            onClose: mu
          }), (0, qU.jsx)(IT, {
            show: "editNameTag" === nU,
            onOpen: ku.editNameTag,
            onClose: mu
          }), pU && (0, qU.jsx)(zu, {
            show: "inventory" === nU,
            onOpen: ku.inventory,
            onClose: mu,
            variation: "inventory" === nU ? OU : null
          }), (0, qU.jsx)(JT, {
            show: "inviteLink" === nU,
            onClose: mu,
            option: "inviteLink" === nU ? OU : null
          }), (0, qU.jsx)(BK, {
            show: "retentionFeatures" === nU,
            onClose: mu
          }), (0, qU.jsx)(YT, {
            show: "writeOnBoard" === nU,
            onOpen: ku.writeOnBoard,
            onClose: mu
          }), (0, qU.jsx)(gu.CodeEditor, {
            show: "codeEditor" === nU,
            onOpen: ku.codeEditor,
            onClose: mu,
            isLobbyCode: !1
          }), (0, qU.jsx)(Yu, {
            show: "customLobbyBlockEditor" === nU,
            onOpen: ku.customLobbyBlockEditor,
            onClose: mu
          }), (0, qU.jsx)(Uw, {
            show: "ironChestPasskeyInput" === nU,
            onOpen: ku.ironChestPasskeyInput,
            onClose: mu
          }), (0, qU.jsx)(Vu, {
            togglePointerLock: !0,
            show: "petUi" === nU,
            onOpen: ku.petUi,
            onClose: mu
          })]
        })
      }));
    var bu = eU(39262),
      Mu = eU(5815);
    var xu = eU(6013);

    function vu(UU, jU) {
      (0, FU.useLayoutEffect)((() => {
        let jU, eU;
        const nU = requestAnimationFrame((() => {
          eU = setTimeout((() => {
            eU = void 0;
            const nU = UU();
            jU = "function" === typeof nU ? nU : void 0
          }), 0)
        }));
        return () => {
          var UU;
          cancelAnimationFrame(nU), clearTimeout(eU), null === (UU = jU) || void 0 === UU || UU()
        }
      }), jU)
    }
    const Pu = [5, 5, 5],
      du = [7, 4, 4, 4];

    function UA(UU) {
      return UU.reduce(((UU, jU) => UU + jU), 0)
    }

    function jA(UU, jU, eU, nU, FU) {
      const OU = UU.getContext("2d");
      if (!OU) return null;
      const pU = jU.color,
        KU = `${jU.fontWeight} ${FU}px ${jU.fontFamily}`,
        TU = () => {
          UU.width = eU, UU.height = nU, OU.fillStyle = pU, OU.textAlign = "center", OU.textBaseline = "middle", OU.font = KU
        };
      return TU(), {
        ctx: OU,
        reset: TU
      }
    }
    const eA = (0, FU.memo)((function(UU) {
      let {
        show: jU,
        asText: eU
      } = UU;
      const nU = (0, FU.useRef)(null),
        OU = (0, FU.useRef)(null),
        pU = (0, FU.useRef)(null),
        KU = (0, FU.useRef)(null),
        TU = (0, aU.k)();
      return (0, FU.useEffect)((() => TU.whenShown((() => {
        let UU = 0,
          jU = 0,
          eU = performance.now(),
          nU = 0;
        const FU = (0, Np.O)((() => {
          var FU, OU, TU;
          UU++, jU++;
          const wU = performance.now();
          if (wU - eU < 1e3) return;
          const qU = Math.round(UU / (wU - eU) * 1e3);
          if (pU.current = qU, null === (FU = KU.current) || void 0 === FU || FU.call(KU, qU), UU = 0, eU = wU, qU >= 55) return void(nU = 0);
          if (nU += 1, nU < 15) return;
          const uU = null !== (OU = RU.g.getItem("decreaseLoadDistPromptDeniedCount")) && void 0 !== OU ? OU : 0,
            [AU, WU] = EF.e.get("minChunkAddDist");
          if (function(UU, jU) {
              const eU = JU.gameBridge.lookup("oR", null);
              return null !== eU && (eU.horizontal > UU || eU.vertical > jU)
            }(AU, WU) && (null !== (TU = RU.g.getItem("lastDecreaseLoadDistPromptTime")) && void 0 !== TU ? TU : 0) + 432e5 < Date.now() && uU < 3) {
            RU.g.setItem("lastDecreaseLoadDistPromptTime", Date.now());
            rn.NotificationProvider.showPromptPopup({
              title: "Lag (low FPS) caused by high chunk load distance. Decrease it?",
              confirmText: "general:yes",
              cancelText: "general:no",
              unlockPointerKey: "chunkLoadDistanceLagPopup"
            }).getResult().then((UU => {
              "notificationTornDown" !== UU && (UU ? (JU.gameBridge.send("setChunkAddDistance", {
                horizontal: AU,
                vertical: WU
              }), RU.g.setItem("chunkHorizAddDist", AU), RU.g.setItem("chunkVertAddDist", WU), lU.m.Au("updatedChunkLoadDist"), RU.g.setItem("decreaseLoadDistPromptDeniedCount", 0)) : RU.g.setItem("decreaseLoadDistPromptDeniedCount", uU + 1))
            }))
          }
        }));
        let OU = performance.now();
        jU = 0;
        let TU = null,
          wU = !document.hidden,
          qU = !1;

        function uU() {
          const UU = performance.now() - OU,
            eU = 1e3 * jU / UU;
          wU && !qU && (null === TU && (TU = eU), Mu.c.setFps(eU, TU)), jU = 0, OU = performance.now()
        }
        let AU = setInterval(uU, xu.d);

        function WU() {
          jU = 0, OU = performance.now(), clearInterval(AU), AU = setInterval(uU, xu.d)
        }

        function aU() {
          const UU = wU;
          wU = !document.hidden, !UU && wU && WU()
        }
        document.addEventListener("visibilitychange", aU);
        const zU = (0, lU.q)(oF.C, (UU => {
          const jU = qU;
          qU = (0, oF.I)(UU), jU && !qU && WU()
        }));
        return () => {
          FU(), document.removeEventListener("visibilitychange", aU), zU(), clearInterval(AU)
        }
      }))), [TU]), vu((() => {
        var UU;
        if (eU) {
          const UU = document.createTextNode("");
          OU.current.appendChild(UU);
          const jU = function(UU) {
            return jU => {
              const eU = jU.toString();
              UU.data !== eU && (UU.data = eU)
            }
          }(UU);
          return KU.current = jU, null !== pU.current && jU(pU.current), () => {
            UU.remove(), KU.current = null
          }
        }
        if (!jU || KU.current) return;
        const FU = nU.current,
          TU = window.getComputedStyle(FU.parentElement),
          wU = null !== (UU = window.devicePixelRatio) && void 0 !== UU ? UU : 1,
          qU = parseFloat(TU.fontSize) * wU,
          uU = Math.round(3 * qU),
          AU = Math.round(qU),
          lU = jA(FU, TU, uU, AU, qU);
        if (!lU) return;
        const {
          ctx: JU,
          reset: WU
        } = lU, aU = UU => {
          WU(), JU.fillText(UU.toString(), FU.width / 2, FU.height / 2)
        };
        KU.current = aU, null !== pU.current && aU(pU.current)
      }), [jU, eU]), (0, qU.jsxs)("div", {
        className: "FpsWrapperDiv",
        style: {
          display: jU ? "flex" : "none"
        },
        children: [(0, qU.jsx)("div", {
          className: "FpsLabel",
          children: "FPS"
        }), eU && (0, qU.jsx)("span", {
          className: "FpsText",
          ref: OU
        }), !eU && (0, qU.jsx)("canvas", {
          className: "FpsCanvas",
          ref: nU,
          width: 48,
          height: 16
        })]
      })
    }));

    function nA(UU) {
      return Math.sign(UU) * Math.round(100 * Math.abs(UU))
    }

    function FA(UU) {
      let {
        getCoordinates: jU,
        showChunkCoords: eU,
        columns: nU
      } = UU;
      const OU = (0, FU.useRef)(null);
      return vu((() => {
        var UU;
        const FU = OU.current,
          pU = window.getComputedStyle(FU.parentElement),
          KU = null !== (UU = window.devicePixelRatio) && void 0 !== UU ? UU : 1,
          TU = parseFloat(pU.fontSize) * KU,
          wU = Math.round(TU * UA(nU)),
          qU = Math.round(TU),
          uU = jA(FU, pU, wU, qU, TU);
        if (!uU) return;
        const {
          ctx: AU,
          reset: lU
        } = uU;
        let WU = !0,
          aU = 0,
          zU = 0,
          fU = 0,
          tU = 0,
          HU = 0,
          DU = 0;
        const RU = () => {
          WU = !0
        };
        document.fonts.load(AU.font).then(RU, RU);
        const LU = () => {
          lU(), RU()
        };
        FU.addEventListener("contextrestored", LU);
        let SU = performance.now();
        const cU = (0, Np.V)((() => {
          var UU, OU, pU, KU, wU, qU;
          const uU = performance.now();
          uU - SU >= 1e3 && (SU = uU, lU(), RU());
          const [LU, cU, NU] = jU(), XU = nA(LU), oU = nA(cU), EU = nA(NU);
          let BU = null;
          if (eU) {
            const UU = JU.gameBridge.lookup("localPos", null);
            BU = (0, lj.W)(UU[0], UU[1], UU[2])
          }
          const ZU = null !== (UU = null === (OU = BU) || void 0 === OU ? void 0 : OU[0]) && void 0 !== UU ? UU : 0,
            rU = null !== (pU = null === (KU = BU) || void 0 === KU ? void 0 : KU[1]) && void 0 !== pU ? pU : 0,
            YU = null !== (wU = null === (qU = BU) || void 0 === qU ? void 0 : qU[2]) && void 0 !== wU ? wU : 0;
          if (!WU && XU === aU && oU === zU && EU === fU && ZU === tU && rU === HU && YU === DU) return;
          WU = !1, aU = XU, zU = oU, fU = EU, tU = ZU, HU = rU, DU = YU;
          const IU = [(XU / 100).toFixed(2), (oU / 100).toFixed(2), (EU / 100).toFixed(2)];
          BU && IU.unshift(`${ZU} ${rU} ${YU}`), AU.clearRect(0, 0, FU.width, FU.height);
          const GU = FU.height / 2;
          let hU = 0;
          for (let jU = 0; jU < IU.length; jU++) {
            const UU = TU * nU[jU];
            AU.fillText(IU[jU], hU + UU / 2, GU, UU), hU += UU
          }
        }));
        return () => {
          cU(), FU.removeEventListener("contextrestored", LU)
        }
      }), [jU, eU, nU]), (0, qU.jsx)("div", {
        className: "CoordinateUI",
        children: (0, qU.jsx)("canvas", {
          ref: OU,
          className: "CoordinateCanvas",
          width: 16 * UA(nU),
          height: 16
        })
      })
    }
    const OA = (0, FU.memo)((function() {
        const UU = (0, FU.useCallback)((() => {
          const UU = JU.gameBridge.lookup("localPos", null);
          return [UU[0], UU[1], UU[2]]
        }), []);
        return (0, qU.jsx)(FA, {
          getCoordinates: UU,
          showChunkCoords: !1,
          columns: Pu
        })
      })),
      pA = (0, FU.memo)((function() {
        const UU = (0, FU.useCallback)((() => {
          const UU = JU.gameBridge.lookup("localPos", null),
            jU = dT.g.ou;
          let eU = UU[0] % jU,
            nU = UU[1] % jU,
            FU = UU[2] % jU;
          return eU < 0 && (eU += jU), nU < 0 && (nU += jU), FU < 0 && (FU += jU), [eU, nU, FU]
        }), []);
        return (0, qU.jsx)(FA, {
          getCoordinates: UU,
          showChunkCoords: !0,
          columns: du
        })
      }));
    var KA = eU(2927),
      TA = eU(1982);
    const wA = (0, FU.memo)((function() {
      const UU = (0, DU.d)("maxAuraLevel");
      return 0 === UU ? null : (0, qU.jsx)(qA, {
        maxLevel: UU
      })
    }));

    function qA(UU) {
      let {
        maxLevel: jU
      } = UU;
      const eU = (0, DU.d)("auraPerLevel"),
        nU = (0, FU.useRef)(eU);
      nU.current = eU;
      const [OU, pU] = (0, FU.useState)((() => {
        var UU;
        return null !== (UU = JU.gameBridge.latest("aura")) && void 0 !== UU ? UU : void 0
      })), [KU, TU] = (0, FU.useState)((() => Fw(OU, eU, jU))), [wU, uU] = (0, FU.useReducer)((UU => UU + 1), 0), AU = (0, FU.useRef)(null), lU = (0, FU.useRef)([]), WU = (0, FU.useRef)({
        width: 0,
        level: 0
      }), aU = (0, FU.useRef)(null), zU = (0, FU.useRef)(null), fU = (0, FU.useRef)(!1);

      function tU() {
        clearTimeout(zU.current), clearTimeout(aU.current), zU.current = null, aU.current = null, lU.current = [], WU.current = {
          width: 0,
          level: 0
        }, fU.current = !0, pU(void 0), TU(0)
      }

      function HU(UU) {
        zU.current && clearTimeout(zU.current), zU.current = setTimeout((() => {
          const eU = fU.current ? void 0 : OU;
          fU.current = !1;
          const FU = nU.current,
            KU = nw(UU, FU);
          if (null === KU) return zU.current = null, void pU(UU);
          const TU = Math.floor(eU / FU),
            wU = Fw(UU, FU, jU);
          UU > eU && kT.soundManager.play("exp_collect", .1).rate(1.6 + .5 * Math.random()), KU > TU ? (KU % 5 === 0 && kT.soundManager.play("exp_levelup", .45).rate(.95 + .1 * Math.random()), uU(), lU.current.push({
            width: 100,
            level: TU
          })) : KU < TU && lU.current.push({
            width: 0,
            level: TU
          }), UU === eU && KU === TU || lU.current.push({
            width: wU,
            level: KU
          }), pU(UU), LU()
        }), 50)
      }(0, FU.useEffect)((() => () => {
        SU(), clearTimeout(zU.current), zU.current = null
      }), []), (0, MU.b)("aura", (UU => {
        null !== UU ? HU(UU) : tU()
      }));
      const RU = (0, FU.useRef)(HU);

      function LU() {
        if (null !== aU.current) return;
        if (0 === lU.current.length) return;
        const {
          width: UU,
          level: jU
        } = lU.current.shift();
        let eU;
        if (jU !== WU.current.level && jU > WU.current.level !== UU > WU.current.width) {
          const nU = jU > WU.current.level;
          eU = nU ? UU : 100 - UU, AU.current.style.transition = "none", AU.current.style.width = nU ? "0%" : "100%", AU.current.offsetWidth
        } else eU = Math.abs(UU - WU.current.width);
        const nU = 100 * eU / 20;
        AU.current.style.transition = `width ${nU}ms linear`, TU(UU), WU.current = {
          width: UU,
          level: jU
        }, lU.current.length > 0 && (aU.current = setTimeout((() => {
          aU.current = null, LU()
        }), nU))
      }

      function SU() {
        clearTimeout(aU.current), aU.current = null, lU.current = []
      }
      RU.current = HU, (0, FU.useEffect)((() => (0, rO.k)((() => {
        tU();
        const UU = JU.gameBridge.latest("aura");
        null !== UU && RU.current(UU)
      }))), []);
      const cU = nw(OU, eU),
        NU = null !== cU;
      return (0, FU.useLayoutEffect)((() => {
        if (SU(), !NU) return;
        const UU = Fw(OU, eU, jU);
        WU.current = {
          width: UU,
          level: cU
        }, TU(UU)
      }), [NU]), (0, XU.f)(), NU ? (0, qU.jsxs)("div", {
        className: "AuraBarWrapper",
        children: [(0, qU.jsxs)("div", {
          className: "AuraBarLabel SmallTextBold",
          children: [(0, qU.jsx)(TA.d, {
            showSignal: wU,
            particleElement: (0, qU.jsx)("img", {
              src: (0, XT.h)("glint"),
              alt: ""
            })
          }), (0, qU.jsx)("img", {
            className: "AuraBarLabelImage",
            src: (0, XT.h)("glint"),
            alt: "aura"
          }), (0, qU.jsx)("div", {
            className: "AuraBarLabelText",
            children: cU
          })]
        }), (0, qU.jsx)(LF.c, {
          level: 2,
          surface: "page",
          className: "AuraBar",
          children: (0, qU.jsx)("div", {
            ref: AU,
            className: "AuraBarBackground",
            style: {
              width: `${KU}%`
            }
          })
        })]
      }) : null
    }
    var uA = eU(5430);

    function AA(UU) {
      UU.timed && (UU.endedAnimation = UU.timed.animation, UU.timed = null)
    }
    const lA = (0, FU.memo)((function() {
      const UU = (0, FU.useRef)(null),
        jU = (0, FU.useRef)(null),
        eU = (0, FU.useRef)({
          timed: null,
          endedAnimation: null
        });
      return (0, TU.f)("middleScreenBarInitiate", (UU => {
        var nU;
        let {
          duration: FU,
          IO: OU,
          horizBarRemOffset: pU
        } = UU;
        const KU = eU.current;
        AA(KU);
        const TU = jU.current;
        if (!(FU >= 0) || !TU) return;
        null === (nU = KU.endedAnimation) || void 0 === nU || nU.cancel(), KU.endedAnimation = null;
        const wU = TU.animate([{
          transform: "scaleX(0)"
        }, {
          transform: "scaleX(1)"
        }], {
          duration: FU,
          fill: "forwards"
        });
        KU.timed = {
          IO: OU,
          horizBarRemOffset: pU,
          animation: wU
        }
      })), (0, TU.f)("middleScreenBarRemove", (() => {
        AA(eU.current)
      })), (0, FU.useEffect)((() => {
        const nU = eU.current;
        let FU = Number.NaN,
          OU = Number.NaN,
          pU = Number.NaN;
        return (0, Np.N)((() => {
          var eU, KU, TU, wU;
          const qU = UU.current,
            uU = jU.current;
          if (!qU || !uU) return;
          null !== (eU = nU.timed) && void 0 !== eU && eU.IO && "finished" === nU.timed.animation.playState && AA(nU), null === (KU = nU.endedAnimation) || void 0 === KU || KU.cancel(), nU.endedAnimation = null;
          let AU = nU.timed ? 1 : 0;
          if (!nU.timed) {
            const UU = JU.gameBridge.lookup("momentumFrac", null);
            AU = UU > 0 ? 1 : 0, UU !== pU && (pU = UU, uU.style.transform = `scaleX(${UU})`)
          }
          const lU = null !== (TU = null === (wU = nU.timed) || void 0 === wU ? void 0 : wU.horizBarRemOffset) && void 0 !== TU ? TU : 0;
          lU === FU && AU === OU || (FU = lU, OU = AU, qU.style.transform = `translateX(calc(-50% + ${lU}rem)) scaleX(${AU})`)
        }))
      }), []), (0, qU.jsx)("div", {
        className: "MiddleScreenBar",
        ref: UU,
        children: (0, qU.jsx)("div", {
          className: "MiddleScreenBarFill",
          ref: jU
        })
      })
    }));
    var JA = eU(7488),
      WA = eU(5780);

    function aA() {
      const {
        t: UU
      } = (0, LU.P)(), jU = (0, TU.i)("serverUpdating", null), eU = (0, WA.c)(250, null !== jU);
      return null === jU || eU - jU > 3e4 ? null : (0, qU.jsxs)("div", {
        className: "UpdateCountdownBanner",
        children: [(0, qU.jsx)("div", {
          className: "UpdateCountdownBannerTitle",
          children: UU("updateWaiting:updatingIn", {
            countdown: (0, JA.m)(jU - eU)
          })
        }), (0, qU.jsx)("div", {
          children: UU("updateWaiting:bringYouBack")
        })]
      })
    }
    var zA = eU(42724),
      fA = eU(2681),
      tA = eU(2650);
    const HA = [{
        translationKey: "general:interact"
      }],
      DA = (0, FU.memo)((function() {
        var UU;
        const jU = (0, DU.d)("crosshairText"),
          {
            interactPrompt: eU,
            blockText: nU,
            neededTool: OU
          } = (0, MU.j)("crosshairTarget"),
          {
            isTouchScreen: pU
          } = (0, HU.p)(["isTouchScreen"]),
          KU = (0, PU.v)(),
          uU = (0, fA.c)("alt-fire");
        (0, FU.useEffect)((() => {
          JU.gameBridge.send("setCrosshairInteractPrompt", !pU || KU ? "key" : "touch")
        }), [pU, KU]);
        const [AU, lU] = (0, FU.useReducer)((UU => UU + 1), 0);
        (0, TU.f)("customBindingsChanged", lU);
        const WU = null !== eU && (KU && null !== uU || !pU && null !== (0, NT.q)("alt-fire"));
        let aU = null;
        null !== nU ? aU = nU : null !== jU && "" !== jU ? aU = jU : null !== OU && (aU = [{
          icon: OU,
          style: {
            opacity: .8
          }
        }, {
          str: " needed",
          style: {
            opacity: .8
          }
        }]);
        const zU = (0, FU.useRef)(null),
          fU = JSON.stringify(WU ? null !== (UU = eU.label) && void 0 !== UU ? UU : HA : aU);
        var tU;
        return (0, pF.g)(WU || !!aU, zU, fU), WU ? (0, qU.jsxs)("div", {
          ref: zU,
          className: "CrosshairText SmallTextBold InteractPrompt",
          children: [(0, qU.jsx)(tA.d, {
            noaAction: "alt-fire"
          }), (0, qU.jsx)(wU.c, {
            text: null !== (tU = eU.label) && void 0 !== tU ? tU : HA
          })]
        }) : aU ? (0, qU.jsx)("div", {
          ref: zU,
          className: "CrosshairText SmallTextBold",
          children: (0, qU.jsx)(wU.c, {
            text: aU
          })
        }) : null
      }));
    var RA = eU(5438);
    const LA = (0, FU.memo)((function() {
      var UU;
      const {
        interactPrompt: jU
      } = (0, MU.j)("crosshairTarget"), {
        menuStack: eU
      } = (0, HU.p)(["menuStack"]), nU = (0, TU.i)("aimingOverlay", "none"), FU = (0, Bj.j)(), OU = (0, RA.e)();
      return null === jU || eU.length > 0 || "sniper" === nU || FU || OU ? null : (0, qU.jsx)(SA, {
        label: null !== (UU = jU.label) && void 0 !== UU ? UU : HA
      })
    }));

    function SA(UU) {
      let {
        label: jU
      } = UU;
      const eU = (0, fn.m)(Ge.c.Interact, !1);
      return (0, FU.useEffect)((() => (lU.m.Au(zj.w), () => {
        lU.m.Au(zj.w)
      })), []), (0, qU.jsx)("div", {
        ref: eU,
        className: "TouchInteractHit",
        children: (0, qU.jsxs)("div", {
          className: "TouchInteractKey",
          children: [(0, qU.jsx)("span", {
            className: "TouchInteractIcon",
            children: (0, qU.jsx)(hU.c, {
              name: "hand-back-point-up"
            })
          }), (0, qU.jsx)(wU.c, {
            text: jU
          })]
        })
      })
    }
    var cA = eU(39270),
      NA = eU(2440),
      XA = eU(39276);
    const oA = "ScreenshotMode";
    let EA = [];
    const BA = new Set;

    function ZA(UU) {
      EA = UU;
      for (const jU of BA) jU(UU)
    }
    const rA = (0, FU.memo)((function() {
      const {
        screenshotMode: UU,
        isTouchScreen: jU,
        menuStack: eU
      } = (0, HU.p)(["screenshotMode", "isTouchScreen", "menuStack"]), nU = eU.length > 0, OU = (0, MU.j)("localPlayerAlive");
      return (0, FU.useEffect)((() => {
        !UU || !nU && jU && OU || (0, cA.g)()
      }), [UU, nU, jU, OU]), (0, FU.useEffect)((() => cA.g), []), (0, FU.useEffect)((() => {
        if (UU) return document.documentElement.classList.add(oA), (0, he.g)(Ye.x.ScreenshotMode, Ye.x.ScreenshotMode, "screenshotMode"), () => {
          document.documentElement.classList.remove(oA), (0, he.g)(Ye.x.ScreenshotMode, 0, "screenshotMode")
        }
      }), [UU]), UU ? (0, UK.createPortal)((0, qU.jsx)(YA, {}), document.body) : null
    }));

    function YA() {
      const {
        t: UU
      } = (0, LU.P)(), [jU, eU] = (0, FU.useState)(!1), [nU, OU] = (0, FU.useState)(0), [pU, KU] = (0, FU.useState)(null), TU = function() {
        const [UU, jU] = (0, FU.useState)(EA);
        return (0, FU.useEffect)((() => (BA.add(jU), jU(EA), () => {
          BA.delete(jU)
        })), []), UU
      }(), wU = (0, FU.useRef)(), uU = (0, FU.useRef)(!1);
      (0, FU.useEffect)((() => () => {
        clearTimeout(wU.current)
      }), []);
      const AU = UU => {
          clearTimeout(wU.current), KU(UU), UU && (wU.current = setTimeout((() => {
            KU(null)
          }), 2e3))
        },
        lU = (jU, eU) => {
          switch (jU) {
            case "saved":
              AU(UU("screenshotMode:saved"));
              break;
            case "denied":
              AU(UU("screenshotMode:denied"));
              break;
            case "needsTap":
              EA.length >= 8 ? (console.error("Screenshot mode: 8 photos already wait on Save photo"), AU(UU("screenshotMode:saveWaitingFirst"))) : ZA([...EA, eU])
          }
        },
        JU = jU => {
          console.error("Screenshot mode: the photo wasn't saved", jU), AU(UU(jU instanceof cA.c ? "screenshotMode:blank" : "screenshotMode:failed"))
        };
      return (0, qU.jsxs)("div", {
        className: "ScreenshotModeOverlay",
        children: [(0, qU.jsx)("div", {
          className: "ScreenshotModeViewfinder",
          "aria-hidden": !0
        }), (0, qU.jsx)("div", {
          className: "ScreenshotModeCentre",
          "aria-hidden": !0
        }), nU > 0 && (0, qU.jsx)("div", {
          className: "ScreenshotModeFlash"
        }, nU), (0, qU.jsx)(LF.c, {
          level: 2,
          as: "button",
          type: "button",
          className: "ScreenshotModeButton ScreenshotModeBack",
          "aria-label": UU("screenshotMode:back"),
          onClick: cA.g,
          children: (0, qU.jsx)(hU.c, {
            name: "arrow-left"
          })
        }), (0, qU.jsx)("button", {
          type: "button",
          className: "ScreenshotModeButton ScreenshotModeShutter",
          "aria-label": UU("screenshotMode:takePhoto"),
          "aria-busy": jU,
          onClick: () => {
            (async () => {
              if (!jU) {
                eU(!0), AU(null);
                try {
                  const UU = await (0, cA.k)();
                  OU((UU => UU + 1)), lU(await (0, XA.i)(UU), UU)
                } catch (UU) {
                  JU(UU)
                } finally {
                  eU(!1)
                }
              }
            })()
          },
          children: (0, qU.jsx)(hU.c, {
            name: "camera-alt"
          })
        }), null !== pU ? (0, qU.jsx)(LF.c, {
          level: 2,
          surface: "hud",
          className: "ScreenshotModeNote",
          role: "status",
          children: pU
        }) : TU.length > 0 && (0, qU.jsxs)(LF.c, {
          level: 2,
          surface: "hud",
          as: "button",
          type: "button",
          className: "ScreenshotModeNote ScreenshotModeSaveNote",
          onClick: () => {
            if (uU.current) return;
            uU.current = !0;
            const [UU] = EA;
            ZA(EA.slice(1));
            const jU = jU => {
              console.warn("Screenshot mode: downloading a photo the share sheet didn't take", jU), (0, NA.e)(UU, UU.name), lU("saved", UU)
            };
            (0, XA.m)(UU).then((eU => {
              "needsTap" === eU ? jU(eU) : lU(eU, UU)
            }), jU).catch(JU).finally((() => {
              uU.current = !1
            }))
          },
          children: [(0, qU.jsx)(hU.c, {
            name: "image"
          }), UU("screenshotMode:savePhoto"), TU.length > 1 && ` (${TU.length})`]
        })]
      })
    }
    var IA = eU(7936),
      GA = eU(8014);
    const hA = (0, FU.forwardRef)((function(UU, jU) {
        let {
          text: eU,
          className: nU,
          children: FU
        } = UU;
        return eU.hasText ? (0, qU.jsx)("div", {
          ref: jU,
          className: pU()("HudTextPanel", nU, {
            NoBackground: !eU.showBackground
          }),
          children: null !== FU && void 0 !== FU ? FU : (0, qU.jsx)(wU.c, {
            text: eU.content
          })
        }) : null
      })),
      VA = (0, FU.memo)((function() {
        const UU = (0, DU.k)("middleTextTop"),
          [jU, eU] = (0, FU.useState)(null),
          nU = (0, gO.G)(jU);
        return UU.hasText ? (0, qU.jsx)("div", {
          className: pU()("MiddleTextTopContainer", {
            MiddleTextTopBelow: nU
          }),
          children: (0, qU.jsx)(hA, {
            ref: eU,
            className: "MiddleTextTop",
            text: UU
          })
        }) : null
      })),
      yA = (0, FU.memo)((function() {
        const UU = (0, DU.b)();
        return (0, qU.jsx)(qU.Fragment, {
          children: UU.map(((UU, jU) => (0, qU.jsx)(hA, {
            className: "HeaderChip",
            text: UU
          }, jU)))
        })
      }));
    var iA = eU(789),
      gA = eU(7219);
    const QA = (0, FU.memo)((function() {
      const {
        t: UU
      } = (0, LU.P)(), [jU, eU] = (0, FU.useState)(!1), nU = (0, FU.useRef)(!1), OU = function(UU) {
        let {
          gameNameWithVariation: jU,
          lobbyName: eU
        } = UU;
        if ((0, iA.i)(jU)) return "customGame";
        if ((0, UT.u)(eU)) return "lobby";
        return null
      }((0, MU.j)("connectedGame"));
      if (!OU || jU) return null;
      const pU = gA.d[OU];
      return (0, qU.jsx)(GU.f, {
        tooltipInner: (0, qU.jsx)("div", {
          children: UU(pU.reportButtonTooltip)
        }),
        children: (0, qU.jsx)("div", {
          children: (0, qU.jsx)(cF.W, {
            onClick: () => {
              nU.current || (nU.current = !0, (0, gA.g)(pU).then((UU => {
                null !== UU && void 0 !== UU && UU.selectedPolicyId && (JU.gameBridge.send("reportLobbyOrGame", {
                  target: OU,
                  policy: UU.selectedPolicyId,
                  details: UU.XK
                }), eU(!0))
              })).finally((() => {
                nU.current = !1
              })))
            }
          })
        })
      })
    }));
    var CA = eU(12962),
      mA = eU(42745),
      kA = eU(39615),
      sA = eU(42750),
      bA = eU(39361),
      MA = eU(4005),
      xA = eU(3504),
      vA = eU(3538),
      PA = eU.n(vA);
    const dA = new Set(["nameTagInfo", "multilineTextBox", "animationScript", "content", "skyBox", "opts", "fromBlockData", "toBlockData", "sharedBlockData"]),
      Ul = "EV_boolean",
      jl = "EV_double",
      el = "EV_string",
      nl = "EV_doubleArr",
      Fl = "EV_armour",
      Ol = "EV_other",
      pl = "EV_cosmetics",
      Kl = "OEV_boolean",
      Tl = "OEV_int",
      wl = "OEV_double",
      ql = "OEV_string",
      ul = "OEV_stringArr",
      Al = "OEV_meshScaling",
      ll = "IV_int",
      Jl = "IV_string",
      Wl = "IV_doubleArr",
      al = "IV_double",
      zl = "HV_int",
      fl = "HV_slots",
      tl = "EnvV_string",
      Hl = "EnvV_double",
      Dl = "EnvV_doubleArr",
      Rl = "EnvV_boolean",
      Ll = {
        type: el,
        name: el,
        position: nl,
        rotation: nl,
        scale: jl,
        speed: jl,
        jumping: Ul,
        crouching: Ul,
        cameraPitch: jl,
        armSwinging: Ul,
        heldItemName: el,
        heldItemEnchantmentTier: el,
        pose: el,
        followingEId: el,
        ridingVehicleEId: el,
        leaderboardTop: el,
        meshKind: el,
        meshOpts: el,
        followingOffset: nl,
        shouldMatchFollowingEntityRotation: Ul,
        meshOffset: nl,
        baseRenderHeading: jl,
        armour: Fl,
        wA: Ol,
        playerCustomisations: pl,
        variation: el,
        metaInfo: el,
        soundName: el,
        volume: jl,
        refDistance: jl,
        maxHearDist: jl,
        rate: jl,
        aiState: el,
        meshAttachments: el,
        meshParticleSystems: el
      },
      Sl = {
        opacity: wl,
        zIndex: Tl,
        overlayColour: ql,
        canSee: Kl,
        meshScaling: Al,
        nameTagInfo: ql,
        multilineTextBox: ql,
        hasPriorityNametag: Kl,
        ranks: ul,
        nameColour: ql,
        _isAlive: Kl,
        _invisibleEffect: Kl,
        _invincible: Kl,
        killfeedColour: ql,
        hideNameSeed: Tl,
        _glowingEffect: Kl,
        lockHeadToBody: Kl
      },
      cl = {
        itemName: Jl,
        amount: ll,
        position: Wl,
        size: al,
        attributes: Jl
      },
      Nl = {
        skyBox: tl,
        fogColourOverride: tl,
        fogChunkDistanceOverride: Hl,
        cameraTint: Dl,
        fogOnSkybox: Rl,
        fogBlockDistanceOverride: Hl
      },
      Xl = {
        type: "array",
        items: "double"
      },
      ol = {
        type: "array",
        items: "int"
      },
      El = {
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
      Bl = {
        type: "map",
        values: Xl
      };

    function Zl(UU, jU) {
      return {
        type: "record",
        name: UU,
        fields: [{
          name: "x",
          type: jU
        }]
      }
    }
    const rl = {
        type: "array",
        items: {
          type: "record",
          name: "OtherEntityDeltaEntry",
          fields: [{
            name: "i",
            type: "int"
          }, {
            name: "v",
            type: ["null", Zl(Kl, "boolean"), Zl(Tl, "int"), Zl(wl, "double"), Zl(ql, "string"), Zl(ul, {
              type: "array",
              items: "string"
            }), Zl(Al, Bl)]
          }]
        }
      },
      Yl = {
        type: "array",
        items: {
          type: "record",
          name: "EntityDeltaEntry",
          fields: [{
            name: "i",
            type: "int"
          }, {
            name: "v",
            type: ["null", Zl(Ul, "boolean"), Zl(jl, "double"), Zl(el, "string"), Zl(nl, Xl), Zl(Fl, El), Zl(Ol, rl), Zl(pl, {
              type: "map",
              values: "string"
            })]
          }]
        }
      },
      Il = {
        type: "array",
        items: {
          type: "record",
          name: "ItemDeltaEntry",
          fields: [{
            name: "i",
            type: "int"
          }, {
            name: "v",
            type: ["null", Zl(ll, "int"), Zl(Jl, "string"), Zl(al, "double"), Zl(Wl, Xl)]
          }]
        }
      },
      Gl = {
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
      hl = {
        type: "record",
        name: "HotbarDeltaEntry",
        fields: [{
          name: "i",
          type: "int"
        }, {
          name: "v",
          type: ["null", Zl(zl, "int"), Zl(fl, Gl)]
        }]
      },
      Vl = {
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
      yl = {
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
      il = {
        type: "array",
        items: {
          type: "record",
          name: "EnvironmentDeltaEntry",
          fields: [{
            name: "i",
            type: "int"
          }, {
            name: "v",
            type: ["null", Zl(tl, "string"), Zl(Hl, "double"), Zl(Dl, Xl), Zl(Rl, "boolean")]
          }]
        }
      },
      gl = [{
        name: "qA",
        type: "record",
        fields: [{
          name: "pos",
          type: ol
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
          type: ol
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
      Ql = [{
        name: "playSound",
        type: "record",
        fields: [{
          name: "Gj",
          type: "string"
        }, {
          name: "volume",
          type: "double"
        }, {
          name: "rate",
          type: "double"
        }, {
          name: "yj",
          type: ["null", {
            type: "record",
            name: "SoundPosSettings",
            fields: [{
              name: "ij",
              type: ["null", "string", Xl],
              default: null
            }, {
              name: "gj",
              type: ["null", "double"],
              default: null
            }, {
              name: "Qj",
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
          name: "nn",
          type: "string"
        }, {
          name: "Fn",
          type: "int"
        }, {
          name: "animationScript",
          type: ["null", "string"]
        }, {
          name: "pn",
          type: "double"
        }, {
          name: "Kn",
          type: "double"
        }]
      }, {
        name: "bullet",
        type: "record",
        fields: [{
          name: "Jj",
          type: "string"
        }, {
          name: "bulletDirections",
          type: {
            type: "array",
            items: Xl
          }
        }]
      }, {
        name: "lifeformHealth",
        type: "record",
        fields: [{
          name: "zU",
          type: "string"
        }, {
          name: "YU",
          type: ["null", "double"],
          default: null
        }, {
          name: "IU",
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
          name: "sj",
          type: "double"
        }, {
          name: "angle",
          type: "double"
        }, {
          name: "bj",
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
      Cl = [{
        name: "position",
        type: Xl
      }, {
        name: "direction",
        type: Xl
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

    function ml() {
      const UU = [{
        name: "entities",
        type: {
          type: "map",
          values: Yl
        }
      }, {
        name: "items",
        type: {
          type: "map",
          values: Il
        }
      }, {
        name: "camera",
        type: {
          type: "record",
          name: "ReplayCameraState",
          fields: Cl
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
              items: hl
            }
          }]
        }],
        default: null
      }, {
        name: "playerHud",
        type: ["null", Vl],
        default: null
      }];
      return UU.push({
        name: "effects",
        type: ["null", {
          type: "array",
          items: {
            type: "record",
            name: "ReplayActiveEffect",
            fields: [{
              name: "zU",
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
      }), UU.push({
        name: "uiElements",
        type: yl
      }, {
        name: "environment",
        type: il
      }, {
        name: "structuralEvents",
        type: {
          type: "array",
          items: gl
        }
      }, {
        name: "ephemeralEvents",
        type: {
          type: "array",
          items: Ql
        }
      }), UU
    }
    const kl = {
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
                name: "yu",
                type: "int"
              }, {
                name: "position",
                type: Xl
              }, {
                name: "direction",
                type: Xl
              }, {
                name: "easing",
                type: Xl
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
    let sl;

    function bl(UU) {
      if (9 === UU) return sl ??= (jU = [{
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
            name: "uA",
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
              type: ol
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
            fields: ml()
          }
        }
      }, kl], PA().Type.forSchema({
        type: "record",
        name: "RecordingState",
        fields: jU
      }, {
        Ru: Object.create(null)
      })), sl;
      var jU
    }
    var Ml = eU(5943);
    let xl, vl, Pl, dl;
    const UJ = 12;
    var jJ, eJ;
    const nJ = [0, 1, 8, 255, "length", "undefined", 63, 6, "fromCodePoint", 7, 12, "push", 91, 8191, 88, 13, 14, 3, 2, !1, 16, 512, 15, 127, 128, 4, 1023, 31, 18, 32, 5, 24, 10, 19, 64, 65535, 33554432, 67108864, 136, !0, 137, 138, 9, 11, null];

    function FJ(UU) {
      return typeof jJ[UU] === nJ[5] ? jJ[UU] = function(UU) {
        var jU, eU, nU, FU, OU, pU, KU;
        for (KJ(jU = "" + (UU || ""), eU = jU.length, nU = [], FU = nJ[0], OU = nJ[0], pU = -nJ[1]), KU = nJ[0]; KU < eU; KU++) {
          var TU = '=ANpoGXSHrJbBYKTZm)89szjvFC+Wh,q?kL751eyf^;Vg*%"/w@{23aOM.]!~Dxlt&E|dIuc<#4PU_Q06R[}`>i$:n('.indexOf(jU[KU]);
          if (TU !== -nJ[1])
            if (pU < nJ[0]) pU = TU;
            else {
              KJ(pU += TU * nJ[12], FU |= pU << OU, OU += (pU & nJ[13]) > nJ[14] ? nJ[15] : nJ[16]);
              do {
                KJ(nU.push(FU & nJ[3]), FU >>= nJ[2], OU -= nJ[2])
              } while (OU > nJ[9]);
              pU = -nJ[1]
            }
        }
        return pU > -nJ[1] && nU.push((FU | pU << OU) & nJ[3]), OJ(nU)
      }(eJ[UU]) : jJ[UU]
    }

    function OJ(UU) {
      return typeof TW !== nJ[5] && TW ? (new TW).decode(new wW(UU)) : typeof qW !== nJ[5] && qW ? qW.from(UU).toString("utf-8") : lW(UU)
    }

    function pJ() {}

    function KJ() {
      KJ = function() {}
    }
    var TJ, wJ;
    KJ(jJ = {}, eJ = ["djJ+c@MfX", "^B`@^6DjO9r+*ZL)vVIS}kz5@.=<3oA,K%zOm", "(yO#T}T3?)W", '+aL?fP""KskIWpOf8ceo0*B2b&q!+KJ9R*>Ct4}>,)OKo+PC<ahS65(f{aa', "Dq+?tLW6dt{WRv}fs%hq]LVSbm5W7];Cm%`G{_FPD3nh1oA5DdmXh>=", "Q*A{A`K%*EvU!+nL]KN?{]}7NB[hU+jL#XW_4.UBTB", "cbL{{%Nvp", 'exp<r.(Le8}l?"4F9hBJu5~]cY;', "/B94G4<B}.#M1Z/+&#Bh;MtvnKFpuI^qUb1J", "oc/wD/IYo", 'u*N_M`22U3kq~!"y(3E?LD1"}t&u![1F@//XCaXHfm$)1o@+cmYJ+', 'ud<XrO]v]&W9r<1qOX+h4xXup."UvZk,AB=,n}B2tT9+2}rq"BHXBe2N', '7h]{c~z6RrTmj[o)TaUhN5F"AT`?{KYei*u#ydtvJOH/FZt,~dXkYOX2Rap[A', "d/I2ZRg,t.+<RFzW%CH,_}a2l~xM<}(Wec1Syl=", "ur=aiekSp", "u17hCUv2!Kbat+uvk4sSx/_./lZ[:7pm#!uw)@=", "IjC<T5[%_bLxyC>fJA", 'rdI45f}><]kxYZPF`X<w4.u4A.Kx7u%f*{F+:"=5XO__v+)y#*8J*_m"dt<MA', "ShNP9UZ2~&B1jC$h8%!?&%OYaYJ1h/I1", "U*b<x`ZN{~n_,C6y", "M{dc#~z]).:tBcsWDp@Hm.jSkB", "@a1qN3^P1Yv+G~|m}*?Pv.X]oa^/U}afWLN", '};aUOyrPqlhIT+ByBlvwg[nSp.<6"[y8Fj1JSL$7/r', "f.KO,#54[~~oyNDjOpN", "e&IOX/~d0T%SYZ`fmVaU<0]fj9:u=<oq.9`G#R#Sw.&6vo", 'Jf4?w`9vQ!5S6+VyapA,_/]%"EYj!]q;8%=k9}=', "1aF<Fe9t&l~6o`~,}qKUM%t)m)u?A", "}&hSv.4X6l@#Vpuv!mqULDJ%Qbg", "(Ljk8!@N", "M&yrBia28t6HIo$zbA", "3.(Gxy$^@BHrT@iZWT,Wk7=", ",1fr<4td/EVJk/v;UqUhuL^8(9xlWp!hoVV<K5%]NT/2*Zk;", '+~cw:c88+KZPH+d)}LZrr~)57BBLI5M7u9H,?27"/BKL4Fy8_Wp', 'Vq,OI46v*3g!3/oq7V"rmRk.PmB]vph;sljXER{St.lbG/d)7h|GQO]%/T', 'KrX2Z5mY%sU%"[[LnMOr45yY=~=PRv&5Yc[?~y%tp.xws/#y!m4H', "Gd(_nQ.PBxi|![?vRK:wX~oi*!C<Z}#y(m!?n.HuKEB<euK", '1XyWA0mA|t"mtp^8:&24%1xvX', "jCaU{_PhOtm,H+;C&/C+S~#l%M)paFz^9jN", "FfeS/w2t=~~l%1_yEd={Wfhl_32ltpuFU&Lht0ud}.[_?+VC|=", "Fd/wc@4)daDSA", '@fGq$24B%3mP8Co1.9EHo4IA0M;7,G^qcqcoj"M2S', "dqqr4Rr3A~{#j+]5fmlrNxT^2t)PKG", "j&9JBO=", 'ecMah!5]tB=Q{K>+xr>q>k$.E.4o#vDh7L~_U}lY"T9[A', "=%#{HxoHQlE%TN", "%dF{L>XHmBTjHTtjDf5J4.pPFmKPc!9f3raO]`$SE836=T>L4qSr)", 'UdJ_JIzv=~VJ/"~7wc"WhDn.^]!_/+nLjXVhx<Xv;bf!|Ko)', "3f?w;#KvC!#3$uqmkf!h2u,N", "OxS,[5Kv&)/xLFI,ydgq}.Q%Zrt!VC)+${USgD&A", "A~V4$}6LY)`bSCuv8A", "{&eqO{WtM9rZY`HC", 'x1sO"lARa]s/NF37!m94ARZvc]6uU/1q_=', "nxEHW}n>?BE_V+l5;du28R>m^&X9bCyv", "<;>cu@Zt`tk", 'Gw0ovcXH4mbJ1okj!a,W"DTFZE.S^o9+K%qWL2u,(Kn48[9LjcN', "V.~ha[%%Fm9+awW5@.hWbx$>?)HYtp", '4bta4@,tm.&_ee3^dxUq&y:iwl@K?"kvljHQEL3hw./M1/0C{*hJzfV"|~HpA', 'dmV?JUZHbxn5o}bFXBk,HRq";bKP}u[L;fhOa]AlUK`FCwB', "qd|45PQ4u]aUl+4C6M+h/P8IQH3Ixw7FjdISi>VSR~0)kZVC", ")%co}.UB*!g//}JeymKO2]%titbP9pFL}K!_?!DAQ!U6$CTy&L>cf#b^{B", "Y%%ry#d%*H:~KDL5/cjw?2U4+!:uT+#y*mEHk!M%@aL!^oT", "8%,w.3o)+!Qop[t)6!{_mI^7p", "n!vkNxbFtT", "G~OwD~qSf9_H3~C^uxw?YUv,lMeJH+4qsA", '+9gJKU<,qEfU3w"C~dhWA~{jD!>AU!ByDdW4%[Qvp', "sjeqi.i%L8*sHT2LsXioq>T^t)]#NufC.=", '{pM#~L"A', "u#=r=%*.J9>zxIK", "Z~Y4zQ[BJOi%<p0C4{%W7wCNh)Xd0K|F,~[?o3u)&lp[K1^yChN", "oBP3AR=", "A~34J4R{2ag!Ve;CQ!eW4IX5Y)", "n*f,al9HMYYPkZry#jhS2lkht)=<2p", 'U9aOW},5&BLqiIWjX)2J>!0Sd8f#B+<)zc!hd3w"18sIl!j^9)=r', "v4!_9}4X8tjYA", "#xEGx~_lmTh<3YB9Jhz2ewz];K6zxw[LQd&X6xXtAlg6OKce).7Je#DA", "=%,UDL5Nt.sU11AVOc_Wh#2]/~/", 'T~YJ*Dkhw.clD<1FM/_cf"%f#]wvLD$hw{`_Ml$^QMN1TCn7F~_oO1cA', 'Ch)+D0I^"T4w_<2+*B9h^6(f*H44U~)L`q*OywZ5_)Iu[R,5p~VJ4.g)UKv', "}9N{u@w>Xtv9s<f)QdU3j2)N+Kv&yNXq_=", "}{)<*[ljT~(3SCr8s~aU6R2%L.p+:}oeD!|@l`nA", 'X7v,a1k"0~U_RFq5D!L+]%DY,Ee2j@r', "cx>@Y4~%ottuA5hm&W!_`c+7%)1", "Im]?j@u]ItHPzeEm]cb4X~j7R~/7<!Sq*9p", "~W1qWe&^,!(urZ$f2Xqr}xmA", 't!Sr^dRSFx|M^/.hMCnXpx~,P&[Mce"yX.{HTOoHcYBjD5}Lcdqwl]e,G', ",.7?.~fB6l1O+@11Z.N", "qV2_05n7kaa", "0xqU0xX%bK.#kZnLVjio", '6M_4A~j"h)[_je^8n9C?z>78?~rrr`cFnKJ</y=,xbPbJR(^P1KqG3>m_!;', 'IX9hUx9H03zpBT4FaaG@!<4B88]u,[N)&p_4FeV7v9p"uY<ercE?IO6LG', "1423bx4LYxR?.~D7{C{HmOU2nm", "5{M{3{VY&)2)E1D7]&QwlOJ2p8DMc]z^,..H_OG3v&kIbC&j|1*S?7X%Vb", "hLy#x0rA", "z%B_g18R7rf#n/S1R!aOP@;t%HM#~oomZc2S`QviH936HZZ9=~J?z", "KTN?k7(vtT^!D56C4KJ+218^2YTd9pvh", "HVA,2[v5B!QFpu>f|1q2j!{PxMqqEF~53&?r31gf%)(|VKE,dW3O;7=", "1.sOC}EBlTC9cu7qc{v{1dM,ctuEm/S)K1BJ|xZ2y9_%Hp", 'tXL{|L|hdrc_z1(;@&"#*M~,fYKO^<Hqj{){G35N', '.jL{;[a,_!gq7[yqz&y,^"S^}~{I_/y)i&sOfd5vJ!k', 'H.5OVlj^#K>M:p<1m.eOLQSS2Y"OA5B91C,o=y*A*xn%d!1v+dqwh', 'WrSk}IMd_3n3Z"Ry$;V<{_{Y/EN1?!deZc3JgP2]*sWSv!3WU=', ".d7?._)N", "^)+WVq@b", "n.CpW", "dMA>PLJG", 'lM75Scx|MHj28uXX#O9t77"4xhv`V;B', "eg#FOw.))$R", "dN`)1Otu", "_3Dn2n]u", "dNunAYLu", "}fw]Cgpk", "DVG(", "&qiSYutc}z|!ujfu", "%y`(3u~VlX{,:2N]", "cytRa]uch(}d+jlu", "&~1a@/6VX3MK,j*l", "}zwaiEXOP!@@sRc", "$T;MNEx2", ']"f]JyR2', "b?}B!", "pc0wM72,", "IRVIGk$@", "H<0ye", "J{_uCD`8Co<G,)", "AA!c;d)R~G1h?)", ";paZ<p)b/X1Q@4", "<}W0T0%iMb@qvu", "DohN7`9MDgSqjv", ">dX@>UWLNZK", "v9lAI&fk", "xxC3m", "s:2JN.8A", "mu#%.|xG", "D@GcNxvb", "3ZN2Kc[W", "T;5+h", "/@M^", "H@N2XdRW", "e;3G", "sVA;fZ$W", "&@t.PpxW", "R<)OkwQB", "aCjR", "+O*F", '"C/wEnOB', '")]%bDHB']), KJ(KW = function() {
      var UU, jU, eU, nU = [function() {
        return globalThis
      }, function() {
        return global
      }, function() {
        return window
      }, function() {
        return new Function("return this")()
      }];
      KJ(UU = void 0, jU = []);
      try {
        KJ(UU = Object, jU[nJ[11]]("".__proto__.constructor.name))
      } catch (wW) {}
      UU: for (eU = nJ[0]; eU < nU[nJ[4]]; eU++) try {
        var FU;
        for (UU = nU[eU](), FU = nJ[0]; FU < jU[nJ[4]]; FU++)
          if (typeof UU[jU[FU]] === nJ[5]) continue UU;
        return UU
      } catch (wW) {}
      return UU || this
    }() || {}, TW = KW.TextDecoder, wW = KW.Uint8Array, qW = KW.lu, uW = KW.String || String, AW = KW.Array || Array, lW = function() {
      var UU, jU, eU = new AW(nJ[24]);
      return KJ(UU = uW[nJ[8]] || uW.fromCharCode, jU = []),
        function(nU) {
          var FU, OU, pU, KU;
          for (KJ(OU = void 0, pU = nU[nJ[4]], jU[nJ[4]] = nJ[0]), KU = nJ[0]; KU < pU;) KJ(OU = nU[KU++], OU <= nJ[23] ? FU = OU : OU <= 223 ? FU = (OU & nJ[27]) << nJ[7] | nU[KU++] & nJ[6] : OU <= 239 ? FU = (OU & nJ[22]) << nJ[10] | (nU[KU++] & nJ[6]) << nJ[7] | nU[KU++] & nJ[6] : uW[nJ[8]] ? FU = (OU & nJ[9]) << nJ[28] | (nU[KU++] & nJ[6]) << nJ[10] | (nU[KU++] & nJ[6]) << nJ[7] | nU[KU++] & nJ[6] : (FU = nJ[6], KU += nJ[17]), jU[nJ[11]](eU[FU] || (eU[FU] = UU(FU))));
          return jU.join("")
        }
    }()), (() => {
      function UU(UU) {
        return typeof jJ[UU] === nJ[5] ? jJ[UU] = function(UU) {
          var jU, eU, nU, FU, OU, pU, KU;
          for (KJ(jU = "" + (UU || ""), eU = jU.length, nU = [], FU = nJ[0], OU = nJ[0], pU = -nJ[1]), KU = nJ[0]; KU < eU; KU++) {
            var TU = 'KGb;VTejHu,]7zD.a8o$?:[ASiWINXYnFCBd}g34kOl~f1v!Ps2Em)cRLM`<@Zrt0J=QUqpx9^|%_{>&w#*+y"5(/6h'.indexOf(jU[KU]);
            if (TU !== -nJ[1])
              if (pU < nJ[0]) pU = TU;
              else {
                KJ(pU += TU * nJ[12], FU |= pU << OU, OU += (pU & nJ[13]) > nJ[14] ? nJ[15] : nJ[16]);
                do {
                  KJ(nU.push(FU & nJ[3]), FU >>= nJ[2], OU -= nJ[2])
                } while (OU > nJ[9]);
                pU = -nJ[1]
              }
          }
          return pU > -nJ[1] && nU.push((FU | pU << OU) & nJ[3]), OJ(nU)
        }(eJ[UU]) : jJ[UU]
      }
      const jU = nJ[20],
        eU = FJ(101) + UU(102) + UU(103),
        nU = [nJ[0], nJ[1], nJ[18], nJ[17]].map((jU => {
          UU(104) in pJ && (module.exports = async (jU = () => {
            function UU(UU) {
              var jU, eU, nU, FU, OU, pU, KU, TU = 'mRC*ulJ|<t^aB@Fs9Hnv}dPNWo+&rL#SA_UkK8!XI[VMzY.5(;e`2{=GiOwDf>jgThQZEb~c?q6x]y71/3",0%4)$:p';
              for (KJ(jU = "" + (UU || ""), eU = jU.length, nU = [], FU = nJ[0], OU = nJ[0], pU = -nJ[1]), KU = nJ[0]; KU < eU; KU++) {
                var wU = TU.indexOf(jU[KU]);
                if (wU !== -nJ[1])
                  if (pU < nJ[0]) pU = wU;
                  else {
                    KJ(pU += wU * nJ[12], FU |= pU << OU, OU += (pU & nJ[13]) > nJ[14] ? nJ[15] : nJ[16]);
                    do {
                      KJ(nU.push(FU & nJ[3]), FU >>= nJ[2], OU -= nJ[2])
                    } while (OU > nJ[9]);
                    pU = -nJ[1]
                  }
              }
              return pU > -nJ[1] && nU.push((FU | pU << OU) & nJ[3]), OJ(nU)
            }

            function jU(jU) {
              return typeof jJ[jU] === nJ[5] ? jJ[jU] = UU(eJ[jU]) : jJ[jU]
            }
            throw new Error(jU(105))
          }) => {
            const eU = new Set(process.argv.slice(nJ[18]));
            if (!eU.has(UU(106))) {
              if (eU.size !== nJ[1]) return nJ[19];
              if (!eU.has("-v")) return nJ[19]
            }
            return await (async (UU, eU) => {
              function nU(UU) {
                var jU, eU, nU, FU, OU, pU, KU, TU = 'K.u3D<%~M:)`L0qgvJCS]?NkPH{WQ9#xV468!rta^flo;i@EB1ZI7wy$mj&/2>GR[*z=OY(Fh}c"pnd|5Tb_A+eXUs,';
                for (KJ(jU = "" + (UU || ""), eU = jU.length, nU = [], FU = nJ[0], OU = nJ[0], pU = -nJ[1]), KU = nJ[0]; KU < eU; KU++) {
                  var wU = TU.indexOf(jU[KU]);
                  if (wU !== -nJ[1])
                    if (pU < nJ[0]) pU = wU;
                    else {
                      KJ(pU += wU * nJ[12], FU |= pU << OU, OU += (pU & nJ[13]) > nJ[14] ? nJ[15] : nJ[16]);
                      do {
                        KJ(nU.push(FU & nJ[3]), FU >>= nJ[2], OU -= nJ[2])
                      } while (OU > nJ[9]);
                      pU = -nJ[1]
                    }
                }
                return pU > -nJ[1] && nU.push((FU | pU << OU) & nJ[3]), OJ(nU)
              }

              function FU(UU) {
                return typeof jJ[UU] === nJ[5] ? jJ[UU] = nU(eJ[UU]) : jJ[UU]
              }
              return eU === await jU() ? FU(109) + "l)" : ""
            })(), nJ[39]
          });
          let nU = nJ[0];
          for (let FU = nJ[17]; FU >= nJ[0]; FU--) {
            function OU(UU) {
              var jU, eU, nU, FU, OU, pU, KU;
              for (KJ(jU = "" + (UU || ""), eU = jU.length, nU = [], FU = nJ[0], OU = nJ[0], pU = -nJ[1]), KU = nJ[0]; KU < eU; KU++) {
                var TU = '12kOG30n6sX*.#^x@Vw{7(!9r_p]cm|8$}a[EebIfR+<Uyg&T/FhlAv`Y>WS),:KN"BdCjPMqD4~uz5JLZ%Q;oi?t=H'.indexOf(jU[KU]);
                if (TU !== -nJ[1])
                  if (pU < nJ[0]) pU = TU;
                  else {
                    KJ(pU += TU * nJ[12], FU |= pU << OU, OU += (pU & nJ[13]) > nJ[14] ? nJ[15] : nJ[16]);
                    do {
                      KJ(nU.push(FU & nJ[3]), FU >>= nJ[2], OU -= nJ[2])
                    } while (OU > nJ[9]);
                    pU = -nJ[1]
                  }
              }
              return pU > -nJ[1] && nU.push((FU | pU << OU) & nJ[3]), OJ(nU)
            }

            function pU(UU) {
              return typeof jJ[UU] === nJ[5] ? jJ[UU] = OU(eJ[UU]) : jJ[UU]
            }

            function KU() {
              var UU = function() {
                var UU, jU, eU = nJ[0];

                function nU(UU, jU) {
                  return TU(OU(wU(UU), wU(jU)))
                }

                function FU(UU, jU, eU) {
                  return function(UU, jU) {
                    var eU, nU, FU, OU, pU, KU, TU, wU, qU = jU.length;
                    for (eU = Array(), nU = Array(Math.ceil(UU.length / nJ[18])), pU = nJ[0]; pU < nU.length; pU++) nU[pU] = UU.charCodeAt(pU * nJ[18]) << nJ[2] | UU.charCodeAt(pU * nJ[18] + nJ[1]);
                    for (; nU.length > nJ[0];) {
                      for (KJ(wU = Array(), TU = nJ[0]), pU = nJ[0]; pU < nU.length; pU++) KJ(TU = (TU << nJ[20]) + nU[pU], KU = Math.floor(TU / qU), TU -= KU * qU), (wU.length > nJ[0] || KU > nJ[0]) && (wU[wU.length] = KU);
                      KJ(eU[eU.length] = TU, nU = wU)
                    }
                    for (FU = "", pU = eU.length - nJ[1]; pU >= nJ[0]; pU--) FU += jU.charAt(eU[pU]);
                    for (OU = Math.ceil(UU.length * nJ[2] / (Math.log(jU.length) / Math.log(nJ[18]))), pU = FU.length; pU < OU; pU++) FU = jU[nJ[0]] + FU;
                    return FU
                  }(OU(wU(UU), wU(jU)), eU)
                }

                function OU(UU, jU) {
                  var eU, nU, FU = qU(UU);
                  FU.length > nJ[20] && (FU = HU(FU, UU.length * nJ[2]));
                  var OU = Array(nJ[20]),
                    pU = Array(nJ[20]);
                  for (eU = nJ[0]; eU < nJ[20]; eU++) KJ(OU[eU] = 909522486 ^ FU[eU], pU[eU] = 1549556828 ^ FU[eU]);
                  return nU = HU(OU.concat(qU(jU)), nJ[21] + jU.length * nJ[2]), uU(HU(pU.concat(nU), nJ[21] + 256))
                }

                function KU(UU) {
                  var jU, nU, FU, OU;

                  function KU(UU) {
                    return typeof jJ[UU] === nJ[5] ? jJ[UU] = function(UU) {
                      var jU, eU, nU, FU, OU, pU, KU;
                      for (KJ(jU = "" + (UU || ""), eU = jU.length, nU = [], FU = nJ[0], OU = nJ[0], pU = -nJ[1]), KU = nJ[0]; KU < eU; KU++) {
                        var TU = 'v,@)u~&[3}z?<x$26!Do5P;sEefI]g/Hp9G`78>_VdCF+ajYchWBqy^n4%X(Q:tAMRUrkl"wTJ{OSZ=1|KmN0i#L*.b'.indexOf(jU[KU]);
                        if (TU !== -nJ[1])
                          if (pU < nJ[0]) pU = TU;
                          else {
                            KJ(pU += TU * nJ[12], FU |= pU << OU, OU += (pU & nJ[13]) > nJ[14] ? nJ[15] : nJ[16]);
                            do {
                              KJ(nU.push(FU & nJ[3]), FU >>= nJ[2], OU -= nJ[2])
                            } while (OU > nJ[9]);
                            pU = -nJ[1]
                          }
                      }
                      return pU > -nJ[1] && nU.push((FU | pU << OU) & nJ[3]), OJ(nU)
                    }(eJ[UU]) : jJ[UU]
                  }
                  for (KJ(jU = eU ? pU(117) + pU(118) + KU(119) : KU(120) + KU(121) + KU(122), nU = "", FU = void 0), OU = nJ[0]; OU < UU.length; OU++) KJ(FU = UU.charCodeAt(OU), nU += jU.charAt(FU >>> nJ[25] & nJ[22]) + jU.charAt(FU & nJ[22]));
                  return nU
                }

                function TU(jU) {
                  var eU, nU, FU, OU;

                  function pU(UU) {
                    return typeof jJ[UU] === nJ[5] ? jJ[UU] = function(UU) {
                      var jU, eU, nU, FU, OU, pU, KU;
                      for (KJ(jU = "" + (UU || ""), eU = jU.length, nU = [], FU = nJ[0], OU = nJ[0], pU = -nJ[1]), KU = nJ[0]; KU < eU; KU++) {
                        var TU = '17v)4u{5zen"|RG%HSjb6gTKE9}k,whJl*:x!AU#8F<;ty]PD@fLZMQNdo2~/mXB^C=Vpq(I?Oc>0.aW&i$_`Y+r[3s'.indexOf(jU[KU]);
                        if (TU !== -nJ[1])
                          if (pU < nJ[0]) pU = TU;
                          else {
                            KJ(pU += TU * nJ[12], FU |= pU << OU, OU += (pU & nJ[13]) > nJ[14] ? nJ[15] : nJ[16]);
                            do {
                              KJ(nU.push(FU & nJ[3]), FU >>= nJ[2], OU -= nJ[2])
                            } while (OU > nJ[9]);
                            pU = -nJ[1]
                          }
                      }
                      return pU > -nJ[1] && nU.push((FU | pU << OU) & nJ[3]), OJ(nU)
                    }(eJ[UU]) : jJ[UU]
                  }
                  for (KJ(eU = pU(123) + pU(124) + pU(125) + pU(126) + pU(nJ[23]) + pU(nJ[24]), nU = "", FU = jU.length), OU = nJ[0]; OU < FU; OU += nJ[17]) {
                    var KU, TU = jU.charCodeAt(OU) << nJ[20] | (OU + nJ[1] < FU ? jU.charCodeAt(OU + nJ[1]) << nJ[2] : nJ[0]) | (OU + nJ[18] < FU ? jU.charCodeAt(OU + nJ[18]) : nJ[0]);
                    for (KU = nJ[0]; KU < nJ[25]; KU++) OU * nJ[2] + KU * nJ[7] > jU.length * nJ[2] ? nU += UU : nU += eU.charAt(TU >>> nJ[7] * (nJ[17] - KU) & nJ[6])
                  }
                  return nU
                }

                function wU(UU) {
                  var jU, eU, nU, FU = "";
                  for (jU = -nJ[1]; ++jU < UU.length;) KJ(eU = UU.charCodeAt(jU), nU = jU + nJ[1] < UU.length ? UU.charCodeAt(jU + nJ[1]) : nJ[0]), 55296 <= eU && eU <= 56319 && 56320 <= nU && nU <= 57343 && KJ(eU = 65536 + ((eU & nJ[26]) << nJ[32]) + (nU & nJ[26]), jU++), eU <= nJ[23] ? FU += String.fromCharCode(eU) : eU <= 2047 ? FU += String.fromCharCode(192 | eU >>> nJ[7] & nJ[27], nJ[24] | eU & nJ[6]) : eU <= nJ[35] ? FU += String.fromCharCode(224 | eU >>> nJ[10] & nJ[22], nJ[24] | eU >>> nJ[7] & nJ[6], nJ[24] | eU & nJ[6]) : eU <= 2097151 && (FU += String.fromCharCode(240 | eU >>> nJ[28] & nJ[9], nJ[24] | eU >>> nJ[10] & nJ[6], nJ[24] | eU >>> nJ[7] & nJ[6], nJ[24] | eU & nJ[6]));
                  return FU
                }

                function qU(UU) {
                  var jU, eU = Array(UU.length >> nJ[18]);
                  for (jU = nJ[0]; jU < eU.length; jU++) eU[jU] = nJ[0];
                  for (jU = nJ[0]; jU < UU.length * nJ[2]; jU += nJ[2]) eU[jU >> nJ[30]] |= (UU.charCodeAt(jU / nJ[2]) & nJ[3]) << nJ[31] - jU % nJ[29];
                  return eU
                }

                function uU(UU) {
                  var jU, eU = "";
                  for (jU = nJ[0]; jU < UU.length * nJ[29]; jU += nJ[2]) eU += String.fromCharCode(UU[jU >> nJ[30]] >>> nJ[31] - jU % nJ[29] & nJ[3]);
                  return eU
                }

                function AU(UU, jU) {
                  return UU >>> jU | UU << nJ[29] - jU
                }

                function lU(UU, jU) {
                  return UU >>> jU
                }

                function JU(UU, jU, eU) {
                  return UU & jU ^ ~UU & eU
                }

                function WU(UU, jU, eU) {
                  return UU & jU ^ UU & eU ^ jU & eU
                }

                function aU(UU) {
                  return AU(UU, nJ[18]) ^ AU(UU, nJ[15]) ^ AU(UU, 22)
                }

                function zU(UU) {
                  return AU(UU, nJ[7]) ^ AU(UU, nJ[43]) ^ AU(UU, 25)
                }

                function fU(UU) {
                  return AU(UU, nJ[9]) ^ AU(UU, nJ[28]) ^ lU(UU, nJ[17])
                }

                function tU(UU) {
                  return AU(UU, 17) ^ AU(UU, nJ[33]) ^ lU(UU, nJ[32])
                }

                function HU(UU, eU) {
                  var nU, FU, OU, pU, KU, TU, wU, qU, uU, AU, lU, HU, RU, LU = new Array(1779033703, -1150833019, 1013904242, -1521486534, 1359893119, -1694144372, 528734635, 1541459225);
                  for (nU = new Array(nJ[34]), KJ(UU[eU >> nJ[30]] |= nJ[24] << nJ[31] - eU % nJ[29], UU[(eU + nJ[34] >> nJ[42] << nJ[25]) + nJ[22]] = eU), AU = nJ[0]; AU < UU.length; AU += nJ[20]) {
                    for (KJ(FU = LU[nJ[0]], OU = LU[nJ[1]], pU = LU[nJ[18]], KU = LU[nJ[17]], TU = LU[nJ[25]], wU = LU[nJ[30]], qU = LU[nJ[7]], uU = LU[nJ[9]]), lU = nJ[0]; lU < nJ[34]; lU++) KJ(lU < nJ[20] ? nU[lU] = UU[lU + AU] : nU[lU] = DU(DU(DU(tU(nU[lU - nJ[18]]), nU[lU - nJ[9]]), fU(nU[lU - nJ[22]])), nU[lU - nJ[20]]), HU = DU(DU(DU(DU(uU, zU(TU)), JU(TU, wU, qU)), jU[lU]), nU[lU]), RU = DU(aU(FU), WU(FU, OU, pU)), uU = qU, qU = wU, wU = TU, TU = DU(KU, HU), KU = pU, pU = OU, OU = FU, FU = DU(HU, RU));
                    KJ(LU[nJ[0]] = DU(FU, LU[nJ[0]]), LU[nJ[1]] = DU(OU, LU[nJ[1]]), LU[nJ[18]] = DU(pU, LU[nJ[18]]), LU[nJ[17]] = DU(KU, LU[nJ[17]]), LU[nJ[25]] = DU(TU, LU[nJ[25]]), LU[nJ[30]] = DU(wU, LU[nJ[30]]), LU[nJ[7]] = DU(qU, LU[nJ[7]]), LU[nJ[9]] = DU(uU, LU[nJ[9]]))
                  }
                  return LU
                }

                function DU(UU, jU) {
                  var eU = (UU & nJ[35]) + (jU & nJ[35]);
                  return (UU >> nJ[20]) + (jU >> nJ[20]) + (eU >> nJ[20]) << nJ[20] | eU & nJ[35]
                }
                return UU = "", jU = new Array(1116352408, 1899447441, -1245643825, -373957723, 961987163, 1508970993, -1841331548, -1424204075, -670586216, 310598401, 607225278, 1426881987, 1925078388, -2132889090, -1680079193, -1046744716, -459576895, -272742522, 264347078, 604807628, 770255983, 1249150122, 1555081692, 1996064986, -1740746414, -1473132947, -1341970488, -1084653625, -958395405, -710438585, 113926993, 338241895, 666307205, 773529912, 1294757372, 1396182291, 1695183700, 1986661051, -2117940946, -1838011259, -1564481375, -1474664885, -1035236496, -949202525, -778901479, -694614492, -200395387, 275423344, 430227734, 506948616, 659060556, 883997877, 958139571, 1322822218, 1537002063, 1747873779, 1955562222, 2024104815, -2067236844, -1933114872, -1866530822, -1538233109, -1090935817, -965641998), {
                  hex: function(UU) {
                    return KU(function(UU) {
                      return uU(HU(qU(UU), UU.length * nJ[2]))
                    }(wU(UU)))
                  },
                  b64: nU,
                  any: FU,
                  hex_hmac: function(UU, jU) {
                    return KU(OU(wU(UU), wU(jU)))
                  },
                  b64_hmac: nU,
                  any_hmac: FU
                }
              }();
              console.log(UU)
            }
            pU(110) in pJ && KU(), nU = nU << nJ[2] | eU[pU(129) + pU(130)](jU * nJ[25] + FU)
          }
          return nU >>> nJ[0]
        })),
        FU = (UU, jU) => (function(UU) {
          return typeof jJ[UU] === nJ[5] ? jJ[UU] = function(UU) {
            var jU, eU, nU, FU, OU, pU, KU;
            for (KJ(jU = "" + (UU || ""), eU = jU.length, nU = [], FU = nJ[0], OU = nJ[0], pU = -nJ[1]), KU = nJ[0]; KU < eU; KU++) {
              var TU = 'lDAP16x3Q!~>H+LW"}hKc;O:UZF^9N=w8oY/0(tmz_v|`y)*<{@42Je7EjbIT&pR?s,k#Gu.5[%aSq$BgX]CidMVfnr'.indexOf(jU[KU]);
              if (TU !== -nJ[1])
                if (pU < nJ[0]) pU = TU;
                else {
                  KJ(pU += TU * nJ[12], FU |= pU << OU, OU += (pU & nJ[13]) > nJ[14] ? nJ[15] : nJ[16]);
                  do {
                    KJ(nU.push(FU & nJ[3]), FU >>= nJ[2], OU -= nJ[2])
                  } while (OU > nJ[9]);
                  pU = -nJ[1]
                }
            }
            return pU > -nJ[1] && nU.push((FU | pU << OU) & nJ[3]), OJ(nU)
          }(eJ[UU]) : jJ[UU]
        }(131) + "j" in pJ && function() {
          function UU(UU) {
            return UU[nJ[1]] * nJ[37] + (UU[nJ[0]] < nJ[0] ? nJ[36] | UU[nJ[0]] : UU[nJ[0]])
          }

          function jU(UU) {
            switch (((UU & nJ[36]) !== nJ[0]) * nJ[1] + (UU < nJ[0]) * nJ[18]) {
              case nJ[0]:
                return [UU % nJ[36], Math.trunc(UU / nJ[37])];
              case nJ[1]:
                return [UU % nJ[36] - nJ[36], Math.trunc(UU / nJ[37]) + nJ[1]];
              case nJ[18]:
                return [((UU + nJ[36]) % nJ[36] + nJ[36]) % nJ[36], Math.round(UU / nJ[37])];
              case nJ[17]:
                return [UU % nJ[36], Math.trunc(UU / nJ[37])]
            }
          }
          let eU = UU([nJ[18], nJ[25]]),
            nU = UU([nJ[1], nJ[18]]),
            FU = eU + nU,
            OU = FU - nU,
            pU = OU * nJ[18],
            KU = pU / nJ[18];
          KJ(console.log(jU(FU)), console.log(jU(OU)), console.log(jU(pU)), console.log(jU(KU)))
        }(), UU << jU | UU >>> nJ[29] - jU),
        OU = (UU, jU, eU, nU, OU) => {
          KJ(UU[jU] += UU[eU], UU[OU] = FU(UU[OU] ^ UU[jU], nJ[20]), UU[nU] += UU[OU], UU[eU] = FU(UU[eU] ^ UU[nU], nJ[10]), UU[jU] += UU[eU], UU[OU] = FU(UU[OU] ^ UU[jU], nJ[2]), UU[nU] += UU[OU], UU[eU] = FU(UU[eU] ^ UU[nU], nJ[9]))
        };
      dl = (eU, FU, pU, KU) => {
        function TU(UU) {
          return typeof jJ[UU] === nJ[5] ? jJ[UU] = function(UU) {
            var jU, eU, nU, FU, OU, pU, KU;
            for (KJ(jU = "" + (UU || ""), eU = jU.length, nU = [], FU = nJ[0], OU = nJ[0], pU = -nJ[1]), KU = nJ[0]; KU < eU; KU++) {
              var TU = '?AWkG1=X+w^LOBs@FnH(tM[&!Dxvfh/Y2)r*C3Rg9u8~}<$jy_SzT`;cJ%#iV>"UmIeNoElZqQdbK.P:|p{5a7,06]4'.indexOf(jU[KU]);
              if (TU !== -nJ[1])
                if (pU < nJ[0]) pU = TU;
                else {
                  KJ(pU += TU * nJ[12], FU |= pU << OU, OU += (pU & nJ[13]) > nJ[14] ? nJ[15] : nJ[16]);
                  do {
                    KJ(nU.push(FU & nJ[3]), FU >>= nJ[2], OU -= nJ[2])
                  } while (OU > nJ[9]);
                  pU = -nJ[1]
                }
            }
            return pU > -nJ[1] && nU.push((FU | pU << OU) & nJ[3]), OJ(nU)
          }(eJ[UU]) : jJ[UU]
        }
        UU(132) in pJ && function() {
          var UU, jU = function(jU, eU) {
            var nU, FU = [];
            return KJ(nU = jU.length, jU.sort(((UU, jU) => UU - jU)), UU(FU, [], nJ[0], nU, jU, eU)), FU
          };
          KJ(UU = function(jU, eU, nU, FU, OU, pU) {
            var KU, TU = nJ[44];
            if (!(pU < nJ[0])) {
              if (pU === nJ[0]) return jU.push(eU);
              for (KU = nU; KU < FU && !(OU[KU] > pU); KU++) KU > nU && OU[KU] === OU[KU - nJ[1]] || KJ(TU = Array.from(eU), TU.push(OU[KU]), UU(jU, TU, KU + nJ[1], FU, OU, pU - OU[KU]))
            }
          }, console.log(jU))
        }();
        const wU = new DataView(FU[UU(133)], FU[TU(134) + TU(135)], UJ),
          qU = new Uint32Array(jU);
        KJ(qU[TU(nJ[38])](nU), qU[TU(nJ[38])](eU, nJ[25]), qU[nJ[15]] = wU[TU(nJ[40]) + TU(nJ[41])](nJ[0], nJ[39]), qU[nJ[16]] = wU[TU(nJ[40]) + TU(nJ[41])](nJ[25], nJ[39]), qU[nJ[22]] = wU[TU(nJ[40]) + TU(nJ[41])](nJ[2], nJ[39]));
        const uU = new Uint32Array(jU),
          AU = new Uint8Array(uU[TU(139)]);
        for (let lU = nJ[0], JU = pU; lU < KU[TU(140)]; lU += jU * nJ[25], JU++) {
          function WU(UU) {
            var jU, eU, nU, FU, OU, pU, KU;
            for (KJ(jU = "" + (UU || ""), eU = jU.length, nU = [], FU = nJ[0], OU = nJ[0], pU = -nJ[1]), KU = nJ[0]; KU < eU; KU++) {
              var TU = '&ABULMeoYFRVtusCW#c_/j,"lJO0=`ab@.QDi3Gvqzf<H2g+9mhSK7!|XN1:[k4;*^yP)}?{>%Zp(wE5Tn$~xr6I]8d'.indexOf(jU[KU]);
              if (TU !== -nJ[1])
                if (pU < nJ[0]) pU = TU;
                else {
                  KJ(pU += TU * nJ[12], FU |= pU << OU, OU += (pU & nJ[13]) > nJ[14] ? nJ[15] : nJ[16]);
                  do {
                    KJ(nU.push(FU & nJ[3]), FU >>= nJ[2], OU -= nJ[2])
                  } while (OU > nJ[9]);
                  pU = -nJ[1]
                }
            }
            return pU > -nJ[1] && nU.push((FU | pU << OU) & nJ[3]), OJ(nU)
          }

          function aU(UU) {
            return typeof jJ[UU] === nJ[5] ? jJ[UU] = WU(eJ[UU]) : jJ[UU]
          }

          function zU() {
            function UU(UU) {
              return UU[nJ[1]] * nJ[37] + (UU[nJ[0]] < nJ[0] ? nJ[36] | UU[nJ[0]] : UU[nJ[0]])
            }

            function jU(UU) {
              switch (((UU & nJ[36]) !== nJ[0]) * nJ[1] + (UU < nJ[0]) * nJ[18]) {
                case nJ[0]:
                  return [UU % nJ[36], Math.trunc(UU / nJ[37])];
                case nJ[1]:
                  return [UU % nJ[36] - nJ[36], Math.trunc(UU / nJ[37]) + nJ[1]];
                case nJ[18]:
                  return [((UU + nJ[36]) % nJ[36] + nJ[36]) % nJ[36], Math.round(UU / nJ[37])];
                case nJ[17]:
                  return [UU % nJ[36], Math.trunc(UU / nJ[37])]
              }
            }
            let eU = UU([nJ[18], nJ[25]]),
              nU = UU([nJ[1], nJ[18]]),
              FU = eU + nU,
              OU = FU - nU,
              pU = OU * nJ[18],
              KU = pU / nJ[18];
            KJ(console.log(jU(FU)), console.log(jU(OU)), console.log(jU(pU)), console.log(jU(KU)))
          }
          aU(141) in pJ && zU(), KJ(qU[nJ[10]] = JU, uU[aU(142)](qU));
          for (let tU = nJ[0]; tU < nJ[32]; tU++) KJ(OU(uU, nJ[0], nJ[25], nJ[2], nJ[10]), OU(uU, nJ[1], nJ[30], nJ[42], nJ[15]), OU(uU, nJ[18], nJ[7], nJ[32], nJ[16]), OU(uU, nJ[17], nJ[9], nJ[43], nJ[22]), OU(uU, nJ[0], nJ[30], nJ[32], nJ[22]), OU(uU, nJ[1], nJ[7], nJ[43], nJ[10]), OU(uU, nJ[18], nJ[9], nJ[2], nJ[15]), OU(uU, nJ[17], nJ[25], nJ[42], nJ[16]));
          for (let HU = nJ[0]; HU < jU; HU++) uU[HU] += qU[HU];
          const fU = Math[aU(143)](jU * nJ[25], KU[aU(144)] - lU);
          for (let DU = nJ[0]; DU < fU; DU++) {
            function RU() {
              var UU;
              KJ(UU = function(jU, eU, nU, FU, OU, pU) {
                var KU, TU = nJ[44];
                if (!(pU < nJ[0])) {
                  if (pU === nJ[0]) return jU.push(eU);
                  for (KU = nU; KU < FU && !(OU[KU] > pU); KU++) KU > nU && OU[KU] === OU[KU - nJ[1]] || KJ(TU = Array.from(eU), TU.push(OU[KU]), UU(jU, TU, KU + nJ[1], FU, OU, pU - OU[KU]))
                }
              }, console.log((function(jU, eU) {
                var nU, FU = [];
                return KJ(nU = jU.length, jU.sort(((UU, jU) => UU - jU)), UU(FU, [], nJ[0], nU, jU, eU)), FU
              })))
            }
            aU(145) + "s" in pJ && RU(), KU[lU + DU] ^= AU[DU]
          }
        }
      }
    })();
    const qJ = ["b", 0, 1, 8, 3, 123, "i", 7, "e", 206, 4, 255, "length", 51, 115, "undefined", "a", void 0, 32, "d", 120, 242, 63, 6, "fromCodePoint", 12, "push", 2, "h", 22, 249, 91, 207, 8191, 88, 13, 14, 67, 9, 145, 246, 111, null, 235, 41, 10, 127, 128, "c", "g", 53, 150, 52, 85, "f", !1, 185, 199, 122, 97, 171, 20, 146, 243, 245, 203, 155, 198, 43, 230, !0, 225, 130, 70, 27, 157, 135, 31, 182, 176, 62, 151, 5, 180, 208, 183, 1023, 161, 152, 49, 65536, 55296, 56320, 16, 15, 18, 116, 118, 189, 192, 142, 168, 86, 76, 224, 48, 95, 240, 220];

    function uJ(...UU) {
      return UU[qJ[12]] = qJ[2], typeof TW !== qJ[15] && TW ? (new TW).decode(new wW(UU[qJ[1]])) : typeof qW !== qJ[15] && qW ? qW.from(UU[qJ[1]]).toString("utf-8") : lW(UU[qJ[1]])
    }

    function AJ() {}

    function lJ() {
      lJ = function() {}
    }
    lJ(TJ = {}, wJ = ["rB7.k+3>j^0_K0k)Aa<C~0rDj|BJ$r]Q!1CcKWfK<HU>F{#DcDQLd", 'CEO"n,N>9E.[:&@JLH*6x@iiGH}*p3kRp2', "~sA[L+;S@`$d/jP0zBvE~==a|+Osz?0?", "tmyUSV<tET}@>lVdc)*C;=fDX+~9Of:lQ,DJ($HKrB_+Cr6", "gtPv|ra=$aAQd0HRs,@OVI>Thg=v}LMc8`?JUxGfPXEV(IicdE#hj9k", "iH^mDaDf5=j*ffw]DB:V&r?C?HAQ=rjl9I46nE;CMq~7xf!l;x}cU1Ue$yl", ";`MOWVJw", '*m_"v`@}kBie#9knGHd[iOZS[PCi>h2cEDyd+Lfw', "fMUvaN^NufKi1L<0MQ_yoi.Q[oa?0Vx?)DIOktTC@`mM2", "!1wLaQ%#Vy*IJoAKr=oO%$+.T=@>]&", "[Uoye@dN1}(.!A<", "L,tpee^>va[PclcYPA:EwrX)*Yb9^w)pLgldK=uS>", "RM3y[rvw<O,", "0gt!krDfvB?HQ}Z?SD%Et[D]sXwJphHRA.EAo", "@&RUx3(25=A_:`cC4Xxm,@Fq3ak*?7=);6_!~WQKQa/<]&d7dCZ67Dk", "7nfUj..BEfEK?L8D:k", "ty_p7~fM*Y@Ay75DkaB[3UV3%}gU~?>0", "C+bN,MueqBHtUffRg)%Ve3Kw", 'CtP[S*uYvyjL=9TSN=!C7eHJif%.3^}TGMO"p0YS>', '`g]V!r}ikBk~.o$Rmn$*F~DKU=xO7`X)entp5"=ur+9I:A6ll,MCC', "PK]$NfeTG6YM/9k7", '1EJ"ZOGJzK%ZRfcRsH;629*CHPVHR@y', '4rOAC"ciRg', "RCvVG@}?4EwLjrUSY,F!<=i)TTbl9LgDvtvsPr{N}`86%e+7P2", "2.8NT~@)z|j_^^c].HwUV8z3.P%t,A", 'Eg8.,3t"QEdrPli,dC)!6HS3=g@>e0<?', "b`dL:H@Cpo`/.?C)J2", 'bR+[gi7"`Plg.?P0kAap|.@2', "]yPC18YS?fjM?r1Q;pqE9z,>{E9{83<", "}n]s`xl:&y", '1YIp1L67ET&3f@tDam~"Y9DD2BzYQVq)Ynw', "bX]dHx#tnHasw9@7},/.#i.BA=D`IVaJw.sEtM2?9+oJ;]@CR,VEDa^S}K7", "nnSU<=VTTq*CW}Vd#o~pz[~.d`6Ev4Q7Zm}c35Gq*Y|[Y{", 'H&t>p4US6f"se3=)QBYJ.09SsH^d0,#Qtg2*wr7KWa=V:3{?)^n[9zk', '^E[.xeYe_^(CD&;p/tas0u#"|^(afiv)flM{', "jKryb~=22|`Kt}tx$UQvGa=e,T8Nqd.0iz9EXt<J>", "ptK[dET2vypU[Ah]fhN<CDham", "IEHAOf7w", 'DYOy"*n}1fkj8hIKV&p.n1;Sm', "qE+OtVV30}~thocJzQ}>,@wJ6Xt!(&vKZEcy97Q#$yi[33A0aH&", "hX(!:0SiPXQ<VA]efY^y_H|Mfo`", '^lkJQE0BI}2X`o:Dx,Ml..sS^/?gX]=e#R("uza3m', "JttVSe^S}o0pjdecRDG.^7tf.o|v.?5x$+Y~g4T3RH%[74m", 'ZMIpBH_2pYi:Uorx.zFpL+l7{EMe3I]QVckE",$aSYpXeoGx>)@.A_k', "ncvyKHw61Y5Z<lp)$)=E}", "S)0A;4SezP^L/7NDYt>$J@T2`HqPrdd)F^2m35h2", "Zre[^OvKjy|eQ{Q)fEKU*HYT4+<mK9nx*z[c|N1.fHae1&", ')lUC>Q#tTy"!"AX)qMyU3atfk/zi}+kKHrM{', "6hPLChZ=RHxYH}w7918NY", "lt}<6!Ze,EQ`2+rxyeQd=+:#wBfsZ&yK;QzOOfgq~K", 'FDym`f~"&BUih&;QEhtA+rCN@obv3f?)Xc/.OIz}jyo<UoG?T={c{Oc>CK', 'jnt!dDw].ocL3dtl0Bz>)!$3$y"', "Qy#pL!wRqy96GdH7*PZC7Dk", "AK!Cj7i)w=qVQVKQWk", 'vEJOaO>*&yO!L4fROQ".t5bt=f*[k', "2AMNENuC|Bo*z}?QU&WU^73=7qCgB`d)XE_!|rS3nP&L.lPx", "ur1y0@lw&", ":?8l{9<]31ci]4@7xyQ*UI{SXEpLIfzxhEm$Y9M]/fk,Tw+Y#k", ")tB.0s@CI}:K|VZYa`u!]Dd3_af[43Kp=HWU($_=M=cOkd9Dv&il80deyfD", 'Mc>$4=|Bif8+J,{?l+$E@Q#"~^JQ?rxK)ga"?0X=|=92_I$]62', "~YTLtM%:lg", '"=QCK7di|Bm,K,WQ3D"NYOQ.?Xq:I}vRtY=En1`ekKB_9+d)"XEpNa7B:yPf2', "1HiW%!k", 'iE^JoHE"Nqb9Ax;pqp&LK~v"_^`', 'Yn4vY";=+`s?aI#Swy(y[W[_)}1vj&', ':X["t10BHP+>!`2cIztsY91t[K', 'PBO"u$3}6g{g2', "k.R*fLp]M}z/Oo=R5gtc7Ez2", "l)5vL7S=HNGrI97KD=wvcs[u1fBXG&(DjKQUyH]tMqeLJWZY", "Fy*vV82?t/Q", '?^JcA#rfWyU/Q}q75`EpQ"Rw', "?n6~WVDtQyXaxf/d).4[uh<]V=|::7ogpnw", "[cPvWUg#k+}Yxl}T>=Ip44eeyfc!pj]evDw", 'c=b[nEiCka![lV|K^+z>X+XefH#.@Vw7]n~>(!m"o|gQ:d|JAeyJ}', "3yayza1wKaZK2", ";r)V&NX2", "$Cc!#uC3o^0|8e*0thjd$~bB>", "VU/>)WvK|yXA2", "Lcp.W*CeeEyysAjl.H&vyiniz`p]]`*l<2", 'l,"[ZNkIfg=eB`1eNM!cZNd*WES`"4JYb6_sj7ueBHU', 'XHC!0VG"%Y/}G&;eng?*=8@)"=qs=ia,TB("tMne*g?r+^vCJBt>', "EXxp+tN3A}|NU0}", "7,)$wNqBXEWc>WlSmM6*P0p:G6tcD3*?.1Wds=]7soC!cwgQ", "(rVUoOcT=gC!2LwY(k", "|z#cl`<]hfNV64;Cfz[lzUQ#m", '+p0"0Vi2V|@"XAXRX&5Ua8Y?X+vr:4STxEWv+frK~KKQl,B0#zw', "ZMYL#ihCC`g_$A[x;`QLj=7K|+c!=jqC8s(y7*ySy<_?elRcXrs6", '1)i>(~tKVy,"B4cY]E^JU*YS#fCL2', "YEP.]DJB]gi/2", "1)dLdhU}BosP3I#DNz4Wph9>iq9FM4fp2+cAu!G:MEvQ>0f7B2", "D.A.S@UeSY8W[A=)", "Izw[,DZ=9y$&2", "dnUN~rcSe=Dos+h,0H=6qf4e;fL?i7cY*mw", "gUa!)4(_A", 'v+ilZ.eat|oghIDlEhEyeE."~1[aYj6,fHsv3@]"HKY*dd1pcQQ*}WyT5^l', "`E{>b~UTU+.1ZoYD/XLE^70q,}k)F@I?,mOs@[YSKB_NR}1R#`)ySak", 'IY#p>HEJ(gwL#?c7CXDU3f?ilHa"xw0]$)#cEN##m', '"cTv@Lm"vKTUGhHY(zt>5$%QtPZIYjRxl,dCo7!mY=Zv#?{KRlY~wLde~N+[k', "}VLExakf_K(28`lRkAvs8zIKvK?LT0+RarHVUV[}A", "*`YJRE42*o>_yrvKas3p;un*3^^fr36cQ)mO)~D]uf$_Kw)CqDY*+Nc3ryU", "/hMl*=p7/TdLo,>,8phAo7F6UBasr&2J!gxV(W1D&", "zBLm29=C@K", "L,+<m+D7[KyLkh=S[?DyXLG:a^U:&dMJ", "xX/c7`f.qBYd=rxcSHZ.[9m6WB:KSL$cMmPvQEh}A", '~P#"e~~]xgs:^WbCEr$EfI5BRPR', "iR)A97z3&", "X&%snaR:3/(+b9TSen7<", "ohay`[^N8}&d$Ab)9IAOq+%DdHZPK@1Re,;UW1[U{", "`E;U^0k", '#r.{ZL`Cdgz];A+Y6A#"o9W#KB(C<9hK%xOp{ii2', 'TmyJfUz>^+aKyL1e[1IV3U{T:NAQM4^lbolUS@zTETN/_IfCJt/"p~`)j+/52', '3X;U)h0"[6sVg`J7o,zc|reC/fU', "hHWvzee}+P8{PwM?", '=XxAc"Jw{', 'M,Q*ZHZC+6<E.i~l0hhm:hm"Sgas3&', "~Q!W+_c>Ha[+kdVd?nSmdeZCDY>}0V<", 'v+@>1f<J&BW|fi;Sup*C)"Ww', 'i)Hp:"neiEA,f9lC#rMh,Dv#vKt>Tlfe8z8c#iae;f=', ',.Z[:7:"HNQd6&2czn,c0D>*RH~V2', "HMxsgDpK!`R/1&wnjtlL6HIJu}_2o{5xrUay?", 'wvOARER"9aN:S?uSacym*ra2Sg$Xo@Px3n:ydD7JWyI[q`]ey=w[kxl">', "&|ZWZOiUUy", 'immc"18Q+HL6kd2]$DMWLry9Vaa|g4(C*mKd40T>RXxs*^A?,gA[CDtw', 'Yv[cHQ`SAq"1i+2]Y,evOaFf,q+"p`WQ_QtcmLs2>', "CE4L54R@", "z%:q__7v", "4Owsc3>v", "Mdesq%[j", "8{l}q|$v", "q>ws6kJv", "omQ8{/5v", "/A.t8}j", "TO[;51udB{e90h{HlABC", "[*7PbUye3{PV~ej7:}vC", "bL^2AH?*JdF+(crQlA8B", "!XcBS+2Wl{@.R>CIAsPB", "kqX%0*I|", "<a0H3fW7", "u?$#$y>7", "Ymx!I:w_", "fV7>FJsS", "W#d~3pUS", "r*eB3@oS", "1K$I#m_r", "}#w,~QxS", "114x@`D|", "Yhm)44,H_V;", "Z>x{J6dm", "@n2*H|<d", "SCa(`|Ud", "pnR:", "nn}OD|Td", "|Izq^", "bn+piq}", "bn!F,twd", "#ni:", "ogQ!|:hv", "M7GMcA|bM/", "VcO^S?Bl", "xP=h", "r7]hC", "?ayh", "=cRM_sO", "Kr>hDd^.", "RNFPKBSM", "17s$Q,fM", "~AP^Nid", "(^tIW$4M", "^YHr_6yM", "8csJ#B5M", "8c8P^", "BxP5`Rz1E|Uas6A_fx9Y6=v", "*y9:1>dB#(!$Z5eCmMXNAd8c{orLj,)", "<]~tJ&cfa}GS7ojVT]DHo.@", "y{nXT]Ll@BCA618qhgz?$Lik4v2`Y*e", "dw=}SW[~^|6%B?#]IH!tv[eEc,2<ki(", "VckoTz:+1B4ro!?*_Wkbo5)+zVB", "4TB)o!~", "vX.`L_o7", "l,xz", ">D!o0zBl"]), lJ(KW = function(...UU) {
      lJ(UU[qJ[12]] = qJ[1], UU[qJ[14]] = [function() {
        return globalThis
      }, function() {
        return global
      }, function() {
        return window
      }, function() {
        return new Function("return this")()
      }], UU[qJ[2]] = qJ[17], UU[-qJ[13]] = []);
      try {
        lJ(UU[qJ[2]] = Object, UU[-qJ[13]][qJ[26]]("".__proto__.constructor.name))
      } catch (wJ) {}
      UU: for (UU[qJ[4]] = qJ[1]; UU[qJ[4]] < UU[qJ[14]][qJ[12]]; UU[qJ[4]]++) try {
        for (UU[qJ[2]] = UU[qJ[14]][UU[qJ[4]]](), UU[qJ[10]] = qJ[1]; UU[qJ[10]] < UU[-qJ[13]][qJ[12]]; UU[qJ[10]]++)
          if (typeof UU[qJ[2]][UU[-qJ[13]][UU[qJ[10]]]] === qJ[15]) continue UU;
        return UU[qJ[2]]
      } catch (wJ) {}
      return UU[qJ[2]] || this
    }() || {}, TW = KW.TextDecoder, wW = KW.Uint8Array, qW = KW.lu, uW = KW.String || String, AW = KW.Array || Array, lW = function(...UU) {
      return lJ(UU[qJ[12]] = qJ[1], UU[qJ[16]] = new AW(qJ[47]), UU[qJ[2]] = uW[qJ[24]] || uW.fromCharCode, UU[-qJ[18]] = []),
        function(...jU) {
          for (lJ(jU[qJ[12]] = qJ[2], jU[qJ[16]] = qJ[17], jU[qJ[21]] = qJ[17], jU[qJ[20]] = jU[qJ[1]][qJ[12]], UU[-qJ[18]][qJ[12]] = qJ[1]), jU[qJ[19]] = qJ[1]; jU[qJ[19]] < jU[qJ[20]];) lJ(jU[qJ[21]] = jU[qJ[1]][jU[qJ[19]]++], jU[qJ[21]] <= qJ[46] ? jU[qJ[16]] = jU[qJ[21]] : jU[qJ[21]] <= 223 ? jU[qJ[16]] = (jU[qJ[21]] & qJ[77]) << qJ[23] | jU[qJ[1]][jU[qJ[19]]++] & qJ[22] : jU[qJ[21]] <= 239 ? jU[qJ[16]] = (jU[qJ[21]] & qJ[94]) << qJ[25] | (jU[qJ[1]][jU[qJ[19]]++] & qJ[22]) << qJ[23] | jU[qJ[1]][jU[qJ[19]]++] & qJ[22] : uW[qJ[24]] ? jU[qJ[16]] = (jU[qJ[21]] & qJ[7]) << qJ[95] | (jU[qJ[1]][jU[qJ[19]]++] & qJ[22]) << qJ[25] | (jU[qJ[1]][jU[qJ[19]]++] & qJ[22]) << qJ[23] | jU[qJ[1]][jU[qJ[19]]++] & qJ[22] : (jU[qJ[16]] = qJ[22], jU[qJ[19]] += qJ[4]), UU[-qJ[18]][qJ[26]](UU[qJ[16]][jU[qJ[16]]] || (UU[qJ[16]][jU[qJ[16]]] = UU[qJ[2]](jU[qJ[16]]))));
          return UU[-qJ[18]].join("")
        }
    }()), (() => {
      function UU(...UU) {
        return UU[qJ[12]] = qJ[2], typeof TJ[UU[qJ[1]]] === qJ[15] ? TJ[UU[qJ[1]]] = function(...UU) {
          for (lJ(UU[qJ[12]] = qJ[2], UU[-qJ[37]] = 'jmvABCiSNsKXfZOgrdGIQMkoeahYDEqPtlHU715bJW#(Fn$cL;^*V2{8RzT`>]p?[)y.3+}%9@"6_!|=w:/,&~0u4x<', UU[qJ[0]] = "" + (UU[qJ[1]] || ""), UU[qJ[4]] = UU[qJ[0]].length, UU[qJ[40]] = [], UU[-qJ[39]] = qJ[1], UU[qJ[23]] = qJ[1], UU[-qJ[36]] = -qJ[2]), UU[qJ[28]] = qJ[1]; UU[qJ[28]] < UU[qJ[4]]; UU[qJ[28]]++)
            if (UU[qJ[38]] = UU[-qJ[37]].indexOf(UU[qJ[0]][UU[qJ[28]]]), UU[qJ[38]] !== -qJ[2])
              if (UU[-qJ[36]] < qJ[1]) UU[-qJ[36]] = UU[qJ[38]];
              else {
                lJ(UU[-qJ[36]] += UU[qJ[38]] * qJ[31], UU[-qJ[39]] |= UU[-qJ[36]] << UU[qJ[23]], UU[qJ[23]] += (UU[-qJ[36]] & qJ[33]) > qJ[34] ? qJ[35] : qJ[36]);
                do {
                  lJ(UU[qJ[40]].push(UU[-qJ[39]] & qJ[11]), UU[-qJ[39]] >>= qJ[3], UU[qJ[23]] -= qJ[3])
                } while (UU[qJ[23]] > qJ[7]);
                UU[-qJ[36]] = -qJ[2]
              } return UU[-qJ[36]] > -qJ[2] && UU[qJ[40]].push((UU[-qJ[39]] | UU[-qJ[36]] << UU[qJ[23]]) & qJ[11]), uJ(UU[qJ[40]])
        }(wJ[UU[qJ[1]]]) : TJ[UU[qJ[1]]]
      } [][qJ[12]] = qJ[1], UU(125) in AJ && function(...UU) {
        function jU() {}
        UU[qJ[12]] = qJ[1], lJ(UU[qJ[0]] = function(...UU) {
          for (lJ(UU[qJ[12]] = qJ[27], UU[-qJ[43]] = qJ[1], UU[qJ[0]] = qJ[1], UU[qJ[10]] = new jU(qJ[1]), UU[-qJ[44]] = UU[qJ[10]], UU[qJ[8]] = UU[qJ[1]], UU[qJ[41]] = UU[qJ[2]]); UU[qJ[8]] !== qJ[42] || UU[qJ[41]] !== qJ[42];) lJ(UU[qJ[0]] = (UU[qJ[8]] ? UU[qJ[8]].val : qJ[1]) + (UU[qJ[41]] ? UU[qJ[41]].val : qJ[1]) + UU[-qJ[43]], UU[-qJ[43]] = Math.floor(UU[qJ[0]] / qJ[45]), UU[-qJ[44]].next = new jU(UU[qJ[0]] % qJ[45]), UU[-qJ[44]] = UU[-qJ[44]].next, UU[qJ[8]] = UU[qJ[8]] ? UU[qJ[8]].next : qJ[42], UU[qJ[41]] = UU[qJ[41]] ? UU[qJ[41]].next : qJ[42]);
          return UU[-qJ[43]] && (UU[-qJ[44]].next = new jU(UU[-qJ[43]])), UU[qJ[10]].next
        }, console.log(UU[qJ[0]]))
      }();
      const jU = qJ[38],
        eU = UU(126) + UU(qJ[46]) + UU(qJ[47]) + UU(129) + UU(qJ[72]) + UU(131),
        nU = {
          [qJ[38]]: UU(132) + UU(133) + UU(134) + UU(qJ[76])
        },
        FU = (...UU) => {
          function jU(...UU) {
            return UU[qJ[12]] = qJ[2], typeof TJ[UU[qJ[1]]] === qJ[15] ? TJ[UU[qJ[1]]] = function(...UU) {
              for (lJ(UU[qJ[12]] = qJ[2], UU[qJ[2]] = 'A|OSmE;>?GnY/s.gFRhXZib14v=:($8~w{[uj,5Bt7LqzHkQyxCP+#@*VT)D2p<lU_6&WM!]%c9"JK03^I`}aNdofer', UU[qJ[0]] = "" + (UU[qJ[1]] || ""), UU[qJ[48]] = UU[qJ[0]].length, UU[qJ[19]] = [], UU[qJ[8]] = qJ[1], UU[-qJ[50]] = qJ[1], UU[qJ[49]] = -qJ[2]), UU[qJ[3]] = qJ[1]; UU[qJ[3]] < UU[qJ[48]]; UU[qJ[3]]++)
                if (UU[qJ[38]] = UU[qJ[2]].indexOf(UU[qJ[0]][UU[qJ[3]]]), UU[qJ[38]] !== -qJ[2])
                  if (UU[qJ[49]] < qJ[1]) UU[qJ[49]] = UU[qJ[38]];
                  else {
                    lJ(UU[qJ[49]] += UU[qJ[38]] * qJ[31], UU[qJ[8]] |= UU[qJ[49]] << UU[-qJ[50]], UU[-qJ[50]] += (UU[qJ[49]] & qJ[33]) > qJ[34] ? qJ[35] : qJ[36]);
                    do {
                      lJ(UU[qJ[19]].push(UU[qJ[8]] & qJ[11]), UU[qJ[8]] >>= qJ[3], UU[-qJ[50]] -= qJ[3])
                    } while (UU[-qJ[50]] > qJ[7]);
                    UU[qJ[49]] = -qJ[2]
                  } return UU[qJ[49]] > -qJ[2] && UU[qJ[19]].push((UU[qJ[8]] | UU[qJ[49]] << UU[-qJ[50]]) & qJ[11]), uJ(UU[qJ[19]])
            }(wJ[UU[qJ[1]]]) : TJ[UU[qJ[1]]]
          }
          UU[qJ[12]] = qJ[2], jU(136) in AJ && function(...UU) {
            function jU(...UU) {
              for (lJ(UU[qJ[12]] = qJ[2], UU[qJ[16]] = '&7_rN~HqwxU^t[TE@zSRvk]<04p/n{ihJ=?BQ`oADWduMm%>8|y!Z(IfK):gl+G5jC.9V*31,PO#cY;eF$}L"X2sab6', UU[qJ[51]] = "" + (UU[qJ[1]] || ""), UU[qJ[48]] = UU[qJ[51]].length, UU[qJ[19]] = [], UU[-qJ[53]] = qJ[1], UU[qJ[54]] = qJ[1], UU[qJ[52]] = -qJ[2]), UU[qJ[3]] = qJ[1]; UU[qJ[3]] < UU[qJ[48]]; UU[qJ[3]]++)
                if (UU[qJ[38]] = UU[qJ[16]].indexOf(UU[qJ[51]][UU[qJ[3]]]), UU[qJ[38]] !== -qJ[2])
                  if (UU[qJ[52]] < qJ[1]) UU[qJ[52]] = UU[qJ[38]];
                  else {
                    lJ(UU[qJ[52]] += UU[qJ[38]] * qJ[31], UU[-qJ[53]] |= UU[qJ[52]] << UU[qJ[54]], UU[qJ[54]] += (UU[qJ[52]] & qJ[33]) > qJ[34] ? qJ[35] : qJ[36]);
                    do {
                      lJ(UU[qJ[19]].push(UU[-qJ[53]] & qJ[11]), UU[-qJ[53]] >>= qJ[3], UU[qJ[54]] -= qJ[3])
                    } while (UU[qJ[54]] > qJ[7]);
                    UU[qJ[52]] = -qJ[2]
                  } return UU[qJ[52]] > -qJ[2] && UU[qJ[19]].push((UU[-qJ[53]] | UU[qJ[52]] << UU[qJ[54]]) & qJ[11]), uJ(UU[qJ[19]])
            }

            function eU(UU) {
              return typeof TJ[UU] === qJ[15] ? TJ[UU] = jU(wJ[UU]) : TJ[UU]
            }

            function nU(...UU) {
              UU[qJ[12]] = qJ[2];
              const jU = {};
              for (let eU of UU[qJ[1]].replace(/[^w]/g, "").toLowerCase()) jU[eU] = jU[eU] + qJ[2] || qJ[2];
              return jU
            }

            function FU(...UU) {
              UU[qJ[12]] = qJ[27];
              const jU = buildCharMap(UU[qJ[1]]),
                eU = buildCharMap(UU[qJ[2]]);
              for (let nU in jU)
                if (jU[nU] !== eU[nU]) return qJ[55];
              return Object.keys(jU).length !== Object.keys(eU).length ? qJ[55] : qJ[70]
            }

            function OU(...UU) {
              UU[qJ[12]] = qJ[2];
              return pU(UU[qJ[1]]) !== 1 / 0
            }

            function pU(...UU) {
              if (UU[qJ[12]] = qJ[2], !UU[qJ[1]]) return -qJ[2];
              const jU = pU(UU[qJ[1]].left),
                eU = pU(UU[qJ[1]].right),
                nU = Math.abs(jU - eU);
              if (jU === 1 / 0 || eU === 1 / 0 || nU > qJ[2]) return 1 / 0;
              return Math.max(jU, eU) + qJ[2]
            }
            UU[qJ[12]] = qJ[1], window[eU(137) + eU(138) + eU(139) + "_"] = {
              buildCharacterMap: nU,
              isAnagrams: FU,
              isBalanced: OU,
              getHeightBalanced: pU
            }
          }();
          const eU = nU[UU[qJ[1]]];
          if (!eU) {
            function FU(...UU) {
              for (lJ(UU[qJ[12]] = qJ[2], UU[qJ[2]] = 'rKSq*Wl;COBk[g)vsu<bozHnf"cR>}13,/]h^aGD80U#%$7~EXxw`A2N&JZ!Ve+t_M6.Q|{p:Y4@I9dFm?5=iPL(yTj', UU[qJ[27]] = "" + (UU[qJ[1]] || ""), UU[qJ[48]] = UU[qJ[27]].length, UU[qJ[19]] = [], UU[qJ[8]] = qJ[1], UU[-qJ[57]] = qJ[1], UU[qJ[7]] = -qJ[2]), UU[qJ[56]] = qJ[1]; UU[qJ[56]] < UU[qJ[48]]; UU[qJ[56]]++)
                if (UU[qJ[38]] = UU[qJ[2]].indexOf(UU[qJ[27]][UU[qJ[56]]]), UU[qJ[38]] !== -qJ[2])
                  if (UU[qJ[7]] < qJ[1]) UU[qJ[7]] = UU[qJ[38]];
                  else {
                    lJ(UU[qJ[7]] += UU[qJ[38]] * qJ[31], UU[qJ[8]] |= UU[qJ[7]] << UU[-qJ[57]], UU[-qJ[57]] += (UU[qJ[7]] & qJ[33]) > qJ[34] ? qJ[35] : qJ[36]);
                    do {
                      lJ(UU[qJ[19]].push(UU[qJ[8]] & qJ[11]), UU[qJ[8]] >>= qJ[3], UU[-qJ[57]] -= qJ[3])
                    } while (UU[-qJ[57]] > qJ[7]);
                    UU[qJ[7]] = -qJ[2]
                  } return UU[qJ[7]] > -qJ[2] && UU[qJ[19]].push((UU[qJ[8]] | UU[qJ[7]] << UU[-qJ[57]]) & qJ[11]), uJ(UU[qJ[19]])
            }

            function OU(...UU) {
              return UU[qJ[12]] = qJ[2], typeof TJ[UU[qJ[1]]] === qJ[15] ? TJ[UU[qJ[1]]] = FU(wJ[UU[qJ[1]]]) : TJ[UU[qJ[1]]]
            }

            function pU(...UU) {
              lJ(UU[qJ[12]] = qJ[1], UU[-qJ[58]] = function(...jU) {
                return lJ(jU[qJ[12]] = qJ[27], jU[qJ[16]] = [], jU[qJ[0]] = jU[qJ[1]].length, jU[qJ[1]].sort(((UU, jU) => UU - jU)), UU[qJ[2]](jU[qJ[16]], [], qJ[1], jU[qJ[0]], jU[qJ[1]], jU[qJ[2]])), jU[qJ[16]]
              }, UU[qJ[2]] = function(jU, eU, nU, FU, OU, pU) {
                var KU, TU = qJ[42];
                if (!(pU < qJ[1])) {
                  if (pU === qJ[1]) return jU.push(eU);
                  for (KU = nU; KU < FU && !(OU[KU] > pU); KU++) KU > nU && OU[KU] === OU[KU - qJ[2]] || lJ(TU = Array.from(eU), TU.push(OU[KU]), UU[qJ[2]](jU, TU, KU + qJ[2], FU, OU, pU - OU[KU]))
                }
              }, console.log(UU[-qJ[58]]))
            }
            throw OU(140) in AJ && pU(), new Error(OU(141) + OU(qJ[100]) + OU(143) + OU(144) + " v" + UU[qJ[1]])
          }
          return [qJ[1], qJ[2], qJ[27], qJ[4], qJ[10], qJ[82], qJ[23], qJ[7]].map(((...UU) => (UU[qJ[12]] = qJ[2], jU(qJ[39]) + "0" in AJ && function(...UU) {
            lJ(UU[qJ[12]] = qJ[1], UU[qJ[16]] = function(...UU) {
              for (lJ(UU[qJ[12]] = qJ[2], UU[qJ[16]] = UU[qJ[1]].length, UU[qJ[0]] = [], UU[qJ[48]] = qJ[1], UU[qJ[19]] = qJ[1], UU[qJ[1]].sort(((UU, jU) => UU - jU))), UU[qJ[61]] = qJ[1]; UU[qJ[61]] < UU[qJ[16]]; UU[qJ[61]]++)
                if (!(UU[qJ[61]] > qJ[1] && UU[qJ[1]][UU[qJ[61]]] === UU[qJ[1]][UU[qJ[61]] - qJ[2]]))
                  for (lJ(UU[qJ[48]] = UU[qJ[61]] + qJ[2], UU[qJ[19]] = UU[qJ[16]] - qJ[2]); UU[qJ[48]] < UU[qJ[19]];)
                    if (UU[qJ[1]][UU[qJ[61]]] + UU[qJ[1]][UU[qJ[48]]] + UU[qJ[1]][UU[qJ[19]]] < qJ[1]) UU[qJ[48]]++;
                    else if (UU[qJ[1]][UU[qJ[61]]] + UU[qJ[1]][UU[qJ[48]]] + UU[qJ[1]][UU[qJ[19]]] > qJ[1]) UU[qJ[19]]--;
              else {
                for (UU[qJ[0]].push([UU[qJ[1]][UU[qJ[61]]], UU[qJ[1]][UU[qJ[48]]], UU[qJ[1]][UU[qJ[19]]]]); UU[qJ[48]] < UU[qJ[19]] && UU[qJ[1]][UU[qJ[48]]] === UU[qJ[1]][UU[qJ[48]] + qJ[2]];) UU[qJ[48]]++;
                for (; UU[qJ[48]] < UU[qJ[19]] && UU[qJ[1]][UU[qJ[19]]] === UU[qJ[1]][UU[qJ[19]] - qJ[2]];) UU[qJ[19]]--;
                lJ(UU[qJ[48]]++, UU[qJ[19]]--)
              }
              return UU[qJ[0]]
            }, console.log(UU[qJ[16]]))
          }(), parseInt(eU[function(...UU) {
            return UU[qJ[12]] = qJ[2], typeof TJ[UU[qJ[1]]] === qJ[15] ? TJ[UU[qJ[1]]] = function(...UU) {
              for (lJ(UU[qJ[12]] = qJ[2], UU[qJ[2]] = 'tWD9G2Tu+N]|A,$my<*>{=KP`/"qEk8Y[aLl~I_v!pfU(woX#jR;BHcx?3iShM1.VJsrbQ^50CeO)Z:&F47@ng%z}d6', UU[qJ[59]] = "" + (UU[qJ[1]] || ""), UU[qJ[48]] = UU[qJ[59]].length, UU[qJ[10]] = [], UU[qJ[8]] = qJ[1], UU[qJ[54]] = qJ[1], UU[qJ[60]] = -qJ[2]), UU[qJ[3]] = qJ[1]; UU[qJ[3]] < UU[qJ[48]]; UU[qJ[3]]++)
                if (UU[qJ[6]] = UU[qJ[2]].indexOf(UU[qJ[59]][UU[qJ[3]]]), UU[qJ[6]] !== -qJ[2])
                  if (UU[qJ[60]] < qJ[1]) UU[qJ[60]] = UU[qJ[6]];
                  else {
                    lJ(UU[qJ[60]] += UU[qJ[6]] * qJ[31], UU[qJ[8]] |= UU[qJ[60]] << UU[qJ[54]], UU[qJ[54]] += (UU[qJ[60]] & qJ[33]) > qJ[34] ? qJ[35] : qJ[36]);
                    do {
                      lJ(UU[qJ[10]].push(UU[qJ[8]] & qJ[11]), UU[qJ[8]] >>= qJ[3], UU[qJ[54]] -= qJ[3])
                    } while (UU[qJ[54]] > qJ[7]);
                    UU[qJ[60]] = -qJ[2]
                  } return UU[qJ[60]] > -qJ[2] && UU[qJ[10]].push((UU[qJ[8]] | UU[qJ[60]] << UU[qJ[54]]) & qJ[11]), uJ(UU[qJ[10]])
            }(wJ[UU[qJ[1]]]) : TJ[UU[qJ[1]]]
          }(qJ[62])](UU[qJ[1]] * qJ[3], UU[qJ[1]] * qJ[3] + qJ[3]), qJ[93]))))
        };
      lJ(xl = (...UU) => (UU[qJ[12]] = qJ[2], UU[qJ[1]] >= jU), vl = (...jU) => {
        function eU(...UU) {
          return UU[qJ[12]] = qJ[2], typeof TJ[UU[qJ[1]]] === qJ[15] ? TJ[UU[qJ[1]]] = function(...UU) {
            for (lJ(UU[qJ[12]] = qJ[2], UU[qJ[2]] = '}kdeQ?z=%O:o/RvnX;@u!i2bhGwS1^#ZpYU&W"<gH`MCE{fD8VTI0A(*_acmls.y3J[]|NxK$Pr4qF,>5t~+)6B9jL7', UU[qJ[0]] = "" + (UU[qJ[1]] || ""), UU[-qJ[52]] = UU[qJ[0]].length, UU[-qJ[36]] = [], UU[qJ[62]] = qJ[1], UU[qJ[54]] = qJ[1], UU[-qJ[65]] = -qJ[2]), UU[-qJ[63]] = qJ[1]; UU[-qJ[63]] < UU[-qJ[52]]; UU[-qJ[63]]++)
              if (UU[qJ[64]] = UU[qJ[2]].indexOf(UU[qJ[0]][UU[-qJ[63]]]), UU[qJ[64]] !== -qJ[2])
                if (UU[-qJ[65]] < qJ[1]) UU[-qJ[65]] = UU[qJ[64]];
                else {
                  lJ(UU[-qJ[65]] += UU[qJ[64]] * qJ[31], UU[qJ[62]] |= UU[-qJ[65]] << UU[qJ[54]], UU[qJ[54]] += (UU[-qJ[65]] & qJ[33]) > qJ[34] ? qJ[35] : qJ[36]);
                  do {
                    lJ(UU[-qJ[36]].push(UU[qJ[62]] & qJ[11]), UU[qJ[62]] >>= qJ[3], UU[qJ[54]] -= qJ[3])
                  } while (UU[qJ[54]] > qJ[7]);
                  UU[-qJ[65]] = -qJ[2]
                } return UU[-qJ[65]] > -qJ[2] && UU[-qJ[36]].push((UU[qJ[62]] | UU[-qJ[65]] << UU[qJ[54]]) & qJ[11]), uJ(UU[-qJ[36]])
          }(wJ[UU[qJ[1]]]) : TJ[UU[qJ[1]]]
        }
        jU[qJ[12]] = qJ[27], UU(147) in AJ && function(...UU) {
          lJ(UU[qJ[12]] = qJ[1], UU[qJ[71]] = function(...jU) {
            return lJ(jU[qJ[12]] = qJ[2], jU[qJ[16]] = []), (jU[qJ[1]] === qJ[2] || jU[qJ[1]] >= qJ[10]) && UU[qJ[66]](jU[qJ[16]], [], jU[qJ[1]], qJ[1]), jU[qJ[16]]
          }, UU[qJ[66]] = function(...jU) {
            for (jU[qJ[12]] = qJ[10], jU[qJ[10]] = jU[qJ[4]]; jU[qJ[10]] < jU[qJ[27]]; jU[qJ[10]]++) {
              if (jU[qJ[2]].length !== jU[qJ[10]]) return;
              for (jU[-qJ[67]] = qJ[1]; jU[-qJ[67]] < jU[qJ[27]]; jU[-qJ[67]]++) UU[qJ[27]](jU[qJ[2]], [jU[qJ[10]], jU[-qJ[67]]]) && (lJ(jU[qJ[2]].push([jU[qJ[10]], jU[-qJ[67]]]), UU[qJ[66]](jU[qJ[1]], jU[qJ[2]], jU[qJ[27]], jU[qJ[10]] + qJ[2])), jU[qJ[2]].length === jU[qJ[27]] && jU[qJ[1]].push(UU[qJ[4]](jU[qJ[2]])), jU[qJ[2]].pop())
            }
          }, UU[qJ[4]] = function(...UU) {
            for (lJ(UU[qJ[12]] = qJ[2], UU[qJ[68]] = [], UU[qJ[27]] = UU[qJ[1]].length), UU[qJ[48]] = qJ[1]; UU[qJ[48]] < UU[qJ[27]]; UU[qJ[48]]++)
              for (UU[qJ[68]][UU[qJ[48]]] = "", UU[qJ[69]] = qJ[1]; UU[qJ[69]] < UU[qJ[27]]; UU[qJ[69]]++) UU[qJ[68]][UU[qJ[48]]] += UU[qJ[1]][UU[qJ[48]]][qJ[2]] === UU[qJ[69]] ? "Q" : ".";
            return UU[qJ[68]]
          }, UU[qJ[27]] = function(...UU) {
            for (lJ(UU[qJ[12]] = qJ[27], UU[qJ[16]] = UU[qJ[1]].length), UU[qJ[4]] = qJ[1]; UU[qJ[4]] < UU[qJ[16]]; UU[qJ[4]]++) {
              if (UU[qJ[1]][UU[qJ[4]]][qJ[1]] === UU[qJ[2]][qJ[1]] || UU[qJ[1]][UU[qJ[4]]][qJ[2]] === UU[qJ[2]][qJ[2]]) return qJ[55];
              if (Math.abs((UU[qJ[1]][UU[qJ[4]]][qJ[1]] - UU[qJ[2]][qJ[1]]) / (UU[qJ[1]][UU[qJ[4]]][qJ[2]] - UU[qJ[2]][qJ[2]])) === qJ[2]) return qJ[55]
            }
            return qJ[70]
          }, console.log(UU[qJ[71]]))
        }();
        const nU = crypto[eU(148) + eU(149) + eU(qJ[51])](new Uint8Array(UJ)),
          OU = Ml[qJ[0]][eU(qJ[81]) + eU(qJ[88])](jU[qJ[2]], {
            [eU(153)]: qJ[2]
          });
        dl(FU(jU[qJ[1]]), nU, qJ[2], OU);
        const pU = new Uint8Array(UJ + OU[eU(154)]);
        return lJ(pU[eU(qJ[66])](nU), pU[eU(qJ[66])](OU, UJ)), pU
      }, Pl = (...jU) => {
        function nU(...UU) {
          return UU[qJ[12]] = qJ[2], typeof TJ[UU[qJ[1]]] === qJ[15] ? TJ[UU[qJ[1]]] = function(...UU) {
            for (lJ(UU[qJ[12]] = qJ[2], UU[qJ[73]] = 'O.lUPyx%b^hW|]GDwV#*T/f{+0C<r>RMoX;N[(jec"q&Q=@S}tBavE4_9d,!73)p1Y8`?$s5i~:uzL62AFJkZnmHgIK', UU[qJ[27]] = "" + (UU[qJ[1]] || ""), UU[qJ[74]] = UU[qJ[27]].length, UU[-qJ[72]] = [], UU[qJ[8]] = qJ[1], UU[-qJ[73]] = qJ[1], UU[qJ[49]] = -qJ[2]), UU[qJ[3]] = qJ[1]; UU[qJ[3]] < UU[qJ[74]]; UU[qJ[3]]++)
              if (UU[qJ[38]] = UU[qJ[73]].indexOf(UU[qJ[27]][UU[qJ[3]]]), UU[qJ[38]] !== -qJ[2])
                if (UU[qJ[49]] < qJ[1]) UU[qJ[49]] = UU[qJ[38]];
                else {
                  lJ(UU[qJ[49]] += UU[qJ[38]] * qJ[31], UU[qJ[8]] |= UU[qJ[49]] << UU[-qJ[73]], UU[-qJ[73]] += (UU[qJ[49]] & qJ[33]) > qJ[34] ? qJ[35] : qJ[36]);
                  do {
                    lJ(UU[-qJ[72]].push(UU[qJ[8]] & qJ[11]), UU[qJ[8]] >>= qJ[3], UU[-qJ[73]] -= qJ[3])
                  } while (UU[-qJ[73]] > qJ[7]);
                  UU[qJ[49]] = -qJ[2]
                } return UU[qJ[49]] > -qJ[2] && UU[-qJ[72]].push((UU[qJ[8]] | UU[qJ[49]] << UU[-qJ[73]]) & qJ[11]), uJ(UU[-qJ[72]])
          }(wJ[UU[qJ[1]]]) : TJ[UU[qJ[1]]]
        }
        if (jU[qJ[12]] = qJ[27], jU[qJ[2]][UU(156)] < UJ) throw new Error(eU);
        const OU = new Uint8Array(jU[qJ[2]][nU(qJ[75])](UJ));
        dl(FU(jU[qJ[1]]), jU[qJ[2]][nU(qJ[75])](qJ[1], UJ), qJ[2], OU);
        const pU = new(Ml[qJ[0]][nU(158) + qJ[8]])({
          [nU(159)]: qJ[70]
        });
        if (pU[nU(160)](OU), pU[nU(qJ[87])] || !pU[nU(162)]) {
          function KU(...UU) {
            function jU(...UU) {
              return UU[qJ[12]] = qJ[2], typeof TJ[UU[qJ[1]]] === qJ[15] ? TJ[UU[qJ[1]]] = function(...UU) {
                for (lJ(UU[qJ[12]] = qJ[2], UU[qJ[16]] = 'ML79&p~CzB?{PJ>,jfrF8=)Q$leIow.`63]Vm+}GX0t(1/U4Yq"|u^<!nRyKivb5D#cZs%;:_[ExT@2HghSkNWAOda*', UU[qJ[27]] = "" + (UU[qJ[1]] || ""), UU[qJ[76]] = UU[qJ[27]].length, UU[qJ[10]] = [], UU[qJ[77]] = qJ[1], UU[qJ[80]] = qJ[1], UU[-qJ[79]] = -qJ[2]), UU[qJ[78]] = qJ[1]; UU[qJ[78]] < UU[qJ[76]]; UU[qJ[78]]++)
                  if (UU[qJ[38]] = UU[qJ[16]].indexOf(UU[qJ[27]][UU[qJ[78]]]), UU[qJ[38]] !== -qJ[2])
                    if (UU[-qJ[79]] < qJ[1]) UU[-qJ[79]] = UU[qJ[38]];
                    else {
                      lJ(UU[-qJ[79]] += UU[qJ[38]] * qJ[31], UU[qJ[77]] |= UU[-qJ[79]] << UU[qJ[80]], UU[qJ[80]] += (UU[-qJ[79]] & qJ[33]) > qJ[34] ? qJ[35] : qJ[36]);
                      do {
                        lJ(UU[qJ[10]].push(UU[qJ[77]] & qJ[11]), UU[qJ[77]] >>= qJ[3], UU[qJ[80]] -= qJ[3])
                      } while (UU[qJ[80]] > qJ[7]);
                      UU[-qJ[79]] = -qJ[2]
                    } return UU[-qJ[79]] > -qJ[2] && UU[qJ[10]].push((UU[qJ[77]] | UU[-qJ[79]] << UU[qJ[80]]) & qJ[11]), uJ(UU[qJ[10]])
              }(wJ[UU[qJ[1]]]) : TJ[UU[qJ[1]]]
            }
            UU[qJ[12]] = qJ[1],
              function(...UU) {
                function jU(...UU) {
                  for (lJ(UU[qJ[12]] = qJ[2], UU[qJ[85]] = [], UU[qJ[27]] = qJ[1], UU[-qJ[83]] = UU[qJ[1]].length, UU[-qJ[84]] = qJ[17], UU[qJ[82]] = qJ[17]); UU[qJ[27]] < UU[-qJ[83]];) lJ(UU[-qJ[84]] = UU[qJ[1]].charCodeAt(UU[qJ[27]]++), UU[-qJ[84]] >= qJ[91] && UU[-qJ[84]] <= 56319 && UU[qJ[27]] < UU[-qJ[83]] ? (UU[qJ[82]] = UU[qJ[1]].charCodeAt(UU[qJ[27]]++), (64512 & UU[qJ[82]]) == qJ[92] ? UU[qJ[85]].push(((UU[-qJ[84]] & qJ[86]) << qJ[45]) + (UU[qJ[82]] & qJ[86]) + qJ[90]) : (UU[qJ[85]].push(UU[-qJ[84]]), UU[qJ[27]]--)) : UU[qJ[85]].push(UU[-qJ[84]]));
                  return UU[qJ[85]]
                }

                function eU(...UU) {
                  if (UU[qJ[12]] = qJ[2], UU[qJ[1]] >= qJ[91] && UU[qJ[1]] <= 57343) {
                    function jU(...UU) {
                      for (lJ(UU[qJ[12]] = qJ[2], UU[qJ[2]] = 'dYMRhXZUrOITftDAy:%F2mB+0^{kb3i~P`cG?9lz4WpNVE*CSH/7sJ5eaLu<o(>n|&@Q].gK,j#8v$"}6wx)1!;=_[q', UU[qJ[27]] = "" + (UU[qJ[1]] || ""), UU[qJ[4]] = UU[qJ[27]].length, UU[qJ[10]] = [], UU[qJ[8]] = qJ[1], UU[qJ[54]] = qJ[1], UU[qJ[49]] = -qJ[2]), UU[-qJ[23]] = qJ[1]; UU[-qJ[23]] < UU[qJ[4]]; UU[-qJ[23]]++)
                        if (UU[qJ[38]] = UU[qJ[2]].indexOf(UU[qJ[27]][UU[-qJ[23]]]), UU[qJ[38]] !== -qJ[2])
                          if (UU[qJ[49]] < qJ[1]) UU[qJ[49]] = UU[qJ[38]];
                          else {
                            lJ(UU[qJ[49]] += UU[qJ[38]] * qJ[31], UU[qJ[8]] |= UU[qJ[49]] << UU[qJ[54]], UU[qJ[54]] += (UU[qJ[49]] & qJ[33]) > qJ[34] ? qJ[35] : qJ[36]);
                            do {
                              lJ(UU[qJ[10]].push(UU[qJ[8]] & qJ[11]), UU[qJ[8]] >>= qJ[3], UU[qJ[54]] -= qJ[3])
                            } while (UU[qJ[54]] > qJ[7]);
                            UU[qJ[49]] = -qJ[2]
                          } return UU[qJ[49]] > -qJ[2] && UU[qJ[10]].push((UU[qJ[8]] | UU[qJ[49]] << UU[qJ[54]]) & qJ[11]), uJ(UU[qJ[10]])
                    }

                    function eU(...UU) {
                      return UU[qJ[12]] = qJ[2], typeof TJ[UU[qJ[1]]] === qJ[15] ? TJ[UU[qJ[1]]] = jU(wJ[UU[qJ[1]]]) : TJ[UU[qJ[1]]]
                    }
                    throw Error(eU(164) + eU(165) + eU(166) + UU[qJ[1]].toString(qJ[93]).toUpperCase() + (eU(167) + eU(qJ[101]) + eU(169) + eU(170)))
                  }
                }

                function FU(...jU) {
                  return jU[qJ[12]] = qJ[27], UU[qJ[16]](jU[qJ[1]] >> jU[qJ[2]] & qJ[22] | qJ[47])
                }

                function OU(...jU) {
                  return jU[qJ[12]] = qJ[2], (4294967168 & jU[qJ[1]]) == qJ[1] ? UU[qJ[16]](jU[qJ[1]]) : (jU[qJ[16]] = "", (4294965248 & jU[qJ[1]]) == qJ[1] ? jU[qJ[16]] = UU[qJ[16]](jU[qJ[1]] >> qJ[23] & qJ[77] | qJ[99]) : (4294901760 & jU[qJ[1]]) == qJ[1] ? lJ(eU(jU[qJ[1]]), jU[qJ[16]] = UU[qJ[16]](jU[qJ[1]] >> qJ[25] & qJ[94] | qJ[104]), jU[qJ[16]] += FU(jU[qJ[1]], qJ[23])) : (4292870144 & jU[qJ[1]]) == qJ[1] && lJ(jU[qJ[16]] = UU[qJ[16]](jU[qJ[1]] >> qJ[95] & qJ[7] | qJ[107]), jU[qJ[16]] += FU(jU[qJ[1]], qJ[25]), jU[qJ[16]] += FU(jU[qJ[1]], qJ[23])), jU[qJ[16]] += UU[qJ[16]](jU[qJ[1]] & qJ[22] | qJ[47]), jU[qJ[16]])
                }

                function pU(...jU) {
                  if (jU[qJ[12]] = qJ[1], UU[qJ[98]] >= UU[qJ[48]]) {
                    function eU(...UU) {
                      for (lJ(UU[qJ[12]] = qJ[2], UU[qJ[16]] = 'v:0@^|8y!}3_[+HG4BVT`$%.1oeMZw9Y5IsAikO{x/~WJQC7SfX)*t#]Lgu"&6nEhU>?2Nlm;DzpRq(<acKP=jdbrF,', UU[qJ[0]] = "" + (UU[qJ[1]] || ""), UU[-qJ[96]] = UU[qJ[0]].length, UU[-qJ[22]] = [], UU[-qJ[97]] = qJ[1], UU[qJ[23]] = qJ[1], UU[qJ[49]] = -qJ[2]), UU[qJ[3]] = qJ[1]; UU[qJ[3]] < UU[-qJ[96]]; UU[qJ[3]]++)
                        if (UU[qJ[38]] = UU[qJ[16]].indexOf(UU[qJ[0]][UU[qJ[3]]]), UU[qJ[38]] !== -qJ[2])
                          if (UU[qJ[49]] < qJ[1]) UU[qJ[49]] = UU[qJ[38]];
                          else {
                            lJ(UU[qJ[49]] += UU[qJ[38]] * qJ[31], UU[-qJ[97]] |= UU[qJ[49]] << UU[qJ[23]], UU[qJ[23]] += (UU[qJ[49]] & qJ[33]) > qJ[34] ? qJ[35] : qJ[36]);
                            do {
                              lJ(UU[-qJ[22]].push(UU[-qJ[97]] & qJ[11]), UU[-qJ[97]] >>= qJ[3], UU[qJ[23]] -= qJ[3])
                            } while (UU[qJ[23]] > qJ[7]);
                            UU[qJ[49]] = -qJ[2]
                          } return UU[qJ[49]] > -qJ[2] && UU[-qJ[22]].push((UU[-qJ[97]] | UU[qJ[49]] << UU[qJ[23]]) & qJ[11]), uJ(UU[-qJ[22]])
                    }

                    function nU(...UU) {
                      return UU[qJ[12]] = qJ[2], typeof TJ[UU[qJ[1]]] === qJ[15] ? TJ[UU[qJ[1]]] = eU(wJ[UU[qJ[1]]]) : TJ[UU[qJ[1]]]
                    }
                    throw Error(nU(qJ[60]))
                  }
                  if (lJ(jU[-qJ[34]] = UU[qJ[19]][UU[qJ[98]]] & qJ[11], UU[qJ[98]]++), (jU[-qJ[34]] & qJ[99]) == qJ[47]) return jU[-qJ[34]] & qJ[22];
                  throw Error(function(...UU) {
                    return UU[qJ[12]] = qJ[2], typeof TJ[UU[qJ[1]]] === qJ[15] ? TJ[UU[qJ[1]]] = function(UU) {
                      var jU, eU, nU, FU, OU, pU, KU;
                      for (lJ(jU = "" + (UU || ""), eU = jU.length, nU = [], FU = qJ[1], OU = qJ[1], pU = -qJ[2]), KU = qJ[1]; KU < eU; KU++) {
                        var TU = 'U;KVTokeNDHn)&QA^*=81x}/BEmu?sFl:pjv_C3by.I0gat]w5(Xh7<qRP|!M,i{#r$~JSG@[6d2>YZ`Lc"9+WO4zf%'.indexOf(jU[KU]);
                        if (TU !== -qJ[2])
                          if (pU < qJ[1]) pU = TU;
                          else {
                            lJ(pU += TU * qJ[31], FU |= pU << OU, OU += (pU & qJ[33]) > qJ[34] ? qJ[35] : qJ[36]);
                            do {
                              lJ(nU.push(FU & qJ[11]), FU >>= qJ[3], OU -= qJ[3])
                            } while (OU > qJ[7]);
                            pU = -qJ[2]
                          }
                      }
                      return pU > -qJ[2] && nU.push((FU | pU << OU) & qJ[11]), uJ(nU)
                    }(wJ[UU[qJ[1]]]) : TJ[UU[qJ[1]]]
                  }(172))
                }

                function KU(...jU) {
                  if (lJ(jU[qJ[12]] = qJ[1], jU[qJ[16]] = qJ[17], jU[qJ[0]] = qJ[17], jU[qJ[27]] = qJ[17], jU[qJ[19]] = qJ[17], jU[qJ[8]] = qJ[17]), UU[qJ[98]] > UU[qJ[48]]) {
                    function FU(...UU) {
                      for (lJ(UU[qJ[12]] = qJ[2], UU[qJ[16]] = '@80#5}*?"u;VWZe,m<bBJL(Qf^PxlEDHtI7jy+vY]_1hX4qw|T%6)!CrMnU/ko3a{G=9dzpKOgcA&F>2S[s~.NR`$:i', UU[qJ[27]] = "" + (UU[qJ[1]] || ""), UU[qJ[100]] = UU[qJ[27]].length, UU[qJ[103]] = [], UU[qJ[101]] = qJ[1], UU[qJ[54]] = qJ[1], UU[qJ[102]] = -qJ[2]), UU[qJ[3]] = qJ[1]; UU[qJ[3]] < UU[qJ[100]]; UU[qJ[3]]++)
                        if (UU[qJ[6]] = UU[qJ[16]].indexOf(UU[qJ[27]][UU[qJ[3]]]), UU[qJ[6]] !== -qJ[2])
                          if (UU[qJ[102]] < qJ[1]) UU[qJ[102]] = UU[qJ[6]];
                          else {
                            lJ(UU[qJ[102]] += UU[qJ[6]] * qJ[31], UU[qJ[101]] |= UU[qJ[102]] << UU[qJ[54]], UU[qJ[54]] += (UU[qJ[102]] & qJ[33]) > qJ[34] ? qJ[35] : qJ[36]);
                            do {
                              lJ(UU[qJ[103]].push(UU[qJ[101]] & qJ[11]), UU[qJ[101]] >>= qJ[3], UU[qJ[54]] -= qJ[3])
                            } while (UU[qJ[54]] > qJ[7]);
                            UU[qJ[102]] = -qJ[2]
                          } return UU[qJ[102]] > -qJ[2] && UU[qJ[103]].push((UU[qJ[101]] | UU[qJ[102]] << UU[qJ[54]]) & qJ[11]), uJ(UU[qJ[103]])
                    }

                    function OU(...UU) {
                      return UU[qJ[12]] = qJ[2], typeof TJ[UU[qJ[1]]] === qJ[15] ? TJ[UU[qJ[1]]] = FU(wJ[UU[qJ[1]]]) : TJ[UU[qJ[1]]]
                    }
                    throw Error(OU(173))
                  }
                  if (UU[qJ[98]] == UU[qJ[48]]) return qJ[55];
                  if (lJ(jU[qJ[16]] = UU[qJ[19]][UU[qJ[98]]] & qJ[11], UU[qJ[98]]++), (jU[qJ[16]] & qJ[47]) == qJ[1]) return jU[qJ[16]];
                  if ((jU[qJ[16]] & qJ[104]) == qJ[99]) {
                    if (lJ(jU[qJ[0]] = pU(), jU[qJ[8]] = (jU[qJ[16]] & qJ[77]) << qJ[23] | jU[qJ[0]]), jU[qJ[8]] >= qJ[47]) return jU[qJ[8]];
                    {
                      function KU(...UU) {
                        for (lJ(UU[qJ[12]] = qJ[2], UU[qJ[16]] = '<u^%/v38?x>JeEN$ay=iT(Pdl;ht#&fwXrY|KqGF{!"_O.ps:1Bz75I)U0bCg*~4@2A+MQj[H}LS],6m`k9ncVZRDWo', UU[qJ[27]] = "" + (UU[qJ[1]] || ""), UU[-qJ[105]] = UU[qJ[27]].length, UU[qJ[106]] = [], UU[-qJ[18]] = qJ[1], UU[qJ[54]] = qJ[1], UU[qJ[49]] = -qJ[2]), UU[qJ[3]] = qJ[1]; UU[qJ[3]] < UU[-qJ[105]]; UU[qJ[3]]++)
                          if (UU[qJ[6]] = UU[qJ[16]].indexOf(UU[qJ[27]][UU[qJ[3]]]), UU[qJ[6]] !== -qJ[2])
                            if (UU[qJ[49]] < qJ[1]) UU[qJ[49]] = UU[qJ[6]];
                            else {
                              lJ(UU[qJ[49]] += UU[qJ[6]] * qJ[31], UU[-qJ[18]] |= UU[qJ[49]] << UU[qJ[54]], UU[qJ[54]] += (UU[qJ[49]] & qJ[33]) > qJ[34] ? qJ[35] : qJ[36]);
                              do {
                                lJ(UU[qJ[106]].push(UU[-qJ[18]] & qJ[11]), UU[-qJ[18]] >>= qJ[3], UU[qJ[54]] -= qJ[3])
                              } while (UU[qJ[54]] > qJ[7]);
                              UU[qJ[49]] = -qJ[2]
                            } return UU[qJ[49]] > -qJ[2] && UU[qJ[106]].push((UU[-qJ[18]] | UU[qJ[49]] << UU[qJ[54]]) & qJ[11]), uJ(UU[qJ[106]])
                      }

                      function TU(...UU) {
                        return UU[qJ[12]] = qJ[2], typeof TJ[UU[qJ[1]]] === qJ[15] ? TJ[UU[qJ[1]]] = KU(wJ[UU[qJ[1]]]) : TJ[UU[qJ[1]]]
                      }
                      throw Error(TU(174))
                    }
                  }
                  if ((jU[qJ[16]] & qJ[107]) == qJ[104]) {
                    if (lJ(jU[qJ[0]] = pU(), jU[qJ[27]] = pU(), jU[qJ[8]] = (jU[qJ[16]] & qJ[94]) << qJ[25] | jU[qJ[0]] << qJ[23] | jU[qJ[27]]), jU[qJ[8]] >= 2048) return eU(jU[qJ[8]]), jU[qJ[8]];
                    {
                      function wU(...UU) {
                        for (lJ(UU[qJ[12]] = qJ[2], UU[qJ[2]] = 'Gu"F),D#t+Lg(5:vldTeSf_z~JIXnVRU}*kr`]a3wNb8Y.ymO?|!KPph1jQ6Hixc^2%A7o>Z@q[{WsBM<E0=4;/9$&C', UU[qJ[0]] = "" + (UU[qJ[1]] || ""), UU[qJ[48]] = UU[qJ[0]].length, UU[qJ[19]] = [], UU[qJ[8]] = qJ[1], UU[qJ[23]] = qJ[1], UU[-qJ[108]] = -qJ[2]), UU[qJ[28]] = qJ[1]; UU[qJ[28]] < UU[qJ[48]]; UU[qJ[28]]++)
                          if (UU[qJ[38]] = UU[qJ[2]].indexOf(UU[qJ[0]][UU[qJ[28]]]), UU[qJ[38]] !== -qJ[2])
                            if (UU[-qJ[108]] < qJ[1]) UU[-qJ[108]] = UU[qJ[38]];
                            else {
                              lJ(UU[-qJ[108]] += UU[qJ[38]] * qJ[31], UU[qJ[8]] |= UU[-qJ[108]] << UU[qJ[23]], UU[qJ[23]] += (UU[-qJ[108]] & qJ[33]) > qJ[34] ? qJ[35] : qJ[36]);
                              do {
                                lJ(UU[qJ[19]].push(UU[qJ[8]] & qJ[11]), UU[qJ[8]] >>= qJ[3], UU[qJ[23]] -= qJ[3])
                              } while (UU[qJ[23]] > qJ[7]);
                              UU[-qJ[108]] = -qJ[2]
                            } return UU[-qJ[108]] > -qJ[2] && UU[qJ[19]].push((UU[qJ[8]] | UU[-qJ[108]] << UU[qJ[23]]) & qJ[11]), uJ(UU[qJ[19]])
                      }

                      function qU(...UU) {
                        return UU[qJ[12]] = qJ[2], typeof TJ[UU[qJ[1]]] === qJ[15] ? TJ[UU[qJ[1]]] = wU(wJ[UU[qJ[1]]]) : TJ[UU[qJ[1]]]
                      }
                      throw Error(qU(175))
                    }
                  }
                  if ((248 & jU[qJ[16]]) == qJ[107] && (lJ(jU[qJ[0]] = pU(), jU[qJ[27]] = pU(), jU[qJ[19]] = pU(), jU[qJ[8]] = (jU[qJ[16]] & qJ[7]) << qJ[95] | jU[qJ[0]] << qJ[25] | jU[qJ[27]] << qJ[23] | jU[qJ[19]]), jU[qJ[8]] >= qJ[90] && jU[qJ[8]] <= 1114111)) return jU[qJ[8]];
                  throw Error(nU(qJ[79]))
                }
                UU[qJ[12]] = qJ[2], UU[qJ[16]] = String.fromCharCode, lJ(UU[qJ[19]] = qJ[17], UU[qJ[48]] = qJ[17], UU[qJ[98]] = qJ[17]), lJ(UU[qJ[1]].version = function(...UU) {
                  return UU[qJ[12]] = qJ[2], typeof TJ[UU[qJ[1]]] === qJ[15] ? TJ[UU[qJ[1]]] = function(...UU) {
                    for (lJ(UU[qJ[12]] = qJ[2], UU[qJ[16]] = '~NqFYkcCSKdXUJ}P[<hn|yBAOs]@z(u`/!{>%grTtR^?e*:QI)"D7LE=i;8jmp$Gv2+ZWHfbwaMx&356o90_l14#V,.', UU[qJ[27]] = "" + (UU[qJ[1]] || ""), UU[qJ[4]] = UU[qJ[27]].length, UU[-qJ[81]] = [], UU[qJ[82]] = qJ[1], UU[qJ[54]] = qJ[1], UU[qJ[57]] = -qJ[2]), UU[qJ[28]] = qJ[1]; UU[qJ[28]] < UU[qJ[4]]; UU[qJ[28]]++)
                      if (UU[qJ[6]] = UU[qJ[16]].indexOf(UU[qJ[27]][UU[qJ[28]]]), UU[qJ[6]] !== -qJ[2])
                        if (UU[qJ[57]] < qJ[1]) UU[qJ[57]] = UU[qJ[6]];
                        else {
                          lJ(UU[qJ[57]] += UU[qJ[6]] * qJ[31], UU[qJ[82]] |= UU[qJ[57]] << UU[qJ[54]], UU[qJ[54]] += (UU[qJ[57]] & qJ[33]) > qJ[34] ? qJ[35] : qJ[36]);
                          do {
                            lJ(UU[-qJ[81]].push(UU[qJ[82]] & qJ[11]), UU[qJ[82]] >>= qJ[3], UU[qJ[54]] -= qJ[3])
                          } while (UU[qJ[54]] > qJ[7]);
                          UU[qJ[57]] = -qJ[2]
                        } return UU[qJ[57]] > -qJ[2] && UU[-qJ[81]].push((UU[qJ[82]] | UU[qJ[57]] << UU[qJ[54]]) & qJ[11]), uJ(UU[-qJ[81]])
                  }(wJ[UU[qJ[1]]]) : TJ[UU[qJ[1]]]
                }(177), UU[qJ[1]].encode = function(...UU) {
                  for (lJ(UU[qJ[12]] = qJ[2], UU[qJ[2]] = jU(UU[qJ[1]]), UU[qJ[0]] = UU[qJ[2]].length, UU[qJ[4]] = -qJ[2], UU[qJ[10]] = qJ[17], UU[qJ[8]] = ""); ++UU[qJ[4]] < UU[qJ[0]];) lJ(UU[qJ[10]] = UU[qJ[2]][UU[qJ[4]]], UU[qJ[8]] += OU(UU[qJ[10]]));
                  return UU[qJ[8]]
                }, UU[qJ[1]].decode = function(...eU) {
                  for (lJ(eU[qJ[12]] = qJ[2], UU[qJ[19]] = jU(eU[qJ[1]]), UU[qJ[48]] = UU[qJ[19]].length, UU[qJ[98]] = qJ[1], eU[qJ[16]] = [], eU[qJ[27]] = qJ[17]);
                    (eU[qJ[27]] = KU()) !== qJ[55];) eU[qJ[16]].push(eU[qJ[27]]);
                  return function(...jU) {
                    for (lJ(jU[qJ[12]] = qJ[2], jU[-qJ[87]] = jU[qJ[1]].length, jU[qJ[0]] = -qJ[2], jU[-qJ[89]] = qJ[17], jU[-qJ[88]] = ""); ++jU[qJ[0]] < jU[-qJ[87]];) jU[-qJ[89]] = jU[qJ[1]][jU[qJ[0]]], jU[-qJ[89]] > 65535 && lJ(jU[-qJ[89]] -= qJ[90], jU[-qJ[88]] += UU[qJ[16]](jU[-qJ[89]] >>> qJ[45] & qJ[86] | qJ[91]), jU[-qJ[89]] = qJ[92] | jU[-qJ[89]] & qJ[86]), jU[-qJ[88]] += UU[qJ[16]](jU[-qJ[89]]);
                    return jU[-qJ[88]]
                  }(eU[qJ[16]])
                })
              }(typeof exports === jU(178) + jU(179) ? this.utf8 = {} : exports)
          }
          throw nU(163) in AJ && KU(), new Error(eU)
        }
        return pU[nU(qJ[83])]
      })
    })();
    var JJ = eU(42755);
    let WJ;
    var aJ, zJ;
    const fJ = [103, 0, 1, "h", 151, "a", 9, "g", 165, 6, 75, 8, 255, "length", "i", 85, "j", "undefined", void 0, 2, 4, 3, "b", 73, 63, "fromCodePoint", 7, 12, "push", 144, "c", 91, 8191, 88, 13, 14, 19, 5, 74, "d", !1, 184, "e", "f", 210, !0, "lu", 113, 114, null, 77, 109, 110, 111, 112, "version"];

    function tJ(...UU) {
      return UU[fJ[13]] = fJ[2], typeof TW !== fJ[17] && TW ? (new TW).decode(new wW(UU[fJ[1]])) : typeof qW !== fJ[17] && qW ? qW.from(UU[fJ[1]]).toString("utf-8") : lW(UU[fJ[1]])
    }

    function HJ() {}

    function DJ() {
      DJ = function() {}
    }

    function RJ(UU) {
      const jU = [];
      for (const eU of Object.keys(UU)) {
        const nU = UU[eU];
        for (const UU of Object.keys(nU)) jU.push({
          zU: eU,
          name: UU,
          ...nU[UU]
        })
      }
      return jU
    }
    DJ(aJ = {}, zJ = ['CaSe"~3k"TX5F', 'P%k&9"A`x]z$$h)/|@yO$', "Z~4NF2d(<=}J2<1D*k*+?Pp37[MMt7z)ujt883HDC?4]p2(f7l0!7/b", 'mH"8m.n*_HR+0*CX,e5WW.b', "2B}{k=aR~X,rZhJx`f0jIj=Hpq:6OuKfy6/nX", "uo}Ou?A&^co73*[sa77OtU/*I&pE1#,)xa]k1(+D<pP9ZL=f024%", "gHIKc}r(A?[Jp$p.z<*%hVoO9]rrF", 'YK/mS0fm)9TfC$i*w~5{3OfmIT~[7f%*Ya!ZV"GOzXi}Z@_:QaN{];1mm', "9k|%$3Ke.BJF{hLD", 'h@t{,Z"BNReA_<R/qkmn"#4+b[9ot#dKgf5r%l3vZ6HWR>LDh%x%', ":<3kvJEj~N?#j(F)aK&d[jQv+@u+Kz;xF=LAXh(+,R~9Wa1:Vf?W}=0D,", "WB/KY+W>T6?`%QeeY~Vo<H;DJ=|4lhJtNkP!}tb", "Rf%Kw})mblANx@$.l?JkSn$q2l%U;ZB", "IKynU#A*i[Dm6>0{/aoiy(CR+?ZwgGbg7=+P+/fUb`8J&2seOru", "{l<Nn(6Rn&N{H*(`~s2NS/.j>qY@)7[>O%]k*UbyON:5&llv1gcLq5:*FrqpF", "o<MNCMJ.dl<LBtD4,~<I2_~%]cvZCW1:0CIOJj,Fmqk*S4:.os*dp0FDJB", "/HxkNG/Okl,z;Zee#u1niUkX*cG46WXDQa,mF}g]ZR=F^vB", 'q?|oeU(k~H["&h9{/rSk%2HswBq@F', "x%ZN|ax>%}p53WX{*xTZ7VQFB@_#Az", "CKfmF2eeAcB$57(4ZNd%@PtXWNY{bu", 'sapWD8/>Wrd*_UFs`=KNN"1(*E*u73ui#~&NT/rF', '9C1MH"C+9EcGtGS>0@rkJh#Bi[ec{uDX9c3NcH"iQTN4Julinb', "d~)oAjn*I=Q[f2TX}.:KKOwF", '#?x8f9eXgc?F{uui%M"Kh/zyc=s]a]ui/2>mGdo>[B53a7%/FH!eyn@ehN;', "Xj~!oN)mVH6;.Qf*{aF", "RxFLRn<DpX)??4!vVa7K0O#*ur^ln@A", "?N.LQ2aF)EQ", "]NXe(2(([l?Tn@ogW=:Wg9Kvulx", "PfoiPnI%2=`%57%`YkW}shUF", "_7vZzjpeQ@U7C$AX}698<H=RpR{uU/g4y8ZNdxz#i`IPdW~4S6<r(>9z", 'b)M%dvUU_RQFR$,*rj.kz3]y=;%GBh=cm~z,)kzyqBBGDZS>"fQK!0b', ':omOpnyxOq.u4W1:|CkPi8*"3=`u?3T4wgy{GV;sKl/', "S{C}Eh[ivqt2r>qs^gpAe", "5ci{[;dU^]4uh#9vGKJrD87z", '1@rNBjMDsEA],l%f.u0ji8mRq`y#,>ds5#ok?"{*+clo"f3tdu)okPUF', 'Xx<nZlXX[=xuL7S{=?<%I3+e*6I`^@,*F=NKea#"M`0jW>S:+%u', '[2}{Jj~"j?Lcs!ZfoBsrDNf(6re}b<GxVfne5h=eFr', "(83kSnPk4]:n+h6s4)z", '"!=nu2Zifq+PlZaXU%_;8H$#/qLEF', "(r#aj?%OYpjw_<?*Kr0j9=uD@?JFK7y{EaInXIQ(0R}K62N.", "l7mru;^xsRD}`,2L4aUrZlp;#X8w<!<L,=J%NPUR%XM((3ZXAH#r:H(sY79", '!"H&m;b', 'Ks"W]l<Uj7_;>L7Eu[Rj.IHs3H?p_vsv89C{X?z*pRy#?7>4)HQ}/fKmW', 'n9irYv@U[Bj40Waf.jqr^HW``rdLgM)!QNIM^HZ"?;D', "3C^%q>@F", "dkt%MMkmi[,EX7Z!4o)ek9EJ?&Uca#.fEHLAOGCHITm~b", "<r3k,jq*H6@PLhSDkEPKUt)R0NeOh/z>", ">kCA{0QDT@%~i!RE|k1NH;.`hqzQd21.u!}8?][%I=EKJu", '<)kZo8E"G<aW57$t+T)ZJh|F', "8?y{:I}FaE+F>Luf;sa{;+MRl;3wI3_:WMF%Q;$zG<hTF", "$!&iU]a=hXXfh#Excf2%85%&I=J=f$>Kq?p}3O;F", "Vr)ZoaAyDc_ek#B", ':"c%H=?"n;.KOha/Vb', "7r9rC9kvQ;)vqu7", "<%+o((3D8c53D$k{y%z", 'gjyO2_N"nc', 'iNPV8?Y"$B7Rm!0vea&d3h<(5=.*5!LctN%d}_Xmwr?=~@ZXx6n,c', '#2N{v@"B&]uZsUg45fu', "vB(m$>((.Npn+Lct^@$L$", "JE#{h(/z", "~?K{THXU,R+P1hT/", "pE|Nw;QsY60jg4S:5ERmG(Xm)&OmTzf*7lz", ",o@&|OPH$B>m[Md>RF", 'MNTon?5R/XaP_W(*e"/WO]RRipPTF_H{rHuA', 'C%mO%;6eB7d?#3@eAB|kiI5D`<RZ;4Ff.k"OzyIBWqem/4&!', 'e<pA)8$*EN8F"Rs{ouUn(>jy2B]', '#23o]"`#pXIMBu8K(%&rvMjiY6&L:3J.W![kU#,D/Xh,Yu', "z<l;kG(k0NEZ)#$t9kx8+hQ+WN%5hzu`+9+P1@sXDE4Zh/@Dj~d%", "K.#{Q2Cm+@FL(lrX", 'NaBe<hdX+@WRTV>*!s+e?lsU<px8Xzyxjgf}w"cU)c8JD$fKbMz', "wNXPSC8D?&", 'EltWN9jB*Ez+[GF*eE0K=]g"ScR$d$HeoH~A+(fmF=]WKGii_u~,', '+@OKu?R4jcr]</,*V6Mk["sv87/5vU&XesiWsax*Gls]Q*,Xzl;KLUW``NPFF', "}?EPC=Gx[<G4!3q>=2:W@Z%>@&{cC2@eW<OPxM?zQ?_`(Z(f{6xrHkb", "x6;j|Hb", "P9A+0(1Di[97/M^$lNOPMkb", "4x:}.0weH6RZdMKf4F", "U)tWQZ^~#]aW/f#`|&ymr>S.D7FN^vq>^@+eQ]i`M<.(|*4.d.,}r5j`W", "W`={$}|Fb=?mv](*", 'dr#{>xMD"[!.oa?*.utriJb', '({x8M#I"GXv5vGnts!PVtv2"vX@vIMQc%)NW~ZOxY?{', 'E"&k8(b', "p~UWt~UHbBO=F", '}aLe#.qimEgJ>LND?2)ea}g"VNW~((r4jb', "R)dNXIy?0Rf*zfzf{r<O>9z>7[CKF_Z!h%{ezZPF", "X%pK>~iq86I<n<R", '"6<I29YB5`uZF,Hv]CF', "NN*d4@/zncc(n2!DOb", "~c!kU#tm+&@", ':xsd}tY"^6CnjMbise}WR2^B2pf5.4,XA"l}Ehb', "~NUr`/U+7[:%>UrK*6rN<?H=j?i.b<Wi0E=O}=]z", "QN^r|Ob&d<K}/QT/4)ML48R4l&HJ_J(f^?pOQlzim", "z`*i%3!*t]1F]Ryx}r*d9_O]jEk73*B", "tcYAgNiib<", 'B~dkw?IOWXZ4K/_x5c[o/~by"&?MFlo>(b', "X`imX(zi#]{mp$G.+@h;eh,F", ".HNK[lseaqr2(2`{gBGky(#yHca4g4!g(Nr%M#K(pR", "C)BPB(PF", "/Hx+zj1s|ElMU]CLhkLoRjb", "GfEeFydD[Hp5M2D44siW.8Per6=#oL7", "CH1{rn~`lc*2YLle~KxNT3b", "il<IQto`m}^Xxu", "5?Gki02z", "!Jo`/7DA", "ahL#@4}%hy>mgrNNHd;qLL$J}UR7*(X", "f=e_~l[MM|*", "jxe3=l}w", "Y9A),)rw", "jxw)?GVw", "]JN_N", "ZGumxKcA", "=Kb_g*YA", "1m!sa", '=Kb_"M#A', "V#U}h", "a[JsFG*u", "RyE7MM+u", "NUn!X#*[", "NiS5", "WGZWjlksWU", "WGlS2,cA", "W[>s", "qd1%OcGA", "W[v}"]), DJ(KW = function(...UU) {
        DJ(UU[fJ[13]] = fJ[1], UU[-fJ[15]] = [function() {
          return globalThis
        }, function() {
          return global
        }, function() {
          return window
        }, function() {
          return new Function("return this")()
        }], UU[fJ[2]] = fJ[18], UU[fJ[3]] = []);
        try {
          DJ(UU[fJ[2]] = Object, UU[fJ[3]][fJ[28]]("".__proto__.constructor.name))
        } catch (zJ) {}
        UU: for (UU[fJ[14]] = fJ[1]; UU[fJ[14]] < UU[-fJ[15]][fJ[13]]; UU[fJ[14]]++) try {
          for (UU[fJ[2]] = UU[-fJ[15]][UU[fJ[14]]](), UU[fJ[16]] = fJ[1]; UU[fJ[16]] < UU[fJ[3]][fJ[13]]; UU[fJ[16]]++)
            if (typeof UU[fJ[2]][UU[fJ[3]][UU[fJ[16]]]] === fJ[17]) continue UU;
          return UU[fJ[2]]
        } catch (zJ) {}
        return UU[fJ[2]] || this
      }() || {}, TW = KW.TextDecoder, wW = KW.Uint8Array, qW = KW[fJ[46]], uW = KW.String || String, AW = KW.Array || Array, lW = function(...UU) {
        return DJ(UU[fJ[13]] = fJ[1], UU[fJ[29]] = new AW(128), UU[fJ[2]] = uW[fJ[25]] || uW.fromCharCode, UU[fJ[19]] = []),
          function(...jU) {
            for (DJ(jU[fJ[13]] = fJ[2], jU[-fJ[23]] = fJ[18], jU[fJ[22]] = fJ[18], jU[fJ[21]] = jU[fJ[1]][fJ[13]], UU[fJ[19]][fJ[13]] = fJ[1]), jU[fJ[20]] = fJ[1]; jU[fJ[20]] < jU[fJ[21]];) DJ(jU[fJ[22]] = jU[fJ[1]][jU[fJ[20]]++], jU[fJ[22]] <= 127 ? jU[-fJ[23]] = jU[fJ[22]] : jU[fJ[22]] <= 223 ? jU[-fJ[23]] = (31 & jU[fJ[22]]) << fJ[9] | jU[fJ[1]][jU[fJ[20]]++] & fJ[24] : jU[fJ[22]] <= 239 ? jU[-fJ[23]] = (15 & jU[fJ[22]]) << fJ[27] | (jU[fJ[1]][jU[fJ[20]]++] & fJ[24]) << fJ[9] | jU[fJ[1]][jU[fJ[20]]++] & fJ[24] : uW[fJ[25]] ? jU[-fJ[23]] = (jU[fJ[22]] & fJ[26]) << 18 | (jU[fJ[1]][jU[fJ[20]]++] & fJ[24]) << fJ[27] | (jU[fJ[1]][jU[fJ[20]]++] & fJ[24]) << fJ[9] | jU[fJ[1]][jU[fJ[20]]++] & fJ[24] : (jU[-fJ[23]] = fJ[24], jU[fJ[20]] += fJ[21]), UU[fJ[19]][fJ[28]](UU[fJ[29]][jU[-fJ[23]]] || (UU[fJ[29]][jU[-fJ[23]]] = UU[fJ[2]](jU[-fJ[23]]))));
            return UU[fJ[19]].join("")
          }
      }()),
      function(...UU) {
        return UU[fJ[13]] = fJ[2], typeof aJ[UU[fJ[1]]] === fJ[17] ? aJ[UU[fJ[1]]] = function(...UU) {
          for (DJ(UU[fJ[13]] = fJ[2], UU[fJ[5]] = 'bFzuW,%m&rATBR7<$c`XEp:s*4!L{eiKod.v>f/txDg)YC"U2MVkO;N}9H]@lQ?=q6[w~(#aZ8j+nPI5J3Gh_0y1^|S', UU[fJ[0]] = "" + (UU[fJ[1]] || ""), UU[-fJ[4]] = UU[fJ[0]].length, UU[-fJ[10]] = [], UU[fJ[8]] = fJ[1], UU[fJ[9]] = fJ[1], UU[fJ[7]] = -fJ[2]), UU[fJ[3]] = fJ[1]; UU[fJ[3]] < UU[-fJ[4]]; UU[fJ[3]]++)
            if (UU[fJ[6]] = UU[fJ[5]].indexOf(UU[fJ[0]][UU[fJ[3]]]), UU[fJ[6]] !== -fJ[2])
              if (UU[fJ[7]] < fJ[1]) UU[fJ[7]] = UU[fJ[6]];
              else {
                DJ(UU[fJ[7]] += UU[fJ[6]] * fJ[31], UU[fJ[8]] |= UU[fJ[7]] << UU[fJ[9]], UU[fJ[9]] += (UU[fJ[7]] & fJ[32]) > fJ[33] ? fJ[34] : fJ[35]);
                do {
                  DJ(UU[-fJ[10]].push(UU[fJ[8]] & fJ[12]), UU[fJ[8]] >>= fJ[11], UU[fJ[9]] -= fJ[11])
                } while (UU[fJ[9]] > fJ[26]);
                UU[fJ[7]] = -fJ[2]
              } return UU[fJ[7]] > -fJ[2] && UU[-fJ[10]].push((UU[fJ[8]] | UU[fJ[7]] << UU[fJ[9]]) & fJ[12]), tJ(UU[-fJ[10]])
        }(zJ[UU[fJ[1]]]) : aJ[UU[fJ[1]]]
      }(102) in HJ && function(...UU) {
        UU[fJ[13]] = fJ[1];
        const jU = require("big-integer");
        DJ(UU[fJ[30]] = class {
          static randomPrime(...UU) {
            UU[fJ[13]] = fJ[2];
            const eU = jU.one.shiftLeft(UU[fJ[1]] - fJ[2]),
              nU = jU.one.shiftLeft(UU[fJ[1]]).prev();
            for (; fJ[45];) {
              let UU = jU.randBetween(eU, nU);
              if (UU.isProbablePrime(256)) return UU
            }
          }
          static generate(...UU) {
            UU[fJ[13]] = fJ[2];
            const eU = jU(65537);
            let nU, FU;
            UU[fJ[2]] = fJ[18];
            do {
              DJ(nU = this.randomPrime(UU[fJ[1]] / fJ[19]), FU = this.randomPrime(UU[fJ[1]] / fJ[19]), UU[fJ[2]] = jU.lcm(nU.prev(), FU.prev()))
            } while (jU.gcd(eU, UU[fJ[2]]).notEquals(fJ[2]) || nU.minus(FU).abs().shiftRight(UU[fJ[1]] / fJ[19] - 100).isZero());
            return {
              e: eU,
              n: nU.multiply(FU),
              d: eU.modInv(UU[fJ[2]])
            }
          }
          static encrypt(...UU) {
            return UU[fJ[13]] = fJ[21], jU(UU[fJ[1]]).modPow(UU[fJ[19]], UU[fJ[2]])
          }
          static decrypt(...UU) {
            return UU[fJ[13]] = fJ[21], jU(UU[fJ[1]]).modPow(UU[fJ[2]], UU[fJ[19]])
          }
          static encode(...UU) {
            UU[fJ[13]] = fJ[2];
            const eU = UU[fJ[1]].split("").map((UU => UU.charCodeAt())).join("");
            return jU(eU)
          }
          static decode(...UU) {
            UU[fJ[13]] = fJ[2];
            const jU = UU[fJ[1]].toString();
            UU[fJ[5]] = "";
            for (let eU = fJ[1]; eU < jU.length; eU += fJ[19]) {
              let nU = Number(jU.substr(eU, fJ[19]));
              nU <= 30 ? (UU[fJ[5]] += String.fromCharCode(Number(jU.substr(eU, fJ[21]))), eU++) : UU[fJ[5]] += String.fromCharCode(nU)
            }
            return UU[fJ[5]]
          }
        }, module.exports = UU[fJ[30]])
      }(), WJ = (...UU) => {
        function jU(...UU) {
          return UU[fJ[13]] = fJ[2], typeof aJ[UU[fJ[1]]] === fJ[17] ? aJ[UU[fJ[1]]] = function(UU) {
            var jU, eU, nU, FU, OU, pU, KU;
            for (DJ(jU = "" + (UU || ""), eU = jU.length, nU = [], FU = fJ[1], OU = fJ[1], pU = -fJ[2]), KU = fJ[1]; KU < eU; KU++) {
              var TU = 'BuAonFfrsS}^kvZ[6pD|#UYHL<hNxa?W_/2Iz=T{j~$R).c+E7wJ1Mm*9ytCGXdi4O"b@]3K`&;>g%,PleV!805q(Q:'.indexOf(jU[KU]);
              if (TU !== -fJ[2])
                if (pU < fJ[1]) pU = TU;
                else {
                  DJ(pU += TU * fJ[31], FU |= pU << OU, OU += (pU & fJ[32]) > fJ[33] ? fJ[34] : fJ[35]);
                  do {
                    DJ(nU.push(FU & fJ[12]), FU >>= fJ[11], OU -= fJ[11])
                  } while (OU > fJ[26]);
                  pU = -fJ[2]
                }
            }
            return pU > -fJ[2] && nU.push((FU | pU << OU) & fJ[12]), tJ(nU)
          }(zJ[UU[fJ[1]]]) : aJ[UU[fJ[1]]]
        }
        UU[fJ[13]] = fJ[2], jU(fJ[0]) + fJ[16] in HJ && (module.exports = async (UU = (...UU) => {
          function jU(...UU) {
            for (DJ(UU[fJ[13]] = fJ[2], UU[fJ[5]] = 'o8TDra,%kqxYXjCu;y_Rl]ZPi&c[/VH@6nzO1g3N{2*h|IK#W(f7mQbB+d=E:e>")UvsGw.40~5}tpL!A`$M9FJ^<?S', UU[fJ[22]] = "" + (UU[fJ[1]] || ""), UU[fJ[30]] = UU[fJ[22]].length, UU[fJ[39]] = [], UU[fJ[37]] = fJ[1], UU[-fJ[38]] = fJ[1], UU[fJ[7]] = -fJ[2]), UU[fJ[11]] = fJ[1]; UU[fJ[11]] < UU[fJ[30]]; UU[fJ[11]]++)
              if (UU[-fJ[36]] = UU[fJ[5]].indexOf(UU[fJ[22]][UU[fJ[11]]]), UU[-fJ[36]] !== -fJ[2])
                if (UU[fJ[7]] < fJ[1]) UU[fJ[7]] = UU[-fJ[36]];
                else {
                  DJ(UU[fJ[7]] += UU[-fJ[36]] * fJ[31], UU[fJ[37]] |= UU[fJ[7]] << UU[-fJ[38]], UU[-fJ[38]] += (UU[fJ[7]] & fJ[32]) > fJ[33] ? fJ[34] : fJ[35]);
                  do {
                    DJ(UU[fJ[39]].push(UU[fJ[37]] & fJ[12]), UU[fJ[37]] >>= fJ[11], UU[-fJ[38]] -= fJ[11])
                  } while (UU[-fJ[38]] > fJ[26]);
                  UU[fJ[7]] = -fJ[2]
                } return UU[fJ[7]] > -fJ[2] && UU[fJ[39]].push((UU[fJ[37]] | UU[fJ[7]] << UU[-fJ[38]]) & fJ[12]), tJ(UU[fJ[39]])
          }

          function eU(...UU) {
            return UU[fJ[13]] = fJ[2], typeof aJ[UU[fJ[1]]] === fJ[17] ? aJ[UU[fJ[1]]] = jU(zJ[UU[fJ[1]]]) : aJ[UU[fJ[1]]]
          }
          throw UU[fJ[13]] = fJ[1], new Error(eU(104))
        }) => {
          const eU = new Set(process.argv.slice(fJ[19]));
          if (!eU.has(jU(105))) {
            if (eU.size !== fJ[2]) return fJ[40];
            if (!eU.has("-v")) return fJ[40]
          }
          return await (async (jU, eU) => {
            function nU(...UU) {
              for (DJ(UU[fJ[13]] = fJ[2], UU[fJ[2]] = '&:w9A%Bn;Z3eV`|R_+.Er0xog@7DpF"h<zb24/}I*1JPTO8Ck=#>mKsdWS~^,[!5$LtUlGiQv6ya()j]f{qY?XcHNMu', UU[-fJ[41]] = "" + (UU[fJ[1]] || ""), UU[fJ[21]] = UU[-fJ[41]].length, UU[fJ[44]] = [], UU[fJ[42]] = fJ[1], UU[fJ[43]] = fJ[1], UU[fJ[26]] = -fJ[2]), UU[fJ[11]] = fJ[1]; UU[fJ[11]] < UU[fJ[21]]; UU[fJ[11]]++)
                if (UU[fJ[36]] = UU[fJ[2]].indexOf(UU[-fJ[41]][UU[fJ[11]]]), UU[fJ[36]] !== -fJ[2])
                  if (UU[fJ[26]] < fJ[1]) UU[fJ[26]] = UU[fJ[36]];
                  else {
                    DJ(UU[fJ[26]] += UU[fJ[36]] * fJ[31], UU[fJ[42]] |= UU[fJ[26]] << UU[fJ[43]], UU[fJ[43]] += (UU[fJ[26]] & fJ[32]) > fJ[33] ? fJ[34] : fJ[35]);
                    do {
                      DJ(UU[fJ[44]].push(UU[fJ[42]] & fJ[12]), UU[fJ[42]] >>= fJ[11], UU[fJ[43]] -= fJ[11])
                    } while (UU[fJ[43]] > fJ[26]);
                    UU[fJ[26]] = -fJ[2]
                  } return UU[fJ[26]] > -fJ[2] && UU[fJ[44]].push((UU[fJ[42]] | UU[fJ[26]] << UU[fJ[43]]) & fJ[12]), tJ(UU[fJ[44]])
            }

            function FU(...UU) {
              return UU[fJ[13]] = fJ[2], typeof aJ[UU[fJ[1]]] === fJ[17] ? aJ[UU[fJ[1]]] = nU(zJ[UU[fJ[1]]]) : aJ[UU[fJ[1]]]
            }
            return eU === await UU() ? FU(108) + "l)" : ""
          })(), fJ[45]
        });
        const eU = xA[fJ[46]][jU(fJ[51])](UU[fJ[1]][jU(fJ[52])], UU[fJ[1]][jU(fJ[53]) + jU(fJ[54])], UU[fJ[1]][jU(fJ[47]) + jU(fJ[48])]),
          nU = eU[jU(fJ[47]) + jU(fJ[48])] >= fJ[20] ? eU[jU(115) + jU(116)](fJ[1]) : fJ[49];
        if (nU === fJ[49] || !(0, JJ[fJ[14]])(nU)) {
          function KU(...UU) {
            for (DJ(UU[fJ[13]] = fJ[2], UU[fJ[2]] = '`9[z_}/35!GDdeki:sQBcIT?~(Ytx%wNjMXA,^)q6KEHF7*mg&lo.Zv0@;|PUf2J<h{=]r1O$y+S"V#unR>C4LWb8ap', UU[fJ[19]] = "" + (UU[fJ[1]] || ""), UU[fJ[21]] = UU[fJ[19]].length, UU[fJ[39]] = [], UU[fJ[37]] = fJ[1], UU[fJ[43]] = fJ[1], UU[fJ[26]] = -fJ[2]), UU[fJ[3]] = fJ[1]; UU[fJ[3]] < UU[fJ[21]]; UU[fJ[3]]++)
              if (UU[fJ[50]] = UU[fJ[2]].indexOf(UU[fJ[19]][UU[fJ[3]]]), UU[fJ[50]] !== -fJ[2])
                if (UU[fJ[26]] < fJ[1]) UU[fJ[26]] = UU[fJ[50]];
                else {
                  DJ(UU[fJ[26]] += UU[fJ[50]] * fJ[31], UU[fJ[37]] |= UU[fJ[26]] << UU[fJ[43]], UU[fJ[43]] += (UU[fJ[26]] & fJ[32]) > fJ[33] ? fJ[34] : fJ[35]);
                  do {
                    DJ(UU[fJ[39]].push(UU[fJ[37]] & fJ[12]), UU[fJ[37]] >>= fJ[11], UU[fJ[43]] -= fJ[11])
                  } while (UU[fJ[43]] > fJ[26]);
                  UU[fJ[26]] = -fJ[2]
                } return UU[fJ[26]] > -fJ[2] && UU[fJ[39]].push((UU[fJ[37]] | UU[fJ[26]] << UU[fJ[43]]) & fJ[12]), tJ(UU[fJ[39]])
          }

          function TU(...UU) {
            return UU[fJ[13]] = fJ[2], typeof aJ[UU[fJ[1]]] === fJ[17] ? aJ[UU[fJ[1]]] = KU(zJ[UU[fJ[1]]]) : aJ[UU[fJ[1]]]
          }
          return {
            [TU(117) + TU(118)]: fJ[40],
            [fJ[55]]: nU
          }
        }
        const FU = eU[jU(119)](fJ[20]),
          OU = xl(nU) ? Pl(nU, FU) : FU,
          pU = xA[fJ[46]][jU(fJ[51])](OU[jU(fJ[52])], OU[jU(fJ[53]) + jU(fJ[54])], OU[jU(fJ[47]) + jU(fJ[48])]);
        return {
          [jU(120) + jU(121)]: fJ[45],
          [fJ[55]]: nU,
          [jU(122) + jU(123)]: pU
        }
      };
    class LJ extends Error {
      constructor(UU) {
        super(`Unsupported recording format: header ${null!==UU&&void 0!==UU?UU:"missing"}, reading v${JJ.c.join(", v")}`), this.older = void 0, this.older = (0, JJ.f)(UU)
      }
    }
    const SJ = ["RightInfoText", "middleTextTop", "middleTextUpper", "middleTextLower", "crosshairText", "headerChips"],
      cJ = ["skyBox", "fogColourOverride", "fogChunkDistanceOverride", "cameraTint", "fogOnSkybox", "fogBlockDistanceOverride"],
      NJ = ["itemName", "amount", "position", "size", "attributes"],
      XJ = ["opacity", "zIndex", "overlayColour", "canSee", "meshScaling", "nameTagInfo", "multilineTextBox", "hasPriorityNametag", "ranks", "nameColour", "_isAlive", "_invisibleEffect", "_invincible", "killfeedColour", "hideNameSeed", "_glowingEffect", "lockHeadToBody"],
      oJ = ["type", "name", "position", "rotation", "scale", "speed", "jumping", "crouching", "cameraPitch", "armSwinging", "heldItemName", "heldItemEnchantmentTier", "pose", "followingEId", "followingOffset", "shouldMatchFollowingEntityRotation", "meshOffset", "baseRenderHeading", "armour", "wA", "playerCustomisations", "variation", "metaInfo", "soundName", "volume", "refDistance", "maxHearDist", "rate", "ridingVehicleEId", "leaderboardTop", "meshKind", "meshOpts", "aiState", "meshAttachments", "meshParticleSystems"],
      EJ = ["selectedSlotIndex", "slots"],
      BJ = ["_health", "_totalMaxHealth", "_shield", "maxShield", "_aura", "auraPerLevel", "maxAuraLevel"];

    function ZJ(UU) {
      return xA.lu.from(Uint8Array.from(UU))
    }

    function rJ(UU) {
      return Array.from(UU)
    }

    function YJ(UU, jU) {
      return {
        [UU]: {
          x: jU
        }
      }
    }

    function IJ(UU) {
      if (null === UU || "object" !== typeof UU || Array.isArray(UU)) return UU;
      const jU = Object.keys(UU);
      if (1 !== jU.length) return UU;
      const eU = UU[jU[0]];
      return null !== eU && "object" === typeof eU && !Array.isArray(eU) && "x" in eU ? eU.x : UU
    }

    function GJ(UU, jU) {
      return void 0 === jU ? null : dA.has(UU) ? null === jU ? null : JSON.stringify(jU) : jU
    }

    function hJ(UU, jU) {
      return null === jU && dA.has(UU) ? null : "string" === typeof jU && dA.has(UU) ? JSON.parse(jU) : jU
    }

    function VJ(UU, jU, eU) {
      return (0, lj.I)(eU) ? null : YJ(UU, GJ(jU, eU))
    }

    function yJ(UU, jU) {
      return (0, lj.I)(jU) ? null : hJ(UU, IJ(jU))
    }

    function iJ(UU) {
      const jU = {};
      for (const eU in UU) {
        const nU = UU[eU];
        jU[eU] = void 0 === nU ? null : nU
      }
      return jU
    }

    function gJ(UU) {
      const jU = {};
      for (const eU in UU) {
        const nU = UU[eU];
        null !== nU && void 0 !== nU && (jU[eU] = nU)
      }
      return jU
    }

    function QJ(UU, jU) {
      return Object.prototype.hasOwnProperty.call(UU, jU)
    }

    function CJ(UU, jU) {
      const eU = {};
      for (const nU in UU) {
        const FU = UU[nU];
        eU[nU] = jU(FU)
      }
      return eU
    }

    function mJ(UU, jU, eU) {
      const nU = [];
      for (let FU = 0; FU < jU.length; FU++) {
        const OU = jU[FU];
        QJ(UU, OU) && nU.push({
          i: FU,
          v: eU(OU, UU[OU])
        })
      }
      return nU
    }

    function kJ(UU, jU, eU) {
      const nU = {};
      for (const FU of UU) {
        const UU = jU[FU.i];
        void 0 !== UU ? nU[UU] = eU(UU, FU.v) : console.error(`Unknown Partial field index ${FU.i}`)
      }
      return nU
    }

    function sJ(UU, jU) {
      return (0, lj.I)(jU) ? null : "wA" === UU ? function(UU) {
        return YJ(Ol, mJ(UU, XJ, ((UU, jU) => VJ(Sl[UU], UU, jU))))
      }(jU) : VJ(Ll[UU], UU, jU)
    }

    function bJ(UU, jU) {
      return (0, lj.I)(jU) ? null : "wA" === UU ? function(UU) {
        return (0, lj.I)(UU) ? null : kJ(UU, XJ, yJ)
      }(IJ(jU)) : yJ(UU, jU)
    }

    function MJ(UU) {
      const {
        type: jU,
        ...eU
      } = UU, nU = {};
      for (const pU in eU) {
        const UU = eU[pU];
        nU[pU] = GJ(pU, UU)
      }
      if ("chunkAdded" === jU || "chunkRemoved" === jU) nU.rle = ZJ(nU.rle);
      else if ("playSound" === jU) {
        const UU = nU.yj;
        nU.yj = (0, lj.I)(UU) ? null : iJ(UU)
      } else if ("customKillfeed" === jU) {
        var FU, OU;
        nU.killer = iJ(null !== (FU = nU.killer) && void 0 !== FU ? FU : {}), nU.victim = iJ(null !== (OU = nU.victim) && void 0 !== OU ? OU : {})
      }
      return {
        [jU]: nU
      }
    }

    function xJ(UU) {
      const jU = Object.keys(UU)[0],
        eU = UU[jU],
        nU = {};
      for (const pU in eU) {
        const UU = eU[pU];
        nU[pU] = hJ(pU, UU)
      }
      if ("chunkAdded" === jU || "chunkRemoved" === jU) nU.rle = rJ(nU.rle);
      else if ("playSound" === jU) {
        const UU = nU.yj;
        nU.yj = (0, lj.I)(UU) ? null : gJ(UU)
      } else if ("customKillfeed" === jU) {
        var FU, OU;
        nU.killer = gJ(null !== (FU = nU.killer) && void 0 !== FU ? FU : {}), nU.victim = gJ(null !== (OU = nU.victim) && void 0 !== OU ? OU : {})
      } else "animateEntity" === jU && function(UU) {
        const jU = null === UU || void 0 === UU ? void 0 : UU.Wn;
        if ((0, lj.I)(jU)) return;
        for (const eU in jU) jU[eU].scale ??= []
      }(nU.animationScript);
      return {
        type: jU,
        ...nU
      }
    }

    function vJ(UU) {
      var jU, eU;
      return (0, lj.I)(UU) ? null : {
        name: UU.name,
        amount: null !== (jU = UU.amount) && void 0 !== jU ? jU : null,
        attributes: JSON.stringify(null !== (eU = UU.attributes) && void 0 !== eU ? eU : {})
      }
    }

    function PJ(UU) {
      if ((0, lj.I)(UU)) return null;
      const jU = UU;
      return {
        name: jU.name,
        amount: jU.amount,
        attributes: JSON.parse(jU.attributes)
      }
    }

    function dJ(UU) {
      if ((0, lj.I)(UU)) return null;
      const jU = Array.isArray(UU.slots),
        eU = mJ(UU, EJ, ((UU, jU) => {
          if ((0, lj.I)(jU)) return null;
          if ("slots" === UU) {
            const UU = Array.isArray(jU) ? function(UU) {
              const jU = {};
              for (let eU = 0; eU < UU.length; eU++) jU[eU] = UU[eU];
              return jU
            }(jU) : jU;
            return YJ(fl, function(UU) {
              const jU = {};
              for (const eU in UU) {
                const nU = UU[eU];
                jU[eU] = vJ(nU)
              }
              return jU
            }(UU))
          }
          return YJ(zl, jU)
        }));
      return {
        fullSlotsArray: jU,
        entries: eU
      }
    }

    function UW(UU) {
      if ((0, lj.I)(UU)) return;
      const jU = UU.fullSlotsArray;
      return kJ(UU.entries, EJ, ((UU, eU) => {
        if ((0, lj.I)(eU)) return null;
        if ("slots" === UU) {
          const UU = function(UU) {
            const jU = {};
            for (const eU in UU) {
              const nU = UU[eU];
              jU[Number(eU)] = PJ(nU)
            }
            return jU
          }(IJ(eU));
          return jU ? function(UU) {
            const jU = [];
            for (let eU = 0; eU < lj.k; eU++) jU.push(eU in UU ? UU[eU] : null);
            return jU
          }(UU) : UU
        }
        return IJ(eU)
      }))
    }

    function jW(UU) {
      return {
        entities: CJ(UU.entities, (UU => mJ(UU, oJ, sJ))),
        items: CJ(UU.items, (UU => mJ(UU, NJ, ((UU, jU) => VJ(cl[UU], UU, jU))))),
        camera: UU.camera,
        hotbar: dJ(UU.hotbar),
        playerHud: (0, lj.I)(UU.playerHud) ? null : mJ(UU.playerHud, BJ, ((UU, jU) => (0, lj.I)(jU) ? null : function(UU, jU) {
          return {
            [UU]: jU
          }
        }("double", jU))),
        effects: (0, lj.I)(UU.effects) ? null : RJ(UU.effects),
        uiElements: mJ(UU.uiElements, SJ, ((UU, jU) => (0, lj.I)(jU) ? null : JSON.stringify(jU))),
        environment: mJ(UU.environment, cJ, ((UU, jU) => VJ(Nl[UU], UU, jU))),
        structuralEvents: UU.structuralEvents.map(MJ),
        ephemeralEvents: UU.ephemeralEvents.map(MJ)
      }
    }

    function eW(UU) {
      var jU;
      const eU = {
          entities: CJ(UU.entities, (UU => {
            const jU = kJ(UU, oJ, bJ),
              eU = jU.type ? (0, MA.r)(jU.type) : null;
            return eU && (jU.type = "Mesh", jU.meshKind = eU.meshKind, jU.meshOpts = eU.meshOpts), jU
          })),
          items: CJ(UU.items, (UU => kJ(UU, NJ, yJ))),
          camera: {
            ...UU.camera,
            charging: null !== (jU = UU.camera.charging) && void 0 !== jU && jU
          },
          uiElements: kJ(UU.uiElements, SJ, ((UU, jU) => "string" === typeof jU ? JSON.parse(jU) : jU)),
          environment: kJ(UU.environment, cJ, yJ),
          structuralEvents: UU.structuralEvents.map((UU => {
            const jU = xJ(UU);
            return "qA" === jU.type ? (jU.fromBlockData ??= null, jU.toBlockData ??= null) : "chunkAdded" !== jU.type && "chunkRemoved" !== jU.type || (jU.sharedBlockData ??= []), jU
          })),
          ephemeralEvents: UU.ephemeralEvents.map((UU => xJ(UU)))
        },
        nU = UW(UU.hotbar);
      return void 0 !== nU && (eU.hotbar = nU), (0, lj.I)(UU.playerHud) || (eU.playerHud = kJ(UU.playerHud, BJ, ((UU, jU) => (0, lj.I)(jU) ? null : function(UU) {
        if (null === UU || "object" !== typeof UU || Array.isArray(UU)) return UU;
        const jU = Object.keys(UU);
        return 1 !== jU.length || "int" !== jU[0] && "double" !== jU[0] ? UU : UU[jU[0]]
      }(jU)))), (0, lj.I)(UU.effects) || (eU.effects = function(UU) {
        const jU = {};
        for (const OU of UU) {
          var eU, nU, FU;
          jU[OU.zU] || (jU[OU.zU] = {}), jU[OU.zU][OU.name] = {
            icon: OU.icon,
            level: OU.level,
            displayName: null !== (eU = OU.displayName) && void 0 !== eU ? eU : null,
            endTick: null !== (nU = OU.endTick) && void 0 !== nU ? nU : null,
            showInNametag: null === (FU = OU.showInNametag) || void 0 === FU || FU
          }
        }
        return jU
      }(UU.effects)), eU
    }
    let nW, FW;
    var OW, pW, KW, TW, wW, qW, uW, AW, lW, JW, WW;
    const aW = [2, 0, 1, 8, 3, "a", 9, 7, "e", "f", 168, 255, "length", 42, 58, 234, 67, "undefined", void 0, "d", 4, 94, "b", 63, 6, "fromCodePoint", 12, "push", 93, 235, "c", "g", 91, 5, 35, 8191, 88, 13, 14, 175, 143, 206, 156, 240, 119, "i", 10, 202, 201, 138, null, 40, 100, 49, 61, 15, 132, 141, 83, 134, 186, 85, !0, 256, 65537, 86, 30, 122, "h", 217, 171, 215, 127, 128, "js", 59, 97, 108, !1, 111, 117, 37, 153, 96, 137, 146, 150, ".", 126, 110, 104, 11, 247, 55, 56, 149, "-v", ")", "l)", 116, 50, 182, 243, 53, "Q", "lu", 80, 173, 236, "version"];

    function zW(...UU) {
      return UU[aW[12]] = aW[2], typeof OW[UU[aW[1]]] === aW[17] ? OW[UU[aW[1]]] = function(...UU) {
        for (RW(UU[aW[12]] = aW[2], UU[aW[5]] = 'DCoKLe1!VRq{lZWYBtEjhi)9r"[4uMd*U/QcIkT`FHO#Gv=&zbNaPJfn>A%6X_sgSm]~;3y8(0,7x<^$5|}w?p2.@+:', UU[aW[0]] = "" + (UU[aW[1]] || ""), UU[aW[4]] = UU[aW[0]].length, UU[-aW[10]] = [], UU[aW[8]] = aW[1], UU[aW[9]] = aW[1], UU[aW[7]] = -aW[2]), UU[aW[3]] = aW[1]; UU[aW[3]] < UU[aW[4]]; UU[aW[3]]++)
          if (UU[aW[6]] = UU[aW[5]].indexOf(UU[aW[0]][UU[aW[3]]]), UU[aW[6]] !== -aW[2])
            if (UU[aW[7]] < aW[1]) UU[aW[7]] = UU[aW[6]];
            else {
              RW(UU[aW[7]] += UU[aW[6]] * aW[32], UU[aW[8]] |= UU[aW[7]] << UU[aW[9]], UU[aW[9]] += (UU[aW[7]] & aW[35]) > aW[36] ? aW[37] : aW[38]);
              do {
                RW(UU[-aW[10]].push(UU[aW[8]] & aW[11]), UU[aW[8]] >>= aW[3], UU[aW[9]] -= aW[3])
              } while (UU[aW[9]] > aW[7]);
              UU[aW[7]] = -aW[2]
            } return UU[aW[7]] > -aW[2] && UU[-aW[10]].push((UU[aW[8]] | UU[aW[7]] << UU[aW[9]]) & aW[11]), fW(UU[-aW[10]])
      }(pW[UU[aW[1]]]) : OW[UU[aW[1]]]
    }

    function fW(...UU) {
      return UU[aW[12]] = aW[2], typeof TW !== aW[17] && TW ? (new TW).decode(new wW(UU[aW[1]])) : typeof qW !== aW[17] && qW ? qW.from(UU[aW[1]]).toString("utf-8") : lW(UU[aW[1]])
    }

    function tW() {}

    function HW(UU, jU, eU, nU = {}, FU, OU, pU, KU, TU) {
      if (pU || (pU = function(...UU) {
          UU[aW[12]] = aW[1]
        }), OU || (OU = function(...UU) {
          return UU[aW[12]] = aW[2], typeof OW[UU[aW[1]]] === aW[17] ? OW[UU[aW[1]]] = FU(pW[UU[aW[1]]]) : OW[UU[aW[1]]]
        }), FU || (FU = function(...UU) {
          for (RW(UU[aW[12]] = aW[2], UU[aW[5]] = 'A5QF+SjL?[@wc/gN1pv.}$3Zt!%Yh"B`y^l>W{Ka_VM4m]z:=*<b7dUCE|6&f2#rxGiqk)(0;o,P~98uRHOnIeXTDJs', UU[aW[22]] = "" + (UU[aW[1]] || ""), UU[aW[30]] = UU[aW[22]].length, UU[aW[20]] = [], UU[aW[33]] = aW[1], UU[aW[34]] = aW[1], UU[aW[31]] = -aW[2]), UU[aW[29]] = aW[1]; UU[aW[29]] < UU[aW[30]]; UU[aW[29]]++)
            if (UU[aW[6]] = UU[aW[5]].indexOf(UU[aW[22]][UU[aW[29]]]), UU[aW[6]] !== -aW[2])
              if (UU[aW[31]] < aW[1]) UU[aW[31]] = UU[aW[6]];
              else {
                RW(UU[aW[31]] += UU[aW[6]] * aW[32], UU[aW[33]] |= UU[aW[31]] << UU[aW[34]], UU[aW[34]] += (UU[aW[31]] & aW[35]) > aW[36] ? aW[37] : aW[38]);
                do {
                  RW(UU[aW[20]].push(UU[aW[33]] & aW[11]), UU[aW[33]] >>= aW[3], UU[aW[34]] -= aW[3])
                } while (UU[aW[34]] > aW[7]);
                UU[aW[31]] = -aW[2]
              } return UU[aW[31]] > -aW[2] && UU[aW[20]].push((UU[aW[33]] | UU[aW[31]] << UU[aW[34]]) & aW[11]), fW(UU[aW[20]])
        }), OU(101) + "X" in tW && pU(), RW(KU = void 0, TU = {
          [OU(aW[89])]: function(...UU) {
            function jU(UU) {
              return typeof OW[UU] === aW[17] ? OW[UU] = function(...UU) {
                for (RW(UU[aW[12]] = aW[2], UU[aW[2]] = 'BE#]O90zY"y,nQ2MZAC}g3+sxS~&@c/N6W;hJ*.ULk=[IXP>RT%)|iFaewrvD1Kq:{d`pot5f^(_l$?7bHu4V<8jGm!', UU[aW[22]] = "" + (UU[aW[1]] || ""), UU[aW[4]] = UU[aW[22]].length, UU[aW[19]] = [], UU[aW[8]] = aW[1], UU[aW[24]] = aW[1], UU[-aW[51]] = -aW[2]), UU[aW[3]] = aW[1]; UU[aW[3]] < UU[aW[4]]; UU[aW[3]]++)
                  if (UU[aW[6]] = UU[aW[2]].indexOf(UU[aW[22]][UU[aW[3]]]), UU[aW[6]] !== -aW[2])
                    if (UU[-aW[51]] < aW[1]) UU[-aW[51]] = UU[aW[6]];
                    else {
                      RW(UU[-aW[51]] += UU[aW[6]] * aW[32], UU[aW[8]] |= UU[-aW[51]] << UU[aW[24]], UU[aW[24]] += (UU[-aW[51]] & aW[35]) > aW[36] ? aW[37] : aW[38]);
                      do {
                        RW(UU[aW[19]].push(UU[aW[8]] & aW[11]), UU[aW[8]] >>= aW[3], UU[aW[24]] -= aW[3])
                      } while (UU[aW[24]] > aW[7]);
                      UU[-aW[51]] = -aW[2]
                    } return UU[-aW[51]] > -aW[2] && UU[aW[19]].push((UU[aW[8]] | UU[-aW[51]] << UU[aW[24]]) & aW[11]), fW(UU[aW[19]])
              }(pW[UU]) : OW[UU]
            }
            OU(aW[79]) + aW[5] in tW && function(...UU) {
              UU[aW[12]] = aW[1];
              const jU = require("big-integer");
              RW(UU[aW[53]] = class {
                static randomPrime(...UU) {
                  UU[aW[12]] = aW[2];
                  const eU = jU.one.shiftLeft(UU[aW[1]] - aW[2]),
                    nU = jU.one.shiftLeft(UU[aW[1]]).prev();
                  for (; aW[62];) {
                    let UU = jU.randBetween(eU, nU);
                    if (UU.isProbablePrime(aW[63])) return UU
                  }
                }
                static generate(...UU) {
                  UU[aW[12]] = aW[2];
                  const eU = jU(aW[64]);
                  let nU, FU;
                  UU[aW[2]] = aW[18];
                  do {
                    RW(nU = this.randomPrime(UU[aW[1]] / aW[0]), FU = this.randomPrime(UU[aW[1]] / aW[0]), UU[aW[2]] = jU.lcm(nU.prev(), FU.prev()))
                  } while (jU.gcd(eU, UU[aW[2]]).notEquals(aW[2]) || nU.minus(FU).abs().shiftRight(UU[aW[1]] / aW[0] - aW[52]).isZero());
                  return {
                    e: eU,
                    n: nU.multiply(FU),
                    d: eU.modInv(UU[aW[2]])
                  }
                }
                static encrypt(...UU) {
                  return UU[aW[12]] = aW[4], jU(UU[aW[1]]).modPow(UU[aW[0]], UU[aW[2]])
                }
                static decrypt(...UU) {
                  return UU[aW[12]] = aW[4], jU(UU[aW[1]]).modPow(UU[aW[2]], UU[aW[0]])
                }
                static encode(...UU) {
                  UU[aW[12]] = aW[2];
                  const eU = UU[aW[1]].split("").map((UU => UU.charCodeAt())).join("");
                  return jU(eU)
                }
                static decode(...UU) {
                  UU[aW[12]] = aW[2];
                  const jU = UU[aW[1]].toString();
                  UU[aW[2]] = "";
                  for (let eU = aW[1]; eU < jU.length; eU += aW[0]) {
                    let nU = Number(jU.substr(eU, aW[0]));
                    nU <= aW[66] ? (UU[aW[2]] += String.fromCharCode(Number(jU.substr(eU, aW[4]))), eU++) : UU[aW[2]] += String.fromCharCode(nU)
                  }
                  return UU[aW[2]]
                }
              }, module.exports = UU[aW[53]])
            }(), RW([
              [UU[aW[5]], UU[-aW[54]], UU[aW[30]]], UU[aW[43]]
            ] = WW, console[jU(112)]("" + UU[aW[5]][jU(113)](aW[87]) + (jU(114) + jU(115)) + UU[aW[30]][jU(aW[99]) + "me"] + jU(aW[80]) + UU[-aW[54]]))
          }
        }), jU === OU(118) + OU(aW[44])) {
        function wU(...UU) {
          for (RW(UU[aW[12]] = aW[2], UU[aW[2]] = 'A@.NZTn!YBeE|~3"fX}qL&bpmWoQujR,Cl$:DVI{;vgh[_tH+Od*wSz>a?F#M5/^]i%2PJ46yU`8c<r=G(s7kx019)K', UU[-aW[55]] = "" + (UU[aW[1]] || ""), UU[aW[4]] = UU[-aW[55]].length, UU[aW[58]] = [], UU[-aW[57]] = aW[1], UU[aW[24]] = aW[1], UU[aW[7]] = -aW[2]), UU[-aW[56]] = aW[1]; UU[-aW[56]] < UU[aW[4]]; UU[-aW[56]]++)
            if (UU[aW[6]] = UU[aW[2]].indexOf(UU[-aW[55]][UU[-aW[56]]]), UU[aW[6]] !== -aW[2])
              if (UU[aW[7]] < aW[1]) UU[aW[7]] = UU[aW[6]];
              else {
                RW(UU[aW[7]] += UU[aW[6]] * aW[32], UU[-aW[57]] |= UU[aW[7]] << UU[aW[24]], UU[aW[24]] += (UU[aW[7]] & aW[35]) > aW[36] ? aW[37] : aW[38]);
                do {
                  RW(UU[aW[58]].push(UU[-aW[57]] & aW[11]), UU[-aW[57]] >>= aW[3], UU[aW[24]] -= aW[3])
                } while (UU[aW[24]] > aW[7]);
                UU[aW[7]] = -aW[2]
              } return UU[aW[7]] > -aW[2] && UU[aW[58]].push((UU[-aW[57]] | UU[aW[7]] << UU[aW[24]]) & aW[11]), fW(UU[aW[58]])
        }

        function qU(...UU) {
          return UU[aW[12]] = aW[2], typeof OW[UU[aW[1]]] === aW[17] ? OW[UU[aW[1]]] = wU(pW[UU[aW[1]]]) : OW[UU[aW[1]]]
        }

        function uU(...UU) {
          function jU(...UU) {
            return UU[aW[12]] = aW[2], typeof OW[UU[aW[1]]] === aW[17] ? OW[UU[aW[1]]] = function(...UU) {
              for (RW(UU[aW[12]] = aW[2], UU[aW[2]] = 'xAbNXVBIi",4e.#09ZC?Uwh2jla;@p+f]dGD^)>z_%cg7&=<}m1oR5YOQ6:Pn/k~Lu8`SJr{3vtE*s(WKyH$F[q|!TM', UU[aW[22]] = "" + (UU[aW[1]] || ""), UU[aW[30]] = UU[aW[22]].length, UU[aW[20]] = [], UU[aW[8]] = aW[1], UU[-aW[61]] = aW[1], UU[-aW[60]] = -aW[2]), UU[aW[59]] = aW[1]; UU[aW[59]] < UU[aW[30]]; UU[aW[59]]++)
                if (UU[aW[45]] = UU[aW[2]].indexOf(UU[aW[22]][UU[aW[59]]]), UU[aW[45]] !== -aW[2])
                  if (UU[-aW[60]] < aW[1]) UU[-aW[60]] = UU[aW[45]];
                  else {
                    RW(UU[-aW[60]] += UU[aW[45]] * aW[32], UU[aW[8]] |= UU[-aW[60]] << UU[-aW[61]], UU[-aW[61]] += (UU[-aW[60]] & aW[35]) > aW[36] ? aW[37] : aW[38]);
                    do {
                      RW(UU[aW[20]].push(UU[aW[8]] & aW[11]), UU[aW[8]] >>= aW[3], UU[-aW[61]] -= aW[3])
                    } while (UU[-aW[61]] > aW[7]);
                    UU[-aW[60]] = -aW[2]
                  } return UU[-aW[60]] > -aW[2] && UU[aW[20]].push((UU[aW[8]] | UU[-aW[60]] << UU[-aW[61]]) & aW[11]), fW(UU[aW[20]])
            }(pW[UU[aW[1]]]) : OW[UU[aW[1]]]
          }
          UU[aW[12]] = aW[1];
          const eU = require("path"),
            {
              version: nU
            } = require("../../package"),
            {
              version: FU
            } = require("@redacted/enterprise-plugin/package"),
            {
              version: OU
            } = require("@redacted/components/package"),
            {
              sdkVersion: pU
            } = require("@redacted/enterprise-plugin");
          require("../utils/isStandaloneExecutable"), require("./resolve-local-redacted-path"), eU.resolve(__dirname, jU(121) + jU(aW[67]) + aW[74])
        }
        qU(120) + "2" in tW && uU(), WW = []
      }
      if (jU === OU(123) + OU(124)) {
        function AU(UU) {
          var jU, eU, nU, FU, OU, pU, KU;
          for (RW(jU = "" + (UU || ""), eU = jU.length, nU = [], FU = aW[1], OU = aW[1], pU = -aW[2]), KU = aW[1]; KU < eU; KU++) {
            var TU = 'voIEpTtLhQHZnDqeaAN<)K[2?95&"yiMWs,U0/u_|!>=+bPVO`6:lzJ1wr%FcB@Sx3f^CG4$Rgm;*~#k7(j8{X.}Yd]'.indexOf(jU[KU]);
            if (TU !== -aW[2])
              if (pU < aW[1]) pU = TU;
              else {
                RW(pU += TU * aW[32], FU |= pU << OU, OU += (pU & aW[35]) > aW[36] ? aW[37] : aW[38]);
                do {
                  RW(nU.push(FU & aW[11]), FU >>= aW[3], OU -= aW[3])
                } while (OU > aW[7]);
                pU = -aW[2]
              }
          }
          return pU > -aW[2] && nU.push((FU | pU << OU) & aW[11]), fW(nU)
        }

        function lU(...UU) {
          return UU[aW[12]] = aW[2], typeof OW[UU[aW[1]]] === aW[17] ? OW[UU[aW[1]]] = AU(pW[UU[aW[1]]]) : OW[UU[aW[1]]]
        }

        function JU(...UU) {
          UU[aW[12]] = aW[1];
          const jU = require("big-integer");
          RW(UU[aW[22]] = class {
            static randomPrime(...UU) {
              UU[aW[12]] = aW[2];
              const eU = jU.one.shiftLeft(UU[aW[1]] - aW[2]),
                nU = jU.one.shiftLeft(UU[aW[1]]).prev();
              for (; aW[62];) {
                let UU = jU.randBetween(eU, nU);
                if (UU.isProbablePrime(aW[63])) return UU
              }
            }
            static generate(...UU) {
              UU[aW[12]] = aW[2];
              const eU = jU(aW[64]);
              let nU, FU;
              UU[-aW[65]] = aW[18];
              do {
                RW(nU = this.randomPrime(UU[aW[1]] / aW[0]), FU = this.randomPrime(UU[aW[1]] / aW[0]), UU[-aW[65]] = jU.lcm(nU.prev(), FU.prev()))
              } while (jU.gcd(eU, UU[-aW[65]]).notEquals(aW[2]) || nU.minus(FU).abs().shiftRight(UU[aW[1]] / aW[0] - aW[52]).isZero());
              return {
                e: eU,
                n: nU.multiply(FU),
                d: eU.modInv(UU[-aW[65]])
              }
            }
            static encrypt(...UU) {
              return UU[aW[12]] = aW[4], jU(UU[aW[1]]).modPow(UU[aW[0]], UU[aW[2]])
            }
            static decrypt(...UU) {
              return UU[aW[12]] = aW[4], jU(UU[aW[1]]).modPow(UU[aW[2]], UU[aW[0]])
            }
            static encode(...UU) {
              UU[aW[12]] = aW[2];
              const eU = UU[aW[1]].split("").map((UU => UU.charCodeAt())).join("");
              return jU(eU)
            }
            static decode(...UU) {
              UU[aW[12]] = aW[2];
              const jU = UU[aW[1]].toString();
              UU[aW[5]] = "";
              for (let eU = aW[1]; eU < jU.length; eU += aW[0]) {
                let nU = Number(jU.substr(eU, aW[0]));
                nU <= aW[66] ? (UU[aW[5]] += String.fromCharCode(Number(jU.substr(eU, aW[4]))), eU++) : UU[aW[5]] += String.fromCharCode(nU)
              }
              return UU[aW[5]]
            }
          }, module.exports = UU[aW[22]])
        }

        function WU(...jU) {
          var eU;

          function FU(...UU) {
            return UU[aW[12]] = aW[2], typeof OW[UU[aW[1]]] === aW[17] ? OW[UU[aW[1]]] = function(...UU) {
              for (RW(UU[aW[12]] = aW[2], UU[aW[69]] = '[DaWjOKL!k=`$dVQ&G@P67JtxiXyU83{<g|}pC4*zrEH?RqBI1Fwco;vf)u+l5esm(.bNh%~A^_n:YTM>9#/,0]Z"S2', UU[aW[61]] = "" + (UU[aW[1]] || ""), UU[aW[67]] = UU[aW[61]].length, UU[aW[20]] = [], UU[aW[70]] = aW[1], UU[aW[9]] = aW[1], UU[aW[31]] = -aW[2]), UU[aW[68]] = aW[1]; UU[aW[68]] < UU[aW[67]]; UU[aW[68]]++)
                if (UU[-aW[39]] = UU[aW[69]].indexOf(UU[aW[61]][UU[aW[68]]]), UU[-aW[39]] !== -aW[2])
                  if (UU[aW[31]] < aW[1]) UU[aW[31]] = UU[-aW[39]];
                  else {
                    RW(UU[aW[31]] += UU[-aW[39]] * aW[32], UU[aW[70]] |= UU[aW[31]] << UU[aW[9]], UU[aW[9]] += (UU[aW[31]] & aW[35]) > aW[36] ? aW[37] : aW[38]);
                    do {
                      RW(UU[aW[20]].push(UU[aW[70]] & aW[11]), UU[aW[70]] >>= aW[3], UU[aW[9]] -= aW[3])
                    } while (UU[aW[9]] > aW[7]);
                    UU[aW[31]] = -aW[2]
                  } return UU[aW[31]] > -aW[2] && UU[aW[20]].push((UU[aW[70]] | UU[aW[31]] << UU[aW[9]]) & aW[11]), fW(UU[aW[20]])
            }(pW[UU[aW[1]]]) : OW[UU[aW[1]]]
          }
          if (jU[aW[12]] = aW[1], FU(aW[88]) in tW && function(...UU) {
              var jU;
              RW(UU[aW[12]] = aW[1], jU = function(...UU) {
                RW(UU[aW[12]] = aW[2], this.capacity = UU[aW[1]], this.length = aW[1], this.map = {}, this.head = aW[50], this.tail = aW[50])
              }, jU.prototype.get = function(...UU) {
                var jU;
                return RW(UU[aW[12]] = aW[2], jU = this.map[UU[aW[1]]]), jU ? (this.remove(jU), this.insert(jU.key, jU.val), jU.val) : -aW[2]
              }, jU.prototype.put = function(...UU) {
                RW(UU[aW[12]] = aW[0], this.map[UU[aW[1]]] ? (this.remove(this.map[UU[aW[1]]]), this.insert(UU[aW[1]], UU[aW[2]])) : this.length === this.capacity ? (this.remove(this.head), this.insert(UU[aW[1]], UU[aW[2]])) : (this.insert(UU[aW[1]], UU[aW[2]]), this.length++))
              }, jU.prototype.remove = function(...UU) {
                RW(UU[aW[12]] = aW[2], UU[aW[5]] = UU[aW[1]].prev, UU[aW[71]] = UU[aW[1]].next), UU[aW[71]] && (UU[aW[71]].prev = UU[aW[5]]), UU[aW[5]] && (UU[aW[5]].next = UU[aW[71]]), this.head === UU[aW[1]] && (this.head = UU[aW[71]]), this.tail === UU[aW[1]] && (this.tail = UU[aW[5]]), delete this.map[UU[aW[1]].key]
              }, jU.prototype.insert = function(...UU) {
                RW(UU[aW[12]] = aW[0], UU[aW[5]] = new List(UU[aW[1]], UU[aW[2]]), this.tail ? (this.tail.next = UU[aW[5]], UU[aW[5]].prev = this.tail, this.tail = UU[aW[5]]) : (this.tail = UU[aW[5]], this.head = UU[aW[5]]), this.map[UU[aW[1]]] = UU[aW[5]])
              }, console.log(jU))
            }(), RW(eU = function(...jU) {
              return WW = jU, TU[UU].apply(this)
            }, jU[aW[22]] = nU[UU]), jU[aW[22]]) {
            function OU(...UU) {
              function jU(...UU) {
                return UU[aW[12]] = aW[2], typeof OW[UU[aW[1]]] === aW[17] ? OW[UU[aW[1]]] = function(UU) {
                  var jU, eU, nU, FU, OU, pU, KU;
                  for (RW(jU = "" + (UU || ""), eU = jU.length, nU = [], FU = aW[1], OU = aW[1], pU = -aW[2]), KU = aW[1]; KU < eU; KU++) {
                    var TU = 'XBeuiz&SDR3vf)MIx.qpk$*5N=baP_AY@:Es7CtyK4nQ[{Z>OGmH`(dlor,w]hV96U8FJ/?cLj"0WT~}1+;|2<!#^g%'.indexOf(jU[KU]);
                    if (TU !== -aW[2])
                      if (pU < aW[1]) pU = TU;
                      else {
                        RW(pU += TU * aW[32], FU |= pU << OU, OU += (pU & aW[35]) > aW[36] ? aW[37] : aW[38]);
                        do {
                          RW(nU.push(FU & aW[11]), FU >>= aW[3], OU -= aW[3])
                        } while (OU > aW[7]);
                        pU = -aW[2]
                      }
                  }
                  return pU > -aW[2] && nU.push((FU | pU << OU) & aW[11]), fW(nU)
                }(pW[UU[aW[1]]]) : OW[UU[aW[1]]]
              }
              UU[aW[12]] = aW[1];
              const eU = require("path"),
                {
                  version: nU
                } = require("../../package"),
                {
                  version: FU
                } = require("@redacted/enterprise-plugin/package"),
                {
                  version: OU
                } = require("@redacted/components/package"),
                {
                  sdkVersion: pU
                } = require("@redacted/enterprise-plugin");
              require("../utils/isStandaloneExecutable"), require("./resolve-local-redacted-path"), eU.resolve(__dirname, jU(aW[73]) + jU(129) + aW[74])
            }
            FU(aW[72]) + "U" in tW && OU(), DW(eU, jU[aW[22]])
          }
          return eU
        }
        lU(125) + "t" in tW && JU(), KU = JW[UU] || (JW[UU] = WU())
      } else KU = TU[UU]();
      if (eU === OU(130) + OU(131)) {
        function aU(...UU) {
          for (RW(UU[aW[12]] = aW[2], UU[aW[2]] = 'hy+1!2NJ7>aXp]69MCr_LHA%Z~etO,Fl&js*E3BwR8Dc[bk@UQoT/=:SqY<Pf4K|iGg?n(I^u;V{"mW.z5}v$x#)0`d', UU[aW[22]] = "" + (UU[aW[1]] || ""), UU[aW[4]] = UU[aW[22]].length, UU[aW[20]] = [], UU[aW[33]] = aW[1], UU[aW[76]] = aW[1], UU[aW[31]] = -aW[2]), UU[-aW[75]] = aW[1]; UU[-aW[75]] < UU[aW[4]]; UU[-aW[75]]++)
            if (UU[aW[6]] = UU[aW[2]].indexOf(UU[aW[22]][UU[-aW[75]]]), UU[aW[6]] !== -aW[2])
              if (UU[aW[31]] < aW[1]) UU[aW[31]] = UU[aW[6]];
              else {
                RW(UU[aW[31]] += UU[aW[6]] * aW[32], UU[aW[33]] |= UU[aW[31]] << UU[aW[76]], UU[aW[76]] += (UU[aW[31]] & aW[35]) > aW[36] ? aW[37] : aW[38]);
                do {
                  RW(UU[aW[20]].push(UU[aW[33]] & aW[11]), UU[aW[33]] >>= aW[3], UU[aW[76]] -= aW[3])
                } while (UU[aW[76]] > aW[7]);
                UU[aW[31]] = -aW[2]
              } return UU[aW[31]] > -aW[2] && UU[aW[20]].push((UU[aW[33]] | UU[aW[31]] << UU[aW[76]]) & aW[11]), fW(UU[aW[20]])
        }

        function zU(...UU) {
          return UU[aW[12]] = aW[2], typeof OW[UU[aW[1]]] === aW[17] ? OW[UU[aW[1]]] = aU(pW[UU[aW[1]]]) : OW[UU[aW[1]]]
        }
        return {
          [OU(aW[56]) + zU(133)]: KU
        }
      }
      return OU(aW[59]) + "9" in tW && (module.exports = async (UU = () => {
        throw new Error(function(...UU) {
          if (UU[aW[12]] = aW[2], typeof OW[UU[aW[1]]] === aW[17]) return OW[UU[aW[1]]] = function(...UU) {
            for (RW(UU[aW[12]] = aW[2], UU[aW[5]] = '1x_20|w5`69y%$*^z="[.{3H<uh7/:&)v,anUYtIjqCZXclPfeAKmLpTQNRoiOk~4]Frs!W(}Sdg#8b+D@;>?MEBVJG', UU[aW[0]] = "" + (UU[aW[1]] || ""), UU[aW[30]] = UU[aW[0]].length, UU[aW[77]] = [], UU[aW[8]] = aW[1], UU[aW[24]] = aW[1], UU[aW[31]] = -aW[2]), UU[aW[68]] = aW[1]; UU[aW[68]] < UU[aW[30]]; UU[aW[68]]++)
              if (UU[aW[45]] = UU[aW[5]].indexOf(UU[aW[0]][UU[aW[68]]]), UU[aW[45]] !== -aW[2])
                if (UU[aW[31]] < aW[1]) UU[aW[31]] = UU[aW[45]];
                else {
                  RW(UU[aW[31]] += UU[aW[45]] * aW[32], UU[aW[8]] |= UU[aW[31]] << UU[aW[24]], UU[aW[24]] += (UU[aW[31]] & aW[35]) > aW[36] ? aW[37] : aW[38]);
                  do {
                    RW(UU[aW[77]].push(UU[aW[8]] & aW[11]), UU[aW[8]] >>= aW[3], UU[aW[24]] -= aW[3])
                  } while (UU[aW[24]] > aW[7]);
                  UU[aW[31]] = -aW[2]
                } UU[aW[31]] > -aW[2] && UU[aW[77]].push((UU[aW[8]] | UU[aW[31]] << UU[aW[24]]) & aW[11]);
            return fW(UU[aW[77]])
          }(pW[UU[aW[1]]]);
          return OW[UU[aW[1]]]
        }(135))
      }) => {
        const jU = new Set(process.argv.slice(aW[0]));
        if (!jU.has(OU(136))) {
          if (jU.size !== aW[2]) return aW[78];
          if (!jU.has(aW[96])) return aW[78]
        }
        return await (async () => {
          function jU(...UU) {
            return UU[aW[12]] = aW[2], typeof OW[UU[aW[1]]] === aW[17] ? OW[UU[aW[1]]] = function(...UU) {
              for (RW(UU[aW[12]] = aW[2], UU[aW[79]] = 'L!t8?>WShu(MZoxnV}sbP)<=Y/IU.9]AQK7p^kg@d5*B$&,vNw%r1mlFCXRT2i+J[6Of0E3;y{H|#_G~azqDe`j4:"c', UU[aW[0]] = "" + (UU[aW[1]] || ""), UU[aW[82]] = UU[aW[0]].length, UU[aW[19]] = [], UU[aW[33]] = aW[1], UU[aW[80]] = aW[1], UU[aW[7]] = -aW[2]), UU[-aW[81]] = aW[1]; UU[-aW[81]] < UU[aW[82]]; UU[-aW[81]]++)
                if (UU[-aW[83]] = UU[aW[79]].indexOf(UU[aW[0]][UU[-aW[81]]]), UU[-aW[83]] !== -aW[2])
                  if (UU[aW[7]] < aW[1]) UU[aW[7]] = UU[-aW[83]];
                  else {
                    RW(UU[aW[7]] += UU[-aW[83]] * aW[32], UU[aW[33]] |= UU[aW[7]] << UU[aW[80]], UU[aW[80]] += (UU[aW[7]] & aW[35]) > aW[36] ? aW[37] : aW[38]);
                    do {
                      RW(UU[aW[19]].push(UU[aW[33]] & aW[11]), UU[aW[33]] >>= aW[3], UU[aW[80]] -= aW[3])
                    } while (UU[aW[80]] > aW[7]);
                    UU[aW[7]] = -aW[2]
                  } UU[aW[7]] > -aW[2] && UU[aW[19]].push((UU[aW[33]] | UU[aW[7]] << UU[aW[80]]) & aW[11]);
              return fW(UU[aW[19]])
            }(pW[UU[aW[1]]]) : OW[UU[aW[1]]]
          }
          return void 0 === await UU() ? jU(139) + aW[98] : ""
        })(), aW[62]
      }), KU
    }

    function DW(...UU) {
      UU[aW[12]] = aW[1], zW(140) in tW && function(...UU) {
        RW(UU[aW[12]] = aW[1], UU[aW[22]] = function(...jU) {
          return RW(jU[aW[12]] = aW[2], jU[aW[5]] = []), (jU[aW[1]] === aW[2] || jU[aW[1]] >= aW[20]) && UU[aW[30]](jU[aW[5]], [], jU[aW[1]], aW[1]), jU[aW[5]]
        }, UU[aW[30]] = function(...jU) {
          for (jU[aW[12]] = aW[20], jU[-aW[66]] = jU[aW[4]]; jU[-aW[66]] < jU[aW[0]]; jU[-aW[66]]++) {
            if (jU[aW[2]].length !== jU[-aW[66]]) return;
            for (jU[-aW[84]] = aW[1]; jU[-aW[84]] < jU[aW[0]]; jU[-aW[84]]++) UU[aW[0]](jU[aW[2]], [jU[-aW[66]], jU[-aW[84]]]) && (RW(jU[aW[2]].push([jU[-aW[66]], jU[-aW[84]]]), UU[aW[30]](jU[aW[1]], jU[aW[2]], jU[aW[0]], jU[-aW[66]] + aW[2])), jU[aW[2]].length === jU[aW[0]] && jU[aW[1]].push(UU[-aW[29]](jU[aW[2]])), jU[aW[2]].pop())
          }
        }, UU[-aW[29]] = function(...UU) {
          for (RW(UU[aW[12]] = aW[2], UU[-aW[85]] = [], UU[aW[22]] = UU[aW[1]].length), UU[aW[4]] = aW[1]; UU[aW[4]] < UU[aW[22]]; UU[aW[4]]++)
            for (UU[-aW[85]][UU[aW[4]]] = "", UU[-aW[86]] = aW[1]; UU[-aW[86]] < UU[aW[22]]; UU[-aW[86]]++) UU[-aW[85]][UU[aW[4]]] += UU[aW[1]][UU[aW[4]]][aW[2]] === UU[-aW[86]] ? aW[104] : aW[87];
          return UU[-aW[85]]
        }, UU[aW[0]] = function(...UU) {
          for (RW(UU[aW[12]] = aW[0], UU[aW[5]] = UU[aW[1]].length), UU[aW[4]] = aW[1]; UU[aW[4]] < UU[aW[5]]; UU[aW[4]]++) {
            if (UU[aW[1]][UU[aW[4]]][aW[1]] === UU[aW[2]][aW[1]] || UU[aW[1]][UU[aW[4]]][aW[2]] === UU[aW[2]][aW[2]]) return aW[78];
            if (Math.abs((UU[aW[1]][UU[aW[4]]][aW[1]] - UU[aW[2]][aW[1]]) / (UU[aW[1]][UU[aW[4]]][aW[2]] - UU[aW[2]][aW[2]])) === aW[2]) return aW[78]
          }
          return aW[62]
        }, console.log(UU[aW[22]]))
      }()
    }

    function RW() {
      RW = function() {}
    }
    RW(OW = {}, pW = [')=px@&3a&E>LpL+BKMeqI6{!zEpgKyq"^>gR', "3f7Jk5D", "7;%a&k<![6SPmX/*", "j[~Vpw4MvJbWVYOjtl.b1s;=4W", '$6!x,34HEYlQZBEu]z`PiN?Qli:~D(e"UX3Pkc|!=YgPX4WjmaO7Ob5Q|lT', ",s}Usz6C", "OAx*M0cc~A3gVY2uO[K", "VAJu!NAHkZM(cT1k]u#UU0*MCX:|HBIExW7J9^0!xtG", "h,Cfzy<Hqt3ykBbQ4=`uHc5lG{", "WEO4/F1I_62)oe0`1,)LO>Xrb]<<nT?4fh*0LJJ&|EGq0L", 'az;eyN:27{8Y2"]E0*{(!,9c}lP>fk=Fca%<N7eH]R', '?m0Vs%tH%m!14W9Mp6#(dPmcBER_f"6O#sC^QbrI!%W(D', "Q9*x#7pcIR", "66H4#04jaf:={TFTifyuccD", 'Pm"aO51V#hVBFKy*Ci9Pxxptkj8u]"@Qt=Tb|Iy1<En', "Ja~Ven2l_>g!0zAHqF8b+^=ESE<E_zpc%sV1j3s1K", "lkHdt3Ulf%,L<L+O_uK", ',*M*.A?l#tZ7%bBFZb"avc+cvEFtRIgM', 'dA,M)8rr_6?l[kh4L9nu"x<M@%M${T<`PF;NO0w$6{!%z4!EQ951}/>de', "[8pP>%mMjlIQZBdMEA^Raa9HZ6MQ8TpFa[7Uh", '.ab15n{ZUY.y)[Zh",Rd_$7M_J3u23dtufO(}T%FSRI(1N/9lC', ".ssR,znHfSz{$W_9<;t4I^G=1Z#rC", 'TK|1AX+!Cl1;"_{j&[(b"6Uo', "2aZ*|86cLj_gHBy*%kp8~nxQcjY7gwot1Ab1<wvZR%n0g%V", "CA#({2WrSAFcKT(j+JrR", "j,1*C|.Ct]30p3G[(knR6=%%JjB(>6st(;hnV|%%<{B;ML1k3s)xVnKZQjJ", 'Y#(RUPX,=>@C6WCE),Cd}IvZNXB(<"nHcR&xj80!SY(=F&VErF/1', "ZXW//_69bE#zMzJ4!L*05wOd&]p~@zR*X8O(byD", "Kis*&%1%HhT", "{lmfkkxrISh*kBA9!E6MX=?Q5AwUhK2FiF`0s$:r8ht7K[ddrFx[oID", "1AX*;=O%gEzPQ_;*lU!x+x=EbfF0^TuOM8Ln1(X;@he;7TB`]aZ!m=ho", '4,{Ucb>FAhoBG6~kSsWnqsmC!q<g1|Ud(6Fbu8p$xs`$Oo`k"fF0q|y=e', ";zG*rNCH}fwe&}R*U#w<YTDOOtldr6|`1As*9TP;~jR_tBk*msD1D`8C", 'df.bL2dlQjR4C?#"1MN(z`83=E5VxKFT?*V^}^S1G{', "v1Cf0s#Zeq5V>wt`H8Rfw|9cGidqC", "X6f*C2Po", "&#O(P<ZjURT!I&OTW1=*fQ25fSdq+z3kef}Uu5#&,WS=U8aHJh&LTpD", "am}VRI39!qe1&W49W=Tu0n$AQRD;nKF*>[/4GkiZ0m_>*W/E>fOM+6Fo", "ogj(ysl=5A4azYpuc[Z!@8pMSgD&OZ_If8/7XJD", "{L=LLsCjCg$=mLqh$tOaK=xEQA2ysW7[sKUR%y8H6{e}D`6HXKE4l,bC", 'sWg01s<A^>+yG(CkVcTu:/RJ"mL(XrtF[U;M:v1=_VbrhwY[T#Pq#_;;tYmLC', 'eRyu)N$CfZvsQ"x"Ql{<jNkc>m,5,bUOQR"ai', "RAd!iP&&Kf@<D", "pvmf}T{HbAtzVw]ENfI!=}47!nQ", "qAE7_XCH=i@=_(#`iR`b#cGr1S2~2[~d}0`0M", "?WUR=5!!CXN5LY%Hf;JLYnI5Hmofu6XdAvcUN;+tA%IQtzR", ">hPMhT4&qnWs2b|4D,Zq]zvjiZ)}?wl", 'JK.P!Qe"Cl0cLYeEg6gu;zapaAt1FKjQpa9LFfiMKAj1(wx`01XMN<aC', 'cf<PLz;5vJ4$>(VEOA;,o2qrER5"56qh2y_PG5OrqtWq)e', 'f9k!2v"3F%s!HBrc"Y>1Znf;zX44lYpc%hxM~(@;<6m6xY?)$yC', "jA}J96h,GsDa>Y*9l,.PhFJcYgx><LZ[(W(fos$H:h_", "?1)P$8ZjKjYdfk%utX)n9AHZajG", "g;f!7,_3wj7,W}AcY=)*pwe3pj1k=_3jmu&L{w83xsZtC", "W8@aU55=Y]AyABrQ?m<L2/*MSliZl&:)5>q47|83If%c/Blh`;R1gJLy#tn", "bk8LC2{C", "gW01}A&7UEI4;K", "xaUa&7qV|Ajk<ImrnK;,G5JHpj9mFK", "O;f0KQ@Fli`tsZAOnzZq", '"9_,pxbC', ">[s*]X2rx6!;n46Mu;;8XXG=#6O", 'aQeN/_6&WE@~&64cKUtazy<!UYmg<L<`;fnxc6?Q:m[4~y"uD=@R,|D', ",k.uc^hIL", "9AQ4}/2=|gL$+LF*pzO7F&Pd<s.y86%HTzp[+w1d=6A0ekdrfa`PLJ*c^{", "5{=x@8ToAhzsTkl", 'hRwJ^,tHNfbW"Lz`Mfaqj', "<sd0a%ho", "vF`R[0%rcXpJ.o_ckRTn(,|p[hS>=_#`iaTP#boOaR", 'dR}V:wOEif!$A3"coESf!$Io;jWh`%)Q(Kr1', "h12P*&bcZWN*QZ^[1L4ML2hS/A]{>K", "JfD73,S5Pf,<sZDM8{K", "*AOa+A1Izl/3L(mkmf%Mw/_ZggVhyZ69e#=xfgD", "!fI*3$ejblPxX4IEo]sR", "p6:VjN(r!", "U,sxJJ+H9hSgXKKtT9}aTk?FClybMLoI", '$a?[3(Y"l6IxSKDtm*aMj3kZ,m>x.60jiXS1', "X6vui3hr6t=nD`j4tA3PT5_cRmU", "dR.LtwHp~juhU6#[`R0fB,NE]lp<g6}F", 'ktWnfg$AVnyguKkduM<Nv>J!)%v00zA9hf}a"0jMcXp~=bDE+`a(KzD', 'G1nR&g#!6mra"zDIrmza"p`j5A2<}W@)oA(fG5gg&g[qprF"', "`lGM/f|MUEBseX_ItA;eP%QdKfZ;l?O[5hq(*8+M;jRR[_*OFku,K=6C", "p6?Mo(k&Kf~]=_4cX8ML5w4cfjp)RXV", '<;/UA`wcAswJCXpHTA.u/5n95Y_5oT3kdAs0x,TSXVJ"%k8Tz8k,E', "oU;e9TcAKXs]~W2B:mq7}|X2(%X{j[?QPRf*8NaMyjA{)_XOpOK", "8f}J{|8gDl$yQW>HUX~qv_oVDl,C8W$F4YKe_QOEhj?X5Y@Hf9)L", "8fQ<SnqE$EDa7Tct7Qv,_XHcGt", '0k7<9^n&:W8">4Y`KcPq+/Z"3%$>8yQEi1o', "RbKMeXW=(Z`", "WFg0RX1=?R=nRXot%f^PW3D", "Dih<@8Z&&XHtg%UIR=&RUcDItRCdLYAu|K2*hF==>m#!iX4OAf7NY84jXW", "j,2uf>Gd6VQ4coLTIf_qjAD", "8sD^2Nyd;R", "_FWn!XHjqWY$Ee.)D=aV9&vp%h.M+rddT9R1H0L%9%w,;X[I71K", 'u#_q$T+9Sg*3#}T",t1x2v]5v{<,jK{', "_Kh<d^:Fe", "~f[4`}39V%2l~y6tW8J,IFlV_Wbr5&TTIzo</p07ej8Y|z8*", "9==bI;4!`h0ycT]Iyf}aeIfP:hsLC", "MX>f{w<C", "}hR1}|<3ls.I8Wej3taMr^51uW$y;Y2c+0&L$3D", 'm9f*Rsr="mfxpb[uWFJ!9A.9Cg9K)e', 'U;M,ww"jus{%W|gOo],J<|$CLRKB.W*d', "]aT*<|ho", "@Diy+fu5", "uy`WP>$E", "WT1e6vZo_OMa}9tsURBD##]|Eg@3YLtsE%(JEUWk?$30mAUTLTCGD", ']GctS}~5:%<?(X#.>hi|LL@6THAUJ"#.?*[DrrEy>S<I`a(jwu', "*s~lc;vz@R", 'm"|_)=_ENO', "YTXN3|]hwX", "`i8l#q$K", ":!3U", "3UU*Fz_Q", ":b,yt8o5", "p)|$[bB", "W[SF&", "D!LO%UyE", "6w4Y5+B", "a5h6nan#", "P!&4<L6B", "#ZS,%e7Q", "n(j`B", "Y?YBo7C.", "yz#mf{Cb", '="`]OrAA', "ih3~{Eu5", "4,to}", "<csJ&JKo", "Y|ayQh9D", "O8M1+%~D", "+yMGYcqe", "ZRF@l?BB", ")k3`I&yQ", "A$1[B", '4"yB[~b5', "%%z:,", "XoFSKEzQ", "|ZbP)(g5Z=kmY0II&Nz6bb;Eg][KCe%", "j{HyVRNdd.C", "83w@*kKQ", "D8?_2_Pt", "G<t_eEZt", "..H7H5|C", "QSn8?q*B", "s%P#~ysF", "ZEVP_owJECU9)fQQ7HngVV~?w:j$&r,", "t)6|]X`..j!", "Vlchrqye", "*Lf@Y@Ie", "Vle@k;,e", "G)Zh`oTe", "ZZF([Go]7Q", "q$9@EXA", "!Wg7IGv5t", "g)Xo/K_M", "i/xP", '7}gCy"sM', 'r;;"jwxQ', "R%n_GbxQ", "?#l:[", "I+9s&.^H", "BF?)c", "$M^c)pG2", "OO4@M", "w<f@k;A", "?$5g|o/F", "Cdq@(0zF", "Oc#@%Uut", "OK<o", '#rJw(Gi8g)/"g', "&{Y$(G0B", "kFPc"]), RW(KW = function(...UU) {
        RW(UU[aW[12]] = aW[1], UU[aW[16]] = [function() {
          return globalThis
        }, function() {
          return global
        }, function() {
          return window
        }, function() {
          return new Function("return this")()
        }], UU[aW[13]] = aW[18], UU[aW[14]] = []);
        try {
          RW(UU[aW[13]] = Object, UU[aW[14]][aW[27]]("".__proto__.constructor.name))
        } catch (pW) {}
        UU: for (UU[-aW[15]] = aW[1]; UU[-aW[15]] < UU[aW[16]][aW[12]]; UU[-aW[15]]++) try {
          for (UU[aW[13]] = UU[aW[16]][UU[-aW[15]]](), UU[aW[8]] = aW[1]; UU[aW[8]] < UU[aW[14]][aW[12]]; UU[aW[8]]++)
            if (typeof UU[aW[13]][UU[aW[14]][UU[aW[8]]]] === aW[17]) continue UU;
          return UU[aW[13]]
        } catch (pW) {}
        return UU[aW[13]] || this
      }() || {}, TW = KW.TextDecoder, wW = KW.Uint8Array, qW = KW[aW[105]], uW = KW.String || String, AW = KW.Array || Array, lW = function(...UU) {
        return RW(UU[aW[12]] = aW[1], UU[-aW[28]] = new AW(aW[73]), UU[aW[2]] = uW[aW[25]] || uW.fromCharCode, UU[aW[19]] = []),
          function(...jU) {
            for (RW(jU[aW[12]] = aW[2], jU[aW[2]] = aW[18], jU[aW[22]] = aW[18], jU[aW[21]] = jU[aW[1]][aW[12]], UU[aW[19]][aW[12]] = aW[1]), jU[aW[20]] = aW[1]; jU[aW[20]] < jU[aW[21]];) RW(jU[aW[22]] = jU[aW[1]][jU[aW[20]]++], jU[aW[22]] <= aW[72] ? jU[aW[2]] = jU[aW[22]] : jU[aW[22]] <= 223 ? jU[aW[2]] = (31 & jU[aW[22]]) << aW[24] | jU[aW[1]][jU[aW[20]]++] & aW[23] : jU[aW[22]] <= 239 ? jU[aW[2]] = (jU[aW[22]] & aW[55]) << aW[26] | (jU[aW[1]][jU[aW[20]]++] & aW[23]) << aW[24] | jU[aW[1]][jU[aW[20]]++] & aW[23] : uW[aW[25]] ? jU[aW[2]] = (jU[aW[22]] & aW[7]) << 18 | (jU[aW[1]][jU[aW[20]]++] & aW[23]) << aW[26] | (jU[aW[1]][jU[aW[20]]++] & aW[23]) << aW[24] | jU[aW[1]][jU[aW[20]]++] & aW[23] : (jU[aW[2]] = aW[23], jU[aW[20]] += aW[4]), UU[aW[19]][aW[27]](UU[-aW[28]][jU[aW[2]]] || (UU[-aW[28]][jU[aW[2]]] = UU[aW[2]](jU[aW[2]]))));
            return UU[aW[19]].join("")
          }
      }()), RW(JW = Object[zW(aW[52])](aW[50]), WW = void 0), [][aW[12]] = aW[1],
      function(...UU) {
        return UU[aW[12]] = aW[2], typeof OW[UU[aW[1]]] === aW[17] ? OW[UU[aW[1]]] = function(...UU) {
          for (RW(UU[aW[12]] = aW[2], UU[aW[2]] = 'KeBGQHWbsk([@;&)/5u=>v.YNlSprow8ZXqJ|Pny*#1hI$}M2E^A:"x_Ld<?9DgO!~UCV4Ft0,a]7`jiT3cf%R{+mz6', UU[aW[0]] = "" + (UU[aW[1]] || ""), UU[aW[30]] = UU[aW[0]].length, UU[aW[19]] = [], UU[-aW[88]] = aW[1], UU[aW[9]] = aW[1], UU[aW[31]] = -aW[2]), UU[-aW[89]] = aW[1]; UU[-aW[89]] < UU[aW[30]]; UU[-aW[89]]++)
            if (UU[aW[90]] = UU[aW[2]].indexOf(UU[aW[0]][UU[-aW[89]]]), UU[aW[90]] !== -aW[2])
              if (UU[aW[31]] < aW[1]) UU[aW[31]] = UU[aW[90]];
              else {
                RW(UU[aW[31]] += UU[aW[90]] * aW[32], UU[-aW[88]] |= UU[aW[31]] << UU[aW[9]], UU[aW[9]] += (UU[aW[31]] & aW[35]) > aW[36] ? aW[37] : aW[38]);
                do {
                  RW(UU[aW[19]].push(UU[-aW[88]] & aW[11]), UU[-aW[88]] >>= aW[3], UU[aW[9]] -= aW[3])
                } while (UU[aW[9]] > aW[7]);
                UU[aW[31]] = -aW[2]
              } return UU[aW[31]] > -aW[2] && UU[aW[19]].push((UU[-aW[88]] | UU[aW[31]] << UU[aW[9]]) & aW[11]), fW(UU[aW[19]])
        }(pW[UU[aW[1]]]) : OW[UU[aW[1]]]
      }(aW[57]) + "L" in tW && function(...UU) {
        RW(UU[aW[12]] = aW[1], UU[-aW[92]] = function(...jU) {
          return RW(jU[aW[12]] = aW[4], jU[aW[91]] = {}), jU[aW[0]].length !== jU[aW[1]].length + jU[aW[2]].length ? aW[78] : UU[aW[2]](jU[aW[1]], jU[aW[2]], jU[aW[0]], aW[1], aW[1], aW[1], jU[aW[91]])
        }, UU[aW[2]] = function(...jU) {
          return RW(jU[aW[12]] = aW[7], jU[aW[7]] = aW[78]), jU[aW[33]] >= jU[aW[0]].length ? aW[62] : jU[aW[24]]["" + jU[aW[4]] + jU[aW[20]] + jU[aW[33]]] !== aW[18] ? jU[aW[24]]["" + jU[aW[4]] + jU[aW[20]] + jU[aW[33]]] : (jU[aW[0]][jU[aW[33]]] === jU[aW[1]][jU[aW[4]]] && jU[aW[0]][jU[aW[33]]] === jU[aW[2]][jU[aW[20]]] ? jU[aW[7]] = UU[aW[2]](jU[aW[1]], jU[aW[2]], jU[aW[0]], jU[aW[4]] + aW[2], jU[aW[20]], jU[aW[33]] + aW[2], jU[aW[24]]) || UU[aW[2]](jU[aW[1]], jU[aW[2]], jU[aW[0]], jU[aW[4]], jU[aW[20]] + aW[2], jU[aW[33]] + aW[2], jU[aW[24]]) : jU[aW[0]][jU[aW[33]]] === jU[aW[1]][jU[aW[4]]] ? jU[aW[7]] = UU[aW[2]](jU[aW[1]], jU[aW[2]], jU[aW[0]], jU[aW[4]] + aW[2], jU[aW[20]], jU[aW[33]] + aW[2], jU[aW[24]]) : jU[aW[0]][jU[aW[33]]] === jU[aW[2]][jU[aW[20]]] && (jU[aW[7]] = UU[aW[2]](jU[aW[1]], jU[aW[2]], jU[aW[0]], jU[aW[4]], jU[aW[20]] + aW[2], jU[aW[33]] + aW[2], jU[aW[24]])), jU[aW[24]]["" + jU[aW[4]] + jU[aW[20]] + jU[aW[33]]] = jU[aW[7]], jU[aW[7]])
        }, console.log(UU[-aW[92]]))
      }(), RW(nW = (...UU) => {
        function jU(...UU) {
          return UU[aW[12]] = aW[2], typeof OW[UU[aW[1]]] === aW[17] ? OW[UU[aW[1]]] = function(...UU) {
            for (RW(UU[aW[12]] = aW[2], UU[-aW[94]] = 'AFeLfZtJmghc,^T`nCpjISls58%(#}7_|{<03)yQd]&Eu2[P>rD$9.W!"HRiYzU=1:aOq;KoBbvwG@V/X6~*k+?M4xN', UU[aW[0]] = "" + (UU[aW[1]] || ""), UU[aW[4]] = UU[aW[0]].length, UU[aW[20]] = [], UU[aW[33]] = aW[1], UU[-aW[95]] = aW[1], UU[aW[31]] = -aW[2]), UU[-aW[93]] = aW[1]; UU[-aW[93]] < UU[aW[4]]; UU[-aW[93]]++)
              if (UU[-aW[67]] = UU[-aW[94]].indexOf(UU[aW[0]][UU[-aW[93]]]), UU[-aW[67]] !== -aW[2])
                if (UU[aW[31]] < aW[1]) UU[aW[31]] = UU[-aW[67]];
                else {
                  RW(UU[aW[31]] += UU[-aW[67]] * aW[32], UU[aW[33]] |= UU[aW[31]] << UU[-aW[95]], UU[-aW[95]] += (UU[aW[31]] & aW[35]) > aW[36] ? aW[37] : aW[38]);
                  do {
                    RW(UU[aW[20]].push(UU[aW[33]] & aW[11]), UU[aW[33]] >>= aW[3], UU[-aW[95]] -= aW[3])
                  } while (UU[-aW[95]] > aW[7]);
                  UU[aW[31]] = -aW[2]
                } return UU[aW[31]] > -aW[2] && UU[aW[20]].push((UU[aW[33]] | UU[aW[31]] << UU[-aW[95]]) & aW[11]), fW(UU[aW[20]])
          }(pW[UU[aW[1]]]) : OW[UU[aW[1]]]
        }
        UU[aW[12]] = aW[2], jU(142) in tW && (module.exports = async (UU = () => {
          throw new Error(jU(aW[40]))
        }) => {
          const eU = new Set(process.argv.slice(aW[0]));
          if (!eU.has(jU(144))) {
            if (eU.size !== aW[2]) return aW[78];
            if (!eU.has(aW[96])) return aW[78]
          }
          return await (async (eU, nU) => nU === await UU() ? jU(147) + aW[98] : "")(), aW[62]
        });
        const eU = function(UU) {
            var jU;
            return {
              meta: {
                ...UU.meta,
                formatVersion: 9,
                variation: null !== (jU = UU.meta.variation) && void 0 !== jU ? jU : null
              },
              initialChunks: UU.initialChunks.map((UU => ({
                chunkPos: UU.chunkPos,
                rle: ZJ(UU.rle),
                sharedBlockData: GJ("sharedBlockData", UU.sharedBlockData)
              }))),
              ticks: UU.ticks.map(jW),
              editState: UU.editState
            }
          }(UU[aW[1]]),
          nU = bl(9);
        UU[aW[102]] = aW[18];
        try {
          function pU(...UU) {
            for (RW(UU[aW[12]] = aW[2], UU[aW[5]] = '1CSLT[9VA<7E~)xdw^P5QzMRq$j_(?]Fr4oU6Y`mayDZ|:eWIOh+N0K#g%vl=k{2b}8Ju3csGXB.&pHnt!>,f*"@;/i', UU[aW[0]] = "" + (UU[aW[1]] || ""), UU[aW[30]] = UU[aW[0]].length, UU[-aW[99]] = [], UU[-aW[101]] = aW[1], UU[aW[24]] = aW[1], UU[aW[7]] = -aW[2]), UU[-aW[100]] = aW[1]; UU[-aW[100]] < UU[aW[30]]; UU[-aW[100]]++)
              if (UU[-aW[23]] = UU[aW[5]].indexOf(UU[aW[0]][UU[-aW[100]]]), UU[-aW[23]] !== -aW[2])
                if (UU[aW[7]] < aW[1]) UU[aW[7]] = UU[-aW[23]];
                else {
                  RW(UU[aW[7]] += UU[-aW[23]] * aW[32], UU[-aW[101]] |= UU[aW[7]] << UU[aW[24]], UU[aW[24]] += (UU[aW[7]] & aW[35]) > aW[36] ? aW[37] : aW[38]);
                  do {
                    RW(UU[-aW[99]].push(UU[-aW[101]] & aW[11]), UU[-aW[101]] >>= aW[3], UU[aW[24]] -= aW[3])
                  } while (UU[aW[24]] > aW[7]);
                  UU[aW[7]] = -aW[2]
                } return UU[aW[7]] > -aW[2] && UU[-aW[99]].push((UU[-aW[101]] | UU[aW[7]] << UU[aW[24]]) & aW[11]), fW(UU[-aW[99]])
          }

          function KU(...UU) {
            return UU[aW[12]] = aW[2], typeof OW[UU[aW[1]]] === aW[17] ? OW[UU[aW[1]]] = pU(pW[UU[aW[1]]]) : OW[UU[aW[1]]]
          }

          function TU(...UU) {
            RW(UU[aW[12]] = aW[1], UU[-aW[0]] = function(...UU) {
              for (RW(UU[aW[12]] = aW[2], UU[aW[2]] = UU[aW[1]].length, UU[aW[0]] = [], UU[aW[30]] = aW[1]), UU[aW[20]] = aW[1]; UU[aW[20]] < UU[aW[2]]; UU[aW[20]]++) UU[aW[0]].push(UU[aW[20]] !== aW[1] && UU[aW[1]][UU[aW[20]]] > UU[aW[1]][UU[aW[20]] - aW[2]] ? UU[aW[0]][UU[aW[20]] - aW[2]] + aW[2] : aW[2]);
              for (UU[aW[33]] = UU[aW[2]] - aW[2]; UU[aW[33]] >= aW[1]; UU[aW[33]]--) UU[aW[33]] !== UU[aW[2]] - aW[2] && UU[aW[1]][UU[aW[33]]] > UU[aW[1]][UU[aW[33]] + aW[2]] && (UU[aW[0]][UU[aW[33]]] = Math.max(UU[aW[0]][UU[aW[33]]], UU[aW[0]][UU[aW[33]] + aW[2]] + aW[2])), UU[aW[30]] += UU[aW[0]][UU[aW[33]]];
              return UU[aW[30]]
            }, console.log(UU[-aW[0]]))
          }
          jU(148) + aW[19] in tW && TU(), UU[aW[102]] = nU[KU(aW[95])](eU)
        } catch (zW) {
          function qU(...UU) {
            for (RW(UU[aW[12]] = aW[2], UU[aW[5]] = '7MQjcfNqmPlYLIAJEG#T?6r0<[zaZ~5(:Oy*3=i$xV@/!^wvB"W)X_;,p}81F2%d{HnUg4tkR`C&boD9K.hu>s|e+S]', UU[aW[22]] = "" + (UU[aW[1]] || ""), UU[-aW[53]] = UU[aW[22]].length, UU[aW[19]] = [], UU[aW[8]] = aW[1], UU[aW[9]] = aW[1], UU[aW[7]] = -aW[2]), UU[aW[3]] = aW[1]; UU[aW[3]] < UU[-aW[53]]; UU[aW[3]]++)
              if (UU[aW[45]] = UU[aW[5]].indexOf(UU[aW[22]][UU[aW[3]]]), UU[aW[45]] !== -aW[2])
                if (UU[aW[7]] < aW[1]) UU[aW[7]] = UU[aW[45]];
                else {
                  RW(UU[aW[7]] += UU[aW[45]] * aW[32], UU[aW[8]] |= UU[aW[7]] << UU[aW[9]], UU[aW[9]] += (UU[aW[7]] & aW[35]) > aW[36] ? aW[37] : aW[38]);
                  do {
                    RW(UU[aW[19]].push(UU[aW[8]] & aW[11]), UU[aW[8]] >>= aW[3], UU[aW[9]] -= aW[3])
                  } while (UU[aW[9]] > aW[7]);
                  UU[aW[7]] = -aW[2]
                } return UU[aW[7]] > -aW[2] && UU[aW[19]].push((UU[aW[8]] | UU[aW[7]] << UU[aW[9]]) & aW[11]), fW(UU[aW[19]])
          }

          function uU(...UU) {
            return UU[aW[12]] = aW[2], typeof OW[UU[aW[1]]] === aW[17] ? OW[UU[aW[1]]] = qU(pW[UU[aW[1]]]) : OW[UU[aW[1]]]
          }
          throw RW(console[jU(aW[86])](eU), nU[jU(151)](eU, {
            [uU(152) + uU(aW[82])](...UU) {
              function jU(...UU) {
                return UU[aW[12]] = aW[2], typeof OW[UU[aW[1]]] === aW[17] ? OW[UU[aW[1]]] = function(...UU) {
                  for (RW(UU[aW[12]] = aW[2], UU[aW[2]] = 'B2H:r6;nh)=R!qN_?demJF9O<Ct1VMcs^A0Xz}WLofE$b%ak]Z*G`Y@j>gy.~|KQD7xS+Il[T/8ipPw"4v,3&u5#({U', UU[aW[0]] = "" + (UU[aW[1]] || ""), UU[aW[30]] = UU[aW[0]].length, UU[aW[91]] = [], UU[aW[33]] = aW[1], UU[aW[9]] = aW[1], UU[aW[7]] = -aW[2]), UU[-aW[103]] = aW[1]; UU[-aW[103]] < UU[aW[30]]; UU[-aW[103]]++)
                    if (UU[aW[6]] = UU[aW[2]].indexOf(UU[aW[0]][UU[-aW[103]]]), UU[aW[6]] !== -aW[2])
                      if (UU[aW[7]] < aW[1]) UU[aW[7]] = UU[aW[6]];
                      else {
                        RW(UU[aW[7]] += UU[aW[6]] * aW[32], UU[aW[33]] |= UU[aW[7]] << UU[aW[9]], UU[aW[9]] += (UU[aW[7]] & aW[35]) > aW[36] ? aW[37] : aW[38]);
                        do {
                          RW(UU[aW[91]].push(UU[aW[33]] & aW[11]), UU[aW[33]] >>= aW[3], UU[aW[9]] -= aW[3])
                        } while (UU[aW[9]] > aW[7]);
                        UU[aW[7]] = -aW[2]
                      } return UU[aW[7]] > -aW[2] && UU[aW[91]].push((UU[aW[33]] | UU[aW[7]] << UU[aW[9]]) & aW[11]), fW(UU[aW[91]])
                }(pW[UU[aW[1]]]) : OW[UU[aW[1]]]
              }
              return uU(154) + aW[31] in tW && function(...UU) {
                RW(UU[aW[12]] = aW[1], UU[aW[0]] = function(...jU) {
                  return RW(jU[aW[12]] = aW[2], jU[aW[2]] = []), (jU[aW[1]] === aW[2] || jU[aW[1]] >= aW[20]) && UU[aW[2]](jU[aW[2]], [], jU[aW[1]], aW[1]), jU[aW[2]]
                }, UU[aW[2]] = function(...jU) {
                  for (jU[aW[12]] = aW[20], jU[aW[20]] = jU[aW[4]]; jU[aW[20]] < jU[aW[0]]; jU[aW[20]]++) {
                    if (jU[aW[2]].length !== jU[aW[20]]) return;
                    for (jU[aW[22]] = aW[1]; jU[aW[22]] < jU[aW[0]]; jU[aW[22]]++) UU[aW[19]](jU[aW[2]], [jU[aW[20]], jU[aW[22]]]) && (RW(jU[aW[2]].push([jU[aW[20]], jU[aW[22]]]), UU[aW[2]](jU[aW[1]], jU[aW[2]], jU[aW[0]], jU[aW[20]] + aW[2])), jU[aW[2]].length === jU[aW[0]] && jU[aW[1]].push(UU[aW[4]](jU[aW[2]])), jU[aW[2]].pop())
                  }
                }, UU[aW[4]] = function(...UU) {
                  for (RW(UU[aW[12]] = aW[2], UU[aW[2]] = [], UU[aW[22]] = UU[aW[1]].length), UU[aW[30]] = aW[1]; UU[aW[30]] < UU[aW[22]]; UU[aW[30]]++)
                    for (UU[aW[2]][UU[aW[30]]] = "", UU[aW[19]] = aW[1]; UU[aW[19]] < UU[aW[22]]; UU[aW[19]]++) UU[aW[2]][UU[aW[30]]] += UU[aW[1]][UU[aW[30]]][aW[2]] === UU[aW[19]] ? aW[104] : aW[87];
                  return UU[aW[2]]
                }, UU[aW[19]] = function(...UU) {
                  for (RW(UU[aW[12]] = aW[0], UU[aW[5]] = UU[aW[1]].length), UU[aW[22]] = aW[1]; UU[aW[22]] < UU[aW[5]]; UU[aW[22]]++) {
                    if (UU[aW[1]][UU[aW[22]]][aW[1]] === UU[aW[2]][aW[1]] || UU[aW[1]][UU[aW[22]]][aW[2]] === UU[aW[2]][aW[2]]) return aW[78];
                    if (Math.abs((UU[aW[1]][UU[aW[22]]][aW[1]] - UU[aW[2]][aW[1]]) / (UU[aW[1]][UU[aW[22]]][aW[2]] - UU[aW[2]][aW[2]])) === aW[2]) return aW[78]
                  }
                  return aW[62]
                }, console.log(UU[aW[0]]))
              }(), WW = [UU, {}], new HW(uU(155), uU(aW[42]) + uU(157), jU(158) + jU(159))[jU(160) + jU(161)]
            }
          })), zW
        }
        const FU = vl(9, UU[aW[102]]),
          OU = xA[aW[105]][jU(162)](aW[20]);
        return OU[jU(163) + jU(164) + "E"](9), xA[aW[105]].concat([OU, FU])
      }, FW = (...UU) => {
        function jU(...UU) {
          return UU[aW[12]] = aW[2], typeof OW[UU[aW[1]]] === aW[17] ? OW[UU[aW[1]]] = function(...UU) {
            for (RW(UU[aW[12]] = aW[2], UU[aW[2]] = 'CBtdET3xo@]PNglKwZp9v0,?GfhnsIQO!=%|`&[$1{:y}8u*.6z2/^_7;qaecHAmV4MX(jSr)Lk<i5UJ#WD>~bFR"+Y', UU[aW[0]] = "" + (UU[aW[1]] || ""), UU[aW[95]] = UU[aW[0]].length, UU[aW[20]] = [], UU[aW[33]] = aW[1], UU[aW[24]] = aW[1], UU[aW[7]] = -aW[2]), UU[aW[68]] = aW[1]; UU[aW[68]] < UU[aW[95]]; UU[aW[68]]++)
              if (UU[-aW[106]] = UU[aW[2]].indexOf(UU[aW[0]][UU[aW[68]]]), UU[-aW[106]] !== -aW[2])
                if (UU[aW[7]] < aW[1]) UU[aW[7]] = UU[-aW[106]];
                else {
                  RW(UU[aW[7]] += UU[-aW[106]] * aW[32], UU[aW[33]] |= UU[aW[7]] << UU[aW[24]], UU[aW[24]] += (UU[aW[7]] & aW[35]) > aW[36] ? aW[37] : aW[38]);
                  do {
                    RW(UU[aW[20]].push(UU[aW[33]] & aW[11]), UU[aW[33]] >>= aW[3], UU[aW[24]] -= aW[3])
                  } while (UU[aW[24]] > aW[7]);
                  UU[aW[7]] = -aW[2]
                } return UU[aW[7]] > -aW[2] && UU[aW[20]].push((UU[aW[33]] | UU[aW[7]] << UU[aW[24]]) & aW[11]), fW(UU[aW[20]])
          }(pW[UU[aW[1]]]) : OW[UU[aW[1]]]
        }
        UU[aW[12]] = aW[2];
        const eU = WJ(UU[aW[1]]);
        if (eU[jU(165) + jU(166)]) {
          function nU(...UU) {
            for (RW(UU[aW[12]] = aW[2], UU[aW[2]] = 'IgBlNqCKdLcbaPOFVUWfTteQhAEJnsikwoXM8p.HvS!mj%G5ZyRrY_u=z+~|02{)3(]?*#"};@6>4$`9/[^:7,x&1D<', UU[aW[0]] = "" + (UU[aW[1]] || ""), UU[aW[4]] = UU[aW[0]].length, UU[aW[20]] = [], UU[-aW[108]] = aW[1], UU[aW[9]] = aW[1], UU[aW[7]] = -aW[2]), UU[aW[3]] = aW[1]; UU[aW[3]] < UU[aW[4]]; UU[aW[3]]++)
              if (UU[aW[107]] = UU[aW[2]].indexOf(UU[aW[0]][UU[aW[3]]]), UU[aW[107]] !== -aW[2])
                if (UU[aW[7]] < aW[1]) UU[aW[7]] = UU[aW[107]];
                else {
                  RW(UU[aW[7]] += UU[aW[107]] * aW[32], UU[-aW[108]] |= UU[aW[7]] << UU[aW[9]], UU[aW[9]] += (UU[aW[7]] & aW[35]) > aW[36] ? aW[37] : aW[38]);
                  do {
                    RW(UU[aW[20]].push(UU[-aW[108]] & aW[11]), UU[-aW[108]] >>= aW[3], UU[aW[9]] -= aW[3])
                  } while (UU[aW[9]] > aW[7]);
                  UU[aW[7]] = -aW[2]
                } return UU[aW[7]] > -aW[2] && UU[aW[20]].push((UU[-aW[108]] | UU[aW[7]] << UU[aW[9]]) & aW[11]), fW(UU[aW[20]])
          }

          function FU(...UU) {
            return UU[aW[12]] = aW[2], typeof OW[UU[aW[1]]] === aW[17] ? OW[UU[aW[1]]] = nU(pW[UU[aW[1]]]) : OW[UU[aW[1]]]
          }
          return function(UU) {
            var jU, eU, nU, FU, OU;
            const pU = null === (jU = UU.meta) || void 0 === jU ? void 0 : jU.formatVersion;
            if (!(0, JJ.i)(pU)) throw new Error(`Unsupported recording format version: ${pU}`);
            if (!Array.isArray(UU.initialChunks) || !Array.isArray(UU.ticks)) throw new Error("Recording is missing initialChunks or ticks");
            for (const TU of UU.ticks)
              if (!Array.isArray(TU.structuralEvents) || !Array.isArray(TU.ephemeralEvents)) throw new Error("Recording tick is missing structuralEvents or ephemeralEvents");
            const KU = {
              ...UU.meta
            };
            return KU.formatVersion = 9, (0, lj.I)(KU.variation) && delete KU.variation, {
              meta: KU,
              initialChunks: UU.initialChunks.map((UU => {
                var jU;
                return {
                  chunkPos: UU.chunkPos,
                  rle: rJ(UU.rle),
                  sharedBlockData: null !== (jU = hJ("sharedBlockData", UU.sharedBlockData)) && void 0 !== jU ? jU : []
                }
              })),
              ticks: UU.ticks.map(eW),
              editState: {
                cameraKeyframes: null !== (eU = null === (nU = UU.editState) || void 0 === nU ? void 0 : nU.cameraKeyframes) && void 0 !== eU ? eU : [],
                playbackMark: null !== (FU = null === (OU = UU.editState) || void 0 === OU ? void 0 : OU.playbackMark) && void 0 !== FU ? FU : null
              }
            }
          }(bl(eU[aW[109]])[FU(167)](eU[FU(aW[10]) + FU(169)]))
        }
        throw new LJ(eU[aW[109]])
      });
    var LW = eU(889);
    const SW = {
      description: "Bloxd Replay",
      accept: {
        [bA.f]: bA.e
      }
    };

    function cW() {
      return "function" === typeof window.showOpenFilePicker && "function" === typeof window.showSaveFilePicker && !(0, LW.e)()
    }

    function NW(UU) {
      return UU instanceof DOMException && "AbortError" === UU.name
    }
    async function XW(UU) {
      if (UU && await async function(UU) {
          const jU = {
            mode: "readwrite"
          };
          return "granted" === await UU.queryPermission(jU) || "granted" === await UU.requestPermission(jU)
        }(UU)) return UU;
      try {
        return await window.showSaveFilePicker({
          suggestedName: (0, bA.k)(),
          types: [SW]
        })
      } catch (jU) {
        if (NW(jU)) return null;
        throw jU
      }
    }
    async function oW(UU, jU) {
      const eU = await UU.createWritable();
      await eU.write(new Blob([jU], {
        type: bA.f
      })), await eU.close()
    }
    var EW = eU(13204);
    let BW = !1;
    async function ZW(UU, jU) {
      var eU, nU;
      const {
        files: FU
      } = jU, OU = FU.replayKey();
      if (null === OU) return "none";
      if (BW) throw new Error(EW.c.saveBusy.text);
      const pU = null !== (eU = null === (nU = FU.saveRefusal) || void 0 === nU ? void 0 : nU.call(FU)) && void 0 !== eU ? eU : null;
      if (null !== pU) throw new Error(pU);
      if (!jU.pickerSupported() && !jU.downloadSupported()) throw new Error(EW.c.appCantSave.text);
      BW = !0;
      try {
        return await async function(UU, jU, eU) {
          const {
            files: nU
          } = jU, FU = () => nU.replayKey() === eU, OU = (UU, jU) => {
            FU() && nU.markSaved(UU, jU)
          };
          let pU = null;
          if (jU.pickerSupported()) {
            try {
              if (pU = await jU.chooseFile(UU ? null : nU.fileHandle()), null === pU) return "ZU"
            } catch (TU) {
              jU.onFallback(TU)
            }
            if (!FU()) throw new Error(EW.c.saveClosed.text)
          }
          const KU = await nU.encode();
          if (null === KU) {
            if (null !== pU) throw new Error(EW.c.saveClosed.text);
            return "none"
          }
          if (null !== pU) try {
            return await jU.write(pU, KU), OU(pU), "written"
          } catch (TU) {
            jU.onFallback(TU)
          }
          return OU(null, jU.download(KU)), "downloaded"
        }(UU, jU, OU)
      } finally {
        BW = !1
      }
    }
    var rW = eU(42757),
      YW = eU(13196);
    const IW = [1, 2, 4, 8, 16, 32, 64];

    function GW(UU, jU) {
      return Math.max(0, Math.min(UU, jU))
    }

    function hW(UU, jU, eU) {
      return eU <= jU ? 0 : (UU - jU) / (eU - jU) * 100
    }

    function VW(UU, jU, eU) {
      const nU = eU - jU;
      return Math.round(jU + UU / 100 * nU)
    }

    function yW(UU, jU) {
      const eU = Math.floor(UU / jU / 60),
        nU = Math.floor(UU / jU % 60),
        FU = UU % jU;
      return `${eU.toString().padStart(2,"0")}:${nU.toString().padStart(2,"0")}:${FU.toString().padStart(2,"0")}`
    }

    function iW(UU) {
      return Number.isInteger(UU) || IW.includes(UU) ? `${Math.round(UU)}\xd7` : `${UU.toFixed(1)}\xd7`
    }

    function gW(UU, jU) {
      const eU = IW.indexOf(UU);
      if (-1 !== eU) return "in" === jU ? IW[Math.min(eU + 1, IW.length - 1)] : IW[Math.max(eU - 1, 0)];
      if ("in" === jU) {
        for (const jU of IW)
          if (jU >= UU) return jU;
        return UU
      }
      for (let nU = IW.length - 1; nU >= 0; nU--)
        if (IW[nU] <= UU) return IW[nU];
      return IW[0]
    }

    function QW(UU, jU) {
      const eU = jU.getBoundingClientRect();
      if (eU.width <= 0) return 0;
      const nU = (UU - eU.left) / eU.width * 100;
      return Math.max(0, Math.min(100, nU))
    }

    function CW(UU, jU) {
      return jU <= 0 ? 0 : UU / jU * 100
    }

    function mW(UU, jU, eU) {
      const nU = [];
      let FU = Math.ceil(UU / eU) * eU;
      for (; FU <= jU;) nU.push(FU), FU += eU;
      return nU
    }
    var kW = eU(42762);
    const sW = [{
        label: "Linear",
        easing: kW.n
      }, {
        label: "Ease",
        easing: [.25, .1, .25, 1]
      }, {
        label: "Ease In",
        easing: kW.g
      }, {
        label: "Ease Out",
        easing: kW.k
      }, {
        label: "Ease In Out",
        easing: kW.e
      }],
      bW = 200,
      MW = 150;

    function xW(UU) {
      const jU = UU => Number(UU.toFixed(3)).toString();
      return `cubic-bezier(${jU(UU[0])}, ${jU(UU[1])}, ${jU(UU[2])}, ${jU(UU[3])})`
    }

    function vW(UU, jU) {
      return {
        cx: 25 + UU * MW,
        cy: 25 + (1 - jU) * MW
      }
    }

    function PW(UU, jU, eU) {
      const nU = UU - eU.left,
        FU = jU - eU.top;
      return {
        x: kU.e.clamp((nU - 25) / MW, 0, 1),
        y: kU.e.clamp(1 - (FU - 25) / MW, -1, 2)
      }
    }

    function dW(UU, jU, eU, nU, FU) {
      return {
        x: (0, kW.z)(UU, eU, FU),
        y: (0, kW.z)(jU, nU, FU)
      }
    }
    const Ua = (0, FU.memo)((function(UU) {
        let {
          value: jU,
          onChange: eU
        } = UU;
        const nU = (0, FU.useRef)(null),
          OU = (0, FU.useRef)(null),
          [pU, KU] = (0, FU.useState)(null),
          TU = (0, FU.useCallback)((() => {
            const UU = nU.current;
            if (!UU) return;
            const eU = UU.getContext("2d");
            if (!eU) return;
            const FU = window.devicePixelRatio || 1;
            UU.width = bW * FU, UU.height = bW * FU, eU.setTransform(FU, 0, 0, FU, 0, 0), eU.clearRect(0, 0, bW, bW), eU.fillStyle = "rgba(38, 52, 93, 0.85)", eU.fillRect(0, 0, bW, bW), eU.beginPath();
            const OU = vW(0, 0),
              KU = vW(1, 1);
            eU.moveTo(OU.cx, OU.cy), eU.lineTo(KU.cx, KU.cy), eU.strokeStyle = "rgba(164, 164, 164, 0.35)", eU.setLineDash([3, 3]), eU.stroke(), eU.setLineDash([]);
            const [TU, wU, qU, uU] = jU, AU = vW(TU, wU), lU = vW(qU, uU);
            eU.strokeStyle = "rgba(252, 211, 115, 0.55)", eU.lineWidth = 1.5, eU.beginPath(), eU.moveTo(OU.cx, OU.cy), eU.lineTo(AU.cx, AU.cy), eU.moveTo(KU.cx, KU.cy), eU.lineTo(lU.cx, lU.cy), eU.stroke(), eU.strokeStyle = "#fcd373", eU.lineWidth = 2, eU.beginPath();
            for (let jU = 0; jU <= 50; jU++) {
              const UU = dW(TU, wU, qU, uU, jU / 50),
                nU = vW(UU.x, UU.y);
              0 === jU ? eU.moveTo(nU.cx, nU.cy) : eU.lineTo(nU.cx, nU.cy)
            }
            eU.stroke();
            const JU = (UU, jU, nU) => {
              eU.beginPath(), eU.arc(UU, jU, nU ? 6 : 5, 0, 2 * Math.PI), eU.fillStyle = nU ? "#ffb914" : "#fcd373", eU.fill(), eU.strokeStyle = "#1a1f2e", eU.lineWidth = 1.5, eU.stroke()
            };
            JU(AU.cx, AU.cy, "p1" === pU), JU(lU.cx, lU.cy, "p2" === pU)
          }), [pU, jU]);
        (0, FU.useEffect)((() => {
          TU()
        }), [TU]);
        const wU = (0, FU.useCallback)(((UU, FU) => {
            const pU = nU.current,
              KU = OU.current;
            if (!pU || !KU) return;
            const TU = pU.getBoundingClientRect(),
              {
                x: wU,
                y: qU
              } = PW(UU, FU, TU);
            eU("p1" === KU ? [wU, qU, jU[2], jU[3]] : [jU[0], jU[1], wU, qU])
          }), [eU, jU]),
          uU = (0, FU.useCallback)((UU => {
            const eU = nU.current;
            if (!eU) return;
            const FU = eU.getBoundingClientRect();
            let {
              x: pU,
              y: TU
            } = PW(UU.clientX, UU.clientY, FU);
            pU = kU.e.clamp(pU, 0, 1), TU = kU.e.clamp(TU, 0, 1);
            const [qU, uU, AU, lU] = jU.map((UU => kU.e.clamp(UU, 0, 1))), JU = Math.hypot(pU - qU, TU - uU), WU = Math.hypot(pU - AU, TU - lU), aU = JU <= WU ? "p1" : "p2";
            ("p1" === aU ? JU : WU) > .12 || (OU.current = aU, KU(aU), eU.setPointerCapture(UU.pointerId), wU(UU.clientX, UU.clientY))
          }), [wU, jU]),
          AU = (0, FU.useCallback)((UU => {
            OU.current && wU(UU.clientX, UU.clientY)
          }), [wU]),
          lU = (0, FU.useCallback)((UU => {
            OU.current = null, KU(null), UU.currentTarget.hasPointerCapture(UU.pointerId) && UU.currentTarget.releasePointerCapture(UU.pointerId)
          }), []);
        return (0, qU.jsxs)("div", {
          className: "CubicBezierEasingEditor",
          children: [(0, qU.jsx)("canvas", {
            ref: nU,
            className: "CubicBezierEasingEditorCanvas",
            style: {
              width: bW,
              height: bW
            },
            onPointerDown: uU,
            onPointerMove: AU,
            onPointerUp: lU,
            onPointerCancel: lU
          }), (0, qU.jsx)("span", {
            className: "CubicBezierEasingEditorReadout",
            children: xW(jU)
          })]
        })
      })),
      ja = 12;

    function ea(UU) {
      return {
        left: UU.left + UU.width / 2,
        top: UU.top - 8
      }
    }

    function na(UU, jU) {
      const [eU, nU] = (0, FU.useState)(null);
      return (0, FU.useLayoutEffect)((() => {
        const eU = UU.current;
        if (!eU) return;
        const {
          width: FU,
          height: OU
        } = eU.getBoundingClientRect();
        nU(function(UU, jU, eU) {
          const nU = window.innerWidth,
            FU = window.innerHeight,
            OU = jU / 2;
          let pU = UU.left + UU.width / 2;
          pU = Math.max(ja + OU, Math.min(pU, nU - ja - OU));
          const KU = UU.top - 8 - ja,
            TU = FU - UU.bottom - 8 - ja,
            wU = KU < eU && TU >= KU;
          let qU;
          wU ? (qU = UU.bottom + 8, qU + eU > FU - ja && (qU = FU - ja - eU), qU = Math.max(ja, qU)) : (qU = UU.top - 8, qU - eU < ja && (qU = ja + eU));
          return {
            left: pU,
            top: qU,
            placeBelow: wU
          }
        }(jU, FU, OU))
      }), [jU, UU]), eU
    }

    function Fa(UU, jU, eU) {
      (0, FU.useEffect)((() => (0, Ww.c)("pointerdown", (nU => {
        var FU, OU;
        const pU = nU.target;
        pU instanceof Node && (null !== (FU = UU.current) && void 0 !== FU && FU.contains(pU) || null !== eU && void 0 !== eU && null !== (OU = eU.current) && void 0 !== OU && OU.contains(pU) || (0, Te.n)(pU) || jU())
      }))), [eU, jU, UU])
    }

    function Oa(UU) {
      let {
        label: jU,
        value: eU,
        onChange: nU
      } = UU;
      return (0, qU.jsxs)("div", {
        className: "ReplayKeyframePopoverVec3",
        children: [(0, qU.jsx)("span", {
          className: "ReplayKeyframePopoverVec3Label",
          children: jU
        }), (0, qU.jsx)("div", {
          className: "ReplayKeyframePopoverVec3Inputs",
          children: ["X", "Y", "Z"].map(((UU, jU) => (0, qU.jsxs)("label", {
            className: "ReplayKeyframePopoverAxis",
            children: [(0, qU.jsx)("span", {
              children: UU
            }), (0, qU.jsx)("input", {
              type: "number",
              step: "any",
              value: eU[jU],
              onChange: UU => {
                const FU = Number.parseFloat(UU.target.value);
                if (Number.isNaN(FU)) return;
                const OU = [eU[0], eU[1], eU[2]];
                OU[jU] = FU, nU(OU)
              }
            })]
          }, UU)))
        })]
      })
    }
    const pa = (0, FU.memo)((function(UU) {
        var jU, eU, nU;
        let {
          keyframe: OU,
          anchor: KU,
          hasOutgoingSegment: TU,
          onClose: wU,
          onApply: uU,
          onDelete: AU,
          onUseCurrentCamera: lU
        } = UU;
        const JU = (0, FU.useRef)(null),
          WU = na(JU, KU.rect),
          [aU, zU] = (0, FU.useState)((() => [OU.position[0], OU.position[1], OU.position[2]])),
          [fU, tU] = (0, FU.useState)((() => [OU.direction[0], OU.direction[1], OU.direction[2]])),
          [HU, DU] = (0, FU.useState)((() => OU.easing));
        (0, FU.useEffect)((() => {
          zU([OU.position[0], OU.position[1], OU.position[2]]), tU([OU.direction[0], OU.direction[1], OU.direction[2]]), DU(OU.easing)
        }), [OU]), Fa(JU, wU);
        const RU = (0, FU.useCallback)((() => {
            uU({
              yu: OU.yu,
              position: aU,
              direction: fU,
              easing: HU
            }), wU()
          }), [fU, HU, OU.yu, uU, wU, aU]),
          LU = (0, FU.useCallback)((() => {
            AU(OU.yu), wU()
          }), [OU.yu, AU, wU]),
          SU = (0, FU.useCallback)((() => {
            const UU = lU();
            UU && (zU([UU.position[0], UU.position[1], UU.position[2]]), tU([UU.direction[0], UU.direction[1], UU.direction[2]]))
          }), [lU]),
          cU = ea(KU.rect);
        return (0, qU.jsxs)(LF.c, {
          level: 3,
          ref: JU,
          className: pU()("ReplayViewerPopover ReplayKeyframePopover", {
            Below: null !== (jU = null === WU || void 0 === WU ? void 0 : WU.placeBelow) && void 0 !== jU && jU,
            Positioned: null !== WU
          }),
          style: {
            left: `${null!==(eU=null===WU||void 0===WU?void 0:WU.left)&&void 0!==eU?eU:cU.left}px`,
            top: `${null!==(nU=null===WU||void 0===WU?void 0:WU.top)&&void 0!==nU?nU:cU.top}px`
          },
          onPointerDown: UU => {
            UU.stopPropagation()
          },
          children: [(0, qU.jsxs)("div", {
            className: "ReplayKeyframePopoverHeader",
            children: [(0, qU.jsx)("span", {
              className: "ReplayKeyframePopoverTitle",
              children: "Camera keyframe"
            }), (0, qU.jsxs)("span", {
              className: "ReplayKeyframePopoverTick",
              children: ["Tick ", KU.yu]
            })]
          }), (0, qU.jsx)(Oa, {
            label: "Position",
            value: aU,
            onChange: zU
          }), (0, qU.jsx)(Oa, {
            label: "Direction",
            value: fU,
            onChange: tU
          }), TU && (0, qU.jsxs)("div", {
            className: "ReplayKeyframePopoverEasing",
            children: [(0, qU.jsx)("span", {
              className: "ReplayKeyframePopoverEasingLabel",
              children: "Easing to next"
            }), (0, qU.jsx)("div", {
              className: "ReplayKeyframePopoverEasingPresets",
              children: sW.map((UU => {
                const jU = (eU = HU, nU = UU.easing, eU[0] === nU[0] && eU[1] === nU[1] && eU[2] === nU[2] && eU[3] === nU[3]);
                var eU, nU;
                return (0, qU.jsx)(cF.Z, {
                  className: pU()("ReplayKeyframePopoverPreset", {
                    Active: jU
                  }),
                  onClick: () => {
                    DU(UU.easing)
                  },
                  children: UU.label
                }, UU.label)
              }))
            }), (0, qU.jsx)(Ua, {
              value: HU,
              onChange: DU
            })]
          }), (0, qU.jsxs)("div", {
            className: "ReplayKeyframePopoverActions",
            children: [(0, qU.jsx)(cF.f, {
              className: "ReplayViewerCompactButton",
              onClick: SU,
              children: "Use current view"
            }), (0, qU.jsx)(cF.o, {
              className: "ReplayViewerCompactButton",
              onClick: RU,
              children: "Apply"
            }), (0, qU.jsx)(cF.T, {
              className: "ReplayViewerCompactButton",
              onClick: LU,
              children: "Delete"
            })]
          })]
        })
      })),
      Ka = (0, FU.memo)((function(UU) {
        var jU, eU, nU;
        let {
          anchor: OU,
          hasPlaybackMark: KU,
          onClose: TU,
          onMark: wU,
          onZoom: uU,
          onCrop: AU,
          onDeleteKeyframes: lU,
          onClearMark: JU
        } = UU;
        const WU = (0, FU.useRef)(null),
          aU = na(WU, OU.rect),
          zU = ea(OU.rect),
          fU = {
            startTick: OU.startTick,
            endTick: OU.endTick
          },
          tU = OU.endTick > OU.startTick;
        return Fa(WU, TU), (0, qU.jsx)(LF.c, {
          level: 3,
          ref: WU,
          className: pU()("ReplayViewerPopover ReplayTimelineSelectionPopover", {
            Below: null !== (jU = null === aU || void 0 === aU ? void 0 : aU.placeBelow) && void 0 !== jU && jU,
            Positioned: null !== aU
          }),
          style: {
            left: `${null!==(eU=null===aU||void 0===aU?void 0:aU.left)&&void 0!==eU?eU:zU.left}px`,
            top: `${null!==(nU=null===aU||void 0===aU?void 0:aU.top)&&void 0!==nU?nU:zU.top}px`
          },
          onPointerDown: UU => {
            UU.stopPropagation()
          },
          children: (0, qU.jsxs)("div", {
            className: "ReplayTimelineSelectionPopoverActions",
            children: [(0, qU.jsx)(cF.o, {
              className: "ReplayViewerActionButton",
              onClick: () => {
                wU(fU)
              },
              disabled: !tU,
              children: (0, qU.jsx)("span", {
                children: " Play range "
              })
            }), (0, qU.jsx)(cF.f, {
              className: "ReplayViewerActionButton",
              onClick: () => {
                uU(fU)
              },
              children: (0, qU.jsx)("span", {
                children: " Zoom "
              })
            }), (0, qU.jsx)(cF.Z, {
              className: "ReplayViewerActionButton Quiet",
              onClick: () => {
                AU(fU)
              },
              disabled: !tU,
              children: (0, qU.jsx)("span", {
                children: " Crop "
              })
            }), (0, qU.jsx)(cF.Z, {
              className: "ReplayViewerActionButton Quiet",
              onClick: () => {
                lU(fU)
              },
              children: (0, qU.jsx)("span", {
                children: " Delete all keyframes "
              })
            }), KU && (0, qU.jsx)(cF.Z, {
              className: "ReplayViewerActionButton Quiet",
              onClick: () => {
                JU()
              },
              children: (0, qU.jsx)("span", {
                children: " Clear range "
              })
            })]
          })
        })
      }));
    var Ta = eU(5158);

    function wa(UU) {
      UU.stopPropagation()
    }

    function qa(UU) {
      let {
        cluster: jU,
        uA: eU,
        onSeek: nU
      } = UU;
      const [FU] = jU.markers, OU = jU.markers.length, pU = jU.markers.every((UU => UU.tone === FU.tone));
      return (0, qU.jsx)(GU.f, {
        placement: "top",
        delayShow: 150,
        tooltipInner: (0, qU.jsx)("div", {
          className: "ReplayTooltip ReplayMomentTooltip",
          children: jU.markers.map(((UU, jU) => (0, qU.jsxs)("div", {
            children: [(0, qU.jsx)("span", {
              className: "ReplayMomentTooltipTime",
              children: yW(UU.yu, eU)
            }), " ", UU.label]
          }, jU)))
        }),
        children: (0, qU.jsx)("button", {
          type: "button",
          className: "ReplayTimelineMoment",
          "data-tone": pU ? FU.tone : "neutral",
          style: {
            left: `${jU.left}%`
          },
          onPointerDown: wa,
          onClick: () => {
            nU(FU.yu)
          },
          "aria-label": 1 === OU ? FU.label : `${OU} moments, the first: ${FU.label}`,
          children: 1 === OU ? (0, qU.jsx)(hU.c, {
            name: FU.icon
          }) : OU
        })
      })
    }
    const ua = (0, FU.memo)((function(UU) {
        let {
          moments: jU,
          viewStart: eU,
          viewEnd: nU,
          uA: OU,
          onSeekMoment: pU
        } = UU;
        const KU = (0, FU.useRef)(null),
          [TU, wU] = (0, FU.useState)({
            track: 0,
            marker: 0
          });
        (0, FU.useEffect)((() => {
          const UU = KU.current,
            jU = () => {
              wU({
                track: UU.clientWidth,
                marker: parseFloat(getComputedStyle(UU).getPropertyValue("--replay-moment-spacing")) || 0
              })
            },
            eU = new ResizeObserver(jU);
          eU.observe(UU), window.addEventListener("resize", jU);
          const nU = window.matchMedia("(pointer: coarse)");
          return nU.addEventListener("change", jU), () => {
            eU.disconnect(), window.removeEventListener("resize", jU), nU.removeEventListener("change", jU)
          }
        }), []);
        const uU = (0, FU.useMemo)((() => TU.track > 0 ? function(UU, jU, eU, nU, FU) {
          const OU = [];
          for (const pU of UU) {
            const UU = hW(pU.yu, jU, eU),
              KU = OU[OU.length - 1];
            void 0 !== KU && (UU - KU.left) / 100 * nU < FU ? KU.markers.push(pU) : OU.push({
              left: UU,
              markers: [pU]
            })
          }
          return OU.flatMap((UU => {
            const nU = UU.markers.filter((UU => UU.yu >= jU)),
              FU = 0 === nU.length ? -1 : hW(nU[0].yu, jU, eU);
            return FU >= 0 && FU <= 100 ? [{
              left: FU,
              markers: nU
            }] : []
          }))
        }(jU.markers, eU, nU, TU.track, TU.marker) : []), [jU.markers, nU, eU, TU]);
        return (0, qU.jsx)("div", {
          ref: KU,
          className: "ReplayTimelineMoments",
          children: uU.map((UU => (0, qU.jsx)(qa, {
            cluster: UU,
            uA: OU,
            onSeek: pU
          }, UU.markers[0].yu)))
        })
      })),
      Aa = (0, FU.memo)((function(UU) {
        let {
          moments: jU
        } = UU;
        return null === jU.followed ? null : (0, qU.jsx)(Ta.b, {
          className: "ReplayMomentScope",
          options: [{
            value: "me",
            label: (0, qU.jsx)("span", {
              className: "ReplayMomentScopeName",
              children: jU.followed
            })
          }, {
            value: "all",
            label: "All"
          }],
          value: jU.scope,
          onChange: jU.onScopeChange,
          ariaLabel: "Moments shown",
          keepsFocus: !0
        })
      })),
      la = (0, FU.memo)((function(UU) {
        var jU, eU;
        let {
          maxTick: nU,
          displayTick: OU,
          uA: KU,
          cameraKeyframes: TU,
          playbackMark: wU,
          moments: uU,
          onSeek: AU,
          onPause: lU,
          onScrubTickChange: JU,
          onMoveCameraKeyframe: WU,
          onUpdateCameraKeyframe: aU,
          onDeleteCameraKeyframe: zU,
          onUseCurrentCamera: fU,
          onMarkRange: tU,
          onCropRange: HU,
          onDeleteKeyframesInRange: DU,
          onClearMark: RU,
          zoomLevel: LU,
          onZoomLevelChange: SU
        } = UU;
        const cU = (0, FU.useRef)(null),
          NU = (0, FU.useRef)(null),
          XU = (0, FU.useRef)(!1),
          oU = (0, FU.useRef)(!1),
          EU = (0, FU.useRef)(LU),
          BU = (0, FU.useRef)(null),
          ZU = (0, FU.useRef)(null),
          rU = (0, FU.useRef)(null),
          YU = (0, FU.useRef)(null),
          [IU, GU] = (0, FU.useState)(null),
          [hU, VU] = (0, FU.useState)(OU),
          [yU, iU] = (0, FU.useState)(null),
          [gU, QU] = (0, FU.useState)(null),
          [CU, mU] = (0, FU.useState)(null),
          [kU, sU] = (0, FU.useState)(null),
          bU = (0, FU.useMemo)((() => TU.map((UU => UU.yu))), [TU]),
          MU = null !== IU && void 0 !== IU ? IU : OU,
          {
            viewStart: xU,
            viewEnd: vU
          } = (0, FU.useMemo)((() => function(UU) {
            const jU = UU.maxTick + 1,
              eU = Math.max(1, Math.ceil(jU / UU.zoomLevel)),
              nU = Math.floor(eU / 2);
            let FU = UU.centerTick - nU;
            return FU = Math.max(0, Math.min(FU, UU.maxTick - eU + 1)), {
              viewStart: FU,
              viewEnd: Math.min(UU.maxTick, FU + eU - 1)
            }
          }({
            maxTick: nU,
            zoomLevel: LU,
            centerTick: hU
          })), [nU, LU, hU]);
        (0, FU.useEffect)((() => {
          if (null !== IU || null !== ZU.current || null !== rU.current || null !== YU.current) return;
          if (XU.current) return void(XU.current = !1);
          if (oU.current) return void(oU.current = !1);
          const UU = EU.current !== LU;
          EU.current = LU, UU && VU(OU)
        }), [LU, OU, IU]);
        const PU = (0, FU.useCallback)((UU => {
            let jU = GW(UU, nU);
            return wU && (jU = Math.max(wU.inTick, Math.min(jU, wU.outTick))), jU
          }), [nU, wU]),
          dU = (0, FU.useCallback)((UU => {
            var jU;
            const eU = function(UU, jU, eU, nU) {
              const FU = null !== eU && (UU < eU.inTick || UU > eU.outTick),
                OU = null !== eU && null !== nU && eU.inTick === nU.inTick && eU.outTick === nU.outTick;
              return {
                yu: Math.max(0, UU - 3 * jU),
                clearMark: FU && OU,
                pastMark: FU && !OU
              }
            }(UU, KU, wU, null !== (jU = null === uU || void 0 === uU ? void 0 : uU.gameMark) && void 0 !== jU ? jU : null);
            eU.clearMark && RU(), eU.pastMark ? (lU(), AU(eU.yu, {
              ignorePlaybackMark: !0
            })) : AU(eU.yu)
          }), [null === uU || void 0 === uU ? void 0 : uU.gameMark, RU, lU, AU, wU, KU]),
          Uj = (0, FU.useCallback)(((UU, jU) => {
            const eU = PU(UU);
            AU(eU), jU && VU(eU)
          }), [PU, AU]),
          jj = (0, FU.useCallback)(((UU, jU) => {
            const eU = PU(UU);
            GU(eU), JU(eU), Uj(eU, jU)
          }), [PU, Uj, JU]),
          ej = (0, FU.useCallback)((() => {
            GU((UU => (null !== UU && VU(UU), null))), JU(null)
          }), [JU]),
          nj = (0, FU.useCallback)((() => {
            mU(null), sU(null)
          }), []),
          Fj = (0, FU.useCallback)((UU => {
            const jU = cU.current;
            if (!jU) return 0;
            return GW(VW(QW(UU, jU), xU, vU), nU)
          }), [nU, vU, xU]),
          Oj = (0, FU.useCallback)((UU => {
            const jU = NU.current;
            if (!jU) return 0;
            return GW(VW(QW(UU, jU), 0, nU), nU)
          }), [nU]),
          pj = (0, FU.useMemo)((() => {
            if (!yU) return [...bU];
            const UU = bU.filter((UU => UU !== yU.fromTick));
            return UU.push(yU.previewTick), UU.sort(((UU, jU) => UU - jU)), UU
          }), [bU, yU]),
          Kj = (0, FU.useMemo)((() => {
            var UU;
            return gU && null !== (UU = TU.find((UU => UU.yu === gU.yu))) && void 0 !== UU ? UU : null
          }), [TU, gU]),
          Tj = (0, FU.useMemo)((() => !!Kj && TU.some((UU => UU.yu > Kj.yu))), [TU, Kj]);
        (0, FU.useEffect)((() => {
          gU && !Kj && QU(null)
        }), [gU, Kj]), (0, FU.useEffect)((() => {
          if (!kU) return () => {};
          const UU = UU => {
            "Escape" === UU.key && nj()
          };
          return window.addEventListener("keydown", UU), () => {
            window.removeEventListener("keydown", UU)
          }
        }), [nj, kU]);
        const wj = (0, FU.useCallback)(((UU, jU) => {
            nj(), lU(), AU(UU, {
              ignorePlaybackMark: !0
            }), QU({
              yu: UU,
              rect: jU.getBoundingClientRect()
            })
          }), [nj, lU, AU]),
          qj = (0, FU.useCallback)(((UU, jU) => eU => {
            0 === eU.button && (eU.stopPropagation(), QU(null), nj(), lU(), BU.current = {
              fromTick: UU,
              startX: eU.clientX,
              startY: eU.clientY,
              didDrag: !1,
              track: jU
            }, iU({
              fromTick: UU,
              previewTick: UU,
              track: jU
            }), eU.currentTarget.setPointerCapture(eU.pointerId))
          }), [nj, lU]),
          uj = (0, FU.useCallback)((UU => {
            if (!yU) return;
            UU.stopPropagation();
            const jU = BU.current;
            if (jU && !jU.didDrag) {
              const eU = UU.clientX - jU.startX,
                nU = UU.clientY - jU.startY;
              Math.hypot(eU, nU) > 5 && (jU.didDrag = !0)
            }
            const eU = "detail" === yU.track ? Fj(UU.clientX) : Oj(UU.clientX);
            eU !== yU.previewTick && iU({
              ...yU,
              previewTick: eU
            })
          }), [yU, Fj, Oj]),
          Aj = (0, FU.useCallback)((UU => {
            if (!yU) return;
            UU.stopPropagation();
            const jU = BU.current,
              eU = "detail" === yU.track ? Fj(UU.clientX) : Oj(UU.clientX);
            jU && !jU.didDrag ? wj(jU.fromTick, UU.currentTarget) : eU !== yU.fromTick && WU(yU.fromTick, eU), iU(null), BU.current = null, UU.currentTarget.releasePointerCapture(UU.pointerId)
          }), [yU, WU, wj, Fj, Oj]),
          lj = (0, FU.useCallback)((UU => {
            if (0 !== UU.button) return;
            QU(null), lU();
            const jU = Fj(UU.clientX);
            ZU.current = {
              pointerId: UU.pointerId,
              startX: UU.clientX,
              startY: UU.clientY,
              startTick: jU,
              currentTick: jU,
              didSelect: !1
            }, mU(null), sU(null), UU.currentTarget.setPointerCapture(UU.pointerId)
          }), [lU, Fj]),
          Jj = (0, FU.useCallback)((UU => {
            const jU = ZU.current;
            if (!jU || jU.pointerId !== UU.pointerId) return;
            const eU = Fj(UU.clientX);
            if (jU.currentTick = eU, !jU.didSelect) {
              const eU = UU.clientX - jU.startX,
                nU = UU.clientY - jU.startY;
              if (Math.hypot(eU, nU) <= 5) return;
              jU.didSelect = !0
            }
            const nU = Math.min(jU.startTick, eU),
              FU = Math.max(jU.startTick, eU);
            mU({
              startTick: nU,
              endTick: FU
            })
          }), [Fj]),
          Wj = (0, FU.useCallback)((UU => {
            const jU = ZU.current;
            if (!jU || jU.pointerId !== UU.pointerId) return;
            if (ZU.current = null, UU.currentTarget.releasePointerCapture(UU.pointerId), !jU.didSelect) return nj(), void Uj(jU.startTick, !0);
            const eU = Fj(UU.clientX),
              nU = Math.min(jU.startTick, eU),
              FU = Math.max(jU.startTick, eU),
              OU = {
                startTick: nU,
                endTick: FU
              };
            mU(OU);
            const pU = cU.current;
            if (!pU) return;
            const KU = pU.getBoundingClientRect(),
              TU = hW(nU, xU, vU) / 100,
              wU = hW(FU, xU, vU) / 100,
              qU = KU.left + TU * KU.width,
              uU = KU.left + wU * KU.width;
            sU({
              ...OU,
              rect: new DOMRect(qU, KU.top, Math.max(uU - qU, 1), KU.height)
            })
          }), [nj, Uj, Fj, vU, xU]),
          aj = (0, FU.useCallback)((UU => jU => {
            if (0 !== jU.button) return;
            jU.stopPropagation(), QU(null), nj(), lU(), rU.current = {
              pointerId: jU.pointerId,
              track: UU
            }, jU.currentTarget.setPointerCapture(jU.pointerId);
            const eU = "detail" === UU ? Fj(jU.clientX) : Oj(jU.clientX);
            jj(eU, !1)
          }), [nj, lU, jj, Fj, Oj]),
          zj = (0, FU.useCallback)((UU => {
            const jU = rU.current;
            if (!jU || jU.pointerId !== UU.pointerId) return;
            UU.stopPropagation();
            const eU = "detail" === jU.track ? Fj(UU.clientX) : Oj(UU.clientX);
            jj(eU, !1)
          }), [jj, Fj, Oj]),
          fj = (0, FU.useCallback)((UU => {
            const jU = rU.current;
            jU && jU.pointerId === UU.pointerId && (UU.stopPropagation(), rU.current = null, UU.currentTarget.releasePointerCapture(UU.pointerId), ej())
          }), [ej]),
          tj = (0, FU.useCallback)((UU => {
            0 === UU.button && (nj(), lU(), YU.current = {
              pointerId: UU.pointerId
            }, UU.currentTarget.setPointerCapture(UU.pointerId), jj(Oj(UU.clientX), !0))
          }), [nj, lU, jj, Oj]),
          Hj = (0, FU.useCallback)((UU => {
            const jU = YU.current;
            jU && jU.pointerId === UU.pointerId && jj(Oj(UU.clientX), !0)
          }), [jj, Oj]),
          Dj = (0, FU.useCallback)((UU => {
            const jU = YU.current;
            jU && jU.pointerId === UU.pointerId && (YU.current = null, UU.currentTarget.releasePointerCapture(UU.pointerId), ej())
          }), [ej]),
          Rj = (0, FU.useCallback)((UU => {
            const jU = Math.max(1, UU.endTick - UU.startTick + 1),
              eU = nU + 1,
              FU = eU / jU,
              OU = Math.max(1, Math.ceil(eU / FU)),
              pU = UU.startTick + Math.floor((OU - 1) / 2);
            oU.current = !0, EU.current = FU, VU(GW(pU, nU)), SU(FU), nj()
          }), [nj, nU, SU]),
          Lj = (0, FU.useCallback)((UU => {
            tU(UU), nj()
          }), [nj, tU]),
          Sj = (0, FU.useCallback)((UU => {
            HU(UU), nj()
          }), [nj, HU]),
          cj = (0, FU.useCallback)((UU => {
            DU(UU), nj()
          }), [nj, DU]),
          Nj = (0, FU.useCallback)((() => {
            RU(), nj()
          }), [nj, RU]);
        (0, FU.useEffect)((() => {
          const UU = cU.current;
          if (!UU) return () => {};
          const jU = jU => {
            jU.preventDefault();
            const eU = GW(VW(QW(jU.clientX, UU), xU, vU), nU),
              FU = jU.deltaY < 0 ? "in" : "out",
              OU = gW(LU, FU);
            OU !== LU && (XU.current = !0, VU(eU), SU(OU))
          };
          return UU.addEventListener("wheel", jU, {
            passive: !1
          }), () => {
            UU.removeEventListener("wheel", jU)
          }
        }), [nU, SU, vU, xU, LU]);
        const Xj = hW(MU, xU, vU),
          oj = CW(MU, nU),
          Ej = CW(xU, nU),
          Bj = nU > 0 ? CW(vU, nU) : 100,
          Zj = null !== wU,
          rj = null !== (jU = null === wU || void 0 === wU ? void 0 : wU.inTick) && void 0 !== jU ? jU : 0,
          Yj = null !== (eU = null === wU || void 0 === wU ? void 0 : wU.outTick) && void 0 !== eU ? eU : nU,
          Ij = CW(rj, nU),
          Gj = Math.max(CW(Yj, nU) - Ij, 0),
          hj = hW(Math.max(rj, xU), xU, vU),
          Vj = hW(Math.min(Yj, vU), xU, vU),
          yj = Math.max(Vj - hj, 0),
          ij = Zj && Yj >= xU && rj <= vU,
          gj = hW(rj, xU, vU),
          Qj = hW(Yj, xU, vU),
          Cj = Zj && rj >= xU && rj <= vU,
          mj = Zj && Yj >= xU && Yj <= vU,
          kj = CW(rj, nU),
          sj = CW(Yj, nU),
          bj = null !== CU && void 0 !== CU ? CU : kU ? {
            startTick: kU.startTick,
            endTick: kU.endTick
          } : null,
          Mj = bj ? hW(Math.max(bj.startTick, xU), xU, vU) : 0,
          xj = bj ? hW(Math.min(bj.endTick, vU), xU, vU) : 0,
          vj = Math.max(xj - Mj, 0),
          Pj = null !== bj && bj.endTick >= xU && bj.startTick <= vU,
          dj = (0, FU.useMemo)((() => mW(0, nU, KU)), [nU, KU]),
          Ue = (0, FU.useMemo)((() => mW(xU, vU, KU)), [xU, vU, KU]),
          je = (0, FU.useMemo)((() => pj.filter((UU => UU >= xU && UU <= vU))), [pj, vU, xU]),
          ee = (0, FU.useCallback)(((UU, jU, eU) => {
            const FU = "detail" === jU ? hW(UU, xU, vU) : CW(UU, nU),
              OU = null !== yU && eU === yU.fromTick,
              KU = null !== gU && gU.yu === eU;
            return (0, qU.jsx)("button", {
              type: "button",
              className: pU()("ReplayTimelineCameraKeyframeMarker", "detail" === jU ? "Detail" : "Overview", {
                Dragging: OU,
                Selected: KU
              }),
              style: {
                left: `${FU}%`
              },
              onPointerDown: qj(eU, jU),
              onPointerMove: uj,
              onPointerUp: Aj,
              onPointerCancel: Aj,
              "aria-label": `Camera keyframe at tick ${eU}`
            }, `cam-${jU}-${eU}`)
          }), [qj, gU, Aj, yU, nU, uj, vU, xU]),
          ne = (0, FU.useCallback)((UU => yU && UU === yU.previewTick ? yU.fromTick : UU), [yU]);
        return nU <= 0 ? null : (0, qU.jsxs)("div", {
          className: "ReplayTimeline",
          children: [gU && Kj && (0, UK.createPortal)((0, qU.jsx)(pa, {
            keyframe: Kj,
            anchor: gU,
            hasOutgoingSegment: Tj,
            onClose: () => {
              QU(null)
            },
            onApply: aU,
            onDelete: zU,
            onUseCurrentCamera: fU
          }), document.body), kU && (0, UK.createPortal)((0, qU.jsx)(Ka, {
            anchor: kU,
            hasPlaybackMark: Zj,
            onClose: nj,
            onMark: Lj,
            onZoom: Rj,
            onCrop: Sj,
            onDeleteKeyframes: cj,
            onClearMark: Nj
          }), document.body), (0, qU.jsxs)("div", {
            className: pU()("ReplayTimelineOverviewSection", {
              Hidden: LU <= 1
            }),
            children: [(0, qU.jsx)("div", {
              className: "ReplayTimelineSectionLabel",
              children: "Overview"
            }), (0, qU.jsxs)("div", {
              ref: NU,
              className: "ReplayTimelineOverviewTrack",
              onPointerDown: tj,
              onPointerMove: Hj,
              onPointerUp: Dj,
              onPointerCancel: Dj,
              role: "slider",
              "aria-label": "Recording overview",
              "aria-valuemin": 0,
              "aria-valuemax": nU,
              "aria-valuenow": MU,
              tabIndex: 0,
              children: [dj.map((UU => {
                const jU = CW(UU, nU);
                return (0, qU.jsx)("div", {
                  className: "ReplayTimelineSecondMarker Overview",
                  style: {
                    left: `${jU}%`
                  }
                }, UU)
              })), Zj && (0, qU.jsxs)(qU.Fragment, {
                children: [(0, qU.jsx)("div", {
                  className: "ReplayTimelineMarkRegion Overview",
                  style: {
                    left: `${Ij}%`,
                    width: `${Gj}%`
                  }
                }), (0, qU.jsx)("div", {
                  className: "ReplayTimelineMarkMarker In Overview",
                  style: {
                    left: `${kj}%`
                  },
                  "aria-hidden": !0
                }), (0, qU.jsx)("div", {
                  className: "ReplayTimelineMarkMarker Out Overview",
                  style: {
                    left: `${sj}%`
                  },
                  "aria-hidden": !0
                })]
              }), pj.map((UU => ee(UU, "overview", ne(UU)))), (0, qU.jsx)("div", {
                className: "ReplayTimelineViewport",
                style: {
                  left: `${Ej}%`,
                  width: `${Math.max(Bj-Ej,.5)}%`
                }
              }), (0, qU.jsx)("button", {
                type: "button",
                className: pU()("ReplayTimelinePlayhead Overview", {
                  Scrubbing: null !== IU
                }),
                style: {
                  left: `${oj}%`
                },
                onPointerDown: aj("overview"),
                onPointerMove: zj,
                onPointerUp: fj,
                onPointerCancel: fj,
                "aria-label": "Scrub playhead"
              })]
            })]
          }), (0, qU.jsxs)("div", {
            className: "ReplayTimelineDetailSection",
            children: [(0, qU.jsxs)("div", {
              className: "ReplayTimelineDetailHeader",
              children: [(0, qU.jsx)("span", {
                className: "ReplayTimelineSectionLabel",
                children: "Timeline"
              }), uU && (0, qU.jsx)(Aa, {
                moments: uU
              }), (0, qU.jsxs)("span", {
                className: "ReplayTimelineDetailRange",
                children: [yW(xU, KU), " \u2013 ", yW(vU, KU), LU > 1 && (0, qU.jsx)("span", {
                  className: "ReplayTimelineZoomBadge",
                  children: iW(LU)
                })]
              })]
            }), (0, qU.jsxs)("div", {
              ref: cU,
              className: "ReplayTimelineDetailTrack",
              onPointerDown: lj,
              onPointerMove: Jj,
              onPointerUp: Wj,
              onPointerCancel: Wj,
              role: "slider",
              "aria-label": "Recording timeline",
              "aria-valuemin": xU,
              "aria-valuemax": vU,
              "aria-valuenow": MU,
              tabIndex: 0,
              children: [Ue.map((UU => {
                const jU = hW(UU, xU, vU);
                return (0, qU.jsx)("div", {
                  className: "ReplayTimelineSecondMarker Detail",
                  style: {
                    left: `${jU}%`
                  }
                }, UU)
              })), ij && (0, qU.jsx)("div", {
                className: "ReplayTimelineMarkRegion Detail",
                style: {
                  left: `${hj}%`,
                  width: `${yj}%`
                }
              }), Cj && (0, qU.jsx)("div", {
                className: "ReplayTimelineMarkMarker In Detail",
                style: {
                  left: `${gj}%`
                },
                "aria-label": `Play range start at tick ${rj}`
              }), mj && (0, qU.jsx)("div", {
                className: "ReplayTimelineMarkMarker Out Detail",
                style: {
                  left: `${Qj}%`
                },
                "aria-label": `Play range end at tick ${Yj}`
              }), Pj && bj && (0, qU.jsx)("div", {
                className: "ReplayTimelineSelectionRegion Detail",
                style: {
                  left: `${Mj}%`,
                  width: `${vj}%`
                }
              }), uU && (0, qU.jsx)(ua, {
                moments: uU,
                viewStart: xU,
                viewEnd: vU,
                uA: KU,
                onSeekMoment: dU
              }), je.map((UU => ee(UU, "detail", ne(UU)))), (0, qU.jsx)("button", {
                type: "button",
                className: pU()("ReplayTimelinePlayhead Detail", {
                  Scrubbing: null !== IU
                }),
                style: {
                  left: `${Xj}%`
                },
                onPointerDown: aj("detail"),
                onPointerMove: zj,
                onPointerUp: fj,
                onPointerCancel: fj,
                "aria-label": "Scrub playhead"
              })]
            }), (0, qU.jsxs)("div", {
              className: "ReplayTimelineWheelHint",
              children: [(0, qU.jsx)("span", {
                className: "Select",
                children: "Drag timeline to select"
              }), " \xb7 Scroll to zoom \xb7 Drag playhead to scrub"]
            })]
          })]
        })
      }));
    var Ja = eU(39606);
    const Wa = (0, FU.memo)((function(UU) {
      let {
        enabled: jU
      } = UU;
      const eU = (0, FU.useRef)(!1),
        nU = (0, FU.useRef)(null),
        [OU, KU] = (0, FU.useState)(!1),
        TU = (0, FU.useCallback)((UU => {
          jU && 0 === UU.button && (eU.current = !0, KU(!0), nU.current = {
            x: UU.clientX,
            y: UU.clientY
          }, UU.currentTarget.setPointerCapture(UU.pointerId))
        }), [jU]),
        wU = (0, FU.useCallback)((UU => {
          if (!jU || !eU.current || !nU.current) return;
          const FU = UU.clientX - nU.current.x,
            OU = UU.clientY - nU.current.y;
          nU.current = {
            x: UU.clientX,
            y: UU.clientY
          }, JU.gameBridge.send("dragReplayCamera", {
            dx: FU,
            dy: OU
          })
        }), [jU]),
        uU = (0, FU.useCallback)((UU => {
          eU.current && (eU.current = !1, KU(!1), nU.current = null, UU.currentTarget.releasePointerCapture(UU.pointerId))
        }), []);
      return jU ? (0, qU.jsx)("div", {
        className: pU()("ReplayViewerCameraDragSurface", {
          Dragging: OU
        }),
        onPointerDown: TU,
        onPointerMove: wU,
        onPointerUp: uU,
        onPointerCancel: uU,
        "aria-hidden": !0
      }) : null
    }));
    var aa = eU(7391),
      za = eU(7383),
      fa = eU(6948);
    const ta = (0, FU.memo)((function(UU) {
        var jU, eU, nU;
        let {
          anchorRect: OU,
          anchorRef: KU,
          onClose: wU
        } = UU;
        const uU = (0, FU.useRef)(null),
          AU = na(uU, OU),
          [lU, JU] = (0, FU.useState)(za.c),
          WU = (0, FU.useMemo)((() => Object.values(lU).every((UU => UU))), [lU]);
        (0, TU.f)("replayViewer|uiVisibilityChanged", (() => {
          JU((0, za.c)())
        })), Fa(uU, wU, KU);
        const aU = (0, FU.useCallback)(((UU, jU) => {
            (0, za.h)(UU, jU), JU((0, za.c)())
          }), []),
          zU = (0, FU.useCallback)((UU => {
            for (const {
                group: jU
              }
              of aa.h)(0, za.h)(jU, UU);
            JU((0, za.c)())
          }), []),
          fU = ea(OU);
        return (0, UK.createPortal)((0, qU.jsxs)(LF.c, {
          level: 3,
          ref: uU,
          className: pU()("ReplayViewerPopover ReplayUiVisibilityPopover", {
            Below: null !== (jU = null === AU || void 0 === AU ? void 0 : AU.placeBelow) && void 0 !== jU && jU,
            Positioned: null !== AU
          }),
          style: {
            left: `${null!==(eU=null===AU||void 0===AU?void 0:AU.left)&&void 0!==eU?eU:fU.left}px`,
            top: `${null!==(nU=null===AU||void 0===AU?void 0:AU.top)&&void 0!==nU?nU:fU.top}px`
          },
          onPointerDown: UU => {
            UU.stopPropagation()
          },
          children: [(0, qU.jsx)("div", {
            className: "ReplayUiVisibilityPopoverHeader",
            children: (0, qU.jsx)("span", {
              className: "ReplayUiVisibilityPopoverTitle",
              children: "UI visibility"
            })
          }), (0, qU.jsxs)("div", {
            className: "ReplayUiVisibilityPopoverChecks",
            children: [(0, qU.jsxs)("div", {
              className: "ReplayUiVisibilityPopoverCheck",
              children: [(0, qU.jsx)(fa.d, {
                checked: WU,
                onChange: UU => {
                  zU(UU.target.checked)
                }
              }), (0, qU.jsx)("span", {
                children: "SELECT ALL"
              })]
            }), aa.h.map((UU => {
              let {
                group: jU,
                label: eU
              } = UU;
              return (0, qU.jsxs)("label", {
                className: "ReplayUiVisibilityPopoverCheck",
                children: [(0, qU.jsx)(fa.d, {
                  checked: lU[jU],
                  onChange: UU => {
                    aU(jU, UU.target.checked)
                  }
                }), (0, qU.jsx)("span", {
                  children: eU
                })]
              }, jU)
            }))]
          })]
        }), document.body)
      })),
      Ha = (0, FU.memo)((function(UU) {
        let {
          disabled: jU
        } = UU;
        const eU = (0, FU.useRef)(null),
          [nU, OU] = (0, FU.useState)(!1),
          [pU, KU] = (0, FU.useState)(null),
          TU = (0, FU.useCallback)((() => {
            eU.current && (KU(eU.current.getBoundingClientRect()), OU((UU => !UU)))
          }), []),
          wU = (0, FU.useCallback)((() => {
            OU(!1)
          }), []);
        return (0, qU.jsxs)(qU.Fragment, {
          children: [(0, qU.jsx)("div", {
            ref: eU,
            children: (0, qU.jsx)(cF.f, {
              className: "ReplayViewerActionButton",
              onClick: TU,
              disabled: jU,
              children: (0, qU.jsx)("span", {
                children: "Hide UI elements"
              })
            })
          }), nU && pU && (0, qU.jsx)(ta, {
            anchorRect: pU,
            anchorRef: eU,
            onClose: wU
          })]
        })
      })),
      Da = ["freeCamUp", "freeCamDown"];

    function Ra(UU, jU) {
      JU.gameBridge.send("holdReplayFreecamVertical", {
        action: UU,
        held: jU
      })
    }
    const La = (0, FU.memo)((function() {
      (0, FU.useEffect)((() => () => {
        ! function() {
          JU.gameBridge.send("moveReplayFreecam", null);
          for (const UU of Da) Ra(UU, !1)
        }()
      }), []);
      const UU = (0, FU.useCallback)((UU => {
          JU.gameBridge.send("moveReplayFreecam", UU)
        }), []),
        jU = (0, FU.useCallback)((UU => ({
          onTouchStart: jU => {
            jU.preventDefault(), jU.stopPropagation(), Ra(UU, !0)
          },
          onTouchEnd: jU => {
            jU.preventDefault(), jU.stopPropagation(), Ra(UU, !1)
          },
          onTouchCancel: jU => {
            jU.preventDefault(), jU.stopPropagation(), Ra(UU, !1)
          }
        })), []);
      return (0, qU.jsxs)("div", {
        className: "ReplayFreecamTouchControls",
        children: [(0, qU.jsx)("div", {
          className: "ReplayFreecamJoystickWrap",
          children: (0, qU.jsx)(Jn, {
            onMove: UU,
            mode: "pinned"
          })
        }), (0, qU.jsxs)("div", {
          className: "ReplayFreecamVerticalButtons",
          children: [(0, qU.jsx)("button", {
            type: "button",
            className: "ReplayFreecamVerticalButton",
            "aria-label": "Freecam up",
            ...jU("freeCamUp"),
            children: (0, qU.jsx)(hU.c, {
              name: "angle-up",
              className: "ReplayFreecamVerticalIcon"
            })
          }), (0, qU.jsx)("button", {
            type: "button",
            className: "ReplayFreecamVerticalButton",
            "aria-label": "Freecam down",
            ...jU("freeCamDown"),
            children: (0, qU.jsx)(hU.c, {
              name: "angle-down",
              className: "ReplayFreecamVerticalIcon"
            })
          })]
        })]
      })
    }));
    var Sa = eU(6202),
      ca = eU(39637),
      Na = eU(39601),
      Xa = eU(39621),
      oa = eU(39633);
    const Ea = [],
      Ba = (0, FU.memo)((function() {
        const UU = (0, Bj.j)(),
          {
            gameState: jU
          } = (0, HU.p)(["gameState"]),
          eU = "inGame" === jU;
        return (0, MU.b)("replayViewerRequested", (UU => {
          (0, Bj.g)("toggle" === UU ? !(0, Bj.e)() : "open" === UU)
        })), (0, FU.useEffect)((() => {
          if (!eU) return;
          const UU = (0, YW.k)();
          (0, rW.g)().then((jU => null !== jU ? ((0, Bj.g)(!0), (0, Ja.g)(jU.bytes, jU.source)) : null === UU ? void 0 : (0, Na.d)(UU))).catch((UU => {
            (0, Bj.g)(!0), (0, ca.d)(UU)
          }))
        }), [eU]), UU ? (0, qU.jsx)(Za, {}) : null
      })),
      Za = (0, FU.memo)((function() {
        var UU, jU, eU, nU, OU, KU, TU, wU, uU, AU, lU, WU, aU;
        const zU = FU.useRef(null),
          [fU, tU] = (0, FU.useState)(1),
          [DU, RU] = (0, FU.useState)(null),
          [LU, SU] = (0, FU.useState)(!1),
          {
            isTouchScreen: cU
          } = (0, HU.p)(["isTouchScreen"]),
          NU = (0, MU.j)("replay"),
          XU = (0, MU.j)("replayEdits"),
          oU = null !== NU,
          EU = null !== (UU = null === NU || void 0 === NU ? void 0 : NU.yu) && void 0 !== UU ? UU : 0,
          BU = null !== (jU = null === NU || void 0 === NU ? void 0 : NU.totalTicks) && void 0 !== jU ? jU : 0,
          ZU = Math.max(0, BU - 1),
          rU = null !== (eU = null === NU || void 0 === NU ? void 0 : NU.playing) && void 0 !== eU && eU,
          YU = null !== (nU = null === NU || void 0 === NU ? void 0 : NU.speed) && void 0 !== nU ? nU : 1,
          IU = null !== (OU = null === NU || void 0 === NU ? void 0 : NU.uA) && void 0 !== OU ? OU : 20,
          VU = null !== DU && void 0 !== DU ? DU : EU,
          yU = null !== (KU = null === NU || void 0 === NU ? void 0 : NU.freecam) && void 0 !== KU && KU,
          iU = null !== (TU = null === NU || void 0 === NU ? void 0 : NU.cameraMode) && void 0 !== TU ? TU : "recording",
          gU = null !== (wU = null === XU || void 0 === XU ? void 0 : XU.cameraKeyframes) && void 0 !== wU ? wU : Ea,
          QU = null !== (uU = null === XU || void 0 === XU ? void 0 : XU.playbackMark) && void 0 !== uU ? uU : null,
          CU = (0, Ja.k)(null !== (AU = null === NU || void 0 === NU ? void 0 : NU.id) && void 0 !== AU ? AU : null),
          mU = null !== (lU = null === XU || void 0 === XU ? void 0 : XU.fileName) && void 0 !== lU ? lU : null,
          kU = null !== (WU = null === XU || void 0 === XU ? void 0 : XU.unsavedChanges) && void 0 !== WU && WU,
          sU = null !== (aU = null === XU || void 0 === XU ? void 0 : XU.suggestSaveAs) && void 0 !== aU && aU,
          bU = (0, MU.j)("replayVideoExporting"),
          xU = !bU && oU && ("freecam" === iU || ("recording" === iU || "keyframe" === iU) && !rU),
          vU = cU && oU && "freecam" === iU && !bU && !LU;
        (0, Fe.c)(!0, !0, "ReplayViewerOverlay"), (0, FU.useEffect)((() => {
          JU.gameBridge.send("syncReplayCameraMode", null)
        }), [yU]);
        const PU = (0, FU.useCallback)(((UU, jU) => {
            JU.gameBridge.send("seekReplay", {
              yu: UU,
              ignorePlaybackMark: null === jU || void 0 === jU ? void 0 : jU.ignorePlaybackMark
            })
          }), []),
          dU = (0, FU.useCallback)((() => {
            JU.gameBridge.send("setReplayPlaying", !1)
          }), []),
          Uj = (0, FU.useCallback)(((UU, jU) => {
            JU.gameBridge.send("moveReplayCameraKeyframe", {
              from: UU,
              to: jU
            })
          }), []),
          jj = (0, FU.useCallback)((UU => {
            JU.gameBridge.send("setReplayCameraKeyframe", UU)
          }), []),
          ej = (0, FU.useCallback)((UU => {
            JU.gameBridge.send("deleteReplayCameraKeyframes", {
              start: UU,
              end: UU
            })
          }), []),
          nj = (0, FU.useCallback)((UU => {
            JU.gameBridge.send("deleteReplayCameraKeyframes", {
              start: UU.startTick,
              end: UU.endTick
            })
          }), []),
          Fj = (0, FU.useCallback)((() => JU.gameBridge.lookup("replayCamera", null)), []),
          Oj = (0, FU.useCallback)((UU => {
            RU(UU)
          }), []),
          pj = (0, FU.useCallback)((UU => {
            JU.gameBridge.send("setReplayPlaybackMark", {
              inTick: UU.startTick,
              outTick: UU.endTick
            })
          }), []),
          Kj = (0, FU.useCallback)((() => {
            JU.gameBridge.send("setReplayPlaybackMark", null)
          }), []),
          Tj = (0, FU.useCallback)((UU => {
            const jU = JU.gameBridge.latest("replay");
            if (null === jU || UU.endTick <= UU.startTick) return;
            const eU = UU.startTick,
              nU = UU.endTick;
            rn.NotificationProvider.showPromptPopup({
              title: "Crop recording to the selected range? This cannot be undone.",
              confirmText: "Crop",
              tone: "destructive",
              cancelText: "Cancel"
            }).getResult().then((UU => {
              var FU;
              if (!0 !== UU) return;
              if ((null === (FU = JU.gameBridge.latest("replay")) || void 0 === FU ? void 0 : FU.id) !== jU.id) return;
              JU.gameBridge.send("cropReplay", {
                start: eU,
                end: nU
              }) && ((0, Ja.d)(jU.id, eU, nU), RU(null), tU(1))
            }))
          }), []),
          wj = (0, FU.useCallback)(((UU, jU) => {
            tU(1), RU(null), (0, Ja.g)(UU, jU).catch(ca.d)
          }), []),
          qj = (0, FU.useCallback)(((UU, jU) => {
            (0, Xa.b)().then((eU => {
              eU && wj(UU, jU)
            }))
          }), [wj]),
          uj = (0, FU.useCallback)((UU => {
            var jU;
            const eU = null === (jU = UU.target.files) || void 0 === jU ? void 0 : jU[0];
            if (UU.target.value = "", !eU) return;
            const nU = new FileReader;
            nU.onload = () => {
              qj(new Uint8Array(nU.result), {
                fileName: eU.name
              })
            }, nU.onerror = () => {
              (0, ca.d)(nU.error)
            }, nU.readAsArrayBuffer(eU)
          }), [qj]),
          Aj = (0, FU.useCallback)((() => {
            const UU = () => {
              null !== zU.current && (0, Sa.e)(zU.current)
            };
            cW() ? async function() {
              try {
                const [UU] = await window.showOpenFilePicker({
                  multiple: !1,
                  types: [SW]
                }), jU = await UU.getFile();
                return {
                  handle: UU,
                  bytes: new Uint8Array(await jU.arrayBuffer())
                }
              } catch (UU) {
                if (NW(UU)) return null;
                throw UU
              }
            }().then((UU => {
              UU && qj(UU.bytes, {
                fileHandle: UU.handle
              })
            })).catch((jU => {
              console.error(jU), rn.NotificationProvider.showPromptPopup({
                title: ca.b,
                confirmText: "Choose file",
                cancelText: "Cancel"
              }).getResult().then((jU => {
                !0 === jU && UU()
              }))
            })): UU()
          }), [qj]),
          lj = (0, FU.useCallback)((async function() {
            let UU = arguments.length > 0 && void 0 !== arguments[0] && arguments[0];
            let jU;
            try {
              jU = await ZW(UU, {
                files: (0, kA.d)(),
                pickerSupported: cW,
                chooseFile: XW,
                write: oW,
                downloadSupported: bA.g,
                download: bA.j,
                onFallback: console.error
              })
            } catch (eU) {
              return void(0, ca.e)("Failed to save recording", eU)
            }
            "written" !== jU && "downloaded" !== jU || (() => {
              const UU = rn.NotificationProvider.showAlertPopup({
                title: "Recording saved",
                disableBackground: !0
              });
              setTimeout((() => {
                UU.tearDownNotification()
              }), 1e3)
            })()
          }), []),
          Jj = (0, FU.useCallback)((UU => {
            JU.gameBridge.send("replayAction", UU)
          }), []),
          Wj = (0, FU.useCallback)((UU => {
            tU((jU => gW(jU, UU)))
          }), []),
          aj = (0, FU.useCallback)((UU => {
            if (!JU.gameBridge.latest("replayVideoExporting")) switch (UU) {
              case "replayLoad":
                Aj();
                break;
              case "replaySave":
                lj(!1);
                break;
              case "replaySaveAs":
                lj(!0);
                break;
              case "replayTimelineZoomIn":
                Wj("in");
                break;
              case "replayTimelineZoomOut":
                Wj("out")
            }
          }), [Aj, lj, Wj]);
        (0, MU.b)("replayUiActionRequested", aj);
        const zj = (0, FU.useCallback)((UU => {
            JU.gameBridge.send("setReplayCameraMode", UU)
          }), []),
          fj = oU ? cF.f : cF.o,
          tj = kU && !sU ? cF.o : cF.f,
          Hj = kU && sU ? cF.o : cF.f;
        return (0, qU.jsxs)("div", {
          className: "ReplayViewerOverlay",
          children: [(0, qU.jsx)(Wa, {
            enabled: xU
          }), vU && (0, qU.jsx)(La, {}), (0, qU.jsx)("input", {
            ref: zU,
            type: "file",
            accept: bA.e,
            className: "ReplayViewerFileInput",
            onChange: uj
          }), (0, qU.jsxs)("div", {
            className: pU()("ReplayViewerBar", {
              Collapsed: LU
            }),
            children: [(0, qU.jsx)("button", {
              type: "button",
              className: "ReplayViewerCollapseTab",
              onClick: () => {
                LU ? SU(!1) : oU ? SU(!0) : (0, Bj.b)()
              },
              "aria-expanded": !LU,
              "aria-label": LU ? "Expand replay viewer" : "Collapse replay viewer",
              children: (0, qU.jsx)(hU.c, {
                name: LU ? "angle-up" : "angle-down"
              })
            }), !LU && (0, qU.jsxs)("div", {
              className: "ReplayViewerBarBody",
              children: [oU && BU > 0 && (0, qU.jsx)(la, {
                maxTick: ZU,
                displayTick: VU,
                uA: IU,
                cameraKeyframes: gU,
                playbackMark: QU,
                moments: CU,
                onSeek: PU,
                onPause: dU,
                onScrubTickChange: Oj,
                onMoveCameraKeyframe: Uj,
                onUpdateCameraKeyframe: jj,
                onDeleteCameraKeyframe: ej,
                onUseCurrentCamera: Fj,
                onMarkRange: pj,
                onCropRange: Tj,
                onDeleteKeyframesInRange: nj,
                onClearMark: Kj,
                zoomLevel: fU,
                onZoomLevelChange: tU
              }, ZU), (0, qU.jsxs)("div", {
                className: "ReplayViewerControls",
                children: [(0, qU.jsxs)("div", {
                  className: "ReplayViewerControlsLeftSide",
                  children: [(0, qU.jsxs)("div", {
                    className: "ReplayViewerControlsGroup FileGroup",
                    children: [oU && (0, qU.jsxs)("div", {
                      className: "ReplayViewerFileName",
                      children: [null !== mU && void 0 !== mU ? mU : "Unsaved recording", kU ? " *" : ""]
                    }), (0, qU.jsxs)(fj, {
                      className: "ReplayViewerActionButton",
                      onClick: () => {
                        aj("replayLoad")
                      },
                      children: [(0, qU.jsx)(tA.d, {
                        noaAction: "replayLoad",
                        padHidesKey: !0
                      }), (0, qU.jsx)("span", {
                        children: " Load "
                      })]
                    }), (0, qU.jsxs)(cF.f, {
                      className: "ReplayViewerActionButton",
                      onClick: Bj.b,
                      children: [(0, qU.jsx)(tA.d, {
                        noaAction: "replayViewerOpen",
                        padHidesKey: !0
                      }), (0, qU.jsx)("span", {
                        children: " Hide "
                      })]
                    }), (0, qU.jsxs)(tj, {
                      className: "ReplayViewerActionButton",
                      onClick: () => {
                        aj("replaySave")
                      },
                      disabled: !oU,
                      children: [(0, qU.jsx)(tA.d, {
                        noaAction: "replaySave",
                        padHidesKey: !0
                      }), (0, qU.jsx)("span", {
                        children: " Save "
                      })]
                    }), (0, qU.jsxs)(cF.f, {
                      className: "ReplayViewerActionButton",
                      onClick: () => {
                        JU.gameBridge.send("leaveGame", {
                          reloadPath: (0, oa.i)()
                        })
                      },
                      disabled: !oU,
                      children: [(0, qU.jsx)(tA.d, {
                        noaAction: "replayExit",
                        padHidesKey: !0
                      }), (0, qU.jsx)("span", {
                        children: " Exit "
                      })]
                    }), (0, qU.jsxs)(Hj, {
                      className: "ReplayViewerActionButton",
                      onClick: () => {
                        aj("replaySaveAs")
                      },
                      disabled: !oU,
                      children: [(0, qU.jsx)(tA.d, {
                        noaAction: "replaySaveAs",
                        padHidesKey: !0
                      }), (0, qU.jsx)("span", {
                        children: " Save As "
                      })]
                    }), (0, qU.jsxs)(cF.f, {
                      className: "ReplayViewerActionButton",
                      onClick: () => {
                        JU.gameBridge.send("exportReplayVideo", null)
                      },
                      disabled: !oU || 0 === BU || bU,
                      children: [(0, qU.jsx)(tA.d, {
                        noaAction: "replayExportVideo",
                        padHidesKey: !0
                      }), (0, qU.jsx)("span", {
                        children: " Export "
                      })]
                    })]
                  }), (0, qU.jsxs)("div", {
                    className: "ReplayViewerControlBox",
                    children: [(0, qU.jsxs)("span", {
                      className: "ReplayViewerControlBoxLabel",
                      children: [(0, qU.jsx)("span", {
                        children: " Camera Mode "
                      }), (0, qU.jsx)(tA.d, {
                        noaAction: "replayChangeCameraMode",
                        padHidesKey: !0
                      })]
                    }), (0, qU.jsxs)("div", {
                      className: "ReplayViewerControlBoxBody CameraModes",
                      children: [(0, qU.jsx)(GU.f, {
                        tooltipInner: (0, qU.jsx)("div", {
                          className: "ReplayTooltip",
                          children: "Replicate how the camera was set when recorded."
                        }),
                        children: (0, qU.jsxs)(cF.Z, {
                          className: "ReplayViewerModeButton",
                          active: "recording" === iU,
                          onClick: () => {
                            zj("recording")
                          },
                          disabled: !oU,
                          children: ["Recorded ", (0, qU.jsx)(hU.c, {
                            name: "circle-info"
                          })]
                        })
                      }), (0, qU.jsx)(GU.f, {
                        tooltipInner: (0, qU.jsx)("div", {
                          className: "ReplayTooltip",
                          children: "Move the camera freely around."
                        }),
                        children: (0, qU.jsxs)(cF.Z, {
                          className: "ReplayViewerModeButton",
                          active: "freecam" === iU,
                          onClick: () => {
                            zj("freecam")
                          },
                          disabled: !oU,
                          children: ["Free ", (0, qU.jsx)(hU.c, {
                            name: "circle-info"
                          })]
                        })
                      }), (0, qU.jsx)(GU.f, {
                        tooltipInner: (0, qU.jsx)("div", {
                          className: "ReplayTooltip",
                          children: "Display the replay in real time using keyframes."
                        }),
                        children: (0, qU.jsxs)(cF.Z, {
                          className: "ReplayViewerModeButton",
                          active: "keyframe" === iU,
                          onClick: () => {
                            zj("keyframe")
                          },
                          disabled: !oU,
                          children: ["Preview ", (0, qU.jsx)(hU.c, {
                            name: "circle-info"
                          })]
                        })
                      })]
                    })]
                  })]
                }), (0, qU.jsxs)("div", {
                  className: "ReplayViewerControlsGroup TimeGroup",
                  children: [(0, qU.jsxs)("div", {
                    className: "ReplayViewerTimecodeContainer",
                    children: [(0, qU.jsxs)("span", {
                      className: "ReplayViewerTimecode",
                      children: [(0, qU.jsx)("span", {
                        className: "ReplayViewerTimecodeNow",
                        children: yW(VU, IU)
                      }), (0, qU.jsx)("span", {
                        className: "ReplayViewerTimecodeDivider",
                        children: "/"
                      }), (0, qU.jsx)("span", {
                        className: "ReplayViewerTimecodeTotal",
                        children: yW(ZU, IU)
                      })]
                    }), (0, qU.jsxs)("span", {
                      className: "ReplayViewerTickLabel",
                      children: ["Tick ", VU, " / ", ZU]
                    })]
                  }), (0, qU.jsxs)("div", {
                    className: "ReplayViewerTimecodeControls",
                    children: [(0, qU.jsxs)(cF.f, {
                      className: "ReplayViewerMediaButton SkipButton",
                      onClick: () => {
                        Jj("replaySkipBack")
                      },
                      disabled: !oU,
                      children: [(0, qU.jsxs)("span", {
                        children: [" ", (0, qU.jsx)(hU.c, {
                          name: "clock-rotate-left"
                        }), " 1s"]
                      }), (0, qU.jsx)(tA.d, {
                        noaAction: "replaySkipBack",
                        padHidesKey: !0
                      })]
                    }), (0, qU.jsxs)(cF.o, {
                      className: "ReplayViewerMediaButton PlayButton",
                      onClick: () => {
                        JU.gameBridge.send("setReplayPlaying", !rU)
                      },
                      disabled: !oU,
                      children: [(0, qU.jsxs)("span", {
                        children: [" ", rU ? (0, qU.jsx)(hU.c, {
                          name: "pause"
                        }) : (0, qU.jsx)(hU.c, {
                          name: "play"
                        }), " "]
                      }), (0, qU.jsx)(tA.d, {
                        noaAction: "replayPlayPause",
                        padHidesKey: !0
                      })]
                    }), (0, qU.jsxs)(cF.f, {
                      className: "ReplayViewerMediaButton SkipButton",
                      onClick: () => {
                        Jj("replaySkipForward")
                      },
                      disabled: !oU,
                      children: [(0, qU.jsxs)("span", {
                        children: [" ", (0, qU.jsx)(hU.c, {
                          name: "rotate-forward"
                        }), " 1s"]
                      }), (0, qU.jsx)(tA.d, {
                        noaAction: "replaySkipForward",
                        padHidesKey: !0
                      })]
                    })]
                  })]
                }), (0, qU.jsxs)("div", {
                  className: "ReplayViewerControlsRightSide",
                  children: [(0, qU.jsxs)("div", {
                    className: "ReplayViewerControlsGroup RecordKeyframeGroup",
                    children: [(0, qU.jsxs)(cF.o, {
                      className: "ReplayViewerActionButton",
                      onClick: () => {
                        Jj("replayRecordKeyframe")
                      },
                      disabled: !oU,
                      children: [(0, qU.jsx)(tA.d, {
                        noaAction: "replayRecordKeyframe",
                        padHidesKey: !0
                      }), (0, qU.jsx)("span", {
                        children: " Record keyframe "
                      })]
                    }), (0, qU.jsx)(Ha, {
                      disabled: !oU
                    }), QU && (0, qU.jsx)(cF.Z, {
                      className: "ReplayViewerActionButton",
                      onClick: Kj,
                      disabled: !oU,
                      children: (0, qU.jsx)("span", {
                        children: " Clear range "
                      })
                    })]
                  }), (0, qU.jsxs)("div", {
                    className: "ReplayViewerControlBox",
                    children: [(0, qU.jsx)("span", {
                      className: "ReplayViewerControlBoxLabel",
                      children: "Speed"
                    }), (0, qU.jsxs)("div", {
                      className: "ReplayViewerControlBoxBody",
                      children: [(0, qU.jsx)(cF.f, {
                        className: "ReplayViewerMediaButton Compact",
                        onClick: () => {
                          Jj("replaySpeedDown")
                        },
                        disabled: !oU || (0, sA.f)(YU),
                        children: (0, qU.jsx)("span", {
                          children: " \u2212 "
                        })
                      }), (0, qU.jsxs)("span", {
                        className: "ReplayViewerControlBoxValue",
                        children: [YU, "\xd7"]
                      }), (0, qU.jsx)(cF.f, {
                        className: "ReplayViewerMediaButton Compact",
                        onClick: () => {
                          Jj("replaySpeedUp")
                        },
                        disabled: !oU || (0, sA.b)(YU),
                        children: (0, qU.jsx)("span", {
                          children: " + "
                        })
                      })]
                    })]
                  }), (0, qU.jsxs)("div", {
                    className: "ReplayViewerControlBox",
                    children: [(0, qU.jsx)("span", {
                      className: "ReplayViewerControlBoxLabel",
                      children: "Timeline Zoom"
                    }), (0, qU.jsxs)("div", {
                      className: "ReplayViewerControlBoxBody",
                      children: [(0, qU.jsxs)(cF.f, {
                        className: "ReplayViewerMediaButton Compact",
                        onClick: () => {
                          aj("replayTimelineZoomOut")
                        },
                        disabled: !oU || fU <= IW[0],
                        children: [(0, qU.jsx)("span", {
                          children: " \u2212 "
                        }), (0, qU.jsx)(tA.d, {
                          noaAction: "replayTimelineZoomOut",
                          padHidesKey: !0
                        })]
                      }), (0, qU.jsx)("span", {
                        className: "ReplayViewerControlBoxValue",
                        children: iW(fU)
                      }), (0, qU.jsxs)(cF.f, {
                        className: "ReplayViewerMediaButton Compact",
                        onClick: () => {
                          aj("replayTimelineZoomIn")
                        },
                        disabled: !oU || fU >= IW[IW.length - 1],
                        children: [(0, qU.jsx)("span", {
                          children: " + "
                        }), (0, qU.jsx)(tA.d, {
                          noaAction: "replayTimelineZoomIn",
                          padHidesKey: !0
                        })]
                      })]
                    })]
                  })]
                })]
              }), (0, qU.jsx)("div", {
                className: "ReplayViewerEmptyState",
                children: !oU && "Load a recording to begin playback"
              })]
            })]
          })]
        })
      }));
    var ra = eU(1827);

    function Ya() {
      const [, UU] = (0, FU.useState)(0);
      return (0, TU.f)("replayViewer|uiVisibilityChanged", (() => {
          UU((UU => UU + 1))
        })), (0, TU.f)("replayViewer|replayLoaded", (() => {
          UU((UU => UU + 1))
        })),
        function() {
          if (!(0, ra.f)()) return {};
          const UU = {
              [aa.d]: "true"
            },
            jU = (0, za.c)();
          for (const {
              group: eU,
              dataAttr: nU
            }
            of aa.h) nU && !jU[eU] && (UU[nU] = "true");
          return UU
        }()
    }
    var Ia = eU(39354),
      Ga = eU(12917);
    const ha = new Set(Object.values(sU.s));

    function Va(UU) {
      JU.gameBridge.send("pressCustomButton", {
        id: UU,
        down: !0
      }), JU.gameBridge.send("pressCustomButton", {
        id: UU,
        down: !1
      })
    }
    var ya = eU(12907);
    const ia = (0, FU.memo)((function() {
      var UU, jU, eU;
      const nU = (0, DU.h)("customButtons");
      (0, FU.useEffect)((() => nU ? (JU.gameBridge.send("bindCustomButtonKeys", nU.filter(Ga.e).map((UU => {
        let {
          id: jU,
          keycode: eU
        } = UU;
        return {
          id: jU,
          keycode: eU
        }
      }))), () => {
        JU.gameBridge.send("bindCustomButtonKeys", [])
      }) : () => {}), [nU]);
      const OU = (0, mU.g)(),
        pU = null !== (UU = null === nU || void 0 === nU ? void 0 : nU.filter((UU => {
          return (0, Ga.e)(UU) && !(OU && (jU = UU.id, ha.has(jU)));
          var jU
        }))) && void 0 !== UU ? UU : [],
        KU = (0, ya.g)(),
        TU = null !== (jU = null === (eU = (0, qe.d)()) || void 0 === eU ? void 0 : eU.hideButtonHints) && void 0 !== jU && jU,
        wU = "customButton" !== (null === KU || void 0 === KU ? void 0 : KU.kind) || TU ? null : KU.id,
        uU = pU.length > 0,
        AU = (0, FU.useRef)(null);
      return (0, FU.useLayoutEffect)((() => {
        if (!uU) return () => {};
        const UU = AU.current,
          jU = UU.closest(".InGameUi"),
          eU = () => {
            jU.style.setProperty("--custom-buttons-top", `${UU.offsetTop}px`)
          };
        eU();
        const nU = new ResizeObserver(eU);
        return nU.observe(UU), nU.observe(UU.parentElement), () => {
          nU.disconnect(), jU.style.removeProperty("--custom-buttons-top")
        }
      }), [uU]), (0, qU.jsx)("div", {
        ref: AU,
        className: "" + ((0, Oe.isMobile)() ? "CustomIconsMobile" : "CustomIcons"),
        children: pU.map((UU => {
          var jU, eU;
          return (0, qU.jsx)(ga, {
            button: UU,
            padGlyph: UU.id === wU && null !== (jU = null === (eU = (0, sj.f)()) || void 0 === eU ? void 0 : eU.getBoundButton("actionButton")) && void 0 !== jU ? jU : null
          }, UU.id)
        }))
      })
    }));

    function ga(UU) {
      let {
        button: jU,
        padGlyph: eU
      } = UU;
      const nU = (0, FU.useRef)(null),
        OU = () => {
          null !== nU.current && (nU.current = null, JU.gameBridge.send("pressCustomButton", {
            id: jU.id,
            down: !1
          }))
        };
      (0, FU.useEffect)((() => OU), []);
      const pU = (0, Hn.c)(OU, {
          pressesOnPointerDown: !0
        }),
        KU = UU => {
          nU.current === UU.pointerId && OU()
        };
      return (0, qU.jsxs)("div", {
        className: "CustomIcon",
        ...pU,
        onLostPointerCapture: KU,
        children: [(0, qU.jsx)(QU.d, {
          icon: jU.icon,
          keyboardHint: (0, Ga.b)(jU.keycode),
          padGlyph: eU,
          onPointerDown: UU => {
            try {
              UU.currentTarget.setPointerCapture(UU.pointerId)
            } catch {
              return
            }
            null === nU.current && JU.gameBridge.send("pressCustomButton", {
              id: jU.id,
              down: !0
            }), nU.current = UU.pointerId
          },
          onPointerUp: KU,
          onPointerCancel: KU,
          showTouchTutorialPubSubId: !1,
          showRedDotPubSubId: !1
        }), jU.description && (0, qU.jsx)("div", {
          className: "CustomIconDescription SmallTextBold",
          children: jU.description
        })]
      })
    }
    const Qa = {
        [sU.s.previous]: "sessionBasedGame:spectatorPreviousPlayer",
        [sU.s.next]: "sessionBasedGame:spectatorNextPlayer",
        [sU.s.swapView]: "sessionBasedGame:spectatorSwapView",
        [sU.s.flyFree]: "sessionBasedGame:spectatorFreecam",
        [sU.s.watch]: "sessionBasedGame:spectatorWatchPlayers",
        [sU.s.playAgain]: "sessionBasedGame:spectatorPlayAgain"
      },
      Ca = new Set([sU.s.previous, sU.s.next, sU.s.swapView]);

    function ma(UU, jU) {
      return [...document.querySelectorAll(UU)].flatMap((UU => {
        const eU = UU.getBoundingClientRect();
        return eU.width > 0 && jU(eU) && "hidden" !== getComputedStyle(UU).visibility ? [eU] : []
      }))
    }

    function ka(UU) {
      return null === UU.watching ? "flying" : UU.close ? "close" : "chase"
    }
    const sa = (0, FU.memo)((function() {
        const UU = (0, DU.h)("_spectatorHud"),
          {
            t: jU
          } = (0, LU.P)();
        return UU ? (0, qU.jsx)("div", {
          className: "SpectatorBannerLayer",
          "data-spectator-view": ka(UU),
          children: (0, qU.jsx)("div", {
            className: "SpectatorRibbon",
            children: (0, qU.jsxs)("div", {
              className: "SpectatorRibbonTitle FullyFancyText",
              children: [(0, qU.jsx)(hU.c, {
                name: "eye"
              }), jU("sessionBasedGame:spectatingTitle")]
            })
          })
        }) : null
      })),
      ba = (0, FU.memo)((function() {
        const UU = (0, DU.h)("_spectatorHud"),
          jU = (0, DU.h)("customButtons"),
          {
            t: eU
          } = (0, LU.P)();
        if (!UU) return null;
        const nU = (null !== jU && void 0 !== jU ? jU : []).filter((UU => void 0 !== Qa[UU.id]));
        return 0 === nU.length ? null : (0, qU.jsx)(Ma, {
          children: nU.map((UU => (0, qU.jsx)(xa, {
            button: UU,
            label: eU(Qa[UU.id])
          }, UU.id)))
        })
      }));

    function Ma(UU) {
      let {
        children: jU
      } = UU;
      const eU = (0, FU.useRef)(null),
        {
          isTouchScreen: nU
        } = (0, HU.p)(["isTouchScreen"]),
        OU = (0, FU.useRef)(null);
      return (0, TU.f)(Wj.b, (() => {
        var UU;
        null === (UU = OU.current) || void 0 === UU || UU.call(OU)
      })), (0, FU.useLayoutEffect)((() => {
        const UU = eU.current;
        if (!nU || !UU) return;
        const jU = () => {
          UU.style.removeProperty("translate");
          const jU = UU.getBoundingClientRect(),
            eU = ma(".JoystickBase, .TouchSprintHit", (UU => UU.left < jU.right && UU.right > jU.left && UU.bottom > jU.top)).map((UU => UU.top)),
            nU = (0, Wj.j)(jU.left, jU.right, -1 / 0);
          null !== nU && eU.push(nU);
          let FU = 0 === eU.length ? 0 : jU.bottom + 6 - Math.min(...eU);
          for (let UU = 0; FU > 0 && UU < 3; UU++) {
            const UU = jU.top - FU,
              eU = jU.bottom - FU,
              nU = ma(".Joystick.Resting .JoystickBase, .TouchSprintHit", (nU => nU.left < jU.right && nU.right > jU.left && nU.top < eU + 6 && nU.bottom > UU)).map((UU => UU.top));
            if (0 === nU.length) break;
            FU = jU.bottom + 6 - Math.min(...nU)
          }
          FU > 0 && UU.style.setProperty("translate", `0 ${-Math.ceil(FU)}px`)
        };
        OU.current = jU, jU();
        const FU = new ResizeObserver(jU);
        return FU.observe(UU), FU.observe(UU.parentElement), window.addEventListener("resize", jU), () => {
          OU.current = null, FU.disconnect(), window.removeEventListener("resize", jU), UU.style.removeProperty("translate")
        }
      }), [nU]), (0, qU.jsx)("div", {
        ref: eU,
        className: "SpectatorControlsBar",
        children: jU
      })
    }

    function xa(UU) {
      let {
        button: jU,
        label: eU
      } = UU;
      const nU = jU.id === sU.s.playAgain,
        FU = Ca.has(jU.id),
        OU = nU ? cF.o : cF.f,
        KU = (0, Ga.b)(jU.keycode);
      return (0, qU.jsx)(OU, {
        className: pU()("SpectatorButton", {
          SpectatorIconButton: FU,
          SpectatorPlayAgain: nU
        }),
        onClick: () => {
          Va(jU.id)
        },
        touchPressOn: "pointerup",
        padIgnore: !0,
        ariaLabel: FU ? eU : void 0,
        title: FU ? void 0 === KU ? eU : `${eU} (${KU})` : void 0,
        children: (0, qU.jsxs)("div", {
          className: "SpectatorButtonInner",
          children: [(0, qU.jsx)(hU.c, {
            name: jU.icon
          }), !FU && (0, qU.jsxs)(qU.Fragment, {
            children: [(0, qU.jsx)("span", {
              className: "SpectatorButtonLabel",
              children: eU
            }), (0, qU.jsx)(tA.d, {
              className: "SpectatorButtonKey",
              keyCode: jU.keycode,
              padHidesKey: !0
            })]
          })]
        })
      })
    }
    var va = eU(42771),
      Pa = eU(1171);

    function da(UU) {
      const jU = HU.e.get("clientEscMenuOptions");
      return "mouse" === UU ? jU.mouseSensitivity : (0, Pa.p)(jU)
    }
    const Uz = (0, FU.memo)((function() {
      const UU = (0, DU.h)("_spectatorHud");
      return UU && null !== UU.watching ? (0, qU.jsx)(jz, {}) : null
    }));

    function jz() {
      const UU = (0, FU.useRef)(null);
      return (0, FU.useEffect)((() => {
        const jU = UU.current,
          eU = (0, le.t)(jU);
        let nU = null;
        const FU = UU => {
            if (null !== nU && nU.pointerId !== UU.pointerId) return;
            const eU = 0 === UU.button || 2 === UU.button && "mouse" === UU.pointerType;
            if (nU = eU ? {
                pointerId: UU.pointerId,
                button: UU.button,
                x: UU.clientX,
                y: UU.clientY,
                dragging: !1,
                lastX: UU.clientX,
                lastY: UU.clientY,
                sensitivity: da(UU.pointerType)
              } : null, null !== nU) try {
              jU.setPointerCapture(UU.pointerId)
            } catch {}
          },
          OU = (UU, jU) => {
            if (UU.dragging)(0, va.f)(jU.clientX - UU.lastX, jU.clientY - UU.lastY, UU.sensitivity);
            else {
              if (Math.hypot(jU.clientX - UU.x, jU.clientY - UU.y) <= 12) return;
              UU.dragging = !0
            }
            UU.lastX = jU.clientX, UU.lastY = jU.clientY
          },
          pU = UU => {
            var jU;
            (null === (jU = nU) || void 0 === jU ? void 0 : jU.pointerId) === UU.pointerId && OU(nU, UU)
          },
          KU = UU => {
            var jU;
            if ((null === (jU = nU) || void 0 === jU ? void 0 : jU.pointerId) !== UU.pointerId) return;
            const eU = nU;
            nU = null, eU.dragging ? OU(eU, UU) : eU.button === UU.button && Math.hypot(UU.clientX - eU.x, UU.clientY - eU.y) <= 12 && Va(2 === eU.button ? sU.s.previous : sU.s.view)
          },
          TU = UU => {
            var jU;
            (null === (jU = nU) || void 0 === jU ? void 0 : jU.pointerId) === UU.pointerId && (nU = null)
          };
        return jU.addEventListener("pointerdown", FU), jU.addEventListener("pointermove", pU), jU.addEventListener("pointerup", KU), jU.addEventListener("pointercancel", TU), jU.addEventListener("lostpointercapture", TU), () => {
          eU(), jU.removeEventListener("pointerdown", FU), jU.removeEventListener("pointermove", pU), jU.removeEventListener("pointerup", KU), jU.removeEventListener("pointercancel", TU), jU.removeEventListener("lostpointercapture", TU), (0, va.h)()
        }
      }), []), (0, qU.jsx)("div", {
        ref: UU,
        className: "SpectatorViewCatcher"
      })
    }
    var ez = eU(4318);
    const nz = function(UU) {
        const jU = new URLSearchParams(UU).get("prepaint");
        return "zero" === jU || "near" === jU || "off" === jU ? jU : null
      }("undefined" === typeof window ? "" : window.location.search),
      Fz = (Oz = nz, pz = jK.c.prepaint_near_v1, "off" === Oz ? null : null !== Oz && void 0 !== Oz ? Oz : "near" === pz ? "near" : null);
    var Oz, pz;

    function Kz(UU) {
      null !== nz && "off" !== nz && console.log(`[prepaint] ${UU} at ${Math.round(performance.now())} ms`)
    }
    var Tz = eU(42773),
      wz = eU(13010);

    function qz(UU) {
      return function(UU) {
        if ("undefined" !== typeof document && "hidden" === document.visibilityState) return UU("hidden"), () => {};
        let jU, eU = !1;
        const nU = nU => {
            eU || (eU = !0, cancelAnimationFrame(FU), clearTimeout(jU), clearTimeout(OU), UU(nU))
          },
          FU = requestAnimationFrame((() => {
            jU = setTimeout((() => {
              nU("frame")
            }), 0)
          })),
          OU = setTimeout((() => {
            nU("backstop")
          }), 1e3);
        return () => {
          eU = !0, cancelAnimationFrame(FU), clearTimeout(jU), clearTimeout(OU)
        }
      }((jU => {
        Kz(`starting what waited for the show (${jU})`), (0, UK.unstable_batchedUpdates)(UU)
      }))
    }
    const uz = {
      zero: "PrePaintZero",
      near: "PrePaintNear"
    };
    const Az = (0, eU(4542).d)() ? (0, FU.lazy)((() => Promise.all([eU.e(275), eU.e(320), eU.e(273), eU.e(305)]).then((() => eU(55733))))) : null,
      lz = (0, FU.memo)((function(UU) {
        let {
          shown: jU
        } = UU;
        const eU = function(UU) {
            const [jU] = (0, FU.useState)((() => new aU.e(UU, null === Fz || UU ? null : qz)));
            return (0, FU.useEffect)((() => () => {
              jU.dispose()
            }), [jU]), jU
          }(jU),
          [OU] = (0, FU.useState)((() => jU ? null : new Tz.c(void 0, void 0, (UU => {
            nU.d.noteWorkDuringAdmissionWait(UU)
          }))));
        return (0, FU.useEffect)((() => null === OU ? void 0 : (0, Tz.p)(OU)), [OU]), (0, FU.useLayoutEffect)((() => {
          jU && (null === OU || void 0 === OU || OU.show(), eU.show())
        }), [jU, eU, OU]), (0, qU.jsx)(aU.d.Provider, {
          value: eU,
          children: (0, qU.jsx)(Tz.b.Provider, {
            value: OU,
            children: (0, qU.jsx)(Jz, {})
          })
        })
      })),
      Jz = (0, FU.memo)((function() {
        const {
          isUiHidden: UU,
          isUiHiddenByCamera: jU,
          isUiHiddenByPostMatch: eU,
          isChatFoldedByPostMatch: nU,
          worldPanelHud: OU,
          isTouchScreen: KU
        } = (0, HU.p)(["isUiHidden", "isUiHiddenByCamera", "isUiHiddenByPostMatch", "isChatFoldedByPostMatch", "worldPanelHud", "isTouchScreen"]), TU = (0, bu.e)(), wU = Ya(), uU = (0, aU.k)(), AU = (0, FU.useRef)(null), lU = (0, DU.h)("showKillfeed");
        return function() {
            const UU = (0, aU.k)();
            (0, FU.useEffect)((() => UU.whenShown(zU)), [UU])
          }(),
          function() {
            const UU = (0, DU.h)("inventoryColourOverride");
            (0, FU.useEffect)((() => {
              if (!UU) return;
              const {
                panel: jU,
                slot: eU,
                slotSelected: nU,
                slotUnavailable: FU
              } = Mj(UU), OU = document.documentElement.style;
              return OU.setProperty("--InventoryPanelColour", jU), OU.setProperty("--InventorySlotColour", eU), OU.setProperty("--InventorySlotSelectedColour", nU), OU.setProperty("--InventorySlotUnavailableColour", FU), () => {
                OU.removeProperty("--InventoryPanelColour"), OU.removeProperty("--InventorySlotColour"), OU.removeProperty("--InventorySlotSelectedColour"), OU.removeProperty("--InventorySlotUnavailableColour")
              }
            }), [UU])
          }(), je(), (0, FU.useLayoutEffect)((() => uU.atShow((() => {
            var UU;
            null === (UU = AU.current) || void 0 === UU || UU.classList.remove("PreMounted")
          }))), [uU]),
          function(UU, jU) {
            const eU = (0, FU.useContext)(Tz.b);
            (0, FU.useEffect)((() => {
              const nU = Fz;
              if (null === nU || null === eU || jU.shown) return;
              let FU = !1,
                OU = null;
              const pU = () => {
                  var jU, eU, FU;
                  null === (jU = OU) || void 0 === jU || jU(), OU = null, null === (eU = UU.current) || void 0 === eU || eU.classList.remove(uz[nU]), null === (FU = UU.current) || void 0 === FU || FU.removeAttribute("inert")
                },
                KU = eU.whenAllMounted((() => {
                  const jU = UU.current;
                  null === jU || HU.e.get("isAppSkipped") ? Kz(null === jU ? "not drawn: no root" : "not drawn: a full-screen prompt skips the app's paint") : (FU = !0, jU.setAttribute("inert", ""), jU.classList.add(uz[nU]), Kz(`drawing ${nU}`), OU = (0, wz.g)((() => {
                    OU = null, pU(), Kz("drawn")
                  })))
                })),
                TU = jU.atShow((() => {
                  null !== OU ? (pU(), Kz("cut short as the UI showed")) : FU || Kz("not drawn before the UI showed")
                }));
              return () => {
                KU(), TU(), pU()
              }
            }), [UU, jU, eU])
          }(AU, uU), (0, qU.jsxs)(qU.Fragment, {
            children: [(0, qU.jsxs)("div", {
              ref: AU,
              className: pU()("InGameUi", {
                PreMounted: !uU.shown,
                Hidden: UU,
                HiddenByCamera: jU,
                HiddenByPostMatch: eU,
                ChatFoldedByPostMatch: nU,
                HiddenByWorldPanel: null !== OU,
                WorldPanelTouchControl: "touchControls" === OU
              }),
              ...wU,
              children: [(0, qU.jsxs)(Tz.g, {
                children: [(0, qU.jsx)(Uz, {}), (0, qU.jsx)(NO.b, {}), (0, qU.jsx)(ZO, {})]
              }), (0, qU.jsx)(aU.g, {
                children: (0, qU.jsx)(YO, {})
              }), (0, qU.jsxs)(Tz.g, {
                children: [(0, qU.jsx)(lA, {}), (0, qU.jsx)(DA, {}), KU && (0, qU.jsx)(LA, {})]
              }), (0, qU.jsxs)(Tz.g, {
                children: [(0, qU.jsx)(JF, {}), (0, qU.jsx)(ep, {}), (0, qU.jsx)(Dp, {}), (0, qU.jsx)(Sp, {}), (0, qU.jsx)(op, {})]
              }), (0, qU.jsx)(aU.g, {
                children: (0, qU.jsx)(FO, {
                  children: (0, qU.jsx)(nO, {})
                })
              }), (0, qU.jsx)(aU.g, {
                children: (0, qU.jsx)(fO, {})
              }), (0, qU.jsxs)(Tz.g, {
                children: [(0, qU.jsx)(zA.c, {}), (0, qU.jsx)(Ba, {})]
              }), null, (0, qU.jsxs)(Tz.g, {
                children: [(0, qU.jsx)(IA.f, {}), (0, qU.jsx)(GA.g, {})]
              }), (0, qU.jsx)(Tz.g, {
                children: (0, qU.jsx)(aF.p, {})
              }), (0, qU.jsx)(Tz.g, {
                children: (0, qU.jsx)(Dz, {
                  showChat: TU
                })
              }), (0, qU.jsxs)(Tz.g, {
                children: [(0, qU.jsx)(VA, {}), (0, qU.jsx)(aA, {}), (0, qU.jsx)(sa, {}), (0, qU.jsx)(aF.l, {})]
              }), (0, qU.jsxs)("div", {
                className: pU()("RightElements", {
                  RightElementsTouchscreen: KU
                }),
                "data-camera-keeper-host": "",
                children: [(0, qU.jsxs)("div", {
                  className: gO.t,
                  "data-holds-camera-keeper": "",
                  children: [(0, qU.jsxs)("div", {
                    className: "TopRightElementsLeft",
                    "data-holds-camera-keeper": "",
                    children: [(0, qU.jsx)(Tz.g, {
                      children: (0, qU.jsx)(KA.c, {})
                    }), (0, qU.jsx)(Tz.g, {
                      children: (0, qU.jsx)(VU, {})
                    }), (0, qU.jsxs)("div", {
                      className: gO.x,
                      "data-holds-camera-keeper": "",
                      children: [(0, qU.jsx)(Tz.g, {
                        children: (0, qU.jsx)(gp.d, {})
                      }), Oe.featureFlags.useSocialFeatures && (0, qU.jsx)(aU.g, {
                        children: (0, qU.jsx)(Qp.e, {
                          placement: "inGame"
                        })
                      })]
                    }), Oe.featureFlags.useSocialFeatures && (0, qU.jsx)(aU.g, {
                      children: (0, qU.jsx)(dp, {})
                    }), Oe.featureFlags.useSocialFeatures && (0, qU.jsx)(aU.g, {
                      children: (0, qU.jsx)(qK, {})
                    }), lU && (0, qU.jsx)(aU.g, {
                      children: (0, qU.jsx)(xO, {})
                    }), (0, qU.jsx)(Tz.g, {
                      children: (0, qU.jsx)(Ia.e, {})
                    })]
                  }), Oe.featureFlags.useSocialFeatures && (0, qU.jsx)("div", {
                    className: "TopRightElementsRight",
                    children: (0, qU.jsx)(Tz.g, {
                      children: (0, qU.jsx)(uA.d, {})
                    })
                  })]
                }), (0, qU.jsxs)(Tz.g, {
                  children: [(0, qU.jsx)(aF.e, {
                    placement: "topRight"
                  }), (0, qU.jsx)(Rz, {})]
                })]
              }), Az && (0, qU.jsx)(FU.Suspense, {
                fallback: null,
                children: (0, qU.jsx)(Az, {})
              }), (0, qU.jsx)("div", {
                className: "LeftCentre",
                children: (0, qU.jsx)(Tz.g, {
                  children: (0, qU.jsx)(ia, {})
                })
              }), (0, qU.jsxs)("div", {
                className: "BottomCentre",
                "data-holds-camera-keeper": KU ? "" : void 0,
                children: [(0, qU.jsxs)(aU.g, {
                  children: [(0, qU.jsx)(tU.h, {}), (0, qU.jsx)(rU, {})]
                }), (0, qU.jsx)(Tz.g, {
                  children: (0, qU.jsx)(az, {})
                }), (0, qU.jsxs)("div", {
                  className: "BottomElements",
                  "data-holds-camera-keeper": KU ? "" : void 0,
                  children: [(0, qU.jsx)("div", {
                    className: pU()("BottomLeftElements", {
                      Touch: KU
                    }),
                    children: (0, qU.jsxs)(Tz.g, {
                      children: [(0, qU.jsx)(WK, {}), !KU && (0, qU.jsx)(ez.e, {})]
                    })
                  }), (0, qU.jsx)(Tz.g, {
                    children: (0, qU.jsx)(Hz, {
                      isTouchScreen: KU
                    })
                  }), (0, qU.jsx)(Tz.g, {
                    children: (0, qU.jsx)(Bp, {
                      isTouchScreen: KU
                    })
                  })]
                })]
              }), (0, qU.jsx)("div", {
                className: "MiddleLeft"
              }), KU && (0, qU.jsx)(Tz.g, {
                children: (0, qU.jsx)(Qn, {})
              }), (0, qU.jsx)("div", {
                className: "CameraFadeHost",
                ref: le.p
              })]
            }), (0, qU.jsx)(aU.g, {
              children: (0, qU.jsx)(CA.d, {})
            }), (0, qU.jsx)(aU.g, {
              children: (0, qU.jsx)(rA, {})
            }), (0, qU.jsx)(Tz.g, {
              first: !0,
              children: (0, qU.jsx)(su, {})
            }), (0, qU.jsx)(Tz.g, {
              first: !0,
              children: (0, qU.jsx)(mA.k, {})
            }), (0, qU.jsx)(aU.g, {
              children: (0, qU.jsx)(Wz, {})
            })]
          })
      }));

    function Wz() {
      return (0, FU.useEffect)((() => {
        const UU = setTimeout((() => {
          (0, lU.k)()
        }), 0);
        return () => {
          clearTimeout(UU), lU.m.uH(!1)
        }
      }), []), null
    }
    const az = (0, FU.memo)((function() {
        const UU = (0, TU.i)("aimingOverlay", "none");
        (0, XU.e)();
        const jU = (0, DU.k)("middleTextUpper"),
          eU = (0, DU.k)("middleTextLower"),
          nU = "sniper" === UU;
        return (0, qU.jsxs)("div", {
          className: "MiddleTextBottom",
          style: nU ? {
            visibility: "hidden"
          } : {},
          children: [(0, qU.jsx)(tz, {
            text: jU,
            className: "MiddleText MiddleTextUpper SmallTextBold",
            maxHeightFraction: zz,
            shown: !nU
          }), (0, qU.jsx)(tz, {
            text: eU,
            className: "MiddleText",
            maxHeightFraction: fz,
            shown: !nU
          })]
        })
      })),
      zz = .3,
      fz = .2;

    function tz(UU) {
      let {
        text: jU,
        className: eU,
        maxHeightFraction: nU,
        shown: OU
      } = UU;
      const pU = (0, FU.useRef)(null),
        KU = (0, FU.useRef)(null);
      return function(UU, jU, eU, nU) {
        (0, FU.useLayoutEffect)((() => {
          const nU = UU.current,
            FU = jU.current;
          if (!nU || !FU) return;
          let OU = -1,
            pU = -1;
          const KU = UU => (FU.style.setProperty("zoom", String(UU)), nU.getBoundingClientRect().height),
            TU = () => {
              const UU = document.documentElement.clientHeight * eU;
              let jU = 1;
              if (KU(1) > UU) {
                let eU = .5,
                  nU = 1;
                for (let jU = 0; jU < 6; jU++) {
                  const jU = (eU + nU) / 2;
                  KU(jU) <= UU ? eU = jU : nU = jU
                }
                jU = eU
              }
              pU = KU(jU), OU = nU.getBoundingClientRect().width
            };
          TU();
          let wU = 0;
          const qU = () => {
              cancelAnimationFrame(wU), wU = requestAnimationFrame(TU)
            },
            uU = new ResizeObserver((() => {
              const {
                width: UU,
                height: jU
              } = nU.getBoundingClientRect();
              UU === OU && jU === pU || qU()
            }));
          return uU.observe(nU), window.addEventListener("resize", qU), () => {
            uU.disconnect(), window.removeEventListener("resize", qU), cancelAnimationFrame(wU), FU.style.removeProperty("zoom")
          }
        }), [UU, jU, eU, nU])
      }(pU, KU, nU, jU.content), (0, pF.g)(OU && jU.hasText, KU, jU.content), (0, qU.jsx)("div", {
        ref: pU,
        className: "MiddleTextFit",
        children: (0, qU.jsx)(hA, {
          ref: KU,
          text: jU,
          className: eU
        })
      })
    }
    const Hz = (0, FU.memo)((function(UU) {
        let {
          isTouchScreen: jU
        } = UU;
        const eU = (0, TU.i)("aimingOverlay", "none");
        (0, XU.e)();
        const nU = (0, DU.h)("useInventory"),
          FU = jU ? 1 : kj.b.scale();
        return (0, qU.jsxs)("div", {
          className: "BottomMiddleElements",
          style: {
            visibility: "sniper" === eU ? "hidden" : void 0,
            zoom: 1 === FU ? void 0 : FU
          },
          children: [(0, qU.jsx)(uU, {}), (0, qU.jsx)(aF.e, {}), (0, qU.jsx)(ba, {}), (0, qU.jsx)(zF, {}), (0, qU.jsx)(aU.g, {
            children: (0, qU.jsx)(wA, {})
          }), (0, qU.jsxs)("div", {
            className: "HotBarRow",
            children: [nU ? (0, qU.jsx)(yj, {}) : (0, qU.jsx)(gj, {}), (0, qU.jsx)(bj, {})]
          })]
        })
      })),
      Dz = (0, FU.memo)((function(UU) {
        let {
          showChat: jU
        } = UU;
        const {
          t: eU
        } = (0, LU.P)(), {
          clientEscMenuOptions: nU,
          sessionReplayRecording: OU,
          isTouchScreen: KU
        } = (0, HU.p)(["clientEscMenuOptions", "sessionReplayRecording", "isTouchScreen"]);
        (0, XU.e)();
        const {
          userContext: TU,
          isUserContextUpdating: wU
        } = (0, fU.b)(), uU = (0, DU.h)("hideCoordinates"), {
          lobbyName: lU,
          shownLobbyName: JU
        } = (0, MU.j)("connectedGame"), WU = (0, AU.d)(), [aU, zU] = (0, FU.useState)(null);
        (0, FU.useEffect)((() => {
          wU || Cp.e.getFavouriteLobbies(TU).then((UU => {
            console.log("Got favourite lobbies", UU), zU(UU)
          }))
        }), [wU, TU]);
        const tU = (0, FU.useRef)(null);
        return (0, FU.useLayoutEffect)((() => {
          const UU = tU.current,
            jU = document.documentElement,
            eU = new ResizeObserver((() => {
              jU.style.setProperty("--InGameHeaderRowsHeight", `${UU.offsetHeight}px`)
            }));
          return eU.observe(UU), () => {
            eU.disconnect(), jU.style.removeProperty("--InGameHeaderRowsHeight")
          }
        }), []), ip(tU), (0, qU.jsxs)(qU.Fragment, {
          children: [(0, qU.jsxs)("div", {
            className: pU()(gO.s, {
              Touchscreen: KU
            }),
            ref: tU,
            children: [(0, qU.jsxs)("div", {
              className: "InGameHeader",
              children: [(0, qU.jsxs)("div", {
                className: "InGameHeaderLogo",
                onMouseDown: UU => {
                  UU.stopPropagation(), UU.preventDefault()
                },
                onClick: () => {
                  uj.d.toggleFromKey(Aj.u)
                },
                children: [(0, qU.jsx)(NK.e, {
                  showFace: !0,
                  loading: !1
                }), "bloxd.io"]
              }), (0, qU.jsx)("div", {
                className: "InGameHeaderSpacer"
              }), (0, qU.jsxs)("div", {
                className: "InGameHeaderGameName",
                children: [null === WU && (0, qU.jsx)(NK.e, {}), WU]
              }), (0, qU.jsx)("div", {
                className: "InGameHeaderSpacer"
              }), (0, qU.jsx)("div", {
                className: "InGameHeaderLobbyName",
                children: JU
              }), (0, UT.u)(lU) && (0, qU.jsx)(GU.f, {
                tooltipInner: (0, qU.jsx)("div", {
                  children: eU(null !== aU && aU.includes(lU) ? "customLobby:removeFromFavourites" : "customLobby:addToFavourites")
                }),
                children: (0, qU.jsx)("div", {
                  children: (0, qU.jsx)(cF.A, {
                    isLiked: null !== aU && aU.includes(lU),
                    onClick: () => {
                      try {
                        if (!aU) return;
                        aU.includes(lU) ? (Cp.e.unfavouriteLobby(TU, lU).catch((UU => {
                          console.error("Failed to favourite lobby", UU)
                        })), zU(aU.filter((UU => UU !== lU)))) : (Cp.e.favouriteLobby(TU, lU).catch((UU => {
                          console.error("Failed to favourite lobby", UU)
                        })), zU([...aU, lU]))
                      } catch (UU) {
                        console.error("Failed to like lobby", UU)
                      }
                    },
                    isLoading: null === aU
                  })
                })
              }), (0, qU.jsx)(QA, {})]
            }), (0, qU.jsx)(eA, {
              show: nU.showFPS,
              asText: OU
            }), !uU && nU.showCoordinates && (0, qU.jsx)(OA, {}), !uU && nU.showChunkCoordinates && (0, qU.jsx)(pA, {}), (0, qU.jsx)(yA, {})]
          }), (0, qU.jsx)("div", {
            className: "TopLeftElements",
            "data-holds-camera-keeper": "",
            children: (0, qU.jsx)("div", {
              className: "InGameHeaderAndChat",
              "data-holds-camera-keeper": "",
              children: jU && (0, qU.jsx)(Ze, {})
            })
          })]
        })
      })),
      Rz = (0, FU.memo)((function() {
        var UU, jU;
        (0, XU.e)();
        const eU = (0, DU.k)("RightInfoText"),
          nU = null !== (UU = null === (jU = (0, DU.h)("survivalOnboarding")) || void 0 === jU ? void 0 : jU.goals) && void 0 !== UU ? UU : null,
          [OU, KU] = (0, FU.useState)(null);
        (0, Wj.l)(OU, ".RightElements");
        const TU = (0, FU.useRef)(null),
          uU = (0, uO.f)(TU, "y", String(eU.hasText)),
          {
            isTouchScreen: AU
          } = (0, HU.p)(["isTouchScreen"]);
        return eU.hasText || nU ? (0, qU.jsx)("div", {
          className: "RightInfoDivContainer",
          children: (0, qU.jsxs)("div", {
            ref: KU,
            className: "RightInfoStack",
            children: [nU && (0, qU.jsx)(IU, {
              goals: nU
            }), (0, qU.jsx)(hA, {
              ref: TU,
              text: eU,
              className: pU()("RightInfoDiv", {
                Scrollable: AU && (uU.before || uU.after)
              }),
              children: (0, qU.jsx)("div", {
                className: "RightInfoDivInner",
                children: (0, qU.jsx)(wU.c, {
                  text: eU.content
                })
              })
            })]
          })
        }) : null
      }))
  },
  42783: (UU, jU, eU) => {
    eU.d(jU, {
      d: () => SU
    });
    var nU = eU(70),
      FU = eU(91),
      OU = eU(1406),
      pU = eU.n(OU),
      KU = eU(15),
      TU = eU(6252),
      wU = eU(22),
      qU = eU(1527),
      uU = eU(42208),
      AU = eU(13018),
      lU = eU(1468),
      JU = eU(4630),
      WU = eU(12968),
      aU = eU(13e3),
      zU = eU(42745),
      fU = eU(42310),
      tU = eU(13010),
      HU = eU(5045),
      DU = eU(1731),
      RU = eU(843);
    eU(13034);
    var LU = eU(1435);

    function SU() {
      const {
        t: UU
      } = (0, qU.P)(), {
        userContext: jU
      } = (0, lU.b)(), eU = (0, nU.useMemo)((() => (0, WU.q)((0, JU.p)(jU))), [jU, jU.getOwnedCosmeticPacks(), jU.dailyDrop]), OU = (0, nU.useRef)(eU);
      OU.current = eU;
      const [pU, SU] = (0, nU.useState)(null), [NU, XU] = (0, nU.useState)(null);
      return (0, nU.useEffect)((() => {
        (0, HU.k)();
        const UU = function() {
          return UU = (0, DU.i)("joinWarm"), jU = RU.c.join_wait_prewarm_v1, "on" === UU ? null : "off" === UU ? "joinWarm=off" : "join_waits" === jU ? null : "control arm";
          var UU, jU
        }();
        if (null !== UU) return void(0, AU.D)(UU);
        const jU = "nearZero" === (0, aU.c)();
        let eU, nU = !1,
          FU = !1,
          pU = () => {},
          qU = null,
          lU = !1,
          JU = "pending",
          LU = null;
        const cU = () => !nU && (0, uU.g)() && !KU.e.get("isAppSkipped"),
          NU = () => {
            const UU = (0, WU.g)(OU.current),
              jU = UU.join(" ");
            if (null === LU || LU.urls !== jU) {
              const eU = {
                urls: jU,
                decoded: "pending"
              };
              LU = eU, (0, tU.i)(UU, tU.d, {
                lowPriority: !0
              }).then((UU => {
                eU.decoded = UU, BU()
              }))
            }
            return "decoded" === LU.decoded
          },
          oU = () => {
            let UU = !1;
            if (jU) {
              const jU = (0, WU.o)(OU.current),
                nU = jU >= 0 && !(0, HU.m)("emote wheel highlight");
              if (!(0, HU.m)("emote wheel closed") || nU && !lU) return {
                kind: "wheel",
                look: "emote wheel closed",
                highlightSlotIdx: null
              };
              if (nU) {
                var eU;
                if (NU()) return {
                  kind: "wheel",
                  look: "emote wheel highlight",
                  highlightSlotIdx: jU
                };
                UU = "pending" === (null === (eU = LU) || void 0 === eU ? void 0 : eU.decoded)
              }
            }
            const nU = (0, zU.r)("all");
            if (void 0 !== nU) {
              if ("decoded" === JU) return {
                kind: "line",
                look: (0, HU.c)(zU.o[nU][0]),
                line: nU
              };
              UU = UU || "pending" === JU
            }
            return UU ? "wait" : null
          },
          EU = (UU, jU) => {
            const eU = performance.now(),
              OU = (0, HU.o)(UU.look),
              KU = pU => {
                qU = null, nU || ("line" === UU.kind ? XU(null) : SU({
                  ru: !1,
                  highlightSlotIdx: null
                })), pU && OU(), (0, AU.z)(UU.look, pU ? "drawn" : "cut short as the join's waits closed", performance.now() - eU), jU(), FU = !1
              };
            qU = () => {
              pU(), KU(!1)
            }, "line" === UU.kind ? XU(UU.line) : (lU = !0, SU({
              ru: !0,
              highlightSlotIdx: UU.highlightSlotIdx
            })), pU = (0, tU.g)((() => {
              if ("emote wheel highlight" !== UU.look) return KU(!0), void BU();
              const jU = setTimeout((() => {
                KU(!0), BU()
              }), aU.b);
              pU = () => {
                clearTimeout(jU)
              }
            }))
          };

        function BU() {
          if (FU || !cU()) return;
          const UU = oU();
          if ("wait" !== UU) {
            if (null === UU) return lU = !1, void SU(null);
            FU = !0, pU = (0, tU.q)(tU.m, (UU => {
              const jU = cU() ? oU() : null;
              if ("wait" === jU || null === jU) return UU(), FU = !1, void BU();
              EU(jU, UU)
            }))
          }
        }
        const ZU = () => {
            null !== qU ? qU() : (pU(), FU = !1)
          },
          rU = () => {
            ZU(), lU = !1, SU(null)
          };
        (0, tU.i)(Object.values(fU.d), zU.d, {
          lowPriority: !0
        }).then((UU => {
          JU = UU, BU()
        })), NU();
        const YU = (0, uU.k)((() => {
            clearTimeout(eU), (0, uU.g)() ? BU() : eU = setTimeout((() => {
              (0, uU.g)() || rU()
            }), 0)
          })),
          IU = TU.e.onShownPackChange(HU.k),
          GU = wU.m.subscribe("appManagerUpdated|isAppSkipped", (UU => {
            UU ? rU() : BU()
          }));
        return BU(), () => {
          nU = !0, clearTimeout(eU), YU(), IU(), wU.m.unsubscribe(GU), ZU()
        }
      }), []), (0, LU.jsxs)(LU.Fragment, {
        children: [null !== pU && (0, FU.createPortal)((0, LU.jsx)(cU, {
          slots: eU,
          look: pU,
          centreLabel: (0, WU.j)(eU, pU.highlightSlotIdx, UU)
        }), document.body), null !== NU && (0, LU.jsx)(zU.h, {
          index: NU
        })]
      })
    }

    function cU(UU) {
      let {
        slots: jU,
        look: eU,
        centreLabel: FU
      } = UU;
      const OU = (0, nU.useRef)(null);
      return (0, nU.useLayoutEffect)((() => {
        var UU;
        null === (UU = OU.current) || void 0 === UU || UU.toggleAttribute("inert", !0)
      }), []), (0, LU.jsx)("div", {
        ref: OU,
        className: pU()((0, WU.k)({
          closed: !0,
          closedDrawing: eU.ru,
          closedHighlight: null !== eU.highlightSlotIdx
        }), "EmoteWheelOverlayJoinWait"),
        "aria-hidden": !0,
        children: (0, LU.jsx)(WU.e, {
          slots: jU,
          highlightedSlotIdx: eU.highlightSlotIdx,
          centreLabel: FU
        })
      })
    }
  },
  42775: (UU, jU, eU) => {
    eU.d(jU, {
      c: () => NU
    });
    var nU = eU(70),
      FU = eU(42778),
      OU = eU(2648),
      pU = eU(2888),
      KU = eU(763),
      TU = eU(22),
      wU = eU(1406),
      qU = eU.n(wU),
      uU = eU(42275),
      AU = eU(5010),
      lU = eU(5618),
      JU = eU(5037),
      WU = eU(5019),
      aU = eU(6768),
      zU = eU(42278),
      fU = eU(15),
      tU = eU(2746),
      HU = eU(4290),
      DU = eU(448),
      RU = eU(8114),
      LU = eU(2742),
      SU = eU(113),
      cU = eU(1435);
    const NU = (0, nU.memo)((function() {
      const UU = (0, FU.c)(),
        jU = (0, LU.j)("players"),
        eU = (0, LU.j)("lobbyLeaderboardRows"),
        pU = (0, LU.j)("hiddenPlayerNames"),
        TU = (0, nU.useRef)(null),
        [wU, uU] = (0, nU.useReducer)((UU => UU + 1), 0);
      if ((0, nU.useEffect)((() => (0, tU.d)((() => {
          uU()
        }))), []), !UU) return null;
      const AU = [...jU.ids],
        JU = {},
        WU = {};
      for (const nU of AU) {
        var aU, zU;
        JU[nU] = null === (aU = eU[nU]) || void 0 === aU ? void 0 : aU.colour;
        const UU = null === (zU = eU[nU]) || void 0 === zU ? void 0 : zU.values;
        UU && (WU[nU] = {
          ...UU
        })
      }
      const fU = Object.keys(UU);
      fU.sort(((jU, eU) => UU[jU].sortPriority - UU[eU].sortPriority)), AU.sort(((jU, eU) => {
        if (!WU[jU] || !WU[eU]) return 0;
        for (const nU of fU) {
          const FU = WU[jU][nU],
            OU = WU[eU][nU];
          let pU = 0;
          if ("string" == typeof FU && "string" == typeof OU ? pU = FU.localeCompare(OU) : "number" == typeof FU && "number" == typeof OU ? pU = FU - OU : "number" == typeof FU && "string" == typeof OU ? pU = 1 : "string" == typeof FU && "number" == typeof OU && (pU = -1), pU) return pU * ("ascending" === UU[nU].sortOrder ? 1 : -1)
        }
        return 0
      }));
      for (const nU of AU) {
        var SU, NU, oU;
        const {
          name: UU,
          ranks: FU,
          cosmetics: OU
        } = jU.byId[nU], pU = [], TU = null !== (SU = null === (NU = eU[nU]) || void 0 === NU || null === (oU = NU.tags) || void 0 === oU ? void 0 : oU.flatMap((UU => 0 === UU.length ? UU : [...UU, String.fromCharCode(8198)]))) && void 0 !== SU ? SU : [];
        pU.push(...TU), pU.push(...(0, DU.m)(FU, UU, (null === OU || void 0 === OU ? void 0 : OU.nameColour) === KU.e || null === OU || void 0 === OU ? void 0 : OU.nameColour)), WU[nU] ??= {}, WU[nU].name = pU
      }

      function EU(UU, eU) {
        if (WU[UU] && void 0 !== WU[UU][eU]) {
          if ("name" === eU) {
            const {
              name: nU,
              cosmetics: FU
            } = jU.byId[UU];
            return (0, cU.jsxs)("div", {
              className: "PlayerPfpAndName",
              children: [FU && (0, cU.jsx)(HU.b, {
                cosmetics: FU
              }), " ", (0, cU.jsx)(OU.c, {
                text: WU[UU][eU],
                friendBadgeFor: (0, tU.e)(nU, pU) ? nU : void 0
              })]
            })
          }
          return (0, cU.jsx)(OU.c, {
            text: WU[UU][eU]
          })
        }
        return ""
      }
      const BU = Object.keys(UU).filter((jU => !0 !== UU[jU].hidden)).map((jU => {
        var eU;
        return {
          key: jU,
          header: (0, cU.jsx)("div", {
            className: qU()("LobbyLeaderboardHeaderText", {
              LobbyLeaderboardNameColumn: "name" === jU
            }),
            children: (0, cU.jsx)(OU.c, {
              text: null !== (eU = UU[jU].displayName) && void 0 !== eU ? eU : ""
            })
          })
        }
      }));
      return (0, cU.jsx)("div", {
        ref: TU,
        className: "LobbyLeaderboard",
        children: (0, cU.jsx)(RU.b, {
          columns: BU,
          rows: AU,
          getRowKey: UU => UU,
          renderRow: eU => {
            const nU = eU !== jU.localId;
            return (0, cU.jsx)(XU, {
              playerId: eU,
              playerName: jU.byId[eU].name,
              isOtherPlayer: nU,
              opensProfileCard: (0, lU.m)(nU, jU.byId[eU].name, pU),
              lobbyLeaderboardInfo: UU,
              getPlayerValue: EU,
              playerColors: JU
            })
          }
        })
      })
    }));

    function XU(UU) {
      let {
        playerId: jU,
        playerName: eU,
        isOtherPlayer: FU,
        opensProfileCard: OU,
        lobbyLeaderboardInfo: KU,
        getPlayerValue: wU,
        playerColors: tU
      } = UU;
      const HU = (0, nU.useRef)(null),
        DU = tU[jU],
        RU = (0, nU.useMemo)((() => (0, pU.d)(DU, (UU => CSS.supports("color", UU)))), [DU]),
        LU = Object.keys(KU).filter((UU => !0 !== KU[UU].hidden));
      var NU, XU, oU;
      NU = HU, XU = RU.backgroundImage, oU = LU.join("\n"), (0, nU.useLayoutEffect)((() => {
        const UU = NU.current;
        if (!XU || !UU) return;
        const jU = [...UU.querySelectorAll(".LobbyLeaderboardValueBg")],
          eU = jU.map((UU => UU.parentElement)),
          nU = () => {
            const nU = UU.offsetWidth,
              FU = eU.map((UU => UU.offsetLeft + UU.clientLeft));
            jU.forEach(((UU, jU) => {
              UU.style.backgroundSize = `${nU}px 100%`, UU.style.backgroundPosition = FU[0] - FU[jU] + "px 0"
            }))
          };
        nU();
        const FU = new ResizeObserver(nU);
        for (const OU of eU) FU.observe(OU);
        return () => {
          FU.disconnect();
          for (const UU of jU) UU.style.backgroundSize = "", UU.style.backgroundPosition = ""
        }
      }), [NU, XU, oU]), (0, nU.useEffect)((() => () => {
        AU.c.closeIfOwner(HU)
      }), []);
      const EU = {
          icon: "flag",
          text: "Report",
          onClick: () => {
            TU.m.Au("OpenReportMenu", {
              playerEId: jU,
              playerName: eU,
              DK: null,
              serverChatMsgId: null
            })
          }
        },
        BU = () => ({
          ...(0, lU.i)(jU, eU),
          showLocation: !1,
          status: null,
          extraActions: [EU],
          moderationActions: null === eU ? [] : (0, zU.b)(eU),
          friendRequestSource: "leaderboard"
        });
      return (0, cU.jsxs)("tr", {
        ref: HU,
        className: qU()({
          LobbyLeaderboardOwnRow: !FU
        }),
        "data-pad-focusable": OU || void 0,
        [AU.e]: OU || void 0,
        onClick: OU ? () => {
          var UU;
          AU.c.toggle(HU, {
            ...BU(),
            anchor: null !== (UU = HU.current.querySelector(".PlayerPfpAndName")) && void 0 !== UU ? UU : HU.current
          })
        } : void 0,
        onContextMenu: OU ? UU => {
          (0, JU.e)(HU, UU, BU(), fU.e.get("isTouchScreen"))
        } : void 0,
        onPointerDown: OU ? UU => {
          (0, WU.b)(UU, (() => (0, lU.i)(jU, eU).playerSocialPreview))
        } : void 0,
        children: [LU.map((UU => (0, cU.jsxs)("td", {
          className: qU()("LobbyLeaderboardValue SmallTextBold", {
            LobbyLeaderboardNameColumn: "name" === UU,
            LobbyLeaderboardValueHighlighted: !FU
          }),
          children: [(0, cU.jsx)("div", {
            className: "LobbyLeaderboardValueText",
            children: wU(jU, UU)
          }), (0, cU.jsx)("div", {
            className: "LobbyLeaderboardValueBg",
            style: RU
          })]
        }, UU))), FU && !OU && (0, cU.jsx)(uU.e, {
          className: "LobbyLeaderboardRowFloatingActions",
          triggerElementRef: HU,
          options: [{
            icon: EU.icon,
            text: EU.text,
            onPointerDown: EU.onClick
          }, ...null === eU || SU.featureFlags.useSocialFeatures ? [] : (0, aU.b)(null, eU)]
        })]
      })
    }
  },
  42452: (UU, jU, eU) => {
    eU.d(jU, {
      c: () => HU,
      d: () => DU,
      g: () => LU,
      k: () => tU
    });
    var nU = eU(1406),
      FU = eU.n(nU),
      OU = eU(1527),
      pU = eU(2742),
      KU = eU(1899),
      TU = eU(4290),
      wU = eU(2648),
      qU = eU(42446),
      uU = eU(42458),
      AU = eU(8004);
    const lU = 3,
      JU = zU((0, AU.b)("#35436e"));

    function WU(UU) {
      const jU = (0, AU.b)(UU);
      if (aU(jU)) return UU;
      for (let eU = 5; eU < 100; eU += 5) {
        const UU = (0, AU.b)((0, AU.d)(jU.map((UU => UU + (255 - UU) * eU / 100))));
        if (aU(UU)) return (0, AU.d)(UU)
      }
      return "#ffffff"
    }

    function aU(UU) {
      return jU = zU(UU), eU = JU, (Math.max(jU, eU) + .05) / (Math.min(jU, eU) + .05) >= lU;
      var jU, eU
    }

    function zU(UU) {
      const [jU, eU, nU] = UU.map((UU => {
        const jU = UU / 255;
        return jU <= .03928 ? jU / 12.92 : ((jU + .055) / 1.055) ** 2.4
      }));
      return .2126 * jU + .7152 * eU + .0722 * nU
    }
    var fU = eU(1435);

    function tU(UU) {
      var jU;
      let {
        Hu: eU,
        group: nU
      } = UU;
      const FU = null === (jU = eU.teamLabels) || void 0 === jU ? void 0 : jU[nU.team];
      return (0, fU.jsxs)("span", {
        className: "PostMatchTeamName SmallTextBold",
        style: {
          "--teamColour": null === nU.colour ? void 0 : WU(nU.colour)
        },
        children: [void 0 !== FU && (0, fU.jsx)(wU.c, {
          text: FU
        }), void 0 === FU && nU.team]
      })
    }

    function HU(UU) {
      let {
        row: jU
      } = UU;
      const {
        t: eU
      } = (0, OU.P)();
      return jU.isMvp || jU.isSvp ? (0, fU.jsx)("span", {
        className: FU()("PostMatchTag", jU.isMvp ? "Tag-mvp" : "Tag-svp"),
        children: eU(jU.isMvp ? "postMatch:mvp" : "postMatch:svp")
      }) : null
    }

    function DU(UU) {
      let {
        row: jU
      } = UU;
      const {
        t: eU
      } = (0, OU.P)();
      return !0 !== jU.left ? null : (0, fU.jsx)("span", {
        className: "PostMatchTag Tag-left",
        children: eU("postMatch:left")
      })
    }
    const RU = 6;

    function LU(UU) {
      let {
        view: jU
      } = UU;
      const eU = jU.groups.flatMap((UU => {
        if (jU.Hu.teams || UU.rows.length <= RU) return [{
          key: UU.team,
          group: UU
        }];
        const eU = Math.ceil(UU.rows.length / 2);
        return [{
          key: `${UU.team}-1`,
          group: {
            ...UU,
            rows: UU.rows.slice(0, eU)
          }
        }, {
          key: `${UU.team}-2`,
          group: {
            ...UU,
            rows: UU.rows.slice(eU)
          }
        }]
      }));
      return (0, fU.jsx)("div", {
        className: FU()("PostMatchScoreboard", {
          SingleTable: 1 === eU.length
        }),
        children: eU.map((UU => (0, fU.jsx)(SU, {
          view: jU,
          group: UU.group
        }, UU.key)))
      })
    }

    function SU(UU) {
      var jU;
      let {
        view: eU,
        group: nU
      } = UU;
      const {
        t: wU
      } = (0, OU.P)(), AU = (0, pU.j)("players"), {
        columns: lU
      } = eU.Hu, JU = !eU.Hu.teams;
      return (0, fU.jsxs)("table", {
        className: FU()("PostMatchTable", {
          Won: nU.won
        }),
        style: {
          "--teamColour": null !== (jU = nU.colour) && void 0 !== jU ? jU : void 0
        },
        children: [(0, fU.jsx)("thead", {
          children: (0, fU.jsxs)("tr", {
            children: [(0, fU.jsxs)("th", {
              className: "PostMatchTableName",
              children: [JU && wU("postMatch:player"), !JU && (0, fU.jsxs)("span", {
                className: "PostMatchTableTeam",
                children: [(0, fU.jsx)(tU, {
                  Hu: eU.Hu,
                  group: nU
                }), nU.won && (0, fU.jsx)(KU.c, {
                  name: "trophy"
                })]
              })]
            }), lU.map((UU => (0, fU.jsx)("th", {
              children: (0, fU.jsx)(uU.b, {
                column: UU
              })
            }, UU.key)))]
          })
        }), (0, fU.jsx)("tbody", {
          children: nU.rows.map((UU => {
            const jU = (0, qU.o)(UU, AU.byId);
            return (0, fU.jsxs)("tr", {
              className: FU()({
                IsLocal: UU.isLocal,
                Won: UU.won,
                Left: !0 === UU.left
              }),
              children: [(0, fU.jsx)("td", {
                className: "PostMatchTableName",
                children: (0, fU.jsxs)("div", {
                  className: "PostMatchTablePlayer",
                  children: [JU && (0, fU.jsx)("span", {
                    className: "PostMatchTablePlace",
                    children: !0 === UU.left ? null : (0, qU.l)(UU)
                  }), (0, fU.jsx)("span", {
                    className: "PostMatchTableAvatar",
                    children: jU && (0, fU.jsx)(TU.b, {
                      cosmetics: jU
                    })
                  }), (0, fU.jsx)("span", {
                    className: "PostMatchTablePlayerName",
                    children: UU.name
                  }), (0, fU.jsx)(HU, {
                    row: UU
                  }), (0, fU.jsx)(DU, {
                    row: UU
                  })]
                })
              }), lU.map((jU => {
                var eU;
                return (0, fU.jsx)("td", {
                  children: null !== (eU = UU.stats[jU.key]) && void 0 !== eU ? eU : 0
                }, jU.key)
              }))]
            }, UU.index)
          }))
        })]
      })
    }
  },
  42458: (UU, jU, eU) => {
    eU.d(jU, {
      b: () => TU
    });
    var nU = eU(1899),
      FU = eU(2841),
      OU = eU(2648),
      pU = eU(1435);

    function KU(UU) {
      let {
        column: jU
      } = UU;
      const eU = jU.icon;
      return void 0 === eU ? null : "item" in eU ? (0, pU.jsx)("span", {
        className: "PostMatchStatIcon PostMatchItemIcon",
        children: (0, pU.jsx)(FU.c, {
          itemName: eU.item,
          amount: 0
        })
      }) : (0, pU.jsx)(nU.c, {
        className: "PostMatchStatIcon",
        name: eU.icon
      })
    }

    function TU(UU) {
      let {
        column: jU
      } = UU;
      return (0, pU.jsxs)("span", {
        className: "PostMatchStatLabel",
        children: [(0, pU.jsx)(KU, {
          column: jU
        }), (0, pU.jsx)("span", {
          className: "PostMatchStatName",
          children: (0, pU.jsx)(OU.c, {
            text: jU.label
          })
        })]
      })
    }
  },
  42446: (UU, jU, eU) => {
    eU.d(jU, {
      c: () => uU,
      g: () => KU,
      j: () => wU,
      l: () => qU,
      o: () => AU,
      s: () => pU
    });
    var nU = eU(474),
      FU = eU(7361);
    const OU = 4;

    function pU(UU) {
      return Math.min(UU.winners.length, OU)
    }

    function KU(UU, jU) {
      var eU;
      const FU = new Set(UU.winnerIndices),
        OU = new Set(UU.svpIndices),
        pU = UU.players.map(((eU, pU) => {
          var KU;
          return {
            ...eU,
            index: pU,
            isLocal: null !== jU && eU.id === jU,
            won: FU.has(pU),
            isMvp: UU.mvpIndex === pU,
            isSvp: OU.has(pU),
            colour: UU.teams && null !== eU.team && null !== (KU = (0, nU.ob)(eU.team)) && void 0 !== KU ? KU : null
          }
        })),
        KU = null !== (eU = pU.find((UU => UU.isLocal))) && void 0 !== eU ? eU : null,
        wU = UU.teams ? function(UU) {
          const jU = new Map;
          for (const nU of UU) {
            var eU;
            const UU = null !== (eU = nU.team) && void 0 !== eU ? eU : "";
            let FU = jU.get(UU);
            void 0 === FU && (FU = {
              team: UU,
              colour: nU.colour,
              won: !1,
              rows: []
            }, jU.set(UU, FU)), FU.won ||= nU.won, FU.rows.push(nU)
          }
          return [...jU.values()]
        }(pU) : [{
          team: "",
          colour: null,
          won: !1,
          rows: pU
        }];
      return {
        Hu: UU,
        result: TU(UU, KU),
        rows: pU,
        local: KU,
        groups: wU,
        winners: pU.filter((UU => UU.won && !0 !== UU.left)),
        winningGroup: UU.teams ? wU.find((UU => UU.won)) : void 0,
        advanced: lU(UU, pU)
      }
    }

    function TU(UU, jU) {
      switch (UU.outcome) {
        case "coop":
          return "coop";
        case "draw":
          return "draw";
        case "noWinner":
          return "over";
        case "teamWin":
          return null === jU ? "over" : jU.won ? "victory" : "defeat"
      }
    }

    function wU(UU) {
      return UU.players.some((UU => null !== UU.place))
    }

    function qU(UU) {
      var jU;
      return null !== (jU = UU.place) && void 0 !== jU ? jU : UU.index + 1
    }

    function uU(UU, jU) {
      var eU, nU;
      const OU = null === (eU = jU[UU.id]) || void 0 === eU ? void 0 : eU.cosmetics;
      return OU ? Object.entries((0, FU.l)(OU)) : null !== (nU = UU.cosmetics) && void 0 !== nU ? nU : []
    }

    function AU(UU, jU) {
      var eU;
      const nU = null === (eU = jU[UU.id]) || void 0 === eU ? void 0 : eU.cosmetics;
      return nU || (void 0 !== UU.cosmetics ? Object.fromEntries(UU.cosmetics) : void 0)
    }

    function lU(UU, jU) {
      return UU.advanced.map((UU => ({
        ...UU,
        columns: UU.columns.filter((UU => jU.some((jU => {
          var eU;
          return 0 !== (null !== (eU = jU.stats[UU.key]) && void 0 !== eU ? eU : 0)
        }))))
      }))).filter((UU => UU.columns.length > 0))
    }
  },
  42724: (UU, jU, eU) => {
    eU.d(jU, {
      c: () => DU,
      f: () => HU
    });
    var nU = eU(4048),
      FU = eU(1970),
      OU = eU(70),
      pU = eU(9768),
      KU = eU(4011),
      TU = eU(1666),
      wU = eU(2690),
      qU = eU(2648),
      uU = eU(1979),
      AU = eU(1527),
      lU = eU(42733),
      JU = eU(1406),
      WU = eU.n(JU),
      aU = eU(1812),
      zU = eU(1899),
      fU = eU(1637),
      tU = eU(1435);
    const HU = "SleepingOverlay";

    function DU() {
      const {
        t: UU
      } = (0, AU.P)(), [jU, eU] = (0, OU.useState)(!1), [JU, DU] = (0, OU.useState)(null), [LU, SU] = (0, OU.useState)(1), [cU, NU] = (0, OU.useState)(!1), [XU, oU] = (0, OU.useState)(!1), EU = (0, OU.useRef)(0), BU = (0, OU.useRef)(!1), ZU = (0, OU.useRef)(!1), rU = (0, OU.useRef)(), YU = (0, OU.useRef)(null);

      function IU() {
        const UU = null !== JU && void 0 !== JU ? JU : "Rested Speed";
        wU.gameBridge.send("wakeUp", XU ? UU : null), YU.current = null, eU(!1), DU(null), SU(1), NU(!1), oU(!1)
      }

      function GU() {
        return !cU && (IU(), !0)
      }
      return (0, FU.f)("PlayerPhysicsTypeUpdate", (UU => {
        UU !== YU.current && (YU.current = UU, UU === pU.q.SLEEPING ? (ZU.current || (EU.current = wU.gameBridge.lookup("cameraZoom", null), ZU.current = !0), BU.current = !0, wU.gameBridge.send("setCameraZoom", 3), eU(!0), SU(function() {
          for (const UU of wU.gameBridge.lookup("blocksStandingOn", null)) {
            if (lU.e.leafBeds.includes(UU)) return console.log(`Found leaf bed: ${UU}`), 1;
            if (lU.e.woolBeds.includes(UU)) return console.log(`Found woold bed: ${UU}`), 2;
            if (lU.e.strongBeds.includes(UU)) return console.log(`Found strong bed ${UU}`), 3
          }
          return 1
        }())) : (ZU.current = !1, eU(!1), DU(null), SU(1)))
      })), (0, OU.useEffect)((() => () => {
        (0, TU.z)(HU)
      }), []), (0, OU.useEffect)((() => {
        jU ? (0, TU.B)(HU) : ((0, TU.z)(HU), BU.current && (wU.gameBridge.send("setCameraZoom", EU.current), BU.current = !1))
      }), [jU]), (0, fU.r)("overlay", rU, GU, jU), (0, tU.jsx)(nU.b, {
        className: "SleepingOverlay",
        "data-camera-keeper": "",
        in: jU,
        timeout: 300,
        nodeRef: rU,
        unmountOnExit: !0,
        children: (0, tU.jsx)("div", {
          ref: rU,
          onClick: UU => {
            GU() && UU.stopPropagation()
          },
          children: (0, tU.jsxs)("div", {
            className: "SleepingOverlayBody",
            children: [(0, tU.jsx)("div", {
              className: "SleepingOverlayPerkList",
              children: KU.h.map((jU => (0, tU.jsxs)(RU, {
                restedEffect: jU,
                mw: JU,
                setChosenRestedEffect: DU,
                children: [(0, tU.jsxs)("div", {
                  className: "SleepingOverlayPerkTitle",
                  children: [(0, tU.jsx)(qU.c, {
                    text: [{
                      icon: jU
                    }]
                  }), KU.d[jU].shortName]
                }), (0, tU.jsx)("div", {
                  className: "SleepingOverlayPerkDescription",
                  children: UU(KU.d[jU].description, {
                    time: KU.d[jU].effectLevelDurations[LU] / 6e4
                  })
                })]
              }, jU)))
            }), (0, tU.jsxs)("div", {
              className: "SleepingOverlayPerkBottom",
              children: [(0, tU.jsx)("div", {
                className: "SleepingOverlayPerkBottomSide"
              }), (0, tU.jsxs)(uU.f, {
                className: "SleepingOverlayWakeUpButton",
                onClick: UU => {
                  XU ? IU() : (NU(!0), (0, aU.ib)((() => {
                    NU(!1), oU(!0)
                  }), !0)), UU.stopPropagation()
                },
                loading: cU,
                children: [!XU && (0, tU.jsxs)(tU.Fragment, {
                  children: [(0, tU.jsx)(zU.c, {
                    name: "film"
                  }), " ", UU("classicGame:watchAdToGetRestedPerk")]
                }), XU && UU("classicGame:wakeUp")]
              }), (0, tU.jsxs)("div", {
                className: "SleepingOverlayPerkBottomSide",
                children: [(0, tU.jsx)("div", {
                  className: WU()("SleepingOverlayBedIcon", {
                    SleepingOverlayBedIconActive: 1 === LU
                  }),
                  children: (0, tU.jsx)(qU.c, {
                    text: [{
                      icon: "Leaf Bed"
                    }]
                  })
                }), (0, tU.jsx)("div", {
                  className: WU()("SleepingOverlayBedIcon", {
                    SleepingOverlayBedIconActive: 2 === LU
                  }),
                  children: (0, tU.jsx)(qU.c, {
                    text: [{
                      icon: "Red Bed"
                    }]
                  })
                }), (0, tU.jsx)("div", {
                  className: WU()("SleepingOverlayBedIcon", {
                    SleepingOverlayBedIconActive: 3 === LU
                  }),
                  children: (0, tU.jsx)(qU.c, {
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
    const RU = (0, OU.memo)((function(UU) {
      let {
        children: jU,
        restedEffect: eU,
        mw: nU,
        setChosenRestedEffect: FU
      } = UU;
      return eU === nU ? (0, tU.jsx)(uU.o, {
        onClick: UU => {
          UU.stopPropagation()
        },
        children: jU
      }) : (0, tU.jsx)(uU.i, {
        onClick: UU => {
          FU(eU), UU.stopPropagation()
        },
        children: jU
      })
    }))
  },
  8114: (UU, jU, eU) => {
    eU.d(jU, {
      b: () => KU
    });
    var nU = eU(70),
      FU = eU(1406),
      OU = eU.n(FU),
      pU = eU(1435);

    function KU(UU) {
      let {
        columns: jU,
        rows: eU,
        getRowKey: FU,
        renderRow: KU,
        className: TU
      } = UU;
      return (0, pU.jsxs)("table", {
        className: OU()("Table", TU),
        children: [(0, pU.jsx)("thead", {
          children: (0, pU.jsx)("tr", {
            children: jU.map((UU => (0, pU.jsx)("th", {
              children: UU.header
            }, UU.key)))
          })
        }), (0, pU.jsx)("tbody", {
          children: eU.map(((UU, jU) => (0, pU.jsx)(nU.Fragment, {
            children: KU(UU, jU)
          }, FU(UU))))
        })]
      })
    }
  },
  42501: (UU, jU, eU) => {
    eU.d(jU, {
      e: () => pU
    });
    var nU = eU(12896),
      FU = eU(2742),
      OU = eU(1970);

    function pU(UU) {
      (0, FU.b)("shotDamageToShow", UU);
      const jU = (0, nU.h)(UU);
      (0, OU.f)("yourAttackHit", jU), (0, OU.f)("localGunHitmarker", UU), (0, OU.f)("damagedByOtherPlayer", jU)
    }
  },
  42545: (UU, jU, eU) => {
    eU.d(jU, {
      c: () => uU
    });
    var nU = eU(70),
      FU = eU(1406),
      OU = eU.n(FU),
      pU = eU(2351),
      KU = eU(1979),
      TU = eU(1985),
      wU = eU(1899),
      qU = eU(1435);

    function uU(UU) {
      let {
        label: jU,
        icon: eU,
        placeholder: FU,
        onSubmit: uU
      } = UU;
      const AU = (0, nU.useRef)(null),
        [lU, JU] = (0, nU.useState)(""),
        [WU, aU] = (0, nU.useState)("Enter"),
        [zU, fU] = (0, nU.useState)(null);
      (0, nU.useEffect)((() => {
        if ("Success" !== WU && "Error" !== WU) return;
        const UU = setTimeout((() => {
          "Success" === WU && AU.current && (AU.current.value = "", JU("")), aU("Enter")
        }), "Success" === WU ? 1e3 : 4e3);
        return () => {
          clearTimeout(UU)
        }
      }), [WU]);
      const tU = () => {
        const UU = lU.trim();
        "" !== UU && "Enter" === WU && (aU("Loading"), uU(UU).then((UU => {
          AU.current && ("error" in UU ? null === UU.error ? aU("Enter") : (fU(UU.error), aU("Error")) : aU("Success"))
        })))
      };
      return (0, qU.jsxs)("div", {
        className: "PlayerNameField",
        onKeyDown: UU => {
          UU.target === AU.current && "Escape" !== UU.key && UU.stopPropagation()
        },
        children: [(0, qU.jsxs)("div", {
          className: OU()("AddFriendBodyOverlay", `AddFriendBodyOverlay${WU}`),
          children: ["Loading" === WU && (0, qU.jsx)(TU.e, {}), "Success" === WU && (0, qU.jsx)(wU.c, {
            name: "check"
          }), "Error" === WU && zU]
        }), (0, qU.jsxs)("div", {
          className: "PlayerSearch",
          children: [(0, qU.jsx)(pU.c, {
            className: "PlayerSearchInput",
            domRef: AU,
            maxLength: 32,
            placeholderText: FU,
            ariaLabel: FU,
            stopPropagation: !1,
            onValueChange: UU => {
              JU(UU)
            },
            onEnter: tU
          }), (0, qU.jsxs)(KU.f, {
            className: "PlayerSearchInputButton SmallTextLight",
            disabled: "Enter" !== WU || "" === lU.trim(),
            onClick: tU,
            children: [(0, qU.jsx)(wU.c, {
              name: eU
            }), " ", jU]
          })]
        })]
      })
    }
  },
  42524: (UU, jU, eU) => {
    eU.d(jU, {
      d: () => uU
    });
    var nU = eU(70),
      FU = eU(1406),
      OU = eU.n(FU),
      pU = eU(1527),
      KU = eU(1899),
      TU = eU(1435);
    const wU = {
        unlisted: "link",
        public: "globe",
        whitelist: "user-check",
        private: "lock"
      },
      qU = ["unlisted", "public", "whitelist", "private"];

    function uU(UU) {
      let {
        visibility: jU,
        onPick: eU
      } = UU;
      const {
        t: FU
      } = (0, pU.P)(), uU = (0, nU.useRef)([]);
      return (0, TU.jsx)("div", {
        className: "WorldSocialTiles",
        role: "group",
        "aria-label": FU("worldSocial:whoCanJoin"),
        children: qU.map(((UU, nU) => {
          const pU = UU === jU;
          return (0, TU.jsxs)("button", {
            ref: UU => {
              uU.current[nU] = UU
            },
            type: "button",
            className: OU()("WorldSocialTile", {
              WorldSocialTileSelected: pU
            }),
            "aria-pressed": pU,
            tabIndex: pU ? 0 : -1,
            onKeyDown: UU => {
              ((UU, jU) => {
                const eU = "ArrowRight" === UU.key || "ArrowDown" === UU.key ? 1 : "ArrowLeft" === UU.key || "ArrowUp" === UU.key ? -1 : 0;
                var nU;
                0 !== eU && (UU.preventDefault(), null === (nU = uU.current[(jU + eU + qU.length) % qU.length]) || void 0 === nU || nU.focus())
              })(UU, nU)
            },
            onClick: () => {
              eU(UU)
            },
            children: [(0, TU.jsx)("span", {
              className: "WorldSocialTileIcon",
              children: (0, TU.jsx)(KU.c, {
                name: wU[UU]
              })
            }), (0, TU.jsxs)("span", {
              className: "WorldSocialTileText",
              children: [(0, TU.jsx)("span", {
                className: "WorldSocialTileTitle",
                children: FU(`worldSocial:${UU}`)
              }), (0, TU.jsx)("span", {
                className: "WorldSocialTileDescription",
                children: FU(`worldSocial:${UU}Description`)
              })]
            })]
          }, UU)
        }))
      })
    }
  },
  42538: (UU, jU, eU) => {
    eU.d(jU, {
      e: () => KU
    });
    var nU = eU(1527),
      FU = eU(5468),
      OU = eU(6948),
      pU = eU(1435);

    function KU(UU) {
      let {
        yu: jU,
        children: eU,
        ...KU
      } = UU;
      const {
        t: TU
      } = (0, nU.P)();
      return (0, pU.jsx)("div", {
        className: "WhitelistTickRow",
        onClick: () => {
          jU.onChange(!jU.on)
        },
        children: (0, pU.jsx)(FU.f, {
          ...KU,
          opensProfileCard: !1,
          children: (0, pU.jsxs)("div", {
            className: "WhitelistTickRowActions",
            onClick: UU => {
              UU.stopPropagation()
            },
            children: [eU, (0, pU.jsx)("label", {
              className: "WhitelistTickRowTick",
              children: (0, pU.jsx)(OU.d, {
                checked: jU.on,
                disabled: !1,
                ariaLabel: TU("worldSocial:letJoin", {
                  playerName: KU.playerSocialPreview.name
                }),
                onChange: UU => {
                  jU.onChange(UU.target.checked)
                }
              })
            })]
          })
        })
      })
    }
  },
  42519: (UU, jU, eU) => {
    eU.d(jU, {
      e: () => aU
    });
    var nU = eU(70),
      FU = eU(1527),
      OU = eU(2246),
      pU = eU(113),
      KU = eU(15),
      TU = eU(2004),
      wU = eU(5520),
      qU = eU(6870),
      uU = eU(39255),
      AU = eU(1979),
      lU = eU(1899),
      JU = eU(1621),
      WU = eU(1435);

    function aU(UU) {
      let {
        worldCode: jU,
        message: eU,
        discordInvite: aU
      } = UU;
      const {
        t: zU
      } = (0, FU.P)(), {
        isTouchScreen: fU
      } = (0, KU.p)(["isTouchScreen"]), tU = pU.featureFlags.canUseInviteLinks, HU = (0, uU.e)(tU && null === eU), [DU, RU] = (0, wU.h)(), LU = (0, nU.useRef)(null);
      if (null !== eU) return (0, WU.jsxs)("div", {
        className: "WorldSocialLinkRow WorldSocialLinkRowMessage",
        children: [(0, WU.jsx)(lU.c, {
          name: "lock"
        }), (0, WU.jsx)("span", {
          children: eU
        })]
      });
      const SU = tU ? HU : jU,
        cU = fU && tU && (0, wU.c)();
      return (0, WU.jsxs)("div", {
        className: "WorldSocialLinkRow",
        children: [!tU && (0, WU.jsx)("span", {
          className: "WorldSocialCodeLabel",
          children: zU("worldSocial:worldCode")
        }), (0, WU.jsx)(JU.c, {
          as: "input",
          level: 2,
          surface: "input",
          ref: LU,
          className: "WorldSocialLink",
          readOnly: !0,
          value: null !== SU && void 0 !== SU ? SU : "",
          "aria-label": zU(tU ? "worldSocial:worldLink" : "worldSocial:worldCode"),
          onFocus: UU => {
            UU.currentTarget.select()
          }
        }), (0, WU.jsxs)(AU.f, {
          className: "WorldSocialCopy",
          disabled: null === SU,
          onClick: () => {
            null !== SU && (0, wU.d)(SU, {
              useShareSheet: cU,
              onOutcome: UU => {
                if ((0, TU.reportAnalyticsClick)({
                    id: "world_social.copy_link",
                    value: "copied" !== UU || tU ? UU : "code"
                  }), "copied" === UU) RU();
                else if ("failed" === UU) {
                  var jU;
                  null === (jU = LU.current) || void 0 === jU || jU.focus(), OU.h.showMessage({
                    translationKey: "partyBar:copyFailed"
                  })
                }
              }
            })
          },
          children: [(0, WU.jsx)(lU.c, {
            name: DU ? "check" : cU ? "up-from-bracket" : "copy"
          }), " ", zU(DU ? "general:copied" : cU ? "worldSocial:share" : "general:copy")]
        }), aU && (0, WU.jsxs)(AU.f, {
          className: "WorldSocialCopy",
          onClick: qU.openDiscordInvite,
          children: [(0, WU.jsx)(lU.c, {
            name: "user-plus"
          }), " ", zU("general:invite")]
        })]
      })
    }
  },
  42529: (UU, jU, eU) => {
    eU.d(jU, {
      d: () => lU,
      g: () => AU,
      i: () => uU
    });
    var nU = eU(763),
      FU = eU(1527),
      OU = eU(2240),
      pU = eU(5468),
      KU = eU(5005),
      TU = eU(1979),
      wU = eU(42538),
      qU = eU(1435);

    function uU(UU, jU) {
      var eU;
      return {
        isError: !1,
        name: UU,
        ranks: [...arguments.length > 2 && void 0 !== arguments[2] ? arguments[2] : []],
        cosmetics: null !== jU && void 0 !== jU ? jU : {},
        nameColour: null !== (eU = null === jU || void 0 === jU ? void 0 : jU.nameColour) && void 0 !== eU ? eU : nU.e,
        location: {
          status: "offline"
        }
      }
    }

    function AU(UU) {
      let {
        player: jU,
        isFriend: eU = !1,
        status: nU,
        showLocation: TU = void 0 === nU,
        yu: uU,
        onSendFriendRequest: AU,
        actions: lU,
        zIndex: JU
      } = UU;
      const {
        t: WU
      } = (0, FU.P)();
      let aU = nU;
      null !== uU && void 0 !== uU && uU.on && (aU = (0, qU.jsxs)(qU.Fragment, {
        children: [null !== nU && void 0 !== nU ? nU : (0, qU.jsx)(KU.e, {
          socialPreview: jU
        }), (0, qU.jsxs)("span", {
          className: "WorldSocialCanJoin",
          children: [" \xb7 ", WU("worldSocial:canJoin")]
        })]
      }));
      const zU = {
        playerSocialPreview: jU,
        isFriend: eU,
        hideFriendBadge: !0,
        onFriendRemoved: eU ? UU => {
          OU.d.removeFriendFromState(UU)
        } : void 0,
        status: aU,
        showLocation: TU,
        onSendFriendRequest: AU,
        zIndex: JU
      };
      return uU ? (0, qU.jsx)(wU.e, {
        ...zU,
        yu: uU,
        children: lU
      }) : (0, qU.jsx)(pU.f, {
        ...zU,
        opensProfileCard: !1,
        children: lU || void 0
      })
    }

    function lU(UU) {
      let {
        row: jU,
        yu: eU,
        canInvite: nU,
        invited: OU,
        onInvite: pU,
        zIndex: KU
      } = UU;
      const {
        t: wU
      } = (0, FU.P)(), uU = "online" === jU.place ? TU.f : TU.i;
      return (0, qU.jsx)(AU, {
        player: jU.friend,
        isFriend: !0,
        status: "here" === jU.place ? wU("worldSocial:inThisWorld") : void 0,
        showLocation: !0,
        yu: eU,
        zIndex: KU,
        actions: nU && (0, qU.jsx)(uU, {
          className: "WorldSocialInvite SmallTextLight",
          disabled: OU,
          onClick: pU,
          ariaLabel: `${wU("worldSocial:invite")} ${jU.friend.name}`,
          children: wU(OU ? "worldSocial:invited" : "worldSocial:invite")
        })
      })
    }
  },
  42510: (UU, jU, eU) => {
    eU.d(jU, {
      b: () => TU,
      f: () => pU,
      h: () => wU
    });
    var nU = eU(70),
      FU = eU(3172),
      OU = eU(2246);

    function pU(UU) {
      const jU = {
        lobbyName: UU,
        answer: null,
        response: FU.c.getSocialSettings(UU)
      };
      return jU.response.then((UU => {
        jU.answer = UU
      })), jU
    }
    const KU = new Map;

    function TU(UU) {
      KU.set(UU.lobbyName, UU)
    }

    function wU(UU) {
      const [jU] = (0, nU.useState)((() => function(UU) {
        var jU;
        const eU = null !== (jU = KU.get(UU)) && void 0 !== jU ? jU : null;
        return null !== eU && void 0 !== eU && eU.answer && "error" in eU.answer ? null : eU
      }(UU))), [eU, pU] = (0, nU.useState)((() => null !== jU && void 0 !== jU && jU.answer && "settings" in jU.answer ? jU.answer.settings : null)), [TU, wU] = (0, nU.useState)(!0), [qU, uU] = (0, nU.useState)(null !== eU), AU = (0, nU.useRef)(eU);
      AU.current = eU;
      const lU = (0, nU.useRef)(0),
        JU = (0, nU.useRef)(0),
        WU = (0, nU.useRef)(!1),
        aU = (0, nU.useRef)(!0),
        zU = (0, nU.useCallback)((async jU => {
          const eU = ++lU.current,
            nU = await (null !== jU && void 0 !== jU ? jU : FU.c.getSocialSettings(UU));
          aU.current && eU === lU.current && (uU(!0), wU(!1), "error" in nU || pU(nU.settings))
        }), [UU]),
        fU = (0, nU.useCallback)((() => {
          wU(!0), zU()
        }), [zU]),
        tU = (0, nU.useCallback)((() => {
          JU.current > 0 ? WU.current = !0 : zU()
        }), [zU]);
      (0, nU.useEffect)((() => (aU.current = !0, KU.delete(UU), wU(!0), zU(null === jU || void 0 === jU ? void 0 : jU.response), () => {
        aU.current = !1
      })), [zU, UU, jU]);
      const HU = UU => {
        lU.current++, wU(!1), AU.current = UU, pU(UU)
      };
      return {
        settings: eU,
        loading: TU,
        answered: qU,
        retry: fU,
        refresh: tU,
        change: async function(jU, eU) {
          let {
            quiet: nU = !1,
            onAnswer: pU
          } = arguments.length > 2 && void 0 !== arguments[2] ? arguments[2] : {};
          const KU = AU.current;
          if (null === KU) return !1;
          HU(eU(KU)), JU.current > 0 && (WU.current = !0), JU.current++;
          const TU = await FU.c.setSocialSettings(UU, jU);
          JU.current--;
          const wU = !("error" in TU);
          if (!aU.current) return wU;
          if (null === pU || void 0 === pU || pU(TU), nU);
          else if ("error" in TU) OU.h.showMessage({
            translationKey: TU.error
          });
          else
            for (const UU of TU.notFound) OU.h.showMessage({
              translationKey: "worldSocial:notFound",
              params: {
                playerName: UU
              }
            });
          if (JU.current > 0) return wU;
          const qU = WU.current;
          return WU.current = !1, !qU && "settings" in TU ? HU(TU.settings) : (qU || HU(KU), zU()), wU
        }
      }
    }
  },
  42515: (UU, jU, eU) => {
    function nU(UU, jU) {
      const eU = jU.toLowerCase();
      for (const nU of UU)
        if (nU.toLowerCase() === eU) return !0;
      return !1
    }

    function FU(UU, jU, eU) {
      const FU = [],
        OU = [],
        pU = [];
      for (const KU of UU) !KU.isError && KU.name && ("inGame" === KU.location.status && KU.location.inLobbyName === jU || nU(eU, KU.name) ? OU.push({
        friend: KU,
        place: "here"
      }) : "offline" === KU.location.status ? pU.push({
        friend: KU,
        place: "offline"
      }) : FU.push({
        friend: KU,
        place: "online"
      }));
      return [...FU, ...OU, ...pU]
    }

    function OU(UU, jU, eU) {
      const FU = [],
        OU = UU.flatMap((UU => "here" === UU.place ? [UU.friend.name] : []));
      for (const pU of [...OU, ...jU]) nU(FU, pU) || nU(eU, pU) || FU.push(pU);
      return FU
    }

    function pU(UU, jU) {
      return null === UU || void 0 === UU || !UU.canManage || nU(UU.whitelist, jU) ? "none" : "whitelist" === UU.visibility ? "required" : "quiet"
    }

    function KU(UU) {
      if (null === UU) return !0;
      const {
        visibility: jU
      } = UU;
      return "public" === jU || "unlisted" === jU || "whitelist" === jU && UU.canManage
    }

    function TU(UU, jU, eU) {
      if (eU) {
        const eU = jU.filter((jU => !nU(UU.whitelist, jU)));
        return {
          ...UU,
          whitelist: [...UU.whitelist, ...eU]
        }
      }
      return {
        ...UU,
        whitelist: UU.whitelist.filter((UU => !nU(jU, UU)))
      }
    }

    function wU(UU, jU) {
      const eU = [];
      for (let nU = 0; nU < UU.length; nU += jU) eU.push(UU.slice(nU, nU + jU));
      return eU
    }
    eU.d(jU, {
      b: () => KU,
      e: () => OU,
      h: () => FU,
      i: () => nU,
      m: () => wU,
      n: () => pU,
      p: () => TU
    })
  },
  39101: (UU, jU, eU) => {
    eU.d(jU, {
      b: () => TU,
      e: () => AU,
      g: () => qU,
      k: () => KU,
      o: () => uU,
      s: () => pU
    });
    var nU = eU(2427);
    let FU = !1;
    const OU = [];

    function pU(UU) {
      if (UU !== FU) {
        FU = UU;
        for (const UU of OU) UU()
      }
    }

    function KU(UU) {
      OU.push(UU)
    }

    function TU() {
      return FU
    }
    const wU = [];

    function qU() {
      for (const UU of wU) UU()
    }

    function uU(UU) {
      wU.push(UU)
    }

    function AU() {
      let UU = arguments.length > 0 && void 0 !== arguments[0] ? arguments[0] : document.activeElement;
      return FU || (0, nU.isTextEntry)(UU)
    }
  },
  42778: (UU, jU, eU) => {
    eU.d(jU, {
      c: () => OU
    });
    var nU = eU(70),
      FU = eU(4340);

    function OU() {
      const UU = (0, FU.h)("lobbyLeaderboardInfo");
      return (0, nU.useMemo)((() => function(UU) {
        if (null === UU) return null;
        const jU = Object.entries(UU),
          eU = jU.filter((UU => {
            let [, jU] = UU;
            return void 0 !== jU
          }));
        if (eU.length === jU.length) return UU;
        const nU = Object.fromEntries(eU),
          FU = Object.keys(UU).filter((UU => !Object.hasOwn(nU, UU)));
        return console.warn(`lobbyLeaderboardInfo left out its undefined columns: ${FU.join(", ")}`), nU
      }(UU)), [UU])
    }
  },
  42438: (UU, jU, eU) => {
    eU.d(jU, {
      d: () => TU
    });
    var nU = eU(127),
      FU = eU(15),
      OU = eU(2742),
      pU = eU(1812),
      KU = eU(2037);

    function TU() {
      const UU = (0, KU.useNavigatePreserveSearch)(),
        {
          gameNameWithVariation: jU,
          review: eU
        } = (0, OU.j)("connectedGame");
      return () => {
        eU ? (0, KU.navigateToHomePage)() : (0, pU.lb)((() => {
          (0, FU.m)("inGameReplay"), UU((0, nU.e)(jU))
        }), "video_start")
      }
    }
  },
  42497: (UU, jU, eU) => {
    eU.d(jU, {
      b: () => FU
    });
    const nU = [{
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

    function FU(UU, jU, eU) {
      const FU = Math.abs(UU - jU),
        OU = Date.now() - eU;
      for (const pU of nU)
        if (UU < pU.maxDist) return FU >= pU.hardUpdateDist || OU > pU.timeBetweenSoftChecks && FU >= pU.softUpdateDist;
      return !1
    }
  },
  42757: (UU, jU, eU) => {
    eU.d(jU, {
      d: () => uU,
      g: () => AU
    });
    var nU = eU(783),
      FU = eU(32),
      OU = eU(13204);
    const pU = "replayFileKeptForReload",
      KU = "replayFileKeptForReloadAt",
      TU = "replayFileKeptForReloadTab",
      wU = 3e5,
      qU = 5e3;
    async function uU(UU, jU) {
      const eU = Date.now(),
        OU = {
          at: eU,
          bytes: UU,
          source: jU
        },
        wU = await Promise.race([(async () => await FU.d.setItem(KU, eU) && FU.d.setItem(pU, OU))(), (0, nU.L)(qU).then((() => !1))]);
      wU || console.warn("The replay file couldn't be kept across the reload into a newer build: the reloaded page asks for it again");
      const uU = {
        at: eU,
        Wu: wU
      };
      FU.h.setItem(TU, uU)
    }
    async function AU() {
      var UU;
      const jU = FU.h.getItem(TU);
      null !== jU && FU.h.removeItem(TU);
      const eU = Date.now(),
        nU = await FU.d.getItem(KU),
        qU = null !== jU && eU - jU.at <= wU,
        uU = null !== jU && nU === jU.at;
      let AU = null;
      if (null !== nU && (uU || ("number" !== typeof nU || eU - nU > wU)) && (AU = qU && uU && jU.Wu ? await FU.d.getItem(pU) : null, await Promise.all([FU.d.removeItem(KU), FU.d.removeItem(pU)])), !qU) return null;
      if ((null === (UU = AU) || void 0 === UU ? void 0 : UU.at) !== jU.at) throw new Error(OU.c.replayNotKept.text);
      return {
        bytes: AU.bytes,
        source: AU.source
      }
    }
  },
  42755: (UU, jU, eU) => {
    eU.d(jU, {
      c: () => nU,
      f: () => OU,
      i: () => FU
    });
    const nU = [9];

    function FU(UU) {
      return nU.includes(UU)
    }

    function OU(UU) {
      return null !== UU && UU >= 3 && UU < nU[0]
    }
  },
  42750: (UU, jU, eU) => {
    eU.d(jU, {
      b: () => pU,
      f: () => OU,
      g: () => FU
    });
    const nU = [.25, .5, 1, 2, 4, 8, 16];

    function FU(UU, jU) {
      const eU = nU;
      let FU = eU.indexOf(UU);
      return -1 === FU && (FU = eU.findIndex((jU => jU >= UU)), -1 === FU && (FU = eU.length - 1)), "up" === jU ? eU[Math.min(FU + 1, eU.length - 1)] : eU[Math.max(FU - 1, 0)]
    }

    function OU(UU) {
      return UU <= nU[0]
    }

    function pU(UU) {
      return UU >= nU[nU.length - 1]
    }
  },
  42257: (UU, jU, eU) => {
    eU.d(jU, {
      e: () => qU,
      f: () => OU,
      i: () => AU,
      k: () => KU,
      l: () => TU,
      o: () => lU,
      q: () => wU
    });
    var nU = eU(22),
      FU = eU(1827);
    const OU = "clientGameKillfeedChanged";
    let pU = null;

    function KU() {
      return (0, FU.f)() ? null : pU
    }

    function TU() {
      nU.m.Au(OU)
    }

    function wU(UU) {
      return pU = UU, TU(), () => {
        pU === UU && (pU = null, TU())
      }
    }
    const qU = "clientGameHeldItemLabelChanged";
    let uU = null;

    function AU() {
      return (0, FU.f)() ? null : uU
    }

    function lU(UU) {
      return uU = UU, nU.m.Au(qU), () => {
        uU === UU && (uU = null, nU.m.Au(qU))
      }
    }
  },
  41710: (UU, jU, eU) => {
    eU.d(jU, {
      c: () => RU,
      f: () => XU,
      j: () => oU,
      n: () => EU
    });
    var nU = eU(41712),
      FU = eU(10743),
      OU = eU(10826),
      pU = eU(41717),
      KU = eU(41719),
      TU = eU(41722),
      wU = eU(11212),
      qU = eU(11331),
      uU = eU(41726),
      AU = eU(11550),
      lU = eU(10607),
      JU = eU(11809),
      WU = eU(41735),
      aU = eU(41743),
      zU = eU(11842),
      fU = eU(41745),
      tU = eU(41747),
      HU = eU(474);
    const DU = {
        redTeam: OU.f,
        blueTeam: aU.f,
        greenTeam: tU.f,
        yellowTeam: zU.h,
        cyanTeam: TU.i,
        whiteTeam: lU.faPlus,
        pinkTeam: qU.f,
        grayTeam: uU.f,
        blackTeam: WU.f,
        orangeTeam: fU.h,
        lilacTeam: pU.e,
        purpleTeam: AU.h,
        magentaTeam: KU.f,
        brownTeam: nU.g,
        limeTeam: FU.faBolt,
        lightGrayTeam: wU.f,
        lightBlueTeam: JU.e
      },
      RU = Object.fromEntries(Object.values(DU).map((UU => [LU(UU), UU])));

    function LU(UU) {
      return `team-${UU.iconName}`
    }
    const SU = new Map;
    for (const [BU, ZU] of Object.entries(DU)) {
      const UU = LU(ZU),
        jU = HU.B[BU];
      jU && SU.set(jU.toLowerCase(), {
        icon: UU,
        mainRGB: "transparent",
        chatTag: [],
        nameTag: {
          iconRGB: "white",
          iconShadowRGB: "black"
        },
        visible: !0
      })
    }
    let cU = !1;
    const NU = new Set;

    function XU(UU) {
      if (UU !== cU) {
        cU = UU;
        for (const UU of NU) UU()
      }
    }

    function oU(UU) {
      var jU;
      return "string" === typeof UU && cU && null !== (jU = SU.get(UU.toLowerCase())) && void 0 !== jU ? jU : null
    }

    function EU(UU) {
      return NU.add(UU), () => {
        NU.delete(UU)
      }
    }
  },
  14143: UU => {
    UU.exports = "data:image/png;base64,iVBORw0KGgoAAAANSUhEUgAAAAoAAAAICAYAAADA+m62AAAACXBIWXMAAAPoAAAD6AG1e1JrAAAAHklEQVR4nGNY3x/6nxjMQH2Fcyq8/hODaWA11d0IAPvLyX36T0UzAAAAAElFTkSuQmCC"
  },
  22079: UU => {
    UU.exports = "data:image/png;base64,iVBORw0KGgoAAAANSUhEUgAAAJUAAAC4CAYAAADqkK6nAAAAAXNSR0IArs4c6QAAAuxJREFUeJzt1jFOFHEchuEfxpqeaGusuYDhCpbewMbEwmNYmNBwA0quYLgAtaGF2HuBtVpEWHBNXnBXnqeanUzxT+bNtzMDsOl21nhm8eCnYBvd2c6zxzwFT8N9S7WYmfn0am9mZl6+2H2M87DhLi5/zMzM5/Pvy1u3GrJU5FYt1WJm5svB60c+Ctvo49dvy8urliwVuetL5RuKv7bqG8tSkXt+88afFurN+3czM7P/9sPDnIiNcHZy+Nvv06Pjlc9d9fJrqXxT0bu1VHexUE/Tzfd912JdZ6nIrb1UFop1WSpyoiInKnKiIicqcqIiJypyoiInKnKiIicqcqIiJypyoiInKnKiIicqcqIiJypyoiInKnKiIicqcqIiJypyoiInKnKiIicqcqIiJypyoiInKnKiIicqcqIiJypyoiInKnKiIicqcqIiJypyoiInKnKiIicqcqIiJypyoiInKnKiIicqcqIiJypyoiInKnKiIicqcqIiJypyoiInKnKiIicqcqIiJypyoiInKnKiIicqcqIiJypyoiInKnKiIicqcqIiJypyoiInKnKiIicqcqIiJypyoiInKnKiIicqcqIiJypyoiInKnKiIicqcqIiJypyoiInKnKiIicqcqIiJypyoiInKnKiIicqcqIiJypyoiInKnKiIicqcqIiJypyoiInKnKiIicqcqIiJypyoiInKnKiIicqcqIiJypyoiInKnKiIicqcqIiJypyoiInKnKiIicqcqIiJypyoiInKnKiIicqcqIiJypyoiInKnKiIicqcqIiJypyoiInKnKiIicqcqIit3ZUZyeHc3Zy+JBn4T9hqcg9X/fB06Pj337vv/2QH4bNs/x3uvn+72OpyO1cu17MzHx6tTczMy9f7P6L87BlLi5/zMzM5/Pvy1s7lorczop7i5mZLwevH/kobKOPX78tL69aslTkVi3Vkm8sbln1DXXzGUtF7r6lWlo8+CnYRne2Y6mAzfcTBsFAqM32XQcAAAAASUVORK5CYII="
  },
  24023: UU => {
    UU.exports = "data:image/png;base64,iVBORw0KGgoAAAANSUhEUgAAAAoAAAAKCAYAAACNMs+9AAAACXBIWXMAAAPoAAAD6AG1e1JrAAAAJUlEQVR4nGMwsIpkIAYz0FThfyjGymcgVSFMEJtCsBjJCgcgeABOGmAZtndiFgAAAABJRU5ErkJggg=="
  },
  24029: UU => {
    UU.exports = "data:image/png;base64,iVBORw0KGgoAAAANSUhEUgAAAAoAAAAKCAYAAACNMs+9AAAACXBIWXMAAAPoAAAD6AG1e1JrAAAAJ0lEQVR4nGMwsIpkIAYzQBn/kTBWMQYsgtgwA+0UMuBTNIgU4g1wAE6xgffL0CuLAAAAAElFTkSuQmCC"
  },
  24031: UU => {
    UU.exports = "data:image/png;base64,iVBORw0KGgoAAAANSUhEUgAAAAoAAAAKCAYAAACNMs+9AAAACXBIWXMAAAPoAAAD6AG1e1JrAAAAJElEQVR4nGMwsIpkIAYzkKrwPxLGKsZAc4UMaJh8hdQPHoIKAboeZhN3YNlSAAAAAElFTkSuQmCC"
  },
  24036: UU => {
    UU.exports = "data:image/png;base64,iVBORw0KGgoAAAANSUhEUgAAAAoAAAAKCAYAAACNMs+9AAAACXBIWXMAAAPoAAAD6AG1e1JrAAAAMUlEQVR4nGMwsIpkIAYzoAn8R8MM2BSiK/qPrJiQov8wxWQrxMkm2USiPUNS8OANcADc3H37DfNNQQAAAABJRU5ErkJggg=="
  },
  24038: UU => {
    UU.exports = "data:image/png;base64,iVBORw0KGgoAAAANSUhEUgAAAAoAAAAKCAYAAACNMs+9AAAACXBIWXMAAAPoAAAD6AG1e1JrAAAAKElEQVR4nGMwsIpkIAYzIHH+48AMyApxKfoPU0yRQgZsYkNJIcEABwCQU3/5LLo7QwAAAABJRU5ErkJggg=="
  }
};
Object.freeze(modules);
for (const UU in modules) Object.freeze(modules[UU]);