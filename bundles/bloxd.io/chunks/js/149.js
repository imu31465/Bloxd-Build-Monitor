export const id = 149;
export const ids = [92, 149];
export const modules = {
  42293: (ww, Pw, Uw) => {
    Uw.d(Pw, {
      b: () => Ww,
      d: () => lw,
      g: () => Aw,
      k: () => gw,
      l: () => aw
    });
    var Fw = Uw(76),
      Dw = Uw(97),
      uw = Uw(4118),
      jw = Uw(41861),
      pw = Uw(12193),
      ow = Uw(2629),
      Lw = Uw(4986),
      Kw = Uw(1691),
      tw = Uw(18),
      ew = Uw(459),
      Qw = Uw(1409),
      hw = Uw(1938),
      Ew = Uw(12195),
      Zw = (Uw(41839), Uw(1428));
    const gw = Object.entries(uw.i),
      Ww = 3e4;

    function nw() {
      return null === ow.gameBridge.untilState("players") ? ow.gameBridge.latest("players") : null
    }

    function sw(ww) {
      let Pw = arguments.length > 1 && void 0 !== arguments[1] ? arguments[1] : nw();
      if ("all" === ww || ow.gameBridge.latest("connectedGame").replay) return gw.map((ww => {
        let [Pw] = ww;
        return Pw
      }));
      if (null === Pw) return [];
      const Uw = new Set;
      for (const uw of Pw.ids) {
        var Fw, Dw;
        Uw.add(null === (Fw = Pw.byId[uw]) || void 0 === Fw || null === (Dw = Fw.cosmetics) || void 0 === Dw ? void 0 : Dw.profileEffect)
      }
      return gw.flatMap((ww => {
        let [Pw] = ww;
        return Uw.has(Pw) ? [Pw] : []
      }))
    }

    function aw(ww) {
      var Pw;
      const Uw = nw(),
        Fw = sw(ww, Uw).filter((ww => !(0, Lw.n)((0, Lw.c)(ww)))),
        Dw = null === Uw ? void 0 : function(ww) {
          var Pw, Uw, Fw;
          return null === ww.localId ? void 0 : null !== (Pw = null === (Uw = ww.byId[ww.localId]) || void 0 === Uw || null === (Fw = Uw.cosmetics) || void 0 === Fw ? void 0 : Fw.profileEffect) && void 0 !== Pw ? Pw : void 0
        }(Uw),
        uw = null !== (Pw = Fw.find((ww => ww === Dw))) && void 0 !== Pw ? Pw : Fw[0];
      return void 0 === uw ? void 0 : gw.findIndex((ww => {
        let [Pw] = ww;
        return Pw === uw
      }))
    }

    function Aw() {
      const [ww, Pw] = (0, Fw.useState)(null), Uw = (0, Fw.useRef)((() => {})), Dw = (0, pw.i)("chat effect", (ww => {
        const Fw = "all" === (0, Kw.k)("chatWarm") ? "all" : "present",
          Dw = (0, pw.g)(Object.values(jw.b), Ww, {
            lowPriority: !0
          });
        let uw = "drew",
          ow = null,
          hw = !1,
          Zw = !1,
          nw = !1,
          Aw = !1,
          lw = !1;
        const dw = () => {
            var ww;
            if (Aw) return;
            Aw = !0;
            const Pw = lw ? uw : 0 === sw(Fw).length ? "found no effect worn" : "drew in the join's waits";
            (0, Ew.H)("chat effect", Pw, performance.now() - (null !== (ww = ow) && void 0 !== ww ? ww : performance.now()))
          },
          Hw = () => {
            nw = !1, dw()
          },
          qw = () => {
            const ww = aw(Fw);
            if (void 0 !== ww) return {
              index: ww,
              why: "worn"
            };
            const Pw = function() {
              const ww = (0, Qw.p)(tw.d.get("menuStack"));
              return ww === ew.p.CUSTOMISATION || ww === ew.p.COSMETIC_SHOP || ww === ew.p.SEASON_PASS
            }() ? function() {
              const ww = gw.findIndex((ww => {
                let [Pw] = ww;
                return !(0, Lw.n)((0, Lw.c)(Pw)) && !(0, Lw.n)((0, Lw.h)(Pw))
              }));
              return -1 === ww ? void 0 : ww
            }() : void 0;
            return void 0 === Pw ? void 0 : {
              index: Pw,
              why: "menu"
            }
          },
          Mw = () => {
            void 0 !== qw() ? (nw = !0, ww.whenIdle((Uw => {
              const Fw = qw();
              if (void 0 === Fw) return Uw(), void Hw();
              const {
                index: Dw,
                why: uw
              } = Fw;
              "menu" === uw && dw();
              const jw = gw[Dw][0],
                pw = performance.now();
              Pw(Dw);
              const ow = (0, Lw.r)((0, Lw.c)(jw));
              ww.afterFrames((() => {
                Pw(null), ow(), Uw(), lw = !0, Aw && (0, Ew.e)(jw, performance.now() - pw, uw), Mw()
              }))
            }))) : Hw()
          };
        Uw.current = () => {
          !Zw || nw || ww.over() || ww.paused() || Mw()
        }, ww.whenShown((() => {
          nw = !1, Zw = !1, Pw(null), ow ??= performance.now(), Dw.then((Pw => {
            ww.over() || ww.paused() || Zw || (hw || (hw = !0, uw = "decoded" === Pw ? "drew" : "drew, its pictures timed out", (0, Ew.h)(Fw, sw("present"))), Zw = !0, Uw.current())
          }))
        }))
      }), {
        drawsOnShow: !0,
        keepsWatching: !0
      });
      return (0, Fw.useEffect)((() => ow.gameBridge.subscribe("players", (() => {
        Uw.current()
      }))), []), (0, hw.i)("appManagerUpdated|menuStack", (() => {
        Uw.current()
      })), Dw && null !== ww ? (0, Zw.jsx)(lw, {
        index: ww
      }) : null
    }

    function lw(ww) {
      let {
        index: Pw
      } = ww;
      const Uw = gw[Pw];
      if (void 0 === Uw) return null;
      const [, Fw] = Uw;
      return (0, Dw.createPortal)((0, Zw.jsx)("div", {
        className: "ChatMessages ChatEffectPrewarm",
        "aria-hidden": !0,
        children: (0, Zw.jsxs)("div", {
          className: "MessageWrapper ChatMsgSelectWrapper Still",
          children: [(0, Zw.jsx)(Fw, {
            className: "ChatMessageBackground",
            simple: !0
          }), (0, Zw.jsx)("div", {
            className: "TextFromServer",
            children: (0, Zw.jsx)("div", {
              className: "IndividualText",
              children: "Bloxd: gg"
            })
          })]
        })
      }), document.body)
    }
  },
  41861: (ww, Pw, Uw) => {
    Uw.d(Pw, {
      b: () => Hw,
      d: () => qw
    });
    var Fw = Uw(76);
    const Dw = Uw.p + "static/media/aurora-cyan.ec10744a9576b86dd038.webp",
      uw = Uw.p + "static/media/aurora-green.0b41aab0b7e9678f0336.webp",
      jw = Uw.p + "static/media/aurora-ridge.12dfd899e33ef0a49cb4.webp",
      pw = Uw.p + "static/media/aurora-violet.f36766b37636be583b9b.webp",
      ow = Uw.p + "static/media/bee-comb.7ca584cc243d65315fda.webp",
      Lw = Uw.p + "static/media/candy-cane.6a2cb77dba454db36370.webp",
      Kw = Uw.p + "static/media/halloween-bat-body.c7f8ffdc73eac142abf1.webp",
      tw = Uw.p + "static/media/halloween-bat-wing.5fad5ac68a247a29cde5.webp",
      ew = Uw.p + "static/media/halloween-bat-wing-right.e368a95cf9a625d68f64.webp",
      Qw = Uw.p + "static/media/halloween-hills-far.2a9db4b21c8e60356203.webp",
      hw = Uw.p + "static/media/halloween-hills-near.443ece8fd230d5e58b49.webp",
      Ew = Uw.p + "static/media/halloween-manor.1e8ae22e6cf85dde79ba.webp",
      Zw = Uw.p + "static/media/halloween-manor-windows.8bf88979cc65bdb11fd8.webp",
      gw = Uw.p + "static/media/halloween-tree.b09fcecbb3f005e2c89b.webp",
      Ww = Uw.p + "static/media/jingle-bell.d1f586c0008cb19f7204.webp",
      nw = Uw.p + "static/media/jingle-bow.cd2ff75c6d839193e012.webp",
      sw = Uw.p + "static/media/jingle-garland.1e97cfec72bb6e69b661.webp",
      aw = Uw.p + "static/media/jingle-mistletoe.e2757cc6799a79cd9b66.webp",
      Aw = Uw.p + "static/media/snowflakes-crystal.aab354c65c8b77c0fab3.webp";
    var lw = Uw(3264),
      dw = Uw(6478);
    const Hw = {
      "aurora-cyan": Dw,
      "aurora-green": uw,
      "aurora-ridge": jw,
      "aurora-violet": pw,
      "bee-comb": ow,
      "candy-cane": Lw,
      "halloween-bat-body": Kw,
      "halloween-bat-wing": tw,
      "halloween-bat-wing-right": ew,
      "halloween-hills-far": Qw,
      "halloween-hills-near": hw,
      "halloween-manor": Ew,
      "halloween-manor-windows": Zw,
      "halloween-tree": gw,
      "jingle-bell": Ww,
      "jingle-bow": nw,
      "jingle-garland": sw,
      "jingle-mistletoe": aw,
      "snowflakes-crystal": Aw
    };

    function qw() {
      (0, Fw.useEffect)((() => {
        (0, dw.c)((() => {
          for (const ww of Object.values(Hw))(0, lw.j)(ww)
        }))
      }), [])
    }
  },
  41781: (ww, Pw, Uw) => {
    Uw.d(Pw, {
      d: () => og
    });
    Uw(41778);
    var Fw = Uw(2489),
      Dw = Uw(76),
      uw = Uw(1390),
      jw = Uw.n(uw),
      pw = Uw(3435),
      ow = Uw(1938),
      Lw = Uw(2581),
      Kw = Uw(1428);

    function tw() {
      const ww = 2e3,
        [Pw, Uw] = (0, Dw.useState)(null),
        [Fw, uw] = (0, Dw.useState)(null),
        tw = (0, Dw.useRef)(null);
      (0, ow.i)("showBottomMessage", (Pw => {
        let {
          message: Uw,
          timeoutLength: Fw = ww,
          type: Dw
        } = Pw;
        uw({
          message: Uw,
          type: Dw
        }), clearTimeout(tw.current), tw.current = setTimeout((() => {
          uw(null)
        }), Fw)
      })), (0, ow.i)("hideBottomMessage", (ww => {
        uw((Pw => (null === Pw || void 0 === Pw ? void 0 : Pw.message) === ww ? null : Pw))
      })), (0, ow.i)("showPermanentBottomMessage", (ww => {
        Uw(ww)
      })), (0, Dw.useEffect)((() => ((0, pw.d)((() => {
        Uw(null)
      })), () => {
        clearTimeout(tw.current)
      })), []);
      const ew = Fw || Pw;
      return ew ? (0, Kw.jsx)("div", {
        className: jw()("BottomScreenMessage", ew.type),
        children: (0, Kw.jsx)(Lw.d, {
          text: ew.message
        })
      }) : null
    }
    var ew = Uw(38777),
      Qw = Uw(25),
      hw = Uw(2629),
      Ew = Uw(2014),
      Zw = Uw(4329);

    function gw() {
      let ww;
      const Pw = () => {
          clearTimeout(ww), ww = setTimeout((() => {
            hw.gameBridge.latest("connectedGame").replay || (Qw.l.Kt("kickedForAfk"), hw.gameBridge.send("leaveGame", {
              reloadPath: "/"
            }), (0, Ew.navigatePreserveSearch)("/"))
          }), 3e5)
        },
        Uw = () => {
          clearTimeout(ww)
        };
      return window.addEventListener("focus", Uw), window.addEventListener("blur", Pw), () => {
        window.removeEventListener("blur", Pw), window.removeEventListener("focus", Uw), clearTimeout(ww)
      }
    }
    var Ww = Uw(1455),
      nw = Uw(41788),
      sw = Uw(18),
      aw = Uw(4325),
      Aw = Uw(36),
      lw = Uw(1527);
    const dw = "SeenSurvivalTouchArm";

    function Hw() {
      return (0, Kw.jsx)("svg", {
        className: "TouchHand",
        viewBox: "0 0 64 64",
        "aria-hidden": !0,
        children: (0, Kw.jsx)("path", {
          d: "M24 6c3 0 5 2 5 5v17l2-1c0-3 2-5 5-5s5 2 5 5l2-1c1-2 3-3 5-3 3 0 5 2 5 5l1 0c3 0 5 2 5 5v9c0 11-8 20-19 20h-4c-7 0-12-3-16-9L8 39c-2-3-1-6 2-7 2-1 5 0 6 2l3 4V11c0-3 2-5 5-5z",
          strokeWidth: "3",
          strokeLinejoin: "round"
        })
      })
    }
    const qw = (0, Dw.memo)((function() {
      const {
        t: ww
      } = (0, lw.F)(), Pw = (0, nw.j)(), [Uw, Fw] = (0, Dw.useState)((() => !Aw.h.getItem(dw))), uw = (0, Dw.useRef)(0);
      if ((0, Dw.useEffect)((() => {
          if (!Uw || Pw) return;
          Aw.h.setItem(dw, !0);
          const ww = performance.now(),
            Dw = setTimeout((() => {
              Fw(!1)
            }), 9e3 - uw.current);
          return () => {
            clearTimeout(Dw), uw.current += performance.now() - ww
          }
        }), [Uw, Pw]), !Uw) return null;
      const pw = [
        ["Stick", ww("controls:touchCardMove")],
        ["Swipe", ww("controls:touchCardLook")],
        ["Hold", ww("controls:touchCardBreak")],
        ["Jump", ww("controls:touchCardJump")]
      ];
      return (0, Kw.jsx)("div", {
        className: jw()("TouchControlsCard", {
          Covered: Pw
        }),
        children: pw.map((ww => {
          let [Pw, Uw] = ww;
          return (0, Kw.jsxs)("div", {
            className: "TouchCardTile",
            children: [(0, Kw.jsxs)("div", {
              className: jw()("TouchCardPicture", Pw),
              children: [(0, Kw.jsx)("div", {
                className: "TouchCardMark"
              }), (0, Kw.jsx)(Hw, {})]
            }), (0, Kw.jsx)("div", {
              children: Uw
            })]
          }, Pw)
        }))
      })
    }));
    var Mw = Uw(5033),
      mw = Uw(2360),
      fw = Uw(4084);

    function Bw() {
      var ww;
      const Pw = null === (ww = document.querySelector(".JoystickZone")) || void 0 === ww ? void 0 : ww.getBoundingClientRect();
      return Pw && Pw.width > 0 ? Pw : new DOMRect(0, .4 * window.innerHeight, .45 * window.innerWidth, .6 * window.innerHeight)
    }
    const zw = (0, Dw.memo)((function() {
        const {
          t: ww
        } = (0, lw.F)(), Pw = (0, nw.j)();
        (0, Mw.d)();
        const [Uw, Fw] = (0, Dw.useState)((() => Aw.h.getItem(dw) ? null : "move")), uw = (0, Dw.useRef)({
          step: Uw,
          covered: Pw
        });
        uw.current = {
          step: Uw,
          covered: Pw
        };
        const pw = null !== Uw;
        (0, Dw.useEffect)((() => {
          if (pw) return (0, fw.h)()
        }), [pw]), (0, Dw.useEffect)((() => {
          if (!pw) return;
          const ww = new Map,
            Pw = new Map,
            Uw = Uw => {
              if (uw.current.covered) return;
              const Dw = Bw();
              for (const Lw of Array.from(Uw.changedTouches)) {
                const Uw = (jw = Dw, pw = Lw.clientX, ow = Lw.clientY, pw >= jw.left && pw <= jw.right && ow >= jw.top && ow <= jw.bottom);
                Pw.set(Lw.identifier, {
                  x: Lw.clientX,
                  onStick: Uw
                }), "break" !== uw.current.step || Uw || ww.set(Lw.identifier, setTimeout((() => {
                  Fw("done")
                }), 700))
              }
              var jw, pw, ow
            },
            Dw = ww => {
              for (const Uw of Array.from(ww.changedTouches)) {
                const ww = Pw.get(Uw.identifier);
                void 0 === ww || uw.current.covered || ("move" === uw.current.step && ww.onStick ? Fw("look") : "look" === uw.current.step && !ww.onStick && Math.abs(Uw.clientX - ww.x) > 30 && Fw("break"))
              }
            },
            jw = Uw => {
              for (const Fw of Array.from(Uw.changedTouches)) clearTimeout(ww.get(Fw.identifier)), ww.delete(Fw.identifier), Pw.delete(Fw.identifier)
            };
          return document.addEventListener("touchstart", Uw, {
            passive: !0
          }), document.addEventListener("touchmove", Dw, {
            passive: !0
          }), document.addEventListener("touchend", jw, {
            passive: !0
          }), document.addEventListener("touchcancel", jw, {
            passive: !0
          }), () => {
            document.removeEventListener("touchstart", Uw), document.removeEventListener("touchmove", Dw), document.removeEventListener("touchend", jw), document.removeEventListener("touchcancel", jw);
            for (const Pw of ww.values()) clearTimeout(Pw)
          }
        }), [pw]), (0, Dw.useEffect)((() => {
          pw && !Pw && Aw.h.setItem(dw, !0)
        }), [pw, Pw]);
        const [, ow] = (0, Dw.useState)(0);
        if ((0, Dw.useEffect)((() => {
            if ("move" !== Uw) return;
            const ww = setInterval((() => {
              ow((ww => ww + 1))
            }), 500);
            return () => {
              clearInterval(ww)
            }
          }), [Uw]), (0, Dw.useEffect)((() => {
            if ("done" !== Uw) return;
            const ww = setTimeout((() => {
              Fw(null)
            }), 2500);
            return () => {
              clearTimeout(ww)
            }
          }), [Uw]), null === Uw) return null;
        const Lw = {
            move: ww("controls:touchCoachMove"),
            look: ww("controls:touchCoachLook"),
            break: ww("controls:touchCoachBreak"),
            done: ww("controls:touchCoachDone")
          } [Uw],
          tw = "move" === Uw ? function() {
            var ww;
            const Pw = null === (ww = document.querySelector(".JoystickBase")) || void 0 === ww ? void 0 : ww.getBoundingClientRect(),
              Uw = Pw && Pw.width > 0 ? Pw : Bw();
            return {
              left: Uw.right + 4 * (0, mw.getRemInPx)(),
              top: Uw.top + Uw.height / 2
            }
          }() : null;
        return (0, Kw.jsxs)("div", {
          className: jw()("TouchControlsCoach", `Step-${Uw}`, {
            Covered: Pw
          }),
          children: ["done" !== Uw && (0, Kw.jsxs)("div", {
            className: "TouchCoachTarget",
            style: tw ? {
              left: tw.left,
              top: tw.top
            } : void 0,
            children: ["move" !== Uw && (0, Kw.jsx)("div", {
              className: "TouchCoachRipple"
            }), (0, Kw.jsx)(Hw, {})]
          }), (0, Kw.jsxs)("div", {
            className: "TouchCoachLabel",
            children: ["done" !== Uw && (0, Kw.jsxs)("span", {
              className: "TouchCoachCount",
              children: [
                ["move", "look", "break"].indexOf(Uw) + 1, "/3"
              ]
            }), Lw]
          })]
        })
      })),
      Yw = (0, Dw.memo)((function() {
        const ww = (0, aw.n)("survivalOnboarding"),
          {
            isTouchScreen: Pw
          } = (0, sw.p)(["isTouchScreen"]);
        return ww ? (0, Kw.jsxs)(Kw.Fragment, {
          children: [Pw && "coach" === ww.touch && (0, Kw.jsx)(zw, {}), Pw && "card" === ww.touch && (0, Kw.jsx)(qw, {})]
        }) : null
      }));
    var Sw = Uw(2780);

    function iw(ww) {
      let {
        goals: Pw
      } = ww;
      const {
        t: Uw
      } = (0, lw.F)(), {
        steps: Fw,
        current: Dw
      } = Pw, uw = Fw.filter((ww => ww.done)).length, pw = Fw[Dw];
      return (0, Kw.jsxs)("div", {
        className: jw()("StarterGoalsCard", {
          AllDone: void 0 === pw
        }),
        children: [(0, Kw.jsxs)("div", {
          className: "StarterGoalsHeader",
          children: [(0, Kw.jsx)("span", {
            children: Uw("classicGame:starterGoalsTitle")
          }), (0, Kw.jsxs)("span", {
            children: [uw, "/", Fw.length]
          })]
        }), pw && (0, Kw.jsxs)("div", {
          className: "StarterGoalsStep",
          children: [(0, Kw.jsx)("div", {
            className: "StarterGoalsIcon",
            children: (0, Kw.jsx)(Sw.e, {
              itemName: pw.icon,
              amount: 0
            })
          }), (0, Kw.jsxs)("div", {
            className: "StarterGoalsText",
            children: [(0, Kw.jsx)("div", {
              children: Uw(pw.textKey)
            }), (0, Kw.jsx)("div", {
              className: "StarterGoalsHint",
              children: Uw(pw.hintKey)
            })]
          })]
        }, pw.textKey)]
      })
    }
    var kw = Uw(1825),
      xw = Uw(1853);
    const Gw = (0, Dw.memo)((function() {
      return (0, Mw.d)(), (0, Kw.jsx)(vw, {})
    }));
    class vw extends Dw.Component {
      constructor(ww) {
        super(ww), this.showQueue = [], this.slideDuration = 1, this.state = {
          showQueue: [],
          currState: null
        }, this.currMessage = null, this.justShowed = !1
      }
      componentDidMount() {
        this.sub = Qw.l.subscribe("TopRightHelper", (ww => {
          this.showQueue.push(ww), this.setState({
            showQueue: this.showQueue
          })
        }))
      }
      componentWillUnmount() {
        Qw.l.unsubscribe(this.sub), clearTimeout(this.slideOutTimeout), clearTimeout(this.hidingMessageTimeout)
      }
      componentDidUpdate(ww, Pw) {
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
        let ww, Pw, Uw, Fw, Dw, uw = !0;
        if (this.state.showQueue.length > 0 && null === this.state.currState ? (this.currMessage = this.state.showQueue[0], this.justShowed = !0, ww = "slideIn") : "slideOut" === this.state.currState ? ww = "slideOut" : null === this.currMessage && (uw = !1), this.currMessage) {
          const uw = this.currMessage.color || "rgb(102, 102, 102)";
          Pw = {
            width: this.currMessage.width || "250px",
            height: this.currMessage.height || "70px",
            animation: "1s " + ("slideOut" === ww ? "HelperSlideKeyFrameReverse" : "HelperSlideKeyFrame")
          }, Uw = {
            backgroundColor: uw
          }, Fw = {
            animation: "2s " + ("slideOut" === ww ? "CloseNotification" : "ExpandNotification")
          }, Dw = {
            fontSize: this.currMessage.fontSize || "16px",
            animation: "2s " + ("slideOut" === ww ? "textDisappear" : "textAppear")
          }
        }
        return uw ? (0, Kw.jsxs)("div", {
          className: "TopRightHelperBox",
          style: {
            ...Pw
          },
          children: [(0, Kw.jsx)("div", {
            className: "LeftSide",
            style: Uw,
            children: (0, Kw.jsx)(xw.b, {
              name: this.currMessage.icon,
              className: `fa-${this.currMessage.iconSizeMult||3}x HelperIcon`
            })
          }), (0, Kw.jsx)("div", {
            className: "RightSide",
            style: Fw,
            children: (0, Kw.jsx)("div", {
              className: "HelperText",
              style: Dw,
              children: this.currMessage.text
            })
          })]
        }) : null
      }
    }
    var Cw = Uw(4044),
      yw = Uw(9593),
      Rw = Uw(2865),
      Ow = Uw(12230),
      Tw = Uw(6373),
      Jw = Uw(472),
      Vw = Uw(459),
      rw = Uw(2789),
      Iw = Uw(2683);
    const Xw = -2;
    var Nw = Uw(38692),
      bw = Uw(1869);
    const wP = (ww, Pw) => (null === ww || void 0 === ww ? void 0 : ww.idx) === Pw ? ww.amount : null,
      PP = (ww, Pw) => {
        let Uw = ww,
          Fw = !1;
        for (const Dw of Pw) null !== Dw && (Fw = !0, Uw > 0 && (Uw -= Dw));
        return {
          displayedAmt: Uw,
          shown: !Fw || Uw > 0
        }
      };
    const UP = ww => {
      let {
        idx: Pw
      } = ww;
      return (0, bw.u)() ? null : (0, Kw.jsx)("div", {
        className: "HotbarItemNumber SmallTextBold",
        children: Pw < 9 ? Pw + 1 : 0
      })
    };

    function FP(ww) {
      let {
        idx: Pw,
        draggedInfo: Uw,
        specialItemInfo: Fw,
        craftFlyHoldbackInfo: Dw,
        ...uw
      } = ww;
      const jw = Pw === Xw ? Fw : null;
      return (0, Kw.jsx)(DP, {
        idx: Pw,
        draggedHeld: wP(Uw, Pw),
        specialHeld: wP(Fw, Pw),
        craftHeld: wP(Dw, Pw),
        specialName: null === jw || void 0 === jw ? void 0 : jw.name,
        specialAmount: null === jw || void 0 === jw ? void 0 : jw.amount,
        specialAttributes: null === jw || void 0 === jw ? void 0 : jw.attributes,
        ...uw
      })
    }
    const DP = (0, Dw.memo)((function(ww) {
      var Pw, Uw, Fw;
      let {
        idx: Dw,
        setHovered: uw,
        pointerDown: pw,
        pointerUp: ow,
        draggedHeld: Lw,
        specialHeld: tw,
        craftHeld: ew,
        specialName: Qw,
        specialAmount: Ew,
        specialAttributes: Zw,
        defaultIconB64: gw = null,
        variation: Ww,
        isSelected: nw = !1,
        hotbarHighlighted: sw = !1,
        hoverDisabled: aw = !1,
        showNumber: Aw = !1,
        showNewDot: lw = !1
      } = ww;
      const dw = (0, Iw.h)("inventory", (ww => Dw === Xw ? null : (0, Nw.i)(ww, Dw)));
      let Hw, qw, Mw, mw;
      if (Dw === Xw) void 0 !== Qw && (Hw = Qw, Mw = Ew, mw = Zw);
      else if (dw) {
        var fw;
        Hw = dw.name, qw = dw.icon, Mw = null !== (fw = dw.amount) && void 0 !== fw ? fw : 0, mw = dw.attributes
      }
      const Bw = null === (Pw = mw) || void 0 === Pw || null === (Uw = Pw.customAttributes) || void 0 === Uw ? void 0 : Uw.enchantmentTier,
        zw = (0, rw.j)(mw),
        {
          displayedAmt: Yw,
          shown: iw
        } = PP(Mw, [Lw, tw, ew]),
        kw = Hw && iw,
        xw = void 0 !== Ww && function(ww, Pw) {
          const {
            enchantable: Uw,
            salvageable: Fw
          } = hw.gameBridge.latest("stationItems");
          return "Enchanting Table" === ww ? !0 === Uw[Pw] : "Salvaging Table" === ww && !0 === Fw[Pw]
        }(Ww, Hw);
      return (0, Kw.jsxs)("div", {
        className: jw()("InvenItem", {
          Highlighted: kw && xw,
          Selected: nw,
          HotbarHighlighted: sw,
          HoverDisabled: aw
        }),
        onPointerEnter: () => {
          null === uw || void 0 === uw || uw(!0)
        },
        onPointerLeave: () => {
          null === uw || void 0 === uw || uw(!1)
        },
        onPointerDown: pw,
        onPointerUp: ow,
        "data-inven-idx": Dw,
        children: [kw && (0, Kw.jsx)(Sw.e, {
          itemName: null !== (Fw = qw) && void 0 !== Fw ? Fw : Hw,
          amount: Yw,
          enchantmentTier: Bw,
          bar: zw
        }), kw && lw && (0, Kw.jsx)("div", {
          className: "InvenItemNewDot"
        }), Aw && (0, Kw.jsx)(UP, {
          idx: Dw
        }), gw && !kw && (0, Kw.jsx)("div", {
          className: "InvenItemUnfilled",
          style: {
            backgroundImage: `url(${gw})`
          }
        })]
      })
    }));
    var uP = Uw(12035),
      jP = Uw(41801);

    function pP(ww) {
      var Pw, Uw, Fw, uw;
      let {
        slotIdx: pw
      } = ww;
      const tw = (0, Iw.h)("hotbar", (ww => {
          var Pw;
          return null !== (Pw = ww.items[pw]) && void 0 !== Pw ? Pw : null
        })),
        ew = (0, Iw.h)("hotbar", (ww => ww.ammo)),
        [Qw, hw] = (0, Dw.useState)(!1),
        Ew = (0, Dw.useRef)(null),
        [Zw, gw] = (0, Dw.useState)(null),
        [Ww, nw] = (0, Dw.useState)(null),
        sw = (0, aw.f)("maxAuraLevel"),
        Aw = (0, Tw.g)(),
        lw = (0, Cw.e)(),
        dw = (0, Dw.useCallback)((() => {
          if (clearTimeout(Ew.current), tw) {
            var ww, Pw, Uw, Fw;
            const pw = tw.displayName,
              ow = [],
              Lw = Array.isArray(pw) ? pw : [pw],
              Kw = {
                fontStyle: null !== (ww = tw.attributes.customAttributes) && void 0 !== ww && ww.author ? "italic" : "normal"
              };
            for (const ww of Lw) ww.str ? ow.push(ww) : ow.push({
              str: ww,
              style: Kw
            });
            if (null !== (Pw = tw.attributes.customAttributes) && void 0 !== Pw && Pw.enchantments) {
              ow.push(" ");
              const ww = Object.entries(tw.attributes.customAttributes.enchantments).sort(((ww, Pw) => Pw[1] - ww[1])),
                Pw = tw.attributes.customAttributes.enchantmentData;
              for (const [Uw, Fw] of ww) {
                var Dw, uw;
                const ww = null !== (Dw = null === Pw || void 0 === Pw || null === (uw = Pw[Uw]) || void 0 === uw ? void 0 : uw.icon) && void 0 !== Dw ? Dw : `${Uw} Enchantment`;
                var jw;
                if (Fw < 4)
                  for (let Pw = 0; Pw < Fw; Pw++) ow.push({
                    icon: ww,
                    style: {
                      fontSize: "1.5em"
                    }
                  });
                else ow.push({
                  icon: ww,
                  style: {
                    fontSize: "1.5em"
                  }
                }), ow.push(null !== (jw = (0, Jw.I)(Fw)) && void 0 !== jw ? jw : Fw.toString())
              }
            }
            gw(ow), nw(null !== (Uw = null === (Fw = tw.attributes.customAttributes) || void 0 === Fw ? void 0 : Fw.enchantmentTier) && void 0 !== Uw ? Uw : null)
          } else gw(null), nw(null);
          hw(!0), lw();
          const pw = null === tw || void 0 === tw ? void 0 : tw.attributes.customAttributes;
          void 0 === (null === pw || void 0 === pw ? void 0 : pw.shotsLeft) && (Ew.current = setTimeout((() => {
            hw(!1)
          }), 2e3))
        }), [null === tw || void 0 === tw ? void 0 : tw.name, pw, null === tw || void 0 === tw ? void 0 : tw.instance, null === tw || void 0 === tw ? void 0 : tw.displayName]);
      (0, Dw.useEffect)((() => (dw(), () => {
        clearTimeout(Ew.current), hw(!1)
      })), [null === tw || void 0 === tw ? void 0 : tw.name, pw, null === tw || void 0 === tw ? void 0 : tw.instance, dw]);
      const Hw = null === tw || void 0 === tw || null === (Pw = tw.attributes.customAttributes) || void 0 === Pw ? void 0 : Pw.shotsLeft,
        qw = void 0 === Hw ? null : (0, Kw.jsx)("div", {
          className: "SelectedItemShotsLeft",
          children: `${Hw}|${tw.requiresAmmo?`${ew}x${tw.clipSize}`:tw.clipSize}`
        }),
        Mw = (0, uP.m)();
      (0, ow.i)(jP.b, lw);
      const mw = tw && null !== (Uw = null === (Fw = (0, jP.e)()) || void 0 === Fw ? void 0 : Fw(tw)) && void 0 !== Uw ? Uw : null;
      return (0, Kw.jsx)(Kw.Fragment, {
        children: Qw && tw && !Mw.showing && !Aw ? (0, Kw.jsxs)("div", {
          className: jw()("SelectedItemName SmallTextBold", {
            NoAuraBar: 0 === sw,
            Enchanted: null !== Ww
          }),
          style: {
            "--enchantmentColour": null !== (uw = Jw.tb[Ww]) && void 0 !== uw ? uw : Jw.tb.None,
            "--duration": Ww ? (0, Jw.mb)(Ww) + "s" : void 0
          },
          children: [mw, null === mw && Ww && (0, Kw.jsxs)("div", {
            className: "SelectedItemNameGradient",
            children: [(0, Kw.jsx)(Lw.d, {
              text: Zw
            }), qw]
          }), null === mw && (0, Kw.jsxs)("div", {
            className: "SelectedItemNameNormal",
            children: [(0, Kw.jsx)(Lw.d, {
              text: Zw
            }), qw]
          })]
        }) : null
      })
    }
    let oP = 0;

    function LP() {
      return oP += 1, oP
    }

    function KP(ww, Pw) {
      let Uw = 0;
      for (const Fw of ww) "ingredient" !== Fw.kind && Fw.gK === Pw && (Uw += Fw.amount);
      return Uw > 0 ? {
        idx: Pw,
        amount: Uw
      } : null
    }

    function tP(ww) {
      var Pw, Uw;
      let {
        anim: Fw,
        onComplete: uw
      } = ww;
      const pw = null !== (Pw = Fw.delayMs) && void 0 !== Pw ? Pw : 0,
        ow = null !== (Uw = Fw.durationMs) && void 0 !== Uw ? Uw : 350,
        [Lw, tw] = (0, Dw.useState)(Fw.from),
        [ew, Qw] = (0, Dw.useState)(0 === pw),
        [hw, Ew] = (0, Dw.useState)(!1),
        Zw = (0, Dw.useRef)(!1);
      return (0, Dw.useEffect)((() => {
        let ww, Pw;
        const Uw = () => {
            Zw.current = !0, Qw(!0), ww = requestAnimationFrame((() => {
              Pw = requestAnimationFrame((() => {
                tw({
                  x: Fw.to.x,
                  y: Fw.to.y
                }), Ew(!0)
              }))
            }))
          },
          Dw = Zw.current ? 0 : pw;
        let jw;
        Dw > 0 ? jw = setTimeout(Uw, Dw) : Uw();
        const Lw = setTimeout((() => {
          uw(Fw.id)
        }), Dw + ow + 50);
        return () => {
          clearTimeout(jw), cancelAnimationFrame(ww), cancelAnimationFrame(Pw), clearTimeout(Lw)
        }
      }), [Fw.id, Fw.to.x, Fw.to.y, uw, pw, ow]), (0, Kw.jsx)("div", {
        className: jw()("CraftItemFlyAnimation", {
          Ingredient: "ingredient" === Fw.kind,
          Waiting: !ew,
          Arrived: hw
        }),
        style: {
          left: Lw.x,
          top: Lw.y,
          "--fly-duration": `${ow}ms`
        },
        children: (0, Kw.jsx)(Sw.e, {
          itemName: Fw.itemName,
          amount: Fw.amount
        })
      })
    }
    var eP = Uw(1392),
      QP = Uw(1409),
      hP = Uw(797),
      EP = Uw(6304),
      ZP = Uw(6312);
    var gP = Uw(12414),
      WP = Uw(12400),
      nP = Uw(12383),
      sP = Uw(4447),
      aP = Uw(12379),
      AP = Uw(1448);
    const lP = "--touch-hotbar-moved-keys-reach";

    function dP(ww) {
      var Pw, Uw, Fw;
      const Dw = ww.documentElement,
        uw = Dw.classList,
        jw = null === (Pw = ww.querySelector(".HotBarContainer.Touch .TouchInventoryKeys")) || void 0 === Pw ? void 0 : Pw.closest(".BottomMiddleElements"),
        pw = ww.querySelector(".EntireInventoryWrapper"),
        ow = null === pw || void 0 === pw ? void 0 : pw.querySelector(".Inventory");
      if (!uw.contains("TouchHotbar") || !uw.contains("TouchHotbarKeysAbove") || !aP.o.some((ww => uw.contains(ww))) || null === jw || void 0 === jw || !jw.classList.contains("TouchInventoryOpen") || !pw || !ow || !1 !== (null === (Uw = ww.defaultView) || void 0 === Uw || null === (Fw = Uw.matchMedia) || void 0 === Fw ? void 0 : Fw.call(Uw, AP.g).matches)) return void Dw.style.removeProperty(lP);
      const Lw = Dw.style.getPropertyValue(lP);
      Dw.style.setProperty(lP, "0px");
      const Kw = ow.getBoundingClientRect();
      if (0 === Kw.width) return void("" === Lw ? Dw.style.removeProperty(lP) : Dw.style.setProperty(lP, Lw));
      const tw = Array.from(jw.querySelectorAll(".HotBarContainer.Touch .TouchInventoryKey")),
        ew = tw.filter((ww => ww.hasAttribute("data-pressing"))).map((ww => {
          const Pw = ww.style.transform;
          return ww.style.transform = "none", {
            key: ww,
            own: Pw
          }
        })),
        Qw = tw.map(nP.h).filter((ww => null !== ww));
      for (const {
          key: hw,
          own: Ew
        }
        of ew) hw.style.transform = Ew;
      Dw.style.setProperty(lP, `${function(ww,Pw,Uw){const Fw=ww.filter((ww=>ww.left<Pw.right+aP.e&&ww.right>Pw.left-aP.e));if(0===Fw.length)return 0;const Dw=Math.min(...Fw.map((ww=>ww.top)));return Math.max(0,Math.ceil(Uw-Dw))}(Qw,Kw,pw.getBoundingClientRect().bottom)}px`)
    }
    var HP = Uw(1604),
      qP = Uw(38736),
      MP = Uw(38704),
      mP = Uw(4349);
    const fP = new Set(["inventory", "ironChestPasskeyInput"]);
    var BP = Uw(6568),
      zP = Uw(2887),
      YP = Uw(6955);
    const SP = Object.keys({
        idx: !0,
        name: !0,
        attributes: !0,
        amount: !0
      }),
      iP = Object.keys({
        draggedInfo: !0,
        specialItemInfo: !0,
        setHovered: !0,
        pointerDown: !0,
        pointerUp: !0,
        variation: !0,
        craftFlyAnims: !0
      });
    let kP = null;

    function xP() {
      var ww, Pw;
      return null !== (ww = null === (Pw = kP) || void 0 === Pw ? void 0 : Pw.state) && void 0 !== ww ? ww : null
    }

    function GP(ww) {
      if (!(0, YP.b)()) return void Qw.l.Kt("inventoryDraggedItemUpdated", ww);
      const Pw = function(ww) {
          return iP.flatMap((Pw => {
            if ("draggedInfo" !== Pw && "specialItemInfo" !== Pw) return [ww[Pw]];
            const Uw = ww[Pw];
            return [Uw, ...SP.map((ww => null === Uw || void 0 === Uw ? void 0 : Uw[ww]))]
          }))
        }(ww),
        Uw = null === kP || (Fw = kP.key, Dw = Pw, !Fw.every(((ww, Pw) => Object.is(ww, Dw[Pw]))));
      var Fw, Dw;
      kP = {
        state: ww,
        key: Pw
      }, Uw && Qw.l.Kt("inventoryDraggedItemUpdated", ww)
    }

    function vP() {
      kP = null
    }
    var CP = Uw(6950);
    const yP = (0, Dw.memo)((function() {
        (0, CP.m)();
        const [ww, Pw] = (0, Dw.useState)(0), Uw = (0, aw.n)("useFullInventory"), Fw = (0, aw.f)("highlightedHotbarSlots"), {
          isTouchScreen: uw,
          deathScreenShown: pw
        } = (0, sw.p)(["isTouchScreen", "deathScreenShown"]), Lw = (0, eP.k)(), tw = null !== Lw && "inventory" !== Lw, ew = (0, zP.d)(), Ew = function(ww, Pw, Uw) {
          return ww && !Pw && !Uw
        }(pw, ew, (0, BP.h)()), Zw = (0, gP.g)(ew), gw = uw && "above" === Zw;
        ! function(ww, Pw, Uw) {
          (0, Dw.useLayoutEffect)((() => {
            const Fw = document.documentElement.classList;
            return ww && (Fw.add("TouchHotbar"), Fw.toggle("TouchHotbarKeysAbove", "above" === Pw), Fw.toggle("TouchHotbarBagOnly", "bagOnly" === Pw), Fw.toggle("TouchHotbarHasBag", Uw)), (0, EP.j)(), Qw.l.Kt(ZP.b), () => {
              Fw.remove("TouchHotbar", "TouchHotbarKeysAbove", "TouchHotbarBagOnly", "TouchHotbarHasBag"), (0, EP.j)(), Qw.l.Kt(ZP.b)
            }
          }), [ww, Pw, Uw])
        }(uw, Zw, Uw);
        const [Ww, nw] = (0, yw.e)("changedHotbarUsingNumkeys", !0), Aw = (0, Iw.h)("hotbar", (ww => ww.selectedSlot)), lw = null !== Aw && void 0 !== Aw ? Aw : ww, dw = (0, Tw.j)(), Hw = (0, Cw.e)(), qw = (0, Dw.useRef)((0, YP.b)() ? xP() : null), Mw = (0, ow.m)("pointerLockUpdate", Boolean(document.pointerLockElement));
        (0, ow.i)("inventoryDraggedItemUpdated", (ww => {
          qw.current = ww, Hw()
        })), (0, Dw.useEffect)((() => {
          const ww = (0, YP.b)() ? xP() : null;
          ww !== qw.current && (qw.current = ww, Hw())
        }), [Hw]), (0, Iw.c)("hotbarScrolled", (ww => {
          null === Aw && fw(ww)
        })), (0, Iw.c)("hotbarSlotRequested", (ww => {
          mw(ww), nw(!1)
        })), (0, Iw.c)("numberKeyPressed", (() => {
          nw(!1)
        })), (0, Iw.c)("hotbarDropRequested", (ww => {
          if (dw) return;
          const Pw = hw.gameBridge.latest("hotbar").items[lw];
          if (Pw) {
            var Uw;
            const Fw = ww && null !== (Uw = Pw.amount) && void 0 !== Uw ? Uw : 1;
            hw.gameBridge.send("removeInventoryItem", {
              slot: lw,
              amount: Fw,
              drop: !0
            })
          }
        }));
        const mw = ww => {
            hw.gameBridge.send("selectHotbarSlot", ww), Pw(ww)
          },
          fw = ww => {
            dw || mw((lw + ww + hP.m) % hP.m)
          };
        let Bw, zw = null,
          Yw = null,
          Sw = ww => ww => {},
          iw = ww => Pw => {
            dw || mw(ww)
          },
          kw = ww => ww => {},
          xw = [];
        if (ew) {
          var Gw;
          const ww = qw.current;
          if (null === ww || void 0 === ww || !ww.setHovered) return (0, Kw.jsx)("div", {
            className: jw()("HotBarContainer", {
              Touch: uw,
              KeysAbove: gw
            }),
            children: (0, Kw.jsx)("div", {
              className: "HotBar"
            })
          });
          zw = ww.draggedInfo, Yw = ww.specialItemInfo, Sw = ww.setHovered, iw = ww.pointerDown, kw = ww.pointerUp, Bw = ww.variation, xw = null !== (Gw = ww.craftFlyAnims) && void 0 !== Gw ? Gw : []
        }
        return (0, Kw.jsxs)("div", {
          className: jw()("HotBarContainer", {
            Touch: uw,
            PopupOpen: uw && tw,
            KeysAbove: gw
          }),
          children: [(0, Kw.jsxs)("div", {
            className: jw()("HotBar", {
              HoverDisabled: Mw
            }),
            children: [uw && (0, Kw.jsx)(RP, {
              useFullInventory: Uw,
              inventoryOpen: ew,
              bagHidden: Ew
            }), !uw && (0, Kw.jsxs)(Kw.Fragment, {
              children: [(0, Kw.jsx)("div", {
                className: "HotBarEndRoom"
              }), (0, Kw.jsx)("div", {
                className: "HotBarFiller"
              })]
            }), (0, Kw.jsx)("div", {
              className: "HotBarGameItemsContainer",
              children: new Array(10).fill(0).map(((ww, Pw) => (0, Kw.jsx)(FP, {
                idx: Pw,
                draggedInfo: zw,
                specialItemInfo: Yw,
                craftFlyHoldbackInfo: KP(xw, Pw),
                setHovered: Sw(Pw),
                pointerDown: iw(Pw),
                pointerUp: kw(Pw),
                variation: Bw,
                isSelected: Pw === lw,
                hotbarHighlighted: !0 === (null === Fw || void 0 === Fw ? void 0 : Fw.includes(Pw)),
                hoverDisabled: Mw,
                showNumber: Ww && !uw
              }, Pw)))
            }), !uw && (0, Kw.jsxs)(Kw.Fragment, {
              children: [(0, Kw.jsx)("div", {
                className: "HotBarFiller"
              }), (0, Kw.jsxs)("div", {
                className: jw()("HotBarBagStack", {
                  NoBag: !Uw
                }),
                children: [(0, Kw.jsx)(OP, {
                  holdingItem: null !== zw
                }), (0, Kw.jsx)("div", {
                  className: jw()("HotBarItem ButtonHotBarItem BagButtonHotBarItem", {
                    HiddenButtonHotBarItem: !Uw || Ew
                  }),
                  onPointerDown: () => {
                    eP.b.toggleDialog("inventory")
                  },
                  children: (0, Kw.jsx)(JP, {})
                })]
              })]
            })]
          }), (0, Kw.jsx)(pP, {
            slotIdx: lw
          })]
        })
      })),
      RP = (0, Dw.memo)((function(ww) {
        let {
          useFullInventory: Pw,
          inventoryOpen: Uw,
          bagHidden: Fw
        } = ww;
        const uw = (0, aw.f)("maxAuraLevel"),
          pw = (0, Dw.useRef)(null),
          ow = (0, Tw.i)(),
          Lw = (0, Ow.e)() && !ow;
        return function(ww, Pw, Uw) {
            (0, Dw.useLayoutEffect)((() => (document.documentElement.classList.toggle("TouchHotbarHasShop", Pw), Qw.l.Kt(ZP.b), () => {
              document.documentElement.classList.remove("TouchHotbarHasShop")
            })), [Pw]), (0, Dw.useLayoutEffect)((() => {
              const Pw = ww.current.closest(".BottomMiddleElements");
              return Pw.classList.toggle("TouchInventoryOpen", Uw), () => {
                Pw.classList.remove("TouchInventoryOpen")
              }
            }), [ww, Uw])
          }(pw, Lw, Uw), (0, WP.e)(pw, Lw, Uw),
          function(ww, Pw) {
            (0, Dw.useLayoutEffect)((() => {
              if (!Pw || !ww.current) return;
              const Uw = new ResizeObserver((() => {
                pw()
              }));
              let Fw = null;
              const Dw = () => {
                const ww = document.querySelector(".EntireInventoryWrapper .Inventory");
                return ww && ww !== Fw && (Fw = ww, Uw.observe(ww)), null !== ww
              };
              let uw = null,
                jw = 0;
              const pw = () => {
                uw ??= requestAnimationFrame((() => {
                  uw = null;
                  const ww = Dw();
                  dP(document), !ww && ++jw < 60 && pw()
                }))
              };
              Dw(), dP(document), pw(), Uw.observe(ww.current), window.addEventListener("resize", pw);
              const ow = [(0, Qw.o)(sP.f, pw), (0, Qw.o)(ZP.b, pw)];
              return () => {
                Uw.disconnect(), window.removeEventListener("resize", pw);
                for (const ww of ow) ww();
                null !== uw && cancelAnimationFrame(uw), document.documentElement.style.removeProperty(lP)
              }
            }), [ww, Pw])
          }(pw, Uw), (0, Kw.jsxs)("div", {
            ref: pw,
            className: jw()("TouchInventoryKeys", {
              NoAuraBar: 0 === uw,
              InventoryOpen: Uw
            }),
            children: [(0, Kw.jsx)(OP, {
              touchKey: !0
            }), (0, Kw.jsx)("div", {
              className: jw()("TouchInventoryKey BagKey", {
                Hidden: !Pw,
                HiddenByDeathScreen: Fw
              }),
              ...HP.h,
              children: (0, Kw.jsx)(JP, {
                touchKey: !0
              })
            })]
          })
      })),
      OP = (0, Dw.memo)((function(ww) {
        var Pw, Uw;
        let {
          touchKey: Fw = !1,
          holdingItem: Dw = !1
        } = ww;
        const uw = (0, Ow.e)(),
          pw = (0, Tw.i)(),
          ow = (0, qP.e)(),
          Lw = Fw && null !== (Pw = null === ow || void 0 === ow ? void 0 : ow.opens) && void 0 !== Pw ? Pw : null;
        return (0, Kw.jsx)("div", {
          className: Fw ? jw()("TouchInventoryKey ShopKey", {
            Hidden: !uw || pw,
            ShopKeyGlow: null !== Lw
          }) : jw()("HotBarItem ButtonHotBarItem", {
            HiddenButtonHotBarItem: !uw
          }),
          ...Fw ? HP.h : {},
          children: (0, Kw.jsx)(Rw.e, {
            icon: (0, Jw.lc)(),
            noaAction: "OpenShop",
            touchPressOn: "pointerdown",
            onClick: () => {
              Dw || (null !== Lw ? Qw.l.Kt(MP.h, Lw) : uw && eP.b.openPage(Vw.p.SHOP))
            },
            showTouchTutorialPubSubId: "showShopTouchTutorial",
            showRedDotPubSubId: "showShopIconRedDot",
            goldDot: null !== (Uw = null === ow || void 0 === ow ? void 0 : ow.goldDot) && void 0 !== Uw ? Uw : null,
            touchIconPosition: "topleft"
          })
        })
      }));

    function cP(ww) {
      let {
        player: Pw
      } = ww;
      return Pw.some((ww => null !== ww && Jw.Sc.includes(ww.name)))
    }

    function TP(ww) {
      ww.creative || Aw.h.getItem("LogInInventoryRedDotTutorialComplete") || (cP(ww) ? (Qw.l.Kt("RedDotOpenInventoryIcon", !0), Qw.l.Kt("TouchTutorialOpenInventoryIcon", !0)) : (Qw.l.Kt("RedDotOpenInventoryIcon", !1), Qw.l.Kt("TouchTutorialOpenInventoryIcon", !1)))
    }
    const JP = (0, Dw.memo)((function(ww) {
      let {
        touchKey: Pw = !1
      } = ww;
      return (0, Dw.useEffect)((() => {
        (0, Tw.c)() || TP(hw.gameBridge.latest("inventory"))
      }), []), (0, Iw.c)("inventory", (ww => {
        (0, Tw.c)() || TP(ww)
      })), (0, ow.i)("appManagerUpdated|menuStack", (ww => {
        "inventory" === (0, QP.n)(ww) && !(0, Tw.c)() && cP(hw.gameBridge.latest("inventory")) && (Aw.h.setItem("LogInInventoryRedDotTutorialComplete", !0), Qw.l.Kt("RedDotOpenInventoryIcon", !1), Qw.l.Kt("TouchTutorialOpenInventoryIcon", !1))
      })), Pw ? (0, Kw.jsx)(Rw.e, {
        icon: "backpack",
        noaAction: "OpenInventory",
        touchPressOn: "pointerdown",
        onClick: () => {
          eP.b.toggleDialog("inventory")
        },
        showRedDotPubSubId: "RedDotOpenInventoryIcon",
        showTouchTutorialPubSubId: "TouchTutorialOpenInventoryIcon",
        touchIconPosition: "topleft"
      }) : (0, Kw.jsx)("div", {
        className: "HotBarButton",
        onPointerDown: () => {
          eP.b.toggleDialog("inventory")
        },
        children: (0, Kw.jsx)(Rw.e, {
          icon: "backpack",
          noaAction: "OpenInventory",
          onPointerDown: ww => {
            eP.b.toggleDialog("inventory"), ww.stopPropagation()
          },
          showRedDotPubSubId: "RedDotOpenInventoryIcon",
          showTouchTutorialPubSubId: "TouchTutorialOpenInventoryIcon",
          touchIconPosition: "topleft"
        })
      })
    }));
    var VP = Uw(5896),
      rP = Uw(1885);
    const IP = (0, rP.i)((ww => ww.PadSneakChip));

    function XP(ww) {
      const [Pw, Uw, Fw] = function(ww) {
        const Pw = parseInt(ww.substring(1), 16),
          Uw = (Pw >> 16) / 255,
          Fw = (Pw >> 8 & 255) / 255,
          Dw = (255 & Pw) / 255,
          uw = Math.max(Uw, Fw, Dw),
          jw = Math.min(Uw, Fw, Dw),
          pw = (uw + jw) / 2,
          ow = uw - jw;
        if (0 === ow) return [0, 0, pw];
        const Lw = ow / (1 - Math.abs(2 * pw - 1));
        let Kw;
        Kw = uw === Uw ? (Fw - Dw) / ow % 6 : uw === Fw ? (Dw - Uw) / ow + 2 : (Uw - Fw) / ow + 4;
        return [(60 * Kw + 360) % 360, Lw, pw]
      }(ww), Dw = 0 === Uw ? 0 : Math.min(.6, Uw + .03), uw = Fw > .5 ? -1 : 1, jw = NP(Fw + .09 * uw);
      return {
        panel: ww,
        slot: bP(Pw, Dw, jw),
        slotSelected: bP(Pw, Dw, NP(jw + .2 * uw)),
        slotUnavailable: bP(Pw, Dw, NP(Fw + -.1 * uw))
      }
    }

    function NP(ww) {
      return Math.min(1, Math.max(0, ww))
    }

    function bP(ww, Pw, Uw) {
      const Fw = (1 - Math.abs(2 * Uw - 1)) * Pw,
        Dw = Fw * (1 - Math.abs(ww / 60 % 2 - 1)),
        uw = Uw - Fw / 2;
      let jw;
      return jw = ww < 60 ? [Fw, Dw, 0] : ww < 120 ? [Dw, Fw, 0] : ww < 180 ? [0, Fw, Dw] : ww < 240 ? [0, Dw, Fw] : ww < 300 ? [Dw, 0, Fw] : [Fw, 0, Dw], "#" + jw.map((ww => function(ww) {
        return Math.round(255 * ww).toString(16).padStart(2, "0")
      }(ww + uw))).join("")
    }
    var wU = Uw(4332),
      PU = Uw(38599),
      UU = Uw(38601);

    function FU() {
      (0, Dw.useEffect)((() => function(ww) {
        let Pw = arguments.length > 1 && void 0 !== arguments[1] ? arguments[1] : Date.now,
          Uw = null,
          Fw = -1 / 0,
          Dw = null;
        const uw = () => {
          Dw = null;
          const uw = (0, PU.d)((0, UU.d)());
          uw !== Uw && (Uw = uw, Fw = Pw(), ww(uw))
        };
        uw();
        const jw = (0, UU.j)((() => {
          null === Dw && (Dw = setTimeout(uw, Math.max(0, Fw + 500 - Pw())))
        }));
        return () => {
          jw(), null !== Dw && (clearTimeout(Dw), Dw = null)
        }
      }((ww => {
        hw.gameBridge.send("setServerCookie", {
          key: wU.c,
          value: ww
        })
      }))), [])
    }
    var DU = Uw(41808),
      uU = Uw.n(DU),
      jU = Uw(6968),
      pU = Uw(127),
      oU = Uw(833),
      LU = Uw(2162),
      KU = Uw(2296),
      tU = Uw(2608),
      eU = Uw(2879),
      QU = Uw(5552),
      hU = Uw(41815),
      EU = Uw(41848),
      ZU = Uw(1966);

    function gU(ww, Pw) {
      for (let Uw = 0; Uw < ww.length; Uw++)
        if (ww[Uw].identifier === Pw) return ww[Uw];
      return null
    }

    function WU(ww, Pw) {
      return null !== gU(ww, Pw)
    }
    var nU = Uw(6890),
      sU = Uw(1614);
    const aU = ["touchstart", "touchend", "touchcancel"];
    const AU = new class {
      constructor() {
        this.saved = null, this.touchesDown = 0, this.due = !1, this.settled = !1, this.countTouches = ww => {
          this.touchesDown = ww.touches.length, this.due && 0 === this.touchesDown && this.putBack()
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
          for (const ww of aU) window.addEventListener(ww, this.countTouches, {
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
          x: ww,
          y: Pw,
          viewportTop: Uw,
          viewportLeft: Fw
        } = this.saved, Dw = window.visualViewport;
        if (window.scrollX === ww && window.scrollY === Pw && Dw.offsetTop === Uw && Dw.offsetLeft === Fw || window.scrollTo(ww, Pw), this.settled) {
          this.saved = null, this.settled = !1;
          for (const ww of aU) window.removeEventListener(ww, this.countTouches, {
            capture: !0
          })
        }
      }
    };
    nU.e.onRelease((() => {
      AU.keyboardSettled()
    }));
    var lU = Uw(12147),
      dU = Uw(12145),
      HU = Uw(1182);

    function qU() {
      const {
        t: ww
      } = (0, lw.F)(), [Pw, Uw] = (0, Dw.useState)(!1), [Fw, uw] = (0, Dw.useState)(0), [pw, ow] = (0, Dw.useState)(null), Lw = (0, Dw.useRef)(null), tw = (0, Dw.useRef)(null), ew = (0, lU.s)(), Qw = (0, lU.r)();
      (0, Dw.useEffect)((() => {
        if (!Pw) return;
        const ww = ww => {
          var Pw;
          ww.target instanceof Node && null !== (Pw = Lw.current) && void 0 !== Pw && Pw.contains(ww.target) || Uw(!1)
        };
        return document.addEventListener("pointerdown", ww, {
          capture: !0,
          passive: !0
        }), () => {
          document.removeEventListener("pointerdown", ww, {
            capture: !0
          })
        }
      }), [Pw]), (0, Dw.useEffect)((() => {
        const ww = Fw - performance.now();
        if (!Pw || ww <= 0) return;
        const Uw = setTimeout((() => {
          uw(0)
        }), ww);
        return () => {
          clearTimeout(Uw)
        }
      }), [Pw, Fw]), (0, Dw.useLayoutEffect)((() => {
        var ww;
        const Uw = tw.current,
          Fw = Lw.current;
        if (!Pw || !Uw || !Fw) return void ow(null);
        const Dw = () => {
          const ww = Fw.getBoundingClientRect(),
            Pw = window.innerWidth - 8 - ww.left;
          Uw.style.maxWidth = `${Pw>=256?Pw:window.innerWidth-16}px`;
          const Dw = Math.max(8, Math.min(ww.left, window.innerWidth - 8 - Uw.offsetWidth));
          ow({
            above: ww.bottom + Uw.offsetHeight + 8 > window.innerHeight && ww.top > window.innerHeight - ww.bottom,
            shiftPx: Dw - ww.left
          })
        };
        Dw();
        const uw = "undefined" === typeof ResizeObserver ? null : new ResizeObserver(Dw);
        null === uw || void 0 === uw || uw.observe(null !== (ww = Fw.closest(".Chat")) && void 0 !== ww ? ww : Fw);
        const jw = (0, HU.n)(Dw);
        return () => {
          null === uw || void 0 === uw || uw.disconnect(), jw()
        }
      }), [Pw]);
      const hw = Fw > performance.now();
      return (0, Kw.jsxs)("div", {
        ref: Lw,
        className: "QuickChat",
        children: [(0, Kw.jsx)("button", {
          type: "button",
          className: jw()("QuickChatIconWrapper SmallTextLight", {
            Open: Pw
          }),
          "aria-label": ww("touchKeys:quickChat"),
          "aria-expanded": Pw,
          ...(0, ZU.f)((() => {
            Uw(!Pw), uw(dU.f.nextClaimMs())
          }), "pointerup"),
          children: (0, Kw.jsx)(xw.b, {
            name: "comment-smile",
            className: "QuickChatIcon"
          })
        }), Pw && (0, Kw.jsx)("div", {
          ref: tw,
          className: jw()("QuickChatMenu", {
            Above: null === pw || void 0 === pw ? void 0 : pw.above
          }),
          style: {
            left: (null === pw || void 0 === pw ? void 0 : pw.shiftPx) || void 0
          },
          role: "menu",
          children: ew.map(((ww, Pw) => (0, Kw.jsx)("button", {
            type: "button",
            role: "menuitem",
            className: jw()("QuickChatPhrase SmallTextLight", {
              Waiting: hw
            }),
            "data-replay-mask-text": void 0 !== Qw[dU.e[Pw]] || void 0,
            "aria-disabled": hw,
            ...(0, ZU.f)((() => {
              var Pw;
              dU.f.claim(performance.now()) ? (Uw(!1), null === (Pw = (0, KU.c)()) || void 0 === Pw || Pw.sendLine(ww)) : uw(dU.f.nextClaimMs())
            }), "pointerup"),
            children: (0, Kw.jsx)("span", {
              className: "QuickChatPhraseText",
              children: ww
            })
          }, dU.e[Pw])))
        })]
      })
    }
    var MU = Uw(38212),
      mU = Uw(41861),
      fU = Uw(4321);
    const BU = Uw(41970),
      zU = ["enter", "t", "/"];

    function YU() {
      var ww, Pw;
      (0, eU.c)();
      const Uw = null !== (ww = null === (Pw = (0, rP.h)()) || void 0 === Pw ? void 0 : Pw.getBoundButton("keyboardChannel")) && void 0 !== ww ? ww : null;
      return Uw ? (0, Kw.jsx)(tU.c, {
        className: "ChatInputChannelGlyph",
        glyph: Uw
      }) : null
    }

    function SU() {
      const {
        t: ww
      } = (0, lw.F)(), {
        isTouchScreen: Pw,
        isChatFoldedByPostMatch: Uw
      } = (0, sw.p)(["isTouchScreen", "isChatFoldedByPostMatch"]), Fw = (0, zP.d)(), uw = Pw && Fw, pw = (0, bw.u)(), [tw, ew] = (0, Dw.useState)(!1), Qw = (0, Dw.useRef)(tw), Ew = (0, Dw.useRef)(null), {
        messages: gw,
        reportedPlayers: Ww,
        channel: nw
      } = (0, QU.o)(), aw = (0, Dw.useRef)(0), Aw = (0, Dw.useRef)(""), dw = (0, Dw.useRef)(null);
      var Hw;
      Hw = dw, (0, Dw.useEffect)((() => {
        if (!(0, pU.isIOS)()) return;
        const ww = Hw.current;
        let Pw = null;
        const Uw = Uw => {
            const Fw = Uw.changedTouches[0];
            Pw = "none" === getComputedStyle(ww).pointerEvents ? {
              id: Fw.identifier,
              y: Fw.clientY
            } : null
          },
          Fw = Uw => {
            const Fw = Pw,
              Dw = Fw && gU(Uw.changedTouches, Fw.id);
            Dw && (Uw.preventDefault(), ww.scrollBy({
              top: Fw.y - Dw.clientY,
              behavior: "instant"
            }), Fw.y = Dw.clientY)
          };
        return ww.addEventListener("touchstart", Uw, {
          passive: !0
        }), ww.addEventListener("touchmove", Fw, {
          passive: !1
        }), () => {
          ww.removeEventListener("touchstart", Uw), ww.removeEventListener("touchmove", Fw)
        }
      }), [Hw]);
      const [qw, Mw] = (0, Dw.useState)(!1), [fw, Bw] = (0, Dw.useState)(!1), zw = (0, Dw.useRef)(qw), Yw = (0, Dw.useRef)(null), Sw = (0, Dw.useRef)(!1), iw = (0, Dw.useRef)(null), kw = (0, Dw.useRef)(null), Gw = (0, Dw.useRef)(null), vw = (0, Dw.useRef)(Ow);
      vw.current = Ow;
      const Cw = (0, Zw.h)();

      function yw() {
        Qw.current = !1, ew(!1), kw.current.blur()
      }

      function Rw(ww) {
        zw.current = ww, Mw(ww)
      }

      function Ow() {
        const ww = kw.current.value;
        kw.current.value = "", Tw(ww)
      }

      function Tw(ww) {
        (0, QU.l)(ww), (0, MU.l)(), aw.current = 0, Rw(!1)
      }

      function Vw(ww, Pw) {
        0 === aw.current && (Aw.current = kw.current.value);
        const Uw = (0, QU.k)(aw.current + ww, Pw);
        aw.current = Uw.stepsBack, kw.current.value = 0 === Uw.stepsBack ? Aw.current : Uw.text, setTimeout((() => {
          kw.current && kw.current.setSelectionRange(-1, -1)
        }), 0)
      }

      function rw() {
        let ww = arguments.length > 0 && void 0 !== arguments[0] && arguments[0];
        dw.current && (!ww && zw.current || (dw.current.scrollTop = 1e5))
      }
      return (0, jU.d)(!0, tw, "ChatComponent", !0), (0, Dw.useEffect)((() => ((0, MU.u)(tw), () => {
          (0, MU.u)(!1)
        })), [tw]), (0, mU.d)(), (0, ow.i)("appManagerUpdated|menuStack", (() => {
          (0, LU.u)() && ew(!1)
        })), (0, Dw.useEffect)((() => {
          kw.current.addEventListener("blur", (ww => {
            if (null === kw.current) return;
            Array.from(document.querySelectorAll(":hover")).some((ww => ww.classList.contains("ChatInputChannel") || ww.classList.contains("ChatMsgSelectWrapper"))) || ((0, pU.isMobile)() && Qw.current && "" !== kw.current.value && vw.current(), ew(!1))
          }));
          const ww = ww => {
            Ew.current.contains(ww.target) || (0, KU.l)(ww.target) || ew(!1)
          };
          document.addEventListener("touchstart", ww, {
            capture: !0
          });
          const Pw = ww => {
            (0, EU.i)(ww.target) && (Qw.current = !1, ew(!1))
          };
          document.addEventListener("mousedown", Pw, {
            capture: !0
          });
          const Uw = () => {
              clearTimeout(Yw.current), Rw(!0)
            },
            Fw = () => {
              clearTimeout(Yw.current), Yw.current = setTimeout((() => {
                Rw(!1), rw()
              }), 4e3)
            },
            Dw = () => {
              document.pointerLockElement ? (ew(!1), Bw(!0), Sw.current = !1, Rw(!1), rw()) : Bw(!1)
            };
          dw.current.addEventListener("pointermove", (ww => {
            "touch" === ww.pointerType || Sw.current || document.pointerLockElement || (Sw.current = !0, clearTimeout(Yw.current))
          })), dw.current.addEventListener("pointerleave", (ww => {
            "touch" !== ww.pointerType && (Sw.current = !1, zw.current && Fw())
          })), dw.current.addEventListener("pointerdown", (ww => {
            "touch" === ww.pointerType || document.pointerLockElement || (Sw.current = !0, Uw())
          })), dw.current.addEventListener("wheel", (ww => {
            document.pointerLockElement || ww.deltaY >= 0 && Math.abs(dw.current.scrollTop) < 1 || (Uw(), Sw.current || (Yw.current = setTimeout((() => {
              Rw(!1)
            }), 4e3)))
          }), {
            passive: !0
          }), dw.current.addEventListener("touchstart", Uw), dw.current.addEventListener("touchend", Fw), dw.current.addEventListener("touchcancel", Fw), document.addEventListener("pointerlockchange", Dw);
          const uw = ww => {
            if (Cw.shown && (Qw.current || ! function(ww) {
                if ((0, mw.isTypingInInput)()) return !0;
                const Pw = document.activeElement;
                return (Pw instanceof HTMLButtonElement || "button" === (null === Pw || void 0 === Pw ? void 0 : Pw.getAttribute("role"))) && ["Enter", " "].includes(ww.key)
              }(ww)) && !(0, fU.i)(eP.b.stack()) && !hw.gameBridge.latest("connectedGame").replay)
              if (Qw.current || !(0, LU.u)()) {
                if (Qw.current) {
                  if ("ArrowUp" === ww.code || "ArrowDown" === ww.code) return Vw("ArrowUp" === ww.code ? 1 : -1, !1), void ww.stopPropagation();
                  if ("Tab" === ww.code) return QU.d.selectNextChannel(), ww.stopPropagation(), void ww.preventDefault();
                  if (ww.ctrlKey && iU.includes(BU[ww.keyCode])) return ww.preventDefault(), void ww.stopPropagation()
                }
                if ([...zU, "esc"].includes(uU()(ww)))
                  if ("esc" !== uU()(ww)) {
                    if (!Qw.current || "/" !== uU()(ww)) {
                      if ("t" === uU()(ww)) {
                        if (Qw.current) return void ww.stopPropagation();
                        ww.preventDefault()
                      }
                      Qw.current && "" !== kw.current.value && vw.current(), ww.repeat || (Qw.current || "/" === uU()(ww) && (kw.current.value = "/", ww.preventDefault()), ew(!Qw.current))
                    }
                  } else Qw.current && (ew(!1), ww.stopPropagation());
                else Qw.current && ww.stopPropagation()
              } else zU.includes(uU()(ww)) && !(0, LU.I)() && (ww.preventDefault(), ww.stopPropagation(), (0, LU.g)(ww))
          };
          document.addEventListener("keydown", uw, {
            capture: !0
          });
          const jw = dw.current;
          let pw = !1;
          const ow = new ResizeObserver((() => {
              pw && (pw = !1, rw())
            })),
            Lw = () => {
              pw = !0, ow.unobserve(jw), ow.observe(jw)
            };
          iw.current = Lw;
          const Kw = new MutationObserver(Lw);
          return Kw.observe(jw, {
            childList: !0,
            subtree: !0
          }), () => {
            document.removeEventListener("keydown", uw, {
              capture: !0
            }), document.removeEventListener("touchstart", ww, {
              capture: !0
            }), document.removeEventListener("mousedown", Pw, {
              capture: !0
            }), document.removeEventListener("pointerlockchange", Dw), iw.current = null, Kw.disconnect(), ow.disconnect(), clearTimeout(Yw.current)
          }
        }), []), (0, KU.r)(kw, {
          open: () => {
            ew(!0)
          },
          close: () => {
            yw()
          },
          submit: () => {
            "" !== kw.current.value && Ow(), yw()
          },
          stepHistory: () => {
            Vw(1, !0)
          },
          sendLine: ww => {
            Tw(ww), yw()
          },
          selectNextChannel: () => {
            QU.d.selectNextChannel()
          }
        }), (0, Dw.useEffect)((() => {
          var ww;
          (Qw.current = tw, kw.current) && (tw ? (aw.current = 0, kw.current.focus()) : (kw.current.blur(), null === (ww = iw.current) || void 0 === ww || ww.call(iw)))
        }), [tw]),
        function(ww, Pw) {
          (0, Dw.useLayoutEffect)((() => {
            if (!Pw) return;
            nU.e.hold(), AU.keyboardUp();
            const Uw = ww.current.closest(".InGameHeaderAndChat"),
              Fw = (0, sU.d)((ww => {
                let {
                  top: Pw,
                  height: Fw
                } = ww;
                Uw.style.setProperty("--keyboard-top", `${Pw+Fw}px`)
              }));
            return () => {
              Fw(), Uw.style.removeProperty("--keyboard-top"), nU.e.release(), AU.keyboardDown()
            }
          }), [ww, Pw])
        }(Ew, tw && Pw), (0, Kw.jsx)(Kw.Fragment, {
          children: (0, Kw.jsxs)("div", {
            ref: Ew,
            className: jw()("Chat", {
              Chatting: tw,
              UnderTouchInventory: uw
            }),
            "data-camera-keeper": tw ? "" : void 0,
            children: [(0, Kw.jsx)("div", {
              ref: dw,
              className: jw()("ChatMessages", {
                HideScrollbar: !qw && !tw,
                NoScrolling: !(0, pU.isMobile)() && fw
              }),
              children: (0, Kw.jsx)(hU.c, {
                messages: gw,
                reportedPlayers: Ww
              })
            }), (Pw || Uw) && !tw && !uw && (0, Kw.jsxs)("div", {
              className: "ChatIcons",
              children: [(0, Kw.jsx)("button", {
                type: "button",
                className: "ChatIconWrapper SmallTextLight",
                "aria-label": ww("general:chat"),
                ...(0, ZU.f)((() => {
                  ew(!0), Gw.current.style.display = "flex", (0, pU.isIOS)() && kw.current.focus()
                }), "pointerup"),
                children: (0, Kw.jsx)(xw.b, {
                  name: "comment-dots",
                  className: "ChatIcon"
                })
              }), Pw && (0, Kw.jsx)(qU, {})]
            }), (0, Kw.jsxs)("div", {
              ref: Gw,
              className: "ChatInputWrapper",
              style: {
                display: "" + (tw ? "flex" : "none")
              },
              children: [nw && (0, Kw.jsx)("button", {
                type: "button",
                className: "ChatInputChannel",
                style: {
                  backgroundColor: nw.elementBgColor
                },
                onClick: ww => {
                  QU.d.selectNextChannel(), kw.current.focus()
                },
                children: (0, Kw.jsx)("span", {
                  className: "SmallTextBold",
                  children: (0, Kw.jsx)(Lw.d, {
                    text: nw.elementContent
                  })
                })
              }), nw && pw && (0, Kw.jsx)(YU, {}), (0, Kw.jsx)("input", {
                className: "ChatInput",
                maxLength: Jw.Tc,
                ref: kw,
                spellCheck: "false",
                autoComplete: "off",
                autoCorrect: "off",
                "aria-label": ww("general:chat"),
                placeholder: nw ? `${nw.channelName} Chat${"touchOnly"===(0,oU.d)()||pw?"":" [Tab]"}` : ""
              })]
            })]
          })
        })
    }
    const iU = ["W", "S", "D", "N", "T", "<tab>", "0", "1", "2", "3", "4", "5", "6", "7", "8", "9", "<page-up>", "<page-down>", "B", "O", "H", "J", "F", "G", "J", "M", "<enter>", "L", "K", "E", "P", "R", "O", "U"];
    var kU = Uw(4302),
      xU = Uw(4308),
      GU = Uw(41976),
      vU = Uw(7651);
    const CU = "AtFloatingSpot",
      yU = "--floating-stick-size";

    function RU(ww, Pw, Uw, Fw) {
      ww.style.display = "";
      const Dw = ww.offsetWidth,
        uw = ww.offsetHeight,
        jw = Math.min(Math.max((Pw.left + Pw.right) / 2 - Dw / 2, 8), window.innerWidth - 8 - Dw);
      let pw = Pw.top - Uw - uw;
      const ow = [...Fw].sort(((ww, Pw) => Pw.top - ww.top));
      for (const Lw of ow) jw < Lw.right && jw + Dw > Lw.left && pw < Lw.bottom && pw + uw > Lw.top && (pw = Lw.top - 8 - uw);
      return pw < 8 ? (ww.style.display = "none", null) : (ww.style.transform = `translate(${jw-Pw.left}px, ${pw-Pw.top}px)`, {
        left: jw,
        top: pw,
        right: jw + Dw,
        bottom: pw + uw
      })
    }

    function OU(ww) {
      const Pw = [];
      for (const Uw of document.querySelectorAll(ww)) {
        const ww = Uw.getBoundingClientRect();
        ww.width > 0 && "visible" === getComputedStyle(Uw).visibility && Pw.push(ww)
      }
      return Pw
    }

    function cU(ww, Pw) {
      return ww.clientX >= Pw.left - 8 && ww.clientX <= Pw.right + 8 && ww.clientY >= Pw.top - 8 && ww.clientY <= Pw.bottom + 8
    }
    var TU = Uw(12322);
    const JU = 1e3;
    class VU {
      constructor(ww) {
        this.deps = ww, this.phase = "idle", this.armTimer = null, this.suspended = !1
      }
      get locked() {
        return "locked" === this.phase
      }
      get offered() {
        return "armed" === this.phase || "ready" === this.phase
      }
      target(ww) {
        ww && "armed" === this.phase ? this.setPhase("ready") : ww || "ready" !== this.phase || this.setPhase("armed")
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
      hold(ww, Pw) {
        this.suspended || (this.offered ? Pw || this.setPhase("idle") : ww && "idle" === this.phase ? (this.setPhase("charging"), this.armTimer = setTimeout((() => {
          this.armTimer = null, this.onArm(), this.setPhase("armed")
        }), JU)) : ww || "charging" !== this.phase || this.setPhase("idle"))
      }
      onArm() {}
      setPhase(ww) {
        null !== this.armTimer && (clearTimeout(this.armTimer), this.armTimer = null);
        const Pw = this.phase;
        this.phase = ww, this.deps.onPhase(ww, Pw)
      }
    }
    const rU = 25 * Math.PI / 180,
      IU = 45 * Math.PI / 180;
    class XU extends VU {
      constructor() {
        super(...arguments), this.speed = 0, this.armedSpeed = 0
      }
      get lockedSpeed() {
        return this.armedSpeed
      }
      move(ww, Pw, Uw) {
        this.speed = Uw;
        const Fw = Math.hypot(ww, Pw),
          Dw = Fw > 0 ? Math.acos(Math.min(1, -Pw / Fw)) : Math.PI;
        this.hold(Fw >= .8 && Dw <= rU, Fw >= .5 && Dw <= IU)
      }
      onArm() {
        this.armedSpeed = this.speed
      }
    }
    var NU = Uw(4367);

    function bU(ww) {
      return ww.animate([{
        strokeDashoffset: 1
      }, {
        strokeDashoffset: 0
      }], {
        delay: 400,
        duration: 600,
        fill: "forwards"
      })
    }
    const wF = (0, Dw.forwardRef)((function(ww, Pw) {
      let {
        className: Uw
      } = ww;
      const Fw = "round" === (0, NU.mb)().hudShape;
      return (0, Kw.jsx)("svg", {
        className: Uw,
        viewBox: "0 0 100 100",
        preserveAspectRatio: "none",
        children: (0, Kw.jsx)("rect", {
          ref: Pw,
          x: "2",
          y: "2",
          width: "96",
          height: "96",
          rx: Fw ? 48 : 0,
          pathLength: 1
        })
      })
    }));
    var PF = Uw(1632);

    function UF(ww, Pw) {
      const Uw = (0, Dw.useRef)(Pw);
      Uw.current = Pw;
      const Fw = (0, Dw.useRef)(ww);
      Fw.current = ww, (0, Dw.useEffect)((() => {
        if (!ww) return;
        const Pw = ww => {
            Uw.current(ww)
          },
          Fw = () => {
            "hidden" === document.visibilityState && Pw({
              cause: "hidden"
            })
          },
          Dw = () => {
            Pw({
              cause: "blur"
            })
          };
        let uw = window.innerWidth;
        const jw = () => {
            const ww = window.innerWidth !== uw;
            uw = window.innerWidth, Pw({
              cause: "resize",
              widthChanged: ww
            })
          },
          pw = (0, PF.o)((ww => {
            let {
              keepsMovement: Uw
            } = ww;
            Pw({
              cause: "unlock",
              keepsMovement: Uw
            })
          }));
        return document.addEventListener("visibilitychange", Fw), window.addEventListener("blur", Dw), window.addEventListener("resize", jw), () => {
          pw(), document.removeEventListener("visibilitychange", Fw), window.removeEventListener("blur", Dw), window.removeEventListener("resize", jw)
        }
      }), [ww]), (0, Iw.c)("localPlayerAliveSet", (() => {
        Fw.current && Uw.current({
          cause: "aliveSet"
        })
      }))
    }

    function FF(ww, Pw) {
      const Uw = (0, Dw.useRef)(null),
        Fw = (0, Dw.useRef)(Pw);
      return Fw.current = Pw, (0, Dw.useEffect)((() => {
        if (!ww) return;
        const {
          create: Pw,
          elementRef: Dw,
          ringRef: uw,
          classPrefix: jw
        } = Fw.current, pw = {
          charging: `${jw}Charging`,
          armed: `${jw}Armed`,
          ready: `${jw}Ready`,
          locked: `${jw}Locked`
        };
        let ow = null;
        const Lw = Pw({
          onPhase: (ww, Pw) => {
            const Uw = Dw.current;
            if (null !== Uw) {
              for (const [Pw, Fw] of Object.entries(pw)) Uw.classList.toggle(Fw, Pw === ww);
              if ("charging" === ww) ow = bU(uw.current);
              else if ("idle" === ww) {
                var jw;
                null === (jw = ow) || void 0 === jw || jw.cancel(), ow = null
              }
              var Lw, Kw;
              if ("armed" === ww && "charging" === Pw && Fw.current.onArmed(), "ready" === ww && TU.h.play("lockReady"), "locked" === ww) TU.h.play("lockLocked"), null === (Lw = (Kw = Fw.current).onLocked) || void 0 === Lw || Lw.call(Kw);
              "locked" === Pw && Fw.current.onUnlocked()
            }
          }
        });
        return Uw.current = Lw, () => {
          Lw.cancel(), Uw.current = null
        }
      }), [ww]), UF(ww, (ww => {
        const Pw = Uw.current;
        if (null === Pw) return;
        const {
          keptBehindMovementPanels: Dw,
          resizeEnds: uw
        } = Fw.current;
        "unlock" === ww.cause && ww.keepsMovement && Dw || "resize" === ww.cause && !(uw && ww.widthChanged) ? Pw.suspendArming() : Pw.suspend()
      })), Uw
    }
    const DF = "data-joystick-tap";

    function uF(ww) {
      var Pw, Uw;
      const Fw = null === (Pw = (Uw = ww).closest) || void 0 === Pw ? void 0 : Pw.call(Uw, `[${DF}]`);
      return Fw instanceof HTMLElement ? Fw : null
    }
    class jF {
      constructor() {
        this.tap = null
      }
      get touchId() {
        var ww, Pw;
        return null !== (ww = null === (Pw = this.tap) || void 0 === Pw ? void 0 : Pw.id) && void 0 !== ww ? ww : null
      }
      land(ww, Pw) {
        null === this.tap && (this.tap = {
          key: ww,
          id: Pw.identifier,
          x: Pw.clientX,
          y: Pw.clientY
        }, (0, HP.j)(ww, !0))
      }
      slidFrom(ww) {
        const Pw = this.tap,
          Uw = Pw ? ww.find((ww => ww.identifier === Pw.id)) : void 0;
        return !Uw || Math.hypot(Uw.clientX - Pw.x, Uw.clientY - Pw.y) <= 12 ? null : (this.end(!1), {
          identifier: Pw.id,
          clientX: Pw.x,
          clientY: Pw.y
        })
      }
      end(ww) {
        const Pw = this.tap;
        Pw && (this.tap = null, (0, HP.j)(Pw.key, !1), ww && Pw.key.click())
      }
    }
    var pF = Uw(4444);

    function oF(ww, Pw, Uw) {
      const Fw = function(ww, Pw, Uw) {
        const Fw = Uw.map((Uw => ({
            left: Math.max(0, Uw.left),
            top: Math.max(0, Uw.top),
            right: Math.min(ww, Uw.right),
            bottom: Math.min(Pw, Uw.bottom)
          }))).filter((ww => ww.right > ww.left && ww.bottom > ww.top)),
          Dw = [...new Set([0, Pw, ...Fw.flatMap((ww => [ww.top, ww.bottom]))])].sort(((ww, Pw) => ww - Pw)),
          uw = [];
        for (let jw = 0; jw < Dw.length - 1; jw++) {
          const Pw = Dw[jw],
            Uw = Dw[jw + 1],
            pw = Fw.filter((ww => ww.top <= Pw && ww.bottom >= Uw)).map((ww => [ww.left, ww.right])).sort(((ww, Pw) => ww[0] - Pw[0]));
          let ow = 0;
          for (const [ww, Fw] of pw) ww > ow && uw.push({
            left: ow,
            top: Pw,
            right: ww,
            bottom: Uw
          }), ow = Math.max(ow, Fw);
          ow < ww && uw.push({
            left: ow,
            top: Pw,
            right: ww,
            bottom: Uw
          })
        }
        return uw
      }(ww, Pw, Uw);
      if (0 === Fw.length) return 'path("M0 0Z")';
      if (1 === Fw.length && 0 === Fw[0].left && 0 === Fw[0].top && Fw[0].right === ww && Fw[0].bottom === Pw) return "";
      const Dw = ww => Math.round(10 * ww) / 10;
      return `path("${Fw.map((ww=>`M${Dw(ww.left)} ${Dw(ww.top)}H${Dw(ww.right)}V${Dw(ww.bottom)}H${Dw(ww.left)}Z`)).join("")}")`
    }

    function LF(ww, Pw, Uw) {
      let Fw = arguments.length > 3 && void 0 !== arguments[3] ? arguments[3] : 16;
      const Dw = [],
        uw = 2 * Uw / Fw;
      for (let jw = 0; jw < Fw; jw++) {
        const Fw = Pw - Uw + jw * uw,
          pw = Fw + uw,
          ow = Math.min(Math.max(Pw, Fw), pw) - Pw,
          Lw = Math.sqrt(Math.max(0, Uw * Uw - ow * ow));
        Dw.push({
          left: ww - Lw,
          top: Fw,
          right: ww + Lw,
          bottom: pw
        })
      }
      return Dw
    }
    var KF = Uw(12354);

    function tF(ww) {
      const Pw = ww.getBoundingClientRect(),
        Uw = {
          left: Pw.left,
          top: Pw.top,
          right: Pw.right,
          bottom: Pw.bottom
        },
        Fw = (0, GU.g)(ww);
      if (Fw.whole) return [Uw];
      const Dw = function(ww) {
          const Pw = ww.right - ww.left,
            Uw = ww.bottom - ww.top,
            Fw = Math.min(Pw, Uw) / 2,
            Dw = (ww.left + ww.right) / 2,
            uw = (ww.top + ww.bottom) / 2;
          return Pw >= Uw ? [{
            left: ww.left + Fw,
            top: ww.top,
            right: ww.right - Fw,
            bottom: ww.bottom
          }, ...LF(ww.left + Fw, uw, Fw), ...LF(ww.right - Fw, uw, Fw)] : [{
            left: ww.left,
            top: ww.top + Fw,
            right: ww.right,
            bottom: ww.bottom - Fw
          }, ...LF(Dw, ww.top + Fw, Fw), ...LF(Dw, ww.bottom - Fw, Fw)]
        }(Uw),
        uw = Fw.keyBox;
      if (uw) {
        const ww = (Uw.left + Uw.right) / 2,
          Pw = (Uw.top + Uw.bottom) / 2;
        Dw.push({
          left: ww - uw.width / 2,
          top: Pw - uw.height / 2,
          right: ww + uw.width / 2,
          bottom: Pw + uw.height / 2
        })
      }
      return Dw
    }

    function eF(ww) {
      const Pw = ww.getBoundingClientRect();
      return 0 === Pw.width && 0 === Pw.height || "visible" !== getComputedStyle(ww).visibility ? [] : [(0, KF.r)(Pw, 44)]
    }

    function QF(ww, Pw) {
      (0, Dw.useEffect)((() => {
        const Uw = ww.current;
        if (!Pw || !Uw) return;
        const Fw = () => {
          const ww = Array.from(document.querySelectorAll(".TouchComponentsButtons .TouchKeyHit, .TouchInteractHit")),
            Pw = ww.find((ww => ww.classList.contains("TouchInteractHit")));
          Pw !== Dw && (Dw && uw.unobserve(Dw), Dw = Pw, Pw && uw.observe(Pw));
          const Fw = Array.from(document.querySelectorAll(sP.e)),
            jw = [...ww.flatMap((ww => tF(ww))), ...Fw.flatMap(eF)],
            pw = function(ww, Pw) {
              const Uw = Pw.map((Pw => ({
                left: Pw.left - ww.left,
                top: Pw.top - ww.top,
                right: Pw.right - ww.left,
                bottom: Pw.bottom - ww.top
              })));
              return oF(Math.ceil(ww.width), Math.ceil(ww.height), Uw)
            }(Uw.getBoundingClientRect(), jw);
          Uw.style.clipPath !== pw && (Uw.style.clipPath = pw)
        };
        let Dw;
        const uw = new ResizeObserver((() => {
          Fw()
        }));
        Fw(), uw.observe(Uw);
        const jw = Uw.closest(".InGameUi"),
          pw = new MutationObserver(Fw);
        jw && pw.observe(jw, {
          attributes: !0,
          attributeFilter: ["class", EU.g]
        });
        const ow = [(0, Qw.o)(ZP.b, Fw), (0, Qw.o)(sP.u, Fw), (0, Qw.o)(sP.f, Fw)];
        return () => {
          uw.disconnect(), pw.disconnect();
          for (const ww of ow) ww();
          Uw.style.clipPath = ""
        }
      }), [ww, Pw])
    }
    var hF = Uw(6878);

    function EF(ww) {
      let {
        onMove: Pw,
        mode: Uw,
        speedCurve: Fw,
        autorun: uw = !1,
        keys: jw
      } = ww;
      const pw = (0, Dw.useRef)(null),
        ow = (0, Dw.useRef)(null),
        Lw = (0, Dw.useRef)(null),
        tw = (0, Dw.useRef)(null),
        ew = (0, Dw.useRef)(null),
        Ew = (0, Dw.useRef)(null),
        Zw = (0, Dw.useRef)(new jF).current,
        gw = (0, Dw.useRef)(null),
        Ww = (0, Dw.useRef)(null),
        nw = (0, Dw.useRef)(null),
        aw = (0, Dw.useRef)(!1),
        Aw = (0, Dw.useRef)({
          clientX: 0,
          clientY: 0
        }),
        {
          t: dw
        } = (0, lw.F)(),
        Hw = (0, hF.w)(Uw),
        qw = (0, sw.p)(["notchSize"]).notchSize,
        Mw = qw.left,
        mw = (0, Dw.useRef)(16),
        fw = (0, pF.i)(),
        [Bw, zw, Yw] = "pinned" === Uw ? (0, NU.m)("joystick") : (0, NU.D)(fw.hudElements, "joystick"),
        Sw = "pinned" === Uw ? null : fw.hudSafe,
        iw = Math.max(hF.r, hF.v * Yw);
      QF(ow, "pinned" !== Uw);
      const kw = function(ww, Pw, Uw, Fw, uw) {
        const jw = (0, Dw.useRef)(null),
          pw = () => {
            clearInterval(jw.current), jw.current = null
          },
          ow = FF(ww, {
            create: ww => new XU(ww),
            elementRef: Pw,
            ringRef: Uw,
            classPrefix: "Autorun",
            keptBehindMovementPanels: !0,
            resizeEnds: !0,
            onArmed: uw,
            onLocked: () => {
              jw.current = setInterval((() => {
                hw.gameBridge.lookup("dropAhead", null) && (TU.h.play("autorunLedgeStop"), ow.current.cancel())
              }), 100)
            },
            onUnlocked: () => {
              pw(), Fw()
            }
          });
        return (0, Dw.useEffect)((() => pw), []), ow
      }(uw, Lw, gw, (() => {
        Vw(), Jw()
      }), (() => {
        Gw(), null === nw.current && kw.current.suspend()
      }));

      function Gw() {
        const ww = Lw.current.getBoundingClientRect();
        nw.current = RU(Ww.current, ww, 80, OU(`.TouchInventoryKey, .TouchSprintKey, ${sP.e}`)), aw.current = null !== nw.current && cU(Aw.current, nw.current)
      }

      function vw() {
        const {
          innerWidth: ww,
          innerHeight: Pw
        } = window, Uw = (0, sP.E)(Sw, ww, Pw, (0, sP.H)(qw, ww, Pw), mw.current);
        return {
          left: Uw[3],
          bottom: Uw[2]
        }
      }

      function Cw() {
        const {
          innerWidth: ww,
          innerHeight: Pw
        } = window, Uw = vw(), Fw = Mw * ww / 100 + Uw.left, Dw = pw.current.offsetHeight || Pw, uw = ((0, AP.k)(ww, Pw) ? hF.l : hF.h) + Uw.bottom;
        return {
          x: Math.min(ww - iw, Math.max(iw, Fw + hF.n + Bw * ww)),
          y: Math.min(Dw - iw, Math.max(iw, Dw - uw + zw * Dw))
        }
      }

      function yw(ww) {
        Lw.current.style.transform = `translate(${ww.x-iw}px, ${ww.y-iw}px)`
      }

      function Rw(ww) {
        const Pw = Lw.current;
        Pw.classList.add("Resting"), Pw.classList.remove("AutorunHome"), Pw.classList.toggle("Returning", ww), Pw.style.display = "fixed_hidden" === Uw ? "none" : "block", yw(Cw())
      }

      function Ow() {
        var ww;
        if (null !== (ww = kw.current) && void 0 !== ww && ww.locked) {
          const ww = Lw.current;
          ww.classList.remove("Resting", "Returning"), ww.classList.add("AutorunHome"), ww.style.display = "block", yw(Cw())
        } else Rw(!1)
      }
      const Tw = (0, Dw.useRef)({
        rehomeFixed: Ow,
        release: rw
      });

      function Jw() {
        Hw ? Rw("fixed_shown" === Uw) : "floating" === Uw && (Lw.current.style.display = "none"), Pw({
          x: 0,
          y: 0
        })
      }

      function Vw() {
        Ew.current = null, ew.current = null, Lw.current.classList.remove("Held"), tw.current.style.transform = "translate(-50%, -50%)"
      }

      function rw(ww) {
        Vw();
        const Uw = kw.current;
        ww && null !== Uw && void 0 !== Uw && Uw.lift() ? Pw({
          x: 0,
          y: -Uw.lockedSpeed
        }) : (null === Uw || void 0 === Uw || Uw.cancel(), Jw())
      }

      function Iw(ww) {
        var Pw;
        if (null === (Pw = kw.current) || void 0 === Pw || Pw.startTouch(), Lw.current.classList.add("Held"), Lw.current.classList.remove(CU), "pinned" === Uw) {
          const ww = Lw.current.getBoundingClientRect();
          ew.current = {
            x: ww.left + ww.width / 2,
            y: ww.top + ww.height / 2
          }
        } else {
          ew.current = {
            x: ww.clientX,
            y: ww.clientY
          }, Lw.current.classList.remove("Resting", "Returning", "AutorunHome"), Lw.current.style.display = "block";
          const Pw = pw.current.getBoundingClientRect();
          yw({
            x: ww.clientX - Pw.left,
            y: ww.clientY - Pw.top
          }), uw && (Aw.current = {
            clientX: ww.clientX,
            clientY: ww.clientY
          }, Gw())
        }
      }

      function Xw(ww) {
        const Uw = Zw.slidFrom(Array.from(ww.touches));
        Uw && null === Ew.current && (Ew.current = Uw.identifier, Iw(Uw));
        const Dw = Array.from(ww.touches).find((ww => ww.identifier === Ew.current));
        if (null === ew.current || null === Ew.current || (0, hP.C)(Dw)) return;
        const uw = kw.current,
          jw = Dw.clientX - ew.current.x,
          pw = Dw.clientY - ew.current.y,
          ow = Math.hypot(jw, pw),
          Lw = ow > 0 ? Math.min(1, iw / ow) : 0,
          Kw = jw * Lw,
          Qw = pw * Lw,
          hw = Math.hypot(Kw, Qw) / iw,
          gw = Fw && hw > 0 ? Fw(hw) / hw : 1;
        tw.current.style.transform = `translate(calc(-50% + ${Kw}px), calc(-50% + ${Qw}px))`;
        const Ww = Kw / iw,
          sw = Qw / iw;
        if (Pw({
            x: Ww * gw,
            y: sw * gw
          }), null !== uw && null !== nw.current) {
          uw.move(Ww, sw, hw * gw), Aw.current = {
            clientX: Dw.clientX,
            clientY: Dw.clientY
          };
          const ww = aw.current;
          aw.current = cU(Dw, nw.current), aw.current !== ww && uw.target(aw.current)
        }
      }
      return Tw.current = {
          rehomeFixed: Ow,
          release: rw
        }, (0, Dw.useLayoutEffect)((() => {
          if (!Hw) return;
          const ww = () => {
            mw.current = (0, sP.K)(document)
          };
          ww(), null === Ew.current && Tw.current.rehomeFixed();
          const Pw = () => {
              ww(), null === Ew.current && Tw.current.rehomeFixed()
            },
            Uw = new ResizeObserver(Pw);
          Uw.observe(pw.current);
          const Fw = (0, Qw.o)(sP.f, Pw),
            Dw = Lw.current;
          return () => {
            Uw.disconnect(), Fw(), Dw.classList.remove("Resting", "Returning", "AutorunHome"), null === Ew.current && (Dw.style.display = "", Dw.style.transform = "")
          }
        }), [Hw, Uw, qw, Bw, zw, iw, Sw]),
        function(ww, Pw, Uw) {
          (0, Dw.useLayoutEffect)((() => {
            const Fw = ww.current;
            if (Fw.classList.toggle(CU, "floating" === Pw && "" === Fw.style.display), "floating" !== Pw) return;
            const Dw = document.documentElement.style;
            return Dw.setProperty(yU, 2 * Uw + "px"), () => {
              Dw.removeProperty(yU)
            }
          }), [ww, Pw, Uw])
        }(Lw, Uw, iw), (0, Dw.useEffect)((() => {
          const ww = (ww, Pw) => void 0 === Pw || null === Pw || Array.from(ww.touches).some((ww => ww.identifier === Pw)) ? null : {
              lifted: "touchend" === ww.type && Array.from(ww.changedTouches).some((ww => ww.identifier === Pw))
            },
            Pw = Pw => {
              const Uw = ww(Pw, Ew.current);
              Uw && Tw.current.release(Uw.lifted);
              const Fw = ww(Pw, Zw.touchId);
              Fw && Zw.end(Fw.lifted)
            },
            Uw = () => {
              null !== Ew.current && Tw.current.release(!1), Zw.end(!1)
            },
            Fw = () => {
              "hidden" === document.visibilityState && Uw()
            };
          document.addEventListener("touchstart", Pw, {
            capture: !0,
            passive: !0
          }), document.addEventListener("touchmove", Pw, {
            capture: !0,
            passive: !0
          }), document.addEventListener("touchend", Pw, {
            capture: !0,
            passive: !0
          }), document.addEventListener("touchcancel", Pw, {
            capture: !0,
            passive: !0
          }), window.addEventListener("blur", Uw), document.addEventListener("visibilitychange", Fw);
          const Dw = (0, PF.o)((ww => {
            let {
              keepsMovement: Pw
            } = ww;
            Pw || Uw()
          }));
          return () => {
            Dw(), document.removeEventListener("touchstart", Pw, {
              capture: !0
            }), document.removeEventListener("touchmove", Pw, {
              capture: !0
            }), document.removeEventListener("touchend", Pw, {
              capture: !0
            }), document.removeEventListener("touchcancel", Pw, {
              capture: !0
            }), window.removeEventListener("blur", Uw), document.removeEventListener("visibilitychange", Fw)
          }
        }), []), (0, Dw.useEffect)((() => {
          const ww = pw.current,
            Pw = ww => {
              ww.preventDefault()
            };
          return ww.addEventListener("touchstart", Pw, {
            passive: !1
          }), () => {
            ww.removeEventListener("touchstart", Pw)
          }
        }), []), (0, Kw.jsxs)("div", {
          ref: pw,
          className: "JoystickZone",
          style: Hw && (Bw > 0 || Yw > 1 || vw().left > 0) ? {
            width: `max(35vw, calc(${Mw+100*Bw}vw + ${vw().left+hF.n+iw+24}px))`
          } : void 0,
          onTouchStart: function(ww) {
            const Pw = Array.from(ww.changedTouches).filter((ww => {
              var Pw;
              return null === (Pw = pw.current) || void 0 === Pw ? void 0 : Pw.contains(ww.target)
            }));
            for (const Fw of Pw) {
              const ww = uF(Fw.target);
              ww && Zw.land(ww, Fw)
            }
            const Uw = Pw.find((ww => null === uF(ww.target)));
            Uw && null === Ew.current && (Ew.current = Uw.identifier, Iw(Uw), Xw(ww))
          },
          onTouchMove: Xw,
          children: [(0, Kw.jsx)("div", {
            ref: ow,
            className: "JoystickTouchLayer"
          }), (0, Kw.jsxs)("div", {
            ref: Lw,
            className: "Joystick",
            style: {
              width: 2 * iw + "px",
              height: 2 * iw + "px",
              transform: "pinned" === Uw ? "translate(4vw, calc(50vh - 50%))" : void 0
            },
            children: [(0, Kw.jsx)("div", {
              className: "JoystickBase",
              style: {
                width: 2 * iw + "px",
                height: 2 * iw + "px"
              }
            }), uw && (0, Kw.jsxs)(Kw.Fragment, {
              children: [(0, Kw.jsx)("svg", {
                className: "AutorunRing",
                viewBox: "0 0 100 100",
                children: (0, Kw.jsx)("circle", {
                  ref: gw,
                  cx: "50",
                  cy: "50",
                  r: "48",
                  pathLength: 1
                })
              }), (0, Kw.jsxs)("div", {
                ref: Ww,
                className: "AutorunTarget",
                children: [(0, Kw.jsx)(xw.b, {
                  name: "lock"
                }), dw("settingsMenu:autoRun")]
              })]
            }), (0, Kw.jsx)("div", {
              ref: tw,
              className: "JoystickKnob",
              style: {
                width: `${iw}px`,
                height: `${iw}px`
              }
            })]
          }), jw]
        })
    }
    const ZF = .35,
      gF = .22;

    function WF(ww) {
      if (ww < .1) return 0;
      if (ww < ZF) {
        const Pw = (ww - .1) / (ZF - .1);
        return .06 + .16 * Pw * Pw
      }
      return ww < .85 ? gF + .78 * (ww - ZF) / .5 : 1
    }
    var nF = Uw(41984);
    class sF extends VU {
      constructor() {
        super(...arguments), this.start = {
          x: 0,
          y: 0
        }, this.moved = !1
      }
      press(ww, Pw) {
        this.start = {
          x: ww,
          y: Pw
        }, this.moved = !1, this.startTouch(), this.hold(!0, !1)
      }
      move(ww, Pw, Uw) {
        const Fw = Math.hypot(ww - this.start.x, Pw - this.start.y) <= 12;
        this.moved ||= !Fw;
        const Dw = null !== Uw && Pw < this.start.y - 12 && cU({
          clientX: ww,
          clientY: Pw
        }, Uw);
        this.hold(!this.moved, Fw || Dw)
      }
    }
    var aF = Uw(41989);

    function AF(ww, Pw) {
      return null === Pw ? null : gU(ww.nativeEvent.changedTouches, Pw.id)
    }

    function lF(ww) {
      let {
        lockable: Pw
      } = ww;
      const {
        t: Uw
      } = (0, lw.F)(), Fw = (0, Dw.useRef)(!1);
      (0, nF.p)(kU.y.Jump, Fw);
      const uw = (0, Dw.useRef)(null),
        jw = (0, Dw.useRef)(null),
        pw = (0, Dw.useRef)(null),
        ow = (0, Dw.useRef)(null),
        Lw = (0, Dw.useRef)(null),
        tw = (0, Dw.useRef)(null),
        ew = (0, Dw.useRef)(!1),
        Qw = (ww, Pw) => {
          Fw.current = ww, (0, xU.n)(kU.y.Jump, ww, Pw)
        },
        hw = function() {
          let ww = arguments.length > 0 && void 0 !== arguments[0] ? arguments[0] : {
            isTrusted: !0,
            timeStamp: performance.now()
          };
          Fw.current && (uw.current && (0, HP.j)(uw.current, !1), Qw(!1, ww))
        },
        Ew = FF(Pw, {
          create: ww => new sF(ww),
          elementRef: uw,
          ringRef: jw,
          classPrefix: "JumpLock",
          keptBehindMovementPanels: !1,
          resizeEnds: !1,
          onArmed: () => {
            const ww = uw.current.getBoundingClientRect(),
              Pw = pw.current.parentElement,
              Uw = Pw.getBoundingClientRect(),
              Fw = {
                left: Uw.left + Pw.clientLeft,
                top: Uw.top + Pw.clientTop,
                right: Uw.right - Pw.clientLeft,
                bottom: Uw.bottom - Pw.clientTop
              };
            if (Lw.current = RU(pw.current, Fw, 16, OU(`.TouchKeyHit:not(.JumpKey) > .TouchKey, .TouchInventoryKey, .TouchSprintKey, ${sP.e}`)), null === Lw.current) return void Ew.current.suspend();
            const Dw = Lw.current;
            tw.current = {
              left: Math.min(ww.left, Dw.left),
              top: Dw.top,
              right: Math.max(ww.right, Dw.right),
              bottom: ww.bottom
            }, ew.current = null !== ow.current && cU({
              clientX: ow.current.x,
              clientY: ow.current.y
            }, Dw)
          },
          onUnlocked: () => {
            null === ow.current && hw()
          }
        }),
        Zw = ww => {
          var Pw;
          ow.current = null, null === (Pw = Ew.current) || void 0 === Pw || Pw.cancel(), hw(ww)
        },
        gw = (0, aF.d)((() => {
          Zw()
        })),
        Ww = ww => {
          const Pw = ow.current;
          var Uw;
          return null === Pw ? null !== (Uw = Ew.current) && void 0 !== Uw && Uw.locked ? null : "lifted" : AF(ww, Pw) ? "lifted" : WU(ww.nativeEvent.touches, Pw.id) ? null : "dropped"
        };
      return (0, Kw.jsxs)(nF.b, {
        ref: uw,
        slot: nF.e.Jump,
        className: "JumpKey",
        onTouchStart: ww => {
          gw.onTouchStart(ww), (0, HP.j)(ww.currentTarget, !0), null === ow.current || WU(ww.nativeEvent.touches, ow.current.id) || Zw();
          const Pw = ww.changedTouches[0];
          var Uw;
          null === ow.current && Pw && (ow.current = {
            id: Pw.identifier,
            x: Pw.clientX,
            y: Pw.clientY
          }, null === (Uw = Ew.current) || void 0 === Uw || Uw.press(Pw.clientX, Pw.clientY));
          Fw.current || Qw(!0, ww.nativeEvent)
        },
        onTouchMove: ww => {
          const Pw = ow.current,
            Uw = AF(ww, Pw);
          if (!Uw) return;
          const Fw = Ew.current;
          if (null === Fw || void 0 === Fw || Fw.move(Uw.clientX, Uw.clientY, tw.current), null !== Fw && void 0 !== Fw && Fw.offered) {
            const ww = cU(Uw, Lw.current);
            ww !== ew.current && (ew.current = ww, Fw.target(ww))
          }
          Pw.x = Uw.clientX, Pw.y = Uw.clientY
        },
        onTouchEnd: ww => {
          var Pw;
          gw.onTouchEnd(ww);
          const Uw = Ww(ww);
          null !== Uw && ("dropped" !== Uw ? (ow.current = null, null !== (Pw = Ew.current) && void 0 !== Pw && Pw.lift() ? (0, HP.j)(ww.currentTarget, !1) : hw(ww.nativeEvent)) : Zw(ww.nativeEvent))
        },
        onTouchCancel: ww => {
          gw.onTouchCancel(ww), null !== Ww(ww) && Zw(ww.nativeEvent)
        },
        children: [(0, Kw.jsx)(xw.b, {
          name: "arrow-up-from-line"
        }), Pw && (0, Kw.jsxs)(Kw.Fragment, {
          children: [(0, Kw.jsx)("span", {
            className: "JumpLockBadge",
            children: (0, Kw.jsx)(xw.b, {
              name: "lock"
            })
          }), (0, Kw.jsx)(wF, {
            ref: jw,
            className: "JumpLockRing"
          }), (0, Kw.jsxs)("div", {
            ref: pw,
            className: "JumpLockTarget",
            children: [(0, Kw.jsx)(xw.b, {
              name: "lock"
            }), Uw("settingsMenu:jumpLock")]
          })]
        })]
      })
    }
    var dF = Uw(2279);

    function HF(ww) {
      let {
        hidden: Pw
      } = ww;
      const {
        t: Uw
      } = (0, lw.F)(), Fw = (0, aw.n)("useInventory"), uw = (0, Dw.useRef)(null), jw = (0, Dw.useRef)(null), pw = (0, Dw.useRef)(null), ow = () => {
        var ww;
        const Pw = pw.current;
        null !== Pw && (pw.current = null, clearTimeout(Pw.timer), Pw.ring.cancel(), Pw.stopWatching(), null === (ww = uw.current) || void 0 === ww || ww.classList.remove("DropKeyCharging"))
      }, Lw = () => {
        ow(), uw.current && (0, HP.j)(uw.current, !1)
      }, tw = ww => {
        null !== pw.current && pw.current.pointerId !== ww.pointerId || Lw()
      };
      (0, Iw.c)("hotbarSlotRequested", ow), (0, Iw.c)("hotbarScrolled", ow);
      const ew = !1 !== Fw;
      UF(ew, Lw), (0, Dw.useEffect)((() => {
        !Pw && ew || Lw()
      }), [Pw, ew]), (0, Dw.useEffect)((() => ow), []);
      const Qw = (0, aF.d)(Lw, {
        pressesOnPointerDown: !0
      });
      return ew ? (0, Kw.jsxs)(nF.b, {
        ref: uw,
        slot: nF.e.Drop,
        className: "DropKey",
        role: "img",
        "aria-label": Uw("touchKeys:drop"),
        ...Qw,
        onPointerDown: ww => {
          (0, HP.j)(ww.currentTarget, !0), "touch" !== ww.pointerType && (0, dF.b)(ww.currentTarget, ww.pointerId), ow();
          const Pw = ww.nativeEvent;
          if (!(0, xU.e)(kU.y.Drop, Pw)) return;
          ww.currentTarget.classList.add("DropKeyCharging");
          const {
            pointerId: Uw
          } = Pw, Fw = ww => {
            ww.pointerId !== Uw && Lw()
          };
          window.addEventListener("pointerdown", Fw, {
            capture: !0
          });
          let Dw = () => {};
          if (null === hw.gameBridge.untilState("hotbar")) {
            const ww = hw.gameBridge.latest("hotbar").selectedSlot;
            Dw = hw.gameBridge.subscribe("hotbar", (Pw => {
              Pw.selectedSlot !== ww && Lw()
            }))
          }
          const {
            isTrusted: uw
          } = Pw;
          pw.current = {
            pointerId: Uw,
            ring: bU(jw.current),
            stopWatching: () => {
              window.removeEventListener("pointerdown", Fw, {
                capture: !0
              }), Dw()
            },
            timer: setTimeout((() => {
              ow(), (0, xU.e)(kU.y.DropStack, {
                isTrusted: uw,
                timeStamp: performance.now()
              }) && TU.h.play("lockLocked")
            }), JU)
          }
        },
        onPointerUp: tw,
        onPointerCancel: tw,
        onPointerMove: ww => {
          null !== pw.current && (pw.current.pointerId !== ww.pointerId || cU(ww, ww.currentTarget.getBoundingClientRect()) || Lw())
        },
        children: [(0, Kw.jsx)(xw.b, {
          name: "hand-holding-box"
        }), (0, Kw.jsx)(wF, {
          ref: jw,
          className: "DropKeyRing"
        })]
      }) : null
    }
    var qF = Uw(12307);

    function MF(ww) {
      let {
        atHome: Pw
      } = ww;
      const {
        t: Uw
      } = (0, lw.F)(), Fw = (0, qF.l)((0, aw.n)("runningSpeed"), (0, aw.n)("walkingSpeed")), uw = (0, NU.w)((0, pF.i)().hudElements, "sprint"), pw = (0, ow.m)(qF.c, (0, qF.f)()), Lw = (0, zP.d)();
      return (0, Dw.useEffect)((() => {
        Fw && !uw || (0, qF.h)(!0)
      }), [Fw, uw]), (0, Dw.useEffect)((() => () => {
        (0, qF.h)(!0)
      }), []), !Fw || Lw ? null : (0, Kw.jsx)("div", {
        className: jw()("TouchSprintHit", {
          AtHome: Pw
        }),
        role: "switch",
        "aria-checked": pw,
        "aria-label": Uw("touchKeys:sprint"),
        [DF]: "",
        onClick: () => {
          (0, qF.h)(!(0, qF.f)())
        },
        children: (0, Kw.jsx)("div", {
          className: jw()("TouchKey TouchSprintKey", {
            Lit: pw
          }),
          children: (0, Kw.jsx)(xw.b, {
            name: pw ? "person-running" : "person-walking"
          })
        })
      })
    }
    const mF = new WeakMap;
    class fF {
      constructor(ww) {
        this.zones = ww, this.followed = new Map, this.onStart = ww => {
          if (this.releaseMissing(ww.touches), ww.target instanceof HTMLCanvasElement)
            for (let Uw = 0; Uw < ww.changedTouches.length; Uw++) {
              var Pw;
              const {
                identifier: Fw,
                clientX: Dw,
                clientY: uw
              } = ww.changedTouches[Uw];
              this.release(Fw);
              const jw = this.zones.hitZone(Dw, uw);
              if (!jw) continue;
              const {
                key: pw
              } = jw;
              null === (Pw = mF.get(pw)) || void 0 === Pw || Pw.cancel();
              const ow = {
                hit: jw.element,
                key: pw,
                x: jw.x,
                y: jw.y,
                reach: .6 * jw.radius
              };
              this.followed.set(Fw, ow), (0, HP.j)(jw.element, !0), BF(ow, Dw, uw)
            }
        }, this.onMove = ww => {
          this.releaseMissing(ww.touches);
          for (let Pw = 0; Pw < ww.changedTouches.length; Pw++) {
            const {
              identifier: Uw,
              clientX: Fw,
              clientY: Dw
            } = ww.changedTouches[Pw], uw = this.followed.get(Uw);
            uw && BF(uw, Fw, Dw)
          }
        }, this.onEnd = ww => {
          for (let Pw = 0; Pw < ww.changedTouches.length; Pw++) this.release(ww.changedTouches[Pw].identifier)
        }, this.onVisibilityChange = () => {
          document.hidden && this.releaseAll()
        }
      }
      start() {
        const ww = {
          passive: !0
        };
        return document.addEventListener("touchstart", this.onStart, ww), document.addEventListener("touchmove", this.onMove, ww), document.addEventListener("touchend", this.onEnd, ww), document.addEventListener("touchcancel", this.onEnd, ww), document.addEventListener("visibilitychange", this.onVisibilityChange), () => {
          document.removeEventListener("touchstart", this.onStart), document.removeEventListener("touchmove", this.onMove), document.removeEventListener("touchend", this.onEnd), document.removeEventListener("touchcancel", this.onEnd), document.removeEventListener("visibilitychange", this.onVisibilityChange), this.releaseAll()
        }
      }
      releaseMissing(ww) {
        for (const Pw of [...this.followed.keys()]) WU(ww, Pw) || this.release(Pw)
      }
      releaseAll() {
        for (const ww of [...this.followed.keys()]) this.release(ww)
      }
      release(ww) {
        const Pw = this.followed.get(ww);
        if (!Pw) return;
        this.followed.delete(ww);
        for (const Dw of this.followed.values())
          if (Dw.key === Pw.key) return;
        (0, HP.j)(Pw.hit, !1);
        const {
          key: Uw
        } = Pw, Fw = Uw.style.translate;
        Uw.style.translate = "", Fw && mF.set(Uw, Uw.animate({
          translate: [Fw, "0 0"]
        }, {
          duration: 150,
          easing: "ease-out"
        }))
      }
    }

    function BF(ww, Pw, Uw) {
      let {
        key: Fw,
        x: Dw,
        y: uw,
        reach: jw
      } = ww;
      const pw = Pw - Dw,
        ow = Uw - uw,
        Lw = Math.min(1, jw / (Math.hypot(pw, ow) || 1));
      Fw.style.translate = `${pw*Lw}px ${ow*Lw}px`
    }
    var zF = Uw(1972),
      YF = Uw(1813);
    const SF = "threeFingerHintShown",
      iF = {
        android: "touchHint:threeFingerAndroid",
        ios: "touchHint:threeFingerIos"
      };
    let kF = 0,
      xF = !1;

    function GF() {
      const ww = new Set;
      let Pw = -1 / 0,
        Uw = -1 / 0,
        Fw = null,
        Dw = 0;
      const uw = () => {
          ww.clear()
        },
        jw = uw => {
          if (uw.touches.length > 0) return;
          for (let Pw = 0; Pw < uw.changedTouches.length; Pw++) ww.add(uw.changedTouches[Pw].identifier);
          const jw = ww.size;
          if (jw < 3 || !(0, PF.A)()) return;
          if (Dw = jw, null !== Fw) return;
          const pw = performance.now(),
            ow = Pw >= pw - 200;
          Fw = setTimeout((() => {
            if (Fw = null, !(0, PF.A)()) return;
            const ww = Uw >= pw - 200 || document.hidden;
            ! function(ww, Pw) {
              var Uw;
              const Fw = (0, pU.getOperatingSystem)();
              kF < 5 && (kF++, (0, zF.reportAnalyticsClick)({
                id: "touch.os_cancel",
                value: null === Pw ? `${Fw}:${ww}` : `${Fw}:${ww}:${Pw}`
              })), null === Pw && (xF || !0 === Aw.h.getItem(SF) || (xF = !0, Aw.h.setItem(SF, !0), YF.NotificationProvider.showAlertPopup({
                title: "touchHint:threeFingerTitle",
                subtitle: null !== (Uw = iF[Fw]) && void 0 !== Uw ? Uw : "touchHint:threeFingerOther",
                confirmText: "general:ok",
                disablePressBackgroundToClose: !0,
                unlockPointerKey: "threeFingerHint"
              })))
            }(Dw, ww ? "hide" : ow ? "blur" : null)
          }), 500)
        },
        pw = () => {
          Uw = performance.now()
        },
        ow = () => {
          Pw = performance.now()
        },
        Lw = {
          capture: !0,
          passive: !0
        };
      return document.addEventListener("touchstart", uw, Lw), document.addEventListener("touchcancel", jw, Lw), document.addEventListener("visibilitychange", pw), window.addEventListener("blur", ow), window.addEventListener("resize", pw), window.addEventListener("orientationchange", pw), () => {
        document.removeEventListener("touchstart", uw, Lw), document.removeEventListener("touchcancel", jw, Lw), document.removeEventListener("visibilitychange", pw), window.removeEventListener("blur", ow), window.removeEventListener("resize", pw), window.removeEventListener("orientationchange", pw), null !== Fw && clearTimeout(Fw)
      }
    }
    const vF = () => {
      const ww = (0, BP.h)(),
        Pw = (0, bw.w)(),
        Uw = (0, Tw.i)();
      return ww || Pw || Uw
    };

    function CF(ww) {
      (0, GU.k)(ww.x, ww.y), 0 === ww.x && 0 === ww.y || Qw.l.Kt("stickMoved")
    }
    const yF = (0, Dw.memo)((function() {
        const ww = vF(),
          Pw = (0, zP.d)(),
          {
            joystickMode: Uw,
            touchSpeedCurve: Fw,
            autorun: uw
          } = (0, sw.p)(["clientEscMenuOptions"]).clientEscMenuOptions;
        return (0, Dw.useEffect)((() => ((0, vU.f)(kU.z.TouchControls, kU.z.TouchControls), () => {
          (0, vU.f)(kU.z.TouchControls, 0), (0, GU.k)(0, 0)
        })), []), (0, Dw.useEffect)(GF, []), (0, Kw.jsx)("div", {
          className: jw()("TouchMovementWrapper", {
            Hidden: ww,
            UnderInventory: Pw
          }),
          "data-camera-keeper": "",
          children: (0, Kw.jsx)(EF, {
            onMove: CF,
            mode: Uw,
            speedCurve: Fw ? WF : void 0,
            autorun: uw,
            keys: (0, Kw.jsx)(MF, {
              atHome: !(0, hF.w)(Uw)
            })
          })
        })
      })),
      RF = (0, Dw.memo)((function() {
        const ww = vF(),
          Pw = (0, zP.d)(),
          Uw = ww || Pw,
          {
            clientEscMenuOptions: Fw
          } = (0, sw.p)(["clientEscMenuOptions"]),
          uw = Fw.touchActionButtons;
        (0, Dw.useEffect)((() => new fF(GU.j).start()), []), (0, Dw.useEffect)((() => {
          Qw.l.Kt(ZP.b)
        }), [Uw]);
        const pw = (0, Dw.useRef)(null),
          ow = (0, nP.i)(uw, pw);
        return (0, Kw.jsxs)("div", {
          ref: pw,
          className: jw()("TouchComponentsButtons", {
            Hidden: Uw
          }),
          "data-camera-keeper": "",
          children: [(0, Kw.jsx)(lF, {
            lockable: Fw.jumpLock && !Uw
          }), (0, Kw.jsx)(PD, {
            hidden: Uw,
            actionButtons: uw,
            contextSlots: ow
          }), (0, Kw.jsx)(OF, {}), (0, Kw.jsx)(cF, {}), (0, Kw.jsx)(HF, {
            hidden: Uw
          })]
        })
      }));

    function OF() {
      const ww = (0, aw.n)("canCrouch"),
        Pw = (0, Iw.i)("crouching"),
        {
          keyRef: Uw,
          handlers: Fw
        } = (0, nF.l)(kU.y.Crouch, !1 !== ww);
      return !1 === ww ? null : (0, Kw.jsx)(nF.b, {
        ref: Uw,
        slot: nF.e.Crouch,
        className: "CrouchKey",
        lit: Pw,
        ...Fw,
        children: (0, Kw.jsx)(xw.b, {
          name: "arrow-down-to-line"
        })
      })
    }

    function cF() {
      const {
        t: ww
      } = (0, lw.F)(), Pw = (0, aw.n)("canUseZoomKey"), {
        keyRef: Uw,
        handlers: Fw
      } = (0, nF.l)(kU.y.Zoom, !1 !== Pw);
      return !1 === Pw ? null : (0, Kw.jsx)(nF.b, {
        ref: Uw,
        slot: nF.e.Zoom,
        className: "ZoomKey",
        role: "img",
        "aria-label": ww("touchKeys:zoom"),
        ...Fw,
        children: (0, Kw.jsx)(xw.b, {
          name: "magnifying-glass-plus"
        })
      })
    }
    const TF = [{
        icon: "arrows-rotate"
      }],
      JF = [{
        icon: "Arrow"
      }],
      VF = [{
        icon: "crosshairs"
      }],
      rF = [{
        icon: "swords"
      }],
      IF = [{
        icon: "hand-back-point-up"
      }],
      XF = [{
        icon: "Firecracker"
      }];

    function NF(ww, Pw, Uw, Fw) {
      return {
        id: JSON.stringify(Pw),
        render: Dw => (0, Kw.jsx)(UD, {
          code: ww,
          slot: Dw,
          icon: Pw,
          label: Fw,
          hidden: Uw
        })
      }
    }

    function bF(ww, Pw) {
      return {
        id: "fly",
        render: Uw => (0, Kw.jsx)(wD, {
          slot: Uw,
          flying: ww,
          label: Pw
        })
      }
    }

    function wD(ww) {
      let {
        slot: Pw,
        flying: Uw,
        label: Fw
      } = ww;
      return (0, Kw.jsx)(nF.b, {
        slot: Pw,
        className: "FlyKey",
        lit: Uw,
        label: Fw,
        ...(0, nF.i)(((ww, Pw) => {
          (0, xU.n)(kU.y.Fly, ww, Pw)
        })),
        children: (0, Kw.jsx)(xw.b, {
          name: "feather-pointed"
        })
      })
    }

    function PD(ww) {
      var Pw, Uw, Fw, Dw, uw, jw;
      let {
        hidden: pw,
        actionButtons: ow,
        contextSlots: Lw
      } = ww;
      const {
        t: tw
      } = (0, lw.F)(), {
        gun: ew,
        aimable: Qw,
        chargeName: hw,
        dashName: Ew
      } = (0, Iw.i)("heldItemAim"), Zw = (0, Iw.i)("gliderBoostFuel"), {
        canFly: gw,
        flying: Ww
      } = (0, Iw.i)("flight"), nw = (0, aw.n)("touchscreenActionButton"), sw = (0, NU.w)((0, pF.i)().hudElements, "extra"), Aw = ew ? TF : nw, dw = Qw ? {
        icon: JF,
        label: tw("touchKeys:aim")
      } : null, Hw = null !== hw ? {
        icon: [{
          icon: hw
        }]
      } : null, qw = null !== Ew ? {
        icon: [{
          icon: Ew
        }],
        label: tw("touchKeys:dash"),
        zone: GU.b.Use
      } : null, Mw = ew && dw ? {
        icon: rF,
        label: tw("touchKeys:fire")
      } : null, mw = null !== (Pw = null !== (Uw = null !== Mw && void 0 !== Mw ? Mw : dw) && void 0 !== Uw ? Uw : Hw) && void 0 !== Pw ? Pw : qw, fw = null !== (Fw = null === (Dw = null !== (uw = null !== Hw && void 0 !== Hw ? Hw : dw) && void 0 !== uw ? uw : qw) || void 0 === Dw ? void 0 : Dw.icon) && void 0 !== Fw ? Fw : IF, Bw = [!ow && mw ? NF(null !== (jw = mw.zone) && void 0 !== jw ? jw : GU.b.Action2, mw.icon, pw, mw.label) : null, ew ? NF(GU.b.Action3, VF, pw, tw("touchKeys:scope")) : null, gw ? bF(Ww, tw("touchKeys:fly")) : null];
      return (0, Kw.jsxs)(Kw.Fragment, {
        children: [Aw && (0, Kw.jsx)(UD, {
          code: GU.b.Action1,
          slot: nF.e.Game,
          icon: Aw,
          label: ew ? tw("touchKeys:reload") : void 0,
          hidden: pw
        }, JSON.stringify(Aw)), ow && (0, Kw.jsxs)(Kw.Fragment, {
          children: [(0, Kw.jsx)(UD, {
            code: GU.b.Attack,
            slot: nF.e.Attack,
            icon: rF,
            name: tw("touchKeys:attack"),
            hidden: pw
          }), (!ew || sw) && (0, Kw.jsx)(UD, {
            code: GU.b.Use,
            slot: nF.e.Use,
            icon: fw,
            name: tw("touchKeys:use"),
            hidden: pw
          })]
        }), (0, nF.f)(Bw, Lw), Zw > 0 && (0, Kw.jsx)(UD, {
          code: GU.b.Boost,
          slot: nF.e.Context,
          className: "BoostKey",
          icon: XF,
          label: tw("touchKeys:boost", {
            fuel: Zw > 99 ? "99+" : Zw
          }),
          hidden: pw
        })]
      })
    }

    function UD(ww) {
      let {
        code: Pw,
        slot: Uw,
        icon: Fw,
        label: Dw,
        name: uw,
        hidden: pw,
        className: ow
      } = ww;
      const tw = (0, nF.s)(Pw, pw);
      return (0, Kw.jsx)(nF.b, {
        ref: tw,
        slot: Uw,
        className: jw()("TouchActionKey", ow),
        canvasZone: !0,
        label: Dw,
        role: void 0 !== uw ? "img" : void 0,
        "aria-label": uw,
        children: (0, Kw.jsx)(Lw.d, {
          text: Fw
        })
      })
    }
    var FD = Uw(4064),
      DD = Uw(1153),
      uD = Uw(41796),
      jD = Uw(1471),
      pD = Uw.n(jD);

    function oD(ww) {
      return "string" === typeof ww ? ww : "str" in ww && "string" === typeof ww.str ? ww.str : null
    }

    function LD(ww) {
      let Pw = null,
        Uw = !1;
      for (let uw = 0; uw < ww.length; uw++) {
        const jw = oD(ww[uw]);
        if (null === jw) continue;
        const pw = /^(\D*)(\d+)(?:\.(\d+))? XP$/.exec(jw);
        if (null !== Pw || null === pw && /\d/.test(jw)) return null;
        if (null !== pw && (Uw || pw[1].includes("+"))) {
          var Fw, Dw;
          const ww = null !== (Fw = null === (Dw = pw[3]) || void 0 === Dw ? void 0 : Dw.length) && void 0 !== Fw ? Fw : 0;
          Pw = {
            part: uw,
            before: pw[1],
            amount: Number(0 === ww ? pw[2] : `${pw[2]}.${pw[3]}`),
            decimals: ww
          }
        }
        Uw ||= jw.includes("+")
      }
      return Pw
    }

    function KD(ww) {
      return "string" === typeof ww ? "" : {
        ...ww,
        str: ""
      }
    }

    function tD(ww, Pw) {
      const Uw = LD(ww),
        Fw = LD(Pw);
      if (null === Uw || null === Fw || ww.length !== Pw.length || Uw.part !== Fw.part || Uw.before !== Fw.before) return null;
      if (!ww.every(((ww, Fw) => Fw === Uw.part ? pD()(KD(ww), KD(Pw[Fw])) : pD()(ww, Pw[Fw])))) return null;
      const Dw = Math.max(Uw.decimals, Fw.decimals);
      if (Dw > 20) return null;
      const uw = (Uw.amount + Fw.amount).toFixed(Dw);
      if (Number(uw) > Number.MAX_SAFE_INTEGER) return null;
      const jw = `${Uw.before}${0===Dw?uw:uw.replace(/\.?0+$/,"")} XP`;
      return ww.map(((ww, Pw) => Pw !== Uw.part ? ww : "string" === typeof ww ? jw : {
        ...ww,
        str: jw
      }))
    }

    function eD(ww) {
      return null !== LD(ww)
    }
    const QD = (0, Dw.memo)((function() {
      (0, Mw.d)();
      const ww = (0, Dw.useRef)([]),
        Pw = (0, Cw.e)(),
        Uw = (0, Dw.useRef)(0),
        Fw = (0, Dw.useRef)(0),
        uw = (0, Dw.useRef)([]),
        jw = (0, Dw.useRef)(null);

      function pw(Pw) {
        ww.current = ww.current.filter((ww => ww.id !== Pw))
      }

      function tw(Uw, Fw, Dw, uw, jw) {
        if (jw && eD(Uw)) {
          const Pw = ww.current.filter((ww => ww.isMessage && eD(ww.content)));
          Pw.length >= 6 && (clearTimeout(Pw[0].removeTimeout), pw(Pw[0].id))
        }
        const ow = (0, DD.d)(),
          Lw = setTimeout((() => {
            pw(ow), Pw()
          }), uw);
        hw.gameBridge.send("recordFlyingMiddleText", {
          content: Uw,
          Fw: Fw,
          angle: Dw,
          Dw: uw
        }), ww.current.push({
          id: ow,
          content: Uw,
          Fw: Fw,
          Dw: uw,
          removeTimeout: Lw,
          angle: Dw,
          isMessage: jw
        }), Pw()
      }
      return (0, Iw.c)("shotDamageToShow", (ww => {
        let {
          damage: Pw,
          wasCrit: Uw,
          distance: Fw
        } = ww;
        const Dw = -Math.PI / 4 + Math.random() * Math.PI / 2;
        tw(Uw ? [{
          str: Pw.toString(),
          style: {
            color: "#f39898",
            fontSize: "1.6em"
          }
        }] : [Pw.toString()], Fw, Dw, 1e3, !1)
      })), (0, ow.i)("flyingMiddleMessage", (ww => {
        let {
          content: Pw,
          Fw: Dw,
          Dw: pw
        } = ww, ow = !1;
        for (let Uw = uw.current.length - 1; Uw >= 0 && !ow; Uw--) {
          const ww = uw.current[Uw],
            Fw = ww.Fw === Dw && ww.Dw === pw ? tD(ww.content, Pw) : null;
          null !== Fw && (ww.content = Fw, ow = !0)
        }
        ow || uw.current.push({
          content: Pw,
          Fw: Dw,
          Dw: pw
        });
        const Lw = () => {
          const {
            content: ww,
            Fw: Pw,
            Dw: Dw
          } = uw.current.shift(), jw = function(ww) {
            const Pw = -Math.PI / 4,
              Uw = Math.PI / 4,
              Fw = Uw - Pw,
              Dw = (1 + Math.sqrt(5)) / 2,
              uw = 2 * Math.PI / (Dw * Dw);
            let jw = ww + uw;
            for (; jw > Uw;) jw -= Fw;
            for (; jw < Pw;) jw += Fw;
            const pw = Math.PI / 6;
            if (Math.abs(jw - ww) < pw) {
              jw = ww + (Math.sign(jw - ww) || 1) * pw, jw > Uw && (jw = ww - pw), jw < Pw && (jw = ww + pw)
            }
            return jw
          }(Fw.current);
          Fw.current = jw, Uw.current = Date.now(), tw(ww, Pw, jw, Dw, !0)
        };
        if (!jw.current) {
          const ww = () => {
            uw.current.length > 0 && Lw(), 0 === uw.current.length && (clearInterval(jw.current), jw.current = null)
          };
          jw.current = setInterval(ww, 200), Uw.current + 200 < Date.now() && ww()
        }
        for (; uw.current.length > 4;) Lw()
      })), (0, ow.i)("forceFlyingMiddleMessage", (ww => {
        let {
          content: Pw,
          Fw: Uw,
          angle: Fw,
          Dw: Dw
        } = ww;
        tw(Pw, Uw, Fw, Dw, !0)
      })), (0, Dw.useEffect)((() => () => {
        clearInterval(jw.current), jw.current = null;
        for (const Pw of ww.current) clearTimeout(Pw.removeTimeout)
      }), []), (0, uD.g)(ww.current.some((ww => ww.isMessage))), (0, Kw.jsx)("div", {
        className: "FlyingMiddleTextWrapper",
        children: ww.current.map((ww => {
          const {
            id: Pw,
            content: Uw,
            Fw: Fw,
            Dw: Dw,
            angle: uw
          } = ww;
          return ww.pos || (ww.pos = function(ww, Pw) {
            const Uw = 50 / (ww ** .7 * .35);
            return {
              x: Uw * Math.sin(Pw),
              y: -Uw * Math.cos(Pw)
            }
          }(Fw, uw)), (0, Kw.jsx)(hD, {
            className: "FlyingMiddleText",
            classNames: "FlyingMiddleText",
            timeout: Dw,
            enterActiveStyle: {
              transform: `translate(${ww.pos.x}vw, ${ww.pos.y}vh)`,
              transition: `transform ${Dw}ms ease-out`
            },
            children: (0, Kw.jsx)("div", {
              children: (0, Kw.jsx)(Lw.d, {
                text: Uw
              })
            })
          }, Pw)
        }))
      })
    }));

    function hD(ww) {
      let {
        children: Pw,
        className: Uw,
        classNames: Fw,
        timeout: uw,
        enterActiveStyle: jw
      } = ww;
      const [pw, ow] = (0, Dw.useState)(!1), [Lw, tw] = (0, Dw.useState)(!1), ew = (0, Dw.useRef)(null);
      return (0, Dw.useEffect)((() => {
        ow(!0)
      }), []), (0, Kw.jsx)(FD.c, {
        className: Uw,
        classNames: Fw || Uw,
        in: pw,
        timeout: uw,
        nodeRef: ew,
        onEntering: () => {
          tw(!0)
        },
        children: (0, Dw.cloneElement)(Pw, {
          ref: ew,
          style: Lw && jw || void 0
        })
      })
    }
    var ED = Uw(41992);

    function ZD() {
      var ww, Pw;
      const Uw = (0, Iw.i)("health"),
        Fw = null !== (ww = null === (Pw = (0, aw.n)("_spectatorHud")) || void 0 === Pw ? void 0 : Pw.watchingId) && void 0 !== ww ? ww : null;
      return (0, Kw.jsxs)("div", {
        className: "BottomScreenStatBarList",
        children: [(0, Kw.jsx)(ED.d, {
          placement: "statBars"
        }), (0, Kw.jsx)(gD, {
          actualValue: Uw.shield,
          maxValue: Uw.maxShield,
          hideAtValue: 0,
          icon: "shield",
          className: "ShieldBar"
        }), (0, Kw.jsx)(gD, {
          actualValue: Uw.health,
          maxValue: Uw.maxHealth,
          icon: "heart",
          className: "HealthBar",
          outline: (Dw = Uw.health, uw = Uw.maxHealth, null !== Dw && null !== uw && uw > 0 && Dw > 0 && Math.ceil(Dw) < .2 * uw && (0, Kw.jsx)(WD, {
            health: Uw.health
          }, null !== Fw && void 0 !== Fw ? Fw : ""))
        })]
      });
      var Dw, uw
    }

    function gD(ww) {
      let {
        actualValue: Pw,
        maxValue: Uw,
        hideAtValue: Fw,
        icon: Dw,
        className: uw,
        outline: jw
      } = ww;
      return (0, Mw.h)(), null === Pw || null === Uw || Pw === Fw || Uw === Fw ? null : (0, Kw.jsxs)("div", {
        className: "BottomScreenStatBarWrapper",
        children: [(0, Kw.jsxs)("div", {
          className: "BottomScreenStatBarBackground",
          children: [(0, Kw.jsx)("div", {
            className: `BottomScreenStatBar ${uw}`,
            style: {
              transform: `scaleX(${Math.max(Pw/Uw,0)})`,
              transformOrigin: "left center"
            }
          }), (0, Kw.jsxs)("div", {
            className: "BottomScreenStatBarText SmallTextBold",
            children: [(0, Kw.jsx)(xw.b, {
              name: Dw
            }), ` ${Math.ceil(Pw)}/${Uw}`]
          })]
        }), jw]
      })
    }

    function WD(ww) {
      let {
        health: Pw
      } = ww;
      const [Uw, Fw] = (0, Dw.useState)({
        health: Pw,
        hits: 0
      });
      return Pw !== Uw.health && Fw({
        health: Pw,
        hits: Pw < Uw.health ? Uw.hits + 1 : Uw.hits
      }), (0, Kw.jsx)("div", {
        className: "LowHealthOutline"
      }, Uw.hits)
    }
    var nD = Uw(38667),
      sD = Uw(6985),
      aD = Uw(148),
      AD = Uw(1597),
      lD = Uw(5638),
      dD = Uw(1943),
      HD = Uw(1768),
      qD = Uw(6326),
      MD = Uw(3461),
      mD = Uw(2654),
      fD = Uw(3018),
      BD = Uw(157),
      zD = Uw(6436),
      YD = Uw(868);

    function SD(ww, Pw) {
      let {
        shownName: Uw,
        lifeformType: Fw
      } = ww;
      return null !== Uw ? Uw : null !== Fw ? Pw(`lifeform:${(0,Jw.Jd)(Fw)}`) : null
    }
    var iD = Uw(5299),
      kD = Uw(5321),
      xD = Uw(6554),
      GD = Uw(5164),
      vD = Uw(5183),
      CD = Uw(38981),
      yD = Uw(5124);

    function RD(ww) {
      let {
        config: Pw,
        track: Uw,
        xp: Fw,
        tileState: Dw
      } = ww;
      const {
        t: uw
      } = (0, lw.F)(), pw = (0, Ww.b)().userContext.getOwnedCosmeticPacks(), ow = (0, GD.j)(Pw, Fw), Lw = (0, GD.k)(Pw, Fw), tw = ow < Pw.tierCount ? ow + 1 : null, ew = Math.min(4, Pw.tierCount), Qw = Math.max(1, Math.min(ow - 1, Pw.tierCount - ew + 1)), hw = null !== tw ? tw - Qw : ow - Qw, Ew = null !== tw && tw > Qw ? tw - Qw : hw + 1, Zw = Lw.xpForNextTier - Lw.xpIntoTier, gw = Lw.xpForNextTier > 0 ? Lw.xpIntoTier / Lw.xpForNextTier : 1, nw = {
        "--road-cols": ew,
        "--road-fill": hw,
        "--road-chip": Ew
      }, sw = [];
      for (let jw = 0; jw < ew; jw++) sw.push(Qw + jw);
      return (0, Kw.jsxs)("div", {
        className: "SeasonPassRoad",
        style: nw,
        children: [(0, Kw.jsxs)("div", {
          className: "SeasonPassRoadColumns",
          children: [(0, Kw.jsx)("div", {
            className: "SeasonPassRoadLine"
          }), (0, Kw.jsx)("div", {
            className: "SeasonPassRoadLine SeasonPassRoadLineFill"
          }), sw.map((ww => (0, Kw.jsxs)("div", {
            className: jw()("SeasonPassRoadColumn", {
              SeasonPassRoadColumnEarning: ww === tw,
              SeasonPassRoadColumnAhead: null !== tw && ww > tw
            }),
            children: [(0, Kw.jsx)(vD.h, {
              reward: (0, GD.e)(Pw, {
                tier: ww,
                track: Uw
              }),
              tileState: Dw(ww),
              track: Uw,
              size: "small",
              ownedSuperGems: (0, yD.h)(Pw, {
                tier: ww,
                track: Uw
              }, pw)
            }), (0, Kw.jsx)(CD.e, {
              tier: ww,
              state: ww === tw ? "earning" : ww <= ow ? "reached" : "locked",
              progress: gw,
              size: "small"
            })]
          }, ww))), null !== tw && (0, Kw.jsx)("span", {
            className: "SeasonPassRoadChip SmallTextBold",
            children: uw("seasonPass:xpToGo", {
              xp: Zw
            })
          })]
        }), Qw + ew - 1 < Pw.tierCount && (0, Kw.jsxs)("span", {
          className: "SeasonPassRoadEnd SmallTextBold",
          children: ["\u2026 ", Pw.tierCount]
        })]
      })
    }
    var OD = Uw(5144);
    const cD = (0, Dw.memo)((function() {
      const {
        t: ww
      } = (0, lw.F)(), Pw = (0, xD.e)(), Uw = (0, kD.f)("listen");
      if (null === Pw || Pw.seasonPassRoomXp <= 0) return null;
      const Fw = "loaded" === Uw.status ? Uw.view : null,
        Dw = Fw ? Fw.config : (0, OD.b)(),
        uw = kD.d.getProvisionalXp(Pw),
        jw = Pw.seasonPassLifeXp > 0 ? ww("seasonPass:xpThisLife", {
          xp: Pw.seasonPassLifeXp
        }) : ww("seasonPass:xpSinceJoined", {
          xp: Pw.seasonPassRoomXp
        }),
        pw = Fw ? (0, iD.l)(Fw) : null;
      return (0, Kw.jsxs)(AD.d, {
        level: 3,
        surface: "panel",
        className: "SeasonPassRespawnBanner",
        children: [(0, Kw.jsxs)("div", {
          className: "SeasonPassRespawnBannerGained FullyFancyText",
          children: [jw, pw && (0, Kw.jsxs)("span", {
            className: "SeasonPassRespawnBannerBoost",
            children: [(0, Kw.jsx)(xw.b, {
              name: "angles-up"
            }), " ", ww("seasonPass:xpBoostMultiplier", {
              multiplier: pw.multiplier
            })]
          })]
        }), Dw && null !== uw && (0, Kw.jsx)(TD, {
          config: Dw,
          view: Fw,
          xp: uw
        })]
      })
    }));

    function TD(ww) {
      var Pw;
      let {
        config: Uw,
        view: Fw,
        xp: Dw
      } = ww;
      const uw = null !== Fw && void 0 !== Fw && Fw.state.hasHyperRank ? "hyper" : "free",
        jw = Fw ? {
          ...Fw.state,
          xp: Math.max(Dw, Fw.state.xp)
        } : null;
      return (0, Kw.jsx)(RD, {
        config: Uw,
        track: uw,
        xp: null !== (Pw = null === jw || void 0 === jw ? void 0 : jw.xp) && void 0 !== Pw ? Pw : Dw,
        tileState: ww => jw ? (0, iD.r)(Uw, jw, {
          tier: ww,
          track: uw
        }) : "locked"
      })
    }
    var JD = Uw(6333),
      VD = Uw(6338),
      rD = Uw(5910),
      ID = Uw(6606);

    function XD() {
      const {
        isUiHiddenByPostMatch: ww
      } = (0, sw.p)(["isUiHiddenByPostMatch"]), Pw = !0 === (0, ID.j)();
      return ww && Pw && (0, rD.m)()
    }
    const ND = "postMatchPlayInLobby";

    function bD() {
      Qw.l.Kt(ND, null)
    }
    var wu = Uw(41995);
    const Pu = {
        FallDamage: "respawnPage:diedFallDamage",
        VoidJump: "respawnPage:diedVoid",
        Lava: "respawnPage:diedLava",
        "Toxic Waste": "respawnPage:diedToxicWaste",
        "Poison Potion": "respawnPage:diedPoisoned",
        "Rotten Brain": "respawnPage:diedPoisoned"
      },
      Uu = (0, Dw.memo)((function() {
        var ww, Pw;
        const Uw = (0, Mw.d)(),
          Fw = (0, Ew.useNavigatePreserveSearch)(),
          {
            t: uw
          } = (0, lw.F)(),
          {
            loadingOverlayVisible: pw
          } = (0, sw.p)(["loadingOverlayVisible"]),
          Lw = (0, bw.u)(),
          [tw, ew] = (0, Dw.useState)(!1),
          [Qw, Zw] = (0, Dw.useState)(!0),
          [gw, Ww] = (0, Dw.useState)(null),
          nw = (0, Cw.e)();
        (0, ow.i)(mP.d, nw);
        const Aw = (0, mP.H)(),
          dw = (0, mP.v)(),
          Hw = (0, wu.e)(),
          qw = (0, aw.n)("respawnButtonText"),
          mw = (0, aw.n)("usePlayAgainButton"),
          fw = (0, aw.n)("useRespawnButton"),
          {
            gameNameWithVariation: Bw
          } = (0, Iw.i)("connectedGame"),
          zw = (0, Dw.useRef)(mD.b.get("secsToRespawn")),
          Yw = (0, Dw.useRef)(hw.gameBridge.latest("localPlayerAlive")),
          Sw = (0, Dw.useRef)(mD.b.get("secsToRespawn")),
          iw = (0, Dw.useRef)(mD.b.get("autoRespawn")),
          kw = (0, Dw.useRef)(null);
        (0, Dw.useEffect)((() => () => {
          clearInterval(kw.current)
        }), []);
        const Gw = (0, Dw.useRef)(0),
          vw = (0, Dw.useRef)(0),
          [yw, Rw] = (0, Dw.useState)(!1),
          [Ow, Tw] = (0, Dw.useState)(!1),
          Jw = (0, Dw.useRef)(!1),
          Vw = (0, Dw.useRef)(null),
          rw = ww => {
            Jw.current = ww, Tw(ww), ww || (clearTimeout(Vw.current), Vw.current = null)
          };
        (0, Dw.useEffect)((() => () => {
          clearTimeout(Vw.current)
        }), []);
        const Xw = (0, Dw.useRef)(null),
          Nw = (0, Dw.useRef)(null),
          wP = (0, Dw.useRef)(null);
        (0, aw.j)("secsToRespawn", (ww => {
          console.log("Received new secsToRespawn with", ww, "and current canRespawn value of ", iw.current), Sw.current = ww, DP()
        })), (0, aw.j)("autoRespawn", (ww => {
          console.log("Received autorespawn", ww, "current canRespawn value of ", zw.current), iw.current = ww, DP()
        }));
        const PP = ww => {
          console.log("Updating respawn component from localPlayerAliveSet. isAlive:", ww), ww || Gw.current++, Yw.current = ww, DP()
        };
        (0, Iw.c)("localPlayerAliveSet", PP), (0, ow.i)(MD.E, (ww => {
          "connected" === ww && !Yw.current && iw.current && zw.current <= 0 && (vw.current = 0, jP())
        })), (0, ow.i)(ND, (() => {
          Yw.current || iw.current || !mD.b.get("useRespawnButton") || (rw(!0), uP(1e3 * Math.max(zw.current, 0)), zw.current <= 0 && jP())
        })), (0, Dw.useEffect)((() => {
          const ww = hw.gameBridge.latest("localPlayerAlive");
          ww === Yw.current ? (console.log("Updating respawn component from initial mount"), DP()) : PP(ww)
        }), []), (0, Dw.useEffect)((() => {
          if (tw) return sw.d.set({
            deathScreenShown: !0
          }), () => {
            sw.d.set({
              deathScreenShown: !1
            })
          }
        }), [tw]), (0, Dw.useEffect)((() => {
          if (tw) {
            Rw(!1);
            const ww = setTimeout((() => {
              Rw(!0)
            }), 600);
            return () => {
              clearTimeout(ww)
            }
          }
          return () => {}
        }), [tw]);
        (0, Iw.c)("kill", (ww => {
          let {
            killer: Pw,
            victim: Uw,
            withItem: Fw
          } = ww;
          if (!Uw.local) return;
          const Dw = ((ww, Pw) => {
            if (ww.local) {
              const ww = Pu[Pw];
              return ww ? uw(ww) : null
            }
            const Uw = SD(ww, uw);
            return Uw ? uw("respawnPage:killedBy", {
              name: Uw
            }) : null
          })(Pw, Fw);
          Dw && Ww({
            text: Dw,
            deathCount: Yw.current ? Gw.current + 1 : Gw.current
          })
        }));
        const UP = () => {
            tw && iw.current && Yw.current && yw && ew(!1)
          },
          FP = tw && iw.current && Yw.current && yw && !pw;
        (0, ow.i)("usedKeyboard", (() => {
          UP()
        })), (0, VD.e)("respawn", FP, UP);
        const DP = () => {
            Zw(Sw.current >= 3 || !iw.current), Yw.current ? (clearInterval(kw.current), kw.current = null, Jw.current && rw(!1), iw.current && !(0, mP.i)() ? nw() : ew(!1)) : (ew(!0), zw.current = Sw.current, nw(), console.log("Running respawn stats updated", iw.current, zw.current), iw.current && zw.current <= 0 && jP(), clearInterval(kw.current), zw.current > 0 && (kw.current = setInterval((() => {
              zw.current = Math.max(zw.current - 1, 0), nw(), zw.current <= 0 && (clearInterval(kw.current), kw.current = null, (mD.b.get("autoRespawn") || Jw.current) && jP())
            }), 1e3)))
          },
          uP = function() {
            let ww = arguments.length > 0 && void 0 !== arguments[0] ? arguments[0] : 0;
            Jw.current && (clearTimeout(Vw.current), Vw.current = setTimeout((() => {
              Jw.current && !Yw.current && rw(!1)
            }), 5e3 + ww))
          },
          jP = () => {
            if (Date.now() - vw.current > 1e3) {
              const ww = () => {
                hw.gameBridge.send("respawn", null), vw.current = Date.now(), uP()
              };
              mD.b.get("autoRespawn") ? ww() : (clearTimeout(Vw.current), Vw.current = null, (0, HD.gb)((() => {
                ww()
              }), "video_respawn"))
            } else uP()
          },
          pP = (0, Dw.useMemo)((() => {
            var ww;
            return null === (ww = (0, BD.l)(Bw)) || void 0 === ww ? void 0 : ww.otherGameLinksOnRespawnPage
          }), [Bw]),
          oP = 0 === zw.current,
          LP = (null === gw || void 0 === gw ? void 0 : gw.deathCount) === Gw.current ? gw.text : null,
          KP = XD(),
          tP = !1 === (0, ID.j)(),
          eP = null === (0, aw.n)("postMatchReport"),
          [QP, hP] = (0, Dw.useState)(!1),
          [EP, ZP] = (0, Dw.useState)(KP);
        EP !== KP ? (ZP(KP), hP(!KP && eP)) : QP && tw && hP(!1), (0, Dw.useEffect)((() => {
          if (!QP) return;
          const ww = setTimeout((() => {
            hP(!1)
          }), 3e3);
          return () => {
            clearTimeout(ww)
          }
        }), [QP]);
        const gP = KP || QP && !tw && !Yw.current || Ow,
          WP = (tw && Qw || gP) && !pw,
          nP = function(ww, Pw) {
            const {
              isUiHiddenByPostMatch: Uw
            } = (0, sw.p)(["isUiHiddenByPostMatch"]), Fw = XD(), [uw, jw] = (0, Dw.useState)(!1), [pw, ow] = (0, Dw.useState)(!1);
            !uw && ww && Fw && jw(!0), !pw || uw && !Uw ? uw && pw && !ww && jw(!1) : ow(!1);
            const Lw = uw && !Uw && !pw && !Pw;
            return (0, Dw.useEffect)((() => {
              if (!Lw) return;
              const ww = setTimeout((() => {
                ow(!0)
              }), 1e4);
              return () => {
                clearTimeout(ww)
              }
            }), [Lw]), uw
          }(WP, pw),
          sP = Lw && FP && null !== (ww = null === (Pw = (0, rP.h)()) || void 0 === Pw ? void 0 : Pw.getBoundButton("menuConfirm")) && void 0 !== ww ? ww : null,
          aP = (ww, Pw) => uw("respawnPage:actionInSeconds", {
            action: ww,
            seconds: Pw
          }),
          AP = ww => oP ? ww : aP(ww, zw.current),
          lP = ww => {
            const Pw = Sw.current;
            return (0, Kw.jsx)("span", {
              className: "RespawnActionLabel",
              "data-fit": Pw > 0 ? aP(ww, Pw) : ww,
              children: (0, Kw.jsx)("span", {
                children: AP(ww)
              })
            })
          },
          dP = (0, Kw.jsxs)(Kw.Fragment, {
            children: [null === sP && (Yw.current ? uw("respawnPage:pressAnywhereToContinue") : oP ? uw("respawnPage:respawning") : AP(uw("general:respawn"))), null !== sP && (0, Kw.jsx)(JD.c, {
              text: uw("controller:screensPressToContinue", {
                button: JD.e
              }),
              glyph: sP,
              className: "AutoRespawnContinueGlyph"
            })]
          });
        return (0, Kw.jsx)(nD.d, {
          showing: tw && !Ow,
          globallyUniqueKey: "RespawnComponent",
          alwaysMountChildren: !0,
          children: (0, Kw.jsx)(qD.c, {
            show: tw || gP,
            className: jw()({
              RespawnFramingPostMatch: gP,
              RespawnBannerTail: gP && !KP,
              RespawnOverGameResults: tP
            }),
            "data-holds-camera-keeper": "",
            children: (0, Kw.jsxs)(sD.e, {
              close: () => {
                ew(!1)
              },
              togglePointerLock: !1,
              closeOnPressBackground: !1,
              className: "RespawnBackgroundScreen",
              padLayerKind: iw.current || pw || Ow ? null : "death",
              padBackCloses: !1,
              cameraKeeper: !0,
              children: [(0, YD.is99NightsCrazyGamesBundle)() && (0, Kw.jsx)(dD.e, {
                onClick: fD.g,
                children: uw("homePage:backToGames")
              }), (0, Kw.jsxs)("div", {
                className: "RespawnContainer",
                onClick: UP,
                children: [(0, Kw.jsxs)("div", {
                  className: "RespawnTop",
                  children: [(0, Kw.jsx)("div", {
                    ref: Nw,
                    className: "RespawnSideSquareBannerDiv",
                    children: Uw[0] > 925 && (0, rD.m)() && (0, Kw.jsx)(lD.d, {
                      info: {
                        adType: "square",
                        adId: 1,
                        adAlias: "banner_respawn_1"
                      },
                      sizeInfo: {
                        parentRef: Nw
                      },
                      showing: WP,
                      keepsAd: nP,
                      horizontalAlign: "start",
                      extraContrastBackgroundBox: "left",
                      noFillShowBloxdAdProbability: 0
                    })
                  }), (0, Kw.jsx)("div", {
                    className: "RespawnMainContent",
                    children: (0, Kw.jsxs)(AD.d, {
                      level: 3,
                      surface: "page",
                      className: jw()("RespawnMainContentInner", {
                        RespawnMainContentInnerPad: Lw
                      }),
                      children: [iw.current && (null === Aw || void 0 === Aw ? void 0 : Aw({
                        secondsLeft: zw.current,
                        totalSeconds: Sw.current,
                        alive: Yw.current,
                        showing: tw,
                        status: dP
                      })), iw.current && !Aw && (0, Kw.jsxs)("div", {
                        className: "AutoRespawnDeathInfo",
                        children: [(0, Kw.jsxs)("div", {
                          className: "AutoRespawnDeathTitle FullyFancyText",
                          children: [(0, Kw.jsx)(xw.b, {
                            name: "skull",
                            className: "AutoRespawnDeathIcon"
                          }), uw("respawnPage:youDied")]
                        }), (0, Kw.jsx)("div", {
                          className: "AutoRespawnDeathCause FullyFancyText",
                          children: dP
                        }), LP && (0, Kw.jsx)("div", {
                          className: "AutoRespawnStatus",
                          children: LP
                        })]
                      }), !iw.current && (HP = (0, Kw.jsxs)(Kw.Fragment, {
                        children: [(0, Kw.jsxs)("div", {
                          className: jw()("RespawnPageButtons", {
                            RespawnPageButtonsVertical: !pP
                          }),
                          children: [mw && (0, Kw.jsx)(dD.n, {
                            className: "RespawnPageButton",
                            padDefaultFocus: !0,
                            onClick: Hw,
                            disabled: !oP || !yw,
                            touchPressOn: "pointerup",
                            children: lP(uw("respawnPage:playAgain"))
                          }), fw && (0, Kw.jsx)(dD.g, {
                            className: "RespawnPageButton",
                            onClick: jP,
                            padDefaultFocus: !mw,
                            padBack: "sessionBasedGame:stayInLobby" === qw,
                            disabled: !oP || !yw,
                            touchPressOn: "pointerup",
                            children: lP(uw(qw))
                          }), !(0, YD.is99NightsCrazyGamesBundle)() && (0, Kw.jsx)(dD.P, {
                            className: "RespawnPageButton",
                            onClick: fD.g,
                            disabled: !oP || !yw,
                            touchPressOn: "pointerup",
                            children: lP(uw("respawnPage:exitGame"))
                          })]
                        }), pP && (0, Kw.jsxs)("div", {
                          className: "RespawnPageOtherGames",
                          children: [(0, Kw.jsx)("div", {
                            className: "RespawnPanelSectionTitle",
                            children: uw("respawnPage:orTry")
                          }), (0, Kw.jsx)("div", {
                            className: "RespawnPageOtherGameThumbnails",
                            children: pP.map((ww => (0, Kw.jsx)(zD.h, {
                              source: {
                                type: "game",
                                gameNameWithVariation: ww
                              },
                              disabled: !oP || !yw,
                              gameWidth: "13rem",
                              hideDescription: !0,
                              hideFavourites: !0,
                              hideCcu: !0,
                              onClick: () => {
                                (0, sw.m)("inGameReplay"), Fw((0, aD.b)(ww))
                              }
                            }, ww)))
                          })]
                        })]
                      }), dw ? dw(HP, tw) : HP), tw && (0, Kw.jsx)(cD, {})]
                    })
                  }), (0, Kw.jsx)("div", {
                    ref: wP,
                    className: "RespawnSideSquareBannerDiv"
                  })]
                }), (0, Kw.jsx)("div", {
                  ref: Xw,
                  className: "RespawnBottom",
                  children: (0, rD.m)() && (0, Kw.jsx)(lD.d, {
                    info: {
                      adType: "leaderboard",
                      adId: 1,
                      adAlias: "banner_respawn_2"
                    },
                    sizeInfo: {
                      parentRef: Xw
                    },
                    showing: WP,
                    keepsAd: nP,
                    verticalAlign: "end",
                    extraContrastBackgroundBox: "bottom",
                    noFillShowBloxdAdProbability: 1
                  })
                })]
              })]
            })
          })
        });
        var HP
      }));

    function Fu(ww) {
      let {
        children: Pw
      } = ww;
      return (0, Iw.h)("connectedGame", (ww => ww.replay)) ? null : (0, Dw.createElement)(Dw.Fragment, null, Pw)
    }
    var Du = Uw(39027),
      uu = Uw(4933),
      ju = Uw(41999),
      pu = Uw(42006),
      ou = Uw(4290),
      Lu = Uw(42013),
      Ku = Uw(7036);

    function tu(ww) {
      let {
        view: Pw
      } = ww;
      const Uw = (0, Iw.i)("players"),
        Fw = Pw.advanced,
        [uw, pw] = (0, Dw.useState)((() => new Set)),
        ow = Pw.groups.flatMap((ww => ww.rows)),
        tw = (0, Dw.useRef)(null),
        {
          after: ew
        } = (0, Ku.g)(tw, "x");
      return (0, Kw.jsx)("div", {
        ref: tw,
        className: jw()("PostMatchAdvanced", {
          MoreRight: ew
        }),
        children: (0, Kw.jsxs)("table", {
          className: "PostMatchAdvancedTable",
          children: [(0, Kw.jsx)("thead", {
            children: (0, Kw.jsxs)("tr", {
              children: [(0, Kw.jsx)("th", {
                className: "PostMatchAdvancedCorner"
              }), ow.map((ww => {
                var Pw;
                const Fw = (0, ju.q)(ww, Uw.byId);
                return (0, Kw.jsxs)("th", {
                  className: jw()("PostMatchAdvancedPlayer", {
                    IsLocal: ww.isLocal,
                    Left: !0 === ww.left
                  }),
                  style: {
                    "--teamColour": null !== (Pw = ww.colour) && void 0 !== Pw ? Pw : void 0
                  },
                  children: [(0, Kw.jsx)("span", {
                    className: "PostMatchAdvancedAvatar",
                    children: Fw && (0, Kw.jsx)(ou.d, {
                      cosmetics: Fw
                    })
                  }), (0, Kw.jsx)("span", {
                    className: "PostMatchAdvancedName",
                    children: ww.name
                  }), (0, Kw.jsx)(pu.b, {
                    row: ww
                  }), (0, Kw.jsx)(pu.f, {
                    row: ww
                  })]
                }, ww.index)
              }))]
            })
          }), (0, Kw.jsx)("tbody", {
            children: Fw.map((ww => {
              const Pw = uw.has(ww.key);
              return (0, Kw.jsxs)(Dw.Fragment, {
                children: [(0, Kw.jsx)("tr", {
                  className: "PostMatchAdvancedSection",
                  children: (0, Kw.jsx)("th", {
                    colSpan: ow.length + 1,
                    children: (0, Kw.jsxs)("button", {
                      type: "button",
                      className: "PostMatchAdvancedSectionToggle SmallTextBold",
                      "aria-expanded": !Pw,
                      onClick: () => {
                        const Uw = new Set(uw);
                        Pw ? Uw.delete(ww.key) : Uw.add(ww.key), pw(Uw)
                      },
                      children: [(0, Kw.jsx)(xw.b, {
                        name: "angle-down",
                        className: jw()("PostMatchAdvancedChevron", {
                          Folded: Pw
                        })
                      }), (0, Kw.jsx)(Lw.d, {
                        text: ww.label
                      })]
                    })
                  })
                }), !Pw && ww.columns.map((ww => (0, Kw.jsxs)("tr", {
                  children: [(0, Kw.jsx)("th", {
                    className: "PostMatchAdvancedStat",
                    children: (0, Kw.jsx)(Lu.b, {
                      column: ww
                    })
                  }), ow.map((Pw => {
                    var Uw;
                    return (0, Kw.jsx)("td", {
                      className: jw()({
                        IsLocal: Pw.isLocal,
                        Left: !0 === Pw.left
                      }),
                      children: (null !== (Uw = Pw.stats[ww.key]) && void 0 !== Uw ? Uw : 0).toLocaleString()
                    }, Pw.index)
                  }))]
                }, ww.key)))]
              }, ww.key)
            }))
          })]
        })
      })
    }
    var eu = Uw(42019),
      Qu = Uw(39079),
      hu = Uw(6612);
    const Eu = (0, Dw.lazy)((() => (0, uu.d)(Promise.all([Uw.e(325), Uw.e(324)]).then((() => Uw(55372))), (ww => ww.PostMatchWinners)))),
      Zu = {
        victory: "postMatch:victory",
        defeat: "postMatch:defeat",
        draw: "postMatch:draw",
        coop: "postMatch:gameOver",
        over: "postMatch:matchOver"
      },
      gu = (0, Dw.memo)((function() {
        var ww;
        const Pw = (0, aw.n)("postMatchReport"),
          Uw = (0, ID.j)(),
          Fw = (0, Du.c)(),
          uw = !0 === Uw && !Fw,
          [jw, pw] = (0, Dw.useState)(null),
          {
            isUiHidden: ow
          } = (0, sw.p)(["isUiHidden"]),
          Lw = null !== Pw && uw && jw !== Pw.matchKey && !ow,
          tw = null !== (ww = null === Pw || void 0 === Pw ? void 0 : Pw.matchKey) && void 0 !== ww ? ww : null,
          ew = (0, Dw.useRef)({
            key: null,
            at: 0
          });
        null !== tw && ew.current.key !== tw && (ew.current = {
          key: tw,
          at: performance.now()
        });
        const Qw = (0, aw.n)("postMatchLobby"),
          hw = (0, Dw.useRef)({
            lobby: null,
            at: 0
          });
        return hw.current.lobby !== Qw && (hw.current = {
          lobby: Qw,
          at: performance.now()
        }), (0, Dw.useEffect)((() => {
          null === tw ? (0, ID.g)() : (0, ID.e)(tw)
        }), [tw]), (0, Dw.useEffect)((() => {
          null !== tw && void 0 !== Uw && (0, ID.h)(tw, Uw)
        }), [tw, Uw]), (0, Qu.q)(Lw), (0, Qu.c)(Lw), (0, Kw.jsx)(nD.d, {
          showing: Lw,
          globallyUniqueKey: "PostMatchScreen",
          children: Lw && null !== Pw && (0, Kw.jsx)(nu, {
            Wt: Pw,
            arrivedAt: ew.current.at,
            lobbyStartsAt: Wu(Qw, hw.current.at),
            close: () => {
              pw(Pw.matchKey)
            }
          }, Pw.matchKey)
        })
      }));

    function Wu(ww, Pw) {
      if (null !== ww) return ww.neverStarts ? "never" : null === ww.startsInMs ? null : Pw + ww.startsInMs
    }

    function nu(ww) {
      let {
        Wt: Pw,
        arrivedAt: Uw,
        lobbyStartsAt: Fw,
        close: uw
      } = ww;
      const pw = (0, Iw.i)("players"),
        ow = (0, Dw.useMemo)((() => {
          var ww;
          return (0, ju.i)(Pw, null !== (ww = pw.localId) && void 0 !== ww ? ww : null)
        }), [Pw, pw.localId]),
        Lw = (0, eu.f)("number" === typeof Fw ? Fw : Uw + 1e3 * Pw.secsUntilLobby),
        tw = "number" === typeof Fw,
        [ew] = (0, Dw.useState)((() => performance.now())),
        Qw = (0, Dw.useRef)({
          soon: tw,
          at: 0
        });
      Qw.current.soon !== tw && (Qw.current = {
        soon: tw,
        at: performance.now()
      });
      const hw = (0, Qu.k)(ew),
        Ew = (0, Qu.n)(Qw.current.at),
        [Zw, gw] = (0, Dw.useState)(!1),
        Ww = ow.advanced.length > 0,
        nw = XD(),
        aw = function() {
          const [ww] = (0, Mw.d)();
          return ww > 925
        }(),
        {
          isTouchScreen: Aw
        } = (0, sw.p)(["isTouchScreen"]),
        lw = ow.winners.length > 0 && !Zw;
      return (0, Kw.jsx)(sD.e, {
        close: uw,
        togglePointerLock: !1,
        closeOnPressBackground: !1,
        className: jw()("PostMatchScreen", `Result-${ow.result}`, {
          WithBanners: nw,
          WithSideBanner: nw && aw,
          TouchScreen: Aw
        }),
        padBackCloses: !0,
        cameraKeeper: !0,
        centerChildren: !1,
        children: (0, Kw.jsxs)("div", {
          className: "PostMatchLayout",
          children: [(0, Kw.jsxs)("div", {
            className: "PostMatchHeader",
            children: [(0, Kw.jsx)(Au, {
              view: ow
            }), lw && (0, Kw.jsx)(Dw.Suspense, {
              fallback: null,
              children: (0, Kw.jsx)(Eu, {
                view: ow
              })
            }), (0, Kw.jsxs)("div", {
              className: "PostMatchHeaderSide",
              children: ["never" !== Fw && (0, Kw.jsx)("div", {
                className: "PostMatchCountdown SmallTextBold",
                children: null === Fw ? (0, Kw.jsx)(au, {}) : (0, Kw.jsx)(su, {
                  seconds: Lw
                })
              }), (0, Kw.jsx)(du, {
                enabled: hw,
                settled: Ew,
                close: uw,
                inLobby: void 0 !== Fw,
                startingSoon: tw,
                advancedToggle: Ww ? {
                  open: Zw,
                  toggle: () => {
                    gw(!Zw)
                  }
                } : null
              }), (0, Kw.jsx)("div", {
                className: "PostMatchToastSlot",
                ref: hu.b
              })]
            })]
          }), (0, Kw.jsxs)("div", {
            className: "PostMatchBody",
            children: [Zw && (0, Kw.jsx)(tu, {
              view: ow
            }), !Zw && Pw.columns.length > 0 && (0, Kw.jsx)(pu.j, {
              view: ow
            })]
          })]
        })
      })
    }

    function su(ww) {
      let {
        seconds: Pw
      } = ww;
      const {
        t: Uw
      } = (0, lw.F)();
      return (0, Kw.jsx)(Kw.Fragment, {
        children: Uw("postMatch:nextGameIn", {
          seconds: String(Pw)
        })
      })
    }

    function au() {
      const {
        t: ww
      } = (0, lw.F)();
      return (0, Kw.jsx)(Kw.Fragment, {
        children: ww("clientGameLobby:waiting")
      })
    }

    function Au(ww) {
      var Pw;
      let {
        view: Uw
      } = ww;
      const {
        t: Fw
      } = (0, lw.F)(), {
        Wt: Dw,
        result: uw
      } = Uw, jw = Uw.winningGroup;
      return (0, Kw.jsxs)("div", {
        className: "PostMatchBanner",
        children: [(0, Kw.jsx)("div", {
          className: "PostMatchResult FullyFancyText",
          children: Fw(Zu[uw])
        }), (0, Kw.jsxs)("div", {
          className: "PostMatchSubline SmallTextBold",
          children: [null !== Dw.headline && (0, Kw.jsx)(Lw.d, {
            text: Dw.headline
          }), null === Dw.headline && void 0 !== jw && (0, Kw.jsxs)("span", {
            children: [(0, Kw.jsx)(pu.l, {
              Wt: Dw,
              group: jw
            }), " ", Fw(void 0 === (null === (Pw = Dw.teamLabels) || void 0 === Pw ? void 0 : Pw[jw.team]) ? "postMatch:teamWins" : "postMatch:sideWins")]
          }), null === Dw.headline && void 0 === jw && !Dw.teams && (0, Kw.jsx)(lu, {
            view: Uw
          })]
        })]
      })
    }

    function lu(ww) {
      let {
        view: Pw
      } = ww;
      const {
        t: Uw
      } = (0, lw.F)(), {
        local: Fw
      } = Pw, Dw = Pw.rows.filter((ww => !0 !== ww.left)), uw = Dw.find((ww => ww.won)), jw = Dw.filter((ww => !ww.isLocal));
      if (null !== Fw && Fw.won) {
        var pw, ow;
        if (2 === Dw.length) return (0, Kw.jsx)("span", {
          children: Uw("postMatch:youBeat", {
            name: null !== (pw = null === (ow = jw[0]) || void 0 === ow ? void 0 : ow.name) && void 0 !== pw ? pw : ""
          })
        });
        if (Dw.length < 2) return null
      }
      return null !== Fw && Dw.length > 2 && (0, ju.k)(Pw.Wt) ? (0, Kw.jsxs)("span", {
        children: [Uw("postMatch:yourPlace", {
          place: String((0, ju.m)(Fw)),
          count: String(Pw.rows.length)
        }), !Fw.won && void 0 !== uw && ` \xb7 ${Uw("postMatch:playerWins",{name:uw.name})}`]
      }) : void 0 !== uw ? (0, Kw.jsx)("span", {
        children: Uw("postMatch:playerWins", {
          name: uw.name
        })
      }) : null
    }

    function du(ww) {
      let {
        enabled: Pw,
        settled: Uw,
        close: Fw,
        inLobby: Dw,
        startingSoon: uw,
        advancedToggle: jw
      } = ww;
      const {
        t: pw
      } = (0, lw.F)(), ow = (0, wu.e)(), Lw = (0, aw.n)("usePlayAgainButton");
      return (0, Kw.jsxs)("div", {
        className: "PostMatchActions",
        children: [null !== jw && (0, Kw.jsxs)(dD.k, {
          className: "PostMatchAction PostMatchAdvancedToggle",
          onClick: jw.toggle,
          analyticsClick: {
            id: "post_match.advanced",
            value: jw.open ? "close" : "open"
          },
          touchPressOn: "pointerup",
          children: [(0, Kw.jsx)(xw.b, {
            name: jw.open ? "arrow-left" : "list"
          }), " ", pw(jw.open ? "postMatch:backToResults" : "postMatch:advancedStats")]
        }), uw && (0, Kw.jsx)(dD.n, {
          className: "PostMatchAction PostMatchPlayInLobby",
          onClick: () => {
            Uw && (bD(), Fw())
          },
          analyticsClick: Uw ? {
            id: "post_match.play_in_lobby"
          } : void 0,
          padDefaultFocus: !0,
          disabled: !Pw,
          touchPressOn: "pointerup",
          children: pw("postMatch:playInLobby")
        }), !uw && (0, Kw.jsx)(dD.g, {
          className: "PostMatchAction",
          onClick: () => {
            Uw && (Dw && bD(), Fw())
          },
          analyticsClick: Uw ? {
            id: "post_match.stay",
            value: Dw ? "respawn" : "close"
          } : void 0,
          padDefaultFocus: !Lw,
          padBack: !Dw,
          disabled: !Pw,
          touchPressOn: "pointerup",
          children: pw("sessionBasedGame:stayInLobby")
        }), !uw && Lw && (0, Kw.jsx)(dD.n, {
          className: "PostMatchAction",
          padDefaultFocus: !0,
          analyticsClick: Uw ? {
            id: "post_match.play_again"
          } : void 0,
          onClick: () => {
            Uw && ow()
          },
          disabled: !Pw,
          touchPressOn: "pointerup",
          children: pw("respawnPage:playAgain")
        })]
      })
    }
    var Hu = Uw(42022);
    const qu = [{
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
      Mu = [{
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
      mu = {
        duration: 300,
        easing: "ease-out",
        fill: "forwards"
      },
      fu = {
        duration: 400,
        easing: "ease-out",
        fill: "forwards"
      },
      Bu = (0, Dw.memo)((function() {
        const ww = (0, Dw.useRef)(null),
          Pw = (0, Dw.useRef)(null);

        function Uw(Uw) {
          var Fw;
          let {
            DD: Dw,
            screenPos: uw
          } = Uw;
          const jw = ww.current;
          null === (Fw = Pw.current) || void 0 === Fw || Fw.cancel(), jw.classList.remove("HitmarkerCrit"), uw ? (jw.style.left = `${uw.x}%`, jw.style.top = `${uw.y}%`) : (jw.style.left = "50%", jw.style.top = "50%"), jw.style.rotate = 16 * (Math.random() - .5) + "deg", Dw && jw.classList.add("HitmarkerCrit");
          const pw = jw.animate(Dw ? Mu : qu, Dw ? fu : mu);
          Pw.current = pw, pw.onfinish = () => {
            jw.classList.remove("HitmarkerCrit")
          }
        }
        return (0, ow.i)("localGunHitmarker", (ww => {
          let {
            DD: Pw
          } = ww;
          Uw({
            DD: Pw
          })
        })), (0, ow.i)("yourAttackHit", (ww => {
          let {
            DD: Pw,
            screenPos: Fw
          } = ww;
          Uw({
            DD: Pw,
            screenPos: sw.d.get("isTouchScreen") ? Fw : void 0
          })
        })), (0, ow.i)("sendHitmarker", (ww => {
          let {
            DD: Pw,
            screenPos: Fw
          } = ww;
          Uw({
            DD: Pw,
            screenPos: Fw
          })
        })), (0, Kw.jsxs)("div", {
          ref: ww,
          className: "Hitmarker",
          children: [(0, Kw.jsx)("div", {
            className: "HitmarkerBar"
          }), (0, Kw.jsx)("div", {
            className: "HitmarkerBar"
          }), (0, Kw.jsx)("div", {
            className: "HitmarkerBar"
          }), (0, Kw.jsx)("div", {
            className: "HitmarkerBar"
          })]
        })
      }));
    var zu = Uw(12080);

    function Yu() {
      const ww = (0, Dw.useRef)(!0);
      return (0, ow.i)("localBlockMined", (() => {
        TU.h.play("blockMined")
      })), (0, ow.i)("yourAttackHit", (0, zu.h)((() => {
        TU.h.play("hitLanded")
      }))), (0, ow.i)("localGunHitmarker", (() => {
        TU.h.play("hitLanded")
      })), (0, ow.i)("damagedByOtherPlayer", (0, zu.h)((() => {
        TU.h.play("damageTaken")
      }))), (0, Iw.c)("localPlayerAliveSet", (Pw => {
        !Pw && ww.current && TU.h.play("death"), ww.current = Pw
      })), null
    }
    var Su = Uw(4378),
      iu = Uw.n(Su),
      ku = Uw(2687),
      xu = Uw(2671),
      Gu = Uw(6183),
      vu = Uw(38707),
      Cu = Uw(42038);
    const yu = Jw.wd ? 7e7 : 7e3,
      Ru = iu()("#ffffff").alpha(.5).string();

    function Ou(ww) {
      const Pw = (0, Gu.d)(ww);
      return void 0 !== Pw && "Gun" === (0, vu.itemTypeOf)(Pw)
    }

    function cu(ww) {
      if (!ww) return console.error(`Killfeed colour was ${ww}`), null;
      try {
        return iu()(ww)
      } catch {
        return console.warn(`Killfeed colour ${ww} is not a colour`), null
      }
    }

    function Tu(ww) {
      return (0, zu.e)(ww.id, (() => ww.local))
    }
    const Ju = "MeasuringRows",
      Vu = "OverTouchKeys";
    const ru = (0, Dw.memo)((function() {
      const {
        t: ww
      } = (0, lw.F)(), Pw = (0, Dw.useRef)([]), Uw = (0, Cw.e)(), [Fw, uw] = (0, Dw.useState)(null), pw = function(ww) {
        const [Pw, Uw] = (0, Dw.useState)(0), Fw = (0, Dw.useCallback)((ww => {
          const Pw = () => {
              var Pw, Fw, Dw, uw;
              ww.classList.add(Ju);
              const jw = [...ww.querySelectorAll(":scope > .IndividualKillWrapper")].map((ww => ww.getBoundingClientRect()));
              ww.classList.remove(Ju);
              const pw = null !== (Pw = null === (Fw = jw[0]) || void 0 === Fw ? void 0 : Fw.top) && void 0 !== Pw ? Pw : 0,
                ow = null !== (Dw = null === (uw = jw.at(-1)) || void 0 === uw ? void 0 : uw.bottom) && void 0 !== Dw ? Dw : 0,
                Lw = [];
              let Kw = 1 / 0,
                tw = -1 / 0;
              for (let ww = jw.length - 1; ww >= 0; ww--) Kw = Math.min(Kw, jw[ww].left), tw = Math.max(tw, jw[ww].right), Lw[ww] = {
                left: Kw,
                right: tw
              };
              let ew = 0;
              for (; ew < jw.length;) {
                const ww = (0, ZP.k)(Lw[ew].left, Lw[ew].right, pw);
                if (null === ww || ow - (jw[ew].top - pw) <= ww - ZP.e) break;
                ew++
              }
              Uw(ew)
            },
            Fw = document.querySelector(Cu.h),
            Dw = new ResizeObserver(Pw);
          return Fw && Dw.observe(Fw), Pw(), {
            layout: Pw,
            clear: () => {
              Dw.disconnect(), Uw(0)
            }
          }
        }), []), uw = (0, ZP.s)(ww, Fw);
        return (0, Dw.useLayoutEffect)((() => {
          uw()
        })), (0, ow.i)(Cu.d, uw), Pw
      }(Fw);
      (0, ow.i)(jP.d, Uw), (0, Iw.c)("kill", (function(Fw) {
        var Dw, uw, jw, pw, ow, Lw, Kw, tw, ew, Qw;
        const {
          killer: Ew,
          victim: Zw,
          withItem: gw,
          killstreak: Ww
        } = Fw, nw = Pw.current;
        if (nw.length >= 3) {
          const ww = nw.shift();
          clearTimeout(ww.timeout)
        }
        const sw = hw.gameBridge.latest("hiddenPlayerNames"),
          aw = (0, jP.g)(),
          Aw = cu(Ew.colour),
          lw = cu(Zw.colour),
          dw = {
            deadName: SD(Zw, ww),
            killerName: SD(Ew, ww),
            isFriend: {
              killer: (0, ku.g)(Ew.realName, sw),
              dead: (0, ku.g)(Zw.realName, sw)
            },
            withItem: gw,
            wasHeadshot: null !== Ew.id && null !== Zw.id && null !== (Dw = null === aw || void 0 === aw || null === (uw = aw.headshot) || void 0 === uw ? void 0 : uw.call(aw, Ew.id, Zw.id)) && void 0 !== Dw && Dw,
            killstreakLabel: Ww >= 2 && null !== (jw = null === aw || void 0 === aw || null === (pw = aw.streakLabel) || void 0 === pw ? void 0 : pw.call(aw, Ww)) && void 0 !== jw ? jw : null,
            killstreak: Ww,
            isLocal: Tu(Ew) || Tu(Zw),
            timeout: setTimeout((() => {
              nw.shift(), Uw()
            }), yu),
            reactId: `${null!==(ow=Ew.id)&&void 0!==ow?ow:Ew.shownName}|${null!==(Lw=Zw.id)&&void 0!==Lw?Lw:Zw.shownName}|${Date.now()}`,
            kill: Fw,
            arrivedAt: performance.now(),
            killerBackground: null !== (Kw = null === Aw || void 0 === Aw ? void 0 : Aw.alpha(.5).string()) && void 0 !== Kw ? Kw : Ru,
            deadBackground: null !== (tw = null === lw || void 0 === lw ? void 0 : lw.alpha(.5).string()) && void 0 !== tw ? tw : Ru,
            killerColour: null !== (ew = null === Aw || void 0 === Aw ? void 0 : Aw.string()) && void 0 !== ew ? ew : null,
            deadColour: null !== (Qw = null === lw || void 0 === lw ? void 0 : lw.string()) && void 0 !== Qw ? Qw : null
          };
        nw.push(dw), Uw()
      })), (0, Dw.useEffect)((() => {
        const ww = Pw.current;
        return () => {
          for (; ww.length > 0;) {
            const {
              timeout: Pw
            } = ww.pop();
            clearTimeout(Pw)
          }
        }
      }), []);
      const Lw = (0, jP.g)(),
        tw = new Set(Pw.current.slice(0, pw).map((ww => {
          let {
            reactId: Pw
          } = ww;
          return Pw
        })));
      return (0, Kw.jsx)("div", {
        ref: uw,
        className: "Killfeed",
        children: Pw.current.map((ww => {
          var Pw, Uw, Fw;
          let {
            kill: Dw,
            arrivedAt: uw,
            deadName: pw,
            killerName: ow,
            withItem: ew,
            wasHeadshot: Qw,
            killstreak: hw,
            killstreakLabel: Ew,
            isLocal: Zw,
            killerBackground: gw,
            deadBackground: Ww,
            killerColour: nw,
            deadColour: sw,
            reactId: aw,
            isFriend: Aw
          } = ww;
          const lw = null !== (Pw = null === Lw || void 0 === Lw || null === (Uw = Lw.mark) || void 0 === Uw ? void 0 : Uw.call(Lw, Dw, uw)) && void 0 !== Pw ? Pw : null;
          return (0, Kw.jsxs)(AD.d, {
            level: 3,
            className: jw()("IndividualKillWrapper SmallTextLight", null === lw || void 0 === lw ? void 0 : lw.className, {
              Local: Zw,
              [Vu]: tw.has(aw)
            }),
            style: {
              "--killfeedBackground": `linear-gradient(90deg, ${gw} calc(100% - 10rem), ${Ww} 100%)`,
              "--killfeedKillerColour": null !== nw && void 0 !== nw ? nw : void 0,
              "--killfeedDeadColour": null !== sw && void 0 !== sw ? sw : void 0
            },
            children: [hw >= 2 && null === Ew && (0, Kw.jsx)("div", {
              className: "KillfeedKillstreak",
              children: (0, Jw.I)(hw)
            }), (0, Kw.jsx)("div", {
              className: "KillfeedKillerName",
              children: ow
            }), Aw.killer && (0, Kw.jsx)(xu.b, {}), null !== Ew && (0, Kw.jsx)("div", {
              className: "KillfeedKillstreak",
              children: Ew
            }), (0, Kw.jsx)("div", {
              className: jw()("KillfeedItem", {
                Gun: Ou(ew)
              }),
              children: (0, Kw.jsx)(Sw.e, {
                itemName: ew,
                amount: 0,
                gunTransform: "scaleX(-1)",
                itemMarginTop: 0
              })
            }), Qw ? (0, Kw.jsx)(xw.b, {
              name: "crosshairs",
              className: "3x KillfeedHeadshotIcon"
            }) : null, (null === lw || void 0 === lw ? void 0 : lw.tag) && (0, Kw.jsx)("div", {
              className: "KillfeedTag",
              children: lw.tag
            }), (0, Kw.jsx)("div", {
              className: "KillfeedDeadName",
              children: null !== (Fw = null === lw || void 0 === lw ? void 0 : lw.victimName) && void 0 !== Fw ? Fw : pw
            }), Aw.dead && (0, Kw.jsx)(xu.b, {})]
          }, aw)
        }))
      })
    }));
    var Iu = Uw(42033);
    const Xu = [Nu()];

    function Nu() {
      return {
        source: null,
        direction: null,
        Jtw: null,
        timeout: void 0,
        writtenAngle: null
      }
    }

    function bu(ww) {
      return Xu.find((Pw => null !== Pw.source && Pw.source === ww))
    }

    function wj(ww) {
      clearTimeout(ww.timeout), ww.source = null, ww.direction = null, ww.writtenAngle = null, ww.Jtw && (ww.Jtw.style.rotate = "")
    }
    const Pj = (0, Dw.memo)((function() {
      const [, ww] = (0, Dw.useReducer)((ww => ww + 1), 0);
      return (0, ow.i)("damagedByOtherPlayer", (Pw => {
        let {
          GF: Uw,
          direction: Fw
        } = Pw;
        const Dw = Uw || "nonDirectional",
          uw = function(ww) {
            var Pw;
            const Uw = null !== (Pw = bu(ww)) && void 0 !== Pw ? Pw : Xu.find((ww => null === ww.source));
            if (Uw) return Uw;
            const Fw = {
              source: null,
              direction: null,
              Jtw: null,
              timeout: void 0,
              writtenAngle: null
            };
            return Xu.push(Fw), Fw
          }(Dw);
        clearTimeout(uw.timeout), uw.source = Dw, uw.direction = Fw, uw.timeout = setTimeout((() => {
          wj(uw), ww()
        }), 800), ww()
      })), (0, Iw.c)("kill", (Pw => {
        let {
          killer: Uw,
          victim: Fw
        } = Pw;
        const Dw = (0, zu.e)(Uw.id, (() => Uw.local)) && bu(Fw.id);
        Dw && (wj(Dw), ww())
      })), (0, Dw.useEffect)((() => {
        const ww = (0, Iu.f)("turnDamageIndicators", Uj);
        return () => {
          ww(), Xu.forEach(wj)
        }
      }), []), (0, Kw.jsx)("div", {
        className: "DirectionalDamage",
        children: Xu.map(((ww, Pw) => (0, Kw.jsx)("div", {
          ref: Pw => {
            ww.Jtw = Pw
          },
          className: jw()("DamageIndicator", {
            DamageIndicatorFullCircle: (0, hP.C)(ww.direction),
            DamageIndicatorIdle: null === ww.source
          })
        }, Pw)))
      })
    }));

    function Uj(ww) {
      for (const Pw of Xu) {
        if (null === Pw.source || (0, hP.C)(Pw.direction)) continue;
        const Uw = Pw.direction - ww;
        Uw !== Pw.writtenAngle && (Pw.writtenAngle = Uw, Pw.Jtw.style.rotate = `${Uw}rad`)
      }
    }
    var Fj = Uw(42044),
      Dj = Uw(38115);
    const uj = 20 * Math.PI / 180,
      jj = new Map,
      pj = 25 * Math.PI / 180,
      oj = Array.from({
        length: 6
      }, (() => ({
        kind: null,
        direction: 0,
        shownAt: 0,
        Jtw: null,
        fade: null,
        timeout: void 0,
        writtenAngle: null,
        away: !1
      })));
    let Lj = null,
      Kj = null,
      tj = [];

    function ej(ww) {
      const Pw = "combat" === ww.kind || "explosion" === ww.kind,
        Uw = null !== Kj && null !== ww.writtenAngle && function(ww, Pw, Uw, Fw) {
          const Dw = Pw.width / 3.8,
            uw = (Fw ? .7 : .35) * Dw + 1,
            jw = (Fw ? .175 : .1) * Dw + 1,
            pw = Pw.width / 2 - jw,
            ow = Math.sin(ww),
            Lw = Math.cos(ww),
            Kw = Pw.left + Pw.width / 2 + ow * pw,
            tw = Pw.top + Pw.height / 2 - Lw * pw,
            ew = Math.abs(Lw) * uw + Math.abs(ow) * jw,
            Qw = Math.abs(ow) * uw + Math.abs(Lw) * jw;
          return Uw.some((ww => Kw + ew > ww.left - 2 && Kw - ew < ww.right + 2 && tw + Qw > ww.top - 2 && tw - Qw < ww.bottom + 2))
        }(ww.writtenAngle, Kj, tj, Pw);
      Uw !== ww.away && ww.Jtw && (ww.away = Uw, ww.Jtw.classList.toggle("SoundCueAway", Uw))
    }
    let Qj = 0;

    function hj(ww) {
      var Pw;
      clearTimeout(ww.timeout), null === (Pw = ww.fade) || void 0 === Pw || Pw.cancel(), ww.fade = null, ww.kind = null, ww.writtenAngle = null, ww.away = !1, ww.Jtw && (ww.Jtw.className = "SoundCue SoundCueIdle", ww.Jtw.style.rotate = "")
    }

    function Ej(ww, Pw) {
      var Uw, Fw, Dw;
      const uw = performance.now();
      if (Math.abs((0, Fj.s)(Qj, Pw)) < uj || uw - (null !== (Uw = jj.get(ww)) && void 0 !== Uw ? Uw : -1 / 0) < 250) return;
      jj.set(ww, uw), null === (Fw = Lj) || void 0 === Fw || Fw();
      const jw = function(ww, Pw) {
          const Uw = oj.find((Uw => Uw.kind === ww && Math.abs((0, Fj.s)(Uw.direction, Pw)) < pj));
          if (Uw) return Uw;
          return oj.find((ww => null === ww.kind)) || oj.reduce(((ww, Pw) => Pw.shownAt < ww.shownAt ? Pw : ww))
        }(ww, Pw),
        pw = jw.Jtw;
      pw && (clearTimeout(jw.timeout), null === (Dw = jw.fade) || void 0 === Dw || Dw.cancel(), jw.kind = ww, jw.direction = Pw, jw.shownAt = uw, pw.className = `SoundCue SoundCue-${ww}`, jw.away = !1, Zj(jw, Qj), ej(jw), jw.fade = pw.animate([{
        opacity: 1
      }, {
        opacity: 1,
        offset: .5
      }, {
        opacity: 0
      }], {
        duration: 1200,
        fill: "forwards"
      }), jw.timeout = setTimeout((() => {
        hj(jw)
      }), 1200))
    }

    function Zj(ww, Pw) {
      const Uw = ww.direction - Pw;
      Uw !== ww.writtenAngle && ww.Jtw && (ww.writtenAngle = Uw, ww.Jtw.style.rotate = `${Uw}rad`, ej(ww))
    }

    function gj(ww) {
      Qj = ww;
      for (const Pw of oj) null !== Pw.kind && Zj(Pw, ww)
    }
    const Wj = (0, Dw.memo)((function() {
        const ww = (0, Dw.useRef)(null);
        return (0, Dw.useEffect)((() => {
          const Pw = ww.current,
            Uw = () => {
              const {
                anywhere: ww,
                boxes: Uw
              } = (0, uD.e)();
              Pw.classList.toggle("SoundDirectionsHidden", ww), Kj = Pw.getBoundingClientRect(), tj = Uw;
              for (const Pw of oj) ej(Pw)
            };
          let Fw = 0;
          const Dw = () => {
            cancelAnimationFrame(Fw), Fw = requestAnimationFrame((() => {
              Fw = requestAnimationFrame(Uw)
            }))
          };
          Uw(), Lj = Uw, window.addEventListener("resize", Dw);
          const uw = (0, uD.i)(Uw),
            jw = new ResizeObserver(Uw);
          return jw.observe(Pw), () => {
            jw.disconnect(), uw(), window.removeEventListener("resize", Dw), cancelAnimationFrame(Fw), Lj = null, Kj = null, tj = []
          }
        }), []), (0, Dw.useEffect)((() => {
          const ww = (0, Iu.f)("turnSoundCues", gj),
            Pw = (0, Dj.d)(Ej);
          return () => {
            Pw(), ww(), oj.forEach(hj), jj.clear()
          }
        }), []), (0, Kw.jsx)("div", {
          ref: ww,
          className: "SoundDirections",
          children: oj.map(((ww, Pw) => (0, Kw.jsx)("div", {
            ref: Pw => {
              ww.Jtw = Pw
            },
            className: "SoundCue SoundCueIdle"
          }, Pw)))
        })
      })),
      nj = (0, Dw.memo)((function() {
        const {
          clientEscMenuOptions: ww
        } = (0, sw.p)(["clientEscMenuOptions"]);
        return ww.showSoundDirections ? (0, Kw.jsxs)(Kw.Fragment, {
          children: [(0, Kw.jsx)(Wj, {}), (0, Kw.jsx)(sj, {})]
        }) : null
      })),
      sj = (0, Dw.memo)((function() {
        const [ww, Pw] = (0, Dw.useState)((() => {
          var ww;
          return null === (ww = hw.gameBridge.latest("localPlayerAlive")) || void 0 === ww || ww
        }));
        return (0, Iw.c)("localPlayerAliveSet", Pw), (0, uD.g)(!ww), null
      }));
    var aj = Uw(41202);
    const Aj = (0, Dw.memo)((function() {
      const {
        clientEscMenuOptions: ww
      } = (0, sw.p)(["clientEscMenuOptions"]), Pw = ww.showTeamSymbols;
      return (0, Dw.useEffect)((() => {
        (0, aj.h)(Pw)
      }), [Pw]), null
    }));
    var lj = Uw(42051),
      dj = Uw(1644);
    const Hj = {},
      qj = (0, Dw.memo)((function() {
        const ww = (0, Dw.useRef)({}),
          [, Pw] = (0, Dw.useReducer)((ww => ww + 1), 0);
        (0, ow.i)("setDirectionArrow", (Uw => {
          let {
            id: Fw,
            position: Dw,
            style: uw,
            text: jw,
            RP: pw
          } = Uw;
          const ow = ww.current,
            Lw = uw || Hj,
            Kw = jw,
            tw = ow[Fw];
          if (!tw) return ow[Fw] = {
            position: Dw,
            style: Lw,
            text: Kw,
            shouldShowDistance: pw,
            Jtw: null,
            chevronElement: null,
            distanceElement: null,
            lastRenderedDist: -1,
            lastDistUpdateTime: 0,
            lastScreenX: NaN,
            lastScreenY: NaN,
            onScreen: void 0
          }, void Pw();
          const ew = !pD()(tw.style, Lw) || !pD()(tw.text, Kw) || tw.shouldShowDistance !== pw;
          tw.position = Dw, tw.style = Lw, tw.text = Kw, tw.shouldShowDistance = pw, ew && Pw()
        })), (0, ow.i)("clearDirectionArrow", (Uw => {
          let {
            id: Fw
          } = Uw;
          const Dw = ww.current;
          if (null === Fw)
            for (const ww in Dw) delete Dw[ww];
          else delete Dw[Fw];
          Pw()
        })), (0, Dw.useEffect)((() => {
          const Pw = ww.current,
            Uw = (0, dj.X)((() => {
              ! function(ww) {
                const Pw = hw.gameBridge.lookup("localPos", null),
                  Uw = EP.c - Mj,
                  Fw = (0, EP.m)() - Mj;
                for (const Dw in ww) {
                  const uw = ww[Dw];
                  if (!uw.Jtw) continue;
                  const jw = hw.gameBridge.lookup("screenPos", uw.position),
                    pw = jw.x - 50,
                    ow = jw.y - 50;
                  jw.x === uw.lastScreenX && jw.y === uw.lastScreenY || (uw.lastScreenX = jw.x, uw.lastScreenY = jw.y, uw.Jtw.style.translate = `${jw.x}vw ${jw.y}vh`, uw.chevronElement && (uw.chevronElement.style.rotate = `${Jw.c.fastATan2(ow,pw)}rad`));
                  const Lw = Math.abs(pw) < Uw && Math.abs(ow) < Fw;
                  if (Lw !== uw.onScreen && (uw.onScreen = Lw, uw.Jtw.classList.toggle("DirectionArrowOnScreen", Lw)), uw.shouldShowDistance && uw.distanceElement) {
                    const ww = uw.position[0] - Pw[0],
                      Uw = uw.position[1] - Pw[1],
                      Fw = uw.position[2] - Pw[2],
                      Dw = Math.round(Math.sqrt(ww * ww + Uw * Uw + Fw * Fw));
                    (-1 === uw.lastRenderedDist || (0, lj.d)(Dw, uw.lastRenderedDist, uw.lastDistUpdateTime)) && (uw.distanceElement.textContent = `${Dw}m`, uw.lastRenderedDist = Dw, uw.lastDistUpdateTime = Date.now() + Math.floor(100 * Math.random()))
                  }
                }
              }(Pw)
            }));
          return () => {
            Uw();
            for (const ww in Pw) delete Pw[ww]
          }
        }), []);
        const Uw = ww.current;
        return (0, Kw.jsx)("div", {
          className: "DirectionArrows",
          children: Object.entries(Uw).map((ww => {
            var Pw;
            let [Fw, Dw] = ww;
            const uw = null !== (Pw = (0, Vw.nc)(Dw.style)) && void 0 !== Pw ? Pw : "#ffffff";
            return (0, Kw.jsxs)("div", {
              ref: ww => {
                Uw[Fw] && (Uw[Fw].Jtw = ww)
              },
              className: "DirectionArrow",
              style: {
                fontSize: Dw.style.fontSize,
                opacity: Dw.style.opacity
              },
              children: [(0, Kw.jsxs)("div", {
                className: "DirectionArrowChevron",
                ref: ww => {
                  Uw[Fw] && (Uw[Fw].chevronElement = ww)
                },
                children: [(0, Kw.jsxs)("div", {
                  className: "DirectionArrowShadowLayer",
                  children: [(0, Kw.jsx)("div", {
                    className: "DirectionArrowBar"
                  }), (0, Kw.jsx)("div", {
                    className: "DirectionArrowBar"
                  })]
                }), (0, Kw.jsxs)("div", {
                  className: "DirectionArrowBarLayer",
                  children: [(0, Kw.jsx)("div", {
                    className: "DirectionArrowBar",
                    style: {
                      background: uw
                    }
                  }), (0, Kw.jsx)("div", {
                    className: "DirectionArrowBar",
                    style: {
                      background: uw
                    }
                  })]
                })]
              }), (0, Kw.jsx)("div", {
                className: "DirectionArrowMarker",
                style: {
                  background: uw,
                  boxShadow: `0 0 3px rgba(0, 0, 0, 0.8), 0 0 8px ${uw}`
                }
              }), Dw.text && (0, Kw.jsx)("div", {
                className: "DirectionArrowLabel SmallTextLight",
                style: {
                  color: uw,
                  fontWeight: Dw.style.fontWeight,
                  fontStyle: Dw.style.fontStyle
                },
                children: (0, Kw.jsx)(Lw.d, {
                  text: Dw.text
                })
              }), Dw.shouldShowDistance && (0, Kw.jsx)("div", {
                className: "DirectionArrowDistance SmallTextLight",
                ref: ww => {
                  Uw[Fw] && (Uw[Fw].distanceElement = ww)
                },
                style: {
                  color: uw,
                  fontWeight: Dw.style.fontWeight,
                  fontStyle: Dw.style.fontStyle
                }
              })]
            }, Fw)
          }))
        })
      })),
      Mj = .5;
    const mj = (0, Dw.memo)((function(ww) {
        let {
          isTouchScreen: Pw
        } = ww;
        return (0, Kw.jsxs)("div", {
          className: "BottomRightElements",
          "data-camera-keeper-host": "",
          children: [(0, Kw.jsx)(Yj, {}), Pw && (0, Kw.jsx)(RF, {})]
        })
      })),
      fj = {
        readyForNext: 0,
        running: 1
      },
      Bj = 50;

    function zj(ww) {
      console.assert(ww.state.current === fj.readyForNext);
      const Pw = ww.queue.current,
        Uw = ww.foreground.current;
      if (Pw.length > 0 && Uw) {
        const {
          toFraction: Fw,
          toDuration: Dw
        } = Pw.shift();
        ww.state.current = fj.running, Uw.style.transition = `transform ${Math.max(Dw-Bj,0)}ms linear`, Uw.classList.remove("Complete"), ww.timeout.current = setTimeout((() => {
          Uw.style.transform = `scaleX(${Fw})`, ww.timeout.current = setTimeout((() => {
            1 === Fw && Uw.classList.add("Complete"), ww.state.current = fj.readyForNext, zj(ww)
          }), Math.max(Dw - Bj, 0))
        }), Bj)
      }
    }

    function Yj() {
      const ww = (0, Dw.useRef)([]),
        Pw = (0, Dw.useRef)(fj.readyForNext),
        Uw = (0, Dw.useRef)(void 0),
        Fw = (0, Dw.useRef)(null),
        uw = (0, Dw.useRef)({
          queue: ww,
          state: Pw,
          timeout: Uw,
          foreground: Fw
        }),
        jw = (0, aw.f)("showProgressBar");
      if ((0, Dw.useLayoutEffect)((() => (jw && Pw.current === fj.readyForNext && zj(uw.current), () => {
          Pw.current = fj.readyForNext, clearTimeout(Uw.current), jw && (ww.current.length = 0)
        })), [jw]), (0, Dw.useEffect)((() => (0, zu.l)((() => {
          clearTimeout(Uw.current), Pw.current = fj.readyForNext, ww.current.length = 0;
          const Dw = Fw.current;
          Dw && (Dw.style.transition = "none", Dw.style.transform = "scaleX(0)", Dw.classList.remove("Complete"))
        }))), []), (0, ow.i)("progressBarUpdate", (Uw => {
          let {
            toFraction: Fw,
            toDuration: Dw
          } = Uw;
          ww.current.push({
            toFraction: Fw,
            toDuration: Dw
          }), Pw.current === fj.readyForNext && zj(uw.current)
        })), !jw) return null;
      return (0, Kw.jsx)("div", {
        className: "ProgressBarBackground",
        children: (0, Kw.jsx)("div", {
          className: "ProgressBarForeground",
          ref: Fw,
          style: {
            width: "15vw",
            transformOrigin: "left center",
            transform: "scaleX(0)"
          }
        })
      })
    }
    var Sj = Uw(1401),
      ij = Uw(4441);
    const kj = ["--notchTop", "--notchRight", "--notchBottom", "--notchLeft"];

    function xj(ww) {
      const Pw = document.documentElement;
      return {
        classes: NU.F.map(sP.y).filter((ww => Pw.classList.contains(ww))),
        gone: Sj.b ? [] : [...ww.querySelectorAll(`.TopRightTrayToggle.${ij.l}`)]
      }
    }

    function Gj(ww) {
      let {
        classes: Pw,
        gone: Uw
      } = ww;
      return Pw.length > 0 || Uw.length > 0
    }

    function vj(ww) {
      let {
        classes: Pw,
        gone: Uw
      } = ww;
      const Fw = document.documentElement;
      Fw.classList.remove(...Pw);
      for (const Dw of Uw) Dw.style.display = "block";
      return () => {
        Fw.classList.add(...Pw);
        for (const ww of Uw) ww.style.display = ""
      }
    }

    function Cj(ww) {
      const {
        isTouchScreen: Pw
      } = (0, sw.p)(["isTouchScreen"]);
      (0, Dw.useLayoutEffect)((() => {
        if (!Pw) return;
        const Uw = ww.current,
          Fw = document.querySelector(`.${Cu.o}`),
          Dw = ww => {
            const Pw = () => {
              const Pw = ww.querySelector(ij.h),
                Fw = xj(ww);
              Pw && function(ww, Pw) {
                (0, ij.F)(ww, Gj(Pw), (() => vj(Pw)))
              }(Pw, Fw);
              const Dw = `${Math.floor(function(ww,Pw,Uw){const Fw=document.documentElement,Dw=Fw.classList.contains((0,sP.B)("menu")),uw=Fw.style.getPropertyValue((0,sP.G)("menu"));if(!Dw&&""===uw)return ww.getBoundingClientRect().left;const jw=Pw?(0,ij.o)(Pw):()=>{},pw=vj(Uw);Fw.classList.remove((0,sP.B)("menu")),Fw.style.removeProperty((0,sP.G)("menu"));const ow=ww.getBoundingClientRect().left;return pw(),jw(),Dw&&Fw.classList.add((0,sP.B)("menu")),""!==uw&&Fw.style.setProperty((0,sP.G)("menu"),uw),ow}(ww,Pw,Fw)-Uw.getBoundingClientRect().left-4)}px`;
              Uw.style.getPropertyValue("--InGameHeaderMaxWidth") !== Dw && Uw.style.setProperty("--InGameHeaderMaxWidth", Dw)
            };
            Pw();
            const Dw = new ResizeObserver(Pw);
            Dw.observe(ww), Dw.observe(Fw), window.addEventListener("resize", Pw);
            const uw = () => kj.map((ww => document.documentElement.style.getPropertyValue(ww))).join();
            let jw = uw();
            const pw = new MutationObserver((() => {
              const ww = uw();
              ww !== jw && (jw = ww, Pw())
            }));
            pw.observe(document.documentElement, {
              attributes: !0,
              attributeFilter: ["style"]
            });
            const ow = (0, Qw.o)(sP.f, Pw),
              Lw = new MutationObserver((() => {
                (function(ww) {
                  if (Gj(xj(ww))) return !0;
                  const Pw = ww.querySelector(ij.h);
                  return null !== Pw && (0, ij.q)(Pw)
                })(ww) && Pw()
              }));
            return Lw.observe(ww, {
              childList: !0,
              subtree: !0
            }), () => {
              Dw.disconnect(), pw.disconnect(), Lw.disconnect(), ow(), window.removeEventListener("resize", Pw);
              const Uw = ww.querySelector(ij.h);
              Uw && (0, ij.o)(Uw)
            }
          },
          uw = () => Fw.querySelector(".TopRightIconsContainer"),
          jw = uw();
        let pw;
        if (jw) pw = Dw(jw);
        else {
          const ww = new MutationObserver((() => {
            const Pw = uw();
            Pw && (ww.disconnect(), pw = Dw(Pw))
          }));
          ww.observe(Fw, {
            childList: !0,
            subtree: !0
          }), pw = () => {
            ww.disconnect()
          }
        }
        return () => {
          pw(), Uw.style.removeProperty("--InGameHeaderMaxWidth")
        }
      }), [Pw, ww])
    }
    var yj = Uw(3357),
      Rj = Uw(6565),
      Oj = Uw(1998),
      cj = Uw(2180),
      Tj = Uw(2191),
      Jj = Uw(1462),
      Vj = Uw(3214),
      rj = Uw(1817);
    const Ij = 2e4,
      Xj = 6e5,
      Nj = new Set;

    function bj() {
      const {
        gameEntrySource: ww,
        loadingOverlayVisible: Pw
      } = (0, sw.p)(["gameEntrySource", "loadingOverlayVisible"]), Uw = (0, Iw.h)("connectedGame", (ww => (0, Vj.e)(ww) ? ww.lobbyName : null)), Fw = (0, Iw.i)("localPlayerAlive"), uw = (0, Iw.h)("players", (ww => null !== ww.localId && void 0 !== ww.byId[ww.localId])), [jw, pw] = (0, Dw.useState)(null);
      return !Pw && Fw && uw && null !== Uw && jw !== Uw && pw(Uw), (0, Dw.useEffect)((() => {
        if (!(0, Vj.h)(ww) || null === jw || jw !== Uw || Nj.has(jw)) return;
        const Pw = setTimeout((() => {
          Nj.add(jw), async function(ww) {
            const Pw = await Jj.userContextManager.getCurrentUserContext();
            let Uw;
            try {
              Uw = (await Oj.e.getWorldOwnerFriendOffer(Pw)).owner
            } catch (Dw) {
              return void console.warn("Couldn't ask who owns this world", Dw)
            }
            if (!Uw || (0, Vj.l)(Uw.name, Date.now())) return;
            const Fw = Uw;
            ! function(ww, Pw) {
              const Uw = Date.now() + Xj;
              let Fw = Date.now(),
                Dw = 0;
              const uw = () => {
                const jw = Date.now(),
                  pw = hw.gameBridge.latest("connectedGame");
                pw.lobbyName !== ww || jw > Uw || (null === pw.websocketUrl ? Fw = 1 / 0 : Fw === 1 / 0 && !sw.d.get("loadingOverlayVisible") && hw.gameBridge.latest("localPlayerAlive") && (Fw = jw + Ij), Dw = jw < Fw || !hw.gameBridge.latest("localPlayerAlive") || sw.d.get("isUiHidden") || sw.d.get("isUiHiddenByCamera") || (0, mw.isTypingInInput)() || sw.d.get("loadingOverlayVisible") || (0, LU.q)() || (0, yj.g)() || (0, rj.h)() ? 0 : Dw + 1, Dw >= 2 ? Pw() : setTimeout(uw, 500))
              };
              uw()
            }(ww, (() => {
              (0, Vj.d)(cj.d.getSocialState().friends, Fw.name) || ((0, Vj.k)(Fw.name, Date.now()), Tj.d.showWorldOwnerOffer(Fw), (0, zF.reportAnalyticsClick)({
                id: "social.world_owner_offer",
                value: "shown"
              }))
            }))
          }(jw).catch((ww => {
            console.error("Failed to offer the world's owner as a friend", ww)
          }))
        }), Ij);
        return () => {
          clearTimeout(Pw)
        }
      }), [ww, jw, Uw]), null
    }
    Uw(4093);
    var wp = Uw(97),
      Pp = Uw(849),
      Up = Uw(2934),
      Fp = Uw(42054),
      Dp = Uw(4584),
      jp = Uw(3340),
      pp = Uw(4088),
      op = Uw(6640);
    const Lp = "dailyDropInGameAnnounced";

    function Kp(ww) {
      const Pw = Pp.c.save_prompt_where_v1;
      return ww.signIn && ("hud_chip" === Pw || "exit_sheet" === Pw) && (0, Up.c)("signIn")
    }

    function tp() {
      const {
        userContext: ww
      } = (0, Ww.b)(), Pw = (0, Dw.useRef)(ww);
      Pw.current = ww;
      const {
        health: Uw,
        shield: Fw
      } = (0, Iw.i)("health");
      ep(Uw), ep(Fw), (0, Fp.d)((() => {
        (0, jp.G)(Date.now())
      })), (0, Dw.useEffect)((() => {
        let ww = 0;
        const Uw = setInterval((() => {
          const Uw = Date.now();
          "inGame" === sw.d.get("gameState") && hw.gameBridge.latest("localPlayerAlive") && !sw.d.get("loadingOverlayVisible") && !document.hidden && (0, jp.b)(1e3);
          const Fw = (0, jp.s)();
          Fw >= 18e4 && (0, jp.g)() && async function(ww) {
              var Pw;
              return {
                signIn: !ww.isLoggedIn() && (0, pp.e)().length > 0 && await (0, Up.f)(),
                appDownload: null !== (0, Up.m)(),
                dailyDrop: "ready" === (null === (Pw = (0, Dp.k)(ww.dailyDrop, Date.now())) || void 0 === Pw ? void 0 : Pw.kind)
              }
            }(Pw.current).then((ww => {
              (0, jp.O)(ww),
              function(ww) {
                Kp(ww) || ww.dailyDrop && (0, jp.p)("daily_drop_ingame_v1")
              }(ww)
            }), (ww => {
              console.error("Couldn't read who the in-game prompts may ask", ww)
            })), ww = (0, jp.D)(Uw) ? 0 : ww + 1,
            function(ww, Pw, Uw, Fw) {
              var Dw;
              const uw = (0, jp.r)();
              if (null === uw || (0, jp.v)()) return;
              const jw = !ww.isLoggedIn(),
                pw = Pp.c.save_prompt_where_v1;
              if (uw.signIn && jw && "hud_chip" === pw && Pw >= 3e5 && !(0, jp.c)() && (0, jp.d)("signIn", "hud")) return void(0, jp.Q)(!0);
              if (jw && Kp(uw)) return;
              if (!Uw) return;
              const ow = ww.dailyDrop;
              if (null !== ow && uw.dailyDrop && "toast" === Pp.c.daily_drop_ingame_v1 && Pw >= 18e4 && "ready" === (null === (Dw = (0, Dp.k)(ow, Fw)) || void 0 === Dw ? void 0 : Dw.kind) && Aw.h.getItem(Lp) !== ow.collected.length && (0, jp.i)()) return Aw.h.setItem(Lp, ow.collected.length), (0, Dp.u)("daily_drop.shown", "toast"), void Tj.d.showInGamePrompt("dailyDrop");
              if (Pw < 6e5) return;
              const Lw = uw.signIn && jw && (0, Up.c)("signIn");
              Lw && (0, jp.p)("save_prompt_where_v1"), Lw && "in_game" === pw && (0, jp.d)("signIn", "in_game") ? Tj.d.showInGamePrompt("signIn") : uw.appDownload && !Lw && ((0, jp.p)("app_prompt_ingame_v1"), "in_game" === Pp.c.app_prompt_ingame_v1 && (0, jp.d)("appDownload", "in_game") && Tj.d.showInGamePrompt("appDownload"))
            }(Pw.current, Fw, ww >= 2, Uw)
        }), 1e3);
        return () => {
          clearInterval(Uw)
        }
      }), []), (0, Dw.useEffect)((() => (0, op.e)()), []);
      const [uw, jw] = (0, Dw.useState)(jp.E);
      return (0, Dw.useEffect)((() => (jw((0, jp.E)()), (0, jp.J)((() => {
        jw((0, jp.E)())
      })))), []), !uw || ww.isLoggedIn() ? null : (0, Kw.jsx)(Qp, {})
    }

    function ep(ww) {
      const Pw = (0, Dw.useRef)(null),
        Uw = !(0, zu.f)();
      (0, Dw.useEffect)((() => (0, zu.l)((() => {
        Pw.current = null
      }))), []), (0, Dw.useEffect)((() => {
        var Fw;
        Uw && null !== ww && !0 === (null === (Fw = Pw.current) || void 0 === Fw ? void 0 : Fw.own) && ww < Pw.current.value && (0, jp.G)(Date.now()), Pw.current = null === ww ? null : {
          value: ww,
          own: Uw
        }
      }), [ww, Uw])
    }

    function Qp() {
      const {
        t: ww
      } = (0, lw.F)(), {
        menuStack: Pw,
        isTouchScreen: Uw
      } = (0, sw.p)(["menuStack", "isTouchScreen"]), Fw = Pw.length > 0;
      if (Fw && Uw) return null;
      const Dw = (0, Kw.jsxs)("div", {
        className: Fw ? "SaveProgressChip SaveProgressChipOverMenu" : "SaveProgressChip",
        children: [(0, Kw.jsxs)(dD.n, {
          className: "SaveProgressChipSave",
          onClick: () => {
            (0, jp.l)() && (0, jp.K)("prompt.accept", "hud", "signIn"), (0, pp.j)("hud")
          },
          children: [(0, Kw.jsx)(xw.b, {
            name: "shield"
          }), ww("savePrompt:chip")]
        }), (0, Kw.jsx)(dD.W, {
          className: "SaveProgressChipClose",
          ariaLabel: ww("savePrompt:close"),
          onClick: () => {
            (0, jp.K)("prompt.dismiss", "hud", "signIn"), (0, jp.Q)(!1)
          },
          children: (0, Kw.jsx)(xw.b, {
            name: "xmark"
          })
        })]
      });
      return Fw ? (0, wp.createPortal)(Dw, document.body) : Dw
    }
    var hp = Uw(2770);
    const Ep = (0, Dw.memo)((function(ww) {
        let {
          durationMs: Pw,
          endsAtMs: Uw
        } = ww;
        const [, Fw] = (0, Dw.useReducer)((ww => ww + 1), 0), uw = null === Uw ? Pw : Math.max(Uw - Date.now(), 0);
        return (0, Dw.useEffect)((() => {
          if (null === Uw || uw <= 0) return;
          const ww = setTimeout(Fw, uw - 1e3 * (Math.ceil(uw / 1e3) - 1));
          return () => {
            clearTimeout(ww)
          }
        })), (0, Kw.jsx)("div", {
          className: "EffectInfoDuration SmallTextLight",
          children: (0, Jw.hb)(uw)
        })
      })),
      Zp = (0, Dw.memo)((function() {
        const ww = (0, Iw.i)("localEffects");
        return (0, Kw.jsxs)("div", {
          className: "EffectInfosWrapper",
          children: [Object.entries(ww).map((ww => {
            let [Pw, {
              icon: Uw,
              displayName: Fw,
              durationMs: Dw,
              endsAtMs: uw,
              level: pw
            }] = ww;
            return (0, Kw.jsxs)("div", {
              className: "EffectInfo",
              children: [(0, Kw.jsx)(hp.d, {
                icon: Uw,
                className: "EffectInfoIcon"
              }), (0, Kw.jsxs)("div", {
                className: jw()("EffectInfoRightSide", {
                  Untimed: null === Dw
                }),
                children: [(0, Kw.jsxs)("div", {
                  className: "EffectInfoNameWrapper",
                  children: [(0, Kw.jsx)(Lw.d, {
                    text: null !== Fw && void 0 !== Fw ? Fw : Pw,
                    className: "EffectInfoName SmallTextBold"
                  }), pw > 1 && (0, Kw.jsx)("div", {
                    className: "EffectInfoName SmallTextBold",
                    children: (0, Jw.I)(pw)
                  })]
                }), null !== Dw && (0, Kw.jsx)(Ep, {
                  durationMs: Dw,
                  endsAtMs: uw
                })]
              })]
            }, Pw)
          })), (0, Kw.jsx)(ED.d, {
            placement: "bottomLeft"
          })]
        })
      }));
    var gp = Uw(2873),
      Wp = Uw(6987);

    function np(ww) {
      let {
        className: Pw,
        style: Uw,
        vw: Fw,
        maxPx: Dw,
        children: uw
      } = ww;
      console.assert("number" === typeof Fw && "number" === typeof Dw, "vw and maxPx passed to Text must be numbers");
      const jw = window.innerWidth * (Fw / 100) > Dw ? `${Dw}px` : `${Fw}vw`;
      return (0, Kw.jsx)("div", {
        className: Pw,
        style: {
          ...Uw,
          fontSize: jw
        },
        children: uw
      })
    }
    var sp = Uw(42061);

    function ap(ww) {
      let {
        tasks: Pw,
        lastDisplayedTasks: Uw
      } = ww;
      return (0, Kw.jsx)(Kw.Fragment, {
        children: Object.keys(Pw).map((ww => (0, Kw.jsx)(Ap, {
          task: Pw[ww],
          lastDisplayedAs: Uw[ww]
        }, Pw[ww].text)))
      })
    }

    function Ap(ww) {
      let {
        task: Pw,
        lastDisplayedAs: Uw
      } = ww;
      const [Fw, uw] = (0, Dw.useState)(null !== Uw && void 0 !== Uw && Uw.progress ? Uw.progress / Pw.goal : 0), [jw, pw] = (0, Dw.useState)(!1), [ow, Lw] = (0, Dw.useState)(Pw.claimed || !1);
      return (0, Dw.useEffect)((() => {
        uw(Pw.progress / Pw.goal)
      }), [Pw.progress, Pw.goal]), ow ? null : (0, Kw.jsxs)("div", {
        className: "Task",
        children: [(0, Kw.jsx)("div", {
          className: "TaskDescDiv",
          children: (0, Kw.jsx)(np, {
            className: "",
            style: {},
            vw: 1.5,
            maxPx: 30,
            children: Pw.text
          })
        }), Pw.progress < Pw.goal ? (0, Kw.jsxs)("div", {
          className: "TaskProgress",
          children: [0 !== Fw ? (0, Kw.jsx)("div", {
            className: "TaskProgressForeground",
            style: {
              width: 100 * Fw + "%"
            }
          }) : null, (0, Kw.jsx)("div", {
            className: "TaskProgressText",
            children: `${Pw.progress}/${Pw.goal}`
          })]
        }) : (0, Kw.jsx)(dD.n, {
          className: "ClaimRewardButton",
          onClick: () => {
            pw(!0)
          },
          children: (0, Kw.jsx)(np, {
            className: "",
            style: {},
            vw: 1.5,
            maxPx: 30,
            children: "Claim Reward"
          })
        }), jw ? (0, Kw.jsx)(lp, {
          task: Pw,
          close: () => {
            Pw.claimed = !0, Lw(!0), pw(!1)
          }
        }) : null]
      })
    }

    function lp(ww) {
      let {
        task: Pw,
        close: Uw
      } = ww;
      const [Fw, uw] = (0, Dw.useState)({}), [jw, pw] = (0, Dw.useState)("closed");
      (0, Dw.useEffect)((() => {
        let ww;
        return "animStart" === jw && (ww = setTimeout((() => {
          pw("animEnd")
        }), 700)), () => {
          clearTimeout(ww)
        }
      }), [jw]), (0, sp.d)((() => {
        hw.gameBridge.send("completeTask", Pw.text)
      }));
      const ow = (0, aw.n)("currencyAmounts");
      return (0, Kw.jsxs)("div", {
        className: "RewardBackground",
        onClick: () => {
          if ("animEnd" === jw)
            if (0 === Pw.rewards.length) Uw(), hw.gameBridge.send("completeTask", Pw.text);
            else {
              const ww = {
                ...mD.b.get("currencyAmounts")
              };
              for (const Pw in Fw) ww[Pw] = {
                ...ww[Pw],
                amount: ww[Pw].amount + Fw[Pw]
              };
              mD.b.apply({
                currencyAmounts: ww
              }), pw("closed")
            }
          else "closed" === jw && (uw(Pw.rewards.pop()), pw("animStart"))
        },
        children: [(0, Kw.jsx)("img", {
          className: "Chest",
          alt: "closed" !== jw ? "open chest" : "closed chest",
          src: `/textures/miscImages/Treasure Chest ${"closed"!==jw?"open":"closed"}.png`
        }), (0, Kw.jsx)("div", {
          className: "Rewards",
          children: "closed" !== jw ? Object.keys(Fw).map((ww => {
            const Pw = null === ow || void 0 === ow ? void 0 : ow[ww];
            return !Pw || Pw.hidden ? null : (0, Kw.jsxs)("div", {
              className: "Reward",
              children: [(0, Kw.jsx)(xw.b, {
                name: Pw.icon,
                className: "3x UiCurrencyIcon RewardIcon",
                style: {
                  color: Pw.iconColour
                }
              }), (0, Kw.jsx)("div", {
                className: "RewardAmountText",
                children: "animStart" === jw ? 0 : Fw[ww]
              })]
            }, ww)
          })) : null
        }), "animStart" === jw ? (0, Kw.jsx)(dp, {}) : null, (0, Kw.jsx)("div", {
          className: "ChestsLeft",
          children: Pw.rewards.length
        })]
      })
    }

    function dp() {
      const [ww, Pw] = (0, Dw.useState)(0);
      (0, Dw.useEffect)((() => {
        Pw(1)
      }), []);
      return (0, Kw.jsx)(Kw.Fragment, {
        children: Array.from({
          length: 40
        }).map(((Pw, Uw) => (0, Kw.jsx)(xw.b, {
          name: "star",
          className: "3x UiCurrencyIcon OpenStar",
          style: {
            bottom: 50 * ww * Math.cos(Uw / 40 * (2 * Math.PI)) + 50 + "vh",
            left: 50 * ww * Math.sin(Uw / 40 * (2 * Math.PI)) + "vh",
            opacity: 0 === ww ? 1 : 0
          }
        }, Uw)))
      })
    }

    function Hp() {
      setTimeout((() => {
        const ww = new Image,
          Pw = new Image;
        ww.src = "/textures/miscImages/Treasure Chest open.png", Pw.src = "/textures/miscImages/Treasure Chest closed.png"
      }), 1e4)
    }
    sw.d.get("requiredLibrariesLoaded") ? Hp() : Qw.l.subscribe("requiredLibrariesLoaded", Hp);
    var qp = Uw(5241),
      Mp = Uw(1951);

    function mp(ww) {
      var Pw, Uw;
      let {
        byId: Fw,
        localId: Dw
      } = ww;
      return null === Dw ? null : null !== (Pw = null === (Uw = Fw[Dw]) || void 0 === Uw ? void 0 : Uw.name) && void 0 !== Pw ? Pw : null
    }

    function fp(ww) {
      let {
        lbStats: Pw,
        storedState: Uw = {}
      } = ww;
      const {
        userContext: Fw
      } = (0, Ww.b)(), uw = (0, Iw.h)("players", mp), [jw, pw] = (0, Dw.useState)(Uw.selectedCat || (null === Pw || void 0 === Pw ? void 0 : Pw[0]) || null), [tw, ew] = (0, Dw.useState)(Uw.selectedTimeframe || "Today"), [Qw, Ew] = (0, Dw.useState)(null);
      (0, Dw.useEffect)((() => {
        null === jw && null !== Pw && Pw.length > 0 && pw(Pw[0])
      }), [Pw, jw]);
      const [Zw, gw] = (0, Dw.useState)(Uw.seeingTop || !1), [nw, sw] = (0, Dw.useState)(!1), aw = (0, Dw.useRef)(null), Aw = (0, Dw.useCallback)((() => {
        null !== jw && null !== tw && (aw.current = {
          category: jw.value,
          timeframe: tw,
          seeTop: Zw
        }, hw.gameBridge.send("requestLeaderboard", {
          category: jw.value,
          timeframe: tw,
          seeTop: Zw
        }), dw(!0), mw && fw(null))
      }), [jw, tw, Uw, Zw]);
      (0, Dw.useEffect)((() => {
        Aw(), Uw.selectedCat = jw, Uw.selectedTimeframe = tw, Uw.seeingTop = Zw
      }), [jw, tw, Uw, Zw, Aw]), (0, Dw.useEffect)((() => {
        if ((null === Qw || void 0 === Qw ? void 0 : Qw.length) > 0)
          if (Zw) Zw && sw(null === Hw(Qw));
          else {
            for (const ww of Qw)
              if (1 === ww.place) return void sw(!1);
            sw(!0)
          }
      }), [Qw, Zw]), (0, ow.i)("leaderboardResponse", (ww => {
        let {
          category: Pw,
          timeframe: Uw,
          seeTop: Fw,
          data: Dw
        } = ww;
        const uw = aw.current;
        Pw === (null === uw || void 0 === uw ? void 0 : uw.category) && Uw === uw.timeframe && Fw === uw.seeTop && (Ew(Dw), dw(!1))
      }));
      const [lw, dw] = (0, Dw.useState)(!0);

      function Hw(ww) {
        const Pw = mp(hw.gameBridge.latest("players"));
        for (let Uw = 0; Uw < ww.length; Uw++)
          if (ww[Uw].name === Pw) return ww[Uw].place;
        return null
      }
      const [qw, Mw] = (0, Dw.useState)(!1), [mw, fw] = (0, Dw.useState)(null);
      (0, Dw.useEffect)((() => {
        if (Qw && !qw) {
          const ww = Hw(Qw);
          null !== ww && ww < (Uw.lastSeenPlayerPlace || 0) && fw(Uw.lastSeenPlayerPlace - ww), Mw(!0)
        }
      }), [Qw, Uw, qw]), (0, Dw.useEffect)((() => () => {
        (null === Qw || void 0 === Qw ? void 0 : Qw.length) > 0 && (Uw.lastSeenPlayerPlace = Hw(Qw))
      }), [Qw, Uw]);
      const Bw = (0, Dw.useRef)(null),
        [zw, Yw] = (0, Dw.useState)(void 0);
      return (0, Dw.useEffect)((() => {
        var ww, Pw;
        zw !== (null === (ww = Bw.current) || void 0 === ww ? void 0 : ww.offsetHeight) && Yw(null === (Pw = Bw.current) || void 0 === Pw ? void 0 : Pw.offsetHeight)
      })), Fw.isLoggedIn() ? (0, Kw.jsxs)(Kw.Fragment, {
        children: [(0, Kw.jsxs)("div", {
          className: "LeaderboardSelectors",
          children: [(0, Kw.jsx)("div", {
            className: "LeaderboardSelect",
            children: (0, Kw.jsx)(qp.b, {
              options: Pw.map((ww => ({
                label: ww.label,
                value: ww.value
              }))),
              value: jw,
              onChange: ww => {
                pw(ww)
              },
              controlClassName: "LBSelectClass",
              arrowClassName: "LBSelectArrow",
              menuClassName: "LBDropdownMenu"
            })
          }), (0, Kw.jsx)("div", {
            className: "LeaderboardSelect",
            children: (0, Kw.jsx)(qp.b, {
              options: Jw.Oc.map((ww => ({
                value: ww,
                label: ww,
                className: "LBDropdownMenuItem"
              }))),
              value: tw,
              onChange: ww => {
                ew(ww.label)
              },
              controlClassName: "LBSelectClass",
              arrowClassName: "LBSelectArrow",
              menuClassName: "LBDropdownMenu"
            })
          }), nw ? (0, Kw.jsx)("div", {
            className: "SeeTopText",
            onClick: () => {
              gw(!Zw)
            },
            children: Zw ? "See Yourself" : "See Top"
          }) : null]
        }), (0, Kw.jsx)("div", {
          className: "LBTableWrapper",
          children: lw ? (0, Kw.jsx)("div", {
            className: "LoaderContainer",
            children: (0, Kw.jsx)(Mp.d, {})
          }) : null === mw ? (0, Kw.jsx)(Kw.Fragment, {
            children: (0, Kw.jsxs)("table", {
              className: "LBTable",
              children: [(0, Kw.jsx)("thead", {
                className: "LBTableTHead",
                ref: Bw,
                children: (0, Kw.jsxs)("tr", {
                  children: [(0, Kw.jsx)("th", {
                    className: "LBTablePlaceTH LBTableTH",
                    children: "PLACE"
                  }), (0, Kw.jsx)("th", {
                    className: "LBTablePlayerTH LBTableTH",
                    children: "PLAYER"
                  }), (0, Kw.jsx)("th", {
                    className: "LBTableValueTH LBTableTH",
                    children: jw.label.toUpperCase()
                  })]
                })
              }), (0, Kw.jsx)("tbody", {
                children: Qw.map((ww => (0, Kw.jsxs)("tr", {
                  className: "LBTableTR " + (ww.name === uw ? "LBTableTRYou" : ""),
                  children: [(0, Kw.jsx)("td", {
                    className: "LBTableTD",
                    children: `#${ww.place}`
                  }), (0, Kw.jsx)("td", {
                    className: "LBTableTD",
                    children: (0, Kw.jsx)(Lw.d, {
                      text: [{
                        entityName: ww.name
                      }]
                    })
                  }), (0, Kw.jsx)("td", {
                    className: "LBTableTD",
                    children: ww.stat
                  })]
                }, ww.place)))
              })]
            })
          }) : (0, Kw.jsx)("div", {
            className: "LBIncreaseWrapper",
            onClick: () => {
              fw(null)
            },
            children: (0, Kw.jsxs)("div", {
              className: "LBIncreaseDiv",
              children: [(0, Kw.jsx)("div", {
                className: "TriangleUp"
              }), (0, Kw.jsx)("div", {
                className: "LBIncreaseText",
                children: `${mw} Place${mw>1?"s":""}`
              })]
            })
          })
        })]
      }) : (0, Kw.jsxs)("div", {
        className: "LBLoginDiv",
        children: [(0, Kw.jsx)("div", {
          className: "LBLoginInfo",
          children: "Login to see the leaderboard"
        }), (0, Kw.jsx)("div", {
          className: "LBLoginInfo",
          children: "You can login from the top left homescreen"
        })]
      })
    }
    var Bp = Uw(4478);
    const zp = (0, Dw.memo)((function(ww) {
      let {
        show: Pw,
        onClose: Uw
      } = ww;
      (0, Mw.d)();
      const Fw = (0, aw.n)("_tasks"),
        uw = (0, aw.n)("_availableLeaderboards"),
        [jw, pw] = (0, Dw.useState)({});
      Fw && Object.keys(Fw).length > 0 && 0 === Object.keys(jw).length && pw(Fw);
      const [ow] = (0, Dw.useState)({
        tasks: {},
        leaderboard: {}
      }), Lw = {
        tasks: {
          Title: "Tasks",
          getIsDefined: () => !!Fw && Object.keys(Fw).length > 0,
          content: (0, Kw.jsx)(ap, {
            tasks: Fw,
            lastDisplayedTasks: jw
          })
        },
        leaderboard: {
          Title: "Leaderboard",
          getIsDefined: () => (null === uw || void 0 === uw ? void 0 : uw.length) > 0,
          content: (0, Kw.jsx)(fp, {
            lbStats: uw,
            storedState: ow.leaderboard
          })
        }
      };

      function tw() {
        for (const ww in Lw)
          if (Lw[ww].getIsDefined()) return ww;
        return null
      }
      const [ew, Qw] = (0, Dw.useState)(tw());

      function hw() {
        pw({
          ...Fw
        }), Uw()
      }(0, Dw.useEffect)((() => {
        ew || Qw(tw())
      }), [tw()]), (0, Wp.e)(!0, ew && Pw), (0, Dw.useEffect)((() => {
        Pw && !ew && (console.log("CLOSE"), hw())
      }), [Pw, ew]);
      const [Ew, Zw] = (0, Dw.useState)(!1);
      return (0, Dw.useEffect)((() => {
        Pw && ew && !Ew && Zw(!0)
      }), [Pw, Ew, ew]), (0, Dw.useEffect)((() => {
        !Ew && Fw && "tasks" !== ew && Qw("tasks")
      }), [Ew, Fw, ew]), (0, Kw.jsx)(Kw.Fragment, {
        children: ew ? (0, Kw.jsx)(qD.c, {
          className: "RetentionFeaturesWrapper",
          show: Pw,
          children: (0, Kw.jsxs)(sD.e, {
            close: hw,
            escDoesExit: !1,
            closeClassnameList: ["VerticalMenuScreenDiv"],
            togglePointerLock: !1,
            globallyUniqueKey: "RetentionFeaturesComponent",
            children: [(0, Kw.jsxs)("div", {
              className: "VerticalMenuScreenDiv",
              children: [(0, Kw.jsx)(Sp, {}), (0, Kw.jsxs)("div", {
                className: "MenuDiv",
                children: [(0, Kw.jsx)(Yp, {
                  setCategory: Qw,
                  menuCategories: Lw,
                  selectedCat: ew
                }), (0, Kw.jsx)("div", {
                  className: "MenuCategoryContainer",
                  children: Lw[ew].content
                })]
              })]
            }), (0, Kw.jsx)("div", {
              className: "BottomScreenMenuWrapper",
              children: pU.featureFlags.useDiscord && (0, Kw.jsx)("div", {
                className: "DiscordMenuDivDiv",
                children: (0, Kw.jsx)("div", {
                  className: "DiscordMenuDiv",
                  children: (0, Kw.jsx)(ip, {
                    tasks: Fw
                  })
                })
              })
            })]
          })
        }) : null
      })
    }));

    function Yp(ww) {
      let {
        selectedCat: Pw,
        setCategory: Uw,
        menuCategories: Fw
      } = ww;
      return (0, Kw.jsx)("div", {
        className: "MenuHeader",
        children: Object.keys(Fw).map((ww => Fw[ww].getIsDefined() ? (0, Kw.jsx)(AD.d, {
          level: 2,
          className: "MenuHeaderCategory " + (ww === Pw ? "SelectedHeaderCat" : "UnselectedHeaderCat"),
          onClick: () => {
            Uw(ww)
          },
          children: Fw[ww].Title
        }, ww) : null))
      })
    }

    function Sp() {
      const ww = (0, aw.n)("currencyAmounts");
      return (0, Kw.jsx)("div", {
        className: "TopScreenCurrencies",
        children: Object.keys(null !== ww && void 0 !== ww ? ww : {}).map((Pw => {
          const Uw = ww[Pw];
          return Uw.hidden ? null : (0, Kw.jsxs)("div", {
            className: "TopScreenCurrencyDiv",
            children: [(0, Kw.jsx)(xw.b, {
              name: Uw.icon,
              className: "3x UiCurrencyIcon",
              style: {
                color: Uw.iconColour
              }
            }), (0, Kw.jsx)("div", {
              className: "UiCurrencyAmount",
              children: Uw.amount
            })]
          }, Pw)
        }))
      })
    }

    function ip(ww) {
      let {
        tasks: Pw
      } = ww;
      return (0, Kw.jsxs)("a", {
        className: "MenuDiscordButtonWrapper",
        href: "https://discord.gg/playbloxd",
        target: "_blank",
        rel: "noreferrer",
        onClick: () => {
          Aw.h.setItem("DiscordPressed", !0), hw.gameBridge.send("setServerCookie", {
            key: "joinDiscord",
            value: "true"
          }), (0, Bp.e)("discord_visit"), "joinDiscord" in Pw && Qw.l.Kt("clientTaskProgress", {
            taskId: "joinDiscord",
            progress: 1
          })
        },
        children: [(0, Kw.jsx)(xw.b, {
          name: "discord",
          kit: "brands",
          className: "DiscordButton"
        }), (0, Kw.jsx)(gp.b, {})]
      })
    }
    var kp = Uw(38438),
      xp = Uw(7080),
      Gp = Uw(776),
      vp = Uw(1557),
      Cp = Uw(5480),
      yp = Uw(3064),
      Rp = Uw(3167),
      Op = Uw(2695),
      cp = Uw(1587),
      Tp = Uw(42064),
      Jp = Uw(42068),
      Vp = Uw(42075),
      rp = Uw(42079),
      Ip = Uw(42084),
      Xp = Uw(5371);

    function Np(ww) {
      let {
        playersHere: Pw,
        exclude: Uw,
        EY: Fw
      } = ww;
      const {
        t: uw
      } = (0, lw.F)(), jw = (0, Xp.m)(Xp.i), [pw, ow] = (0, Dw.useState)([]), Lw = [], tw = (ww, Pw) => {
        const Fw = [...Uw, ...Lw.map((ww => ww.player.name))];
        Lw.length < 3 && !(0, Jp.m)(Fw, ww.name) && Lw.push({
          player: ww,
          status: Pw
        })
      };
      for (const Dw of Pw) tw((0, Ip.h)(Dw.name, Dw.cosmetics, Dw.ranks), uw("worldSocial:inThisWorld"));
      if ("loaded" === jw.state.status)
        for (const Dw of jw.state.recentPlayers) Dw.preview.name && !Dw.preview.isError && tw({
          ...Dw.preview,
          location: {
            status: "offline"
          }
        }, uw("worldSocial:playedWithYou"));
      const ew = ww => {
        ow((Pw => [...Pw, ww])), Fw(ww).finally((() => {
          ow((Pw => Pw.filter((Pw => Pw !== ww))))
        }))
      };
      return (0, Kw.jsx)(Kw.Fragment, {
        children: Lw.map(((ww, Pw) => {
          let {
            player: Uw,
            status: Fw
          } = ww;
          return (0, Kw.jsx)(Ip.e, {
            zIndex: Lw.length - Pw,
            player: Uw,
            status: Fw,
            onSendFriendRequest: () => {
              ew(Uw.name)
            },
            actions: (0, Kw.jsx)(kw.f, {
              tooltipInner: (0, Kw.jsx)(Kw.Fragment, {
                children: uw("recentPlayers:addFriend")
              }),
              delayShow: 0,
              hoverOnly: !0,
              children: (0, Kw.jsx)(dD.g, {
                className: "FriendRequestButton",
                disabled: pw.includes(Uw.name),
                ariaLabel: `${uw("recentPlayers:addFriend")} ${Uw.name}`,
                onClick: () => {
                  ew(Uw.name)
                },
                children: (0, Kw.jsx)(xw.b, {
                  name: "user-plus"
                })
              })
            })
          }, `suggestion:${Uw.name}`)
        }))
      })
    }
    var bp = Uw(42092),
      wo = Uw(3074),
      Po = Uw(448),
      Uo = Uw(1993),
      Fo = Uw(3353),
      Do = Uw(7068);
    const uo = ["auto", "auto_existing"];

    function jo(ww) {
      return uo.includes(ww)
    }

    function po(ww, Pw) {
      const Uw = (0, Po.wb)(ww);
      return null !== Pw && (0, Po.wb)(Pw) === Uw || (0, Do.c)().some((ww => (0, Po.wb)(ww.name) === Uw))
    }
    const oo = new Set;

    function Lo(ww) {
      return `worldSocialSeen:${ww}`
    }

    function Ko(ww) {
      return !ww || oo.has(ww) || !0 === Aw.h.getItem(Lo(ww))
    }

    function to(ww) {
      ww && !oo.has(ww) && (oo.add(ww), Aw.h.setItem(Lo(ww), !0))
    }
    var eo = Uw(4334),
      Qo = Uw(4341);

    function ho(ww) {
      let {
        show: Pw,
        onClose: Uw,
        opener: Fw
      } = ww;
      const {
        lobbyName: uw,
        shownLobbyName: jw
      } = (0, Iw.i)("connectedGame");
      return (0, Dw.useEffect)((() => {
        Pw && (0, zF.reportAnalyticsClick)({
          id: "world_social.open",
          value: Fw
        })
      }), [Pw]), (0, Kw.jsx)(sD.e, {
        show: Pw && null !== uw,
        close: Uw,
        togglePointerLock: !1,
        className: "WorldSocialBackgroundScreen",
        globallyUniqueKey: "WorldSocialPopup",
        doGameplayStartStopOnShow: !0,
        ignorePressesAsShown: "icon" !== Fw,
        children: Pw && null !== uw && (0, Kw.jsx)(Eo, {
          lobbyName: uw,
          worldCode: null !== jw && void 0 !== jw ? jw : uw,
          onClose: Uw
        }, uw)
      })
    }

    function Eo(ww) {
      var Pw;
      let {
        lobbyName: Uw,
        worldCode: Fw,
        onClose: uw
      } = ww;
      const {
        t: jw
      } = (0, lw.F)(), pw = (0, Dw.useRef)(null), {
        settings: ow,
        loading: Lw,
        answered: tw,
        change: ew,
        retry: Qw
      } = (0, Tp.j)(Uw), hw = (0, cj.l)(), Ew = (0, Iw.i)("players"), Zw = (0, Iw.i)("hiddenPlayerNames"), [gw, nw] = (0, Dw.useState)([]), [sw, aw] = (0, Dw.useState)([]), [Aw, dw] = (0, Dw.useState)(!1), Hw = (0, eo.d)(), qw = (0, Dw.useMemo)((() => {
        var ww, Pw;
        const Uw = null === Ew.localId ? null : null !== (ww = null === (Pw = Ew.byId[Ew.localId]) || void 0 === Pw ? void 0 : Pw.name) && void 0 !== ww ? ww : null;
        return Ew.ids.flatMap((ww => {
          const Pw = Ew.byId[ww];
          return null !== Pw && void 0 !== Pw && Pw.name && Pw.name !== Uw ? [{
            name: Pw.name,
            cosmetics: Pw.cosmetics,
            ranks: Pw.ranks
          }] : []
        }))
      }), [Ew]), Mw = (0, Dw.useMemo)((() => (0, Jp.k)(hw.friends, Uw, qw.map((ww => ww.name)))), [hw.friends, Uw, qw]), mw = pU.featureFlags.canSeeRealPlayerNames ? qw.filter((ww => null === (0, cp.e)(ww.name, Zw))) : [], fw = null !== ow && void 0 !== ow && ow.canManage ? ow : null, Bw = null !== fw, zw = null !== (Pw = null === ow || void 0 === ow ? void 0 : ow.visibility) && void 0 !== Pw ? Pw : null, Yw = "whitelist" === (null === fw || void 0 === fw ? void 0 : fw.visibility), Sw = "private" === zw || "whitelist" === zw && !Bw, {
        userContext: iw
      } = (0, Ww.b)();
      (0, Dw.useEffect)((() => {
        Bw && po(Uw, iw.getPersonalWorldLobbyName()) && to(iw.whamm)
      }), [Bw, Uw, iw]);
      const Gw = Sw ? jw("whitelist" === zw ? "socialBar:inviteWorldManagersOnly" : Bw ? "worldSocial:privateLinkRow" : "socialBar:inviteWorldPrivate") : null,
        vw = null === Gw;
      (0, Dw.useEffect)((() => Sw ? void 0 : Tj.d.quietFriendAdded()), [Sw]), (0, Dw.useEffect)((() => Tj.d.quietFriendRequests()), []);
      const Cw = (0, Dw.useRef)(!1);
      (0, Dw.useEffect)((() => {
        const ww = pw.current,
          Pw = !Cw.current;
        Cw.current = !0;
        const Uw = null === document.activeElement || document.activeElement === document.body;
        null !== ww && void 0 !== ww && ww.contains(document.activeElement) || !Pw && !Uw || (0, MU.i)() || null === ww || void 0 === ww || ww.focus({
          preventScroll: !0
        })
      }), [vw]), (0, Dw.useEffect)((() => {
        const ww = ww => {
          "Escape" !== ww.key || null !== document.activeElement && document.activeElement !== document.body || uw()
        };
        return document.addEventListener("keydown", ww), () => {
          document.removeEventListener("keydown", ww)
        }
      }), [uw]);
      const yw = null === ow && !tw,
        Rw = (Lw || hw.loading) && 0 === hw.friends.length,
        Ow = hw.friends.flatMap((ww => ww.name ? [ww.name] : [])),
        Tw = gw.filter((ww => !(0, Jp.m)(Ow, ww))),
        Jw = Mw.length + 3,
        Vw = Tw.length + Jw,
        rw = Aw ? hw.requests : hw.requests.slice(0, 1),
        Xw = async function(ww) {
          let Pw = arguments.length > 1 && void 0 !== arguments[1] && arguments[1];
          for (const Uw of (0, Jp.q)(ww, xp.y)) {
            if (!await ew({
                whitelistAdd: Uw
              }, (ww => (0, Jp.w)(ww, Uw, !0)), {
                quiet: Pw
              })) return !1
          }
          return !0
        }, Nw = ww => {
          if (Yw && fw) return {
            on: (0, Jp.m)(fw.whitelist, ww),
            onChange: Pw => {
              (0, zF.reportAnalyticsClick)({
                id: "world_social.whitelist_toggle",
                value: Pw ? "on" : "off"
              }), ew(Pw ? {
                whitelistAdd: [ww]
              } : {
                whitelistRemove: ww
              }, (Uw => (0, Jp.w)(Uw, [ww], Pw)))
            }
          }
        }, bw = async (ww, Pw) => {
          (0, zF.reportAnalyticsClick)({
            id: "world_social.add_friend",
            value: Pw
          });
          const Uw = await (0, Rp.g)(ww, "world_social");
          return (0, Rp.c)(Uw, ww, {
            announceSent: !1
          }), "failed" !== Uw.kind && ("sent" === Uw.kind && nw((Pw => (0, Jp.m)(Pw, ww) ? Pw : [...Pw, ww])), Yw && await Xw([ww]), !0)
        };
      return (0, Kw.jsxs)(AD.d, {
        level: 3,
        surface: "panel",
        ref: pw,
        className: "WorldSocialPopup AnimFadeInScaleUp",
        tabIndex: -1,
        onKeyDown: ww => {
          ww.target === ww.currentTarget && " " === ww.key && ww.preventDefault()
        },
        role: "dialog",
        "aria-modal": "true",
        "aria-labelledby": "WorldSocialTitle",
        children: [(0, Kw.jsxs)("div", {
          className: "WorldSocialHeader",
          children: [(0, Kw.jsx)("h2", {
            id: "WorldSocialTitle",
            className: "WorldSocialTitle SmallTextBold",
            children: jw("worldSocial:title")
          }), (0, Kw.jsx)(dD.l, {
            className: "WorldSocialClose",
            onClick: uw
          })]
        }), yw && (0, Kw.jsx)("div", {
          className: "WorldSocialLoading",
          children: (0, Kw.jsx)(Mp.d, {})
        }), !yw && (0, Kw.jsxs)(Kw.Fragment, {
          children: [(0, Kw.jsx)(Vp.d, {
            worldCode: Fw,
            message: Gw,
            discordInvite: (0, YD.isDiscordClient)()
          }), null === ow && !Lw && (0, Kw.jsx)("button", {
            type: "button",
            className: "WorldSocialLoadFailed",
            onClick: Qw,
            children: jw("worldSocial:loadFailed")
          }), Bw && null !== zw && (0, Kw.jsx)(rp.d, {
            visibility: zw,
            onPick: ww => {
              (async ww => {
                if (ww === zw) return;
                (0, zF.reportAnalyticsClick)({
                  id: "world_social.set_mode",
                  value: ww
                });
                const Pw = [...wo.g.getRecentlyInvited(Uw), ...sw],
                  Fw = "whitelist" === ww && ow ? (0, Jp.h)(Mw, Pw, ow.whitelist) : [];
                await ew({
                  setVisibility: ww
                }, (Pw => ({
                  ...Pw,
                  visibility: ww
                }))) && await Xw(Fw)
              })(ww)
            }
          }), hw.requests.length > 0 && (0, Kw.jsxs)("div", {
            className: "WorldSocialSection",
            children: [(0, Kw.jsx)(Cp.e, {
              label: (0, Kw.jsxs)(Kw.Fragment, {
                children: [(0, Kw.jsx)(xw.b, {
                  name: Op.f
                }), " ", jw("socialBar:requests")]
              }),
              meta: (0, Kw.jsxs)(Kw.Fragment, {
                children: [hw.requests.length, hw.requests.length === vp.q && (0, Kw.jsx)("span", {
                  className: "SocialSectionTitleLimit",
                  children: jw("socialBar:limitReached")
                }), !Aw && hw.requests.length > 1 && (0, Kw.jsx)("button", {
                  type: "button",
                  className: "WorldSocialMoreRequests",
                  onClick: () => {
                    dw(!0)
                  },
                  children: jw("worldSocial:moreRequests", {
                    count: hw.requests.length - 1
                  })
                })]
              })
            }), (0, Kw.jsx)("div", {
              className: "PlayerRows",
              children: rw.map(((ww, Pw) => (0, Kw.jsx)(Ip.e, {
                zIndex: rw.length - Pw,
                player: ww,
                actions: (0, Kw.jsxs)(Kw.Fragment, {
                  children: [(0, Kw.jsx)(kw.f, {
                    tooltipInner: (0, Kw.jsx)(Kw.Fragment, {
                      children: jw("general:accept")
                    }),
                    delayShow: 0,
                    hoverOnly: !0,
                    children: (0, Kw.jsx)(dD.g, {
                      className: "FriendRequestButton",
                      ariaLabel: `${jw("general:accept")} ${ww.name}`,
                      analyticsClick: {
                        id: "social.accept_friend_request",
                        value: "world_social"
                      },
                      onClick: () => {
                        (0, Rp.d)(ww.name, !0, {
                          source: "world_social"
                        })
                      },
                      children: (0, Kw.jsx)(xw.b, {
                        name: "check"
                      })
                    })
                  }), (0, Kw.jsx)(kw.f, {
                    tooltipInner: (0, Kw.jsx)(Kw.Fragment, {
                      children: jw("general:decline")
                    }),
                    delayShow: 0,
                    hoverOnly: !0,
                    children: (0, Kw.jsx)(dD.k, {
                      className: "FriendRequestButton",
                      ariaLabel: `${jw("general:decline")} ${ww.name}`,
                      analyticsClick: {
                        id: "social.decline_friend_request",
                        value: "world_social"
                      },
                      onClick: () => {
                        (0, Rp.d)(ww.name, !1, {
                          source: "world_social"
                        })
                      },
                      children: (0, Kw.jsx)(xw.b, {
                        name: "xmark"
                      })
                    })
                  })]
                })
              }, `incoming:${ww.name}`)))
            })]
          }), (0, Kw.jsxs)("div", {
            className: "WorldSocialSection",
            children: [(0, Kw.jsx)(Cp.e, {
              label: (0, Kw.jsxs)(Kw.Fragment, {
                children: [(0, Kw.jsx)(xw.b, {
                  name: Op.e
                }), " ", jw("socialBar:friends")]
              }),
              meta: hw.loaded && !Sw ? hw.friends.length : void 0
            }), (0, Kw.jsx)(bp.d, {
              label: jw("socialBar:sendRequest"),
              icon: "user-plus",
              placeholder: jw("worldSocial:addFriendPlaceholder"),
              onSubmit: async ww => await bw(ww, "field") ? {
                ok: !0
              } : {
                ok: !1,
                error: null
              }
            }), Rw && (0, Kw.jsx)("div", {
              className: "WorldSocialLoading",
              children: (0, Kw.jsx)(Mp.d, {})
            }), !Rw && (0, Kw.jsxs)(Kw.Fragment, {
              children: [(0, Kw.jsxs)("div", {
                className: "PlayerRows",
                children: [Tw.map(((ww, Pw) => (0, Kw.jsx)(Ip.e, {
                  zIndex: Vw - Pw,
                  player: (0, Ip.h)(ww, null),
                  status: jw("worldSocial:requestSent"),
                  yt: Nw(ww)
                }, `request:${ww}`))), !Sw && Mw.map(((ww, Pw) => (0, Kw.jsx)(Ip.d, {
                  zIndex: Jw - Pw,
                  row: ww,
                  yt: Nw(ww.friend.name),
                  canInvite: (0, Jp.d)(ow) && "here" !== ww.place,
                  invited: sw.includes(ww.friend.name),
                  onInvite: () => {
                    (async ww => {
                      (0, zF.reportAnalyticsClick)({
                        id: "world_social.invite",
                        value: "friend"
                      });
                      const Pw = () => {
                        aw((Pw => Pw.filter((Pw => Pw !== ww))))
                      };
                      aw((Pw => [...Pw, ww]));
                      const Fw = (0, Jp.t)(ow, ww);
                      if ("none" !== Fw) {
                        const Uw = Xw([ww], "quiet" === Fw);
                        if ("required" === Fw && !await Uw) return void Pw()
                      }
                      await (0, yp.n)(ww, "game", {
                        announceSent: !1,
                        source: "world_social"
                      }) ? (wo.g.record(Uw, ww), setTimeout(Pw, Gp.x)) : Pw()
                    })(ww.friend.name)
                  }
                }, ww.friend.name))), hw.loaded && 0 === hw.friends.length && (0, Kw.jsx)(Np, {
                  playersHere: mw,
                  exclude: gw,
                  EY: ww => bw(ww, "suggestion")
                })]
              }), Yw && hw.loaded && 0 === hw.friends.length && 0 === Tw.length && (0, Kw.jsx)("div", {
                className: "WorldSocialEmpty",
                children: jw("worldSocial:whitelistNoFriends")
              })]
            })]
          })]
        }), Hw && (0, Kw.jsxs)(dD.W, {
          className: "WorldSocialManageLobby SmallTextLight",
          onClick: () => {
            (0, Qo.h)({
              page: "players",
              source: "invite_popup"
            }), uw()
          },
          children: [(0, Kw.jsx)(xw.b, {
            name: "users-gear"
          }), " ", jw("lobbyManageEntry:manageLobby")]
        })]
      })
    }
    var Zo = Uw(4359);

    function go(ww) {
      let {
        show: Pw,
        onClose: Uw,
        option: Fw
      } = ww;
      const uw = (0, Iw.h)("connectedGame", (ww => (0, Zo.c)(ww) ? ww.lobbyName : null));
      return function(ww) {
        const {
          gameEntrySource: Pw,
          loadingOverlayVisible: Uw
        } = (0, sw.p)(["gameEntrySource", "loadingOverlayVisible"]), {
          userContext: Fw
        } = (0, Ww.b)(), uw = (0, Iw.i)("localPlayerAlive"), jw = (0, Iw.h)("players", (ww => null !== ww.localId && void 0 !== ww.byId[ww.localId])), pw = (0, Zw.h)(), ow = (0, Dw.useRef)(null), Lw = (0, Dw.useRef)(null), Kw = "worldCreation" === Pw, tw = Fw.whamm, ew = Fw.getPersonalWorldLobbyName();
        (0, Dw.useEffect)((() => {
          var Pw;
          null !== ww && (null === (Pw = Lw.current) || void 0 === Pw ? void 0 : Pw.lobbyName) !== ww && null !== ao(ww, Kw, tw, ew) && (Lw.current = (0, Tp.f)(ww))
        }), [Kw, ww, tw, ew]), (0, Dw.useEffect)((() => {
          if (null !== ww && (!Uw && uw && jw)) return pw.whenShown((() => {
            var Pw;
            const Uw = ow.current === ww ? null : ao(ww, Kw, tw, ew);
            if (null === Uw) return;
            const Fw = (null === (Pw = Lw.current) || void 0 === Pw ? void 0 : Pw.lobbyName) === ww ? Lw.current : (0, Tp.f)(ww);
            Lw.current = null, ow.current = ww,
              function(ww, Pw, Uw, Fw) {
                const {
                  lobbyName: Dw
                } = ww, uw = () => {
                  ! function(ww, Pw) {
                    if (!mo()) return void Pw(!0);
                    const Uw = performance.now() + qo;
                    let Fw = 0;
                    const Dw = () => {
                      Fw = mo() ? 0 : Fw + 1, Fw >= 2 ? Pw(!0) : !Mo(ww) || performance.now() > Uw ? Pw(!1) : setTimeout(Dw, Ho)
                    };
                    setTimeout(Dw, Ho)
                  }(Dw, (uw => {
                    var jw;
                    Fw();
                    const pw = "auto_existing" === Pw && Ko(Uw);
                    uw && Mo(Dw) && !no(Dw) && !pw && (Ao(ww) ? so(Dw) : (so(Dw), to(Uw), function(ww) {
                      const Pw = Pp.c.world_social_popup_v1;
                      return (0, Pp.l)("world_social_popup_v1"), (0, zF.reportAnalyticsClick)({
                        id: "world_social.auto_open",
                        value: `${Pw}:${(0,Fo.b)()}:${ww}`
                      }), (0, Uo.flushClientAnalyticsEvents)(), "auto_open" === Pw
                    }(Pw) && ((0, Tp.e)(ww), eP.b.toggleDialog("inviteLink", Pw), "inviteLink" !== (null === (jw = eP.b.topDialog()) || void 0 === jw ? void 0 : jw.menu) && console.warn("World social popup: the auto-open asked for it, but it didn't open"))))
                  }))
                };
                if ("auto" === Pw && !Ao(ww)) return void uw();
                ww.response.then((ww => {
                  if (!("error" in ww)) return ww.settings.canManage ? void uw() : (so(Dw), void Fw());
                  Fw()
                }))
              }(Fw, Uw, tw, (() => {
                ow.current === ww && (ow.current = null)
              }))
          }))
        }), [pw, Kw, Uw, ww, uw, jw, tw, ew])
      }(uw), (0, Dw.useEffect)((() => {
        Pw && null !== uw && so(uw)
      }), [Pw, uw]), null !== uw ? (0, Kw.jsx)(ho, {
        show: Pw,
        onClose: Uw,
        opener: jo(Fw) ? Fw : "icon"
      }) : (0, Kw.jsx)(kp.b, {
        show: Pw,
        onClose: Uw
      })
    }
    const Wo = new Set;

    function no(ww) {
      return Wo.has(ww) || !!Aw.k.getItem(`worldSocialShown:${ww}`)
    }

    function so(ww) {
      Wo.add(ww), Aw.k.setItem(`worldSocialShown:${ww}`, !0)
    }

    function ao(ww, Pw, Uw, Fw) {
      return no(ww) ? null : function(ww) {
        let {
          justMade: Pw,
          playerId: Uw,
          lobbyName: Fw,
          personalWorld: Dw
        } = ww;
        return Pw ? "auto" : !Ko(Uw) && po(Fw, Dw) ? "auto_existing" : null
      }({
        justMade: Pw,
        playerId: Uw,
        lobbyName: ww,
        personalWorld: Fw
      })
    }

    function Ao(ww) {
      let {
        answer: Pw
      } = ww;
      return null !== Pw && "settings" in Pw && !Pw.settings.canManage
    }
    const Ho = 500,
      qo = 3e4;

    function Mo(ww) {
      return "inGame" === sw.d.get("gameState") && hw.gameBridge.latest("connectedGame").lobbyName === ww
    }

    function mo() {
      return (0, MU.i)() || sw.d.get("loadingOverlayVisible") || (0, LU.q)()
    }
    var fo = Uw(41247),
      Bo = Uw(6063),
      zo = Uw(2597),
      Yo = Uw(6061);

    function So(ww, Pw, Uw) {
      return Yo.c.overridesTexture(ww) ? Yo.c.getTexture(ww, Pw).url : Uw
    }
    var io = Uw(13585);
    const ko = (ww, Pw) => {
        (0, Dw.useEffect)((() => {
          setTimeout((() => {
            ww && ww.current && ww.current.focus()
          }), 1)
        }), [Pw])
      },
      xo = (0, Dw.memo)((function(ww) {
        let {
          isInputActive: Pw,
          onClose: Uw,
          onChange: Fw,
          textAreaRef: Dw,
          fontSize: uw,
          lineHeight: jw,
          currText: pw
        } = ww;
        return (0, Kw.jsxs)("div", {
          className: "WriteOnBoardWrapper",
          children: [(0, Kw.jsx)("img", {
            src: So("board_full", Bo.g.BLOCK, io),
            alt: "Board",
            className: "WriteOnBoardImg"
          }), (0, Kw.jsx)("textarea", {
            className: "WriteOnBoardTextArea",
            value: pw,
            ref: Dw,
            style: {
              fontSize: `${uw}rem`,
              lineHeight: `${jw}rem`
            },
            onKeyDown: ww => {
              "Escape" !== ww.key && (ww.stopPropagation(), "Tab" === ww.key && function(ww) {
                ww.preventDefault();
                const Pw = ww.target,
                  {
                    value: Uw
                  } = Pw;
                let Fw = Pw.selectionStart,
                  Dw = Pw.selectionEnd,
                  uw = Uw.slice(Fw, Dw);
                if (!uw.includes("\n") && !ww.shiftKey) return void document.execCommand("insertText", !1, "\t");
                for (; Fw > 0 && "\n" !== Uw[Fw - 1];) Fw--;
                const jw = "\n" === Uw[Dw - 1];
                jw && Dw--;
                uw = Uw.slice(Fw, Dw);
                const pw = uw.split("\n").map((Pw => ww.shiftKey ? Pw.replace(/^\t/, "") : "\t" + Pw)).join("\n");
                if (ww.shiftKey && Uw.slice(Fw, Dw) === pw) return;
                let {
                  selectionStart: ow
                } = Pw;
                Pw.setSelectionRange(Fw, Dw), ow > Fw && (!ww.shiftKey || "\t" === uw[0]) && (ow += ww.shiftKey ? -1 : 1);
                Dw = Fw + pw.length + (jw ? 1 : 0), document.execCommand("insertText", !1, pw), Pw.setSelectionRange(ow, Dw)
              }(ww), (0, zo.y)(ww.code) && Uw())
            },
            spellCheck: "false",
            autoComplete: "off",
            onChange: Fw
          })]
        })
      }));

    function Go(ww) {
      return 1.3 * ww
    }
    const vo = (0, Dw.memo)((function(ww) {
        let {
          show: Pw,
          onOpen: Uw,
          onClose: Fw
        } = ww;
        const [uw, jw] = (0, Dw.useState)(null), [pw, ow] = (0, Dw.useState)(""), [Lw, tw] = (0, Dw.useState)(0), [ew, Qw] = (0, Dw.useState)(null), [Ew, Zw] = (0, Dw.useState)({
          text: "",
          textSize: 0
        }), gw = (ww, Pw) => ew ? (0, fo.n)(ww, Pw, ew.width, ew.height) : (0, fo.g)(ww, Pw), Ww = ww => {
          ow(gw(pw, ww)), tw(ww), Aw.h.setItem("lastBoardTextSize", ww)
        }, nw = () => {
          Fw(), ew && pw === Ew.text && Lw === Ew.textSize || hw.gameBridge.send("writeOnBoard", {
            pos: uw,
            text: pw,
            qj: (0, fo.v)(Ew.text),
            textSize: Lw
          })
        };
        (0, Iw.c)("boardEditRequested", (ww => {
          var Dw, uw;
          if (!pU.featureFlags.canSeePlayerWrittenText) return;
          if (null === ww) return jw(null), void(Pw && Fw());
          const {
            pos: pw,
            noticeboardSpan: Lw,
            text: Kw
          } = ww;
          jw(pw), Qw(Lw), ow(Kw);
          const ew = null !== (Dw = null !== (uw = ww.textSize) && void 0 !== uw ? uw : Aw.h.getItem("lastBoardTextSize")) && void 0 !== Dw ? Dw : 0;
          tw(ew), Zw({
            text: Kw,
            textSize: ew
          }), Aw.h.setItem("lastBoardTextSize", ew), Uw()
        }));
        const sw = (0, Dw.useRef)(null);
        ko(sw, Pw), (0, KU.s)(sw, {
          kind: "sign",
          submit: nw
        });
        const aw = function(ww, Pw) {
            const Uw = fo.b[ww];
            if (!Pw) return Uw.uiFontSize;
            const {
              numLines: Fw,
              charsPerLine: Dw
            } = (0, fo.A)(Pw.width, Pw.height, ww);
            return Uw.uiFontSize * Math.min(Uw.charsPerLine / Dw, Uw.numLines / Fw)
          }(Lw, ew),
          lw = Go(aw);
        return (0, Kw.jsxs)(sD.e, {
          className: "WriteOnBoardBg",
          close: nw,
          escDoesExit: !0,
          show: Pw,
          togglePointerLock: !1,
          globallyUniqueKey: "WriteOnSignComp",
          children: [(0, Kw.jsx)(xo, {
            isInputActive: () => Pw,
            onClose: nw,
            onChange: ww => {
              ow(gw(ww.target.value, Lw))
            },
            textAreaRef: sw,
            fontSize: aw,
            lineHeight: lw,
            currText: pw
          }), (0, Kw.jsx)("div", {
            className: "WriteOnBoardTextSizeHeader SmallTextBold",
            children: "Text Size"
          }), (0, Kw.jsxs)("div", {
            className: "WriteOnBoardTextSizeButtons",
            children: [(0, Kw.jsx)(dD.g, {
              className: "WriteOnBoardTextSizeButton",
              onClick: () => {
                Ww(0)
              },
              disabled: 0 === Lw,
              children: "Small"
            }), (0, Kw.jsx)(dD.g, {
              className: "WriteOnBoardTextSizeButton",
              onClick: () => {
                Ww(1)
              },
              disabled: 1 === Lw,
              children: "Medium"
            }), (0, Kw.jsx)(dD.g, {
              className: "WriteOnBoardTextSizeButton",
              onClick: () => {
                Ww(2)
              },
              disabled: 2 === Lw,
              children: "Large"
            })]
          })]
        })
      })),
      Co = (0, Dw.memo)((function(ww) {
        let {
          show: Pw,
          onOpen: Uw,
          onClose: Fw
        } = ww;
        const [uw, jw] = (0, Dw.useState)(""), pw = () => {
          Fw(), hw.gameBridge.send("writeNameTag", uw)
        };
        (0, ow.i)("EditNameTag", (ww => {
          pU.featureFlags.canSeePlayerWrittenText && null !== ww && (jw(ww), Uw())
        }));
        const Lw = (0, Dw.useRef)(null);
        ko(Lw, Pw), (0, KU.s)(Lw, {
          kind: "nameTag",
          submit: pw
        });
        const tw = fo.P.nameTag.uiFontSize,
          ew = Go(tw);
        return (0, Kw.jsxs)(sD.e, {
          className: "WriteOnBoardBg",
          close: pw,
          escDoesExit: !0,
          show: Pw,
          togglePointerLock: !1,
          globallyUniqueKey: "WriteOnSignComp",
          children: [(0, Kw.jsx)("div", {
            className: "NameTagTrim",
            children: (0, Kw.jsx)(xo, {
              isInputActive: () => Pw,
              onClose: pw,
              onChange: ww => {
                const Pw = ww.target.value.replaceAll("\n", "");
                jw((0, fo.r)(Pw, "nameTag"))
              },
              textAreaRef: Lw,
              fontSize: tw,
              lineHeight: ew,
              currText: uw
            })
          }), (0, Kw.jsx)(dD.g, {
            onClick: pw,
            className: "WriteOnNameTagCloseButton",
            children: "Finish"
          })]
        })
      }));
    var yo = Uw(824),
      Ro = Uw(21521);

    function Oo(ww, Pw, Uw, Fw, Dw) {
      const uw = (0, yo.K)(ww);
      return uw[Pw] = Uw, {
        pages: uw,
        title: Fw,
        published: Dw
      }
    }
    class co {
      constructor(ww) {
        this.read = ww, this.sentKey = null, this.sentSinceOpen = !1, this.sentAt = -1 / 0, this.timer = null, this.opening = !1
      }
      opened(ww) {
        this.clearTimer(), this.sentKey = JSON.stringify(ww), this.sentSinceOpen = !1, this.opening = !0
      }
      resumed() {
        this.sentSinceOpen && (this.sentKey = null)
      }
      rendered() {
        this.opening = !1
      }
      save(ww) {
        const Pw = this.sentAt + 600 - Date.now();
        Pw <= 0 ? this.sendIfChanged(ww) : (this.clearTimer(), this.timer = setTimeout((() => {
          this.timer = null, this.sendIfChanged(this.read())
        }), Pw))
      }
      saveNow() {
        this.sendIfChanged(this.read())
      }
      sendIfChanged(ww) {
        this.clearTimer();
        const Pw = JSON.stringify(ww);
        this.opening || Pw === this.sentKey || (this.sentKey = Pw, this.sentSinceOpen = !0, this.sentAt = Date.now(), hw.gameBridge.send("writeBook", ww))
      }
      clearTimer() {
        null !== this.timer && (clearTimeout(this.timer), this.timer = null)
      }
    }
    const To = (0, Dw.memo)((function(ww) {
      let {
        show: Pw,
        onOpen: Uw,
        onClose: Fw
      } = ww;
      const [uw, jw] = (0, Dw.useState)(""), [pw, Lw] = (0, Dw.useState)(0), [tw, ew] = (0, Dw.useState)(!1), [Qw, hw] = (0, Dw.useState)((0, yo.K)([])), [Ew, Zw] = (0, Dw.useState)("Title"), [gw, Ww] = (0, Dw.useState)(!0), nw = () => Oo(Qw, pw, uw, Ew, !gw), sw = (0, Dw.useRef)(nw), [aw] = (0, Dw.useState)((() => new co((() => sw.current()))));
      (0, Dw.useLayoutEffect)((() => {
        sw.current = nw, aw.rendered()
      })), (0, Dw.useEffect)((() => {
        if (!Pw) return;
        const ww = () => {
            "hidden" === document.visibilityState && aw.saveNow()
          },
          Uw = () => {
            aw.saveNow()
          };
        return document.addEventListener("visibilitychange", ww), window.addEventListener("pagehide", Uw), () => {
          document.removeEventListener("visibilitychange", ww), window.removeEventListener("pagehide", Uw), aw.saveNow()
        }
      }), [Pw, aw]);
      (0, ow.i)("gameConnectionResumed", (() => {
        aw.resumed()
      })), (0, ow.i)("EditBook", (ww => {
        let {
          pages: Pw,
          title: Fw,
          isPublished: Dw
        } = ww;
        var uw, pw;
        pU.featureFlags.canSeePlayerWrittenText && (null !== Pw ? (aw.opened(Oo(Pw, 0, null !== (uw = Pw[0]) && void 0 !== uw ? uw : "", Fw, Dw)), hw(Pw), jw(null !== (pw = Pw[0]) && void 0 !== pw ? pw : ""), Zw(Fw), Lw(0), ew(!1), Ww(!Dw), Uw()) : hw((0, yo.K)([])))
      }));
      const Aw = (0, Dw.useRef)(null),
        lw = (0, Dw.useRef)(null);
      ko(Aw, Pw), (0, KU.s)(Aw, {
        kind: "book"
      }), (0, KU.s)(lw, {
        kind: "wj"
      });
      const dw = fo.P.book.uiFontSize,
        Hw = Go(dw),
        qw = ww => {
          tw && (Qw[pw] = uw, ew(!1)), jw(Qw[ww]), Lw(ww)
        };
      return (0, Kw.jsxs)(sD.e, {
        className: "WriteOnBoardBg",
        close: () => {
          aw.saveNow(), Fw()
        },
        escDoesExit: !0,
        show: Pw,
        togglePointerLock: !1,
        globallyUniqueKey: "WriteOnBookComp",
        children: [(0, Kw.jsxs)("div", {
          className: "WriteOnBookWrapper",
          children: [(0, Kw.jsx)("textarea", {
            className: "BookTitleTextArea SmallTextLight",
            value: Ew,
            ref: lw,
            style: {
              fontSize: "2.5rem",
              lineHeight: `${Hw}rem`
            },
            onKeyDown: ww => {
              gw && ww.stopPropagation()
            },
            spellCheck: "false",
            autoComplete: "off",
            onChange: ww => {
              let Pw = ww.target.value;
              Pw = (0, fo.r)(Pw, "wj"), Zw(Pw)
            },
            readOnly: !gw
          }), (0, Kw.jsx)("img", {
            src: So("book_page", Bo.g.ITEM, Ro),
            alt: "book_page",
            className: "WriteOnBookPageImg"
          }), (0, Kw.jsx)("div", {
            className: "BookTextAreaPadding",
            children: (0, Kw.jsx)("textarea", {
              className: "WriteOnBookPageTextArea",
              value: uw,
              ref: Aw,
              style: {
                fontSize: `${dw}rem`,
                lineHeight: `${Hw}rem`
              },
              onKeyDown: ww => {
                gw && ww.stopPropagation()
              },
              spellCheck: "false",
              autoComplete: "off",
              onChange: ww => {
                const Pw = ww.target.value;
                jw((0, fo.r)(Pw, "book")), ew(!0)
              },
              readOnly: !gw
            })
          })]
        }), (0, Kw.jsxs)("div", {
          className: "BookNavigationWrapper",
          children: [(0, Kw.jsx)(dD.g, {
            disabled: 0 === pw,
            onClick: () => {
              qw(pw - 1)
            },
            className: "BookNavButton",
            children: "<"
          }), (0, Kw.jsx)("div", {
            style: {
              width: "2rem"
            }
          }), (0, Kw.jsx)(dD.g, {
            disabled: 9 === pw,
            onClick: () => {
              qw(pw + 1)
            },
            className: "BookNavButton",
            children: ">"
          }), (0, Kw.jsx)("div", {
            style: {
              width: "2rem"
            }
          }), (0, Kw.jsx)(dD.g, {
            onClick: () => {
              Ww(!gw), aw.save({
                ...nw(),
                published: gw
              })
            },
            className: "BookNavButton",
            children: gw ? "Publish" : "Edit"
          })]
        })]
      })
    }));
    var Jo = Uw(4355),
      Vo = Uw(12026);

    function ro(ww) {
      let {
        show: Pw,
        buttons: Uw
      } = ww;
      const {
        t: Fw
      } = (0, lw.F)(), uw = (0, Dw.useRef)(null);
      return (0, Dw.useEffect)((() => {
        var ww, Uw;
        const Fw = Pw ? (0, Jo.y)() : null;
        if (!Fw || !(0, bw.j)()) return;
        const Dw = (0, Jo.i)().findIndex((ww => ww.id === Fw));
        (0, Vo.s)(null !== (ww = null === (Uw = uw.current) || void 0 === Uw ? void 0 : Uw.children[Dw]) && void 0 !== ww ? ww : null)
      }), [Pw]), 0 === Uw.length ? null : (0, Kw.jsx)("div", {
        ref: uw,
        className: "ClientGameInventoryButtons",
        onPointerDown: ww => {
          ww.stopPropagation()
        },
        onPointerUp: ww => {
          ww.stopPropagation()
        },
        children: Uw.map((ww => {
          const Pw = Fw(ww.labelKey);
          return (0, Kw.jsxs)(dD.n, {
            className: ww.className,
            disabled: ww.disabled,
            onClick: () => {
              (0, Jo.r)(ww)
            },
            ariaLabel: ww.iconOnly ? Pw : void 0,
            title: ww.iconOnly ? Pw : void 0,
            children: [ww.icon && (0, Kw.jsxs)("div", {
              className: "ClientGameInventoryButtonIcon",
              children: ["item" === ww.icon.kind && (0, Kw.jsx)(Sw.e, {
                itemName: ww.icon.name,
                amount: 0
              }), "image" === ww.icon.kind && (0, Kw.jsx)("img", {
                src: ww.icon.src,
                alt: "",
                draggable: !1
              }), "icon" === ww.icon.kind && (0, Kw.jsx)(xw.b, {
                name: ww.icon.name
              })]
            }), !ww.iconOnly && Pw]
          }, ww.id)
        }))
      })
    }
    var Io = Uw(39015),
      Xo = Uw(38072),
      No = Uw(1793);
    let bo = null;
    window.setShowInventoryAdsOverride = ww => {
      bo = ww
    };
    const wL = 24e4;

    function PL(ww) {
      var Pw;
      let {
        draggedInfo: {
          name: Uw,
          attributes: Fw,
          amount: Dw
        },
        toAddRef: uw
      } = ww;
      return (0, Kw.jsx)("div", {
        className: "DraggedInvenItem",
        ref: uw,
        children: (0, Kw.jsx)(Sw.e, {
          itemName: Uw,
          amount: Dw,
          enchantmentTier: null === Fw || void 0 === Fw || null === (Pw = Fw.customAttributes) || void 0 === Pw ? void 0 : Pw.enchantmentTier,
          bar: (0, rw.j)(Fw)
        })
      })
    }

    function UL(ww) {
      let {
        className: Pw = "",
        displayInfo: Uw,
        domRef: Fw
      } = ww;
      return (0, Kw.jsxs)(AD.d, {
        level: 2,
        surface: "page",
        className: `InvenHoveredItemInfo SmallTextBold ${Pw}`,
        ref: Fw,
        children: [(0, Kw.jsx)(Lw.d, {
          text: (0, Jw.Ab)(Uw.name, {
            fontStyle: Uw.fontStyle
          })
        }), (0, Kw.jsx)("div", {
          className: "InvenHoveredItemInfoDescription",
          children: (0, Kw.jsx)(Lw.d, {
            text: Uw.desc
          })
        })]
      })
    }

    function FL(ww) {
      let {
        info: Pw,
        draggedInfo: Uw
      } = ww;
      const Fw = (0, Dw.useRef)(null);
      return (0, Dw.useLayoutEffect)((() => {
        const ww = Fw.current,
          {
            left: Uw,
            top: Dw
          } = function(ww, Pw, Uw, Fw) {
            const Dw = Fw.left * Uw.width / 100 + 4,
              uw = Uw.width - Fw.right * Uw.width / 100 - 4 - Pw.width,
              jw = Fw.top * Uw.height / 100 + 4,
              pw = Uw.height - 4 - Pw.height;
            return {
              left: Math.max(Dw, Math.min(ww.x - Pw.width / 2, uw)),
              top: Math.max(jw, Math.min(ww.y - 48 - Pw.height, pw))
            }
          }({
            x: Pw.initTouchX,
            y: Pw.initTouchY
          }, {
            width: ww.offsetWidth,
            height: ww.offsetHeight
          }, {
            width: window.innerWidth,
            height: window.innerHeight
          }, sw.d.get("notchSize"));
        ww.style.left = `${Uw}px`, ww.style.top = `${Dw}px`
      }), [Pw]), (0, Kw.jsxs)(AD.d, {
        level: 2,
        surface: "page",
        className: "LongHoldSplitInfoUI SmallTextBold",
        ref: Fw,
        children: [(0, Kw.jsx)("div", {
          className: "LongHoldSplitInfoUIInner",
          style: {
            width: Uw.amount / Pw.maxAmount * 100 + "%"
          }
        }), (0, Kw.jsxs)("div", {
          className: "LongHoldSplitInfoUIText",
          children: [Uw.amount, "/", Pw.maxAmount]
        })]
      })
    }
    var DL = Uw(958);
    const uL = (0, Dw.memo)((function(ww) {
      let {
        show: Pw,
        onOpen: Uw,
        onClose: Fw
      } = ww;
      const uw = (0, Dw.useRef)({
          pos: null
        }),
        [jw, pw] = (0, Dw.useState)([0, 0, 0, 0]),
        {
          userContext: ow
        } = (0, Ww.b)();
      (0, Iw.c)("ironChestOpenRequested", (ww => {
        let {
          pos: Pw,
          ownerDbId: Fw,
          cachedPasskey: Dw
        } = ww;
        if (uw.current.pos = Pw, Fw !== ow.whamm) return null !== Dw ? (pw(Dw), void Lw(Dw)) : void Uw();
        Lw(jw)
      })), (0, Iw.c)("localEffectUpdated", (ww => {
        "Thief" === ww && Fw()
      }));
      const Lw = ww => {
        const {
          pos: Pw
        } = uw.current;
        hw.gameBridge.send("openIronChest", {
          pos: Pw,
          pK: ww
        })
      };
      return (0, Kw.jsx)(sD.e, {
        className: "IronChestPasskeyInputScreenOuter",
        close: Fw,
        escDoesExit: !0,
        show: Pw,
        togglePointerLock: !1,
        globallyUniqueKey: "IronChestPasskeyInputScreen",
        children: (0, Kw.jsx)("div", {
          className: "IronChestPasskeyInputScreen",
          children: (0, Kw.jsx)(jL, {
            pK: jw,
            onPasskeyUpdated: pw,
            confirmText: "ironChest:tryUnlock",
            onConfirm: () => {
              Lw(jw)
            }
          })
        })
      })
    }));

    function jL(ww) {
      let {
        className: Pw = "",
        pK: Uw,
        onPasskeyUpdated: Fw,
        confirmText: Dw,
        onConfirm: uw
      } = ww;
      const {
        t: jw
      } = (0, lw.F)();
      return (0, Kw.jsxs)("div", {
        className: `${Pw} IronChestPasskeyInput`,
        children: [(0, Kw.jsx)("div", {
          className: "SmallTextBold IronChestPasskeyInputTitle",
          children: jw("ironChest:passkeyInputTitle")
        }), (0, Kw.jsx)("div", {
          className: "IronChestPasskeyInputRow",
          children: new Array(DL.h.ironChestPasskeyLength).fill(0).map(((ww, Pw) => (0, Kw.jsx)(pL, {
            digit: Uw[Pw],
            onPasskeyDigitUpdated: ww => {
              const Dw = [...Uw];
              Dw[Pw] = ww, Fw(Dw)
            }
          }, Pw)))
        }), (0, Kw.jsx)(dD.n, {
          className: "IronChestPasskeyInputConfirmButton",
          onClick: uw,
          children: jw(Dw)
        })]
      })
    }

    function pL(ww) {
      let {
        digit: Pw,
        onPasskeyDigitUpdated: Uw
      } = ww;
      return (0, Kw.jsx)("div", {
        className: "IronChestPasskeyDigitInputWrapper",
        children: (0, Kw.jsxs)("div", {
          className: "IronChestPasskeyDigitInput",
          children: [(0, Kw.jsx)(dD.n, {
            className: "IronChestPasskeyChangeDigitButton",
            onClick: () => {
              Uw(Jw.c.mod(Pw + 1, 10))
            },
            children: (0, Kw.jsx)(xw.b, {
              name: "angle-up"
            })
          }), (0, Kw.jsx)("div", {
            className: "SmallTextBold IronChestPasskeyDigit",
            children: Pw
          }), (0, Kw.jsx)(dD.n, {
            className: "IronChestPasskeyChangeDigitButton",
            onClick: () => {
              Uw(Jw.c.mod(Pw - 1, 10))
            },
            children: (0, Kw.jsx)(xw.b, {
              name: "angle-down"
            })
          })]
        })
      })
    }

    function oL(ww, Pw) {
      return function(ww) {
        return "number" === typeof ww && Number.isFinite(ww) && ww > 0
      }(Pw) ? Math.floor((null !== ww && void 0 !== ww ? ww : 0) / Pw) : null
    }

    function LL(ww, Pw, Uw) {
      const Fw = oL(ww, Pw);
      return null === Fw ? 0 : Fw === Uw ? 100 : (null !== ww && void 0 !== ww ? ww : 0) % Pw / Pw * 100
    }
    var KL = Uw(38686),
      tL = Uw(42097);

    function eL(ww) {
      let {
        specialItemInfo: Pw,
        setHovered: Uw,
        pointerDown: Fw,
        pointerUp: uw,
        enchantingTablePosition: jw,
        enchantingTableBlockName: pw
      } = ww;
      const {
        t: ow
      } = (0, lw.F)(), [Lw, tw] = (0, Dw.useState)(null), [ew, Qw] = (0, Dw.useState)(null), Ew = (0, aw.n)("auraPerLevel"), Zw = oL((0, Iw.i)("aura"), Ew);
      (0, Dw.useEffect)((() => {
        if (!Pw) return void tw(null);
        let ww = !0;
        return hw.gameBridge.query("enchantingOffer", {
          slot: Pw.idx,
          name: Pw.name,
          blockName: pw
        }).then((Uw => {
          var Fw, Dw;
          let {
            perks: uw,
            options: jw
          } = Uw;
          if (!ww) return;
          const pw = {
            isEnchantable: uw.length > 0,
            possibleEnchantments: uw,
            options: jw.map((ww => {
              let {
                level: Pw,
                odds: Uw
              } = ww;
              return {
                level: Pw,
                possibilities: Object.fromEntries(Uw.map(((ww, Pw) => [`Tier ${Pw+1}`, ww])))
              }
            })),
            isAlreadyEnchanted: uw.length > 0 && void 0 !== (null === (Fw = Pw.attributes) || void 0 === Fw || null === (Dw = Fw.customAttributes) || void 0 === Dw ? void 0 : Dw.enchantmentTier)
          };
          tw(pw), (ww => {
            const Pw = ww.options.map((ww => Object.entries(ww.possibilities).map((ww => {
              let [Pw, Uw] = ww;
              return {
                str: `${Pw}: ${Uw>0?Uw<.01?Uw.toPrecision(1):Uw.toFixed(2):0}%\n`,
                style: {
                  color: Jw.tb[Pw]
                }
              }
            }))));
            Qw(Pw)
          })(pw)
        })), () => {
          ww = !1
        }
      }), [Pw, jw, pw]);
      const gw = [];
      for (let Dw = 0; Dw < tL.f; Dw++) {
        const ww = null === Lw || void 0 === Lw ? void 0 : Lw.options[Dw],
          Fw = !ww || null === Zw || ww.level > Zw;
        gw.push((0, Kw.jsx)(dD.g, {
          className: "EnchantmentButton",
          onPointerEnter: ww ? ww => null === Uw || void 0 === Uw ? void 0 : Uw()(!0, {
            name: "",
            desc: ew[Dw]
          }, ww) : void 0,
          onPointerLeave: ww ? () => null === Uw || void 0 === Uw ? void 0 : Uw()(!1) : void 0,
          onClick: Fw ? void 0 : () => {
            hw.gameBridge.send("enchantItem", {
              slot: Pw.idx,
              level: ww.level,
              tablePos: jw
            }), tw(null)
          },
          disabled: Fw,
          children: ww ? (0, Kw.jsxs)(Kw.Fragment, {
            children: [(0, Kw.jsxs)("h1", {
              className: "EnchantmentLevels",
              children: [ow("enchantments:cost"), ": ", ow("enchantments:levels", {
                level: ww.level
              })]
            }), (0, Kw.jsxs)("div", {
              className: "EnchantmentPossibilities",
              children: [(0, Kw.jsxs)("div", {
                className: "EnchantmentPossibilitiesRow",
                children: [(0, Kw.jsx)("span", {
                  className: "EnchantmentPossibilitiesTitle",
                  children: ow("enchantments:tier")
                }), Object.entries(ww.possibilities).map((ww => {
                  let [Pw, Uw] = ww;
                  return 0 === Uw ? null : (0, Kw.jsx)("span", {
                    className: "EnchantmentPossibilitiesValue",
                    style: {
                      color: Jw.tb[Pw]
                    },
                    children: Pw
                  }, Pw)
                }))]
              }), (0, Kw.jsxs)("div", {
                className: "EnchantmentPossibilitiesRow",
                children: [(0, Kw.jsx)("span", {
                  className: "EnchantmentPossibilitiesTitle",
                  children: ow("enchantments:odds")
                }), Object.entries(ww.possibilities).map((ww => {
                  let [Pw, Uw] = ww;
                  return 0 === Uw ? null : (0, Kw.jsxs)("span", {
                    className: "EnchantmentPossibilitiesValue",
                    style: {
                      color: Jw.tb[Pw]
                    },
                    children: [Uw > 0 && Uw < .1 ? "<0.1" : Uw.toFixed(0 < Uw && Uw < .95 ? 1 : 0), "%"]
                  }, Pw)
                }))]
              })]
            })]
          }) : !1 === (null === Lw || void 0 === Lw ? void 0 : Lw.isEnchantable) ? (0, Kw.jsx)("h1", {
            className: "EnchantmentLevels",
            children: ow("enchantments:notEnchantable")
          }) : (0, Kw.jsx)("h1", {
            className: "EnchantmentLevels",
            children: ow("enchantments:enterItem")
          })
        }, Dw))
      }
      return (0, Kw.jsxs)("div", {
        className: "EnchantingTable",
        children: [(0, Kw.jsx)("div", {
          className: "InvenLeftSideHeader SmallTextBold",
          children: pw
        }), (0, Kw.jsxs)("div", {
          className: "EnchantingTableBody",
          children: [(0, Kw.jsxs)("div", {
            className: "EnchantingTableLeft",
            children: [(0, Kw.jsx)(FP, {
              idx: Xw,
              setHovered: ww => {
                null === Uw || void 0 === Uw || Uw(Xw)(ww)
              },
              pointerDown: Fw,
              pointerUp: uw,
              draggedInfo: null,
              specialItemInfo: Pw,
              variation: "Enchanting Table"
            }), Lw && Lw.possibleEnchantments.length > 0 && (0, Kw.jsxs)("div", {
              className: "PossibleEnchantments",
              children: [(0, Kw.jsx)("h2", {
                children: "Possible Perks:"
              }), Lw.possibleEnchantments.map((ww => (0, Kw.jsxs)(Dw.Fragment, {
                children: [(0, Kw.jsxs)("div", {
                  className: "PossibleEnchantmentName",
                  children: [(0, Kw.jsx)("div", {
                    className: "PossibleEnchantmentIcon",
                    children: (0, Kw.jsx)(Sw.e, {
                      itemName: `${ww} Enchantment`,
                      amount: 1
                    })
                  }), (0, Kw.jsx)("div", {
                    className: "PossibleEnchantmentNameText",
                    children: ww
                  })]
                }), (0, Kw.jsx)("div", {
                  className: "PossibleEnchantmentDescription",
                  children: ow((0, KL.f)(ww).translationKey)
                })]
              }, ww)))]
            })]
          }), (0, Kw.jsxs)("div", {
            className: "EnchantmentOptions",
            children: [Lw && Lw.isAlreadyEnchanted && (0, Kw.jsx)(AD.d, {
              level: 2,
              className: "AlreadyEnchantedWarning",
              children: ow("enchantments:alreadyEnchanted")
            }), gw]
          })]
        })]
      })
    }
    var QL = Uw(42102);

    function hL(ww) {
      var Pw;
      let {
        specialItemInfo: Uw,
        setSpecialItemInfo: Fw,
        setHovered: uw,
        pointerDown: jw,
        pointerUp: pw
      } = ww;
      const {
        t: ow
      } = (0, lw.F)(), Lw = (0, Iw.h)("inventory", (ww => ww.freeSlots)), [tw, ew] = (0, Dw.useState)(null);
      (0, Dw.useEffect)((() => {
        if (Uw) {
          const ww = (0, QL.d)(Uw.name, Uw.amount);
          ew({
            salvageable: !!ww,
            produces: ww
          })
        } else ew(null)
      }), [Uw, null === Uw || void 0 === Uw ? void 0 : Uw.name, null === Uw || void 0 === Uw ? void 0 : Uw.amount]);
      const Qw = !!Uw && !(null === tw || void 0 === tw || !tw.salvageable) && !(null !== (Pw = tw.produces) && void 0 !== Pw && Pw.some((ww => {
        let {
          amt: Pw
        } = ww;
        return Pw < 1
      })));
      return (0, Kw.jsxs)("div", {
        className: "SalvagingTable",
        children: [(0, Kw.jsx)("div", {
          className: "InvenLeftSideHeader SmallTextBold",
          children: ow("item:salvagingTable")
        }), (0, Kw.jsxs)("div", {
          className: "SalvagingTableBody",
          children: [(0, Kw.jsx)("div", {
            className: "SalvagingTableLeft",
            children: (0, Kw.jsx)(FP, {
              idx: Xw,
              setHovered: ww => {
                null === uw || void 0 === uw || uw(Xw)(ww)
              },
              pointerDown: jw,
              pointerUp: pw,
              draggedInfo: null,
              specialItemInfo: Uw,
              variation: "Salvaging Table"
            })
          }), (0, Kw.jsx)("div", {
            className: "SalvagingTableRight",
            children: (0, Kw.jsx)(dD.g, {
              className: "SalvageButton",
              onClick: Qw ? () => {
                const {
                  idx: ww,
                  name: Pw,
                  amount: Dw
                } = Uw;
                hw.gameBridge.send("salvageItem", {
                  slot: ww,
                  name: Pw,
                  amount: Dw
                }) && (ew(null), Fw(null))
              } : void 0,
              disabled: !Qw,
              children: tw ? tw.salvageable ? tw.produces.some((ww => {
                let {
                  amt: Pw
                } = ww;
                return Pw < 1
              })) ? (0, Kw.jsx)("div", {
                className: "SalvageButtonText",
                children: (0, Kw.jsx)("div", {
                  className: "SalvageText Error",
                  children: ow("salvagingTable:notEnoughResources")
                })
              }) : Lw < tw.produces.length ? (0, Kw.jsx)("div", {
                className: "SalvageButtonText",
                children: (0, Kw.jsx)("div", {
                  className: "SalvageText Error",
                  children: ow("salvagingTable:notEnoughInventorySpace")
                })
              }) : (0, Kw.jsxs)("div", {
                className: "SalvageButtonText",
                children: [(0, Kw.jsx)("div", {
                  className: "SalvageText",
                  children: ow("salvagingTable:salvage")
                }), (0, Kw.jsx)("div", {
                  className: "SalvageIcons",
                  children: tw.produces.map(((ww, Pw) => {
                    let {
                      item: Uw,
                      amt: Fw
                    } = ww;
                    return (0, Kw.jsx)("div", {
                      className: "SalvageIcon",
                      children: (0, Kw.jsx)(Sw.e, {
                        itemName: Uw,
                        amount: Math.floor(Fw)
                      })
                    }, Pw)
                  }))
                })]
              }) : (0, Kw.jsx)("div", {
                className: "SalvageButtonText",
                children: (0, Kw.jsx)("div", {
                  className: "SalvageText Error",
                  children: ow("salvagingTable:unsalvageable")
                })
              }) : (0, Kw.jsx)(Kw.Fragment, {})
            })
          })]
        })]
      })
    }
    var EL = Uw(166),
      ZL = Uw(12813),
      gL = Uw(5478),
      WL = Uw(2289),
      nL = Uw(12042),
      sL = Uw(2274);

    function aL(ww, Pw) {
      const Uw = ww.map((ww => {
          let {
            items: Pw
          } = ww;
          return function(ww) {
            return JSON.stringify([...new Set(ww)].sort())
          }(Pw)
        })),
        Fw = new Map;
      for (const jw of Uw) {
        var Dw;
        Fw.set(jw, (null !== (Dw = Fw.get(jw)) && void 0 !== Dw ? Dw : 0) + 1)
      }
      const uw = new Map;
      return ww.map(((ww, Dw) => {
        let {
          items: jw,
          amt: pw
        } = ww, ow = 0;
        const Lw = [];
        for (const Uw of new Set(jw)) {
          const ww = Pw(Uw);
          ow += ww, ww > 0 && Lw.push(Uw)
        }
        0 === Lw.length && Lw.push(jw[0]);
        const Kw = Uw[Dw];
        let tw = ow;
        if (Fw.get(Kw) > 1) {
          var ew;
          const ww = null !== (ew = uw.get(Kw)) && void 0 !== ew ? ew : ow;
          tw = Math.max(Math.min(pw, ww), 0), uw.set(Kw, ww - tw)
        }
        return {
          shownItems: Lw,
          need: pw,
          have: tw,
          missing: Math.max(pw - tw, 0)
        }
      }))
    }

    function AL(ww, Pw, Uw) {
      const Fw = ww.trim().toLowerCase();
      if ("" === Fw) return 0;
      let Dw = null;
      for (const uw of Pw) {
        const ww = uw.toLowerCase().indexOf(Fw);
        if (0 === ww) return 0;
        ww > 0 && (Dw = 1)
      }
      if (null !== Dw) return Dw;
      for (const uw of Uw)
        if (uw.toLowerCase().includes(Fw)) return 2;
      return null
    }

    function lL(ww) {
      return ww.map((ww => {
        var Pw;
        return ww ? {
          name: ww.name,
          amount: null !== (Pw = ww.amount) && void 0 !== Pw ? Pw : 1
        } : null
      }))
    }

    function dL(ww) {
      return ww < 1e3 ? `${ww}` : ww < 1e4 ? Math.floor(ww / 100) / 10 + "k" : `${Math.floor(ww/1e3)}k`
    }
    var HL = Uw(42109),
      qL = Uw(4822);
    const ML = dD.g,
      mL = {
        initialDelayMs: 400,
        intervalMs: 100
      },
      fL = () => {
        const ww = (0, rP.h)();
        return ww ? ww.getPadRepeatTiming(mL) : mL
      };

    function BL(ww, Pw, Uw) {
      var Fw, Dw;
      const uw = (0, Nw.p)(Pw, ww);
      let jw = null === (Fw = Pw[ww]) || void 0 === Fw ? void 0 : Fw.description;
      if (Uw && (null === (Dw = (0, HL.g)().get(ww)) || void 0 === Dw || !Dw.hideIngredients)) {
        jw ? (jw = (0, Jw.Ab)(jw), jw.push({
          str: "\n"
        })) : jw = [], jw.push({
          str: "\n"
        }), jw.push({
          str: "Can be crafted from:\n"
        });
        for (const ww of Uw) "string" === typeof ww && (jw.push({
          icon: ww,
          style: {
            fontSize: "1.5em"
          }
        }), jw.push({
          str: " "
        }), jw.push(...(0, Jw.Ab)((0, Nw.p)(Pw, ww))), jw.push({
          str: "\n"
        }))
      }
      return {
        name: uw,
        desc: jw
      }
    }

    function zL(ww) {
      let {
        name: Pw,
        ij: Uw
      } = ww;
      return `${Pw}_${Uw}`
    }

    function YL(ww) {
      var Pw;
      let {
        onClick: Uw,
        itemName: Fw,
        recipeId: uw,
        isSelected: pw,
        haveIngredients: ow,
        craftable: tw,
        setHovered: ew,
        padActions: Qw,
        marked: hw,
        lock: Ew,
        itemInfo: Zw
      } = ww;
      const gw = (0, Dw.useRef)(null);
      return (0, nL.f)(gw, {
        press: ww => !ow || "secondary" === ww && !tw ? (Qw.refuse(), !1) : "primary" === ww ? (Qw.choose(), !0) : Qw.craft(),
        release: Qw.stopCraft,
        hints: {
          primary: "inventoryChooseRecipe",
          secondary: "inventoryCraft"
        }
      }), (0, Kw.jsxs)("div", {
        ref: gw,
        className: jw()("InvenItem", {
          CraftableItemNotEnoughIngredients: !ow && !Ew,
          CraftableItemMarked: hw,
          CraftableItemLocked: void 0 !== Ew,
          CraftableItemLockedFar: (null !== (Pw = null === Ew || void 0 === Ew ? void 0 : Ew.stepsAway) && void 0 !== Pw ? Pw : 1) > 1
        }),
        "data-recipe-key": uw,
        "data-pad-inventory-default": pw ? "" : void 0,
        onClick: Uw,
        style: {
          cursor: pw ? null : "pointer"
        },
        onPointerEnter: ww => {
          null === ew || void 0 === ew || ew(!0, BL(Fw, Zw)), !pw && (0, sL.s)(ww.nativeEvent) && (0, uP.j)() && Uw()
        },
        onPointerLeave: () => {
          null === ew || void 0 === ew || ew(!1)
        },
        children: [(0, Kw.jsx)(Sw.e, {
          itemName: Fw,
          amount: 1
        }), hw && (0, Kw.jsx)("span", {
          className: "CraftableItemMarkBadge",
          "aria-hidden": "true",
          children: "!"
        }), Ew && (0, Kw.jsxs)("span", {
          className: "CraftableItemLockTag",
          children: [(0, Kw.jsx)(xw.b, {
            name: "lock"
          }), (0, Kw.jsx)(Lw.d, {
            text: Ew.tag
          })]
        })]
      })
    }

    function SL(ww) {
      let {
        idx: Pw,
        status: Uw,
        shownItem: Fw,
        dim: uw,
        onHoverStart: pw,
        onHoverEnd: ow,
        onPadBack: Lw
      } = ww;
      const tw = (0, Dw.useRef)(null);
      (0, nL.f)(tw, {
        press: () => !1,
        back: Lw,
        hints: {
          back: "inventoryBackToRecipes"
        }
      });
      const ew = Uw.need > 0 ? Math.min(Uw.have / Uw.need, 1) : 1;
      return (0, Kw.jsxs)("div", {
        ref: tw,
        className: jw()("CupTile", {
          Short: Uw.missing > 0
        }),
        style: {
          width: uw,
          height: uw
        },
        "data-craft-ingredient": Pw,
        onPointerEnter: pw,
        onPointerLeave: ow,
        children: [(0, Kw.jsx)("div", {
          className: "CupFill",
          style: {
            transform: `scaleY(${ew})`
          }
        }), (0, Kw.jsx)(Sw.e, {
          itemName: Fw,
          amount: 0
        }), (0, Kw.jsxs)("div", {
          className: "CupCount SmallTextBold",
          children: [dL(Uw.have), "/", dL(Uw.need)]
        })]
      })
    }

    function iL(ww) {
      var Pw, Uw, Fw, uw, pw;
      let {
        show: ow,
        recipeItem: {
          name: tw,
          ij: ew,
          requires: Qw,
          produces: Ew,
          haveIngredients: Zw
        },
        detail: gw,
        onCraft: Ww,
        setHovered: nw,
        craftButtonRef: sw,
        onPadBack: aw,
        showPadShortcut: Aw,
        refusedCount: dw,
        lock: Hw,
        itemInfo: qw
      } = ww;
      const {
        t: Mw
      } = (0, lw.F)(), mw = null !== gw && !gw.roomForOne, fw = null !== (Pw = null === gw || void 0 === gw ? void 0 : gw.craftAllTimes) && void 0 !== Pw ? Pw : 0, Bw = aL(Qw, (ww => {
        var Pw;
        return null !== (Pw = null === gw || void 0 === gw ? void 0 : gw.amounts[ww]) && void 0 !== Pw ? Pw : 0
      }));
      let zw = "4rem",
        Yw = 4;
      3 === Qw.length || 4 === Qw.length ? zw = "3.75rem" : Qw.length >= 5 && (zw = "3rem"), 4 === Qw.length ? Yw = 2 : Qw.length <= 6 && (Yw = 3);
      const iw = `calc(${Yw} * ${zw} + ${Yw-1} * 0.4rem + 1px)`,
        kw = (0, Dw.useRef)(null),
        xw = (0, Dw.useRef)(null);
      (0, Dw.useLayoutEffect)((() => {
        kw.current.scrollTop = 0
      }), [tw, ew]);
      const Gw = (0, Dw.useRef)(dw);
      (0, Dw.useEffect)((() => {
        if (dw === Gw.current) return;
        Gw.current = dw;
        const ww = (0, qL.d)() ? [{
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
        for (const Fw of null !== (Pw = null === (Uw = kw.current) || void 0 === Uw ? void 0 : Uw.querySelectorAll(".CupTile.Short, .CantCraftInfo")) && void 0 !== Pw ? Pw : []) {
          var Pw, Uw;
          Fw.animate(ww, {
            duration: 280,
            easing: "ease-out"
          })
        }
      }), [dw]);
      const vw = (ww, Pw, Uw) => {
          var Fw;
          if ((0, HL.g)().has(tw)) return void(Uw && clearInterval(Cw.current));
          const Dw = null !== (Fw = null === gw || void 0 === gw ? void 0 : gw.resultStackable) && void 0 !== Fw && Fw,
            uw = lL(hw.gameBridge.latest("inventory").player),
            {
              kj: jw,
              gK: pw,
              amountAddedToSlot: ow
            } = hw.gameBridge.send("craftRecipe", {
              name: tw,
              ij: ew,
              times: Pw || ww && Dw ? null : 1
            });
          if (jw > 0) {
            const Pw = [],
              Fw = new Set(Qw.flatMap((ww => {
                let {
                  items: Pw
                } = ww;
                return Pw
              }))),
              jw = function(ww, Pw, Uw) {
                const Fw = [];
                for (let Dw = 0; Dw < ww.length; Dw++) {
                  const uw = ww[Dw];
                  if (!uw || !Uw.has(uw.name)) continue;
                  const jw = Pw[Dw],
                    pw = (null === jw || void 0 === jw ? void 0 : jw.name) === uw.name ? jw.amount : 0;
                  pw < uw.amount && Fw.push({
                    idx: Dw,
                    itemName: uw.name,
                    amount: uw.amount - pw
                  })
                }
                return Fw
              }(uw, lL(hw.gameBridge.latest("inventory").player), Fw).slice(0, 12),
              Kw = Uw ? 0 : Math.min(50, 400 / jw.length),
              ew = Uw ? 220 : 320;
            for (const ww of jw) {
              var Lw;
              const Uw = Qw.findIndex((Pw => {
                  let {
                    items: Uw
                  } = Pw;
                  return Uw.includes(ww.itemName)
                })),
                Fw = null === (Lw = kw.current) || void 0 === Lw ? void 0 : Lw.querySelector(`[data-craft-ingredient="${Uw}"]`),
                Dw = (0, Nw.d)(ww.idx);
              Fw && Dw && Pw.push({
                kind: "ingredient",
                itemName: ww.itemName,
                amount: ww.amount,
                gK: ww.idx,
                from: Dw,
                to: (0, Nw.d)(Fw),
                delayMs: Math.round(Pw.length * Kw),
                durationMs: ew
              })
            }
            let Ew;
            if (null !== pw && ow > 0 && xw.current) {
              const ww = Pw.length > 0 ? Pw[Pw.length - 1].delayMs + .6 * ew : 0;
              Ew = {
                itemName: tw,
                amount: ow,
                gK: pw,
                from: (0, Nw.d)(xw.current),
                delayMs: Math.round(ww)
              }
            }
            Ww(Ew, ww && !Dw ? pw : null, Pw), Xo.soundManager.play("wood1", .5).rate(1.75)
          }
        },
        Cw = (0, Dw.useRef)(null);
      (0, Dw.useEffect)((() => () => {
        clearInterval(Cw.current)
      }), []);
      const yw = (ww, Pw) => {
          vw(ww, !1, !1), clearInterval(Cw.current), Pw && (Cw.current = setTimeout((() => {
            Cw.current = setInterval((() => {
              vw(ww, !1, !0)
            }), Pw.intervalMs)
          }), Pw.initialDelayMs))
        },
        Rw = () => {
          clearInterval(Cw.current)
        },
        Ow = !Zw || mw || Boolean(Hw),
        Tw = (0, Dw.useRef)(null),
        Jw = null !== (Uw = null === (Fw = (0, eU.c)()) || void 0 === Fw ? void 0 : Fw.hideButtonHints) && void 0 !== Uw && Uw,
        Vw = null !== (uw = null === (pw = (0, rP.h)()) || void 0 === pw ? void 0 : pw.getBoundButton("inventorySecondary")) && void 0 !== uw ? uw : null,
        rw = () => !Ow && (vw(!1, !0, !1), !0);
      (0, nL.f)(sw, {
        press: ww => "secondary" === ww ? rw() : !Ow && (yw(!1, fL()), !0),
        release: Rw,
        back: aw,
        hints: {
          primary: "inventoryCraft",
          secondary: "inventoryCraftAll",
          back: "inventoryBackToRecipes"
        }
      }), (0, nL.f)(Tw, {
        press: rw,
        back: aw,
        hints: {
          primary: "inventoryCraftAll",
          back: "inventoryBackToRecipes"
        }
      });
      const [Iw, Xw] = (0, Dw.useState)(0), [bw, wP] = (0, Dw.useState)(null);
      (0, Dw.useEffect)((() => {
        if (!0 === ow) {
          Xw(0);
          const ww = setInterval((() => {
            Xw((ww => ww + 1))
          }), 1e3);
          return () => {
            clearInterval(ww)
          }
        }
        return () => {}
      }), [ow]);
      const PP = null === gw || void 0 === gw ? void 0 : gw.ingredientsCraftedFrom,
        UP = (0, Dw.useRef)(nw);
      (0, Dw.useEffect)((() => {
        UP.current = nw
      }), [nw]);
      const FP = !(null === Hw || void 0 === Hw || !Hw.hideIngredients);
      (0, Dw.useEffect)((() => {
        var ww, Pw;
        if (!bw) return;
        if (FP) return wP(null), void(null === (Pw = UP.current) || void 0 === Pw || Pw.call(UP, !1));
        const Uw = bw[Iw % bw.length];
        null === (ww = UP.current) || void 0 === ww || ww.call(UP, !0, BL(Uw, qw, null === PP || void 0 === PP ? void 0 : PP[Uw]))
      }), [bw, Iw, qw, PP, FP]);
      const DP = !!Hw,
        uP = (0, Dw.useRef)(!1);
      (0, Dw.useEffect)((() => {
        var ww;
        DP && (clearInterval(Cw.current), FP && uP.current && (uP.current = !1, null === (ww = UP.current) || void 0 === ww || ww.call(UP, !1)))
      }), [DP, FP]);
      const jP = (0, Nw.p)(qw, tw);
      return (0, Kw.jsxs)("div", {
        ref: kw,
        className: "CraftableInfo SmallTextBold",
        children: [(0, Kw.jsx)("div", {
          className: "CraftableHeader",
          children: (0, Kw.jsx)(Lw.d, {
            text: jP
          })
        }), !FP && (0, Kw.jsx)("div", {
          className: jw()("CraftableIngredients", {
            Compact: Qw.length >= 5
          }),
          style: {
            maxWidth: iw
          },
          children: Bw.map(((ww, Pw) => {
            const Uw = ww.shownItems[Iw % ww.shownItems.length];
            return (0, Kw.jsx)(SL, {
              idx: Pw,
              status: ww,
              shownItem: Uw,
              dim: zw,
              onHoverStart: () => {
                wP(ww.shownItems)
              },
              onHoverEnd: () => {
                wP(null), null === nw || void 0 === nw || nw(!1)
              },
              onPadBack: aw
            }, Pw)
          }))
        }), Hw && (0, Kw.jsx)("div", {
          className: "CantCraftInfo CraftableLockReason",
          children: (0, Kw.jsx)(Lw.d, {
            text: Hw.reason
          })
        }), !Hw && (!Zw || mw) && (0, Kw.jsxs)("div", {
          className: "CantCraftInfo",
          children: [!Zw && "Missing ingredients", (0, Kw.jsx)("br", {}), mw && "Inventory is full"]
        }), !FP && (0, Kw.jsxs)(Kw.Fragment, {
          children: [(0, Kw.jsxs)(ML, {
            ref: sw,
            className: "DoCraftButton",
            onPointerDown: ww => {
              yw((0, Nw.v)(ww), (0, sL.s)(ww.nativeEvent) ? fL() : mL)
            },
            onPointerUp: Rw,
            onPointerLeave: Rw,
            disabled: Ow,
            children: [Aw && Vw && !Ow && !Jw && (0, Kw.jsx)(tU.c, {
              className: "CraftShortcutGlyph",
              glyph: Vw
            }), (0, Kw.jsx)("div", {
              ref: xw,
              className: "DoCraftItem",
              onPointerEnter: () => {
                uP.current = !0, null === nw || void 0 === nw || nw(!0, BL(tw, qw))
              },
              onPointerLeave: () => {
                uP.current = !1, null === nw || void 0 === nw || nw(!1)
              },
              children: (0, Kw.jsx)(Sw.e, {
                itemName: tw,
                amount: Ew
              })
            })]
          }), (0, Kw.jsxs)(ML, {
            ref: Tw,
            className: "DoCraftAllButton",
            onPointerDown: ww => {
              vw((0, Nw.v)(ww), !0, !1)
            },
            disabled: Ow,
            children: [(0, Kw.jsx)("span", {
              className: "CraftAllLabel",
              children: Mw("general:craftAll")
            }), fw > 0 && (0, Kw.jsxs)("span", {
              className: "CraftAllCount",
              children: ["x", dL(fw)]
            })]
          })]
        })]
      })
    }

    function kL(ww) {
      let {
        selectedIdx: Pw,
        hidden: Uw
      } = ww;
      const Fw = (0, bw.u)(),
        uw = (0, Dw.useRef)(null);
      return (0, Dw.useLayoutEffect)((() => {
        const ww = uw.current,
          Fw = null === ww || void 0 === ww ? void 0 : ww.parentElement;
        if (!Fw || !ww) return;
        const Dw = Fw.querySelector(".CraftableItems"),
          jw = () => {
            var uw, jw;
            if (Uw) return void(ww.style.opacity = "0");
            const pw = null === Dw || void 0 === Dw ? void 0 : Dw.children[Pw],
              ow = null === (uw = null !== (jw = null === pw || void 0 === pw ? void 0 : pw.querySelector(".InvenItem")) && void 0 !== jw ? jw : pw) || void 0 === uw ? void 0 : uw.getBoundingClientRect();
            if (!ow || 0 === ow.width) return void(ww.style.opacity = "0");
            const Lw = Fw.getBoundingClientRect();
            ww.style.opacity = "1", ww.style.width = `${ow.width}px`, ww.style.height = `${ow.height}px`, ww.style.transform = `translate(${ow.left-Lw.left+Fw.scrollLeft}px, ${ow.top-Lw.top+Fw.scrollTop}px)`
          };
        jw();
        const pw = new MutationObserver(jw),
          ow = new ResizeObserver(jw);
        return ow.observe(Fw), Dw && (pw.observe(Dw, {
          childList: !0,
          subtree: !0
        }), ow.observe(Dw)), () => {
          pw.disconnect(), ow.disconnect()
        }
      }), [Pw, Uw]), (0, Kw.jsx)("div", {
        ref: uw,
        className: jw()("SelectionReticle", {
          Secondary: Fw
        })
      })
    }

    function xL(ww, Pw, Uw) {
      return ww ? (0, EL.e)(ZL.h, ww) ? GL(ww, Pw, Uw) : ww : Uw("classicGame:handCrafting")
    }

    function GL(ww, Pw, Uw) {
      var Fw;
      const Dw = null === (Fw = Pw[ww]) || void 0 === Fw ? void 0 : Fw.displayName;
      if ("string" === typeof Dw) return Uw(Dw);
      const uw = hw.gameBridge.latest("hiddenPlayerNames");
      return Array.isArray(Dw) ? Dw.map((ww => {
        if ("string" === typeof ww) return ww;
        if ("translationKey" in ww) return Uw(ww.translationKey, (0, lw.u)(ww.params, uw));
        if ("str" in ww) {
          if ("string" === typeof ww.str) return ww.str;
          if ("translationKey" in ww.str) return Uw(ww.str.translationKey, (0, lw.u)(ww.str.params, uw))
        }
        return ""
      })).join("") : Dw && "translationKey" in Dw ? Uw(Dw.translationKey, (0, lw.u)(Dw.params, uw)) : ww
    }

    function vL(ww, Pw) {
      return ww === Pw || null !== ww && null !== Pw && ww.name === Pw.name && ww.ij === Pw.ij
    }

    function CL(ww) {
      var Pw, Uw, Fw;
      let {
        show: uw,
        onCraft: jw,
        dispatchSelectedCraftable: pw,
        selectedCraftable: ow,
        craftingStation: Lw,
        setHovered: tw
      } = ww;
      const {
        t: ew
      } = (0, lw.F)(), [Qw, Ew] = (0, Dw.useState)(""), [Zw, gw] = (0, Dw.useState)(0);
      (0, Dw.useEffect)((() => {
        uw || (Ew(""), gw((ww => ww + 1)))
      }), [uw]);
      const [Ww, nw] = (0, Dw.useState)(Lw);
      Ww !== Lw && (nw(Lw), "" !== Qw && (Ew(""), gw((ww => ww + 1))));
      const sw = (0, Dw.useRef)(null),
        aw = (0, Dw.useRef)(null),
        Aw = (0, uP.m)(),
        dw = Aw.showing && "recipe" === Aw.kind,
        [Hw, qw] = (0, Dw.useState)(0),
        Mw = null !== Lw && void 0 !== Lw ? Lw : null,
        mw = (0, Dw.useRef)(null),
        fw = ww => {
          return !((Pw = mw.current) === (Uw = ww) || null !== Pw && null !== Uw && Pw.station === Uw.station && vL(Pw.recipe, Uw.recipe)) && (mw.current = ww, hw.gameBridge.send("focusCrafting", ww), !0);
          var Pw, Uw
        };
      fw(uw ? {
        station: Mw,
        recipe: (null === (Pw = mw.current) || void 0 === Pw ? void 0 : Pw.station) === Mw ? mw.current.recipe : null
      } : null);
      let Bw = hw.gameBridge.latest("crafting");
      const zw = (0, Iw.i)("itemInfo"),
        Yw = "" !== Qw.trim(),
        Sw = (0, HL.D)(),
        iw = (0, HL.B)(),
        kw = (0, HL.H)(),
        xw = function(ww, Pw) {
          const [Uw, Fw] = (0, Dw.useState)(!1);
          (0, Dw.useEffect)((() => {
            if (!ww) return void Fw(!1);
            const Pw = setTimeout((() => {
              Fw(!0)
            }), 0);
            return () => {
              clearTimeout(Pw)
            }
          }), [ww]);
          const uw = ww && Uw,
            jw = (0, Dw.useRef)({
              station: Pw,
              at: new Map
            });
          return (jw.current.station !== Pw || !uw && jw.current.at.size > 0) && (jw.current = {
            station: Pw,
            at: new Map
          }), uw ? jw.current.at : null
        }(uw, Lw);
      let Gw = Bw.recipes.filter((ww => {
        let {
          listed: Pw
        } = ww;
        return Pw
      }));
      if (Yw) {
        const ww = [];
        for (const Pw of Bw.recipes) {
          var vw;
          const Uw = null !== (vw = iw.get(Pw.name)) && void 0 !== vw && vw.hideIngredients ? [] : Pw.requires.flatMap((ww => {
              let {
                items: Pw
              } = ww;
              return Pw.flatMap((ww => [ww, GL(ww, zw, ew)]))
            })),
            Fw = AL(Qw, [Pw.name, GL(Pw.name, zw, ew)], Uw);
          null !== Fw && ww.push({
            item: Pw,
            rank: Fw
          })
        }
        ww.sort(((ww, Pw) => ww.rank - Pw.rank)), Gw = ww.map((ww => {
          let {
            item: Pw
          } = ww;
          return Pw
        }))
      } else {
        if (xw && xw.size > 0) {
          const ww = Bw.recipes.filter((ww => !ww.listed && xw.has(zL(ww))));
          Gw = Gw.concat(ww)
        }
        Gw = (0, HL.j)(Gw, Sw, iw, kw), xw && (Gw = (0, HL.i)(Gw, xw, zL))
      }
      const Cw = ww => Gw.find((Pw => zL(Pw) === ww)),
        yw = `${Lw}|${Qw}`,
        [Rw, Ow] = (0, Dw.useState)(null),
        Tw = (null === Rw || void 0 === Rw ? void 0 : Rw.context) === yw ? Rw.key : null,
        Jw = ow ? zL(ow) : null,
        Vw = null !== (Uw = null !== (Fw = Cw(Jw)) && void 0 !== Fw ? Fw : Cw(Tw)) && void 0 !== Uw ? Uw : Gw[0],
        rw = Vw ? zL(Vw) : null,
        Xw = Vw ? {
          name: Vw.name,
          ij: Vw.ij
        } : null;
      uw && fw({
        station: Mw,
        recipe: Xw
      }) && (Bw = hw.gameBridge.latest("crafting")), rw !== Jw && rw !== Tw && Ow(rw ? {
        context: yw,
        key: rw
      } : null), (0, Dw.useEffect)((() => () => {
        mw.current = null, hw.gameBridge.send("focusCrafting", null)
      }), []);
      const Nw = vL(Bw.detail, Xw) ? Bw.detail : null,
        bw = null !== Nw && !Nw.roomForOne,
        wP = Gw.findIndex((ww => zL(ww) === zL(Vw))),
        PP = () => aw.current ? (0, nL.c)(aw.current) : null,
        UP = (0, Dw.useRef)(null),
        FP = (0, Dw.useRef)(0);
      FP.current++;
      const DP = FP.current;
      (0, Dw.useEffect)((() => {
        const ww = UP.current;
        if (!ww || DP <= ww.afterRender) return;
        if (UP.current = null, ww.key !== rw) return;
        const Pw = PP();
        var Uw;
        null !== Pw && void 0 !== Pw && Pw.press("primary") && !ww.held && (null === (Uw = Pw.release) || void 0 === Uw || Uw.call(Pw))
      }));
      const jP = ww => {
          const Pw = {
            name: ww.name,
            ij: ww.ij
          };
          return {
            choose: () => {
              pw(Pw), (0, Vo.s)(aw.current)
            },
            craft: () => {
              var ww, Uw;
              return pw(Pw), zL(Pw) !== zL(Vw) ? (UP.current = {
                key: zL(Pw),
                held: !0,
                afterRender: FP.current
              }, !0) : null !== (ww = null === (Uw = PP()) || void 0 === Uw ? void 0 : Uw.press("primary")) && void 0 !== ww && ww
            },
            stopCraft: () => {
              var ww, Pw;
              UP.current ? UP.current.held = !1 : null === (ww = PP()) || void 0 === ww || null === (Pw = ww.release) || void 0 === Pw || Pw.call(ww)
            },
            refuse: () => {
              zL(Pw) !== zL(Vw) && pw(Pw), qw((ww => ww + 1))
            }
          }
        },
        pP = () => {
          var ww, Pw, Uw;
          (0, Vo.s)(null !== (ww = null === (Pw = sw.current) || void 0 === Pw || null === (Uw = Pw.querySelector(".CraftableItems")) || void 0 === Uw ? void 0 : Uw.children[wP]) && void 0 !== ww ? ww : null)
        },
        oP = Gw.map(zL).join("|"),
        LP = (0, Dw.useRef)(oP);
      return (0, Dw.useEffect)((() => {
        LP.current !== oP && (LP.current = oP, dw && wP >= 0 && (0, uP.j)() && pP())
      })), (0, Kw.jsxs)("div", {
        className: "Craftables",
        children: [(0, Kw.jsx)("div", {
          className: "InvenLeftSideHeader SmallTextBold",
          children: xL(Lw, zw, ew)
        }), (0, Kw.jsxs)("div", {
          className: "CraftablesBody",
          children: [(0, Kw.jsx)(WL.e, {
            className: "CraftingSearch",
            placeholderText: ew("general:searchRecipes"),
            defaultValue: Qw,
            maxLength: 100,
            onValueChange: ww => {
              Ew(ww)
            },
            blurOnEnter: !0
          }, Zw), 0 === Gw.length && Yw && (0, Kw.jsx)("div", {
            className: "CraftingNoMatches SmallTextBold",
            children: ew("general:noRecipesMatchSearch")
          }), Gw.length > 0 && (0, Kw.jsxs)(Kw.Fragment, {
            children: [(0, Kw.jsxs)("div", {
              ref: sw,
              className: "CraftablesLeftSide",
              children: [(0, Kw.jsx)(gL.e, {
                lazyLoadedClassName: "CraftableItems",
                observerUpdateDeps: [JSON.stringify(Gw.map((ww => {
                  let {
                    name: Pw,
                    ij: Uw,
                    haveIngredients: Fw
                  } = ww;
                  return {
                    name: Pw,
                    ij: Uw,
                    haveIngredients: Fw
                  }
                })))],
                observing: uw,
                children: Gw.map((ww => {
                  const {
                    name: Pw,
                    ij: Uw,
                    haveIngredients: Fw
                  } = ww, Dw = zL(ww);
                  return (0, Kw.jsx)(YL, {
                    recipeId: Dw,
                    itemName: Pw,
                    onClick: () => {
                      pw({
                        name: Pw,
                        ij: Uw
                      })
                    },
                    isSelected: zL(Vw) === Dw,
                    haveIngredients: Fw,
                    craftable: Fw && !iw.has(Pw) && !(zL(Vw) === Dw && bw),
                    setHovered: tw,
                    padActions: jP(ww),
                    marked: Sw.has(Pw),
                    lock: iw.get(Pw),
                    itemInfo: zw
                  }, Dw)
                }))
              }), (0, Kw.jsx)(kL, {
                selectedIdx: wP,
                hidden: dw && Aw.steppingSlots
              })]
            }), (0, Kw.jsx)(iL, {
              show: uw,
              recipeItem: Vw,
              detail: Nw,
              onCraft: jw,
              setHovered: tw,
              craftButtonRef: aw,
              onPadBack: pP,
              showPadShortcut: dw,
              refusedCount: Hw,
              lock: iw.get(Vw.name),
              itemInfo: zw
            })]
          })]
        })]
      })
    }
    var yL = Uw(2921),
      RL = Uw(12018);
    class OL {
      constructor(ww, Pw, Uw) {
        this.commit = ww, this.delayMs = Pw, this.defers = Uw, this.pending = null, this.timer = void 0, this.held = !1, this.flush = () => {
          clearTimeout(this.timer);
          const ww = this.pending;
          null !== ww && (this.pending = null, this.commit(ww))
        }
      }
      type(ww) {
        this.pending = ww, clearTimeout(this.timer), this.held || this.defers() ? this.held || (this.timer = setTimeout(this.flush, this.delayMs)) : this.flush()
      }
      getTyped(ww) {
        var Pw;
        return null !== (Pw = this.pending) && void 0 !== Pw ? Pw : ww
      }
      isHeld() {
        return this.held
      }
      setHeld(ww) {
        this.held = ww, ww || this.flush()
      }
    }

    function cL(ww, Pw) {
      for (let Uw = ww.indexOf(Pw); - 1 !== Uw; Uw = ww.indexOf(Pw, Uw + 1))
        if (0 === Uw || !/[\p{L}\p{N}]/u.test(ww[Uw - 1])) return !0;
      return !1
    }

    function TL(ww) {
      return null === ww ? "creativeInventory:all" : `creativeInventory:${ww}`
    }

    function JL(ww) {
      let {
        category: Pw
      } = ww;
      return null === Pw ? (0, Kw.jsx)(xw.b, {
        name: "layer-group"
      }) : (0, Kw.jsx)(Sw.e, {
        itemName: vu.creativeItemCategoryIcons[Pw],
        amount: 0
      })
    }

    function VL(ww) {
      let {
        labelKey: Pw,
        isSelected: Uw,
        onSelect: Fw,
        setHovered: Dw,
        children: uw
      } = ww;
      return (0, Kw.jsx)("div", {
        className: jw()("CreativeCategoryTab", {
          Selected: Uw
        }),
        onClick: Fw,
        onPointerEnter: ww => {
          (0, Nw.o)(ww) || Dw(!0, {
            name: {
              translationKey: Pw
            },
            desc: ""
          })
        },
        onPointerLeave: () => {
          Dw(!1)
        },
        children: uw
      })
    }

    function rL(ww) {
      let {
        categories: Pw,
        selectedCategory: Uw,
        onSelect: Fw
      } = ww;
      const {
        t: uw
      } = (0, lw.F)(), [pw, ow] = (0, Dw.useState)(!1), Lw = (0, Dw.useRef)(null), tw = (0, Dw.useCallback)((() => {
        ow(!1)
      }), []);
      return (0, yL.e)(Lw, tw), (0, Kw.jsxs)("div", {
        className: "CreativeCategoryDropdown",
        ref: Lw,
        children: [(0, Kw.jsxs)("div", {
          className: "CreativeCategoryDropdownButton",
          onClick: () => {
            ow(!pw)
          },
          children: [(0, Kw.jsx)("div", {
            className: "CreativeCategoryIcon",
            children: (0, Kw.jsx)(JL, {
              category: Uw
            })
          }), (0, Kw.jsx)("span", {
            children: uw(TL(Uw))
          }), (0, Kw.jsx)(xw.b, {
            name: pw ? "caret-up" : "caret-down"
          })]
        }), pw && (0, Kw.jsx)("div", {
          className: "CreativeCategoryDropdownMenu",
          children: Pw.map((ww => (0, Kw.jsxs)("div", {
            className: jw()("CreativeCategoryDropdownOption", {
              Selected: Uw === ww
            }),
            onClick: () => {
              Fw(ww), ow(!1)
            },
            children: [(0, Kw.jsx)("div", {
              className: "CreativeCategoryIcon",
              children: (0, Kw.jsx)(JL, {
                category: ww
              })
            }), (0, Kw.jsx)("span", {
              children: uw(TL(ww))
            })]
          }, null !== ww && void 0 !== ww ? ww : "all")))
        })]
      })
    }
    const IL = (0, Dw.memo)((function(ww) {
      let {
        creativeScrollDiv: Pw,
        playerInvenNumSlots: Uw,
        getSetHoveringForIdx: Fw,
        getPointerDownForIdx: uw,
        getPointerUpForIdx: pw,
        creativeSearchVal: Lw,
        setCreativeSearchVal: tw,
        creativeCategory: ew,
        setCreativeCategory: Qw,
        show: Ew
      } = ww;
      const {
        t: Zw
      } = (0, lw.F)(), gw = (0, Iw.i)("creativeVisibility"), {
        userContext: nw
      } = (0, Ww.b)(), Aw = (0, aw.n)("canUseDevCreativeItems"), dw = nw.playerHasRank("developer") || !!Aw, Hw = (0, Dw.useMemo)((() => NL("", gw, dw)), [gw, dw]);
      (0, Dw.useEffect)((() => {
        const ww = (0, vu.creativeItemIds)();
        hw.gameBridge.send("prewarmCreativeIcons", Hw.filter((Pw => !(0, vu.showOnlyInCreativeCategory)(ww[Pw]))).slice(0, 63).map((Pw => String(ww[Pw]))))
      }), [Hw]);
      const qw = (0, Dw.useMemo)((() => {
          const ww = (0, vu.creativeItemIds)(),
            Pw = new Set(Hw.map((Pw => (0, vu.creativeCategoryOf)(ww[Pw]))));
          return vu.creativeItemCategories.filter((ww => Pw.has(ww)))
        }), [Hw]),
        Mw = null !== ew && qw.includes(ew) ? ew : null,
        mw = (0, Dw.useMemo)((() => "" === Lw ? Hw : NL(Lw, gw, dw)), [Hw, Lw, gw, dw]),
        fw = (0, Dw.useMemo)((() => {
          const ww = (0, vu.creativeItemIds)();
          return null !== Mw ? mw.filter((Pw => (0, vu.creativeCategoryOf)(ww[Pw]) === Mw)) : "" === Lw ? mw.filter((Pw => !(0, vu.showOnlyInCreativeCategory)(ww[Pw]))) : mw
        }), [mw, Mw, Lw]),
        Bw = Fw();

      function zw(ww) {
        Qw(ww), Pw.current.scrollTop = 0
      }
      const Yw = [null, ...qw],
        {
          isTouchScreen: Sw
        } = (0, sw.p)(["isTouchScreen"]),
        iw = !Sw,
        kw = (0, Dw.useRef)(null),
        [Gw, vw] = (0, Dw.useState)(0);
      (0, Dw.useEffect)((() => {
        const ww = kw.current;
        if (!ww) return;
        const Pw = new ResizeObserver((ww => {
          vw(ww[0].contentRect.height)
        }));
        return Pw.observe(ww), () => {
          Pw.disconnect()
        }
      }), [iw]);
      const Cw = (0, Dw.useRef)(null),
        yw = (0, Dw.useCallback)((function ww() {
          "up" === Cw.current ? Pw.current.scrollTop -= 10 : "down" === Cw.current && (Pw.current.scrollTop += 10), Cw.current && requestAnimationFrame(ww)
        }), [Pw]),
        Rw = (0, Dw.useCallback)((function(ww) {
          Cw.current || (Cw.current = ww, yw())
        }), [yw]);

      function Ow() {
        Cw.current = null
      }
      const Tw = (0, Dw.useRef)({
        creativeSearchVal: Lw,
        setCreativeSearchVal: tw
      });
      Tw.current = {
        creativeSearchVal: Lw,
        setCreativeSearchVal: tw
      };
      const [Jw] = (0, Dw.useState)((() => new OL((ww => {
        Tw.current.setCreativeSearchVal(ww)
      }), 250, bw.j))), Vw = ww => {
        var Uw;
        null === (Uw = Pw.current) || void 0 === Uw || Uw.classList.toggle("CreativeItemSlotsStale", ww)
      };
      (0, ow.i)(RL.b, (ww => {
        Jw.setHeld(ww), ww || Vw(!1)
      })), (0, Dw.useEffect)((() => Jw.flush), [Jw]);
      const rw = (0, Kw.jsx)(WL.e, {
          className: "CreativeItemSlotsSearch",
          placeholderText: "Search",
          defaultValue: Lw,
          maxLength: 1e4,
          onValueChange: (ww, Pw) => {
            "" === Jw.getTyped(Tw.current.creativeSearchVal) && "" !== ww && Qw(null), Jw.type(ww), Vw(Jw.isHeld())
          },
          onEnter: Jw.flush,
          blurOnEnter: !0
        }),
        Xw = (0, Kw.jsxs)("div", {
          className: "CreateItemSlotsScrollable",
          children: [Sw && (0, Kw.jsxs)("div", {
            className: "CreativeScrollButtons",
            children: [(0, Kw.jsx)("div", {
              className: "CreativeScrollButton Up",
              onPointerDown: () => {
                Rw("up")
              },
              onPointerLeave: Ow,
              onPointerUp: Ow,
              children: (0, Kw.jsx)(xw.b, {
                name: "arrow-up"
              })
            }), (0, Kw.jsx)("div", {
              className: "CreativeScrollButton Down",
              onPointerDown: () => {
                Rw("down")
              },
              onPointerLeave: Ow,
              onPointerUp: Ow,
              children: (0, Kw.jsx)(xw.b, {
                name: "arrow-up"
              })
            })]
          }), (0, Kw.jsxs)("div", {
            className: "CreativeItemSlots",
            ref: Pw,
            children: [0 === fw.length && "" !== Lw && (0, Kw.jsx)("div", {
              className: "CreativeItemSlotsEmpty",
              children: Zw("general:noResults")
            }), (0, Kw.jsx)(gL.e, {
              lazyLoadedClassName: "CreativeItemSlotsInner",
              observerUpdateDeps: [Lw, Mw],
              observerRoot: "CreativeItemSlots",
              observing: Ew,
              children: fw.map((ww => {
                const Pw = Uw + ww;
                return (0, Kw.jsx)(FP, {
                  idx: Pw,
                  draggedInfo: null,
                  specialItemInfo: null,
                  setHovered: Fw(Pw),
                  pointerDown: uw(Pw),
                  pointerUp: pw(Pw)
                }, Pw)
              }))
            })]
          })]
        });
      return (0, Kw.jsxs)("div", {
        className: jw()("CreativeItemSlotsWrapper", iw ? "WithRail" : "WithDropdown"),
        children: [iw && (0, Kw.jsx)("div", {
          className: "CreativeCategoryRail",
          ref: kw,
          style: {
            "--rail-height": Gw > 0 ? `${Gw}px` : void 0,
            "--tab-rows": Math.ceil(Yw.length / 2)
          },
          children: Yw.map((ww => (0, Kw.jsx)(VL, {
            labelKey: TL(ww),
            isSelected: Mw === ww,
            onSelect: () => {
              zw(ww)
            },
            setHovered: Bw,
            children: (0, Kw.jsx)(JL, {
              category: ww
            })
          }, null !== ww && void 0 !== ww ? ww : "all")))
        }), (0, Kw.jsxs)("div", {
          className: "CreativeItemSlotsMain",
          children: [(0, Kw.jsxs)("div", {
            className: "CreativeItemSlotsSearchRow",
            children: [rw, !iw && (0, Kw.jsx)(rL, {
              categories: Yw,
              selectedCategory: Mw,
              onSelect: zw
            })]
          }), Xw]
        })]
      })
    }));

    function XL(ww) {
      var Pw;
      return null !== (Pw = (0, Gu.f)(ww)) && void 0 !== Pw ? Pw : ""
    }

    function NL(ww, Pw, Uw) {
      let {
        publicLobby: Fw,
        shownInGame: Dw
      } = Pw;
      const uw = ww.toLowerCase(),
        jw = (0, vu.creativeItemIds)(),
        pw = ww => {
          var Pw;
          const uw = jw[ww];
          return !(0, vu.itemIsDisabled)(uw, Fw, null === (Pw = Dw[XL(uw)]) || void 0 === Pw || Pw, Uw)
        };
      if ("" === uw) return jw.map(((ww, Pw) => Pw)).filter((ww => !(0, vu.showOnlyInCreativeSearch)(jw[ww]))).filter(pw);
      const ow = function(ww, Pw) {
        const Uw = [],
          Fw = [],
          Dw = [];
        for (const [uw, jw] of ww.entries()) jw === Pw ? Uw.push(uw) : cL(jw, Pw) ? Fw.push(uw) : jw.includes(Pw) && Dw.push(uw);
        return [...Uw, ...Fw, ...Dw]
      }(jw.map((ww => XL(ww).toLowerCase())), uw);
      for (const [Lw, Kw] of(0, vu.creativeAltNames)())
        for (const ww of Kw)
          if (ww.toLowerCase().includes(uw)) {
            const ww = jw.indexOf(Lw);
            ow.includes(ww) || ow.push(ww)
          } return ow.filter(pw)
    }
    var bL = Uw(38694);

    function wK(ww) {
      return ww > hP.i
    }

    function PK(ww) {
      const Pw = ww / 2,
        Uw = [];
      for (let Fw = 0; Fw < Pw / 6; Fw++)
        for (let ww = 0; ww < 12; ww++) {
          const Dw = ww < 6 ? 0 : Pw;
          Uw.push(Dw + 6 * Fw + ww % 6)
        }
      return Uw
    }

    function UK(ww) {
      let {
        numSlots: Pw,
        renderSlot: Uw
      } = ww;
      const {
        t: Fw
      } = (0, lw.F)(), uw = (0, Dw.useRef)(null);
      var jw;
      return jw = uw, (0, Dw.useLayoutEffect)((() => {
        var ww;
        const Pw = null === (ww = jw.current) || void 0 === ww ? void 0 : ww.closest(".InvenBody");
        if (!Pw) return;
        const Uw = () => {
          Pw.style.zoom = "";
          const ww = parseFloat(getComputedStyle(document.documentElement).fontSize),
            Uw = window.innerWidth - 2 * ww,
            Fw = Pw.getBoundingClientRect().width;
          Fw > Uw && (Pw.style.zoom = "" + Uw / Fw)
        };
        return Uw(), window.addEventListener("resize", Uw), () => {
          window.removeEventListener("resize", Uw), Pw.style.zoom = ""
        }
      }), [jw]), (0, Kw.jsxs)("div", {
        ref: uw,
        className: "ChestItemSlots DoubleChestSlots",
        children: [(0, Kw.jsx)("div", {
          className: "InvenLeftSideHeader SmallTextBold",
          children: Fw("doubleChest:title")
        }), (0, Kw.jsx)("div", {
          className: "GridItemSlots",
          children: PK(Pw).map((ww => Uw(ww)))
        })]
      })
    }

    function FK(ww) {
      let {
        Ew: Pw,
        initialPasskey: Uw
      } = ww;
      const {
        t: Fw
      } = (0, lw.F)(), [uw, jw] = (0, Dw.useState)(Uw), [pw, ow] = (0, Dw.useState)(Uw);
      (0, Dw.useEffect)((() => {
        jw(Uw), ow(Uw)
      }), [...Pw]);
      return (0, Kw.jsxs)("div", {
        className: "IronChestPasskeyEditorWrapper",
        children: [(0, Kw.jsx)("div", {
          className: "SmallTextBold",
          children: Fw("ironChest:currentPasskey", {
            currentPasskey: uw.join("")
          })
        }), (0, Kw.jsx)(jL, {
          className: "IronChestPasskeyEditor",
          pK: pw,
          onPasskeyUpdated: ow,
          confirmText: "ironChest:changePasskey",
          onConfirm: () => {
            hw.gameBridge.send("changeIronChestPasskey", {
              pos: [...Pw],
              pK: [...pw]
            }), jw([...pw])
          }
        })]
      })
    }

    function DK(ww, Pw) {
      return "Iron" === ww.type && ww.ironChest.ownerDbId === Pw
    }

    function uK(ww) {
      let {
        variation: Pw,
        canCraft: Uw,
        show: Fw,
        creativeMounted: Dw,
        specialItemRef: uw,
        draggedInfo: pw,
        getSetHovering: ow,
        getPointerDownForIdx: Lw,
        getPointerUpForIdx: tw,
        enchantingTablePosition: ew,
        enchantingTableBlockName: Qw,
        selectedCraftable: hw,
        dispatchSelectedCraftable: Ew,
        creativeScrollDiv: Zw,
        creativeSearchVal: gw,
        setCreativeSearchVal: nw,
        creativeCategory: sw,
        setCreativeCategory: aw,
        onCraft: Aw
      } = ww;
      const {
        userContext: dw
      } = (0, Ww.b)(), {
        t: Hw
      } = (0, lw.F)(), qw = (0, Iw.h)("inventory", (ww => ww.chest)), Mw = (0, Iw.h)("inventory", (ww => ww.player.length)), mw = (0, Iw.h)("inventory", (ww => ww.creative));
      if (0 === Mw) return null;
      let fw, Bw;
      const zw = ww => {
          const Pw = Mw + ww;
          return (0, Kw.jsx)(FP, {
            idx: Pw,
            draggedInfo: pw,
            specialItemInfo: uw.current,
            setHovered: ow(Pw),
            pointerDown: Lw(Pw),
            pointerUp: tw(Pw)
          }, Pw)
        },
        Yw = qw ? (0, bL.c)(qw.type) : null;
      if (Yw) fw = jw()("InvenLeftSideChestCustom", Yw.className), Bw = (0, Kw.jsx)("div", {
        className: "ChestItemSlotsWrapper",
        children: Yw.render({
          Ew: qw.pos,
          renderSlot: zw
        })
      });
      else if (qw) {
        const ww = qw.pos,
          Pw = "Iron" === qw.type || "Moonstone" === qw.type ? qw.type : "Standard";
        fw = `InvenLeftSideChest${Pw}`;
        const Uw = wK(qw.numSlots);
        Bw = (0, Kw.jsxs)("div", {
          className: "ChestItemSlotsWrapper",
          children: [DK(qw, dw.whamm) && (0, Kw.jsx)(FK, {
            Ew: ww,
            initialPasskey: qw.ironChest.pK
          }), Uw && (0, Kw.jsx)(UK, {
            numSlots: qw.numSlots,
            renderSlot: zw
          }), !Uw && (0, Kw.jsxs)("div", {
            className: "ChestItemSlots",
            children: [(0, Kw.jsx)("div", {
              className: "InvenLeftSideHeader SmallTextBold",
              children: Hw("Moonstone" === Pw ? "item:moonstoneChest" : "Iron" === Pw ? "item:ironChest" : "item:chest")
            }), (0, Kw.jsx)("div", {
              className: "GridItemSlots",
              children: new Array(qw.numSlots).fill(0).map(((ww, Pw) => zw(Pw)))
            })]
          })]
        })
      } else if (!mw || Pw && Uw)
        if (Uw && "Enchanting Table" === Pw) fw = `InvenLeftSide${(null!==Qw&&void 0!==Qw?Qw:"").replace(/ /gi,"")}`, Bw = (0, Kw.jsx)(eL, {
          specialItemInfo: uw.current,
          setHovered: ow,
          pointerDown: Lw(Xw),
          pointerUp: tw(Xw),
          enchantingTablePosition: ew,
          enchantingTableBlockName: Qw
        });
        else if (Uw && "Salvaging Table" === Pw) fw = "InvenLeftSideSalvagingTable", Bw = (0, Kw.jsx)(hL, {
        specialItemInfo: uw.current,
        setSpecialItemInfo: ww => {
          uw.current = ww
        },
        setHovered: ow,
        pointerDown: Lw(Xw),
        pointerUp: tw(Xw)
      });
      else {
        if (!Uw) return null;
        fw = `InvenLeftSide${(null!==Pw&&void 0!==Pw?Pw:"HandCrafting").replace(/ /gi,"")}`, Bw = (0, Kw.jsx)(CL, {
          show: Fw,
          onCraft: Aw,
          craftingStation: Pw,
          selectedCraftable: hw,
          dispatchSelectedCraftable: Ew,
          setHovered: ow()
        })
      } else fw = "InvenLeftSideCreative", Bw = Dw ? (0, Kw.jsx)(IL, {
        creativeScrollDiv: Zw,
        playerInvenNumSlots: Mw,
        getSetHoveringForIdx: ow,
        getPointerDownForIdx: Lw,
        getPointerUpForIdx: tw,
        creativeSearchVal: gw,
        setCreativeSearchVal: nw,
        creativeCategory: sw,
        setCreativeCategory: aw,
        show: Fw
      }) : null;
      const Sw = !!qw || Uw && !!Pw;
      return (0, Kw.jsx)(AD.d, {
        level: 3,
        size: "large",
        className: `InvenLeftSide ${fw}`,
        "data-pad-inventory-start": Sw ? "" : void 0,
        children: Bw
      })
    }
    var jK = Uw(785),
      pK = Uw(23463),
      oK = Uw(23472),
      LK = Uw(23475);
    const KK = {
      Helmet: {
        sprite: "empty_armor_slot_helmet",
        image: Uw(23480)
      },
      Chestplate: {
        sprite: "empty_armor_slot_chestplate",
        image: oK
      },
      Gauntlets: {
        sprite: "empty_armor_slot_gauntlets",
        image: LK
      },
      Leggings: {
        sprite: "empty_armor_slot_leggings",
        image: Uw(23487)
      },
      Boots: {
        sprite: "empty_armor_slot_boots",
        image: pK
      }
    };

    function tK(ww) {
      const {
        sprite: Pw,
        image: Uw
      } = KK[ww];
      return So(Pw, Bo.g.ITEM, Uw)
    }

    function eK(ww) {
      let {
        draggedInfo: Pw,
        specialItemInfo: Uw,
        craftFlyAnims: Fw,
        getSetHovering: Dw,
        getPointerDownForIdx: uw,
        getPointerUpForIdx: jw,
        variation: pw,
        canCraft: ow,
        isNewSlot: Lw
      } = ww;
      const tw = (0, Iw.h)("inventory", (ww => ww.player.length));
      return 0 === tw ? null : (0, Kw.jsxs)(AD.d, {
        level: 3,
        size: "large",
        className: "InvenBodyRight",
        children: [(0, Kw.jsx)("div", {
          className: "ArmourItemSlots",
          children: new Array(jK.b.length).fill(0).map(((ww, ew) => {
            const Qw = tw - jK.b.length + ew;
            return (0, Kw.jsx)(FP, {
              idx: Qw,
              draggedInfo: Pw,
              specialItemInfo: Uw,
              craftFlyHoldbackInfo: KP(Fw, Qw),
              setHovered: Dw(Qw),
              pointerDown: uw(Qw),
              pointerUp: jw(Qw),
              defaultIconB64: tK(jK.b[ew]),
              variation: ow ? pw : void 0,
              showNewDot: Lw(Qw)
            }, Qw)
          }))
        }), (0, Kw.jsx)("div", {
          className: "GridItemSlots",
          children: new Array(tw - 10 - jK.b.length).fill(0).map(((ww, ew) => {
            const Qw = tw - jK.b.length - ew - 1;
            return (0, Kw.jsx)(FP, {
              idx: Qw,
              draggedInfo: Pw,
              specialItemInfo: Uw,
              craftFlyHoldbackInfo: KP(Fw, Qw),
              setHovered: Dw(Qw),
              pointerDown: uw(Qw),
              pointerUp: jw(Qw),
              variation: ow ? pw : void 0,
              showNewDot: Lw(Qw)
            }, Qw)
          }))
        })]
      })
    }
    var QK = Uw(3381),
      hK = Uw(3366),
      EK = Uw(5843);
    const ZK = ["Unable to create vertex buffer"];
    let gK = {};
    (0, hK.onGameReset)((() => {
      gK = {}
    }));
    var WK = Uw(42122);

    function nK(ww) {
      const {
        e: Pw,
        idx: Uw
      } = ww, Fw = (0, Nw.i)(ww.readInventory(), Uw), Dw = (0, Nw.m)(Pw); - 1 === Uw ? function(ww, Pw) {
        const {
          draggedInfoRef: Uw,
          removeItem: Fw,
          removeDraggedInfoRef: Dw,
          close: uw
        } = ww;
        if (Uw.current) {
          const ww = Pw && Uw.current.amount || 1;
          Fw(Uw.current.idx, ww, !0) && (Uw.current.amount -= ww, Uw.current.amount <= 0 && Dw())
        } else Pw && uw()
      }(ww, Dw) : Uw === Xw ? function(ww, Pw) {
        const {
          e: Uw,
          draggedInfoRef: Fw,
          specialItemRef: Dw,
          moveAmtIntoSlot: uw,
          removeDraggedInfoRef: jw
        } = ww;
        if ((0, Nw.v)(Uw) && Dw.current) Dw.current = null;
        else if (Fw.current && Dw.current && (Fw.current.idx === Dw.current.idx || (0, WK.d)(Fw.current, Dw.current)) && Fw.current.amount > 0 && Dw.current.amount > 0 && Dw.current.amount < DL.h.maxItemStackSize)
          if (Fw.current.idx === Dw.current.idx) {
            if (Pw) {
              const ww = Math.min(Fw.current.amount, DL.h.maxItemStackSize - Dw.current.amount);
              Dw.current.amount += ww, Fw.current.amount -= ww
            } else Fw.current.amount--, Dw.current.amount++;
            Fw.current.amount <= 0 && jw()
          } else if (Pw) {
          const ww = Math.min(Fw.current.amount, DL.h.maxItemStackSize - Dw.current.amount);
          uw(Dw.current.idx, ww) && (Dw.current.amount += ww)
        } else {
          uw(Dw.current.idx, 1) && Dw.current.amount++
        } else if (Fw.current && !Dw.current && !Pw && Fw.current.amount > 0) Fw.current.amount--, Dw.current = {
          idx: Fw.current.idx,
          name: Fw.current.name,
          attributes: Fw.current.attributes,
          amount: 1
        }, Fw.current.amount <= 0 && jw();
        else {
          const ww = Fw.current;
          Fw.current = Dw.current, Dw.current = ww
        }
      }(ww, Dw) : (0, Nw.v)(Pw) ? function(ww, Pw) {
        var Uw, Fw;
        const {
          idx: Dw,
          draggedInfoRef: uw,
          specialItemRef: jw,
          canCraft: pw,
          variation: ow,
          swapSlots: Lw,
          moveIntoSlots: Kw
        } = ww;
        if (!Pw) return;
        let tw = Pw.amount;
        Dw === (null === (Uw = uw.current) || void 0 === Uw ? void 0 : Uw.idx) && (tw = uw.current.amount <= 0 ? 0 : Pw.amount - uw.current.amount);
        Dw === (null === (Fw = jw.current) || void 0 === Fw ? void 0 : Fw.idx) && (tw = jw.current.amount <= 0 ? 0 : Pw.amount - jw.current.amount);
        if (0 === tw) return;
        const ew = ww.readInventory(),
          Qw = ew.player.length,
          hw = ew.chest,
          Ew = Qw - jK.b.length,
          Zw = () => {
            if (!(0, bw.j)()) return void Kw(10, Ew, Dw, tw);
            const ww = ww => {
              const Uw = (0, Nw.i)(ew, ww);
              return Uw ? {
                amount: Uw.amount,
                stacksWithMoved: (0, WK.d)(Uw, Pw)
              } : null
            };
            for (const Pw of ((ww, Pw, Uw, Fw, Dw) => {
                const uw = [];
                let jw = Fw;
                if (null !== Fw) {
                  let pw = 0;
                  for (let Fw = Pw; Fw < Uw; Fw++) {
                    const Pw = ww(Fw);
                    null !== Pw && void 0 !== Pw && Pw.stacksWithMoved && null !== Pw.amount && Pw.amount > 0 && (pw += Math.max(0, Dw - Pw.amount))
                  }
                  const ow = Math.min(Fw, pw);
                  if (ow > 0 && (uw.push({
                      start: Pw,
                      end: Uw,
                      amount: ow
                    }), jw = Fw - ow), jw <= 0) return uw
                }
                for (let pw = Uw - 1; pw >= Pw; pw--)
                  if (null === ww(pw)) {
                    uw.push({
                      start: pw,
                      end: pw + 1,
                      amount: jw
                    });
                    break
                  } return uw
              })(ww, 10, Ew, tw, DL.h.maxItemStackSize)) Kw(Pw.start, Pw.end, Dw, Pw.amount)
          };
        if (!pw || "Enchanting Table" !== ow && "Salvaging Table" !== ow) {
          const Uw = (0, Jw.Gb)(Pw.name),
            Fw = Uw ? (0, Jw.Eb)(Uw) : null;
          if (!jK.b.includes(Uw) || Dw !== Fw && (0, Nw.k)(ew, ww.itemInfo, Fw, Dw))
            if (hw) {
              const [ww, Pw] = (0, Nw.t)(ew, Dw);
              Kw(ww, Pw, Dw, tw)
            } else ew.creative ? Dw < 10 ? Zw() : Dw < Qw ? Kw(0, 10, Dw, tw) : Kw(0, Qw - jK.b.length, Dw, null !== Pw.amount ? DL.h.maxItemStackSize : null) : Dw < 10 ? Zw() : Kw(0, 10, Dw, tw);
          else Dw < Qw - jK.b.length || Dw >= Qw ? Lw(Fw, Dw) : (Kw(0, Qw - jK.b.length, Fw, tw), Xo.soundManager.play("equip_leather1", 1).rate(.9 + .3 * Math.random()))
        } else jw.current = {
          idx: Dw,
          name: Pw.name,
          attributes: Pw.attributes,
          amount: null !== Pw.amount ? tw : 0
        }
      }(ww, Fw) : ww.draggedInfoRef.current ? function(ww, Pw, Uw, Fw) {
        const {
          draggedInfoRef: Dw,
          specialItemRef: uw,
          moveAmtIntoSlot: jw,
          swapSlots: pw,
          removeItem: ow,
          removeDraggedInfoRef: Lw
        } = ww, Kw = ww.readInventory(), tw = Dw.current.idx;
        if (Uw && (Pw === tw || (0, WK.d)(Dw.current, Uw)) && Dw.current.amount > 0 && (0, Nw.b)(Uw) > 0 && (Uw.amount < DL.h.maxItemStackSize || Pw === tw)) Fw ? Uw.amount + Dw.current.amount <= DL.h.maxItemStackSize || Pw === tw ? jw(Pw, Dw.current.amount) : jw(Pw, DL.h.maxItemStackSize - Uw.amount) : jw(Pw, 1);
        else if (Dw.current.amount > 0 && !Uw) jw(Pw, Fw ? Dw.current.amount : 1);
        else if (Fw || Uw || 0 === Dw.current.amount)
          if (Kw.creative && !Kw.chest && Pw >= Kw.player.length) {
            const ww = 0 === Dw.current.amount ? 1 : Dw.current.amount;
            ow(Dw.current.idx, ww, !1) && Lw()
          } else {
            var ew;
            const Uw = (null === (ew = uw.current) || void 0 === ew ? void 0 : ew.idx) === Pw;
            if (pw(Pw, Dw.current.idx)) {
              const Fw = ww.readInventory(),
                jw = (0, Nw.i)(Fw, tw),
                pw = !Fw.chest && Fw.creative && Dw.current.idx >= Fw.player.length;
              if (jw && Dw.current.idx !== Pw && !pw) {
                let ww = (0, Nw.b)(jw);
                Uw && (ww -= uw.current.amount), Dw.current = Uw && 0 === ww ? null : {
                  idx: Dw.current.idx,
                  name: jw.name,
                  attributes: jw.attributes,
                  amount: ww
                }
              } else Lw()
            }
          }
        else jw(Pw, 1)
      }(ww, Uw, Fw, Dw) : function(ww, Pw, Uw, Fw) {
        var Dw;
        const {
          draggedInfoRef: uw,
          specialItemRef: jw
        } = ww;
        if (!Uw) return;
        let pw = (0, Nw.b)(Uw);
        const ow = (null === (Dw = jw.current) || void 0 === Dw ? void 0 : Dw.idx) === Pw;
        ow && (pw -= jw.current.amount);
        Fw || (pw = Math.ceil(pw / 2));
        uw.current = ow && 0 === pw ? null : {
          idx: Pw,
          name: Uw.name,
          attributes: Uw.attributes,
          amount: pw
        }
      }(ww, Uw, Fw, Dw)
    }

    function sK(ww, Pw, Uw) {
      return Math.round((Pw + ww) * Uw) / Uw - Pw
    }
    const aK = new WeakMap;

    function AK(ww) {
      const Pw = window.devicePixelRatio || 1,
        Uw = aK.get(ww);
      if (Uw && Uw.pixelRatio === Pw && Uw.width === window.innerWidth && Uw.height === window.innerHeight) return Uw;
      let Fw = 0,
        Dw = 0;
      const uw = ww.offsetParent;
      if (uw) {
        const ww = uw.getBoundingClientRect();
        Fw = ww.left + uw.clientLeft, Dw = ww.top + uw.clientTop
      }
      const jw = {
        left: Fw,
        top: Dw,
        pixelRatio: Pw,
        width: window.innerWidth,
        height: window.innerHeight,
        halfRem: .5 * (0, sP.K)(document)
      };
      return aK.set(ww, jw), jw
    }

    function lK(ww, Pw, Uw) {
      const {
        left: Fw,
        top: Dw,
        pixelRatio: uw
      } = AK(ww);
      return `translate(${sK(Pw,Fw,uw)}px, ${sK(Uw,Dw,uw)}px)`
    }

    function dK(ww) {
      const {
        halfRem: Pw
      } = AK(ww);
      return lK(ww, Pw, Pw)
    }

    function HK(ww, Pw) {
      return !!Pw && Pw.name === ww.name
    }

    function qK(ww) {
      return (0, Dw.useMemo)((() => {
        const Pw = new Map;
        return function() {
          if (!(0, YP.b)()) return ww(...arguments);
          let Uw = Pw.get(arguments.length <= 0 ? void 0 : arguments[0]);
          return void 0 === Uw && (Uw = ww(...arguments), Pw.set(arguments.length <= 0 ? void 0 : arguments[0], Uw)), Uw
        }
      }), [ww])
    }

    function MK(ww, Pw) {
      const Uw = ww.player.length;
      return !(Pw < 0) && (Pw < Uw ? Pw < Uw - jK.b.length : !!ww.chest && Pw < Uw + ww.chest.numSlots)
    }

    function mK(ww, Pw, Uw) {
      var Fw, Dw;
      const uw = (0, Nw.i)(ww, Pw.idx);
      if (!uw || null === uw.amount || Pw.amount <= 0 || !MK(ww, Pw.idx)) return null;
      const jw = ww.player.length,
        pw = Pw.idx >= jw,
        ow = !!(0, bL.c)(null !== (Fw = null === (Dw = ww.chest) || void 0 === Dw ? void 0 : Dw.type) && void 0 !== Fw ? Fw : null);
      if (pw && ow) return null;
      let Lw = DL.h.maxItemStackSize - uw.amount;
      const Kw = function(ww) {
          var Pw, Uw;
          const Fw = [],
            Dw = ww.player.length + (null !== (Pw = null === (Uw = ww.chest) || void 0 === Uw ? void 0 : Uw.numSlots) && void 0 !== Pw ? Pw : 0);
          for (let uw = 0; uw < Dw; uw++) MK(ww, uw) && Fw.push(uw);
          return Fw
        }(ww).flatMap((Fw => {
          const Dw = (0, Nw.i)(ww, Fw),
            Lw = Fw >= jw;
          return Fw !== Pw.idx && Fw !== (null === Uw || void 0 === Uw ? void 0 : Uw.idx) && !(ow && Lw) && (!pw || Lw) && !!Dw && null !== Dw.amount && Dw.amount > 0 && (0, WK.d)(Dw, uw) ? [{
            idx: Fw,
            amount: Dw.amount
          }] : []
        })),
        tw = ww => ww >= DL.h.maxItemStackSize ? 1 : 0;
      Kw.sort(((ww, Pw) => tw(ww.amount) - tw(Pw.amount)));
      const ew = [];
      for (const hw of Kw) {
        if (Lw <= 0) break;
        const ww = Math.min(hw.amount, Lw);
        ew.push({
          from: hw.idx,
          amount: ww
        }), Lw -= ww
      }
      if (0 === ew.length) return null;
      const Qw = (null === Uw || void 0 === Uw ? void 0 : Uw.idx) === Pw.idx ? Uw.amount : 0;
      return {
        moves: ew,
        heldBase: uw.amount - Qw
      }
    }

    function fK(ww, Pw, Uw, Fw) {
      if (Pw.amount <= 0 || Uw === (null === Fw || void 0 === Fw ? void 0 : Fw.idx) || !MK(ww, Uw) || function(ww, Pw) {
          return ww.creative && !ww.chest && Pw >= ww.player.length
        }(ww, Pw.idx)) return null;
      const Dw = (0, Nw.i)(ww, Uw);
      var uw;
      if (Uw === Pw.idx) return DL.h.maxItemStackSize - (Dw ? (null !== (uw = Dw.amount) && void 0 !== uw ? uw : 0) - Pw.amount : 0);
      if (!Dw) return DL.h.maxItemStackSize;
      if (null === Dw.amount || !(0, WK.d)(Dw, Pw)) return null;
      const jw = DL.h.maxItemStackSize - Dw.amount;
      return jw > 0 ? jw : null
    }
    const BK = "data-spread-amount";

    function zK() {
      return hw.gameBridge.latest("inventory")
    }
    const YK = new WeakSet;

    function SK(ww, Pw, Uw) {
      if (!HK(ww, Pw)) return null;
      const Fw = Pw.amount - ((null === Uw || void 0 === Uw ? void 0 : Uw.idx) === ww.idx ? Uw.amount : 0);
      return function(ww) {
        return YK.has(ww)
      }(ww) && Fw < ww.amount ? Fw > 0 ? Fw : null : Pw.amount < ww.amount ? null : ww.amount
    }

    function iK(ww) {
      return document.querySelectorAll(`[data-inven-idx="${ww}"]`)
    }

    function kK(ww) {
      for (const Pw of ww) iK(Pw).forEach((ww => {
        ww.removeAttribute(BK)
      }))
    }

    function xK(ww) {
      const {
        show: Pw
      } = ww, Uw = (0, Dw.useRef)(ww);
      Uw.current = ww;
      const Fw = (0, Dw.useRef)(null),
        uw = (0, Dw.useRef)(null),
        jw = (0, Dw.useRef)(null),
        pw = (0, Dw.useRef)([]),
        ow = (ww, Pw) => function(ww, Pw, Uw, Fw, Dw) {
          if (0 === Uw.length) return [];
          const uw = "even" === Fw ? Math.floor(Pw.amount / Uw.length) : 1;
          return Uw.map((Uw => {
            var Fw;
            return {
              idx: Uw,
              amount: Math.min(uw, null !== (Fw = fK(ww, Pw, Uw, Dw)) && void 0 !== Fw ? Fw : 0)
            }
          })).filter((ww => ww.amount > 0))
        }(zK(), Pw, ww.slots, ww.mode, Uw.current.specialItemRef.current),
        Lw = (0, Dw.useCallback)((() => {
          var ww;
          const Pw = uw.current;
          return uw.current = null, null === (ww = jw.current) || void 0 === ww || ww.remove(), jw.current = null, kK(pw.current), pw.current = [], Pw
        }), []),
        Kw = () => {
          const ww = Lw(),
            {
              draggedInfoRef: Pw,
              click: Fw,
              itemsMoveable: Dw,
              moveAmtIntoSlot: uw,
              rerender: jw
            } = Uw.current,
            pw = Pw.current;
          if (!ww || !pw || !Dw) return;
          if (1 === ww.slots.length) return void Fw(ww.press, ww.slots[0]);
          const Kw = ow(ww, pw).sort(((ww, Pw) => Number(ww.idx === pw.idx) - Number(Pw.idx === pw.idx)));
          for (const Uw of Kw) Pw.current && uw(Uw.idx, Uw.amount);
          jw()
        },
        tw = ww => {
          uw.current = ww;
          const Pw = ww => {
              var Pw;
              const Fw = uw.current;
              if (!Fw || ww.pointerId !== Fw.pointerId || (0, sL.s)(ww)) return;
              if (0 === (ww.buttons & (0 === Fw.button ? 1 : 2))) return void Kw();
              const {
                draggedInfoRef: Dw,
                specialItemRef: jw
              } = Uw.current, Lw = Dw.current, tw = null === (Pw = document.elementFromPoint(ww.clientX, ww.clientY)) || void 0 === Pw ? void 0 : Pw.closest("[data-inven-idx]"), ew = tw ? parseInt(tw.getAttribute("data-inven-idx")) : NaN;
              Lw && !Number.isNaN(ew) && function(ww, Pw, Uw, Fw, Dw) {
                return !Uw.includes(Fw) && Uw.length < Pw.amount && null !== fK(ww, Pw, Fw, Dw)
              }(zK(), Lw, Fw.slots, ew, jw.current) && (Fw.slots.push(ew), (ww => {
                kK(pw.current);
                const Pw = Uw.current.draggedInfoRef.current,
                  Fw = Pw && ww.slots.length >= 2 ? ow(ww, Pw) : [];
                for (const Uw of Fw) iK(Uw.idx).forEach((ww => {
                  ww.setAttribute(BK, String(Uw.amount))
                }));
                pw.current = Fw.map((ww => ww.idx))
              })(Fw))
            },
            Fw = ww => {
              var Pw;
              ww.pointerId === (null === (Pw = uw.current) || void 0 === Pw ? void 0 : Pw.pointerId) && Kw()
            },
            Dw = () => {
              Kw()
            },
            Lw = ww => {
              ww.preventDefault()
            };
          document.addEventListener("pointermove", Pw, !0), document.addEventListener("pointerup", Fw, !0), document.addEventListener("pointercancel", Fw, !0), document.addEventListener("dragstart", Lw, !0), window.addEventListener("blur", Dw), jw.current = {
            remove: () => {
              document.removeEventListener("pointermove", Pw, !0), document.removeEventListener("pointerup", Fw, !0), document.removeEventListener("pointercancel", Fw, !0), document.removeEventListener("dragstart", Lw, !0), window.removeEventListener("blur", Dw)
            }
          }
        },
        ew = (ww, Pw) => {
          var Dw;
          const {
            draggedInfoRef: jw,
            specialItemRef: pw,
            click: ow
          } = Uw.current;
          if (! function(ww) {
              return "mouse" === ww.pointerType && void 0 !== ww.pointerId && !(0, Nw.v)(ww)
            }(ww) || Pw < 0 || uw.current) return Fw.current = null, void ow(ww, Pw);
          const Lw = Fw.current;
          if (Fw.current = null, 0 === ww.button && (null === Lw || void 0 === Lw ? void 0 : Lw.idx) === Pw && ww.timeStamp - Lw.timeStamp <= 500 && (ww => {
              const {
                draggedInfoRef: Pw,
                specialItemRef: Fw,
                rerender: Dw
              } = Uw.current, uw = Pw.current;
              if (!uw || uw.idx !== ww) return !1;
              const jw = mK(zK(), uw, Fw.current);
              if (!jw) return !1;
              let pw = 0;
              for (const Uw of jw.moves) ow = ww, Lw = Uw.from, Kw = Uw.amount, hw.gameBridge.send("moveInventoryItem", {
                from: Lw,
                to: ow,
                amount: Kw
              }) && (pw += Uw.amount);
              var ow, Lw, Kw;
              return 0 !== pw && (uw.amount = jw.heldBase + pw, YK.add(uw), Dw(), !0)
            })(Pw)) return;
          const Kw = jw.current;
          !Kw || 0 !== ww.button && 2 !== ww.button || null === fK(zK(), Kw, Pw, pw.current) ? (ow(ww, Pw), Kw || 0 !== ww.button || (null === (Dw = jw.current) || void 0 === Dw ? void 0 : Dw.idx) !== Pw || (Fw.current = {
            idx: Pw,
            timeStamp: ww.timeStamp
          })) : tw({
            pointerId: ww.pointerId,
            button: ww.button,
            mode: 0 === ww.button ? "even" : "one",
            slots: [Pw],
            press: ww
          })
        },
        Qw = (0, Dw.useRef)(ew);
      Qw.current = ew;
      const Ew = (0, Dw.useCallback)(((ww, Pw) => {
        Qw.current(ww, Pw)
      }), []);
      return (0, Dw.useEffect)((() => (Pw || (Lw(), Fw.current = null), () => {
        Lw()
      })), [Pw, Lw]), {
        slotPress: Ew
      }
    }

    function GK() {
      return hw.gameBridge.latest("inventory")
    }

    function vK(ww, Pw, Uw) {
      return hw.gameBridge.send("removeInventoryItem", {
        slot: ww,
        amount: Pw,
        drop: Uw
      })
    }

    function CK(ww) {
      return (0, Nw.f)(ww, hw.gameBridge.latest("itemInfo"), hw.gameBridge.latest("stationItems").enchantable)
    }

    function yK(ww) {
      let {
        show: Pw,
        close: Uw,
        canCraft: Fw,
        variation: uw,
        inventoryItemsMoveable: jw,
        setCraftFlyAnims: pw
      } = ww;
      (0, Iw.i)("itemInfo");
      const [ow, Lw] = (0, Dw.useState)(null), [Kw, tw] = (0, Dw.useState)(null), [ew, Qw] = (0, Dw.useState)(!1), Ew = (0, Dw.useRef)(null), Zw = (0, Dw.useRef)(null), gw = (0, Dw.useRef)(null), Ww = (0, Dw.useRef)(null), [nw, sw] = (0, Dw.useReducer)((ww => ww + 1), 0), aw = (0, Dw.useCallback)((() => {
        Pw && sw()
      }), [Pw, sw]), Aw = (0, Dw.useCallback)((() => {
        Zw.current = null, kw.current = null, aw()
      }), [aw]), lw = (0, Dw.useCallback)(((ww, Pw) => {
        pw((Uw => Uw.map((Uw => "ingredient" === Uw.kind ? Uw : Uw.gK === ww ? {
          ...Uw,
          gK: Pw,
          to: (0, Nw.d)(Pw)
        } : Uw.gK === Pw ? {
          ...Uw,
          gK: ww,
          to: (0, Nw.d)(ww)
        } : Uw))))
      }), [pw]), dw = (0, Dw.useCallback)(((ww, Pw) => {
        const Uw = vw.current;
        if (Uw.x = ww, Uw.y = Pw, Ew.current) !Cw.current.isTouch || Cw.current.itemBeingDragged && !kw.current ? (Ew.current.style.transform = lK(Ew.current, Uw.x, Uw.y), Qw(Cw.current.isTouch && !kw.current)) : (Ew.current.style.transform = dK(Ew.current), Qw(!0));
        else if (Ww.current) {
          const Uw = Ww.current;
          let Fw = ww + 10,
            Dw = Pw + 10;
          const uw = Uw.offsetWidth,
            jw = Uw.offsetHeight;
          Fw + uw > window.innerWidth && (Fw = ww - uw - 10), Dw + jw > window.innerHeight && (Dw = Pw - jw - 10), Fw < 0 && (Fw = 0), Dw < 0 && (Dw = 0), Ww.current.style.transform = `translate(${Fw}px, ${Dw}px)`
        }
      }), []), Hw = (0, Dw.useCallback)((ww => (Pw, Uw, Fw) => {
        if (Lw(Pw && void 0 !== ww ? ww : null), Pw) {
          if (void 0 === ww && !Uw) return void
          function(ww, Pw) {
            const Uw = new Date;
            console.error(`${Uw.getUTCHours()}:${Uw.getUTCMinutes()}:${Uw.getUTCSeconds()}`, ww, Pw, null === Pw || void 0 === Pw ? void 0 : Pw.stack), ZK.includes(null === Pw || void 0 === Pw ? void 0 : Pw.message) && (console.error("Unrecoverable error occurred. Leaving game."), (0, QK.e)().client.leaveGameUnwanted({
              reason: `Unrecoverable error occurred.\nThis is a bug.\n\nError:\n${Pw.message}\n\nPlease refresh the page.`,
              requiresRefresh: !0,
              canReconnect: !1,
              automaticallyReconnect: !1
            })), (0, EK.logError)("warning", `${ww}\n ${Pw} "\n" ${null===Pw||void 0===Pw?void 0:Pw.stack}`);
            const Fw = ww + Pw + (null === Pw || void 0 === Pw ? void 0 : Pw.stack);
            Fw in gK || ((0, EK.logError)("error", `${ww}\n ${Pw} "\n" ${null===Pw||void 0===Pw?void 0:Pw.stack}`), gK[Fw] = !0)
          }("Error in invenComp", new Error("isHovering true but no idx or text"));
          if (void 0 !== ww) {
            var Dw;
            const Pw = GK();
            let Uw;
            if (Uw = ww === Xw ? gw.current ? (0, Nw.i)(Pw, gw.current.idx) : null : (0, Nw.i)(Pw, ww), !Uw) return void tw(null);
            if ((null === (Dw = gw.current) || void 0 === Dw ? void 0 : Dw.idx) === ww) {
              if (0 === (0, Nw.b)(Uw) - gw.current.amount) return void tw(null)
            }
            tw(CK(Uw))
          } else tw({
            name: Uw.name,
            desc: Uw.desc,
            fontStyle: "normal"
          })
        } else tw(null);
        Fw && setTimeout((() => {
          dw(Fw.pageX, Fw.pageY)
        }), 0)
      }), [dw]), qw = qK(Hw), Mw = (0, Dw.useCallback)(((ww, Pw) => {
        const Uw = hw.gameBridge.send("moveInventoryItem", {
          from: Zw.current.idx,
          to: ww,
          amount: Pw
        });
        return Uw ? (Zw.current.amount -= Pw, Zw.current.amount <= 0 && Aw()) : console.error("moveInventoryItem failed"), Uw
      }), [Aw]), mw = (0, Dw.useCallback)(((ww, Pw) => {
        const Uw = gw.current,
          Fw = null === Uw || void 0 === Uw ? void 0 : Uw.idx;
        Uw && (Uw.idx = function(ww, Pw, Uw) {
          return ww === Pw ? Uw : ww === Uw ? Pw : ww
        }(Fw, ww, Pw));
        const Dw = hw.gameBridge.send("swapInventorySlots", {
          a: ww,
          b: Pw
        });
        return Dw ? lw(ww, Pw) : Uw && (Uw.idx = Fw), Dw
      }), [lw]), fw = (0, Dw.useCallback)(((ww, Pw, Uw, Fw) => {
        const Dw = hw.gameBridge.send("quickMoveInventoryItem", {
          slot: Uw,
          start: ww,
          end: Pw,
          amount: Fw
        });
        null !== Dw && lw(Uw, Dw)
      }), [lw]), Bw = (0, Dw.useCallback)(((ww, Pw) => {
        var Dw;
        ((ww, Pw, Uw) => {
          const Fw = ww - (Uw - jK.b.length);
          return !(!Pw || Fw < 0 || Fw >= jK.b.length) && (0, Jw.Gb)(Pw) !== jK.b[Fw]
        })(Pw, null === (Dw = Zw.current) || void 0 === Dw ? void 0 : Dw.name, GK().player.length) || (nK({
          e: ww,
          idx: Pw,
          readInventory: GK,
          itemInfo: hw.gameBridge.latest("itemInfo"),
          draggedInfoRef: Zw,
          specialItemRef: gw,
          moveAmtIntoSlot: Mw,
          swapSlots: mw,
          moveIntoSlots: fw,
          removeItem: vK,
          removeDraggedInfoRef: Aw,
          close: Uw,
          canCraft: Fw,
          variation: uw
        }), aw())
      }), [Fw, Uw, Mw, fw, Aw, mw, uw, aw]), zw = {
        show: Pw,
        draggedInfoRef: Zw,
        specialItemRef: gw,
        click: Bw,
        itemsMoveable: jw,
        moveAmtIntoSlot: Mw
      }, {
        slotPress: Yw
      } = xK({
        ...zw,
        rerender: aw
      }), Sw = (0, Dw.useRef)(0), iw = (0, Dw.useRef)(null), kw = (0, Dw.useRef)(null), xw = (0, Dw.useRef)(null), Gw = (0, Dw.useRef)(new Set), vw = (0, Dw.useRef)({
        x: 0,
        y: 0
      }), Cw = (0, Dw.useRef)({
        isTouch: !1,
        itemBeingDragged: !1
      }), yw = (0, Dw.useCallback)((() => (xw.current = null, Cw.current.itemBeingDragged = !1, clearTimeout(iw.current), !!kw.current && (kw.current = null, aw(), !0))), [aw]);
      (0, Dw.useEffect)((() => {
        yw(), Gw.current.clear()
      }), [Pw]);
      const Rw = ww => void 0 !== ww && (Gw.current.has(ww) || null !== xw.current && ww !== xw.current),
        Ow = ww => {
          Cw.current.isTouch = (0, Nw.o)(ww)
        },
        Tw = qK((0, Dw.useCallback)((ww => Pw => {
          const Fw = (0, Nw.o)(Pw);
          if (Fw || dw(Pw.pageX, Pw.pageY), jw)
            if (Rw(Pw.pointerId)) void 0 !== Pw.pointerId && Gw.current.add(Pw.pointerId);
            else {
              if (Ow(Pw), Fw) {
                Sw.current = Pw.timeStamp, Cw.current.itemBeingDragged = !0, xw.current = Pw.pointerId;
                const Uw = (0, Nw.i)(GK(), ww);
                if (Uw && Uw.amount && Uw.amount > 0) {
                  const Uw = Pw.pageX,
                    Fw = Pw.pageY,
                    Dw = vw.current.x,
                    uw = vw.current.y;
                  clearTimeout(iw.current), iw.current = setTimeout((() => {
                    if (Zw.current && Zw.current.idx === ww && (Math.abs(Uw - vw.current.x) < 20 && Math.abs(Fw - vw.current.y) < 20 || Dw === vw.current.x && uw === vw.current.y) && Cw.current.itemBeingDragged) {
                      const ww = GK(),
                        Uw = ww.creative && !ww.chest && Zw.current.idx >= DL.h.numInvenSlots && null !== (0, Nw.i)(ww, Zw.current.idx).amount ? DL.h.maxItemStackSize : Zw.current.amount;
                      kw.current = {
                        initTouchX: Pw.pageX,
                        initTouchY: Pw.pageY,
                        maxAmount: Uw
                      }, Zw.current.amount = Math.ceil(Zw.current.amount / 2), Ew.current.style.transform = dK(Ew.current), Qw(!0), aw()
                    }
                  }), 500)
                }
              }
              Yw(Pw, ww)
            }
          else - 1 === ww && (0, Nw.m)(Pw) && Uw()
        }), [dw, Bw, Yw, jw, Uw, aw])),
        Vw = qK((0, Dw.useCallback)((ww => ww => {
          if (Rw(ww.pointerId)) return;
          const Pw = (0, Nw.o)(ww);
          if (Ow(ww), !yw()) {
            if (Pw && jw && Zw.current && ww.timeStamp - Sw.current > 150) {
              const Pw = document.elementFromPoint(ww.clientX, ww.clientY);
              if (null !== Pw) {
                const Uw = Pw.getAttribute("data-inven-idx");
                null !== Uw ? Bw(ww, parseInt(Uw)) : Pw.classList.contains("InventoryBackgroundScreen") && Bw(ww, -1)
              }
            }
            dw(ww.pageX, ww.pageY)
          }
        }), [dw, Bw, yw, jw]));
      (0, Dw.useEffect)((() => {
        let ww;
        const Uw = ["pointerup", "pointercancel"],
          Fw = ww => {
            Gw.current.has(ww.pointerId) ? setTimeout((() => {
              Gw.current.delete(ww.pointerId)
            }), 0) : ww.pointerId === xw.current && setTimeout((() => {
              xw.current === ww.pointerId && yw()
            }), 0)
          };
        if (Pw) {
          for (const ww of Uw) document.addEventListener(ww, Fw, !0);
          if (!Cw.current.isTouch) {
            const ww = vw.current;
            dw(ww.x, ww.y)
          }
          ww = ww => {
            ww.preventDefault(), Rw(ww.pointerId) || ((0, CP.d)(ww.pointerType), Ow(ww), dw(ww.pageX, ww.pageY), kw.current && ww.pointerId === xw.current && (ww => {
              if (!Zw.current) return kw.current = null, void aw();
              const {
                initTouchX: Pw,
                maxAmount: Uw
              } = kw.current, Fw = (ww.pageX - Pw) * kw.current.maxAmount / 160, Dw = Math.ceil(Uw / 2) + Math.ceil(Fw);
              Zw.current.amount = Math.min(Uw, Math.max(1, Dw)), aw()
            })(ww))
          }, document.addEventListener("pointermove", ww, !0)
        }
        return () => {
          document.removeEventListener("pointermove", ww, !0);
          for (const ww of Uw) document.removeEventListener(ww, Fw, !0)
        }
      }));
      const rw = (0, Dw.useCallback)((() => {
          const ww = Zw.current;
          if (ww) {
            const Pw = SK(ww, (0, Nw.i)(GK(), ww.idx), gw.current);
            null === Pw ? Aw() : ww.amount = Pw
          }
        }), [Aw]),
        bw = (0, Dw.useCallback)((() => {
          const ww = Zw.current;
          if (ww) {
            const Pw = (0, Nw.i)(GK(), ww.idx);
            HK(ww, Pw) && (ww.attributes = Pw.attributes)
          }
        }), []);
      return {
        draggedDomRef: Ew,
        draggedInfoRef: Zw,
        specialItemRef: gw,
        hoverInfoDomRef: Ww,
        longHoldSplitInfoRef: kw,
        currHoveredIdx: ow,
        currHoveredDisplayInfo: Kw,
        displayDraggedItemName: ew,
        forceRerenderIfVisible: aw,
        removeDraggedInfoRef: Aw,
        checkDraggedItemConsistencyWithInven: rw,
        refreshDraggedAttributes: bw,
        swapSlots: mw,
        getPointerDownForIdx: Tw,
        getPointerUpForIdx: Vw,
        getSetHovering: qw,
        setCurrHoveredDisplayInfo: tw,
        moveFollowerTo: dw
      }
    }
    class RK {
      constructor(ww) {
        this.snapshot = [], this.newSlots = new Set, this.update(ww, !1)
      }
      update(ww, Pw) {
        const Uw = ww.map((ww => {
          var Pw;
          return ww ? {
            name: ww.name,
            amount: null !== (Pw = ww.amount) && void 0 !== Pw ? Pw : 1
          } : null
        }));
        Uw.forEach(((ww, Uw) => {
          const Fw = this.snapshot[Uw],
            Dw = (null === ww || void 0 === ww ? void 0 : ww.name) !== (null === Fw || void 0 === Fw ? void 0 : Fw.name);
          (!ww || Dw || ww.amount < Fw.amount) && this.newSlots.delete(Uw), Pw && ww && (Dw || ww.amount > Fw.amount) && this.newSlots.add(Uw)
        })), this.snapshot = Uw
      }
      clearMarks() {
        this.newSlots.clear()
      }
      isNew(ww) {
        return this.newSlots.has(ww)
      }
    }
    const OK = (ww, Pw, Uw) => ({
        button: Pw,
        shiftKey: Uw,
        pageX: ww.clientX,
        pageY: ww.clientY,
        clientX: ww.clientX,
        clientY: ww.clientY,
        pointerType: "mouse"
      }),
      cK = ww => {
        const Pw = (0, Dw.useRef)(ww);
        Pw.current = ww, (0, Dw.useEffect)((() => {
          if (!ww.show) return;
          const Uw = (ww, Uw, Fw, Dw) => {
              const {
                getPointerDownForIdx: uw,
                getPointerUpForIdx: jw
              } = Pw.current;
              uw(ww)(OK(Uw, Fw, Dw)), jw(ww)(OK(Uw, Fw, Dw))
            },
            Fw = {
              primary: (ww, Pw) => {
                Uw(ww, Pw, 0, !1)
              },
              secondary: (ww, Pw) => {
                Uw(ww, Pw, 2, !1)
              },
              quickMove: (ww, Pw) => {
                Uw(ww, Pw, 0, !0)
              },
              dropHeld: (ww, Uw) => {
                Pw.current.getPointerDownForIdx(-1)(OK(Uw, ww ? 0 : 2, !1))
              },
              dropSlot: (ww, Uw) => {
                Pw.current.dropFromIdx(ww, Uw)
              },
              swapWithHotbar: (ww, Uw) => {
                Pw.current.swapWithHotbar(ww, Uw)
              },
              cancel: () => {
                Pw.current.removeDraggedInfoRef()
              },
              isHolding: () => !!Pw.current.draggedInfoRef.current,
              hasItemAt: ww => {
                const {
                  draggedInfoRef: Uw,
                  specialItemRef: Fw
                } = Pw.current;
                if (ww === Xw) return !!Fw.current;
                const Dw = (0, Nw.i)(hw.gameBridge.latest("inventory"), ww);
                return !!Dw && ((ww, Pw, Uw) => PP(Pw, Uw.map((Pw => wP(Pw, ww)))))(ww, (0, Nw.b)(Dw), [Uw.current, Fw.current]).shown
              },
              hover: (ww, Uw) => {
                const {
                  moveFollowerTo: Fw,
                  getSetHovering: Dw
                } = Pw.current;
                Fw(Uw.clientX, Uw.clientY), Dw(null !== ww && void 0 !== ww ? ww : void 0)(null !== ww, void 0, {
                  pageX: Uw.clientX,
                  pageY: Uw.clientY
                })
              },
              moveTo: ww => {
                Pw.current.moveFollowerTo(ww.clientX, ww.clientY)
              },
              close: () => {
                Pw.current.close()
              }
            };
          return (0, Vo.q)(Fw)
        }), [ww.show])
      };

    function TK(ww, Pw) {
      return !!ww.chest && !!(0, Nw.i)(ww, Pw) && MK(ww, Pw)
    }

    function JK(ww, Pw, Uw) {
      const Fw = ww.chest,
        Dw = (0, Nw.i)(ww, Pw);
      if (!Fw || !Dw || !TK(ww, Pw)) return null;
      if (Uw) {
        const [Uw, Fw] = (0, Nw.t)(ww, Pw);
        return {
          kind: "push",
          slot: Pw,
          start: Uw,
          end: Fw,
          amount: null === Dw.amount ? null : 1
        }
      }
      if (null === Dw.amount || Dw.amount >= DL.h.maxItemStackSize || (0, bL.c)(Fw.type)) return null;
      const uw = ww.player.length,
        jw = Pw < uw ? (pw = uw, (wK(ow = Fw.numSlots) ? PK(ow) : Array.from({
          length: ow
        }, ((ww, Pw) => Pw))).reverse().map((ww => pw + ww))) : function(ww) {
          const Pw = ww - jK.b.length,
            Uw = [];
          for (let Fw = 9; Fw >= 0; Fw--) Uw.push(Fw);
          for (let Fw = 10; Fw < Pw; Fw++) Uw.push(Fw);
          return Uw
        }(uw);
      var pw, ow;
      const Lw = jw.find((Pw => {
        const Uw = (0, Nw.i)(ww, Pw);
        return null !== Uw && null !== Uw.amount && Uw.amount > 0 && (0, WK.d)(Uw, Dw)
      }));
      return void 0 === Lw ? null : {
        kind: "pull",
        from: Lw,
        to: Pw
      }
    }
    class VK {
      constructor() {
        this.lastSmoothStepTimeStamp = -1 / 0, this.notchLines = 1 / 0
      }
      take(ww, Pw, Uw, Fw) {
        if (0 === ww) return 0;
        const Dw = ww > 0 ? 1 : -1;
        let uw = null;
        const jw = Math.abs(ww) >= 1;
        return 1 === Pw && jw ? (this.notchLines = Math.min(this.notchLines, Math.abs(ww)), uw = Math.abs(ww) / this.notchLines) : 0 !== Pw && 1 !== Pw && jw ? uw = Math.abs(ww) : 0 === Pw && Uw && Uw % 120 === 0 && Uw !== -3 * ww && (uw = Math.abs(Uw) / 120), null !== uw ? Dw * Math.min(10, Math.max(1, Math.round(uw))) : Fw - this.lastSmoothStepTimeStamp < 100 ? 0 : (this.lastSmoothStepTimeStamp = Fw, Dw)
      }
      reset() {
        this.lastSmoothStepTimeStamp = -1 / 0
      }
    }

    function rK(ww) {
      return "push" === ww.kind ? null !== hw.gameBridge.send("quickMoveInventoryItem", {
        slot: ww.slot,
        start: ww.start,
        end: ww.end,
        amount: ww.amount
      }) : hw.gameBridge.send("moveInventoryItem", {
        from: ww.from,
        to: ww.to,
        amount: 1
      })
    }

    function IK(ww) {
      let {
        show: Pw,
        itemsMoveable: Uw,
        draggedInfoRef: Fw,
        specialItemRef: uw
      } = ww;
      const jw = (0, Dw.useRef)(null);
      (0, Dw.useEffect)((() => {
        if (!Pw || !Uw) return;
        jw.current ??= new VK;
        const ww = jw.current,
          Dw = Pw => {
            if (Pw.shiftKey || Pw.ctrlKey || Pw.altKey || Pw.metaKey || (0, sL.s)(Pw)) return;
            const Uw = function(ww) {
              const Pw = ww instanceof Element ? ww.closest("[data-inven-idx]") : null;
              return Pw ? Number(Pw.getAttribute("data-inven-idx")) : null
            }(Pw.target);
            if (null === Uw || !TK(hw.gameBridge.latest("inventory"), Uw) || Fw.current || uw.current) return void ww.reset();
            const Dw = Pw.deltaMode;
            if (0 === Pw.deltaY) return;
            Pw.preventDefault();
            const jw = Pw.wheelDeltaY,
              pw = ww.take(Pw.deltaY, Dw, jw, Pw.timeStamp);
            for (let ww = 0; ww < Math.abs(pw); ww++) {
              const ww = JK(hw.gameBridge.latest("inventory"), Uw, pw > 0);
              if (!ww || !rK(ww)) break
            }
          };
        return window.addEventListener("wheel", Dw, {
          capture: !0,
          passive: !1
        }), () => {
          window.removeEventListener("wheel", Dw, {
            capture: !0
          })
        }
      }), [Pw, Uw, Fw, uw])
    }

    function XK(ww) {
      const [Pw, Uw] = (0, Dw.useState)(ww);
      return ww && !Pw && Uw(!0), (0, Dw.useEffect)((() => {
        if (Pw) return;
        let ww = !0;
        const Fw = () => {
            ww && (ww = !1, Uw(!0))
          },
          Dw = "function" === typeof window.requestIdleCallback,
          uw = Dw ? window.requestIdleCallback(Fw, {
            timeout: 2e3
          }) : void 0,
          jw = setTimeout(Fw, Dw ? 2e3 : 1e3);
        return () => {
          ww = !1, clearTimeout(jw), void 0 !== uw && window.cancelIdleCallback(uw)
        }
      }), [Pw]), Pw
    }
    var NK = Uw(4619),
      bK = Uw(38831),
      wt = Uw(41143),
      Pt = Uw(6376),
      Ut = Uw(38768);
    new URLSearchParams(window.location.search);
    const Ft = {
      wear: {},
      armour: null,
      fps: null
    };
    var Dt = Uw(42130);
    var ut = Uw(4898);
    const jt = `.LeftCentre *, .Joystick, .TouchKey, .EffectInfo, .EffectInfosWrapper > :not(.EffectInfo), .ChatIconWrapper, .QuickChat, ${sP.e}`,
      pt = ".EffectInfosWrapper, .ChatIcons",
      ot = {
        height: 0,
        top: 0
      };

    function Lt(ww) {
      let {
        show: Pw
      } = ww;
      const Uw = (0, Dw.useRef)(null),
        {
          isTouchScreen: Fw
        } = (0, sw.p)(["isTouchScreen"]),
        {
          height: uw,
          top: pw
        } = function(ww, Pw, Uw) {
          const [Fw, uw] = (0, Dw.useState)(ot), jw = (0, Dw.useCallback)((ww => {
            (0, wp.flushSync)((() => {
              uw((Pw => Pw.height === ww.height && Pw.top === ww.top ? Pw : ww))
            }))
          }), []);
          return (0, Dw.useLayoutEffect)((() => {
            var Fw;
            const Dw = null === (Fw = ww.current) || void 0 === Fw ? void 0 : Fw.parentElement,
              uw = null === Dw || void 0 === Dw ? void 0 : Dw.querySelector(".InvenBody"),
              pw = null === Dw || void 0 === Dw ? void 0 : Dw.closest(".EntireInventoryWrapper");
            if (!Dw || !(uw instanceof HTMLElement) || !(pw instanceof HTMLElement)) return;
            const ow = () => {
                if ("column" === getComputedStyle(uw).flexDirection) return void jw(ot);
                const ww = Dw.getBoundingClientRect().left,
                  Pw = uw.getBoundingClientRect(),
                  Fw = pw.getBoundingClientRect().left + (parseFloat(getComputedStyle(pw).paddingLeft) || 0),
                  ow = Uw ? function() {
                    const ww = document.querySelector(".InGameHeaderAndChat");
                    if (!(ww instanceof HTMLElement) || null === ww.querySelector(".Chat")) return null;
                    const Pw = ww.getBoundingClientRect();
                    if (0 === Pw.width) return null;
                    const Uw = parseFloat(getComputedStyle(ww).maxHeight),
                      Fw = parseFloat(getComputedStyle(document.documentElement).fontSize) || 16,
                      Dw = Number.isFinite(Uw) ? Uw : Math.min(22 * Fw, .4 * window.innerHeight);
                    return {
                      floor: Pw.top + Dw,
                      right: Pw.right
                    }
                  }() : null,
                  Lw = Dw.getBoundingClientRect().top,
                  Kw = Uw => {
                    const Fw = ww - Ut.h - Uw * Pt.b,
                      Dw = null !== ow && ow.right > Fw ? ow.floor : -1 / 0,
                      uw = Math.ceil(Math.max(Pw.top + (Pw.height - Uw * (1 - Ut.f)) / 2, Dw) - Lw);
                    return {
                      top: uw,
                      height: Math.min(Uw, Math.floor((Pw.bottom - Lw - uw) / (1 - Ut.f)))
                    }
                  },
                  tw = (0, Ut.q)(ww - Fw, Pw.height);
                if (0 === tw) return void jw(ot);
                const ew = Pw.top + (Pw.height - tw * (1 - Ut.f)) / 2,
                  Qw = null !== ow && ow.floor > ew ? Pw.bottom : ew + tw * (1 - Ut.f);
                let hw = Fw;
                for (const Uw of document.querySelectorAll(jt)) {
                  const Pw = Uw.getBoundingClientRect();
                  Pw.width > 0 && Pw.height > 0 && Pw.left < ww && Pw.top < Qw && Pw.bottom > ew && "visible" === getComputedStyle(Uw).visibility && (hw = Math.max(hw, Pw.right))
                }
                const Ew = (0, Ut.q)(ww - hw, Pw.height);
                let Zw = Kw(Ew);
                if (null !== ow) {
                  const Pw = Kw(Math.min(Ew, Math.floor((ww - Ut.h - ow.right) / Pt.b)));
                  Zw = Pw.height >= Zw.height ? Pw : Zw
                }
                jw(Zw.height < Ut.l ? ot : Zw)
              },
              Lw = new ResizeObserver(ow);
            Lw.observe(Dw), Lw.observe(uw), Lw.observe(pw);
            for (const ww of document.querySelectorAll(pt)) Lw.observe(ww);
            const Kw = document.querySelector(".TopLeftElements");
            Pw && Uw && null !== Kw && Lw.observe(Kw);
            const tw = new MutationObserver(ow),
              ew = document.querySelector(".InGameUi");
            return null !== ew && tw.observe(ew, {
              attributes: !0,
              attributeFilter: ["class"]
            }), () => {
              Lw.disconnect(), tw.disconnect()
            }
          }), [ww, Pw, Uw, jw]), Fw
        }(Uw, Pw, !Fw),
        ow = uw > 0,
        Lw = Pw && ow,
        [tw, ew] = (0, Dw.useState)((() => (0, Ut.m)(Kt(hw.gameBridge.latest("inventory").player)))),
        {
          rig: Qw,
          warmed: Ew,
          wornNow: gw
        } = function(ww, Pw, Uw, Fw) {
          var uw;
          const jw = (0, Dw.useRef)(null),
            [pw, ow] = (0, Dw.useState)(!1),
            [Lw, Kw] = (0, Dw.useState)(!1),
            tw = (0, Zw.h)(),
            {
              userContext: ew
            } = (0, Ww.b)(),
            Qw = (0, Iw.h)("players", (ww => {
              var Pw, Uw;
              const Fw = null === ww.localId ? null : null !== (Pw = null === (Uw = ww.byId[ww.localId]) || void 0 === Uw ? void 0 : Uw.cosmetics) && void 0 !== Pw ? Pw : null;
              return null === Fw ? null : JSON.stringify(Fw)
            })),
            Ew = (0, Dw.useMemo)((() => ({
              ...null === Qw ? ew.getPlayerCosmetics() : JSON.parse(Qw),
              ...Ft.wear
            })), [Qw, ew]),
            gw = (0, Dw.useRef)(Ew),
            nw = (0, Dw.useRef)(new Map),
            sw = (0, Dw.useCallback)((() => {
              const ww = jw.current;
              if (null !== ww)
                for (const Uw of yo.o) {
                  var Pw;
                  const Fw = null !== (Pw = gw.current[Uw]) && void 0 !== Pw ? Pw : (0, NK.e)(Uw);
                  nw.current.get(Uw) !== Fw && (nw.current.set(Uw, Fw), ww.setCosmetic(Uw, Fw))
                }
            }), []);
          (0, Dw.useEffect)((() => {
            if (!Lw && Uw) {
              if (!Pw) return tw.whenShown((() => function(ww) {
                let Pw, Uw = arguments.length > 1 && void 0 !== arguments[1] ? arguments[1] : Dt.e,
                  Fw = 0,
                  Dw = 0;
                const uw = () => {
                  const jw = Uw();
                  null !== jw ? (Dw ||= performance.now() + 9e4, Fw = jw ? Fw + 1 : 0, Fw >= 4 || performance.now() >= Dw ? ww() : Pw = setTimeout(uw, 500)) : 0 === Dw && ww()
                };
                return Pw = setTimeout(uw, 6e3), () => {
                  clearTimeout(Pw)
                }
              }((() => {
                Kw(!0)
              }))));
              Kw(!0)
            }
          }), [Lw, Uw, Pw, tw]), (0, Dw.useEffect)((() => {
            const Pw = ww.current;
            if (!Lw || null === Pw) return;
            const Uw = bK.e.openCharacter(Pw, "player");
            jw.current = Uw, Uw.setStill(!0), nw.current.clear(), sw(), Uw.setArmour(Kt(hw.gameBridge.latest("inventory").player));
            const Fw = (0, wt.r)();
            let Dw = !1;
            const uw = Uw.ready.then((() => {
              if (!Dw) return Promise.all(yo.o.map((ww => Uw.untilDrawn(ww))))
            }));
            let pw;
            const Kw = new Promise((ww => {
              pw = setTimeout(ww, 1e4)
            }));
            return Promise.race([uw, Kw]).catch((ww => {
              console.warn("[inventory-character] the character couldn't draw", ww)
            })).finally((() => {
              Fw(), Dw || ow(!0)
            })), () => {
              Dw = !0, clearTimeout(pw), Fw(), jw.current = null, Uw.close()
            }
          }), [Lw, ww, sw]), (0, Dw.useEffect)((() => {
            gw.current = Ew;
            const ww = jw.current;
            if (null === ww) return;
            if (sw(), !Pw) return void ww.setParked(pw);
            let Uw = requestAnimationFrame((() => {
              Uw = requestAnimationFrame((() => {
                ww.setParked(!1)
              }))
            }));
            return () => {
              cancelAnimationFrame(Uw)
            }
          }), [Pw, pw, Ew, sw]);
          const aw = null !== (uw = Ft.fps) && void 0 !== uw ? uw : Ut.d,
            Aw = "still" === aw ? null : aw,
            lw = null !== Aw && (Fw || (0, Ut.u)(Ew));
          return (0, Dw.useEffect)((() => {
            const ww = jw.current;
            if (!Lw || null === ww || !lw || null === Aw) return;
            ww.setStill(!1);
            const Uw = Pw && Aw > 0 ? (0, wt.r)(Aw) : void 0;
            return () => {
              null === Uw || void 0 === Uw || Uw(), ww.setStill(!0)
            }
          }), [Lw, Pw, lw, Aw]), (0, Dw.useEffect)((() => {
            const Pw = ww.current;
            if (!Lw || null === Pw) return;
            const Uw = new ResizeObserver((ww => {
              let [Pw] = ww;
              const {
                width: Uw,
                height: Fw
              } = Pw.contentRect;
              var Dw;
              Uw > 0 && Fw > 0 && (null === (Dw = jw.current) || void 0 === Dw || Dw.resize(Uw, Fw))
            }));
            return Uw.observe(Pw), () => {
              Uw.disconnect()
            }
          }), [Lw, ww]), {
            rig: jw,
            warmed: pw,
            wornNow: Ew
          }
        }(Uw, Lw, ow, tw),
        nw = Lw && !Ew;
      (0, Iw.c)("inventory", (ww => {
        var Pw;
        let {
          player: Uw
        } = ww;
        const Fw = Kt(Uw);
        null === (Pw = Qw.current) || void 0 === Pw || Pw.setArmour(Fw), ew((0, Ut.m)(Fw))
      }));
      const aw = Math.round(uw * Pt.b);
      return (0, Kw.jsx)("div", {
        ref: Uw,
        className: jw()("InventoryCharacter", {
          InventoryCharacterHidden: !Lw,
          InventoryCharacterLoading: nw
        }),
        style: {
          height: uw,
          width: aw,
          right: `calc(100% + ${Ut.h}px)`,
          top: pw
        },
        "aria-hidden": !0,
        children: nw && (0, Kw.jsx)(ut.g, {
          outfit: gw
        })
      })
    }

    function Kt(ww) {
      var Pw;
      return null !== (Pw = function(ww) {
        const Pw = Ft.armour;
        return null === Pw ? null : Uint32Array.from(jK.b, (Uw => {
          const Fw = ww(`${Pw.material} ${Uw}`);
          return void 0 === Fw ? 0 : Fw | Pw.tier << 16
        }))
      }(Gu.d)) && void 0 !== Pw ? Pw : (0, Ut.o)(ww, Gu.d)
    }
    const tt = new URLSearchParams(window.location.search).has("inventoryCharacter"),
      et = tt || "beside" === Pp.c.inventory_character_v1;
    const Qt = (0, Dw.memo)((function(ww) {
      var Pw;
      let {
        show: Uw,
        onOpen: Fw,
        onClose: uw,
        variation: pw
      } = ww;
      (0, CP.m)(), (0, CP.i)(Uw);
      const Lw = (0, Dw.useRef)(null),
        tw = (0, Dw.useRef)(null),
        ew = function(ww) {
          const [Pw, Uw] = (0, Dw.useState)(!0), [Fw, uw] = (0, Dw.useState)(!1), jw = (0, Dw.useRef)(null), pw = (0, Dw.useRef)(null), ow = (0, aw.n)("_shield"), Lw = (0, Dw.useRef)(null), Kw = (0, aw.n)("_health"), tw = (0, Dw.useRef)(null);

          function ew(ww) {
            const Pw = Date.now() + ww;
            Pw < pw.current || (Uw(!1), clearTimeout(jw.current), pw.current = Pw, jw.current = setTimeout((() => {
              Uw(!0)
            }), ww))
          }
          return (0, Dw.useEffect)((() => {
            ew(wL);
            const ww = No.b.subscribe("requestingPlayVideoAd", (() => {
              ew(wL)
            }));
            return () => {
              clearTimeout(jw.current), No.b.unsubscribe(ww)
            }
          }), []), (0, Dw.useEffect)((() => {
            (Lw.current > ow || tw.current > Kw) && ew(6e4), Lw.current = ow, tw.current = Kw
          }), [ow, Kw]), (0, Dw.useEffect)((() => {
            let Pw = null;
            return ww ? Pw = setTimeout((() => {
              uw(!0)
            }), 250) : uw(!1), () => {
              clearTimeout(Pw)
            }
          }), [ww]), Pw && Fw
        }(Uw);
      (0, ow.m)(Jo.c, null);
      const Qw = (0, Jo.i)(),
        Ew = Qw.some((ww => ww.panel)),
        {
          userContext: gw
        } = (0, Ww.b)(),
        nw = (0, Iw.h)("inventory", (ww => {
          const Pw = ww.chest;
          return null !== Pw && (wK(Pw.numSlots) || DK(Pw, gw.whamm))
        })),
        Aw = XK(Uw),
        lw = (0, Io.c)(Uw && Aw),
        dw = XK(Uw);
      (0, Dw.useEffect)((() => {
        Uw && (tt || (0, Pp.l)("inventory_character_v1"), (0, YP.d)())
      }), [Uw]);
      const [Hw, qw] = (0, Dw.useState)([]), Mw = (0, Dw.useCallback)((ww => {
        qw((Pw => Pw.filter((Pw => Pw.id !== ww))))
      }), []), mw = (0, Dw.useRef)(null), fw = (0, Dw.useRef)(0), Bw = (0, Dw.useCallback)((() => {
        mw.current && (fw.current = mw.current.scrollTop), uw()
      }), [uw]), zw = (0, Tw.j)(), Yw = (0, aw.n)("inventoryItemsMoveable") && !zw, Sw = (0, aw.n)("canCraft"), {
        clientEscMenuOptions: iw
      } = (0, sw.p)(["clientEscMenuOptions"]), kw = (0, Dw.useRef)(null);
      kw.current || (kw.current = new RK(hw.gameBridge.latest("inventory").player));
      const xw = kw.current,
        {
          draggedDomRef: Gw,
          draggedInfoRef: vw,
          specialItemRef: Cw,
          hoverInfoDomRef: yw,
          longHoldSplitInfoRef: Rw,
          currHoveredIdx: Ow,
          currHoveredDisplayInfo: Vw,
          displayDraggedItemName: rw,
          forceRerenderIfVisible: bw,
          removeDraggedInfoRef: wP,
          checkDraggedItemConsistencyWithInven: PP,
          refreshDraggedAttributes: UP,
          swapSlots: FP,
          getPointerDownForIdx: DP,
          getPointerUpForIdx: uP,
          getSetHovering: jP,
          setCurrHoveredDisplayInfo: pP,
          moveFollowerTo: oP
        } = yK({
          show: Uw,
          close: Bw,
          canCraft: Sw,
          variation: pw,
          inventoryItemsMoveable: Yw,
          setCraftFlyAnims: qw
        });
      (0, Dw.useEffect)((() => {
        const ww = !Uw && null !== hw.gameBridge.latest("inventory").chest;
        if (ww && hw.gameBridge.send("closeChest", null), Uw || (xw.clearMarks(), jP(null)(!1)), ww) {
          Xo.soundManager.play("chestClose", 1).rate(.8 + .4 * Math.random())
        }
      }), [Uw]), (0, Iw.c)("chestToggled", (ww => {
        if (ww ? Fw() : Uw && Bw(), ww) {
          Xo.soundManager.play("chestOpen", 1).rate(.8 + .4 * Math.random())
        }
      }));
      const KP = (0, Zw.h)(),
        eP = (0, Dw.useRef)(!1);
      (0, Iw.c)("inventory", (ww => {
        let {
          player: Pw
        } = ww;
        const Fw = (0, Tw.c)();
        var Dw, uw, jw;
        (Fw && !eP.current && xw.clearMarks(), xw.update(Pw, !Uw && KP.shown && !Fw && !eP.current), eP.current = Fw, Cw.current) && (Cw.current = (uw = Cw.current, jw = null !== (Dw = Pw[Cw.current.idx]) && void 0 !== Dw ? Dw : null, HK(uw, jw) ? (uw.attributes = jw.attributes, null !== jw.amount && uw.amount > jw.amount && (uw.amount = jw.amount), uw) : null));
        UP(), null !== Ow && jP(Ow)(!0), bw()
      })), (0, Dw.useEffect)((() => (hw.gameBridge.send("setInventoryOpen", Uw), () => {
        hw.gameBridge.send("setInventoryOpen", !1)
      })), [Uw]);
      const QP = (ww, Pw) => {
        if (zw) return;
        if (ww === Xw) return void(ww => {
          const Pw = Cw.current;
          if (!Pw || null === (0, Nw.i)(hw.gameBridge.latest("inventory"), Pw.idx)) return;
          const Uw = ww ? Math.max(Pw.amount, 1) : 1,
            Fw = Pw.amount - Uw;
          if (!hw.gameBridge.send("removeInventoryItem", {
              slot: Pw.idx,
              amount: Uw,
              drop: !0
            })) return;
          const Dw = Cw.current;
          Dw && (Dw.amount = Math.min(Dw.amount, Fw), Dw.amount <= 0 && (Cw.current = null)), bw()
        })(Pw);
        const Uw = null === ww ? null : (0, Nw.i)(hw.gameBridge.latest("inventory"), ww);
        if (null !== Uw) {
          var Fw, Dw, uw;
          const jw = Pw && null !== (Fw = Uw.amount) && void 0 !== Fw ? Fw : 1;
          hw.gameBridge.send("removeInventoryItem", {
            slot: ww,
            amount: jw,
            drop: !0
          }), ww === (null === (Dw = vw.current) || void 0 === Dw ? void 0 : Dw.idx) && (vw.current.amount -= jw, vw.current.amount <= 0 && wP(), bw()), ww === (null === (uw = Cw.current) || void 0 === uw ? void 0 : uw.idx) && (Cw.current = null, bw())
        }
      };
      (0, Iw.c)("inventoryDropRequested", (ww => {
        Uw && Ow !== Xw && QP(Ow, ww)
      }));
      const hP = (ww, Pw) => {
        if (!Yw) return;
        let Uw = Pw;
        if (Pw === Xw) {
          if (!Cw.current) return;
          Uw = Cw.current.idx
        }
        const Fw = FP(ww, Uw);
        if (Fw && vw.current && (vw.current.idx === Uw ? vw.current.idx = ww : vw.current.idx === ww && (vw.current.idx = Uw)), Fw && Pw === Xw) {
          const ww = (0, Nw.i)(hw.gameBridge.latest("inventory"), Uw);
          Cw.current = ww ? {
            idx: Uw,
            name: ww.name,
            attributes: ww.attributes,
            amount: (0, Nw.b)(ww)
          } : null
        }
        bw()
      };
      (0, Iw.c)("numberKeyPressed", (ww => {
        null !== Ow && Uw && hP(ww - 1, Ow)
      })), (0, Dw.useEffect)((() => {
        Uw || (Cw.current = null, wP(), pP(null))
      }), [Uw, wP, pP, Cw]), (0, Dw.useEffect)((() => {
        zw && (Cw.current = null, wP())
      }), [zw, wP, Cw]);
      const EP = Cw.current;
      (0, Dw.useEffect)((() => {
        Ow === Xw && jP(Xw)(!0)
      }), [EP, Ow, jP]);
      const ZP = () => {
        PP(), UP(), bw()
      };
      (0, Iw.c)("chestRefreshed", ZP), (0, Iw.c)("inventorySynced", ZP);
      const [gP, WP] = (0, Dw.useState)(new Map), nP = null !== (Pw = gP.get(pw)) && void 0 !== Pw ? Pw : null, sP = (ww, Pw) => {
        WP((Uw => {
          const Fw = Uw.get(ww);
          return Fw && Fw.name === Pw.name && Fw.ij === Pw.ij ? Uw : new Map(Uw).set(ww, Pw)
        }))
      };
      (0, ow.i)("craftingRecipesEdited", (() => {
        bw()
      })), (0, ow.i)(HL.d, (ww => {
        let {
          variation: Pw,
          itemName: Uw
        } = ww;
        sP(Pw, {
          name: Uw,
          ij: 0
        })
      }));
      const [aP, AP] = (0, Dw.useState)(null), [lP, dP] = (0, Dw.useState)(null);
      (0, Iw.c)("enchantingTableOpened", (ww => {
        let {
          position: Pw,
          blockName: Uw
        } = ww;
        AP(Pw), dP(Uw)
      }));
      const [HP, qP] = (0, Dw.useState)(""), [MP, mP] = (0, Dw.useState)(null);
      (0, Dw.useEffect)((() => {
        Uw && mw.current && (mw.current.scrollTop = fw.current)
      }), [Uw]);
      return IK({
        show: Uw,
        itemsMoveable: Yw,
        draggedInfoRef: vw,
        specialItemRef: Cw
      }), cK({
        show: Uw,
        close: Bw,
        draggedInfoRef: vw,
        specialItemRef: Cw,
        getPointerDownForIdx: DP,
        getPointerUpForIdx: uP,
        getSetHovering: jP,
        moveFollowerTo: oP,
        removeDraggedInfoRef: wP,
        dropFromIdx: QP,
        swapWithHotbar: hP
      }), (0, Dw.useEffect)((() => {
        GP({
          draggedInfo: vw.current,
          specialItemInfo: Cw.current,
          setHovered: jP,
          pointerDown: DP,
          pointerUp: uP,
          variation: Sw ? pw : void 0,
          craftFlyAnims: Hw
        })
      })), (0, Dw.useEffect)((() => vP), []), (0, Kw.jsxs)(qD.c, {
        show: Uw,
        style: {
          touchAction: Uw ? "none" : void 0
        },
        children: [vw.current && (0, Kw.jsx)(PL, {
          draggedInfo: vw.current,
          toAddRef: Gw
        }), vw.current && rw && (0, Kw.jsx)(UL, {
          className: "DraggedInvenItemName",
          displayInfo: CK(vw.current),
          domRef: null
        }), !vw.current && Vw && (0, Kw.jsx)(UL, {
          displayInfo: Vw,
          domRef: yw
        }), Rw.current && vw.current && (0, Kw.jsx)(FL, {
          info: Rw.current,
          draggedInfo: vw.current
        }), Hw.map((ww => (0, Kw.jsx)(tP, {
          anim: ww,
          onComplete: Mw
        }, ww.id))), (0, Kw.jsx)(sD.e, {
          show: Uw,
          className: "InventoryBackgroundScreen",
          globallyUniqueKey: "Inventory",
          close: Bw,
          togglePointerLock: !1,
          closeOnPressBackground: !1,
          preventContextMenu: !0,
          pointerDown: DP(-1),
          pointerUp: uP(-1),
          doGameplayStartStopOnShow: !0
        }), Aw && (0, Kw.jsxs)("div", {
          ref: lw,
          className: "EntireInventoryWrapper",
          children: [(0, Kw.jsx)("div", {
            ref: Lw,
            className: "InventoryAdOuter",
            children: (0, rD.m)() && (0, Kw.jsx)(lD.d, {
              info: {
                adType: "leaderboard",
                adId: 6,
                adAlias: "inventory"
              },
              sizeInfo: {
                parentRef: Lw
              },
              verticalAlign: "start",
              showing: Uw && ew,
              extraContrastBackgroundBox: "top",
              noFillShowBloxdAdProbability: 0,
              autoRefreshMode: "none"
            })
          }), (0, Kw.jsxs)("div", {
            className: "InventoryWrapper",
            children: [(0, Kw.jsxs)("div", {
              className: jw()("Inventory", {
                WithGameButtons: Qw.length > 0,
                WithPanelButtons: Ew,
                WideChestOpen: nw
              }),
              children: [(0, Kw.jsx)("div", {
                className: "InventoryFiller"
              }), (0, Kw.jsx)(ro, {
                show: Uw,
                buttons: Qw
              }), (0, Kw.jsxs)("div", {
                className: "InvenBody",
                children: [(0, Kw.jsx)(uK, {
                  variation: pw,
                  canCraft: Sw,
                  show: Uw,
                  creativeMounted: dw,
                  specialItemRef: Cw,
                  draggedInfo: vw.current,
                  getSetHovering: jP,
                  getPointerDownForIdx: DP,
                  getPointerUpForIdx: uP,
                  enchantingTablePosition: aP,
                  enchantingTableBlockName: lP,
                  selectedCraftable: nP,
                  dispatchSelectedCraftable: ww => {
                    sP(pw, ww)
                  },
                  creativeScrollDiv: mw,
                  creativeSearchVal: HP,
                  setCreativeSearchVal: qP,
                  creativeCategory: MP,
                  setCreativeCategory: mP,
                  onCraft: function(ww, Pw) {
                    let Uw = arguments.length > 2 && void 0 !== arguments[2] ? arguments[2] : [];
                    if (PP(), (ww || Uw.length > 0) && qw((Pw => {
                        const Fw = [...Pw],
                          Dw = Pw.filter((ww => "ingredient" === ww.kind)).length;
                        for (const ww of Uw.slice(0, Math.max(0, 24 - Dw))) Fw.push({
                          id: LP(),
                          ...ww,
                          to: ww.to
                        });
                        return ww && Fw.push({
                          id: LP(),
                          ...ww,
                          to: (0, Nw.d)(ww.gK)
                        }), Fw
                      })), null !== Pw && Yw) {
                      var Fw;
                      const ww = hw.gameBridge.latest("inventory");
                      (0, Jw.Gb)(null === (Fw = (0, Nw.i)(ww, Pw)) || void 0 === Fw ? void 0 : Fw.name) ? DP(Pw)({
                        button: 0,
                        shiftKey: !0
                      }): FP(Pw, ww.selectedSlot)
                    }
                  }
                }), (0, Kw.jsx)(eK, {
                  draggedInfo: vw.current,
                  specialItemInfo: Cw.current,
                  craftFlyAnims: Hw,
                  getSetHovering: jP,
                  getPointerDownForIdx: DP,
                  getPointerUpForIdx: uP,
                  variation: pw,
                  canCraft: Sw,
                  isNewSlot: ww => iw.showNewItemIndicator && xw.isNew(ww)
                })]
              }), et && (0, Kw.jsx)(Lt, {
                show: Uw && !zw
              })]
            }), (0, Kw.jsx)("div", {
              className: "InventoryAdOuter",
              children: (0, Kw.jsx)("div", {
                ref: tw,
                className: "InventoryAd",
                children: (0, Kw.jsx)("div", {
                  className: "InventoryAdInner"
                })
              })
            })]
          })]
        })]
      })
    }));
    var ht = Uw(1927);
    const Et = (0, Dw.memo)((function(ww) {
      let {
        show: Pw,
        onOpen: Uw,
        onClose: Fw
      } = ww;
      const uw = (0, Dw.useRef)(0),
        jw = () => (0, ht.j)() && !(0, ht.s)() && uw.current <= 2;
      Pw = jw() && Pw;
      const pw = () => {
        uw.current++, Fw()
      };
      (0, ow.i)("ctrlCrouchWithoutFullscreen", (() => {
        jw() && Uw()
      })), (0, ow.i)("displaymodeFullscreenChange", (ww => {
        Pw && ww && pw()
      }));
      const Lw = "crazygames" === YD.siteUsed;
      return (0, Kw.jsx)(sD.e, {
        close: pw,
        escDoesExit: !0,
        show: Pw,
        togglePointerLock: !1,
        globallyUniqueKey: "CantCtrlCrouchIfNotFullscreenComp",
        children: (0, Kw.jsxs)(AD.d, {
          level: 3,
          surface: "page",
          className: "CantCtrlCrouchIfNotFullscreenComp SmallTextBold",
          children: [(0, Kw.jsx)("div", {
            className: "CantCtrlCrouchHeader",
            children: "Go fullscreen to crouch with ctrl"
          }), Lw && (0, Kw.jsx)("div", {
            className: "CantCtrlCrouchInstructions SmallTextLight",
            children: "Press the crazygames full screen button"
          }), (0, Kw.jsx)("div", {
            className: "CantCtrlCrouchSubtext SmallTextLight",
            children: "(Otherwise I can't stop CTRL+W closing the window!)"
          }), (0, Kw.jsxs)("div", {
            className: "CantCtrlCrouchButtonsContainer",
            children: [!Lw && (0, Kw.jsx)(dD.n, {
              className: "CantCtrlCrouchButtonWrapper",
              onClick: () => {
                (0, ht.w)(), pw()
              },
              children: (0, Kw.jsx)("div", {
                className: "CantCtrlCrouchButton",
                children: "Go Fullscreen"
              })
            }), (0, Kw.jsx)(dD.P, {
              className: "CantCtrlCrouchButtonWrapper",
              onClick: () => {
                pw()
              },
              children: (0, Kw.jsx)("div", {
                className: "CantCtrlCrouchButton",
                children: "Nevermind"
              })
            })]
          })]
        })
      })
    }));
    var Zt = Uw(5533),
      gt = Uw(5544),
      Wt = Uw(5367),
      nt = Uw(5488),
      st = Uw(6542),
      At = Uw(6545);

    function lt(ww, Pw) {
      return (0, nt.m)(!0, ww, Pw) ? () => {
        !async function(ww) {
          await Wt.b.refresh();
          const {
            data: Pw,
            failed: Uw
          } = Wt.b.getState();
          if (null === Pw || Uw) return;
          const Fw = Wt.b.getExclusion(ww);
          if ("blocked" === Fw) return;
          const Dw = null === Fw;
          YF.NotificationProvider.showCustomPopup({
            body: Pw => {
              const Uw = Uw => ({
                text: st.h[Uw].text,
                onClick: () => {
                  Pw(), (0, At.e)(Uw, ww, null)
                }
              });
              return (0, Kw.jsx)(rj.g, {
                title: Dw ? "socialBar:ignoreOrBlockAfterReport" : "socialBar:blockAfterReport",
                textOpts: {
                  title: {
                    playerName: ww
                  }
                },
                secondary: Dw ? Uw("ignore") : void 0,
                confirm: Uw("block"),
                cancel: {
                  text: "socialBar:notNow",
                  onClick: Pw
                },
                destructive: !0
              })
            },
            disableExitButton: !0,
            unlockPointerKey: "exclusionAfterReport"
          })
        }(ww)
      } : null
    }
    Uw(5540);
    const dt = (0, Dw.memo)((function(ww) {
      let {
        show: Pw,
        onOpen: Uw,
        onClose: Fw
      } = ww;
      const [uw, jw] = (0, Dw.useState)(""), [pw, Lw] = (0, Dw.useState)(""), [tw, ew] = (0, Dw.useState)(null), [Qw, Ew] = (0, Dw.useState)(null), Zw = (0, Iw.i)("hiddenPlayerNames"), gw = {
        kind: "worldCodeLine",
        onSubmit: (ww, Pw) => {
          Fw(), hw.gameBridge.send("reportWorldCodeChat", {
            chatMsgId: Qw,
            policy: ww,
            details: Pw
          })
        }
      }, Ww = {
        kind: "player",
        shownPlayerName: (0, cp.g)(uw, Zw),
        onSubmit: (ww, Pw) => {
          Fw(), (0, gt.d)({
            playerId: pw,
            playerName: uw,
            chatMsgId: Qw,
            policyId: ww,
            details: Pw,
            onAccepted: lt(uw, Zw)
          })
        }
      };
      return (0, ow.i)("OpenReportMenu", (ww => {
        let {
          playerEId: Pw,
          playerName: Fw,
          Uj: Dw,
          serverChatMsgId: uw
        } = ww;
        Lw(Pw), jw(Fw), ew(Dw), Ew(uw), Uw()
      })), (0, Kw.jsx)(sD.e, {
        show: Pw,
        close: Fw,
        padShowsHud: !0,
        togglePointerLock: !1,
        escDoesExit: !0,
        className: "ReportBackgroundScreen",
        globallyUniqueKey: "MakeReportComponent",
        children: (0, Kw.jsx)(AD.d, {
          level: 3,
          size: "large",
          surface: "panel",
          className: "ReportPanel",
          children: Pw && (0, Kw.jsx)(Zt.c, {
            reported: null === pw ? gw : Ww,
            chatMessage: tw,
            inGame: !0,
            onCancel: Fw
          })
        })
      })
    }));
    var Ht = Uw(41555),
      qt = Uw(5538);
    const Mt = {
        playerGone: "report:reportKeyPlayerGone",
        rateLimited: "report:reportKeyRateLimited",
        timedOut: "report:reportKeyTimedOut"
      },
      mt = (0, Dw.memo)((function(ww) {
        var Pw, Uw;
        let {
          show: Fw,
          onOpen: uw,
          onClose: jw
        } = ww;
        const {
          t: pw
        } = (0, lw.F)(), [Lw, tw] = (0, Dw.useState)(null), [ew, Qw] = (0, Dw.useState)(0);
        (0, ow.i)("OpenDiscordReportBox", (ww => {
          hw.gameBridge.send("requestDiscordReportKey", ww), tw(null), Qw(0), uw()
        })), (0, ow.i)("setDiscordReportKey", tw);
        const Ew = Fw && null === Lw;
        (0, Dw.useEffect)((() => {
          if (!Ew) return;
          const ww = setTimeout((() => {
            console.warn("No answer to a Discord report key request within 10000 ms"), tw({
              zU: null,
              YU: "timedOut"
            })
          }), 1e4);
          return () => {
            clearTimeout(ww)
          }
        }), [Ew]);
        const Zw = null !== (Pw = null === Lw || void 0 === Lw ? void 0 : Lw.zU) && void 0 !== Pw ? Pw : null,
          gw = null !== (Uw = null === Lw || void 0 === Lw ? void 0 : Lw.YU) && void 0 !== Uw ? Uw : null;
        return (0, Kw.jsx)(sD.e, {
          show: Fw,
          close: jw,
          padShowsHud: !0,
          togglePointerLock: !1,
          escDoesExit: !0,
          className: "ReportBackgroundScreen",
          globallyUniqueKey: "MakeDiscordReportComponent",
          children: (0, Kw.jsx)(AD.d, {
            level: 3,
            size: "large",
            surface: "panel",
            className: "ReportPanel",
            children: (0, Kw.jsxs)(rj.g, {
              className: "ReportKeyBox",
              title: "report:discordReportTitle",
              subtitle: null === gw ? "report:discordReportDescription" : void 0,
              confirm: null === gw ? {
                text: "report:openDiscord",
                onClick: () => {
                  window.open(Ht.b, "_blank", "noreferrer")
                },
                padMouseOnly: !0
              } : void 0,
              cancel: {
                text: null === gw ? "general:cancel" : "general:ok",
                onClick: jw
              },
              padStartsOn: "cancel",
              children: [null !== gw && (0, Kw.jsx)(qt.d, {
                children: pw(Mt[gw])
              }), null === gw && (0, Kw.jsxs)("div", {
                className: "ReportKeyRow",
                children: [(0, Kw.jsx)(AD.d, {
                  level: 2,
                  surface: "input",
                  className: "ReportKeyInner",
                  children: null !== Zw && void 0 !== Zw ? Zw : pw("report:loadingReportKey")
                }), (0, Kw.jsx)(dD.g, {
                  className: "ReportKeyCopyButton",
                  onClick: () => {
                    navigator.clipboard.writeText(Zw).catch((ww => {
                      console.error("Failed to copy report key:", ww)
                    })), Qw(Date.now())
                  },
                  disabled: Date.now() - ew < 1e3 || !Zw,
                  children: Date.now() - ew < 1e3 ? pw("general:copied") : pw("general:copy")
                })]
              })]
            })
          })
        })
      })),
      ft = {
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
      Bt = (0, Dw.memo)((function(ww) {
        let {
          show: Pw,
          onOpen: Uw,
          onClose: Fw
        } = ww;
        const [uw, jw] = (0, Dw.useState)(null), pw = (0, Dw.useRef)(0), Lw = (0, Dw.useRef)(null), {
          t: tw
        } = (0, lw.F)();
        (0, ow.i)("EditCustomLobbyBlock", (ww => {
          let {
            pos: Pw
          } = ww;
          jw(Pw), null !== Pw && Uw(), Lw.current.scrollTo(0, pw.current)
        }));
        const ew = ww => {
          hw.gameBridge.send("setCustomLobbyBlock", {
            pos: uw,
            blockName: ww
          }), Fw()
        };
        return (0, Kw.jsx)(sD.e, {
          className: "CustomLobbyBlockEditorOuter",
          close: Fw,
          escDoesExit: !0,
          show: Pw,
          togglePointerLock: !1,
          globallyUniqueKey: "CustomLobbyBlockEditor",
          children: (0, Kw.jsx)("div", {
            className: "CustomLobbyBlockEditor",
            ref: Lw,
            onScroll: () => {
              pw.current = Lw.current.scrollTop
            },
            children: (0, Kw.jsx)("div", {
              className: "CustomLobbyBlockGameContainer",
              children: Object.entries(ft).map((ww => {
                let [Pw, Uw] = ww;
                return (0, Kw.jsxs)("div", {
                  className: "CustomLobbyBlockGame",
                  children: [(0, Kw.jsx)("h2", {
                    className: "CustomLobbyBlockGameTitle",
                    children: tw(Pw)
                  }), (0, Kw.jsx)(AD.d, {
                    level: 2,
                    className: "CustomLobbyBlockCategoryContainer",
                    children: Object.entries(Uw).map((ww => {
                      let [Pw, {
                        tooltip: Uw,
                        blocks: Fw
                      }] = ww;
                      return (0, Kw.jsxs)("div", {
                        className: "CustomLobbyBlockCategory",
                        children: [(0, Kw.jsxs)("h3", {
                          className: "CustomLobbyBlockCategoryTitle",
                          children: [tw(Pw), (0, Kw.jsx)(kw.b, {
                            hoverInfo: tw(Uw),
                            className: "CustomLobbyBlockTooltip"
                          })]
                        }), (0, Kw.jsx)("div", {
                          className: "CustonLobbyBlockContainer",
                          children: Fw.map((ww => (0, Kw.jsx)(zt, {
                            blockName: ww,
                            selectBlock: ew
                          }, ww)))
                        })]
                      }, Pw)
                    }))
                  })]
                }, Pw)
              }))
            })
          })
        })
      })),
      zt = (0, Dw.memo)((function(ww) {
        var Pw;
        let {
          blockName: Uw,
          selectBlock: Fw
        } = ww;
        const Dw = (0, Gu.d)(Uw),
          uw = null !== (Pw = void 0 === Dw ? void 0 : (0, vu.displayNameOf)(Dw)) && void 0 !== Pw ? Pw : Uw,
          jw = void 0 === Dw ? void 0 : (0, vu.descriptionOf)(Dw);
        return (0, Kw.jsx)(kw.f, {
          tooltipInner: (0, Kw.jsxs)("div", {
            className: "CustomLobbyBlockNameTooltip",
            children: [(0, Kw.jsx)("div", {
              className: "CustomLobbyBlockName",
              children: (0, Kw.jsx)(Lw.d, {
                text: uw
              })
            }), jw && (0, Kw.jsx)("div", {
              className: "CustomLobbyBlockDescription",
              children: (0, Kw.jsx)(Lw.d, {
                text: jw
              })
            })]
          }),
          children: (0, Kw.jsx)(AD.d, {
            level: 3,
            surface: "raised",
            className: "CustomLobbyBlockButton",
            onClick: () => Fw(Uw),
            children: (0, Kw.jsx)(Sw.e, {
              itemName: Uw,
              amount: 1
            })
          })
        }, Uw)
      }));
    var Yt = Uw(4e3);

    function St() {
      const ww = (0, Iw.i)("itemInfo");
      return (0, Dw.useMemo)((() => function(ww) {
        return {
          getDefaultItemStat(Pw, Uw) {
            var Fw;
            const Dw = ww[Pw];
            return "description" === Uw ? null === Dw || void 0 === Dw ? void 0 : Dw.description : null !== (Fw = null === Dw || void 0 === Dw ? void 0 : Dw.displayName) && void 0 !== Fw ? Fw : Pw
          }
        }
      }(ww)), [ww])
    }
    const it = (0, Dw.memo)((function(ww) {
        var Pw, Uw, Fw, uw, pw, Lw, tw, ew, Qw, hw, Ew, Zw, gw, Ww, nw, sw, aw, Aw, dw, Hw, qw, Mw, mw;
        let {
          togglePointerLock: fw,
          show: Bw,
          onOpen: zw,
          onClose: Yw
        } = ww;
        const {
          t: iw
        } = (0, lw.F)(), Gw = St(), vw = (0, Dw.useRef)(null), yw = (0, Dw.useRef)(Yt.c.MobHungerLevel.Hungry), Rw = (0, Dw.useRef)(null), Ow = (0, Cw.e)(), Tw = (0, Dw.useRef)(null), Jw = (0, Dw.useRef)(null), Vw = vw.current;
        (0, Dw.useEffect)((() => {
          if (!Bw) return;
          const ww = bK.e.openPet(Tw.current);
          return Jw.current = ww, () => {
            ww.close(), Jw.current = null
          }
        }), [Bw]), (0, Dw.useEffect)((() => {
          Bw && Vw && Jw.current.show(function(ww) {
            var Pw;
            let {
              mobType: Uw,
              mobSettings: Fw
            } = ww;
            return {
              mobType: Uw,
              variation: null !== (Pw = Fw.variation) && void 0 !== Pw ? Pw : "default",
              metaInfo: Fw.metaInfo,
              tamed: !(0, hP.C)(Fw.ownerDbId)
            }
          }(Vw))
        }), [Bw, Vw]), (0, Dw.useEffect)((() => {
          const ww = () => {
            var ww;
            const Pw = Yt.c.getMobHungerLevel(null === (ww = vw.current) || void 0 === ww ? void 0 : ww.mobSettings.petInfo.lastFedAt);
            if (Pw !== yw.current && (yw.current = Pw, Ow()), Rw.current) {
              var Uw;
              const ww = Date.now(),
                Pw = Yt.c.getNextStateAt(null === (Uw = vw.current) || void 0 === Uw ? void 0 : Uw.mobSettings.petInfo.lastFedAt);
              let Fw = Math.floor((Pw - ww) / 1e3),
                Dw = "";
              if (Fw > 3600) {
                Dw += Math.floor(Fw / 60 / 60).toString().padStart(2, "0"), Dw += ":", Fw %= 3600
              }
              const uw = Fw % 60;
              Dw += Math.floor(Fw / 60).toString().padStart(2, "0"), Dw += ":", Dw += uw.toString().padStart(2, "0"), Rw.current.textContent = Dw
            }
          };
          ww();
          const Pw = setInterval(ww, 250);
          return () => {
            clearInterval(Pw)
          }
        }), [Vw, Ow]), (0, ow.i)("showPetUi", (ww => {
          let {
            mobType: Pw,
            mobSettings: Uw
          } = ww;
          vw.current = {
            mobType: Pw,
            mobSettings: Uw
          }, Bw || zw()
        }));
        const rw = null === (Pw = vw.current) || void 0 === Pw ? void 0 : Pw.mobSettings.health,
          Iw = null === (Uw = vw.current) || void 0 === Uw ? void 0 : Uw.mobSettings.maxHealth,
          Xw = Yt.c.getFriendshipLevelInfo(null !== (Fw = null === (uw = vw.current) || void 0 === uw ? void 0 : uw.mobSettings.petInfo.friendshipPoints) && void 0 !== Fw ? Fw : 0);
        return (0, Kw.jsx)(sD.e, {
          className: "PetUIOuter",
          close: Yw,
          escDoesExit: !0,
          show: Bw,
          togglePointerLock: fw,
          forcePointerUnlock: Bw,
          globallyUniqueKey: "PetUI",
          children: (0, Kw.jsx)("div", {
            className: "PetUI",
            children: (0, Kw.jsxs)("div", {
              className: "PetUIContainer",
              children: [(0, Kw.jsxs)("div", {
                className: "PetUILeftSideContainer",
                children: [(0, Kw.jsx)("div", {
                  className: "PetUITitle",
                  children: null !== (pw = null === (Lw = vw.current) || void 0 === Lw ? void 0 : Lw.mobSettings.name) && void 0 !== pw ? pw : "Your Pet"
                }), (0, Kw.jsx)("div", {
                  className: "PetUICanvasContainer",
                  ref: Tw
                })]
              }), (0, Kw.jsxs)("div", {
                className: "PetUIInformation",
                children: [!(0, hP.C)(null === (tw = vw.current) || void 0 === tw ? void 0 : tw.mobSettings.petInfo.friendshipPoints) && (0, Kw.jsxs)("div", {
                  className: "PetUIFriendshipPoints",
                  children: [(0, Kw.jsx)("div", {
                    className: "PetUIFriendshipPointsTitle",
                    children: iw("mobAiPlugin:friendshipTitle")
                  }), (0, Kw.jsx)("div", {
                    className: "PetUIFriendshipHearts",
                    children: Yt.c.getIconsFromFriendshipPoints(null !== (ew = vw.current.mobSettings.petInfo.friendshipPoints) && void 0 !== ew ? ew : 0).map(((ww, Pw) => (0, Kw.jsx)("div", {
                      className: "PetUIFriendshipHeart",
                      children: (0, Kw.jsx)(Sw.e, {
                        itemName: ww,
                        amount: 1
                      })
                    }, Pw)))
                  }), (0, Kw.jsx)("div", {
                    className: "PetUIFriendshipBar",
                    children: (0, Kw.jsxs)("div", {
                      className: "PetUIFriendshipBarBackground",
                      children: [(0, Kw.jsx)("div", {
                        className: "PetUIFriendshipBarForeground",
                        style: {
                          transform: `scaleX(${Xw.totalPointsForNextLevel>0?Math.max(Xw.pointsIntoCurrentLevel/Xw.totalPointsForNextLevel,0):1})`,
                          transformOrigin: "left center"
                        }
                      }), (0, Kw.jsx)("div", {
                        className: "PetUIFriendshipBarText",
                        children: Yt.c.getFriendshipBarText(Xw)
                      })]
                    })
                  })]
                }), (0, Kw.jsxs)("div", {
                  className: "PetUIHungry",
                  children: [(0, Kw.jsx)("div", {
                    className: "PetUIHungryTitle",
                    children: iw("mobAiPlugin:hungerTitle")
                  }), (0, Kw.jsx)("div", {
                    className: "PetUIHungryCurrent",
                    children: Yt.c.hungerLevelIcons[yw.current].map(((ww, Pw) => (0, Kw.jsx)("div", {
                      className: "PetUIHungryIcon",
                      children: (0, Kw.jsx)(Sw.e, {
                        itemName: ww,
                        amount: 1
                      })
                    }, Pw)))
                  }), (0, Kw.jsxs)("div", {
                    className: "PetUIHungryLevel",
                    children: [iw(Yt.c.hungerLevelTranslations[yw.current].translationKey), yw.current !== Yt.c.MobHungerLevel.Starving && !(0, hP.C)(null === (Qw = vw.current) || void 0 === Qw ? void 0 : Qw.mobSettings.petInfo.lastFedAt) && (0, Kw.jsxs)("div", {
                      className: "PetUIHungryNext",
                      children: [iw("mobAiPlugin:nextFeedIn", {
                        state: iw(Yt.c.hungerLevelTranslations[yw.current + 1].translationKey)
                      }), ":", " ", (0, Kw.jsx)("span", {
                        ref: Rw
                      })]
                    })]
                  })]
                }), (0, Kw.jsx)(kw.f, {
                  delayShow: 0,
                  delayHide: 0,
                  tooltipInner: (0, Kw.jsx)("div", {
                    className: "PetUIQuickStatsTooltip",
                    children: iw("mobAiPlugin:healthTooltip")
                  }),
                  children: (0, Kw.jsxs)("div", {
                    className: jw()("PetUIQuickStatsItem", {
                      Disabled: (0, hP.C)(rw) || (0, hP.C)(Iw)
                    }),
                    children: [(0, Kw.jsx)("div", {
                      className: "PetUIQuickStatsIcon",
                      children: (0, Kw.jsx)(Sw.e, {
                        itemName: "Health",
                        amount: 1
                      })
                    }), (0, Kw.jsx)("div", {
                      className: "PetUIQuickStatsValue",
                      children: (0, hP.C)(rw) || (0, hP.C)(Iw) ? "" : (0, Kw.jsxs)(Kw.Fragment, {
                        children: [Math.ceil(rw), (0, Kw.jsxs)("span", {
                          className: "PetUIQuickStatsValueMax",
                          children: ["/", Math.ceil(Iw)]
                        })]
                      })
                    })]
                  })
                }), (0, Kw.jsx)(kw.f, {
                  delayShow: 0,
                  delayHide: 0,
                  tooltipInner: (0, Kw.jsx)("div", {
                    className: "PetUIQuickStatsTooltip",
                    children: iw("mobAiPlugin:attackDamageTooltip")
                  }),
                  children: (0, Kw.jsxs)("div", {
                    className: jw()("PetUIQuickStatsItem", {
                      Disabled: (0, hP.C)(null === (hw = vw.current) || void 0 === hw ? void 0 : hw.mobSettings.attackDamage) || vw.current.mobSettings.attackDamage <= 0
                    }),
                    children: [(0, Kw.jsx)("div", {
                      className: "PetUIQuickStatsIcon",
                      children: (0, Kw.jsx)(Sw.e, {
                        itemName: "Iron Sword",
                        amount: 1
                      })
                    }), (0, Kw.jsx)("div", {
                      className: "PetUIQuickStatsValue",
                      children: (null === (Ew = vw.current) || void 0 === Ew ? void 0 : Ew.mobSettings.attackDamage) || ""
                    })]
                  })
                }), (0, Kw.jsx)(kw.f, {
                  delayShow: 0,
                  delayHide: 0,
                  tooltipInner: (0, Kw.jsx)("div", {
                    className: "PetUIQuickStatsTooltip",
                    children: iw("mobAiPlugin:secondaryAttackDamageTooltip")
                  }),
                  children: (0, Kw.jsxs)("div", {
                    className: jw()("PetUIQuickStatsItem", {
                      Disabled: (0, hP.C)(null === (Zw = vw.current) || void 0 === Zw ? void 0 : Zw.mobSettings.secondaryAttackDamage) || vw.current.mobSettings.secondaryAttackDamage <= 0
                    }),
                    children: [(0, Kw.jsx)("div", {
                      className: "PetUIQuickStatsIcon",
                      children: (0, Kw.jsx)(Sw.e, {
                        itemName: "Stone Crossbow",
                        amount: 1
                      })
                    }), (0, Kw.jsx)("div", {
                      className: "PetUIQuickStatsValue",
                      children: (null === (gw = vw.current) || void 0 === gw ? void 0 : gw.mobSettings.secondaryAttackDamage) || ""
                    })]
                  })
                }), (0, Kw.jsx)(kw.f, {
                  delayShow: 0,
                  delayHide: 0,
                  tooltipInner: (0, Kw.jsx)("div", {
                    className: "PetUIQuickStatsTooltip",
                    children: iw("mobAiPlugin:speedTooltip")
                  }),
                  children: (0, Kw.jsxs)("div", {
                    className: jw()("PetUIQuickStatsItem", {
                      Disabled: (0, hP.C)(null === (Ww = vw.current) || void 0 === Ww ? void 0 : Ww.mobSettings.baseRunningSpeed)
                    }),
                    children: [(0, Kw.jsx)("div", {
                      className: "PetUIQuickStatsIcon",
                      children: (0, Kw.jsx)(Sw.e, {
                        itemName: "Speed",
                        amount: 1
                      })
                    }), (0, Kw.jsx)("div", {
                      className: "PetUIQuickStatsValue",
                      children: null !== (nw = null === (sw = vw.current) || void 0 === sw || null === (aw = sw.mobSettings.baseRunningSpeed) || void 0 === aw ? void 0 : aw.toFixed(2)) && void 0 !== nw ? nw : ""
                    })]
                  })
                }), (0, Kw.jsx)(kw.f, {
                  delayShow: 0,
                  delayHide: 0,
                  tooltipInner: (0, Kw.jsx)("div", {
                    className: "PetUIQuickStatsTooltip",
                    children: iw("mobAiPlugin:saddledTooltip")
                  }),
                  children: (0, Kw.jsxs)("div", {
                    className: jw()("PetUIQuickStatsItem", {
                      Disabled: "Saddled" !== (null === (Aw = vw.current) || void 0 === Aw ? void 0 : Aw.mobSettings.metaInfo)
                    }),
                    children: [(0, Kw.jsx)("div", {
                      className: "PetUIQuickStatsIcon",
                      children: (0, Kw.jsx)(Sw.e, {
                        itemName: "Saddle",
                        amount: 1
                      })
                    }), (0, Kw.jsx)("div", {
                      className: "PetUIQuickStatsValue",
                      children: "Saddled" === (null === (dw = vw.current) || void 0 === dw ? void 0 : dw.mobSettings.metaInfo) ? (0, Kw.jsx)(xw.b, {
                        name: "check"
                      }) : ""
                    })]
                  })
                }), !(0, hP.C)(null === (Hw = vw.current) || void 0 === Hw ? void 0 : Hw.mobSettings.tameInfo) && (0, Kw.jsxs)(Kw.Fragment, {
                  children: [(0, Kw.jsxs)("div", {
                    className: "PetUIFood",
                    children: [(0, Kw.jsxs)("div", {
                      className: "PetUIFoodSection",
                      children: [(0, Kw.jsx)("div", {
                        className: "PetUIFoodTitle",
                        children: (0, Kw.jsx)(xt, {
                          icon: "Pixelated Heart",
                          displayName: {
                            translationKey: "mobAiPlugin:superlikedFoodTitle"
                          },
                          description: null,
                          tintColor: Yt.c.feedTextColours[Yt.c.MobFoodType.Superliked],
                          className: "PetUIFoodTitleIcon"
                        })
                      }), (0, Kw.jsx)("div", {
                        className: "PetUIFoodItems",
                        children: (0, Kw.jsx)("div", {
                          className: "PetUIFoodItem",
                          children: vw.current.mobSettings.petInfo.superlikedFoodKnown ? (0, Kw.jsx)(kt, {
                            food: vw.current.mobSettings.petInfo.superlikedFood
                          }) : (0, Kw.jsx)(xt, {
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
                    }), (0, Kw.jsxs)("div", {
                      className: "PetUIFoodSection",
                      children: [(0, Kw.jsx)("div", {
                        className: "PetUIFoodTitle",
                        children: (0, Kw.jsx)(xt, {
                          icon: "Pixelated Heart",
                          displayName: {
                            translationKey: "mobAiPlugin:likedFoodTitle"
                          },
                          description: null,
                          tintColor: Yt.c.feedTextColours[Yt.c.MobFoodType.Liked],
                          className: "PetUIFoodTitleIcon"
                        })
                      }), (0, Kw.jsx)("div", {
                        className: "PetUIFoodItems",
                        children: null === (qw = vw.current.mobSettings.tameInfo.likedFoods) || void 0 === qw ? void 0 : qw.filter((ww => !vw.current.mobSettings.petInfo.superlikedFoodKnown || ww !== vw.current.mobSettings.petInfo.superlikedFood)).map((ww => (0, Kw.jsx)(kt, {
                          food: ww
                        }, ww)))
                      })]
                    }), (0, Kw.jsxs)("div", {
                      className: "PetUIFoodSection",
                      children: [(0, Kw.jsx)("div", {
                        className: "PetUIFoodTitle",
                        children: (0, Kw.jsx)(xt, {
                          icon: "Pixelated Heart",
                          displayName: {
                            translationKey: "mobAiPlugin:neutralFoodTitle"
                          },
                          description: null,
                          tintColor: Yt.c.feedTextColours[Yt.c.MobFoodType.Neutral],
                          className: "PetUIFoodTitleIcon"
                        })
                      }), (0, Kw.jsx)("div", {
                        className: "PetUIFoodItems",
                        children: null === (Mw = vw.current.mobSettings.tameInfo.neutralFoods) || void 0 === Mw ? void 0 : Mw.map((ww => (0, Kw.jsx)(kt, {
                          food: ww
                        }, ww)))
                      })]
                    }), (0, Kw.jsxs)("div", {
                      className: "PetUIFoodSection",
                      children: [(0, Kw.jsx)("div", {
                        className: "PetUIFoodTitle",
                        children: (0, Kw.jsx)(xt, {
                          icon: "Pixelated Heart",
                          displayName: {
                            translationKey: "mobAiPlugin:dislikedFoodTitle"
                          },
                          description: null,
                          tintColor: Yt.c.feedTextColours[Yt.c.MobFoodType.Disliked],
                          className: "PetUIFoodTitleIcon"
                        })
                      }), (0, Kw.jsx)("div", {
                        className: "PetUIFoodItems",
                        children: null === (mw = vw.current.mobSettings.tameInfo.dislikedFoods) || void 0 === mw ? void 0 : mw.map((ww => (0, Kw.jsx)(kt, {
                          food: ww
                        }, ww)))
                      })]
                    })]
                  }), vw.current.mobSettings.tameInfo.levelUpBonuses && (0, Kw.jsx)("div", {
                    className: "PetUIFeedDrops",
                    children: Array.from({
                      length: Yt.c.MAX_LEVEL + 1
                    }).map(((ww, Pw) => {
                      const Uw = Pw;
                      if (0 === Uw) return null;
                      const Fw = vw.current.mobSettings.tameInfo.levelUpBonuses[Uw],
                        Dw = Yt.c.getBonusDisplayInfo(Gw, vw.current.mobSettings, vw.current.mobType, Fw);
                      return (0, Kw.jsxs)("div", {
                        className: jw()("PetUIFeedDropContainer", {
                          Selected: Uw === Yt.c.getFriendshipLevelInfo(vw.current.mobSettings.petInfo.friendshipPoints).level
                        }),
                        children: [(0, Kw.jsx)("div", {
                          className: "PetUIFeedDropHearts",
                          children: Array.from({
                            length: Uw
                          }).map(((ww, Pw) => (0, Kw.jsx)("div", {
                            className: "PetUIFeedDropHeart",
                            children: (0, Kw.jsx)(Sw.e, {
                              itemName: "Friendship",
                              amount: 1
                            })
                          }, `${Uw}-${Pw}`)))
                        }), (0, Kw.jsx)("div", {
                          className: "PetUIFeedDropItems",
                          children: Dw && (0, Kw.jsx)(xt, {
                            icon: Dw.icon,
                            displayName: Dw.displayName,
                            description: Dw.description
                          })
                        })]
                      }, Uw)
                    }))
                  })]
                })]
              })]
            })
          })
        })
      })),
      kt = (0, Dw.memo)((function(ww) {
        let {
          food: Pw,
          includeDescription: Uw = !1
        } = ww;
        const Fw = St(),
          Dw = Fw.getDefaultItemStat(Pw, "displayName"),
          uw = Fw.getDefaultItemStat(Pw, "description");
        return (0, Kw.jsx)(xt, {
          icon: Pw,
          displayName: Dw,
          description: Uw ? uw : null
        })
      })),
      xt = (0, Dw.memo)((function(ww) {
        let {
          icon: Pw,
          displayName: Uw,
          description: Fw,
          tintColor: Dw,
          className: uw = "PetUIFoodItem"
        } = ww;
        return (0, Kw.jsx)(kw.f, {
          delayHide: 0,
          delayShow: 0,
          tooltipInner: (0, Kw.jsxs)("div", {
            className: "PetUIFoodItemTooltip",
            children: [(0, Kw.jsx)("div", {
              className: "PetUIFoodItemName",
              children: (0, Kw.jsx)(Lw.d, {
                text: Uw
              })
            }), Fw && (0, Kw.jsx)("div", {
              className: "PetUIFoodItemDescription",
              children: (0, Kw.jsx)(Lw.d, {
                text: Fw
              })
            })]
          }),
          children: (0, Kw.jsx)("div", {
            className: uw,
            children: (0, Kw.jsx)(Sw.e, {
              itemName: Pw,
              amount: 1,
              tintColor: Dw
            })
          })
        })
      }));
    var Gt = Uw(42132);

    function vt(ww) {
      return "inventory" === ww
    }

    function Ct(ww) {
      return () => {
        eP.b.toggleDialog(ww)
      }
    }

    function yt() {
      eP.b.closeDialog()
    }
    const Rt = {
        cantCrouchIfNotFullscreen: Ct("cantCrouchIfNotFullscreen"),
        makeReport: Ct("makeReport"),
        makeDiscordReport: Ct("makeDiscordReport"),
        editBook: Ct("editBook"),
        editNameTag: Ct("editNameTag"),
        inventory: () => {
          if (!hw.gameBridge.latest("localPlayerAlive")) return void hw.gameBridge.send("closeChest", null);
          const ww = eP.b.topDialog();
          "inventory" === (null === ww || void 0 === ww ? void 0 : ww.menu) && null === ww.opt || eP.b.toggleDialog("inventory")
        },
        writeOnBoard: Ct("writeOnBoard"),
        codeEditor: Ct("codeEditor"),
        lobbyCodeEditor: Ct("lobbyCodeEditor"),
        customLobbyBlockEditor: Ct("customLobbyBlockEditor"),
        ironChestPasskeyInput: Ct("ironChestPasskeyInput"),
        petUi: Ct("petUi")
      },
      Ot = (0, Dw.memo)((function() {
        var ww, Pw;
        const Uw = (0, eP.p)(),
          Fw = null !== (ww = null === Uw || void 0 === Uw ? void 0 : Uw.menu) && void 0 !== ww ? ww : null,
          uw = null !== (Pw = null === Uw || void 0 === Uw ? void 0 : Uw.opt) && void 0 !== Pw ? Pw : null,
          jw = (0, Iw.i)("fullInventory"),
          pw = (0, Zw.h)();
        return (0, Dw.useEffect)((() => pw.whenShown((() => eP.b.registerDialogGate((ww => ! function(ww, Pw) {
          return ww && "ironChestPasskeyInput" === Pw
        }(!hw.gameBridge.latest("localPlayerAlive"), ww)))))), [pw]), (0, ow.i)("appManagerUpdated|menuStack", (ww => {
          const Pw = (0, QP.x)(ww);
          null !== Pw && (0, PF.y)(PF.f, {
            keepsMovement: vt(Pw.menu)
          })
        })), (0, Dw.useEffect)((() => {
          null === Fw && (0, PF.w)(PF.f)
        }), [Fw]), (0, Iw.c)("localPlayerAliveSet", (ww => {
          ww || function() {
            (0, mP.l)();
            const ww = eP.b.topDialog();
            null !== ww && fP.has(ww.menu) && eP.b.closeDialog()
          }()
        })), (0, Kw.jsxs)(Kw.Fragment, {
          children: [(0, Kw.jsx)(ED.g, {
            show: "clientGame" === Fw
          }), (0, Kw.jsx)(Et, {
            show: "cantCrouchIfNotFullscreen" === Fw,
            onOpen: Rt.cantCrouchIfNotFullscreen,
            onClose: yt
          }), (0, Kw.jsx)(dt, {
            show: "makeReport" === Fw,
            onOpen: Rt.makeReport,
            onClose: yt
          }), (0, Kw.jsx)(mt, {
            show: "makeDiscordReport" === Fw,
            onOpen: Rt.makeDiscordReport,
            onClose: yt
          }), (0, Kw.jsx)(To, {
            show: "editBook" === Fw,
            onOpen: Rt.editBook,
            onClose: yt
          }), (0, Kw.jsx)(Co, {
            show: "editNameTag" === Fw,
            onOpen: Rt.editNameTag,
            onClose: yt
          }), jw && (0, Kw.jsx)(Qt, {
            show: "inventory" === Fw,
            onOpen: Rt.inventory,
            onClose: yt,
            variation: "inventory" === Fw ? uw : null
          }), (0, Kw.jsx)(go, {
            show: "inviteLink" === Fw,
            onClose: yt,
            option: "inviteLink" === Fw ? uw : null
          }), (0, Kw.jsx)(zp, {
            show: "retentionFeatures" === Fw,
            onClose: yt
          }), (0, Kw.jsx)(vo, {
            show: "writeOnBoard" === Fw,
            onOpen: Rt.writeOnBoard,
            onClose: yt
          }), !Sj.b && (0, Kw.jsx)(Gt.CodeEditor, {
            show: "lobbyCodeEditor" === Fw,
            onOpen: Rt.lobbyCodeEditor,
            onClose: yt,
            isLobbyCode: !0
          }), (0, Kw.jsx)(Gt.CodeEditor, {
            show: "codeEditor" === Fw,
            onOpen: Rt.codeEditor,
            onClose: yt,
            isLobbyCode: !1
          }), (0, Kw.jsx)(Bt, {
            show: "customLobbyBlockEditor" === Fw,
            onOpen: Rt.customLobbyBlockEditor,
            onClose: yt
          }), (0, Kw.jsx)(uL, {
            show: "ironChestPasskeyInput" === Fw,
            onOpen: Rt.ironChestPasskeyInput,
            onClose: yt
          }), (0, Kw.jsx)(it, {
            togglePointerLock: !0,
            show: "petUi" === Fw,
            onOpen: Rt.petUi,
            onClose: yt
          })]
        })
      }));
    var ct = Uw(38447),
      Tt = Uw(5664);
    var Jt = Uw(5877);

    function Vt(ww, Pw) {
      (0, Dw.useLayoutEffect)((() => {
        let Pw, Uw;
        const Fw = requestAnimationFrame((() => {
          Uw = setTimeout((() => {
            Uw = void 0;
            const Fw = ww();
            Pw = "function" === typeof Fw ? Fw : void 0
          }), 0)
        }));
        return () => {
          var ww;
          cancelAnimationFrame(Fw), clearTimeout(Uw), null === (ww = Pw) || void 0 === ww || ww()
        }
      }), Pw)
    }
    const rt = [5, 5, 5],
      It = [7, 4, 4, 4];

    function Xt(ww) {
      return ww.reduce(((ww, Pw) => ww + Pw), 0)
    }

    function Nt(ww, Pw, Uw, Fw, Dw) {
      const uw = ww.getContext("2d");
      if (!uw) return null;
      const jw = Pw.color,
        pw = `${Pw.fontWeight} ${Dw}px ${Pw.fontFamily}`,
        ow = () => {
          ww.width = Uw, ww.height = Fw, uw.fillStyle = jw, uw.textAlign = "center", uw.textBaseline = "middle", uw.font = pw
        };
      return ow(), {
        ctx: uw,
        reset: ow
      }
    }
    const bt = (0, Dw.memo)((function(ww) {
      let {
        show: Pw,
        asText: Uw
      } = ww;
      const Fw = (0, Dw.useRef)(null),
        uw = (0, Dw.useRef)(null),
        jw = (0, Dw.useRef)(null),
        pw = (0, Dw.useRef)(null),
        ow = (0, Zw.h)();
      return (0, Dw.useEffect)((() => ow.whenShown((() => {
        let ww = 0,
          Pw = 0,
          Uw = performance.now(),
          Fw = 0;
        const Dw = (0, dj.X)((() => {
          var Dw, uw, ow;
          ww++, Pw++;
          const Lw = performance.now();
          if (Lw - Uw < 1e3) return;
          const Kw = Math.round(ww / (Lw - Uw) * 1e3);
          if (jw.current = Kw, null === (Dw = pw.current) || void 0 === Dw || Dw.call(pw, Kw), ww = 0, Uw = Lw, Kw >= 55) return void(Fw = 0);
          if (Fw += 1, Fw < 15) return;
          const tw = null !== (uw = Aw.h.getItem("decreaseLoadDistPromptDeniedCount")) && void 0 !== uw ? uw : 0,
            [ew, Ew] = mD.b.get("minChunkAddDist");
          if (function(ww, Pw) {
              const Uw = hw.gameBridge.lookup("iH", null);
              return null !== Uw && (Uw.horizontal > ww || Uw.vertical > Pw)
            }(ew, Ew) && (null !== (ow = Aw.h.getItem("lastDecreaseLoadDistPromptTime")) && void 0 !== ow ? ow : 0) + 432e5 < Date.now() && tw < 3) {
            Aw.h.setItem("lastDecreaseLoadDistPromptTime", Date.now());
            YF.NotificationProvider.showPromptPopup({
              title: "Lag (low FPS) caused by high chunk load distance. Decrease it?",
              confirmText: "general:yes",
              cancelText: "general:no",
              unlockPointerKey: "chunkLoadDistanceLagPopup"
            }).getResult().then((ww => {
              "notificationTornDown" !== ww && (ww ? (hw.gameBridge.send("setChunkAddDistance", {
                horizontal: ew,
                vertical: Ew
              }), Aw.h.setItem("chunkHorizAddDist", ew), Aw.h.setItem("chunkVertAddDist", Ew), Qw.l.Kt("updatedChunkLoadDist"), Aw.h.setItem("decreaseLoadDistPromptDeniedCount", 0)) : Aw.h.setItem("decreaseLoadDistPromptDeniedCount", tw + 1))
            }))
          }
        }));
        let uw = performance.now();
        Pw = 0;
        let ow = null,
          Lw = !document.hidden,
          Kw = !1;

        function tw() {
          const ww = performance.now() - uw,
            Uw = 1e3 * Pw / ww;
          Lw && !Kw && (null === ow && (ow = Uw), Tt.b.setFps(Uw, ow)), Pw = 0, uw = performance.now()
        }
        let ew = setInterval(tw, Jt.d);

        function Ew() {
          Pw = 0, uw = performance.now(), clearInterval(ew), ew = setInterval(tw, Jt.d)
        }

        function Zw() {
          const ww = Lw;
          Lw = !document.hidden, !ww && Lw && Ew()
        }
        document.addEventListener("visibilitychange", Zw);
        const gw = (0, Qw.o)(MD.E, (ww => {
          const Pw = Kw;
          Kw = (0, MD.H)(ww), Pw && !Kw && Ew()
        }));
        return () => {
          Dw(), document.removeEventListener("visibilitychange", Zw), gw(), clearInterval(ew)
        }
      }))), [ow]), Vt((() => {
        var ww;
        if (Uw) {
          const ww = document.createTextNode("");
          uw.current.appendChild(ww);
          const Pw = function(ww) {
            return Pw => {
              const Uw = Pw.toString();
              ww.data !== Uw && (ww.data = Uw)
            }
          }(ww);
          return pw.current = Pw, null !== jw.current && Pw(jw.current), () => {
            ww.remove(), pw.current = null
          }
        }
        if (!Pw || pw.current) return;
        const Dw = Fw.current,
          ow = window.getComputedStyle(Dw.parentElement),
          Lw = null !== (ww = window.devicePixelRatio) && void 0 !== ww ? ww : 1,
          Kw = parseFloat(ow.fontSize) * Lw,
          tw = Math.round(3 * Kw),
          ew = Math.round(Kw),
          Qw = Nt(Dw, ow, tw, ew, Kw);
        if (!Qw) return;
        const {
          ctx: hw,
          reset: Ew
        } = Qw, Zw = ww => {
          Ew(), hw.fillText(ww.toString(), Dw.width / 2, Dw.height / 2)
        };
        pw.current = Zw, null !== jw.current && Zw(jw.current)
      }), [Pw, Uw]), (0, Kw.jsxs)("div", {
        className: "FpsWrapperDiv",
        style: {
          display: Pw ? "flex" : "none"
        },
        children: [(0, Kw.jsx)("div", {
          className: "FpsLabel",
          children: "FPS"
        }), Uw && (0, Kw.jsx)("span", {
          className: "FpsText",
          ref: uw
        }), !Uw && (0, Kw.jsx)("canvas", {
          className: "FpsCanvas",
          ref: Fw,
          width: 48,
          height: 16
        })]
      })
    }));

    function we(ww) {
      return Math.sign(ww) * Math.round(100 * Math.abs(ww))
    }

    function Pe(ww) {
      let {
        getCoordinates: Pw,
        showChunkCoords: Uw,
        columns: Fw
      } = ww;
      const uw = (0, Dw.useRef)(null);
      return Vt((() => {
        var ww;
        const Dw = uw.current,
          jw = window.getComputedStyle(Dw.parentElement),
          pw = null !== (ww = window.devicePixelRatio) && void 0 !== ww ? ww : 1,
          ow = parseFloat(jw.fontSize) * pw,
          Lw = Math.round(ow * Xt(Fw)),
          Kw = Math.round(ow),
          tw = Nt(Dw, jw, Lw, Kw, ow);
        if (!tw) return;
        const {
          ctx: ew,
          reset: Qw
        } = tw;
        let Ew = !0,
          Zw = 0,
          gw = 0,
          Ww = 0,
          nw = 0,
          sw = 0,
          aw = 0;
        const Aw = () => {
          Ew = !0
        };
        document.fonts.load(ew.font).then(Aw, Aw);
        const lw = () => {
          Qw(), Aw()
        };
        Dw.addEventListener("contextrestored", lw);
        let dw = performance.now();
        const Hw = (0, dj.ab)((() => {
          var ww, uw, jw, pw, Lw, Kw;
          const tw = performance.now();
          tw - dw >= 1e3 && (dw = tw, Qw(), Aw());
          const [lw, Hw, qw] = Pw(), Mw = we(lw), mw = we(Hw), fw = we(qw);
          let Bw = null;
          if (Uw) {
            const ww = hw.gameBridge.lookup("localPos", null);
            Bw = (0, hP.O)(ww[0], ww[1], ww[2])
          }
          const zw = null !== (ww = null === (uw = Bw) || void 0 === uw ? void 0 : uw[0]) && void 0 !== ww ? ww : 0,
            Yw = null !== (jw = null === (pw = Bw) || void 0 === pw ? void 0 : pw[1]) && void 0 !== jw ? jw : 0,
            Sw = null !== (Lw = null === (Kw = Bw) || void 0 === Kw ? void 0 : Kw[2]) && void 0 !== Lw ? Lw : 0;
          if (!Ew && Mw === Zw && mw === gw && fw === Ww && zw === nw && Yw === sw && Sw === aw) return;
          Ew = !1, Zw = Mw, gw = mw, Ww = fw, nw = zw, sw = Yw, aw = Sw;
          const iw = [(Mw / 100).toFixed(2), (mw / 100).toFixed(2), (fw / 100).toFixed(2)];
          Bw && iw.unshift(`${zw} ${Yw} ${Sw}`), ew.clearRect(0, 0, Dw.width, Dw.height);
          const kw = Dw.height / 2;
          let xw = 0;
          for (let Pw = 0; Pw < iw.length; Pw++) {
            const ww = ow * Fw[Pw];
            ew.fillText(iw[Pw], xw + ww / 2, kw, ww), xw += ww
          }
        }));
        return () => {
          Hw(), Dw.removeEventListener("contextrestored", lw)
        }
      }), [Pw, Uw, Fw]), (0, Kw.jsx)("div", {
        className: "CoordinateUI",
        children: (0, Kw.jsx)("canvas", {
          ref: uw,
          className: "CoordinateCanvas",
          width: 16 * Xt(Fw),
          height: 16
        })
      })
    }
    const Ue = (0, Dw.memo)((function() {
        const ww = (0, Dw.useCallback)((() => {
          const ww = hw.gameBridge.lookup("localPos", null);
          return [ww[0], ww[1], ww[2]]
        }), []);
        return (0, Kw.jsx)(Pe, {
          getCoordinates: ww,
          showChunkCoords: !1,
          columns: rt
        })
      })),
      Fe = (0, Dw.memo)((function() {
        const ww = (0, Dw.useCallback)((() => {
          const ww = hw.gameBridge.lookup("localPos", null),
            Pw = DL.h.ft;
          let Uw = ww[0] % Pw,
            Fw = ww[1] % Pw,
            Dw = ww[2] % Pw;
          return Uw < 0 && (Uw += Pw), Fw < 0 && (Fw += Pw), Dw < 0 && (Dw += Pw), [Uw, Fw, Dw]
        }), []);
        return (0, Kw.jsx)(Pe, {
          getCoordinates: ww,
          showChunkCoords: !0,
          columns: It
        })
      }));
    var De = Uw(2857),
      ue = Uw(1947);
    const je = (0, Dw.memo)((function() {
      const ww = (0, aw.f)("maxAuraLevel");
      return 0 === ww ? null : (0, Kw.jsx)(pe, {
        maxLevel: ww
      })
    }));

    function pe(ww) {
      let {
        maxLevel: Pw
      } = ww;
      const Uw = (0, aw.f)("auraPerLevel"),
        Fw = (0, Dw.useRef)(Uw);
      Fw.current = Uw;
      const [uw, jw] = (0, Dw.useState)((() => {
        var ww;
        return null !== (ww = hw.gameBridge.latest("aura")) && void 0 !== ww ? ww : void 0
      })), [pw, ow] = (0, Dw.useState)((() => LL(uw, Uw, Pw))), [Lw, tw] = (0, Dw.useReducer)((ww => ww + 1), 0), ew = (0, Dw.useRef)(null), Qw = (0, Dw.useRef)([]), Ew = (0, Dw.useRef)({
        width: 0,
        level: 0
      }), Zw = (0, Dw.useRef)(null), gw = (0, Dw.useRef)(null), Ww = (0, Dw.useRef)(!1);

      function nw() {
        clearTimeout(gw.current), clearTimeout(Zw.current), gw.current = null, Zw.current = null, Qw.current = [], Ew.current = {
          width: 0,
          level: 0
        }, Ww.current = !0, jw(void 0), ow(0)
      }

      function sw(ww) {
        gw.current && clearTimeout(gw.current), gw.current = setTimeout((() => {
          const Uw = Ww.current ? void 0 : uw;
          Ww.current = !1;
          const Dw = Fw.current,
            pw = oL(ww, Dw);
          if (null === pw) return gw.current = null, void jw(ww);
          const ow = Math.floor(Uw / Dw),
            Lw = LL(ww, Dw, Pw);
          ww > Uw && Xo.soundManager.play("exp_collect", .1).rate(1.6 + .5 * Math.random()), pw > ow ? (pw % 5 === 0 && Xo.soundManager.play("exp_levelup", .45).rate(.95 + .1 * Math.random()), tw(), Qw.current.push({
            width: 100,
            level: ow
          })) : pw < ow && Qw.current.push({
            width: 0,
            level: ow
          }), ww === Uw && pw === ow || Qw.current.push({
            width: Lw,
            level: pw
          }), jw(ww), lw()
        }), 50)
      }(0, Dw.useEffect)((() => () => {
        dw(), clearTimeout(gw.current), gw.current = null
      }), []), (0, Iw.c)("aura", (ww => {
        null !== ww ? sw(ww) : nw()
      }));
      const Aw = (0, Dw.useRef)(sw);

      function lw() {
        if (null !== Zw.current) return;
        if (0 === Qw.current.length) return;
        const {
          width: ww,
          level: Pw
        } = Qw.current.shift();
        let Uw;
        if (Pw !== Ew.current.level && Pw > Ew.current.level !== ww > Ew.current.width) {
          const Fw = Pw > Ew.current.level;
          Uw = Fw ? ww : 100 - ww, ew.current.style.transition = "none", ew.current.style.width = Fw ? "0%" : "100%", ew.current.offsetWidth
        } else Uw = Math.abs(ww - Ew.current.width);
        const Fw = 100 * Uw / 20;
        ew.current.style.transition = `width ${Fw}ms linear`, ow(ww), Ew.current = {
          width: ww,
          level: Pw
        }, Qw.current.length > 0 && (Zw.current = setTimeout((() => {
          Zw.current = null, lw()
        }), Fw))
      }

      function dw() {
        clearTimeout(Zw.current), Zw.current = null, Qw.current = []
      }
      Aw.current = sw, (0, Dw.useEffect)((() => (0, zu.l)((() => {
        nw();
        const ww = hw.gameBridge.latest("aura");
        null !== ww && Aw.current(ww)
      }))), []);
      const Hw = oL(uw, Uw),
        qw = null !== Hw;
      return (0, Dw.useLayoutEffect)((() => {
        if (dw(), !qw) return;
        const ww = LL(uw, Uw, Pw);
        Ew.current = {
          width: ww,
          level: Hw
        }, ow(ww)
      }), [qw]), (0, Mw.h)(), qw ? (0, Kw.jsxs)("div", {
        className: "AuraBarWrapper",
        children: [(0, Kw.jsxs)("div", {
          className: "AuraBarLabel SmallTextBold",
          children: [(0, Kw.jsx)(ue.b, {
            showSignal: Lw,
            particleElement: (0, Kw.jsx)("img", {
              src: (0, Yo.f)("glint"),
              alt: ""
            })
          }), (0, Kw.jsx)("img", {
            className: "AuraBarLabelImage",
            src: (0, Yo.f)("glint"),
            alt: "aura"
          }), (0, Kw.jsx)("div", {
            className: "AuraBarLabelText",
            children: Hw
          })]
        }), (0, Kw.jsx)(AD.d, {
          level: 2,
          surface: "page",
          className: "AuraBar",
          children: (0, Kw.jsx)("div", {
            ref: ew,
            className: "AuraBarBackground",
            style: {
              width: `${pw}%`
            }
          })
        })]
      }) : null
    }
    var oe = Uw(5323);

    function Le(ww) {
      ww.timed && (ww.endedAnimation = ww.timed.animation, ww.timed = null)
    }
    const Ke = (0, Dw.memo)((function() {
      const ww = (0, Dw.useRef)(null),
        Pw = (0, Dw.useRef)(null),
        Uw = (0, Dw.useRef)({
          timed: null,
          endedAnimation: null
        });
      return (0, ow.i)("middleScreenBarInitiate", (ww => {
        var Fw;
        let {
          duration: Dw,
          WF: uw,
          horizBarRemOffset: jw
        } = ww;
        const pw = Uw.current;
        Le(pw);
        const ow = Pw.current;
        if (!(Dw >= 0) || !ow) return;
        null === (Fw = pw.endedAnimation) || void 0 === Fw || Fw.cancel(), pw.endedAnimation = null;
        const Lw = ow.animate([{
          transform: "scaleX(0)"
        }, {
          transform: "scaleX(1)"
        }], {
          duration: Dw,
          fill: "forwards"
        });
        pw.timed = {
          WF: uw,
          horizBarRemOffset: jw,
          animation: Lw
        }
      })), (0, ow.i)("middleScreenBarRemove", (() => {
        Le(Uw.current)
      })), (0, Dw.useEffect)((() => {
        const Fw = Uw.current;
        let Dw = Number.NaN,
          uw = Number.NaN,
          jw = Number.NaN;
        return (0, dj.T)((() => {
          var Uw, pw, ow, Lw;
          const Kw = ww.current,
            tw = Pw.current;
          if (!Kw || !tw) return;
          null !== (Uw = Fw.timed) && void 0 !== Uw && Uw.WF && "finished" === Fw.timed.animation.playState && Le(Fw), null === (pw = Fw.endedAnimation) || void 0 === pw || pw.cancel(), Fw.endedAnimation = null;
          let ew = Fw.timed ? 1 : 0;
          if (!Fw.timed) {
            const ww = hw.gameBridge.lookup("momentumFrac", null);
            ew = ww > 0 ? 1 : 0, ww !== jw && (jw = ww, tw.style.transform = `scaleX(${ww})`)
          }
          const Qw = null !== (ow = null === (Lw = Fw.timed) || void 0 === Lw ? void 0 : Lw.horizBarRemOffset) && void 0 !== ow ? ow : 0;
          Qw === Dw && ew === uw || (Dw = Qw, uw = ew, Kw.style.transform = `translateX(calc(-50% + ${Qw}rem)) scaleX(${ew})`)
        }))
      }), []), (0, Kw.jsx)("div", {
        className: "MiddleScreenBar",
        ref: ww,
        children: (0, Kw.jsx)("div", {
          className: "MiddleScreenBarFill",
          ref: Pw
        })
      })
    }));
    var te = Uw(7312),
      ee = Uw(5633);

    function Qe() {
      const {
        t: ww
      } = (0, lw.F)(), Pw = (0, ow.m)("serverUpdating", null), Uw = (0, ee.d)(250, null !== Pw);
      return null === Pw || Uw - Pw > 3e4 ? null : (0, Kw.jsxs)("div", {
        className: "UpdateCountdownBanner",
        children: [(0, Kw.jsx)("div", {
          className: "UpdateCountdownBannerTitle",
          children: ww("updateWaiting:updatingIn", {
            countdown: (0, te.r)(Pw - Uw)
          })
        }), (0, Kw.jsx)("div", {
          children: ww("updateWaiting:bringYouBack")
        })]
      })
    }
    var he = Uw(42278),
      Ee = Uw(2612),
      Ze = Uw(2590);
    const ge = [{
        translationKey: "general:interact"
      }],
      We = (0, Dw.memo)((function() {
        var ww;
        const Pw = (0, aw.f)("crosshairText"),
          {
            interactPrompt: Uw,
            blockText: Fw,
            neededTool: uw
          } = (0, Iw.i)("crosshairTarget"),
          {
            isTouchScreen: jw
          } = (0, sw.p)(["isTouchScreen"]),
          pw = (0, bw.u)(),
          tw = (0, Ee.e)("alt-fire");
        (0, Dw.useEffect)((() => {
          hw.gameBridge.send("setCrosshairInteractPrompt", !jw || pw ? "key" : "touch")
        }), [jw, pw]);
        const [ew, Qw] = (0, Dw.useReducer)((ww => ww + 1), 0);
        (0, ow.i)("customBindingsChanged", Qw);
        const Ew = null !== Uw && (pw && null !== tw || !jw && null !== (0, zo.s)("alt-fire"));
        let Zw = null;
        null !== Fw ? Zw = Fw : null !== Pw && "" !== Pw ? Zw = Pw : null !== uw && (Zw = [{
          icon: uw,
          style: {
            opacity: .8
          }
        }, {
          str: " needed",
          style: {
            opacity: .8
          }
        }]);
        const gw = (0, Dw.useRef)(null),
          Ww = JSON.stringify(Ew ? null !== (ww = Uw.label) && void 0 !== ww ? ww : ge : Zw);
        var nw;
        return (0, uD.g)(Ew || !!Zw, gw, Ww), Ew ? (0, Kw.jsxs)("div", {
          ref: gw,
          className: "CrosshairText SmallTextBold InteractPrompt",
          children: [(0, Kw.jsx)(Ze.e, {
            noaAction: "alt-fire"
          }), (0, Kw.jsx)(Lw.d, {
            text: null !== (nw = Uw.label) && void 0 !== nw ? nw : ge
          })]
        }) : Zw ? (0, Kw.jsx)("div", {
          ref: gw,
          className: "CrosshairText SmallTextBold",
          children: (0, Kw.jsx)(Lw.d, {
            text: Zw
          })
        }) : null
      }));
    var ne = Uw(5328);
    const se = (0, Dw.memo)((function() {
      var ww;
      const {
        interactPrompt: Pw
      } = (0, Iw.i)("crosshairTarget"), {
        menuStack: Uw
      } = (0, sw.p)(["menuStack"]), Fw = (0, ow.m)("aimingOverlay", "none"), Dw = (0, BP.h)(), uw = (0, ne.d)();
      return null === Pw || Uw.length > 0 || "sniper" === Fw || Dw || uw ? null : (0, Kw.jsx)(ae, {
        label: null !== (ww = Pw.label) && void 0 !== ww ? ww : ge
      })
    }));

    function ae(ww) {
      let {
        label: Pw
      } = ww;
      const Uw = (0, nF.s)(GU.b.Interact, !1);
      return (0, Dw.useEffect)((() => (Qw.l.Kt(sP.u), () => {
        Qw.l.Kt(sP.u)
      })), []), (0, Kw.jsx)("div", {
        ref: Uw,
        className: "TouchInteractHit",
        children: (0, Kw.jsxs)("div", {
          className: "TouchInteractKey",
          children: [(0, Kw.jsx)("span", {
            className: "TouchInteractIcon",
            children: (0, Kw.jsx)(xw.b, {
              name: "hand-back-point-up"
            })
          }), (0, Kw.jsx)(Lw.d, {
            text: Pw
          })]
        })
      })
    }
    var Ae = Uw(38459),
      le = Uw(2372),
      de = Uw(38470);
    const He = "ScreenshotMode";
    let qe = [];
    const Me = new Set;

    function me(ww) {
      qe = ww;
      for (const Pw of Me) Pw(ww)
    }
    const fe = (0, Dw.memo)((function() {
      const {
        screenshotMode: ww,
        isTouchScreen: Pw,
        menuStack: Uw
      } = (0, sw.p)(["screenshotMode", "isTouchScreen", "menuStack"]), Fw = Uw.length > 0, uw = (0, Iw.i)("localPlayerAlive");
      return (0, Dw.useEffect)((() => {
        !ww || !Fw && Pw && uw || (0, Ae.h)()
      }), [ww, Fw, Pw, uw]), (0, Dw.useEffect)((() => Ae.h), []), (0, Dw.useEffect)((() => {
        if (ww) return document.documentElement.classList.add(He), (0, vU.f)(kU.z.ScreenshotMode, kU.z.ScreenshotMode, "screenshotMode"), () => {
          document.documentElement.classList.remove(He), (0, vU.f)(kU.z.ScreenshotMode, 0, "screenshotMode")
        }
      }), [ww]), ww ? (0, wp.createPortal)((0, Kw.jsx)(Be, {}), document.body) : null
    }));

    function Be() {
      const {
        t: ww
      } = (0, lw.F)(), [Pw, Uw] = (0, Dw.useState)(!1), [Fw, uw] = (0, Dw.useState)(0), [jw, pw] = (0, Dw.useState)(null), ow = function() {
        const [ww, Pw] = (0, Dw.useState)(qe);
        return (0, Dw.useEffect)((() => (Me.add(Pw), Pw(qe), () => {
          Me.delete(Pw)
        })), []), ww
      }(), Lw = (0, Dw.useRef)(), tw = (0, Dw.useRef)(!1);
      (0, Dw.useEffect)((() => () => {
        clearTimeout(Lw.current)
      }), []);
      const ew = ww => {
          clearTimeout(Lw.current), pw(ww), ww && (Lw.current = setTimeout((() => {
            pw(null)
          }), 2e3))
        },
        Qw = (Pw, Uw) => {
          switch (Pw) {
            case "saved":
              ew(ww("screenshotMode:saved"));
              break;
            case "denied":
              ew(ww("screenshotMode:denied"));
              break;
            case "needsTap":
              qe.length >= 8 ? (console.error("Screenshot mode: 8 photos already wait on Save photo"), ew(ww("screenshotMode:saveWaitingFirst"))) : me([...qe, Uw])
          }
        },
        hw = Pw => {
          console.error("Screenshot mode: the photo wasn't saved", Pw), ew(ww(Pw instanceof Ae.c ? "screenshotMode:blank" : "screenshotMode:failed"))
        };
      return (0, Kw.jsxs)("div", {
        className: "ScreenshotModeOverlay",
        children: [(0, Kw.jsx)("div", {
          className: "ScreenshotModeViewfinder",
          "aria-hidden": !0
        }), (0, Kw.jsx)("div", {
          className: "ScreenshotModeCentre",
          "aria-hidden": !0
        }), Fw > 0 && (0, Kw.jsx)("div", {
          className: "ScreenshotModeFlash"
        }, Fw), (0, Kw.jsx)(AD.d, {
          level: 2,
          as: "button",
          type: "button",
          className: "ScreenshotModeButton ScreenshotModeBack",
          "aria-label": ww("screenshotMode:back"),
          onClick: Ae.h,
          children: (0, Kw.jsx)(xw.b, {
            name: "arrow-left"
          })
        }), (0, Kw.jsx)("button", {
          type: "button",
          className: "ScreenshotModeButton ScreenshotModeShutter",
          "aria-label": ww("screenshotMode:takePhoto"),
          "aria-busy": Pw,
          onClick: () => {
            (async () => {
              if (!Pw) {
                Uw(!0), ew(null);
                try {
                  const ww = await (0, Ae.l)();
                  uw((ww => ww + 1)), Qw(await (0, de.i)(ww), ww)
                } catch (ww) {
                  hw(ww)
                } finally {
                  Uw(!1)
                }
              }
            })()
          },
          children: (0, Kw.jsx)(xw.b, {
            name: "camera-alt"
          })
        }), null !== jw ? (0, Kw.jsx)(AD.d, {
          level: 2,
          surface: "hud",
          className: "ScreenshotModeNote",
          role: "status",
          children: jw
        }) : ow.length > 0 && (0, Kw.jsxs)(AD.d, {
          level: 2,
          surface: "hud",
          as: "button",
          type: "button",
          className: "ScreenshotModeNote ScreenshotModeSaveNote",
          onClick: () => {
            if (tw.current) return;
            tw.current = !0;
            const [ww] = qe;
            me(qe.slice(1));
            const Pw = Pw => {
              console.warn("Screenshot mode: downloading a photo the share sheet didn't take", Pw), (0, le.d)(ww, ww.name), Qw("saved", ww)
            };
            (0, de.k)(ww).then((Uw => {
              "needsTap" === Uw ? Pw(Uw) : Qw(Uw, ww)
            }), Pw).catch(hw).finally((() => {
              tw.current = !1
            }))
          },
          children: [(0, Kw.jsx)(xw.b, {
            name: "image"
          }), ww("screenshotMode:savePhoto"), ow.length > 1 && ` (${ow.length})`]
        })]
      })
    }
    var ze = Uw(7745),
      Ye = Uw(7824);
    const Se = (0, Dw.forwardRef)((function(ww, Pw) {
        let {
          text: Uw,
          className: Fw,
          children: Dw
        } = ww;
        return Uw.hasText ? (0, Kw.jsx)("div", {
          ref: Pw,
          className: jw()("HudTextPanel", Fw, {
            NoBackground: !Uw.showBackground
          }),
          children: null !== Dw && void 0 !== Dw ? Dw : (0, Kw.jsx)(Lw.d, {
            text: Uw.content
          })
        }) : null
      })),
      ie = (0, Dw.memo)((function() {
        const ww = (0, aw.r)("middleTextTop"),
          [Pw, Uw] = (0, Dw.useState)(null),
          Fw = (0, Cu.y)(Pw);
        return ww.hasText ? (0, Kw.jsx)("div", {
          className: jw()("MiddleTextTopContainer", {
            MiddleTextTopBelow: Fw
          }),
          children: (0, Kw.jsx)(Se, {
            ref: Uw,
            className: "MiddleTextTop",
            text: ww
          })
        }) : null
      })),
      ke = (0, Dw.memo)((function() {
        const ww = (0, aw.b)();
        return (0, Kw.jsx)(Kw.Fragment, {
          children: ww.map(((ww, Pw) => (0, Kw.jsx)(Se, {
            className: "HeaderChip",
            text: ww
          }, Pw)))
        })
      }));
    var xe = Uw(810),
      Ge = Uw(7062);
    const ve = (0, Dw.memo)((function() {
      const {
        t: ww
      } = (0, lw.F)(), [Pw, Uw] = (0, Dw.useState)(!1), Fw = (0, Dw.useRef)(!1), uw = function(ww) {
        let {
          gameNameWithVariation: Pw,
          lobbyName: Uw
        } = ww;
        if ((0, xe.j)(Pw)) return "customGame";
        if ((0, Po.E)(Uw)) return "lobby";
        return null
      }((0, Iw.i)("connectedGame"));
      if (!uw || Pw) return null;
      const jw = Ge.c[uw];
      return (0, Kw.jsx)(kw.f, {
        tooltipInner: (0, Kw.jsx)("div", {
          children: ww(jw.reportButtonTooltip)
        }),
        children: (0, Kw.jsx)("div", {
          children: (0, Kw.jsx)(dD.U, {
            onClick: () => {
              Fw.current || (Fw.current = !0, (0, Ge.g)(jw).then((ww => {
                null !== ww && void 0 !== ww && ww.selectedPolicyId && (hw.gameBridge.send("reportLobbyOrGame", {
                  target: uw,
                  policy: ww.selectedPolicyId,
                  details: ww.zj
                }), Uw(!0))
              })).finally((() => {
                Fw.current = !1
              })))
            }
          })
        })
      })
    }));
    var Ce = Uw(12154),
      ye = Uw(42293),
      Re = Uw(39051),
      Oe = Uw(42302),
      ce = Uw(38617),
      Te = Uw(4014),
      Je = Uw(3440),
      Ve = Uw(3480),
      re = Uw.n(Ve);
    const Ie = new Set(["nameTagInfo", "multilineTextBox", "animationScript", "content", "skyBox", "opts", "fromBlockData", "toBlockData", "sharedBlockData"]),
      Xe = "EV_boolean",
      Ne = "EV_double",
      be = "EV_string",
      wQ = "EV_doubleArr",
      PQ = "EV_armour",
      UQ = "EV_other",
      FQ = "EV_cosmetics",
      DQ = "OEV_boolean",
      uQ = "OEV_int",
      jQ = "OEV_double",
      pQ = "OEV_string",
      oQ = "OEV_stringArr",
      LQ = "OEV_meshScaling",
      KQ = "IV_int",
      tQ = "IV_string",
      eQ = "IV_doubleArr",
      QQ = "IV_double",
      hQ = "HV_int",
      EQ = "HV_slots",
      ZQ = "EnvV_string",
      gQ = "EnvV_double",
      WQ = "EnvV_doubleArr",
      nQ = "EnvV_boolean",
      sQ = {
        type: be,
        name: be,
        position: wQ,
        rotation: wQ,
        scale: Ne,
        speed: Ne,
        jumping: Xe,
        crouching: Xe,
        cameraPitch: Ne,
        armSwinging: Xe,
        heldItemName: be,
        heldItemEnchantmentTier: be,
        pose: be,
        followingEId: be,
        ridingVehicleEId: be,
        leaderboardTop: be,
        meshKind: be,
        meshOpts: be,
        followingOffset: wQ,
        shouldMatchFollowingEntityRotation: Xe,
        meshOffset: wQ,
        baseRenderHeading: Ne,
        armour: PQ,
        ee: UQ,
        playerCustomisations: FQ,
        variation: be,
        metaInfo: be,
        soundName: be,
        volume: Ne,
        refDistance: Ne,
        maxHearDist: Ne,
        rate: Ne,
        aiState: be,
        meshAttachments: be,
        meshParticleSystems: be
      },
      aQ = {
        opacity: jQ,
        zIndex: uQ,
        overlayColour: pQ,
        canSee: DQ,
        meshScaling: LQ,
        nameTagInfo: pQ,
        multilineTextBox: pQ,
        hasPriorityNametag: DQ,
        ranks: oQ,
        nameColour: pQ,
        _isAlive: DQ,
        _invisibleEffect: DQ,
        _invincible: DQ,
        killfeedColour: pQ,
        hideNameSeed: uQ,
        _glowingEffect: DQ,
        lockHeadToBody: DQ
      },
      AQ = {
        itemName: tQ,
        amount: KQ,
        position: eQ,
        size: QQ,
        attributes: tQ
      },
      lQ = {
        skyBox: ZQ,
        fogColourOverride: ZQ,
        fogChunkDistanceOverride: gQ,
        cameraTint: WQ,
        fogOnSkybox: nQ,
        fogBlockDistanceOverride: gQ
      },
      dQ = {
        type: "array",
        items: "double"
      },
      HQ = {
        type: "array",
        items: "int"
      },
      qQ = {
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
      MQ = {
        type: "map",
        values: dQ
      };

    function mQ(ww, Pw) {
      return {
        type: "record",
        name: ww,
        fields: [{
          name: "x",
          type: Pw
        }]
      }
    }
    const fQ = {
        type: "array",
        items: {
          type: "record",
          name: "OtherEntityDeltaEntry",
          fields: [{
            name: "i",
            type: "int"
          }, {
            name: "v",
            type: ["null", mQ(DQ, "boolean"), mQ(uQ, "int"), mQ(jQ, "double"), mQ(pQ, "string"), mQ(oQ, {
              type: "array",
              items: "string"
            }), mQ(LQ, MQ)]
          }]
        }
      },
      BQ = {
        type: "array",
        items: {
          type: "record",
          name: "EntityDeltaEntry",
          fields: [{
            name: "i",
            type: "int"
          }, {
            name: "v",
            type: ["null", mQ(Xe, "boolean"), mQ(Ne, "double"), mQ(be, "string"), mQ(wQ, dQ), mQ(PQ, qQ), mQ(UQ, fQ), mQ(FQ, {
              type: "map",
              values: "string"
            })]
          }]
        }
      },
      zQ = {
        type: "array",
        items: {
          type: "record",
          name: "ItemDeltaEntry",
          fields: [{
            name: "i",
            type: "int"
          }, {
            name: "v",
            type: ["null", mQ(KQ, "int"), mQ(tQ, "string"), mQ(QQ, "double"), mQ(eQ, dQ)]
          }]
        }
      },
      YQ = {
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
      SQ = {
        type: "record",
        name: "HotbarDeltaEntry",
        fields: [{
          name: "i",
          type: "int"
        }, {
          name: "v",
          type: ["null", mQ(hQ, "int"), mQ(EQ, YQ)]
        }]
      },
      iQ = {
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
      kQ = {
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
      xQ = {
        type: "array",
        items: {
          type: "record",
          name: "EnvironmentDeltaEntry",
          fields: [{
            name: "i",
            type: "int"
          }, {
            name: "v",
            type: ["null", mQ(ZQ, "string"), mQ(gQ, "double"), mQ(WQ, dQ), mQ(nQ, "boolean")]
          }]
        }
      },
      GQ = [{
        name: "Qe",
        type: "record",
        fields: [{
          name: "pos",
          type: HQ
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
          type: HQ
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
      vQ = [{
        name: "playSound",
        type: "record",
        fields: [{
          name: "CF",
          type: "string"
        }, {
          name: "volume",
          type: "double"
        }, {
          name: "rate",
          type: "double"
        }, {
          name: "cF",
          type: ["null", {
            type: "record",
            name: "SoundPosSettings",
            fields: [{
              name: "TF",
              type: ["null", "string", dQ],
              default: null
            }, {
              name: "JF",
              type: ["null", "double"],
              default: null
            }, {
              name: "VF",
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
          name: "QU",
          type: "string"
        }, {
          name: "hU",
          type: "int"
        }, {
          name: "animationScript",
          type: ["null", "string"]
        }, {
          name: "EU",
          type: "double"
        }, {
          name: "ZU",
          type: "double"
        }]
      }, {
        name: "bullet",
        type: "record",
        fields: [{
          name: "GF",
          type: "string"
        }, {
          name: "bulletDirections",
          type: {
            type: "array",
            items: dQ
          }
        }]
      }, {
        name: "lifeformHealth",
        type: "record",
        fields: [{
          name: "iU",
          type: "string"
        }, {
          name: "Nw",
          type: ["null", "double"],
          default: null
        }, {
          name: "bw",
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
          name: "Fw",
          type: "double"
        }, {
          name: "angle",
          type: "double"
        }, {
          name: "Dw",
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
      CQ = [{
        name: "position",
        type: dQ
      }, {
        name: "direction",
        type: dQ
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

    function yQ() {
      const ww = [{
        name: "entities",
        type: {
          type: "map",
          values: BQ
        }
      }, {
        name: "items",
        type: {
          type: "map",
          values: zQ
        }
      }, {
        name: "camera",
        type: {
          type: "record",
          name: "ReplayCameraState",
          fields: CQ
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
              items: SQ
            }
          }]
        }],
        default: null
      }, {
        name: "playerHud",
        type: ["null", iQ],
        default: null
      }];
      return ww.push({
        name: "effects",
        type: ["null", {
          type: "array",
          items: {
            type: "record",
            name: "ReplayActiveEffect",
            fields: [{
              name: "iU",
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
      }), ww.push({
        name: "uiElements",
        type: kQ
      }, {
        name: "environment",
        type: xQ
      }, {
        name: "structuralEvents",
        type: {
          type: "array",
          items: GQ
        }
      }, {
        name: "ephemeralEvents",
        type: {
          type: "array",
          items: vQ
        }
      }), ww
    }
    const RQ = {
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
                name: "yt",
                type: "int"
              }, {
                name: "position",
                type: dQ
              }, {
                name: "direction",
                type: dQ
              }, {
                name: "easing",
                type: dQ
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
    let OQ;

    function cQ(ww) {
      if (9 === ww) return OQ ??= (Pw = [{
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
            name: "he",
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
              type: HQ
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
            fields: yQ()
          }
        }
      }, RQ], re().Type.forSchema({
        type: "record",
        name: "RecordingState",
        fields: Pw
      }, {
        st: Object.create(null)
      })), OQ;
      var Pw
    }
    var TQ = Uw(5807);
    let JQ, VQ, rQ, IQ;
    const XQ = 12;
    var NQ, bQ;
    const wh = [0, 1, 8, 255, "length", "undefined", 63, 6, "fromCodePoint", 7, 12, "push", 91, 8191, 88, 13, 14, 3, 4, !1, 16, 96, !0, 97, 98, 15, 93, 33554432, 2, 67108864, 10, 5, 11, 9];

    function Ph(ww) {
      return typeof DE !== wh[5] && DE ? (new DE).decode(new uE(ww)) : typeof jE !== wh[5] && jE ? jE.from(ww).toString("utf-8") : LE(ww)
    }

    function Uh() {}

    function Fh() {
      Fh = function() {}
    }
    var Dh, uh;
    Fh(NQ = {}, bQ = ['snKq),CYsVXC5^O39!HJX=DZoWO!8In1ZJ"=&_g@v^$Z;zCtuoYJ{', "51C1Z#OmQn{&ubj7~m[_Gx{j#X0tbNpoQtWB,02v", '<7Mq"NmZ#X]q@ITY7NE#_#WZ=~M#w*XAEi{`0zw;V{IA{U!Zu{r4', "6[X=h|tDpaW)4rvz", '4RZ$3kXvWX<`3XMh"m3}1yM~5n', "?t!R1yxZt*QE3U", "<fSJ27ZZ+&}E)PtA`VynKjs,~J,!E*+AYGknFFH", "sX32$|)ur~]xRp41MIV2ExNAd&7tx?Fp", "mor`kNm&IxNtW0Nl/j;i?fRq5~0FCxqkVN6n*", "<WYJWhZjvnvPV3:1{{&.y`Z`fXgN3y0N+VU", '^x0"^`Tj3Eq&0zCY=*3}SMn@";4S7*>pUegd5W+w6/]ETgRN|[<"??H', "829=yM9Z5nt@7];taSwe1y7v", '"fSJY>xj0JCaH7shSjQqMsJj%{r', 'lx82>N1(vn1"v', '+X_er7ZDB@sdN3aV$n|Mi,(;;/y!}8hV=WBib#Vlv{"1V3N~4.ViB7$P', "(GTd:zsmM{Ds,8Imw1BRI]H,an5QPbENOfQgghe(w^&", "x*Mq.AXE()lI4gFmHJ7i7:iqD~9g+I`k}/RMAJH", "})NBO:1>saNK!lrVcGZ}K_.PDFeXv", "vLc`cAa;wqpi.Uqk", 'Ya.p>="")V4UA&*mMf24', "eh1eI2WirX4aUb+Y`avJkrH", "52V$u}i~;/RS2*7~J;#o4kGjDnJCIpH$Fh4.A}cPfW+=m?*", "%UTd6>+dCJ>K%37~Jn{`Ok;v", 'g^B"K`G&i', ')S5JxIq$H{*G/I#76U}1%}{";a&)V_fpCG0R]8/Z[Xph!lsty1{o@8b"W^m', "S.}1;E6mj~+QBU", "*x(=sjcPX/<vQ]A1neQqD`dufqJ~x?,tq.(gxwZ$*XJeu*kl", "Os^#BhvuKJe:mpMmWSJ1*#0Y=W3w3XG~whNBGFj~_aV(n3ES&N|b}#}Z/DxCv", "9U,#2&nv?J^adkvZm/BR", "@eRgr9%d|uPpL&Q1BI+iRBH", "CaoBgh*q|@nJE&U~|ftBmsR,unGKwkbz{S<:Uj+AhxSVv", "fmS:v9`ZKu4_*gEo2;E#P_Tjd", 'GJy:]MY@J@Z&dM|Y7asn/y"5j~2:!b?p(S6e8ftq}XR&Pl?hRowtUF$"U', "J/Yik5/50@8)MrXYLhd#0I)lkDh4<*qN", ":s`.y`&j%JmIn9IpfG3iWFH", "kyfd2!oAC@P2}lloS/jtP9[mZVs", 'Cyf"7(RZ~x^htU7lQUz`=Blu?D@r!0E[8X_i`8I"EsH%=Z[u21v({', 'ynYJV?s"N@WdH^6o)N9b%|P[hnC19yUNpxEtcNY>*X!l/y`kpjUo_8vl:V', "SjxopX,Z)/zdzXvV//U", "+fzd[(8v|Dt&Y3lo%G6e#MaYtabIm?mkyau_o", 'aJQM[sHZGJ2)1]3mY`1#??qq`/g2M@t$mLV2fA6GzDvP&lVpAnp_6"GGi', '(hI:<Mg@tX~(#UA$j;D2wz$$N&KjTr1[xtRM"!K5R', "1jr#1}cjsa]qC3#b{.v$z>K$H^7V%R+AkxS}mJK{UuoV(!qu~mep@#H", "+XIpw#5{g", "C;1etAldYWq3w!87w1nJ!_|oIC%#)7WZxIj:n0x&>qC/cU", "vA@1c2TZ]n_=^])kpG`F2NLvB&,;s^8h~oL._w2SR", '.x0RrxSYR;32irYu;29=xF5Zg&"#R_A~|H', "pxGML!~jOXbZL&5mvn~.;xH&#sQ5=R", "{E&.!xX@;/L*I?&YVN5iB=c5en,x:I9p}al_nWGi(VJ5O0t[|fSR", 'ZxH2S"J$H^lVQ!1ViEmiL!~`?uW*8IWoVjU', "MbQ=V#r@Es/](*G~", "4oq$p?QSX/9Mt>DSrVX.[N~P", "u.2_G_eYM{f4n3_bl`Go<f6{paaK$glhqE&q;jzZ#s#qNRfu", '8i}yRwOGC@WCXkh$})9M)?^l1x$B~NBA>1kROX*"g', '~JGy(``~Ru)J+x4bJbV2GB&,}~/UA]ltKn`.[(B>M^o"t>9p5UC1s7fv', 'wa0#"Ejm$~%p#ycu[;:.!IbP', '0:O2Ph5mWXZ&Lkvzj{p.D7h$~E#vsp@p7o2F+"H~3{2#bbQ1&yr`^kEo?n', 'QJ)oS0/jmabBJl^7RyD:N58oADdp"U7lFH', "Li6it5e>%Jph8zNZg;v", 'Tm7"^WMjjCLC,lN1tGJ"H&1dAu*@hr<oOIU', "HnoB[J6,cqe1gI;Y", 'uEf"Jh,5,Dh_oeV7lxlpF7m~hELVI^EViG?g$>k~enmdWlfuEW8q', 'IUrBS"&mRJJ5#x>bg`e2C0uA.;{Gk!bt', "Ji=dK_U<kDEj@IW$RJ2Fb;(0vnN11P", "HEP(XhC>KuJdg3*7nbL_.yC>N&ZUt?3mLV$d;!+;Cu(`bM:15i2FgFO,Qu=.v", "s2p=vxxP", "bn=y8%x&s/V0J!+S<7qi(W&Zzn7", '$nUoA}""t*#zH^:l)`P2H,_i%^mV4rSo{N!"B2H', "S2ynfGvY?;r*v_ZA5f8.HzE@L*H$|ZPS,f,RRjH", '.;XFYJj{IFo06Ua1^Nm:B!T&=*1_dp!ZHxuo$|q"3;J*q^ES%i7tvzH', "@.c`rhL;lVX", "paoRdhIDvEyQCNQNlSg1sjZ,jKb4;_~m~y~_l#Von4zwH", '!Wo"2(Zq?u#R7]hV{RMqVkB|4*', "5!|#Me>|&WY5]P|t1jknoryo[XZ#sR", ".`SRc]>Ym&:Q]lKZDI^%NXkZ#V?oK8E[7Jkdz(PzkD|`4gJA:U(om(YdVJ,Tv", "5XgdcrTj@*%VAbTm+sh(58VAjELU]0CpNVB:OXdFU", "9/A=$}/D9DGs[NvSRESRPWYu.nICo_<ArJ;i00odl&&", "PxV(?0u>PJ$0BUWA", '#awegI!$"DO!UbjmqbxFNXK$N@h*t?01zJ{d+XMD8n7*l3aStLb.4`~Zv{', "LNJd9}@vFD>1~g", "EaSt80K$7&$p{UQZDmq${z&~*Cc", ',V}y"]H', "iJ$tYEoFjq^pUbW[$;A_Jju>=X#=~baNdSh2xxV83K_:v", ']1[.Tmt$*CC_S>bzm;}"@', "ZJ&2H7H$(/1#DxvSG[M_yB$Pz@%h6^ZY@R7n", "DiQoJFnl~{4(8z^bHCx=p?C@b/xKX*vN}X&FLEv<_/SBJ@t[Lyd}N5H", "NJ@1W`?v", "bcDvb[<+", "9&T.|C2+", "W(GQ.", "0W,[_>:(", "<<)$;", '")aG,B3+', "Z%42H_~R", "e_S/3BFR", "K2j}^", "#u6r", "DuS/xa?R", ",2eU", "yuA&tO[R", "]xbK.8]g", "bLl&", "s9J[", "xL{F<79D"]), Fh(FE = function() {
        var ww, Pw, Uw, Fw = [function() {
          return globalThis
        }, function() {
          return global
        }, function() {
          return window
        }, function() {
          return new Function("return this")()
        }];
        Fh(ww = void 0, Pw = []);
        try {
          Fh(ww = Object, Pw[wh[11]]("".__proto__.constructor.name))
        } catch (uE) {}
        ww: for (Uw = wh[0]; Uw < Fw[wh[4]]; Uw++) try {
          var Dw;
          for (ww = Fw[Uw](), Dw = wh[0]; Dw < Pw[wh[4]]; Dw++)
            if (typeof ww[Pw[Dw]] === wh[5]) continue ww;
          return ww
        } catch (uE) {}
        return ww || this
      }() || {}, DE = FE.TextDecoder, uE = FE.Uint8Array, jE = FE.tt, pE = FE.String || String, oE = FE.Array || Array, LE = function() {
        var ww, Pw, Uw = new oE(128);
        return Fh(ww = pE[wh[8]] || pE.fromCharCode, Pw = []),
          function(Fw) {
            var Dw, uw, jw, pw;
            for (Fh(uw = void 0, jw = Fw[wh[4]], Pw[wh[4]] = wh[0]), pw = wh[0]; pw < jw;) Fh(uw = Fw[pw++], uw <= 127 ? Dw = uw : uw <= 223 ? Dw = (31 & uw) << wh[7] | Fw[pw++] & wh[6] : uw <= 239 ? Dw = (uw & wh[25]) << wh[10] | (Fw[pw++] & wh[6]) << wh[7] | Fw[pw++] & wh[6] : pE[wh[8]] ? Dw = (uw & wh[9]) << 18 | (Fw[pw++] & wh[6]) << wh[10] | (Fw[pw++] & wh[6]) << wh[7] | Fw[pw++] & wh[6] : (Dw = wh[6], pw += wh[17]), Pw[wh[11]](Uw[Dw] || (Uw[Dw] = ww(Dw))));
            return Pw.join("")
          }
      }()),
      function(ww) {
        return typeof NQ[ww] === wh[5] ? NQ[ww] = function(ww) {
          var Pw, Uw, Fw, Dw, uw, jw, pw;
          for (Fh(Pw = "" + (ww || ""), Uw = Pw.length, Fw = [], Dw = wh[0], uw = wh[0], jw = -wh[1]), pw = wh[0]; pw < Uw; pw++) {
            var ow = 'HvPURgidqn4){@*^3V~u/CTSZlbpto$1.%hAzNk7mY[Lcfj>IeM2"FJBs;&XxrWEDaKQG0!y_:`(#=}w58]?9|,<6+O'.indexOf(Pw[pw]);
            if (ow !== -wh[1])
              if (jw < wh[0]) jw = ow;
              else {
                Fh(jw += ow * wh[12], Dw |= jw << uw, uw += (jw & wh[13]) > wh[14] ? wh[15] : wh[16]);
                do {
                  Fh(Fw.push(Dw & wh[3]), Dw >>= wh[2], uw -= wh[2])
                } while (uw > wh[9]);
                jw = -wh[1]
              }
          }
          return jw > -wh[1] && Fw.push((Dw | jw << uw) & wh[3]), Ph(Fw)
        }(bQ[ww]) : NQ[ww]
      }(86) in Uh && function() {
        var ww = function(ww) {
          var Pw, Uw, Fw, Dw, uw, jw, pw = wh[0];
          for (Fh(Pw = {}, Uw = wh[0], Fw = wh[0], Dw = wh[0], uw = ww.length), jw = wh[0]; jw < uw; jw++) {
            var ow;
            for (Fh(Pw = {}, Uw = wh[0], Fw = wh[1]), ow = jw + wh[1]; ow < uw; ow++) ww[jw].x !== ww[ow].x || ww[jw].y !== ww[ow].y ? (Pw[Dw = ww[jw].y === ww[ow].y ? Number.MAX_SAFE_INTEGER : (ww[jw].x - ww[ow].x) / (ww[jw].y - ww[ow].y)] || (Pw[Dw] = wh[0]), Fh(Pw[Dw]++, Uw = Math.max(Uw, Pw[Dw]))) : Fw++;
            Fh(Uw += Fw, pw = Math.max(pw, Uw))
          }
          return pw
        };
        console.log(ww)
      }(), (() => {
        function ww(ww) {
          return typeof NQ[ww] === wh[5] ? NQ[ww] = function(ww) {
            var Pw, Uw, Fw, Dw, uw, jw, pw;
            for (Fh(Pw = "" + (ww || ""), Uw = Pw.length, Fw = [], Dw = wh[0], uw = wh[0], jw = -wh[1]), pw = wh[0]; pw < Uw; pw++) {
              var ow = '6`+4|}zoAX?k3,"(fZ<lh>Ka~y.d#VeWvGJDs1NR)/O$xjrY%gwHu&:BMb8F2;]E05t*cCQLU9SIp[@im=^T7P!{_qn'.indexOf(Pw[pw]);
              if (ow !== -wh[1])
                if (jw < wh[0]) jw = ow;
                else {
                  Fh(jw += ow * wh[12], Dw |= jw << uw, uw += (jw & wh[13]) > wh[14] ? wh[15] : wh[16]);
                  do {
                    Fh(Fw.push(Dw & wh[3]), Dw >>= wh[2], uw -= wh[2])
                  } while (uw > wh[9]);
                  jw = -wh[1]
                }
            }
            return jw > -wh[1] && Fw.push((Dw | jw << uw) & wh[3]), Ph(Fw)
          }(bQ[ww]) : NQ[ww]
        }
        const Pw = wh[20],
          Uw = ww(87) + ww(wh[14]) + ww(89),
          Fw = [wh[0], wh[1], wh[28], wh[17]].map((ww => {
            let Pw = wh[0];
            for (let Fw = wh[17]; Fw >= wh[0]; Fw--) {
              function Dw(ww) {
                var Pw, Uw, Fw, Dw, uw, jw, pw;
                for (Fh(Pw = "" + (ww || ""), Uw = Pw.length, Fw = [], Dw = wh[0], uw = wh[0], jw = -wh[1]), pw = wh[0]; pw < Uw; pw++) {
                  var ow = '?w(69$%txABlLp1<~v`.kIjWqC2M];^N4a*Js/f_:y|53VP>b"Xu,[0#rUnT@zDQiE7})F!&coHhGOZRmdKSY8eg+={'.indexOf(Pw[pw]);
                  if (ow !== -wh[1])
                    if (jw < wh[0]) jw = ow;
                    else {
                      Fh(jw += ow * wh[12], Dw |= jw << uw, uw += (jw & wh[13]) > wh[14] ? wh[15] : wh[16]);
                      do {
                        Fh(Fw.push(Dw & wh[3]), Dw >>= wh[2], uw -= wh[2])
                      } while (uw > wh[9]);
                      jw = -wh[1]
                    }
                }
                return jw > -wh[1] && Fw.push((Dw | jw << uw) & wh[3]), Ph(Fw)
              }

              function uw(ww) {
                return typeof NQ[ww] === wh[5] ? NQ[ww] = Dw(bQ[ww]) : NQ[ww]
              }
              Pw = Pw << wh[2] | Uw[uw(90) + uw(wh[12])](ww * wh[18] + Fw)
            }
            return Pw >>> wh[0]
          })),
          Dw = (ww, Pw) => ww << Pw | ww >>> 32 - Pw,
          uw = (Pw, Uw, Fw, uw, jw) => {
            ww(92) + "v" in Uh && function() {
              var ww, Pw, Uw, Fw = function(Pw) {
                var Uw = [];
                return (Pw === wh[1] || Pw >= wh[18]) && ww(Uw, [], Pw, wh[0]), Uw
              };
              Fh(ww = function(Fw, Dw, uw, jw) {
                var pw;
                for (pw = jw; pw < uw; pw++) {
                  var ow;
                  if (Dw.length !== pw) return;
                  for (ow = wh[0]; ow < uw; ow++) Uw(Dw, [pw, ow]) && (Fh(Dw.push([pw, ow]), ww(Fw, Dw, uw, pw + wh[1])), Dw.length === uw && Fw.push(Pw(Dw)), Dw.pop())
                }
              }, Pw = function(ww) {
                var Pw, Uw, Fw = [];
                for (Pw = ww.length, Uw = wh[0]; Uw < Pw; Uw++) {
                  var Dw;
                  for (Fw[Uw] = "", Dw = wh[0]; Dw < Pw; Dw++) Fw[Uw] += ww[Uw][wh[1]] === Dw ? "Q" : "."
                }
                return Fw
              }, Uw = function(ww, Pw) {
                var Uw, Fw = ww.length;
                for (Uw = wh[0]; Uw < Fw; Uw++) {
                  if (ww[Uw][wh[0]] === Pw[wh[0]] || ww[Uw][wh[1]] === Pw[wh[1]]) return wh[19];
                  if (Math.abs((ww[Uw][wh[0]] - Pw[wh[0]]) / (ww[Uw][wh[1]] - Pw[wh[1]])) === wh[1]) return wh[19]
                }
                return wh[22]
              }, console.log(Fw))
            }(), Fh(Pw[Uw] += Pw[Fw], Pw[jw] = Dw(Pw[jw] ^ Pw[Uw], wh[20]), Pw[uw] += Pw[jw], Pw[Fw] = Dw(Pw[Fw] ^ Pw[uw], wh[10]), Pw[Uw] += Pw[Fw], Pw[jw] = Dw(Pw[jw] ^ Pw[Uw], wh[2]), Pw[uw] += Pw[jw], Pw[Fw] = Dw(Pw[Fw] ^ Pw[uw], wh[9]))
          };
        IQ = (ww, Uw, Dw, jw) => {
          function pw(ww) {
            return typeof NQ[ww] === wh[5] ? NQ[ww] = function(ww) {
              var Pw, Uw, Fw, Dw, uw, jw, pw;
              for (Fh(Pw = "" + (ww || ""), Uw = Pw.length, Fw = [], Dw = wh[0], uw = wh[0], jw = -wh[1]), pw = wh[0]; pw < Uw; pw++) {
                var ow = 'b4R7ULdx}!r".1Zuf0D|A6Fyvm[]H^#X/<WEpe?8>P:Yq9~(w+5@Kc2BgI=)%MnC;`,S{$z_kVaQ3&t*GONjhTJslio'.indexOf(Pw[pw]);
                if (ow !== -wh[1])
                  if (jw < wh[0]) jw = ow;
                  else {
                    Fh(jw += ow * wh[12], Dw |= jw << uw, uw += (jw & wh[13]) > wh[14] ? wh[15] : wh[16]);
                    do {
                      Fh(Fw.push(Dw & wh[3]), Dw >>= wh[2], uw -= wh[2])
                    } while (uw > wh[9]);
                    jw = -wh[1]
                  }
              }
              return jw > -wh[1] && Fw.push((Dw | jw << uw) & wh[3]), Ph(Fw)
            }(bQ[ww]) : NQ[ww]
          }
          const ow = new DataView(Uw[pw(wh[26])], Uw[pw(94) + pw(95)], XQ),
            Lw = new Uint32Array(Pw);
          Fh(Lw[pw(wh[21])](Fw), Lw[pw(wh[21])](ww, wh[18]), Lw[wh[15]] = ow[pw(wh[23]) + pw(wh[24])](wh[0], wh[22]), Lw[wh[16]] = ow[pw(wh[23]) + pw(wh[24])](wh[18], wh[22]), Lw[wh[25]] = ow[pw(wh[23]) + pw(wh[24])](wh[2], wh[22]));
          const Kw = new Uint32Array(Pw),
            tw = new Uint8Array(Kw[pw(wh[26])]);
          for (let ew = wh[0], Qw = Dw; ew < jw[pw(99)]; ew += Pw * wh[18], Qw++) {
            function hw(ww) {
              var Pw, Uw, Fw, Dw, uw, jw, pw;
              for (Fh(Pw = "" + (ww || ""), Uw = Pw.length, Fw = [], Dw = wh[0], uw = wh[0], jw = -wh[1]), pw = wh[0]; pw < Uw; pw++) {
                var ow = 'zgDRO3#rB[&%fcVL(,A0{l^xC69d}$b~+uX@G`j*"ienWtTs12UHy>NKk_5]4w;oJpv=MS?|YIP!ZF<qm7EhQ8a/).:'.indexOf(Pw[pw]);
                if (ow !== -wh[1])
                  if (jw < wh[0]) jw = ow;
                  else {
                    Fh(jw += ow * wh[12], Dw |= jw << uw, uw += (jw & wh[13]) > wh[14] ? wh[15] : wh[16]);
                    do {
                      Fh(Fw.push(Dw & wh[3]), Dw >>= wh[2], uw -= wh[2])
                    } while (uw > wh[9]);
                    jw = -wh[1]
                  }
              }
              return jw > -wh[1] && Fw.push((Dw | jw << uw) & wh[3]), Ph(Fw)
            }

            function Ew(ww) {
              return typeof NQ[ww] === wh[5] ? NQ[ww] = hw(bQ[ww]) : NQ[ww]
            }

            function Zw() {
              function ww(ww) {
                return ww[wh[1]] * wh[29] + (ww[wh[0]] < wh[0] ? wh[27] | ww[wh[0]] : ww[wh[0]])
              }

              function Pw(ww) {
                switch (((ww & wh[27]) !== wh[0]) * wh[1] + (ww < wh[0]) * wh[28]) {
                  case wh[0]:
                    return [ww % wh[27], Math.trunc(ww / wh[29])];
                  case wh[1]:
                    return [ww % wh[27] - wh[27], Math.trunc(ww / wh[29]) + wh[1]];
                  case wh[28]:
                    return [((ww + wh[27]) % wh[27] + wh[27]) % wh[27], Math.round(ww / wh[29])];
                  case wh[17]:
                    return [ww % wh[27], Math.trunc(ww / wh[29])]
                }
              }
              let Uw = ww([wh[28], wh[18]]),
                Fw = ww([wh[1], wh[28]]),
                Dw = Uw + Fw,
                uw = Dw - Fw,
                jw = uw * wh[28],
                pw = jw / wh[28];
              Fh(console.log(Pw(Dw)), console.log(Pw(uw)), console.log(Pw(jw)), console.log(Pw(pw)))
            }
            Ew(100) + "j" in Uh && Zw(), Fh(Lw[wh[10]] = Qw, Kw[Ew(101)](Lw));
            for (let Ww = wh[0]; Ww < wh[30]; Ww++) Fh(uw(Kw, wh[0], wh[18], wh[2], wh[10]), uw(Kw, wh[1], wh[31], wh[33], wh[15]), uw(Kw, wh[28], wh[7], wh[30], wh[16]), uw(Kw, wh[17], wh[9], wh[32], wh[25]), uw(Kw, wh[0], wh[31], wh[30], wh[25]), uw(Kw, wh[1], wh[7], wh[32], wh[10]), uw(Kw, wh[28], wh[9], wh[2], wh[15]), uw(Kw, wh[17], wh[18], wh[33], wh[16]));
            for (let nw = wh[0]; nw < Pw; nw++) Kw[nw] += Lw[nw];
            const gw = Math[Ew(102)](Pw * wh[18], jw[Ew(103)] - ew);
            for (let sw = wh[0]; sw < gw; sw++) jw[ew + sw] ^= tw[sw]
          }
        }
      })();
    const jh = ["b", 0, 1, 8, 3, "a", "i", "g", 12, 6, 4, 255, "length", 2, 149, "undefined", void 0, "c", "d", 86, 63, "fromCodePoint", 7, "push", 5, 76, 132, 79, 249, 91, 134, 8191, 88, 13, 14, 177, null, 26, 235, 39, 146, 9, 158, "e", 81, "h", 72, 127, 128, 45, 126, 87, 104, 71, 145, 123, 192, 234, 115, 215, 21, 206, 237, 74, 48, 112, 17, 144, 179, "f", !0, 150, 84, 47];

    function ph(...ww) {
      return ww[jh[12]] = jh[2], typeof DE !== jh[15] && DE ? (new DE).decode(new uE(ww[jh[1]])) : typeof jE !== jh[15] && jE ? jE.from(ww[jh[1]]).toString("utf-8") : LE(ww[jh[1]])
    }

    function oh() {}

    function Lh() {
      Lh = function() {}
    }
    Lh(Dh = {}, uh = ["U7;gA+vpEnfgcIG=hW24md9m.A$r13XP)F)gRsG!&ABpPdE7", "`DQDJ;Y", "sXA+w<F!_le8d}g", "Mw@Vl)Uv{0^#n<F9^+:&Bd1EynP=pRP9;0I&f1E{Lge0<uI`3wASC", "SzMhEUbc50%G*pMtZ$h4B.H![y,BwrC.P5.^tdPkx", 'CIu~&A"c|#<:Xie{Csf4r[C?A0lRN@<%}WI7[ZDAMFqqd@D', "I^]gM^H!c!ij)$!{{OeqwUUvb`<<@K,B+R0eNZuC1y^", "o$bhnwg?MFEf2;aW/e^?X<?suyzQd]T9kw2<F6<E", 'ls.Pn6.vW8b_"[jC9Cd7rkOEM9r0Qr,e=X;hjsY', "[DuBM;W{o!i+aAV[OjE", 'e8"3sd8c', '="9^>_a(q8WGE', "+^ux}X7`_;naem9.iC!^8.F{)2A$[@}(Q$ABw+Dk5#b", "VI|+MHYkhn(G$]Q=xh<DzAqs|0tQ;oEWDax^h?!ZDAz(cd9.>j1_>f5yBnb", '`+@DX(fqszvG8RnI};^|x0~N]aRo)"`8"8fu6%GZa66u#i', "aWC=m+Qpz9(1N#t@W^T6~NIxjy)Ta#O[T+(Se)/(5#", '|HB_=)J{`!H?o<g"x^YDr02jgAyP!3Dpg"Q4', '$t$eU_ct]}Cwby:X^"d7~kDPhC?|)ccIB4G<XQkkB0^', '+"=B_qhv*80CEwbX`}h41q)BD', "&H!hd}Oy@#YVXyC8@^rJ2},9D", "9IMg#ql`ma{?`c|[cv*<Uby69Cr=T#CX1+O_pmDs>2cVC]EWS7thB?Y", "BO?SjwQvEah7};YPvu[uD1x{l#+zDiYW94s_ma^A[2M66u", 'c5U"2XDp9rU>jr0(w"#&oJ|aFrdQg=^.Z#"3C1)yUyrDG#FW++4D$&Y', 'I+Y^bS[viAUTBKf"Awy?L+t.e#', "vu.Dq[](O8m:E", "+^6_gwi`94EJm$AtjHR", "1Ri~xGekhvmuB37I:+R", "3^IeJdkvu", '.RW4}w"cl8%#g=G=Lj04M)<{@A;nE}i5S#Dx', '^D3^j3CQ"8z#z=*>*06qEsF(2aZC=#9=7jj"G[8N``uymAI@.qlhgkpg49', "s!ch1k|+<!6", "W^M+bVm!n}93O#5`Sz|DU0Lpo}N]~IRPs8Iq#q6ZU2R31@4", "]$M6wV,W`}qzPIJ9q0RS^XayRvoaW#}(QeuBR3AqR4m<rc!t%4]DQ?+WM;Q<E", 'vW#_nsfC"8;', "=^07^aiVQvA(9kS=WWh^H<0v(}73A[#", 'xO~V$&Sx_z%;ZwG%2jj7u0LPy:,$$yJ98abg/J8sdg2|<<*X%w"=/OB6u', '}j>&Lzpk(`cDr#jpkj.^l)s.24?(^<aIg"lSdAec*yfq_)y%K^ni:', '>"I~wVYCsg', "m.d7u3_ppyk:($be08Gu<%s.p8EcK)be+Xaec}psaap&UR", '(v1"pOFVu', ":^c+Wbss#r6eQ)D", "Dh*4v))yd#wuSp/>Ol0u:.Mv}9F;0@[C!0Pu`1I]y:*$syAt!9R", 'GD&uo[8?agTQ"]+{h!>uZ;Ac', 'fem<kmr{(^`=3)q"y}_i(.;{4~!(JKCXVt<^p.HyqFC~l[g', ")F17_)[Q`4e", '4"NOK_O!,Aos|kFIcnHqNOd(M#73yd_`!4:q++kc', 'c4Q^2&Hx)v!$#[cCa4`hk("k:yU}F}z(LO/+`!bc', "1tC32%NN}z`1*u=Ber;gv[FE", 'ca:73]hNV;Xp$](C*FXS#qbPorohj=l"uBAg.j]xSCcIao_"bY', '!""3/)qDB:eXo@Xk~IqhPfUs|0s?E', "s5Pee^LAJv&", "Lq6~1k{Z82._U(>eIIh|%<Y", "aw}B?oI1wCk", ",8/DPZ1BCv8G&rk9yuui]]3N}gQg2)]%JIYD|}g2q8,C9wi7dX*4W!Y", "P}nB?zZ9Sl2uSp:=", '8hpJ|&"gpyGu)"%7{w"3~wly1AVu!31`yCc+5$P?~9+a%ohC:a{^3_pc', ")$)b+%Ia1`IR8;nP/H$<cUsc&2I", "bO3|m$ZWr:Uh#dr%<HP?dXnDR", '.D.Pl0UQ/F4dV#nIDqpfqb[2<!}z)"RplI>u7|Upu', ">jG^E3{({0@AF3Ek$RTBk;H`lF+ad3y%1Rbhb$;VPCh?N]v", "t54VTX$s.9&_M1Pp9rYD]k)xZAw1RRS=>OUSjGX?O2Q<iKA(3Y", "/zO?0qUsU!H98)hti<@+x0zcPrJ1l=wX)#Ix/)0s[Azl.m37NY", "s+We2s;(}#D85[K8@h<^K&Y", "[qYJ^3{!x22$Y", "i<+B2qfAwv]z=bYCeO]+n69E", "9}>JLo+{m6`o*R", '!89fZbL?*yCVwKx@c(Ou}G!m|0y3)"Ft&F.|);,Ex2y3r[4%CDj6~!ZE', "?F(h&+o?u42lpORP;4.4r_=6N2(G|uWX0w:7=", "9DUBJm?Po^L;mcTpfI`h&Sr`X4q|^<Ep,;.<7f.v)`|e5#`8w!A+tjY", "xCjii1Y", "ZDkS,Jx64Fx^WbcpN%1~", "$H9PRspk6`@", "uO2D(ZQXH0TadpBt5DfO%|=xR2}nE", "hIwD81YQSl87(cV[c}~h,f_XR^,T%cePtWP&Gq>c[y", "CaYDHVE{Y:s:c]~", "A9ji{(0A/9C+0IhPjjs7:", 'LWkBkV`mW8j;0]9%;wT~B.[k%yp~vriI@"@^F%O{)4WFE', "|IE=]?2CAl=10<v", 'A4$_1].A]r[?"]WBY.I7`!|yZ^kX}R', "}F~Ve;9]Jr3Q;#;k{F]^uXy1rrIwT[!e^#6&7ZaW1yXpE", "~Ibh|wTB0Cj:/kd95qf7>fFyEauG>#4@&9(S`bw?orRKE", "$8eSn]#p5gN6S}:ePXr4`[~$M#,$R[t[&+ZqhOJx^y6", ",%U62sW]^A9D$]r%Z|Nxi&>?~0ujg=|794=h3klEo!@=X@RIAOp^bA:E", 'jW;h"fHVX}rV8}nCyj4f2kVy!0wpsyXWc!/g', 'Zw5q5d~kTv<Q)"V%EnQ|k(a+=0C1;r,XgCViy', "~u5B^SY", "aWv~K[<(Y}3gx[%7w5fOkzcpKaI9^<V`", "r5oho15m$`M$=#dPAH+BI<{!o4j@^I1@C^P<!+R`t#", "Pqi~emEa[ArPrb?=/zg^Z).Q6`X9|k7I;FhPD}*Q}0p~E", ">^kSl[u22vP_Ad79]#6xJ.k2A0cV$$t@vj1u:O~?R^f$5;M{)|c3,;,E", "o@6q.zW(fr3@t<dkO0)B#]{1{F[x8=(9YBW4TqSaX}NBjr)X/+4^oJdBx", ")X>u@OAc", '9v)S9]A.5zH|N]g"f8>_9?m`wr3<?R', "m+8xvb}N~#r8*r{[74thuG?.lFh3HKaI7s>&u}#c", "Dji&=ZApLF1n_;AtxE", '%W"h%ZZBbrHp0y%7gs$ePOZZ5lT@[dBWOIKJ0}{`4FM2mcJpl<c', "nDj6][9Ek`?(L=T@7Rp4Z){Vn^VCjR", "9}Ubp[pgi^vjYR", "%+XSM!eC?25~z;nIs0?~NOekQCSQ~b~8x^nS404@S6y=XyJIzOL7cwK?V8", "i^%_((Bxk!w#/u", "njNe~__qu2^", "0FduV[%`rrQ>tyk@<8jSo!Dt!9", '?DZ""[?Q~8JFQ)*e75/+w+Z9,AxPeRX9RC>eSk|y&y|B;A7Wz8w|cN4E', '!"I7[jhP!8EfT#b.c5zDA6@{)4Nk#i', "Y:u~WODk84A$13a9+.Vg}6&{D", "A40&R3]B.8UTY", "|tUB(;Eat8=DtI#8)D17K!cP{F|h/w/eyaeS9", "C}9V#bGBWAjQQ}Ek38}6w<`ys6B_ika9%OJP2AY", '>v=hX?8k,2K3e;Q"%+i7v_<xfgcXM<m"s"J=f]<`,2SlE', "~5%?v)5y$A_qgK4@_Y", "UF%PJmvs0CxWt<x@@rAg", 'o$pVW!"Pn}FS*uT9!FniyqF{*FFS.=u9P!:u.mH`D', "rO#4|_>pKn{", '%OG<MH"c', '5jm_!}ay0gpAN]R@PF(Bwa2NA0"AG"DC(5Ag1&Y', "#hZbz}(m~F#~~dN{DE", "XB7<F3GZ``O|<@4[3D0&{md1)4bnI3L%#uP_Vb}st;_kgrWe", '5I67DXQvu`)z8;&Bgh{Po?QAq0&_/u^{$Rc=gqsc=8lAJu"W^Hr?KOi`Wy=', '7v(B0A!V&yY82r0p$t8SC]~kYvNb:KK"<OdeZ)^?PngDlc{`crB&h;>cUyH', "^^5h(fLc", "mJ.`#;>v", "}oK%LB@#", "KDFOHgnaKt:", ",mqMmi@b@S)", "InFOY<x.$3/", "In]skgtIEb", '/D$({J=bX^~N84^r"L};+vsw[z', '"9vN_Cd9#xjFMi;b8b,X]7hvtz', "Qp3}qgyr)tXQV(1SnEgC(J8r7b", "y5*(~#k+", "2~[C)]n9", "u/_;)yh9", "mvo#~Q5u", "R~+qCjk9", "$WXy.UG<", "KW9zPPD%3pQ", "}DD:RK.x", "|@4^I%T=", "65s+9%w=", "N@eB", "@@;/l%8=", "%ZD0n", "m@2N,0;", 'm@bG"JQ=', "W@,B", ",m]s[i4a", "I0KIi%8bID", "QiOf*Mo&", "5wVm", "y0Umn", "Mq[m", "Vi{IZ|O", "IBnkR|UN", "w]l*z9%e", "JD?_0mOO", "_+N]Xko&"]), Lh(FE = function(...ww) {
        Lh(ww[jh[12]] = jh[1], ww[jh[5]] = [function() {
          return globalThis
        }, function() {
          return global
        }, function() {
          return window
        }, function() {
          return new Function("return this")()
        }], ww[jh[2]] = jh[16], ww[jh[13]] = []);
        try {
          Lh(ww[jh[2]] = Object, ww[jh[13]][jh[23]]("".__proto__.constructor.name))
        } catch (uh) {}
        ww: for (ww[jh[14]] = jh[1]; ww[jh[14]] < ww[jh[5]][jh[12]]; ww[jh[14]]++) try {
          for (ww[jh[2]] = ww[jh[5]][ww[jh[14]]](), ww[jh[10]] = jh[1]; ww[jh[10]] < ww[jh[13]][jh[12]]; ww[jh[10]]++)
            if (typeof ww[jh[2]][ww[jh[13]][ww[jh[10]]]] === jh[15]) continue ww;
          return ww[jh[2]]
        } catch (uh) {}
        return ww[jh[2]] || this
      }() || {}, DE = FE.TextDecoder, uE = FE.Uint8Array, jE = FE.tt, pE = FE.String || String, oE = FE.Array || Array, LE = function(...ww) {
        return Lh(ww[jh[12]] = jh[1], ww[jh[5]] = new oE(jh[48]), ww[jh[2]] = pE[jh[21]] || pE.fromCharCode, ww[jh[17]] = []),
          function(...Pw) {
            for (Lh(Pw[jh[12]] = jh[2], Pw[jh[19]] = jh[16], Pw[jh[0]] = jh[16], Pw[jh[4]] = Pw[jh[1]][jh[12]], ww[jh[17]][jh[12]] = jh[1]), Pw[jh[18]] = jh[1]; Pw[jh[18]] < Pw[jh[4]];) Lh(Pw[jh[0]] = Pw[jh[1]][Pw[jh[18]]++], Pw[jh[0]] <= jh[47] ? Pw[jh[19]] = Pw[jh[0]] : Pw[jh[0]] <= 223 ? Pw[jh[19]] = (31 & Pw[jh[0]]) << jh[9] | Pw[jh[1]][Pw[jh[18]]++] & jh[20] : Pw[jh[0]] <= 239 ? Pw[jh[19]] = (15 & Pw[jh[0]]) << jh[8] | (Pw[jh[1]][Pw[jh[18]]++] & jh[20]) << jh[9] | Pw[jh[1]][Pw[jh[18]]++] & jh[20] : pE[jh[21]] ? Pw[jh[19]] = (Pw[jh[0]] & jh[22]) << 18 | (Pw[jh[1]][Pw[jh[18]]++] & jh[20]) << jh[8] | (Pw[jh[1]][Pw[jh[18]]++] & jh[20]) << jh[9] | Pw[jh[1]][Pw[jh[18]]++] & jh[20] : (Pw[jh[19]] = jh[20], Pw[jh[18]] += jh[4]), ww[jh[17]][jh[23]](ww[jh[5]][Pw[jh[19]]] || (ww[jh[5]][Pw[jh[19]]] = ww[jh[2]](Pw[jh[19]]))));
            return ww[jh[17]].join("")
          }
      }()),
      function(...ww) {
        return ww[jh[12]] = jh[2], typeof Dh[ww[jh[1]]] === jh[15] ? Dh[ww[jh[1]]] = function(...ww) {
          for (Lh(ww[jh[12]] = jh[2], ww[jh[5]] = 'YEcRuiDxg4~lvy#rK9C`8:>Wp@"=eBP7hJX(kI[%.{t5LHsmw<b+?6^&z!A;}d0a2FnTj1$O3|qV_SfGQ]o)UZN,*/M', ww[jh[0]] = "" + (ww[jh[1]] || ""), ww[jh[4]] = ww[jh[0]].length, ww[jh[10]] = [], ww[jh[8]] = jh[1], ww[jh[9]] = jh[1], ww[jh[7]] = -jh[2]), ww[jh[3]] = jh[1]; ww[jh[3]] < ww[jh[4]]; ww[jh[3]]++)
            if (ww[jh[6]] = ww[jh[5]].indexOf(ww[jh[0]][ww[jh[3]]]), ww[jh[6]] !== -jh[2])
              if (ww[jh[7]] < jh[1]) ww[jh[7]] = ww[jh[6]];
              else {
                Lh(ww[jh[7]] += ww[jh[6]] * jh[29], ww[jh[8]] |= ww[jh[7]] << ww[jh[9]], ww[jh[9]] += (ww[jh[7]] & jh[31]) > jh[32] ? jh[33] : jh[34]);
                do {
                  Lh(ww[jh[10]].push(ww[jh[8]] & jh[11]), ww[jh[8]] >>= jh[3], ww[jh[9]] -= jh[3])
                } while (ww[jh[9]] > jh[22]);
                ww[jh[7]] = -jh[2]
              } return ww[jh[7]] > -jh[2] && ww[jh[10]].push((ww[jh[8]] | ww[jh[7]] << ww[jh[9]]) & jh[11]), ph(ww[jh[10]])
        }(uh[ww[jh[1]]]) : Dh[ww[jh[1]]]
      }(119) in oh && function(...ww) {
        Lh(ww[jh[12]] = jh[1], ww[jh[26]] = function(...Pw) {
          return Lh(Pw[jh[12]] = jh[13], Pw[jh[5]] = [], Pw[jh[0]] = Pw[jh[1]].length, Pw[jh[1]].sort(((ww, Pw) => ww - Pw)), ww[jh[2]](Pw[jh[5]], [], jh[1], Pw[jh[0]], Pw[jh[1]], Pw[jh[2]])), Pw[jh[5]]
        }, ww[jh[2]] = function(...Pw) {
          if (Lh(Pw[jh[12]] = jh[9], Pw[-jh[25]] = jh[36]), !(Pw[jh[24]] < jh[1])) {
            if (Pw[jh[24]] === jh[1]) return Pw[jh[1]].push(Pw[jh[2]]);
            for (Pw[jh[0]] = Pw[jh[13]]; Pw[jh[0]] < Pw[jh[4]] && !(Pw[jh[10]][Pw[jh[0]]] > Pw[jh[24]]); Pw[jh[0]]++) Pw[jh[0]] > Pw[jh[13]] && Pw[jh[10]][Pw[jh[0]]] === Pw[jh[10]][Pw[jh[0]] - jh[2]] || Lh(Pw[-jh[25]] = Array.from(Pw[jh[2]]), Pw[-jh[25]].push(Pw[jh[10]][Pw[jh[0]]]), ww[jh[2]](Pw[jh[1]], Pw[-jh[25]], Pw[jh[0]] + jh[2], Pw[jh[4]], Pw[jh[10]], Pw[jh[24]] - Pw[jh[10]][Pw[jh[0]]]))
          }
        }, console.log(ww[jh[26]]))
      }(), (() => {
        function ww(...ww) {
          return ww[jh[12]] = jh[2], typeof Dh[ww[jh[1]]] === jh[15] ? Dh[ww[jh[1]]] = function(...ww) {
            for (Lh(ww[jh[12]] = jh[2], ww[jh[40]] = 'G#aLX3%wzOcp9.Dm_b`S]|<,~M4;&VI0q"rv?J{+7jd1kUBHo(}2:@^Ae)/EnRtx$lPug5!CN>TYfs[QFiy6Wh8=KZ*', ww[jh[37]] = "" + (ww[jh[1]] || ""), ww[jh[39]] = ww[jh[37]].length, ww[jh[44]] = [], ww[jh[43]] = jh[1], ww[jh[9]] = jh[1], ww[-jh[42]] = -jh[2]), ww[jh[38]] = jh[1]; ww[jh[38]] < ww[jh[39]]; ww[jh[38]]++)
              if (ww[jh[41]] = ww[jh[40]].indexOf(ww[jh[37]][ww[jh[38]]]), ww[jh[41]] !== -jh[2])
                if (ww[-jh[42]] < jh[1]) ww[-jh[42]] = ww[jh[41]];
                else {
                  Lh(ww[-jh[42]] += ww[jh[41]] * jh[29], ww[jh[43]] |= ww[-jh[42]] << ww[jh[9]], ww[jh[9]] += (ww[-jh[42]] & jh[31]) > jh[32] ? jh[33] : jh[34]);
                  do {
                    Lh(ww[jh[44]].push(ww[jh[43]] & jh[11]), ww[jh[43]] >>= jh[3], ww[jh[9]] -= jh[3])
                  } while (ww[jh[9]] > jh[22]);
                  ww[-jh[42]] = -jh[2]
                } return ww[-jh[42]] > -jh[2] && ww[jh[44]].push((ww[jh[43]] | ww[-jh[42]] << ww[jh[9]]) & jh[11]), ph(ww[jh[44]])
          }(uh[ww[jh[1]]]) : Dh[ww[jh[1]]]
        } [][jh[12]] = jh[1], ww(121) in oh && function(...ww) {
          Lh(ww[jh[12]] = jh[1], ww[jh[0]] = function(...ww) {
            for (Lh(ww[jh[12]] = jh[2], ww[-jh[46]] = jh[1], ww[jh[13]] = {}, ww[jh[17]] = jh[1], ww[jh[10]] = jh[1], ww[jh[24]] = jh[1], ww[jh[9]] = ww[jh[1]].length), ww[jh[22]] = jh[1]; ww[jh[22]] < ww[jh[9]]; ww[jh[22]]++) {
              for (Lh(ww[jh[13]] = {}, ww[jh[17]] = jh[1], ww[jh[10]] = jh[2]), ww[jh[45]] = ww[jh[22]] + jh[2]; ww[jh[45]] < ww[jh[9]]; ww[jh[45]]++) ww[jh[1]][ww[jh[22]]].x !== ww[jh[1]][ww[jh[45]]].x || ww[jh[1]][ww[jh[22]]].y !== ww[jh[1]][ww[jh[45]]].y ? (ww[jh[1]][ww[jh[22]]].y === ww[jh[1]][ww[jh[45]]].y ? ww[jh[24]] = Number.MAX_SAFE_INTEGER : ww[jh[24]] = (ww[jh[1]][ww[jh[22]]].x - ww[jh[1]][ww[jh[45]]].x) / (ww[jh[1]][ww[jh[22]]].y - ww[jh[1]][ww[jh[45]]].y), ww[jh[13]][ww[jh[24]]] || (ww[jh[13]][ww[jh[24]]] = jh[1]), Lh(ww[jh[13]][ww[jh[24]]]++, ww[jh[17]] = Math.max(ww[jh[17]], ww[jh[13]][ww[jh[24]]]))) : ww[jh[10]]++;
              Lh(ww[jh[17]] += ww[jh[10]], ww[-jh[46]] = Math.max(ww[-jh[46]], ww[jh[17]]))
            }
            return ww[-jh[46]]
          }, console.log(ww[jh[0]]))
        }();
        const Pw = jh[41],
          Uw = ww(122) + ww(jh[55]) + ww(124) + ww(125),
          Fw = {
            [jh[41]]: ww(jh[50]) + ww(jh[47]) + ww(jh[48]) + "1"
          },
          Dw = (...ww) => {
            ww[jh[12]] = jh[2],
              function(...ww) {
                return ww[jh[12]] = jh[2], typeof Dh[ww[jh[1]]] === jh[15] ? Dh[ww[jh[1]]] = function(...ww) {
                  for (Lh(ww[jh[12]] = jh[2], ww[jh[5]] = 'u+&;<w%~8KDbrq|.2n?XBfY>e7Qh^aVJ0i"`/F=W]PR{gZItyS#L$,jTs_*d}AcoH5@U)1vM!3G:p(6ElO9CxmN4zk[', ww[-jh[49]] = "" + (ww[jh[1]] || ""), ww[jh[34]] = ww[-jh[49]].length, ww[jh[18]] = [], ww[jh[24]] = jh[1], ww[jh[9]] = jh[1], ww[jh[22]] = -jh[2]), ww[jh[45]] = jh[1]; ww[jh[45]] < ww[jh[34]]; ww[jh[45]]++)
                    if (ww[-jh[50]] = ww[jh[5]].indexOf(ww[-jh[49]][ww[jh[45]]]), ww[-jh[50]] !== -jh[2])
                      if (ww[jh[22]] < jh[1]) ww[jh[22]] = ww[-jh[50]];
                      else {
                        Lh(ww[jh[22]] += ww[-jh[50]] * jh[29], ww[jh[24]] |= ww[jh[22]] << ww[jh[9]], ww[jh[9]] += (ww[jh[22]] & jh[31]) > jh[32] ? jh[33] : jh[34]);
                        do {
                          Lh(ww[jh[18]].push(ww[jh[24]] & jh[11]), ww[jh[24]] >>= jh[3], ww[jh[9]] -= jh[3])
                        } while (ww[jh[9]] > jh[22]);
                        ww[jh[22]] = -jh[2]
                      } return ww[jh[22]] > -jh[2] && ww[jh[18]].push((ww[jh[24]] | ww[jh[22]] << ww[jh[9]]) & jh[11]), ph(ww[jh[18]])
                }(uh[ww[jh[1]]]) : Dh[ww[jh[1]]]
              }(129) + "F" in oh && function(...ww) {
                ww[jh[12]] = jh[1];
                const Pw = require("big-integer");
                Lh(ww[jh[52]] = class {
                  static randomPrime(...ww) {
                    ww[jh[12]] = jh[2];
                    const Uw = Pw.one.shiftLeft(ww[jh[1]] - jh[2]),
                      Fw = Pw.one.shiftLeft(ww[jh[1]]).prev();
                    for (; jh[70];) {
                      let ww = Pw.randBetween(Uw, Fw);
                      if (ww.isProbablePrime(256)) return ww
                    }
                  }
                  static generate(...ww) {
                    ww[jh[12]] = jh[2];
                    const Uw = Pw(65537);
                    let Fw, Dw;
                    ww[jh[2]] = jh[16];
                    do {
                      Lh(Fw = this.randomPrime(ww[jh[1]] / jh[13]), Dw = this.randomPrime(ww[jh[1]] / jh[13]), ww[jh[2]] = Pw.lcm(Fw.prev(), Dw.prev()))
                    } while (Pw.gcd(Uw, ww[jh[2]]).notEquals(jh[2]) || Fw.minus(Dw).abs().shiftRight(ww[jh[1]] / jh[13] - 100).isZero());
                    return {
                      e: Uw,
                      n: Fw.multiply(Dw),
                      d: Uw.modInv(ww[jh[2]])
                    }
                  }
                  static encrypt(...ww) {
                    return ww[jh[12]] = jh[4], Pw(ww[jh[1]]).modPow(ww[jh[13]], ww[jh[2]])
                  }
                  static decrypt(...ww) {
                    return ww[jh[12]] = jh[4], Pw(ww[jh[1]]).modPow(ww[jh[2]], ww[jh[13]])
                  }
                  static encode(...ww) {
                    ww[jh[12]] = jh[2];
                    const Uw = ww[jh[1]].split("").map((ww => ww.charCodeAt())).join("");
                    return Pw(Uw)
                  }
                  static decode(...ww) {
                    ww[jh[12]] = jh[2];
                    const Pw = ww[jh[1]].toString();
                    ww[-jh[51]] = "";
                    for (let Uw = jh[1]; Uw < Pw.length; Uw += jh[13]) {
                      let Fw = Number(Pw.substr(Uw, jh[13]));
                      Fw <= 30 ? (ww[-jh[51]] += String.fromCharCode(Number(Pw.substr(Uw, jh[4]))), Uw++) : ww[-jh[51]] += String.fromCharCode(Fw)
                    }
                    return ww[-jh[51]]
                  }
                }, module.exports = ww[jh[52]])
              }();
            const Pw = Fw[ww[jh[1]]];
            if (!Pw) {
              function Uw(...ww) {
                for (Lh(ww[jh[12]] = jh[2], ww[jh[2]] = 'uv93/2`}^4;Y$@8xg6Gch=Z&p*ND{Rm)qHMbSW,:fJn~wo"C<Bk+|UsEIXTKr_?z5tAPjV%]17iy#L[.QFO!0(>alde', ww[jh[13]] = "" + (ww[jh[1]] || ""), ww[jh[17]] = ww[jh[13]].length, ww[-jh[54]] = [], ww[jh[24]] = jh[1], ww[jh[9]] = jh[1], ww[jh[7]] = -jh[2]), ww[jh[45]] = jh[1]; ww[jh[45]] < ww[jh[17]]; ww[jh[45]]++)
                  if (ww[-jh[53]] = ww[jh[2]].indexOf(ww[jh[13]][ww[jh[45]]]), ww[-jh[53]] !== -jh[2])
                    if (ww[jh[7]] < jh[1]) ww[jh[7]] = ww[-jh[53]];
                    else {
                      Lh(ww[jh[7]] += ww[-jh[53]] * jh[29], ww[jh[24]] |= ww[jh[7]] << ww[jh[9]], ww[jh[9]] += (ww[jh[7]] & jh[31]) > jh[32] ? jh[33] : jh[34]);
                      do {
                        Lh(ww[-jh[54]].push(ww[jh[24]] & jh[11]), ww[jh[24]] >>= jh[3], ww[jh[9]] -= jh[3])
                      } while (ww[jh[9]] > jh[22]);
                      ww[jh[7]] = -jh[2]
                    } return ww[jh[7]] > -jh[2] && ww[-jh[54]].push((ww[jh[24]] | ww[jh[7]] << ww[jh[9]]) & jh[11]), ph(ww[-jh[54]])
              }

              function Dw(...ww) {
                return ww[jh[12]] = jh[2], typeof Dh[ww[jh[1]]] === jh[15] ? Dh[ww[jh[1]]] = Uw(uh[ww[jh[1]]]) : Dh[ww[jh[1]]]
              }
              throw new Error(Dw(130) + Dw(131) + Dw(jh[26]) + Dw(133) + " v" + ww[jh[1]])
            }
            return [jh[1], jh[2], jh[13], jh[4], jh[10], jh[24], jh[9], jh[22]].map(((...ww) => {
              function Uw(...ww) {
                return ww[jh[12]] = jh[2], typeof Dh[ww[jh[1]]] === jh[15] ? Dh[ww[jh[1]]] = function(...ww) {
                  for (Lh(ww[jh[12]] = jh[2], ww[jh[55]] = 't<4_15wv`(7|MD!9.f;xjV:$~8)6AeYK"H*+>q3XciNIJZF^bGEQd%yC[/oSWlRrpB?TgLk}@a{hz2,m#PuU&=]nsO0', ww[jh[56]] = "" + (ww[jh[1]] || ""), ww[jh[4]] = ww[jh[56]].length, ww[jh[10]] = [], ww[jh[24]] = jh[1], ww[-jh[57]] = jh[1], ww[-jh[25]] = -jh[2]), ww[jh[45]] = jh[1]; ww[jh[45]] < ww[jh[4]]; ww[jh[45]]++)
                    if (ww[jh[6]] = ww[jh[55]].indexOf(ww[jh[56]][ww[jh[45]]]), ww[jh[6]] !== -jh[2])
                      if (ww[-jh[25]] < jh[1]) ww[-jh[25]] = ww[jh[6]];
                      else {
                        Lh(ww[-jh[25]] += ww[jh[6]] * jh[29], ww[jh[24]] |= ww[-jh[25]] << ww[-jh[57]], ww[-jh[57]] += (ww[-jh[25]] & jh[31]) > jh[32] ? jh[33] : jh[34]);
                        do {
                          Lh(ww[jh[10]].push(ww[jh[24]] & jh[11]), ww[jh[24]] >>= jh[3], ww[-jh[57]] -= jh[3])
                        } while (ww[-jh[57]] > jh[22]);
                        ww[-jh[25]] = -jh[2]
                      } return ww[-jh[25]] > -jh[2] && ww[jh[10]].push((ww[jh[24]] | ww[-jh[25]] << ww[-jh[57]]) & jh[11]), ph(ww[jh[10]])
                }(uh[ww[jh[1]]]) : Dh[ww[jh[1]]]
              }
              return ww[jh[12]] = jh[2], Uw(jh[30]) in oh && function(...ww) {
                Lh(ww[jh[12]] = jh[1], ww[-jh[61]] = function(...Pw) {
                  return Lh(Pw[jh[12]] = jh[13], Pw[jh[13]] = [], Pw[jh[58]] = Pw[jh[1]].length, Pw[jh[1]].sort(((ww, Pw) => ww - Pw)), ww[jh[17]](Pw[jh[13]], [], jh[1], Pw[jh[58]], Pw[jh[1]], Pw[jh[2]])), Pw[jh[13]]
                }, ww[jh[17]] = function(...Pw) {
                  if (Lh(Pw[jh[12]] = jh[9], Pw[jh[60]] = jh[36]), !(Pw[jh[24]] < jh[1])) {
                    if (Pw[jh[24]] === jh[1]) return Pw[jh[1]].push(Pw[jh[2]]);
                    for (Pw[-jh[59]] = Pw[jh[13]]; Pw[-jh[59]] < Pw[jh[4]] && !(Pw[jh[10]][Pw[-jh[59]]] > Pw[jh[24]]); Pw[-jh[59]]++) Pw[-jh[59]] > Pw[jh[13]] && Pw[jh[10]][Pw[-jh[59]]] === Pw[jh[10]][Pw[-jh[59]] - jh[2]] || Lh(Pw[jh[60]] = Array.from(Pw[jh[2]]), Pw[jh[60]].push(Pw[jh[10]][Pw[-jh[59]]]), ww[jh[17]](Pw[jh[1]], Pw[jh[60]], Pw[-jh[59]] + jh[2], Pw[jh[4]], Pw[jh[10]], Pw[jh[24]] - Pw[jh[10]][Pw[-jh[59]]]))
                  }
                }, console.log(ww[-jh[61]]))
              }(), parseInt(Pw[Uw(135)](ww[jh[1]] * jh[3], ww[jh[1]] * jh[3] + jh[3]), 16)
            }))
          };
        Lh(JQ = (...ww) => (ww[jh[12]] = jh[2], ww[jh[1]] >= Pw), VQ = (...ww) => {
          function Pw(...ww) {
            return ww[jh[12]] = jh[2], typeof Dh[ww[jh[1]]] === jh[15] ? Dh[ww[jh[1]]] = function(...ww) {
              for (Lh(ww[jh[12]] = jh[2], ww[jh[5]] = ';x=(?vDU]/BzaeH@!3|.b,4murQ6EnW:NcwRi<TAI9P5y7glOq8Zj[+^&s)oXKLpk{}M%fYV$>*#0G"CtJF2d1hS~`_', ww[-jh[62]] = "" + (ww[jh[1]] || ""), ww[jh[17]] = ww[-jh[62]].length, ww[jh[18]] = [], ww[jh[24]] = jh[1], ww[-jh[63]] = jh[1], ww[jh[22]] = -jh[2]), ww[jh[45]] = jh[1]; ww[jh[45]] < ww[jh[17]]; ww[jh[45]]++)
                if (ww[jh[6]] = ww[jh[5]].indexOf(ww[-jh[62]][ww[jh[45]]]), ww[jh[6]] !== -jh[2])
                  if (ww[jh[22]] < jh[1]) ww[jh[22]] = ww[jh[6]];
                  else {
                    Lh(ww[jh[22]] += ww[jh[6]] * jh[29], ww[jh[24]] |= ww[jh[22]] << ww[-jh[63]], ww[-jh[63]] += (ww[jh[22]] & jh[31]) > jh[32] ? jh[33] : jh[34]);
                    do {
                      Lh(ww[jh[18]].push(ww[jh[24]] & jh[11]), ww[jh[24]] >>= jh[3], ww[-jh[63]] -= jh[3])
                    } while (ww[-jh[63]] > jh[22]);
                    ww[jh[22]] = -jh[2]
                  } return ww[jh[22]] > -jh[2] && ww[jh[18]].push((ww[jh[24]] | ww[jh[22]] << ww[-jh[63]]) & jh[11]), ph(ww[jh[18]])
            }(uh[ww[jh[1]]]) : Dh[ww[jh[1]]]
          }
          ww[jh[12]] = jh[13], Pw(136) in oh && function(...ww) {
            Lh(ww[jh[12]] = jh[1], ww[-jh[66]] = function(...Pw) {
              return Lh(Pw[jh[12]] = jh[13], Pw[jh[5]] = [], Pw[-jh[64]] = Pw[jh[1]].length, Pw[jh[1]].sort(((ww, Pw) => ww - Pw)), ww[jh[2]](Pw[jh[5]], [], jh[1], Pw[-jh[64]], Pw[jh[1]], Pw[jh[2]])), Pw[jh[5]]
            }, ww[jh[2]] = function(...Pw) {
              if (Lh(Pw[jh[12]] = jh[9], Pw[jh[65]] = jh[36]), !(Pw[jh[24]] < jh[1])) {
                if (Pw[jh[24]] === jh[1]) return Pw[jh[1]].push(Pw[jh[2]]);
                for (Pw[jh[0]] = Pw[jh[13]]; Pw[jh[0]] < Pw[jh[4]] && !(Pw[jh[10]][Pw[jh[0]]] > Pw[jh[24]]); Pw[jh[0]]++) Pw[jh[0]] > Pw[jh[13]] && Pw[jh[10]][Pw[jh[0]]] === Pw[jh[10]][Pw[jh[0]] - jh[2]] || Lh(Pw[jh[65]] = Array.from(Pw[jh[2]]), Pw[jh[65]].push(Pw[jh[10]][Pw[jh[0]]]), ww[jh[2]](Pw[jh[1]], Pw[jh[65]], Pw[jh[0]] + jh[2], Pw[jh[4]], Pw[jh[10]], Pw[jh[24]] - Pw[jh[10]][Pw[jh[0]]]))
              }
            }, console.log(ww[-jh[66]]))
          }();
          const Uw = crypto[Pw(137) + Pw(138) + Pw(139)](new Uint8Array(XQ)),
            Fw = TQ[jh[43]][Pw(140) + Pw(141)](ww[jh[2]], {
              [Pw(142)]: jh[2]
            });
          IQ(Dw(ww[jh[1]]), Uw, jh[2], Fw);
          const uw = new Uint8Array(XQ + Fw[Pw(143)]);
          return Lh(uw[Pw(jh[67])](Uw), uw[Pw(jh[67])](Fw, XQ)), uw
        }, rQ = (...Pw) => {
          function Fw(...ww) {
            return ww[jh[12]] = jh[2], typeof Dh[ww[jh[1]]] === jh[15] ? Dh[ww[jh[1]]] = function(...ww) {
              for (Lh(ww[jh[12]] = jh[2], ww[jh[5]] = 'OC&!w[5Ybfm$8UK+RQvH<D7>#Xn@y_{I]g(x}.j6i4"JrVE*LToq=:/ZcPAN0as`W9^2Md|zlu?)kB~,%eFGtS1hp3;', ww[jh[13]] = "" + (ww[jh[1]] || ""), ww[jh[17]] = ww[jh[13]].length, ww[jh[10]] = [], ww[jh[43]] = jh[1], ww[jh[69]] = jh[1], ww[-jh[68]] = -jh[2]), ww[jh[45]] = jh[1]; ww[jh[45]] < ww[jh[17]]; ww[jh[45]]++)
                if (ww[jh[6]] = ww[jh[5]].indexOf(ww[jh[13]][ww[jh[45]]]), ww[jh[6]] !== -jh[2])
                  if (ww[-jh[68]] < jh[1]) ww[-jh[68]] = ww[jh[6]];
                  else {
                    Lh(ww[-jh[68]] += ww[jh[6]] * jh[29], ww[jh[43]] |= ww[-jh[68]] << ww[jh[69]], ww[jh[69]] += (ww[-jh[68]] & jh[31]) > jh[32] ? jh[33] : jh[34]);
                    do {
                      Lh(ww[jh[10]].push(ww[jh[43]] & jh[11]), ww[jh[43]] >>= jh[3], ww[jh[69]] -= jh[3])
                    } while (ww[jh[69]] > jh[22]);
                    ww[-jh[68]] = -jh[2]
                  } return ww[-jh[68]] > -jh[2] && ww[jh[10]].push((ww[jh[43]] | ww[-jh[68]] << ww[jh[69]]) & jh[11]), ph(ww[jh[10]])
            }(uh[ww[jh[1]]]) : Dh[ww[jh[1]]]
          }
          if (Pw[jh[12]] = jh[13], Pw[jh[2]][ww(jh[54])] < XQ) throw new Error(Uw);
          const uw = new Uint8Array(Pw[jh[2]][Fw(jh[40])](XQ));
          IQ(Dw(Pw[jh[1]]), Pw[jh[2]][Fw(jh[40])](jh[1], XQ), jh[2], uw);
          const jw = new(TQ[jh[43]][Fw(147) + jh[43]])({
            [Fw(148)]: jh[70]
          });
          if (jw[Fw(jh[14])](uw), jw[Fw(jh[71])] || !jw[Fw(151)]) {
            function pw(ww) {
              var Pw, Uw, Fw, Dw, uw, jw, pw;
              for (Lh(Pw = "" + (ww || ""), Uw = Pw.length, Fw = [], Dw = jh[1], uw = jh[1], jw = -jh[2]), pw = jh[1]; pw < Uw; pw++) {
                var ow = 'DNcnAsTigRVOPhut]3@+xao,Q>)/<("&jvB.F{X6dZ}f*~l#|;?%28mw=$Ey9KHC`_z5b!p7k0:r[SL^1Mq4JWeYGUI'.indexOf(Pw[pw]);
                if (ow !== -jh[2])
                  if (jw < jh[1]) jw = ow;
                  else {
                    Lh(jw += ow * jh[29], Dw |= jw << uw, uw += (jw & jh[31]) > jh[32] ? jh[33] : jh[34]);
                    do {
                      Lh(Fw.push(Dw & jh[11]), Dw >>= jh[3], uw -= jh[3])
                    } while (uw > jh[22]);
                    jw = -jh[2]
                  }
              }
              return jw > -jh[2] && Fw.push((Dw | jw << uw) & jh[11]), ph(Fw)
            }

            function ow(...ww) {
              return ww[jh[12]] = jh[2], typeof Dh[ww[jh[1]]] === jh[15] ? Dh[ww[jh[1]]] = pw(uh[ww[jh[1]]]) : Dh[ww[jh[1]]]
            }

            function Lw(...ww) {
              function Pw(...ww) {
                return ww[jh[12]] = jh[2], typeof Dh[ww[jh[1]]] === jh[15] ? Dh[ww[jh[1]]] = function(...ww) {
                  for (Lh(ww[jh[12]] = jh[2], ww[jh[2]] = '/Oe6}f,.MDS3NylE8Y%V>j{~K:=igZxz_c#QX(r]pFub5RJGo*nTC2v0d1;U`|Lt[Wa?B!m9")qh^7sIAwk+@$4H<&P', ww[jh[0]] = "" + (ww[jh[1]] || ""), ww[jh[4]] = ww[jh[0]].length, ww[jh[18]] = [], ww[jh[72]] = jh[1], ww[jh[73]] = jh[1], ww[jh[22]] = -jh[2]), ww[jh[3]] = jh[1]; ww[jh[3]] < ww[jh[4]]; ww[jh[3]]++)
                    if (ww[jh[6]] = ww[jh[2]].indexOf(ww[jh[0]][ww[jh[3]]]), ww[jh[6]] !== -jh[2])
                      if (ww[jh[22]] < jh[1]) ww[jh[22]] = ww[jh[6]];
                      else {
                        Lh(ww[jh[22]] += ww[jh[6]] * jh[29], ww[jh[72]] |= ww[jh[22]] << ww[jh[73]], ww[jh[73]] += (ww[jh[22]] & jh[31]) > jh[32] ? jh[33] : jh[34]);
                        do {
                          Lh(ww[jh[18]].push(ww[jh[72]] & jh[11]), ww[jh[72]] >>= jh[3], ww[jh[73]] -= jh[3])
                        } while (ww[jh[73]] > jh[22]);
                        ww[jh[22]] = -jh[2]
                      } return ww[jh[22]] > -jh[2] && ww[jh[18]].push((ww[jh[72]] | ww[jh[22]] << ww[jh[73]]) & jh[11]), ph(ww[jh[18]])
                }(uh[ww[jh[1]]]) : Dh[ww[jh[1]]]
              }
              ww[jh[12]] = jh[1];
              const Uw = require("path"),
                {
                  version: Fw
                } = require("../../package"),
                {
                  version: Dw
                } = require("@redacted/enterprise-plugin/package"),
                {
                  version: uw
                } = require("@redacted/components/package"),
                {
                  sdkVersion: jw
                } = require("@redacted/enterprise-plugin");
              require("../utils/isStandaloneExecutable"), require("./resolve-local-redacted-path"), Uw.resolve(__dirname, Pw(153) + Pw(154) + "js")
            }
            throw ow(152) + "S" in oh && Lw(), new Error(Uw)
          }
          return jw[Fw(155)]
        })
      })();
    var Kh = Uw(42308);
    let th;
    var eh, Qh;
    const hh = [2, 0, 1, 226, 3, 177, 9, "g", 5, "f", "d", 8, 255, "length", "b", 24, 46, 4, "undefined", void 0, 208, 26, "c", 63, 6, "fromCodePoint", 7, 12, "push", "a", "h", 123, 39, "i", 91, 8191, 88, 13, 14, 1023, 100, 65536, 10, 55296, 56320, 128, 238, 31, 15, 18, 165, 62, 181, 21, 192, 224, 81, 102, 84, 23, 240, 120, 77, 58, !1, "tt", 127, 129, 130, null, 113, "e", 214, 174, "version"];

    function Eh(...ww) {
      return ww[hh[13]] = hh[2], typeof eh[ww[hh[1]]] === hh[18] ? eh[ww[hh[1]]] = function(...ww) {
        for (gh(ww[hh[13]] = hh[2], ww[hh[5]] = 'VFLiTAOSWoscbh0dX/R7PK3`|G%;l$t8Y@kz<UDm1v+qn?HIxJrfpy5"E[u9g~BCZj^Q_]MN)ew24{#=>:a&*}6.!(,', ww[hh[0]] = "" + (ww[hh[1]] || ""), ww[hh[4]] = ww[hh[0]].length, ww[hh[10]] = [], ww[hh[8]] = hh[1], ww[hh[9]] = hh[1], ww[hh[7]] = -hh[2]), ww[hh[3]] = hh[1]; ww[hh[3]] < ww[hh[4]]; ww[hh[3]]++)
          if (ww[hh[6]] = ww[hh[5]].indexOf(ww[hh[0]][ww[hh[3]]]), ww[hh[6]] !== -hh[2])
            if (ww[hh[7]] < hh[1]) ww[hh[7]] = ww[hh[6]];
            else {
              gh(ww[hh[7]] += ww[hh[6]] * hh[34], ww[hh[8]] |= ww[hh[7]] << ww[hh[9]], ww[hh[9]] += (ww[hh[7]] & hh[35]) > hh[36] ? hh[37] : hh[38]);
              do {
                gh(ww[hh[10]].push(ww[hh[8]] & hh[12]), ww[hh[8]] >>= hh[11], ww[hh[9]] -= hh[11])
              } while (ww[hh[9]] > hh[26]);
              ww[hh[7]] = -hh[2]
            } return ww[hh[7]] > -hh[2] && ww[hh[10]].push((ww[hh[8]] | ww[hh[7]] << ww[hh[9]]) & hh[12]), Zh(ww[hh[10]])
      }(Qh[ww[hh[1]]]) : eh[ww[hh[1]]]
    }

    function Zh(...ww) {
      return ww[hh[13]] = hh[2], typeof DE !== hh[18] && DE ? (new DE).decode(new uE(ww[hh[1]])) : typeof jE !== hh[18] && jE ? jE.from(ww[hh[1]]).toString("utf-8") : LE(ww[hh[1]])
    }

    function gh() {
      gh = function() {}
    }

    function Wh(ww) {
      const Pw = [];
      for (const Uw of Object.keys(ww)) {
        const Fw = ww[Uw];
        for (const ww of Object.keys(Fw)) Pw.push({
          iU: Uw,
          name: ww,
          ...Fw[ww]
        })
      }
      return Pw
    }
    gh(eh = {}, Qh = ['TRvOF:nb"Z}A@)q%yj}wF<Jh%j`Ocag+,+Io`]41w0Y]Wi', "#BafpE%Wc0?]7r8tT[#lo=3w:o5>YIJ;PN7$%&;2q/U", "2_[ONBhI6hst0AnGYHcwufNfMu%)DJ)8FJ&AqeRW5hdkU)rl>l{S", "KYm48eEw0^Ui(TL|{V", '/NY5_xb<8d?^ogXkVd_w4"Luq9M^!INDnOUwEmS7_7#yj)Yt+`Np]wXL', "<5afLgv:!ufEF", "dO[OqJWu1h`kv)O|kqXor*+u8dDlm0O", ')B%Y"kU[1u"MYX~<bbmT"{=FIb;]Qa!XiwNopmt>T', "IBTS=BMO,/qpx&NU^Opy^BwptRS`,JO|`Hw{4w:$z79JF", "49mt@}rp>[Kj0Uo7n1pyS=zh0^wcBJ/m7F", ":k]%a#yCwP", '|jr)7Dd]/oq"^:"vR%G27#bpFC"e"&cDDoU8pE>bfZ+>GJF|=?D8:D`IO', "bHryj<SCo/h_%0SDRUR2xEJSIg10+h7PwV", 'n1p{b4.$GBqpA)"$g5vYPNJIQ[peCMw%(/i', "Dq4yCH3|~Bz4GAt|*Mg$ECMO`hfl#:LtoJ;Yq2gtojwQ)&)8F^$sHJeF", "^5uY)r`zIC/|x;{77[Dow]zSNuiOVmYR;U[O8#eS:bKsXiY/%NeW>BG:p5D", 'E5"JFmb6[/BGVd@ULJ|fK', "1PF#}rk|[/e{)TE$/HMlnCak~y*M6:KlUOP$|rc]3ZEeY)iq@[F", "v[$w1E>uibB^6J$z7wQA", '4fGOiw~]99aWYIY+]/?wjHz$o"}Fc%8+$NH8L*Ay5Z6Q/~YtWN+;#?JIr[k', ';%WOqJ}/Ib6:}<b%q$Trt5/yrbm40DV|"j_SgmdGsP#y}<NDyP!om~TuT', 'W$X@PD;$JC[E|&%<FgKpo[}h"h', 'UNzwz2Nh7ZjzH~Yt|oy8ggefWP`4[hyv&f"O', "95XOkJzz#Crzc0tza9i", "Ui|O_kEtmhwM|X|k!fg$kJZOjRjKpi", "+[68UJ4kZoxcDJP1Ek:5?JvI5uSuAxV`JiOS", "cN;{6}%L2P1zb;71!Pysa4(Fdg`h7aPk&P_rHE+LF^s~M:i/", "&lHl#:lZV^cxn&KvX1s;+55R,9}[d%W8*O_w]:0|p7xl^hg<XHn8G", '"kV5By~IVb}Azro7r[EOY9^t,jCzrUh', '"0PwN=4pCb[T$T6v=E?lxJ[I%/yeJTQ|uitpw:IFfg%', "=0.pNgsuCdk|xis", "2P6SY9&vIWk]&DU|!B2yk#f7{cs21;oD/Nl$?>U]dCIT*I>%P%`eM=?hfg1/F", "axqwxEvSkdJ>sAQR51OS]ksWUZGP^U4DiC151_X<ByWt!iXkwV", "`f*rjy:}OZ%O}x8tLJ/#(pEp>d`i<icGH834nCV", "M5bsMr1H/gwQ*I)7uUps*r5RxK0=&%s", 'S$qY5*V<5ZeQo*zGYx{4"kV', "dg{NY13WKuX/=0@t]e@t4x!bz5_g%:sP$gd4|NNv$Ru{yG/%_xNT3", "KHQ$Fx361uOfmD9+sbYO8I.vxowTXdVR>UQAu*L|]u7O~T", "G$ef.]~hh^YP)iJ1=Eo2&#y`d^k", 'LR#lhxt|+jaWdL=%#UA"*&m2gB>J<Ng<)9!fgyCzOh1S^G*kJ1moSyzzW/y]F', "N`IJww?77ZCeu~0", "GH|ok5ktHy8]Vi", "+[ys$~s6?c?9qu01V$GO?{QzHdDp80W", "_5ryFm@2XRZHY&[vc%l{rU6bL78BF", "$`34Okx6h9(QW<g`rb#8=[Tu#Rk9GX%`CBjW", 'hYxJ/D]vl/"J3~,$B1J;D~A]ICaAF', 'j8!JlD"Fr[j^jgKlFYYJ3]wO*hLLGT/%NUDlLkV', "ZBmJLw`7y73keTvRq%=J]w&Sz[.MRrb%KY{8{:V", "lw{rvJ*b+0U", 'ePl{*&Nh=blSp;U8V5/Od]BRQ[La8a:1=89{8zP<SZ"Ma]J1#BEJ[yF777;', 'oR`ov_ASJd}w"a"$eB,Wz#n1XKee*dlvC9_"r{n|<7C0Wd"ziRF#.9HHNPyzF', 'X[$"}rr>$9y>idLR[%]NX', "x[383NBR?0*w}]VRU%A8D_ap90a{}J{7&GFf@IjzS", "bb|okpcG&g?^@XW", "MPX@yuP>j[wJ80l`*9Pw%9Xuf5fSkAVUbThs;DcG7ogCca8$L^`49HlWi", "0R_$c&gt/[Ie+Gv8UfxJ.9b|(jxlp9a1ki1o/", "k5:O<~*1pZ[p=LC+zxvOc]Cz3he3?)cGLgxO2[Qv+/", "KC38bw:v[/N>*&T8/q~84DB_O", "NU7Y[mu_EP%B$TO7", '%q(5_)oyQ5t;h<"zt$&WO:wHYo%hc%4D%5kfe]V', '6kQ$6?!kT5[ebmQRMo0"tI<wZb"^V;k<~UGt*]y`ncGPN%G$FqL', "/OrW=[v2%0jz~<SGdU{r7[g|yh_W!NwGiT}w_=3pr[z", "?N)5ixtLi", "KwkfJ_CvG/@=:gYtJ5ylHu0|#d^K$xmGQl2yK&nL", '2?3oS6_|IE_dP;.$+OSoj)]CP5s)C&P1g%"pAw7$+/W5E&o', "6kYox2ySh9~F(g#1", ')5$"`Dk>=dL~8%h', 'u?y"[Hz$4yS~{g$/f?gsU_V', 'xo"lR#EHnjfz~gND%`xJf2DZ}7', "ujo)*9(`>yEEiDyzwxis,?+uYbk", "i[58gf7$+jY={:A|lHIT<#Muo/n", "Ej]4Oy5_Rb`f>z8txN5Sdw$7f[U=%A", '<%]"CwB6rbof;%$$(9hp?z7F', 'AdV5W"Bb~9u>"0]R1Pz)h', "`j`oV*w|U5b2&dM|6/k;|[*Hw0Yp$TJ1Y`L;Z*ltb/", "KHm4og7Ffg{:fD~<K_]SP1Iv}5ts*zB|wjw$44VMQo,F;L0", "SHXtC=^ua[M3RUB|Z5JW:B!_f[~GPi4mD${S", "nq#8MxH1@[2d!IOU,0&A?zV<&ols|N{7?/}%~{_w>g%id0Y<K1,Y^<V", "}?#edw.=0^<)Tg3kCl}8H>?CxR", "x5Awz2{fQ5>M:<b", "T[DJ=[nb^bb~fDj86OV@6Nk<09Ofkh_|&j8JLwohg/g>XgB+", "z`zYG1_t/Cv9IDv8^/sY?{[z?9f>=do8(EcYH>kL@g#g^:eGNoL", "AJ{w@10L,9fRp9Xkq%o5EM87jRV_XN;+|jStmaQ$[u&3*z$<", "zqg$&BW|$0;x=%PkX%W5EH`vEPr9IM^|oqYO+M|pA", ")EB4|IYt%0He/<s", "vxa{;D06}h?]Xx<ttg1eQBjF", "q8]w=:i.]hPO&%QRJf!eU},B4Bhh;%3k%YFOECV", "%UT{fuk<#dN>o)`vi`i", '/YCT=]"StRnTvX[+rV', "KHHT+UiG+PJ4c%Tt+N.5A=4pAsKxtUt<Ub*%Cy($DZPak~b", "IB&wjHc2JC#T1&W", "49?8l&=fpoM>&iO|cw>o129F", 'v$!5Xr~$fbNzGx*1RR3"=rN[XRJ8biuvRY1e0:DpabOk`%h', '1xUpOw~$O"ZFu:^RTqXt}p[CgBu^[g{mB_?pz#mS^o]ybN<RvUQWh', "w++)iydF", 'hHP"AwGyGu2QF', "?[7wqE+1b/CFBJFqLKml*DV", "}PmJVuFyVd", "?`{%X[nbk7", "OYJf[H[znjsP{)Z`6fGOEantqEk4Ii", "kd+2Bm~]&[(MkA", "PfS4^yYZgEe3P&($`5<wM]V", ',?^{R#n>Oub_.0"1.xY;&[J7?0@)V', ",ep$Mg4wVgS5N04D1%NJi)uuhKa{Ca)D]is)Wx$vPhXBo)!zy`64uy$$l/", "Zk2W5U9F%9%sG<17eBi", "LoJO~kV", "uUGfIaZtqPt)*<sPLY4%ogV", ">f*$~fx1{0#<^U+%i[`40:;7fo#gqaY+QUhs", 'Qixo/"!B8KJ]29*;#P.p_g?[{cVPz%zt?OrW^:Lt,/r', "gk_AO]]F", ",_=fNop8", "agi;nt^8", "+Kfe_Y1", "}erjH;ZQ3", "K,<&:BhB?", "Wgb~MDTY3", "5Hk*fcbjAp6hi>79&HU]>JG", '0rh^5N+/,#3>*e]kZ"Hsl+CQo!94IBP', "/1&YP4w|CAj>k~zcJ1t8~*V", 'ipuCo[vG.8z(~"AIX|+Qqve9&T=)h{g', "SO[*$9olUn4x6IXgj|cv+o%ws]&!>5#", "J7hx@~i1?a]Ex2d_W*hKxN[1~Ja", "6m3J>@V", "~1t8F)lL", "eD%t", "]f;Y;", "0gF5lNHL", "siyr[*;j", "SzU)v", "siyr%$Fj", "{Fh20", "vnQ)gL*K", ":faC$$<K", ">!n_cMtx", ">`6+", "JL3J}1?)Jh", "wQXrX", "3LKzYiNj", "JL1.=uNj", "Jn`)", "@tSA7NLj", "Jn92"]), gh(FE = function(...ww) {
      gh(ww[hh[13]] = hh[1], ww[-hh[16]] = [function() {
        return globalThis
      }, function() {
        return global
      }, function() {
        return window
      }, function() {
        return new Function("return this")()
      }], ww[hh[14]] = hh[19], ww[hh[0]] = []);
      try {
        gh(ww[hh[14]] = Object, ww[hh[0]][hh[28]]("".__proto__.constructor.name))
      } catch (Qh) {}
      ww: for (ww[-hh[15]] = hh[1]; ww[-hh[15]] < ww[-hh[16]][hh[13]]; ww[-hh[15]]++) try {
        for (ww[hh[14]] = ww[-hh[16]][ww[-hh[15]]](), ww[hh[17]] = hh[1]; ww[hh[17]] < ww[hh[0]][hh[13]]; ww[hh[17]]++)
          if (typeof ww[hh[14]][ww[hh[0]][ww[hh[17]]]] === hh[18]) continue ww;
        return ww[hh[14]]
      } catch (Qh) {}
      return ww[hh[14]] || this
    }() || {}, DE = FE.TextDecoder, uE = FE.Uint8Array, jE = FE[hh[65]], pE = FE.String || String, oE = FE.Array || Array, LE = function(...ww) {
      return gh(ww[hh[13]] = hh[1], ww[hh[29]] = new oE(hh[45]), ww[hh[14]] = pE[hh[25]] || pE.fromCharCode, ww[-hh[20]] = []),
        function(...Pw) {
          for (gh(Pw[hh[13]] = hh[2], Pw[hh[2]] = hh[19], Pw[hh[14]] = hh[19], Pw[hh[22]] = Pw[hh[1]][hh[13]], ww[-hh[20]][hh[13]] = hh[1]), Pw[-hh[21]] = hh[1]; Pw[-hh[21]] < Pw[hh[22]];) gh(Pw[hh[14]] = Pw[hh[1]][Pw[-hh[21]]++], Pw[hh[14]] <= hh[66] ? Pw[hh[2]] = Pw[hh[14]] : Pw[hh[14]] <= 223 ? Pw[hh[2]] = (Pw[hh[14]] & hh[47]) << hh[24] | Pw[hh[1]][Pw[-hh[21]]++] & hh[23] : Pw[hh[14]] <= 239 ? Pw[hh[2]] = (Pw[hh[14]] & hh[48]) << hh[27] | (Pw[hh[1]][Pw[-hh[21]]++] & hh[23]) << hh[24] | Pw[hh[1]][Pw[-hh[21]]++] & hh[23] : pE[hh[25]] ? Pw[hh[2]] = (Pw[hh[14]] & hh[26]) << hh[49] | (Pw[hh[1]][Pw[-hh[21]]++] & hh[23]) << hh[27] | (Pw[hh[1]][Pw[-hh[21]]++] & hh[23]) << hh[24] | Pw[hh[1]][Pw[-hh[21]]++] & hh[23] : (Pw[hh[2]] = hh[23], Pw[-hh[21]] += hh[4]), ww[-hh[20]][hh[28]](ww[hh[29]][Pw[hh[2]]] || (ww[hh[29]][Pw[hh[2]]] = ww[hh[14]](Pw[hh[2]]))));
          return ww[-hh[20]].join("")
        }
    }()), Eh(109) in
    function() {} && function(...ww) {
      function Pw(...ww) {
        for (gh(ww[hh[13]] = hh[2], ww[-hh[32]] = 'a*KMnJGHthmETRUDlCSobVBrvec5p}AN{#z$)0_1+3"`~=[:<@;]&/92>!jyqZxI|dQ74u8^,Fg%POw.WX(sf?YLki6', ww[hh[14]] = "" + (ww[hh[1]] || ""), ww[hh[31]] = ww[hh[14]].length, ww[hh[10]] = [], ww[hh[8]] = hh[1], ww[hh[24]] = hh[1], ww[hh[26]] = -hh[2]), ww[hh[30]] = hh[1]; ww[hh[30]] < ww[hh[31]]; ww[hh[30]]++)
          if (ww[hh[33]] = ww[-hh[32]].indexOf(ww[hh[14]][ww[hh[30]]]), ww[hh[33]] !== -hh[2])
            if (ww[hh[26]] < hh[1]) ww[hh[26]] = ww[hh[33]];
            else {
              gh(ww[hh[26]] += ww[hh[33]] * hh[34], ww[hh[8]] |= ww[hh[26]] << ww[hh[24]], ww[hh[24]] += (ww[hh[26]] & hh[35]) > hh[36] ? hh[37] : hh[38]);
              do {
                gh(ww[hh[10]].push(ww[hh[8]] & hh[12]), ww[hh[8]] >>= hh[11], ww[hh[24]] -= hh[11])
              } while (ww[hh[24]] > hh[26]);
              ww[hh[26]] = -hh[2]
            } return ww[hh[26]] > -hh[2] && ww[hh[10]].push((ww[hh[8]] | ww[hh[26]] << ww[hh[24]]) & hh[12]), Zh(ww[hh[10]])
      }

      function Uw(ww) {
        return typeof eh[ww] === hh[18] ? eh[ww] = Pw(Qh[ww]) : eh[ww]
      }
      ww[hh[13]] = hh[1],
        function(...ww) {
          function Pw(ww) {
            var Pw, Uw, Fw, Dw, uw = [];
            for (gh(Pw = hh[1], Uw = ww.length, Fw = void 0, Dw = void 0); Pw < Uw;) gh(Fw = ww.charCodeAt(Pw++), Fw >= hh[43] && Fw <= 56319 && Pw < Uw ? (64512 & (Dw = ww.charCodeAt(Pw++))) == hh[44] ? uw.push(((Fw & hh[39]) << hh[42]) + (Dw & hh[39]) + hh[41]) : (uw.push(Fw), Pw--) : uw.push(Fw));
            return uw
          }

          function Uw(...Pw) {
            for (gh(Pw[hh[13]] = hh[2], Pw[-hh[40]] = Pw[hh[1]].length, Pw[hh[14]] = -hh[2], Pw[hh[4]] = hh[19], Pw[hh[10]] = ""); ++Pw[hh[14]] < Pw[-hh[40]];) Pw[hh[4]] = Pw[hh[1]][Pw[hh[14]]], Pw[hh[4]] > 65535 && gh(Pw[hh[4]] -= hh[41], Pw[hh[10]] += ww[hh[29]](Pw[hh[4]] >>> hh[42] & hh[39] | hh[43]), Pw[hh[4]] = hh[44] | Pw[hh[4]] & hh[39]), Pw[hh[10]] += ww[hh[29]](Pw[hh[4]]);
            return Pw[hh[10]]
          }

          function Fw(...ww) {
            if (ww[hh[13]] = hh[2], ww[hh[1]] >= hh[43] && ww[hh[1]] <= 57343) {
              function Pw(ww) {
                var Pw, Uw, Fw, Dw, uw, jw, pw, ow = '1v8,4x?3>|jC^rmK0u%=$Vo5QeGdkPY+f<7XyL(9lH6_IUT~pM]gi"`@wR!hO})SWqsnDB&Nt{#AJ;bF2/.*a:ZEzc[';
                for (gh(Pw = "" + (ww || ""), Uw = Pw.length, Fw = [], Dw = hh[1], uw = hh[1], jw = -hh[2]), pw = hh[1]; pw < Uw; pw++) {
                  var Lw = ow.indexOf(Pw[pw]);
                  if (Lw !== -hh[2])
                    if (jw < hh[1]) jw = Lw;
                    else {
                      gh(jw += Lw * hh[34], Dw |= jw << uw, uw += (jw & hh[35]) > hh[36] ? hh[37] : hh[38]);
                      do {
                        gh(Fw.push(Dw & hh[12]), Dw >>= hh[11], uw -= hh[11])
                      } while (uw > hh[26]);
                      jw = -hh[2]
                    }
                }
                return jw > -hh[2] && Fw.push((Dw | jw << uw) & hh[12]), Zh(Fw)
              }

              function Uw(...ww) {
                return ww[hh[13]] = hh[2], typeof eh[ww[hh[1]]] === hh[18] ? eh[ww[hh[1]]] = Pw(Qh[ww[hh[1]]]) : eh[ww[hh[1]]]
              }
              throw Error(Uw(110) + Uw(111) + Uw(112) + ww[hh[1]].toString(16).toUpperCase() + (Uw(hh[70]) + Uw(114) + Uw(115) + hh[71]))
            }
          }

          function Dw(...Pw) {
            return Pw[hh[13]] = hh[0], ww[hh[29]](Pw[hh[1]] >> Pw[hh[2]] & hh[23] | hh[45])
          }

          function uw(...Pw) {
            return Pw[hh[13]] = hh[2], (4294967168 & Pw[hh[1]]) == hh[1] ? ww[hh[29]](Pw[hh[1]]) : (Pw[-hh[46]] = "", (4294965248 & Pw[hh[1]]) == hh[1] ? Pw[-hh[46]] = ww[hh[29]](Pw[hh[1]] >> hh[24] & hh[47] | hh[54]) : (4294901760 & Pw[hh[1]]) == hh[1] ? gh(Fw(Pw[hh[1]]), Pw[-hh[46]] = ww[hh[29]](Pw[hh[1]] >> hh[27] & hh[48] | hh[55]), Pw[-hh[46]] += Dw(Pw[hh[1]], hh[24])) : (4292870144 & Pw[hh[1]]) == hh[1] && gh(Pw[-hh[46]] = ww[hh[29]](Pw[hh[1]] >> hh[49] & hh[26] | hh[60]), Pw[-hh[46]] += Dw(Pw[hh[1]], hh[27]), Pw[-hh[46]] += Dw(Pw[hh[1]], hh[24])), Pw[-hh[46]] += ww[hh[29]](Pw[hh[1]] & hh[23] | hh[45]), Pw[-hh[46]])
          }

          function jw(...ww) {
            for (gh(ww[hh[13]] = hh[2], ww[hh[29]] = Pw(ww[hh[1]]), ww[hh[14]] = ww[hh[29]].length, ww[hh[4]] = -hh[2], ww[-hh[50]] = hh[19], ww[-hh[51]] = ""); ++ww[hh[4]] < ww[hh[14]];) gh(ww[-hh[50]] = ww[hh[29]][ww[hh[4]]], ww[-hh[51]] += uw(ww[-hh[50]]));
            return ww[-hh[51]]
          }

          function pw(...Pw) {
            function Uw(ww) {
              var Pw, Uw, Fw, Dw, uw, jw, pw, ow = 'JWf`j!y]s2zEPX@lO0=C5tR[/DZYxnL.^KIm_k)?rd&gq:M7~e#Hc<|bFwv3"BVo,9>6u;SA(1+$N}*%4Q{hi8pUaGT';
              for (gh(Pw = "" + (ww || ""), Uw = Pw.length, Fw = [], Dw = hh[1], uw = hh[1], jw = -hh[2]), pw = hh[1]; pw < Uw; pw++) {
                var Lw = ow.indexOf(Pw[pw]);
                if (Lw !== -hh[2])
                  if (jw < hh[1]) jw = Lw;
                  else {
                    gh(jw += Lw * hh[34], Dw |= jw << uw, uw += (jw & hh[35]) > hh[36] ? hh[37] : hh[38]);
                    do {
                      gh(Fw.push(Dw & hh[12]), Dw >>= hh[11], uw -= hh[11])
                    } while (uw > hh[26]);
                    jw = -hh[2]
                  }
              }
              return jw > -hh[2] && Fw.push((Dw | jw << uw) & hh[12]), Zh(Fw)
            }

            function Fw(...ww) {
              return ww[hh[13]] = hh[2], typeof eh[ww[hh[1]]] === hh[18] ? eh[ww[hh[1]]] = Uw(Qh[ww[hh[1]]]) : eh[ww[hh[1]]]
            }
            if (Pw[hh[13]] = hh[1], ww[hh[0]] >= ww[hh[22]]) {
              function Dw(...ww) {
                for (gh(ww[hh[13]] = hh[2], ww[hh[2]] = 'Gur.<p+;OyR9#^T_=58Cf(IBjl1mQMU]*Ni7,$~"H%?zv[wXd&ex)aDo3s0Z|>@Ag6}:!2WnStb4c/FKh{`kJqEYVPL', ww[hh[14]] = "" + (ww[hh[1]] || ""), ww[hh[4]] = ww[hh[14]].length, ww[hh[10]] = [], ww[hh[52]] = hh[1], ww[-hh[53]] = hh[1], ww[hh[26]] = -hh[2]), ww[hh[11]] = hh[1]; ww[hh[11]] < ww[hh[4]]; ww[hh[11]]++)
                  if (ww[hh[6]] = ww[hh[2]].indexOf(ww[hh[14]][ww[hh[11]]]), ww[hh[6]] !== -hh[2])
                    if (ww[hh[26]] < hh[1]) ww[hh[26]] = ww[hh[6]];
                    else {
                      gh(ww[hh[26]] += ww[hh[6]] * hh[34], ww[hh[52]] |= ww[hh[26]] << ww[-hh[53]], ww[-hh[53]] += (ww[hh[26]] & hh[35]) > hh[36] ? hh[37] : hh[38]);
                      do {
                        gh(ww[hh[10]].push(ww[hh[52]] & hh[12]), ww[hh[52]] >>= hh[11], ww[-hh[53]] -= hh[11])
                      } while (ww[-hh[53]] > hh[26]);
                      ww[hh[26]] = -hh[2]
                    } return ww[hh[26]] > -hh[2] && ww[hh[10]].push((ww[hh[52]] | ww[hh[26]] << ww[-hh[53]]) & hh[12]), Zh(ww[hh[10]])
              }

              function uw(...ww) {
                return ww[hh[13]] = hh[2], typeof eh[ww[hh[1]]] === hh[18] ? eh[ww[hh[1]]] = Dw(Qh[ww[hh[1]]]) : eh[ww[hh[1]]]
              }
              throw Error(uw(116))
            }
            if (gh(Pw[hh[29]] = ww[hh[10]][ww[hh[0]]] & hh[12], ww[hh[0]]++), (Pw[hh[29]] & hh[54]) == hh[45]) return Pw[hh[29]] & hh[23];
            throw Error(Fw(117))
          }

          function ow(...Pw) {
            function Uw(ww) {
              var Pw, Uw, Fw, Dw, uw, jw, pw, ow = 'sMVCn,!oKB}*8.#`zJY_@<Lm1|9;E/0bx"U)PDt>7w+gvA6$f&aGu:]WI(32j%[c?{=ydQ^N4TiR~rSXeH5hFpkqlOZ';
              for (gh(Pw = "" + (ww || ""), Uw = Pw.length, Fw = [], Dw = hh[1], uw = hh[1], jw = -hh[2]), pw = hh[1]; pw < Uw; pw++) {
                var Lw = ow.indexOf(Pw[pw]);
                if (Lw !== -hh[2])
                  if (jw < hh[1]) jw = Lw;
                  else {
                    gh(jw += Lw * hh[34], Dw |= jw << uw, uw += (jw & hh[35]) > hh[36] ? hh[37] : hh[38]);
                    do {
                      gh(Fw.push(Dw & hh[12]), Dw >>= hh[11], uw -= hh[11])
                    } while (uw > hh[26]);
                    jw = -hh[2]
                  }
              }
              return jw > -hh[2] && Fw.push((Dw | jw << uw) & hh[12]), Zh(Fw)
            }

            function Dw(...ww) {
              return ww[hh[13]] = hh[2], typeof eh[ww[hh[1]]] === hh[18] ? eh[ww[hh[1]]] = Uw(Qh[ww[hh[1]]]) : eh[ww[hh[1]]]
            }
            if (Pw[hh[13]] = hh[1], gh(Pw[hh[32]] = hh[19], Pw[-hh[56]] = hh[19], Pw[hh[22]] = hh[19], Pw[hh[10]] = hh[19], Pw[-hh[57]] = hh[19]), ww[hh[0]] > ww[hh[22]]) throw Error(Eh(118));
            if (ww[hh[0]] == ww[hh[22]]) return hh[64];
            if (gh(Pw[hh[32]] = ww[hh[10]][ww[hh[0]]] & hh[12], ww[hh[0]]++), (Pw[hh[32]] & hh[45]) == hh[1]) return Pw[hh[32]];
            if ((Pw[hh[32]] & hh[55]) == hh[54]) {
              if (gh(Pw[-hh[56]] = pw(), Pw[-hh[57]] = (Pw[hh[32]] & hh[47]) << hh[24] | Pw[-hh[56]]), Pw[-hh[57]] >= hh[45]) return Pw[-hh[57]];
              {
                function uw(...ww) {
                  for (gh(ww[hh[13]] = hh[2], ww[hh[29]] = 'rHDlmTSAQcLUgtYqPiKeoNsbGJXaFEnRCMhjBIdfpkWVOZ5y!"8+$6<_^#;z|{3&.=(/,xw4@?v%[0~*)91u:]7>`}2', ww[hh[14]] = "" + (ww[hh[1]] || ""), ww[hh[4]] = ww[hh[14]].length, ww[-hh[59]] = [], ww[-hh[58]] = hh[1], ww[hh[9]] = hh[1], ww[hh[26]] = -hh[2]), ww[hh[30]] = hh[1]; ww[hh[30]] < ww[hh[4]]; ww[hh[30]]++)
                    if (ww[hh[6]] = ww[hh[29]].indexOf(ww[hh[14]][ww[hh[30]]]), ww[hh[6]] !== -hh[2])
                      if (ww[hh[26]] < hh[1]) ww[hh[26]] = ww[hh[6]];
                      else {
                        gh(ww[hh[26]] += ww[hh[6]] * hh[34], ww[-hh[58]] |= ww[hh[26]] << ww[hh[9]], ww[hh[9]] += (ww[hh[26]] & hh[35]) > hh[36] ? hh[37] : hh[38]);
                        do {
                          gh(ww[-hh[59]].push(ww[-hh[58]] & hh[12]), ww[-hh[58]] >>= hh[11], ww[hh[9]] -= hh[11])
                        } while (ww[hh[9]] > hh[26]);
                        ww[hh[26]] = -hh[2]
                      } return ww[hh[26]] > -hh[2] && ww[-hh[59]].push((ww[-hh[58]] | ww[hh[26]] << ww[hh[9]]) & hh[12]), Zh(ww[-hh[59]])
                }

                function jw(...ww) {
                  return ww[hh[13]] = hh[2], typeof eh[ww[hh[1]]] === hh[18] ? eh[ww[hh[1]]] = uw(Qh[ww[hh[1]]]) : eh[ww[hh[1]]]
                }
                throw Error(jw(119))
              }
            }
            if ((Pw[hh[32]] & hh[60]) == hh[55]) {
              if (gh(Pw[-hh[56]] = pw(), Pw[hh[22]] = pw(), Pw[-hh[57]] = (Pw[hh[32]] & hh[48]) << hh[27] | Pw[-hh[56]] << hh[24] | Pw[hh[22]]), Pw[-hh[57]] >= 2048) return Fw(Pw[-hh[57]]), Pw[-hh[57]];
              {
                function ow(...ww) {
                  for (gh(ww[hh[13]] = hh[2], ww[hh[29]] = 'AY,Nb]kXvDi?#_H+(SB%$LK1lmjF@)3Z*W>ahg7:OptQMR2T~IncEre8VdJ4|5zsU&xyCqf}^Po09=6u!w;[/".{`<G', ww[hh[61]] = "" + (ww[hh[1]] || ""), ww[-hh[50]] = ww[hh[61]].length, ww[hh[17]] = [], ww[hh[62]] = hh[1], ww[hh[63]] = hh[1], ww[hh[7]] = -hh[2]), ww[hh[11]] = hh[1]; ww[hh[11]] < ww[-hh[50]]; ww[hh[11]]++)
                    if (ww[hh[6]] = ww[hh[29]].indexOf(ww[hh[61]][ww[hh[11]]]), ww[hh[6]] !== -hh[2])
                      if (ww[hh[7]] < hh[1]) ww[hh[7]] = ww[hh[6]];
                      else {
                        gh(ww[hh[7]] += ww[hh[6]] * hh[34], ww[hh[62]] |= ww[hh[7]] << ww[hh[63]], ww[hh[63]] += (ww[hh[7]] & hh[35]) > hh[36] ? hh[37] : hh[38]);
                        do {
                          gh(ww[hh[17]].push(ww[hh[62]] & hh[12]), ww[hh[62]] >>= hh[11], ww[hh[63]] -= hh[11])
                        } while (ww[hh[63]] > hh[26]);
                        ww[hh[7]] = -hh[2]
                      } return ww[hh[7]] > -hh[2] && ww[hh[17]].push((ww[hh[62]] | ww[hh[7]] << ww[hh[63]]) & hh[12]), Zh(ww[hh[17]])
                }

                function Lw(...ww) {
                  return ww[hh[13]] = hh[2], typeof eh[ww[hh[1]]] === hh[18] ? eh[ww[hh[1]]] = ow(Qh[ww[hh[1]]]) : eh[ww[hh[1]]]
                }
                throw Error(Lw(hh[61]))
              }
            }
            if ((248 & Pw[hh[32]]) == hh[60] && (gh(Pw[-hh[56]] = pw(), Pw[hh[22]] = pw(), Pw[hh[10]] = pw(), Pw[-hh[57]] = (Pw[hh[32]] & hh[26]) << hh[49] | Pw[-hh[56]] << hh[27] | Pw[hh[22]] << hh[24] | Pw[hh[10]]), Pw[-hh[57]] >= hh[41] && Pw[-hh[57]] <= 1114111)) return Pw[-hh[57]];
            throw Error(Dw(121))
          }

          function Lw(...Fw) {
            for (gh(Fw[hh[13]] = hh[2], ww[hh[10]] = Pw(Fw[hh[1]]), ww[hh[22]] = ww[hh[10]].length, ww[hh[0]] = hh[1], Fw[hh[2]] = [], Fw[hh[14]] = hh[19]);
              (Fw[hh[14]] = ow()) !== hh[64];) Fw[hh[2]].push(Fw[hh[14]]);
            return Uw(Fw[hh[2]])
          }
          gh(ww[hh[13]] = hh[2], ww[hh[29]] = String.fromCharCode), gh(ww[hh[10]] = hh[19], ww[hh[22]] = hh[19], ww[hh[0]] = hh[19]), gh(ww[hh[1]].version = Eh(122), ww[hh[1]].encode = jw, ww[hh[1]].decode = Lw)
        }(typeof exports === Eh(hh[31]) + Uw(124) ? this.utf8 = {} : exports)
    }(), th = (...ww) => {
      function Pw(...ww) {
        return ww[hh[13]] = hh[2], typeof eh[ww[hh[1]]] === hh[18] ? eh[ww[hh[1]]] = function(ww) {
          var Pw, Uw, Fw, Dw, uw, jw, pw;
          for (gh(Pw = "" + (ww || ""), Uw = Pw.length, Fw = [], Dw = hh[1], uw = hh[1], jw = -hh[2]), pw = hh[1]; pw < Uw; pw++) {
            var ow = 'IKjWmgRH).2q?93nTGe5Fh;l640XYv+Jr(=dbsED},&:~8N<aCBQS$z*Of!oL_tP]7%yVw#i"c>`[Aux1M{Up^k@|Z/'.indexOf(Pw[pw]);
            if (ow !== -hh[2])
              if (jw < hh[1]) jw = ow;
              else {
                gh(jw += ow * hh[34], Dw |= jw << uw, uw += (jw & hh[35]) > hh[36] ? hh[37] : hh[38]);
                do {
                  gh(Fw.push(Dw & hh[12]), Dw >>= hh[11], uw -= hh[11])
                } while (uw > hh[26]);
                jw = -hh[2]
              }
          }
          return jw > -hh[2] && Fw.push((Dw | jw << uw) & hh[12]), Zh(Fw)
        }(Qh[ww[hh[1]]]) : eh[ww[hh[1]]]
      }
      ww[hh[13]] = hh[2];
      const Uw = Je[hh[65]][Eh(125)](ww[hh[1]][Eh(126)], ww[hh[1]][Pw(hh[66]) + Pw(hh[45])], ww[hh[1]][Pw(hh[67]) + Pw(hh[68])]),
        Fw = Uw[Pw(hh[67]) + Pw(hh[68])] >= hh[17] ? Uw[Pw(131) + Pw(132)](hh[1]) : hh[69];
      if (Fw === hh[69] || !(0, Kh[hh[9]])(Fw)) {
        function pw(...ww) {
          for (gh(ww[hh[13]] = hh[2], ww[hh[70]] = 'H)xw75E8+_S[Ism`oOlzr4=XjDgALp{>Y]c<h.U/dQ?,kBtaNJ:~VR(ve^uW!yTCK;}b2FPGi#f6"1Mqn39*$0&%|@Z', ww[hh[14]] = "" + (ww[hh[1]] || ""), ww[hh[73]] = ww[hh[14]].length, ww[hh[10]] = [], ww[hh[71]] = hh[1], ww[hh[9]] = hh[1], ww[hh[31]] = -hh[2]), ww[hh[72]] = hh[1]; ww[hh[72]] < ww[hh[73]]; ww[hh[72]]++)
            if (ww[hh[2]] = ww[hh[70]].indexOf(ww[hh[14]][ww[hh[72]]]), ww[hh[2]] !== -hh[2])
              if (ww[hh[31]] < hh[1]) ww[hh[31]] = ww[hh[2]];
              else {
                gh(ww[hh[31]] += ww[hh[2]] * hh[34], ww[hh[71]] |= ww[hh[31]] << ww[hh[9]], ww[hh[9]] += (ww[hh[31]] & hh[35]) > hh[36] ? hh[37] : hh[38]);
                do {
                  gh(ww[hh[10]].push(ww[hh[71]] & hh[12]), ww[hh[71]] >>= hh[11], ww[hh[9]] -= hh[11])
                } while (ww[hh[9]] > hh[26]);
                ww[hh[31]] = -hh[2]
              } return ww[hh[31]] > -hh[2] && ww[hh[10]].push((ww[hh[71]] | ww[hh[31]] << ww[hh[9]]) & hh[12]), Zh(ww[hh[10]])
        }

        function ow(...ww) {
          return ww[hh[13]] = hh[2], typeof eh[ww[hh[1]]] === hh[18] ? eh[ww[hh[1]]] = pw(Qh[ww[hh[1]]]) : eh[ww[hh[1]]]
        }
        return {
          [ow(133) + ow(134)]: hh[64],
          [hh[74]]: Fw
        }
      }
      const Dw = Uw[Pw(135)](hh[17]),
        uw = JQ(Fw) ? rQ(Fw, Dw) : Dw,
        jw = Je[hh[65]][Pw(136)](uw[Pw(137)], uw[Pw(hh[66]) + Pw(hh[45])], uw[Pw(hh[67]) + Pw(hh[68])]);
      return {
        [Pw(138) + Pw(139)]: !0,
        [hh[74]]: Fw,
        [Pw(140) + Pw(141)]: jw
      }
    };
    class nh extends Error {
      constructor(ww) {
        super(`Unsupported recording format: header ${null!==ww&&void 0!==ww?ww:"missing"}, reading v${Kh.c.join(", v")}`), this.older = void 0, this.older = (0, Kh.e)(ww)
      }
    }
    const sh = ["RightInfoText", "middleTextTop", "middleTextUpper", "middleTextLower", "crosshairText", "headerChips"],
      ah = ["skyBox", "fogColourOverride", "fogChunkDistanceOverride", "cameraTint", "fogOnSkybox", "fogBlockDistanceOverride"],
      Ah = ["itemName", "amount", "position", "size", "attributes"],
      lh = ["opacity", "zIndex", "overlayColour", "canSee", "meshScaling", "nameTagInfo", "multilineTextBox", "hasPriorityNametag", "ranks", "nameColour", "_isAlive", "_invisibleEffect", "_invincible", "killfeedColour", "hideNameSeed", "_glowingEffect", "lockHeadToBody"],
      dh = ["type", "name", "position", "rotation", "scale", "speed", "jumping", "crouching", "cameraPitch", "armSwinging", "heldItemName", "heldItemEnchantmentTier", "pose", "followingEId", "followingOffset", "shouldMatchFollowingEntityRotation", "meshOffset", "baseRenderHeading", "armour", "ee", "playerCustomisations", "variation", "metaInfo", "soundName", "volume", "refDistance", "maxHearDist", "rate", "ridingVehicleEId", "leaderboardTop", "meshKind", "meshOpts", "aiState", "meshAttachments", "meshParticleSystems"],
      Hh = ["selectedSlotIndex", "slots"],
      qh = ["_health", "_totalMaxHealth", "_shield", "maxShield", "_aura", "auraPerLevel", "maxAuraLevel"];

    function Mh(ww) {
      return Je.tt.from(Uint8Array.from(ww))
    }

    function mh(ww) {
      return Array.from(ww)
    }

    function fh(ww, Pw) {
      return {
        [ww]: {
          x: Pw
        }
      }
    }

    function Bh(ww) {
      if (null === ww || "object" !== typeof ww || Array.isArray(ww)) return ww;
      const Pw = Object.keys(ww);
      if (1 !== Pw.length) return ww;
      const Uw = ww[Pw[0]];
      return null !== Uw && "object" === typeof Uw && !Array.isArray(Uw) && "x" in Uw ? Uw.x : ww
    }

    function zh(ww, Pw) {
      return void 0 === Pw ? null : Ie.has(ww) ? null === Pw ? null : JSON.stringify(Pw) : Pw
    }

    function Yh(ww, Pw) {
      return null === Pw && Ie.has(ww) ? null : "string" === typeof Pw && Ie.has(ww) ? JSON.parse(Pw) : Pw
    }

    function Sh(ww, Pw, Uw) {
      return (0, hP.C)(Uw) ? null : fh(ww, zh(Pw, Uw))
    }

    function ih(ww, Pw) {
      return (0, hP.C)(Pw) ? null : Yh(ww, Bh(Pw))
    }

    function kh(ww) {
      const Pw = {};
      for (const Uw in ww) {
        const Fw = ww[Uw];
        Pw[Uw] = void 0 === Fw ? null : Fw
      }
      return Pw
    }

    function xh(ww) {
      const Pw = {};
      for (const Uw in ww) {
        const Fw = ww[Uw];
        null !== Fw && void 0 !== Fw && (Pw[Uw] = Fw)
      }
      return Pw
    }

    function Gh(ww, Pw) {
      return Object.prototype.hasOwnProperty.call(ww, Pw)
    }

    function vh(ww, Pw) {
      const Uw = {};
      for (const Fw in ww) {
        const Dw = ww[Fw];
        Uw[Fw] = Pw(Dw)
      }
      return Uw
    }

    function Ch(ww, Pw, Uw) {
      const Fw = [];
      for (let Dw = 0; Dw < Pw.length; Dw++) {
        const uw = Pw[Dw];
        Gh(ww, uw) && Fw.push({
          i: Dw,
          v: Uw(uw, ww[uw])
        })
      }
      return Fw
    }

    function yh(ww, Pw, Uw) {
      const Fw = {};
      for (const Dw of ww) {
        const ww = Pw[Dw.i];
        void 0 !== ww ? Fw[ww] = Uw(ww, Dw.v) : console.error(`Unknown Partial field index ${Dw.i}`)
      }
      return Fw
    }

    function Rh(ww, Pw) {
      return (0, hP.C)(Pw) ? null : "ee" === ww ? function(ww) {
        return fh(UQ, Ch(ww, lh, ((ww, Pw) => Sh(aQ[ww], ww, Pw))))
      }(Pw) : Sh(sQ[ww], ww, Pw)
    }

    function Oh(ww, Pw) {
      return (0, hP.C)(Pw) ? null : "ee" === ww ? function(ww) {
        return (0, hP.C)(ww) ? null : yh(ww, lh, ih)
      }(Bh(Pw)) : ih(ww, Pw)
    }

    function ch(ww) {
      const {
        type: Pw,
        ...Uw
      } = ww, Fw = {};
      for (const jw in Uw) {
        const ww = Uw[jw];
        Fw[jw] = zh(jw, ww)
      }
      if ("chunkAdded" === Pw || "chunkRemoved" === Pw) Fw.rle = Mh(Fw.rle);
      else if ("playSound" === Pw) {
        const ww = Fw.cF;
        Fw.cF = (0, hP.C)(ww) ? null : kh(ww)
      } else if ("customKillfeed" === Pw) {
        var Dw, uw;
        Fw.killer = kh(null !== (Dw = Fw.killer) && void 0 !== Dw ? Dw : {}), Fw.victim = kh(null !== (uw = Fw.victim) && void 0 !== uw ? uw : {})
      }
      return {
        [Pw]: Fw
      }
    }

    function Th(ww) {
      const Pw = Object.keys(ww)[0],
        Uw = ww[Pw],
        Fw = {};
      for (const jw in Uw) {
        const ww = Uw[jw];
        Fw[jw] = Yh(jw, ww)
      }
      if ("chunkAdded" === Pw || "chunkRemoved" === Pw) Fw.rle = mh(Fw.rle);
      else if ("playSound" === Pw) {
        const ww = Fw.cF;
        Fw.cF = (0, hP.C)(ww) ? null : xh(ww)
      } else if ("customKillfeed" === Pw) {
        var Dw, uw;
        Fw.killer = xh(null !== (Dw = Fw.killer) && void 0 !== Dw ? Dw : {}), Fw.victim = xh(null !== (uw = Fw.victim) && void 0 !== uw ? uw : {})
      } else "animateEntity" === Pw && function(ww) {
        const Pw = null === ww || void 0 === ww ? void 0 : ww.AU;
        if ((0, hP.C)(Pw)) return;
        for (const Uw in Pw) Pw[Uw].scale ??= []
      }(Fw.animationScript);
      return {
        type: Pw,
        ...Fw
      }
    }

    function Jh(ww) {
      var Pw, Uw;
      return (0, hP.C)(ww) ? null : {
        name: ww.name,
        amount: null !== (Pw = ww.amount) && void 0 !== Pw ? Pw : null,
        attributes: JSON.stringify(null !== (Uw = ww.attributes) && void 0 !== Uw ? Uw : {})
      }
    }

    function Vh(ww) {
      if ((0, hP.C)(ww)) return null;
      const Pw = ww;
      return {
        name: Pw.name,
        amount: Pw.amount,
        attributes: JSON.parse(Pw.attributes)
      }
    }

    function rh(ww) {
      if ((0, hP.C)(ww)) return null;
      const Pw = Array.isArray(ww.slots),
        Uw = Ch(ww, Hh, ((ww, Pw) => {
          if ((0, hP.C)(Pw)) return null;
          if ("slots" === ww) {
            const ww = Array.isArray(Pw) ? function(ww) {
              const Pw = {};
              for (let Uw = 0; Uw < ww.length; Uw++) Pw[Uw] = ww[Uw];
              return Pw
            }(Pw) : Pw;
            return fh(EQ, function(ww) {
              const Pw = {};
              for (const Uw in ww) {
                const Fw = ww[Uw];
                Pw[Uw] = Jh(Fw)
              }
              return Pw
            }(ww))
          }
          return fh(hQ, Pw)
        }));
      return {
        fullSlotsArray: Pw,
        entries: Uw
      }
    }

    function Ih(ww) {
      if ((0, hP.C)(ww)) return;
      const Pw = ww.fullSlotsArray;
      return yh(ww.entries, Hh, ((ww, Uw) => {
        if ((0, hP.C)(Uw)) return null;
        if ("slots" === ww) {
          const ww = function(ww) {
            const Pw = {};
            for (const Uw in ww) {
              const Fw = ww[Uw];
              Pw[Number(Uw)] = Vh(Fw)
            }
            return Pw
          }(Bh(Uw));
          return Pw ? function(ww) {
            const Pw = [];
            for (let Uw = 0; Uw < hP.m; Uw++) Pw.push(Uw in ww ? ww[Uw] : null);
            return Pw
          }(ww) : ww
        }
        return Bh(Uw)
      }))
    }

    function Xh(ww) {
      return {
        entities: vh(ww.entities, (ww => Ch(ww, dh, Rh))),
        items: vh(ww.items, (ww => Ch(ww, Ah, ((ww, Pw) => Sh(AQ[ww], ww, Pw))))),
        camera: ww.camera,
        hotbar: rh(ww.hotbar),
        playerHud: (0, hP.C)(ww.playerHud) ? null : Ch(ww.playerHud, qh, ((ww, Pw) => (0, hP.C)(Pw) ? null : function(ww, Pw) {
          return {
            [ww]: Pw
          }
        }("double", Pw))),
        effects: (0, hP.C)(ww.effects) ? null : Wh(ww.effects),
        uiElements: Ch(ww.uiElements, sh, ((ww, Pw) => (0, hP.C)(Pw) ? null : JSON.stringify(Pw))),
        environment: Ch(ww.environment, ah, ((ww, Pw) => Sh(lQ[ww], ww, Pw))),
        structuralEvents: ww.structuralEvents.map(ch),
        ephemeralEvents: ww.ephemeralEvents.map(ch)
      }
    }

    function Nh(ww) {
      var Pw;
      const Uw = {
          entities: vh(ww.entities, (ww => {
            const Pw = yh(ww, dh, Oh),
              Uw = Pw.type ? (0, Te.u)(Pw.type) : null;
            return Uw && (Pw.type = "Mesh", Pw.meshKind = Uw.meshKind, Pw.meshOpts = Uw.meshOpts), Pw
          })),
          items: vh(ww.items, (ww => yh(ww, Ah, ih))),
          camera: {
            ...ww.camera,
            charging: null !== (Pw = ww.camera.charging) && void 0 !== Pw && Pw
          },
          uiElements: yh(ww.uiElements, sh, ((ww, Pw) => "string" === typeof Pw ? JSON.parse(Pw) : Pw)),
          environment: yh(ww.environment, ah, ih),
          structuralEvents: ww.structuralEvents.map((ww => {
            const Pw = Th(ww);
            return "Qe" === Pw.type ? (Pw.fromBlockData ??= null, Pw.toBlockData ??= null) : "chunkAdded" !== Pw.type && "chunkRemoved" !== Pw.type || (Pw.sharedBlockData ??= []), Pw
          })),
          ephemeralEvents: ww.ephemeralEvents.map((ww => Th(ww)))
        },
        Fw = Ih(ww.hotbar);
      return void 0 !== Fw && (Uw.hotbar = Fw), (0, hP.C)(ww.playerHud) || (Uw.playerHud = yh(ww.playerHud, qh, ((ww, Pw) => (0, hP.C)(Pw) ? null : function(ww) {
        if (null === ww || "object" !== typeof ww || Array.isArray(ww)) return ww;
        const Pw = Object.keys(ww);
        return 1 !== Pw.length || "int" !== Pw[0] && "double" !== Pw[0] ? ww : ww[Pw[0]]
      }(Pw)))), (0, hP.C)(ww.effects) || (Uw.effects = function(ww) {
        const Pw = {};
        for (const uw of ww) {
          var Uw, Fw, Dw;
          Pw[uw.iU] || (Pw[uw.iU] = {}), Pw[uw.iU][uw.name] = {
            icon: uw.icon,
            level: uw.level,
            displayName: null !== (Uw = uw.displayName) && void 0 !== Uw ? Uw : null,
            endTick: null !== (Fw = uw.endTick) && void 0 !== Fw ? Fw : null,
            showInNametag: null === (Dw = uw.showInNametag) || void 0 === Dw || Dw
          }
        }
        return Pw
      }(ww.effects)), Uw
    }
    let bh, wE;
    var PE, UE, FE, DE, uE, jE, pE, oE, LE, KE, tE;
    const eE = [1, 147, 0, 8, "c", 9, 7, 225, "f", "d", 255, "length", 72, 3, "a", 184, "undefined", void 0, 2, 4, 24, 42, 63, 6, "fromCodePoint", 12, "push", "h", 50, 91, "e", 8191, 88, 13, 14, "b", 241, "g", 161, 233, 70, null, 5, 178, 136, 77, 117, 216, 151, 238, 10, 221, 220, 131, 235, ".", !1, 90, 17, 211, 82, 81, 148, 201, "i", 215, 156, 21, 243, 75, 245, 52, 157, 133, 183, 192, "tt", 87, 98, 206, 139, 60, 144, 56, 19, 127, "version"];

    function QE(...ww) {
      return ww[eE[11]] = eE[0], typeof PE[ww[eE[2]]] === eE[16] ? PE[ww[eE[2]]] = function(...ww) {
        for (gE(ww[eE[11]] = eE[0], ww[eE[0]] = 'A(JwH7|$>xB!+&j~ymc/q2<l^Ii8WG3h5#E")o`6fN{KPbz.L;U9uCXe,=VTRF*:vp%Z@1_naMrtgDdQsSkOY0[4]}?', ww[eE[1]] = "" + (ww[eE[2]] || ""), ww[eE[4]] = ww[eE[1]].length, ww[eE[9]] = [], ww[-eE[7]] = eE[2], ww[eE[8]] = eE[2], ww[eE[6]] = -eE[0]), ww[eE[3]] = eE[2]; ww[eE[3]] < ww[eE[4]]; ww[eE[3]]++)
          if (ww[eE[5]] = ww[eE[0]].indexOf(ww[eE[1]][ww[eE[3]]]), ww[eE[5]] !== -eE[0])
            if (ww[eE[6]] < eE[2]) ww[eE[6]] = ww[eE[5]];
            else {
              gE(ww[eE[6]] += ww[eE[5]] * eE[29], ww[-eE[7]] |= ww[eE[6]] << ww[eE[8]], ww[eE[8]] += (ww[eE[6]] & eE[31]) > eE[32] ? eE[33] : eE[34]);
              do {
                gE(ww[eE[9]].push(ww[-eE[7]] & eE[10]), ww[-eE[7]] >>= eE[3], ww[eE[8]] -= eE[3])
              } while (ww[eE[8]] > eE[6]);
              ww[eE[6]] = -eE[0]
            } return ww[eE[6]] > -eE[0] && ww[eE[9]].push((ww[-eE[7]] | ww[eE[6]] << ww[eE[8]]) & eE[10]), hE(ww[eE[9]])
      }(UE[ww[eE[2]]]) : PE[ww[eE[2]]]
    }

    function hE(...ww) {
      return ww[eE[11]] = eE[0], typeof DE !== eE[16] && DE ? (new DE).decode(new uE(ww[eE[2]])) : typeof jE !== eE[16] && jE ? jE.from(ww[eE[2]]).toString("utf-8") : LE(ww[eE[2]])
    }

    function EE() {}

    function ZE(ww, Pw, Uw, Fw = {}, Dw, uw, jw, pw) {
      if (uw || (uw = function(...ww) {
          return ww[eE[11]] = eE[0], typeof PE[ww[eE[2]]] === eE[16] ? PE[ww[eE[2]]] = Dw(UE[ww[eE[2]]]) : PE[ww[eE[2]]]
        }), Dw || (Dw = function(...ww) {
          for (gE(ww[eE[11]] = eE[0], ww[eE[14]] = '5u$:_6EWN#v"9%Lce)wtgVjYPpXyOM7kQ`?Gn2UKD!lFrCZ&i^H@TI+]4<;hd(B,Jboz10s*R8[|qaf>A/m3=x}~.{S', ww[eE[18]] = "" + (ww[eE[2]] || ""), ww[eE[4]] = ww[eE[18]].length, ww[eE[25]] = [], ww[eE[30]] = eE[2], ww[eE[23]] = eE[2], ww[-eE[28]] = -eE[0]), ww[eE[27]] = eE[2]; ww[eE[27]] < ww[eE[4]]; ww[eE[27]]++)
            if (ww[eE[5]] = ww[eE[14]].indexOf(ww[eE[18]][ww[eE[27]]]), ww[eE[5]] !== -eE[0])
              if (ww[-eE[28]] < eE[2]) ww[-eE[28]] = ww[eE[5]];
              else {
                gE(ww[-eE[28]] += ww[eE[5]] * eE[29], ww[eE[30]] |= ww[-eE[28]] << ww[eE[23]], ww[eE[23]] += (ww[-eE[28]] & eE[31]) > eE[32] ? eE[33] : eE[34]);
                do {
                  gE(ww[eE[25]].push(ww[eE[30]] & eE[10]), ww[eE[30]] >>= eE[3], ww[eE[23]] -= eE[3])
                } while (ww[eE[23]] > eE[6]);
                ww[-eE[28]] = -eE[0]
              } return ww[-eE[28]] > -eE[0] && ww[eE[25]].push((ww[eE[30]] | ww[-eE[28]] << ww[eE[23]]) & eE[10]), hE(ww[eE[25]])
        }), gE(jw = void 0, pw = {
          [uw(eE[57])]: function(...ww) {
            function Pw(...ww) {
              return ww[eE[11]] = eE[0], typeof PE[ww[eE[2]]] === eE[16] ? PE[ww[eE[2]]] = function(...ww) {
                for (gE(ww[eE[11]] = eE[0], ww[eE[14]] = 'CfJ><Ud|`mgx4DMFsB7bVw&,!tv9cO]i6+hjL%)N_^e}5[*~IlG$Q@R3AyoYnS;28"ZXEp./Pz0H:q#kaK?rT1=(W{u', ww[eE[35]] = "" + (ww[eE[2]] || ""), ww[eE[13]] = ww[eE[35]].length, ww[eE[19]] = [], ww[eE[38]] = eE[2], ww[eE[39]] = eE[2], ww[eE[37]] = -eE[0]), ww[-eE[13]] = eE[2]; ww[-eE[13]] < ww[eE[13]]; ww[-eE[13]]++)
                  if (ww[-eE[36]] = ww[eE[14]].indexOf(ww[eE[35]][ww[-eE[13]]]), ww[-eE[36]] !== -eE[0])
                    if (ww[eE[37]] < eE[2]) ww[eE[37]] = ww[-eE[36]];
                    else {
                      gE(ww[eE[37]] += ww[-eE[36]] * eE[29], ww[eE[38]] |= ww[eE[37]] << ww[eE[39]], ww[eE[39]] += (ww[eE[37]] & eE[31]) > eE[32] ? eE[33] : eE[34]);
                      do {
                        gE(ww[eE[19]].push(ww[eE[38]] & eE[10]), ww[eE[38]] >>= eE[3], ww[eE[39]] -= eE[3])
                      } while (ww[eE[39]] > eE[6]);
                      ww[eE[37]] = -eE[0]
                    } return ww[eE[37]] > -eE[0] && ww[eE[19]].push((ww[eE[38]] | ww[eE[37]] << ww[eE[39]]) & eE[10]), hE(ww[eE[19]])
              }(UE[ww[eE[2]]]) : PE[ww[eE[2]]]
            }
            Pw(eE[29]) in EE && function(...ww) {
              gE(ww[eE[11]] = eE[2], ww[eE[14]] = function(...Pw) {
                return gE(Pw[eE[11]] = eE[18], Pw[eE[18]] = [], Pw[eE[13]] = Pw[eE[2]].length, Pw[eE[2]].sort(((ww, Pw) => ww - Pw)), ww[-eE[40]](Pw[eE[18]], [], eE[2], Pw[eE[13]], Pw[eE[2]], Pw[eE[0]])), Pw[eE[18]]
              }, ww[-eE[40]] = function(...Pw) {
                if (gE(Pw[eE[11]] = eE[23], Pw[eE[43]] = eE[41]), !(Pw[eE[42]] < eE[2])) {
                  if (Pw[eE[42]] === eE[2]) return Pw[eE[2]].push(Pw[eE[0]]);
                  for (Pw[eE[35]] = Pw[eE[18]]; Pw[eE[35]] < Pw[eE[13]] && !(Pw[eE[19]][Pw[eE[35]]] > Pw[eE[42]]); Pw[eE[35]]++) Pw[eE[35]] > Pw[eE[18]] && Pw[eE[19]][Pw[eE[35]]] === Pw[eE[19]][Pw[eE[35]] - eE[0]] || gE(Pw[eE[43]] = Array.from(Pw[eE[0]]), Pw[eE[43]].push(Pw[eE[19]][Pw[eE[35]]]), ww[-eE[40]](Pw[eE[2]], Pw[eE[43]], Pw[eE[35]] + eE[0], Pw[eE[13]], Pw[eE[19]], Pw[eE[42]] - Pw[eE[19]][Pw[eE[35]]]))
                }
              }, console.log(ww[eE[14]]))
            }(), gE([
              [ww[eE[14]], ww[eE[0]], ww[eE[18]]], ww[eE[9]]
            ] = tE, console[Pw(92)]("" + ww[eE[14]][Pw(93)](eE[55]) + (Pw(94) + Pw(95)) + ww[eE[18]][Pw(96) + "me"] + Pw(97) + ww[eE[0]]))
          }
        }), Pw === uw(eE[78]) + uw(99) && (tE = []), Pw === uw(100) + uw(101)) {
        function ow(...Pw) {
          var Uw;
          return Pw[eE[11]] = eE[2],
            function(...ww) {
              return ww[eE[11]] = eE[0], typeof PE[ww[eE[2]]] === eE[16] ? PE[ww[eE[2]]] = function(...ww) {
                for (gE(ww[eE[11]] = eE[0], ww[eE[0]] = '?v`w~2@:x)9PHl|*%rfS#EGj{gD.a8Jb$+c"&m5;QL=dopYkWh6[^]_nC!qIBAeF(N3>4U}RyTK/1M,0sZ<utzXOV7i', ww[eE[18]] = "" + (ww[eE[2]] || ""), ww[eE[4]] = ww[eE[18]].length, ww[eE[19]] = [], ww[-eE[46]] = eE[2], ww[eE[23]] = eE[2], ww[eE[45]] = -eE[0]), ww[eE[3]] = eE[2]; ww[eE[3]] < ww[eE[4]]; ww[eE[3]]++)
                  if (ww[-eE[44]] = ww[eE[0]].indexOf(ww[eE[18]][ww[eE[3]]]), ww[-eE[44]] !== -eE[0])
                    if (ww[eE[45]] < eE[2]) ww[eE[45]] = ww[-eE[44]];
                    else {
                      gE(ww[eE[45]] += ww[-eE[44]] * eE[29], ww[-eE[46]] |= ww[eE[45]] << ww[eE[23]], ww[eE[23]] += (ww[eE[45]] & eE[31]) > eE[32] ? eE[33] : eE[34]);
                      do {
                        gE(ww[eE[19]].push(ww[-eE[46]] & eE[10]), ww[-eE[46]] >>= eE[3], ww[eE[23]] -= eE[3])
                      } while (ww[eE[23]] > eE[6]);
                      ww[eE[45]] = -eE[0]
                    } return ww[eE[45]] > -eE[0] && ww[eE[19]].push((ww[-eE[46]] | ww[eE[45]] << ww[eE[23]]) & eE[10]), hE(ww[eE[19]])
              }(UE[ww[eE[2]]]) : PE[ww[eE[2]]]
            }(102) in EE && function(...ww) {
              var Pw;
              gE(ww[eE[11]] = eE[2], Pw = function(...ww) {
                gE(ww[eE[11]] = eE[0], this.capacity = ww[eE[2]], this.length = eE[2], this.map = {}, this.head = eE[41], this.tail = eE[41])
              }, Pw.prototype.get = function(...ww) {
                var Pw;
                return gE(ww[eE[11]] = eE[0], Pw = this.map[ww[eE[2]]]), Pw ? (this.remove(Pw), this.insert(Pw.key, Pw.val), Pw.val) : -eE[0]
              }, Pw.prototype.put = function(...ww) {
                gE(ww[eE[11]] = eE[18], this.map[ww[eE[2]]] ? (this.remove(this.map[ww[eE[2]]]), this.insert(ww[eE[2]], ww[eE[0]])) : this.length === this.capacity ? (this.remove(this.head), this.insert(ww[eE[2]], ww[eE[0]])) : (this.insert(ww[eE[2]], ww[eE[0]]), this.length++))
              }, Pw.prototype.remove = function(...ww) {
                gE(ww[eE[11]] = eE[0], ww[eE[0]] = ww[eE[2]].prev, ww[eE[18]] = ww[eE[2]].next), ww[eE[18]] && (ww[eE[18]].prev = ww[eE[0]]), ww[eE[0]] && (ww[eE[0]].next = ww[eE[18]]), this.head === ww[eE[2]] && (this.head = ww[eE[18]]), this.tail === ww[eE[2]] && (this.tail = ww[eE[0]]), delete this.map[ww[eE[2]].key]
              }, Pw.prototype.insert = function(...ww) {
                gE(ww[eE[11]] = eE[18], ww[eE[18]] = new List(ww[eE[2]], ww[eE[0]]), this.tail ? (this.tail.next = ww[eE[18]], ww[eE[18]].prev = this.tail, this.tail = ww[eE[18]]) : (this.tail = ww[eE[18]], this.head = ww[eE[18]]), this.map[ww[eE[2]]] = ww[eE[18]])
              }, console.log(Pw))
            }(), gE(Uw = function(...Pw) {
              return function(...ww) {
                return ww[eE[11]] = eE[0], typeof PE[ww[eE[2]]] === eE[16] ? PE[ww[eE[2]]] = function(...ww) {
                  for (gE(ww[eE[11]] = eE[0], ww[eE[0]] = '9GOPFhSEtapmjoJDgeWi5$k8d^sYv&xlZ<X#_]{y+:H/@L;IrK,Q(1.C%B4fR}3cq~*)>"u?T2Uw0VN[|z!bn=A`7M6', ww[eE[35]] = "" + (ww[eE[2]] || ""), ww[eE[13]] = ww[eE[35]].length, ww[eE[9]] = [], ww[eE[30]] = eE[2], ww[eE[8]] = eE[2], ww[eE[6]] = -eE[0]), ww[eE[47]] = eE[2]; ww[eE[47]] < ww[eE[13]]; ww[eE[47]]++)
                    if (ww[eE[5]] = ww[eE[0]].indexOf(ww[eE[35]][ww[eE[47]]]), ww[eE[5]] !== -eE[0])
                      if (ww[eE[6]] < eE[2]) ww[eE[6]] = ww[eE[5]];
                      else {
                        gE(ww[eE[6]] += ww[eE[5]] * eE[29], ww[eE[30]] |= ww[eE[6]] << ww[eE[8]], ww[eE[8]] += (ww[eE[6]] & eE[31]) > eE[32] ? eE[33] : eE[34]);
                        do {
                          gE(ww[eE[9]].push(ww[eE[30]] & eE[10]), ww[eE[30]] >>= eE[3], ww[eE[8]] -= eE[3])
                        } while (ww[eE[8]] > eE[6]);
                        ww[eE[6]] = -eE[0]
                      } return ww[eE[6]] > -eE[0] && ww[eE[9]].push((ww[eE[30]] | ww[eE[6]] << ww[eE[8]]) & eE[10]), hE(ww[eE[9]])
                }(UE[ww[eE[2]]]) : PE[ww[eE[2]]]
              }(103) in EE && function(...ww) {
                function Pw() {}
                ww[eE[11]] = eE[2], gE(ww[-eE[51]] = function(...ww) {
                  for (gE(ww[eE[11]] = eE[18], ww[-eE[48]] = eE[2], ww[eE[13]] = eE[2], ww[eE[4]] = new Pw(eE[2]), ww[-eE[49]] = ww[eE[4]], ww[eE[30]] = ww[eE[2]], ww[eE[6]] = ww[eE[0]]); ww[eE[30]] !== eE[41] || ww[eE[6]] !== eE[41];) gE(ww[eE[13]] = (ww[eE[30]] ? ww[eE[30]].val : eE[2]) + (ww[eE[6]] ? ww[eE[6]].val : eE[2]) + ww[-eE[48]], ww[-eE[48]] = Math.floor(ww[eE[13]] / eE[50]), ww[-eE[49]].next = new Pw(ww[eE[13]] % eE[50]), ww[-eE[49]] = ww[-eE[49]].next, ww[eE[30]] = ww[eE[30]] ? ww[eE[30]].next : eE[41], ww[eE[6]] = ww[eE[6]] ? ww[eE[6]].next : eE[41]);
                  return ww[-eE[48]] && (ww[-eE[49]].next = new Pw(ww[-eE[48]])), ww[eE[4]].next
                }, console.log(ww[-eE[51]]))
              }(), tE = Pw, pw[ww].apply(this)
            }, Pw[eE[14]] = Fw[ww]), Pw[eE[14]] && function(...ww) {
              function Pw(...ww) {
                for (gE(ww[eE[11]] = eE[0], ww[eE[14]] = 'l,dPAnUBM=#Z}"bKhuY.W^vVe1$`CzJ{FD+%9sI|4mrG(fHOg*3w;x!Nqij~a85RQ&>E/t])LkX<26[yTS_@?cop70:', ww[eE[57]] = "" + (ww[eE[2]] || ""), ww[eE[4]] = ww[eE[57]].length, ww[-eE[60]] = [], ww[eE[30]] = eE[2], ww[eE[23]] = eE[2], ww[-eE[59]] = -eE[0]), ww[eE[58]] = eE[2]; ww[eE[58]] < ww[eE[4]]; ww[eE[58]]++)
                  if (ww[eE[5]] = ww[eE[14]].indexOf(ww[eE[57]][ww[eE[58]]]), ww[eE[5]] !== -eE[0])
                    if (ww[-eE[59]] < eE[2]) ww[-eE[59]] = ww[eE[5]];
                    else {
                      gE(ww[-eE[59]] += ww[eE[5]] * eE[29], ww[eE[30]] |= ww[-eE[59]] << ww[eE[23]], ww[eE[23]] += (ww[-eE[59]] & eE[31]) > eE[32] ? eE[33] : eE[34]);
                      do {
                        gE(ww[-eE[60]].push(ww[eE[30]] & eE[10]), ww[eE[30]] >>= eE[3], ww[eE[23]] -= eE[3])
                      } while (ww[eE[23]] > eE[6]);
                      ww[-eE[59]] = -eE[0]
                    } return ww[-eE[59]] > -eE[0] && ww[-eE[60]].push((ww[eE[30]] | ww[-eE[59]] << ww[eE[23]]) & eE[10]), hE(ww[-eE[60]])
              }

              function Uw(...ww) {
                return ww[eE[11]] = eE[0], typeof PE[ww[eE[2]]] === eE[16] ? PE[ww[eE[2]]] = Pw(UE[ww[eE[2]]]) : PE[ww[eE[2]]]
              }
              ww[eE[11]] = eE[2], Uw(108) in EE && Fw();

              function Fw(...ww) {
                gE(ww[eE[11]] = eE[2], ww[eE[14]] = function(...ww) {
                  for (gE(ww[eE[11]] = eE[0], ww[-eE[62]] = eE[2], ww[eE[18]] = {}, ww[eE[4]] = eE[2], ww[eE[19]] = eE[2], ww[eE[42]] = eE[2], ww[eE[61]] = ww[eE[2]].length), ww[eE[6]] = eE[2]; ww[eE[6]] < ww[eE[61]]; ww[eE[6]]++) {
                    for (gE(ww[eE[18]] = {}, ww[eE[4]] = eE[2], ww[eE[19]] = eE[0]), ww[eE[27]] = ww[eE[6]] + eE[0]; ww[eE[27]] < ww[eE[61]]; ww[eE[27]]++) ww[eE[2]][ww[eE[6]]].x !== ww[eE[2]][ww[eE[27]]].x || ww[eE[2]][ww[eE[6]]].y !== ww[eE[2]][ww[eE[27]]].y ? (ww[eE[2]][ww[eE[6]]].y === ww[eE[2]][ww[eE[27]]].y ? ww[eE[42]] = Number.MAX_SAFE_INTEGER : ww[eE[42]] = (ww[eE[2]][ww[eE[6]]].x - ww[eE[2]][ww[eE[27]]].x) / (ww[eE[2]][ww[eE[6]]].y - ww[eE[2]][ww[eE[27]]].y), ww[eE[18]][ww[eE[42]]] || (ww[eE[18]][ww[eE[42]]] = eE[2]), gE(ww[eE[18]][ww[eE[42]]]++, ww[eE[4]] = Math.max(ww[eE[4]], ww[eE[18]][ww[eE[42]]]))) : ww[eE[19]]++;
                    gE(ww[eE[4]] += ww[eE[19]], ww[-eE[62]] = Math.max(ww[-eE[62]], ww[eE[4]]))
                  }
                  return ww[-eE[62]]
                }, console.log(ww[eE[14]]))
              }
            }(Uw, Pw[eE[14]]), Uw
        }
        jw = KE[ww] || (KE[ww] = ow())
      } else {
        function Lw(...ww) {
          for (gE(ww[eE[11]] = eE[0], ww[eE[52]] = 'QxWi7Sw?Aj2DOh>1/^s)VRL@o<_|G$Z9.P`8+rzFIf{[KY};=e#UMm,B5:*4"(vtkJ%En0puaH]lTyXCNd3bcg&!~q6', ww[eE[18]] = "" + (ww[eE[2]] || ""), ww[eE[4]] = ww[eE[18]].length, ww[eE[9]] = [], ww[eE[53]] = eE[2], ww[eE[8]] = eE[2], ww[eE[6]] = -eE[0]), ww[eE[3]] = eE[2]; ww[eE[3]] < ww[eE[4]]; ww[eE[3]]++)
            if (ww[eE[5]] = ww[eE[52]].indexOf(ww[eE[18]][ww[eE[3]]]), ww[eE[5]] !== -eE[0])
              if (ww[eE[6]] < eE[2]) ww[eE[6]] = ww[eE[5]];
              else {
                gE(ww[eE[6]] += ww[eE[5]] * eE[29], ww[eE[53]] |= ww[eE[6]] << ww[eE[8]], ww[eE[8]] += (ww[eE[6]] & eE[31]) > eE[32] ? eE[33] : eE[34]);
                do {
                  gE(ww[eE[9]].push(ww[eE[53]] & eE[10]), ww[eE[53]] >>= eE[3], ww[eE[8]] -= eE[3])
                } while (ww[eE[8]] > eE[6]);
                ww[eE[6]] = -eE[0]
              } return ww[eE[6]] > -eE[0] && ww[eE[9]].push((ww[eE[53]] | ww[eE[6]] << ww[eE[8]]) & eE[10]), hE(ww[eE[9]])
        }

        function Kw(...ww) {
          return ww[eE[11]] = eE[0], typeof PE[ww[eE[2]]] === eE[16] ? PE[ww[eE[2]]] = Lw(UE[ww[eE[2]]]) : PE[ww[eE[2]]]
        }

        function tw(...ww) {
          gE(ww[eE[11]] = eE[2], ww[eE[14]] = function(Pw) {
            var Uw = [];
            return (Pw === eE[0] || Pw >= eE[19]) && ww[eE[0]](Uw, [], Pw, eE[2]), Uw
          }, ww[eE[0]] = function(...Pw) {
            for (Pw[eE[11]] = eE[19], Pw[eE[14]] = Pw[eE[13]]; Pw[eE[14]] < Pw[eE[18]]; Pw[eE[14]]++) {
              if (Pw[eE[0]].length !== Pw[eE[14]]) return;
              for (Pw[eE[35]] = eE[2]; Pw[eE[35]] < Pw[eE[18]]; Pw[eE[35]]++) ww[eE[4]](Pw[eE[0]], [Pw[eE[14]], Pw[eE[35]]]) && (gE(Pw[eE[0]].push([Pw[eE[14]], Pw[eE[35]]]), ww[eE[0]](Pw[eE[2]], Pw[eE[0]], Pw[eE[18]], Pw[eE[14]] + eE[0])), Pw[eE[0]].length === Pw[eE[18]] && Pw[eE[2]].push(ww[eE[13]](Pw[eE[0]])), Pw[eE[0]].pop())
            }
          }, ww[eE[13]] = function(...ww) {
            for (gE(ww[eE[11]] = eE[0], ww[eE[14]] = [], ww[eE[35]] = ww[eE[2]].length), ww[eE[54]] = eE[2]; ww[eE[54]] < ww[eE[35]]; ww[eE[54]]++)
              for (ww[eE[14]][ww[eE[54]]] = "", ww[eE[19]] = eE[2]; ww[eE[19]] < ww[eE[35]]; ww[eE[19]]++) ww[eE[14]][ww[eE[54]]] += ww[eE[2]][ww[eE[54]]][eE[0]] === ww[eE[19]] ? "Q" : eE[55];
            return ww[eE[14]]
          }, ww[eE[4]] = function(...ww) {
            for (gE(ww[eE[11]] = eE[18], ww[-eE[19]] = ww[eE[2]].length), ww[eE[13]] = eE[2]; ww[eE[13]] < ww[-eE[19]]; ww[eE[13]]++) {
              if (ww[eE[2]][ww[eE[13]]][eE[2]] === ww[eE[0]][eE[2]] || ww[eE[2]][ww[eE[13]]][eE[0]] === ww[eE[0]][eE[0]]) return eE[56];
              if (Math.abs((ww[eE[2]][ww[eE[13]]][eE[2]] - ww[eE[0]][eE[2]]) / (ww[eE[2]][ww[eE[13]]][eE[0]] - ww[eE[0]][eE[0]])) === eE[0]) return eE[56]
            }
            return !0
          }, console.log(ww[eE[14]]))
        }
        Kw(104) + "K" in EE && tw(), jw = pw[ww]()
      }
      return Uw === uw(105) + uw(106) ? {
        [uw(107)]: jw
      } : jw
    }

    function gE() {
      gE = function() {}
    }
    gE(PE = {}, UE = ["Tjf3Ob^J^&I^UI;i", 'Wl7B@r{cd!`e?I,"Un~xuoCN>V=_u8S8', "Ow4WN,]z+T$l^O[E=x*H", "}MjuQ)kfD!*MxR?<RTXM2feNBm?Dkj:3dM^#5n8tfqWpeVZ3pA", '7@!DwL,cNjnZ|U`^UXegxS8G/+qtY"JmWKaXs`r+pcu,Sa&', ')r*$ku6tJR`%y.F"H~zemS*V;x`$O`?)(2&h[=[fB*LW_1rI5r4MySxto/mo(', '$:]Xu_3c/RELY.)clXm9Ifl"7XY<Kj>i`R&raSC:F!', "6@=X1Cl(?!&mRTZhQA", 'mKhMzF@z`/JEi7.iNl]|?`c>P!pMri]"', "^lE88dUVwX!eYT6o6@h|", 'glKD4.9.aqQ,0Rt6B:;a|1{+g>^g7L6`H"_n.Vel5RS74i&/a@{9AQ8t&2', "g@<HAYl.J+qV(RGlpf4ul=x$+pUTGH>itmJ", '@{`$!Ouf%:vIGy?<"x@D3M5332z*6_|`#LsX6:t=X&~oZk$c', "6GAdQSZlK>_D.O}lK@M5*Q`cA2pMa)yiOMB81)^u9Xt(@8jq9fx3I", "BlQgf;%VrjW13`1^D,+B|aA", ",nhMFQ>)Dc%sVF{`go:;tSb.9=2gtjLf.E0UUV.&p=Bojo+", ':*?D>LS&m:6BOigIw:_HXV4=g>0ZejgiKla|9kD&|vZsli"m`XZG|EN.MVT', "wR`Md`|uh+Byx)v{8iJ8m)&S{qXhOj*)1bEa`F_rm~@5lJv{", '=L{5M)".IpR,m)W{iK[$hMS&qXRuDa;fbo>3H*EcPTOZ%I+', ".qfM(a%cc~RsCI0N/X*WTD+J>ey@nOE3<RYGIg_zbTmE/U3)U=fXn)O07&", "In>#?`&$E/gH@w", "Q_brHR8..CwQ4OjiJ=^xsn/N5cM<Cy6`TfiamO4(", '2p_HWs&SP,)LZ_<Wa,Cg9_:"/vWQXIp3', "%f6W#T]^(+92(", 'K99G?==tR>d!v~R{H";X@e5)V*tD[SM//RY78f:98mUhZ`8GTq,XoM)J', "!c)Bp6K$^VQ_6jh35zIXAaO=TqY>,8p)V*,x4nTNs~Q>rS?)yn>|", "y9s|=Y>^L~qBOJ", "mnlgSbZlMqnc/Ug/u|^d4TA)~2MMLH", "8i{t._*+pxFDEo`^K|FeiuA):C>qB7rh{@:HSOA", "EfydTCwNHXY_m7z6aleg21A>C&}rZV/E}m(dGFm/pxQCKJ", "iGoe%EA", 'X|I8vV5J"X?G`Fric=_MG.;/amJkh`NhGnItCDJ_TTgDQi}G/+itm1b.w', "%M}95dntF!SZD)()6@{DAYsu>mWQOw", "m|uG#d6&RC)%1a?WycJ", "U=uhSeeN(XP*O_>", "YpXHHLlSH", ':T_eZ*rzC/]Z!`XE,qmdS#P+DC0_TOIW("hgu6T.amL1(', 'Ii&B9VZ"b2~@BFZc_pbHb"vcF>', "f*p|~rvc`VsZuwXWNqSXB*F1dc4r~i0EViw", "hRI8`MA", "Tw~u00x/DTPL(", "SqN8*L(Co&,s)8~", 'b+,|)0:"F!rM<JkWFo|e~U<>@XE', 'S9:xFRnt_VF$yw3)>KZ75M+V#x+p"kMh`@QWsrv|h:N', 'TLa9"TO"(+gDjk=G', '"XbBQUe&mXqBLO|I~xJ', "|;1hS1Xcwv.hj7wcyngil1a+iqVs(FiGjKa;ggQGM*qEa83)ZoN32u]r,q", "RxeMaL(4@X>xOJIWA:CH", 'ioxtL6b"m+lq_&Hh4_/B8', 'aL}9m)$I%XA@D1|c5KoBvVa^Dj#g@L,"onwrk`plNV[U(', "JR+ByrO$;%0ZFH{hFE!D&U(C4&!ag8h)BGRC2", "Ro@CweQ&Ax", "VX.X#;sEL~%!Anpm^l!D/*fJ+TZ58i@3#w1i/T1=J+~@zF7^kb1H", 'J:"aHa>_/=ie+8@oVpbgy*3^2v&Fg8nodmJtvaN.0vn<~i[8?TZ>', 'a@^#)X5JBT"QS1`I5~@DTEa3$vc1n8f`]T*e2', "RX9B6@P3F>#Lq~T)@*eu1)XzN*D>}H", "hz|e*Vn&P>`mbHzfkb]|#uA", '"r3g%z:.?q)aA', "?wYD!`EuWjSSTjdf&;RB", 'SLkDM1Pcxe9guR]Wxnmd*D))tpog=I2W"9Du=CA', "^xlM3n/$~2Vs!6(m,qJt0#YE.>RHqwb8*p>x()!IlvWa,~|I_*w", '"LCuY*dVv:r,bao/7=KamO_3~c898j"I}pohxeQQAc,', "~R9B())r7&tr`jBqkb1r~rPz!qzh5Tpm]q8G4.W)8je_HR{`5=P$HL$N^m", 't|`WT9*zeVG1ua*{.Ehx.:mGN*^^UIe"[m.WlT`sm=)QA', ".p3;Ctb=~%u1>w", 'c|x85s9.0/MD`Jx`vfyddSK"_V1~L8E3=x^;S=M$z~,H"_Hc{m1B1)A', "Z|WGg*[+{jB9UI@m9n>94ODNT,*udI#^8E>39z$/Ax]rKj@`^qWDR9etw=C", "uhF$)s:Nh%*:>~5lzE4HC:/CbTIa[J", 't|b$F6^Jj~YZM;R{=lK5Wn3crTUTco7^@W6M/d~(q=;M~w"3aX~x', "tbCgAYe:1/D5:VQ6J%;>E@7CQ,/1Ga[E++E5VCQ9apwy:kXf_A", "vW!D]`Q(wvJt!Jmion0W$1y>ij+aAyJcr*Cr11A", 'XXhH`oy^m+X"Hw,{fi5x"f+J', 'ho^dvRI"xpi1]HB', "wGV>me^>~~&@X;yf|+RB", "Mh[h>r]f;Rs5Zk=l8nODGn2G9=4DdJx69bk>hnM9pcB8Awq8]!Fri", "3@{58O,uw", "(;i9([fJa&=u8UE3eq7Uu,H)8j&mU;@3|x5X_U_VTpejILiG8iHB", 'A"QWRaTGs:o1v~h{6KB5LVQGG%rs+66oTq{twQVf)xd:(', "#r4MlO$Ccxzg6w3mw+1n;9/&t><oy.*)a,@U0=3J", 'Z*PBN.,uKq1C<ofiawohJzy^[VR!]T1I|"Z7ZLW)Wp;%EFW)', "B;3H~`A", '2=R$oto$h2iabL4")L{DWT81O=`hk;{`sMDU6XS0tm=gE&^EvlB81E&.O+P', "z9Du>ey^d!pc?SVNv@O7]T6&=*l|.V|^.|w", '!z#8U;YEJRuM!T]{kjohWf.=Dj?DQ"Jon9:M,_pNlVFMi7nc;L]x8', "GKh;l`M(;cfW58GmMm8Dq", "=pQx60]E!T#TanUW7ibB", "?MYCvz/&d!3*M)Bqm:%9hMVz@&X", "Il>3}`x&u&CsSRyf", "n*L8Gu+c(%8qUFy8%|dH)Te0C//oGa>c>;E8XkO&/v,,g8xh)LL|", "%9`hDSqJ", "$_pyn|e$", ",6`dca*J", "E$Qq}aC", "+}tR9", "nu_<GNgf", "6yr`/&C", "3/j6434J", "*u9r1_6C", "8C9[0?/u", "`cT[P", "M+*T8>r$", "pg&_X", ";RjayBAv", "wQeZsbjO", "o_A,dYjx", "JYLTIm<u", "?:i#j", "V9]#/3PPQoc15", "2b5Bu9Fd", "33DpO,Hmj/", "@9uDKsA", "W0qnC+lHo", "~7>%;O[G", "e;=q", "ly0:PkZl", ".$oe33,l", "km7L/", "Rn&b.U^N", "oz$<g", "fx7<FQ99B4(MY", "az[5ck9", "#KtIH7V%", "~uO5fB&%", ">0*DhT62", ">.aQ", "&5uf[A_]PU^;P", "o0Yw[A)j", "xR8M"]), gE(FE = function(...ww) {
      gE(ww[eE[11]] = eE[2], ww[eE[14]] = [function() {
        return globalThis
      }, function() {
        return global
      }, function() {
        return window
      }, function() {
        return new Function("return this")()
      }], ww[eE[0]] = eE[17], ww[-eE[12]] = []);
      try {
        gE(ww[eE[0]] = Object, ww[-eE[12]][eE[26]]("".__proto__.constructor.name))
      } catch (UE) {}
      ww: for (ww[eE[13]] = eE[2]; ww[eE[13]] < ww[eE[14]][eE[11]]; ww[eE[13]]++) try {
        for (ww[eE[0]] = ww[eE[14]][ww[eE[13]]](), ww[eE[15]] = eE[2]; ww[eE[15]] < ww[-eE[12]][eE[11]]; ww[eE[15]]++)
          if (typeof ww[eE[0]][ww[-eE[12]][ww[eE[15]]]] === eE[16]) continue ww;
        return ww[eE[0]]
      } catch (UE) {}
      return ww[eE[0]] || this
    }() || {}, DE = FE.TextDecoder, uE = FE.Uint8Array, jE = FE[eE[76]], pE = FE.String || String, oE = FE.Array || Array, LE = function(...ww) {
      return gE(ww[eE[11]] = eE[2], ww[eE[14]] = new oE(128), ww[-eE[0]] = pE[eE[24]] || pE.fromCharCode, ww[eE[18]] = []),
        function(...Pw) {
          for (gE(Pw[eE[11]] = eE[0], Pw[eE[21]] = eE[17], Pw[eE[20]] = eE[17], Pw[eE[4]] = Pw[eE[2]][eE[11]], ww[eE[18]][eE[11]] = eE[2]), Pw[eE[19]] = eE[2]; Pw[eE[19]] < Pw[eE[4]];) gE(Pw[eE[20]] = Pw[eE[2]][Pw[eE[19]]++], Pw[eE[20]] <= eE[85] ? Pw[eE[21]] = Pw[eE[20]] : Pw[eE[20]] <= 223 ? Pw[eE[21]] = (31 & Pw[eE[20]]) << eE[23] | Pw[eE[2]][Pw[eE[19]]++] & eE[22] : Pw[eE[20]] <= 239 ? Pw[eE[21]] = (15 & Pw[eE[20]]) << eE[25] | (Pw[eE[2]][Pw[eE[19]]++] & eE[22]) << eE[23] | Pw[eE[2]][Pw[eE[19]]++] & eE[22] : pE[eE[24]] ? Pw[eE[21]] = (Pw[eE[20]] & eE[6]) << 18 | (Pw[eE[2]][Pw[eE[19]]++] & eE[22]) << eE[25] | (Pw[eE[2]][Pw[eE[19]]++] & eE[22]) << eE[23] | Pw[eE[2]][Pw[eE[19]]++] & eE[22] : (Pw[eE[21]] = eE[22], Pw[eE[19]] += eE[13]), ww[eE[18]][eE[26]](ww[eE[14]][Pw[eE[21]]] || (ww[eE[14]][Pw[eE[21]]] = ww[-eE[0]](Pw[eE[21]]))));
          return ww[eE[18]].join("")
        }
    }()), gE(KE = Object[QE(89)](eE[41]), tE = void 0), gE(bh = (...ww) => {
      function Pw(...ww) {
        return ww[eE[11]] = eE[0], typeof PE[ww[eE[2]]] === eE[16] ? PE[ww[eE[2]]] = function(...ww) {
          for (gE(ww[eE[11]] = eE[0], ww[eE[14]] = '9%{3[xw$iIlM/1C=b~S?*D2`t(!forsPH0zBvZ)Ru|pndyEN]m8Kg+U_G<he:&Q6j4J,Ok.7;YLaA5}V"@^FcT#W>Xq', ww[eE[18]] = "" + (ww[eE[2]] || ""), ww[eE[63]] = ww[eE[18]].length, ww[eE[9]] = [], ww[eE[30]] = eE[2], ww[-eE[66]] = eE[2], ww[-eE[65]] = -eE[0]), ww[eE[3]] = eE[2]; ww[eE[3]] < ww[eE[63]]; ww[eE[3]]++)
            if (ww[eE[64]] = ww[eE[14]].indexOf(ww[eE[18]][ww[eE[3]]]), ww[eE[64]] !== -eE[0])
              if (ww[-eE[65]] < eE[2]) ww[-eE[65]] = ww[eE[64]];
              else {
                gE(ww[-eE[65]] += ww[eE[64]] * eE[29], ww[eE[30]] |= ww[-eE[65]] << ww[-eE[66]], ww[-eE[66]] += (ww[-eE[65]] & eE[31]) > eE[32] ? eE[33] : eE[34]);
                do {
                  gE(ww[eE[9]].push(ww[eE[30]] & eE[10]), ww[eE[30]] >>= eE[3], ww[-eE[66]] -= eE[3])
                } while (ww[-eE[66]] > eE[6]);
                ww[-eE[65]] = -eE[0]
              } return ww[-eE[65]] > -eE[0] && ww[eE[9]].push((ww[eE[30]] | ww[-eE[65]] << ww[-eE[66]]) & eE[10]), hE(ww[eE[9]])
        }(UE[ww[eE[2]]]) : PE[ww[eE[2]]]
      }
      ww[eE[11]] = eE[0];
      const Uw = function(ww) {
          var Pw;
          return {
            meta: {
              ...ww.meta,
              formatVersion: 9,
              variation: null !== (Pw = ww.meta.variation) && void 0 !== Pw ? Pw : null
            },
            initialChunks: ww.initialChunks.map((ww => ({
              chunkPos: ww.chunkPos,
              rle: Mh(ww.rle),
              sharedBlockData: zh("sharedBlockData", ww.sharedBlockData)
            }))),
            ticks: ww.ticks.map(Xh),
            editState: ww.editState
          }
        }(ww[eE[2]]),
        Fw = cQ(9);
      ww[eE[14]] = eE[17];
      try {
        function jw(...ww) {
          for (gE(ww[eE[11]] = eE[0], ww[eE[14]] = 'C5cJRO+Q{gjr:k!0$]f./ua#A62vpnmD;xHy=wEoZl[39^|PWVLT?eKqth<X(U&FM>b*d%71,`"84)i}@zS_~YNIBGs', ww[-eE[67]] = "" + (ww[eE[2]] || ""), ww[-eE[68]] = ww[-eE[67]].length, ww[eE[19]] = [], ww[eE[30]] = eE[2], ww[eE[23]] = eE[2], ww[eE[6]] = -eE[0]), ww[eE[27]] = eE[2]; ww[eE[27]] < ww[-eE[68]]; ww[eE[27]]++)
            if (ww[eE[5]] = ww[eE[14]].indexOf(ww[-eE[67]][ww[eE[27]]]), ww[eE[5]] !== -eE[0])
              if (ww[eE[6]] < eE[2]) ww[eE[6]] = ww[eE[5]];
              else {
                gE(ww[eE[6]] += ww[eE[5]] * eE[29], ww[eE[30]] |= ww[eE[6]] << ww[eE[23]], ww[eE[23]] += (ww[eE[6]] & eE[31]) > eE[32] ? eE[33] : eE[34]);
                do {
                  gE(ww[eE[19]].push(ww[eE[30]] & eE[10]), ww[eE[30]] >>= eE[3], ww[eE[23]] -= eE[3])
                } while (ww[eE[23]] > eE[6]);
                ww[eE[6]] = -eE[0]
              } return ww[eE[6]] > -eE[0] && ww[eE[19]].push((ww[eE[30]] | ww[eE[6]] << ww[eE[23]]) & eE[10]), hE(ww[eE[19]])
        }

        function pw(...ww) {
          return ww[eE[11]] = eE[0], typeof PE[ww[eE[2]]] === eE[16] ? PE[ww[eE[2]]] = jw(UE[ww[eE[2]]]) : PE[ww[eE[2]]]
        }
        ww[eE[14]] = Fw[pw(109)](Uw)
      } catch (KE) {
        function Lw(...ww) {
          for (gE(ww[eE[11]] = eE[0], ww[eE[71]] = ':GDQRJoAjqu|Iy&#p}v*CM!wH45)$dn_x?Fh1Ue^=YL;`tr{c.E7>[0WaSN/X,zVm6bk~PBi9sl3+%(]O28ZTfg"<@K', ww[eE[69]] = "" + (ww[eE[2]] || ""), ww[eE[70]] = ww[eE[69]].length, ww[eE[44]] = [], ww[eE[30]] = eE[2], ww[eE[3]] = eE[2], ww[-eE[70]] = -eE[0]), ww[eE[27]] = eE[2]; ww[eE[27]] < ww[eE[70]]; ww[eE[27]]++)
            if (ww[eE[64]] = ww[eE[71]].indexOf(ww[eE[69]][ww[eE[27]]]), ww[eE[64]] !== -eE[0])
              if (ww[-eE[70]] < eE[2]) ww[-eE[70]] = ww[eE[64]];
              else {
                gE(ww[-eE[70]] += ww[eE[64]] * eE[29], ww[eE[30]] |= ww[-eE[70]] << ww[eE[3]], ww[eE[3]] += (ww[-eE[70]] & eE[31]) > eE[32] ? eE[33] : eE[34]);
                do {
                  gE(ww[eE[44]].push(ww[eE[30]] & eE[10]), ww[eE[30]] >>= eE[3], ww[eE[3]] -= eE[3])
                } while (ww[eE[3]] > eE[6]);
                ww[-eE[70]] = -eE[0]
              } return ww[-eE[70]] > -eE[0] && ww[eE[44]].push((ww[eE[30]] | ww[-eE[70]] << ww[eE[3]]) & eE[10]), hE(ww[eE[44]])
        }

        function Kw(...ww) {
          return ww[eE[11]] = eE[0], typeof PE[ww[eE[2]]] === eE[16] ? PE[ww[eE[2]]] = Lw(UE[ww[eE[2]]]) : PE[ww[eE[2]]]
        }
        throw gE(console[QE(110)](Uw), Fw[Kw(111)](Uw, {
          [Kw(112) + Kw(113)](...ww) {
            function Pw(...ww) {
              return ww[eE[11]] = eE[0], typeof PE[ww[eE[2]]] === eE[16] ? PE[ww[eE[2]]] = function(...ww) {
                for (gE(ww[eE[11]] = eE[0], ww[eE[0]] = 'YNlzy+LV*<8Exw&(ZH#JXfgn90`:~/}]B=o2PG,!vd)?rOID$%|3b.67>^C5_hm@RS4[MtKue{1k";paTFUQWsAcijq', ww[eE[35]] = "" + (ww[eE[2]] || ""), ww[eE[4]] = ww[eE[35]].length, ww[eE[9]] = [], ww[-eE[74]] = eE[2], ww[eE[75]] = eE[2], ww[eE[37]] = -eE[0]), ww[eE[72]] = eE[2]; ww[eE[72]] < ww[eE[4]]; ww[eE[72]]++)
                  if (ww[eE[73]] = ww[eE[0]].indexOf(ww[eE[35]][ww[eE[72]]]), ww[eE[73]] !== -eE[0])
                    if (ww[eE[37]] < eE[2]) ww[eE[37]] = ww[eE[73]];
                    else {
                      gE(ww[eE[37]] += ww[eE[73]] * eE[29], ww[-eE[74]] |= ww[eE[37]] << ww[eE[75]], ww[eE[75]] += (ww[eE[37]] & eE[31]) > eE[32] ? eE[33] : eE[34]);
                      do {
                        gE(ww[eE[9]].push(ww[-eE[74]] & eE[10]), ww[-eE[74]] >>= eE[3], ww[eE[75]] -= eE[3])
                      } while (ww[eE[75]] > eE[6]);
                      ww[eE[37]] = -eE[0]
                    } return ww[eE[37]] > -eE[0] && ww[eE[9]].push((ww[-eE[74]] | ww[eE[37]] << ww[eE[75]]) & eE[10]), hE(ww[eE[9]])
              }(UE[ww[eE[2]]]) : PE[ww[eE[2]]]
            }
            return tE = [ww, {}], ZE(Pw(114), Pw(115) + Pw(116), Pw(eE[46]) + Pw(118))[Pw(119)]
          }
        })), KE
      }
      const Dw = VQ(9, ww[eE[14]]),
        uw = Je[eE[76]][Pw(120)](eE[19]);
      return uw[Pw(121) + Pw(122) + "E"](9), Je[eE[76]].concat([uw, Dw])
    }, wE = (...ww) => {
      function Pw(...ww) {
        return ww[eE[11]] = eE[0], typeof PE[ww[eE[2]]] === eE[16] ? PE[ww[eE[2]]] = function(...ww) {
          for (gE(ww[eE[11]] = eE[0], ww[-eE[79]] = 'M)2p|8c[QD}Ko/&.v9$1]:u?sG(NV_`>PZh"XYJ~C^gIzH6!BqAU%7tEixFw0Lb+Oy3;jl=eRm5ankTd*4W,<f#{@Sr', ww[eE[18]] = "" + (ww[eE[2]] || ""), ww[-eE[77]] = ww[eE[18]].length, ww[eE[9]] = [], ww[eE[80]] = eE[2], ww[-eE[81]] = eE[2], ww[eE[37]] = -eE[0]), ww[eE[3]] = eE[2]; ww[eE[3]] < ww[-eE[77]]; ww[eE[3]]++)
            if (ww[eE[78]] = ww[-eE[79]].indexOf(ww[eE[18]][ww[eE[3]]]), ww[eE[78]] !== -eE[0])
              if (ww[eE[37]] < eE[2]) ww[eE[37]] = ww[eE[78]];
              else {
                gE(ww[eE[37]] += ww[eE[78]] * eE[29], ww[eE[80]] |= ww[eE[37]] << ww[-eE[81]], ww[-eE[81]] += (ww[eE[37]] & eE[31]) > eE[32] ? eE[33] : eE[34]);
                do {
                  gE(ww[eE[9]].push(ww[eE[80]] & eE[10]), ww[eE[80]] >>= eE[3], ww[-eE[81]] -= eE[3])
                } while (ww[-eE[81]] > eE[6]);
                ww[eE[37]] = -eE[0]
              } return ww[eE[37]] > -eE[0] && ww[eE[9]].push((ww[eE[80]] | ww[eE[37]] << ww[-eE[81]]) & eE[10]), hE(ww[eE[9]])
        }(UE[ww[eE[2]]]) : PE[ww[eE[2]]]
      }
      ww[eE[11]] = eE[0];
      const Uw = th(ww[eE[2]]);
      if (Uw[Pw(123) + Pw(124)]) {
        function Fw(...ww) {
          for (gE(ww[eE[11]] = eE[0], ww[eE[0]] = 'dPjzDcK<paMVq8iR@$6>Zt|W~sOueE_xf%"=]!H9+:I1/GABSm*5YT{?lCnr)40U.[#3h&;NvQy2Lw}7^kJ,`XFobg(', ww[eE[35]] = "" + (ww[eE[2]] || ""), ww[eE[13]] = ww[eE[35]].length, ww[eE[9]] = [], ww[eE[42]] = eE[2], ww[eE[84]] = eE[2], ww[-eE[83]] = -eE[0]), ww[-eE[73]] = eE[2]; ww[-eE[73]] < ww[eE[13]]; ww[-eE[73]]++)
            if (ww[eE[82]] = ww[eE[0]].indexOf(ww[eE[35]][ww[-eE[73]]]), ww[eE[82]] !== -eE[0])
              if (ww[-eE[83]] < eE[2]) ww[-eE[83]] = ww[eE[82]];
              else {
                gE(ww[-eE[83]] += ww[eE[82]] * eE[29], ww[eE[42]] |= ww[-eE[83]] << ww[eE[84]], ww[eE[84]] += (ww[-eE[83]] & eE[31]) > eE[32] ? eE[33] : eE[34]);
                do {
                  gE(ww[eE[9]].push(ww[eE[42]] & eE[10]), ww[eE[42]] >>= eE[3], ww[eE[84]] -= eE[3])
                } while (ww[eE[84]] > eE[6]);
                ww[-eE[83]] = -eE[0]
              } return ww[-eE[83]] > -eE[0] && ww[eE[9]].push((ww[eE[42]] | ww[-eE[83]] << ww[eE[84]]) & eE[10]), hE(ww[eE[9]])
        }

        function Dw(ww) {
          return typeof PE[ww] === eE[16] ? PE[ww] = Fw(UE[ww]) : PE[ww]
        }
        return function(ww) {
          var Pw, Uw, Fw, Dw, uw;
          const jw = null === (Pw = ww.meta) || void 0 === Pw ? void 0 : Pw.formatVersion;
          if (!(0, Kh.f)(jw)) throw new Error(`Unsupported recording format version: ${jw}`);
          if (!Array.isArray(ww.initialChunks) || !Array.isArray(ww.ticks)) throw new Error("Recording is missing initialChunks or ticks");
          for (const ow of ww.ticks)
            if (!Array.isArray(ow.structuralEvents) || !Array.isArray(ow.ephemeralEvents)) throw new Error("Recording tick is missing structuralEvents or ephemeralEvents");
          const pw = {
            ...ww.meta
          };
          return pw.formatVersion = 9, (0, hP.C)(pw.variation) && delete pw.variation, {
            meta: pw,
            initialChunks: ww.initialChunks.map((ww => {
              var Pw;
              return {
                chunkPos: ww.chunkPos,
                rle: mh(ww.rle),
                sharedBlockData: null !== (Pw = Yh("sharedBlockData", ww.sharedBlockData)) && void 0 !== Pw ? Pw : []
              }
            })),
            ticks: ww.ticks.map(Nh),
            editState: {
              cameraKeyframes: null !== (Uw = null === (Fw = ww.editState) || void 0 === Fw ? void 0 : Fw.cameraKeyframes) && void 0 !== Uw ? Uw : [],
              playbackMark: null !== (Dw = null === (uw = ww.editState) || void 0 === uw ? void 0 : uw.playbackMark) && void 0 !== Dw ? Dw : null
            }
          }
        }(cQ(Uw[eE[86]])[Dw(125)](Uw[Dw(126) + Dw(eE[85])]))
      }
      throw new nh(Uw[eE[86]])
    });
    var WE = Uw(897);
    const nE = {
      description: "Bloxd Replay",
      accept: {
        [ce.f]: ce.b
      }
    };

    function sE() {
      return "function" === typeof window.showOpenFilePicker && "function" === typeof window.showSaveFilePicker && !(0, WE.c)()
    }

    function aE(ww) {
      return ww instanceof DOMException && "AbortError" === ww.name
    }
    async function AE(ww) {
      if (ww && await async function(ww) {
          const Pw = {
            mode: "readwrite"
          };
          return "granted" === await ww.queryPermission(Pw) || "granted" === await ww.requestPermission(Pw)
        }(ww)) return ww;
      try {
        return await window.showSaveFilePicker({
          suggestedName: (0, ce.l)(),
          types: [nE]
        })
      } catch (Pw) {
        if (aE(Pw)) return null;
        throw Pw
      }
    }
    async function lE(ww, Pw) {
      const Uw = await ww.createWritable();
      await Uw.write(new Blob([Pw], {
        type: ce.f
      })), await Uw.close()
    }
    var dE = Uw(12450);
    let HE = !1;
    async function qE(ww, Pw) {
      var Uw, Fw;
      const {
        files: Dw
      } = Pw, uw = Dw.replayKey();
      if (null === uw) return "none";
      if (HE) throw new Error(dE.d.saveBusy.text);
      const jw = null !== (Uw = null === (Fw = Dw.saveRefusal) || void 0 === Fw ? void 0 : Fw.call(Dw)) && void 0 !== Uw ? Uw : null;
      if (null !== jw) throw new Error(jw);
      if (!Pw.pickerSupported() && !Pw.downloadSupported()) throw new Error(dE.d.appCantSave.text);
      HE = !0;
      try {
        return await async function(ww, Pw, Uw) {
          const {
            files: Fw
          } = Pw, Dw = () => Fw.replayKey() === Uw, uw = (ww, Pw) => {
            Dw() && Fw.markSaved(ww, Pw)
          };
          let jw = null;
          if (Pw.pickerSupported()) {
            try {
              if (jw = await Pw.chooseFile(ww ? null : Fw.fileHandle()), null === jw) return "bP"
            } catch (ow) {
              Pw.onFallback(ow)
            }
            if (!Dw()) throw new Error(dE.d.saveClosed.text)
          }
          const pw = await Fw.encode();
          if (null === pw) {
            if (null !== jw) throw new Error(dE.d.saveClosed.text);
            return "none"
          }
          if (null !== jw) try {
            return await Pw.write(jw, pw), uw(jw), "written"
          } catch (ow) {
            Pw.onFallback(ow)
          }
          return uw(null, Pw.download(pw)), "downloaded"
        }(ww, Pw, uw)
      } finally {
        HE = !1
      }
    }
    var ME = Uw(42317),
      mE = Uw(12444);
    const fE = [1, 2, 4, 8, 16, 32, 64];

    function BE(ww, Pw) {
      return Math.max(0, Math.min(ww, Pw))
    }

    function zE(ww, Pw, Uw) {
      return Uw <= Pw ? 0 : (ww - Pw) / (Uw - Pw) * 100
    }

    function YE(ww, Pw, Uw) {
      const Fw = Uw - Pw;
      return Math.round(Pw + ww / 100 * Fw)
    }

    function SE(ww, Pw) {
      const Uw = Math.floor(ww / Pw / 60),
        Fw = Math.floor(ww / Pw % 60),
        Dw = ww % Pw;
      return `${Uw.toString().padStart(2,"0")}:${Fw.toString().padStart(2,"0")}:${Dw.toString().padStart(2,"0")}`
    }

    function iE(ww) {
      return Number.isInteger(ww) || fE.includes(ww) ? `${Math.round(ww)}\xd7` : `${ww.toFixed(1)}\xd7`
    }

    function kE(ww, Pw) {
      const Uw = fE.indexOf(ww);
      if (-1 !== Uw) return "in" === Pw ? fE[Math.min(Uw + 1, fE.length - 1)] : fE[Math.max(Uw - 1, 0)];
      if ("in" === Pw) {
        for (const Pw of fE)
          if (Pw >= ww) return Pw;
        return ww
      }
      for (let Fw = fE.length - 1; Fw >= 0; Fw--)
        if (fE[Fw] <= ww) return fE[Fw];
      return fE[0]
    }

    function xE(ww, Pw) {
      const Uw = Pw.getBoundingClientRect();
      if (Uw.width <= 0) return 0;
      const Fw = (ww - Uw.left) / Uw.width * 100;
      return Math.max(0, Math.min(100, Fw))
    }

    function GE(ww, Pw) {
      return Pw <= 0 ? 0 : ww / Pw * 100
    }

    function vE(ww, Pw, Uw) {
      const Fw = [];
      let Dw = Math.ceil(ww / Uw) * Uw;
      for (; Dw <= Pw;) Fw.push(Dw), Dw += Uw;
      return Fw
    }
    var CE = Uw(42322);
    const yE = [{
        label: "Linear",
        easing: CE.j
      }, {
        label: "Ease",
        easing: [.25, .1, .25, 1]
      }, {
        label: "Ease In",
        easing: CE.g
      }, {
        label: "Ease Out",
        easing: CE.i
      }, {
        label: "Ease In Out",
        easing: CE.d
      }],
      RE = 200,
      OE = 150;

    function cE(ww) {
      const Pw = ww => Number(ww.toFixed(3)).toString();
      return `cubic-bezier(${Pw(ww[0])}, ${Pw(ww[1])}, ${Pw(ww[2])}, ${Pw(ww[3])})`
    }

    function TE(ww, Pw) {
      return {
        cx: 25 + ww * OE,
        cy: 25 + (1 - Pw) * OE
      }
    }

    function JE(ww, Pw, Uw) {
      const Fw = ww - Uw.left,
        Dw = Pw - Uw.top;
      return {
        x: Jw.c.clamp((Fw - 25) / OE, 0, 1),
        y: Jw.c.clamp(1 - (Dw - 25) / OE, -1, 2)
      }
    }

    function VE(ww, Pw, Uw, Fw, Dw) {
      return {
        x: (0, CE.o)(ww, Uw, Dw),
        y: (0, CE.o)(Pw, Fw, Dw)
      }
    }
    const rE = (0, Dw.memo)((function(ww) {
        let {
          value: Pw,
          onChange: Uw
        } = ww;
        const Fw = (0, Dw.useRef)(null),
          uw = (0, Dw.useRef)(null),
          [jw, pw] = (0, Dw.useState)(null),
          ow = (0, Dw.useCallback)((() => {
            const ww = Fw.current;
            if (!ww) return;
            const Uw = ww.getContext("2d");
            if (!Uw) return;
            const Dw = window.devicePixelRatio || 1;
            ww.width = RE * Dw, ww.height = RE * Dw, Uw.setTransform(Dw, 0, 0, Dw, 0, 0), Uw.clearRect(0, 0, RE, RE), Uw.fillStyle = "rgba(38, 52, 93, 0.85)", Uw.fillRect(0, 0, RE, RE), Uw.beginPath();
            const uw = TE(0, 0),
              pw = TE(1, 1);
            Uw.moveTo(uw.cx, uw.cy), Uw.lineTo(pw.cx, pw.cy), Uw.strokeStyle = "rgba(164, 164, 164, 0.35)", Uw.setLineDash([3, 3]), Uw.stroke(), Uw.setLineDash([]);
            const [ow, Lw, Kw, tw] = Pw, ew = TE(ow, Lw), Qw = TE(Kw, tw);
            Uw.strokeStyle = "rgba(252, 211, 115, 0.55)", Uw.lineWidth = 1.5, Uw.beginPath(), Uw.moveTo(uw.cx, uw.cy), Uw.lineTo(ew.cx, ew.cy), Uw.moveTo(pw.cx, pw.cy), Uw.lineTo(Qw.cx, Qw.cy), Uw.stroke(), Uw.strokeStyle = "#fcd373", Uw.lineWidth = 2, Uw.beginPath();
            for (let Pw = 0; Pw <= 50; Pw++) {
              const ww = VE(ow, Lw, Kw, tw, Pw / 50),
                Fw = TE(ww.x, ww.y);
              0 === Pw ? Uw.moveTo(Fw.cx, Fw.cy) : Uw.lineTo(Fw.cx, Fw.cy)
            }
            Uw.stroke();
            const hw = (ww, Pw, Fw) => {
              Uw.beginPath(), Uw.arc(ww, Pw, Fw ? 6 : 5, 0, 2 * Math.PI), Uw.fillStyle = Fw ? "#ffb914" : "#fcd373", Uw.fill(), Uw.strokeStyle = "#1a1f2e", Uw.lineWidth = 1.5, Uw.stroke()
            };
            hw(ew.cx, ew.cy, "p1" === jw), hw(Qw.cx, Qw.cy, "p2" === jw)
          }), [jw, Pw]);
        (0, Dw.useEffect)((() => {
          ow()
        }), [ow]);
        const Lw = (0, Dw.useCallback)(((ww, Dw) => {
            const jw = Fw.current,
              pw = uw.current;
            if (!jw || !pw) return;
            const ow = jw.getBoundingClientRect(),
              {
                x: Lw,
                y: Kw
              } = JE(ww, Dw, ow);
            Uw("p1" === pw ? [Lw, Kw, Pw[2], Pw[3]] : [Pw[0], Pw[1], Lw, Kw])
          }), [Uw, Pw]),
          tw = (0, Dw.useCallback)((ww => {
            const Uw = Fw.current;
            if (!Uw) return;
            const Dw = Uw.getBoundingClientRect();
            let {
              x: jw,
              y: ow
            } = JE(ww.clientX, ww.clientY, Dw);
            jw = Jw.c.clamp(jw, 0, 1), ow = Jw.c.clamp(ow, 0, 1);
            const [Kw, tw, ew, Qw] = Pw.map((ww => Jw.c.clamp(ww, 0, 1))), hw = Math.hypot(jw - Kw, ow - tw), Ew = Math.hypot(jw - ew, ow - Qw), Zw = hw <= Ew ? "p1" : "p2";
            ("p1" === Zw ? hw : Ew) > .12 || (uw.current = Zw, pw(Zw), Uw.setPointerCapture(ww.pointerId), Lw(ww.clientX, ww.clientY))
          }), [Lw, Pw]),
          ew = (0, Dw.useCallback)((ww => {
            uw.current && Lw(ww.clientX, ww.clientY)
          }), [Lw]),
          Qw = (0, Dw.useCallback)((ww => {
            uw.current = null, pw(null), ww.currentTarget.hasPointerCapture(ww.pointerId) && ww.currentTarget.releasePointerCapture(ww.pointerId)
          }), []);
        return (0, Kw.jsxs)("div", {
          className: "CubicBezierEasingEditor",
          children: [(0, Kw.jsx)("canvas", {
            ref: Fw,
            className: "CubicBezierEasingEditorCanvas",
            style: {
              width: RE,
              height: RE
            },
            onPointerDown: tw,
            onPointerMove: ew,
            onPointerUp: Qw,
            onPointerCancel: Qw
          }), (0, Kw.jsx)("span", {
            className: "CubicBezierEasingEditorReadout",
            children: cE(Pw)
          })]
        })
      })),
      IE = 12;

    function XE(ww) {
      return {
        left: ww.left + ww.width / 2,
        top: ww.top - 8
      }
    }

    function NE(ww, Pw) {
      const [Uw, Fw] = (0, Dw.useState)(null);
      return (0, Dw.useLayoutEffect)((() => {
        const Uw = ww.current;
        if (!Uw) return;
        const {
          width: Dw,
          height: uw
        } = Uw.getBoundingClientRect();
        Fw(function(ww, Pw, Uw) {
          const Fw = window.innerWidth,
            Dw = window.innerHeight,
            uw = Pw / 2;
          let jw = ww.left + ww.width / 2;
          jw = Math.max(IE + uw, Math.min(jw, Fw - IE - uw));
          const pw = ww.top - 8 - IE,
            ow = Dw - ww.bottom - 8 - IE,
            Lw = pw < Uw && ow >= pw;
          let Kw;
          Lw ? (Kw = ww.bottom + 8, Kw + Uw > Dw - IE && (Kw = Dw - IE - Uw), Kw = Math.max(IE, Kw)) : (Kw = ww.top - 8, Kw - Uw < IE && (Kw = IE + Uw));
          return {
            left: jw,
            top: Kw,
            placeBelow: Lw
          }
        }(Pw, Dw, uw))
      }), [Pw, ww]), Uw
    }

    function bE(ww, Pw, Uw) {
      (0, Dw.useEffect)((() => (0, sL.d)("pointerdown", (Fw => {
        var Dw, uw;
        const jw = Fw.target;
        jw instanceof Node && (null !== (Dw = ww.current) && void 0 !== Dw && Dw.contains(jw) || null !== Uw && void 0 !== Uw && null !== (uw = Uw.current) && void 0 !== uw && uw.contains(jw) || (0, KU.l)(jw) || Pw())
      }))), [Uw, Pw, ww])
    }

    function wZ(ww) {
      let {
        label: Pw,
        value: Uw,
        onChange: Fw
      } = ww;
      return (0, Kw.jsxs)("div", {
        className: "ReplayKeyframePopoverVec3",
        children: [(0, Kw.jsx)("span", {
          className: "ReplayKeyframePopoverVec3Label",
          children: Pw
        }), (0, Kw.jsx)("div", {
          className: "ReplayKeyframePopoverVec3Inputs",
          children: ["X", "Y", "Z"].map(((ww, Pw) => (0, Kw.jsxs)("label", {
            className: "ReplayKeyframePopoverAxis",
            children: [(0, Kw.jsx)("span", {
              children: ww
            }), (0, Kw.jsx)("input", {
              type: "number",
              step: "any",
              value: Uw[Pw],
              onChange: ww => {
                const Dw = Number.parseFloat(ww.target.value);
                if (Number.isNaN(Dw)) return;
                const uw = [Uw[0], Uw[1], Uw[2]];
                uw[Pw] = Dw, Fw(uw)
              }
            })]
          }, ww)))
        })]
      })
    }
    const PZ = (0, Dw.memo)((function(ww) {
        var Pw, Uw, Fw;
        let {
          keyframe: uw,
          anchor: pw,
          hasOutgoingSegment: ow,
          onClose: Lw,
          onApply: tw,
          onDelete: ew,
          onUseCurrentCamera: Qw
        } = ww;
        const hw = (0, Dw.useRef)(null),
          Ew = NE(hw, pw.rect),
          [Zw, gw] = (0, Dw.useState)((() => [uw.position[0], uw.position[1], uw.position[2]])),
          [Ww, nw] = (0, Dw.useState)((() => [uw.direction[0], uw.direction[1], uw.direction[2]])),
          [sw, aw] = (0, Dw.useState)((() => uw.easing));
        (0, Dw.useEffect)((() => {
          gw([uw.position[0], uw.position[1], uw.position[2]]), nw([uw.direction[0], uw.direction[1], uw.direction[2]]), aw(uw.easing)
        }), [uw]), bE(hw, Lw);
        const Aw = (0, Dw.useCallback)((() => {
            tw({
              yt: uw.yt,
              position: Zw,
              direction: Ww,
              easing: sw
            }), Lw()
          }), [Ww, sw, uw.yt, tw, Lw, Zw]),
          lw = (0, Dw.useCallback)((() => {
            ew(uw.yt), Lw()
          }), [uw.yt, ew, Lw]),
          dw = (0, Dw.useCallback)((() => {
            const ww = Qw();
            ww && (gw([ww.position[0], ww.position[1], ww.position[2]]), nw([ww.direction[0], ww.direction[1], ww.direction[2]]))
          }), [Qw]),
          Hw = XE(pw.rect);
        return (0, Kw.jsxs)(AD.d, {
          level: 3,
          ref: hw,
          className: jw()("ReplayViewerPopover ReplayKeyframePopover", {
            Below: null !== (Pw = null === Ew || void 0 === Ew ? void 0 : Ew.placeBelow) && void 0 !== Pw && Pw,
            Positioned: null !== Ew
          }),
          style: {
            left: `${null!==(Uw=null===Ew||void 0===Ew?void 0:Ew.left)&&void 0!==Uw?Uw:Hw.left}px`,
            top: `${null!==(Fw=null===Ew||void 0===Ew?void 0:Ew.top)&&void 0!==Fw?Fw:Hw.top}px`
          },
          onPointerDown: ww => {
            ww.stopPropagation()
          },
          children: [(0, Kw.jsxs)("div", {
            className: "ReplayKeyframePopoverHeader",
            children: [(0, Kw.jsx)("span", {
              className: "ReplayKeyframePopoverTitle",
              children: "Camera keyframe"
            }), (0, Kw.jsxs)("span", {
              className: "ReplayKeyframePopoverTick",
              children: ["Tick ", pw.yt]
            })]
          }), (0, Kw.jsx)(wZ, {
            label: "Position",
            value: Zw,
            onChange: gw
          }), (0, Kw.jsx)(wZ, {
            label: "Direction",
            value: Ww,
            onChange: nw
          }), ow && (0, Kw.jsxs)("div", {
            className: "ReplayKeyframePopoverEasing",
            children: [(0, Kw.jsx)("span", {
              className: "ReplayKeyframePopoverEasingLabel",
              children: "Easing to next"
            }), (0, Kw.jsx)("div", {
              className: "ReplayKeyframePopoverEasingPresets",
              children: yE.map((ww => {
                const Pw = (Uw = sw, Fw = ww.easing, Uw[0] === Fw[0] && Uw[1] === Fw[1] && Uw[2] === Fw[2] && Uw[3] === Fw[3]);
                var Uw, Fw;
                return (0, Kw.jsx)(dD.W, {
                  className: jw()("ReplayKeyframePopoverPreset", {
                    Active: Pw
                  }),
                  onClick: () => {
                    aw(ww.easing)
                  },
                  children: ww.label
                }, ww.label)
              }))
            }), (0, Kw.jsx)(rE, {
              value: sw,
              onChange: aw
            })]
          }), (0, Kw.jsxs)("div", {
            className: "ReplayKeyframePopoverActions",
            children: [(0, Kw.jsx)(dD.g, {
              className: "ReplayViewerCompactButton",
              onClick: dw,
              children: "Use current view"
            }), (0, Kw.jsx)(dD.n, {
              className: "ReplayViewerCompactButton",
              onClick: Aw,
              children: "Apply"
            }), (0, Kw.jsx)(dD.P, {
              className: "ReplayViewerCompactButton",
              onClick: lw,
              children: "Delete"
            })]
          })]
        })
      })),
      UZ = (0, Dw.memo)((function(ww) {
        var Pw, Uw, Fw;
        let {
          anchor: uw,
          hasPlaybackMark: pw,
          onClose: ow,
          onMark: Lw,
          onZoom: tw,
          onCrop: ew,
          onDeleteKeyframes: Qw,
          onClearMark: hw
        } = ww;
        const Ew = (0, Dw.useRef)(null),
          Zw = NE(Ew, uw.rect),
          gw = XE(uw.rect),
          Ww = {
            startTick: uw.startTick,
            endTick: uw.endTick
          },
          nw = uw.endTick > uw.startTick;
        return bE(Ew, ow), (0, Kw.jsx)(AD.d, {
          level: 3,
          ref: Ew,
          className: jw()("ReplayViewerPopover ReplayTimelineSelectionPopover", {
            Below: null !== (Pw = null === Zw || void 0 === Zw ? void 0 : Zw.placeBelow) && void 0 !== Pw && Pw,
            Positioned: null !== Zw
          }),
          style: {
            left: `${null!==(Uw=null===Zw||void 0===Zw?void 0:Zw.left)&&void 0!==Uw?Uw:gw.left}px`,
            top: `${null!==(Fw=null===Zw||void 0===Zw?void 0:Zw.top)&&void 0!==Fw?Fw:gw.top}px`
          },
          onPointerDown: ww => {
            ww.stopPropagation()
          },
          children: (0, Kw.jsxs)("div", {
            className: "ReplayTimelineSelectionPopoverActions",
            children: [(0, Kw.jsx)(dD.n, {
              className: "ReplayViewerActionButton",
              onClick: () => {
                Lw(Ww)
              },
              disabled: !nw,
              children: (0, Kw.jsx)("span", {
                children: " Play range "
              })
            }), (0, Kw.jsx)(dD.g, {
              className: "ReplayViewerActionButton",
              onClick: () => {
                tw(Ww)
              },
              children: (0, Kw.jsx)("span", {
                children: " Zoom "
              })
            }), (0, Kw.jsx)(dD.W, {
              className: "ReplayViewerActionButton Quiet",
              onClick: () => {
                ew(Ww)
              },
              disabled: !nw,
              children: (0, Kw.jsx)("span", {
                children: " Crop "
              })
            }), (0, Kw.jsx)(dD.W, {
              className: "ReplayViewerActionButton Quiet",
              onClick: () => {
                Qw(Ww)
              },
              children: (0, Kw.jsx)("span", {
                children: " Delete all keyframes "
              })
            }), pw && (0, Kw.jsx)(dD.W, {
              className: "ReplayViewerActionButton Quiet",
              onClick: () => {
                hw()
              },
              children: (0, Kw.jsx)("span", {
                children: " Clear range "
              })
            })]
          })
        })
      }));
    var FZ = Uw(5074);

    function DZ(ww) {
      ww.stopPropagation()
    }

    function uZ(ww) {
      let {
        cluster: Pw,
        he: Uw,
        onSeek: Fw
      } = ww;
      const [Dw] = Pw.markers, uw = Pw.markers.length, jw = Pw.markers.every((ww => ww.tone === Dw.tone));
      return (0, Kw.jsx)(kw.f, {
        placement: "top",
        delayShow: 150,
        tooltipInner: (0, Kw.jsx)("div", {
          className: "ReplayTooltip ReplayMomentTooltip",
          children: Pw.markers.map(((ww, Pw) => (0, Kw.jsxs)("div", {
            children: [(0, Kw.jsx)("span", {
              className: "ReplayMomentTooltipTime",
              children: SE(ww.yt, Uw)
            }), " ", ww.label]
          }, Pw)))
        }),
        children: (0, Kw.jsx)("button", {
          type: "button",
          className: "ReplayTimelineMoment",
          "data-tone": jw ? Dw.tone : "neutral",
          style: {
            left: `${Pw.left}%`
          },
          onPointerDown: DZ,
          onClick: () => {
            Fw(Dw.yt)
          },
          "aria-label": 1 === uw ? Dw.label : `${uw} moments, the first: ${Dw.label}`,
          children: 1 === uw ? (0, Kw.jsx)(xw.b, {
            name: Dw.icon
          }) : uw
        })
      })
    }
    const jZ = (0, Dw.memo)((function(ww) {
        let {
          moments: Pw,
          viewStart: Uw,
          viewEnd: Fw,
          he: uw,
          onSeekMoment: jw
        } = ww;
        const pw = (0, Dw.useRef)(null),
          [ow, Lw] = (0, Dw.useState)({
            track: 0,
            marker: 0
          });
        (0, Dw.useEffect)((() => {
          const ww = pw.current,
            Pw = () => {
              Lw({
                track: ww.clientWidth,
                marker: parseFloat(getComputedStyle(ww).getPropertyValue("--replay-moment-spacing")) || 0
              })
            },
            Uw = new ResizeObserver(Pw);
          Uw.observe(ww), window.addEventListener("resize", Pw);
          const Fw = window.matchMedia("(pointer: coarse)");
          return Fw.addEventListener("change", Pw), () => {
            Uw.disconnect(), window.removeEventListener("resize", Pw), Fw.removeEventListener("change", Pw)
          }
        }), []);
        const tw = (0, Dw.useMemo)((() => ow.track > 0 ? function(ww, Pw, Uw, Fw, Dw) {
          const uw = [];
          for (const jw of ww) {
            const ww = zE(jw.yt, Pw, Uw),
              pw = uw[uw.length - 1];
            void 0 !== pw && (ww - pw.left) / 100 * Fw < Dw ? pw.markers.push(jw) : uw.push({
              left: ww,
              markers: [jw]
            })
          }
          return uw.flatMap((ww => {
            const Fw = ww.markers.filter((ww => ww.yt >= Pw)),
              Dw = 0 === Fw.length ? -1 : zE(Fw[0].yt, Pw, Uw);
            return Dw >= 0 && Dw <= 100 ? [{
              left: Dw,
              markers: Fw
            }] : []
          }))
        }(Pw.markers, Uw, Fw, ow.track, ow.marker) : []), [Pw.markers, Fw, Uw, ow]);
        return (0, Kw.jsx)("div", {
          ref: pw,
          className: "ReplayTimelineMoments",
          children: tw.map((ww => (0, Kw.jsx)(uZ, {
            cluster: ww,
            he: uw,
            onSeek: jw
          }, ww.markers[0].yt)))
        })
      })),
      pZ = (0, Dw.memo)((function(ww) {
        let {
          moments: Pw
        } = ww;
        return null === Pw.followed ? null : (0, Kw.jsx)(FZ.c, {
          className: "ReplayMomentScope",
          options: [{
            value: "me",
            label: (0, Kw.jsx)("span", {
              className: "ReplayMomentScopeName",
              children: Pw.followed
            })
          }, {
            value: "all",
            label: "All"
          }],
          value: Pw.scope,
          onChange: Pw.onScopeChange,
          ariaLabel: "Moments shown",
          keepsFocus: !0
        })
      })),
      oZ = (0, Dw.memo)((function(ww) {
        var Pw, Uw;
        let {
          maxTick: Fw,
          displayTick: uw,
          he: pw,
          cameraKeyframes: ow,
          playbackMark: Lw,
          moments: tw,
          onSeek: ew,
          onPause: Qw,
          onScrubTickChange: hw,
          onMoveCameraKeyframe: Ew,
          onUpdateCameraKeyframe: Zw,
          onDeleteCameraKeyframe: gw,
          onUseCurrentCamera: Ww,
          onMarkRange: nw,
          onCropRange: sw,
          onDeleteKeyframesInRange: aw,
          onClearMark: Aw,
          zoomLevel: lw,
          onZoomLevelChange: dw
        } = ww;
        const Hw = (0, Dw.useRef)(null),
          qw = (0, Dw.useRef)(null),
          Mw = (0, Dw.useRef)(!1),
          mw = (0, Dw.useRef)(!1),
          fw = (0, Dw.useRef)(lw),
          Bw = (0, Dw.useRef)(null),
          zw = (0, Dw.useRef)(null),
          Yw = (0, Dw.useRef)(null),
          Sw = (0, Dw.useRef)(null),
          [iw, kw] = (0, Dw.useState)(null),
          [xw, Gw] = (0, Dw.useState)(uw),
          [vw, Cw] = (0, Dw.useState)(null),
          [yw, Rw] = (0, Dw.useState)(null),
          [Ow, Tw] = (0, Dw.useState)(null),
          [Jw, Vw] = (0, Dw.useState)(null),
          rw = (0, Dw.useMemo)((() => ow.map((ww => ww.yt))), [ow]),
          Iw = null !== iw && void 0 !== iw ? iw : uw,
          {
            viewStart: Xw,
            viewEnd: Nw
          } = (0, Dw.useMemo)((() => function(ww) {
            const Pw = ww.maxTick + 1,
              Uw = Math.max(1, Math.ceil(Pw / ww.zoomLevel)),
              Fw = Math.floor(Uw / 2);
            let Dw = ww.centerTick - Fw;
            return Dw = Math.max(0, Math.min(Dw, ww.maxTick - Uw + 1)), {
              viewStart: Dw,
              viewEnd: Math.min(ww.maxTick, Dw + Uw - 1)
            }
          }({
            maxTick: Fw,
            zoomLevel: lw,
            centerTick: xw
          })), [Fw, lw, xw]);
        (0, Dw.useEffect)((() => {
          if (null !== iw || null !== zw.current || null !== Yw.current || null !== Sw.current) return;
          if (Mw.current) return void(Mw.current = !1);
          if (mw.current) return void(mw.current = !1);
          const ww = fw.current !== lw;
          fw.current = lw, ww && Gw(uw)
        }), [lw, uw, iw]);
        const bw = (0, Dw.useCallback)((ww => {
            let Pw = BE(ww, Fw);
            return Lw && (Pw = Math.max(Lw.inTick, Math.min(Pw, Lw.outTick))), Pw
          }), [Fw, Lw]),
          wP = (0, Dw.useCallback)((ww => {
            var Pw;
            const Uw = function(ww, Pw, Uw, Fw) {
              const Dw = null !== Uw && (ww < Uw.inTick || ww > Uw.outTick),
                uw = null !== Uw && null !== Fw && Uw.inTick === Fw.inTick && Uw.outTick === Fw.outTick;
              return {
                yt: Math.max(0, ww - 3 * Pw),
                clearMark: Dw && uw,
                pastMark: Dw && !uw
              }
            }(ww, pw, Lw, null !== (Pw = null === tw || void 0 === tw ? void 0 : tw.gameMark) && void 0 !== Pw ? Pw : null);
            Uw.clearMark && Aw(), Uw.pastMark ? (Qw(), ew(Uw.yt, {
              ignorePlaybackMark: !0
            })) : ew(Uw.yt)
          }), [null === tw || void 0 === tw ? void 0 : tw.gameMark, Aw, Qw, ew, Lw, pw]),
          PP = (0, Dw.useCallback)(((ww, Pw) => {
            const Uw = bw(ww);
            ew(Uw), Pw && Gw(Uw)
          }), [bw, ew]),
          UP = (0, Dw.useCallback)(((ww, Pw) => {
            const Uw = bw(ww);
            kw(Uw), hw(Uw), PP(Uw, Pw)
          }), [bw, PP, hw]),
          FP = (0, Dw.useCallback)((() => {
            kw((ww => (null !== ww && Gw(ww), null))), hw(null)
          }), [hw]),
          DP = (0, Dw.useCallback)((() => {
            Tw(null), Vw(null)
          }), []),
          uP = (0, Dw.useCallback)((ww => {
            const Pw = Hw.current;
            if (!Pw) return 0;
            return BE(YE(xE(ww, Pw), Xw, Nw), Fw)
          }), [Fw, Nw, Xw]),
          jP = (0, Dw.useCallback)((ww => {
            const Pw = qw.current;
            if (!Pw) return 0;
            return BE(YE(xE(ww, Pw), 0, Fw), Fw)
          }), [Fw]),
          pP = (0, Dw.useMemo)((() => {
            if (!vw) return [...rw];
            const ww = rw.filter((ww => ww !== vw.fromTick));
            return ww.push(vw.previewTick), ww.sort(((ww, Pw) => ww - Pw)), ww
          }), [rw, vw]),
          oP = (0, Dw.useMemo)((() => {
            var ww;
            return yw && null !== (ww = ow.find((ww => ww.yt === yw.yt))) && void 0 !== ww ? ww : null
          }), [ow, yw]),
          LP = (0, Dw.useMemo)((() => !!oP && ow.some((ww => ww.yt > oP.yt))), [ow, oP]);
        (0, Dw.useEffect)((() => {
          yw && !oP && Rw(null)
        }), [yw, oP]), (0, Dw.useEffect)((() => {
          if (!Jw) return () => {};
          const ww = ww => {
            "Escape" === ww.key && DP()
          };
          return window.addEventListener("keydown", ww), () => {
            window.removeEventListener("keydown", ww)
          }
        }), [DP, Jw]);
        const KP = (0, Dw.useCallback)(((ww, Pw) => {
            DP(), Qw(), ew(ww, {
              ignorePlaybackMark: !0
            }), Rw({
              yt: ww,
              rect: Pw.getBoundingClientRect()
            })
          }), [DP, Qw, ew]),
          tP = (0, Dw.useCallback)(((ww, Pw) => Uw => {
            0 === Uw.button && (Uw.stopPropagation(), Rw(null), DP(), Qw(), Bw.current = {
              fromTick: ww,
              startX: Uw.clientX,
              startY: Uw.clientY,
              didDrag: !1,
              track: Pw
            }, Cw({
              fromTick: ww,
              previewTick: ww,
              track: Pw
            }), Uw.currentTarget.setPointerCapture(Uw.pointerId))
          }), [DP, Qw]),
          eP = (0, Dw.useCallback)((ww => {
            if (!vw) return;
            ww.stopPropagation();
            const Pw = Bw.current;
            if (Pw && !Pw.didDrag) {
              const Uw = ww.clientX - Pw.startX,
                Fw = ww.clientY - Pw.startY;
              Math.hypot(Uw, Fw) > 5 && (Pw.didDrag = !0)
            }
            const Uw = "detail" === vw.track ? uP(ww.clientX) : jP(ww.clientX);
            Uw !== vw.previewTick && Cw({
              ...vw,
              previewTick: Uw
            })
          }), [vw, uP, jP]),
          QP = (0, Dw.useCallback)((ww => {
            if (!vw) return;
            ww.stopPropagation();
            const Pw = Bw.current,
              Uw = "detail" === vw.track ? uP(ww.clientX) : jP(ww.clientX);
            Pw && !Pw.didDrag ? KP(Pw.fromTick, ww.currentTarget) : Uw !== vw.fromTick && Ew(vw.fromTick, Uw), Cw(null), Bw.current = null, ww.currentTarget.releasePointerCapture(ww.pointerId)
          }), [vw, Ew, KP, uP, jP]),
          hP = (0, Dw.useCallback)((ww => {
            if (0 !== ww.button) return;
            Rw(null), Qw();
            const Pw = uP(ww.clientX);
            zw.current = {
              pointerId: ww.pointerId,
              startX: ww.clientX,
              startY: ww.clientY,
              startTick: Pw,
              currentTick: Pw,
              didSelect: !1
            }, Tw(null), Vw(null), ww.currentTarget.setPointerCapture(ww.pointerId)
          }), [Qw, uP]),
          EP = (0, Dw.useCallback)((ww => {
            const Pw = zw.current;
            if (!Pw || Pw.pointerId !== ww.pointerId) return;
            const Uw = uP(ww.clientX);
            if (Pw.currentTick = Uw, !Pw.didSelect) {
              const Uw = ww.clientX - Pw.startX,
                Fw = ww.clientY - Pw.startY;
              if (Math.hypot(Uw, Fw) <= 5) return;
              Pw.didSelect = !0
            }
            const Fw = Math.min(Pw.startTick, Uw),
              Dw = Math.max(Pw.startTick, Uw);
            Tw({
              startTick: Fw,
              endTick: Dw
            })
          }), [uP]),
          ZP = (0, Dw.useCallback)((ww => {
            const Pw = zw.current;
            if (!Pw || Pw.pointerId !== ww.pointerId) return;
            if (zw.current = null, ww.currentTarget.releasePointerCapture(ww.pointerId), !Pw.didSelect) return DP(), void PP(Pw.startTick, !0);
            const Uw = uP(ww.clientX),
              Fw = Math.min(Pw.startTick, Uw),
              Dw = Math.max(Pw.startTick, Uw),
              uw = {
                startTick: Fw,
                endTick: Dw
              };
            Tw(uw);
            const jw = Hw.current;
            if (!jw) return;
            const pw = jw.getBoundingClientRect(),
              ow = zE(Fw, Xw, Nw) / 100,
              Lw = zE(Dw, Xw, Nw) / 100,
              Kw = pw.left + ow * pw.width,
              tw = pw.left + Lw * pw.width;
            Vw({
              ...uw,
              rect: new DOMRect(Kw, pw.top, Math.max(tw - Kw, 1), pw.height)
            })
          }), [DP, PP, uP, Nw, Xw]),
          gP = (0, Dw.useCallback)((ww => Pw => {
            if (0 !== Pw.button) return;
            Pw.stopPropagation(), Rw(null), DP(), Qw(), Yw.current = {
              pointerId: Pw.pointerId,
              track: ww
            }, Pw.currentTarget.setPointerCapture(Pw.pointerId);
            const Uw = "detail" === ww ? uP(Pw.clientX) : jP(Pw.clientX);
            UP(Uw, !1)
          }), [DP, Qw, UP, uP, jP]),
          WP = (0, Dw.useCallback)((ww => {
            const Pw = Yw.current;
            if (!Pw || Pw.pointerId !== ww.pointerId) return;
            ww.stopPropagation();
            const Uw = "detail" === Pw.track ? uP(ww.clientX) : jP(ww.clientX);
            UP(Uw, !1)
          }), [UP, uP, jP]),
          nP = (0, Dw.useCallback)((ww => {
            const Pw = Yw.current;
            Pw && Pw.pointerId === ww.pointerId && (ww.stopPropagation(), Yw.current = null, ww.currentTarget.releasePointerCapture(ww.pointerId), FP())
          }), [FP]),
          sP = (0, Dw.useCallback)((ww => {
            0 === ww.button && (DP(), Qw(), Sw.current = {
              pointerId: ww.pointerId
            }, ww.currentTarget.setPointerCapture(ww.pointerId), UP(jP(ww.clientX), !0))
          }), [DP, Qw, UP, jP]),
          aP = (0, Dw.useCallback)((ww => {
            const Pw = Sw.current;
            Pw && Pw.pointerId === ww.pointerId && UP(jP(ww.clientX), !0)
          }), [UP, jP]),
          AP = (0, Dw.useCallback)((ww => {
            const Pw = Sw.current;
            Pw && Pw.pointerId === ww.pointerId && (Sw.current = null, ww.currentTarget.releasePointerCapture(ww.pointerId), FP())
          }), [FP]),
          lP = (0, Dw.useCallback)((ww => {
            const Pw = Math.max(1, ww.endTick - ww.startTick + 1),
              Uw = Fw + 1,
              Dw = Uw / Pw,
              uw = Math.max(1, Math.ceil(Uw / Dw)),
              jw = ww.startTick + Math.floor((uw - 1) / 2);
            mw.current = !0, fw.current = Dw, Gw(BE(jw, Fw)), dw(Dw), DP()
          }), [DP, Fw, dw]),
          dP = (0, Dw.useCallback)((ww => {
            nw(ww), DP()
          }), [DP, nw]),
          HP = (0, Dw.useCallback)((ww => {
            sw(ww), DP()
          }), [DP, sw]),
          qP = (0, Dw.useCallback)((ww => {
            aw(ww), DP()
          }), [DP, aw]),
          MP = (0, Dw.useCallback)((() => {
            Aw(), DP()
          }), [DP, Aw]);
        (0, Dw.useEffect)((() => {
          const ww = Hw.current;
          if (!ww) return () => {};
          const Pw = Pw => {
            Pw.preventDefault();
            const Uw = BE(YE(xE(Pw.clientX, ww), Xw, Nw), Fw),
              Dw = Pw.deltaY < 0 ? "in" : "out",
              uw = kE(lw, Dw);
            uw !== lw && (Mw.current = !0, Gw(Uw), dw(uw))
          };
          return ww.addEventListener("wheel", Pw, {
            passive: !1
          }), () => {
            ww.removeEventListener("wheel", Pw)
          }
        }), [Fw, dw, Nw, Xw, lw]);
        const mP = zE(Iw, Xw, Nw),
          fP = GE(Iw, Fw),
          BP = GE(Xw, Fw),
          zP = Fw > 0 ? GE(Nw, Fw) : 100,
          YP = null !== Lw,
          SP = null !== (Pw = null === Lw || void 0 === Lw ? void 0 : Lw.inTick) && void 0 !== Pw ? Pw : 0,
          iP = null !== (Uw = null === Lw || void 0 === Lw ? void 0 : Lw.outTick) && void 0 !== Uw ? Uw : Fw,
          kP = GE(SP, Fw),
          xP = Math.max(GE(iP, Fw) - kP, 0),
          GP = zE(Math.max(SP, Xw), Xw, Nw),
          vP = zE(Math.min(iP, Nw), Xw, Nw),
          CP = Math.max(vP - GP, 0),
          yP = YP && iP >= Xw && SP <= Nw,
          RP = zE(SP, Xw, Nw),
          OP = zE(iP, Xw, Nw),
          cP = YP && SP >= Xw && SP <= Nw,
          TP = YP && iP >= Xw && iP <= Nw,
          JP = GE(SP, Fw),
          VP = GE(iP, Fw),
          rP = null !== Ow && void 0 !== Ow ? Ow : Jw ? {
            startTick: Jw.startTick,
            endTick: Jw.endTick
          } : null,
          IP = rP ? zE(Math.max(rP.startTick, Xw), Xw, Nw) : 0,
          XP = rP ? zE(Math.min(rP.endTick, Nw), Xw, Nw) : 0,
          NP = Math.max(XP - IP, 0),
          bP = null !== rP && rP.endTick >= Xw && rP.startTick <= Nw,
          wU = (0, Dw.useMemo)((() => vE(0, Fw, pw)), [Fw, pw]),
          PU = (0, Dw.useMemo)((() => vE(Xw, Nw, pw)), [Xw, Nw, pw]),
          UU = (0, Dw.useMemo)((() => pP.filter((ww => ww >= Xw && ww <= Nw))), [pP, Nw, Xw]),
          FU = (0, Dw.useCallback)(((ww, Pw, Uw) => {
            const Dw = "detail" === Pw ? zE(ww, Xw, Nw) : GE(ww, Fw),
              uw = null !== vw && Uw === vw.fromTick,
              pw = null !== yw && yw.yt === Uw;
            return (0, Kw.jsx)("button", {
              type: "button",
              className: jw()("ReplayTimelineCameraKeyframeMarker", "detail" === Pw ? "Detail" : "Overview", {
                Dragging: uw,
                Selected: pw
              }),
              style: {
                left: `${Dw}%`
              },
              onPointerDown: tP(Uw, Pw),
              onPointerMove: eP,
              onPointerUp: QP,
              onPointerCancel: QP,
              "aria-label": `Camera keyframe at tick ${Uw}`
            }, `cam-${Pw}-${Uw}`)
          }), [tP, yw, QP, vw, Fw, eP, Nw, Xw]),
          DU = (0, Dw.useCallback)((ww => vw && ww === vw.previewTick ? vw.fromTick : ww), [vw]);
        return Fw <= 0 ? null : (0, Kw.jsxs)("div", {
          className: "ReplayTimeline",
          children: [yw && oP && (0, wp.createPortal)((0, Kw.jsx)(PZ, {
            keyframe: oP,
            anchor: yw,
            hasOutgoingSegment: LP,
            onClose: () => {
              Rw(null)
            },
            onApply: Zw,
            onDelete: gw,
            onUseCurrentCamera: Ww
          }), document.body), Jw && (0, wp.createPortal)((0, Kw.jsx)(UZ, {
            anchor: Jw,
            hasPlaybackMark: YP,
            onClose: DP,
            onMark: dP,
            onZoom: lP,
            onCrop: HP,
            onDeleteKeyframes: qP,
            onClearMark: MP
          }), document.body), (0, Kw.jsxs)("div", {
            className: jw()("ReplayTimelineOverviewSection", {
              Hidden: lw <= 1
            }),
            children: [(0, Kw.jsx)("div", {
              className: "ReplayTimelineSectionLabel",
              children: "Overview"
            }), (0, Kw.jsxs)("div", {
              ref: qw,
              className: "ReplayTimelineOverviewTrack",
              onPointerDown: sP,
              onPointerMove: aP,
              onPointerUp: AP,
              onPointerCancel: AP,
              role: "slider",
              "aria-label": "Recording overview",
              "aria-valuemin": 0,
              "aria-valuemax": Fw,
              "aria-valuenow": Iw,
              tabIndex: 0,
              children: [wU.map((ww => {
                const Pw = GE(ww, Fw);
                return (0, Kw.jsx)("div", {
                  className: "ReplayTimelineSecondMarker Overview",
                  style: {
                    left: `${Pw}%`
                  }
                }, ww)
              })), YP && (0, Kw.jsxs)(Kw.Fragment, {
                children: [(0, Kw.jsx)("div", {
                  className: "ReplayTimelineMarkRegion Overview",
                  style: {
                    left: `${kP}%`,
                    width: `${xP}%`
                  }
                }), (0, Kw.jsx)("div", {
                  className: "ReplayTimelineMarkMarker In Overview",
                  style: {
                    left: `${JP}%`
                  },
                  "aria-hidden": !0
                }), (0, Kw.jsx)("div", {
                  className: "ReplayTimelineMarkMarker Out Overview",
                  style: {
                    left: `${VP}%`
                  },
                  "aria-hidden": !0
                })]
              }), pP.map((ww => FU(ww, "overview", DU(ww)))), (0, Kw.jsx)("div", {
                className: "ReplayTimelineViewport",
                style: {
                  left: `${BP}%`,
                  width: `${Math.max(zP-BP,.5)}%`
                }
              }), (0, Kw.jsx)("button", {
                type: "button",
                className: jw()("ReplayTimelinePlayhead Overview", {
                  Scrubbing: null !== iw
                }),
                style: {
                  left: `${fP}%`
                },
                onPointerDown: gP("overview"),
                onPointerMove: WP,
                onPointerUp: nP,
                onPointerCancel: nP,
                "aria-label": "Scrub playhead"
              })]
            })]
          }), (0, Kw.jsxs)("div", {
            className: "ReplayTimelineDetailSection",
            children: [(0, Kw.jsxs)("div", {
              className: "ReplayTimelineDetailHeader",
              children: [(0, Kw.jsx)("span", {
                className: "ReplayTimelineSectionLabel",
                children: "Timeline"
              }), tw && (0, Kw.jsx)(pZ, {
                moments: tw
              }), (0, Kw.jsxs)("span", {
                className: "ReplayTimelineDetailRange",
                children: [SE(Xw, pw), " \u2013 ", SE(Nw, pw), lw > 1 && (0, Kw.jsx)("span", {
                  className: "ReplayTimelineZoomBadge",
                  children: iE(lw)
                })]
              })]
            }), (0, Kw.jsxs)("div", {
              ref: Hw,
              className: "ReplayTimelineDetailTrack",
              onPointerDown: hP,
              onPointerMove: EP,
              onPointerUp: ZP,
              onPointerCancel: ZP,
              role: "slider",
              "aria-label": "Recording timeline",
              "aria-valuemin": Xw,
              "aria-valuemax": Nw,
              "aria-valuenow": Iw,
              tabIndex: 0,
              children: [PU.map((ww => {
                const Pw = zE(ww, Xw, Nw);
                return (0, Kw.jsx)("div", {
                  className: "ReplayTimelineSecondMarker Detail",
                  style: {
                    left: `${Pw}%`
                  }
                }, ww)
              })), yP && (0, Kw.jsx)("div", {
                className: "ReplayTimelineMarkRegion Detail",
                style: {
                  left: `${GP}%`,
                  width: `${CP}%`
                }
              }), cP && (0, Kw.jsx)("div", {
                className: "ReplayTimelineMarkMarker In Detail",
                style: {
                  left: `${RP}%`
                },
                "aria-label": `Play range start at tick ${SP}`
              }), TP && (0, Kw.jsx)("div", {
                className: "ReplayTimelineMarkMarker Out Detail",
                style: {
                  left: `${OP}%`
                },
                "aria-label": `Play range end at tick ${iP}`
              }), bP && rP && (0, Kw.jsx)("div", {
                className: "ReplayTimelineSelectionRegion Detail",
                style: {
                  left: `${IP}%`,
                  width: `${NP}%`
                }
              }), tw && (0, Kw.jsx)(jZ, {
                moments: tw,
                viewStart: Xw,
                viewEnd: Nw,
                he: pw,
                onSeekMoment: wP
              }), UU.map((ww => FU(ww, "detail", DU(ww)))), (0, Kw.jsx)("button", {
                type: "button",
                className: jw()("ReplayTimelinePlayhead Detail", {
                  Scrubbing: null !== iw
                }),
                style: {
                  left: `${mP}%`
                },
                onPointerDown: gP("detail"),
                onPointerMove: WP,
                onPointerUp: nP,
                onPointerCancel: nP,
                "aria-label": "Scrub playhead"
              })]
            }), (0, Kw.jsxs)("div", {
              className: "ReplayTimelineWheelHint",
              children: [(0, Kw.jsx)("span", {
                className: "Select",
                children: "Drag timeline to select"
              }), " \xb7 Scroll to zoom \xb7 Drag playhead to scrub"]
            })]
          })]
        })
      }));
    var LZ = Uw(39042);
    const KZ = (0, Dw.memo)((function(ww) {
      let {
        enabled: Pw
      } = ww;
      const Uw = (0, Dw.useRef)(!1),
        Fw = (0, Dw.useRef)(null),
        [uw, pw] = (0, Dw.useState)(!1),
        ow = (0, Dw.useCallback)((ww => {
          Pw && 0 === ww.button && (Uw.current = !0, pw(!0), Fw.current = {
            x: ww.clientX,
            y: ww.clientY
          }, ww.currentTarget.setPointerCapture(ww.pointerId))
        }), [Pw]),
        Lw = (0, Dw.useCallback)((ww => {
          if (!Pw || !Uw.current || !Fw.current) return;
          const Dw = ww.clientX - Fw.current.x,
            uw = ww.clientY - Fw.current.y;
          Fw.current = {
            x: ww.clientX,
            y: ww.clientY
          }, hw.gameBridge.send("dragReplayCamera", {
            dx: Dw,
            dy: uw
          })
        }), [Pw]),
        tw = (0, Dw.useCallback)((ww => {
          Uw.current && (Uw.current = !1, pw(!1), Fw.current = null, ww.currentTarget.releasePointerCapture(ww.pointerId))
        }), []);
      return Pw ? (0, Kw.jsx)("div", {
        className: jw()("ReplayViewerCameraDragSurface", {
          Dragging: uw
        }),
        onPointerDown: ow,
        onPointerMove: Lw,
        onPointerUp: tw,
        onPointerCancel: tw,
        "aria-hidden": !0
      }) : null
    }));
    var tZ = Uw(7216),
      eZ = Uw(7214),
      QZ = Uw(6783);
    const hZ = (0, Dw.memo)((function(ww) {
        var Pw, Uw, Fw;
        let {
          anchorRect: uw,
          anchorRef: pw,
          onClose: Lw
        } = ww;
        const tw = (0, Dw.useRef)(null),
          ew = NE(tw, uw),
          [Qw, hw] = (0, Dw.useState)(eZ.c),
          Ew = (0, Dw.useMemo)((() => Object.values(Qw).every((ww => ww))), [Qw]);
        (0, ow.i)("replayViewer|uiVisibilityChanged", (() => {
          hw((0, eZ.c)())
        })), bE(tw, Lw, pw);
        const Zw = (0, Dw.useCallback)(((ww, Pw) => {
            (0, eZ.g)(ww, Pw), hw((0, eZ.c)())
          }), []),
          gw = (0, Dw.useCallback)((ww => {
            for (const {
                group: Pw
              }
              of tZ.g)(0, eZ.g)(Pw, ww);
            hw((0, eZ.c)())
          }), []),
          Ww = XE(uw);
        return (0, wp.createPortal)((0, Kw.jsxs)(AD.d, {
          level: 3,
          ref: tw,
          className: jw()("ReplayViewerPopover ReplayUiVisibilityPopover", {
            Below: null !== (Pw = null === ew || void 0 === ew ? void 0 : ew.placeBelow) && void 0 !== Pw && Pw,
            Positioned: null !== ew
          }),
          style: {
            left: `${null!==(Uw=null===ew||void 0===ew?void 0:ew.left)&&void 0!==Uw?Uw:Ww.left}px`,
            top: `${null!==(Fw=null===ew||void 0===ew?void 0:ew.top)&&void 0!==Fw?Fw:Ww.top}px`
          },
          onPointerDown: ww => {
            ww.stopPropagation()
          },
          children: [(0, Kw.jsx)("div", {
            className: "ReplayUiVisibilityPopoverHeader",
            children: (0, Kw.jsx)("span", {
              className: "ReplayUiVisibilityPopoverTitle",
              children: "UI visibility"
            })
          }), (0, Kw.jsxs)("div", {
            className: "ReplayUiVisibilityPopoverChecks",
            children: [(0, Kw.jsxs)("div", {
              className: "ReplayUiVisibilityPopoverCheck",
              children: [(0, Kw.jsx)(QZ.b, {
                checked: Ew,
                onChange: ww => {
                  gw(ww.target.checked)
                }
              }), (0, Kw.jsx)("span", {
                children: "SELECT ALL"
              })]
            }), tZ.g.map((ww => {
              let {
                group: Pw,
                label: Uw
              } = ww;
              return (0, Kw.jsxs)("label", {
                className: "ReplayUiVisibilityPopoverCheck",
                children: [(0, Kw.jsx)(QZ.b, {
                  checked: Qw[Pw],
                  onChange: ww => {
                    Zw(Pw, ww.target.checked)
                  }
                }), (0, Kw.jsx)("span", {
                  children: Uw
                })]
              }, Pw)
            }))]
          })]
        }), document.body)
      })),
      EZ = (0, Dw.memo)((function(ww) {
        let {
          disabled: Pw
        } = ww;
        const Uw = (0, Dw.useRef)(null),
          [Fw, uw] = (0, Dw.useState)(!1),
          [jw, pw] = (0, Dw.useState)(null),
          ow = (0, Dw.useCallback)((() => {
            Uw.current && (pw(Uw.current.getBoundingClientRect()), uw((ww => !ww)))
          }), []),
          Lw = (0, Dw.useCallback)((() => {
            uw(!1)
          }), []);
        return (0, Kw.jsxs)(Kw.Fragment, {
          children: [(0, Kw.jsx)("div", {
            ref: Uw,
            children: (0, Kw.jsx)(dD.g, {
              className: "ReplayViewerActionButton",
              onClick: ow,
              disabled: Pw,
              children: (0, Kw.jsx)("span", {
                children: "Hide UI elements"
              })
            })
          }), Fw && jw && (0, Kw.jsx)(hZ, {
            anchorRect: jw,
            anchorRef: Uw,
            onClose: Lw
          })]
        })
      })),
      ZZ = ["freeCamUp", "freeCamDown"];

    function gZ(ww, Pw) {
      hw.gameBridge.send("holdReplayFreecamVertical", {
        action: ww,
        held: Pw
      })
    }
    const WZ = (0, Dw.memo)((function() {
      (0, Dw.useEffect)((() => () => {
        ! function() {
          hw.gameBridge.send("moveReplayFreecam", null);
          for (const ww of ZZ) gZ(ww, !1)
        }()
      }), []);
      const ww = (0, Dw.useCallback)((ww => {
          hw.gameBridge.send("moveReplayFreecam", ww)
        }), []),
        Pw = (0, Dw.useCallback)((ww => ({
          onTouchStart: Pw => {
            Pw.preventDefault(), Pw.stopPropagation(), gZ(ww, !0)
          },
          onTouchEnd: Pw => {
            Pw.preventDefault(), Pw.stopPropagation(), gZ(ww, !1)
          },
          onTouchCancel: Pw => {
            Pw.preventDefault(), Pw.stopPropagation(), gZ(ww, !1)
          }
        })), []);
      return (0, Kw.jsxs)("div", {
        className: "ReplayFreecamTouchControls",
        children: [(0, Kw.jsx)("div", {
          className: "ReplayFreecamJoystickWrap",
          children: (0, Kw.jsx)(EF, {
            onMove: ww,
            mode: "pinned"
          })
        }), (0, Kw.jsxs)("div", {
          className: "ReplayFreecamVerticalButtons",
          children: [(0, Kw.jsx)("button", {
            type: "button",
            className: "ReplayFreecamVerticalButton",
            "aria-label": "Freecam up",
            ...Pw("freeCamUp"),
            children: (0, Kw.jsx)(xw.b, {
              name: "angle-up",
              className: "ReplayFreecamVerticalIcon"
            })
          }), (0, Kw.jsx)("button", {
            type: "button",
            className: "ReplayFreecamVerticalButton",
            "aria-label": "Freecam down",
            ...Pw("freeCamDown"),
            children: (0, Kw.jsx)(xw.b, {
              name: "angle-down",
              className: "ReplayFreecamVerticalIcon"
            })
          })]
        })]
      })
    }));
    var nZ = Uw(6022),
      sZ = Uw(39070),
      aZ = Uw(39034),
      AZ = Uw(39055),
      lZ = Uw(39064);
    const dZ = [],
      HZ = (0, Dw.memo)((function() {
        const ww = (0, BP.h)(),
          {
            gameState: Pw
          } = (0, sw.p)(["gameState"]),
          Uw = "inGame" === Pw;
        return (0, Iw.c)("replayViewerRequested", (ww => {
          (0, BP.g)("toggle" === ww ? !(0, BP.e)() : "open" === ww)
        })), (0, Dw.useEffect)((() => {
          if (!Uw) return;
          const ww = (0, mE.k)();
          (0, ME.d)().then((Pw => null !== Pw ? ((0, BP.g)(!0), (0, LZ.h)(Pw.bytes, Pw.source)) : null === ww ? void 0 : (0, aZ.e)(ww))).catch((ww => {
            (0, BP.g)(!0), (0, sZ.g)(ww)
          }))
        }), [Uw]), ww ? (0, Kw.jsx)(qZ, {}) : null
      })),
      qZ = (0, Dw.memo)((function() {
        var ww, Pw, Uw, Fw, uw, pw, ow, Lw, tw, ew, Qw, Ew, Zw;
        const gw = Dw.useRef(null),
          [Ww, nw] = (0, Dw.useState)(1),
          [aw, Aw] = (0, Dw.useState)(null),
          [lw, dw] = (0, Dw.useState)(!1),
          {
            isTouchScreen: Hw
          } = (0, sw.p)(["isTouchScreen"]),
          qw = (0, Iw.i)("replay"),
          Mw = (0, Iw.i)("replayEdits"),
          mw = null !== qw,
          fw = null !== (ww = null === qw || void 0 === qw ? void 0 : qw.yt) && void 0 !== ww ? ww : 0,
          Bw = null !== (Pw = null === qw || void 0 === qw ? void 0 : qw.totalTicks) && void 0 !== Pw ? Pw : 0,
          zw = Math.max(0, Bw - 1),
          Yw = null !== (Uw = null === qw || void 0 === qw ? void 0 : qw.playing) && void 0 !== Uw && Uw,
          Sw = null !== (Fw = null === qw || void 0 === qw ? void 0 : qw.speed) && void 0 !== Fw ? Fw : 1,
          iw = null !== (uw = null === qw || void 0 === qw ? void 0 : qw.he) && void 0 !== uw ? uw : 20,
          Gw = null !== aw && void 0 !== aw ? aw : fw,
          vw = null !== (pw = null === qw || void 0 === qw ? void 0 : qw.freecam) && void 0 !== pw && pw,
          Cw = null !== (ow = null === qw || void 0 === qw ? void 0 : qw.cameraMode) && void 0 !== ow ? ow : "recording",
          yw = null !== (Lw = null === Mw || void 0 === Mw ? void 0 : Mw.cameraKeyframes) && void 0 !== Lw ? Lw : dZ,
          Rw = null !== (tw = null === Mw || void 0 === Mw ? void 0 : Mw.playbackMark) && void 0 !== tw ? tw : null,
          Ow = (0, LZ.k)(null !== (ew = null === qw || void 0 === qw ? void 0 : qw.id) && void 0 !== ew ? ew : null),
          Tw = null !== (Qw = null === Mw || void 0 === Mw ? void 0 : Mw.fileName) && void 0 !== Qw ? Qw : null,
          Jw = null !== (Ew = null === Mw || void 0 === Mw ? void 0 : Mw.unsavedChanges) && void 0 !== Ew && Ew,
          Vw = null !== (Zw = null === Mw || void 0 === Mw ? void 0 : Mw.suggestSaveAs) && void 0 !== Zw && Zw,
          rw = (0, Iw.i)("replayVideoExporting"),
          Xw = !rw && mw && ("freecam" === Cw || ("recording" === Cw || "keyframe" === Cw) && !Yw),
          Nw = Hw && mw && "freecam" === Cw && !rw && !lw;
        (0, jU.d)(!0, !0, "ReplayViewerOverlay"), (0, Dw.useEffect)((() => {
          hw.gameBridge.send("syncReplayCameraMode", null)
        }), [vw]);
        const bw = (0, Dw.useCallback)(((ww, Pw) => {
            hw.gameBridge.send("seekReplay", {
              yt: ww,
              ignorePlaybackMark: null === Pw || void 0 === Pw ? void 0 : Pw.ignorePlaybackMark
            })
          }), []),
          wP = (0, Dw.useCallback)((() => {
            hw.gameBridge.send("setReplayPlaying", !1)
          }), []),
          PP = (0, Dw.useCallback)(((ww, Pw) => {
            hw.gameBridge.send("moveReplayCameraKeyframe", {
              from: ww,
              to: Pw
            })
          }), []),
          UP = (0, Dw.useCallback)((ww => {
            hw.gameBridge.send("setReplayCameraKeyframe", ww)
          }), []),
          FP = (0, Dw.useCallback)((ww => {
            hw.gameBridge.send("deleteReplayCameraKeyframes", {
              start: ww,
              end: ww
            })
          }), []),
          DP = (0, Dw.useCallback)((ww => {
            hw.gameBridge.send("deleteReplayCameraKeyframes", {
              start: ww.startTick,
              end: ww.endTick
            })
          }), []),
          uP = (0, Dw.useCallback)((() => hw.gameBridge.lookup("replayCamera", null)), []),
          jP = (0, Dw.useCallback)((ww => {
            Aw(ww)
          }), []),
          pP = (0, Dw.useCallback)((ww => {
            hw.gameBridge.send("setReplayPlaybackMark", {
              inTick: ww.startTick,
              outTick: ww.endTick
            })
          }), []),
          oP = (0, Dw.useCallback)((() => {
            hw.gameBridge.send("setReplayPlaybackMark", null)
          }), []),
          LP = (0, Dw.useCallback)((ww => {
            const Pw = hw.gameBridge.latest("replay");
            if (null === Pw || ww.endTick <= ww.startTick) return;
            const Uw = ww.startTick,
              Fw = ww.endTick;
            YF.NotificationProvider.showPromptPopup({
              title: "Crop recording to the selected range? This cannot be undone.",
              confirmText: "Crop",
              destructive: !0,
              cancelText: "Cancel"
            }).getResult().then((ww => {
              var Dw;
              if (!0 !== ww) return;
              if ((null === (Dw = hw.gameBridge.latest("replay")) || void 0 === Dw ? void 0 : Dw.id) !== Pw.id) return;
              hw.gameBridge.send("cropReplay", {
                start: Uw,
                end: Fw
              }) && ((0, LZ.e)(Pw.id, Uw, Fw), Aw(null), nw(1))
            }))
          }), []),
          KP = (0, Dw.useCallback)(((ww, Pw) => {
            nw(1), Aw(null), (0, LZ.h)(ww, Pw).catch(sZ.g)
          }), []),
          tP = (0, Dw.useCallback)(((ww, Pw) => {
            (0, AZ.c)().then((Uw => {
              Uw && KP(ww, Pw)
            }))
          }), [KP]),
          eP = (0, Dw.useCallback)((ww => {
            var Pw;
            const Uw = null === (Pw = ww.target.files) || void 0 === Pw ? void 0 : Pw[0];
            if (ww.target.value = "", !Uw) return;
            const Fw = new FileReader;
            Fw.onload = () => {
              tP(new Uint8Array(Fw.result), {
                fileName: Uw.name
              })
            }, Fw.onerror = () => {
              (0, sZ.g)(Fw.error)
            }, Fw.readAsArrayBuffer(Uw)
          }), [tP]),
          QP = (0, Dw.useCallback)((() => {
            const ww = () => {
              null !== gw.current && (0, nZ.f)(gw.current)
            };
            sE() ? async function() {
              try {
                const [ww] = await window.showOpenFilePicker({
                  multiple: !1,
                  types: [nE]
                }), Pw = await ww.getFile();
                return {
                  handle: ww,
                  bytes: new Uint8Array(await Pw.arrayBuffer())
                }
              } catch (ww) {
                if (aE(ww)) return null;
                throw ww
              }
            }().then((ww => {
              ww && tP(ww.bytes, {
                fileHandle: ww.handle
              })
            })).catch((Pw => {
              console.error(Pw), YF.NotificationProvider.showPromptPopup({
                title: sZ.d,
                confirmText: "Choose file",
                cancelText: "Cancel"
              }).getResult().then((Pw => {
                !0 === Pw && ww()
              }))
            })): ww()
          }), [tP]),
          hP = (0, Dw.useCallback)((async function() {
            let ww = arguments.length > 0 && void 0 !== arguments[0] && arguments[0];
            let Pw;
            try {
              Pw = await qE(ww, {
                files: (0, Re.b)(),
                pickerSupported: sE,
                chooseFile: AE,
                write: lE,
                downloadSupported: ce.g,
                download: ce.j,
                onFallback: console.error
              })
            } catch (Uw) {
              return void(0, sZ.i)("Failed to save recording", Uw)
            }
            "written" !== Pw && "downloaded" !== Pw || (() => {
              const ww = YF.NotificationProvider.showAlertPopup({
                title: "Recording saved",
                disableBackground: !0
              });
              setTimeout((() => {
                ww.tearDownNotification()
              }), 1e3)
            })()
          }), []),
          EP = (0, Dw.useCallback)((ww => {
            hw.gameBridge.send("replayAction", ww)
          }), []),
          ZP = (0, Dw.useCallback)((ww => {
            nw((Pw => kE(Pw, ww)))
          }), []),
          gP = (0, Dw.useCallback)((ww => {
            if (!hw.gameBridge.latest("replayVideoExporting")) switch (ww) {
              case "replayLoad":
                QP();
                break;
              case "replaySave":
                hP(!1);
                break;
              case "replaySaveAs":
                hP(!0);
                break;
              case "replayTimelineZoomIn":
                ZP("in");
                break;
              case "replayTimelineZoomOut":
                ZP("out")
            }
          }), [QP, hP, ZP]);
        (0, Iw.c)("replayUiActionRequested", gP);
        const WP = (0, Dw.useCallback)((ww => {
            hw.gameBridge.send("setReplayCameraMode", ww)
          }), []),
          nP = mw ? dD.g : dD.n,
          sP = Jw && !Vw ? dD.n : dD.g,
          aP = Jw && Vw ? dD.n : dD.g;
        return (0, Kw.jsxs)("div", {
          className: "ReplayViewerOverlay",
          children: [(0, Kw.jsx)(KZ, {
            enabled: Xw
          }), Nw && (0, Kw.jsx)(WZ, {}), (0, Kw.jsx)("input", {
            ref: gw,
            type: "file",
            accept: ce.b,
            className: "ReplayViewerFileInput",
            onChange: eP
          }), (0, Kw.jsxs)("div", {
            className: jw()("ReplayViewerBar", {
              Collapsed: lw
            }),
            children: [(0, Kw.jsx)("button", {
              type: "button",
              className: "ReplayViewerCollapseTab",
              onClick: () => {
                lw ? dw(!1) : mw ? dw(!0) : (0, BP.d)()
              },
              "aria-expanded": !lw,
              "aria-label": lw ? "Expand replay viewer" : "Collapse replay viewer",
              children: (0, Kw.jsx)(xw.b, {
                name: lw ? "angle-up" : "angle-down"
              })
            }), !lw && (0, Kw.jsxs)("div", {
              className: "ReplayViewerBarBody",
              children: [mw && Bw > 0 && (0, Kw.jsx)(oZ, {
                maxTick: zw,
                displayTick: Gw,
                he: iw,
                cameraKeyframes: yw,
                playbackMark: Rw,
                moments: Ow,
                onSeek: bw,
                onPause: wP,
                onScrubTickChange: jP,
                onMoveCameraKeyframe: PP,
                onUpdateCameraKeyframe: UP,
                onDeleteCameraKeyframe: FP,
                onUseCurrentCamera: uP,
                onMarkRange: pP,
                onCropRange: LP,
                onDeleteKeyframesInRange: DP,
                onClearMark: oP,
                zoomLevel: Ww,
                onZoomLevelChange: nw
              }, zw), (0, Kw.jsxs)("div", {
                className: "ReplayViewerControls",
                children: [(0, Kw.jsxs)("div", {
                  className: "ReplayViewerControlsLeftSide",
                  children: [(0, Kw.jsxs)("div", {
                    className: "ReplayViewerControlsGroup FileGroup",
                    children: [mw && (0, Kw.jsxs)("div", {
                      className: "ReplayViewerFileName",
                      children: [null !== Tw && void 0 !== Tw ? Tw : "Unsaved recording", Jw ? " *" : ""]
                    }), (0, Kw.jsxs)(nP, {
                      className: "ReplayViewerActionButton",
                      onClick: () => {
                        gP("replayLoad")
                      },
                      children: [(0, Kw.jsx)(Ze.e, {
                        noaAction: "replayLoad",
                        padHidesKey: !0
                      }), (0, Kw.jsx)("span", {
                        children: " Load "
                      })]
                    }), (0, Kw.jsxs)(dD.g, {
                      className: "ReplayViewerActionButton",
                      onClick: BP.d,
                      children: [(0, Kw.jsx)(Ze.e, {
                        noaAction: "replayViewerOpen",
                        padHidesKey: !0
                      }), (0, Kw.jsx)("span", {
                        children: " Hide "
                      })]
                    }), (0, Kw.jsxs)(sP, {
                      className: "ReplayViewerActionButton",
                      onClick: () => {
                        gP("replaySave")
                      },
                      disabled: !mw,
                      children: [(0, Kw.jsx)(Ze.e, {
                        noaAction: "replaySave",
                        padHidesKey: !0
                      }), (0, Kw.jsx)("span", {
                        children: " Save "
                      })]
                    }), (0, Kw.jsxs)(dD.g, {
                      className: "ReplayViewerActionButton",
                      onClick: () => {
                        hw.gameBridge.send("leaveGame", {
                          reloadPath: (0, lZ.e)()
                        })
                      },
                      disabled: !mw,
                      children: [(0, Kw.jsx)(Ze.e, {
                        noaAction: "replayExit",
                        padHidesKey: !0
                      }), (0, Kw.jsx)("span", {
                        children: " Exit "
                      })]
                    }), (0, Kw.jsxs)(aP, {
                      className: "ReplayViewerActionButton",
                      onClick: () => {
                        gP("replaySaveAs")
                      },
                      disabled: !mw,
                      children: [(0, Kw.jsx)(Ze.e, {
                        noaAction: "replaySaveAs",
                        padHidesKey: !0
                      }), (0, Kw.jsx)("span", {
                        children: " Save As "
                      })]
                    }), (0, Kw.jsxs)(dD.g, {
                      className: "ReplayViewerActionButton",
                      onClick: () => {
                        hw.gameBridge.send("exportReplayVideo", null)
                      },
                      disabled: !mw || 0 === Bw || rw,
                      children: [(0, Kw.jsx)(Ze.e, {
                        noaAction: "replayExportVideo",
                        padHidesKey: !0
                      }), (0, Kw.jsx)("span", {
                        children: " Export "
                      })]
                    })]
                  }), (0, Kw.jsxs)("div", {
                    className: "ReplayViewerControlBox",
                    children: [(0, Kw.jsxs)("span", {
                      className: "ReplayViewerControlBoxLabel",
                      children: [(0, Kw.jsx)("span", {
                        children: " Camera Mode "
                      }), (0, Kw.jsx)(Ze.e, {
                        noaAction: "replayChangeCameraMode",
                        padHidesKey: !0
                      })]
                    }), (0, Kw.jsxs)("div", {
                      className: "ReplayViewerControlBoxBody CameraModes",
                      children: [(0, Kw.jsx)(kw.f, {
                        tooltipInner: (0, Kw.jsx)("div", {
                          className: "ReplayTooltip",
                          children: "Replicate how the camera was set when recorded."
                        }),
                        children: (0, Kw.jsxs)(dD.W, {
                          className: "ReplayViewerModeButton",
                          active: "recording" === Cw,
                          onClick: () => {
                            WP("recording")
                          },
                          disabled: !mw,
                          children: ["Recorded ", (0, Kw.jsx)(xw.b, {
                            name: "circle-info"
                          })]
                        })
                      }), (0, Kw.jsx)(kw.f, {
                        tooltipInner: (0, Kw.jsx)("div", {
                          className: "ReplayTooltip",
                          children: "Move the camera freely around."
                        }),
                        children: (0, Kw.jsxs)(dD.W, {
                          className: "ReplayViewerModeButton",
                          active: "freecam" === Cw,
                          onClick: () => {
                            WP("freecam")
                          },
                          disabled: !mw,
                          children: ["Free ", (0, Kw.jsx)(xw.b, {
                            name: "circle-info"
                          })]
                        })
                      }), (0, Kw.jsx)(kw.f, {
                        tooltipInner: (0, Kw.jsx)("div", {
                          className: "ReplayTooltip",
                          children: "Display the replay in real time using keyframes."
                        }),
                        children: (0, Kw.jsxs)(dD.W, {
                          className: "ReplayViewerModeButton",
                          active: "keyframe" === Cw,
                          onClick: () => {
                            WP("keyframe")
                          },
                          disabled: !mw,
                          children: ["Preview ", (0, Kw.jsx)(xw.b, {
                            name: "circle-info"
                          })]
                        })
                      })]
                    })]
                  })]
                }), (0, Kw.jsxs)("div", {
                  className: "ReplayViewerControlsGroup TimeGroup",
                  children: [(0, Kw.jsxs)("div", {
                    className: "ReplayViewerTimecodeContainer",
                    children: [(0, Kw.jsxs)("span", {
                      className: "ReplayViewerTimecode",
                      children: [(0, Kw.jsx)("span", {
                        className: "ReplayViewerTimecodeNow",
                        children: SE(Gw, iw)
                      }), (0, Kw.jsx)("span", {
                        className: "ReplayViewerTimecodeDivider",
                        children: "/"
                      }), (0, Kw.jsx)("span", {
                        className: "ReplayViewerTimecodeTotal",
                        children: SE(zw, iw)
                      })]
                    }), (0, Kw.jsxs)("span", {
                      className: "ReplayViewerTickLabel",
                      children: ["Tick ", Gw, " / ", zw]
                    })]
                  }), (0, Kw.jsxs)("div", {
                    className: "ReplayViewerTimecodeControls",
                    children: [(0, Kw.jsxs)(dD.g, {
                      className: "ReplayViewerMediaButton SkipButton",
                      onClick: () => {
                        EP("replaySkipBack")
                      },
                      disabled: !mw,
                      children: [(0, Kw.jsxs)("span", {
                        children: [" ", (0, Kw.jsx)(xw.b, {
                          name: "clock-rotate-left"
                        }), " 1s"]
                      }), (0, Kw.jsx)(Ze.e, {
                        noaAction: "replaySkipBack",
                        padHidesKey: !0
                      })]
                    }), (0, Kw.jsxs)(dD.n, {
                      className: "ReplayViewerMediaButton PlayButton",
                      onClick: () => {
                        hw.gameBridge.send("setReplayPlaying", !Yw)
                      },
                      disabled: !mw,
                      children: [(0, Kw.jsxs)("span", {
                        children: [" ", Yw ? (0, Kw.jsx)(xw.b, {
                          name: "pause"
                        }) : (0, Kw.jsx)(xw.b, {
                          name: "play"
                        }), " "]
                      }), (0, Kw.jsx)(Ze.e, {
                        noaAction: "replayPlayPause",
                        padHidesKey: !0
                      })]
                    }), (0, Kw.jsxs)(dD.g, {
                      className: "ReplayViewerMediaButton SkipButton",
                      onClick: () => {
                        EP("replaySkipForward")
                      },
                      disabled: !mw,
                      children: [(0, Kw.jsxs)("span", {
                        children: [" ", (0, Kw.jsx)(xw.b, {
                          name: "rotate-forward"
                        }), " 1s"]
                      }), (0, Kw.jsx)(Ze.e, {
                        noaAction: "replaySkipForward",
                        padHidesKey: !0
                      })]
                    })]
                  })]
                }), (0, Kw.jsxs)("div", {
                  className: "ReplayViewerControlsRightSide",
                  children: [(0, Kw.jsxs)("div", {
                    className: "ReplayViewerControlsGroup RecordKeyframeGroup",
                    children: [(0, Kw.jsxs)(dD.n, {
                      className: "ReplayViewerActionButton",
                      onClick: () => {
                        EP("replayRecordKeyframe")
                      },
                      disabled: !mw,
                      children: [(0, Kw.jsx)(Ze.e, {
                        noaAction: "replayRecordKeyframe",
                        padHidesKey: !0
                      }), (0, Kw.jsx)("span", {
                        children: " Record keyframe "
                      })]
                    }), (0, Kw.jsx)(EZ, {
                      disabled: !mw
                    }), Rw && (0, Kw.jsx)(dD.W, {
                      className: "ReplayViewerActionButton",
                      onClick: oP,
                      disabled: !mw,
                      children: (0, Kw.jsx)("span", {
                        children: " Clear range "
                      })
                    })]
                  }), (0, Kw.jsxs)("div", {
                    className: "ReplayViewerControlBox",
                    children: [(0, Kw.jsx)("span", {
                      className: "ReplayViewerControlBoxLabel",
                      children: "Speed"
                    }), (0, Kw.jsxs)("div", {
                      className: "ReplayViewerControlBoxBody",
                      children: [(0, Kw.jsx)(dD.g, {
                        className: "ReplayViewerMediaButton Compact",
                        onClick: () => {
                          EP("replaySpeedDown")
                        },
                        disabled: !mw || (0, Oe.c)(Sw),
                        children: (0, Kw.jsx)("span", {
                          children: " \u2212 "
                        })
                      }), (0, Kw.jsxs)("span", {
                        className: "ReplayViewerControlBoxValue",
                        children: [Sw, "\xd7"]
                      }), (0, Kw.jsx)(dD.g, {
                        className: "ReplayViewerMediaButton Compact",
                        onClick: () => {
                          EP("replaySpeedUp")
                        },
                        disabled: !mw || (0, Oe.b)(Sw),
                        children: (0, Kw.jsx)("span", {
                          children: " + "
                        })
                      })]
                    })]
                  }), (0, Kw.jsxs)("div", {
                    className: "ReplayViewerControlBox",
                    children: [(0, Kw.jsx)("span", {
                      className: "ReplayViewerControlBoxLabel",
                      children: "Timeline Zoom"
                    }), (0, Kw.jsxs)("div", {
                      className: "ReplayViewerControlBoxBody",
                      children: [(0, Kw.jsxs)(dD.g, {
                        className: "ReplayViewerMediaButton Compact",
                        onClick: () => {
                          gP("replayTimelineZoomOut")
                        },
                        disabled: !mw || Ww <= fE[0],
                        children: [(0, Kw.jsx)("span", {
                          children: " \u2212 "
                        }), (0, Kw.jsx)(Ze.e, {
                          noaAction: "replayTimelineZoomOut",
                          padHidesKey: !0
                        })]
                      }), (0, Kw.jsx)("span", {
                        className: "ReplayViewerControlBoxValue",
                        children: iE(Ww)
                      }), (0, Kw.jsxs)(dD.g, {
                        className: "ReplayViewerMediaButton Compact",
                        onClick: () => {
                          gP("replayTimelineZoomIn")
                        },
                        disabled: !mw || Ww >= fE[fE.length - 1],
                        children: [(0, Kw.jsx)("span", {
                          children: " + "
                        }), (0, Kw.jsx)(Ze.e, {
                          noaAction: "replayTimelineZoomIn",
                          padHidesKey: !0
                        })]
                      })]
                    })]
                  })]
                })]
              }), (0, Kw.jsx)("div", {
                className: "ReplayViewerEmptyState",
                children: !mw && "Load a recording to begin playback"
              })]
            })]
          })]
        })
      }));
    var MZ = Uw(1784);

    function mZ() {
      const [, ww] = (0, Dw.useState)(0);
      return (0, ow.i)("replayViewer|uiVisibilityChanged", (() => {
          ww((ww => ww + 1))
        })), (0, ow.i)("replayViewer|replayLoaded", (() => {
          ww((ww => ww + 1))
        })),
        function() {
          if (!(0, MZ.g)()) return {};
          const ww = {
              [tZ.c]: "true"
            },
            Pw = (0, eZ.c)();
          for (const {
              group: Uw,
              dataAttr: Fw
            }
            of tZ.g) Fw && !Pw[Uw] && (ww[Fw] = "true");
          return ww
        }()
    }
    var fZ = Uw(38612),
      BZ = Uw(12105);
    const zZ = new Set(Object.values(Vw.s));

    function YZ(ww) {
      hw.gameBridge.send("pressCustomButton", {
        id: ww,
        down: !0
      }), hw.gameBridge.send("pressCustomButton", {
        id: ww,
        down: !1
      })
    }
    var SZ = Uw(12093);
    const iZ = (0, Dw.memo)((function() {
      var ww, Pw, Uw;
      const Fw = (0, aw.n)("customButtons");
      (0, Dw.useEffect)((() => Fw ? (hw.gameBridge.send("bindCustomButtonKeys", Fw.filter(BZ.h).map((ww => {
        let {
          id: Pw,
          keycode: Uw
        } = ww;
        return {
          id: Pw,
          keycode: Uw
        }
      }))), () => {
        hw.gameBridge.send("bindCustomButtonKeys", [])
      }) : () => {}), [Fw]);
      const uw = (0, Tw.g)(),
        jw = null !== (ww = null === Fw || void 0 === Fw ? void 0 : Fw.filter((ww => {
          return (0, BZ.h)(ww) && !(uw && (Pw = ww.id, zZ.has(Pw)));
          var Pw
        }))) && void 0 !== ww ? ww : [],
        pw = (0, SZ.h)(),
        ow = null !== (Pw = null === (Uw = (0, eU.c)()) || void 0 === Uw ? void 0 : Uw.hideButtonHints) && void 0 !== Pw && Pw,
        Lw = "customButton" !== (null === pw || void 0 === pw ? void 0 : pw.kind) || ow ? null : pw.id,
        tw = jw.length > 0,
        ew = (0, Dw.useRef)(null);
      return (0, Dw.useLayoutEffect)((() => {
        if (!tw) return () => {};
        const ww = ew.current,
          Pw = ww.closest(".InGameUi"),
          Uw = () => {
            Pw.style.setProperty("--custom-buttons-top", `${ww.offsetTop}px`)
          };
        Uw();
        const Fw = new ResizeObserver(Uw);
        return Fw.observe(ww), Fw.observe(ww.parentElement), () => {
          Fw.disconnect(), Pw.style.removeProperty("--custom-buttons-top")
        }
      }), [tw]), (0, Kw.jsx)("div", {
        ref: ew,
        className: "" + ((0, pU.isMobile)() ? "CustomIconsMobile" : "CustomIcons"),
        children: jw.map((ww => {
          var Pw, Uw;
          return (0, Kw.jsx)(kZ, {
            button: ww,
            padGlyph: ww.id === Lw && null !== (Pw = null === (Uw = (0, rP.h)()) || void 0 === Uw ? void 0 : Uw.getBoundButton("actionButton")) && void 0 !== Pw ? Pw : null
          }, ww.id)
        }))
      })
    }));

    function kZ(ww) {
      let {
        button: Pw,
        padGlyph: Uw
      } = ww;
      const Fw = (0, Dw.useRef)(null),
        uw = () => {
          null !== Fw.current && (Fw.current = null, hw.gameBridge.send("pressCustomButton", {
            id: Pw.id,
            down: !1
          }))
        };
      (0, Dw.useEffect)((() => uw), []);
      const jw = (0, aF.d)(uw, {
          pressesOnPointerDown: !0
        }),
        pw = ww => {
          Fw.current === ww.pointerId && uw()
        };
      return (0, Kw.jsxs)("div", {
        className: "CustomIcon",
        ...jw,
        onLostPointerCapture: pw,
        children: [(0, Kw.jsx)(Rw.e, {
          icon: Pw.icon,
          keyboardHint: (0, BZ.e)(Pw.keycode),
          padGlyph: Uw,
          onPointerDown: ww => {
            try {
              ww.currentTarget.setPointerCapture(ww.pointerId)
            } catch {
              return
            }
            null === Fw.current && hw.gameBridge.send("pressCustomButton", {
              id: Pw.id,
              down: !0
            }), Fw.current = ww.pointerId
          },
          onPointerUp: pw,
          onPointerCancel: pw,
          showTouchTutorialPubSubId: !1,
          showRedDotPubSubId: !1
        }), Pw.description && (0, Kw.jsx)("div", {
          className: "CustomIconDescription SmallTextBold",
          children: Pw.description
        })]
      })
    }
    const xZ = {
        [Vw.s.previous]: "sessionBasedGame:spectatorPreviousPlayer",
        [Vw.s.next]: "sessionBasedGame:spectatorNextPlayer",
        [Vw.s.swapView]: "sessionBasedGame:spectatorSwapView",
        [Vw.s.flyFree]: "sessionBasedGame:spectatorFreecam",
        [Vw.s.watch]: "sessionBasedGame:spectatorWatchPlayers",
        [Vw.s.playAgain]: "sessionBasedGame:spectatorPlayAgain"
      },
      GZ = new Set([Vw.s.previous, Vw.s.next, Vw.s.swapView]);

    function vZ(ww, Pw) {
      return [...document.querySelectorAll(ww)].flatMap((ww => {
        const Uw = ww.getBoundingClientRect();
        return Uw.width > 0 && Pw(Uw) && "hidden" !== getComputedStyle(ww).visibility ? [Uw] : []
      }))
    }

    function CZ(ww) {
      return null === ww.watching ? "flying" : ww.close ? "close" : "chase"
    }
    const yZ = (0, Dw.memo)((function() {
        const ww = (0, aw.n)("_spectatorHud"),
          {
            t: Pw
          } = (0, lw.F)();
        return ww ? (0, Kw.jsx)("div", {
          className: "SpectatorBannerLayer",
          "data-spectator-view": CZ(ww),
          children: (0, Kw.jsx)("div", {
            className: "SpectatorRibbon",
            children: (0, Kw.jsxs)("div", {
              className: "SpectatorRibbonTitle FullyFancyText",
              children: [(0, Kw.jsx)(xw.b, {
                name: "eye"
              }), Pw("sessionBasedGame:spectatingTitle")]
            })
          })
        }) : null
      })),
      RZ = (0, Dw.memo)((function() {
        const ww = (0, aw.n)("_spectatorHud"),
          Pw = (0, aw.n)("customButtons"),
          {
            t: Uw
          } = (0, lw.F)();
        if (!ww) return null;
        const Fw = (null !== Pw && void 0 !== Pw ? Pw : []).filter((ww => void 0 !== xZ[ww.id]));
        return 0 === Fw.length ? null : (0, Kw.jsx)(OZ, {
          children: Fw.map((ww => (0, Kw.jsx)(cZ, {
            button: ww,
            label: Uw(xZ[ww.id])
          }, ww.id)))
        })
      }));

    function OZ(ww) {
      let {
        children: Pw
      } = ww;
      const Uw = (0, Dw.useRef)(null),
        {
          isTouchScreen: Fw
        } = (0, sw.p)(["isTouchScreen"]),
        uw = (0, Dw.useRef)(null);
      return (0, ow.i)(ZP.b, (() => {
        var ww;
        null === (ww = uw.current) || void 0 === ww || ww.call(uw)
      })), (0, Dw.useLayoutEffect)((() => {
        const ww = Uw.current;
        if (!Fw || !ww) return;
        const Pw = () => {
          ww.style.removeProperty("translate");
          const Pw = ww.getBoundingClientRect(),
            Uw = vZ(".JoystickBase, .TouchSprintHit", (ww => ww.left < Pw.right && ww.right > Pw.left && ww.bottom > Pw.top)).map((ww => ww.top)),
            Fw = (0, ZP.o)(Pw.left, Pw.right, -1 / 0);
          null !== Fw && Uw.push(Fw);
          let Dw = 0 === Uw.length ? 0 : Pw.bottom + 6 - Math.min(...Uw);
          for (let ww = 0; Dw > 0 && ww < 3; ww++) {
            const ww = Pw.top - Dw,
              Uw = Pw.bottom - Dw,
              Fw = vZ(".Joystick.Resting .JoystickBase, .TouchSprintHit", (Fw => Fw.left < Pw.right && Fw.right > Pw.left && Fw.top < Uw + 6 && Fw.bottom > ww)).map((ww => ww.top));
            if (0 === Fw.length) break;
            Dw = Pw.bottom + 6 - Math.min(...Fw)
          }
          Dw > 0 && ww.style.setProperty("translate", `0 ${-Math.ceil(Dw)}px`)
        };
        uw.current = Pw, Pw();
        const Dw = new ResizeObserver(Pw);
        return Dw.observe(ww), Dw.observe(ww.parentElement), window.addEventListener("resize", Pw), () => {
          uw.current = null, Dw.disconnect(), window.removeEventListener("resize", Pw), ww.style.removeProperty("translate")
        }
      }), [Fw]), (0, Kw.jsx)("div", {
        ref: Uw,
        className: "SpectatorControlsBar",
        children: Pw
      })
    }

    function cZ(ww) {
      let {
        button: Pw,
        label: Uw
      } = ww;
      const Fw = Pw.id === Vw.s.playAgain,
        Dw = GZ.has(Pw.id),
        uw = Fw ? dD.n : dD.g,
        pw = (0, BZ.e)(Pw.keycode);
      return (0, Kw.jsx)(uw, {
        className: jw()("SpectatorButton", {
          SpectatorIconButton: Dw,
          SpectatorPlayAgain: Fw
        }),
        onClick: () => {
          YZ(Pw.id)
        },
        touchPressOn: "pointerup",
        padIgnore: !0,
        ariaLabel: Dw ? Uw : void 0,
        title: Dw ? void 0 === pw ? Uw : `${Uw} (${pw})` : void 0,
        children: (0, Kw.jsxs)("div", {
          className: "SpectatorButtonInner",
          children: [(0, Kw.jsx)(xw.b, {
            name: Pw.icon
          }), !Dw && (0, Kw.jsxs)(Kw.Fragment, {
            children: [(0, Kw.jsx)("span", {
              className: "SpectatorButtonLabel",
              children: Uw
            }), (0, Kw.jsx)(Ze.e, {
              className: "SpectatorButtonKey",
              keyCode: Pw.keycode,
              padHidesKey: !0
            })]
          })]
        })
      })
    }
    var TZ = Uw(42329),
      JZ = Uw(1177);

    function VZ(ww) {
      const Pw = sw.d.get("clientEscMenuOptions");
      return "mouse" === ww ? Pw.mouseSensitivity : (0, JZ.s)(Pw)
    }
    const rZ = (0, Dw.memo)((function() {
      const ww = (0, aw.n)("_spectatorHud");
      return ww && null !== ww.watching ? (0, Kw.jsx)(IZ, {}) : null
    }));

    function IZ() {
      const ww = (0, Dw.useRef)(null);
      return (0, Dw.useEffect)((() => {
        const Pw = ww.current,
          Uw = (0, EU.p)(Pw);
        let Fw = null;
        const Dw = ww => {
            if (null !== Fw && Fw.pointerId !== ww.pointerId) return;
            const Uw = 0 === ww.button || 2 === ww.button && "mouse" === ww.pointerType;
            if (Fw = Uw ? {
                pointerId: ww.pointerId,
                button: ww.button,
                x: ww.clientX,
                y: ww.clientY,
                dragging: !1,
                lastX: ww.clientX,
                lastY: ww.clientY,
                sensitivity: VZ(ww.pointerType)
              } : null, null !== Fw) try {
              Pw.setPointerCapture(ww.pointerId)
            } catch {}
          },
          uw = (ww, Pw) => {
            if (ww.dragging)(0, TZ.c)(Pw.clientX - ww.lastX, Pw.clientY - ww.lastY, ww.sensitivity);
            else {
              if (Math.hypot(Pw.clientX - ww.x, Pw.clientY - ww.y) <= 12) return;
              ww.dragging = !0
            }
            ww.lastX = Pw.clientX, ww.lastY = Pw.clientY
          },
          jw = ww => {
            var Pw;
            (null === (Pw = Fw) || void 0 === Pw ? void 0 : Pw.pointerId) === ww.pointerId && uw(Fw, ww)
          },
          pw = ww => {
            var Pw;
            if ((null === (Pw = Fw) || void 0 === Pw ? void 0 : Pw.pointerId) !== ww.pointerId) return;
            const Uw = Fw;
            Fw = null, Uw.dragging ? uw(Uw, ww) : Uw.button === ww.button && Math.hypot(ww.clientX - Uw.x, ww.clientY - Uw.y) <= 12 && YZ(2 === Uw.button ? Vw.s.previous : Vw.s.view)
          },
          ow = ww => {
            var Pw;
            (null === (Pw = Fw) || void 0 === Pw ? void 0 : Pw.pointerId) === ww.pointerId && (Fw = null)
          };
        return Pw.addEventListener("pointerdown", Dw), Pw.addEventListener("pointermove", jw), Pw.addEventListener("pointerup", pw), Pw.addEventListener("pointercancel", ow), Pw.addEventListener("lostpointercapture", ow), () => {
          Uw(), Pw.removeEventListener("pointerdown", Dw), Pw.removeEventListener("pointermove", jw), Pw.removeEventListener("pointerup", pw), Pw.removeEventListener("pointercancel", ow), Pw.removeEventListener("lostpointercapture", ow), (0, TZ.d)()
        }
      }), []), (0, Kw.jsx)("div", {
        ref: ww,
        className: "SpectatorViewCatcher"
      })
    }
    var XZ = Uw(4314);
    const NZ = function(ww) {
        const Pw = new URLSearchParams(ww).get("prepaint");
        return "zero" === Pw || "near" === Pw || "off" === Pw ? Pw : null
      }("undefined" === typeof window ? "" : window.location.search),
      bZ = (wg = NZ, Pg = Pp.c.prepaint_near_v1, "off" === wg ? null : null !== wg && void 0 !== wg ? wg : "near" === Pg ? "near" : null);
    var wg, Pg;

    function Ug(ww) {
      null !== NZ && "off" !== NZ && console.log(`[prepaint] ${ww} at ${Math.round(performance.now())} ms`)
    }
    var Fg = Uw(42338),
      Dg = Uw(12193);

    function ug(ww) {
      return function(ww) {
        if ("undefined" !== typeof document && "hidden" === document.visibilityState) return ww("hidden"), () => {};
        let Pw, Uw = !1;
        const Fw = Fw => {
            Uw || (Uw = !0, cancelAnimationFrame(Dw), clearTimeout(Pw), clearTimeout(uw), ww(Fw))
          },
          Dw = requestAnimationFrame((() => {
            Pw = setTimeout((() => {
              Fw("frame")
            }), 0)
          })),
          uw = setTimeout((() => {
            Fw("backstop")
          }), 1e3);
        return () => {
          Uw = !0, cancelAnimationFrame(Dw), clearTimeout(Pw), clearTimeout(uw)
        }
      }((Pw => {
        Ug(`starting what waited for the show (${Pw})`), (0, wp.unstable_batchedUpdates)(ww)
      }))
    }
    const jg = {
      zero: "PrePaintZero",
      near: "PrePaintNear"
    };
    const pg = (0, Uw(4508).b)() ? (0, Dw.lazy)((() => Promise.all([Uw.e(271), Uw.e(315), Uw.e(269), Uw.e(300)]).then((() => Uw(55365))))) : null,
      og = (0, Dw.memo)((function(ww) {
        let {
          shown: Pw
        } = ww;
        const Uw = function(ww) {
            const [Pw] = (0, Dw.useState)((() => new Zw.f(ww, null === bZ || ww ? null : ug)));
            return (0, Dw.useEffect)((() => () => {
              Pw.dispose()
            }), [Pw]), Pw
          }(Pw),
          [uw] = (0, Dw.useState)((() => Pw ? null : new Fg.g(void 0, void 0, (ww => {
            Fw.b.noteWorkDuringAdmissionWait(ww)
          }))));
        return (0, Dw.useEffect)((() => null === uw ? void 0 : (0, Fg.t)(uw)), [uw]), (0, Dw.useLayoutEffect)((() => {
          Pw && (null === uw || void 0 === uw || uw.show(), Uw.show())
        }), [Pw, Uw, uw]), (0, Kw.jsx)(Zw.c.Provider, {
          value: Uw,
          children: (0, Kw.jsx)(Fg.d.Provider, {
            value: uw,
            children: (0, Kw.jsx)(Lg, {})
          })
        })
      })),
      Lg = (0, Dw.memo)((function() {
        const {
          isUiHidden: ww,
          isUiHiddenByCamera: Pw,
          isUiHiddenByPostMatch: Uw,
          isChatFoldedByPostMatch: Fw,
          worldPanelHud: uw,
          isTouchScreen: pw
        } = (0, sw.p)(["isUiHidden", "isUiHiddenByCamera", "isUiHiddenByPostMatch", "isChatFoldedByPostMatch", "worldPanelHud", "isTouchScreen"]), ow = (0, ct.d)(), Lw = mZ(), tw = (0, Zw.h)(), ew = (0, Dw.useRef)(null), Qw = (0, aw.n)("showKillfeed");
        return function() {
            const ww = (0, Zw.h)();
            (0, Dw.useEffect)((() => ww.whenShown(gw)), [ww])
          }(),
          function() {
            const ww = (0, aw.n)("inventoryColourOverride");
            (0, Dw.useEffect)((() => {
              if (!ww) return;
              const {
                panel: Pw,
                slot: Uw,
                slotSelected: Fw,
                slotUnavailable: Dw
              } = XP(ww), uw = document.documentElement.style;
              return uw.setProperty("--InventoryPanelColour", Pw), uw.setProperty("--InventorySlotColour", Uw), uw.setProperty("--InventorySlotSelectedColour", Fw), uw.setProperty("--InventorySlotUnavailableColour", Dw), () => {
                uw.removeProperty("--InventoryPanelColour"), uw.removeProperty("--InventorySlotColour"), uw.removeProperty("--InventorySlotSelectedColour"), uw.removeProperty("--InventorySlotUnavailableColour")
              }
            }), [ww])
          }(), FU(), (0, Dw.useLayoutEffect)((() => tw.atShow((() => {
            var ww;
            null === (ww = ew.current) || void 0 === ww || ww.classList.remove("PreMounted")
          }))), [tw]),
          function(ww, Pw) {
            const Uw = (0, Dw.useContext)(Fg.d);
            (0, Dw.useEffect)((() => {
              const Fw = bZ;
              if (null === Fw || null === Uw || Pw.shown) return;
              let Dw = !1,
                uw = null;
              const jw = () => {
                  var Pw, Uw, Dw;
                  null === (Pw = uw) || void 0 === Pw || Pw(), uw = null, null === (Uw = ww.current) || void 0 === Uw || Uw.classList.remove(jg[Fw]), null === (Dw = ww.current) || void 0 === Dw || Dw.removeAttribute("inert")
                },
                pw = Uw.whenAllMounted((() => {
                  const Pw = ww.current;
                  null === Pw || sw.d.get("isAppSkipped") ? Ug(null === Pw ? "not drawn: no root" : "not drawn: a full-screen prompt skips the app's paint") : (Dw = !0, Pw.setAttribute("inert", ""), Pw.classList.add(jg[Fw]), Ug(`drawing ${Fw}`), uw = (0, Dg.e)((() => {
                    uw = null, jw(), Ug("drawn")
                  })))
                })),
                ow = Pw.atShow((() => {
                  null !== uw ? (jw(), Ug("cut short as the UI showed")) : Dw || Ug("not drawn before the UI showed")
                }));
              return () => {
                pw(), ow(), jw()
              }
            }), [ww, Pw, Uw])
          }(ew, tw), (0, Kw.jsxs)(Kw.Fragment, {
            children: [(0, Kw.jsxs)("div", {
              ref: ew,
              className: jw()("InGameUi", {
                PreMounted: !tw.shown,
                Hidden: ww,
                HiddenByCamera: Pw,
                HiddenByPostMatch: Uw,
                ChatFoldedByPostMatch: Fw,
                HiddenByWorldPanel: null !== uw,
                WorldPanelTouchControl: "touchControls" === uw
              }),
              ...Lw,
              children: [(0, Kw.jsxs)(Fg.k, {
                children: [(0, Kw.jsx)(rZ, {}), (0, Kw.jsx)(Hu.c, {}), (0, Kw.jsx)(Bu, {})]
              }), (0, Kw.jsx)(Zw.g, {
                children: (0, Kw.jsx)(Yu, {})
              }), (0, Kw.jsxs)(Fg.k, {
                children: [(0, Kw.jsx)(Ke, {}), (0, Kw.jsx)(We, {}), pw && (0, Kw.jsx)(se, {})]
              }), (0, Kw.jsxs)(Fg.k, {
                children: [(0, Kw.jsx)(QD, {}), (0, Kw.jsx)(Pj, {}), (0, Kw.jsx)(nj, {}), (0, Kw.jsx)(Aj, {}), (0, Kw.jsx)(qj, {})]
              }), (0, Kw.jsx)(Zw.g, {
                children: (0, Kw.jsx)(Fu, {
                  children: (0, Kw.jsx)(Uu, {})
                })
              }), (0, Kw.jsx)(Zw.g, {
                children: (0, Kw.jsx)(gu, {})
              }), (0, Kw.jsxs)(Fg.k, {
                children: [(0, Kw.jsx)(he.d, {}), (0, Kw.jsx)(HZ, {})]
              }), null, (0, Kw.jsxs)(Fg.k, {
                children: [(0, Kw.jsx)(ze.g, {}), (0, Kw.jsx)(Ye.g, {})]
              }), (0, Kw.jsx)(Fg.k, {
                children: (0, Kw.jsx)(ED.m, {})
              }), (0, Kw.jsx)(Fg.k, {
                children: (0, Kw.jsx)(Zg, {
                  showChat: ow
                })
              }), (0, Kw.jsxs)(Fg.k, {
                children: [(0, Kw.jsx)(ie, {}), (0, Kw.jsx)(Qe, {}), (0, Kw.jsx)(yZ, {}), (0, Kw.jsx)(ED.k, {})]
              }), (0, Kw.jsxs)("div", {
                className: jw()("RightElements", {
                  RightElementsTouchscreen: pw
                }),
                "data-camera-keeper-host": "",
                children: [(0, Kw.jsxs)("div", {
                  className: Cu.o,
                  "data-holds-camera-keeper": "",
                  children: [(0, Kw.jsxs)("div", {
                    className: "TopRightElementsLeft",
                    "data-holds-camera-keeper": "",
                    children: [(0, Kw.jsx)(Fg.k, {
                      children: (0, Kw.jsx)(De.d, {})
                    }), (0, Kw.jsx)(Fg.k, {
                      children: (0, Kw.jsx)(Gw, {})
                    }), (0, Kw.jsxs)("div", {
                      className: Cu.p,
                      "data-holds-camera-keeper": "",
                      children: [(0, Kw.jsx)(Fg.k, {
                        children: (0, Kw.jsx)(yj.e, {})
                      }), pU.featureFlags.useSocialFeatures && (0, Kw.jsx)(Zw.g, {
                        children: (0, Kw.jsx)(Rj.b, {
                          placement: "inGame"
                        })
                      })]
                    }), pU.featureFlags.useSocialFeatures && (0, Kw.jsx)(Zw.g, {
                      children: (0, Kw.jsx)(bj, {})
                    }), pU.featureFlags.useSocialFeatures && (0, Kw.jsx)(Zw.g, {
                      children: (0, Kw.jsx)(tp, {})
                    }), Qw && (0, Kw.jsx)(Zw.g, {
                      children: (0, Kw.jsx)(ru, {})
                    }), (0, Kw.jsx)(Fg.k, {
                      children: (0, Kw.jsx)(fZ.e, {})
                    })]
                  }), pU.featureFlags.useSocialFeatures && (0, Kw.jsx)("div", {
                    className: "TopRightElementsRight",
                    children: (0, Kw.jsx)(Fg.k, {
                      children: (0, Kw.jsx)(oe.d, {})
                    })
                  })]
                }), (0, Kw.jsxs)(Fg.k, {
                  children: [(0, Kw.jsx)(ED.d, {
                    placement: "topRight"
                  }), (0, Kw.jsx)(gg, {})]
                })]
              }), pg && (0, Kw.jsx)(Dw.Suspense, {
                fallback: null,
                children: (0, Kw.jsx)(pg, {})
              }), (0, Kw.jsx)("div", {
                className: "LeftCentre",
                children: (0, Kw.jsx)(Fg.k, {
                  children: (0, Kw.jsx)(iZ, {})
                })
              }), (0, Kw.jsxs)("div", {
                className: "BottomCentre",
                "data-holds-camera-keeper": pw ? "" : void 0,
                children: [(0, Kw.jsxs)(Zw.g, {
                  children: [(0, Kw.jsx)(nw.e, {}), (0, Kw.jsx)(Yw, {})]
                }), (0, Kw.jsx)(Fg.k, {
                  children: (0, Kw.jsx)(tg, {})
                }), (0, Kw.jsxs)("div", {
                  className: "BottomElements",
                  "data-holds-camera-keeper": pw ? "" : void 0,
                  children: [(0, Kw.jsx)("div", {
                    className: jw()("BottomLeftElements", {
                      Touch: pw
                    }),
                    children: (0, Kw.jsxs)(Fg.k, {
                      children: [(0, Kw.jsx)(Zp, {}), !pw && (0, Kw.jsx)(XZ.e, {})]
                    })
                  }), (0, Kw.jsx)(Fg.k, {
                    children: (0, Kw.jsx)(Eg, {
                      isTouchScreen: pw
                    })
                  }), (0, Kw.jsx)(Fg.k, {
                    children: (0, Kw.jsx)(mj, {
                      isTouchScreen: pw
                    })
                  })]
                })]
              }), (0, Kw.jsx)("div", {
                className: "MiddleLeft"
              }), pw && (0, Kw.jsx)(Fg.k, {
                children: (0, Kw.jsx)(yF, {})
              }), (0, Kw.jsx)("div", {
                className: "CameraFadeHost",
                ref: EU.l
              })]
            }), (0, Kw.jsx)(Zw.g, {
              children: (0, Kw.jsx)(Ce.e, {})
            }), (0, Kw.jsx)(Zw.g, {
              children: (0, Kw.jsx)(fe, {})
            }), (0, Kw.jsx)(Fg.k, {
              first: !0,
              children: (0, Kw.jsx)(Ot, {})
            }), (0, Kw.jsx)(Fg.k, {
              first: !0,
              children: (0, Kw.jsx)(ye.g, {})
            }), (0, Kw.jsx)(Zw.g, {
              children: (0, Kw.jsx)(Kg, {})
            })]
          })
      }));

    function Kg() {
      return (0, Dw.useEffect)((() => {
        const ww = setTimeout((() => {
          (0, Qw.j)()
        }), 0);
        return () => {
          clearTimeout(ww), Qw.l.wW(!1)
        }
      }), []), null
    }
    const tg = (0, Dw.memo)((function() {
        const ww = (0, ow.m)("aimingOverlay", "none");
        (0, Mw.d)();
        const Pw = (0, aw.r)("middleTextUpper"),
          Uw = (0, aw.r)("middleTextLower"),
          Fw = "sniper" === ww;
        return (0, Kw.jsxs)("div", {
          className: "MiddleTextBottom",
          style: Fw ? {
            visibility: "hidden"
          } : {},
          children: [(0, Kw.jsx)(hg, {
            text: Pw,
            className: "MiddleText MiddleTextUpper SmallTextBold",
            maxHeightFraction: eg,
            shown: !Fw
          }), (0, Kw.jsx)(hg, {
            text: Uw,
            className: "MiddleText",
            maxHeightFraction: Qg,
            shown: !Fw
          })]
        })
      })),
      eg = .3,
      Qg = .2;

    function hg(ww) {
      let {
        text: Pw,
        className: Uw,
        maxHeightFraction: Fw,
        shown: uw
      } = ww;
      const jw = (0, Dw.useRef)(null),
        pw = (0, Dw.useRef)(null);
      return function(ww, Pw, Uw, Fw) {
        (0, Dw.useLayoutEffect)((() => {
          const Fw = ww.current,
            Dw = Pw.current;
          if (!Fw || !Dw) return;
          let uw = -1,
            jw = -1;
          const pw = ww => (Dw.style.setProperty("zoom", String(ww)), Fw.getBoundingClientRect().height),
            ow = () => {
              const ww = document.documentElement.clientHeight * Uw;
              let Pw = 1;
              if (pw(1) > ww) {
                let Uw = .5,
                  Fw = 1;
                for (let Pw = 0; Pw < 6; Pw++) {
                  const Pw = (Uw + Fw) / 2;
                  pw(Pw) <= ww ? Uw = Pw : Fw = Pw
                }
                Pw = Uw
              }
              jw = pw(Pw), uw = Fw.getBoundingClientRect().width
            };
          ow();
          let Lw = 0;
          const Kw = () => {
              cancelAnimationFrame(Lw), Lw = requestAnimationFrame(ow)
            },
            tw = new ResizeObserver((() => {
              const {
                width: ww,
                height: Pw
              } = Fw.getBoundingClientRect();
              ww === uw && Pw === jw || Kw()
            }));
          return tw.observe(Fw), window.addEventListener("resize", Kw), () => {
            tw.disconnect(), window.removeEventListener("resize", Kw), cancelAnimationFrame(Lw), Dw.style.removeProperty("zoom")
          }
        }), [ww, Pw, Uw, Fw])
      }(jw, pw, Fw, Pw.content), (0, uD.g)(uw && Pw.hasText, pw, Pw.content), (0, Kw.jsx)("div", {
        ref: jw,
        className: "MiddleTextFit",
        children: (0, Kw.jsx)(Se, {
          ref: pw,
          text: Pw,
          className: Uw
        })
      })
    }
    const Eg = (0, Dw.memo)((function(ww) {
        let {
          isTouchScreen: Pw
        } = ww;
        const Uw = (0, ow.m)("aimingOverlay", "none");
        (0, Mw.d)();
        const Fw = (0, aw.n)("useInventory"),
          Dw = Pw ? 1 : VP.c.scale();
        return (0, Kw.jsxs)("div", {
          className: "BottomMiddleElements",
          style: {
            visibility: "sniper" === Uw ? "hidden" : void 0,
            zoom: 1 === Dw ? void 0 : Dw
          },
          children: [(0, Kw.jsx)(tw, {}), (0, Kw.jsx)(ED.d, {}), (0, Kw.jsx)(RZ, {}), (0, Kw.jsx)(ZD, {}), (0, Kw.jsx)(Zw.g, {
            children: (0, Kw.jsx)(je, {})
          }), (0, Kw.jsxs)("div", {
            className: "HotBarRow",
            children: [Fw ? (0, Kw.jsx)(yP, {}) : (0, Kw.jsx)(OP, {}), (0, Kw.jsx)(IP, {})]
          })]
        })
      })),
      Zg = (0, Dw.memo)((function(ww) {
        let {
          showChat: Pw
        } = ww;
        const {
          t: Uw
        } = (0, lw.F)(), {
          clientEscMenuOptions: Fw,
          sessionReplayRecording: uw,
          isTouchScreen: pw
        } = (0, sw.p)(["clientEscMenuOptions", "sessionReplayRecording", "isTouchScreen"]);
        (0, Mw.d)();
        const {
          userContext: ow,
          isUserContextUpdating: Lw
        } = (0, Ww.b)(), tw = (0, aw.n)("hideCoordinates"), {
          lobbyName: Qw,
          shownLobbyName: hw
        } = (0, Iw.i)("connectedGame"), Ew = (0, ew.b)(), [Zw, gw] = (0, Dw.useState)(null);
        (0, Dw.useEffect)((() => {
          Lw || Oj.e.getFavouriteLobbies(ow).then((ww => {
            console.log("Got favourite lobbies", ww), gw(ww)
          }))
        }), [Lw, ow]);
        const nw = (0, Dw.useRef)(null);
        return (0, Dw.useLayoutEffect)((() => {
          const ww = nw.current,
            Pw = document.documentElement,
            Uw = new ResizeObserver((() => {
              Pw.style.setProperty("--InGameHeaderRowsHeight", `${ww.offsetHeight}px`)
            }));
          return Uw.observe(ww), () => {
            Uw.disconnect(), Pw.style.removeProperty("--InGameHeaderRowsHeight")
          }
        }), []), Cj(nw), (0, Kw.jsxs)(Kw.Fragment, {
          children: [(0, Kw.jsxs)("div", {
            className: jw()(Cu.l, {
              Touchscreen: pw
            }),
            ref: nw,
            children: [(0, Kw.jsxs)("div", {
              className: "InGameHeader",
              children: [(0, Kw.jsxs)("div", {
                className: "InGameHeaderLogo",
                onMouseDown: ww => {
                  ww.stopPropagation(), ww.preventDefault()
                },
                onClick: () => {
                  eP.b.toggleFromKey(QP.u)
                },
                children: [(0, Kw.jsx)(Mp.d, {
                  showFace: !0,
                  loading: !1
                }), "bloxd.io"]
              }), (0, Kw.jsx)("div", {
                className: "InGameHeaderSpacer"
              }), (0, Kw.jsxs)("div", {
                className: "InGameHeaderGameName",
                children: [null === Ew && (0, Kw.jsx)(Mp.d, {}), Ew]
              }), (0, Kw.jsx)("div", {
                className: "InGameHeaderSpacer"
              }), (0, Kw.jsx)("div", {
                className: "InGameHeaderLobbyName",
                children: hw
              }), (0, Po.E)(Qw) && (0, Kw.jsx)(kw.f, {
                tooltipInner: (0, Kw.jsx)("div", {
                  children: Uw(null !== Zw && Zw.includes(Qw) ? "customLobby:removeFromFavourites" : "customLobby:addToFavourites")
                }),
                children: (0, Kw.jsx)("div", {
                  children: (0, Kw.jsx)(dD.A, {
                    isLiked: null !== Zw && Zw.includes(Qw),
                    onClick: () => {
                      try {
                        if (!Zw) return;
                        Zw.includes(Qw) ? (Oj.e.unfavouriteLobby(ow, Qw).catch((ww => {
                          console.error("Failed to favourite lobby", ww)
                        })), gw(Zw.filter((ww => ww !== Qw)))) : (Oj.e.favouriteLobby(ow, Qw).catch((ww => {
                          console.error("Failed to favourite lobby", ww)
                        })), gw([...Zw, Qw]))
                      } catch (ww) {
                        console.error("Failed to like lobby", ww)
                      }
                    },
                    isLoading: null === Zw
                  })
                })
              }), (0, Kw.jsx)(ve, {})]
            }), (0, Kw.jsx)(bt, {
              show: Fw.showFPS,
              asText: uw
            }), !tw && Fw.showCoordinates && (0, Kw.jsx)(Ue, {}), !tw && Fw.showChunkCoordinates && (0, Kw.jsx)(Fe, {}), (0, Kw.jsx)(ke, {})]
          }), (0, Kw.jsx)("div", {
            className: "TopLeftElements",
            "data-holds-camera-keeper": "",
            children: (0, Kw.jsx)("div", {
              className: "InGameHeaderAndChat",
              "data-holds-camera-keeper": "",
              children: Pw && (0, Kw.jsx)(SU, {})
            })
          })]
        })
      })),
      gg = (0, Dw.memo)((function() {
        var ww, Pw;
        (0, Mw.d)();
        const Uw = (0, aw.r)("RightInfoText"),
          Fw = null !== (ww = null === (Pw = (0, aw.n)("survivalOnboarding")) || void 0 === Pw ? void 0 : Pw.goals) && void 0 !== ww ? ww : null,
          [uw, pw] = (0, Dw.useState)(null);
        (0, ZP.p)(uw, ".RightElements");
        const ow = (0, Dw.useRef)(null),
          tw = (0, Ku.g)(ow, "y", String(Uw.hasText)),
          {
            isTouchScreen: ew
          } = (0, sw.p)(["isTouchScreen"]);
        return Uw.hasText || Fw ? (0, Kw.jsx)("div", {
          className: "RightInfoDivContainer",
          children: (0, Kw.jsxs)("div", {
            ref: pw,
            className: "RightInfoStack",
            children: [Fw && (0, Kw.jsx)(iw, {
              goals: Fw
            }), (0, Kw.jsx)(Se, {
              ref: ow,
              text: Uw,
              className: jw()("RightInfoDiv", {
                Scrollable: ew && (tw.before || tw.after)
              }),
              children: (0, Kw.jsx)("div", {
                className: "RightInfoDivInner",
                children: (0, Kw.jsx)(Lw.d, {
                  text: Uw.content
                })
              })
            })]
          })
        }) : null
      }))
  },
  38768: (ww, Pw, Uw) => {
    Uw.d(Pw, {
      d: () => hw,
      f: () => Kw,
      h: () => tw,
      l: () => Lw,
      m: () => Ew,
      o: () => Qw,
      q: () => ew,
      u: () => Zw
    });
    var Fw = Uw(785),
      Dw = Uw(824),
      uw = Uw(3313),
      jw = Uw(38773),
      pw = Uw(6376);
    const ow = 420,
      Lw = 200,
      Kw = .146,
      tw = 16;

    function ew(ww, Pw) {
      const Uw = (ww - 2 * tw) / pw.b,
        Fw = Math.floor(Math.min(Pw, ow, Uw));
      return Fw >= Lw ? Fw : 0
    }

    function Qw(ww, Pw) {
      const Uw = ww.slice(-Fw.b.length),
        Dw = new Uint32Array(Fw.b.length);
      for (let jw = 0; jw < Fw.b.length; jw++) {
        var uw;
        const ww = null !== (uw = Uw[jw]) && void 0 !== uw ? uw : null,
          Fw = null === ww ? void 0 : Pw(ww.name);
        void 0 !== Fw && (Dw[jw] = Fw | gw(ww) << 16)
      }
      return Dw
    }
    const hw = 15;

    function Ew(ww) {
      return ww.some((ww => ww >>> 16 > 0))
    }

    function Zw(ww) {
      return Dw.o.some((Pw => {
        var Uw, Fw;
        const Dw = ww[Pw],
          pw = void 0 === Dw || null === (Uw = (0, uw.n)(Pw, Dw)) || void 0 === Uw ? void 0 : Uw.attachments;
        return null !== (Fw = null === pw || void 0 === pw ? void 0 : pw.some((ww => {
          var Pw;
          return void 0 !== ww.animation || void 0 !== (0, jw.c)(null !== (Pw = ww.texture) && void 0 !== Pw ? Pw : ww.modelGlb)
        }))) && void 0 !== Fw && Fw
      }))
    }

    function gw(ww) {
      var Pw, Uw;
      const Fw = null === ww || void 0 === ww || null === (Pw = ww.attributes) || void 0 === Pw || null === (Uw = Pw.customAttributes) || void 0 === Uw ? void 0 : Uw.enchantmentTier,
        Dw = "string" === typeof Fw ? /^Tier ([1-5])$/.exec(Fw) : null;
      return null === Dw ? 0 : Number(Dw[1])
    }
  },
  42358: (ww, Pw, Uw) => {
    Uw.d(Pw, {
      d: () => dw
    });
    var Fw = Uw(76),
      Dw = Uw(97),
      uw = Uw(1390),
      jw = Uw.n(uw),
      pw = Uw(18),
      ow = Uw(6061),
      Lw = Uw(25),
      Kw = Uw(1527),
      tw = Uw(41758),
      ew = Uw(12195),
      Qw = Uw(1455),
      hw = Uw(4589),
      Ew = Uw(12156),
      Zw = Uw(12186),
      gw = Uw(42293),
      Ww = Uw(41861),
      nw = Uw(12193),
      sw = Uw(4986),
      aw = Uw(1691),
      Aw = Uw(849);
    Uw(12212);
    var lw = Uw(1428);

    function dw() {
      const {
        t: ww
      } = (0, Kw.F)(), {
        userContext: Pw
      } = (0, Qw.b)(), Uw = (0, Fw.useMemo)((() => (0, Ew.j)((0, hw.q)(Pw))), [Pw, Pw.getOwnedCosmeticPacks(), Pw.dailyDrop]), uw = (0, Fw.useRef)(Uw);
      uw.current = Uw;
      const [jw, dw] = (0, Fw.useState)(null), [qw, Mw] = (0, Fw.useState)(null);
      return (0, Fw.useEffect)((() => {
        (0, sw.j)();
        const ww = function() {
          return ww = (0, aw.k)("joinWarm"), Pw = Aw.c.join_wait_prewarm_v1, "on" === ww ? null : "off" === ww ? "joinWarm=off" : "join_waits" === Pw ? null : "control arm";
          var ww, Pw
        }();
        if (null !== ww) return void(0, ew.D)(ww);
        const Pw = "nearZero" === (0, Zw.c)();
        let Uw, Fw = !1,
          Dw = !1,
          jw = () => {},
          Kw = null,
          Qw = !1,
          hw = "pending",
          lw = null;
        const Hw = () => !Fw && (0, tw.k)() && !pw.d.get("isAppSkipped"),
          qw = () => {
            const ww = (0, Ew.e)(uw.current),
              Pw = ww.join(" ");
            if (null === lw || lw.urls !== Pw) {
              const Uw = {
                urls: Pw,
                decoded: "pending"
              };
              lw = Uw, (0, nw.g)(ww, nw.d, {
                lowPriority: !0
              }).then((ww => {
                Uw.decoded = ww, Bw()
              }))
            }
            return "decoded" === lw.decoded
          },
          mw = () => {
            let ww = !1;
            if (Pw) {
              const Pw = (0, Ew.i)(uw.current),
                Fw = Pw >= 0 && !(0, sw.n)("emote wheel highlight");
              if (!(0, sw.n)("emote wheel closed") || Fw && !Qw) return {
                kind: "wheel",
                look: "emote wheel closed",
                highlightSlotIdx: null
              };
              if (Fw) {
                var Uw;
                if (qw()) return {
                  kind: "wheel",
                  look: "emote wheel highlight",
                  highlightSlotIdx: Pw
                };
                ww = "pending" === (null === (Uw = lw) || void 0 === Uw ? void 0 : Uw.decoded)
              }
            }
            const Fw = (0, gw.l)("all");
            if (void 0 !== Fw) {
              if ("decoded" === hw) return {
                kind: "line",
                look: (0, sw.c)(gw.k[Fw][0]),
                line: Fw
              };
              ww = ww || "pending" === hw
            }
            return ww ? "wait" : null
          },
          fw = (ww, Pw) => {
            const Uw = performance.now(),
              uw = (0, sw.r)(ww.look),
              pw = jw => {
                Kw = null, Fw || ("line" === ww.kind ? Mw(null) : dw({
                  St: !1,
                  highlightSlotIdx: null
                })), jw && uw(), (0, ew.A)(ww.look, jw ? "drawn" : "cut short as the join's waits closed", performance.now() - Uw), Pw(), Dw = !1
              };
            Kw = () => {
              jw(), pw(!1)
            }, "line" === ww.kind ? Mw(ww.line) : (Qw = !0, dw({
              St: !0,
              highlightSlotIdx: ww.highlightSlotIdx
            })), jw = (0, nw.e)((() => {
              if ("emote wheel highlight" !== ww.look) return pw(!0), void Bw();
              const Pw = setTimeout((() => {
                pw(!0), Bw()
              }), Zw.b);
              jw = () => {
                clearTimeout(Pw)
              }
            }))
          };

        function Bw() {
          if (Dw || !Hw()) return;
          const ww = mw();
          if ("wait" !== ww) {
            if (null === ww) return Qw = !1, void dw(null);
            Dw = !0, jw = (0, nw.n)(nw.k, (ww => {
              const Pw = Hw() ? mw() : null;
              if ("wait" === Pw || null === Pw) return ww(), Dw = !1, void Bw();
              fw(Pw, ww)
            }))
          }
        }
        const zw = () => {
            null !== Kw ? Kw() : (jw(), Dw = !1)
          },
          Yw = () => {
            zw(), Qw = !1, dw(null)
          };
        (0, nw.g)(Object.values(Ww.b), gw.b, {
          lowPriority: !0
        }).then((ww => {
          hw = ww, Bw()
        })), qw();
        const Sw = (0, tw.o)((() => {
            clearTimeout(Uw), (0, tw.k)() ? Bw() : Uw = setTimeout((() => {
              (0, tw.k)() || Yw()
            }), 0)
          })),
          iw = ow.c.onShownPackChange(sw.j),
          kw = Lw.l.subscribe("appManagerUpdated|isAppSkipped", (ww => {
            ww ? Yw() : Bw()
          }));
        return Bw(), () => {
          Fw = !0, clearTimeout(Uw), Sw(), iw(), Lw.l.unsubscribe(kw), zw()
        }
      }), []), (0, lw.jsxs)(lw.Fragment, {
        children: [null !== jw && (0, Dw.createPortal)((0, lw.jsx)(Hw, {
          slots: Uw,
          look: jw,
          centreLabel: (0, Ew.f)(Uw, jw.highlightSlotIdx, ww)
        }), document.body), null !== qw && (0, lw.jsx)(gw.d, {
          index: qw
        })]
      })
    }

    function Hw(ww) {
      let {
        slots: Pw,
        look: Uw,
        centreLabel: Dw
      } = ww;
      const uw = (0, Fw.useRef)(null);
      return (0, Fw.useLayoutEffect)((() => {
        var ww;
        null === (ww = uw.current) || void 0 === ww || ww.toggleAttribute("inert", !0)
      }), []), (0, lw.jsx)("div", {
        ref: uw,
        className: jw()((0, Ew.g)({
          closed: !0,
          closedDrawing: Uw.St,
          closedHighlight: null !== Uw.highlightSlotIdx
        }), "EmoteWheelOverlayJoinWait"),
        "aria-hidden": !0,
        children: (0, lw.jsx)(Ew.d, {
          slots: Pw,
          highlightedSlotIdx: Uw.highlightSlotIdx,
          centreLabel: Dw
        })
      })
    }
  },
  42340: (ww, Pw, Uw) => {
    Uw.d(Pw, {
      e: () => Hw
    });
    var Fw = Uw(76),
      Dw = Uw(42349),
      uw = Uw(2581),
      jw = Uw(769),
      pw = Uw(25),
      ow = Uw(1390),
      Lw = Uw.n(ow),
      Kw = Uw(41822),
      tw = Uw(4957),
      ew = Uw(5488),
      Qw = Uw(4978),
      hw = Uw(4964),
      Ew = Uw(6545),
      Zw = Uw(41824),
      gw = Uw(18),
      Ww = Uw(2687),
      nw = Uw(4290),
      sw = Uw(448),
      aw = Uw(7910),
      Aw = Uw(2683),
      lw = Uw(127),
      dw = Uw(1428);
    const Hw = (0, Fw.memo)((function() {
      const ww = (0, Dw.b)(),
        Pw = (0, Aw.i)("players"),
        Uw = (0, Aw.i)("lobbyLeaderboardRows"),
        pw = (0, Aw.i)("hiddenPlayerNames"),
        ow = (0, Fw.useRef)(null),
        [Kw, tw] = (0, Fw.useReducer)((ww => ww + 1), 0);
      if ((0, Fw.useEffect)((() => (0, Ww.c)((() => {
          tw()
        }))), []), !ww) return null;
      const Qw = [...Pw.ids],
        hw = {},
        Ew = {};
      for (const Fw of Qw) {
        var Zw, gw;
        hw[Fw] = null === (Zw = Uw[Fw]) || void 0 === Zw ? void 0 : Zw.colour;
        const ww = null === (gw = Uw[Fw]) || void 0 === gw ? void 0 : gw.values;
        ww && (Ew[Fw] = {
          ...ww
        })
      }
      const lw = Object.keys(ww);
      lw.sort(((Pw, Uw) => ww[Pw].sortPriority - ww[Uw].sortPriority)), Qw.sort(((Pw, Uw) => {
        if (!Ew[Pw] || !Ew[Uw]) return 0;
        for (const Fw of lw) {
          const Dw = Ew[Pw][Fw],
            uw = Ew[Uw][Fw];
          let jw = 0;
          if ("string" == typeof Dw && "string" == typeof uw ? jw = Dw.localeCompare(uw) : "number" == typeof Dw && "number" == typeof uw ? jw = Dw - uw : "number" == typeof Dw && "string" == typeof uw ? jw = 1 : "string" == typeof Dw && "number" == typeof uw && (jw = -1), jw) return jw * ("ascending" === ww[Fw].sortOrder ? 1 : -1)
        }
        return 0
      }));
      for (const Fw of Qw) {
        var Hw, Mw, mw;
        const {
          name: ww,
          ranks: Dw,
          cosmetics: uw
        } = Pw.byId[Fw], pw = [], ow = null !== (Hw = null === (Mw = Uw[Fw]) || void 0 === Mw || null === (mw = Mw.tags) || void 0 === mw ? void 0 : mw.flatMap((ww => 0 === ww.length ? ww : [...ww, String.fromCharCode(8198)]))) && void 0 !== Hw ? Hw : [];
        pw.push(...ow), pw.push(...(0, sw.v)(Dw, ww, (null === uw || void 0 === uw ? void 0 : uw.nameColour) === jw.d || null === uw || void 0 === uw ? void 0 : uw.nameColour)), Ew[Fw] ??= {}, Ew[Fw].name = pw
      }

      function fw(ww, Uw) {
        if (Ew[ww] && void 0 !== Ew[ww][Uw]) {
          if ("name" === Uw) {
            const {
              name: Fw,
              cosmetics: Dw
            } = Pw.byId[ww];
            return (0, dw.jsxs)("div", {
              className: "PlayerPfpAndName",
              children: [Dw && (0, dw.jsx)(nw.d, {
                cosmetics: Dw
              }), " ", (0, dw.jsx)(uw.d, {
                text: Ew[ww][Uw],
                friendBadgeFor: (0, Ww.g)(Fw, pw) ? Fw : void 0
              })]
            })
          }
          return (0, dw.jsx)(uw.d, {
            text: Ew[ww][Uw]
          })
        }
        return ""
      }
      const Bw = Object.keys(ww).filter((Pw => !0 !== ww[Pw].hidden)).map((Pw => {
        var Uw;
        return {
          key: Pw,
          header: (0, dw.jsx)("div", {
            className: Lw()("LobbyLeaderboardHeaderText", {
              LobbyLeaderboardNameColumn: "name" === Pw
            }),
            children: (0, dw.jsx)(uw.d, {
              text: null !== (Uw = ww[Pw].displayName) && void 0 !== Uw ? Uw : ""
            })
          })
        }
      }));
      return (0, dw.jsx)("div", {
        ref: ow,
        className: "LobbyLeaderboard",
        children: (0, dw.jsx)(aw.e, {
          columns: Bw,
          rows: Qw,
          getRowKey: ww => ww,
          renderRow: Uw => {
            const Fw = Uw !== Pw.localId;
            return (0, dw.jsx)(qw, {
              playerId: Uw,
              playerName: Pw.byId[Uw].name,
              isOtherPlayer: Fw,
              opensProfileCard: (0, ew.m)(Fw, Pw.byId[Uw].name, pw),
              lobbyLeaderboardInfo: ww,
              getPlayerValue: fw,
              playerColors: hw
            })
          }
        })
      })
    }));

    function qw(ww) {
      let {
        playerId: Pw,
        playerName: Uw,
        isOtherPlayer: Dw,
        opensProfileCard: uw,
        lobbyLeaderboardInfo: jw,
        getPlayerValue: ow,
        playerColors: Ww
      } = ww;
      const nw = (0, Fw.useRef)(null);
      (0, Fw.useEffect)((() => () => {
        tw.c.closeIfOwner(nw)
      }), []);
      const sw = {
          icon: "flag",
          text: "Report",
          onClick: () => {
            pw.l.Kt("OpenReportMenu", {
              playerEId: Pw,
              playerName: Uw,
              Uj: null,
              serverChatMsgId: null
            })
          }
        },
        aw = () => ({
          ...(0, ew.j)(Pw, Uw),
          showLocation: !1,
          status: null,
          extraActions: [sw],
          moderationActions: null === Uw ? [] : (0, Zw.c)(Uw),
          friendRequestSource: "leaderboard"
        });
      return (0, dw.jsxs)("tr", {
        ref: nw,
        className: Lw()({
          LobbyLeaderboardOwnRow: !Dw
        }),
        "data-pad-focusable": uw || void 0,
        [tw.e]: uw || void 0,
        onClick: uw ? () => {
          var ww;
          tw.c.toggle(nw, {
            ...aw(),
            anchor: null !== (ww = nw.current.querySelector(".PlayerPfpAndName")) && void 0 !== ww ? ww : nw.current
          })
        } : void 0,
        onContextMenu: uw ? ww => {
          (0, Qw.d)(nw, ww, aw(), gw.d.get("isTouchScreen"))
        } : void 0,
        onPointerDown: uw ? ww => {
          (0, hw.e)(ww, (() => (0, ew.j)(Pw, Uw).playerSocialPreview))
        } : void 0,
        children: [Object.keys(jw).map((ww => !0 === jw[ww].hidden ? null : (0, dw.jsxs)("td", {
          className: Lw()("LobbyLeaderboardValue SmallTextBold", {
            LobbyLeaderboardNameColumn: "name" === ww,
            LobbyLeaderboardValueHighlighted: !Dw
          }),
          children: [(0, dw.jsx)("div", {
            className: "LobbyLeaderboardValueText",
            children: ow(Pw, ww)
          }), (0, dw.jsx)("div", {
            className: "LobbyLeaderboardValueBg",
            style: {
              backgroundColor: Ww[Pw]
            }
          })]
        }, ww))), Dw && !uw && (0, dw.jsx)(Kw.e, {
          className: "LobbyLeaderboardRowFloatingActions",
          triggerElementRef: nw,
          options: [{
            icon: sw.icon,
            text: sw.text,
            onPointerDown: sw.onClick
          }, ...null === Uw || lw.featureFlags.useSocialFeatures ? [] : (0, Ew.c)(null, Uw)]
        })]
      })
    }
  },
  42006: (ww, Pw, Uw) => {
    Uw.d(Pw, {
      b: () => sw,
      f: () => aw,
      j: () => lw,
      l: () => nw
    });
    var Fw = Uw(1390),
      Dw = Uw.n(Fw),
      uw = Uw(1527),
      jw = Uw(2683),
      pw = Uw(1853),
      ow = Uw(4290),
      Lw = Uw(2581),
      Kw = Uw(41999),
      tw = Uw(42013),
      ew = Uw(7811);
    const Qw = 3,
      hw = gw((0, ew.e)("#35436e"));

    function Ew(ww) {
      const Pw = (0, ew.e)(ww);
      if (Zw(Pw)) return ww;
      for (let Uw = 5; Uw < 100; Uw += 5) {
        const ww = (0, ew.e)((0, ew.h)(Pw.map((ww => ww + (255 - ww) * Uw / 100))));
        if (Zw(ww)) return (0, ew.h)(ww)
      }
      return "#ffffff"
    }

    function Zw(ww) {
      return Pw = gw(ww), Uw = hw, (Math.max(Pw, Uw) + .05) / (Math.min(Pw, Uw) + .05) >= Qw;
      var Pw, Uw
    }

    function gw(ww) {
      const [Pw, Uw, Fw] = ww.map((ww => {
        const Pw = ww / 255;
        return Pw <= .03928 ? Pw / 12.92 : ((Pw + .055) / 1.055) ** 2.4
      }));
      return .2126 * Pw + .7152 * Uw + .0722 * Fw
    }
    var Ww = Uw(1428);

    function nw(ww) {
      var Pw;
      let {
        Wt: Uw,
        group: Fw
      } = ww;
      const Dw = null === (Pw = Uw.teamLabels) || void 0 === Pw ? void 0 : Pw[Fw.team];
      return (0, Ww.jsxs)("span", {
        className: "PostMatchTeamName SmallTextBold",
        style: {
          "--teamColour": null === Fw.colour ? void 0 : Ew(Fw.colour)
        },
        children: [void 0 !== Dw && (0, Ww.jsx)(Lw.d, {
          text: Dw
        }), void 0 === Dw && Fw.team]
      })
    }

    function sw(ww) {
      let {
        row: Pw
      } = ww;
      const {
        t: Uw
      } = (0, uw.F)();
      return Pw.isMvp || Pw.isSvp ? (0, Ww.jsx)("span", {
        className: Dw()("PostMatchTag", Pw.isMvp ? "Tag-mvp" : "Tag-svp"),
        children: Uw(Pw.isMvp ? "postMatch:mvp" : "postMatch:svp")
      }) : null
    }

    function aw(ww) {
      let {
        row: Pw
      } = ww;
      const {
        t: Uw
      } = (0, uw.F)();
      return !0 !== Pw.left ? null : (0, Ww.jsx)("span", {
        className: "PostMatchTag Tag-left",
        children: Uw("postMatch:left")
      })
    }
    const Aw = 6;

    function lw(ww) {
      let {
        view: Pw
      } = ww;
      const Uw = Pw.groups.flatMap((ww => {
        if (Pw.Wt.teams || ww.rows.length <= Aw) return [{
          key: ww.team,
          group: ww
        }];
        const Uw = Math.ceil(ww.rows.length / 2);
        return [{
          key: `${ww.team}-1`,
          group: {
            ...ww,
            rows: ww.rows.slice(0, Uw)
          }
        }, {
          key: `${ww.team}-2`,
          group: {
            ...ww,
            rows: ww.rows.slice(Uw)
          }
        }]
      }));
      return (0, Ww.jsx)("div", {
        className: Dw()("PostMatchScoreboard", {
          SingleTable: 1 === Uw.length
        }),
        children: Uw.map((ww => (0, Ww.jsx)(dw, {
          view: Pw,
          group: ww.group
        }, ww.key)))
      })
    }

    function dw(ww) {
      var Pw;
      let {
        view: Uw,
        group: Fw
      } = ww;
      const {
        t: Lw
      } = (0, uw.F)(), ew = (0, jw.i)("players"), {
        columns: Qw
      } = Uw.Wt, hw = !Uw.Wt.teams;
      return (0, Ww.jsxs)("table", {
        className: Dw()("PostMatchTable", {
          Won: Fw.won
        }),
        style: {
          "--teamColour": null !== (Pw = Fw.colour) && void 0 !== Pw ? Pw : void 0
        },
        children: [(0, Ww.jsx)("thead", {
          children: (0, Ww.jsxs)("tr", {
            children: [(0, Ww.jsxs)("th", {
              className: "PostMatchTableName",
              children: [hw && Lw("postMatch:player"), !hw && (0, Ww.jsxs)("span", {
                className: "PostMatchTableTeam",
                children: [(0, Ww.jsx)(nw, {
                  Wt: Uw.Wt,
                  group: Fw
                }), Fw.won && (0, Ww.jsx)(pw.b, {
                  name: "trophy"
                })]
              })]
            }), Qw.map((ww => (0, Ww.jsx)("th", {
              children: (0, Ww.jsx)(tw.b, {
                column: ww
              })
            }, ww.key)))]
          })
        }), (0, Ww.jsx)("tbody", {
          children: Fw.rows.map((ww => {
            const Pw = (0, Kw.q)(ww, ew.byId);
            return (0, Ww.jsxs)("tr", {
              className: Dw()({
                IsLocal: ww.isLocal,
                Won: ww.won,
                Left: !0 === ww.left
              }),
              children: [(0, Ww.jsx)("td", {
                className: "PostMatchTableName",
                children: (0, Ww.jsxs)("div", {
                  className: "PostMatchTablePlayer",
                  children: [hw && (0, Ww.jsx)("span", {
                    className: "PostMatchTablePlace",
                    children: !0 === ww.left ? null : (0, Kw.m)(ww)
                  }), (0, Ww.jsx)("span", {
                    className: "PostMatchTableAvatar",
                    children: Pw && (0, Ww.jsx)(ow.d, {
                      cosmetics: Pw
                    })
                  }), (0, Ww.jsx)("span", {
                    className: "PostMatchTablePlayerName",
                    children: ww.name
                  }), (0, Ww.jsx)(sw, {
                    row: ww
                  }), (0, Ww.jsx)(aw, {
                    row: ww
                  })]
                })
              }), Qw.map((Pw => {
                var Uw;
                return (0, Ww.jsx)("td", {
                  children: null !== (Uw = ww.stats[Pw.key]) && void 0 !== Uw ? Uw : 0
                }, Pw.key)
              }))]
            }, ww.index)
          }))
        })]
      })
    }
  },
  42013: (ww, Pw, Uw) => {
    Uw.d(Pw, {
      b: () => ow
    });
    var Fw = Uw(1853),
      Dw = Uw(2780),
      uw = Uw(2581),
      jw = Uw(1428);

    function pw(ww) {
      let {
        column: Pw
      } = ww;
      const Uw = Pw.icon;
      return void 0 === Uw ? null : "item" in Uw ? (0, jw.jsx)("span", {
        className: "PostMatchStatIcon PostMatchItemIcon",
        children: (0, jw.jsx)(Dw.e, {
          itemName: Uw.item,
          amount: 0
        })
      }) : (0, jw.jsx)(Fw.b, {
        className: "PostMatchStatIcon",
        name: Uw.icon
      })
    }

    function ow(ww) {
      let {
        column: Pw
      } = ww;
      return (0, jw.jsxs)("span", {
        className: "PostMatchStatLabel",
        children: [(0, jw.jsx)(pw, {
          column: Pw
        }), (0, jw.jsx)("span", {
          className: "PostMatchStatName",
          children: (0, jw.jsx)(uw.d, {
            text: Pw.label
          })
        })]
      })
    }
  },
  41999: (ww, Pw, Uw) => {
    Uw.d(Pw, {
      e: () => tw,
      i: () => pw,
      k: () => Lw,
      m: () => Kw,
      q: () => ew,
      u: () => jw
    });
    var Fw = Uw(472),
      Dw = Uw(7195);
    const uw = 4;

    function jw(ww) {
      return Math.min(ww.winners.length, uw)
    }

    function pw(ww, Pw) {
      var Uw;
      const Dw = new Set(ww.winnerIndices),
        uw = new Set(ww.svpIndices),
        jw = ww.players.map(((Uw, jw) => {
          var pw;
          return {
            ...Uw,
            index: jw,
            isLocal: null !== Pw && Uw.id === Pw,
            won: Dw.has(jw),
            isMvp: ww.mvpIndex === jw,
            isSvp: uw.has(jw),
            colour: ww.teams && null !== Uw.team && null !== (pw = (0, Fw.wb)(Uw.team)) && void 0 !== pw ? pw : null
          }
        })),
        pw = null !== (Uw = jw.find((ww => ww.isLocal))) && void 0 !== Uw ? Uw : null,
        Lw = ww.teams ? function(ww) {
          const Pw = new Map;
          for (const Fw of ww) {
            var Uw;
            const ww = null !== (Uw = Fw.team) && void 0 !== Uw ? Uw : "";
            let Dw = Pw.get(ww);
            void 0 === Dw && (Dw = {
              team: ww,
              colour: Fw.colour,
              won: !1,
              rows: []
            }, Pw.set(ww, Dw)), Dw.won ||= Fw.won, Dw.rows.push(Fw)
          }
          return [...Pw.values()]
        }(jw) : [{
          team: "",
          colour: null,
          won: !1,
          rows: jw
        }];
      return {
        Wt: ww,
        result: ow(ww, pw),
        rows: jw,
        local: pw,
        groups: Lw,
        winners: jw.filter((ww => ww.won && !0 !== ww.left)),
        winningGroup: ww.teams ? Lw.find((ww => ww.won)) : void 0,
        advanced: Qw(ww, jw)
      }
    }

    function ow(ww, Pw) {
      switch (ww.outcome) {
        case "coop":
          return "coop";
        case "draw":
          return "draw";
        case "noWinner":
          return "over";
        case "teamWin":
          return null === Pw ? "over" : Pw.won ? "victory" : "defeat"
      }
    }

    function Lw(ww) {
      return ww.players.some((ww => null !== ww.place))
    }

    function Kw(ww) {
      var Pw;
      return null !== (Pw = ww.place) && void 0 !== Pw ? Pw : ww.index + 1
    }

    function tw(ww, Pw) {
      var Uw, Fw;
      const uw = null === (Uw = Pw[ww.id]) || void 0 === Uw ? void 0 : Uw.cosmetics;
      return uw ? Object.entries((0, Dw.i)(uw)) : null !== (Fw = ww.cosmetics) && void 0 !== Fw ? Fw : []
    }

    function ew(ww, Pw) {
      var Uw;
      const Fw = null === (Uw = Pw[ww.id]) || void 0 === Uw ? void 0 : Uw.cosmetics;
      return Fw || (void 0 !== ww.cosmetics ? Object.fromEntries(ww.cosmetics) : void 0)
    }

    function Qw(ww, Pw) {
      return ww.advanced.map((ww => ({
        ...ww,
        columns: ww.columns.filter((ww => Pw.some((Pw => {
          var Uw;
          return 0 !== (null !== (Uw = Pw.stats[ww.key]) && void 0 !== Uw ? Uw : 0)
        }))))
      }))).filter((ww => ww.columns.length > 0))
    }
  },
  42278: (ww, Pw, Uw) => {
    Uw.d(Pw, {
      d: () => aw,
      e: () => sw
    });
    var Fw = Uw(4064),
      Dw = Uw(1938),
      uw = Uw(76),
      jw = Uw(9371),
      pw = Uw(4023),
      ow = Uw(1632),
      Lw = Uw(2629),
      Kw = Uw(2581),
      tw = Uw(1943),
      ew = Uw(1527),
      Qw = Uw(42284),
      hw = Uw(1390),
      Ew = Uw.n(hw),
      Zw = Uw(1768),
      gw = Uw(1853),
      Ww = Uw(1612),
      nw = Uw(1428);
    const sw = "SleepingOverlay";

    function aw() {
      const {
        t: ww
      } = (0, ew.F)(), [Pw, Uw] = (0, uw.useState)(!1), [hw, aw] = (0, uw.useState)(null), [lw, dw] = (0, uw.useState)(1), [Hw, qw] = (0, uw.useState)(!1), [Mw, mw] = (0, uw.useState)(!1), fw = (0, uw.useRef)(0), Bw = (0, uw.useRef)(!1), zw = (0, uw.useRef)(!1), Yw = (0, uw.useRef)(), Sw = (0, uw.useRef)(null);

      function iw() {
        const ww = null !== hw && void 0 !== hw ? hw : "Rested Speed";
        Lw.gameBridge.send("wakeUp", Mw ? ww : null), Sw.current = null, Uw(!1), aw(null), dw(1), qw(!1), mw(!1)
      }

      function kw() {
        return !Hw && (iw(), !0)
      }
      return (0, Dw.i)("PlayerPhysicsTypeUpdate", (ww => {
        ww !== Sw.current && (Sw.current = ww, ww === jw.k.SLEEPING ? (zw.current || (fw.current = Lw.gameBridge.lookup("cameraZoom", null), zw.current = !0), Bw.current = !0, Lw.gameBridge.send("setCameraZoom", 3), Uw(!0), dw(function() {
          for (const ww of Lw.gameBridge.lookup("blocksStandingOn", null)) {
            if (Qw.e.leafBeds.includes(ww)) return console.log(`Found leaf bed: ${ww}`), 1;
            if (Qw.e.woolBeds.includes(ww)) return console.log(`Found woold bed: ${ww}`), 2;
            if (Qw.e.strongBeds.includes(ww)) return console.log(`Found strong bed ${ww}`), 3
          }
          return 1
        }())) : (zw.current = !1, Uw(!1), aw(null), dw(1)))
      })), (0, uw.useEffect)((() => () => {
        (0, ow.w)(sw)
      }), []), (0, uw.useEffect)((() => {
        Pw ? (0, ow.y)(sw) : ((0, ow.w)(sw), Bw.current && (Lw.gameBridge.send("setCameraZoom", fw.current), Bw.current = !1))
      }), [Pw]), (0, Ww.r)("overlay", Yw, kw, Pw), (0, nw.jsx)(Fw.c, {
        className: "SleepingOverlay",
        "data-camera-keeper": "",
        in: Pw,
        timeout: 300,
        nodeRef: Yw,
        unmountOnExit: !0,
        children: (0, nw.jsx)("div", {
          ref: Yw,
          onClick: ww => {
            kw() && ww.stopPropagation()
          },
          children: (0, nw.jsxs)("div", {
            className: "SleepingOverlayBody",
            children: [(0, nw.jsx)("div", {
              className: "SleepingOverlayPerkList",
              children: pw.j.map((Pw => (0, nw.jsxs)(Aw, {
                restedEffect: Pw,
                jK: hw,
                setChosenRestedEffect: aw,
                children: [(0, nw.jsxs)("div", {
                  className: "SleepingOverlayPerkTitle",
                  children: [(0, nw.jsx)(Kw.d, {
                    text: [{
                      icon: Pw
                    }]
                  }), pw.f[Pw].shortName]
                }), (0, nw.jsx)("div", {
                  className: "SleepingOverlayPerkDescription",
                  children: ww(pw.f[Pw].description, {
                    time: pw.f[Pw].effectLevelDurations[lw] / 6e4
                  })
                })]
              }, Pw)))
            }), (0, nw.jsxs)("div", {
              className: "SleepingOverlayPerkBottom",
              children: [(0, nw.jsx)("div", {
                className: "SleepingOverlayPerkBottomSide"
              }), (0, nw.jsxs)(tw.g, {
                className: "SleepingOverlayWakeUpButton",
                onClick: ww => {
                  Mw ? iw() : (qw(!0), (0, Zw.eb)((() => {
                    qw(!1), mw(!0)
                  }), !0)), ww.stopPropagation()
                },
                loading: Hw,
                children: [!Mw && (0, nw.jsxs)(nw.Fragment, {
                  children: [(0, nw.jsx)(gw.b, {
                    name: "film"
                  }), " ", ww("classicGame:watchAdToGetRestedPerk")]
                }), Mw && ww("classicGame:wakeUp")]
              }), (0, nw.jsxs)("div", {
                className: "SleepingOverlayPerkBottomSide",
                children: [(0, nw.jsx)("div", {
                  className: Ew()("SleepingOverlayBedIcon", {
                    SleepingOverlayBedIconActive: 1 === lw
                  }),
                  children: (0, nw.jsx)(Kw.d, {
                    text: [{
                      icon: "Leaf Bed"
                    }]
                  })
                }), (0, nw.jsx)("div", {
                  className: Ew()("SleepingOverlayBedIcon", {
                    SleepingOverlayBedIconActive: 2 === lw
                  }),
                  children: (0, nw.jsx)(Kw.d, {
                    text: [{
                      icon: "Red Bed"
                    }]
                  })
                }), (0, nw.jsx)("div", {
                  className: Ew()("SleepingOverlayBedIcon", {
                    SleepingOverlayBedIconActive: 3 === lw
                  }),
                  children: (0, nw.jsx)(Kw.d, {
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
    const Aw = (0, uw.memo)((function(ww) {
      let {
        children: Pw,
        restedEffect: Uw,
        jK: Fw,
        setChosenRestedEffect: Dw
      } = ww;
      return Uw === Fw ? (0, nw.jsx)(tw.n, {
        onClick: ww => {
          ww.stopPropagation()
        },
        children: Pw
      }) : (0, nw.jsx)(tw.k, {
        onClick: ww => {
          Dw(Uw), ww.stopPropagation()
        },
        children: Pw
      })
    }))
  },
  7910: (ww, Pw, Uw) => {
    Uw.d(Pw, {
      e: () => pw
    });
    var Fw = Uw(76),
      Dw = Uw(1390),
      uw = Uw.n(Dw),
      jw = Uw(1428);

    function pw(ww) {
      let {
        columns: Pw,
        rows: Uw,
        getRowKey: Dw,
        renderRow: pw,
        className: ow
      } = ww;
      return (0, jw.jsxs)("table", {
        className: uw()("Table", ow),
        children: [(0, jw.jsx)("thead", {
          children: (0, jw.jsx)("tr", {
            children: Pw.map((ww => (0, jw.jsx)("th", {
              children: ww.header
            }, ww.key)))
          })
        }), (0, jw.jsx)("tbody", {
          children: Uw.map(((ww, Pw) => (0, jw.jsx)(Fw.Fragment, {
            children: pw(ww, Pw)
          }, Dw(ww))))
        })]
      })
    }
  },
  42054: (ww, Pw, Uw) => {
    Uw.d(Pw, {
      d: () => jw
    });
    var Fw = Uw(12080),
      Dw = Uw(2683),
      uw = Uw(1938);

    function jw(ww) {
      (0, Dw.c)("shotDamageToShow", ww);
      const Pw = (0, Fw.h)(ww);
      (0, uw.i)("yourAttackHit", Pw), (0, uw.i)("localGunHitmarker", ww), (0, uw.i)("damagedByOtherPlayer", Pw)
    }
  },
  38777: (ww, Pw, Uw) => {
    Uw.d(Pw, {
      b: () => pw
    });
    var Fw = Uw(810),
      Dw = Uw(2683),
      uw = Uw(4325),
      jw = Uw(4282);

    function pw() {
      const {
        requestedGameNameWithVariation: ww,
        gameNameWithVariation: Pw,
        lobbyName: Uw
      } = (0, Dw.i)("connectedGame"), pw = (0, jw.b)(ww, Uw, !1), ow = (0, uw.n)("customVariationTitle") || (0, Fw.q)(Pw || ww || "");
      return null !== pw && ow ? `${pw} ${ow}` : pw
    }
  },
  38212: (ww, Pw, Uw) => {
    Uw.d(Pw, {
      e: () => ow,
      i: () => ew,
      l: () => Kw,
      p: () => pw,
      q: () => tw,
      u: () => jw
    });
    var Fw = Uw(2360);
    let Dw = !1;
    const uw = [];

    function jw(ww) {
      if (ww !== Dw) {
        Dw = ww;
        for (const ww of uw) ww()
      }
    }

    function pw(ww) {
      uw.push(ww)
    }

    function ow() {
      return Dw
    }
    const Lw = [];

    function Kw() {
      for (const ww of Lw) ww()
    }

    function tw(ww) {
      Lw.push(ww)
    }

    function ew() {
      let ww = arguments.length > 0 && void 0 !== arguments[0] ? arguments[0] : document.activeElement;
      return Dw || (0, Fw.isTextEntry)(ww)
    }
  },
  42338: (ww, Pw, Uw) => {
    Uw.d(Pw, {
      d: () => tw,
      g: () => jw,
      k: () => ew,
      o: () => Kw,
      r: () => Lw,
      t: () => ow
    });
    var Fw = Uw(76),
      Dw = Uw(978);
    const uw = {
      frame: ww => {
        const Pw = requestAnimationFrame((() => {
          ww()
        }));
        return () => {
          cancelAnimationFrame(Pw)
        }
      },
      afterFrame: ww => {
        const Pw = setTimeout(ww, 0);
        return () => {
          clearTimeout(Pw)
        }
      },
      hidden: () => "hidden" === document.visibilityState
    };
    class jw {
      constructor() {
        let ww = arguments.length > 0 && void 0 !== arguments[0] ? arguments[0] : Dw.d,
          Pw = arguments.length > 1 && void 0 !== arguments[1] ? arguments[1] : uw,
          Uw = arguments.length > 2 && void 0 !== arguments[2] ? arguments[2] : () => {};
        this.idle = ww, this.page = Pw, this.onHiddenMount = Uw, this.waiting = [], this.cancelIdle = null, this.cancelFrame = null, this.cancelAfterFrame = null, this.starvedFrames = 0, this.starvedFramesToMount = 4, this.shown = !1, this.allMounted = [], this.finishing = !1
      }
      request(ww) {
        let Pw = arguments.length > 1 && void 0 !== arguments[1] && arguments[1];
        return this.shown ? (ww(), () => {}) : (Pw ? this.waiting.unshift(ww) : this.waiting.push(ww), this.schedule(), () => {
          const Pw = this.waiting.indexOf(ww);
          Pw >= 0 && (this.waiting.splice(Pw, 1), this.settle())
        })
      }
      show() {
        this.shown = !0, this.allMounted.length = 0, this.mountWhile((() => !0))
      }
      finish(ww) {
        this.finishing = !0, this.allMounted.length = 0;
        const Pw = () => {
          this.mountWhile((() => this.page.hidden())), this.shown || 0 === this.waiting.length ? ww() : (this.mountForTask((() => !this.shown)), this.page.afterFrame(Pw))
        };
        this.shown || 0 === this.waiting.length || this.page.hidden() ? Pw() : this.page.afterFrame(Pw)
      }
      whenAllMounted(ww) {
        return this.shown || this.finishing ? () => {} : 0 === this.waiting.length ? (ww(), () => {}) : (this.allMounted.push(ww), () => {
          const Pw = this.allMounted.indexOf(ww);
          Pw >= 0 && this.allMounted.splice(Pw, 1)
        })
      }
      hurry() {
        1 !== this.starvedFramesToMount && (this.starvedFramesToMount = 1, this.schedule())
      }
      mountForTask() {
        let ww = arguments.length > 0 && void 0 !== arguments[0] ? arguments[0] : () => !0;
        const Pw = performance.now();
        for (; this.waiting.length > 0 && ww() && (this.mountNext(), !(performance.now() - Pw >= 30)););
      }
      mountWhile(ww) {
        for (; this.waiting.length > 0 && ww();) this.mountNext()
      }
      schedule() {
        0 !== this.waiting.length && (this.cancelIdle ??= this.idle((ww => {
          this.cancelIdle = null, this.mountForTask((() => ww.timeRemaining() >= 8)), this.schedule()
        })), this.cancelFrame ??= this.page.frame((() => {
          this.cancelFrame = null, this.starvedFrames++, this.starvedFrames >= this.starvedFramesToMount && (this.cancelAfterFrame ??= this.page.afterFrame((() => {
            this.cancelAfterFrame = null, this.mountForTask(), this.schedule()
          }))), this.schedule()
        })))
      }
      mountNext() {
        this.starvedFrames = 0;
        const ww = this.waiting.shift(),
          Pw = !this.shown,
          Uw = performance.now();
        try {
          ww()
        } finally {
          Pw && this.onHiddenMount(performance.now() - Uw), this.settle()
        }
      }
      settle() {
        if (0 === this.waiting.length) {
          this.stop();
          for (const ww of this.allMounted.splice(0)) ww()
        }
      }
      stop() {
        var ww, Pw, Uw;
        null === (ww = this.cancelIdle) || void 0 === ww || ww.call(this), this.cancelIdle = null, null === (Pw = this.cancelFrame) || void 0 === Pw || Pw.call(this), this.cancelFrame = null, null === (Uw = this.cancelAfterFrame) || void 0 === Uw || Uw.call(this), this.cancelAfterFrame = null
      }
    }
    let pw = null;

    function ow(ww) {
      return pw = ww, () => {
        pw === ww && (pw = null)
      }
    }

    function Lw() {
      var ww;
      null === (ww = pw) || void 0 === ww || ww.hurry()
    }

    function Kw(ww) {
      null !== pw ? pw.finish(ww) : ww()
    }
    const tw = (0, Fw.createContext)(null);

    function ew(ww) {
      let {
        children: Pw,
        first: Uw = !1
      } = ww;
      const Dw = (0, Fw.useContext)(tw),
        [uw, jw] = (0, Fw.useState)(null === Dw);
      return (0, Fw.useEffect)((() => {
        if (!uw && null !== Dw) return Dw.request((() => {
          jw(!0)
        }), Uw)
      }), [Uw, uw, Dw]), uw ? (0, Fw.createElement)(Fw.Fragment, null, Pw) : null
    }
  },
  41995: (ww, Pw, Uw) => {
    Uw.d(Pw, {
      e: () => ow
    });
    var Fw = Uw(148),
      Dw = Uw(18),
      uw = Uw(2683),
      jw = Uw(1768),
      pw = Uw(2014);

    function ow() {
      const ww = (0, pw.useNavigatePreserveSearch)(),
        {
          gameNameWithVariation: Pw,
          review: Uw
        } = (0, uw.i)("connectedGame");
      return () => {
        Uw ? (0, pw.navigateToHomePage)() : (0, jw.gb)((() => {
          (0, Dw.m)("inGameReplay"), ww((0, Fw.b)(Pw))
        }), "video_start")
      }
    }
  },
  42051: (ww, Pw, Uw) => {
    Uw.d(Pw, {
      d: () => Dw
    });
    const Fw = [{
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

    function Dw(ww, Pw, Uw) {
      const Dw = Math.abs(ww - Pw),
        uw = Date.now() - Uw;
      for (const jw of Fw)
        if (ww < jw.maxDist) return Dw >= jw.hardUpdateDist || uw > jw.timeBetweenSoftChecks && Dw >= jw.softUpdateDist;
      return !1
    }
  },
  42317: (ww, Pw, Uw) => {
    Uw.d(Pw, {
      c: () => tw,
      d: () => ew
    });
    var Fw = Uw(797),
      Dw = Uw(36),
      uw = Uw(12450);
    const jw = "replayFileKeptForReload",
      pw = "replayFileKeptForReloadAt",
      ow = "replayFileKeptForReloadTab",
      Lw = 3e5,
      Kw = 5e3;
    async function tw(ww, Pw) {
      const Uw = Date.now(),
        uw = {
          at: Uw,
          bytes: ww,
          source: Pw
        },
        Lw = await Promise.race([(async () => await Dw.e.setItem(pw, Uw) && Dw.e.setItem(jw, uw))(), (0, Fw.H)(Kw).then((() => !1))]);
      Lw || console.warn("The replay file couldn't be kept across the reload into a newer build: the reloaded page asks for it again");
      const tw = {
        at: Uw,
        Qt: Lw
      };
      Dw.k.setItem(ow, tw)
    }
    async function ew() {
      var ww;
      const Pw = Dw.k.getItem(ow);
      null !== Pw && Dw.k.removeItem(ow);
      const Uw = Date.now(),
        Fw = await Dw.e.getItem(pw),
        Kw = null !== Pw && Uw - Pw.at <= Lw,
        tw = null !== Pw && Fw === Pw.at;
      let ew = null;
      if (null !== Fw && (tw || ("number" !== typeof Fw || Uw - Fw > Lw)) && (ew = Kw && tw && Pw.Qt ? await Dw.e.getItem(jw) : null, await Promise.all([Dw.e.removeItem(pw), Dw.e.removeItem(jw)])), !Kw) return null;
      if ((null === (ww = ew) || void 0 === ww ? void 0 : ww.at) !== Pw.at) throw new Error(uw.d.replayNotKept.text);
      return {
        bytes: ew.bytes,
        source: ew.source
      }
    }
  },
  42308: (ww, Pw, Uw) => {
    Uw.d(Pw, {
      c: () => Fw,
      e: () => uw,
      f: () => Dw
    });
    const Fw = [9];

    function Dw(ww) {
      return Fw.includes(ww)
    }

    function uw(ww) {
      return null !== ww && ww >= 3 && ww < Fw[0]
    }
  },
  42302: (ww, Pw, Uw) => {
    Uw.d(Pw, {
      b: () => jw,
      c: () => uw,
      d: () => Dw
    });
    const Fw = [.25, .5, 1, 2, 4, 8, 16];

    function Dw(ww, Pw) {
      const Uw = Fw;
      let Dw = Uw.indexOf(ww);
      return -1 === Dw && (Dw = Uw.findIndex((Pw => Pw >= ww)), -1 === Dw && (Dw = Uw.length - 1)), "up" === Pw ? Uw[Math.min(Dw + 1, Uw.length - 1)] : Uw[Math.max(Dw - 1, 0)]
    }

    function uw(ww) {
      return ww <= Fw[0]
    }

    function jw(ww) {
      return ww >= Fw[Fw.length - 1]
    }
  },
  41801: (ww, Pw, Uw) => {
    Uw.d(Pw, {
      b: () => Kw,
      d: () => uw,
      e: () => ew,
      g: () => pw,
      j: () => ow,
      n: () => Qw,
      o: () => Lw
    });
    var Fw = Uw(25),
      Dw = Uw(1784);
    const uw = "clientGameKillfeedChanged";
    let jw = null;

    function pw() {
      return (0, Dw.g)() ? null : jw
    }

    function ow() {
      Fw.l.Kt(uw)
    }

    function Lw(ww) {
      return jw = ww, ow(), () => {
        jw === ww && (jw = null, ow())
      }
    }
    const Kw = "clientGameHeldItemLabelChanged";
    let tw = null;

    function ew() {
      return (0, Dw.g)() ? null : tw
    }

    function Qw(ww) {
      return tw = ww, Fw.l.Kt(Kw), () => {
        tw === ww && (tw = null, Fw.l.Kt(Kw))
      }
    }
  },
  41758: (ww, Pw, Uw) => {
    Uw.d(Pw, {
      c: () => pw,
      g: () => jw,
      k: () => ow,
      o: () => Lw
    });
    let Fw = 0;
    const Dw = new Set;

    function uw() {
      for (const ww of [...Dw]) ww()
    }

    function jw(ww) {
      let Pw = !0;
      Fw++, 1 === Fw && uw();
      const Uw = () => {
        Pw && (Pw = !1, null === ww || void 0 === ww || ww.removeEventListener("abort", Uw), Fw--, 0 === Fw && uw())
      };
      return null !== ww && void 0 !== ww && ww.aborted ? Uw() : null === ww || void 0 === ww || ww.addEventListener("abort", Uw, {
        once: !0
      }), Uw
    }

    function pw(ww, Pw) {
      const Uw = jw(Pw);
      return ww.then(Uw, Uw), ww
    }

    function ow() {
      return Fw > 0
    }

    function Lw(ww) {
      return Dw.add(ww), () => {
        Dw.delete(ww)
      }
    }
  },
  41202: (ww, Pw, Uw) => {
    Uw.d(Pw, {
      e: () => Aw,
      h: () => Mw,
      j: () => mw,
      n: () => fw
    });
    var Fw = Uw(41208),
      Dw = Uw(9984),
      uw = Uw(10082),
      jw = Uw(41213),
      pw = Uw(41218),
      ow = Uw(41224),
      Lw = Uw(10409),
      Kw = Uw(10531),
      tw = Uw(41228),
      ew = Uw(10757),
      Qw = Uw(9843),
      hw = Uw(11032),
      Ew = Uw(41233),
      Zw = Uw(41235),
      gw = Uw(11063),
      Ww = Uw(41239),
      nw = Uw(41242),
      sw = Uw(472);
    const aw = {
        redTeam: uw.i,
        blueTeam: Zw.g,
        greenTeam: nw.h,
        yellowTeam: gw.d,
        cyanTeam: ow.e,
        whiteTeam: Qw.faPlus,
        pinkTeam: Kw.f,
        grayTeam: tw.e,
        blackTeam: Ew.h,
        orangeTeam: Ww.e,
        lilacTeam: jw.f,
        purpleTeam: ew.e,
        magentaTeam: pw.c,
        brownTeam: Fw.h,
        limeTeam: Dw.faBolt,
        lightGrayTeam: Lw.c,
        lightBlueTeam: hw.f
      },
      Aw = Object.fromEntries(Object.values(aw).map((ww => [lw(ww), ww])));

    function lw(ww) {
      return `team-${ww.iconName}`
    }
    const dw = new Map;
    for (const [Bw, zw] of Object.entries(aw)) {
      const ww = lw(zw),
        Pw = sw.z[Bw];
      Pw && dw.set(Pw.toLowerCase(), {
        icon: ww,
        mainRGB: "transparent",
        chatTag: [],
        nameTag: {
          iconRGB: "white",
          iconShadowRGB: "black"
        },
        visible: !0
      })
    }
    let Hw = !1;
    const qw = new Set;

    function Mw(ww) {
      if (ww !== Hw) {
        Hw = ww;
        for (const ww of qw) ww()
      }
    }

    function mw(ww) {
      var Pw;
      return "string" === typeof ww && Hw && null !== (Pw = dw.get(ww.toLowerCase())) && void 0 !== Pw ? Pw : null
    }

    function fw(ww) {
      return qw.add(ww), () => {
        qw.delete(ww)
      }
    }
  },
  42130: (ww, Pw, Uw) => {
    Uw.d(Pw, {
      e: () => jw,
      g: () => uw
    });
    var Fw = Uw(41311);
    let Dw = null;

    function uw(ww) {
      Dw = ww
    }

    function jw() {
      const ww = Dw;
      if (void 0 === (null === ww || void 0 === ww ? void 0 : ww.rT)) return null;
      if ((0, Fw.l)(ww)) return !1;
      try {
        return ww.rT()
      } catch (Pw) {
        return (0, Fw.n)(ww, Pw), !1
      }
    }
  },
  41311: (ww, Pw, Uw) => {
    Uw.d(Pw, {
      e: () => Dw,
      h: () => Kw,
      l: () => jw,
      n: () => ow
    });
    var Fw = Uw(41119);
    class Dw extends Error {
      constructor(ww, Pw) {
        let Uw = arguments.length > 2 && void 0 !== arguments[2] && arguments[2];
        super(`${ww}: the module trapped${Uw?" in an earlier call":""}: ${String(Pw)}`, {
          cause: Pw
        }), this.site = ww, this.trap = Pw, this.earlier = Uw, this.name = "ModuleTrapError", Pw instanceof Error && void 0 !== Pw.stack && (this.stack = `${this.name}: ${this.message}\n${Pw.stack}`)
      }
    }
    const uw = new WeakMap;

    function jw(ww) {
      return uw.has(ww)
    }

    function pw(ww, Pw) {
      uw.has(ww) || uw.set(ww, Pw)
    }

    function ow(ww, Pw) {
      return !!(0, Fw.i)(Pw) && (pw(ww, Pw), !0)
    }
    const Lw = [
      ["error", ww => ww.error],
      ["unhandledrejection", ww => ww.reason]
    ];

    function Kw(ww, Pw, Uw) {
      let jw = arguments.length > 3 && void 0 !== arguments[3] ? arguments[3] : "function" === typeof globalThis.addEventListener ? globalThis : null;
      return uw.has(ww) ? Promise.reject(new Dw(Pw, uw.get(ww), !0)) : new Promise(((uw, ow) => {
        const Kw = Uw => {
            pw(ww, Uw), Qw(), ow(new Dw(Pw, Uw))
          },
          tw = ww => {
            ww instanceof WebAssembly.RuntimeError ? Kw(ww) : (Qw(), ow(ww))
          },
          ew = Lw.map((ww => {
            let [Pw, Uw] = ww;
            return [Pw, ww => {
              const Pw = Uw(ww);
              (0, Fw.i)(Pw) && Kw(Pw)
            }]
          })),
          Qw = () => {
            for (const [ww, Pw] of ew) null === jw || void 0 === jw || jw.removeEventListener(ww, Pw)
          };
        for (const [ww, Pw] of ew) null === jw || void 0 === jw || jw.addEventListener(ww, Pw);
        let hw;
        try {
          hw = Uw()
        } catch (Ew) {
          return void tw(Ew)
        }
        hw.then((ww => {
          Qw(), uw(ww)
        }), tw)
      }))
    }
  },
  41143: (ww, Pw, Uw) => {
    Uw.d(Pw, {
      A: () => nw,
      e: () => lw,
      h: () => hw,
      l: () => sw,
      m: () => Zw,
      q: () => Ww,
      r: () => Ew,
      u: () => dw,
      v: () => aw,
      x: () => Aw,
      y: () => gw
    });
    var Fw = Uw(7176);
    const Dw = 30,
      uw = 4;
    let jw = 0,
      pw = [],
      ow = !1,
      Lw = !1,
      Kw = null,
      tw = !1,
      ew = Number.NEGATIVE_INFINITY,
      Qw = [];

    function hw() {
      0 === jw && (ow = !1, Lw = !1, Kw = null, tw = !1), jw++;
      let ww = !1;
      return () => {
        ww || (ww = !0, jw--)
      }
    }

    function Ew() {
      let ww = arguments.length > 0 && void 0 !== arguments[0] ? arguments[0] : Dw;
      jw + pw.length === 0 && (ow = !1);
      const Pw = {
        fps: ww
      };
      return pw.push(Pw), () => {
        const ww = pw.indexOf(Pw);
        ww >= 0 && pw.splice(ww, 1)
      }
    }

    function Zw(ww) {
      ww && !Lw && (Lw = !0, Kw = performance.now())
    }

    function gw() {
      return Kw
    }

    function Ww(ww) {
      tw = ww
    }

    function nw() {
      return tw
    }

    function sw(ww) {
      ow = ww
    }

    function aw() {
      return jw > 0
    }

    function Aw(ww) {
      return (0, Fw.e)(ww), !(jw + pw.length > 0 && (ow || ww - ew < 1e3 / Math.min(jw > 0 ? Dw : 1 / 0, ...pw.map((ww => ww.fps))) - uw)) && (ew = ww, !0)
    }

    function lw(ww) {
      return Qw.push(ww), () => {
        Qw = Qw.filter((Pw => Pw !== ww))
      }
    }

    function dw() {
      if (0 === Qw.length) return;
      const ww = Qw;
      Qw = [];
      for (const Uw of ww) try {
        Uw()
      } catch (Pw) {
        console.warn("[bloxd-previews] an after-draw callback threw", Pw)
      }
    }
  },
  41555: (ww, Pw, Uw) => {
    function Fw(ww) {
      return "fetch" === ww || "timeout" === ww || "integrity" === ww ? "download" : "browser"
    }
    Uw.d(Pw, {
      b: () => Dw,
      d: () => ow,
      g: () => Kw,
      h: () => pw,
      i: () => jw,
      k: () => Lw,
      l: () => Fw,
      o: () => uw
    });
    const Dw = "https://discord.gg/playbloxd";

    function uw(ww, Pw) {
      return "download" === ww ? {
        icon: "wifi",
        title: "wasmScreens:downloadFailedTitle",
        help: "wasmScreens:downloadFailedHelp",
        helpValues: {},
        discordLink: !1,
        confirm: "general:tryAgain",
        cancel: "general:back"
      } : "memory" === ww || "noContext" === ww || "graphicsLost" === ww ? {
        icon: "face-dizzy",
        title: `wasmUnsupported:${ww}Title`,
        help: `wasmUnsupported:${ww}Help${Pw?"App":""}`,
        helpValues: {},
        discordLink: !1,
        confirm: "general:tryAgain",
        cancel: "general:back"
      } : {
        icon: "face-dizzy",
        title: Pw ? "wasmUnsupported:titleApp" : "wasmUnsupported:title",
        help: Pw ? "wasmUnsupported:helpApp" : "wasmUnsupported:" + ("noWebAssembly" === ww ? "noWebAssemblyHelp" : "help"),
        helpValues: {},
        discordLink: !1,
        confirm: "general:ok",
        cancel: null
      }
    }

    function jw(ww, Pw) {
      return {
        ...uw(ww, Pw),
        help: Pw ? "wasmUnsupported:stillBlockedHelpApp" : `wasmUnsupported:${ww}StillHelp`
      }
    }

    function pw(ww) {
      return {
        icon: "face-dizzy",
        title: `wasmUnsupported:${ww}Title`,
        help: "wasmScreens:noContextHelp",
        helpValues: {},
        discordLink: !1,
        confirm: "general:tryAgain",
        cancel: "general:back"
      }
    }

    function ow(ww, Pw) {
      return {
        icon: "face-dizzy",
        title: "wasmScreens:crashTitle",
        help: Pw ? "wasmScreens:crashHelp" : "wasmScreens:crashHelpNoDiscord",
        helpValues: {
          code: ww.code
        },
        discordLink: Pw,
        confirm: "general:reload",
        cancel: "general:back"
      }
    }

    function Lw() {
      return {
        icon: "face-dizzy",
        title: "wasmScreens:turnstilePageTitle",
        help: "wasmScreens:turnstilePageHelp",
        helpValues: {},
        discordLink: !1,
        confirm: "general:ok",
        cancel: null
      }
    }

    function Kw(ww, Pw, Uw) {
      return {
        icon: "wifi",
        title: "wasmScreens:disconnectedTitle",
        help: Uw ? "wasmScreens:reconnectingHelp" : "wasmScreens:disconnectedHelp",
        helpValues: {
          reason: ww.reason
        },
        discordLink: null === ww.name,
        confirm: Pw ? "general:reconnect" : ww.requiresRefresh ? "general:reload" : "general:ok",
        cancel: null
      }
    }
  },
  41119: (ww, Pw, Uw) => {
    Uw.d(Pw, {
      e: () => pw,
      i: () => uw,
      j: () => Lw
    });
    var Fw = Uw(3);
    const Dw = /wasm-function\[\d+\]|wasm:\/\/|\[wasm code\]/;

    function uw(ww) {
      if (ww instanceof WebAssembly.RuntimeError) return !0;
      const Pw = ww instanceof Error ? ww.stack : void 0;
      return "string" === typeof Pw && Dw.test(Pw)
    }
    const jw = /on a detached ArrayBuffer|access detached ArrayBuffer|has been detached from the view/;

    function pw(ww) {
      var Pw;
      let Uw = arguments.length > 1 && void 0 !== arguments[1] ? arguments[1] : ArrayBuffer.prototype;
      if (!(ww instanceof Error) || !jw.test(ww.message)) return {};
      if (!("detached" in Uw)) return {
        arrayBufferDetached: "absent"
      };
      return {
        arrayBufferDetached: (0, Fw.P)(null === (Pw = (0, Fw.I)(Uw, "detached")) || void 0 === Pw ? void 0 : Pw.get, /^function (get )?detached\(\) \{\s*\[native code\]\s*\}$/) ? "native" : "script"
      }
    }
    const ow = 500;

    function Lw(ww) {
      let Pw = "[object Object]";
      try {
        Pw = String(ww)
      } catch {}
      if ("[object Object]" !== Pw) return Pw;
      try {
        var Uw, Fw;
        return null !== (Uw = null === (Fw = JSON.stringify(ww)) || void 0 === Fw ? void 0 : Fw.slice(0, ow)) && void 0 !== Uw ? Uw : Pw
      } catch {
        return Pw
      }
    }
  },
  13585: ww => {
    ww.exports = "data:image/png;base64,iVBORw0KGgoAAAANSUhEUgAAAAoAAAAICAYAAADA+m62AAAACXBIWXMAAAPoAAAD6AG1e1JrAAAAHklEQVR4nGNY3x/6nxjMQH2Fcyq8/hODaWA11d0IAPvLyX36T0UzAAAAAElFTkSuQmCC"
  },
  21521: ww => {
    ww.exports = "data:image/png;base64,iVBORw0KGgoAAAANSUhEUgAAAJUAAAC4CAYAAADqkK6nAAAAAXNSR0IArs4c6QAAAuxJREFUeJzt1jFOFHEchuEfxpqeaGusuYDhCpbewMbEwmNYmNBwA0quYLgAtaGF2HuBtVpEWHBNXnBXnqeanUzxT+bNtzMDsOl21nhm8eCnYBvd2c6zxzwFT8N9S7WYmfn0am9mZl6+2H2M87DhLi5/zMzM5/Pvy1u3GrJU5FYt1WJm5svB60c+Ctvo49dvy8urliwVuetL5RuKv7bqG8tSkXt+88afFurN+3czM7P/9sPDnIiNcHZy+Nvv06Pjlc9d9fJrqXxT0bu1VHexUE/Tzfd912JdZ6nIrb1UFop1WSpyoiInKnKiIicqcqIiJypyoiInKnKiIicqcqIiJypyoiInKnKiIicqcqIiJypyoiInKnKiIicqcqIiJypyoiInKnKiIicqcqIiJypyoiInKnKiIicqcqIiJypyoiInKnKiIicqcqIiJypyoiInKnKiIicqcqIiJypyoiInKnKiIicqcqIiJypyoiInKnKiIicqcqIiJypyoiInKnKiIicqcqIiJypyoiInKnKiIicqcqIiJypyoiInKnKiIicqcqIiJypyoiInKnKiIicqcqIiJypyoiInKnKiIicqcqIiJypyoiInKnKiIicqcqIiJypyoiInKnKiIicqcqIiJypyoiInKnKiIicqcqIiJypyoiInKnKiIicqcqIiJypyoiInKnKiIicqcqIiJypyoiInKnKiIicqcqIiJypyoiInKnKiIicqcqIiJypyoiInKnKiIicqcqIiJypyoiInKnKiIicqcqIiJypyoiInKnKiIicqcqIiJypyoiInKnKiIicqcqIit3ZUZyeHc3Zy+JBn4T9hqcg9X/fB06Pj337vv/2QH4bNs/x3uvn+72OpyO1cu17MzHx6tTczMy9f7P6L87BlLi5/zMzM5/Pvy1s7lorczop7i5mZLwevH/kobKOPX78tL69aslTkVi3Vkm8sbln1DXXzGUtF7r6lWlo8+CnYRne2Y6mAzfcTBsFAqM32XQcAAAAASUVORK5CYII="
  },
  23463: ww => {
    ww.exports = "data:image/png;base64,iVBORw0KGgoAAAANSUhEUgAAAAoAAAAKCAYAAACNMs+9AAAACXBIWXMAAAPoAAAD6AG1e1JrAAAAJUlEQVR4nGMwsIpkIAYz0FThfyjGymcgVSFMEJtCsBjJCgcgeABOGmAZtndiFgAAAABJRU5ErkJggg=="
  },
  23472: ww => {
    ww.exports = "data:image/png;base64,iVBORw0KGgoAAAANSUhEUgAAAAoAAAAKCAYAAACNMs+9AAAACXBIWXMAAAPoAAAD6AG1e1JrAAAAJ0lEQVR4nGMwsIpkIAYzQBn/kTBWMQYsgtgwA+0UMuBTNIgU4g1wAE6xgffL0CuLAAAAAElFTkSuQmCC"
  },
  23475: ww => {
    ww.exports = "data:image/png;base64,iVBORw0KGgoAAAANSUhEUgAAAAoAAAAKCAYAAACNMs+9AAAACXBIWXMAAAPoAAAD6AG1e1JrAAAAJElEQVR4nGMwsIpkIAYzkKrwPxLGKsZAc4UMaJh8hdQPHoIKAboeZhN3YNlSAAAAAElFTkSuQmCC"
  },
  23480: ww => {
    ww.exports = "data:image/png;base64,iVBORw0KGgoAAAANSUhEUgAAAAoAAAAKCAYAAACNMs+9AAAACXBIWXMAAAPoAAAD6AG1e1JrAAAAMUlEQVR4nGMwsIpkIAYzoAn8R8MM2BSiK/qPrJiQov8wxWQrxMkm2USiPUNS8OANcADc3H37DfNNQQAAAABJRU5ErkJggg=="
  },
  23487: ww => {
    ww.exports = "data:image/png;base64,iVBORw0KGgoAAAANSUhEUgAAAAoAAAAKCAYAAACNMs+9AAAACXBIWXMAAAPoAAAD6AG1e1JrAAAAKElEQVR4nGMwsIpkIAYzIHH+48AMyApxKfoPU0yRQgZsYkNJIcEABwCQU3/5LLo7QwAAAABJRU5ErkJggg=="
  }
};
Object.freeze(modules);
for (const ww in modules) Object.freeze(modules[ww]);